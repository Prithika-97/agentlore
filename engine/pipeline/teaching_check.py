"""Teaching-voice check (owner's rules, 2026-12-19: "it still sounds like it's reading headlines, not teaching").

Flags, in the narration and in the on-screen headlines (lore.heads / headline):
  1. a sentence without a finite verb: headline fragments such as "The mistake? Calling everything an agent." fail;
     a command ("Use a workflow.") counts as a sentence.
  2. a list the script announces ("You have three options") but does not walk through item by item, each item opening
     its own sentence with a signpost: "Option one is...", "Option two is..." (or "First, ... Second, ...").

Runs with spaCy (en_core_web_sm, in .venv-tts). English only; other languages are skipped.
Usage: python pipeline/teaching_check.py <storyboard.json | props.json>   -> prints JSON, exit 1 on problems
"""
import json
import re
import sys

NUM = {"two": 2, "three": 3, "four": 4, "five": 5, "six": 6, "seven": 7, "2": 2, "3": 3, "4": 4, "5": 5, "6": 6, "7": 7}
ORD = {"one": 1, "two": 2, "three": 3, "four": 4, "five": 5, "six": 6, "seven": 7, "1": 1, "2": 2, "3": 3, "4": 4, "5": 5, "6": 6, "7": 7,
       "first": 1, "second": 2, "third": 3, "fourth": 4, "fifth": 5, "sixth": 6, "seventh": 7}
LISTY = r"(options?|reasons?|ways?|steps?|things?|types?|kinds?|mistakes?|rules?|questions?|parts?|layers?|patterns?|choices?|levels?|signs?|problems?|fixes?|jobs?)"

_nlp = None


def nlp():
    global _nlp
    if _nlp is None:
        import spacy
        _nlp = spacy.load("en_core_web_sm")
    return _nlp


def text_of(x, lang="en"):
    if isinstance(x, dict):
        return x.get(lang) or x.get("en") or ""
    return str(x or "")


def has_finite_verb(sent) -> bool:
    for t in sent:
        if t.tag_ in ("VBZ", "VBP", "VBD", "MD"):
            return True
        if "Fin" in t.morph.get("VerbForm"):
            return True
        if t.tag_ == "VB" and (t.dep_ == "ROOT" or t.i == sent.start):     # a command: "Use a workflow."
            return True
    return False


def sentences(text: str) -> list:
    # quoted speech stays inside its sentence: "told a customer: "please contact support.""
    clean = re.sub(r"[“”\"]", "", text.replace("*", ""))
    return [s for s in nlp()(clean).sents if re.search(r"\w", s.text)]


def verbless(text: str) -> list:
    return [s.text.strip() for s in sentences(text) if not has_finite_verb(s)]


def unwalked_lists(narr: list) -> list:
    """narr: narration of every scene in order. An announced list must be followed by its N signposted items."""
    issues = []
    full = " ".join(narr)
    sents = [s.text.strip() for s in sentences(full)]
    for i, s in enumerate(sents):
        m = re.search(r"\b(two|three|four|five|six|seven|[2-7])\s+(?:\w+\s+)?" + LISTY + r"\b", s, re.I)
        if not m or re.match(r"^(option|reason|way|step)\s", s, re.I):
            continue
        n = NUM[m.group(1).lower()]; noun = m.group(2).lower().rstrip("s")
        seen = set()
        for t in sents[i + 1:i + 1 + 3 * n]:
            mm = re.match(r"^(?:and\s+|so\s+|now,?\s+)?(?:(?:" + noun + r"|the)\s+)?(one|two|three|four|five|six|seven|[1-7]|first|second|third|fourth|fifth|sixth|seventh)\b", t, re.I)
            if mm:
                seen.add(ORD[mm.group(1).lower()])
        missing = [k for k in range(1, n + 1) if k not in seen]
        if missing:
            issues.append(f"announces '{m.group(0)}' but does not walk through item(s) {missing} one by one "
                          f"(each item opens its own sentence: '{noun.capitalize()} one is ...')")
    return issues


def check(board: dict, lang: str = "en") -> dict:
    if lang != "en":
        return {"name": "teaching", "pass": True, "detail": f"not measured for {lang}"}
    narr = [text_of(sc.get("narration"), lang) for sc in board.get("scenes", [])]
    issues = []
    for sc, tx in zip(board.get("scenes", []), narr):
        for s in verbless(tx):
            issues.append(f"{sc.get('id')}: narration sentence without a verb: '{s}'")
        heads = ((sc.get("lore") or {}).get("heads")) or [{"text": sc.get("headline")}]
        for h in heads:
            ht = text_of(h.get("text"), lang).replace("*", "")
            if not ht:
                continue
            # an on-screen label ("Option 1: Chatbot", "Fixed steps → workflow") is fine; a headline sentence needs a verb
            if len(ht.split()) > 3 and not re.search(r"→|->", ht):
                for s in verbless(ht):
                    issues.append(f"{sc.get('id')}: on-screen headline without a verb: '{s}'")
    issues += unwalked_lists(narr)
    return {"name": "teaching", "pass": not issues, "issues": issues,
            "detail": f"{len(issues)} teaching-voice problems" + ("; " + "; ".join(issues[:3]) if issues else ""),
            "fix": "speak in complete sentences; signpost every announced list item by item ('Option one is ...')"}


if __name__ == "__main__":
    d = json.load(open(sys.argv[1], encoding="utf-8"))
    r = check(d, d.get("lang", "en") if isinstance(d.get("lang"), str) else "en")
    print(json.dumps(r, ensure_ascii=False, indent=1))
    sys.exit(0 if r["pass"] else 1)
