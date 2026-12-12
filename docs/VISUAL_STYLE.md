# agentlore visual style: research and rules (2026-12-12)

Purpose: ground our Remotion visual system in what is documented about top AI/tech explainer Shorts and Reels.
Method: public web search and pages, plus 1 vidIQ call (5 credits, logged in `state/costs.csv`).
Limits: nobody could watch videos. Visual claims come only from articles, titles, metadata and the vidIQ list. Anything
inferred is marked **(inferred)**. No source below is an official creator interview. Most numeric guidance on the web is
creator folklore; each number is labelled by how well it is supported. Treat the "agentlore rules" (section 8) as our own
design choices informed by this evidence, to be tuned against our analytics.

## 0. What is and is not known about ByteByteGo
- No official statement of its toolchain was found. A reader comment on its blog reply names "Adobe Illustrator and After
  Effects", unverified: [ByteByteGo comments](https://blog.bytebytego.com/p/diagram-as-code/comments). Its "diagram as code"
  post does not say how its own diagrams are made: [post](https://blog.bytebytego.com/p/diagram-as-code).
- A third-party tutorial on imitating the look lists these traits: real tech icons instead of plain boxes, short node names
  (detail goes in the narration), left-to-right flow (clients, services, data stores), smooth curved connectors with small
  moving markers along them, components revealed one at a time in request order, and pitfalls (everything shown at once,
  crossing lines, plain rectangles): [DEV: ByteByteGo-like diagrams](https://dev.to/rahishsaifi/how-to-create-bytebytego-like-animated-diagrams-for-free-4ece).
  This is the only source for the "ByteByteGo look"; it describes an imitation, not ByteByteGo's process.
- ByteByteGo's channel is mostly long form (vidIQ lists 41 long videos and 7 Shorts of its last 48 uploads), so it is a
  reference for diagram technique, not for Shorts pacing: [vidIQ channel index](https://vidiq.com/youtube-stats/channel/@bytebytego/videos/index.md).

## 1. Scene length, pacing, hooks, endings
Evidence is weak: no peer-reviewed study of Shorts pacing was found; creator blogs disagree.
- Visual change cadence claims: every 1.5-2 s (below 1.2 s "reads as noise", unsourced) in
  [dev.to hook engineering](https://dev.to/bulkdl/hook-engineering-the-science-of-the-first-3-seconds-in-short-form-video-2026-2jp9);
  scene switch every 2-3 s, longer for motion graphics, in [Medium, techwithlandon](https://medium.com/@techwithlandon/want-over-70-retention-on-your-short-form-videos-heres-how-to-do-it-5ce7bae94a43);
  5-7 s for behind-the-scenes content in [opus.pro](https://www.opus.pro/blog/ideal-youtube-shorts-length-format-retention).
  "Change" there includes zoom, text swap, colour shift, not only cuts.
- "50-65% of viewers leave in the first 3 s" appears in several creator blogs without underlying data
  ([opus.pro hooks](https://www.opus.pro/blog/youtube-shorts-hook-formulas)). Treat as direction only: the first 2-3 s must
  show the payoff idea or the question, not a logo or intro.
- YouTube's own metric is "Viewed vs swiped away"; official help does not cover looping or give benchmarks:
  [YouTube Help](https://support.google.com/youtube/answer/12220281). Loop/replay advantages are third-party interpretation.
- Our reading **(inferred)**: since diagrams need time to be read, pace by "something moves or appears every 1.5-3 s" and
  allow one hold of up to 4 s only when a finished diagram is being read aloud. End with a recap shot of the full diagram
  and a last line that echoes the opening line, so a loop reads naturally (no engagement bait, rule 2).

## 2. How diagrams build up
- Sequential reveal in request order, never all at once: [DEV tutorial](https://dev.to/rahishsaifi/how-to-create-bytebytego-like-animated-diagrams-for-free-4ece).
  Learning research supports it: Mayer's coherence principle (drop extraneous material) and signaling principle (cues that
  show the organisation, e.g. highlight the active step): [Mayer, principles summary (UNH PDF)](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf),
  [NUS summary](https://medicine.nus.edu.sg/medixperience/scholarly-article/mayers-12-principles-of-multimedia-instruction/).
- Connectors with moving dots/packets along curved edges show flow direction (same DEV tutorial). Step numbers, camera
  zoom/pan and a recap shot are standard in long-form system-design videos **(inferred, not confirmed by a source)**.
- Max about 5-7 nodes on screen at once **(inferred from the 1080 px width and the "too many crossing lines" pitfall)**;
  for bigger systems, zoom/pan or build the diagram in stages and fade completed stages to 40% opacity.
- Colour: one accent colour for "the thing being explained now", neutral for the rest; colour carries meaning (request vs
  response vs data). Keep contrast 4.5:1 for small text and 3:1 for large (Apple HIG and WCAG):
  [Apple HIG accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility.md),
  [W3C WCAG 1.4.3](https://w3.org/WAI/WCAG21/Understanding/contrast-minimum.html). Never colour alone: pair with icon or label.
- Icons: use generic, own-drawn icons (database, queue, agent, tool, user). Never third-party logos (CLAUDE.md rule 6).

## 3. Text size, safe zones, captions (1080x1920)
Safe zones: neither platform publishes exact pixel numbers in text we could read. Figures below are community/third-party.
- YouTube Shorts: most repeated margins are top 288, bottom 672, left 48, right 192 px (usable about 840x960), labelled
  community-measured: search roundup via [Socialync](https://www.socialync.io/tools/safe-zones/youtube-shorts) and
  [Adwave](https://adwave.com/tools/safe-zones). Other guides use far smaller tops (about 120 px). Google hosts a
  "Universal Safe Zones for Video on YouTube" PDF, but its numbers are in images we could not read:
  [Google PDF](https://services.google.com/fh/files/misc/universalsafezones-youtube.pdf). Owner action: open it once and
  confirm.
- Instagram Reels: Meta ad guidance is reported as top about 14% (250 px), bottom 20% (340 px) up to 35% (about 670 px),
  sides 6% (about 65 px); organic Reels have no official figure: [Lilach Bullock](https://www.lilachbullock.com/instagram-reels-safe-zone/),
  [Sirency](https://www.sirency.com/blog/instagram-reels-safe-zone), [Tella](https://www.tella.com/help/editing/social-safe-zones).
  Meta documentation itself only says to keep key elements clear of top, bottom and sides:
  [Meta Reels ads](https://developers.facebook.com/documentation/ads-commerce/marketing-api/creative/reels-ads).
  The 6% side margin is the best supported across sources.
- Our rule takes the union (most cautious) of both: top 290, bottom 670, left 65, right 195 px (see section 8). Cost: a
  usable box of about 820x960 px; diagrams must be designed for that box, not full-bleed.
- Text size: no official minimum for video overlays was found. Code guides say at least 18-24 px/pt in the source frame and
  under 40 characters per line: [fluxnote Shorts coding guide](https://fluxnote.io/guides/how-to-make-coding-tutorial-shorts),
  [GDQuest](https://gdquest.gitbook.io/gdquests-guidelines/creating-tutorials/making-video-tutorials). Phone screens show
  1080 px at roughly 6-7 cm wide **(inferred)**, so our floor is deliberately generous: 44 px for labels, 56 px+ for
  captions.
- Captions: a solid or semi-opaque background behind text helps when backgrounds change
  ([Cloudinary](https://cloudinary.com/documentation/accessible_media_visual_audio_clarity_text)). WCAG's resize rule does
  not apply to captions. Place captions in the gap between diagram and bottom UI (upper-middle of the bottom safe area) or
  above the diagram; diagram and caption boxes are laid out first so they cannot overlap **(our design, inferred)**.

## 4. Code on screen
Evidence is thin; sources agree only on "big and short":
- 18-24 pt minimum in vertical frames, avoid 80-column code, keep lines under about 40 characters, split long lines:
  [fluxnote](https://fluxnote.io/guides/how-to-make-coding-tutorial-shorts), [GDQuest](https://gdquest.gitbook.io/gdquests-guidelines/creating-tutorials/making-video-tutorials).
- No source covered highlighting in vertical video. Our approach **(inferred, uses Mayer's signaling principle)**: dim all
  lines to 40% except the active 1-3 lines; scroll the window instead of shrinking font; monospace font; syntax colours
  kept to 3-4 and checked for 4.5:1 contrast on a dark panel.
- Code must be real and runnable (CLAUDE.md rule 2); show only the 6-8 lines that carry the idea, full file in description.

## 5. Real visuals vs illustrations; sketch style
- Mayer's multimedia principle: words plus graphics beat words alone (median effect size d=1.35, as reported in the UNH
  review above). The coherence principle warns that decoration (seductive details) can hurt learning.
- No source tested sketch/Excalidraw style against polished graphics (search came back empty on that), so the choice below
  is design judgment: use clean vector diagrams for architecture and flows; use a hand-drawn/sketch look (rough lines, a
  handwriting font) only for intuition scenes (analogies, "what the agent is thinking") so style signals "idea" versus
  "system" **(inferred)**. Real visuals (NASA/ESA imagery, real screenshots of docs, terminal output) are used when the
  topic is a real object or tool, always with a CREDITS entry (rule 6).
- Variety rule from CLAUDE.md (rule 8) applies: consecutive Shorts must differ in style, opening line and hook pattern.

## 6. Sound design
Only weak, non-authoritative guidance exists; no platform standard found.
- Music under speech: common short-form ducking starts at 6-12 dB (CapCut guide); narration-heavy videos 18-24 dB quieter
  (one blog): [CapCut ducking](https://www.capcut.com/create/audio-ducking-for-clear-dialogue-in-video),
  [Overseeros](https://www.overseeros.com/blog/background-music-volume-under-voiceover). A sound-design reference file puts
  the music bed at -30 to -20 dB and whoosh/transition SFX at -18 to -12 dB, 400-500 ms: [kolbo sound-design skill](https://unpkg.com/@kolbo/mcp@1.153.1/skills/sound-design/SKILL.md).
  Mubert and others stress "voice easy to understand on phone speakers" as the real test:
  [Mubert](https://mubert.com/blog/background-music-for-videos-podcasts-levels).
- SFX use: a soft click on an element landing, a soft whoosh on a transition, a pop on a highlight
  ([Motion the Agency](https://www.motiontheagency.com/blog/sound-design-for-explainer-videos)). Overly loud music is a
  named common mistake.
- Our rule: licensed or self-made sources only (rule 6); music bed about 18 dB below voice while speaking (ducked), SFX at
  most 6 dB below voice, one SFX per visual event, none during key words.

## 7. Examples (technique only; we copy no design, wording, logo or branding)
Source: vidIQ outlier search "system design explained", Shorts, last 3 months, 2026-12-12 (views are vidIQ's figures; the
videos were not watched, so "technique" is inferred from title and metadata only).
| Video | What vidIQ shows | Technique to study |
|---|---|---|
| [WhatsApp last seen system design interview](https://www.youtube.com/watch?v=QXO0m3H6hX4) (NextWork, 102K subs) | 15.7K views, 5.2x breakout, 1:42 | Named real product plus an interview framing as the hook; a single feature explained as a flow (inferred) |
| [How a Bus Becomes a Guided Bus](https://www.youtube.com/watch?v=CGtLeJGJDRE) (Mildly Informed) | 410.4K views, 3.4x, 0:47 | "How X becomes Y" curiosity title for a mechanical explainer; short length |
| [How Storm Drains Work, 3D animation](https://www.youtube.com/watch?v=O-uZV4wOiYM) (9.9K subs) | 3.5M views, 430x, 1:16 | 3D cutaway of a hidden system; shows an internal flow viewers cannot see (inferred from title) |
| [Operating Systems Simply Explained](https://www.youtube.com/watch?v=PQ7ea8U4EiE) (Vishakha Sadhwani) | 90.3K views, 5.9x, 2:21 | Layered concept explained as a stack (OS, kernel, hypervisor), inferred from title |
| [How Submarines Work Underwater](https://www.youtube.com/watch?v=U9rS5Z_olY0) (111 subs) | 24K views, 16x, 0:43 | Tiny channel; "how it works" plus visible inside-the-machine animation (inferred) |
| [Explaining Gaming PCs Like You're 5](https://www.youtube.com/watch?v=fNZEEEpeTYo) | 30.9K views, 14x, 0:17 | Very short, one analogy (ELI5 framing) |
| [ReStructure AI](https://www.youtube.com/channel/UCBd-6KX6KP0aGXzPOP3vRjA) (agent Shorts) | 570.7K-view Short, 71x (from our competitors.md) | Multi-agent "company" story; study how many agents/boxes appear at once |
| [Abhijay Arora](https://www.youtube.com/channel/UCODkOkw7WmA7pA6qa4csdJw) | 133K and 84.9K Shorts (competitors.md) | AI-employees theme; study framing, not claims |
| [Aish Reganti](https://www.youtube.com/channel/UCf9CdAgj8AHmpMwyoe67w7w) | 31.7K, 6.1x (competitors.md) | Paper number in title as the hook; study how the number is shown on screen |
| [ByteByteGo](https://www.youtube.com/@ByteByteGo) | long-form channel, 7 recent Shorts | Icon-based architecture animation, left-to-right flow, moving dots (see section 0) |
Note: the vidIQ "system design" result also contained off-topic Shorts (design fails, web-design tools); I ignored those.
The 3.5M-view storm-drain item suggests that 3D/real-looking cutaways can outperform 2D diagrams, but a single outlier
proves nothing; use it only as a hypothesis for A/B tests.

## 8. agentlore rules (enforce in components and QC)
Frame 1080x1920, 30 fps. Numbers are our decisions based on the evidence above; revisit after 10 Shorts of analytics.
1. **Pacing:** some visual event (new node, connector draw, zoom, text swap, highlight) at least every 3.0 s; maximum fully
   static shot 4.0 s; minimum shot/scene length 1.0 s (no flicker); first visual event within 0.5 s, hook text on screen
   by 0.3 s.
2. **Safe zone (union of YouTube and Instagram):** all text, nodes, captions inside x 65-885 (i.e. left 65, right 195) and
   y 290-1250 (top 290, bottom 670). Only background art may enter the margins. QC fails if any text box leaves this area.
3. **Text size at 1080 wide:** hook/title at least 72 px; diagram labels at least 44 px (hard floor 40); captions at least
   56 px; max 2 caption lines, max 6 words per label; text contrast at least 4.5:1 (3:1 only for text at or above 72 px).
4. **Captions never cover the diagram:** layout reserves a caption band (y 1010-1250 by default); diagram occupies
   y 290-980; QC checks the bounding boxes do not intersect; caption has a semi-opaque backing when over busy art.
5. **Diagram build:** reveal in the order the narration mentions things; max 7 nodes per frame (use zoom/pan or fade stages
   to 40% beyond that); connectors are curved with a moving packet; the active element is the single accent colour; end with
   a 1.5-2.5 s recap shot of the whole diagram before the final line. No third-party logos.
6. **Code on screen:** at most 8 lines visible, at most 36 characters per line, 40 px or larger monospace, active 1-3 lines
   at full opacity and the rest at 40%; contrast 4.5:1; code is real and runnable.
7. **Audio:** music bed about 18 dB below voice while speaking (duck 250-500 ms attack/release), SFX at most 6 dB below
   voice, one SFX per visual event, no SFX over key terms; voice clearly intelligible on a phone speaker; licensed/own
   sources only.
8. **Variety and style:** per Short pick one style (clean vector, sketch-intuition, real-footage); never the same style, hook
   pattern and opening line as the previous Short; sketch style only for intuition scenes; AI-voice label on both platforms.
