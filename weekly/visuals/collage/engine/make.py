"""Build widescreen paper-cutout visuals for a Tech with Prithi long video.

    python engine/make.py setup                  # once: voices, speech timing model, fonts
    python engine/make.py voice  episodes/<id>   # lines.json -> one wav per line + tl.json (word timings)
    python engine/make.py still  episodes/<id> 1.5 8 20   # stills.jpg at those seconds
    python engine/make.py render episodes/<id>   # final .mp4 + sheet.jpg

Needs Python 3.10+, Node and ffmpeg. Your own recording wins over the computer voice: put g1.wav (named after the
line id) in <episode>/recorded/ and run voice again.
"""
import difflib, json, math, re, shutil, subprocess, sys, tarfile, urllib.request
from pathlib import Path

ENG = Path(__file__).resolve().parent
MODELS = ENG / "models"
VOICES = {"g": ("af_heart", 1.06), "m": ("am_puck", 1.08)}   # girl, mascot
SPOKEN_ELSEWHERE = "ft"   # farmer and Tamil lines: a wav must exist in recorded/
FPS_DRAWN, RATE = 12, 48000


def run(*cmd):
    subprocess.run([str(c) for c in cmd], check=True)


def setup():
    MODELS.mkdir(exist_ok=True)
    run(sys.executable, "-m", "pip", "install", "-q", "kokoro-onnx", "sherpa-onnx", "soundfile", "numpy", "playwright")
    run(sys.executable, "-m", "playwright", "install", "chromium")
    kok = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/"
    for f in ("kokoro-v1.0.int8.onnx", "voices-v1.0.bin"):
        if not (MODELS / f).exists():
            urllib.request.urlretrieve(kok + f, MODELS / f)
    name = "sherpa-onnx-nemo-ctc-en-conformer-small"
    if not (MODELS / name).exists():
        tar = MODELS / "asr.tar.bz2"
        urllib.request.urlretrieve(f"https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/{name}.tar.bz2", tar)
        with tarfile.open(tar) as t:
            t.extractall(MODELS, filter="data")
        tar.unlink()
    npm = shutil.which("npm")
    run(npm, "install", "--prefix", ENG, "--no-save", "@fontsource/bricolage-grotesque", "@fontsource/yellowtail", "@fontsource/noto-sans-tamil")


def voice(ep):
    import numpy as np, sherpa_onnx, soundfile as sf
    from kokoro_onnx import Kokoro
    kok = Kokoro(str(MODELS / "kokoro-v1.0.int8.onnx"), str(MODELS / "voices-v1.0.bin"))
    asr_dir = MODELS / "sherpa-onnx-nemo-ctc-en-conformer-small"
    asr = sherpa_onnx.OfflineRecognizer.from_nemo_ctc(model=str(asr_dir / "model.int8.onnx"), tokens=str(asr_dir / "tokens.txt"))
    norm = lambda w: re.sub(r"[^a-z]", "", w.lower())
    lines, now, out = json.loads((ep / "lines.json").read_text(encoding="utf-8")), .15, []
    for i, (id, who, text) in enumerate(lines):
        words, rec = text.split(), ep / "recorded" / f"{id}.wav"
        if rec.exists():
            x, sr = sf.read(rec)
            x = x.mean(axis=1) if x.ndim > 1 else x
        elif who in SPOKEN_ELSEWHERE:
            sys.exit(f"{id}: put a recording at {rec}")
        else:
            name, speed = VOICES[who]
            x, sr = kok.create(text, voice=name, speed=speed, lang="en-us")
        loud = np.where(abs(x) > .01)[0]
        x = x[max(0, loud[0] - sr // 40):loud[-1] + sr // 10]
        dur = len(x) / sr
        sf.write(ep / f"{id}.wav", x, sr)
        if who in SPOKEN_ELSEWHERE:                         # captions are a translation: spread them over the line
            c = np.cumsum([0] + [len(w) + 1 for w in words])
            start = [dur * .92 * c[j] / c[-1] for j in range(len(words))]
        else:
            s = asr.create_stream(); s.accept_waveform(sr, x.astype("f4")); asr.decode_stream(s)
            heard = []
            for tok, t in zip(s.result.tokens, s.result.timestamps):
                if tok.startswith((" ", "\u2581")) or not heard:
                    heard.append([tok.strip(" \u2581"), t])
                else:
                    heard[-1][0] += tok
            start = [None] * len(words)
            for a, b, n in difflib.SequenceMatcher(None, [norm(w) for w in words], [norm(h[0]) for h in heard], autojunk=False).get_matching_blocks():
                for j in range(n):
                    start[a + j] = max(0, heard[b + j][1] - .04)
            missed = [w for w, s0 in zip(words, start) if s0 is None]
            if len(missed) > 2:
                print(f"  {id}: check this take, not heard clearly: {missed}")
            start[0] = start[0] or 0
            j = 0
            while j < len(words):                           # fill gaps evenly
                if start[j] is None:
                    k = j
                    while k < len(words) and start[k] is None:
                        k += 1
                    end, beg = (start[k] if k < len(words) else dur), start[j - 1]
                    for q in range(j, k):
                        start[q] = beg + (end - beg) * (q - j + 1) / (k - j + 1)
                    j = k
                j += 1
        out.append({"id": id, "who": who, "t": round(now, 3), "d": round(dur, 3), "w": [[w, round(now + s0, 2)] for w, s0 in zip(words, start)]})
        same = i + 1 < len(lines) and lines[i + 1][1] == who
        now += dur + (.22 if same else .13)
        print(f"{id:>4} {len(words):>3} words  {out[-1]['t']:6.2f}s  {text}")
    (ep / "tl.json").write_text(json.dumps({"total": round(now + .5, 2), "lines": out}), encoding="utf-8")
    print(f"total {now + .5:.1f}s..")


def page(ep):
    import numpy as np, soundfile as sf
    tl, env = json.loads((ep / "tl.json").read_text(encoding="utf-8")), {}
    for l in tl["lines"]:
        x, r = sf.read(ep / f"{l['id']}.wav"); n = r // 30
        e = [float(np.sqrt((x[i:i + n] ** 2).mean())) for i in range(0, len(x), n)]
        top = sorted(e)[-min(6, len(e))] or 1
        env[l["id"]] = [round(min(1, q / top), 2) for q in e]
    code = f"const TL={json.dumps(tl)},ENVS={json.dumps(env)};\n" + (ENG / "engine.js").read_text(encoding="utf-8") + (ENG / "quantum.js").read_text(encoding="utf-8") + (ep / "scenes.js").read_text(encoding="utf-8")
    (ep / "index.html").write_text((ENG / "template.html").read_text(encoding="utf-8").replace("/*CODE*/", code), encoding="utf-8")
    return tl


class Browser:
    def __init__(self, ep):
        from playwright.sync_api import sync_playwright
        self.pw = sync_playwright().start(); self.b = self.pw.chromium.launch()
        self.p = self.b.new_page(viewport={"width": 1920, "height": 1080})
        self.p.on("pageerror", lambda e: print("PAGE ERROR:", e))
        self.p.goto((ep / "index.html").as_uri())
        self.p.evaluate("Promise.all([document.fonts.load('80px B'),document.fonts.load('80px Y'),document.fonts.load('80px Ta','\u0ba8')])")
        self.p.wait_for_timeout(300)

    def close(self):
        self.b.close(); self.pw.stop()


def still(ep, times):
    page(ep); br = Browser(ep); files = []
    for i, t in enumerate(times):
        br.p.evaluate(f"seek({float(t)})"); f = ep / f"_s{i}.jpg"; files.append(f)
        br.p.screenshot(path=str(f), type="jpeg", quality=90)
    br.close()
    cols = min(2, len(files))
    run("ffmpeg", "-v", "error", "-y", "-i", ep / "_s%d.jpg", "-vf", f"scale=800:-1,tile={cols}x{math.ceil(len(files) / cols)}", "-frames:v", 1, ep / "stills.jpg")
    for f in files:
        f.unlink()
    print("look at", ep / "stills.jpg")


def sound(ep, tl, events):
    import numpy as np, soundfile as sf
    R, N, rng = RATE, int(RATE * tl["total"]), np.random.default_rng(1)
    mix = np.zeros(N)
    def put(x, t, g=1):
        i = max(0, int(t * R)); x = x[:N - i]; mix[i:i + len(x)] += x * g
    for l in tl["lines"]:
        tmp = ep / "_n.wav"
        run("ffmpeg", "-v", "error", "-y", "-i", ep / f"{l['id']}.wav", "-af", "loudnorm=I=-16:TP=-2", "-ar", R, "-ac", 1, tmp)
        put(sf.read(tmp)[0], l["t"]); tmp.unlink()
    tt = lambda d: np.arange(int(d * R)) / R
    def band(n, lo, hi):
        F, q = np.fft.rfft(n), np.fft.rfftfreq(len(n), 1 / R)
        F *= np.exp(-((np.log(np.maximum(q, 1)) - np.log((lo * hi) ** .5)) / np.log(hi / lo)) ** 2 * 2)
        y = np.fft.irfft(F, len(n)); return y / abs(y).max()
    def make(kind, i):
        if kind == "pop":
            t = tt(.11); return np.sin(2 * np.pi * ([430, 520, 600, 470, 560][i % 5] * t + 1800 * t * t)) * np.exp(-t * 38), .13
        if kind == "whoosh":
            t = tt(.32); return band(rng.normal(size=len(t)), 500, 4000) * np.sin(np.pi * t / .32) ** 2, .14
        if kind == "tick":
            t = tt(.05); return np.sin(2 * np.pi * 1900 * t) * np.exp(-t * 120), .12
        if kind == "buzz":
            t = tt(.32); return np.sign(np.sin(2 * np.pi * 130 * t)) * np.exp(-t * 5) * .35 * np.minimum((.32 - t) / .05, 1), .2
        t = tt(.8); return (np.sin(2 * np.pi * 1046 * t) + .6 * np.sin(2 * np.pi * 1568 * np.maximum(t - .08, 0))) * np.exp(-t * 6) * .5, .13   # ding
    for i, (kind, t) in enumerate(events):
        x, g = make(kind, i); put(x, t, g)
    sf.write(ep / "mix.wav", mix, R)


def render(ep):
    tl = page(ep); br = Browser(ep); events = br.p.evaluate("EV"); total = math.ceil(tl["total"] * FPS_DRAWN)
    sound(ep, tl, events)
    vid = ep / "_video.mp4"
    ff = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "image2pipe", "-framerate", str(FPS_DRAWN), "-c:v", "mjpeg", "-i", "-", "-vf", "fps=30,format=yuv420p",
                           "-c:v", "libx264", "-crf", "18", "-preset", "veryfast", str(vid)], stdin=subprocess.PIPE)
    last = img = None
    for i in range(total):
        br.p.evaluate(f"seek({i}/{FPS_DRAWN}+0.001)"); now = br.p.evaluate("S0.innerHTML+cap.innerHTML")
        if now != last:
            img, last = br.p.screenshot(type="jpeg", quality=92), now
        ff.stdin.write(img)
        if i % 60 == 0:
            print(f"  {i * 100 // total}%", flush=True)
    ff.stdin.close(); br.close()
    if ff.wait():
        sys.exit("ffmpeg failed")
    probe = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(ep / "mix.wav"), "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
    m = json.loads(probe[probe.rindex("{"):probe.rindex("}") + 1])
    af = f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}"
    n = 1
    while (out := ep / f"{ep.name}-v{n}.mp4").exists():   # never overwrite an earlier version
        n += 1
    run("ffmpeg", "-v", "error", "-y", "-i", vid, "-i", ep / "mix.wav", "-map", "0:v", "-map", "1:a", "-af", af, "-ar", RATE, "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", out)
    vid.unlink()
    run("ffmpeg", "-v", "error", "-y", "-i", out, "-vf", f"fps=1,scale=320:-1,tile=6x{math.ceil(tl['total'] / 6)}", "-frames:v", 1, ep / "sheet.jpg")
    print("done:", out, "- now look at", ep / "sheet.jpg")


if __name__ == "__main__":
    a = sys.argv[1:]
    if a[:1] == ["setup"]:
        setup()
    elif len(a) > 1 and a[0] in ("voice", "still", "render"):
        ep = Path(a[1]).resolve()
        voice(ep) if a[0] == "voice" else render(ep) if a[0] == "render" else still(ep, a[2:] or [1])
    else:
        sys.exit(__doc__)
