"""Banned-phrase check: flags AI-sounding wording in a Short's narration, titles, description and caption.

Usage: python tools/phrase_check.py drafts/<date>          (reads storyboard.json and package.json if present)
Exit 0 = clean, 1 = banned phrase found, 2 = nothing to check.
The owner's list (docs/next-visuals.md, 2026-12-12) plus close variants. Add phrases to BANNED, never remove the owner's.
"""
import json
import re
import sys
from pathlib import Path

BANNED = [
    r"\bdelv(e|es|ed|ing)\b", r"in today'?s fast[- ]paced world", r"\bgame[- ]?chang(er|ers|ing)\b",
    r"\bunlock(s|ed|ing)?\b", r"\brevolutioni[sz](e|es|ed|ing)\b", r"\blet'?s dive in\b", r"\bdive (deep|into)\b",
    r"\bdeep dive\b", r"\bin the (ever[- ]evolving|rapidly evolving) (world|landscape)\b", r"\blandscape of\b",
    r"\bharness the power\b", r"\bseamless(ly)?\b", r"\bcutting[- ]edge\b", r"\bsupercharge\b", r"\bmind[- ]blowing\b",
    r"\btapestry\b", r"\bembark\b", r"\belevate\b", r"\bat the end of the day\b", r"\bbuckle up\b",
]
# "fast, simple and powerful": three adjectives in a row (comma list ending in and/or)
TRIAD = re.compile(r"\b(\w+ly )?(\w+(?:ful|ive|ous|ent|ant|ic|al|able|ible|less|y)), (\w+(?:ful|ive|ous|ent|ant|ic|al|able|ible|less|y)),? (and|or) (\w+(?:ful|ive|ous|ent|ant|ic|al|able|ible|less|y))\b", re.I)


def texts(folder: Path) -> list[tuple[str, str]]:
    out = []
    sb = folder / "storyboard.json"
    if sb.exists():
        d = json.loads(sb.read_text(encoding="utf-8"))
        for s in d.get("scenes", []):
            n = s.get("narration", {})
            out.append((f"narration:{s.get('id', '?')}", n.get("en", "") if isinstance(n, dict) else str(n)))
    pk = folder / "package.json"
    if pk.exists():
        d = json.loads(pk.read_text(encoding="utf-8"))
        for i, t in enumerate(d.get("titles", [])):
            out.append((f"title{i + 1}", t.get("text", "") if isinstance(t, dict) else str(t)))
        for k in ("youtube_description", "instagram_caption"):
            if d.get(k):
                out.append((k, d[k]))
    return out


def main() -> int:
    folder = Path(sys.argv[1]) if len(sys.argv) > 1 else None
    if not folder or not folder.is_dir():
        print(json.dumps({"ok": False, "error": "give a draft folder"})); return 2
    items = texts(folder)
    if not items:
        print(json.dumps({"ok": False, "error": "no storyboard.json or package.json"})); return 2
    hits = []
    for where, t in items:
        for pat in BANNED:
            for m in re.finditer(pat, t, re.I):
                hits.append({"where": where, "phrase": m.group(0)})
        for m in TRIAD.finditer(t):
            if all(w[:1].isupper() for w in (m.group(2), m.group(3), m.group(5))):
                continue      # Title Case = a name (e.g. a doc titled "Safety, Privacy, and Security"), not adjectives
            hits.append({"where": where, "phrase": m.group(0), "kind": "three-adjective list"})
    print(json.dumps({"ok": not hits, "checked": len(items), "hits": hits}, ensure_ascii=False, indent=1))
    return 0 if not hits else 1


if __name__ == "__main__":
    sys.exit(main())
