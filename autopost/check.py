"""Last check before a video goes to Telegram:  python autopost/check.py <outbox>/<date>/<slot>"""
import json, re, subprocess, sys
from pathlib import Path


def problems(folder, posted=()):
    out, folder = [], Path(folder)
    post = json.loads((folder / "post.json").read_text(encoding="utf-8"))
    for k in ("marker", "topic", "instagram_caption", "youtube_title", "youtube_description", "sources"):
        if not post.get(k):
            out.append(f"post.json: {k} is empty")
    if out:
        return out
    ig, yt = post["instagram_caption"], post["youtube_title"] + "\n" + post["youtube_description"]
    if len(post["youtube_title"]) > 100: out.append("YouTube title is over 100 characters")
    if re.search(r"[<>]", post["youtube_title"]): out.append("YouTube title has < or >")
    if len(ig) > 2200: out.append("Instagram caption is over 2200 characters")
    tags = len(re.findall(r"#\w+", ig))
    if not 5 <= tags <= 8: out.append(f"Instagram caption has {tags} hashtags, use 5 to 8")
    if re.search(r"link in (my |the )?bio|github\.com", ig, re.I): out.append("Instagram caption points to a code link, it is no longer in the bio")
    if re.search(r"more daily|@", post["youtube_title"], re.I): out.append("YouTube title has Instagram text, keep it to the hook")
    if len(re.sub(r"#\w+", "", post["youtube_title"]).strip()) > 60: out.append("YouTube title is over 60 characters without the hashtag")
    if re.search(r"github|free code", yt, re.I): out.append("YouTube text mentions GitHub or free code")
    if "@agentic.bytes" not in yt: out.append("YouTube text doesn't point to @agentic.bytes")
    if re.search(r"comment\s+[\"'A-Z]+\s+(to|for|and)\b", ig): out.append("engagement bait in the caption")
    if post["marker"] in posted: out.append(f"{post['marker']} was already posted")
    vid = folder / "video.mp4"
    if vid.stat().st_size > 48e6: out.append("video is over 48 MB, Telegram's limit is 50")
    info = json.loads(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "stream=codec_type,codec_name,width,height,pix_fmt:format=duration", "-of", "json", str(vid)], capture_output=True, text=True, check=True).stdout)
    v = next(s for s in info["streams"] if s["codec_type"] == "video")
    if (v["width"], v["height"], v["codec_name"], v["pix_fmt"]) != (1080, 1920, "h264", "yuv420p"): out.append(f"wrong video format: {v}")
    if not any(s["codec_type"] == "audio" for s in info["streams"]): out.append("no sound")
    if not 25 <= float(info["format"]["duration"]) <= 90: out.append("length must be 25 to 90 seconds")
    log = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(vid), "-af", "ebur128=framelog=quiet", "-f", "null", "-"], capture_output=True, text=True).stderr
    lufs = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", log)[-1])
    if not -16 <= lufs <= -12.5: out.append(f"loudness is {lufs} LUFS, aim for -14")
    return out


if __name__ == "__main__":
    root = Path(__file__).resolve().parents[1]
    done = [i.get("marker") for i in json.loads((root / "state/posted.json").read_text(encoding="utf-8"))["items"]]
    bad = problems(sys.argv[1], done)
    print("\n".join(bad) or "ok")
    sys.exit(bool(bad))
