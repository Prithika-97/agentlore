# Sources: 2026-12-16 (Build an agent #1, dev-screen code walk-through; carried over from 2026-12-13 v1, same pages, already verified)

Checked on 2026-12-12 (IST). All pages opened before citing.

- **S1** How tool use works (Anthropic docs). https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works. No publish date shown on the page; checked 2026-12-12.
  Used for: "The model never runs anything on its own. It emits a structured request, your code ... runs the operation, and the result flows back"; the loop is a `while` keyed on `stop_reason`: repeat while `stop_reason` is `"tool_use"`; it exits on any other stop reason (`end_turn`, ...), i.e. a final answer; fresh or external data (today's weather) needs a tool.
- **S2** Tool use with Claude (Anthropic docs). https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview. No publish date shown; checked 2026-12-12.
  Used for: the `get_weather` round trip, `tool_use` block, `tool_result` block, and the printed output lines shown in the terminal scene (`Claude called get_weather with {"location": "San Francisco, CA"}` / `The current weather in San Francisco is 15 degrees Celsius with partly cloudy skies.`).
- **S3** Tutorial: Build a tool-using agent (Anthropic docs). https://platform.claude.com/docs/en/agents-and-tools/tool-use/build-a-tool-using-agent. No publish date shown; checked 2026-12-12 (first 100,000 of ~139,000 characters read).
  Used for: the loop code pattern (`while response.stop_reason == "tool_use": ... run_tool ... tool_result ... client.messages.create(...)`). The on-screen code is an abridged copy of that pattern: `model=MODEL` stands in for the model string and `tool_choice` with `disable_parallel_tool_use: True` is kept (docs pattern), so one tool_use block per turn is correct.
- **S4** Building effective agents (Anthropic, published 2024-12-19). https://www.anthropic.com/engineering/building-effective-agents. Checked 2026-12-12.
  Used for: agents are "just LLMs using tools based on environmental feedback in a loop"; "it's common to include stopping conditions (such as a maximum number of iterations) to maintain control."


New field claims to confirm in the fact-check: stop_reason says why the model stopped (S1); tool_use block holds a tool name and input (S2); tool_result carries tool_use_id of the request it answers (S2, S3).
