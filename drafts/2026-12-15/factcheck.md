# Fact-check 2026-12-15, round 2: PASS

Checked on 2026-12-12 against the Escrow preprint (arXiv 2612.15274, 9 Dec 2026), 12 claims, all supported.

- Hook "581 worked, then none through unapproved": 581 and 0 unapproved are both Qwen3.5-27B on AgentDojo (Table 3), so the comparison does not mix models. The hook does not name the model, but the result scene does. Counts are runs summed over three seeds.
- 66-82% auto-released: Qwen 66.0%, Mistral 82.2% (Fig 6(c)), AgentDojo user-named targets.
- 15-19% fewer asks: baseline is per-call approval (about 15% on both models, 19% on Qwen user-task runs). Same wording as the paper's abstract.
- Caveat "On Qwen, two still got through": exact (Qwen Escrow tot = 2, simulated user approved a Slack message body). Mistral had 3. The viewer does not need that number because the line is scoped to Qwen. Optional: "two or three, depending on the model".
- Preprint, simulated users and two main open models are all accurate.

No news items at risk. No changes required.


## Package check (2026-12-12): PASS
Result: PASS. Title 1, cover ('581 -> 0 unapproved') and description match Table 3 (Qwen3.5-27B, AgentDojo); preprint caveat and series line (Part 1, next 19 Dec) are right; the URL opens. Optional: name Qwen3.5-27B in the Instagram caption, and add 'preprint' to title 1.
