"""Variety enforcer: a Short may not share style, format, hook pattern or opening line with the Short before it
(posted or planned), nor repeat a posted topic.  Usage: python tools/variety_check.py <YYYY-MM-DD> [draft folder]
Exit 0 = ok, 1 = repeat found (printed), 2 = draft missing."""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def load(p):
    return json.loads(Path(p).read_text(encoding="utf-8"))


def opening(sb):
    return re.sub(r"\W+", " ", sb["scenes"][0]["narration"]["en"].lower()).split()[:6]


def info(date, folder=None):
    folder = Path(folder) if folder else ROOT / "drafts" / date
    sb_path = folder / "storyboard.json"
    if not sb_path.exists():
        return None
    sb = load(sb_path)
    cal = next((i for i in load(ROOT / "state" / "content_calendar.json")["items"] if i["date"] == date), {})
    vis = (folder / "visuals.md").read_text(encoding="utf-8") if (folder / "visuals.md").exists() else ""
    m = re.search(r"(?i)style[^\n`]*`([a-z0-9-]+)`", vis)
    return {"date": date, "topic": cal.get("topic", sb.get("topic")), "format": cal.get("format"),
            "hook_pattern": sb.get("hook_pattern") or cal.get("hook_pattern"),
            "style": (m.group(1) if m else None) or sb.get("style") or cal.get("style_hint"), "opening": opening(sb)}


def previous(date):
    posted = [p for p in load(ROOT / "state" / "posted.json")["items"] if p["date"] < date]
    cal = sorted((i for i in load(ROOT / "state" / "content_calendar.json")["items"] if i["date"] < date), key=lambda i: i["date"])
    last_cal = cal[-1]["date"] if cal else None
    last_post = posted[-1] if posted else None
    if last_cal and (not last_post or last_cal >= last_post["date"]):
        return info(last_cal) or {"date": last_cal, **{k: cal[-1].get(k) for k in ("topic", "format", "hook_pattern")},
                                   "style": cal[-1].get("style_hint"), "opening": None}
    return last_post


def main():
    date = sys.argv[1]
    cur = info(date, sys.argv[2] if len(sys.argv) > 2 else None)
    if not cur:
        print(f"no draft storyboard for {date}"); sys.exit(2)
    prev = previous(date)
    problems = []
    posted_topics = {p.get("topic", "").lower() for p in load(ROOT / "state" / "posted.json")["items"]}
    if cur["topic"] and cur["topic"].lower() in posted_topics:
        problems.append(f"topic already posted: {cur['topic']}")
    if prev:
        for k in ("style", "format", "hook_pattern"):
            if cur.get(k) and cur.get(k) == prev.get(k):
                problems.append(f"same {k} as {prev['date']}: {cur[k]}")
        if prev.get("opening") and cur["opening"][:4] == prev["opening"][:4]:
            problems.append(f"same opening words as {prev['date']}: {' '.join(cur['opening'][:4])}")
    print(json.dumps({"date": date, "current": cur, "previous": prev and {k: prev.get(k) for k in ("date", "style", "format", "hook_pattern")},
                      "ok": not problems, "problems": problems}, ensure_ascii=False, indent=1))
    sys.exit(1 if problems else 0)


if __name__ == "__main__":
    main()
