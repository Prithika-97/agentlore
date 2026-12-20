# M1·E2: should the refund bot be an agent?

Usually not. This counts model calls (each one = latency + cost) for both designs on two inputs.

```bash
python refund_choice.py
python -m unittest -v
```

```
case                     calls  reply
workflow, simple             1  Refund 59.00
agent, simple                3  Refund 59.00
agent, bad early read        3  Refund 25.00
workflow, messy              1  Refund 80.00
agent, messy                 5  Refund 80.00 for lamp (broken), shade (missing)
```

- **simple**: same answer, 3x the calls. Workflow wins.
- **bad early read**: `misreads_policy=True` makes the model get step 2 wrong, and a 45-day-old order gets
  refunded. Later steps build on the bad read (compounding errors).
- **messy**: the workflow refunds without looking at the items. The agent checks each one. This is where the
  extra calls pay off.

Rule of thumb from the episode: if the steps are the same every time, write a workflow.

Call counts are from this toy, not a benchmark.

![diagram](diagram.png)

## Files

| file | |
|---|---|
| `refund_choice.py` | both designs, `CountingModel`, demo cases |
| `test_refund_choice.py` | 3 workflow paths + agent behaviour |
| `diagram.mmd` / `.png` | the diagram from the video |
