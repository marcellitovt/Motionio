import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ThemePolarity } from '../data/types';
import { FONTS } from '../theme/fonts';

interface Window3DProps {
  title: string;
  theme?: ThemePolarity;
  statusText?: string;
  statusColor?: string;
  tiltX?: number;
  tiltY?: number;
  tiltZ?: number;
  width?: number;
  delayFrames?: number;
  accentGlow?: boolean;
  children: React.ReactNode;
}

export const Window3D: React.FC<Window3DProps> = ({
  title,
  theme = 'dark',
  statusText,
  statusColor = '#22c55e',
  tiltX = 4,
  tiltY = -6,
  tiltZ = -1.2,
  width = 900,
  delayFrames = 0,
  accentGlow = true,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: { damping: 16, stiffness: 150, mass: 0.9 },
  });

  const driftY = Math.sin((frame + delayFrames) * 0.055) * 6;
  const driftRotY = Math.sin((frame + delayFrames) * 0.04) * 1.4;

  const translateY = interpolate(enter, [0, 1], [90, 0]) + driftY;
  const scale = interpolate(enter, [0, 1], [0.88, 1]);
  const opacity = interpolate(enter, [0, 0.35], [0, 1], { extrapolateRight: 'clamp' });

  const isDark = theme === 'dark';

  const bg = isDark ? '#141419' : '#ffffff';
  const headerBg = isDark ? '#1b1b22' : '#f4f4f6';
  const borderColor = isDark ? 'rgba(255, 255, 255, 0.14)' : '#16161a';
  const titleColor = isDark ? 'rgba(255, 255, 255, 0.65)' : 'rgba(20, 20, 24, 0.72)';

  const boxShadow = isDark
    ? accentGlow
      ? '0 34px 90px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(255, 79, 40, 0.25), 0 10px 0 rgba(255, 79, 40, 0.35)'
      : '0 32px 80px rgba(0, 0, 0, 0.7)'
    : '10px 12px 0px #16161a, 0 28px 60px rgba(0, 0, 0, 0.14)';

  return (
    <div
      style={{
        width,
        opacity,
        transform: `perspective(1500px) translateY(${translateY}px) scale(${scale}) rotateX(${tiltX}deg) rotateY(${
          tiltY + driftRotY
        }deg) rotateZ(${tiltZ}deg)`,
        transformStyle: 'preserve-3d',
        borderRadius: 24,
        backgroundColor: bg,
        border: `${isDark ? 2 : 3}px solid ${borderColor}`,
        boxShadow,
        overflow: 'hidden',
      }}
    >
      {/* macOS Title Bar */}
      <div
        style={{
          height: 54,
          backgroundColor: headerBg,
          borderBottom: `1.5px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(20,20,24,0.1)'}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 22px',
        }}
      >
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', minWidth: 90 }}>
          <div style={{ width: 14, height: 14, borderRadius: 99, backgroundColor: '#ff5f56' }} />
          <div style={{ width: 14, height: 14, borderRadius: 99, backgroundColor: '#ffbd2e' }} />
          <div style={{ width: 14, height: 14, borderRadius: 99, backgroundColor: '#27c93f' }} />
        </div>

        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 20,
            fontWeight: 600,
            color: titleColor,
            letterSpacing: '-0.02em',
          }}
        >
          {title}
        </div>

        <div
          style={{
            minWidth: 90,
            display: 'flex',
            justifyContent: 'flex-end',
            alignItems: 'center',
          }}
        >
          {statusText ? (
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 17,
                fontWeight: 700,
                color: statusColor,
                display: 'flex',
                alignItems: 'center',
                gap: 7,
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 99,
                  backgroundColor: statusColor,
                  display: 'inline-block',
                }}
              />
              {statusText}
            </div>
          ) : null}
        </div>
      </div>

      {/* Window Body */}
      <div style={{ position: 'relative' }}>{children}</div>
    </div>
  );
};
