# agentlore: guide for Claude Code and its agents

agentlore is an educational channel that teaches agentic AI end to end, through missions in different fields
(content strategy v4, `docs/CURRICULUM-v4.md`: Modules 1-11, from a monsoon farmer to a wildfire capstone), through one daily Short
(YouTube Shorts + Instagram Reels, 9:16, 45–90 s, the owner's cloned voice) and a weekly long-form video the owner
records. Plan: `docs/PLAN.md`. Video engine: `engine/` (its own guide: `engine/CLAUDE.md`).

The owner is learning to code: explain each step in plain words before running it.

## Hard rules (every agent, every run)

1. **Approval gate.** Nothing is published without the owner's explicit approval (Telegram ✅ Approve or
   `/approve <date>`). No reply = no post. This stays on until the owner says otherwise.
2. **Accuracy.** Every claim needs a trusted source (official docs, lab/framework blogs and release notes, papers,
   NASA/ESA/NOAA, the code itself). Unsupported claims are cut, never "softened". No hype without evidence, no
   misleading clickbait, no engagement bait.
3. **Privacy and secrets.** Keys and tokens live only in `engine/.env` and `secrets/` (git-ignored); never print,
   log, commit or send them anywhere (Telegram included). `my_voice.wav` and raw weekly recordings never leave the PC.
4. **Costs.** Free and read-only tools may be used freely. A tool that spends credits or money (vidIQ AI generation,
   paid scraping, paid image/video generation, ...) may be used only if `state/budget.json` gives it a monthly budget
   above 0 **and** `approved_first_use` is true; log every such call in `state/costs.csv`. Otherwise do not call it.
5. **Official APIs only** for publishing and analytics. No browser automation, no scraping of logged-in pages.
6. **Rights.** No copyrighted music, footage or third-party logos beyond the engine's licensed sources; keep each
   video's CREDITS file. Never add a third-party company logo.
7. **AI disclosure.** Shorts in the cloned voice are labelled AI-generated on both platforms; the owner's own
   recording is not.
8. **Originality.** Every Short teaches one thing with a concrete example and an original diagram; no two Shorts in a
   row share style, format, opening line or hook pattern (YouTube's inauthentic/repetitive-content rules).
9. **Low memory (7 GB PC).** Never run two heavy jobs at once (render, Chatterbox, Whisper).
10. **Claude Pro limits.** Keep the daily run lean; heavy research runs on Monday (`/research-weekly`).

## Where things are

| Path | What |
|---|---|
| `.claude/agents/` | the agents (one file each) |
| `.claude/commands/` | `/research-daily`, `/research-weekly` (later: `/daily`, `/approve`, `/reject`) |
| `state/content_calendar.json` | the 14-day plan: one item per day (field, mission, concept, objective, format, sources, status) |
| `state/series_map.json` | the learning path: Modules 1-11 (field, mission, constraint, visual world, episodes), formats, playlists |
| `state/posting_slots.json` | posting times in IST with sources and a change log |
| `state/posted.json` | everything published (topic, format, style, hook pattern, links); never repeat a topic |
| `state/research/<date>/` | raw research output (trends, competitors, sources) |
| `state/budget.json`, `state/costs.csv` | credit budgets set by the owner, and the cost log |
| `state/logs/` | run logs (git-ignored) |
| `drafts/<date>/`, `review/<date>/`, `weekly/<date>/` | scripts; videos waiting for approval; the weekly workflow |

## Audience and voice of the channel

India + global, beginner-friendly but technically correct; levels: beginner / builder / advanced. Tone: clear,
curious, accurate. English only (for now). Dates in IST.

## Teaching voice (owner, 2026-12-19): every Short, every script

The narration teaches like a teacher in a classroom; it never reads headlines.
1. Complete sentences only. Headline fragments are banned ("Mistake: all workflows as agent", "The mistake? Calling
   everything an agent.").
2. Signpost lists out loud: "You have three options. Option one is... Option two is... Option three is...". Each
   item gets its own sentence that says what it is AND what it does.
3. Name things fully before using them: "A common mistake is calling every workflow an agent", not "The mistake?
   Calling everything an agent."
4. Explain, then give the example: what it is -> how it works -> a short example from the scenario.
5. Bridge between ideas: "So how do you fix it?", "Here's the simple test:", "So remember:".
6. On-screen text follows the same rule: full short sentences, or clear labels that match exactly what is said
   ("Option 1: a chatbot answers questions").
7. QC `teaching` (engine/pipeline/teaching_check.py) fails a sentence without a verb (narration or headline) and a
   list that is announced but not walked through item by item. Run it on the draft before any voice is generated:
   `engine/.venv-tts/Scripts/python.exe engine/pipeline/teaching_check.py drafts/<date>/storyboard.json`.
8. Length: clarity beats 60 s. Up to about 90 s is fine for a Short.

## Brand (owner, 2026-12-20)

- Every brand fact (names, handles, colours, fonts, assets, end-card and caption wording) lives in `config/brand.yaml`.
  Code and agents read it from there (`engine/pipeline/brand.py`); never hard-code a handle or a brand name.
- Every Short/Reel ends with the 2 s brand end card, added after the last spoken word (`engine/pipeline/end_card.py`).
  The top 250 px and bottom 350 px stay clear; QC `end-card` checks it.
- Instagram captions follow the template in `config/brand.yaml`: hook, 2-3 lines on what the episode teaches, code line,
  follow line, 5-8 relevant hashtags.

## Content rules (strategy v4, 2026-12-20)

- **The field creates the problem, the problem demands the concept.** Each module is a mission in one field, and that field's real
  constraint is what forces the concept. If a generic example would teach it just as well, change the scenario.
- Teaching formula: problem in the field → why the naive approach fails → one agentic concept as an animated architecture →
  trade-off or mistake to avoid → recap + what the next episode solves. One concept per Short; scenario first, jargon second;
  every term (technical or from the field) explained in plain words the first time.
- **Research is field-specific:** facts about a field need a source from that field, like any technical claim.
- **Scenarios are fictional and labelled "example".** No real farmer, artist, court, family or company is shown as doing something.
- **No advice to viewers** on medical, legal or financial topics: teach how the agent is built. Module 7 is home help, not health
  care. Farming output is an example, not farm advice.
- **Each module has its own visual world** (`visual_world` in the series map: field icons and colours) on the shared brand base; its
  mission diagram grows by one part per episode.
- Recurring formats: Agent or Not?, Steal This Agent, Agent vs Agent, Agent Clinic, Lab notes (max 1 a week). At least 4 of every
  7 days are module episodes; never two of the same format in a row; a format episode borrows a field not used yet (Agent Clinic
  uses the current module's field).
- Agent or Not? may ask viewers for their answers or score: an honest quiz question. Rule 2 still bans engagement bait ("comment X
  to get Y", begging for likes, holding back the answer).
- Public code (`agentlore-examples`): `m1-…` to `m11-…`, `formats/`, `episodes/`. Free or mock data only, no paid keys, fictional data in
  `data/`; never .env, secrets or voice files.
- Every video uses the owner's cloned voice and the standard dark background (no `sketch` scenes).
