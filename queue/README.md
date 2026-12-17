# Motionio Unified Batch Queue (`queue/`)

Drop `.json` job definitions here (or in Google Drive at `MyDrive/Motionio/queue/*.json`) to batch-render videos without writing new `.tsx` compositions.

## Discovery & Precedence Rules

1. **Drive overrides repo**: Any `<jobId>.json` in `MyDrive/Motionio/queue/` overrides a repo `queue/<jobId>.json` with the same filename stem.
2. **Opt-in toggle (`"enabled"`)**: Jobs default to enabled (`true` if omitted). Starter examples set `"enabled": false` so they are skipped unless you flip `"enabled": true` or pass `--include-disabled` / `--only <jobId>`.
3. **Resume-safe skipping**: If `MyDrive/Motionio/renders/<outputFilename>` already exists, `prepare_queue.py` marks the job `SKIPPED` unless `FORCE_RERENDER = True` (`--force-rerender`).
4. **Per-job Wan2GP overrides**: Place custom `voiceover.wav` / `bgm.wav` / `sfx_*.wav` / media files in `MyDrive/Motionio/assets/<jobId>/` (falling back to `MyDrive/Motionio/assets/`).

## Supported Templates

- `"template": "sample2-listicle"` -> renders on `Sample2Template` (`src/data/queueTypes.ts`: `Sample2JobDataSchema`)
  - Enabled queue job: [01_ai_coding_agents.json](./01_ai_coding_agents.json) (*5 Open-Source AI Coding Agents*)
  - Starter example (`"enabled": false`): [example_sample2_selfhosted.json](./example_sample2_selfhosted.json)
- `"template": "sample1-story"` -> renders on `Sample1Template` (`src/data/queueTypes.ts`: `Sample1JobDataSchema`)
  - Starter example (`"enabled": false`): [example_sample1_n8n.json](./example_sample1_n8n.json)
  - Supported `block.kind` layouts: `converter`, `stat-grid`, `code-card`, `node-diagram`, `clock-reveal`, `cost-flip`, `two-commands`, `github-outro`.
- `"template": "sample3-hud"` -> renders on `Sample3Template` (`src/data/queueTypes.ts`: `Sample3HudDataSchema`)
  - Enabled queue job: [02_local_ai_video_hud.json](./02_local_ai_video_hud.json) (*Colab T4 AI Video Guide — Dark Tactical HUD*)
  - Supported `block.kind` layouts: `hero-route`, `meter-segments`, `node-trace`, `radar-card`, `split-loadout`, `cta-outro`.
- `"template": "sample4-blueprint"` -> renders on `Sample4Template` (`src/data/queueTypes.ts`: `Sample4BlueprintDataSchema`)
  - Enabled queue job: [03_dev_sprint_workflows.json](./03_dev_sprint_workflows.json) (*5 AI Coding Workflows — Blueprint Stick-Runner*)
  - Supported `block.kind` layouts: `checklist-hook`, `interval-sprint`, `checklist-outro`.
