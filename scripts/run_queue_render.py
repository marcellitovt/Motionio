"""Bundle Remotion once and render all PENDING jobs in .remotion/queue_plan.json
sequentially, copying finished MP4s to Google Drive without halting the rest
of the queue on single-job failures.
"""

from __future__ import annotations

import argparse
import json
import os
import shutil
import subprocess
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PLAN_PATH = ROOT / ".remotion" / "queue_plan.json"
REPORT_PATH = ROOT / ".remotion" / "queue_report.json"
BUNDLE_DIR = ROOT / ".remotion" / "bundle"


def resolve_npx() -> str:
    found = shutil.which("npx")
    if found:
        return found
    return "npx.cmd" if os.name == "nt" else "npx"


def run_streamed(cmd: list[str]) -> int:
    proc = subprocess.Popen(
        cmd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, cwd=str(ROOT)
    )
    assert proc.stdout is not None
    for line in proc.stdout:
        print(line, end="")
    return proc.wait()


def format_duration(seconds: float | None) -> str:
    if seconds is None:
        return "-"
    if seconds >= 60:
        mins = int(seconds // 60)
        rem = seconds % 60
        return f"{mins}m {rem:04.1f}s"
    return f"{seconds:.1f}s"


def print_summary_table(
    results: list[dict],
    bundle_sec: float,
    total_audio_sync_sec: float,
    total_render_sec: float,
    total_pipeline_sec: float,
) -> None:
    print("\n" + "=" * 98)
    print(
        f"{'JOB ID':<26} {'STATUS':<8} {'SYNC':<8} {'RENDER':<10} {'TOTAL':<10} {'SIZE':<9} {'OUTPUT / NOTE'}"
    )
    print("-" * 98)
    for r in results:
        sync_s = format_duration(r.get("audioSyncSec"))
        render_s = format_duration(r.get("renderSec"))
        total_s = format_duration(r.get("totalJobSec"))
        size = f"{r['sizeMb']:.2f}MB" if r.get("sizeMb") is not None else "-"
        note = r.get("drivePath") or r.get("localPath") or r.get("error") or r.get("reason") or "-"
        print(
            f"{r['jobId']:<26} {r['status']:<8} {sync_s:<8} {render_s:<10} {total_s:<10} {size:<9} {note}"
        )
    print("=" * 98)
    p = sum(1 for r in results if r["status"] == "PASS")
    s = sum(1 for r in results if r["status"] == "SKIPPED")
    f = sum(1 for r in results if r["status"] == "FAIL")
    print(
        f"Totals -> PASS: {p} | SKIPPED: {s} | FAIL: {f} | "
        f"Bundle: {format_duration(bundle_sec)} | "
        f"Sync: {format_duration(total_audio_sync_sec)} | "
        f"Render: {format_duration(total_render_sec)} | "
        f"Pipeline Total: {format_duration(total_pipeline_sec)}"
    )


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--plan", type=str, default=str(PLAN_PATH))
    parser.add_argument("--report", type=str, default=str(REPORT_PATH))
    parser.add_argument("--chrome-mode", type=str, default="headless-shell")
    parser.add_argument("--gl", type=str, default="default")
    parser.add_argument("--concurrency", type=int, default=2)
    parser.add_argument("--video-bitrate", type=str, default="6M")
    parser.add_argument("--pixel-format", type=str, default="yuv420p")
    parser.add_argument("--strict", action="store_true", help="Exit non-zero if any job fails")
    args = parser.parse_args()

    plan_path = Path(args.plan)
    if not plan_path.exists():
        raise FileNotFoundError(f"Queue plan not found: {plan_path}. Run scripts/prepare_queue.py first.")

    plan = json.loads(plan_path.read_text(encoding="utf-8"))
    jobs: list[dict] = plan.get("jobs", [])
    drive_renders_dir = Path(plan["driveRendersDir"]) if plan.get("driveRendersDir") else None
    if drive_renders_dir:
        drive_renders_dir.mkdir(parents=True, exist_ok=True)

    pending = [j for j in jobs if j["status"] == "PENDING"]
    cpu_cores = os.cpu_count() or 2
    effective_concurrency = max(1, min(args.concurrency, cpu_cores))
    npx_bin = resolve_npx()

    results: list[dict] = []
    for j in jobs:
        if j["status"] != "PENDING":
            norm_status = "FAIL" if j["status"] == "FAILED" else j["status"]
            drive_existing = (
                str(drive_renders_dir / j["outputFilename"])
                if drive_renders_dir and (drive_renders_dir / j["outputFilename"]).exists()
                else None
            )
            audio_sec = j.get("audioSyncSec")
            results.append(
                {
                    "jobId": j["jobId"],
                    "compositionId": j.get("compositionId"),
                    "outputFilename": j["outputFilename"],
                    "status": norm_status,
                    "reason": j.get("reason", ""),
                    "error": j.get("error"),
                    "audioSyncSec": audio_sec,
                    "renderSec": None,
                    "elapsedSec": None,
                    "totalJobSec": audio_sec,
                    "sizeMb": None,
                    "localPath": None,
                    "drivePath": drive_existing,
                }
            )

    bundle_ok = True
    bundle_error = None
    bundle_sec = 0.0
    if pending:
        print(f"\n=== [run_queue_render] Bundling Remotion once -> {BUNDLE_DIR} ===")
        if BUNDLE_DIR.exists():
            shutil.rmtree(BUNDLE_DIR)
        t_bundle = time.time()
        rc = run_streamed([npx_bin, "remotion", "bundle", "--out-dir", str(BUNDLE_DIR)])
        bundle_sec = round(time.time() - t_bundle, 2)
        print(f"=== Bundle finished in {format_duration(bundle_sec)} (rc={rc}) ===")
        if rc != 0:
            bundle_ok = False
            bundle_error = f"remotion bundle failed with exit code {rc}"

    out_dir = ROOT / "out"
    out_dir.mkdir(parents=True, exist_ok=True)
    render_loop_start = time.time()

    for j in pending:
        job_id = j["jobId"]
        out_name = j["outputFilename"]
        out_path = out_dir / out_name
        audio_sec = j.get("audioSyncSec")

        if not bundle_ok:
            results.append(
                {
                    "jobId": job_id,
                    "compositionId": j["compositionId"],
                    "outputFilename": out_name,
                    "status": "FAIL",
                    "reason": "bundle_error",
                    "error": bundle_error,
                    "audioSyncSec": audio_sec,
                    "renderSec": 0.0,
                    "elapsedSec": 0.0,
                    "totalJobSec": audio_sec or 0.0,
                    "sizeMb": None,
                    "localPath": None,
                    "drivePath": None,
                }
            )
            continue

        print(
            f"\n=== [run_queue_render] Rendering {job_id} ({j['compositionId']}) -> {out_name} ==="
        )
        t0 = time.time()
        cmd = [
            npx_bin,
            "remotion",
            "render",
            str(BUNDLE_DIR),
            j["compositionId"],
            str(out_path),
            f"--chrome-mode={args.chrome_mode}",
            "--disable-shared-memory-capture",
            "--hardware-acceleration=if-possible",
            f"--concurrency={effective_concurrency}",
            f"--video-bitrate={args.video_bitrate}",
            f"--pixel-format={args.pixel_format}",
        ]
        if args.gl and args.gl != "default":
            cmd.append(f"--gl={args.gl}")
        if j.get("propsFile"):
            cmd.append(f"--props={j['propsFile']}")

        try:
            rc = run_streamed(cmd)
            elapsed = round(time.time() - t0, 2)
            total_job_sec = round((audio_sec or 0.0) + elapsed, 2)
            if rc != 0 or not out_path.exists():
                print(f"[run_queue_render] FAIL {job_id} after {format_duration(elapsed)}")
                results.append(
                    {
                        "jobId": job_id,
                        "compositionId": j["compositionId"],
                        "outputFilename": out_name,
                        "status": "FAIL",
                        "reason": "render_error",
                        "error": f"remotion render exited with code {rc}",
                        "audioSyncSec": audio_sec,
                        "renderSec": elapsed,
                        "elapsedSec": elapsed,
                        "totalJobSec": total_job_sec,
                        "sizeMb": None,
                        "localPath": None,
                        "drivePath": None,
                    }
                )
                continue

            size_mb = round(out_path.stat().st_size / (1024 * 1024), 2)
            drive_path_str = None
            if drive_renders_dir is not None:
                drive_dst = drive_renders_dir / out_name
                shutil.copy2(out_path, drive_dst)
                drive_path_str = str(drive_dst)
                print(f"[run_queue_render] Copied -> {drive_dst}")

            print(
                f"[run_queue_render] PASS {job_id}: render={format_duration(elapsed)}, "
                f"total={format_duration(total_job_sec)}, size={size_mb:.2f}MB"
            )
            results.append(
                {
                    "jobId": job_id,
                    "compositionId": j["compositionId"],
                    "outputFilename": out_name,
                    "status": "PASS",
                    "reason": "rendered",
                    "error": None,
                    "audioSyncSec": audio_sec,
                    "renderSec": elapsed,
                    "elapsedSec": elapsed,
                    "totalJobSec": total_job_sec,
                    "sizeMb": size_mb,
                    "localPath": str(out_path),
                    "drivePath": drive_path_str,
                }
            )
        except Exception as exc:
            elapsed = round(time.time() - t0, 2)
            results.append(
                {
                    "jobId": job_id,
                    "compositionId": j["compositionId"],
                    "outputFilename": out_name,
                    "status": "FAIL",
                    "reason": "exception",
                    "error": str(exc),
                    "audioSyncSec": audio_sec,
                    "renderSec": elapsed,
                    "elapsedSec": elapsed,
                    "totalJobSec": round((audio_sec or 0.0) + elapsed, 2),
                    "sizeMb": None,
                    "localPath": None,
                    "drivePath": None,
                }
            )

    total_render_sec = round(time.time() - render_loop_start, 2) if pending else 0.0
    total_audio_sync_sec = float(plan.get("totalAudioSyncSec") or 0.0)
    total_pipeline_sec = round(total_audio_sync_sec + bundle_sec + total_render_sec, 2)

    report_path = Path(args.report)
    report_path.parent.mkdir(parents=True, exist_ok=True)
    report_payload = {
        "generatedAt": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "mode": plan.get("mode"),
        "bundleSec": bundle_sec,
        "totalAudioSyncSec": total_audio_sync_sec,
        "totalRenderSec": total_render_sec,
        "totalPipelineSec": total_pipeline_sec,
        "results": results,
    }
    report_text = json.dumps(report_payload, indent=2)
    report_path.write_text(report_text, encoding="utf-8")

    if drive_renders_dir is not None:
        drive_report_dst = drive_renders_dir / "queue_report.json"
        drive_report_dst.write_text(report_text, encoding="utf-8")

    print_summary_table(
        results,
        bundle_sec=bundle_sec,
        total_audio_sync_sec=total_audio_sync_sec,
        total_render_sec=total_render_sec,
        total_pipeline_sec=total_pipeline_sec,
    )
    print(f"Report written: {report_path}")

    if args.strict and any(r["status"] == "FAIL" for r in results):
        raise SystemExit(1)


if __name__ == "__main__":
    main()
