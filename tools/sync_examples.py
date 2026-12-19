"""Copy approved examples from this (private) repo into the public agentlore-examples repo, then commit and push.

Usage:  python tools/sync_examples.py 2026-12-19-m1e1 [more folders...] [--push]
Only folders under examples/ are copied. Nothing else from this repo ever goes to the public repo.
Before pushing: the pre-commit hook runs on the commit, and gitleaks scans the whole public repo; any hit stops the push.
Commits use the owner's GitHub noreply email, never a personal address.
"""
import re
import shutil
import subprocess
import sys
from pathlib import Path

MAIN = Path(__file__).resolve().parents[1]
PUBLIC = MAIN.parent / "agentlore-examples"
NOREPLY = "145839129+Prithika-97@users.noreply.github.com"
BLOCK = re.compile(r"(\.env($|\.)|my_voice|\.wav$|\.m4a$|\.flac$|\.ogg$|\.aac$|\.mp4$|\.mov$|client_secret|token.*\.json$|^secrets/)", re.I)
GITLEAKS = Path.home() / "AppData/Local/Microsoft/WinGet/Packages/Gitleaks.Gitleaks_Microsoft.Winget.Source_8wekyb3d8bbwe/gitleaks.exe"


def git(*a):
    return subprocess.run(["git", "-C", str(PUBLIC), *a], check=True, capture_output=True, text=True).stdout


def index():
    rows = []
    for d in sorted((PUBLIC / "examples").iterdir()):
        readme = d / "README.md"
        if readme.exists():
            title = readme.read_text(encoding="utf-8").splitlines()[0].lstrip("# ").strip()
            rows.append(f"| [{d.name}](examples/{d.name}/) | {title} |")
    head = (PUBLIC / "README.md").read_text(encoding="utf-8").split("<!-- episodes -->")[0]
    (PUBLIC / "README.md").write_text(head + "<!-- episodes -->\n\n| Folder | Episode |\n|---|---|\n" + "\n".join(rows) + "\n", encoding="utf-8")


def main(names, push):
    for name in names:
        src = MAIN / "examples" / name
        if not src.is_dir():
            sys.exit(f"no such example: {src}")
        bad = [p.relative_to(src).as_posix() for p in src.rglob("*") if p.is_file() and BLOCK.search(p.relative_to(src).as_posix())]
        if bad:
            sys.exit(f"blocked files in {name}: {bad}")
        dst = PUBLIC / "examples" / name
        if dst.exists():
            shutil.rmtree(dst)
        shutil.copytree(src, dst, ignore=shutil.ignore_patterns("__pycache__", "*.pyc"))
    index()
    git("add", "-A")
    if not git("status", "--porcelain").strip():
        print("nothing new"); return
    git("-c", f"user.email={NOREPLY}", "-c", "user.name=Prithika-97", "commit", "-q", "-m", "Add examples: " + ", ".join(names))
    scan = subprocess.run([str(GITLEAKS), "git", str(PUBLIC), "--no-banner", "--redact"], capture_output=True, text=True)
    if scan.returncode != 0:
        sys.exit("gitleaks found something; nothing pushed. Run gitleaks yourself to see where (values are redacted).")
    print("gitleaks: no leaks found")
    if push:
        git("push", "-q", "origin", "HEAD")
        print("pushed")


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    main(args, "--push" in sys.argv)
