# Visual overhaul: before rendering any more Shorts

I watched the Stage 1 test video. It isn't good enough to post. Fix the following before the 13 Dec render.

## What's wrong (from my review)
1. **Almost no animation.** The same lightbulb icon sits in the middle of the screen for ~30 s (12 s to 48 s). Most of the screen is empty dark space.
2. **Nothing real is shown.** It talks about NASA's fire map but never shows the map, data or the actual system.
3. **Not my voice.** The test used Kokoro. Every Short from now on must use my cloned voice (Chatterbox), with Kokoro only as the automatic fallback, and the review note must say which voice was used.
4. **Remove the status bar at the top:** the "EXPLAINED ... HOW SATELLITES SPOT" header strip with the progress segments, and the small "THE QUESTION / THE PROBLEM / THE SOLUTION" chip under it. Remove them from every style we use, not just this video.
5. **Video plays audio-only on my phone:** the final MP4 is yuvj420p (full range). Fix the final encode to standard yuv420p, limited/TV range, BT.709 tags, H.264 High level 4.1, +faststart. Add a QC check that fails any final video that isn't yuv420p.
6. **Wrong hashtags** (#apollo11, #spacehistory on a wildfire video). Hashtags must come from the topic.

## Step 1: research what top creators do (keep it cheap)
- Study the best-performing AI/tech explainer Shorts and Reels: ByteByteGo-style system design animations, and the top channels from our competitor list. Use web search and pages that are free first. Use vidIQ outliers only within the remaining monthly vidIQ budget (log costs).
- Write `docs/VISUAL_STYLE.md`: what the top videos do visually (scene length, how diagrams build up, motion, text size, colour, captions, hooks in the first 2 s, endings), with links to 5–10 example videos and what we copy as a *technique* (never their designs, logos or branding).

## Step 2: build an agentlore visual system (Remotion components)
Make videos that explain the **entire architecture and process** step by step, like ByteByteGo:
- **Animated architecture diagrams:** components appear one by one as the narration mentions them (sequential reveal), with recognisable icons (model, app, tool, database, API, user), not plain boxes.
- **Animated connectors:** dots/pulses travelling along arrows to show data flowing (request out, result back), with labels like `tool_use` / `tool_result` appearing on the arrow.
- **Camera moves:** zoom and pan into the part of the diagram being explained, then pull back to show the whole system.
- **Step numbers** (1 → 2 → 3) for processes, and a final full-system recap shot.
- **Code panels** (for build episodes): large readable font on a phone, 3–5 lines at a time, line-by-line highlight synced to the voice.
- **Real visuals where possible:** screenshots of the real docs, terminal output, real data/maps (with source and licence), in addition to the diagrams.
- **Comparison and split screens** (workflow vs agent, before vs after).
- Fill the whole 9:16 frame: diagram large in the centre, captions placed so they never cover the diagram.
- **Pacing rule:** something visibly changes every 2–4 seconds; no static shot longer than ~4 s.
- Keep it clean and not over-animated: one main motion at a time.

Add QC checks for: a static shot longer than 4 s, empty-frame ratio too high, text too small for a phone, the top status bar present, pix_fmt not yuv420p.

## Step 2b: make it realistic and human, not robotic
The videos must feel like a real person teaching a friend, not an AI content farm.

**Script and voice**
- Write the way I'd actually talk: short sentences, contractions, a natural question to the viewer ("Ever wondered why…?"), and one small personal touch where true (e.g. "When I built my wildfire project with NASA data, I hit exactly this problem."). Never invent personal stories. Only use experiences I've told you about, and ask me if unsure.
- Natural delivery in my cloned voice: real pauses between ideas, emphasis on the key word, and a warmer, more expressive tone (tune Chatterbox's expressiveness/exaggeration setting, compare 2–3 settings on the same line, and let me pick). No flat, monotone read.
- Avoid AI-sounding phrases: "delve", "in today's fast-paced world", "game-changer", "unlock", "revolutionize", "let's dive in", and lists of three adjectives. Add a banned-phrases check to the Fact-Checker/QC.

**Visuals**
- Use real-world, relatable examples first (booking a cab, ordering food, checking the weather), then the technical diagram.
- Show real things: real documentation pages, real terminal output, real code running, real data and maps (with source and licence), not only abstract shapes.
- A human, hand-made feel where it fits: sketch/whiteboard-style lines (Excalidraw-like) for intuition scenes, then clean diagrams for the architecture. Mix the two; avoid a sterile, template look.
- Subtle, natural motion (easing, slight overshoot), not mechanical linear moves. Light, tasteful sound design (soft whooshes/clicks on reveals), music low under the voice.
- No fake humans: no AI avatars, AI-generated faces or stock people pretending to be me or "experts". This channel is faceless; my real face only appears in my weekly recorded video.

**Honesty**
- Keep the AI-voice disclosure (labelled as AI-generated, my cloned voice) on every Short.
- If a scene uses an illustration rather than real data, label it "illustration" on screen.

## Step 3: show me before the full render
- Render only a **10–15 second style test** of the 13 Dec Short (hook + first diagram build) with my cloned voice, so we don't spend 30+ minutes on a version I'll reject.
- Send me the contact sheet and tell me where the MP4 is. Wait for my OK, then render the full 13 Dec Short.
- Commit and push the new components and VISUAL_STYLE.md to GitHub, and update the CHANGELOG.

Memory: my PC has 7 GB RAM. Check free memory first and tell me what to close if it's below 2.5 GB.
