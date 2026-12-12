"""Local text-to-speech with Kokoro-82M (runs in .venv-tts, on the CPU; no API key, no credits).

Weights: hexgrad/Kokoro-82M on Hugging Face, Apache-2.0 (commercial use allowed). Downloaded once (about 330 MB) into the
Hugging Face cache on first use. Voice registry: the "kokoro" section of config/voices.json.

Same contract as the ElevenLabs class in voice_worker.py: say(text, lang, seed, voice, prev_text, next_text) returns one
take for one scene as float32 mono at 24 kHz (Kokoro's native rate, the pipeline's SR). The voice is used exactly as
Kokoro delivers it: speed 1.0, no re-pacing, no EQ. A new take is a new seed (Kokoro's vocoder draws random noise, so the
seed changes the take slightly); the seed also makes every take reproducible, and takes are cached on disk.
prev_text / next_text are accepted for compatibility and not used (Kokoro has no context conditioning).
"""
from __future__ import annotations

import gc
import hashlib
import json
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
REPO = "hexgrad/Kokoro-82M"
SR = 24000
LICENSE_NOTE = "Narration voice: Kokoro-82M (hexgrad/Kokoro-82M), Apache License 2.0"


def registry() -> dict:
    return json.loads((ROOT / "config" / "voices.json").read_text(encoding="utf-8")).get("kokoro") or {}


def default_voice(lang: str = "en") -> str:
    r = registry()
    return (r.get("languages") or {}).get(lang) or r.get("final") or "af_heart"


def voice_ids() -> dict:
    return registry().get("voices") or {}


def resolve(voice: str | None, lang: str = "en") -> str:
    """A Kokoro voice ID ('af_heart'), 'kokoro:<id>', or its display name -> the Kokoro voice ID. Anything else (an
    ElevenLabs key, a character description) -> a registry voice of the matching gender, stable for the same text."""
    import re
    reg = voice_ids()
    if not voice:
        return default_voice(lang)
    v = voice.split(":", 1)[1] if voice.startswith("kokoro:") else voice
    if v in reg or re.fullmatch(r"[abefhijpz][fm]_[a-z]+", v):
        return v
    for k, e in reg.items():
        if v.lower() == str(e.get("name", "")).lower():
            return k
    fem = bool(re.search(r"\b(woman|female|girl|queen|lady|she|her|mother|princess)\b", v.lower()))
    dv = default_voice(lang)
    pool = sorted(k for k, e in reg.items() if e.get("gender") == ("female" if fem else "male") and k != dv) or [dv]
    return pool[int(hashlib.md5(v.encode()).hexdigest(), 16) % len(pool)]


class KokoroTTS:
    def __init__(self):
        self._pipes = {}

    def _pipe(self, lang_code: str):
        if lang_code not in self._pipes:
            from kokoro import KPipeline
            self._pipes[lang_code] = KPipeline(lang_code=lang_code, repo_id=REPO)
        return self._pipes[lang_code]

    def unload(self):
        """Free the model before Whisper loads (8 GB machines)."""
        self._pipes.clear(); gc.collect()

    def say(self, text, lang, seed, voice, prev_text=None, next_text=None):
        if lang != "en":
            raise RuntimeError(f"Kokoro backend is set up for English only (got lang={lang!r}); Tamil will use Indic Parler-TTS")
        vid = resolve(voice, lang)
        h = hashlib.md5(json.dumps(["kokoro-v1.0", vid, text, int(seed)], ensure_ascii=False).encode()).hexdigest()[:16]
        cache = ROOT / "output" / ".cache" / "kokoro" / f"{h}.npy"
        if cache.exists():
            return np.load(cache)
        import torch
        torch.manual_seed(int(seed))
        parts = []
        # one request per scene: the whole narration at once (split only where the text itself has line breaks;
        # Kokoro splits very long text at punctuation by itself)
        for res in self._pipe(vid[0])(text, voice=vid, speed=1.0, split_pattern=r"\n+"):
            a = res.audio if hasattr(res, "audio") else res[2]
            if a is not None:
                parts.append(a.detach().cpu().numpy().astype(np.float32).reshape(-1))
        if not parts:
            raise RuntimeError(f"Kokoro returned no audio for: {text[:60]!r}")
        audio = np.concatenate(parts)
        cache.parent.mkdir(parents=True, exist_ok=True); np.save(cache, audio)
        return audio
