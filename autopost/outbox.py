"""Work with the `outbox` branch, which holds only the last few days of videos and their answers.

    python autopost/outbox.py pull              # check it out in ./.outbox (created if the branch doesn't exist)
    python autopost/outbox.py push "message"    # keep 3 days, squash to one commit, push
    python autopost/outbox.py poke              # make the Telegram job run now, wait, then pull the answers

The branch is squashed every time so daily videos don't grow the repo.
"""
import shutil, subprocess, sys, time
from datetime import date, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BOX = ROOT / ".outbox"
KEEP_DAYS = 3


def git(*a, cwd=BOX, check=True):
    r = subprocess.run(["git", *a], cwd=cwd, capture_output=True, text=True)
    if check and r.returncode:
        sys.exit(f"git {a[0]}: {r.stderr.strip()[-400:]}")
    return r


def tip():
    out = git("ls-remote", "origin", "refs/heads/outbox", cwd=ROOT).stdout.split()
    return out[0] if out else ""


def pull():
    if not BOX.exists():
        BOX.mkdir(); git("init", "-q", "-b", "outbox")
        git("remote", "add", "origin", git("remote", "get-url", "origin", cwd=ROOT).stdout.strip())
        for k in ("user.name", "user.email"):
            git("config", k, git("config", k, cwd=ROOT, check=False).stdout.strip() or "agentlore")
    if tip():
        git("fetch", "-q", "--depth", "1", "origin", "outbox"); git("reset", "-q", "--hard", "FETCH_HEAD")


def push(message):
    old = (date.today() - timedelta(days=KEEP_DAYS)).isoformat()
    for d in BOX.glob("20*"):
        if d.name < old:
            shutil.rmtree(d)
    # GitHub runs the workflow file found on the pushed branch, so the outbox needs its own copy
    flow = BOX / ".github" / "workflows"
    flow.mkdir(parents=True, exist_ok=True)
    shutil.copy(ROOT / ".github/workflows/telegram.yml", flow / "telegram.yml")
    seen = git("rev-parse", "-q", "--verify", "HEAD", check=False).stdout.strip()
    git("add", "-A"); tree = git("write-tree").stdout.strip()
    new = git("commit-tree", tree, "-m", message).stdout.strip()
    r = git("push", "-q", f"--force-with-lease=refs/heads/outbox:{seen}", "origin", f"{new}:refs/heads/outbox", check=False)
    if r.returncode == 0:
        git("reset", "-q", "--hard", new); return
    if tip() == seen:
        sys.exit(f"push failed: {r.stderr.strip()[-400:]}")
    # answers arrived while we were working: take the new decisions.json and try once more
    git("fetch", "-q", "--depth", "1", "origin", "outbox"); fresh = git("rev-parse", "FETCH_HEAD").stdout.strip()
    git("checkout", "-q", fresh, "--", "decisions.json"); tree = git("write-tree").stdout.strip()
    new = git("commit-tree", tree, "-m", message).stdout.strip()
    git("push", "-q", f"--force-with-lease=refs/heads/outbox:{fresh}", "origin", f"{new}:refs/heads/outbox"); git("reset", "-q", "--hard", new)


def poke(wait=240):
    pull(); (BOX / "poke.txt").write_text(str(time.time())); push("check answers"); start = tip()
    end = time.time() + wait
    while time.time() < end and tip() == start:   # the job commits only when something changed
        time.sleep(15)
    pull()


if __name__ == "__main__":
    cmd = sys.argv[1:2]
    if cmd == ["pull"]: pull()
    elif cmd == ["push"]: push(sys.argv[2] if len(sys.argv) > 2 else "update outbox")
    elif cmd == ["poke"]: poke()
    else: sys.exit(__doc__)
