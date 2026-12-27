---
name: agentlore-collage-video
description: Make an agentlore episode in the approved paper-cutout format (drawn girl teacher, block mascot, farmer). Use for any new Agentic Bytes or Tech with Prithi Short, or to change M2·E2 or M2·E3.
---

# agentlore collage video

The approved format for agentlore Shorts. Keep the look the same in every episode and change only the story.
`episodes/m2e2` and `episodes/m2e3` are the finished references. Read one before writing a new one.

## Locked look

- 1080 x 1920, 45 to 58 seconds, characters drawn at 12 frames a second for the paper feel
- **Girl:** teacher and narrator. No earrings, no chain. **Block mascot:** plays the AI model. **Farmer:** module 2 only; other modules need their own person from that field
- Fonts: Bricolage Grotesque for text, Yellowtail for key words, Noto Sans Tamil for Tamil
- Colours: red `#e4412b`, blue `#2f7fd1`, teal `#23a094`, yellow `#ffc21a`, navy `#14213d`, paper `#fffdf6`
- White sticker outline and soft shadow on every cutout, patterned background, a new scene every 4 to 9 seconds
- Captions top centre, 2 to 5 words at a time. Girl navy, mascot teal, farmer blue, key words red
- One quiet sound per move. No music
- Last card: `@agentic.bytes`

## Story shape

1. A real question from a person in that field (first 3 seconds)
2. The surprise or the wrong assumption
3. The idea, in signposted steps ("Step one...")
4. The common mistake, stated in full and acted out by the mascot
5. The fix
6. "Remember..." with a one-sentence takeaway
7. "Follow for episode N, where..."

Write like a classroom teacher: complete sentences, simple words, about 130 words. The mascot gets one or two short, funny lines.

## Steps

1. **Read the episode's content first.** The missions, code and wording are in github.com/Prithika-97/agentlore-examples: `m<N>-*/README.md`, `EPISODES.md` and the code. Take labels and numbers from there. Say so when an example is invented or the video shows something the code doesn't do.
2. Copy `episodes/_new` to `episodes/m<N>e<N>` and write `lines.json`: `[id, speaker, text]`. Speakers: `g` girl, `m` mascot, `f` farmer, `t` mascot in another language. For `f` and `t`, the text is the English caption and a recording must be in `recorded/<id>.wav`.
3. `python engine/make.py setup` once per computer. Then `python engine/make.py voice episodes/<id>`. Fix any line it flags.
4. Write `scenes.js`. Tie every movement to a word: `at('g3','never')` gives the second that word is spoken.
5. `python engine/make.py still episodes/<id> 2 8 15 ...` with one time per scene, near its end. **Look at the picture** and fix it before rendering.
6. `python engine/make.py render episodes/<id>`. It takes several minutes, so run it in the background if the shell has a time limit. It never overwrites an earlier version.
7. Look at every frame of `sheet.jpg`, then hand over the video with the text below.

## Voice

She wants her own voice for the girl. If she has recordings or her cloned voice, save each line as `recorded/<id>.wav` and rerun `voice`; the timings follow. Otherwise the free Kokoro voices are used: tell her so. For Tamil, AI4Bharat Indic-TTS (MIT) worked. Ask her to check any Tamil.

## Drawing helpers (engine/engine.js)

| call | draws |
|---|---|
| `GG(x,y,size,t,{arm,brow,m})` | girl; y is her neck; `m`: happy, wow, side |
| `M(x,y,size,t,{ra,la,lx,ly})` | mascot; y is the ground; arm angles and eye direction |
| `farmer(x,y,size,{m,tilt,arm,v})` | farmer; y is his neck |
| `S(x,y,rotate,size,shape)` | puts the sticker outline and shadow on any shape |
| `box('R')` | tool box: R rain, S soil, P price, M mic, V speaker, X grey |
| `bub(w,h,inside)`, `tag(w,h,inside,colour)`, `tx(x,y,size,text)` | speech bubble, card, text |
| `pop(t,start)`, `zap(t,start,x,y)`, `burst(t,x,y,r,colour)`, `rain(t)`, `wave(...)` | pop-in, impact lines, starburst, rain, sound wave |
| `BG('url(#str)')`, `ground(colour)` | backgrounds: `str` blue stripes, `chk` yellow, `chkb` blue checks, `strt` teal stripes, `strr` red stripes |

Backgrounds: red stripes for the mistake, yellow for the fix.

## Things that went wrong before

- Text wider than its card, most often Tamil. Keep it at 42 to 52 px
- A head or the handle covering a label
- Single-word captions left over. Break captions at natural phrases
- Something appearing on the wrong "three": use `at('g4','Three',1)` for the second time a word is said
- Text must stay between 285 and 1635 px from the top

## Hand over with

- Instagram caption: hook line, the story in short lines, a question to answer, next episode, 5 hashtags. No "link in bio" or code link line
- YouTube title and description. No GitHub link and no "free code"; point viewers to Instagram @agentic.bytes
- What to check: voice, Tamil, anything that differs from the repo

Never commit recordings or videos to the public repo.
