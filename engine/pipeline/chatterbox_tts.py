"""Chatterbox (Resemble AI, MIT) voice cloning of the channel owner's own voice: TTS_BACKEND=chatterbox.

Imported by voice_worker.py in .venv-tts; the model itself runs in .venv-chatterbox through pipeline/chatterbox_worker.py
(one short-lived process per batch, so nothing stays in memory when Whisper and the render run).
Reference recording: config/voices.json "chatterbox.reference" (path relative to the engine folder, default
../my_voice.wav). It is personal data: git-ignored, never copied into output/ or logs.
Only the owner's own voice, recorded with their consent, may be used as the reference.
"""
from __future__ import annotations

import hashlib
import json
import os
import subprocess
import tempfile
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
SR = 24000
LICENSE_NOTE = "Narration voice: the channel owner's own voice, generated with Chatterbox (Resemble AI, MIT licence); PerTh-watermarked AI audio"


def registry() -> dict:
    return json.loads((ROOT / "config" / "voices.json").read_text(encoding="utf-8")).get("chatterbox") or {}


def reference() -> Path:
    return (ROOT / (registry().get("reference") or "../my_voice.wav")).resolve()


def venv_python() -> Path:
    import plat
    return plat.venv_python(".venv-chatterbox")


def _ref_hash(p: Path) -> str:
    return hashlib.md5(p.read_bytes()).hexdigest()[:12]



def _expr() -> dict:
    """The owner's chosen expressiveness (owner request 2026-12-12: warmer, less monotone). One setting for every Short,
    picked by the owner from side-by-side samples; set in .env as CHATTERBOX_EXAGGERATION / CHATTERBOX_CFG_WEIGHT.
    Unset = Chatterbox defaults (0.5 / 0.5)."""
    out = {}
    for k, env in (("exaggeration", "CHATTERBOX_EXAGGERATION"), ("cfg_weight", "CHATTERBOX_CFG_WEIGHT")):
        v = os.environ.get(env)
        if v:
            out[k] = float(v)
    return out


def _expr_key() -> list:
    e = _expr()
    return [e] if e else []      # default settings keep the old cache keys

class ChatterboxTTS:
    name = "Chatterbox (own voice, local)"

    def __init__(self):
        self.ref = reference()
        if not self.ref.exists():
            raise RuntimeError(f"voice reference missing: {self.ref} (see config/voices.json chatterbox.reference)")
        if not venv_python().exists():
            raise RuntimeError(".venv-chatterbox is missing: run setup (requirements-chatterbox.txt)")
        self.refh = _ref_hash(self.ref)
        self.stats = {}

    def _cache(self, text, seed):
        h = hashlib.md5(json.dumps(["chatterbox-0.1.7", self.refh, text, int(seed)] + _expr_key(), ensure_ascii=False).encode()).hexdigest()[:16]
        return ROOT / "output" / ".cache" / "chatterbox" / f"{h}.wav"

    def say_many(self, items, progress=None):
        """items: [(text, seed)] -> [float32 mono 24 kHz arrays], in order. One worker process for the whole batch."""
        import soundfile as sf
        todo = [{"text": t, "seed": int(s), "out": str(self._cache(t, s))} for t, s in items if not self._cache(t, s).exists()]
        if todo:
            with tempfile.TemporaryDirectory() as td:
                jf = Path(td) / "job.json"
                jf.write_text(json.dumps({"reference": str(self.ref), "jobs": todo, **_expr()}, ensure_ascii=False), encoding="utf-8")
                env = dict(os.environ, PYTHONUTF8="1", PYTHONIOENCODING="utf-8")
                p = subprocess.Popen([str(venv_python()), str(ROOT / "pipeline" / "chatterbox_worker.py"), str(jf)], cwd=ROOT, env=env,
                                     stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, encoding="utf-8", errors="replace")
                # Time limit (CHATTERBOX_MAX_MIN, default 30): CPU cloning is slow (~17 min per 60 s on a 7 GB PC).
                # Past the limit the worker is stopped; the caller falls back to Kokoro. Finished takes stay cached.
                import threading
                limit_min = float(os.environ.get("CHATTERBOX_MAX_MIN") or 30)
                timed_out = threading.Event()
                def _stop():
                    timed_out.set(); p.kill()
                timer = threading.Timer(limit_min * 60, _stop); timer.daemon = True; timer.start()
                tail = []
                for line in p.stdout:
                    line = line.rstrip(); tail = (tail + [line])[-15:]
                    if line.startswith("@@C "):
                        d = json.loads(line[4:])
                        if d["msg"] == "done":
                            self.stats = d
                        elif progress:
                            progress(d)
                rc = p.wait(); timer.cancel()
                if timed_out.is_set():
                    raise RuntimeError(f"Chatterbox stopped after the {limit_min:g}-minute limit (CHATTERBOX_MAX_MIN)")
                if rc != 0:
                    raise RuntimeError("Chatterbox worker failed: " + " | ".join(l for l in tail if not l.startswith("@@C"))[-600:])
        out = []
        for t, s in items:
            a, sr = sf.read(self._cache(t, s), dtype="float32")
            if sr != SR:      # format conversion only (the pipeline's rate); delivery is unchanged
                import librosa
                a = librosa.resample(a, orig_sr=sr, target_sr=SR).astype(np.float32)
            out.append(a.reshape(-1))
        return out

    def say(self, text, lang, seed, voice=None, prev_text=None, next_text=None):
        if lang != "en":
            raise RuntimeError(f"Chatterbox backend is set up for English only (got lang={lang!r})")
        return self.say_many([(text, seed)])[0]
