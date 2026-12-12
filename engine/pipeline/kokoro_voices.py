"""Kokoro voices (local TTS): listen and choose the narrator. Runs in .venv-tts.

  video.py kokoro-voices list                         voices in config/voices.json ("kokoro"), * = narrator
  video.py kokoro-voices test [ID ...] [--text T]     render the same line in each voice -> output/voice-test/<ID>.wav,
                                                      Whisper-check it like a real take (default: af_heart af_bella am_michael)
  video.py kokoro-voices use ID                       make ID the narrator (config/voices.json kokoro.final)
"""
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import plat; plat.ensure_utf8()  # noqa: E401,E702
import argparse
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REG = ROOT / "config" / "voices.json"
TEST_LINE = ("Every day, satellites circle the Earth and photograph almost every corner of it. NASA shares much of that "
             "data for free. Heat sensors in orbit can spot a new wildfire from hundreds of kilometers up, often within "
             "hours. So how does a simple program read those images and warn people early? Let's find out.")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    sub.add_parser("list")
    t = sub.add_parser("test"); t.add_argument("ids", nargs="*"); t.add_argument("--text", default=TEST_LINE)
    u = sub.add_parser("use"); u.add_argument("id")
    a = ap.parse_args()
    v = json.loads(REG.read_text(encoding="utf-8")); k = v["kokoro"]

    if a.cmd == "list":
        for vid, e in k["voices"].items():
            print(f"{'*' if vid == k.get('final') else ' '} {vid:12} {e['name']:8} {e['gender']:6} {e['accent']:8} grade {e['grade']}")
        if not k.get("final"):
            print("\nNo narrator chosen yet (af_heart is used). Pick one: video.py kokoro-voices use ID")
        return 0

    if a.cmd == "use":
        if a.id not in k["voices"]:
            sys.exit(f"unknown voice {a.id!r}; choose one of: {', '.join(k['voices'])}")
        k["final"] = a.id; k["languages"]["en"] = a.id
        REG.write_text(json.dumps(v, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        print(f"Narrator: {a.id} ({k['voices'][a.id]['name']}) saved in config/voices.json")
        return 0

    import gc
    import soundfile as sf
    import kokoro_tts
    import textnorm
    from voice_worker import SR, score, trim_edges
    ids = a.ids or ["af_heart", "af_bella", "am_michael"]
    out = ROOT / "output" / "voice-test"; out.mkdir(parents=True, exist_ok=True)
    (out / "line.txt").write_text(a.text + "\n", encoding="utf-8")
    tts = kokoro_tts.KokoroTTS(); files = []
    spoken = textnorm.speak_numbers_en(a.text)
    for vid in ids:
        audio = trim_edges(tts.say(spoken, "en", 7, vid))
        f = out / f"{vid}.wav"; sf.write(f, audio, SR); files.append((vid, f, len(audio) / SR))
        print(f"rendered {vid}: {len(audio) / SR:.1f} s", flush=True)
    tts.unload(); gc.collect()
    print("\nWhisper re-listen check (same check every real take gets):")
    for vid, f, dur in files:
        s = score(f, a.text, "en")
        print(f"  {vid:12} {dur:5.1f} s  CER {s['cer']:.3f}  {'ok' if s['ok'] else 'REDO: ' + '; '.join(s['issues'])}")
    print(f"\nListen: {out}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
