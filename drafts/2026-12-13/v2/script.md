# Script v2: An AI agent is a loop

Date 2026-12-13 | Series: Agentic AI from zero #1 | Level: beginner | Region: global | Voice: owner's cloned voice (label AI-generated)
Hook pattern: attribution | Style hint: `agent-floor` | Approach: diagram-led loop with live pulses and run timeline
Length: 156 words, about 54 s at 2.9 words/s (target 45-75 s)

## Hook candidates (top one is used)
- (attribution, fit 92) Anthropic describes an AI agent in one sentence.
- (number-pattern, fit 78) Three players, one loop: that is typically an AI agent.
- (contrarian-fact, fit 84) An agent does not run your tools. You do.
- (question, fit 80) Where does an AI agent actually stop?
- (challenge, fit 76) Chatbot or agent? Typically, one loop decides.

## Narration (source markers are for review only, not spoken)

**hook** (hook) [S4]  
Anthropic describes an AI agent in one sentence. Agents are typically just models using tools, based on feedback, in a loop.  
_on screen:_ An agent in *one sentence*

**actors** (problem) [S1]  
Three players. The model. Your app. And a tool, like a weather lookup.  
_on screen:_ Three *players*

**ask** (payoff) [S2]  
You ask for the weather in San Francisco. The model cannot know that. So it sends a request: call get weather, for San Francisco.  
_on screen:_ Model *asks* for a tool

**run** (payoff) [S2]  
Your app runs the lookup, and sends the result back. In Anthropic's docs example, fifteen degrees and partly cloudy.  
_on screen:_ App *runs it*

**loop** (payoff) [S1]  
The model reads it, then decides. Need another tool? Ask again. Otherwise, answer.  
_on screen:_ Read. *Decide.* Repeat.

**stop** (payoff) [S1 S4]  
That is the stop. A final answer instead of a tool request usually ends the loop. Developers also cap the rounds, so it cannot run forever.  
_on screen:_ Where it *stops*

**workflow** (payoff) [S4]  
If you fixed every step in advance, that is a workflow. When the model chooses its own steps, that is an agent.  
_on screen:_ Workflow vs *agent*

**cta** (cta) [S1 S4]  
An agent is typically a model in a loop, with tools. Next: tools, and how an agent acts.  
_on screen:_ Model + loop + *tools*

## Takeaway
An agent is typically a model in a loop, with tools. CTA: points to episode 2 (tools), no bait.

## Notes for fact-check / Visual Designer
- Diagram-led: one loop diagram (Model / Your app / get_weather) is the whole video; pulses show tool_use going out and tool_result coming back; the run bar and timeline count the turns; the `stop` scene lights `end_turn`.
- The `af` blocks are a first sketch (topo, stat, split, chips). The Visual Designer should replace them with the final topology, coordinates and cues; scene ids are stable.
- "Fifteen degrees and partly cloudy" is the docs' example value (S2), so it is introduced as "In Anthropic's docs example".
- "Developers also cap the rounds": S4 says stopping conditions such as a maximum number of iterations are common.
- Workflow vs agent follows the definitions in S4.
- No code is shown in this version (the code walk-through is v1).
