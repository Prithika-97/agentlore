# agentlore

Makes one short video a day about agentic AI, waits for my approval on Telegram, then posts it.

Output: [@agentic.bytes](https://instagram.com/agentic.bytes) (Reels) and Tech with Prithi (YouTube Shorts).

## How it works

![Daily workflow: make, approve on Telegram, post](assets/workflow.svg)

Times are IST.

| step | runs on | instructions |
|---|---|---|
| make | Claude scheduled task | [`autopost/make.md`](autopost/make.md) |
| approve | GitHub Actions and a Telegram bot | [`autopost/bridge.py`](autopost/bridge.py) |
| post | Claude scheduled task, vidIQ | [`autopost/publish.md`](autopost/publish.md) |

`autopost/post.py` compares the video and text with what was approved. If either changed, nothing is posted.

### Subagents

Nine Claude Code subagents in `.claude/agents/`, started by hand from slash commands. The daily run above doesn't call them.

| started by | agents, in order |
|---|---|
| `/research-daily` | trend-researcher, curriculum-architect |
| `/research-weekly` | trend-researcher and competitor-gap-analyst, timing-strategist, curriculum-architect |
| `/draft <date>` | scriptwriter, fact-checker, visual-designer, title-thumbnail, fact-checker again |
| asking for it | producer, renders the draft with `engine/` |

A draft that fails the fact-check goes back to the scriptwriter, at most twice.

## Content

An agentic AI course, taught through one system per field. The field's constraint forces the concept.
Full plan: `docs/CURRICULUM-v4.md`.

| # | mission | field | covers |
|---|---|---|---|
| 1 | Agent or not? | retail, then 5 fields | chatbot vs workflow vs agent, cost of autonomy, the agent loop |
| 2 | The Monsoon Farmer | agriculture | tool calling, schemas, errors and retries, voice and language, offline use |
| 3 | The Archaeologist's Notebook | history, archaeology | context limits, RAG, memory, knowledge graphs, citing sources, forgetting |
| 4 | Mission Control | space, Earth observation | plan-and-execute, re-planning, constraints, step limits |
| 5 | 8 PM Rush | cloud kitchen, food delivery | orchestrator-workers, handoffs, shared state, disagreement, overkill |
| 6 | The Indie Artist's Manager | music, creator economy | MCP servers, tools, resources, auth, local vs remote |
| 7 | Grandma's Home Assistant | elder care at home (non-medical) | prompt injection, permissions, approval, refusing, audit logs |
| 8 | Objection, Your Honour | law | hallucination, source checks, eval sets, LLM-as-judge, tracing |
| 9 | Flood Night | disaster response | queues, cost, latency, rate limits, fallbacks, monitoring |
| 10 | The Tea-Estate Drone | robotics | perceive-decide-act, safety envelopes, simulation, human takeover |
| 11 | Capstone: AI for Earth | climate, wildfire | all of the above, end to end |

Formats between modules: Agent or Not?, Steal This Agent, Agent vs Agent, Agent Clinic, Lab notes (max 1 a week).
Scenarios are fictional. Technical and field claims are sourced.

## Stack

Stack, setup, usage and QC below are for the local pipeline (`engine/` and the subagents). The daily run has its own notes in
[`autopost/README.md`](autopost/README.md).

| layer | tools |
|---|---|
| agents | [Claude Code](https://claude.com/claude-code) subagents (`.claude/agents/`) and slash commands (`.claude/commands/`) |
| research | alphaXiv and vidIQ (connectors), official docs, changelogs, release notes |
| TTS | [Chatterbox](https://github.com/resemble-ai/chatterbox) (voice clone, CPU), [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) as fallback |
| ASR check | [faster-whisper](https://github.com/SYSTRAN/faster-whisper) |
| render | [Remotion](https://www.remotion.dev/) 4, React 18, TypeScript, lucide-react |
| encode | ffmpeg, H.264 High, yuv420p, BT.709 |
| QC | numpy, scipy, librosa, torch + transformers, RapidOCR, spaCy |
| diagrams | Mermaid CLI (`tools/mermaid`) |
| runtime | Windows 11, Python 3.12, Node LTS. Only Claude and the research connectors are remote |

## Layout

```
autopost/              daily run: make, approve, post
  collage/             paper-collage video engine and episodes
.claude/agents/        one file per agent
.claude/commands/      /research-daily, /research-weekly, /draft
config/brand.yaml      names, handles, colours, fonts, end card, caption templates
engine/                render engine (fork, see engine/LICENSE)
  pipeline/            tts, asr, end card, checks, qc
  styles/remotion/     video styles, including lore-map
state/                 calendar, series map, posted log, budgets, research dumps
drafts/<date>/         script, storyboard, sources, fact-check
review/<date>/         rendered mp4, cover, QC report (git-ignored)
examples/              example code, copied to the public repo
docs/                  curriculum, visual style, plan
tools/                 phrase_check.py, variety_check.py, sync_examples.py, mermaid
```

## Setup (Windows)

```powershell
winget install -e --id Git.Git
winget install -e --id Python.Python.3.12
winget install -e --id OpenJS.NodeJS.LTS
winget install -e --id Gyan.FFmpeg
winget install -e --id Microsoft.VCRedist.2015+.x64
# reopen PowerShell
cd engine
.\setup.cmd
py install.py --chatterbox    # voice-clone env, ~2.5 GB
py video.py doctor
py video.py selftest          # offline end-to-end check
```

Then:

1. Put a clean 15-30 s voice sample at `./my_voice.wav`. It's git-ignored and stays on the PC.
2. `copy engine\.env.example engine\.env` and edit.
3. `git config core.hooksPath .githooks`. The hook blocks keys, `.env`, audio and big files.

### `engine/.env`

| var | default | notes |
|---|---|---|
| `TTS_BACKEND` | `kokoro` | `chatterbox` for the cloned voice, or `elevenlabs` |
| `CHATTERBOX_EXAGGERATION`, `CHATTERBOX_CFG_WEIGHT` | unset (Chatterbox uses 0.5 / 0.5) | leave unset |
| `CHATTERBOX_MAX_MIN` | `30` | time limit per voice job, minutes |
| `WHISPER_MODEL` | `large-v3-turbo` | use `small` on 7-8 GB RAM |
| `ASR_BACKEND` | `faster-whisper` | `mlx` on Apple Silicon |
| `REMOTION_CONCURRENCY` | from cores and RAM | use `1` on low RAM |
| `REMOTION_CHUNK` | `900` (`1800` with 16 GB+) | frames per render chunk |
| `ELEVENLABS_API_KEY` | unset | only for `TTS_BACKEND=elevenlabs` |

## Usage

In Claude Code:

```
/research-daily        # last 48 h, tops up the 14-day calendar
/draft 2026-12-22      # script, fact-check, visuals, packaging -> drafts/2026-12-22/
/research-weekly       # Mondays: competitors, curriculum, posting times
```

Then ask the `producer` agent for that date's video. It lands in `review/<date>/`.

Render a storyboard directly:

```powershell
cd engine
py video.py make output\<name>\storyboard.json --style lore-map --lang en --mode fast --name <name>
```

One heavy job at a time (TTS, Whisper or render). Close Chrome first; a render needs about 2.5 GB free.

## QC checks

`engine/pipeline/qc.py` writes every result to `report.json`. A failed check gets fixed or goes to the owner by name.

| check | fails when |
|---|---|
| `timing` | captions drift from the spoken words |
| `pace` | never, reported only |
| `word-pace` | too many dragged or rushed words |
| `blips` | short bursts of noise in the narration |
| `music` | music too loud under the voice, or flat in the pauses |
| `cuts` | a scene cut lands inside a word |
| `pronounce` | Whisper hears something other than the script |
| `teaching` | a sentence has no verb, or an announced list isn't walked through |
| `format` | not yuv420p, TV range, BT.709, H.264 High |
| `motion` | wrong fps or duration, frozen footage |
| `relevance` | the picture doesn't match the line (CLIP) |
| `balance` | part of the frame stays empty |
| `sync` | a list or headline appears off its cue word, or the stage goes blank |
| `text-layout` | text overlaps text or touches the frame edge |
| `burned-text` | licence, debug or placeholder text in frame |
| `static-shot` | nothing moves for over 4 s |
| `empty-frame` | over 65% of the usable area is flat background |
| `top-bar` | text above y 250 |
| `text-size` | text too small for a phone |
| `captions` | captions leave the safe zone or lose contrast |
| `end-card` | end card missing, or text in the top 250 / bottom 350 px |

Run on drafts, before any voice: `tools/phrase_check.py`, `tools/variety_check.py`, `engine/pipeline/teaching_check.py`.

Known issue: `balance` fails on `lore-map` (v1) videos, which leave the caption gap empty.

LICENSE

- `engine/` is adapted from an MIT project. Licence in [engine/LICENSE](engine/LICENSE), credits in [engine/THIRD_PARTY.md](engine/THIRD_PARTY.md).
- Chatterbox (MIT, outputs carry Resemble's PerTh watermark), Kokoro-82M (Apache-2.0), Whisper (MIT), faster-whisper (MIT), ffmpeg (LGPL/GPL).
- Remotion is free for individuals and companies up to 3 people. Bigger companies need a licence.
- Everything else, including my changes in `engine/`: MIT, see [LICENSE](LICENSE).

[LinkedIn](https://www.linkedin.com/in/prithikakumarasamy) · [GitHub](https://github.com/Prithika-97)
