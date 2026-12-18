# Motionio

[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/marcellitovt/Motionio/blob/main/colab/motionio_colab.ipynb)

Programmatic vertical (`1080x1920 @ 30fps`) kinetic UI motion-graphics reels built with **Remotion v4** and rendered on **Google Colab** (with optional **Wan2GP** voiceover, sound effects, and media overrides synced via Google Drive).

Includes **18 coded `1080x1920 @ 30fps` compositions** (1 B2B brand promo + 3 core reels + 10 bespoke Bahasa Indonesia myth-busters & daily tips + **4 `@ceritabima` Sample5-style 2D cartoon multi-voice stories**) plus five data-driven batch templates (`Sample1Template` through `Sample5Template`):
- **`TestrekPromoReel`** *(B2B SaaS kinetic UI promo for `https://testrek.id/`)* — *"Optimalkan Potensi. Hadirkan Inovasi."* (10-scene Cosmic Purple `#1A0033` ↔ Crisp White `#FFFFFF` showcase of Testrek Assessment, CustomAssess, Optima, Catalyst, HIMPSI standard, and enterprise client proof)
- **`@ceritabima` Animated Cartoon Series (`src/scenes/cartoon/`):**
  - `NgakunyaMagangReel` — *"Ngakunya Magang Servis Wi-Fi, Padahal..."* (~2m18s Episode 1)
  - `BimaRevisiDikitReel` — *"Revisi Dikit Aja (Klien Rp1,5 Juta vs Global)"* (~82s Episode 2)
  - `BimaKaosOblongReel` — *"Kaos Oblong di Acara Nikahan"* (~82s Episode 3)
  - `BimaCalonMertuaReel` — *"Dikira Pengangguran Sama Calon Mertua"* (~87s Episode 4)
  - Batch shortcuts: `"bima_new"` renders the 3 new Bima episodes (`BimaRevisiDikitReel`, `BimaKaosOblongReel`, `BimaCalonMertuaReel`), while `"all_bima"` renders all 4 cartoon episodes.
- **`Sample2AiReposReel`** *(Sample-2 neo-brutalist listicle)* — *"9 AI GitHub Repos That Replace $7,000+/yr of Paid Tools"* (`ComfyUI`, `Wan2GP`, `Kokoro-82M`, `OpenCode`, `Ollama`, `Open WebUI`, `Remotion`, `Faster-Whisper`, `n8n`)
- **`MotionioWorkflowReel`** *(Sample-1 teardown)* — *"Code Reels Instead of Keyframes"* (showcasing this exact Remotion + Kokoro + Whisper + Colab pipeline)
- **`LocalAgentReel`** *(Sample-1 teardown)* — *"The $0 Local AI Coding Agent (`OpenCode + Ollama`)"*
- **10 Bespoke Coded Bahasa Indonesia Reels (`src/scenes/id/`)**:
  - Myth-Busters: `MitosTutupAppReel`, `MitosMegapixelReel`, `MitosIncognitoReel`, `MitosKurangTidurReel`, `MitosSikatGigiReel`
  - Daily Tips: `TipsAturan202020Reel`, `TipsTidurCepatReel`, `TipsWifiLemotReel`, `TipsAturGaji503020Reel`, `TipsSsdPenuhReel`
  - Tip: set `BATCH_COMPOSITIONS = "all_id"` in Colab to batch-render all 15 Indonesian coded reels (`"all_coded"` renders all 18 coded compositions; `"bima_new"` renders the 3 new `@ceritabima` episodes).
- **Data-Driven Queue Templates** — Drive `Sample1Template` through `Sample5Template` directly from `queue/*.json` or `MyDrive/Motionio/queue/*.json` (supporting bilingual `en` / `id` voiceover & Whisper auto-routing)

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

### 2. Cell 1 Parameters Reference (`colab/motionio_colab.ipynb`)

| Parameter | Default / Options | What It Does |
| :--- | :--- | :--- |
| **`GITHUB_REPO_URL`** | `https://github.com/marcellitovt/Motionio.git` | HTTPS repo URL cloned into `/content/Motionio` in Cell 2 (or fetched/reset on re-runs). Uses `GITHUB_TOKEN` from Colab Secrets if present for private repos. |
| **`BRANCH`** | `main` | Git branch checked out and synced to `origin/<BRANCH>` in Cell 2. |
| **`RUN_MODE`** | `compositions_batch` *(default)* · `single` · `json_queue` · `all` | Controls single vs. batch execution (`single` renders `COMPOSITION_ID` only; `compositions_batch` renders `BATCH_COMPOSITIONS`; `json_queue` runs repo + Drive `.json` jobs; `all` combines both). |
| **`COMPOSITION_ID`** | 18 coded IDs (`TestrekPromoReel` · `NgakunyaMagangReel` · `BimaRevisiDikitReel` · `BimaKaosOblongReel` · `BimaCalonMertuaReel` · …) | Coded Remotion composition to render when `RUN_MODE = "single"`. Ignored in batch modes. |
| **`BATCH_COMPOSITIONS`** | `bima_new` *(default)* · `all_bima` · `all_id` · `all_coded` · comma list | Coded compositions rendered when `RUN_MODE` is `"compositions_batch"` or `"all"`. `bima_new` runs the 3 new `@ceritabima` reels; `all_bima` runs all 4 cartoon episodes; `all_id` runs all 15 Bahasa Indonesia coded reels; `all_coded` runs all 18 coded reels. |
| **`FORCE_RERENDER`** | `False` *(unchecked)* | Batch resume switch. When `False`, jobs whose `.mp4` already exists in `DRIVE_WORK_DIR/renders/` are skipped automatically; check (`True`) to re-render existing outputs. |
| **`DRIVE_WORK_DIR`** | `/content/drive/MyDrive/Motionio` | Root Google Drive folder mounted in Cell 1; auto-creates `assets/`, `queue/`, and `renders/`. |
| **`TTS_FALLBACK`** | `auto` · `kokoro` · `piper` · `edge` · `gtts` · `skip` | Voiceover engine when no Drive audio override exists. `auto` cascades `kokoro-onnx` ➔ `piper-tts` ➔ `edge-tts` ➔ `gTTS`; `skip` renders without voiceover using baseline scene durations. |
| **`VOICE_ID`** | `am_adam` | Voice preset forwarded to Kokoro (`am_adam`, etc.) or `edge-tts` (any voice ID containing `Neural`, e.g., `en-US-AndrewMultilingualNeural`). |
| **`CHROME_MODE`** | `headless-shell` · `chrome-for-testing` | Browser binary for Remotion. Keep `headless-shell` on Colab T4 to avoid headless Linux Viz `2x5` tile corruption. |
| **`GL_BACKEND`** | `default` · `swangle` · `angle-egl` · `vulkan` | Chromium GPU/GL backend. Keep `default` with `headless-shell`; Cell 4 probes non-default GL backends when using `chrome-for-testing`. |
| **`OUTPUT_FILENAME`** | `auto` | Output filename when `RUN_MODE = "single"` (`auto` or blank resolves to `<COMPOSITION_ID>.mp4`). Ignored in batch modes. |
| **`CONCURRENCY`** | `2` | Maximum Remotion render tabs; Cell 4 clamps this to `os.cpu_count()` (`2` cores on standard T4 VMs). |
| **`AUTO_DISCONNECT`** | `True` *(checked)* | When `True`, Cell 6 polls until all active Remotion/FFmpeg/Studio processes exit cleanly, waits `IDLE_GRACE_SECONDS`, and calls `google.colab.runtime.unassign()` so idle GPUs don't burn compute units. |
| **`IDLE_GRACE_SECONDS`** | `20` | Grace window (seconds) after all processes finish before Cell 6 disconnects the runtime (lets you view Cell 5A output or click Stop to stay connected). |

### 3. Automatic Voiceover & Whisper Sync
If no `voiceover.*` override exists in Drive, [`scripts/prepare_audio_and_sync.py`](scripts/prepare_audio_and_sync.py) cascades across Python 3.13-compatible TTS engines (`--tts-engine auto`):

1. **`kokoro-onnx`** (`Kokoro-82M`, `am_adam` default voice)
2. **`piper-tts`** (`en_US-ryan-medium`)
3. **`edge-tts`** (`en-US-AndrewMultilingualNeural`)
4. **`gTTS`** (`1.18x` tempo fallback)

It then resamples the generated track to 16 kHz PCM via `ffmpeg` (bypassing PyAV `av.open` version mismatches on Colab) and extracts word timestamps with `faster-whisper` into `public/audio/timing.json`.

### 4. Why `headless-shell` + `--disable-shared-memory-capture`
On headless Linux containers (like Colab T4 VMs), `--chrome-mode=chrome-for-testing` (`--headless=new`) can exhibit Viz compositor tile repetition (`2x5` strips) when rendering CSS `perspective(...)` transforms. Using `headless-shell` with `--disable-shared-memory-capture`, `--hardware-acceleration=if-possible`, and concurrency clamped to `os.cpu_count()` (`2` on T4) eliminates frame corruption and renders ~1,650 frames (`1080x1920 @ 30fps`) in roughly 8 minutes.

> **Private GitHub repos:** Add a `GITHUB_TOKEN` Personal Access Token under Colab's **Secrets** sidebar and enable **Notebook access** before running Cell 2.

---

## Multi-Content Batch Queue

Instead of running one reel at a time, set `RUN_MODE` in Cell 1 of [`colab/motionio_colab.ipynb`](colab/motionio_colab.ipynb):

- **`single`** — Fast 1-video mode using `COMPOSITION_ID` (exact legacy behavior).
- **`compositions_batch`** — Batch-renders every comma-separated composition in `BATCH_COMPOSITIONS`.
- **`json_queue`** — Discovers enabled `.json` jobs from repo `queue/` + Drive `MyDrive/Motionio/queue/` and renders them using `Sample2Template`, `Sample1Template`, `Sample3Template`, or `Sample4Template` without new `.tsx`.
- **`all`** — Combines `BATCH_COMPOSITIONS` and `json_queue` into one unattended Colab run.

Key batch guarantees:
1. **Bundle once, render all**: Cell 4 bundles webpack a single time (`npx remotion bundle --out-dir .remotion/bundle`) and iterates over each pending `.mp4` sequentially.
2. **Per-job timing & Drive reports**: Tracks `audioSyncSec`, `bundleSec`, `renderSec`, and `totalJobSec` per job (printed live and saved to `.remotion/queue_report.json` + `MyDrive/Motionio/renders/queue_report.json`, or `last_single_report.json` in single mode).
3. **Resume-safe skipping**: Existing MP4s in `MyDrive/Motionio/renders/` are marked `SKIPPED` unless `FORCE_RERENDER = True`.
4. **Fault isolation, preview & auto-disconnect**: Single-job failures are logged without halting the queue, Cell 5A provides an interactive MP4 dropdown preview, and Cell 6 waits until zero active processes remain before automatically disconnecting the Colab runtime when `AUTO_DISCONNECT = True`.

Run the queue pre-sync locally with:

```bash
python scripts/prepare_queue.py --mode json_queue --include-disabled --tts-engine skip --skip-whisper
```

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
