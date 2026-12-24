# Changelog

Newest first.

## Weekly video visuals (2026-12-24)

- `weekly/visuals/`: skill and drawing kit for the weekly long video. Handwritten notebook style, presenter in the bottom right corner.
- `handwritten/sample.py` renders the arrow and 100 qubits example. `collage/` is the 16:9 version of the Shorts style.

## Repo style pass (2026-12-20)

- README, CLAUDE.md, agents, docs and our docstrings rewritten as developer docs. Style rules in CLAUDE.md.
- README lists the 21 real QC checks and the real `.env` defaults.
- `agentlore-examples`: CI on Python 3.9 and 3.12, mission folders only where there is code (m1, m2).

## Content strategy v4 (2026-12-20)

- Approved by the owner: `docs/CURRICULUM-v4.md`. Same end-to-end course, but each of the 11 modules is a mission in a different
  field, and the field's real constraint forces the concept. Formats: Agent or Not?, Steal This Agent, Agent vs Agent, Agent Clinic, Lab notes.
- `state/series_map.json` replaces `state/series.json`: field, mission, constraint, visual world, episodes and repo folder per module.
- New 14-day calendar (21 Dec to 3 Jan): M1·E3, Module 2 (The Monsoon Farmer, 6 episodes), the start of Module 3, 5 format episodes.
  9 of 14 days are module episodes. M1·E1 and M1·E2 unchanged. Escrow moves to 31 Dec (Lab notes).
- CLAUDE.md, all nine agents and the research commands follow v4: field-specific research, sourced field facts, scenarios marked as
  examples, a visual world per module, no medical/legal/financial advice to viewers.
- M1·E3 "Agent or Not? 5 jobs, 5 fields": script, storyboard, fact-check and diagram in `drafts/2026-12-21-m1e3/`, waiting for approval.
- QC: "five jobs" now counts as an announced list in the `teaching` and `sync` checks.
- Public repo `agentlore-examples` restructured: `m1-` to `m11-` folders, `formats/`, `episodes/` (was `examples/`). Code for m1 and m2.
  `tools/sync_examples.py` writes to `episodes/` and stops if the public repo has uncommitted changes.

## M1·E2 approved + lore-map layout fixes (2026-12-20)

- M1·E2 (when a fixed workflow beats an agent) rendered in the cloned voice and approved by the owner. QC 20/21; only
  `balance` fails, as on M1·E1.
- lore-map list cards: all cards in a band share one text size and long labels wrap, so a label can't spill out of its card.
- M1·E2 storyboard: highlights moved to words spoken at that moment (8 timing faults), the first recap takeaway waits for
  "workflow" (text overlap), the "Messy request" node moved to the empty side. Instagram caption fields added.

## Agentic Bytes brand: config, end card, Instagram caption (2026-12-20)

- `config/brand.yaml`: names, handles, colours, fonts, asset paths, end-card and caption wording, read through
  `engine/pipeline/brand.py`. Instagram is live (@agentic.bytes); the YouTube handle is an empty TODO.
- Brand assets in `assets/brand/instagram/`; Sora (SIL OFL) added to the engine's fonts.
- End card on every Short (`end_card.py`, `EndCard.tsx`): 2 s after the last spoken word, icon cut out of the profile
  picture, follow line, code line. New QC check `end-card` measures the top 250 px / bottom 350 px safe zones.
- Instagram caption template (hook, 2-3 teaching lines, code line, follow line, 5-8 hashtags); the Title & Thumbnail and
  Producer agents write only the episode's own parts.
- lore-map takeaways: the space before the coloured word was dropped ("use aworkflow"); fixed.
- M1·E1 re-exported with the end card and the takeaway fix. Calendar moved one day (M1·E1 posts Sun 20 Dec); M1·E2 script
  and storyboard (owner approved) in `drafts/2026-12-21/`.

## Teaching voice + one continuous diagram (2026-12-19)

- Teaching-voice rules for every Short (owner): complete sentences, lists signposted out loud ("Option one is..."),
  things named in full before use, explain then example, bridges ("So how do you fix it?"), on-screen text in the same
  full sentences, up to ~90 s. In CLAUDE.md and the Scriptwriter agent (overrides the old 60 s formula).
- QC `teaching` (`engine/pipeline/teaching_check.py`, spaCy): fails a narration sentence or headline without a verb, and
  a list that is announced but not walked through item by item. Runs in audio QC and on drafts before any voice.
- QC `sync` (`engine/pipeline/sync_check.py`): a promised list must appear on the word that promises it, headlines must
  land on their topic word, and the stage is never blank for more than 1 s. Runs in video QC.
- lore-map `world` scenes (`LoreWorld.tsx`): one diagram for the whole video that transforms on spoken cue words
  (show/hide/focus, option band, compare cards, side-by-side recap with takeaway lines), and cue-timed headlines.
  Documented in `engine/docs/storyboard.md`; continuity rules added to the Visual Designer agent.
- M1·E1 v3 (approved): the owner's teaching rewrite, 80 s, 8 scenes, cloned voice. Fact-check round 4: "the most common
  mistake" voiced as "a common mistake" (no source ranks it). QC 19/20 (only the known lore-map `balance` fail).

## Viewer-test changes (2026-12-19)

- Module 1 shrinks to 2 episodes; the agent loop moves into M2·E1, step limits into M2·E5 and an Agent Clinic; the
  "same flight booked twice" Agent Clinic moves into week 1 (22 Dec). Calendar v3.1 keeps the rotation rules.
- Every Short stands alone (problem → fix → takeaway in 60 s); the episode marker is a small corner tag and "Next" is
  only the last 2-3 s. M1·E1 updated (spoken "Module 1, episode 1" cut; caption: "Code + diagram: link in bio").
- A takeaway for every Short in `examples/<date>-<marker>/`: today `examples/2026-12-19-m1e1/` (refund workflow vs
  agent with a mock model, runs without an API key; Mermaid diagram + PNG; README).
- Public repo https://github.com/Prithika-97/agentlore-examples created (owner said yes): MIT, noreply commits, pre-commit
  hook, gitleaks before every push, GitHub secret scanning + push protection on. `tools/sync_examples.py` copies only
  `examples/<folder>` into it. Plans for real runs and "Start here" playlists in `docs/examples-repo-plan.md`.
- Channel profile and Instagram bio (142 characters) with the owner's credibility line; no employer named.
- lore-map: diagram parts cued at the start show in the video's first frame.

## Content strategy v3 (2026-12-19)

- agentlore becomes an educational course in agentic AI, end to end, through real scenario-based problems
  (`docs/CURRICULUM-v3.md`): Modules 1-10, each with a running case study, a 5-step teaching formula, and recurring
  formats (Agent Clinic, Design it in 60 s, Mistake of the week, Lab notes max 1/week).
- `state/series.json` v3 (modules, episodes, playlists) and `state/content_calendar.json` v3: 14 days from Sat 19 Dec,
  opening with M1·E1 (chatbot vs workflow vs agent). Escrow moves to Lab notes / Module 7 on 26 Dec. Old v2 topics
  mapped to modules in the backlog; the stale Claude Duet news item is dropped.
- M1·E1 script, storyboard outline and fact-check (source: Anthropic, "Building effective agents") in
  `drafts/2026-12-19/`, waiting for the owner's approval before anything is rendered.
- Agents (curriculum architect, trend researcher, competitor analyst, scriptwriter, visual designer, fact-checker,
  title & thumbnail), CLAUDE.md content rules, docs/PLAN.md and the README updated. Channel description and bio draft
  in `docs/channel-profile.md`.

## Arrows under name tags; cloned voice and dark background for every video (2026-12-13)

- `lore-map`: an arrow that leaves or enters a node through its bottom now starts or ends under the name tag and note,
  so it never runs through that text; the layout counts an arrow crossing another node as a collision; notes that
  wrap onto two lines get the room they need. Found with a third stress test (sketch look, a diagram growing to 7 nodes).
- New standing rules: every video the owner watches, tests included, uses the cloned voice (Kokoro only as the
  automatic fallback), and every scene keeps the standard dark background (no `sketch` paper scenes). Written into
  the producer and visual-designer agents and `engine/docs/storyboard.md`.
- Escrow Short re-rendered with its example scene on the dark background: QC 16/18 (the two accepted ones).

## Escrow Short re-rendered, moved to 14 Dec (2026-12-13)

- `lore-map`: big cards (number and comparison cards) now ease in without overshoot, so they never grow past their
  zone (QC had caught a card touching the source line at 48 s). The video's first frame shows its headline and any
  card cued at the start, at its real value, because the first frame is what the feed shows.
- Escrow Short (Paper in 60 seconds #1) re-rendered at full size with the new layout: QC 16/18 (the two remaining are
  pronunciation, from Whisper spelling Qwen/AgentDojo, and empty stage while cards wait for their cue; both accepted).
- Calendar: Escrow moved from Sun 13 Dec (missed) to Mon 14 Dec, 18:30 IST YouTube / 19:30 Instagram. The Claude Duet
  news item moved from 14 Dec to the open 21 Dec slot, to be re-verified that day. Draft folders renamed to match.

## Layout zones, README rewrite (2026-12-13)

- **Text no longer overlaps diagrams.** New `engine/styles/remotion/src/lib/zones.ts` gives every element its own band
  in the 1080x1920 frame (headline, source line, stage, captions; top 250 px and bottom 350 px kept clear for the
  apps' UI). `lore-map` fits everything into its band: diagrams are laid out once per run of scenes, spread apart
  and/or drawn with smaller discs until no name tag or arrow label touches another, then scaled to the stage (never
  cropped); the camera highlights instead of zooming; name tags and arrow labels wrap to 2 lines; captions, headline,
  cards and code shrink to fit; long code lines wrap with an indent. Tested on two stress-test Shorts and the Escrow
  Short (frames in engine/output/layout-tests/, not in git). Docs and the visual designer's rules updated.
- README rewritten in my own words: what the channel teaches (incl. the AI for Earth series), the pipeline with a
  Mermaid diagram, the real tech stack, Windows setup, status and roadmap. Telegram approval and posting are marked
  as planned.
- The engine is now called "agentlore engine" in its docs; clone commands point to this repo. The engine's original
  LICENSE file is kept unchanged.

## First Short: Escrow paper, first full render (2026-12-12/13)

- Script cut to 60 s (151 words, 7 scenes), fact-check PASS; package updated (title "581 attacks worked. Then none got
  through unapproved", weekend slots 17:00 YT / 18:00 IG). Hook switched to the fact-checked candidate "581 attacks
  worked. Then one check let none through unapproved."
- Owner picked voice A (original recording, Chatterbox defaults); recorded in the Producer agent.
- lore-map: new `stat` scene kind (big numbers count up on their word, scope line).
- Render 61.7 s, QC 15/18. Open fixes: empty stage at start and while split/stat cards wait for cues, camera zoom crops
  nodes, "Mark: ask" overlaps "tool call", source line touches headline. Not approved, not posted.

## Calendar v2: no beginner basics (2026-12-12)

- Owner: "people are ahead of time to learn what an agent is". The "Agentic AI from zero" series is dropped; the new
  floor is builder level. 14 days re-planned from this week's sourced research (no paid calls). Owner-approved with two
  changes: the MCP migration build moves into the 20 Dec weekly video; the two TAE-Bench items merge into one Short.
- 13 Dec (first Short) is now the Escrow paper (fact-checked, moved from 15 Dec); 21 Dec is left open for the daily
  research run. Retired drafts kept in drafts/_retired/.

## Visual overhaul, part 1 (2026-12-12)

From the owner's review of the Stage 1 test video (docs/next-visuals.md).
- **Plays on phones:** the final encode was full-range `yuvj420p` (picture missing on many phones). Now `yuv420p`,
  TV range, BT.709 tags, H.264 High 4.1, `+faststart`; new QC check `format` fails anything else.
- **No top bar:** the "EXPLAINED …" strip, progress segments and role chip are gone from edtech; agent-floor's run bar
  and protocol-map's progress rail too.
- **Hashtags from the topic:** the engine no longer adds fixed niche tags (#apollo11 on a wildfire video); the Producer
  passes the fact-checked caption and hashtags from the Title & Thumbnail agent.
- **New style `lore-map`:** a diagram that builds as the narration names each part (icon nodes, drawn arrows, moving
  packets, `tool_use` / `tool_result` labels, camera zoom, step numbers, recap), big code panels, split screens, sketch
  scenes for intuition, "illustration" labels, own caption band; everything inside the Shorts/Reels safe zone.
- **Research:** docs/VISUAL_STYLE.md (what top explainers do, with sources; our numeric rules). 1 vidIQ call (5 credits).
- **New QC checks:** `static-shot` (still picture > 4 s; it catches the rejected video's 7.7 s still), `empty-frame`,
  `top-bar`, `text-size`, `format`.
- **Human voice:** `tools/phrase_check.py` bans AI-sounding phrases (Scriptwriter and Fact-Checker must run it);
  Scriptwriter rules for natural speech; Chatterbox expressiveness can be set once by the owner
  (`CHATTERBOX_EXAGGERATION`, `CHATTERBOX_CFG_WEIGHT`) after comparing samples (`pipeline/voice_samples.py`).
- 13 Dec redesigned in lore-map. Style test rendered in the owner's cloned voice (3 rounds: bigger stage, hard cuts
  instead of a grey dissolve, filled icons, nothing over the captions). Voice samples at 3 expressiveness settings.
- Fixes found on the way: the English word list was empty on Windows (every word flagged as "not English"); the
  engine ignored a style's "cut" transition; Chatterbox settings were not read from .env.
- Not yet done: sound effects; a better empty-frame measure (the current one rates the rejected video as fuller).

## Stage 3: writing layer (2026-12-12)

- Agents: Scriptwriter, Fact-Checker, Visual Designer, Title & Thumbnail; command `/draft <date>`; local Mermaid
  renderer in `tools/mermaid/` (uses Edge, nothing sent online).
- Drafts for 13 Dec (2 versions, the channel's first Short), 14 Dec (news) and 15 Dec (paper): every claim checked
  against its source. The Fact-Checker blocked 7 times before passing, e.g. an overclaiming hook ("made it zero"), a
  code sample that would fail with parallel tool calls, "defines" vs "describes", an unattributed vendor claim in a
  title, and a cover that repeated a blocked claim.
- `/draft` now also fact-checks titles, descriptions and covers.

## Stage 2: research layer (2026-12-12)

- Agents: Trend Researcher, Competitor & Gap Analyst, Curriculum Architect, Timing Strategist; commands
  `/research-daily` and `/research-weekly`; project rules in `CLAUDE.md`.
- State: content calendar, series map, posting slots, posted history, budgets and cost log.
- vidIQ research turned out to cost 5 credits per call (not free): own budget line, owner set 75 credits/month.
- First weekly run: 15 ranked topics (all 18 cited links checked, 4 papers verified), 14 creators and 7 gaps,
  6 series, a 14-day calendar (6 beginner / 6 builder / 2 advanced, no repeats between neighbouring days),
  starting posting slots (low confidence). vidIQ used: 40 of 75 credits.

## Ready to go public (2026-12-12)

- Removed 31 files that showed third-party company branding (Dexity / Interview Kickstart) from the whole git history:
  `engine/projects/dexity-promo/`, the logo stamp `engine/styles/remotion/public/brand/dexity.png`, and the sample
  videos/posters harness-engineering, mcp-a2a, multi-agent-systems, rag-fundamentals, dexity-promo and the
  agent-floor / protocol-map style previews. Found by name, by text and by OCR + visual check of every sample.
- Fixed every link to those files and the engine rules that put the Dexity logo on every video; `brand.json` has no
  logo and `--brand` now stops with a clear message instead of failing mid-render.
- `LICENSE` (MIT, Prithika Kumarasamy) for this project's own work; README explains what is mine and what is from the
  original engine (whose MIT licence and credit are unchanged).

## Renamed to agentlore (2026-12-12)

- Project and GitHub repo renamed from `social-agent` to **agentlore** (github.com/Prithika-97/agentlore; the old
  URL redirects). The local folder keeps its old name.
- `docs/PLAN.md`: the complete Telegram approval flow (publish only on Approve; links or error sent back; same flow
  for the weekly video; `/approve` and `/reject` stay as backup; no voice or secrets through Telegram).

## Plan v2 approved (2026-12-12)

- `docs/PLAN.md`: content strategy v2 approved with the owner's changes (phone approval via Telegram, catch-up
  scheduling, Instagram AI label to verify in Stage 5, lean daily run, cloned voice with Kokoro fallback).
- `docs/BEFORE-GOING-PUBLIC.md`: checklist for the day the repo goes public (remove Dexity branding, choose a licence).

## Stage 1: engine + local voices (2026-12-12)

**Engine**
- Imported an open-source MIT-licensed video engine into `engine/` as normal files (2026-12-09); its original
  LICENSE is kept in `engine/LICENSE`. The first commit of this repo is that imported state (minus the branded files
  removed before going public); every change after it is mine.
- Windows setup: Node.js 26 LTS, ffmpeg 9.1, Visual C++ runtime 14.52 (PyTorch needs a recent one), `setup.cmd`.
- Turned off the upstream company logo (`config/brand.json` `default: off`): this channel uses no third-party logo.

**Voice backends** (`TTS_BACKEND` in `engine/.env`)
- `kokoro` (default): Kokoro-82M, Apache-2.0 weights, on the CPU. Narrator `af_heart`, chosen from a 3-voice test.
  `pipeline/kokoro_tts.py`, `video.py kokoro-voices list|test|use`.
- `chatterbox`: the owner's own voice, cloned locally with Chatterbox (Resemble AI, MIT) from `my_voice.wav`
  (git-ignored). Runs in its own environment (`.venv-chatterbox`) as a short-lived process; falls back to Kokoro if it
  fails, and the voice report says so. `pipeline/chatterbox_tts.py`, `pipeline/chatterbox_worker.py`.
- `elevenlabs`: the upstream backend, unchanged; its key is now only required when it is selected.
- The Whisper re-listen check and all 13 QC checks run unchanged on every backend (only ElevenLabs-specific wording
  in messages was made backend-neutral). `doctor` and `selftest` pass with no ElevenLabs key.
- Every video now gets a `CREDITS.txt` with a Voice section (footage credits stay first and are the only part that goes
  into the caption).
- `video.py tts-bench`: times each local voice on the same line (load, speech, peak RAM). Result on this PC
  (19 s line): Kokoro 36 s total, 1.46 GB peak; Chatterbox 5 min 51 s total (15.6× real time), 3.46 GB peak;
  both 0 Whisper errors.
- Fix: Chatterbox's PerTh watermarker needs `pkg_resources`, removed in setuptools 81+, so it is pinned to
  `setuptools<81` (the watermark stays on).
- Low-memory settings for a 7 GB PC: `WHISPER_MODEL=small`, `REMOTION_CONCURRENCY=1`; the TTS model is unloaded
  before Whisper and the render.

**Test video**: 55 s wildfire explainer, `fast` mode, all 13 QC checks passed (not published).

**Repo**: private GitHub repo, noreply commit email, `.gitignore` for secrets/voice/media/models, and a pre-commit
hook (`.githooks/pre-commit`) that blocks files over 50 MB, audio recordings and anything that looks like a key.
