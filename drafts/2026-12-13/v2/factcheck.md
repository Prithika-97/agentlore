# Fact-check v2 (2026-12-13), checked 2026-12-12

Result: **block** (fix needs-change items, then pass).

- [supported] Model asks, app runs the lookup and sends the result back (S2)
- [supported] Model cannot know today's weather without a tool (S1)
- [supported] Docs example: fifteen degrees and partly cloudy (San Francisco) (S2)
- [supported] Model reads result then asks again or answers (loop) (S1)
- [needs-change] A final answer instead of a tool request ends the loop (S1)
  Fix: Say 'usually a final answer ... ends the loop' (max_tokens/refusal also exit). Storyboard badge 'end_turn' for a final answer is correct.
- [supported] Developers also cap the rounds (S4)
- [supported] Workflow = fixed steps in advance; agent = model chooses own steps (S4)
  Fix: Matches meaning. Optionally credit: 'Anthropic distinguishes...'.
- [needs-change] Hook/CTA: an AI agent is a loop / model in a loop with tools (S4)
  Fix: Source says 'typically just'; soften hook to 'An AI agent is, typically, a loop' or attribute to Anthropic.

Only wording caveats; no false claims, no code.
