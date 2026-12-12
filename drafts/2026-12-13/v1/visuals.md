# Visuals v1: dev-screen (code walk-through)
Style: dev-screen (first Short, no previous style to differ from). Why: the narration says "the loop itself, in fifteen lines", so the real 15-line loop on a code screen is the proof.
Scenes: hook = chatbot with no tools says it cannot check weather (generic, no logo); problem = Model / Your code / get_weather() parts; ask = loop typed in agent.py, lines 1-3 highlighted on "reply"; run = lines 4-10 highlighted on "runs"; limit = two cards, Model asks / Your code acts; stop = terminal sample output, `stop_reason: end_turn` on "ends", "many agents also cap the rounds" on "cap"; cta = model / loop / tools cards.
Numbers on screen: 15 lines, 15 degrees (placeholder from docs example, labelled sample output); both supported.
Diagram (diagram.png, light): user asks -> code calls model -> reply tool_use? (amber) -> yes: code runs tool -> tool_result back -> loop; no: final answer, loop stops.
Message: an agent is your code looping model calls until the reply is not tool_use.
Limit: the engine allows one highlight cue per code scene, so the run scene highlights lines 4-10 and "asks the model again" (11-15) is not lit.
