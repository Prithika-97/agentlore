"""Telegram side of the daily posts. Runs in GitHub Actions, never on the PC.

    python autopost/bridge.py outbox        # send new videos, collect answers, send notices

Reads TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID from the environment. The outbox folder is a checkout of the `outbox` branch:

    <date>/<slot>/post.json   what to post (slot is 0900 or 1900)
    <date>/<slot>/video.mp4
    decisions.json            written here: sent, approved or skipped, plus her notes
    status/<date>-<slot>.txt  written by the posting run: posting, posted or failed. Locks the answer
    notices/*.txt             plain messages to send once
"""
import hashlib, json, os, re, sys, time, urllib.error, urllib.request, uuid
from datetime import datetime, timedelta, timezone
from pathlib import Path

API = os.environ.get("TELEGRAM_API", "https://api.telegram.org")
TOKEN = os.environ.get("TELEGRAM_BOT_TOKEN", "")
OWNER = os.environ.get("TELEGRAM_CHAT_ID", "").strip()
SLOT = {"0900": "9 AM", "1900": "7 PM"}
IST = timezone(timedelta(hours=5, minutes=30))
ANSWER = re.compile(r"(?:\W*\s)?(Approve|Skip) (\d{4}-\d\d-\d\d) (9 AM|7 PM) v(\d+)", re.I)


class TelegramError(Exception):
    pass


def call(method, fields=None, file=None):
    fields = {k: json.dumps(v) if isinstance(v, (dict, list)) else str(v) for k, v in (fields or {}).items()}
    edge, body = uuid.uuid4().hex, b""
    for k, v in fields.items():
        body += f'--{edge}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode()
    if file:
        body += f'--{edge}\r\nContent-Disposition: form-data; name="video"; filename="video.mp4"\r\nContent-Type: video/mp4\r\n\r\n'.encode() + Path(file).read_bytes() + b"\r\n"
    body += f"--{edge}--\r\n".encode()
    req = urllib.request.Request(f"{API}/bot{TOKEN}/{method}", body, {"Content-Type": f"multipart/form-data; boundary={edge}"})
    for attempt in range(3):
        try:
            with urllib.request.urlopen(req, timeout=120) as r:
                return json.load(r)["result"]
        except urllib.error.HTTPError as err:
            info = json.loads(err.read() or b"{}")
            if err.code == 429 or err.code >= 500:
                time.sleep(info.get("parameters", {}).get("retry_after", 5))
                continue
            raise TelegramError(f"{method}: {info.get('description', err.code)}") from None   # never print the URL, it holds the token
        except urllib.error.URLError:
            time.sleep(5 * (attempt + 1))
    raise TelegramError(f"{method}: Telegram did not answer")


def say(text, **extra):
    return call("sendMessage", {"chat_id": OWNER, "text": text, "disable_web_page_preview": "true", **extra})


def fingerprint(folder):
    """Ties an approval to the exact video and text she saw. post.py refuses anything else."""
    h = hashlib.sha256()
    for name in ("video.mp4", "post.json"):
        h.update(hashlib.sha256((Path(folder) / name).read_bytes()).digest())
    return h.hexdigest()


def buttons(key, version):
    """Keyboard buttons, which send a normal message. Telegram drops an inline button tap after 150 seconds
    but keeps a message for 24 hours, and this job often runs hours apart."""
    day, slot = key.split("/")
    name = f"{day} {SLOT[slot]} v{version}"
    return {"keyboard": [[{"text": f"✅ Approve {name}"}, {"text": f"❌ Skip {name}"}]], "resize_keyboard": True, "is_persistent": True}


def too_late(key):
    """The posting run looks once, about 15 minutes before the slot."""
    return datetime.now(IST) > datetime.strptime(key, "%Y-%m-%d/%H%M").replace(tzinfo=IST) - timedelta(minutes=15)


def decide(box, dec, key, ok):
    p = dec["posts"][key]
    if locked(box, key):
        say(f"{key} has already gone out, so I can't change it.")
        return
    p["status"] = "approved" if ok else "skipped"
    day, slot = key.split("/")
    if not ok:
        text = "Skipped. It won't be posted. Tap Approve if you change your mind."
    elif too_late(key):
        text = f"Approved, but this came after the check for {day}, {SLOT[slot]}. If it isn't live, ask Claude in the chat to post it."
    else:
        text = f"Approved. It goes out {day}, {SLOT[slot]}."
    say(text, reply_to_message_id=p["message_id"], allow_sending_without_reply="true")
    print(p["status"], key)


def send_new(box, dec):
    today = datetime.now(timezone.utc).date().isoformat()
    for f in sorted(box.glob("20*/*/post.json")):
        key = f"{f.parent.parent.name}/{f.parent.name}"
        post = json.loads(f.read_text(encoding="utf-8"))
        version = post.get("version", 1)
        old = dec["posts"].get(key)
        if f.parent.parent.name < today or (old and old["version"] >= version):
            continue
        when = f"{f.parent.parent.name}, {SLOT[f.parent.name]}"
        msg = call("sendVideo", {"chat_id": OWNER, "supports_streaming": "true", "width": 1080, "height": 1920, "reply_markup": buttons(key, version),
                                 "caption": f"{post['marker']}: {post['topic']}\nGoes out {when} if you approve.\nUse the Approve button below the chat. I may take a few hours to answer, your tap is kept."}, f.parent / "video.mp4")
        say(f"INSTAGRAM\n{post['instagram_caption']}")
        text = f"YOUTUBE\n{post['youtube_title']}\n\n{post['youtube_description']}"
        if post.get("please_check"):
            text += "\n\nPLEASE CHECK\n" + "\n".join(f"- {c}" for c in post["please_check"])
        say(text + "\n\nTo ask for a change, reply to the video with what's wrong.")
        dec["posts"][key] = {"status": "sent", "version": version, "sha": fingerprint(f.parent), "message_id": msg["message_id"], "notes": []}
        print("sent", key)


def locked(box, key):
    f = box / "status" / (key.replace("/", "-") + ".txt")
    return f.exists() and f.read_text(encoding="utf-8").strip() in ("posting", "posted")


def collect(box, dec):
    """Read button taps and replies. Only the owner's chat counts."""
    for up in call("getUpdates", {"offset": dec["offset"], "timeout": 0, "allowed_updates": ["callback_query", "message"]}):
        dec["offset"] = up["update_id"] + 1
        q, m = up.get("callback_query"), up.get("message")
        chat = str((q["message"] if q else m or {}).get("chat", {}).get("id", ""))
        who = str((q or m or {}).get("from", {}).get("id", ""))
        if not OWNER:
            if m and m.get("text", "").startswith("/start"):
                call("sendMessage", {"chat_id": chat, "text": f"Your chat ID is {chat}. Save it in GitHub as the secret TELEGRAM_CHAT_ID."})
            continue
        if chat != OWNER or who != OWNER:
            continue
        if q:
            act, _, key = q["data"].partition(":")
            p = dec["posts"].get(key)
            if not p or q["message"]["message_id"] != p["message_id"]:
                say("That was an older version. Please use the buttons on the newest one.")
                continue
            decide(box, dec, key, act == "ok")
        elif hit := ANSWER.fullmatch(m.get("text", "").strip()):
            word, day, at, version = hit.groups()
            key = f"{day}/{next(k for k, v in SLOT.items() if v == at.upper())}"
            p = dec["posts"].get(key)
            if not p or p["version"] != int(version):
                say("That was an older version. Please use the buttons under the newest one.")
                continue
            decide(box, dec, key, word.lower() == "approve")
        elif m.get("reply_to_message") and m.get("text"):
            for key, p in dec["posts"].items():
                if p["message_id"] == m["reply_to_message"]["message_id"] and not locked(box, key):
                    p["notes"].append(m["text"][:1000]); p["status"] = "changes"
                    say("Noted. This one is on hold, and the next run will make a new version for you to approve.")
                    print("changes", key)
    if dec["offset"]:
        call("getUpdates", {"offset": dec["offset"], "timeout": 0})   # tell Telegram these are handled


def notices(box, dec):
    for f in sorted((box / "notices").glob("*.txt")):
        if f.name not in dec["notices"]:
            say(f.read_text(encoding="utf-8")[:4000]); dec["notices"].append(f.name)


def main():
    box = Path(sys.argv[1]); store = box / "decisions.json"
    if not TOKEN:
        print("TELEGRAM_BOT_TOKEN is not set yet, nothing to do"); return
    dec = {"offset": 0, "posts": {}, "notices": []}
    if store.exists():
        dec.update(json.loads(store.read_text(encoding="utf-8")))
    try:
        collect(box, dec)
        if OWNER:
            send_new(box, dec); notices(box, dec)
    except TelegramError as err:
        sys.exit(re.sub(r"\d{6,}:[\w-]+", "<token>", str(err)))
    finally:
        store.write_text(json.dumps(dec, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
