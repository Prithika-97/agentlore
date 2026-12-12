---
description: Write the Short for a calendar date: script, fact-check, visuals, titles (usage: /draft <YYYY-MM-DD>)
---

Make the draft for calendar date $ARGUMENTS (IST) in `drafts/$ARGUMENTS/`. Nothing is rendered or published here.

1. Read the item in `state/content_calendar.json` and the owner rules in it. If it has `versions_for_owner: 2`, make
   two genuinely different versions in `drafts/$ARGUMENTS/v1/` and `v2/` (steps 2–5 for each).
2. **scriptwriter** -> `script.md`, `storyboard.json`, `sources.md`.
3. **fact-checker** -> `factcheck.json` + `factcheck.md`.
   - `block`: send the report to the scriptwriter, fix, check again (at most 2 rounds); still blocked -> stop and
     report to the owner.
   - `replace-item`: stop; propose the next best planned topic to the owner.
4. **visual-designer** -> storyboard diagram blocks, `diagram.mmd` + `diagram.png`, `visuals.md`.
   If the visuals added any number or text claim, run the fact-checker again on those.
5. **title-thumbnail** -> `package.json`. Then **fact-checker** checks the titles, description, caption and cover
   text against `factcheck.json` (same rules: a title or cover may not say more than the script's supported claims);
   fixes go back to title-thumbnail.
6. Write `drafts/$ARGUMENTS/README.md` for the owner: the pick, the script (plain text), the fact-check result, the
   diagram, titles, and what to look at. Set the calendar item's status to `drafted` (or `fact_checked` once passed).

CLAUDE.md applies (sources, no credit tools beyond the budget, no logos, privacy).
