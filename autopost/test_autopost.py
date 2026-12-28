"""python -m unittest autopost/test_autopost.py  (uses a fake Telegram, sends nothing)"""
import importlib, json, os, re, sys, tempfile, threading, unittest
from datetime import datetime, timedelta, timezone
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path

ME, STRANGER = 111, 999


class Fake(BaseHTTPRequestHandler):
    sent, updates, next_id = [], [], 100

    def do_POST(self):
        body = self.rfile.read(int(self.headers["Content-Length"]))
        f = {k.decode(): v.decode("utf-8", "replace") for k, v in re.findall(rb'name="(\w+)"\r\n\r\n(.*?)\r\n--', body, re.S)}
        method, result = self.path.rsplit("/", 1)[1], {}
        if method == "getUpdates":
            Fake.updates = [u for u in Fake.updates if u["update_id"] >= int(f["offset"])]
            result = Fake.updates
        else:
            Fake.next_id += 1; Fake.sent.append((method, f)); result = {"message_id": Fake.next_id}
        out = json.dumps({"ok": True, "result": result}).encode()
        self.send_response(200); self.send_header("Content-Length", str(len(out))); self.end_headers(); self.wfile.write(out)

    def log_message(self, *a):
        pass


class Bridge(unittest.TestCase):
    def setUp(self):
        Fake.sent, Fake.updates, Fake.next_id = [], [], 100
        self.srv = HTTPServer(("127.0.0.1", 0), Fake)
        threading.Thread(target=self.srv.serve_forever, daemon=True).start()
        self.box = Path(tempfile.mkdtemp()); self.day = (datetime.now(timezone.utc) + timedelta(days=1)).date().isoformat(); self.key = f"{self.day}/0900"
        d = self.box / self.key; d.mkdir(parents=True); (d / "video.mp4").write_bytes(b"x")
        self.post = {"marker": "M2·E4", "topic": "retries", "instagram_caption": "ig", "youtube_title": "t", "youtube_description": "d"}
        self.write(1)

    def tearDown(self):
        self.srv.shutdown(); self.srv.server_close()

    def write(self, v):
        (self.box / self.key / "post.json").write_text(json.dumps({**self.post, "version": v}), encoding="utf-8")

    def run_bridge(self, owner=str(ME)):
        os.environ.update(TELEGRAM_API=f"http://127.0.0.1:{self.srv.server_port}", TELEGRAM_BOT_TOKEN="1:x", TELEGRAM_CHAT_ID=owner)
        sys.path.insert(0, str(Path(__file__).parent)); import bridge
        importlib.reload(bridge); sys.argv = ["bridge", str(self.box)]; bridge.main()
        return json.loads((self.box / "decisions.json").read_text(encoding="utf-8"))

    def tap(self, act, mid, who=ME, n=1):
        Fake.updates.append({"update_id": n, "callback_query": {"id": "1", "from": {"id": who}, "data": f"{act}:{self.key}", "message": {"message_id": mid, "chat": {"id": who}}}})

    def press(self, word, v=1, who=ME, n=1):
        Fake.updates.append({"update_id": n, "message": {"from": {"id": who}, "chat": {"id": who}, "text": f"{word} {self.day} 9 AM v{v}"}})

    def videos(self):
        return [f for m, f in Fake.sent if m == "sendVideo"]

    def test_sends_once(self):
        self.assertEqual(self.run_bridge()["posts"][self.key]["status"], "sent")
        self.run_bridge(); self.assertEqual(len(self.videos()), 1)

    def test_approve_and_skip(self):
        mid = self.run_bridge()["posts"][self.key]["message_id"]
        self.tap("ok", mid, n=1); self.assertEqual(self.run_bridge()["posts"][self.key]["status"], "approved")
        self.tap("no", mid, n=2); self.assertEqual(self.run_bridge()["posts"][self.key]["status"], "skipped")

    def test_stranger_cannot_approve(self):
        mid = self.run_bridge()["posts"][self.key]["message_id"]
        self.tap("ok", mid, who=STRANGER); self.assertEqual(self.run_bridge()["posts"][self.key]["status"], "sent")

    def test_keyboard_button_approves_and_skips(self):
        self.run_bridge()
        keys = [b["text"] for b in json.loads(self.videos()[0]["reply_markup"])["keyboard"][0]]
        self.assertEqual(keys, [f"✅ Approve {self.day} 9 AM v1", f"❌ Skip {self.day} 9 AM v1"])
        self.press("✅ Approve", n=1); self.assertEqual(self.run_bridge()["posts"][self.key]["status"], "approved")
        self.press("❌ Skip", n=2); self.assertEqual(self.run_bridge()["posts"][self.key]["status"], "skipped")

    def test_keyboard_ignores_strangers_and_old_versions(self):
        self.run_bridge()
        self.press("✅ Approve", who=STRANGER, n=1); self.assertEqual(self.run_bridge()["posts"][self.key]["status"], "sent")
        self.write(2); self.run_bridge()
        self.press("✅ Approve", v=1, n=2); self.assertEqual(self.run_bridge()["posts"][self.key]["status"], "sent")
        self.press("✅ Approve", v=2, n=3); self.assertEqual(self.run_bridge()["posts"][self.key]["status"], "approved")

    def test_only_the_whole_button_text_counts(self):
        self.run_bridge()
        self.press("do not Approve", n=1); self.assertEqual(self.run_bridge()["posts"][self.key]["status"], "sent")

    def test_reply_asks_for_changes_then_new_version_needs_new_approval(self):
        mid = self.run_bridge()["posts"][self.key]["message_id"]
        Fake.updates.append({"update_id": 1, "message": {"from": {"id": ME}, "chat": {"id": ME}, "text": "slower please", "reply_to_message": {"message_id": mid}}})
        p = self.run_bridge()["posts"][self.key]; self.assertEqual((p["status"], p["notes"]), ("changes", ["slower please"]))
        self.write(2); p = self.run_bridge()["posts"][self.key]; self.assertEqual((p["status"], p["version"]), ("sent", 2))
        self.tap("ok", mid, n=2); self.assertEqual(self.run_bridge()["posts"][self.key]["status"], "sent")   # button on the old video

    def test_posted_is_final(self):
        mid = self.run_bridge()["posts"][self.key]["message_id"]
        self.tap("ok", mid, n=1); self.run_bridge()
        (self.box / "status").mkdir(); (self.box / "status" / f"{self.day}-0900.txt").write_text("posted")
        self.tap("no", mid, n=2); self.assertEqual(self.run_bridge()["posts"][self.key]["status"], "approved")

    def test_only_the_approved_file_can_go_out(self):
        mid = self.run_bridge()["posts"][self.key]["message_id"]
        from post import why_not
        self.assertIn("not approved", why_not(self.box, self.key))
        self.tap("ok", mid); self.run_bridge(); self.assertEqual(why_not(self.box, self.key), "")
        (self.box / self.key / "video.mp4").write_bytes(b"other"); self.assertIn("changed", why_not(self.box, self.key))
        (self.box / self.key / "video.mp4").write_bytes(b"x")
        (self.box / "status").mkdir(); (self.box / "status" / f"{self.day}-0900.txt").write_text("posting")
        self.assertIn("already", why_not(self.box, self.key))

    def test_setup_tells_chat_id_and_sends_no_video(self):
        Fake.updates.append({"update_id": 1, "message": {"from": {"id": ME}, "chat": {"id": ME}, "text": "/start"}})
        self.run_bridge(owner=""); self.assertIn(str(ME), Fake.sent[0][1]["text"]); self.assertEqual(self.videos(), [])

    def test_notice_once(self):
        (self.box / "notices").mkdir(); (self.box / "notices/a.txt").write_text("live", encoding="utf-8")
        self.run_bridge(); self.run_bridge(); self.assertEqual(sum(f.get("text") == "live" for _, f in Fake.sent), 1)


if __name__ == "__main__":
    unittest.main()
