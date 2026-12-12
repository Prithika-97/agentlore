# social-agent: plan v2 (content strategy v2)

Status: **proposed, waiting for the owner's OK.** Nothing below Stage 1 is built yet.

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
3. **Stage 3 (writing layer):** Scriptwriter (format rotation), Fact-Checker, Visual Designer, Title & Thumbnail.
   Deliverable: 3 drafts with diagrams, titles/thumbnails and fact-check reports.
4. **Stage 4 (production):** Producer turns the 3 drafts into videos (own voice or Kokoro), variety enforcer, review
   folders. Deliverable: 3 videos that pass QC.
5. **Stage 5 (publishing):** walkthrough of the Google Cloud project + Meta app; Publisher with AI-disclosure flags;
   vidIQ-publishing comparison. Deliverable: one private test upload to YouTube.
6. **Stage 6 (automation):** Orchestrator, `/daily`, `/approve`, `/reject`, Windows Task Scheduler (07:00 + slot).
7. **Stage 7 (weekly loop):** weekly brief, post-production, Repurposer (16:9 → 9:16), long-form approval + publish.
8. **Stage 8 (feedback):** Analyst, weekly Timing retune, Community Agent (reply drafts + question harvesting).

Each stage ends with a commit, a push and a CHANGELOG entry.
