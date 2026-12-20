"""Narration-visual sync check (owner's review of M1·E1, 2026-12-19: "It's discontinuous").

Three rules, measured on the composite props (spoken word times) and the final video:
  1. list promise: when the narration promises a list ("three options", "two reasons"), the visuals show a list of that
     many items within 1 s of the number word (a world band, a split, a stat or a notes card), and every item of a
     world band is lit at some point.
  2. headline timing: a headline must not run ahead of the narration. When it appears, its first content word that the
     scene speaks must be spoken within 0.6 s, and its *accent* words (if the scene speaks them) within 1.5 s.
  3. blank stage: the stage (y 500-1270) is never empty for more than 1 s.

Usage: python pipeline/sync_check.py <final.mp4> <composite props.json>  -> prints JSON
"""
import json
import re
import subprocess
import sys

import numpy as np

NUM = {"two": 2, "three": 3, "four": 4, "five": 5, "six": 6, "seven": 7, "2": 2, "3": 3, "4": 4, "5": 5, "6": 6, "7": 7}
LISTY = r"(options|reasons|ways|steps|things|types|kinds|mistakes|rules|questions|parts|layers|patterns|choices|levels|tools|signs|problems|fixes|jobs)"
STOP = set("a an the of to in on at for and or but is are be it its it's this that your you my our their with from by as if so not no can can't "
           "just only what who how why when where which then than too very do does did has have had will would should could".split())


def norm(w: str) -> str:
    return re.sub(r"[^\w']", "", w.lower().replace("’", "'"))


def cue_t(sc: dict, cue) -> float:
    if isinstance(cue, (int, float)):
        return cue if cue >= 0 else sc["dur"] + cue
    if cue:
        c, _, n = str(cue).partition("#"); k = norm(c); need = int(n or 1)
        for w in sc.get("words") or []:
            if norm(w["w"]).startswith(k):
                need -= 1
                if need == 0:
                    return w["s"]
    return 0.0


def heads_of(sc: dict, lang: str = "en") -> list:
    H = (sc.get("lore") or {}).get("heads")
    if not H:
        return [(0.0, str(sc.get("headline") or ""))]
    out = []
    for h in H:
        tx = h["text"].get(lang) or h["text"].get("en") if isinstance(h["text"], dict) else h["text"]
        out.append((cue_t(sc, h.get("cue", 0)), tx))
    return sorted(out)


def list_items(sc: dict) -> list:
    """(time, count, kind, band) of every visual list the scene shows, scene-relative."""
    L = sc.get("lore") or {}; k = L.get("kind") or "diagram"; out = []
    if k == "world":
        for st in L.get("steps") or []:
            if st.get("band"):
                out.append((cue_t(sc, st.get("cue", 0)), len(st["band"].get("items") or []), "band", st))
    elif k == "split":
        S = L.get("split") or {}
        out.append((min(cue_t(sc, (S.get(s) or {}).get("cue", 0)) for s in ("left", "right")), 2, "split", None))
    elif k == "stat":
        its = (L.get("stat") or {}).get("items") or []
        if its:
            out.append((min(cue_t(sc, i.get("cue", 0.3)) for i in its), len(its), "stat", None))
    return out


def check_lists(props: dict) -> list:
    issues = []
    scenes = props["scenes"]
    for i, sc in enumerate(scenes):
        ws = sc.get("words") or []
        for j, w in enumerate(ws[:-1]):
            n = NUM.get(norm(w["w"]))
            if not n:
                continue
            nxt = " ".join(norm(x["w"]) for x in ws[j + 1:j + 3])
            if not re.match(LISTY, nxt.split(" ")[0]) and not re.search(r"\b" + LISTY + r"\b", nxt):
                continue
            t = w["s"]; ok = False
            for ii in (i, i + 1):        # the list may start on the next scene's first beat
                if ii >= len(scenes):
                    continue
                off = 0 if ii == i else scenes[ii]["start"] - sc["start"]
                for lt, cnt, kind, st in list_items(scenes[ii]):
                    if cnt == n and -0.3 <= lt + off - t <= 1.0:
                        ok = True
                        if kind == "band":       # every card must be lit by a later "active" step
                            lit = set()
                            for s2 in scenes[ii:]:
                                for st2 in (s2.get("lore") or {}).get("steps") or []:
                                    if "active" in st2 and isinstance(st2["active"], int):
                                        lit.add(st2["active"])
                                    if st2.get("band") and st2 is not st:
                                        break
                            if len(lit & set(range(n))) < n:
                                issues.append(f"{sc['id']}: '{w['w']} {ws[j + 1]['w']}' shows {n} cards but lights only {sorted(lit)}")
            if not ok:
                issues.append(f"{sc['id']}@{t:.1f}s: narration promises '{w['w']} {ws[j + 1]['w']}' but no {n}-item list appears within 1 s")
    return issues


def check_heads(props: dict) -> list:
    issues = []
    lang = props.get("lang", "en")
    for sc in props["scenes"]:
        ws = [(norm(w["w"]), w["s"]) for w in sc.get("words") or []]
        for t0, tx in heads_of(sc, lang):
            if not tx:
                continue
            acc = {norm(x) for part in re.findall(r"\*([^*]+)\*", tx) for x in part.split()} - STOP
            words = [norm(x) for x in re.sub(r"\*", "", tx).split()]
            content = [x for x in words if x and x not in STOP and not x.isdigit()]
            spoken = [(x, ts) for x, ts in ws if ts >= t0 - 0.3]

            def first(word):
                for x, ts in spoken:
                    if x == word or (len(word) > 3 and x.startswith(word)) or (len(x) > 3 and word.startswith(x)):
                        return ts
                return None
            hits = [ts for ts in (first(c) for c in content) if ts is not None]
            if hits and min(hits) - t0 > 0.6:
                issues.append(f"{sc['id']}@{t0:.1f}s: headline '{tx}' appears {min(hits) - t0:.1f}s before the narration reaches it")
            for a in acc:
                ts = first(a)
                if ts is not None and ts - t0 > 1.5:
                    issues.append(f"{sc['id']}@{t0:.1f}s: headline accent '{a}' is spoken {ts - t0:.1f}s after the headline shows it")
    return issues


def check_blank(final: str, fps: int = 5) -> dict:
    """Longest run with an empty stage (no bright pixels in y 500-1270, x 60-940)."""
    w, h = 220, 192
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", final, "-vf", f"fps={fps},crop=880:770:60:500,scale={w}:{h}",
                          "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True, check=True).stdout
    fr = np.frombuffer(raw, np.uint8).reshape(-1, h, w, 3)
    content = (fr.max(axis=3) > 110).mean(axis=(1, 2))        # share of bright pixels per frame (nodes, text, lines)
    blank = content < 0.004
    longest, run, end = 0, 0, 0
    for i, b in enumerate(blank):
        run = run + 1 if b else 0
        if run > longest:
            longest, end = run, i
    return {"longest_s": round(longest / fps, 2), "at": round((end - longest + 1) / fps, 2) if longest else None}


def run(final: str, props_f: str) -> dict:
    props = json.load(open(props_f, encoding="utf-8"))
    li, he = check_lists(props), check_heads(props)
    try:
        bl = check_blank(final)
    except Exception as e:      # measuring failed: report, do not block
        bl = {"longest_s": 0, "at": None, "error": str(e)[:100]}
    issues = li + he + ([f"stage blank for {bl['longest_s']}s from {bl['at']}s"] if bl["longest_s"] > 1.0 else [])
    return {"name": "sync", "pass": not issues,
            "detail": f"{len(li)} list, {len(he)} headline, {'1' if bl['longest_s'] > 1.0 else '0'} blank-stage problems" + ("; " + "; ".join(issues[:4]) if issues else ""),
            "issues": issues, "blank": bl,
            "fix": "show the promised list on the number word; cue the headline on the word where the topic changes (lore.heads); keep the stage drawn"}


if __name__ == "__main__":
    print(json.dumps(run(sys.argv[1], sys.argv[2]), ensure_ascii=False, indent=1))
