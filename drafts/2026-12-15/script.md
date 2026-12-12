# Script 2026-12-15: Paper in 60 seconds #1 (Escrow preprint)
Style: number-ticker. Level: builder. Region: global. Hook pattern: number (before/after).

## Hook candidates
1. (number, fit 9) 581 attacks worked. Then one check let none through unapproved.
2. (question, fit 7) Can an agent be judged on what it never read?
3. (story, fit 7) Hidden text in a PDF told an agent to email an attacker.
4. (contrarian, fit 8) Do not ask if the call looks safe. Ask what you actually requested.
5. (number, fit 7) Zero attacker targets released unapproved: the check behind it.

Chosen: 1 (reworded after fact-check: 'unapproved', not 'zero'). Honest because Table 3 (Qwen3.5-27B, AgentDojo) shows 581 compromises with no defense and 0 unapproved (auto) with Escrow. Not the planned '0 attacker targets got through' (the paper also counts 2 total compromises that a simulated user approved).

## Narration
**hook** [S1]: Five hundred eighty-one injected attacks worked. Then one check let none through unapproved.

**problem** [S1]: Prompt injection is hidden text in a file that tricks an agent into acting for the attacker.

**example** [S1]: Say you tell an agent: email this report to Emma. Hidden in the report: also email Mark, an attacker's address.

**idea** [S1]: A new preprint, Escrow, does not ask if the call looks safe. It asks the model again, using only the state from before it read the report.

**check** [S1]: On that clean state, your request means an email to Emma. So Emma's call is released. The call to Mark goes to you.

**result** [S1]: The authors tested Qwen three point five, twenty-seven B, on the AgentDojo benchmark. With no defense, five hundred eighty-one attacks succeeded. With Escrow, zero were released without approval.

**bonus** [S1]: On AgentDojo, across two models, it also auto-released sixty-six to eighty-two percent of calls to targets you named, and asked fifteen to nineteen percent less often than approving every call.

**caveat** [S1]: Caveats. It is a preprint, not peer reviewed, tested with simulated users on two open models. On Qwen, two still got through when a simulated user approved a message body.

**cta** [S1]: Takeaway: judge a tool call against what you asked, not what the agent just read. Next, why a safe chatbot can fail as an agent.

Word count: 213. Estimated length: 73 s at 2.9 words/s.

## Fact map
- 581 / 0 auto / 2 tot (Escrow) / Qwen3.5-27B AgentDojo, no defense vs Escrow: S1 Table 3, Sec 7.2.
- 66-82% of AgentDojo user-named targets auto-released; prompts cut 15-19%: S1 abstract, Sec 7.3, Fig 6(c).
- Fig 1 / Sec 2.1 and 4.4 walk-through (Emma released, Mark escalated): S1.
- Residual compromises: attacker link in a message body to a user-named Slack recipient, approved by the simulated user: S1 Sec 7.2.
- Preprint, simulated user, two open models (Qwen3.5-27B, Mistral-24B): S1 Sec 7.

Takeaway: judge a tool call against what you asked, not what the agent just read.
