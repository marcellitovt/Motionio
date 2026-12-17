import React from 'react';
import { AbsoluteFill } from 'remotion';
import { WordHighlightCaption } from '../../components/WordHighlightCaption';
import { SceneSpec, SceneTiming } from '../../data/types';
import { FONTS } from '../../theme/fonts';

interface BespokeStageProps {
  spec: SceneSpec;
  timing: SceneTiming;
  durationInFrames: number;
  bg: string;
  gridColor: string;
  glowColor: string;
  isDark: boolean;
  eyebrowTag: string;
  eyebrowBg: string;
  eyebrowText: string;
  activeCaptionColor: string;
  children: React.ReactNode;
}

export const BespokeStage: React.FC<BespokeStageProps> = ({
  spec,
  timing,
  durationInFrames,
  bg,
  gridColor,
  glowColor,
  isDark,
  eyebrowTag,
  eyebrowBg,
  eyebrowText,
  activeCaptionColor,
  children,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: bg, overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          backgroundImage: `
            linear-gradient(to right, ${gridColor} 1px, transparent 1px),
            linear-gradient(to bottom, ${gridColor} 1px, transparent 1px)
          `,
          backgroundSize: '52px 52px',
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle 540px at 50% 44%, ${glowColor}, transparent 72%)`,
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 76,
          left: 68,
          right: 68,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          zIndex: 40,
        }}
      >
        <div
          style={{
            backgroundColor: eyebrowBg,
            color: eyebrowText,
            padding: '8px 20px',
            borderRadius: 999,
            border: isDark ? '1.5px solid rgba(255,255,255,0.2)' : '2.5px solid #141418',
            fontFamily: FONTS.mono,
            fontSize: 19,
            fontWeight: 800,
            letterSpacing: '0.06em',
          }}
        >
          {eyebrowTag}
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 170,
          bottom: 235,
          left: 68,
          right: 68,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        {children}
      </div>

      <WordHighlightCaption
        spec={spec}
        timing={timing}
        durationInFrames={durationInFrames}
        activeColor={activeCaptionColor}
        spokenColor={isDark ? '#f8fafc' : '#141418'}
        upcomingColor={isDark ? 'rgba(248, 250, 252, 0.45)' : 'rgba(20, 20, 24, 0.45)'}
        fontSize={38}
        bottomPx={116}
        chunkSize={5}
      />
    </AbsoluteFill>
  );
};
