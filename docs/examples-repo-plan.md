> Updated 20 Dec 2026 (strategy v4): the public repo is now `m1-…` to `m11-…`, `formats/` and `episodes/` (see `docs/CURRICULUM-v4.md` §5). The v3
> schedule table below is history.

# Takeaways, real runs and "Start here" (viewer-test changes, 19 Dec 2026)

## 1. Public repo `agentlore-examples` (created 19 Dec 2026: https://github.com/Prithika-97/agentlore-examples)

Why: the main repo is private, so "link in bio" must point to a separate public repo that holds only the examples.

| Item | Plan |
|---|---|
| Name | `Prithika-97/agentlore-examples`, public |
| Content | only `examples/<date>-<marker>/` folders (code and/or diagram + a short README: the problem, the fix, how to run it) and a top README listing every episode with links |
| Licence | MIT, copyright line with the owner's name as on GitHub |
| Commits | the owner's GitHub **noreply** email (`<id>+Prithika-97@users.noreply.github.com`), never the personal address |
| Never in it | secrets, `.env`, API keys, voice files, raw recordings, videos, drafts, the engine |
| Protection | the same pre-commit hook as the main repo (blocks keys, `.env`, audio, big files) + gitleaks scan before every push; GitHub secret scanning and push protection switched on in the repo settings |
| How it's filled | the examples live in the main repo under `examples/`; a small script copies only that folder into the public repo and pushes after the owner approves each Short |
| Who creates it | I run `gh repo create` only after the owner says yes; the owner turns on secret scanning in Settings → Code security |

## 2. Real runs (3-5 s of the example really running, labelled "real run")

How we record it: run the episode's example script in a terminal and capture the real output as a `terminal` scene
in the engine (the text comes from the actual run, saved as `run.txt` next to the example). No fake output, no edited
numbers; if a real LLM is needed, it's a later decision because it spends credits (budget rule).

| Date | Episode | Real run? | What runs |
|---|---|---|---|
| 19 Dec | M1·E1 | no (not required) | (example exists: `refund.py`; its output can be a real run later) |
| 20 Dec | M1·E2 | yes | the refund workflow passing 3 test orders in a row, timed |
| 21 Dec | M2·E1 | yes | a tool call and its result printed by the loop (mock model) |
| 22 Dec | Agent Clinic | yes | the retry that books twice, then the idempotent fix booking once |
| 23 Dec | M2·E2 | yes | the same request with a vague vs a clear tool description |
| 24 Dec | M2·E3 | yes | a reply with two tool calls: buggy loop drops one, fixed loop runs both |
| 25 Dec | Design it in 60 s | no | (sketch only) |
| 26 Dec | Lab notes (Escrow) | no | (already rendered; paper results only) |
| 27 Dec | M2·E4 | yes | a tool error returned to the model and the recovery |
| 28 Dec | M2·E5 | yes | a step limit stopping a loop, with the step count |
| 29 Dec | Mistake of the week | yes | unvalidated vs validated tool arguments |
| 30 Dec | M2·E6 | yes | tool selection with 3 vs 30 tools (mock) |
| 31 Dec | M3·E1 | yes | a conversation that overflows a small context budget |
| 1 Jan | Agent Clinic | yes | a runaway loop in a trace, then the stop |

## 3. "Start here" per module (set up when publishing is built)

- **YouTube:** one playlist per module ("M1 · Do you even need an agent?"), ordered by episode, plus a
  "Start here: agentic AI in 10 modules" playlist holding each module's first episode; the channel trailer slot shows
  M1·E1. Recurring formats get their own playlists (Agent Clinic, Design it in 60 s, Mistake of the week, Lab notes).
- **Instagram:** pin M1·E1 (and later each module's first Reel) to the top of the grid; one Highlight per module with
  its Reels.
- Every Short still works alone: the corner tag ("M1·E1") is small and the "Next" line is the last 2-3 s.
