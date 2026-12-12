# Visuals v2: agent-floor (diagram-led, three-player topology)
Style: agent-floor (first Short, no previous style). Why: the story is who talks to whom; the same 3-node map (Model, Your app, get_weather) stays on screen and message pulses travel along it, with the run timeline showing tool_use, tool_result, end_turn.
Scenes: hook = "1 loop" stat; actors = three nodes; ask = amber pulse "tool_use: get_weather" up to the model; run = pulse down to the tool, green tool_result back; loop = pulse "tool_use again?" and "final answer" with badge "tool or answer?" on "decides"; stop = "final answer" badge plus red end_turn bar; workflow = split Workflow (steps fixed in code) vs Agent (model picks the steps); cta = chips model / loop / tools.
Numbers: "1 loop" is a count of the one-sentence description, no data claim; run-bar meter stays 0 (no invented numbers).
Diagram (diagram.png, light, top-down for phone): You ask -> Model -> tool_use -> Your app -> runs -> tool -> result -> tool_result -> Model; no tool request -> Final answer: stop.
Message: the model only asks; your app runs the tool; no tool request ends the loop.
