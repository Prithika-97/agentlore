# Fact-check M1·E1 (2026-12-19), round 2: PASS (script, new opening re-checked). Round 3: packaging PASS.

Source S1: "Building effective agents", Anthropic Engineering, published 19 Dec 2024,
https://www.anthropic.com/engineering/building-effective-agents (opened 19 Dec 2026, HTTP 200).
The page has an editor's note that much of the tooling landscape it describes has changed since Dec 2024; the
definitions used here are conceptual, not tooling, so they still hold.

| # | Claim in the script | Verdict | Support |
|---|---|---|---|
| 1 | A workflow is your code running fixed steps, with the model helping on one step | supported | S1: "Workflows are systems where LLMs and tools are orchestrated through predefined code paths." |
| 2 | An agent: the model decides the next step, calls a tool, looks at the result, decides again until done | supported | S1: agents are systems where "LLMs dynamically direct their own processes and tool usage"; agents must "gain 'ground truth' from the environment at each step (such as tool call results...)"; "The task often terminates upon completion". |
| 3 | It's only an agent when the model picks the steps (code picks = workflow) | supported | Follows directly from the two S1 definitions above. |
| 4 | That freedom costs time and money on every request | supported (softened wording kept close to source) | S1: "Agentic systems often trade latency and cost for better task performance"; "The autonomous nature of agents means higher costs". "On every request" = per run, as in S1. |
| 5 | Steps you can't predict: that's where an agent earns its place | supported | S1: "Agents can be used for open-ended problems where it's difficult or impossible to predict the required number of steps". |
| 6 | A chatbot can only write text; it can't open the order or press refund | scenario (illustrative) | True by construction of the example: a chat model without tools has no access to the store's systems. Labelled "example" on screen. |
| 7 | Store, customer, order shipped yesterday | fictional scenario | Labelled as an example; no real company named. |
| 8 | (round 2, new opening) "Your refund bot just told a customer: 'please contact support.' They wanted a refund on an order that shipped yesterday." | fictional scenario, consistent | No factual claim: an illustrative situation, labelled "example" on screen. Consistent with line 2 (a chatbot without tools can only reply in text). Phrase check: clean. |

No statistics, no real company, no invented personal story. Phrase check: run before render (`tools/phrase_check.py`).

## Round 3: packaging (titles, cover, YouTube description, Instagram caption)
- Every statement in the description and caption repeats a script claim already supported above (1-5) or the
  fictional scenario (7-8); the source link is S1.
- Removed an alternative title "Most 'agents' are workflows": "most" is an unsourced quantity.
- Cover text "Who picks the next step?" is a question, not a claim.
- AI disclosure line present in both; "fictional example" stated in both; phrase check: 11 texts, 0 hits.
