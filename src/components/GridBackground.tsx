import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { ThemePolarity } from '../data/types';

interface GridBackgroundProps {
  theme: ThemePolarity;
  accentColor?: string;
  glowOpacity?: number;
  glowY?: string;
}

export const GridBackground: React.FC<GridBackgroundProps> = ({
  theme,
  accentColor = '#ff4f28',
  glowOpacity = 0.24,
  glowY = '54%',
}) => {
  const frame = useCurrentFrame();
  const pulse = interpolate(Math.sin(frame * 0.08), [-1, 1], [0.88, 1.12]);

  const isDark = theme === 'dark';
  const baseBg = isDark ? '#0b0b0e' : '#f4f0e6';
  const lineColor = isDark ? 'rgba(255, 255, 255, 0.045)' : 'rgba(20, 20, 24, 0.065)';
  const gridSize = 48;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: baseBg,
        overflow: 'hidden',
      }}
    >
      {/* Crisp subtle graph paper grid */}
      <AbsoluteFill
        style={{
          backgroundImage: `
            linear-gradient(to right, ${lineColor} 1px, transparent 1px),
            linear-gradient(to bottom, ${lineColor} 1px, transparent 1px)
          `,
          backgroundSize: `${gridSize}px ${gridSize}px`,
        }}
      />

      {/* Ambient center radial glow */}
      <AbsoluteFill
        style={{
          background: isDark
            ? `radial-gradient(circle 540px at 50% ${glowY}, ${accentColor}${Math.round(
                glowOpacity * pulse * 255
              )
                .toString(16)
                .padStart(2, '0')}, transparent 72%)`
            : `radial-gradient(circle 600px at 50% ${glowY}, rgba(255, 255, 255, 0.65), transparent 72%)`,
        }}
      />

      {/* Subtle cinematic edge vignette */}
      <AbsoluteFill
        style={{
          background: isDark
            ? 'radial-gradient(circle at 50% 50%, transparent 55%, rgba(0, 0, 0, 0.65) 100%)'
            : 'radial-gradient(circle at 50% 50%, transparent 62%, rgba(210, 202, 188, 0.45) 100%)',
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};
