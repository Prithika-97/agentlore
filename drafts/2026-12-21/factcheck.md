# M1·E2 fact-check (19 Dec 2026). Source S1 re-checked today (HTTP 200).
S1: Anthropic Engineering, "Building effective agents" (19 Dec 2024), https://www.anthropic.com/engineering/building-effective-agents

| # | Claim | Verdict | Evidence (S1, verbatim) |
|---|---|---|---|
| 1 | For most refunds, a fixed workflow does the job better | supported (for well-defined tasks) | "workflows offer predictability and consistency for well-defined tasks"; "we recommend finding the simplest solution possible ... This might mean not building agentic systems at all." |
| 2 | A refund = find order, check policy, issue or refuse | illustrative (fictional store) | Scenario, labelled as a fictional example |
| 3 | Workflow = steps written in code | supported | "Workflows are systems where LLMs and tools are orchestrated through predefined code paths." |
| 4 | Predictable: same request, same answer | supported (wording simplified) | "predictability and consistency" |
| 5 | Cheaper and faster than an agent | supported | "Agentic systems often trade latency and cost for better task performance" |
| 6 | Easy to test every path before customers see it | reasoning, not a quote | Follows from predefined code paths; worded as a property of fixed code, no number claimed |
| 7 | In an agent, every step is another model call; adds time and money | supported | Agents "dynamically direct their own processes"; "The autonomous nature of agents means higher costs" |
| 8 | One early wrong choice: later steps build on it; "compounding errors" | supported | "...higher costs, and the potential for compounding errors." |
| 9 | An agent earns its place when you can't predict the steps | supported | Agents for "open-ended problems where it's difficult or impossible to predict the required number of steps, and where you can't hardcode a fixed path." |
| 10 | (cut by the owner) | - | - |
| 11 | Next: how a model uses a tool | matches calendar (M2·E1, 22 Dec) | |

Verdict: PASS. No numbers or rankings claimed.
