# M1·E1 · Chatbot, workflow or agent? (the refund case)

**The problem.** Your refund bot tells a customer "please contact support". They wanted a refund on an order that
shipped yesterday. A chatbot can only write text: it can't open the order, check the policy or issue the refund.

**The fix.** Give the system access to the store's tools, and decide **who picks the next step**:

- **Workflow:** your code runs fixed steps (find the order → check the policy → issue the refund).
- **Agent:** the model decides the next step, calls a tool, looks at the result, and decides again until it's done.

**Takeaway.** Fixed steps: use a workflow. Steps you can't predict: that's where an agent earns its place, and that
freedom costs time and money on every request.

![workflow vs agent](diagram.png)

## Run it

```
python refund.py
```

Python 3.9+ only. No API key and no network: the "model" is a small rule-based stand-in (`MockModel`), so this runs
for free. In a real agent, `MockModel.next_step` would be one LLM call with the three tools described to it.

What you'll see: the workflow and the agent reach the same answer for order A100, because the steps are fixed.
That's the point. When you can write the steps down in advance, a workflow is simpler, cheaper and easier to test.

## Files

| File | What |
|---|---|
| `refund.py` | workflow vs agent for the same refund request (teaching example, fictional store) |
| `diagram.mmd` | the diagram's Mermaid source |
| `diagram.png` | the diagram |

Source for the definitions: Anthropic, "Building effective agents" (Dec 2024),
https://www.anthropic.com/engineering/building-effective-agents. The store is a fictional example.
