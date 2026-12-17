import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { SceneSpec, SceneTiming, ThemePolarity } from '../data/types';
import { GridBackground } from './GridBackground';
import { KineticCaption } from './KineticCaption';

export interface SceneProps {
  spec: SceneSpec;
  timing: SceneTiming;
  durationInFrames: number;
  accentColor?: string;
}

interface SceneShellProps {
  spec: SceneSpec;
  durationInFrames: number;
  themeOverride?: ThemePolarity;
  accentColor?: string;
  glowOpacity?: number;
  shakeTriggerFrame?: number;
  captionAlign?: 'left' | 'center';
  hideCaption?: boolean;
  children: React.ReactNode;
}

export const SceneShell: React.FC<SceneShellProps> = ({
  spec,
  durationInFrames,
  themeOverride,
  accentColor = '#ff4f28',
  glowOpacity,
  shakeTriggerFrame,
  captionAlign = 'left',
  hideCaption = false,
  children,
}) => {
  const frame = useCurrentFrame();
  const theme = themeOverride ?? spec.theme;

  let shakeX = 0;
  let shakeY = 0;
  if (shakeTriggerFrame !== undefined && frame >= shakeTriggerFrame) {
    const dt = frame - shakeTriggerFrame;
    if (dt < 10) {
      const amp = interpolate(dt, [0, 9], [11, 0]);
      shakeX = Math.sin(dt * 2.7) * amp;
      shakeY = Math.cos(dt * 3.1) * amp * 0.7;
    }
  }

  return (
    <AbsoluteFill>
      <GridBackground
        theme={theme}
        accentColor={accentColor}
        glowOpacity={glowOpacity}
      />

      {/* Micro-camera shake layer on hero stage */}
      <AbsoluteFill
        style={{
          transform: `translate(${shakeX}px, ${shakeY}px)`,
        }}
      >
        {!hideCaption ? (
          <KineticCaption
            spec={spec}
            durationInFrames={durationInFrames}
            themeOverride={theme}
            align={captionAlign}
          />
        ) : null}

        {/* Centered Hero Stage below caption band */}
        <div
          style={{
            position: 'absolute',
            top: 350,
            bottom: 90,
            left: 60,
            right: 60,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {children}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
