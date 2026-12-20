> Replaced by `docs/CURRICULUM-v4.md` on 20 Dec 2026 (modules and formats). The teaching formula below still applies.

# agentlore content strategy v3: agentic AI, end to end, through real problems

Owner's decision (19 Dec 2026): agentlore is an **educational channel**. It teaches agentic AI **end to end**, from "why an agent at all" to running one in production, through **scenario-based, real-world problem solving**. Every episode starts from a real problem someone has, not from a news item or a paper.

This replaces calendar v2's news/paper-led mix. Papers and news are kept only as supporting evidence inside lessons, plus at most one "Lab notes" Short a week.

---

## 1. The teaching formula (every Short)

1. **The problem (0–3 s):** a concrete situation. "A customer asks for a refund on an order that shipped yesterday. Your chatbot says 'please contact support'."
2. **Why the naive approach fails (3–12 s):** show it breaking.
3. **The agentic concept (12–40 s):** the one idea this episode teaches, shown as an animated architecture: what each part does, what flows where, step by step.
4. **The trade-off or mistake to avoid (40–55 s):** when it goes wrong, what it costs, when NOT to use it.
5. **Recap + next (55–60 s):** one-line takeaway, "Module X · Episode Y", and what the next episode solves.

Rules:
- One concept per Short. Scenario first, jargon second, and every term explained in plain words the first time.
- Scenarios are realistic but fictional ("an online store", "a travel startup"), labelled as examples. Never claim a real company does something without a source.
- Technical claims (how tool calling works, what MCP does, benchmark numbers) are still sourced and fact-checked.
- Every module carries **one running case study** across its episodes, so viewers watch the system grow.
- No "what is an agent" fluff for its own sake (owner's earlier note): even Module 1 teaches through a real decision, not definitions.

## 2. The curriculum (modules = real problems)

| # | Module | Running scenario | Concepts taught (≈1 Short each) |
|---|---|---|---|
| 1 | **Do you even need an agent?** | An online store's refund requests | chatbot vs workflow vs agent · when a fixed workflow is better · the agent loop · cost of autonomy |
| 2 | **Tools: letting the model act** | A travel assistant booking a flight | tool calling · tool schemas and descriptions · the model asks, your code acts · tool errors and retries · too many tools |
| 3 | **Memory and context** | A support agent that remembers customers | context window limits · short-term vs long-term memory · RAG for company docs · summarising long conversations · what NOT to remember (privacy) |
| 4 | **Planning and reasoning** | A research assistant writing a market report | ReAct (think → act → observe) · plan-and-execute · self-check / reflection · stopping conditions and step limits |
| 5 | **Connecting to the real world (MCP)** | Connecting an agent to a company's Drive, Slack and database | what MCP solves · servers, tools, resources · local vs remote servers · auth and permissions · stateless MCP |
| 6 | **Multi-agent systems** | A hiring pipeline: screen → schedule → brief | orchestrator–worker · handoffs · when multi-agent is overkill · A2A between agents · shared state |
| 7 | **Guardrails and safety** | An agent with access to email and payments | prompt injection (incl. the Escrow paper) · tool permissions · human-in-the-loop approval · sandboxing · audit logs |
| 8 | **Evals and debugging** | The support agent misbehaves in production | why agents fail · tracing a run · building an eval set · LLM-as-judge and its limits · regression tests |
| 9 | **Production** | Scaling the travel assistant to 10,000 users | cost per task · latency · caching · rate limits · fallbacks · monitoring |
| 10 | **Capstone: AI for Earth** | A wildfire-monitoring agent on NASA FIRMS data (owner's own experience) | end-to-end build using every module: tools, memory, planning, MCP, guardrails, evals, deployment |

Each module ≈ 4–6 Shorts + 1 weekly long-form video where I build the module's case study end to end (the weekly recording). Order: Modules 1 → 10, but a Module can be interleaved with recurring formats below so the feed doesn't feel like homework.

## 3. Recurring formats (variety, still educational)

- **Agent Clinic:** a real-looking failure ("the agent booked the same flight twice") → diagnose → fix. Ties to the current module.
- **Design it in 60 s:** a business problem → I sketch the agent architecture live (animated build-up) → one trade-off.
- **Mistake of the week:** one common anti-pattern and the fix.
- **Lab notes (max 1 a week):** a new paper or release, explained only through what it changes for a builder, linked to a module. (Escrow becomes Module 7 / Lab notes.)

Rotation: never two of the same format in a row; at least 4 of every 7 days are module episodes.

## 4. What each agent changes

- **Curriculum Architect:** rebuild state/series_map.json around Modules 1–10 + the recurring formats; rebuild the 14-day calendar from today (Sat 19 Dec) starting with Module 1, Episode 1. Each item gets: module, episode, scenario, concept, learning objective (one sentence: "After this, you can…"), prerequisites, format.
- **Trend Researcher:** no longer picks topics. It finds (a) fresh real-world examples and failure stories for the current module, (b) up-to-date docs and sources for each concept, (c) Lab-notes candidates. Keep it lean.
- **Competitor & Gap Analyst:** check which modules/concepts competitors cover badly; feed that into episode angles.
- **Scriptwriter:** use the 5-step teaching formula above, the scenario of the module, a learning objective, and a "mistake to avoid". Natural, human tone (see docs/next-visuals.md).
- **Visual Designer:** every episode shows the scenario's architecture growing: the same case-study diagram gains one new part per episode, so viewers see the whole system build up across a module.
- **Fact-Checker:** technical claims sourced; scenario details marked as illustrative; no invented statistics.
- **Title & Thumbnail:** problem-first titles ("Your refund bot can't refund. Here's the fix"), with "M1·E1"-style series markers.
- **Weekly video:** the module's full build, recorded by me, with code in the repo.

## 5. Deliverables before anything is rendered
1. Updated series map and a 14-day calendar (from 19 Dec) in a table: date, module/episode or format, scenario, concept, learning objective.
2. The full script + storyboard outline for **M1·E1** for my approval.
3. A one-paragraph channel description and bio for YouTube/Instagram based on this strategy.
4. Decision for me: post Escrow first (it's ready, but it's a paper breakdown) or open the channel with M1·E1. Recommend one.

Update docs/PLAN.md, CLAUDE.md (content rules), and the agents' instructions; commit + push with a CHANGELOG entry ("Content strategy v3").
