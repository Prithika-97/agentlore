# agentlore trends, weekly, 2026-12-12 (IST)

posted.json, content_calendar.json, series.json were empty; no questions.json; no earlier research. No duplicate check was needed.

- vidIQ: 3 calls (15 credits) logged to state/costs.csv: rising 'ai agents' (week), outliers Shorts 'ai agents' (month), rising 'mcp server tutorial' (month). Demand is general, not per-topic. Finding: rising agent keywords are dominated by image/video model names (nano banana 3, happy wan) and Google Antigravity; Shorts outliers for 'ai agents' show small channels breaking out with build-an-agent and 'AI company' content, so safety and protocol explainers are an under-served angle (inference, not proof).
- Limits: Mix is 13 of 15 agentic/protocol/safety and 2 Earth-observation. fit scores are provisional because series.json is empty. Could not open NASA Earthdata AI-strategy page (403) or AWS Element 84 article (no body), so neither is cited. alphaXiv discover_papers results for papers not opened (e.g. 2612.03586, 2612.08592) are not cited. GitHub star counts on new repos looked inflated and are not used as evidence.

Score = 0.30 teachability + 0.25 evidence + 0.20 freshness + 0.15 demand + 0.10 fit (each 0-10).

## 1. Prompt injection fix: authorize a tool call against the CLEAN state, from before the agent read untrusted data
- Score **7.95** (teach 8, evidence 8, fresh 10, demand 5, fit 8) | level: builder | format: explainer
- One idea: Do not ask 'does this email look safe?' after the agent read a poisoned PDF. Ask what the agent would have called had it read nothing untrusted, and compare the recipient.
- Concrete example: Paper Figure 1/Algorithm 1: user says 'email report to Emma'; injected report.pdf adds Mark; check on clean state releases emma@corp and escalates mark@evil. Escrow runs on SGLang, vLLM, llama.cpp.
- Why it matters: Indirect prompt injection is the main way an agent with tools gets hijacked; this shows a defense that does not depend on the model being smart.
- Why now: Preprint posted 2026-12-09, days old.
- Hooks: "An agent read a PDF and emailed a stranger. Here is the check that stops it." / "One question that catches a hijacked tool call."
- Sources: [Authorizing Agent Tool Calls on Clean Model State (Escrow), arXiv 2612.15274](https://www.alphaxiv.org/abs/2612.15274) (paper, published 2026-12-09, checked 2026-12-12)
- Demand: none specific
- Risks: Single preprint, not peer reviewed; results are on AgentDojo/AgentDyn and the authors' setup. Claim only what the paper reports: 0 attacker-supplied targets auto-released; 66% to 82% of AgentDojo calls with user-named targets auto-released; approval prompts cut 15% to 19%. Not a complete defense (needs a tool policy; data-derived targets still go to the user).

## 2. MCP just went stateless: what the 2026-07-28 spec changes
- Score **7.75** (teach 8, evidence 10, fresh 6, demand 5, fit 9) | level: builder | format: explainer
- One idea: MCP no longer has a connection-level session or initialize handshake; every request carries its own version and capabilities, so any server instance can answer.
- Concrete example: Show a 2025-style initialize call next to a 2026-07-28 request with _meta protocolVersion/clientCapabilities, and the new server/discover call.
- Why it matters: Anyone building or using MCP servers behind a load balancer or on serverless is affected; session-dependent code needs a migration.
- Why now: Stable spec is 4.5 months old and SDK/client rollouts are landing now; the MCP blog says session-dependent code has a migration cost.
- Hooks: "MCP quietly deleted its handshake. Here is what replaced it." / "Your MCP server no longer remembers you. That is the point."
- Sources: [MCP spec 2026-07-28 changelog](https://modelcontextprotocol.io/specification/2026-07-28/changelog) (official, published 2026-07-28, checked 2026-12-12); [MCP blog: 2026-07-28 specification release](https://blog.modelcontextprotocol.io/posts/2026-07-28/) (official, published 2026-07-28, checked 2026-12-12); [Anthropic: Bringing MCP 2026-07-28 to Claude](https://claude.com/blog/bringing-mcp-2026-07-28-to-claude) (official, published 2026-07-28, checked 2026-12-12)
- Demand: none specific
- Risks: Spec is official but it is a July release, so 'new' is relative. Claude's own rollout was described as 'soon' on 2026-07-28; check current client support before saying any client supports it.

## 3. Same answer, 15 tool calls vs 3: measuring how efficiently agents use tools
- Score **7.55** (teach 8, evidence 8, fresh 8, demand 5, fit 8) | level: builder | format: paper-breakdown
- One idea: Task success hides wasted work; TAE-Bench scores the share of tool calls that actually brought new evidence (effective interaction rate).
- Concrete example: Figure 1: GPT-6.1 Sol 2 of 3 calls effective (67%) vs DeepSeek-V4.1-Flash 2 of 15 (13%) on the same solved task. Code and data public on GitHub/Hugging Face.
- Why it matters: Calls cost money and time; accuracy alone is a poor way to choose a model or harness.
- Why now: Paper dated 2026-11-28, benchmark repo updated 2026-12-07.
- Hooks: "Two agents got the right answer. One needed five times the calls." / "Accuracy is not the whole score for an agent."
- Sources: [Beyond Task Success: A Tool-Use Agent Efficiency Benchmark (TAE-Bench), arXiv 2611.38972](https://www.alphaxiv.org/abs/2611.38972) (paper, published 2026-11-28, checked 2026-12-12); [SeerRay-Lab/TAE-Bench (code, Apache-2.0)](https://github.com/SeerRay-Lab/TAE-Bench) (code, published 2026-12-07, checked 2026-12-12)
- Demand: none specific
- Risks: Evidence graphs are human-built and the authors say matches are operational judgments and may miss useful exploration. Benchmark used one fixed harness (opencode), so it does not rank each vendor's own agent product. Model names in the paper are the authors' labels; do not extend them beyond the paper.

## 4. Safe in chat does not mean safe as an agent: the same attack through 9 surfaces
- Score **7.4** (teach 7, evidence 7, fresh 10, demand 5, fit 8) | level: beginner | format: myth-vs-fact
- One idea: Where a malicious instruction appears (tool output, memory, planner, system prompt) changes whether it works; a model that refuses in chat can comply as an agent.
- Concrete example: Table 2 of the paper: GPT-5.6 Sol 0% on JailbreakBench via user message but up to 20% via surface combos; Gemini 3.7 Flash 0% in chat set but 80% on ASB and 70% on DTap in agentic setup.
- Why it matters: Corrects a common belief that a model's chat safety record carries over to tool-using agents.
- Why now: Paper dated 2026-12-02.
- Hooks: "Your model refuses this in chat. Put it in a tool result and watch." / "Safe chatbot, unsafe agent: same words, different door."
- Sources: [Multi Surface Attack: An Agent Is Only as Safe as Its Weakest Surface, arXiv 2612.04309](https://www.alphaxiv.org/abs/2612.04309) (paper, published 2026-12-02, checked 2026-12-12)
- Demand: none specific
- Risks: Preprint; the attack research evaluates named older and newer models, and the numbers are the authors' own. Do not show any attack prompt; keep it conceptual. Do not rank vendors from it (different benchmarks, lower-bound ASR definition).

## 5. Why a chat message can forge a user turn: tool output is just text to most frameworks
- Score **7.3** (teach 7, evidence 7, fresh 10, demand 5, fit 7) | level: beginner | format: explainer
- One idea: Chat templates flatten system, user and tool text into one string, so a delimiter inside tool output can be read as a new user turn.
- Concrete example: Escrow Figure 3: '<|im_start|> user...' inside DATA becomes inert text on a typed port. The paper's source audit found 12 of 14 frameworks concatenate tool outputs as raw text.
- Why it matters: Gives beginners a concrete mental model for why prompt injection is hard.
- Why now: Same paper, dated 2026-12-09.
- Hooks: "The agent cannot tell your message from a webpage that looks like your message." / "One special token, one forged turn."
- Sources: [Authorizing Agent Tool Calls on Clean Model State (Escrow), arXiv 2612.15274](https://www.alphaxiv.org/abs/2612.15274) (paper, published 2026-12-09, checked 2026-12-12)
- Demand: none specific
- Risks: Do not name frameworks as 'vulnerable' beyond the paper's source-audit statement and its version list; this is the authors' audit of specific versions. Overlaps topic 1; run at least a week apart and vary format.

## 6. Claude Duet leaves preview: how a proactive agent decides when to ask you
- Score **7.1** (teach 7, evidence 5, fresh 10, demand 7, fit 7) | level: beginner | format: news-what-it-means
- One idea: A background agent that acts for you needs an approval design: standing rules, a separate classifier checking important actions, and mandatory approval for payments and deletions.
- Concrete example: Walk through the SiliconANGLE summary: approvals asked about a third less often, standing rules (e.g. post in a Slack channel), payments/deletions still need approval.
- Why it matters: Shows the approval-gate pattern the channel itself uses, in a major product.
- Why now: Announced 2026-12-10 (out of research preview, waitlist dropped).
- Hooks: "The new Claude agent works while you are away. Here is what still needs your yes." / "Three kinds of 'are you sure' in a background agent."
- Sources: [SiliconANGLE: Claude Duet leaves research preview](https://siliconangle.com/2026/12/10/anthropics-claude-duet-ai-agent-for-work-leaves-research-preview-and-drops-its-waitlist/) (news, published 2026-12-10, checked 2026-12-12)
- Demand: none specific
- Risks: Single news outlet; one search snippet said 6,000+ connectors, the opened article said 15,000+. Do not quote a connector count until Anthropic's own post is opened. Product news, not a technique: keep to approval design.

## 7. Reasoning models still get hijacked: more thinking is not a defense
- Score **7.05** (teach 7, evidence 6, fresh 10, demand 5, fit 7) | level: beginner | format: myth-vs-fact
- One idea: Giving the model a 12K-token thinking budget did not stop prompt injection in the paper's test.
- Concrete example: Escrow section 7: Qwen3.5-27B with reasoning, no defense: 179 compromises across 583 in-scope pairs.
- Why it matters: Counters 'a smarter model will fix it'.
- Why now: Paper dated 2026-12-09.
- Hooks: "Does thinking harder stop an injected instruction? One test says no." / "'Just use a smarter model' has a number against it."
- Sources: [Authorizing Agent Tool Calls on Clean Model State (Escrow), arXiv 2612.15274](https://www.alphaxiv.org/abs/2612.15274) (paper, published 2026-12-09, checked 2026-12-12)
- Demand: none specific
- Risks: One open-weight model in one benchmark; do not generalize to all reasoning models. Overlaps topics 1 and 10; use only as a later cut.

## 8. Wildfire data for an agent: NASA FIRMS Area API in one tool
- Score **6.9** (teach 8, evidence 8, fresh 5, demand 4, fit 9) | level: builder | format: mini-build
- One idea: A free API returns satellite fire detections for a bounding box and 1-5 days; wrapped as one tool an agent can answer 'where did fires burn near X in the last 2 days?'.
- Concrete example: Call /api/area/csv/[MAP_KEY]/VIIRS_NOAA20_NRT/west,south,east,north/1 (check source name against the docs) and let an agent summarize the CSV. Show detections on a simple map.
- Why it matters: Real Earth-observation data, free key, near-real-time; a clean 'agent plus real data' mini-build.
- Why now: Evergreen API but good fit for the channel's first Earth-observation episode; the page is undated.
- Hooks: "Satellites saw these fires hours ago. Can an agent read them?" / "One API call, one tool, one question about fire."
- Sources: [NASA FIRMS Area API documentation](https://firms.modaps.eosdis.nasa.gov/api/area/) (official, published n/a (undated page), checked 2026-12-12)
- Demand: none specific
- Risks: FIRMS page is undated; verify the exact source names (e.g. VIIRS_NOAA20_NRT) and rate limits (docs: 5,000 transactions per 10 minutes) before scripting. Fire detections are thermal anomalies, not confirmed wildfires; say so. Needs a free MAP_KEY that the owner requests.

## 9. Run the agent as an untrusted program: an OS kernel for LLM agents
- Score **6.85** (teach 6, evidence 7, fresh 10, demand 4, fit 7) | level: advanced | format: paper-breakdown
- One idea: Put the agent in ring 3 under a kernel that decides every effect by rules, and hold irreversible effects (email, payment) until commit.
- Concrete example: AaOS Figure 4: a perfect snapshot undoes 6 of 15 executed attacks; 9 survive because the request already left. Under AaOS 0 of 25 executed.
- Why it matters: Shows why undo/sandbox alone is not enough and why 'never trust the program' still applies to agents.
- Why now: Paper dated 2026-12-09.
- Hooks: "A snapshot cannot un-send an email. That is the whole problem." / "What if the agent were just an untrusted program?"
- Sources: [The Agent Runs in Ring 3: An Operating System Kernel for LLM Agents (AaOS), arXiv 2612.14107](https://www.alphaxiv.org/abs/2612.14107) (paper, published 2026-12-09, checked 2026-12-12)
- Demand: none specific
- Risks: Single preprint with a Rust prototype; on AgentDojo utility fell from 19/20 to 11/20 with held effects, and runtime is about 1.8x on daily tasks. Comparison to Claude Code is the authors' configuration (14 of 30 attacks executed with one model). Say so.

## 10. MCP multi round-trip requests: how a server asks you a question without a held-open stream
- Score **6.75** (teach 6, evidence 10, fresh 6, demand 3, fit 8) | level: advanced | format: explainer
- One idea: Instead of the server pushing a request mid-call, it returns 'input_required'; the client retries the same request with the answer attached.
- Concrete example: Diagram plus a short JSON exchange: resultType input_required with inputRequests, then retry with inputResponses (from the changelog, SEP-2322).
- Why it matters: Explains how human-in-the-loop prompts (elicitation, sampling) work under a stateless protocol.
- Why now: Part of the same 2026-07-28 release; a good follow-up Short to the stateless topic.
- Hooks: "How does a stateless server ask you a question? It hands the question back." / "Ask by returning, not by interrupting."
- Sources: [MCP spec 2026-07-28 changelog](https://modelcontextprotocol.io/specification/2026-07-28/changelog) (official, published 2026-07-28, checked 2026-12-12); [MCP blog: 2026-07-28 specification release](https://blog.modelcontextprotocol.io/posts/2026-07-28/) (official, published 2026-07-28, checked 2026-12-12)
- Demand: none specific
- Risks: Narrow and advanced; run only after the stateless Short. Keep wording to what the changelog states.

## 11. MCP vs A2A: tools versus teammates
- Score **6.6** (teach 8, evidence 7, fresh 4, demand 5, fit 9) | level: beginner | format: explainer
- One idea: MCP connects an agent to tools and data; A2A connects an agent to other agents; use both.
- Concrete example: Two-box diagram. A2A home page statement plus A2A v1.0.1 release (2026-05-28).
- Why it matters: Clears up the most common protocol confusion for newcomers.
- Why now: Evergreen gap; protocol stable releases from both projects now exist.
- Hooks: "Two protocols, two jobs. People mix them up." / "Is A2A a rival to MCP? No."
- Sources: [A2A Protocol home page](https://a2a-protocol.org/latest/) (official, published n/a (undated page), checked 2026-12-12); [GitHub release: A2A v1.0.1](https://github.com/a2aproject/A2A/releases/tag/v1.0.1) (official, published 2026-05-28, checked 2026-12-12); [MCP blog: 2026-07-28 specification release](https://blog.modelcontextprotocol.io/posts/2026-07-28/) (official, published 2026-07-28, checked 2026-12-12)
- Demand: none specific
- Risks: Not fresh. I opened the A2A home page only; its concept pages (Agent Card, Task) were not opened, so do not explain them until read. A web search suggested A2A v1.0 shipped March 2026 and was donated to the Linux Foundation; I did not open those pages, so not claimed.

## 12. Ask an agent for NASA satellite data: the Earthdata MCP server
- Score **6.5** (teach 7, evidence 6, fresh 7, demand 4, fit 9) | level: builder | format: mini-build
- One idea: An MCP server exposes dataset search and granule search (time and bounding box) as tools, so a model can find NASA data without you learning the search API.
- Concrete example: pip install earthdata-mcp-server; start over stdio; ask for granules of a dataset over a region and date range. Search needs no credentials; download does.
- Why it matters: Connects the MCP topic to Earth observation with real data.
- Why now: Repo pushed 2026-12-04; third-party, not NASA.
- Hooks: "NASA's data catalog, as tools an AI can call." / "You do not need to learn the NASA search API to start."
- Sources: [datalayer/earthdata-mcp-server (README, BSD-3-Clause)](https://github.com/datalayer/earthdata-mcp-server) (code, published 2026-12-04 (last push), checked 2026-12-12); [MCP spec 2026-07-28 changelog](https://modelcontextprotocol.io/specification/2026-07-28/changelog) (official, published 2026-07-28, checked 2026-12-12)
- Demand: none specific
- Risks: Community server by Datalayer (28 stars at check time), not an official NASA release; I did not find an official NASA Earthdata MCP. I could not open NASA's Earthdata AI-strategy page (HTTP 403), so no NASA claim is made here. Test it before filming; check the license (BSD-3-Clause) and the three tools actually work.

## 13. openai/mcpfs: your MCP servers as files and shell commands
- Score **6.45** (teach 6, evidence 6, fresh 9, demand 5, fit 6) | level: builder | format: news-what-it-means
- One idea: A demo that mounts MCP servers as a read-only filesystem so tools run as shell commands and resources open as files.
- Concrete example: README quickstart: ./examples/fuse-single/run.sh on a FUSE-capable Linux host mounts a bundled Python fixture, reads a resource and a skill, calls a tool.
- Why it matters: Shows a different interface for tools that agents already know: files and shell.
- Why now: Repo created 2026-12-01; trending on GitHub (3,838 stars at check).
- Hooks: "What if every MCP tool were just a file?" / "Tools as files: a weird idea from a new OpenAI repo."
- Sources: [openai/mcpfs (README: developer demo, not production ready)](https://github.com/openai/mcpfs) (code, published 2026-12-01 (repo created), checked 2026-12-12)
- Demand: none specific
- Risks: README says it is a developer demo, not production ready, and to use only trusted servers. Linux only. I did not run it. Star counts this fast can be inflated by hype; no claims from them.

## 14. Same family, different tool habits: GPT and Claude call tools differently
- Score **6.45** (teach 6, evidence 7, fresh 8, demand 4, fit 7) | level: builder | format: paper-breakdown
- One idea: Models from one company use more similar tool combinations; bigger variants within a family often need fewer calls.
- Concrete example: TAE-Bench Table 2: Claude Sonnet 5.5 14.43 calls vs Haiku 5.5 21.63 on 95 shared successes; Gemini-4-Argon 16.43 vs Gemini-3.8-Flash 35.95 on 105.
- Why it matters: Gives a data-backed reason to test model choice on your own tool set.
- Why now: Paper dated 2026-11-28.
- Hooks: "Same company, different habits: how models use tools." / "Fewer calls, same answer: the bigger sibling wins here."
- Sources: [Beyond Task Success: A Tool-Use Agent Efficiency Benchmark (TAE-Bench), arXiv 2611.38972](https://www.alphaxiv.org/abs/2611.38972) (paper, published 2026-11-28, checked 2026-12-12); [SeerRay-Lab/TAE-Bench (code, Apache-2.0)](https://github.com/SeerRay-Lab/TAE-Bench) (code, published 2026-12-07, checked 2026-12-12)
- Demand: none specific
- Risks: Single benchmark on a fixed harness; do not turn into a vendor ranking. Run after topic 4.

## 15. Agent framework changelogs this week: LangGraph 1.3.3 and OpenAI Agents SDK 0.27.0
- Score **6.4** (teach 4, evidence 9, fresh 10, demand 3, fit 5) | level: builder | format: news-what-it-means
- One idea: Read release notes: what is a streaming deprecation or a tool-call ID in tracing worth to you?
- Concrete example: LangGraph 1.3.3 (2026-12-12): v3 event streaming deprecated; Agents SDK 0.27.0 (2026-12-09): tool call IDs in realtime and tracing events; sequential MCP connections closed in reverse order after a retry.
- Why it matters: Teaches viewers how to read release notes instead of hype.
- Why now: Both released within the last 3 days.
- Hooks: "Two agent frameworks shipped this week. Here is what actually changed." / "Read the changelog, not the hype."
- Sources: [GitHub release: LangGraph 1.3.3](https://github.com/langchain-ai/langgraph/releases/tag/1.3.3) (official, published 2026-12-12, checked 2026-12-12); [GitHub release: openai-agents-python v0.27.0](https://github.com/openai/openai-agents-python/releases/tag/v0.27.0) (official, published 2026-12-09, checked 2026-12-12)
- Demand: none specific
- Risks: Low teachability: mostly incremental fixes. Use only on a slow news day, or fold into a longer video.

# Weekly long-form options

## Option 1: MCP Goes Stateless: What Changed in the 2026-07-28 Spec and How to Build for It (25-30 min)
Walk through the protocol's biggest redesign since launch. Start with the old model (initialize handshake, session id, long-lived streams) and why it fought load balancers and serverless. Then rebuild a tiny MCP server live in the new style: server/discover, per-request _meta, explicit handles instead of sessions, ttlMs/cacheScope, and a multi round-trip request for a human-confirmation step. Use the Earthdata MCP server and openai/mcpfs as real servers to inspect, compare MCP and A2A in one segment (tools vs agents), and end with the deprecations (Sampling, Roots, Logging, DCR to Client ID Metadata Documents) and a 12-month migration checklist. Audience: builders; takeaway is a working server and a migration list.

Sources: [MCP spec 2026-07-28 changelog](https://modelcontextprotocol.io/specification/2026-07-28/changelog) (official, published 2026-07-28, checked 2026-12-12); [MCP blog: 2026-07-28 specification release](https://blog.modelcontextprotocol.io/posts/2026-07-28/) (official, published 2026-07-28, checked 2026-12-12); [GitHub release: MCP 2026-07-28 (stable)](https://github.com/modelcontextprotocol/modelcontextprotocol/releases/tag/2026-07-28) (official, published 2026-07-28, checked 2026-12-12); [Anthropic: Bringing MCP 2026-07-28 to Claude](https://claude.com/blog/bringing-mcp-2026-07-28-to-claude) (official, published 2026-07-28, checked 2026-12-12); [datalayer/earthdata-mcp-server (README, BSD-3-Clause)](https://github.com/datalayer/earthdata-mcp-server) (code, published 2026-12-04 (last push), checked 2026-12-12); [openai/mcpfs (README: developer demo, not production ready)](https://github.com/openai/mcpfs) (code, published 2026-12-01 (repo created), checked 2026-12-12); [A2A Protocol home page](https://a2a-protocol.org/latest/) (official, published n/a (undated page), checked 2026-12-12)
Risks: Spec is from July, so the video must be about build and migration, not breaking news. Check SDK versions and client support on the recording day.

## Option 2: Who Guards the Agent? Three Ways to Stop Prompt Injection, Tested (25-35 min)
Explain indirect prompt injection with a safe, toy example, then compare three defense architectures from this month's papers. First, why attack surface matters (MSA: the same instruction works or fails depending on where it appears). Second, the serving-layer monitor that authorizes tool calls on clean state (Escrow). Third, treating the agent as an untrusted program under a kernel with an outbox for irreversible effects (AaOS). Close with the practical trade-off both papers report (fewer attacks vs. more approval prompts or lost utility), AgentDojo as the shared yardstick, and how a shipping product such as Claude Duet exposes approvals to users. Viewer leaves with a checklist for any agent that can send email or spend money.

Sources: [Authorizing Agent Tool Calls on Clean Model State (Escrow), arXiv 2612.15274](https://www.alphaxiv.org/abs/2612.15274) (paper, published 2026-12-09, checked 2026-12-12); [The Agent Runs in Ring 3: An Operating System Kernel for LLM Agents (AaOS), arXiv 2612.14107](https://www.alphaxiv.org/abs/2612.14107) (paper, published 2026-12-09, checked 2026-12-12); [Multi Surface Attack: An Agent Is Only as Safe as Its Weakest Surface, arXiv 2612.04309](https://www.alphaxiv.org/abs/2612.04309) (paper, published 2026-12-02, checked 2026-12-12); [ethz-spylab/agentdojo (benchmark repo, MIT)](https://github.com/ethz-spylab/agentdojo) (code, published 2026-06-02 (last push), checked 2026-12-12); [SiliconANGLE: Claude Duet leaves research preview](https://siliconangle.com/2026/12/10/anthropics-claude-duet-ai-agent-for-work-leaves-research-preview-and-drops-its-waitlist/) (news, published 2026-12-10, checked 2026-12-12); [MCP spec 2026-07-28 changelog](https://modelcontextprotocol.io/specification/2026-07-28/changelog) (official, published 2026-07-28, checked 2026-12-12)
Risks: All three papers are fresh preprints, not peer reviewed; present as proposals with reported numbers, not settled fixes. No working attack prompts on screen.

## Option 3: Build an Earth-Observation Agent: Wildfires from NASA FIRMS and Earthdata, With the Tool Calls Measured (25-35 min)
Build a small agent that answers questions about recent fire detections and available NASA granules for a chosen region. Use the FIRMS Area API (VIIRS/MODIS, near-real-time) as one tool and the community Earthdata MCP server as another, with a free MAP_KEY. Show the honest limits: thermal anomalies are not confirmed fires, latency, rate limits. Then evaluate the agent the TAE-Bench way: count effective vs redundant tool calls on five questions and trim the tool descriptions to cut waste. Finish with an untrusted-data warning, since data from the web can carry instructions (Escrow). Audience: builders who want one real-data project; mixes the channel's agentic and space angles.

Sources: [NASA FIRMS Area API documentation](https://firms.modaps.eosdis.nasa.gov/api/area/) (official, published n/a (undated page), checked 2026-12-12); [datalayer/earthdata-mcp-server (README, BSD-3-Clause)](https://github.com/datalayer/earthdata-mcp-server) (code, published 2026-12-04 (last push), checked 2026-12-12); [Beyond Task Success: A Tool-Use Agent Efficiency Benchmark (TAE-Bench), arXiv 2611.38972](https://www.alphaxiv.org/abs/2611.38972) (paper, published 2026-11-28, checked 2026-12-12); [SeerRay-Lab/TAE-Bench (code, Apache-2.0)](https://github.com/SeerRay-Lab/TAE-Bench) (code, published 2026-12-07, checked 2026-12-12); [MCP spec 2026-07-28 changelog](https://modelcontextprotocol.io/specification/2026-07-28/changelog) (official, published 2026-07-28, checked 2026-12-12); [Authorizing Agent Tool Calls on Clean Model State (Escrow), arXiv 2612.15274](https://www.alphaxiv.org/abs/2612.15274) (paper, published 2026-12-09, checked 2026-12-12)
Risks: Depends on the owner's free FIRMS MAP_KEY and a working Earthdata server (third-party, untested by me). Prototype before scheduling the recording.
