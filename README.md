# Motionio — Sample-1 Style Remotion + Google Colab GPU Pipeline

Programmatic vertical (`1080x1920 @ 30fps`) motion-graphics reels built in **Remotion** and rendered on **Google Colab GPU** with optional **Wan2GP** voiceover, sound effects, and media overrides synced via Google Drive.

## Workflow (5 Steps)

1. **Brainstorm the idea**: Define your scenes, kinetic captions, and spoken script in [narrationManifest.json](src/data/narrationManifest.json).
   - Included project: **"The \$0 Local AI Coding Agent (`OpenCode + Ollama`)"** — 12 Sample-1-style scenes (~46.5s baseline) contrasting \$200/mo cloud plans against a free local open-source stack.
2. **Build in Remotion**: Modular Sample-1 design primitives in `src/components/` (`GridBackground`, `Window3D`, `KineticCaption`, `StampBadge`, `AnimatedCursor`, `AudioWaveform`, `SceneShell`) and 12 scenes in `src/scenes/`.
3. **Run Remotion in Google Colab with GPU**: Push changes to GitHub, open [motionio_colab.ipynb](colab/motionio_colab.ipynb) on a Colab GPU runtime (`T4`, `L4`, or `A100`), and mount Google Drive (`/content/drive/MyDrive/Motionio/`).
   - Drop optional **Wan2GP** outputs (`voiceover.wav`/`.mp3`, `bgm.wav`/`.mp3`, `sfx_*.wav`, or clips) into `MyDrive/Motionio/assets/`.
   - If no `voiceover.*` override is present, `scripts/prepare_audio_and_sync.py` generates fast TTS (**Kokoro-82M** or **edge-tts** fallback) and runs **faster-whisper** word-level alignment to write `public/audio/timing.json`.
4. **Render**: Probes the Colab GPU (`angle-egl` / `vulkan` / `angle` / `swangle` fallback), renders with `--chrome-mode=chrome-for-testing --hardware-acceleration=if-possible`, and saves `out/local-agent-reel.mp4` back to `MyDrive/Motionio/renders/`.
5. **Preview**: Plays the rendered MP4 directly inline inside Colab and optionally launches interactive **Remotion Studio** over a zero-signup **Cloudflare Tunnel (`trycloudflare.com`)**.

## Quick Local Commands

```bash
# Generate default procedural SFX & subtle BGM loop
python scripts/generate_default_sfx.py

# Type-check all components & scenes
npm run typecheck

# List registered Remotion compositions
npm run compositions
```

## Adapting for Future Videos

1. Edit or duplicate [narrationManifest.json](src/data/narrationManifest.json) with your new 12-beat script and caption tokens (`normal`, `serifItalic`, `pillGreen`, `pillRed`, `pillDark`, `highlight`).
2. Update or swap scene components in `src/scenes/` and register them in `src/Video.tsx`.
3. Push to GitHub and re-run Cells 2–5 in [motionio_colab.ipynb](colab/motionio_colab.ipynb).
