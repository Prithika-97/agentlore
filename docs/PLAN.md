# agentlore: plan v2 (content strategy v2)

Status: **approved by the owner on 2026-12-12**, with the changes below. Stage 1 is done; Stage 2 is next.

## Owner's changes on approval (2026-12-12)

1. **Instagram AI label:** the owner reports that Meta's Content Publishing API has an `is_ai_generated` parameter on
   media containers (Instagram Platform changelog, Sep 2026). Stage 5 confirms it in the official docs and sets it to
   `true` for cloned-voice Shorts.
2. **Lean daily run** for the Claude Pro usage limits; heavy research runs Monday to Wednesday.
3. **Connector log-ins:** the owner logs into alphaXiv and vidIQ via `/mcp` when a step needs them.
4. **Approval from the phone (Telegram, free)** replaces approving at the PC:
   - The owner creates the bot with @BotFather and pastes its token into `.env`; the bot answers only the owner's chat ID.
   - After the render, the bot sends the Short with caption, title, sources and fact-check summary, and buttons
     ✅ Approve / ❌ Reject / ✏️ Changes. Reject and Changes ask for a short reason, which goes to the Scriptwriter.
   - At posting time the system reads the owner's taps and publishes **only** after ✅ Approve. No reply = no post that day.
   - After publishing, the bot sends the live YouTube and Instagram links, or the error if publishing failed.
   - The same flow covers the weekly video and its repurposed Shorts.
   - `/approve` and `/reject` in Claude Code stay as a backup.
   - Never sent through Telegram: the owner's voice recording, or any key, token or secret.
5. **Scheduling:** the owner switches the PC on each morning (no wake-from-sleep). Task Scheduler jobs use "run as soon
   as possible after a scheduled start is missed". If the PC is off at posting time, an approved Short is published at
   the next run; **an unapproved Short is never posted.**
6. **Voice:** daily Shorts use the owner's cloned voice (Chatterbox, about 17 min per 60 s on this PC), with Kokoro
   as the automatic fallback and a 30-minute limit on the voice step.

## 1. Architecture

Two loops share one research layer, one quality layer and one human approval gate.

```mermaid
flowchart TB
  subgraph R["Research layer (free, read-only)"]
    TR["Trend Researcher<br/>daily: papers, lab blogs, release notes,<br/>GitHub trending, vidIQ trends/outliers"]
    CG["Competitor & Gap Analyst<br/>weekly: top AI-education creators,<br/>every idea gets a 'different angle'"]
    CA["Curriculum Architect<br/>series + learning path + playlists"]
    TS["Timing Strategist<br/>posting slots (IST), retuned weekly<br/>from own analytics"]
  end

  subgraph D["Daily Shorts loop (automated up to review)"]
    O["Orchestrator<br/>/daily at 07:00 IST, state in ./state"]
    SW["Scriptwriter<br/>one idea, concrete example,<br/>rotating format + hook"]
    FC["Fact-Checker<br/>every claim vs sources;<br/>unsupported = blocked"]
    VD["Visual Designer<br/>original diagram (Mermaid local,<br/>engine styles)"]
    TT["Title & Thumbnail<br/>3 options each, scored,<br/>no clickbait"]
    P["Producer<br/>engine: storyboard, voice (own clone<br/>or Kokoro), render, 13 QC checks"]
  end

  subgraph W["Weekly long-form loop (owner records)"]
    WB["Weekly brief (ready Thursday)<br/>research, outline, talking points,<br/>sources, diagrams/slides"]
    REC(["Owner records at the weekend<br/>→ ./weekly/&lt;date&gt;/raw/"])
    PP["Post-production<br/>captions, chapters, title, description,<br/>thumbnail options"]
    RP["Repurposer<br/>3–5 Shorts, 9:16, captions"]
  end

  G{{"HUMAN APPROVAL GATE<br/>./review/&lt;date&gt;/<br/>/approve or /reject"}}
  PUB["Publisher<br/>YouTube Data API + Instagram Graph API<br/>(AI-disclosure flags set)"]
  AN["Analyst (weekly)<br/>views, watch time, follows<br/>→ state/analytics.csv"]
  CM["Community Agent<br/>drafts replies, collects questions<br/>(owner approves every reply)"]

  TR --> CA
  CG --> CA
  CA -->|"14-day calendar"| O
  O --> SW --> FC
  FC -->|"unsupported claim"| SW
  FC -->|"all claims sourced"| VD --> TT --> P
  P -->|"QC fail: retry once"| P
  P --> G
  TR -->|"weekly topic"| WB --> REC --> PP --> G
  REC --> RP --> FC
  G -->|"/approve"| PUB
  G -->|"/reject + reason"| SW
  TS -->|"slot"| PUB
  PUB --> AN
  PUB --> CM
  AN --> TS
  AN --> CA
  AN --> CG
  CM -->|"viewer questions"| TR
  CM -->|"reply drafts"| G
```

**Variety enforcer** (inside the Orchestrator): no two Shorts in a row share a style, format, structure, opening line or
hook pattern (history in `state/posted.json`). Formats rotate: explainer, mini build, paper breakdown, myth vs fact,
news + "what it means for you".

**Quality bar for every Short**: one clear idea, one concrete example (real code, tool, dataset or paper), one original
diagram, every claim sourced (sources in the description), a one-line takeaway, and AI disclosure (cloned voice).

## 2. Weekly calendar (IST)

| When | System | Owner |
|---|---|---|
| Every day 07:00 | `/daily`: trend scan, script, fact-check, diagram, titles, render, QC, then `./review/<date>/` | |
| Every day, any time before 18:00 | | Review the Short (~5 min): `/approve <date>` or `/reject <date> <reason>`; approve reply drafts |
| Every day 18:30 (slot retuned weekly) | Publish approved items at the Timing Strategist's slot | |
| Monday 07:00 | Analyst report, Timing retune (with reasons), Competitor & Gap report, Curriculum update, 3 weekly-topic options | Pick the weekly topic (Mon/Tue) |
| Tue–Wed | Research brief, outline, talking points, sources, diagrams and slides | |
| Thursday 07:00 | Weekly pack ready in `./weekly/<date>/brief/` | Read it Thu/Fri; ask for changes |
| Sat–Sun | | Record; drop the file in `./weekly/<date>/raw/` |
| Sunday 21:00 (or on drop) | Captions, chapters, title/description with sources, 3 thumbnails, 3–5 repurposed Shorts, then review | |
| Monday | | Approve the long video and the repurposed Shorts (they replace some daily Shorts that week) |

## 3. Build plan

1. **Stage 1 (finishing):** engine + Kokoro + Chatterbox, test video (done), voice benchmark, first GitHub push.
2. **Stage 2 (research layer):** Trend Researcher, Competitor & Gap Analyst, Curriculum Architect, Timing Strategist
   (starting slots with sources). Connector setup (vidIQ, alphaXiv log-ins by the owner), `state/budget.json` +
   `state/costs.csv`. Deliverable: ranked topic list, series map, 14-day calendar, posting slots.
   **Then (owner's request, after the research review pack): redesign the architecture diagrams.**
   - Two diagrams instead of one: (1) a simple overview at the top of the README (research → daily Shorts loop /
     weekly video loop → owner's approval on Telegram → publish → analytics feeding back), at most ~10 boxes;
     (2) the detailed agent diagram here in docs/PLAN.md.
   - Mermaid with subgraphs for Research, Daily loop, Weekly loop, Approval, Publish & learn; left-to-right flow,
     short labels, one consistent colour per section, the owner's approval step clearly highlighted.
   - Check both render well on GitHub in light and dark mode before pushing; show the owner a screenshot or a
     description of how they look.
3. **Stage 3 (writing layer):** Scriptwriter (format rotation), Fact-Checker, Visual Designer, Title & Thumbnail.
   Deliverable: 3 drafts with diagrams, titles/thumbnails and fact-check reports.
4. **Stage 4 (production):** Producer turns the 3 drafts into videos (own voice or Kokoro), variety enforcer, review
   folders. Deliverable: 3 videos that pass QC.
5. **Stage 5 (publishing):** walkthrough of the Google Cloud project + Meta app; Publisher with AI-disclosure flags;
   vidIQ-publishing comparison. Deliverable: one private test upload to YouTube.
6. **Stage 6 (automation):** Orchestrator, `/daily`, `/approve`, `/reject`, Telegram approval bot (phone),
   Windows Task Scheduler (07:00 + posting slot, catch-up after a missed start).
7. **Stage 7 (weekly loop):** weekly brief, post-production, Repurposer (16:9 → 9:16), long-form approval + publish.
8. **Stage 8 (feedback):** Analyst, weekly Timing retune, Community Agent (reply drafts + question harvesting).

Each stage ends with a commit, a push and a CHANGELOG entry.
