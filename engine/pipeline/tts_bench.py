"""Time a TTS backend on one line: wall time (model load + speech) and peak RAM of the process doing the work.
Runs in .venv-tts. Uses a fresh seed so the on-disk take cache is never hit.

  video.py tts-bench [--backends kokoro,chatterbox] [--text T]
Writes output/voice-test/bench-<backend>.wav and output/voice-test/bench.json; Whisper-checks each take.
"""
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import plat; plat.ensure_utf8()  # noqa: E401,E702
import argparse
import json
import subprocess
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "output" / "voice-test"


def kokoro_child(text, seed, out):
    """Runs in its own process so its peak RAM is Kokoro's alone."""
    import soundfile as sf
    from chatterbox_worker import peak_rss_mb      # stdlib-only helper
    t0 = time.time()
    import kokoro_tts
    from voice_worker import SR, trim_edges
    tts = kokoro_tts.KokoroTTS(); tts._pipe(kokoro_tts.default_voice("en")[0])
    load = time.time() - t0; t1 = time.time()
    a = trim_edges(tts.say(text, "en", seed, None))
    synth = time.time() - t1
    sf.write(out, a, SR)
    print("@@B " + json.dumps({"load_s": round(load, 1), "synth_s": round(synth, 1), "peak_mb": round(peak_rss_mb()), "audio_s": round(len(a) / SR, 1)}))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--backends", default="kokoro,chatterbox"); ap.add_argument("--text")
    ap.add_argument("--_child", help=argparse.SUPPRESS); ap.add_argument("--_seed", type=int, help=argparse.SUPPRESS)
    a = ap.parse_args()
    from kokoro_voices import TEST_LINE
    import textnorm
    text = textnorm.speak_numbers_en(a.text or TEST_LINE)
    if a._child == "kokoro":
        return kokoro_child(text, a._seed, str(OUT / "bench-kokoro.wav"))
    OUT.mkdir(parents=True, exist_ok=True)
    seed = int(time.time()) % 100000
    res = {}
    for be in a.backends.split(","):
        print(f"\n== {be}", flush=True)
        t0 = time.time()
        if be == "kokoro":
            r = subprocess.run([sys.executable, __file__, "--_child", "kokoro", "--_seed", str(seed)] + (["--text", a.text] if a.text else []), cwd=ROOT, capture_output=True, text=True, encoding="utf-8", errors="replace")
            line = next((l for l in r.stdout.splitlines() if l.startswith("@@B ")), None)
            if not line:
                res[be] = {"error": (r.stderr or r.stdout)[-400:]}; print(res[be]["error"]); continue
            d = json.loads(line[4:])
        elif be == "chatterbox":
            import soundfile as sf
            import chatterbox_tts
            from voice_worker import SR, trim_edges
            try:
                tts = chatterbox_tts.ChatterboxTTS()
                aud = trim_edges(tts.say_many([(text, seed)], progress=lambda x: print("  ", x["msg"], flush=True))[0])
            except Exception as e:
                res[be] = {"error": str(e)[-600:]}; print(res[be]["error"]); continue
            sf.write(OUT / "bench-chatterbox.wav", aud, SR)
            s = tts.stats
            d = {"load_s": s.get("load_s"), "synth_s": s.get("synth_s"), "peak_mb": s.get("peak_mb"), "audio_s": round(len(aud) / SR, 1)}
        else:
            print("skipped (only kokoro and chatterbox run locally)"); continue
        d["wall_s"] = round(time.time() - t0, 1)
        d["realtime_x"] = round(d["synth_s"] / max(0.1, d["audio_s"]), 2)
        res[be] = d
        print(f"   {d}", flush=True)
    import gc; gc.collect()
    from voice_worker import score
    for be, d in res.items():
        if "error" not in d:
            s = score(OUT / f"bench-{be}.wav", text, "en"); d.update(cer=s["cer"], whisper_ok=s["ok"])
    (OUT / "bench.json").write_text(json.dumps({"seed": seed, "text": text, "results": res}, indent=1), encoding="utf-8")
    print("\n" + json.dumps(res, indent=1))


if __name__ == "__main__":
    main()
