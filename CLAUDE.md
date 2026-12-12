# agentlore: guide for Claude Code and its agents

agentlore researches agentic AI (and space/Earth-observation data) and teaches it through one daily Short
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
| `state/content_calendar.json` | the 14-day plan: one item per day (topic, series, format, angle, hook, sources, status) |
| `state/series.json` | the learning path: series, episode order, links between episodes and playlists |
| `state/posting_slots.json` | posting times in IST with sources and a change log |
| `state/posted.json` | everything published (topic, format, style, hook pattern, links); never repeat a topic |
| `state/research/<date>/` | raw research output (trends, competitors, sources) |
| `state/budget.json`, `state/costs.csv` | credit budgets set by the owner, and the cost log |
| `state/logs/` | run logs (git-ignored) |
| `drafts/<date>/`, `review/<date>/`, `weekly/<date>/` | scripts; videos waiting for approval; the weekly workflow |

## Audience and voice of the channel

India + global, beginner-friendly but technically correct; levels: beginner / builder / advanced. Tone: clear,
curious, accurate. English only (for now). Dates in IST.
