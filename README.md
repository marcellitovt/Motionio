# Motionio

[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/marcellitovt/Motionio/blob/main/colab/motionio_colab.ipynb)

Programmatic vertical (`1080x1920 @ 30fps`) kinetic UI motion-graphics reels built with **Remotion v4** and rendered on **Google Colab** (with optional **Wan2GP** voiceover, sound effects, and media overrides synced via Google Drive).

Includes three coded `1080x1920 @ 30fps` reels plus two data-driven batch templates (`Sample2Template` and `Sample1Template`):
- **`Sample2AiReposReel`** *(Sample-2 neo-brutalist listicle)* — *"9 AI GitHub Repos That Replace $7,000+/yr of Paid Tools"* (`ComfyUI`, `Wan2GP`, `Kokoro-82M`, `OpenCode`, `Ollama`, `Open WebUI`, `Remotion`, `Faster-Whisper`, `n8n`)
- **`MotionioWorkflowReel`** *(Sample-1 teardown)* — *"Code Reels Instead of Keyframes"* (showcasing this exact Remotion + Kokoro + Whisper + Colab pipeline)
- **`LocalAgentReel`** *(Sample-1 teardown)* — *"The $0 Local AI Coding Agent (`OpenCode + Ollama`)"*
- **`Sample2Template` / `Sample1Template`** — Parameterized Remotion templates driven directly by `queue/*.json` or Google Drive `MyDrive/Motionio/queue/*.json` (no new `.tsx` required)

---

## Workflow (5 Steps)

1. **Brainstorm the idea**: Define your scenes, caption tokens, SFX cues, and narration script in [`src/data/manifests/`](src/data/manifests).
2. **Build in Remotion**: Compose scenes from the reusable motion-graphics primitives in [`src/components/`](src/components) and register them in [`src/Video.tsx`](src/Video.tsx) and [`src/Root.tsx`](src/Root.tsx).
3. **Run in Google Colab with GPU**: Open [`colab/motionio_colab.ipynb`](colab/motionio_colab.ipynb) on a Colab GPU runtime (`T4`, `L4`, or `A100`), select `COMPOSITION_ID`, mount Google Drive, and sync your repo from GitHub.
   - Optionally drop **Wan2GP** outputs into Google Drive (`MyDrive/Motionio/assets/` or `assets/<COMPOSITION_ID>/`) to override the voiceover, BGM, SFX, or custom media.
   - Otherwise, [`scripts/prepare_audio_and_sync.py`](scripts/prepare_audio_and_sync.py) synthesizes speech automatically and runs `faster-whisper` alignment to generate `public/audio/<COMPOSITION_ID>/timing.json`.
4. **Render**: Uses `headless-shell` + `--disable-shared-memory-capture` + `--hardware-acceleration=if-possible` (NVENC GPU encoding) and copies the finished MP4 straight into `MyDrive/Motionio/renders/`.
5. **Preview**: Plays the rendered `.mp4` directly inline in Colab (`Cell 5A`), with an optional one-click **Remotion Studio** Cloudflare Tunnel (`Cell 5B`, `*.trycloudflare.com`) for interactive frame scrubbing.

---

## Repository Structure

```text
Motionio/
├── colab/
│   └── motionio_colab.ipynb          # 7-cell Colab GPU single & batch render notebook
├── queue/
│   ├── README.md                     # Batch queue schema & precedence guide
│   ├── example_sample1_n8n.json      # Starter Sample1Template data-only job
│   └── example_sample2_selfhosted.json # Starter Sample2Template data-only job
├── public/
│   ├── assets/                                  # Custom Wan2GP images/clips copied at render time
│   └── audio/
│       ├── bgm_default.wav                      # Procedural 124 BPM electronic loop
│       ├── sfx_*.wav                            # Procedural UI SFX
│       ├── MotionioWorkflowReel/timing.json     # Per-composition Whisper timing manifest
│       ├── Sample2AiReposReel/timing.json
│       └── LocalAgentReel/timing.json
├── scripts/
│   ├── generate_default_sfx.py                  # Generates procedural WAV SFX & BGM loop
│   ├── prepare_audio_and_sync.py                # Drive override ingestion, TTS fallback & Whisper sync
│   ├── prepare_queue.py                         # Unified queue discovery, skip check & audio pre-sync
│   └── run_queue_render.py                      # Single-bundle sequential batch renderer & report
├── src/
│   ├── components/                              # Reusable Sample-1 & Sample-2 UI primitives
│   ├── data/
│   │   ├── manifests/                           # Per-composition narration & caption JSONs
│   │   ├── queueTypes.ts                        # Zod schemas for Sample1Template & Sample2Template
│   │   ├── templateDefaults.ts                  # Studio fallback props for queue templates
│   │   ├── scriptLoader.ts                      # Dynamic multi-composition timing resolver
│   │   └── types.ts                             # Zod schemas & TypeScript types
│   ├── scenes/                                  # Scene implementations & templates/
│   ├── theme/fonts.ts
│   ├── Root.tsx                                 # 5-composition registry
│   ├── Video.tsx                                # Shared TimelineVideo & template wrappers
│   └── index.ts
├── remotion.config.ts                # Colab/Linux headless-shell & shared-memory config
├── package.json
└── tsconfig.json
```

---

## Google Colab & Wan2GP Setup

### 1. Google Drive Folder Layout
Cell 1 mounts Google Drive and creates two folders under `DRIVE_WORK_DIR` (`/content/drive/MyDrive/Motionio` by default):

- **`MyDrive/Motionio/assets/`** — Optional overrides (such as exports from a Wan2GP Colab session):
  - `voiceover.wav` / `.mp3` (also matches `vo.*` or `narration.*`) — replaces built-in TTS and auto-aligns all scene durations + captions via `faster-whisper`.
  - `bgm.wav` / `.mp3` (also matches `music.*` or `soundtrack.*`) — replaces `bgm_default.wav`.
  - `sfx_whoosh.wav`, `sfx_pop.wav`, `sfx_click.wav`, `sfx_stamp.wav`, `sfx_type.wav`, `sfx_chime.wav` — overrides individual UI sound effects.
  - `.png`, `.jpg`, `.webp`, `.mp4`, `.webm` — copied into `public/assets/` for custom media embeds.
- **`MyDrive/Motionio/renders/`** — Receives exported `.mp4` renders (and triggers automatic skip/resume when files already exist unless `FORCE_RERENDER = True`).
- **`MyDrive/Motionio/queue/`** — Drop `.json` job files here (`"template": "sample2-listicle"` or `"sample1-story"`) to queue data-only reels or override same-stem files from repo [`queue/`](queue).

> **Per-job overrides:** Files inside `MyDrive/Motionio/assets/<jobId>/` override shared `MyDrive/Motionio/assets/` for that queued video.

---

## Multi-Content Batch Queue

Instead of running one reel at a time, set `RUN_MODE` in Cell 1 of [`colab/motionio_colab.ipynb`](colab/motionio_colab.ipynb):

- **`single`** — Fast 1-video mode using `COMPOSITION_ID` (exact legacy behavior).
- **`compositions_batch`** — Batch-renders every comma-separated composition in `BATCH_COMPOSITIONS`.
- **`json_queue`** — Discovers enabled `.json` jobs from repo `queue/` + Drive `MyDrive/Motionio/queue/` and renders them using `Sample2Template` / `Sample1Template` without new `.tsx`.
- **`all`** — Combines `BATCH_COMPOSITIONS` and `json_queue` into one unattended Colab run.

Key batch guarantees:
1. **Bundle once, render all**: Cell 4 bundles webpack a single time (`npx remotion bundle --out-dir .remotion/bundle`) and iterates over each pending `.mp4` sequentially.
2. **Resume-safe skipping**: Existing MP4s in `MyDrive/Motionio/renders/` are marked `SKIPPED` unless `FORCE_RERENDER = True`.
3. **Fault isolation & preview selector**: Single-job failures are logged into `.remotion/queue_report.json` without halting the rest of the queue, and Cell 5A renders a Pass/Skip/Fail table plus an interactive MP4 dropdown preview.

Run the queue pre-sync locally with:

```bash
python scripts/prepare_queue.py --mode json_queue --include-disabled --tts-engine skip --skip-whisper
```

### 2. Automatic Voiceover & Whisper Sync
If no `voiceover.*` override exists in Drive, [`scripts/prepare_audio_and_sync.py`](scripts/prepare_audio_and_sync.py) cascades across Python 3.13-compatible TTS engines (`--tts-engine auto`):

1. **`kokoro-onnx`** (`Kokoro-82M`, `am_adam` default voice)
2. **`piper-tts`** (`en_US-ryan-medium`)
3. **`edge-tts`** (`en-US-AndrewMultilingualNeural`)
4. **`gTTS`** (`1.18x` tempo fallback)

It then resamples the generated track to 16 kHz PCM via `ffmpeg` (bypassing PyAV `av.open` version mismatches on Colab) and extracts word timestamps with `faster-whisper` into `public/audio/timing.json`.

### 3. Why `headless-shell` + `--disable-shared-memory-capture`
On headless Linux containers (like Colab T4 VMs), `--chrome-mode=chrome-for-testing` (`--headless=new`) can exhibit Viz compositor tile repetition (`2x5` strips) when rendering CSS `perspective(...)` transforms. Using `headless-shell` with `--disable-shared-memory-capture`, `--hardware-acceleration=if-possible`, and concurrency clamped to `os.cpu_count()` (`2` on T4) eliminates frame corruption and renders ~1,650 frames (`1080x1920 @ 30fps`) in roughly 8 minutes.

> **Private GitHub repos:** Add a `GITHUB_TOKEN` Personal Access Token under Colab's **Secrets** sidebar and enable **Notebook access** before running Cell 2.

---

## Local Development & Verification

```bash
# Install Node dependencies
npm install

# Regenerate default procedural SFX and BGM loop
npm run sfx

# Type-check all components, scenes, and schemas
npm run typecheck

# Bundle and verify registered compositions & frame duration
npm run compositions
```

---

## Creating Another Video

1. Create `src/data/manifests/<NewReel>.json` (and generate its baseline timing with `python scripts/prepare_audio_and_sync.py --composition <NewReel> --tts-engine skip --skip-whisper`).
2. Add scene components in `src/scenes/<slug>/` and register the new composition in [`src/data/scriptLoader.ts`](src/data/scriptLoader.ts), [`src/Video.tsx`](src/Video.tsx), and [`src/Root.tsx`](src/Root.tsx).
3. Run `npm run typecheck` and `npm run compositions`, push to GitHub, select your new `COMPOSITION_ID` in [`colab/motionio_colab.ipynb`](colab/motionio_colab.ipynb), and run **Cells 1 → 5A**.
