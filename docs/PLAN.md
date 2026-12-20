# Plan

- curriculum: `docs/CURRICULUM-v4.md`
- modules and formats: `state/series_map.json`
- next 14 days: `state/content_calendar.json`
- architecture approved 2026-12-12, content strategy v4 approved 2026-12-20

## Owner decisions (2026-12-12)

| topic | decision |
|---|---|
| AI label | `is_ai_generated` on Instagram media containers, `true` for cloned-voice Shorts. Reported by the owner (Instagram changelog, Sep 2026); confirm in the official docs before building the publisher |
| daily load | keep it lean for Claude Pro limits. Heavy research Monday to Wednesday |
| connectors | the owner logs in to alphaXiv and vidIQ through `/mcp` |
| approval | Telegram bot, see below. `/approve` and `/reject` in Claude Code as backup |
| scheduling | the owner switches the PC on each morning. Task Scheduler catches up missed starts. If the PC is off at posting time, an approved Short goes out at the next run. An unapproved Short is never posted |
| voice | cloned voice (Chatterbox, about 17 min per 60 s of speech). Kokoro as automatic fallback, 30 min limit |

### Telegram approval

1. The owner creates the bot with @BotFather and puts the token in `.env`. The bot answers only the owner's chat ID.
2. After a render the bot sends the Short, caption, title, sources and fact-check summary with three buttons: ✅ Approve, ❌ Reject,
   ✏️ Changes. Reject and Changes ask for a reason, which goes to the scriptwriter.
3. At posting time the system publishes only after ✅. No reply = no post that day.
4. After publishing, the bot sends the live links, or the error.
5. Same flow for the weekly video and its cut-downs.
6. Never sent through Telegram: the voice recording, keys, tokens.

## 1. Architecture

```mermaid
%%{init: {"flowchart": {"wrappingWidth": 260}}}%%
flowchart LR
  subgraph R["Research · Monday + daily"]
    direction TB
    TR["Trend Researcher"] --> CA["Curriculum Architect<br/>series · 14-day calendar"]
    CG["Competitor & Gap Analyst"] --> CA
    TS["Timing Strategist<br/>posting slots"]
  end
  subgraph D["Daily loop · 07:00"]
    direction TB
    O["Orchestrator<br/>variety check"] --> SW["Scriptwriter"] --> FC["Fact-Checker<br/>every claim sourced"] --> VD["Visual Designer"] --> TT["Title & Thumbnail"] --> P["Producer<br/>voice · render · QC"]
  end
  subgraph W["Weekly loop · Sunday"]
    direction TB
    WB["Weekly brief"] --> REC(["You record"]) --> PP["Post-production"]
    REC --> RP["Repurposer<br/>3–5 Shorts"]
  end
  subgraph A["Approval"]
    G{{"✅ YOUR APPROVAL<br/>Telegram · /approve"}}
  end
  subgraph L["Publish & learn"]
    direction TB
    PUB["Publisher<br/>official APIs<br/>AI label"] --> AN["Analyst"]
    PUB --> CM["Community Agent<br/>reply drafts"]
  end
  R -->|calendar| D
  R -->|weekly topic| W
  D --> A
  W --> A
  A -->|approve| L
  A -.->|reject / changes| D
  AN -.->|what worked · viewer questions| R
  classDef research fill:#dbeafe,stroke:#2563eb,stroke-width:2px,color:#0f172a
  classDef daily fill:#dcfce7,stroke:#16a34a,stroke-width:2px,color:#0f172a
  classDef weekly fill:#ede9fe,stroke:#7c3aed,stroke-width:2px,color:#0f172a
  classDef approval fill:#fbbf24,stroke:#b45309,stroke-width:4px,color:#111827,font-weight:bold
  classDef publish fill:#ccfbf1,stroke:#0d9488,stroke-width:2px,color:#0f172a
  style R fill:#eff6ff,stroke:#2563eb,stroke-width:2px,color:#1e3a8a
  style D fill:#f0fdf4,stroke:#16a34a,stroke-width:2px,color:#14532d
  style W fill:#f5f3ff,stroke:#7c3aed,stroke-width:2px,color:#4c1d95
  style A fill:#fffbeb,stroke:#b45309,stroke-width:4px,color:#78350f
  style L fill:#f0fdfa,stroke:#0d9488,stroke-width:2px,color:#134e4a
  linkStyle default stroke:#64748b,stroke-width:2px
  class TR,CG,TS,CA research
  class O,SW,FC,VD,TT,P daily
  class WB,REC,PP,RP weekly
  class G approval
  class PUB,AN,CM publish
```

Variety check: no two Shorts in a row share a style, format, structure, opening line or hook pattern (`state/posted.json`).

Every Short has: one idea, one concrete example, one original diagram, a source for every claim (listed in the description),
a one-line takeaway, the AI label.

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

## 3. Stages

| stage | scope | status |
|---|---|---|
| 1 | engine, Kokoro, Chatterbox, benchmark, first push | done |
| 2 | research agents, series map, calendar, posting slots, budgets | done |
| 3 | scriptwriter, fact-checker, visual designer, title and thumbnail | done |
| 4 | producer, variety check, review folders | done |
| 5 | publishing: Google Cloud project, Meta app, publisher with AI label. First result: one private YouTube test upload | next |
| 6 | automation: orchestrator, `/daily`, `/approve`, `/reject`, Telegram bot, Task Scheduler (07:00 and posting slot) | next |
| 7 | weekly loop: brief, post-production, 16:9 to 9:16 cut-downs, approval, publish | |
| 8 | feedback: analyst, weekly posting-time update, community agent (reply drafts, viewer questions) | |

Each stage ends with a commit, a push and a CHANGELOG entry.
