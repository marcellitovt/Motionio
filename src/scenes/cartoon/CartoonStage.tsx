import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneSpec, SceneTiming } from '../../data/types';
import { FONTS } from '../../theme/fonts';

export interface CartoonSpeechState {
  isMouthOpen: boolean;
  mouthVariant: 'closed' | 'open' | 'wide';
  isBlinking: boolean;
}

/**
 * Derive frame-accurate lip-sync & blink state directly from Whisper/baseline word windows.
 */
export function useCartoonSpeechState(
  timing: SceneTiming,
  durationInFrames: number,
  isSpeaking: boolean,
  blinkSeed = 0
): CartoonSpeechState {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const blinkPeriod = 88 + (blinkSeed % 23);
  const blinkPhase = (frame + blinkSeed * 19) % blinkPeriod;
  const isBlinking = blinkPhase >= 0 && blinkPhase <= 2;

  if (!isSpeaking) {
    return { isMouthOpen: false, mouthVariant: 'closed', isBlinking };
  }

  let speakingNow = false;
  if (timing.words.length > 0) {
    const baseStart = timing.words[0].startSec;
    const relSec = frame / Math.max(1, fps);
    speakingNow = timing.words.some((w) => {
      const s = Math.max(0, w.startSec - baseStart);
      const e = Math.max(s + 0.08, w.endSec - baseStart);
      return relSec >= s && relSec <= e;
    });
  } else {
    const p = frame / Math.max(1, durationInFrames);
    speakingNow = p > 0.05 && p < 0.92;
  }

  if (!speakingNow) {
    return { isMouthOpen: false, mouthVariant: 'closed', isBlinking };
  }

  const cycle = Math.floor(frame / 3) % 4;
  if (cycle === 1) {
    return { isMouthOpen: true, mouthVariant: 'wide', isBlinking };
  }
  if (cycle === 3) {
    return { isMouthOpen: false, mouthVariant: 'closed', isBlinking };
  }
  return { isMouthOpen: true, mouthVariant: 'open', isBlinking };
}

interface CartoonWordCaptionProps {
  spec: SceneSpec;
  timing: SceneTiming;
  durationInFrames: number;
  bottomPx?: number;
  fontSize?: number;
  chunkSize?: number;
}

/**
 * Sample5 signature subtitle band: bold white outlined text with bright lime-green
 * highlight pill behind the active spoken word.
 */
export const CartoonWordCaption: React.FC<CartoonWordCaptionProps> = ({
  spec,
  timing,
  durationInFrames,
  bottomPx = 195,
  fontSize = 46,
  chunkSize = 5,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const words = React.useMemo(() => {
    if (timing.words.length > 0) {
      const baseStart = timing.words[0].startSec;
      return timing.words.map((w) => ({
        word: w.word,
        relStart: Math.max(0, w.startSec - baseStart),
        relEnd: Math.max(0.08, w.endSec - baseStart),
      }));
    }
    const rawWords = spec.spokenText.split(/\s+/).filter(Boolean);
    const totalSec = durationInFrames / Math.max(1, fps);
    const step = totalSec / Math.max(1, rawWords.length);
    return rawWords.map((word, idx) => ({
      word,
      relStart: idx * step,
      relEnd: (idx + 0.9) * step,
    }));
  }, [timing.words, spec.spokenText, durationInFrames, fps]);

  if (words.length === 0) return null;

  const relSec = frame / Math.max(1, fps);
  let activeIdx = words.findIndex((w) => relSec >= w.relStart && relSec <= w.relEnd);
  if (activeIdx === -1) {
    activeIdx = words.findIndex((w) => relSec < w.relStart);
    if (activeIdx === -1) activeIdx = words.length - 1;
    else activeIdx = Math.max(0, activeIdx - 1);
  }

  const chunkIdx = Math.floor(activeIdx / chunkSize);
  const start = chunkIdx * chunkSize;
  const visible = words.slice(start, start + chunkSize);

  return (
    <div
      style={{
        position: 'absolute',
        left: 60,
        right: 60,
        bottom: bottomPx,
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '10px 14px',
        textAlign: 'center',
        pointerEvents: 'none',
        zIndex: 70,
      }}
    >
      {visible.map((item, i) => {
        const globalIdx = start + i;
        const isCurrent = globalIdx === activeIdx;

        return (
          <span
            key={`${globalIdx}-${item.word}`}
            style={{
              fontFamily: FONTS.sans,
              fontSize,
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
              padding: isCurrent ? '4px 14px' : '4px 2px',
              borderRadius: 10,
              backgroundColor: isCurrent ? '#7bf12b' : 'transparent',
              color: isCurrent ? '#14110e' : '#ffffff',
              textShadow: isCurrent
                ? 'none'
                : '-3px -3px 0 #17120e, 3px -3px 0 #17120e, -3px 3px 0 #17120e, 3px 3px 0 #17120e, 0 5px 12px rgba(0,0,0,0.65)',
              boxShadow: isCurrent ? '0 4px 14px rgba(0, 0, 0, 0.35)' : 'none',
            }}
          >
            {item.word}
          </span>
        );
      })}
    </div>
  );
};

interface CartoonStageProps {
  spec: SceneSpec;
  timing: SceneTiming;
  durationInFrames: number;
  zoomFrom?: number;
  zoomTo?: number;
  panX?: number;
  panY?: number;
  handle?: string;
  vignetteOpacity?: number;
  children: React.ReactNode;
}

/**
 * Full-bleed 9:16 2D cartoon story camera stage with handle tag, gentle camera drift,
 * warm subtle corner vignette, and Sample5 lime-pill word captions.
 */
export const CartoonStage: React.FC<CartoonStageProps> = ({
  spec,
  timing,
  durationInFrames,
  zoomFrom = 1.0,
  zoomTo = 1.03,
  panX = 0,
  panY = 0,
  handle = '@ngacapruktech',
  vignetteOpacity = 0.28,
  children,
}) => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [zoomFrom, zoomTo], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#251c17' }}>
      <AbsoluteFill
        style={{
          transformOrigin: '50% 45%',
          transform: `translate(${panX}px, ${panY}px) scale(${zoom})`,
        }}
      >
        {children}
      </AbsoluteFill>

      {/* Soft edge vignette */}
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          background: `radial-gradient(circle at 50% 46%, transparent 56%, rgba(16, 11, 8, ${vignetteOpacity}) 100%)`,
          zIndex: 55,
        }}
      />

      {/* Top-left subtle handle tag */}
      <div
        style={{
          position: 'absolute',
          top: 56,
          left: 44,
          zIndex: 65,
          pointerEvents: 'none',
          fontFamily: FONTS.sans,
          fontSize: 30,
          fontWeight: 700,
          color: 'rgba(255, 250, 240, 0.72)',
          textShadow: '0 2px 6px rgba(0, 0, 0, 0.65)',
          letterSpacing: '-0.01em',
        }}
      >
        {handle}
      </div>

      <CartoonWordCaption
        spec={spec}
        timing={timing}
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
