---
description: Monday deep research: trends, competitors & gaps, curriculum, posting times, weekly long-form options
---

Weekly research for agentlore (runs on Monday). Today's date in IST: use the system date.

1. **trend-researcher** in **weekly** mode -> `state/research/<today>/trends.json` (top 15 + 3 weekly long-form options).
2. **competitor-gap-analyst** -> `state/research/<today>/competitors.md` + `gaps.json`, `state/competitors.json`.
   (Steps 1 and 2 are independent: run them in parallel.)
3. **timing-strategist** -> `state/posting_slots.json` + `state/research/<today>/timing.md`.
4. **curriculum-architect** (after 1–3) -> `state/series_map.json`, `state/content_calendar.json` (14 days),
   `state/research/<today>/calendar.md`.
5. Write `state/research/<today>/WEEKLY.md` for the owner: the 3 weekly-video options (owner picks one), the 14-day
   calendar, the series map, posting slots and any change with its reason, top competitor findings, and anything that
   needs the owner (logins, budgets, decisions).

Rules: CLAUDE.md applies. If a connector is not logged in (alphaXiv, vidIQ), continue with the other sources and say
so in WEEKLY.md. Never invent sources.
