# agentlore weekly research: 2026-12-12 (first run)

> **Owner's decisions (2026-12-12)**
> 1. Weekly long-form order: **W1 MCP goes stateless** (this week), **W3 Earth-observation agent** (next week, built on
>    the owner's own NASA MODIS/VIIRS wildfire project), then **W2 Who guards the agent**.
> 2. Calendar approved. News Shorts are re-verified by the Fact-Checker on the day they are produced and replaced if
>    stale or no longer true. The first Short (Agentic AI from zero #1) gets the strongest hook and visuals, in 2
>    versions for the owner to choose from.
> 3. Weekly long-form moves to **Sunday 11:00 IST** (resolves the Saturday 17:00 clash in item 3 below).

Written in plain words for the owner. Nothing here is published; every video still needs your approval.

## 1. Pick the weekly long-form video (you choose one)

All three are builder-level and use official sources. Saturday 17:00 IST is the long-form slot.

**W1. MCP goes stateless (25-30 min).** MCP, the standard way agents plug into tools, dropped its "handshake" and per-connection memory in the 2026-07-28 spec. You rebuild a tiny server the new way and leave with a migration checklist. Risk: the spec is from July, so frame it as "how to build for it", not breaking news. Fed by Shorts on 12-20, 12-21, 12-26.

**W2. Who guards the agent? Three ways to stop prompt injection (25-35 min).** What happens when an agent reads poisoned text and then sends an email; three defenses from this month's preprints, compared. Risk: all are new, not peer-reviewed papers; present them as proposals with the authors' numbers. Fed by Shorts on 12-14, 12-15, 12-19, 12-25. This one has the most Shorts already planned and is the freshest.

**W3. Build an Earth-observation agent (25-35 min).** An agent that reads NASA FIRMS fire detections, plus the community Earthdata server, with tool calls measured. Risk: needs your free FIRMS key (MAP_KEY) and a prototype first. Only 2 Shorts feed it so far; if you pick it, I add more.

My suggestion: W2 (freshest, most Shorts support it, best match for the approval-gate theme). Your call.

## 2. The 14 days (12-13 to 12-26)

First Short goes out after the pipeline is built, so dates may shift later by the same number of days.

| Date | IST | Series # | Topic | Format | Level | Feeds |
|---|---|---|---|---|---|---|
| 12-13 Sun | 17:00 | Agentic AI from zero #1 | What an agent is: the loop | explainer | beginner | foundation |
| 12-14 Mon | 18:30 | News #1 | Claude Duet leaves preview (announced 12-10) | news | beginner | W2 |
| 12-15 Tue | 18:30 | Paper in 60 seconds #1 | Escrow: judge a tool call on clean state (preprint 12-09) | paper | builder | W2 |
| 12-16 Wed | 18:30 | Build an agent #1 | The agent loop in about 15 lines of Python | mini-build | builder | foundation |
| 12-17 Thu | 18:30 | Zero #2 | Tools: how an agent acts | explainer | beginner | foundation |
| 12-18 Fri | 18:30 | Zero #3 | Memory: the myth that an agent remembers you | myth-vs-fact | beginner | foundation |
| 12-19 Sat | 17:00 | Paper #2 | Safe in chat is not safe as an agent (preprint 12-02) | paper | beginner | W2 |
| 12-20 Sun | 17:00 | MCP and protocols #1 | MCP vs A2A: tools versus teammates | explainer | beginner | W1 |
| 12-21 Mon | 18:30 | MCP and protocols #2 | MCP deleted its handshake (spec 2026-07-28) | news | builder | W1 |
| 12-22 Tue | 18:30 | Build an agent #2 | Add a second tool and a step limit | mini-build | builder | foundation |
| 12-23 Wed | 18:30 | Paper #3 | TAE-Bench: same answer, 15 tool calls vs 3 (paper 11-28) | paper | builder | W3 |
| 12-24 Thu | 18:30 | AI for Earth #1 | Wildfire data for an agent: NASA FIRMS | mini-build | builder | W3 |
| 12-25 Fri | 18:30 | Paper #4 | An OS kernel for agents (preprint 12-09) | paper | advanced | W2 |
| 12-26 Sat | 17:00 | MCP and protocols #3 | How a stateless MCP server asks you a question | explainer | advanced | W1 |

Mix: 6 beginner, 6 builder, 2 advanced. 13 of 14 are agentic AI, 1 is Earth data. Fresh news and preprints sit in week one. No neighbouring days share format, hook type or visual style.

## 3. Series map (the learning path)

- **Agentic AI from zero** (beginner): 1 the loop, 2 tools, 3 memory, then planned: 4 everything is text (how a message can forge a user turn), 5 planning and when to stop, 6 evaluation.
- **Build an agent, step by step** (builder): one small "report agent" all the way through: 1 the loop in code, 2 a second tool and a step limit, then 3 MCP tool, 4 count tool calls, 5 guard the send step.
- **Paper in 60 seconds**: Escrow, Multi Surface Attack, TAE-Bench, AaOS (each with the paper's own numbers and limits).
- **Agents in the news**: Claude Duet now; later framework changelogs and openai/mcpfs.
- **AI for Earth**: FIRMS fires now; Earthdata MCP server next.
- **MCP and protocols** (new, my proposal): MCP vs A2A, the stateless spec, multi round-trip. Reason: three top trends and a competitor gap are about MCP, and they need an ordered path.

Each Short's description will link the previous and next episode in its series and the related weekly video.

## 4. Posting slots (from state/posting_slots.json, low confidence, to be tested)

YouTube Shorts: weekdays 18:30 IST, weekends 17:00. Instagram Reels: weekdays 19:30, weekends 18:00. Weekly long-form: Saturday 17:00. These come from general studies, not India-specific data; the channel's own analytics will retune them.

## 5. What the competitors show (details in competitors.md and gaps.json)

- Roadmap and "learn agentic AI from scratch" videos win on both platforms (Instagram 180.5K, 82.5K views; a roadmap video at 308.6K). But they only point to other people's content. agentlore's gap: a real numbered path with code.
- Numbers in the hook work (137 agents 570.7K views; "5% to 40%" 31.7K), but big-number company claims are unverified hype. Gap: hype checks traced to sources.
- Small channels do break out on Shorts (278 and 5K subscribers), so channel size is not a barrier.
- Few agent Shorts teach one mechanism with code. Gaps used as angles: the agent loop with runnable code, paper-number explainers, MCP and evals for beginners.
- Not copied: comment-for-link funnels, "subscribe for link", sponsored content passed off as teaching.

## 6. vidIQ credits used this run

40 of 75 credits (8 calls at 5 credits; source: state/costs.csv). Plan renews on the 17th. This calendar step spent nothing and called no credit-spending tool.

## 7. What needs you

1. Pick W1, W2 or W3 for the weekly video.
2. If W3 or the 12-24 Short stays: request a free NASA FIRMS MAP_KEY (it goes only in the git-ignored secrets area, never in chat).
3. Saturday 12-19 and 12-26: the Short slot (17:00) is the same minute as the weekly long-form (17:00). Keep both, or move the Short earlier or later?
4. Foundation Shorts (12-13, 12-16, 12-17, 12-18, 12-22) use the official tool-use docs and Anthropic's "Building effective agents" post, which I opened. The memory Short claims only what those pages say.
5. Before filming: verify FIRMS source names and limits; do not state a Claude Duet connector count (sources conflict); check current client support before saying any client supports the new MCP spec.
6. Nothing posts without your approval.
