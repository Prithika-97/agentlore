# agentlore

A multi-agent system that makes one short vertical video a day about **agentic AI and space/Earth-observation data**,
explained simply, and publishes it to YouTube Shorts and Instagram Reels **after a human approves it**. A weekly
long-form video, recorded by the channel owner, gets the same research, packaging and approval workflow.

Everything runs on one Windows PC with free, local, open-source tools. The only paid service is the owner's existing
Claude Pro plan, which runs the agents through Claude Code.

> The project folder on the owner's PC is still `C:\Users\hi\social-agent` (renaming it would break the Python
> environments); the GitHub repo and the project are called **agentlore**.
>
> **Status:** Stages 1–2 done (engine and local voices; research layer with a 14-day calendar). Plan for the rest: [docs/PLAN.md](docs/PLAN.md).
> Changes per stage: [CHANGELOG.md](CHANGELOG.md).

## How it works

```mermaid
%%{init: {"flowchart": {"wrappingWidth": 260}}}%%
flowchart LR
  subgraph R["Research"]
    RS["Research agents<br/>topics + calendar"]
  end
  subgraph D["Daily loop"]
    DS["Daily Short<br/>write · check · render"]
  end
  subgraph W["Weekly loop"]
    WV["Weekly video<br/>brief · you record · edit"]
  end
  subgraph A["Approval"]
    AP{{"✅ YOUR APPROVAL<br/>on Telegram"}}
  end
  subgraph L["Publish & learn"]
    PU["Publish<br/>YouTube + Instagram"]
    AN["Analytics"]
  end
  RS --> DS
  RS --> WV
  DS --> AP
  WV --> AP
  AP -->|approve| PU
  AP -.->|changes| DS
  PU --> AN
  AN -.->|feedback| RS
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
  class RS research
  class DS daily
  class WV weekly
  class AP approval
  class PU,AN publish
```

Nothing is published without the owner's ✅ on Telegram; no reply means no post. The detailed agent diagram
is in [docs/PLAN.md](docs/PLAN.md#1-architecture).

| Part | What it is |
|---|---|
| `.claude/agents/` | The agents (Claude Code subagents): research, script, fact-check, design, production, publishing, analytics |
| `.claude/commands/` | Slash commands such as `/daily`, `/approve <date>`, `/reject <date> <reason>` (built in later stages) |
| `engine/` | The video engine: script → storyboard → voice → Whisper check → audio mix → Remotion → ffmpeg → 13 QC checks |
| `state/` | Content calendar, posted history, analytics, cost log (logs are not uploaded) |
| `drafts/`, `review/`, `weekly/` | Scripts and sources; videos waiting for approval; the weekly long-form workflow |

### Voice backends

Chosen with `TTS_BACKEND` in `engine/.env`. All three go through the same Whisper re-listen check and QC; the
narration is used exactly as the model delivers it (no speed, pause or EQ changes).

| `TTS_BACKEND` | Voice | Runs | Licence |
|---|---|---|---|
| `kokoro` (default) | Kokoro-82M, narrator `af_heart` | locally, CPU | Apache-2.0 |
| `chatterbox` | the owner's own voice, cloned from `my_voice.wav` (never uploaded); falls back to Kokoro if it fails | locally, CPU, own environment | MIT |
| `elevenlabs` | ElevenLabs voices (upstream engine's original backend) | cloud, needs an API key | commercial service |

Every video's `CREDITS.txt` names the voice. Cloned-voice videos are labelled as AI-generated when published.

Measured on the owner's PC (7.4 GB RAM, CPU only) with `py video.py tts-bench`, same 19 s line:

| Backend | Total | Model load | Speech | Speed | Peak RAM | Whisper |
|---|---|---|---|---|---|---|
| Kokoro `af_heart` | 36 s | 19 s | 16 s | 0.8× real time | 1.46 GB | 0 errors |
| Chatterbox (own voice) | 5 min 51 s | 60 s | 4 min 46 s | 15.6× real time | 3.46 GB | 0 errors |

A 60 s script therefore needs about 1 minute of voice time with Kokoro and about 17 minutes with Chatterbox.

## Setup on Windows

1. Install the tools (one time), in PowerShell:
   ```
   winget install --id Git.Git -e
   winget install --id Python.Python.3.12 -e
   winget install --id OpenJS.NodeJS.LTS -e
   winget install --id Gyan.FFmpeg -e
   winget install --id Microsoft.VCRedist.2015+.x64 -e     # PyTorch needs a recent Visual C++ runtime
   ```
   Close and reopen PowerShell afterwards.
2. Install the engine (Python environments, animation engine, speech models):
   ```
   cd engine
   setup.cmd                 # add:  py install.py --chatterbox   for the own-voice backend (about 2.5 GB more)
   py video.py doctor        # every required item should say OK
   py video.py selftest      # offline end-to-end check
   ```
3. Choose and test the voice:
   ```
   py video.py kokoro-voices test        # same line in 3 voices -> engine/output/voice-test/
   py video.py kokoro-voices use af_heart
   py video.py tts-bench                 # time + peak RAM of each local voice
   ```
4. Own voice (optional): put a clean 10–35 s recording at `my_voice.wav` (next to this README) and set
   `TTS_BACKEND=chatterbox` in `engine/.env`.

### Low-memory settings (7–8 GB RAM)

These lines in `engine/.env` keep a render inside 7 GB:

```
WHISPER_MODEL=small        # speech check model (default large-v3-turbo needs more RAM)
REMOTION_CONCURRENCY=1     # draw one frame at a time
```

The voice model is unloaded before Whisper and the render start (Chatterbox runs as its own short-lived process).
Never run two renders at once, and close heavy apps before a render. A 55 s video takes about 16 minutes on such a PC.

## Safety rules

- **Human approval gate:** nothing is published until the owner runs `/approve <date>`.
- **Secrets** live only in `engine/.env` and `secrets/` (both git-ignored). `.githooks/pre-commit` blocks keys, tokens,
  `.env` files, audio recordings and files over 50 MB; enable it once with `git config core.hooksPath .githooks`.
- **The owner's voice recording and raw weekly recordings never leave this PC.**
- Official APIs only (YouTube Data API v3, Instagram Graph API); no browser automation or scraping.
- No unverified claims, no misleading clickbait; every claim has a source in the description.

## Credits

- **Video engine:** [ANI-IN/short-video-maker](https://github.com/ANI-IN/short-video-maker) by ANI-IN, MIT licence,
  imported at commit `1dacc41` (2026-12-09). Its licence is kept in [engine/LICENSE](engine/LICENSE); its own
  third-party credits are in [engine/THIRD_PARTY.md](engine/THIRD_PARTY.md). Thank you, ANI-IN.
- **Kokoro-82M** by hexgrad: [huggingface.co/hexgrad/Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M), Apache-2.0.
  Text-to-phoneme: misaki (Apache-2.0), spaCy (MIT), eSpeak NG (GPL-3.0, used as a local tool).
- **Chatterbox** by Resemble AI: [github.com/resemble-ai/chatterbox](https://github.com/resemble-ai/chatterbox), MIT;
  outputs carry Resemble's PerTh watermark.
- **Whisper** by OpenAI (MIT), run with [faster-whisper](https://github.com/SYSTRAN/faster-whisper) by SYSTRAN (MIT).
- **Remotion** for animation: Remotion License, free (including commercial use) for individuals and for-profit
  organisations with up to 3 employees; a company licence is needed beyond that.
  **ffmpeg** (LGPL/GPL) for encoding, **explainroo** (MIT) for explainer styles.

## Licence: what is mine and what is from the original engine

| Part | Author | Licence |
|---|---|---|
| Everything outside `engine/` (agents, commands, docs, hooks, state formats) | Prithika Kumarasamy | MIT, [LICENSE](LICENSE) |
| New files inside `engine/`: `pipeline/kokoro_tts.py`, `kokoro_voices.py`, `chatterbox_tts.py`, `chatterbox_worker.py`, `tts_bench.py`, `requirements-kokoro.txt`, `requirements-chatterbox.txt` | Prithika Kumarasamy | MIT, [LICENSE](LICENSE) |
| Changes to existing engine files (voice backends, `doctor`, `selftest`, settings, docs); see `git log -- engine` | Prithika Kumarasamy | MIT, [LICENSE](LICENSE) |
| The rest of `engine/`: the video engine from [ANI-IN/short-video-maker](https://github.com/ANI-IN/short-video-maker) @ `1dacc41` | ANI-IN | MIT, [engine/LICENSE](engine/LICENSE) (kept unchanged) |

The first commit of this repository is the upstream engine minus 31 files that showed third-party company branding
(Dexity / Interview Kickstart); `git log -p` from there shows every change made here. Third-party tools and models
keep their own licences (see Credits).
