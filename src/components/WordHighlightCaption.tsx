import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneSpec, SceneTiming } from '../data/types';
import { FONTS } from '../theme/fonts';

interface WordHighlightCaptionProps {
  spec: SceneSpec;
  timing: SceneTiming;
  durationInFrames: number;
  activeColor: string;
  spokenColor: string;
  upcomingColor: string;
  fontSize?: number;
  bottomPx?: number;
  chunkSize?: number;
}

export const WordHighlightCaption: React.FC<WordHighlightCaptionProps> = ({
  spec,
  timing,
  durationInFrames,
  activeColor,
  spokenColor,
  upcomingColor,
  fontSize = 38,
  bottomPx = 128,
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
        left: 72,
        right: 72,
        bottom: bottomPx,
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '8px 14px',
        textAlign: 'center',
        pointerEvents: 'none',
        zIndex: 50,
      }}
    >
      {visible.map((item, i) => {
        const globalIdx = start + i;
        const isCurrent = globalIdx === activeIdx;
        const isPast = globalIdx < activeIdx;
        const color = isCurrent ? activeColor : isPast ? spokenColor : upcomingColor;

        return (
          <span
            key={`${globalIdx}-${item.word}`}
            style={{
              fontFamily: FONTS.sans,
              fontSize,
              fontWeight: 800,
              color,
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
              textShadow: '0 2px 12px rgba(0, 0, 0, 0.14)',
            }}
          >
            {item.word}
          </span>
        );
      })}
    </div>
  );
};
