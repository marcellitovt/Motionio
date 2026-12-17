"""Generate crisp, royalty-free procedural UI SFX and a subtle BGM loop for Remotion.

Outputs WAV files into public/audio/ so the project works out of the box
without external audio dependencies. Any matching file dropped into Google Drive
by Wan2GP automatically overrides these defaults during Colab preparation.
"""

from __future__ import annotations

import math
import random
import struct
import wave
from pathlib import Path

SAMPLE_RATE = 44100
OUT_DIR = Path(__file__).resolve().parent.parent / "public" / "audio"


def clamp_sample(val: float) -> int:
    return max(-32767, min(32767, int(val * 32767.0)))


def write_wav(path: Path, samples: list[float]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        frames = bytearray()
        for s in samples:
            frames.extend(struct.pack("<h", clamp_sample(s)))
        wf.writeframes(bytes(frames))


def gen_whoosh(duration: float = 0.32) -> list[float]:
    rng = random.Random(42)
    n = int(SAMPLE_RATE * duration)
    samples: list[float] = []
    lp = 0.0
    bp = 0.0
    for i in range(n):
        t = i / n
        env = math.sin(math.pi * t) ** 1.7
        noise = rng.uniform(-1.0, 1.0)
        # Sweep cutoff up then down for a smooth air whoosh
        cutoff = 0.04 + 0.22 * math.sin(math.pi * t)
        lp += cutoff * (noise - lp)
        bp += 0.12 * (lp - bp)
        sub = 0.18 * math.sin(2 * math.pi * (95 + 140 * t) * (i / SAMPLE_RATE))
        samples.append((bp * 1.45 + sub) * env * 0.65)
    return samples


def gen_pop(duration: float = 0.13) -> list[float]:
    n = int(SAMPLE_RATE * duration)
    samples: list[float] = []
    phase = 0.0
    for i in range(n):
        t = i / SAMPLE_RATE
        progress = i / n
        freq = 580.0 * math.exp(-progress * 4.2) + 180.0
        phase += 2 * math.pi * freq / SAMPLE_RATE
        attack = min(1.0, t / 0.004)
        decay = math.exp(-t * 32.0)
        samples.append(math.sin(phase) * attack * decay * 0.65)
    return samples


def gen_click(duration: float = 0.055) -> list[float]:
    rng = random.Random(7)
    n = int(SAMPLE_RATE * duration)
    samples: list[float] = []
    for i in range(n):
        t = i / SAMPLE_RATE
        env = math.exp(-t * 95.0)
        tick = math.sin(2 * math.pi * 1750.0 * t) * 0.55 + math.sin(2 * math.pi * 420.0 * t) * 0.35
        transient = rng.uniform(-0.3, 0.3) * math.exp(-t * 180.0)
        samples.append((tick + transient) * env * 0.7)
    return samples


def gen_stamp(duration: float = 0.24) -> list[float]:
    rng = random.Random(99)
    n = int(SAMPLE_RATE * duration)
    samples: list[float] = []
    phase = 0.0
    for i in range(n):
        t = i / SAMPLE_RATE
        freq = 125.0 * math.exp(-t * 14.0) + 46.0
        phase += 2 * math.pi * freq / SAMPLE_RATE
        thud = math.sin(phase) * math.exp(-t * 16.0)
        snap = (rng.uniform(-1.0, 1.0) * 0.45 + math.sin(2 * math.pi * 680.0 * t) * 0.25) * math.exp(-t * 65.0)
        attack = min(1.0, t / 0.002)
        samples.append((thud * 0.8 + snap * 0.5) * attack * 0.8)
    return samples


def gen_type(duration: float = 0.05) -> list[float]:
    rng = random.Random(19)
    n = int(SAMPLE_RATE * duration)
    samples: list[float] = []
    for i in range(n):
        t = i / SAMPLE_RATE
        body = math.sin(2 * math.pi * 460.0 * t) * math.exp(-t * 85.0)
        click = (rng.uniform(-0.5, 0.5) + math.sin(2 * math.pi * 2200.0 * t) * 0.4) * math.exp(-t * 140.0)
        samples.append((body * 0.55 + click * 0.45) * 0.65)
    return samples


def gen_chime(duration: float = 0.46) -> list[float]:
    n = int(SAMPLE_RATE * duration)
    samples: list[float] = []
    for i in range(n):
        t = i / SAMPLE_RATE
        note1 = math.sin(2 * math.pi * 523.25 * t) * math.exp(-t * 8.0)  # C5
        t2 = max(0.0, t - 0.09)
        note2 = (
            math.sin(2 * math.pi * 783.99 * t2) * math.exp(-t2 * 6.5)  # G5
            if t >= 0.09
            else 0.0
        )
        harmonic = 0.2 * math.sin(2 * math.pi * 1567.98 * t2) * math.exp(-t2 * 10.0) if t >= 0.09 else 0.0
        env1 = min(1.0, t / 0.008)
        samples.append((note1 * 0.45 * env1 + (note2 + harmonic) * 0.48) * 0.6)
    return samples


def gen_bgm_loop(bpm: float = 124.0, bars: int = 8) -> list[float]:
    """Minimal, warm dark-tech pulse loop (4 beats/bar) designed to sit cleanly under VO."""
    rng = random.Random(101)
    beat_sec = 60.0 / bpm
    total_beats = bars * 4
    duration = total_beats * beat_sec
    n = int(SAMPLE_RATE * duration)
    samples = [0.0] * n

    bass_notes = [55.0, 55.0, 65.41, 49.0]  # A1, A1, C2, G1
    for beat_idx in range(total_beats):
        bar = beat_idx // 4
        freq = bass_notes[bar % len(bass_notes)]
        beat_start = int(beat_idx * beat_sec * SAMPLE_RATE)

        # Subtle muted sub kick + warm bass pulse on every beat
        beat_samples = int(beat_sec * SAMPLE_RATE)
        for j in range(beat_samples):
            idx = beat_start + j
            if idx >= n:
                break
            t = j / SAMPLE_RATE
            kick_freq = 100.0 * math.exp(-t * 28.0) + 42.0
            kick = math.sin(2 * math.pi * kick_freq * t) * math.exp(-t * 14.0) * 0.32
            bass = math.sin(2 * math.pi * freq * t) * math.exp(-t * 4.5) * 0.22
            # Offbeat soft hi-hat tick
            hat = 0.0
            if j > beat_samples // 2:
                ht = (j - beat_samples // 2) / SAMPLE_RATE
                hat = rng.uniform(-1.0, 1.0) * math.exp(-ht * 90.0) * 0.06
            # Subtle warm chord pad swell per bar
            pad = (
                math.sin(2 * math.pi * (freq * 4) * (idx / SAMPLE_RATE)) * 0.035
                + math.sin(2 * math.pi * (freq * 6) * (idx / SAMPLE_RATE)) * 0.02
            )
            samples[idx] += (kick + bass + hat + pad) * 0.72

    # Tiny fade at loop boundaries to prevent clicks
    fade_len = int(0.015 * SAMPLE_RATE)
    for k in range(fade_len):
        factor = k / fade_len
        samples[k] *= factor
        samples[n - 1 - k] *= factor
    return samples


def main() -> None:
    assets = {
        "sfx_whoosh.wav": gen_whoosh(),
        "sfx_pop.wav": gen_pop(),
        "sfx_click.wav": gen_click(),
        "sfx_stamp.wav": gen_stamp(),
        "sfx_type.wav": gen_type(),
        "sfx_chime.wav": gen_chime(),
        "bgm_default.wav": gen_bgm_loop(),
    }
    for name, data in assets.items():
        target = OUT_DIR / name
        write_wav(target, data)
        print(f"Generated {target} ({len(data) / SAMPLE_RATE:.2f}s)")


if __name__ == "__main__":
    main()
