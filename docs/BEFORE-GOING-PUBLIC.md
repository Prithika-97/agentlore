# Before making this repo public

The repo is **private**. Do all of these before switching it to public (owner's decisions, 2026-12-12):

- [x] **Remove third-party branding**: delete `engine/projects/dexity-promo/` and every sample that shows the Dexity
      logo or name (at least `engine/samples/dexity-promo.mp4`; check the other `engine/samples/` videos and posters).
      Remember that deleted files stay in git history: rewrite history or start the public repo from a clean commit.
- [x] **Choose a licence for this project's own code**: likely MIT. Add `LICENSE` at the repo root and update the
      README line that says "all rights reserved".
- [x] **Keep the engine's licence and credit exactly as they are**: `engine/LICENSE` (MIT, ANI-IN) and the README
      credit naming github.com/ANI-IN/short-video-maker and commit `1dacc41`.
- [x] Run the secret scans again (`gitleaks git .` and the checks in the pre-commit hook) over the full history.
- [x] Confirm no voice recording, raw weekly recording, `.env`, `secrets/` or token file was ever committed.

Status 2026-12-12: branding removed from all history (31 files), MIT licence added, engine licence and credit kept.
Scans re-run on all 7 rewritten commits: gitleaks no leaks; personal email 0; audio/.env/secrets/tokens 0; files over 50 MB 0;
branded objects left in git storage 0.
