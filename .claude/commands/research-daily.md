---
description: Lean daily research: what's new in agentic AI in the last 48 h, then top up the 14-day calendar
---

Daily research for agentlore (keep it lean: the owner's Claude Pro limits). Today's date in IST: use the system date.

1. Run the **trend-researcher** agent in **daily** mode (about 8 searches: examples and sources for the
   current module's field, plus Lab-notes candidates) ->
   `state/research/<today>/trends.json` + `trends.md`.
2. Run the **curriculum-architect** agent: keep the calendar 14 days ahead, following `state/series_map.json` (v4); never touch items past `planned`.
3. Write a 5-line summary to `state/logs/research-<today>.log` and print it: new topics, calendar changes, anything
   that needs the owner.

Rules: CLAUDE.md applies (free/read-only tools only unless `state/budget.json` allows; every claim sourced). If a step
fails, log the error clearly and stop; never invent sources to fill a gap.
