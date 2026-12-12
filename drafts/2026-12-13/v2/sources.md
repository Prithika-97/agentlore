# Sources: 2026-12-13 v2 (agent-floor, diagram-led)

Checked on 2026-12-12 (IST). All pages opened before citing.

- **S1** How tool use works (Anthropic docs). https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works. No publish date shown on the page; checked 2026-12-12.
  Used for: the model emits a request and your code runs it; the loop repeats while `stop_reason` is `"tool_use"` and exits on a final answer (`end_turn`).
- **S2** Tool use with Claude (Anthropic docs). https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview. No publish date shown; checked 2026-12-12.
  Used for: the `get_weather` example (San Francisco), `tool_use` block, `tool_result` block, and the docs example answer "15 degrees Celsius, partly cloudy" (a placeholder lookup value in the docs, so the script says "in Anthropic's docs example").
- **S4** Building effective agents (Anthropic, published 2024-12-19). https://www.anthropic.com/engineering/building-effective-agents. Checked 2026-12-12.
  Used for: workflows = "LLMs and tools are orchestrated through predefined code paths"; agents = "systems where LLMs dynamically direct their own processes and tool usage"; agents are "just LLMs using tools based on environmental feedback in a loop"; stopping conditions such as a maximum number of iterations are common.
