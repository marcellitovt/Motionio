# Motionio Unified Batch Queue (`queue/`)

Drop `.json` job definitions here (or in Google Drive at `MyDrive/Motionio/queue/*.json`) to batch-render videos without writing new `.tsx` compositions.

## Discovery & Precedence Rules

1. **Drive overrides repo**: Any `<jobId>.json` in `MyDrive/Motionio/queue/` overrides a repo `queue/<jobId>.json` with the same filename stem.
2. **Opt-in toggle (`"enabled"`)**: Jobs default to enabled (`true` if omitted). Starter examples set `"enabled": false` so they are skipped unless you flip `"enabled": true` or pass `--include-disabled` / `--only <jobId>`.
3. **Resume-safe skipping**: If `MyDrive/Motionio/renders/<outputFilename>` already exists, `prepare_queue.py` marks the job `SKIPPED` unless `FORCE_RERENDER = True` (`--force-rerender`).
4. **Per-job Wan2GP overrides**: Place custom `voiceover.wav` / `bgm.wav` / `sfx_*.wav` / media files in `MyDrive/Motionio/assets/<jobId>/` (falling back to `MyDrive/Motionio/assets/`).
5. **Bilingual voiceover & Whisper**: Optional `"language": "id"` + `"voice": "id-ID-ArdiNeural"` (or `"id-ID-GadisNeural"`) routes that job cleanly through Edge-TTS + multilingual Whisper (`base`) automatically—even when mixed in the same queue as English Kokoro reels.

## Supported Templates

- `"template": "sample2-listicle"` -> renders on `Sample2Template` (`src/data/queueTypes.ts`: `Sample2JobDataSchema`)
  - Enabled jobs: [01_ai_coding_agents.json](./01_ai_coding_agents.json), [08_id_aplikasi_gratis_harian.json](./08_id_aplikasi_gratis_harian.json) (`id`)
  - Starter example (`"enabled": false`): [example_sample2_selfhosted.json](./example_sample2_selfhosted.json)
- `"template": "sample1-story"` -> renders on `Sample1Template` (`src/data/queueTypes.ts`: `Sample1JobDataSchema`)
  - Starter example (`"enabled": false`): [example_sample1_n8n.json](./example_sample1_n8n.json)
  - Supported `block.kind` layouts: `converter`, `stat-grid`, `code-card`, `node-diagram`, `clock-reveal`, `cost-flip`, `two-commands`, `github-outro`.
- `"template": "sample3-hud"` -> renders on `Sample3Template` (`src/data/queueTypes.ts`: `Sample3HudDataSchema`)
  - Enabled jobs: [02_local_ai_video_hud.json](./02_local_ai_video_hud.json), [07_id_tips_setting_hp.json](./07_id_tips_setting_hp.json) (`id`)
  - Supported `block.kind` layouts: `hero-route`, `meter-segments`, `node-trace`, `radar-card`, `split-loadout`, `cta-outro`.
- `"template": "sample4-blueprint"` -> renders on `Sample4Template` (`src/data/queueTypes.ts`: `Sample4BlueprintDataSchema`)
  - Enabled jobs: [03_dev_sprint_workflows.json](./03_dev_sprint_workflows.json), [06_id_tips_fokus_pagi.json](./06_id_tips_fokus_pagi.json) (`id`)
  - Supported `block.kind` layouts: `checklist-hook`, `interval-sprint`, `checklist-outro`.
- `"template": "sample5-mythbuster"` -> renders on `Sample5Template` (`src/data/queueTypes.ts`: `Sample5MythDataSchema`)
  - Enabled jobs: [04_id_mitos_cas_hp.json](./04_id_mitos_cas_hp.json) (`id`), [05_id_mitos_minum_kopi.json](./05_id_mitos_minum_kopi.json) (`id`)
  - Supported `block.kind` layouts: `myth-hook`, `myth-verdict`, `fact-evidence`, `daily-rule-cta`.
