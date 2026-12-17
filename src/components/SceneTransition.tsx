import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

interface HalftoneFlashProps {
  triggerFrame: number;
  durationFrames?: number;
  dotColor?: string;
}

export const HalftoneFlash: React.FC<HalftoneFlashProps> = ({
  triggerFrame,
  durationFrames = 14,
  dotColor = '#ff4f28',
}) => {
  const frame = useCurrentFrame();
  if (frame < triggerFrame || frame >= triggerFrame + durationFrames) return null;

  const local = frame - triggerFrame;
  const progress = local / durationFrames;
  const radius = interpolate(progress, [0, 0.45, 1], [2, 22, 0]);
  const opacity = interpolate(progress, [0, 0.35, 1], [0, 0.9, 0]);

  return (
    <AbsoluteFill
      style={{
        opacity,
        backgroundImage: `radial-gradient(${dotColor} ${radius}px, transparent ${radius + 1}px)`,
        backgroundSize: '64px 64px',
        backgroundColor: progress < 0.5 ? 'rgba(255, 79, 40, 0.14)' : 'transparent',
        pointerEvents: 'none',
        zIndex: 45,
      }}
    />
  );
};
