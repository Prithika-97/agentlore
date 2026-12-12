# Script: Build an agent #1, the loop in 15 lines

Date 2026-12-16 | Series: Build an agent, step by step #1 | Level: builder | Region: global | Voice: cloned (label AI-generated)
Hook pattern: callback-promise (recalls 2026-12-13, promises the code) | Style: `dev-screen` | Format: mini-build
Length: 138 words, about 48 s at 2.9 words/s plus scene pauses (about 55-60 s; target 45-75)
Previous episode: 2026-12-13 (the loop explained with a diagram). Next: 2026-12-22 (second tool + step limit).

## Hook candidates (top one is used)
- (callback-promise, 93) Last time, the loop. Today, the code.
- (number-promise, 88) Fifteen lines. That is the whole loop, in six steps.
- (claim, 82) Your first agent step is one while loop.
- (demonstration, 80) Watch a model ask your code to run a function.
- (question, 76) Where does the loop check if the model is done?

## Narration ([S#] markers are for review only)
**hook** [S3] Last time, the loop. Today, the code. Fifteen lines, in six steps.  _screen:_ 3-node recall diagram
**loop** [S1] Line one is a while loop. It runs while stop_reason equals tool_use. That field says why the model stopped.  _code L1-3, focus L1_
**find** [S2 S3] Inside, find the tool_use block in the reply. It holds a tool name and its input. That is the model asking you to call a function.  _focus L2-3_
**run** [S1] Your code runs that function. The model never does. It only asks.  _shows L2-4, focus run_tool line_
**save** [S3] Now add the model's reply to messages, as the assistant turn.  _shows L4-6, focus the 2-line append_
**result** [S2 S3] Then answer with a tool_result block. Its tool_use_id says which request you answer. Its content is what your function returned.  _shows L7-10, focus tool_result + tool_use_id_
**again** [S3] Last, call the model again with the longer history. Then back to the top.  _shows L11-15, focus create call_
**out** [S1 S2] Any other stop reason ends the loop. Here it is end_turn: a final answer. Next time: a second tool, and a step limit.  _terminal: "# sample output", end_turn_

## Takeaway
The loop is: call, check stop_reason, run the tool, send tool_result, call again. CTA: next episode (second tool + step limit), no bait.

## Notes
- Code is the verified 15 lines of 2026-12-13 v1, unchanged (incl. `tool_choice` with `disable_parallel_tool_use`); longest line 56 chars. Setup (tools, run_tool, first create call) is not shown, as in v1; the code link in the description should include it.
- The calendar item mentions a `read_note` tool; the verified loop and sample output use get_weather (S2/S3). Kept to stay verified. Say if you want read_note (needs a fresh fact-check).
- Sample output (15 degrees Celsius) is a placeholder from the docs example, labelled "sample output".
