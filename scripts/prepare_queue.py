"""Discover coded compositions & data-only JSON queue jobs, enforce resume-safe
skipping against Drive renders, prepare audio/Whisper timings per job, and emit
.remotion/queue_plan.json + .remotion/queue_props/<jobId>.json.
"""

from __future__ import annotations

import argparse
import json
import os
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MANIFESTS_DIR = ROOT / "src" / "data" / "manifests"
QUEUE_DIR = ROOT / "queue"
PUBLIC_AUDIO = ROOT / "public" / "audio"
REMOTION_DIR = ROOT / ".remotion"
QUEUE_MANIFESTS_DIR = REMOTION_DIR / "queue_manifests"
QUEUE_PROPS_DIR = REMOTION_DIR / "queue_props"
PLAN_PATH = REMOTION_DIR / "queue_plan.json"


def build_sample2_manifest_and_data(job: dict, job_id: str) -> tuple[dict, dict]:
    hook_raw = dict(job["hook"])
    items_raw = [dict(item) for item in job["items"]]
    outro_raw = dict(job["outro"])

    if "scenes" in job and isinstance(job["scenes"], list) and len(job["scenes"]) > 0:
        scenes = job["scenes"]
    else:
        hook_text = hook_raw.pop(
            "spokenText",
            f"{hook_raw.get('badgeNumber', '')} {' '.join(hook_raw.get('highlightedLines', []))} {hook_raw.get('plainMidLine', '')} {hook_raw.get('highlightedMetric', '')} {hook_raw.get('plainEndLine', '')}.",
        )
        hook_dur = float(hook_raw.pop("defaultDurationSec", 4.2))
        scenes = [
            {
                "id": "01-hook",
                "theme": "cream",
                "defaultDurationSec": hook_dur,
                "spokenText": hook_text,
                "captionGroups": [],
                "sfx": [
                    {"type": "whoosh", "atProgress": 0.06},
                    {"type": "pop", "atProgress": 0.42},
                ],
            }
        ]
        for item in items_raw:
            item_dur = float(item.pop("defaultDurationSec", 4.2))
            item_text = item.pop(
                "spokenText",
                f"Number {item['index']}: {item['ossName']} replaces {item['paidName']}. {item['tagline']}.",
            )
            scenes.append(
                {
                    "id": item["sceneId"],
                    "theme": "cream",
                    "defaultDurationSec": item_dur,
                    "spokenText": item_text,
                    "captionGroups": [],
                    "sfx": [
                        {"type": "whoosh", "atProgress": 0.05},
                        {"type": "stamp", "atProgress": 0.22},
                        {"type": "click", "atProgress": 0.6},
                    ],
                }
            )
        outro_dur = float(outro_raw.pop("defaultDurationSec", 3.8))
        outro_text = outro_raw.pop(
            "spokenText",
            f"{outro_raw.get('bannerText', 'Save this list')}. {outro_raw.get('headerTitle', 'Save and star on GitHub')}.",
        )
        scenes.append(
            {
                "id": "99-outro",
                "theme": "cream",
                "defaultDurationSec": outro_dur,
                "spokenText": outro_text,
                "captionGroups": [],
                "sfx": [
                    {"type": "whoosh", "atProgress": 0.05},
                    {"type": "chime", "atProgress": 0.35},
                ],
            }
        )

    # Ensure optional duration/spokenText keys don't remain duplicated if scenes were supplied
    hook_raw.pop("defaultDurationSec", None)
    hook_raw.pop("spokenText", None)
    for item in items_raw:
        item.pop("defaultDurationSec", None)
        item.pop("spokenText", None)
    outro_raw.pop("defaultDurationSec", None)
    outro_raw.pop("spokenText", None)

    manifest = {
        "title": job.get("title", job_id),
        "fps": int(job.get("fps", 30)),
        "width": int(job.get("width", 1080)),
        "height": int(job.get("height", 1920)),
        "scenes": scenes,
    }
    sample2_data = {
        "template": "sample2-listicle",
        "id": job_id,
        "accentColor": job.get("accentColor", "#ff4f28"),
        "bgmVolume": float(job.get("bgmVolume", 0.14)),
        "hook": hook_raw,
        "items": items_raw,
        "outro": outro_raw,
    }
    return manifest, sample2_data


TEMPLATE_COMPOSITIONS: dict[str, str] = {
    "sample2-listicle": "Sample2Template",
    "sample1-story": "Sample1Template",
    "sample3-hud": "Sample3Template",
    "sample4-blueprint": "Sample4Template",
    "sample5-mythbuster": "Sample5Template",
}


def extract_scenes_and_blocks(job: dict, job_id: str) -> tuple[dict, dict]:
    manifest_scenes: list[dict] = []
    blocks: dict[str, dict] = {}
    for sc in job["scenes"]:
        manifest_scenes.append({k: v for k, v in sc.items() if k != "block"})
        if "block" in sc:
            blocks[sc["id"]] = sc["block"]

    manifest = {
        "title": job.get("title", job_id),
        "fps": int(job.get("fps", 30)),
        "width": int(job.get("width", 1080)),
        "height": int(job.get("height", 1920)),
        "scenes": manifest_scenes,
    }
    return manifest, blocks


def build_template_payload(template: str, job: dict, job_id: str) -> tuple[dict, dict]:
    if template == "sample2-listicle":
        manifest, sample2_data = build_sample2_manifest_and_data(job, job_id)
        return manifest, {"sample2Data": sample2_data}

    manifest, blocks = extract_scenes_and_blocks(job, job_id)
    if template == "sample1-story":
        return manifest, {"sample1Blocks": blocks}
    if template == "sample3-hud":
        return manifest, {
            "sample3Data": {
                "badgeTag": job.get("badgeTag", "GUIDE"),
                "brandTitle": job.get("brandTitle", "MOTIONIO TACTICAL GUIDE"),
                "accentColor": job.get("accentColor", "#b8ff28"),
                "blocks": blocks,
            }
        }
    if template == "sample4-blueprint":
        return manifest, {
            "sample4Data": {
                "shirtColor": job.get("shirtColor", "#ef4444"),
                "blocks": blocks,
            }
        }
    if template == "sample5-mythbuster":
        return manifest, {
            "sample5Data": {
                "badgeTag": job.get("badgeTag", "CEK FAKTA"),
                "headerRight": job.get("headerRight", "EDISI HARIAN"),
                "accentColor": job.get("accentColor", "#dc2626"),
                "blocks": blocks,
            }
        }
    raise ValueError(f"Unsupported template: {template}")


def collect_json_jobs(drive_queue_dir: Path | None) -> list[tuple[str, Path, str, dict]]:
    """Load repo queue/*.json and override with Drive queue/*.json matching stem."""
    by_stem: dict[str, tuple[Path, str, dict]] = {}

    if QUEUE_DIR.exists():
        for path in sorted(QUEUE_DIR.glob("*.json")):
            data = json.loads(path.read_text(encoding="utf-8"))
            by_stem[path.stem] = (path, "repo", data)

    if drive_queue_dir and drive_queue_dir.exists():
        for path in sorted(drive_queue_dir.glob("*.json")):
            data = json.loads(path.read_text(encoding="utf-8"))
            by_stem[path.stem] = (path, "drive", data)

    jobs: list[tuple[str, Path, str, dict]] = []
    for stem, (path, origin, data) in by_stem.items():
        job_id = str(data.get("id") or stem).strip()
        jobs.append((job_id, path, origin, data))
    return jobs


def stream_sync(cmd: list[str]) -> None:
    proc = subprocess.Popen(
        cmd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, cwd=str(ROOT)
    )
    assert proc.stdout is not None
    for line in proc.stdout:
        print(line, end="")
    rc = proc.wait()
    if rc != 0:
        raise RuntimeError(f"Audio sync exited with code {rc}: {' '.join(cmd)}")


BIMA_NEW_COMPOSITIONS: list[str] = [
    "BimaRevisiDikitReel",
    "BimaKaosOblongReel",
    "BimaCalonMertuaReel",
]

ALL_BIMA_COMPOSITIONS: list[str] = [
    "NgakunyaMagangReel",
    *BIMA_NEW_COMPOSITIONS,
]

ALL_ID_COMPOSITIONS: list[str] = [
    "MitosTutupAppReel",
    "MitosMegapixelReel",
    "MitosIncognitoReel",
    "MitosKurangTidurReel",
    "MitosSikatGigiReel",
    "TipsAturan202020Reel",
    "TipsTidurCepatReel",
    "TipsWifiLemotReel",
    "TipsAturGaji503020Reel",
    "TipsSsdPenuhReel",
    "TestrekPromoReel",
    *ALL_BIMA_COMPOSITIONS,
]

ALL_CODED_COMPOSITIONS: list[str] = [
    "Sample2AiReposReel",
    "MotionioWorkflowReel",
    "LocalAgentReel",
    *ALL_ID_COMPOSITIONS,
]


def expand_compositions_arg(raw_arg: str) -> list[str]:
    expanded: list[str] = []
    for token in raw_arg.split(","):
        tok = token.strip()
        if not tok:
            continue
        if tok == "bima_new":
            expanded.extend(BIMA_NEW_COMPOSITIONS)
        elif tok == "all_bima":
            expanded.extend(ALL_BIMA_COMPOSITIONS)
        elif tok == "all_id":
            expanded.extend(ALL_ID_COMPOSITIONS)
        elif tok == "all_coded":
            expanded.extend(ALL_CODED_COMPOSITIONS)
        else:
            expanded.append(tok)
    return expanded


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "--mode",
        choices=("single", "compositions_batch", "json_queue", "all"),
        default="all",
    )
    parser.add_argument(
        "--compositions",
        type=str,
        default="Sample2AiReposReel,MotionioWorkflowReel",
        help="Comma-separated coded composition IDs for single/compositions_batch/all",
    )
    parser.add_argument("--drive-queue-dir", type=str, default="")
    parser.add_argument("--drive-assets-dir", type=str, default="")
    parser.add_argument("--drive-renders-dir", type=str, default="")
    parser.add_argument("--force-rerender", action="store_true")
    parser.add_argument(
        "--tts-engine",
        choices=("auto", "kokoro", "piper", "edge", "gtts", "skip"),
        default="auto",
    )
    parser.add_argument("--voice", type=str, default="am_adam")
    parser.add_argument("--whisper-model", type=str, default="base.en")
    parser.add_argument("--skip-whisper", action="store_true")
    parser.add_argument("--allow-silent", action="store_true")
    parser.add_argument("--include-disabled", action="store_true")
    parser.add_argument("--only", type=str, default="", help="Comma-separated jobIds to include")
    args = parser.parse_args()

    drive_queue_dir = Path(args.drive_queue_dir) if args.drive_queue_dir else None
    drive_renders_dir = Path(args.drive_renders_dir) if args.drive_renders_dir else None
    only_filter = {x.strip() for x in args.only.split(",") if x.strip()} if args.only else set()

    REMOTION_DIR.mkdir(parents=True, exist_ok=True)
    QUEUE_MANIFESTS_DIR.mkdir(parents=True, exist_ok=True)
    QUEUE_PROPS_DIR.mkdir(parents=True, exist_ok=True)

    discovered: list[dict] = []

    if args.mode in ("single", "compositions_batch", "all"):
        seen_comp: set[str] = set()
        raw_comps = expand_compositions_arg(args.compositions)
        if args.mode == "single" and raw_comps:
            raw_comps = raw_comps[:1]
        for comp_id in raw_comps:
            if comp_id in seen_comp:
                continue
            seen_comp.add(comp_id)
            if only_filter and comp_id not in only_filter:
                continue
            manifest_file = MANIFESTS_DIR / f"{comp_id}.json"
            manifest_meta = (
                json.loads(manifest_file.read_text(encoding="utf-8"))
                if manifest_file.exists()
                else {}
            )
            discovered.append(
                {
                    "jobId": comp_id,
                    "kind": "composition",
                    "template": "coded",
                    "compositionId": comp_id,
                    "outputFilename": f"{comp_id}.mp4",
                    "source": "repo:coded",
                    "manifestPath": str(manifest_file),
                    "rawData": manifest_meta,
                    "enabled": manifest_file.exists(),
                    "preError": None if manifest_file.exists() else f"Missing manifest {manifest_file}",
                }
            )

    if args.mode in ("json_queue", "all"):
        for job_id, path, origin, data in collect_json_jobs(drive_queue_dir):
            if only_filter and job_id not in only_filter:
                continue
            template = data.get("template")
            enabled = data.get("enabled", True) is not False
            if job_id in only_filter:
                enabled = True
            composition_id = TEMPLATE_COMPOSITIONS.get(str(template))
            if not composition_id:
                discovered.append(
                    {
                        "jobId": job_id,
                        "kind": "json",
                        "template": str(template),
                        "compositionId": "",
                        "outputFilename": data.get("outputFilename") or f"{job_id}.mp4",
                        "source": f"{origin}:{path.name}",
                        "enabled": enabled,
                        "preError": f"Unknown template '{template}' in {path}",
                    }
                )
                continue

            discovered.append(
                {
                    "jobId": job_id,
                    "kind": "json",
                    "template": template,
                    "compositionId": composition_id,
                    "outputFilename": str(data.get("outputFilename") or f"{job_id}.mp4"),
                    "source": f"{origin}:{path.name}",
                    "enabled": enabled,
                    "rawData": data,
                    "preError": None,
                }
            )

    plan_start = time.time()
    plan_jobs: list[dict] = []

    for item in discovered:
        job_id = item["jobId"]
        out_name = item["outputFilename"]
        entry = {
            "jobId": job_id,
            "kind": item["kind"],
            "template": item["template"],
            "compositionId": item["compositionId"],
            "outputFilename": out_name,
            "source": item["source"],
            "propsFile": None,
            "status": "PENDING",
            "reason": "",
            "durationSec": None,
            "hasVoiceover": None,
            "audioSyncSec": None,
            "error": None,
        }

        if item["preError"]:
            entry["status"] = "FAILED"
            entry["reason"] = "invalid_config"
            entry["error"] = item["preError"]
            plan_jobs.append(entry)
            continue

        if not item["enabled"] and not args.include_disabled:
            entry["status"] = "SKIPPED"
            entry["reason"] = "disabled"
            plan_jobs.append(entry)
            continue

        if drive_renders_dir is not None:
            drive_target = drive_renders_dir / out_name
            if drive_target.exists() and not args.force_rerender:
                entry["status"] = "SKIPPED"
                entry["reason"] = "exists_in_drive"
                plan_jobs.append(entry)
                continue

        print(f"\n=== [prepare_queue] Syncing {job_id} ({item['template']}) ===")
        t_sync = time.time()
        try:
            raw_cfg = item.get("rawData") or {}
            job_lang = str(raw_cfg.get("language", "en")).strip().lower()
            is_english = job_lang.startswith("en")
            eff_tts = args.tts_engine
            if eff_tts != "skip" and raw_cfg.get("ttsEngine"):
                eff_tts = str(raw_cfg["ttsEngine"])
            elif eff_tts == "auto" and not is_english:
                eff_tts = "edge"

            eff_voice = str(raw_cfg.get("voice") or args.voice)
            if not is_english and "Neural" not in eff_voice:
                eff_voice = "id-ID-ArdiNeural" if job_lang.startswith("id") else args.voice

            eff_whisper = str(raw_cfg.get("whisperModel") or args.whisper_model)
            if not is_english and eff_whisper.endswith(".en"):
                eff_whisper = eff_whisper[:-3]

            sync_cmd = [
                sys.executable,
                str(ROOT / "scripts" / "prepare_audio_and_sync.py"),
                "--tts-engine",
                eff_tts,
                "--voice",
                eff_voice,
                "--whisper-model",
                eff_whisper,
                "--lang",
                job_lang,
            ]
            if args.drive_assets_dir:
                sync_cmd.extend(["--drive-dir", args.drive_assets_dir])
            if args.skip_whisper:
                sync_cmd.append("--skip-whisper")
            if args.allow_silent:
                sync_cmd.append("--allow-silent")

            if item["kind"] == "composition":
                sync_cmd.extend(["--composition", job_id])
                stream_sync(sync_cmd)
                timing_path = PUBLIC_AUDIO / job_id / "timing.json"
                timing = json.loads(timing_path.read_text(encoding="utf-8"))
                entry["durationSec"] = timing.get("totalDurationSec")
                entry["hasVoiceover"] = timing.get("hasVoiceover")
            else:
                raw_data = item["rawData"]
                manifest, extra_props = build_template_payload(
                    str(item["template"]), raw_data, job_id
                )

                manifest_out = QUEUE_MANIFESTS_DIR / f"{job_id}.json"
                manifest_out.write_text(json.dumps(manifest, indent=2), encoding="utf-8")

                sync_cmd.extend(["--manifest-file", str(manifest_out), "--job-id", job_id])
                stream_sync(sync_cmd)

                timing_path = PUBLIC_AUDIO / "queue" / job_id / "timing.json"
                timing = json.loads(timing_path.read_text(encoding="utf-8"))

                props_payload = {
                    "jobId": job_id,
                    "manifest": manifest,
                    "timing": timing,
                    "accentColor": raw_data.get("accentColor", "#ff4f28"),
                    "bgmVolume": float(raw_data.get("bgmVolume", 0.14)),
                    "showWatermark": False,
                    **extra_props,
                }
                props_out = QUEUE_PROPS_DIR / f"{job_id}.json"
                props_out.write_text(json.dumps(props_payload, indent=2), encoding="utf-8")

                entry["propsFile"] = props_out.relative_to(ROOT).as_posix()
                entry["durationSec"] = timing.get("totalDurationSec")
                entry["hasVoiceover"] = timing.get("hasVoiceover")
        except Exception as exc:
            entry["status"] = "FAILED"
            entry["reason"] = "audio_sync_error"
            entry["error"] = str(exc)
            print(f"[prepare_queue] ERROR on {job_id}: {exc}")
        finally:
            entry["audioSyncSec"] = round(time.time() - t_sync, 2)

        plan_jobs.append(entry)

    total_sync_sec = round(time.time() - plan_start, 2)
    plan_payload = {
        "generatedAt": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "mode": args.mode,
        "driveRendersDir": args.drive_renders_dir,
        "forceRerender": bool(args.force_rerender),
        "totalAudioSyncSec": total_sync_sec,
        "jobs": plan_jobs,
    }
    PLAN_PATH.write_text(json.dumps(plan_payload, indent=2), encoding="utf-8")

    pending_cnt = sum(1 for j in plan_jobs if j["status"] == "PENDING")
    skipped_cnt = sum(1 for j in plan_jobs if j["status"] == "SKIPPED")
    failed_cnt = sum(1 for j in plan_jobs if j["status"] == "FAILED")

    print("\n=== Queue Plan Summary ===")
    print(f"Plan file: {PLAN_PATH}")
    print(f"Pending: {pending_cnt} | Skipped: {skipped_cnt} | Failed: {failed_cnt} | Sync time: {total_sync_sec:.1f}s")
    for j in plan_jobs:
        dur_str = f"{j['durationSec']}s" if j["durationSec"] is not None else "-"
        sync_str = f"sync {j['audioSyncSec']:.1f}s" if j.get("audioSyncSec") is not None else "sync -"
        reason_str = f" ({j['reason']})" if j["reason"] else ""
        print(f"  - [{j['status']}] {j['jobId']} -> {j['outputFilename']} | {j['compositionId']} | {dur_str} | {sync_str}{reason_str}")


if __name__ == "__main__":
    main()
