# Draft for 2026-12-13: What an agent is: the loop

Series: Agentic AI from zero #1 · format: explainer · level: beginner · posting slot 17:00 IST

**Two versions for the owner to choose from** (first Short of the channel).

## Version 1: Chatbot vs agent: the one loop

- **Style:** (see visuals.md) · **words:** 174 (≈ 60 s) · **fact-check:** pass (package: pass)
- **Title (pick):** The 15-line loop at the heart of an AI agent
- **Other titles:** What is an AI agent? Typically, a model in a loop · How a chatbot becomes an agent: the loop in code
- **Cover:** 15-line agent loop (frame)
- **Diagram:** `drafts/2026-12-13/v1/diagram.png` (source `diagram.mmd`; images are not uploaded to git)
- **Files:** `script.md` (with source markers), `factcheck.md`, `visuals.md`, `package.json`

### Narration

**hook**: This fifteen-line loop is what turns a chatbot into an agent. Typically, an agent is a model using tools in a loop.

**problem**: A chatbot without tools only writes text. Ask for today's weather, and it has no way to look. An agent gets tools, which are functions your code can run.

**ask**: Here is the loop itself, in fifteen lines. Your code asks the model. If the reply says tool use, the model is not answering yet. It is asking you to run a function.

**run**: So your code runs it, and sends the result back as a tool result. Then it asks the model again.

**limit**: The model never runs anything itself. Your code does. The model only chooses what to ask for next.

**stop**: The loop ends when the reply is not tool use. That usually means a final answer. Many agents also cap the number of rounds, so they cannot run forever.

**cta**: So an agent is typically a model in a loop, with tools. Next time: tools, and how an agent acts in the world.

## Version 2: An AI agent is a loop

- **Style:** (see visuals.md) · **words:** 156 (≈ 54 s) · **fact-check:** pass (package: pass)
- **Title (pick):** Anthropic describes an AI agent in one sentence
- **Other titles:** What is an AI agent? The model, your app, one loop · Who actually runs the tool in an AI agent?
- **Cover:** One agent loop (diagram)
- **Diagram:** `drafts/2026-12-13/v2/diagram.png` (source `diagram.mmd`; images are not uploaded to git)
- **Files:** `script.md` (with source markers), `factcheck.md`, `visuals.md`, `package.json`

### Narration

**hook**: Anthropic describes an AI agent in one sentence. Agents are typically just models using tools, based on feedback, in a loop.

**actors**: Three players. The model. Your app. And a tool, like a weather lookup.

**ask**: You ask for the weather in San Francisco. The model cannot know that. So it sends a request: call get weather, for San Francisco.

**run**: Your app runs the lookup, and sends the result back. In Anthropic's docs example, fifteen degrees and partly cloudy.

**loop**: The model reads it, then decides. Need another tool? Ask again. Otherwise, answer.

**stop**: That is the stop. A final answer instead of a tool request usually ends the loop. Developers also cap the rounds, so it cannot run forever.

**workflow**: If you fixed every step in advance, that is a workflow. When the model chooses its own steps, that is an agent.

**cta**: An agent is typically a model in a loop, with tools. Next: tools, and how an agent acts.
