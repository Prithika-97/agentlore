# M1·E2 draft (Mon 21 Dec 2026, 18:30 IST): When a fixed workflow beats an agent

Teaching voice (CLAUDE.md). Scenario: online store refund requests (fictional). Learning objective: decide whether a
task needs an agent or a fixed workflow, using how predictable the steps are. Source S1: Anthropic, Building effective agents.
236 words, about 88 s at M1·E1's measured pace (216 words in 80.3 s). Teaching check: pass. Phrase check: pass.

## Narration

[S1 hook] Should your refund bot be an agent? For most refunds, a fixed workflow does the job better.

[S2 steps] Think about what a refund needs. The bot finds the order. Then it checks your refund policy. Then it issues the refund, or it says no.

[S3 workflow] When the steps never change, you can write them in code. That's a workflow, and it gives you three things. First, it's predictable: the same request gets the same answer. Second, it's cheaper and faster, because the model does only one small step. Third, it's easy to test: you can check every path before a customer sees it.

[S4 agent] Now picture the same job as an agent. The model picks every step, so every step is another model call. That adds time and money to every request. And if the model makes one wrong choice early, the next steps build on that mistake. Anthropic calls this the risk of compounding errors.

[S5 when] So when does an agent earn its place? When you can't predict the steps. Say a customer writes: half my order is broken, and the rest never came. The bot has to look, decide, and look again. There's no fixed path, so that's a job for an agent.

[S6 recap] So here's the simple test: are the steps the same every time? If they are, build a workflow. If you can't predict them, consider an agent. Next episode: how a model actually uses a tool.

## Visual plan (same refund diagram as M1·E1, one continuous world)
- S1: customer + refund bot; headline "Should your refund bot be an *agent*?", then "A fixed workflow usually does it *better*".
- S2: order, policy, refund appear on "finds", "checks", "issues", with step badges 1-2-3 from Your code.
- S3: band of 3 cards on "three things" (Predictable / Cheaper + faster / Easy to test); each lights on First / Second / Third.
- S4: Your code swaps to Model; every step gets a model-call loop; on "wrong choice" a warning badge on Policy, then on Refund ("build on").
- S5: a "messy request" node; the model loops order → decide → policy → order.
- S6: side-by-side recap (workflow left, agent right) + takeaways "Same steps every time → build a workflow" / "Steps you can't predict → consider an agent".

Owner approved with two cuts (19 Dec, 23:xx): S2's last sentence and S6's 'Start simple...' line removed.
