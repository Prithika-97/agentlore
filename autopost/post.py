"""Is this one allowed to go out?

    python autopost/post.py ready <date> <slot>               exit 0 only if she approved exactly this video and text
    python autopost/post.py mark <date> <slot> posting        also: posted, failed

`ready` also refuses anything already marked posting or posted, so a rerun can't post twice.
"""
import json, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from bridge import fingerprint, locked

BOX = Path(__file__).resolve().parents[1] / ".outbox"


def why_not(box, key):
    store = box / "decisions.json"
    p = json.loads(store.read_text(encoding="utf-8"))["posts"].get(key) if store.exists() else None
    if not p: return "never sent to Telegram"
    if locked(box, key): return "already posting or posted"
    if p["status"] != "approved": return f"not approved (status: {p['status']})"
    if p["sha"] != fingerprint(box / key): return "the video or text changed after it was approved"
    return ""


if __name__ == "__main__":
    if len(sys.argv) < 4 or sys.argv[1] not in ("ready", "mark"):
        sys.exit(__doc__)
    key = f"{sys.argv[2]}/{sys.argv[3]}"
    if sys.argv[1] == "ready":
        no = why_not(BOX, key)
        print(no or "ready"); sys.exit(bool(no))
    if sys.argv[4] not in ("posting", "posted", "failed"):
        sys.exit(__doc__)
    (BOX / "status").mkdir(exist_ok=True)
    (BOX / "status" / (key.replace("/", "-") + ".txt")).write_text(sys.argv[4], encoding="utf-8")
