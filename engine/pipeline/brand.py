"""The channel's brand facts, read from config/brand.yaml at the repo root (never hard-coded elsewhere).

load()                          the whole file as a dict ({} if it is missing: the engine then works unbranded)
end_card(b)                     what the end card shows, or None when it is switched off
instagram_caption(b, hook, teaches, hashtags)   the owner's caption template (2026-12-20)

CLI: brand.py caption <package.json>      prints the Instagram caption built from package["instagram"]
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
FILE = REPO / "config" / "brand.yaml"


def load() -> dict:
    if not FILE.exists():
        return {}
    import yaml
    return yaml.safe_load(FILE.read_text(encoding="utf-8")) or {}


def _fill(text: str, b: dict) -> str:
    return text.replace("{instagram_handle}", b["instagram"]["handle"]).replace("{instagram_name}", b["instagram"]["name"])


def end_card(b: dict) -> dict | None:
    e = b.get("end_card") or {}
    if not e.get("enabled"):
        return None
    return {"seconds": float(e.get("seconds", 2)), "follow": _fill(e["follow"], b), "handle": b["instagram"]["handle"],
            "code": _fill(e["code"], b), "colors": b["colors"], "fonts": b["fonts"], "icon": str(REPO / b["assets"]["icon"])}


def hashtags(b: dict, extra: list[str]) -> list[str]:
    c = b["instagram_caption"]
    tags = list(dict.fromkeys("#" + t.lstrip("#").lower() for t in [*c["base_hashtags"], *extra]))[: c["max_hashtags"]]
    if len(tags) < c["min_hashtags"]:
        raise ValueError(f"only {len(tags)} hashtags; the caption needs {c['min_hashtags']}-{c['max_hashtags']} relevant ones")
    return tags


def instagram_caption(b: dict, hook: str, teaches: list[str], extra_tags: list[str]) -> dict:
    """Hook line, 2-3 lines on what the episode teaches, code line, follow line, then 5-8 hashtags."""
    if not 2 <= len(teaches) <= 3:
        raise ValueError(f"the caption needs 2-3 'teaches' lines, got {len(teaches)}")
    c = b["instagram_caption"]
    body = "\n\n".join([hook.strip(), "\n".join(t.strip() for t in teaches), _fill(c["code"], b) + "\n" + _fill(c["follow"], b)])
    return {"caption": body, "hashtags": hashtags(b, extra_tags)}


if __name__ == "__main__":
    if len(sys.argv) != 3 or sys.argv[1] != "caption":
        sys.exit(__doc__)
    ig = json.loads(Path(sys.argv[2]).read_text(encoding="utf-8"))["instagram"]
    k = instagram_caption(load(), ig["hook"], ig["teaches"], ig["hashtags"])
    sys.stdout.reconfigure(encoding="utf-8")
    print(k["caption"] + "\n\n" + " ".join(k["hashtags"]))
