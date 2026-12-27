# CLAUDE.md

Daily short-video pipeline for agentic AI. One 9:16 video a day (19:00 IST) to Instagram
@agentic.bytes and YouTube "Tech with Prithi", plus one long video a week that the owner records.

- plan: `docs/PLAN.md`
- curriculum: `docs/CURRICULUM-v4.md` (v3 is superseded)
- daily videos: `autopost/` (collage format, approval on Telegram)
- weekly long video visuals: `weekly/visuals/SKILL.md` (handwritten notebook, presenter in the corner)
- old engine: `engine/` (has its own `engine/CLAUDE.md`)
- brand: `config/brand.yaml`

The owner is learning to code. Explain each step in plain words before running it.

## Rules

1. **No publishing without approval.** The owner approves each video (Telegram ✅ or `/approve <date>`). No reply = no post.
   Stays on until the owner says otherwise.
2. **Sources.** Every claim needs one: official docs, lab or framework blogs, release notes, papers, NASA/ESA/NOAA, the code.
   Can't source it: cut it, don't soften it. No hype, clickbait or engagement bait.
3. **Secrets.** Keys and tokens only in `engine/.env` and `secrets/` (git-ignored). Never print, log, commit or send them,
   Telegram included. `my_voice.wav` and raw recordings never leave the PC.
4. **Spend.** Free and read-only tools are fine. Anything that costs credits or money needs a monthly budget > 0 **and**
   `approved_first_use: true` in `state/budget.json`. Log each call in `state/costs.csv`.
5. **Official APIs only** for posting and analytics. No browser automation, no scraping logged-in pages.
6. **Rights.** Only the engine's licensed music and footage, or our own. Keep each video's CREDITS file. No third-party logos.
7. **AI label** on both platforms for anything in the cloned voice. Not for the owner's own recordings.
8. **No repeats.** One idea, one concrete example, one original diagram per video. Consecutive videos differ in style, format,
   opening line and hook pattern (YouTube's repetitive-content policy).
9. **One heavy job at a time** (render, Chatterbox, Whisper). The PC has 7 GB RAM.
10. **Keep daily runs lean** (Claude Pro limits). Heavy research only in `/research-weekly`, on Mondays.

## Paths

| path | |
|---|---|
| `.claude/agents/` | agents, one file each |
| `.claude/commands/` | `/research-daily`, `/research-weekly`, `/draft` (todo: `/daily`, `/approve`, `/reject`) |
| `state/content_calendar.json` | 14-day plan, one item per day |
| `state/series_map.json` | modules 1-11, formats, playlists |
| `state/posting_slots.json` | posting times (IST), sources, change log |
| `state/posted.json` | everything published; never repeat a topic |
| `state/research/<date>/` | raw research |
| `state/budget.json`, `state/costs.csv` | credit budgets, cost log |
| `state/logs/` | run logs (git-ignored) |
| `drafts/<date>/` | script, storyboard, sources, fact-check |
| `review/<date>/` | rendered video waiting for approval |
| `weekly/<date>/` | long-form workflow |

## Audience

India + global. Beginner-friendly, technically correct. Levels: beginner, builder, advanced. Clear, curious, accurate tone.
English for now. Dates in IST.

## Script rules (owner, 2026-12-19)

Narration sounds like a teacher, not a headline reel.

- Full sentences. No fragments like "The mistake? Calling everything an agent."
- First line: max 12 words, surprising, true, and clear to someone who never saw the channel. No "our farmer", no recap, no
  greeting. Something moves and the key words are on screen in the first second (owner, 2026-12-27).
- Announce lists, then walk them: "You have three options. Option one is...". One sentence per item: what it is and what it does.
- Name a thing fully before using it.
- Order: what it is, how it works, example from the scenario.
- Bridge ideas: "So how do you fix it?", "Here's the simple test:", "So remember:".
- On-screen text: full short sentences, or labels that match the narration.
- Up to about 90 s is fine. Clarity over length.
- Run before any TTS:
  `engine/.venv-tts/Scripts/python.exe engine/pipeline/teaching_check.py drafts/<date>/storyboard.json`

## Brand (owner, 2026-12-20)

- Names, handles, colours, fonts, asset paths, end-card and caption wording come from `config/brand.yaml` through
  `engine/pipeline/brand.py`. Don't hard-code them.
- 2 s end card after the last spoken word (`engine/pipeline/end_card.py`). Top 250 px and bottom 350 px stay clear.
- Instagram caption: hook, 2-3 lines on what it teaches, follow line, 5-8 relevant hashtags. No "code: link in bio" line
  (owner, 2026-12-27: the link is no longer in the bio).
- YouTube title: one short clean hook, max 60 characters, then `#shorts`. No Instagram text in it (owner, 2026-12-27).
  The description points to
  instagram.com/agentic.bytes. No GitHub link in YouTube text.

## Content (strategy v4, 2026-12-20)

- Each module is one system in one field. The field's constraint forces the concept. If a generic example teaches it just as
  well, change the scenario.
- Open on a concrete problem, never on news or a paper. Flow: problem, why the naive fix breaks, one concept as an animated
  architecture, trade-off, recap with `M<x>·E<y>` and what's next.
- About one video in three has a Tamil speaker's problem at its centre, with Tamil on screen and in the title's idea. These are
  marked `"tamil": true` in the calendar. Tamil is spoken only from a recording. The owner checks the wording.
- One concept per video. Explain every technical or field term in plain words the first time.
- Scenarios are fictional and labelled "example". No real farmer, artist, court, family or company shown doing something.
- No medical, legal or financial advice to viewers. Teach how the system is built. Module 7 is home help, not health care.
  Farming output is an example, not farm advice.
- Field facts (crops, cases, satellites) need a source from that field, like any technical claim.
- Each module has its own `visual_world` (series map) on the shared brand base. Its diagram grows by one part per episode.
- Formats: Agent or Not?, Steal This Agent, Agent vs Agent, Agent Clinic, Lab notes (max 1 a week). At least 4 of every 7 days
  are module episodes. Never the same format twice in a row. Format episodes borrow an unused field; Agent Clinic uses the
  current module's.
- Agent or Not? may ask viewers for their score. "Comment X to get Y", like-begging and withheld answers stay banned.
- Never invent a personal story. Use only what the owner told us (series map notes).
- Every video: the paper-collage format in `autopost/collage/SKILL.md` (owner, 2026-12-23). Drawn girl without earrings,
  `af_heart` voice, purple mascot. No photos of the owner.
- Public code (`agentlore-examples`): a mission folder appears when its code does. Free or mock data, no paid keys.
- Nothing the channel runs may depend on Open-Meteo (non-commercial licence). Use NASA POWER and cite it. It has past
  weather only, no forecast. Example code that viewers run themselves may use Open-Meteo.

## Writing style for repo files

READMEs, docs, comments, agent files and commits read like a developer wrote them.

- Short sentences. Commands, code blocks, tables and directory trees over prose.
- No marketing tone, no "Why I built it" essay, no bold lead-in on every line.
- No filler: "that's the point", "earns its place", "here's the thing".
- Go easy on em dashes and colons.
- Comments explain why, not what. Docstrings: one-line summary plus usage.
- Commits: `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`. Imperative, max 72 characters.
- CHANGELOG entries: a few bullets.
