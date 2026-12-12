"""Chatterbox voice-clone worker. Runs in its own environment (.venv-chatterbox: Chatterbox pins torch 2.6 / numpy<2,
which cannot share .venv-tts). Started by pipeline/chatterbox_tts.py; it loads the model once, voices every job, then
exits, so all of its memory is returned before Whisper and the render start.

  .venv-chatterbox python pipeline/chatterbox_worker.py JOB.json

JOB.json: {"reference": "<wav>", "jobs": [{"text": "...", "seed": 7, "out": "<path>.wav"}, ...]}
Each take: float32 mono WAV at the model's native rate (24 kHz), exactly as Chatterbox delivers it with its default
settings (exaggeration 0.5, cfg_weight 0.5) unless the owner picked one expressiveness setting (job/env
CHATTERBOX_EXAGGERATION, CHATTERBOX_CFG_WEIGHT): no speed, pitch, pause or EQ change. A new seed is a genuinely new take
(Chatterbox samples its speech tokens). Outputs carry Resemble AI's inaudible PerTh watermark.
Weights: ResembleAI/chatterbox (MIT). Runs on the CPU.
"""
import json
import os
import sys
import time


def peak_rss_mb() -> float:
    """Peak memory of this process (Windows: peak working set; macOS/Linux: ru_maxrss)."""
    if os.name == "nt":
        import ctypes
        from ctypes import wintypes

        class PMC(ctypes.Structure):
            _fields_ = [("cb", wintypes.DWORD), ("PageFaultCount", wintypes.DWORD), ("PeakWorkingSetSize", ctypes.c_size_t),
                        ("WorkingSetSize", ctypes.c_size_t), ("QuotaPeakPagedPoolUsage", ctypes.c_size_t),
                        ("QuotaPagedPoolUsage", ctypes.c_size_t), ("QuotaPeakNonPagedPoolUsage", ctypes.c_size_t),
                        ("QuotaNonPagedPoolUsage", ctypes.c_size_t), ("PagefileUsage", ctypes.c_size_t), ("PeakPagefileUsage", ctypes.c_size_t)]
        k32, psapi = ctypes.WinDLL("kernel32"), ctypes.WinDLL("psapi")
        k32.GetCurrentProcess.restype = wintypes.HANDLE          # a 64-bit pseudo-handle: must not be cut to 32 bits
        psapi.GetProcessMemoryInfo.argtypes = [wintypes.HANDLE, ctypes.POINTER(PMC), wintypes.DWORD]
        psapi.GetProcessMemoryInfo.restype = wintypes.BOOL
        c = PMC(); c.cb = ctypes.sizeof(PMC)
        if not psapi.GetProcessMemoryInfo(k32.GetCurrentProcess(), ctypes.byref(c), c.cb):
            raise OSError(ctypes.get_last_error() or "GetProcessMemoryInfo failed")
        return c.PeakWorkingSetSize / 2**20
    import resource
    r = resource.getrusage(resource.RUSAGE_SELF).ru_maxrss
    return r / 2**20 if sys.platform == "darwin" else r / 1024


def say(msg, **kw):
    print("@@C " + json.dumps({"msg": msg, **kw}, ensure_ascii=False), flush=True)


def main():
    job = json.load(open(sys.argv[1], encoding="utf-8"))
    ref = job["reference"]
    if not os.path.exists(ref):
        sys.exit(f"voice reference not found: {ref}")
    t0 = time.time()
    import numpy as np
    import soundfile as sf
    import torch
    torch.set_num_threads(max(1, (os.cpu_count() or 2) - 1))
    from chatterbox.tts import ChatterboxTTS
    model = ChatterboxTTS.from_pretrained(device="cpu")
    model.prepare_conditionals(ref)           # read the reference once, reuse it for every scene
    load_s = time.time() - t0
    say("model loaded", load_s=round(load_s, 1), sr=model.sr)
    synth = 0.0
    for i, j in enumerate(job["jobs"]):
        t = time.time()
        torch.manual_seed(int(j["seed"]))
        with torch.inference_mode():
            kw = {k: float(j[k] if k in j else job[k]) for k in ("exaggeration", "cfg_weight") if k in j or k in job}   # owner-chosen, else defaults
            wav = model.generate(j["text"], **kw)
        a = wav.detach().cpu().numpy().astype(np.float32).reshape(-1)
        os.makedirs(os.path.dirname(os.path.abspath(j["out"])), exist_ok=True)
        sf.write(j["out"], a, model.sr, subtype="FLOAT")
        synth += time.time() - t
        say(f"generated {i + 1}/{len(job['jobs'])}", secs=round(time.time() - t, 1), audio_s=round(len(a) / model.sr, 2))
    say("done", load_s=round(load_s, 1), synth_s=round(synth, 1), peak_mb=round(peak_rss_mb()), sr=model.sr)


if __name__ == "__main__":
    main()
