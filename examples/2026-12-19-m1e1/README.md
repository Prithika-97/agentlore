# M1·E1: refund as workflow vs agent

A chatbot can only reply with text. To actually refund, the system needs three tools:
`find_order`, `check_policy`, `issue_refund`. The difference between a workflow and an agent is
**who decides which tool runs next**.

```
workflow:  code   -> find_order -> check_policy -> issue_refund
agent:     model  -> pick tool -> run -> look at result -> pick again ... -> answer
```

![diagram](diagram.png)

## Run

```bash
python refund.py                 # both modes, all demo orders
python refund.py --mode agent -v # agent with step trace
python -m unittest -v
```

```
workflow A100: Refunded 59.00 for the headphones.
agent    A100: Refunded 59.00 for the headphones.
workflow A101: Outside the 30-day window (45 days).
agent    A101: Outside the refund window, passing you to a human.
```

Same result for both, because the steps never change. That's the case for a workflow.

## Code

- `Store` holds the three tools. Both paths call the same functions.
- `refund_workflow` hard-codes the order of calls.
- `refund_agent` is the loop: ask the model for a `Step`, run it, append to `history`, repeat.
  Guards: `max_steps`, and the model can't call a tool that isn't registered.
- `RuleModel` is a fake LLM. Anything with `next_step(order_id, history) -> Step` plugs in.

## Files

| file | |
|---|---|
| `refund.py` | workflow, agent loop, CLI |
| `test_refund.py` | both paths + step limit + unknown tool |
| `diagram.mmd` / `.png` | the diagram from the video |
