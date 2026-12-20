"""Brand end card: the last 2 s of every Short (config/brand.yaml). Rendered on its own and joined after the last spoken
word, so it never covers the lesson and the scenes are not rendered again.

attach(comp, mix, work, job, log)  -> (comp+card, mix+card, {"start", "dur"}) or None when the card is switched off

CLI (add the card to a video whose composite and mix are still in work/):
  end_card.py <output/name> <name> [lang] [mode]
"""
from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import brand  # noqa: E402
import engines  # noqa: E402
import plat  # noqa: E402

FPS = 30


def cut_out(src: Path, out: Path) -> Path:
    """The icon on a transparent background: the flat background colour (read from the corner) becomes alpha, then crop."""
    import numpy as np
    from PIL import Image
    a = np.asarray(Image.open(src).convert("RGB")).astype(np.float32)
    dist = np.abs(a - a[2, 2]).max(axis=2)
    alpha = np.clip((dist - 6) / 60, 0, 1)
    ys, xs = np.where(alpha > 0.5)
    y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    # edge pixels are a blend with the light background: take the background back out, or a pale rim shows on navy
    al = np.maximum(alpha, 1e-3)[..., None]
    rgb = np.where(alpha[..., None] > 0, np.clip((a - a[2, 2] * (1 - al)) / al, 0, 255), 0)
    Image.fromarray(np.dstack([rgb, alpha * 255]).astype(np.uint8)[y0:y1, x0:x1]).save(out)
    return out


def _frames(f: Path) -> int:
    r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-count_packets", "-show_entries", "stream=nb_read_packets",
                        "-of", "csv=p=0", str(f)], capture_output=True, text=True, check=True)
    return int(r.stdout.strip().strip(","))


def _width(f: Path) -> int:
    r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width", "-of", "csv=p=0", str(f)],
                       capture_output=True, text=True, check=True)
    return int(r.stdout.strip().strip(","))


def _timescale(f: Path) -> str:
    r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=time_base", "-of", "csv=p=0", str(f)],
                       capture_output=True, text=True, check=True)
    return r.stdout.strip().strip(",").split("/")[1]


def attach(comp: Path, mix: Path, work: Path, job: str, log: Path):
    card = brand.end_card(brand.load())
    if not card:
        return None
    import numpy as np
    import soundfile as sf
    import sound_design
    pub = engines.REMOTION_DIR / "public" / "jobs" / f"{job}-endcard"
    pub.mkdir(parents=True, exist_ok=True)
    cut_out(Path(card["icon"]), pub / "icon.png")
    props = {**card, "icon": f"jobs/{job}-endcard/icon.png"}
    pf = work / "endcard.props.json"; pf.write_text(json.dumps(props, ensure_ascii=False), encoding="utf-8")
    raw, vid = work / "endcard-raw.mp4", work / "endcard.mp4"
    scale = _width(comp) / 1080              # the composite may be supersampled (2160 px wide): the card must match it to be joined
    cmd = [plat.tool("npx"), "remotion", "render", "src/index.ts", "EndCard", str(raw.resolve()), f"--props={pf.resolve()}", "--concurrency=1",
           "--codec=h264", "--crf=10", "--jpeg-quality=95", "--log=error", "--timeout=120000"]
    engines.run(cmd + ([f"--scale={scale}"] if scale != 1.0 else []), cwd=engines.REMOTION_DIR, log=log)
    engines.run(["ffmpeg", "-y", "-loglevel", "error", "-i", raw, "-map", "0:v:0", "-c", "copy", "-video_track_timescale", _timescale(comp), vid], log=log)
    lst = work / "endcard.txt"
    lst.write_text("".join(f"file '{p.resolve().as_posix()}'\n" for p in (comp, vid)), encoding="utf-8")
    out = comp.with_name(comp.stem + "-card.mp4")
    engines.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lst, "-map", "0:v:0", "-c", "copy", out], log=log)
    n0, n1, n = _frames(comp), _frames(vid), _frames(out)
    if n != n0 + n1:
        raise RuntimeError(f"end card: {n} frames after joining, expected {n0} + {n1}")
    # sound: the mix, then a soft ding as the card lands (no speech: the card is read, not narrated)
    y, sr = sf.read(mix, dtype="float32", always_2d=True)
    start = n0 / FPS
    full = np.zeros((round(n / FPS * sr), y.shape[1]), dtype=np.float32)
    k = min(len(y), len(full)); full[:k] = y[:k]
    fade = min(k, int(0.25 * sr)); full[k - fade:k] *= np.linspace(1, 0, fade, dtype=np.float32)[:, None]     # no click where the music bed ends
    d = sound_design.ding(1174.7) * 0.06
    i = round((start + 0.15) * sr); m = min(len(d), len(full) - i)
    if sr == sound_design.SR and m > 0:
        full[i:i + m] += d[:m, None]
    mix2 = mix.with_name(mix.stem + "-card.wav"); sf.write(mix2, full, sr)
    return out, mix2, {"start": round(start, 3), "dur": round(n1 / FPS, 3), "follow": card["follow"], "code": card["code"], "navy": card["colors"]["navy"]}


def check(final: str, props: dict) -> dict | None:
    """QC "end-card": the card is on screen to the last frame, and the top 250 px / bottom 350 px hold only background."""
    import numpy as np
    c = props.get("endCard")
    if not c:
        return None
    navy = np.array([int(c["navy"].lstrip("#")[i:i + 2], 16) for i in (0, 2, 4)], dtype=np.int16)
    bad, fill = [], []
    for t in (c["start"] + 0.7, c["start"] + 1.3, c["start"] + c["dur"] - 0.1):
        raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-ss", f"{t:.3f}", "-i", final, "-frames:v", "1", "-vf", "scale=1080:1920", "-f", "rawvideo",
                              "-pix_fmt", "rgb24", "-"], capture_output=True).stdout
        if len(raw) != 1080 * 1920 * 3:
            bad.append(f"no frame at {t:.1f}s"); continue
        on = np.abs(np.frombuffer(raw, np.uint8).reshape(1920, 1080, 3).astype(np.int16) - navy).max(axis=2) > 24
        rows = np.where(on.any(axis=1))[0]
        fill.append(float(on[250:1570].mean()))
        if len(rows) and (rows[0] < 250 or rows[-1] >= 1570):
            bad.append(f"content at y {rows[0]}-{rows[-1]} ({t:.1f}s)")
        if fill[-1] < 0.03:
            bad.append(f"card is empty at {t:.1f}s")
    return {"name": "end-card", "pass": not bad and c["dur"] >= 1.9,
            "detail": f"{c['dur']:.1f} s from {c['start']:.1f}s ('{c['follow']}' / '{c['code']}'); safe zones y<250 and y>=1570: {'; '.join(bad) or 'clear'}",
            "fix": "EndCard.tsx layout / config/brand.yaml end_card"}


if __name__ == "__main__":
    root, name = Path(sys.argv[1]), sys.argv[2]
    lang = sys.argv[3] if len(sys.argv) > 3 else "en"
    mode = sys.argv[4] if len(sys.argv) > 4 else "fast"
    work = root / "work"; log = work / f"pipeline-{lang}.log"
    r = attach(work / f"composite-{lang}.mp4", work / f"mix-{lang}.wav", work, name, log)
    if not r:
        sys.exit("end card is switched off in config/brand.yaml")
    comp, mix, info = r
    pf = work / f"props-{lang}.json"; props = json.loads(pf.read_text(encoding="utf-8")); props["endCard"] = info
    pf.write_text(json.dumps(props, ensure_ascii=False), encoding="utf-8")
    final = root / "final" / f"{name}.mp4"
    engines.finish(comp, mix, final, log, sharpen=True, denoise=False, mode=mode, size=(1080, 1920))
    print(json.dumps({"final": str(final), "endCard": info}, ensure_ascii=False))
