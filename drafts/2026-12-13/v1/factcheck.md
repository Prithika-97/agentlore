# Fact-check v1 (2026-12-13), checked 2026-12-12

Result: **block** (fix needs-change items, then pass).

- [supported] Model requests a tool, your code runs it (S1)
- [supported] Loop continues while reply is tool use (S1)
- [supported] On-screen code matches official loop: stop_reason=='tool_use', next(...type=='tool_use'), run_tool, assistant content appended, tool_result{type,tool_use_id,content:json.dumps}, create(max_tokens=1024,tools,messages) (S3)
- [needs-change] Abridged loop is correct if MODEL is set and tool_choice dropped (S3)
  Fix: With tool_choice dropped (it carried disable_parallel_tool_use: True), Claude may return several tool_use blocks; this loop answers only the first and the next request fails. Fix: keep tool_choice={"type":"auto","disable_parallel_tool_use":True} on screen (split over two lines), or add a short caption 'one tool call per turn' / 'single-tool version'. Also state the earlier create() call and tools/messages are defined above (the code is not copy-paste runnable alone).
- [needs-change] Loop ends when the reply is not tool use. That means a final answer. (S1)
  Fix: Say 'usually a final answer' (other stop reasons such as max_tokens or refusal also exit the loop).
- [supported] Many agents also cap the number of rounds (S4)
- [needs-change] A chatbot only writes text; has no way to look up today's weather (S1)
  Fix: Reword to 'A chatbot without tools only writes text'. Unqualified 'chatbot only writes text' is not sourced; many chatbots have tools.
- [needs-change] Hook: not an agent until it can do this loop; agent = model in a loop with tools (S4)
  Fix: Source says 'typically'; keep as framing (e.g. 'An agent is typically a model using tools in a loop') or attribute 'Anthropic describes agents as...'.
- [supported] Terminal output: 'Claude called get_weather with {...}' and 15 degrees answer (S2)
  Fix: Lines match docs sample output, but they come from the docs' two-call example, not this loop; keep the 'docs sample' label.

Code matches docs but dropping tool_choice makes it break on parallel tool calls; fix before approval.
