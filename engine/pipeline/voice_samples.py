"""Render one line in the cloned voice at several Chatterbox settings, to pick one by ear.

    .venv-tts/Scripts/python pipeline/voice_samples.py "<line>" [out_dir]

Writes expr-<exaggeration>-<cfg>.wav to output/voice-samples (git-ignored).
Needs about 3.5 GB of RAM, so don't run it next to a render.
"""
import json
import subprocess
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import chatterbox_tts as cb   # noqa: E402

SETTINGS = [(0.5, 0.5), (0.7, 0.4), (0.9, 0.3)]     # Chatterbox default, then more expressive (cfg lowered to keep the pace)


def main() -> None:
    line = sys.argv[1]
    out = Path(sys.argv[2] if len(sys.argv) > 2 else cb.ROOT / "output" / "voice-samples")
    out.mkdir(parents=True, exist_ok=True)
    ref = cb.reference()
    if not ref.exists():
        sys.exit(f"voice reference missing: {ref}")
    jobs = [{"text": line, "seed": 58820, "exaggeration": e, "cfg_weight": c, "out": str(out / f"expr-{e}-{c}.wav")} for e, c in SETTINGS]
    with tempfile.TemporaryDirectory() as td:
        jf = Path(td) / "job.json"
        jf.write_text(json.dumps({"reference": str(ref), "jobs": jobs}, ensure_ascii=False), encoding="utf-8")
        p = subprocess.run([str(cb.venv_python()), str(Path(__file__).parent / "chatterbox_worker.py"), str(jf)], text=True, encoding="utf-8", errors="replace", capture_output=True)
    for ln in p.stdout.splitlines():
        if ln.startswith("@@C "):
            print(ln[4:])
    if p.returncode:
        sys.exit("worker failed: " + p.stderr[-500:])
    print(json.dumps({"files": [j["out"] for j in jobs]}))


if __name__ == "__main__":
    main()
