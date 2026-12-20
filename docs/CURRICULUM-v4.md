# agentlore content strategy v4: agentic AI, taught through missions across fields

**Status:** approved by the owner (20 Dec 2026). Replaces the module table in CURRICULUM-v3 (§2) and the recurring formats (§3). The teaching formula, fact-check rules, AI labels and safety rules from v3 stay.

## Why v4

v3's modules (tools → memory → planning → MCP → multi-agent → guardrails → evals → production) follow the same roadmap every course and YouTube channel already uses. The projects (travel booker, support bot, research assistant, hiring pipeline) are the same ones everyone builds. That makes us forgettable, and forgettable doesn't earn money.

v4 keeps the **same concepts** (we still teach agentic AI end to end), but each module is a **mission in a different field**, and the field's real constraint is what forces the concept. Viewers don't remember "Module 3: Memory". They remember "the agent that read 2,000 excavation notes and found what the archaeologists missed".

**Rule of thumb for every module:** *the field creates the problem, the problem demands the concept.* If a concept could be taught with any generic example, pick a field where it matters more.

---

## 1. The modules

| # | Module (mission) | Field | The real constraint | Concepts it forces | Twist that makes it shareable | Repo project (runnable) |
|---|---|---|---|---|---|---|
| 1 | **Agent or not?** (posted: M1·E1, E2) | Retail → 5 fields | Most "agents" should be workflows | chatbot vs workflow vs agent · cost of autonomy · the agent loop | E3 is a rapid quiz: 5 jobs from 5 fields, "agent or not?" Comment your answers | `m1-agent-or-not/`: same refund task built 3 ways, cost + steps compared |
| 2 | **The Monsoon Farmer** | Agriculture | A farmer asks by **voice, in Tamil, on a cheap phone**: "Should I irrigate tomorrow?" Sensors go offline, networks drop | tool calling · tool schemas · tool errors and retries · voice + regional-language I/O · working offline / low bandwidth | The agent says **"don't irrigate, rain is coming"**, saving water and money | `m2-monsoon-farmer/`: Open-Meteo weather (free, no key) + mock soil sensor + mock mandi prices; text and voice mode |
| 3 | **The Archaeologist's Notebook** | History / archaeology | Thousands of field notes, photos and inscriptions; no context window holds them all | context limits · RAG · long-term memory · knowledge graphs · always cite the source · deciding what to forget | The agent links two finds recorded 3 years apart that nobody connected | `m3-dig-notebook/`: RAG over a fictional excavation archive, every answer cites the note it came from |
| 4 | **Mission Control** | Space / Earth observation | One satellite, limited passes, clouds, and a flood that starts mid-plan | plan-and-execute · re-planning when the world changes · constraints · step limits · when to stop | The plan **breaks live** on screen and the agent rebuilds it in seconds | `m4-mission-control/`: imaging-schedule planner with mock passes + real cloud forecast (Open-Meteo) |
| 5 | **8 PM Rush** | Cloud kitchen / food delivery | 60 orders, 3 cooks, 2 riders, one ingredient running out | multi-agent: orchestrator–workers · handoffs · shared state · agents disagreeing · when multi-agent is overkill | Order agent and inventory agent **argue** about the last paneer | `m5-kitchen-brigade/`: 4 small agents + a simulator that replays a rush hour |
| 6 | **The Indie Artist's Manager** | Music / creator economy | The artist's life is split across 6 apps: library, calendar, email, streaming stats, payments | MCP: servers, tools, resources · auth and permissions · building your own MCP server · local vs remote | We **build a tiny MCP server** on camera and the agent instantly uses it | `m6-artist-manager-mcp/`: a minimal MCP server (calendar + gig list) + an agent that uses it |
| 7 | **Grandma's Home Assistant** | Elder care at home (non-medical) | The agent can lock doors, call family and order groceries. A spam SMS tries to trick it | prompt injection · permission tiers · human-in-the-loop approval · refusing when unsure · audit logs | The scam message almost works, then the guardrail catches it | `m7-safe-home/`: home-assistant agent with an approval gate and an injection test suite |
| 8 | **Objection, Your Honour** | Law | AI-made case citations that don't exist (lawyers have been sanctioned for this, e.g. Mata v. Avianca, 2023) | hallucination · eval sets · checking claims against a source · LLM-as-judge and its limits · tracing a run | The agent **catches its own fake citation** before it reaches the judge | `m8-citation-checker/`: verify citations against a real public case-law API (CourtListener) + an eval set |
| 9 | **Flood Night** | Disaster response | 10,000 SOS messages in 3 hours, duplicates, panic, the internet dropping | production: queues · cost per task · latency · rate limits · fallbacks · monitoring · graceful degradation | The dashboard shows the agent **staying calm when traffic spikes 50×** | `m9-flood-desk/`: triage + dedupe pipeline with a load simulator and a cost meter |
| 10 | **The Tea-Estate Drone** | Physical world / robotics | An agent that moves things in the real world can't "undo" | perceive → decide → act · safety envelopes · simulate before you fly · when a human must take over | Same agent, sim vs reality: the sim fails in a way that would have crashed the drone | `m10-drone-sim/`: a 2D field simulator; the agent plans a pest-survey route inside safety limits |
| 11 | **Capstone: AI for Earth** | Climate / wildfire | Live satellite fire data, real stakes | everything: tools, memory, planning, MCP, multi-agent, guardrails, evals, production | Built on **my own NASA Space Apps work** (MODIS/VIIRS fires) | `m11-wildfire-watch/`: NASA FIRMS (free key) → detect → explain → alert, end to end |

Each module: 4–6 Shorts + 1 weekly long video where I build that module's project end to end.

**Safety and accuracy rules for fields:**
- Scenarios are fictional and labelled "example". No real farmer, artist, court, family or company is shown as doing something.
- Medical, legal and financial content teaches **how the agent is built**, never advice to the viewer. Module 7 is home help, not health care.
- Every factual claim about a field (crop practice, legal case, satellite passes) gets a source, like any technical claim.

## 2. Recurring formats (v4)

- **Agent or Not?** A job from any field. Viewers vote in the comments before the answer. Built for comments and shares, our cheapest growth lever.
- **Steal This Agent:** a business idea in one field, the architecture in 60 s, and the one hard part. Pulls in founders and builders, the audience that later buys templates or courses.
- **Agent vs Agent:** two agents negotiate or compete (buyer vs seller at a bike sale, two delivery bots sharing one lane). Teaches A2A and incentives, and it's entertaining.
- **Agent Clinic:** a failure from the current module's field → diagnose → fix.
- **Lab notes** (max 1 a week): a new paper or release, explained only through what it changes for a builder.

Rotation: never two of the same format in a row; at least 4 of every 7 days are module episodes. Every recurring episode borrows a field we haven't used yet.

## 3. How the posted episodes fit

- M1·E1 (chatbot vs workflow vs agent) and M1·E2 (refund bot should be a workflow) stay exactly as they are.
- **M1·E3 "Agent or Not? 5 jobs, 5 fields"** closes Module 1 and is the bridge to v4: irrigation timer, cricket score updates, wildfire spotting, wedding planning, restaurant reservations.
- Module 2 (The Monsoon Farmer) starts right after.

## 4. Why this helps revenue

- **Wider audience:** each field brings its own viewers (agritech, legal tech, space, food business) and its own search terms, not only "AI agents".
- **Sponsor fit:** field modules match sponsors (agritech startups, dev tools, cloud credits) better than generic tutorials.
- **Products later:** each module's project is a ready-made template or mini-course ("build the Monsoon Farmer agent"). "Steal This Agent" builds the buyer audience.
- **Different = memorable:** no other channel teaches MCP through a musician's manager or evals through a courtroom.

## 5. Repo changes (agentlore-examples, public)

> 2026-12-20: mission folders are added when their code exists. Today that is m1 and m2.

```
agentlore-examples/
  README.md                  # the map: 11 missions, field, concept, status
  m1-agent-or-not/
  m2-monsoon-farmer/
  ...
  m11-wildfire-watch/
  formats/
    agent-or-not/  steal-this-agent/  agent-vs-agent/  clinic/
  episodes/2026-12-19-m1e1/  2026-12-21-m1e2/   # per-episode code + diagram (kept)
```

Every module folder: `README.md` (the mission, the field constraint, the architecture diagram, what each episode adds), runnable code with **free or mock data only** (no paid keys needed to try it), `data/` with clearly fictional sample data, and `EPISODES.md` linking each Short to the code it explains. Never commit .env, secrets or voice files.

## 6. What changes inside agentlore (private repo)

- `state/series_map.json`: rebuilt around Modules 1–11 + the v4 formats.
- 14-day calendar from Mon 21 Dec: M1·E3 first, then Module 2, with formats interleaved.
- Curriculum Architect: each item gets field, mission, constraint, concept, learning objective ("After this, you can…"), format.
- Trend Researcher: finds real-world examples and sources **for the current field**, and Lab-notes candidates.
- Visual Designer: each module gets its own visual world (field-specific icons and colours on the shared brand base), and the mission diagram grows one part per episode.
- Fact-Checker: field facts sourced; scenarios marked as examples.
