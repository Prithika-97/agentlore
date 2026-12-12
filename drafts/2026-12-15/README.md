# Draft for 2026-12-15: Escrow: judge a tool call against the clean state (preprint 2026-12-09)

Series: Paper in 60 seconds #1 · format: paper-breakdown · level: builder · posting slot 18:30 IST

## Escrow: judge tool calls on clean state

- **Style:** (see visuals.md) · **words:** 213 (≈ 73 s) · **fact-check:** pass (package: pass)
- **Title (pick):** 581 attacks worked. Then none got through unapproved
- **Other titles:** How Escrow checks an AI agent's tool calls (preprint) · Why judge a tool call by what you asked, not what it read?
- **Cover:** 581 → 0 unapproved (diagram)
- **Diagram:** `drafts/2026-12-15/diagram.png` (source `diagram.mmd`; images are not uploaded to git)
- **Files:** `script.md` (with source markers), `factcheck.md`, `visuals.md`, `package.json`

### Narration

**hook**: Five hundred eighty-one injected attacks worked. Then one check let none through unapproved.

**problem**: Prompt injection is hidden text in a file that tricks an agent into acting for the attacker.

**example**: Say you tell an agent: email this report to Emma. Hidden in the report: also email Mark, an attacker's address.

**idea**: A new preprint, Escrow, does not ask if the call looks safe. It asks the model again, using only the state from before it read the report.

**check**: On that clean state, your request means an email to Emma. So Emma's call is released. The call to Mark goes to you.

**result**: The authors tested Qwen three point five, twenty-seven B, on the AgentDojo benchmark. With no defense, five hundred eighty-one attacks succeeded. With Escrow, zero were released without approval.

**bonus**: On AgentDojo, across two models, it also auto-released sixty-six to eighty-two percent of calls to targets you named, and asked fifteen to nineteen percent less often than approving every call.

**caveat**: Caveats. It is a preprint, not peer reviewed, tested with simulated users on two open models. On Qwen, two still got through when a simulated user approved a message body.

**cta**: Takeaway: judge a tool call against what you asked, not what the agent just read. Next, why a safe chatbot can fail as an agent.
