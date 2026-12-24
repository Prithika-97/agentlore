---
name: tech-video-visuals
description: Use when making, changing or reviewing the visuals for a Tech with Prithi long video, such as handwritten pen-on-paper diagrams and formulas, storyboards, and edits around her on-camera footage.
---

# Tech video visuals

16:9 visuals for the weekly long video. The presenter is on camera; the drawings carry the explanation.

| style | folder | use |
|---|---|---|
| handwritten (default) | `handwritten/` | pen on a notebook page, written stroke by stroke in time with the voice |
| paper cutout | `collage/` | the look of the daily Shorts, only on request |

Finished examples: `handwritten/sample.py`, `collage/episodes/sample`. Read one before drawing something new.
The script comes first.

## Handwritten look

- Real pen strokes in the order a person would write them. Never a handwriting font: every "0" in a font is identical, and it shows.
- Lines wobble a little and overshoot at corners. Circles don't close perfectly.
- Things stay on the page. A later step is written below or beside the earlier one, so the whole working is visible at the end.
- Write, then underline or circle the one thing that matters.
- Empty paper is fine. Leave a margin of 60 px or more on every side.
- No bounces, pop-ins, stickers or slide transitions. The only movement is the pen, plus a slow push-in when needed.

## Layout

- The page fills the screen. The presenter is small in the bottom right corner for all teaching.
- Full-screen presenter for the hook and the close.
- Page: `notebook_cam` in `handwritten/backgrounds.py`. Spares: `channel` (taped paper), `chalkboard`. No plain white.
- Camera box: `CAM` in the same file, 404 x 228. Never write inside it. `cam_mask` makes the rounded mask for ffmpeg.
- Film the clip in landscape, head and shoulders centred.
- Pictures over equations. One or two short sums, then draw what the numbers mean, such as 100 squares coloured in by hand.

Avoid: an icon on an empty screen, dark tech backgrounds, neon, stock icons or people, generated faces, gradient slides,
status bars.

## Rules

- **Show the word when it is spoken.** Every movement is tied to a spoken word.
- **Something useful changes every 2 to 4 seconds.** One main movement at a time. No movement just for decoration.
- **One idea per picture**, a few written words at most. The picture explains; the voice carries the sentence.
- **Build up, don't dump.** Start with blank paper and add pieces as they are named.
- **Colours keep their meaning** through the whole playlist (below).
- Real objects when they exist: a real coin, a real photo of a quantum computer with its credit and licence checked.
- Smallest text 52 px at 1920 x 1080, so it reads on a phone. Keep the bottom 80 px free of key text for subtitles and the player bar.
- Soft pen sound at most. No music under teaching unless requested.

## Quantum pictures

| Thing | Always drawn as |
|---|---|
| 0 | blue ink, right end of the flat line |
| 1 | orange ink, top of the upright line |
| The qubit's state | one thick navy arrow |
| Everything else | navy ink |
| Guide lines | grey, or dashed in the colour they measure |
| Circling, crossing out, cancelling | red ink |

Check these before rendering:

- The Hadamard gate is a **flip** across a mirror line at 22.5 degrees. Never animate it as a turn. Two turns would end at 1; two flips return to 0. Draw the mirror as a dashed line and the arrow's old position in grey.
- Never draw a qubit as two things glued together, or a spinning coin on its own as a qubit.
- The arrow snaps when measured. It never drifts.
- When plus and minus cancel, write both, then strike both out in red.
- The flat dial leaves out complex numbers. When a topic needs them, say so and draw something new.

## Steps

1. **Storyboard.** A table with script line, what is written, and which word starts it. Get it approved before drawing.
2. Copy this folder somewhere writable. `pip install cairocffi opencv-python-headless numpy`, and check that ffmpeg is there.
3. Get word times from the recorded audio (any speech-to-text with word timestamps). Before footage exists, use estimates and say so.
4. Write one Python file per drawing, modelled on `handwritten/sample.py`:
   - `P=Page()`, then `P.at(seconds)` before each thing, set to the moment it is spoken
   - `P.write(x,y,'0.6',60,c=BLUE)` writes text and returns where it ended. y is the line it sits on. Lowercase letters, digits and `. , ! ? = + - % > ( ) '` exist; `>` is an arrow. Add any new letter to `G` in `hand.py` as pen strokes.
   - `P.stroke(points,w=6,wob=5)` draws a line or curve. Repeat a point for a sharp corner. `wob` is how shaky it is.
   - `render(P,'name.mp4',bg=backgrounds.notebook_cam,still='name.png')` makes the video and a picture of the finished page
5. Look at the finished picture. Fix anything touching an edge, crossing a label or hard to read. Then check two or three moments midway.
6. Render the hardest part first and get it approved before the rest.
7. Handwriting slower than the voice? Raise `speed`, or write only the key part. Never let the pen fall behind the voice.

For the paper-cutout style: `python engine/make.py` inside `collage/` has setup, voice, still and render. Its `episodes/sample` shows how scenes are written. In that style 1 is yellow, plus is teal and minus is red.

## Editing the footage

- Cut silences, false starts and repeats. Keep small natural pauses, especially before a payoff.
- Show the drawing on the first word it belongs to, not after.
- Fix wrong words by asking for a retake of that one line. Never alter a face or voice to hide a mistake.
- Subtitles from the final audio, checked by hand for Hadamard, qubit and Born.

## Before handing over

- [ ] 1920 x 1080, H.264, yuv420p, sound around -14 LUFS
- [ ] No still picture longer than 4 seconds without a reason
- [ ] Every number on screen matches the narration
- [ ] Quantum checks above all pass
- [ ] Readable on a phone
- [ ] Looks written by a person, with no two identical letters
- [ ] Shorts are redrawn for 9:16, not cropped
