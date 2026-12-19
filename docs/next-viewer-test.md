# Next: Chrome closed + viewer-test changes (19 Dec)

## 1. Render M1·E1 now (don't wait for the calendar revision)
Chrome is fully closed (tray icon too). Check memory; if it's above 2.5 GB, start the M1·E1 render in my cloned voice right away so it's ready for 17:00. If it's still low, tell me exactly which processes to close.

Before you start the render, apply these small M1·E1 changes (they don't need a new fact-check, except the bio/credibility line):
- Make the "M1·E1" label small and secondary (a corner tag), not a headline. The Short must work for someone who never sees episode 2.
- Check M1·E1 stands alone: full problem → fix → takeaway inside the 60 s. The "Next: …" line stays, but only as the last 2–3 seconds.
- Caption: add "Code + diagram: link in bio" (see point 3 below for where that link goes).

## 2. While it renders: viewer-test changes to calendar v3 (light work only, no other heavy jobs)
1. **Shrink Module 1 to 2 episodes:** E1 chatbot vs workflow vs agent (today), E2 when a workflow beats an agent. Drop or merge M1·E3/E4 (the loop and step limits can live inside Module 2 and Agent Clinic episodes). Move the first **Agent Clinic, "the same flight booked twice"**, into week 1.
2. **Every Short stands alone:** full problem → fix → takeaway in 60 s. Keep the episode label small. Create a "Start here" playlist plan per module (YouTube playlists + a pinned Instagram Reel/highlight), to set up when publishing is built.
3. **A takeaway on GitHub for every Short:** code and/or the diagram in `examples/<date>-<episode>/` with a short README (what problem, the fix, how to run it). The caption says "Code + diagram: link in bio".
   - My main repo is private, so a private link won't work. Create a **separate public repo, `agentlore-examples`**, holding only the examples (MIT license, my noreply email, no secrets, no voice files, pre-commit + secret scan on). Ask me before creating it. The bio link points there.
   - Today: create `examples/2026-12-19-m1e1/` with the refund diagram (PNG + Mermaid source) and a tiny runnable sketch of "workflow vs agent" for the refund case (clearly a teaching example, no real API keys needed; use a fake/mock model if that keeps it runnable for free).
4. **Show the agent really running** for 3–5 s (terminal or trace), labelled "real run", where possible. Plan which upcoming episodes get a real run and how we record it (e.g. run the example script and capture the terminal). It's not required for M1·E1.
5. **Credibility in the channel profile and bio:** I build applied agentic AI programs, and I built a wildfire agent on NASA FIRMS data. Keep the Instagram bio within 150 characters and keep the AI-voice disclosure. Don't name my employer. Fact-check that the wording only says what I've told you.

## 3. Show me before anything else is rendered
- The revised 14-day calendar (table: date, episode/format, scenario, concept, "after this you can…", real run yes/no, example folder).
- The updated channel profile + bio.
- The `agentlore-examples` repo plan, for my yes.
Commit + push the changes to the main repo with a CHANGELOG entry ("Viewer-test changes").

## 4. Housekeeping
Claude Code showed "Auto-update failed · Run claude doctor". After the render finishes (not during it), run `claude doctor` and tell me what it says.
