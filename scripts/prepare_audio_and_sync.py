"""Prepare audio assets (Wan2GP Drive overrides or fast TTS fallback) and emit
word-aligned scene timings in public/audio/<composition>/timing.json for Remotion.
"""

from __future__ import annotations

import argparse
import asyncio
import difflib
import json
import re
import shutil
import subprocess
import traceback
import urllib.request
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MANIFESTS_DIR = ROOT / "src" / "data" / "manifests"
PUBLIC_AUDIO = ROOT / "public" / "audio"
PUBLIC_ASSETS = ROOT / "public" / "assets"


def run_ffmpeg(args: list[str]) -> None:
    cmd = ["ffmpeg", "-y", "-loglevel", "error", *args]
    subprocess.run(cmd, check=True)


def get_wav_duration(path: Path) -> float:
    with wave.open(str(path), "rb") as wf:
        frames = wf.getnframes()
        rate = wf.getframerate()
        return frames / float(rate)


def normalize_to_wav(src: Path, dst: Path) -> None:
    dst.parent.mkdir(parents=True, exist_ok=True)
    run_ffmpeg(["-i", str(src), "-ac", "1", "-ar", "44100", "-sample_fmt", "s16", str(dst)])


def find_first(directory: Path, prefixes: tuple[str, ...], exts: tuple[str, ...]) -> Path | None:
    if not directory.exists():
        return None
    for p in sorted(directory.iterdir()):
        if not p.is_file():
            continue
        stem_lower = p.stem.lower()
        if any(stem_lower == pref or stem_lower.startswith(pref + "_") for pref in prefixes):
            if p.suffix.lower() in exts:
                return p
    return None


def copy_drive_overrides(
    drive_dir: Path | None,
    asset_key: str,
    comp_audio_dir: Path,
    audio_rel_prefix: str,
) -> tuple[Path | None, str, list[str]]:
    """Ingest Wan2GP voiceover, BGM, SFX, and visual clips from Google Drive."""
    PUBLIC_AUDIO.mkdir(parents=True, exist_ok=True)
    comp_audio_dir.mkdir(parents=True, exist_ok=True)
    PUBLIC_ASSETS.mkdir(parents=True, exist_ok=True)

    bgm_file = "audio/bgm_default.wav"
    custom_assets: list[str] = []
    vo_override: Path | None = None

    if not drive_dir or not drive_dir.exists():
        print(f"[audio-sync] Drive assets dir not found ({drive_dir}); using repo defaults.")
        return vo_override, bgm_file, custom_assets

    search_dirs = [d for d in (drive_dir / asset_key, drive_dir) if d.exists()]
    audio_exts = (".wav", ".mp3", ".m4a", ".ogg", ".flac")

    for sdir in search_dirs:
        if vo_override is None:
            vo_src = find_first(sdir, ("voiceover", "vo", "narration"), audio_exts)
            if vo_src:
                vo_override = comp_audio_dir / "voiceover.wav"
                normalize_to_wav(vo_src, vo_override)
                print(f"[audio-sync] Loaded Wan2GP/Drive voiceover ({sdir.name}): {vo_src.name}")

        if bgm_file == "audio/bgm_default.wav":
            bgm_src = find_first(sdir, ("bgm", "music", "soundtrack"), audio_exts)
            if bgm_src:
                bgm_dst = comp_audio_dir / "bgm_override.wav"
                normalize_to_wav(bgm_src, bgm_dst)
                bgm_file = f"{audio_rel_prefix}/bgm_override.wav"
                print(f"[audio-sync] Loaded Wan2GP/Drive BGM ({sdir.name}): {bgm_src.name}")

    # Apply global SFX/media first, then composition-specific overrides
    for sdir in reversed(search_dirs):
        for p in sorted(sdir.iterdir()):
            if not p.is_file():
                continue
            name_lower = p.name.lower()
            if name_lower.startswith("sfx_") and p.suffix.lower() in audio_exts:
                dst = PUBLIC_AUDIO / f"{p.stem.lower()}.wav"
                normalize_to_wav(p, dst)
                print(f"[audio-sync] Overrode SFX ({sdir.name}): {dst.name}")
            elif p.suffix.lower() in (".png", ".jpg", ".jpeg", ".webp", ".mp4", ".webm"):
                dst = PUBLIC_ASSETS / p.name
                shutil.copy2(p, dst)
                rel = f"assets/{p.name}"
                if rel not in custom_assets:
                    custom_assets.append(rel)
                print(f"[audio-sync] Copied visual asset ({sdir.name}): {rel}")

    return vo_override, bgm_file, custom_assets


KOKORO_ONNX_URL = (
    "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx"
)
KOKORO_VOICES_URL = (
    "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin"
)
PIPER_MODEL_URL = (
    "https://huggingface.co/rhasspy/piper-voices/resolve/main/en/en_US/ryan/medium/en_US-ryan-medium.onnx"
)
PIPER_CONFIG_URL = (
    "https://huggingface.co/rhasspy/piper-voices/resolve/main/en/en_US/ryan/medium/en_US-ryan-medium.onnx.json"
)


def ensure_kokoro_onnx_files(model_dir: Path) -> tuple[Path, Path]:
    model_dir.mkdir(parents=True, exist_ok=True)
    model_path = model_dir / "kokoro-v1.0.onnx"
    voices_path = model_dir / "voices-v1.0.bin"
    if not model_path.exists():
        print("[audio-sync] Downloading kokoro-v1.0.onnx...")
        urllib.request.urlretrieve(KOKORO_ONNX_URL, str(model_path))
    if not voices_path.exists():
        print("[audio-sync] Downloading voices-v1.0.bin...")
        urllib.request.urlretrieve(KOKORO_VOICES_URL, str(voices_path))
    return model_path, voices_path


def ensure_piper_files(model_dir: Path) -> Path:
    model_dir.mkdir(parents=True, exist_ok=True)
    model_path = model_dir / "en_US-ryan-medium.onnx"
    config_path = model_dir / "en_US-ryan-medium.onnx.json"
    if not model_path.exists():
        print("[audio-sync] Downloading Piper en_US-ryan-medium.onnx...")
        urllib.request.urlretrieve(PIPER_MODEL_URL, str(model_path))
    if not config_path.exists():
        print("[audio-sync] Downloading Piper en_US-ryan-medium.onnx.json...")
        urllib.request.urlretrieve(PIPER_CONFIG_URL, str(config_path))
    return model_path


def synthesize_tts_scenes(
    scenes: list[dict],
    tts_engine: str,
    voice: str,
    tmp_dir: Path,
    out_vo: Path,
    allow_silent: bool = False,
    lang: str = "en",
    pause_sec: float = 0.16,
) -> tuple[Path, list[tuple[float, float]]] | None:
    """Synthesize per-scene audio and concatenate cleanly, returning exact scene windows."""
    tmp_dir.mkdir(parents=True, exist_ok=True)
    errors: list[str] = []
    lang_code = (lang or "en").split("-")[0].lower()
    is_english = lang_code == "en"

    if tts_engine == "kokoro" or (tts_engine == "auto" and is_english):
        try:
            from kokoro_onnx import Kokoro  # type: ignore
            import soundfile as sf  # type: ignore

            print("[audio-sync] Generating voiceover with kokoro-onnx (Kokoro-82M)...")
            model_path, voices_path = ensure_kokoro_onnx_files(ROOT / ".remotion" / "models")
            kokoro = Kokoro(str(model_path), str(voices_path))
            kokoro_voice = voice if voice.startswith(("af_", "am_", "bf_", "bm_")) else "am_adam"
            scene_wavs: list[Path] = []
            for idx, sc in enumerate(scenes):
                raw_sc_voice = str(sc.get("voice") or "").strip()
                sc_voice = raw_sc_voice if raw_sc_voice.startswith(("af_", "am_", "bf_", "bm_")) else kokoro_voice
                sc_speed = float(sc.get("speed") or 1.08)
                samples, sample_rate = kokoro.create(
                    sc["spokenText"], voice=sc_voice, speed=sc_speed, lang="en-us"
                )
                raw_path = tmp_dir / f"scene_{idx:02d}_raw.wav"
                norm_path = tmp_dir / f"scene_{idx:02d}.wav"
                sf.write(str(raw_path), samples, sample_rate)
                normalize_to_wav(raw_path, norm_path)
                scene_wavs.append(norm_path)
            return concat_scene_wavs(scene_wavs, pause_sec, tmp_dir, out_vo)
        except Exception as exc:
            traceback.print_exc()
            errors.append(f"kokoro-onnx: {exc}")
            if tts_engine == "kokoro":
                raise RuntimeError(f"Kokoro-ONNX TTS failed: {exc}") from exc
            print(f"[audio-sync] kokoro-onnx unavailable ({exc}); trying piper-tts...")

    if tts_engine == "piper" or (tts_engine == "auto" and is_english):
        try:
            try:
                from piper import PiperVoice, SynthesisConfig  # type: ignore
            except ImportError:
                from piper_tts import PiperVoice, SynthesisConfig  # type: ignore

            print("[audio-sync] Generating voiceover with Piper TTS (en_US-ryan-medium)...")
            model_path = ensure_piper_files(ROOT / ".remotion" / "models")
            piper_voice = PiperVoice.load(str(model_path))
            syn_cfg = SynthesisConfig(length_scale=0.90)
            scene_wavs = []
            for idx, sc in enumerate(scenes):
                raw_path = tmp_dir / f"scene_{idx:02d}_piper.wav"
                norm_path = tmp_dir / f"scene_{idx:02d}.wav"
                with wave.open(str(raw_path), "wb") as wf:
                    piper_voice.synthesize_wav(sc["spokenText"], wf, syn_config=syn_cfg)
                normalize_to_wav(raw_path, norm_path)
                scene_wavs.append(norm_path)
            return concat_scene_wavs(scene_wavs, pause_sec, tmp_dir, out_vo)
        except Exception as exc:
            traceback.print_exc()
            errors.append(f"piper: {exc}")
            if tts_engine == "piper":
                raise RuntimeError(f"Piper TTS failed: {exc}") from exc
            print(f"[audio-sync] Piper unavailable ({exc}); trying edge-tts...")

    if tts_engine in ("auto", "edge"):
        try:
            import edge_tts  # type: ignore

            default_neural = "id-ID-ArdiNeural" if lang_code == "id" else "en-US-AndrewMultilingualNeural"
            edge_voice = voice if "Neural" in voice else default_neural
            used_voices = sorted({str(sc.get("voice") or edge_voice).strip() or edge_voice for sc in scenes})
            print(f"[audio-sync] Generating voiceover with edge-tts ({', '.join(used_voices)})...")

            async def _gen_all() -> list[Path]:
                paths: list[Path] = []
                for idx, sc in enumerate(scenes):
                    mp3_path = tmp_dir / f"scene_{idx:02d}.mp3"
                    wav_path = tmp_dir / f"scene_{idx:02d}.wav"
                    sc_voice = str(sc.get("voice") or edge_voice).strip() or edge_voice
                    sc_rate = str(sc.get("rate") or "+8%").strip() or "+8%"
                    sc_pitch = str(sc.get("pitch") or "+0Hz").strip() or "+0Hz"
                    comm = edge_tts.Communicate(
                        sc["spokenText"], sc_voice, rate=sc_rate, pitch=sc_pitch
                    )
                    await comm.save(str(mp3_path))
                    normalize_to_wav(mp3_path, wav_path)
                    paths.append(wav_path)
                return paths

            scene_wavs = asyncio.run(_gen_all())
            return concat_scene_wavs(scene_wavs, pause_sec, tmp_dir, out_vo)
        except Exception as exc:
            traceback.print_exc()
            errors.append(f"edge-tts: {exc}")
            if tts_engine == "edge":
                raise RuntimeError(f"edge-tts failed: {exc}") from exc
            print(f"[audio-sync] edge-tts unavailable ({exc}); trying gTTS fallback...")

    if tts_engine in ("auto", "gtts"):
        try:
            from gtts import gTTS  # type: ignore

            print("[audio-sync] Generating voiceover with gTTS fallback...")
            scene_wavs = []
            for idx, sc in enumerate(scenes):
                mp3_path = tmp_dir / f"scene_{idx:02d}_gtts.mp3"
                wav_path = tmp_dir / f"scene_{idx:02d}.wav"
                gTTS(text=sc["spokenText"], lang=lang_code, slow=False).save(str(mp3_path))
                run_ffmpeg(
                    [
                        "-i",
                        str(mp3_path),
                        "-af",
                        "atempo=1.18",
                        "-ac",
                        "1",
                        "-ar",
                        "44100",
                        "-sample_fmt",
                        "s16",
                        str(wav_path),
                    ]
                )
                scene_wavs.append(wav_path)
            return concat_scene_wavs(scene_wavs, pause_sec, tmp_dir, out_vo)
        except Exception as exc:
            traceback.print_exc()
            errors.append(f"gtts: {exc}")
            if tts_engine == "gtts":
                raise RuntimeError(f"gTTS failed: {exc}") from exc

    if errors and not allow_silent:
        raise RuntimeError(
            "All TTS engines failed ("
            + "; ".join(errors)
            + "). Drop a Wan2GP voiceover.wav into Drive assets or pass --tts-engine skip."
        )
    return None


def concat_scene_wavs(
    scene_wavs: list[Path],
    pause_sec: float,
    tmp_dir: Path,
    out_vo: Path,
) -> tuple[Path, list[tuple[float, float]]]:
    silence_path = tmp_dir / "silence.wav"
    run_ffmpeg(
        [
            "-f",
            "lavfi",
            "-i",
            "anullsrc=r=44100:cl=mono",
            "-t",
            f"{pause_sec:.3f}",
            str(silence_path),
        ]
    )

    concat_list = tmp_dir / "concat.txt"
    lines: list[str] = []
    windows: list[tuple[float, float]] = []
    cursor = 0.0

    for idx, wav_path in enumerate(scene_wavs):
        dur = get_wav_duration(wav_path)
        slot_dur = dur + (pause_sec if idx < len(scene_wavs) - 1 else 0.25)
        windows.append((round(cursor, 3), round(slot_dur, 3)))
        cursor += slot_dur
        lines.append(f"file '{wav_path.as_posix()}'")
        if idx < len(scene_wavs) - 1:
            lines.append(f"file '{silence_path.as_posix()}'")

    concat_list.write_text("\n".join(lines), encoding="utf-8")
    out_vo.parent.mkdir(parents=True, exist_ok=True)
    run_ffmpeg(["-f", "concat", "-safe", "0", "-i", str(concat_list), "-c", "copy", str(out_vo)])
    return out_vo, windows


def load_audio_16k_float32(vo_path: Path) -> "np.ndarray":
    import numpy as np  # type: ignore

    wav_16k = ROOT / ".remotion" / "audio_tmp" / "vo_16k.wav"
    wav_16k.parent.mkdir(parents=True, exist_ok=True)
    run_ffmpeg(["-i", str(vo_path), "-ac", "1", "-ar", "16000", "-sample_fmt", "s16", str(wav_16k)])
    with wave.open(str(wav_16k), "rb") as wf:
        raw = wf.readframes(wf.getnframes())
    return np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0


def extract_whisper_words(vo_path: Path, model_name: str, lang: str = "en") -> list[dict]:
    try:
        from faster_whisper import WhisperModel  # type: ignore
    except ImportError:
        print("[audio-sync] faster-whisper not installed; skipping word-level alignment.")
        return []

    lang_code = (lang or "en").split("-")[0].lower()
    effective_model = model_name[:-3] if lang_code != "en" and model_name.endswith(".en") else model_name
    audio_16k = load_audio_16k_float32(vo_path)

    attempts: list[tuple[str, str]] = [("cpu", "int8")]
    try:
        import torch  # type: ignore

        if torch.cuda.is_available():
            attempts.insert(0, ("cuda", "float16"))
    except ImportError:
        pass

    for device, compute_type in attempts:
        try:
            print(f"[audio-sync] Running faster-whisper ({effective_model} lang={lang_code} on {device})...")
            model = WhisperModel(effective_model, device=device, compute_type=compute_type)
            segments, _ = model.transcribe(audio_16k, word_timestamps=True, language=lang_code)
            words: list[dict] = []
            for seg in segments:
                if not seg.words:
                    continue
                for w in seg.words:
                    clean = w.word.strip()
                    if clean:
                        words.append(
                            {
                                "word": clean,
                                "startSec": round(float(w.start), 3),
                                "endSec": round(float(w.end), 3),
                            }
                        )
            return words
        except Exception as exc:
            print(f"[audio-sync] faster-whisper ({device}) failed ({exc}); trying fallback...")

    print("[audio-sync] Whisper alignment unavailable; using per-scene audio timings.")
    return []


def clean_tokens(text: str) -> list[str]:
    return re.findall(r"[a-z0-9']+", text.lower())


def align_words_to_scenes(
    scenes: list[dict],
    whisper_words: list[dict],
    explicit_windows: list[tuple[float, float]] | None,
    total_audio_dur: float,
) -> dict[str, dict]:
    """Map Whisper words onto scenes (using explicit TTS windows or monotonic sequence alignment)."""
    result: dict[str, dict] = {}

    if explicit_windows:
        for sc, (start_s, dur_s) in zip(scenes, explicit_windows):
            end_s = start_s + dur_s
            sc_words = [
                {
                    "word": w["word"],
                    "startSec": round(max(0.0, w["startSec"] - start_s), 3),
                    "endSec": round(max(0.0, w["endSec"] - start_s), 3),
                }
                for w in whisper_words
                if w["startSec"] >= start_s - 0.08 and w["startSec"] < end_s
            ]
            result[sc["id"]] = {
                "startSec": round(start_s, 3),
                "durationSec": round(max(2.2, dur_s), 3),
                "words": sc_words,
            }
        return result

    # Single-file Wan2GP VO: align Whisper word stream to concatenated script tokens
    expected_tokens: list[tuple[int, str]] = []
    for s_idx, sc in enumerate(scenes):
        for tok in clean_tokens(sc["spokenText"]):
            expected_tokens.append((s_idx, tok))

    spoken_tokens = [re.sub(r"[^a-z0-9']", "", w["word"].lower()) for w in whisper_words]
    matcher = difflib.SequenceMatcher(
        None, [t[1] for t in expected_tokens], spoken_tokens, autojunk=False
    )

    scene_word_indices: dict[int, list[int]] = {i: [] for i in range(len(scenes))}
    for block in matcher.get_matching_blocks():
        for k in range(block.size):
            s_idx = expected_tokens[block.a + k][0]
            scene_word_indices[s_idx].append(block.b + k)

    cursor = 0.0
    total_default = sum(sc["defaultDurationSec"] for sc in scenes)
    for i, sc in enumerate(scenes):
        idxs = scene_word_indices[i]
        if idxs:
            start_s = max(cursor, whisper_words[min(idxs)]["startSec"] - 0.08)
            if i == 0:
                start_s = 0.0
            if i < len(scenes) - 1 and scene_word_indices[i + 1]:
                next_start = whisper_words[min(scene_word_indices[i + 1])]["startSec"] - 0.08
                end_s = max(start_s + 1.8, next_start)
            elif i == len(scenes) - 1:
                end_s = max(start_s + 2.2, total_audio_dur)
            else:
                end_s = max(start_s + 1.8, whisper_words[max(idxs)]["endSec"] + 0.15)
        else:
            prop_dur = (sc["defaultDurationSec"] / total_default) * total_audio_dur
            start_s = cursor
            end_s = start_s + prop_dur

        dur_s = round(max(1.8, end_s - start_s), 3)
        sc_words = [
            {
                "word": w["word"],
                "startSec": round(max(0.0, w["startSec"] - start_s), 3),
                "endSec": round(max(0.0, w["endSec"] - start_s), 3),
            }
            for w in whisper_words
            if w["startSec"] >= start_s - 0.05 and w["startSec"] < start_s + dur_s
        ]
        result[sc["id"]] = {
            "startSec": round(start_s, 3),
            "durationSec": dur_s,
            "words": sc_words,
        }
        cursor = start_s + dur_s

    return result


def build_baseline_timing(
    scenes: list[dict], vo_rel: str, bgm_file: str, custom_assets: list[str]
) -> dict:
    cursor = 0.0
    scene_map: dict[str, dict] = {}
    for sc in scenes:
        dur = float(sc["defaultDurationSec"])
        words = sc["spokenText"].split()
        step = max(0.14, (dur - 0.45) / max(1, len(words)))
        word_timings = [
            {
                "word": w,
                "startSec": round(0.18 + idx * step, 3),
                "endSec": round(0.18 + (idx + 0.85) * step, 3),
            }
            for idx, w in enumerate(words)
        ]
        scene_map[sc["id"]] = {
            "startSec": round(cursor, 3),
            "durationSec": dur,
            "words": word_timings,
        }
        cursor += dur

    return {
        "hasVoiceover": False,
        "voiceoverFile": vo_rel,
        "bgmFile": bgm_file,
        "customAssets": custom_assets,
        "totalDurationSec": round(cursor, 3),
        "scenes": scene_map,
    }


def sync_manifest_audio(
    manifest_path: Path,
    asset_key: str,
    comp_audio_dir: Path,
    audio_rel_prefix: str,
    drive_dir: Path | None = None,
    tts_engine: str = "auto",
    voice: str = "am_adam",
    force_tts: bool = False,
    allow_silent: bool = False,
    whisper_model: str = "base.en",
    skip_whisper: bool = False,
    lang: str = "en",
) -> dict:
    if not manifest_path.exists():
        raise FileNotFoundError(f"Manifest not found: {manifest_path}")

    vo_out = comp_audio_dir / "voiceover.wav"
    vo_rel = f"{audio_rel_prefix}/voiceover.wav"
    timing_out = comp_audio_dir / "timing.json"

    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    scenes: list[dict] = manifest["scenes"]

    eff_lang = (lang if lang != "en" else str(manifest.get("language") or lang)).strip().lower()
    is_english = eff_lang.startswith("en")
    eff_tts = tts_engine
    if eff_tts != "skip" and manifest.get("ttsEngine") and tts_engine == "auto":
        eff_tts = str(manifest["ttsEngine"])
    elif eff_tts == "auto" and not is_english:
        eff_tts = "edge"

    eff_voice = voice if (voice != "am_adam" or not manifest.get("voice")) else str(manifest["voice"])
    if not is_english and "Neural" not in eff_voice:
        eff_voice = "id-ID-ArdiNeural" if eff_lang.startswith("id") else eff_voice

    eff_whisper = whisper_model
    if manifest.get("whisperModel") and whisper_model == "base.en":
        eff_whisper = str(manifest["whisperModel"])
    if not is_english and eff_whisper.endswith(".en"):
        eff_whisper = eff_whisper[:-3]

    vo_path, bgm_file, custom_assets = copy_drive_overrides(
        drive_dir, asset_key, comp_audio_dir, audio_rel_prefix
    )

    explicit_windows: list[tuple[float, float]] | None = None
    tmp_dir = ROOT / ".remotion" / "audio_tmp" / asset_key

    pause_sec = float(manifest.get("pauseSec") or 0.16)

    if (vo_path is None or force_tts) and eff_tts != "skip":
        tts_res = synthesize_tts_scenes(
            scenes,
            eff_tts,
            eff_voice,
            tmp_dir,
            vo_out,
            allow_silent=allow_silent,
            lang=eff_lang,
            pause_sec=pause_sec,
        )
        if tts_res is not None:
            vo_path, explicit_windows = tts_res

    if vo_path is not None and vo_path.exists():
        total_dur = get_wav_duration(vo_path)
        whisper_words = [] if skip_whisper else extract_whisper_words(vo_path, eff_whisper, lang=eff_lang)
        scene_map = align_words_to_scenes(scenes, whisper_words, explicit_windows, total_dur)
        total_out = round(sum(v["durationSec"] for v in scene_map.values()), 3)
        payload = {
            "hasVoiceover": True,
            "voiceoverFile": vo_rel,
            "bgmFile": bgm_file,
            "customAssets": custom_assets,
            "totalDurationSec": total_out,
            "scenes": scene_map,
        }
    else:
        payload = build_baseline_timing(scenes, vo_rel, bgm_file, custom_assets)

    timing_out.parent.mkdir(parents=True, exist_ok=True)
    timing_out.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    print(f"[audio-sync] Wrote {timing_out} (total={payload['totalDurationSec']}s, vo={payload['hasVoiceover']})")
    return payload


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "--composition",
        type=str,
        default="MotionioWorkflowReel",
        help="Remotion composition ID matching src/data/manifests/<id>.json",
    )
    parser.add_argument(
        "--manifest-file",
        type=str,
        default="",
        help="Optional custom manifest JSON path for queued template jobs",
    )
    parser.add_argument(
        "--job-id",
        type=str,
        default="",
        help="Optional job ID for custom manifests (writes to public/audio/queue/<jobId>/)",
    )
    parser.add_argument("--drive-dir", type=str, default="", help="Optional Google Drive assets directory")
    parser.add_argument(
        "--tts-engine",
        choices=("auto", "kokoro", "piper", "edge", "gtts", "skip"),
        default="auto",
        help="Fallback TTS generator when no Drive voiceover exists",
    )
    parser.add_argument("--voice", type=str, default="am_adam", help="Voice ID for Kokoro or edge-tts")
    parser.add_argument("--force-tts", action="store_true", help="Ignore existing voiceover and synthesize TTS")
    parser.add_argument("--allow-silent", action="store_true", help="Continue without VO if TTS engines fail")
    parser.add_argument("--whisper-model", type=str, default="base.en")
    parser.add_argument("--lang", type=str, default="en", help="Spoken language code (e.g., en, id)")
    parser.add_argument("--skip-whisper", action="store_true")
    args = parser.parse_args()

    drive_path = Path(args.drive_dir) if args.drive_dir else None

    if args.manifest_file:
        manifest_path = Path(args.manifest_file)
        job_id = args.job_id.strip() or manifest_path.stem
        comp_audio_dir = PUBLIC_AUDIO / "queue" / job_id
        audio_rel_prefix = f"audio/queue/{job_id}"
        asset_key = job_id
    else:
        manifest_path = MANIFESTS_DIR / f"{args.composition}.json"
        comp_audio_dir = PUBLIC_AUDIO / args.composition
        audio_rel_prefix = f"audio/{args.composition}"
        asset_key = args.composition

    sync_manifest_audio(
        manifest_path=manifest_path,
        asset_key=asset_key,
        comp_audio_dir=comp_audio_dir,
        audio_rel_prefix=audio_rel_prefix,
        drive_dir=drive_path,
        tts_engine=args.tts_engine,
        voice=args.voice,
        force_tts=args.force_tts,
        allow_silent=args.allow_silent,
        whisper_model=args.whisper_model,
        skip_whisper=args.skip_whisper,
        lang=args.lang,
    )


if __name__ == "__main__":
    main()
