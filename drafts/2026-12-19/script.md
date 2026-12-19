# M1·E1 · Chatbot, workflow or agent? (Sat 19 Dec 2026)

Module 1 "Do you even need an agent?" · running scenario: an online store's refund requests (fictional, labelled
"example" on screen). Status: **approved by the owner on 2026-12-19** (with the new opening).

- **Learning objective:** after this, you can tell a chatbot, a workflow and an agent apart by asking one question:
  who picks the next step?
- **Mistake to avoid:** calling everything an agent.
- **Prerequisites:** none (first episode).
- **Hook pattern:** problem. **Presentation:** compare. **Target:** about 60 s (≈165 words at the cloned voice's pace).

## Script (what I say)

| # | Step (formula) | Time | Narration |
|---|---|---|---|
| 1 | The problem | 0–4 s | Your refund bot just told a customer: "please contact support." They wanted a refund on an order that shipped yesterday. |
| 2 | Why the naive approach fails | 4–12 s | It isn't being lazy. A chatbot can only write text. It can't open the order, check your refund policy, or press the refund button. |
| 3 | The concept | 12–40 s | So you've got three options. A chatbot answers from what it knows. A workflow is your code running fixed steps: find the order, check the policy, issue the refund, with the model helping on one step. An agent is different: the model decides the next step, calls a tool, looks at the result, and decides again until the job's done. |
| 4 | The mistake to avoid | 40–53 s | The mistake? Calling everything an agent. If your code picks the steps, it's a workflow. It's only an agent when the model picks them, and that freedom costs time and money on every request. |
| 5 | Recap + next | 53–62 s | Fixed steps: workflow. Steps you can't predict: that's where an agent earns its place. Next: should your refund bot be an agent? |

Words: 167. Plain words, contractions, no jargon before it's explained, no stock AI phrases.

## Storyboard outline (lore-map, standard dark background, cloned voice)

The module's case-study diagram starts here and gains a part in every Module 1 episode.

| Scene | Kind | Headline (on screen) | What builds on screen (as I say it) |
|---|---|---|---|
| 1 problem | diagram, label "example" | Refund asked. Bot says: *contact support* | **Customer** appears, arrow "refund?" to **Chatbot**; arrow back labelled "contact support" (rose). Frame 0 already shows Customer + Chatbot so the first frame isn't empty. |
| 2 fails | diagram (keep) | A chatbot can only *write text* | **Order**, **Refund policy** and **Refund** appear to the right, dimmed, each with a dashed "no access" line from Chatbot. |
| 3a workflow | diagram (keep) | Workflow: *your code* picks the steps | Chatbot swaps for **Your code**; numbered steps light up 1 → 2 → 3 on "find the order / check the policy / issue the refund"; a small **Model** node attaches to step 1 ("reads the message"). Packets run along the fixed path. |
| 3b agent | diagram | Agent: *the model* picks the steps | Same parts; **Model** moves to the centre with a loop: Model → tool → result → Model. Highlight follows "decides / calls a tool / looks at the result / decides again". |
| 4 mistake | split | Who picks the next step? | Left card "Workflow: your code picks" (green). Right card "Agent: the model picks" (amber) with a second line "costs time + money per request" on "freedom costs". |
| 5 recap | diagram recap | Fixed steps: *workflow*. Unknown steps: *agent* | Full diagram, both paths, "M1·E1" in the source line; "Next: should your refund bot be an agent?" |

Layout rules: ≤7 nodes, 1–2-word names, so text stays 44 px+; nothing in the top 250 px or bottom 350 px.

## Packaging (draft, fact-checked after approval)

- **Title (problem-first):** Your refund bot can't refund. Chatbot, workflow or agent? | M1·E1
- **Cover text:** Who picks the next step?
- **Hashtags (from the topic):** #AIAgents #AgenticAI #LLM #AIEngineering
- **Description:** first line restates the problem; then the one-line answer; the source; "Module 1 · Episode 1 of
  agentlore's agentic AI course. Next: should your refund bot be an agent?"; "Scenario is a fictional example.";
  "Voice: AI-generated clone of the creator's own voice."

## Viewer-test changes (owner, 19 Dec)
- The spoken "Module 1, episode 1" is cut; "M1·E1" is only a small corner tag on screen. The Short stands alone.
- "Next: should your refund bot be an agent?" is the last ~2.5 s only.
- Caption: "Code + diagram: link in bio" (agentlore-examples repo, once the owner says yes).

## v3 narration: teaching voice (owner's rewrite, 19 Dec 2026). This replaces the narration above.

One change from the owner's text, from the fact-check: "the most common mistake" became "a common mistake" (no source
measures which mistake is most common; S1 confirms people use "agent" for predefined workflows).

[S1 problem] Your refund bot just told a customer: "please contact support." They only wanted a refund on an order that shipped yesterday.
[S2 fails] Why couldn't it help? Because a chatbot can only write text. It can't open the order, check your refund policy, or press the refund button.
[S3 options] So how do you fix it? You have three options.
[S4 chatbot] Option one is a chatbot. It answers questions from what it already knows, and that's all it can do.
[S5 workflow] Option two is a workflow. Your code runs fixed steps: find the order, check the policy, issue the refund. The model only helps with one step, like reading the customer's message.
[S6 agent] Option three is an agent. Here, the model decides what to do next. It calls a tool, looks at the result, and decides again, until the job is done.
[S7 mistake] Now, a common mistake is calling every workflow an agent. Here's the simple test: ask who picks the next step. If your code picks it, it's a workflow. If the model picks it, it's an agent. And that freedom costs extra time and money on every request.
[S8 recap] So remember: if the steps are fixed, use a workflow. If you can't predict the steps, that's when an agent earns its place. Next episode: why your refund bot probably shouldn't be an agent.

216 words, about 79-86 s at the cloned voice's pace. Teaching check: pass. Phrase check: see factcheck.md round 4.
