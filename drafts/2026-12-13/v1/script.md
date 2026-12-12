# Script v1: Chatbot vs agent: the one loop

Date 2026-12-13 | Series: Agentic AI from zero #1 | Level: beginner | Region: global | Voice: owner's cloned voice (label AI-generated)
Hook pattern: number-promise | Style hint: `dev-screen` | Approach: dev-screen code walk-through (IDE, terminal, notes)
Length: 171 words, about 59 s at 2.9 words/s (target 45-75 s)

## Hook candidates (top one is used)
- (number-promise, fit 93) Fifteen lines turn a chatbot into an agent.
- (promise, fit 90) Here is the loop that turns a chatbot into an agent.
- (attribution, fit 84) Anthropic says agents are typically models using tools in a loop.
- (demonstration, fit 80) Watch a chatbot ask your code for help.
- (challenge, fit 78) Can a chatbot check the weather? Not without tools.

## Narration (source markers are for review only, not spoken)

**hook** (hook) [S1 S3]  
Fifteen lines turn a chatbot into an agent. Typically, an agent is a model using tools in a loop.  
_on screen:_ 15 lines: chatbot to *agent*

**problem** (problem) [S1]  
A chatbot without tools only writes text. Ask for today's weather, and it has no way to look. An agent gets tools, which are functions your code can run.  
_on screen:_ Text in. Text out.

**ask** (payoff) [S1 S3]  
Here is the loop itself, in fifteen lines. Your code asks the model. If the reply says tool use, the model is not answering yet. It is asking you to run a function.  
_on screen:_ The *loop*, 15 lines

**run** (payoff) [S1 S3]  
So your code runs it, and sends the result back as a tool result. Then it asks the model again.  
_on screen:_ Run it. *Report back.*

**limit** (payoff) [S1]  
The model never runs anything itself. Your code does. The model only chooses what to ask for next.  
_on screen:_ Model *asks*. Code *acts*.

**stop** (payoff) [S1 S4]  
The loop ends when the reply is not tool use. That usually means a final answer. Many agents also cap the number of rounds, so they cannot run forever.  
_on screen:_ Where the loop *stops*

**cta** (cta) [S1 S4]  
So an agent is typically a model in a loop, with tools. Next time: tools, and how an agent acts in the world.  
_on screen:_ Model + loop + *tools*

## Takeaway
An agent is typically a model in a loop, with tools. CTA: points to episode 2 (tools), no bait.

## Notes for fact-check / Visual Designer
- Code on screen: 15 lines, abridged from the official loop pattern (S3); `MODEL` replaces the model string and `tool_choice={"type": "auto", "disable_parallel_tool_use": True}` is kept (split over two lines) so the loop, which answers only the first tool_use block, is correct. Longest line is 56 characters. The `run_tool` helper and the first `client.messages.create` call before the loop are not shown (the tutorial defines them); the narration says "the loop itself".
- Terminal output lines are copied from the docs example output (S2). `15 degrees Celsius` is a placeholder lookup value in the docs, so the final line is shown as the docs' sample output.
- Hook scene shows an illustrative chatbot reply (no claim about any real product). Keep it generic, no logo.
- "Many agents also cap the number of rounds": S4 says stopping conditions such as a maximum number of iterations are common.
- Jargon explained in plain words: tool = a function your code can run; tool use = the model asking for a function call; final answer = reply that is not tool use.
- Visual Designer: dev-screen blocks are filled and complete; check chat/diagram field names against the engine validator.
