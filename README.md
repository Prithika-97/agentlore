# agentlore

A multi-agent system that researches and makes a daily Short (posting coming soon) teaching agentic AI in depth,
including how agents work with real space and Earth-observation data.

## Why I built it

Most AI content stops at "what is an agent". I want to teach how agents actually work (the loop, the protocols,
the failure modes, the papers behind them) in more depth than most creators go, and do it every single day. Making
a well-researched, fact-checked, animated Short by hand every day isn't sustainable, so I automated the daily grind and
kept the parts that need judgement for myself: picking the angle, and approving every video before it goes out.

## What the channel teaches

agentlore is a course in agentic AI, end to end, taught through real problems. Every Short starts from a situation
someone actually has (a refund bot that can't refund, an agent that books the same flight twice), shows why the
naive fix fails, teaches one idea as an animated architecture, and ends with the trade-off or mistake to avoid.
Each module is a mission in a different field, and that field's real constraint is what makes the concept matter:

| # | Mission | Field | What it teaches |
|---|---|---|---|
| 1 | Agent or not? | Retail, then 5 fields | chatbot vs workflow vs agent, cost of autonomy, the agent loop |
| 2 | The Monsoon Farmer | Agriculture | tool calling, schemas, errors and retries, voice and language, offline use |
| 3 | The Archaeologist's Notebook | History and archaeology | context limits, RAG, memory, knowledge graphs, citing sources, forgetting |
| 4 | Mission Control | Space and Earth observation | plan-and-execute, re-planning, constraints, step limits |
| 5 | 8 PM Rush | Cloud kitchen and food delivery | orchestrator-workers, handoffs, shared state, disagreement, overkill |
| 6 | The Indie Artist's Manager | Music and the creator economy | MCP servers, tools, resources, auth, local vs remote |
| 7 | Grandma's Home Assistant | Elder care at home (non-medical) | prompt injection, permissions, approval, refusing, audit logs |
| 8 | Objection, Your Honour | Law | hallucination, source checks, eval sets, LLM-as-judge, tracing |
| 9 | Flood Night | Disaster response | queues, cost, latency, rate limits, fallbacks, monitoring |
| 10 | The Tea-Estate Drone | Physical world and robotics | perceive-decide-act, safety envelopes, simulation, human takeover |
| 11 | Capstone: AI for Earth | Climate and wildfire | tools, memory, planning, MCP, multi-agent, guardrails, evals, production |

Between module episodes run five recurring formats: **Agent or Not?**, **Steal This Agent** (a business idea and its
architecture), **Agent vs Agent** (two agents negotiate), **Agent Clinic** (a failure, diagnosed and fixed) and **Lab notes** (at most one
new paper or release a week). Scenarios are fictional examples; technical and field claims are sourced. Once a week I'll also record a
long-form video that builds the module's project end to end. The code is in
[agentlore-examples](https://github.com/Prithika-97/agentlore-examples).

## How it works

Each stage is an agent (a Claude Code subagent in `.claude/agents/`) or a step of the video engine in `engine/`. They
hand work to each other through files in `state/` and `drafts/`.

```mermaid
flowchart LR
  A["Trend & topic research<br/>new papers, releases, gaps"] --> B["14-day content calendar"]
  B --> C["Script"]
  C --> D["Fact-check<br/>every claim needs a source"]
  D --> E["Diagram & visuals"]
  E --> F["Voice<br/>my cloned voice"]
  F --> G["Video render + QC"]
  G --> H{"My approval<br/>on Telegram"}
  H -->|approve| I["Post at the best time<br/>YouTube Shorts + Instagram Reels"]
  H -.->|changes| C
  classDef planned stroke-dasharray: 6 4
  class H,I planned
```

Dashed boxes are planned and not built yet (see [Status](#status-and-roadmap)).

1. **Research.** `trend-researcher` finds real-world examples and trusted sources for the current module's field
   and concept, plus new papers or releases for Lab notes. Once a week,
   `competitor-gap-analyst` studies other AI-education channels to find what nobody explains well, and
   `timing-strategist` sets the posting times.
2. **Plan.** `curriculum-architect` plans the missions and formats into a 14-day calendar
   (`state/content_calendar.json`). It rotates format and hook so no two Shorts in a row look alike.
3. **Script.** `scriptwriter` writes one Short (45–90 s) around one idea and one concrete example, with an engine
   storyboard. `tools/phrase_check.py` blocks stock AI phrasing.
4. **Fact-check.** `fact-checker` opens every source and blocks any claim it can't support. Unsupported claims get
   cut, not softened.
5. **Visuals and packaging.** `visual-designer` designs the diagram that builds itself on screen as I say each part.
   `title-thumbnail` writes the titles, description, hashtags and cover, and these get fact-checked too.
6. **Voice and render.** `producer` runs the engine: my cloned voice, a Whisper re-listen that compares what was said
   with the script, the Remotion animation, an ffmpeg encode that plays on phones, and the QC checks (timing, cuts,
   pronunciation, text size, overlaps, still shots, format). A video that fails QC isn't handed over.
7. **Approval and posting** (planned). The finished Short goes to me on Telegram. Nothing posts without my approval,
   and no reply means no post. Approved Shorts go out through the official YouTube and Instagram APIs at the
   scheduled time, labelled as AI-generated because the voice is cloned.

## Tech stack

| Part | What I use |
|---|---|
| Agents | [Claude Code](https://claude.com/claude-code) subagents and slash commands (`.claude/`), running on my Claude Pro plan |
| Research sources | alphaXiv (papers) and vidIQ (YouTube/Instagram research) through their Claude connectors; official docs, changelogs and release notes |
| Voice | [Chatterbox](https://github.com/resemble-ai/chatterbox) (cloned from my own recording, runs locally on the CPU); [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) as the fallback |
| Speech check | [faster-whisper](https://github.com/SYSTRAN/faster-whisper) (Whisper) |
| Animation | [Remotion](https://www.remotion.dev/) 4, React 18, TypeScript, lucide-react icons; my own `lore-map` style |
| Encoding | ffmpeg (H.264 High, yuv420p, BT.709) |
| QC | numpy, scipy, librosa, PyTorch + transformers, RapidOCR (on-screen text) |
| Diagram previews | Mermaid CLI (`tools/mermaid`) |
| Runtime | Windows 11, Python 3.12, Node.js LTS, all local except Claude |

## Setup and run (Windows)

1. Install the tools once, in PowerShell, then reopen PowerShell:
   ```
   winget install --id Git.Git -e
   winget install --id Python.Python.3.12 -e
   winget install --id OpenJS.NodeJS.LTS -e
   winget install --id Gyan.FFmpeg -e
   winget install --id Microsoft.VCRedist.2015+.x64 -e
   ```
2. Install the engine (Python environments, Remotion, speech models) and check it:
   ```
   cd engine
   setup.cmd
   py install.py --chatterbox     # the voice-cloning environment (about 2.5 GB)
   py video.py doctor             # every required item should say OK
   py video.py selftest           # offline end-to-end check
   ```
3. Put a clean 15–30 s recording of your voice at `my_voice.wav` in the repo root. It's git-ignored and never leaves
   the PC.
4. Create `engine/.env` (git-ignored) from `engine/.env.example`. The variables it reads:

   | Variable | What it does |
   |---|---|
   | `TTS_BACKEND` | `chatterbox` (cloned voice), `kokoro` (default) or `elevenlabs` |
   | `CHATTERBOX_EXAGGERATION`, `CHATTERBOX_CFG_WEIGHT` | optional voice expressiveness; I leave them unset |
   | `CHATTERBOX_MAX_MIN` | time limit for one voice job, in minutes |
   | `WHISPER_MODEL` | speech-check model; `small` fits in 7–8 GB of RAM |
   | `ASR_BACKEND` | optional override for the Whisper backend |
   | `REMOTION_CONCURRENCY`, `REMOTION_CHUNK` | render parallelism; `1` on a low-memory PC |
   | `ELEVENLABS_API_KEY` | only needed for the `elevenlabs` backend (I don't use it) |

5. Turn on the pre-commit hook that blocks keys, `.env` files, audio and large files:
   `git config core.hooksPath .githooks`

**Daily run.** I open Claude Code in the repo folder each morning and run:

```
/research-daily              # what's new in the last 48 h; tops up the 14-day calendar
/draft 2026-12-14            # script → fact-check → visuals → titles, into drafts/<date>/
```

Then I ask the `producer` agent to make the video for that date. It renders into `review/<date>/` with a short report,
and I watch it there. On Mondays, `/research-weekly` runs the deep research (competitors, curriculum, posting times).
To render a storyboard directly:

```
cd engine
py video.py make output/<name>/storyboard.json --style lore-map --lang en --mode fast --name <name>
```

The PC has 7 GB of RAM, so only one heavy job (voice, Whisper or render) runs at a time.

## Status and roadmap

**Works now**
- Research agents, the weekly deep research and a 14-day calendar of builder-level topics with sources
- `/draft`: script, fact-check, diagram and packaging, with the phrase and variety checks
- The engine renders a Short in my cloned voice with the `lore-map` style, QC checks and phone-safe encoding
- Secrets and recordings stay out of git (`.gitignore` and the pre-commit hook)

**Next**
- Publishing through the YouTube Data API v3 and Instagram Graph API, with the AI-generated label on both
- Telegram approval from my phone, and `/daily`, `/approve`, `/reject` to run the whole day in one go
- The weekly long-form video workflow (brief, my recording, edit, 9:16 cut-downs)
- Analytics feeding back into topics and posting times
- Light sound design on diagram reveals

## Built with

- The video engine in `engine/` is adapted from an open-source, MIT-licensed project; its original licence is kept
  in [engine/LICENSE](engine/LICENSE), and its third-party credits are in [engine/THIRD_PARTY.md](engine/THIRD_PARTY.md).
- **Chatterbox** by Resemble AI (MIT); its outputs carry Resemble's PerTh watermark. **Kokoro-82M** by hexgrad
  (Apache-2.0). **Whisper** by OpenAI (MIT) via faster-whisper by SYSTRAN (MIT).
- **Remotion** is free for individuals and companies with up to 3 employees; larger companies need a company licence.
  **ffmpeg** (LGPL/GPL).
- My own code (everything outside `engine/` plus my changes inside it) is MIT, see [LICENSE](LICENSE).

## Contact

[LinkedIn: linkedin.com/in/prithikakumarasamy](https://www.linkedin.com/in/prithikakumarasamy) ·
[GitHub: Prithika-97](https://github.com/Prithika-97)
