# agentlore-examples

Public repo: https://github.com/Prithika-97/agentlore-examples. The main repo is private, so "link in bio" points here.

```
README.md            missions table, episode index
m1-agent-or-not/     a mission folder appears when its code does
m2-monsoon-farmer/
formats/             code or diagram per format episode
episodes/<date>-<marker>/   per-episode code, tests, diagram
.github/workflows/ci.yml    runs every test_*.py
```

| item | rule |
|---|---|
| licence | MIT |
| commits | GitHub noreply email, never a personal address |
| never in it | secrets, `.env`, keys, voice files, recordings, videos, drafts, the engine |
| protection | pre-commit hook, gitleaks before each push, GitHub secret scanning and push protection |
| filling it | `python tools/sync_examples.py <date>-<marker> [--push]` copies `examples/<folder>` to `episodes/`, after the owner approves the Short |

## Real runs

A 3-5 s insert of the example running, labelled "real run".

- Run the example, save its output as `run.txt` next to it, show that text in a terminal scene.
- No fake output, no edited numbers.
- A real LLM costs credits, so that needs the owner's budget first.

## Start here

- YouTube: one playlist per module in episode order, plus "Start here" with each module's first episode. Channel trailer: M1·E1.
  Each format gets its own playlist.
- Instagram: pin M1·E1. One highlight per module.
- Every Short works alone. The episode marker stays small and "Next" takes the last 2-3 s.
