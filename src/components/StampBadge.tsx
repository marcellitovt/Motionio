import React from 'react';
import { Check } from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTS } from '../theme/fonts';

interface StampBadgeProps {
  label: string;
  triggerFrame: number;
  variant?: 'green' | 'red' | 'gold' | 'dark';
  rotateDeg?: number;
  fontSize?: number;
  showCheck?: boolean;
  style?: React.CSSProperties;
}

const VARIANT_STYLES: Record<
  NonNullable<StampBadgeProps['variant']>,
  { bg: string; color: string; border: string; shadow: string }
> = {
  green: {
    bg: '#16a34a',
    color: '#ffffff',
    border: '#86efac',
    shadow: '0 14px 35px rgba(22, 163, 74, 0.45)',
  },
  red: {
    bg: '#dc2626',
    color: '#ffffff',
    border: '#fca5a5',
    shadow: '0 14px 35px rgba(220, 38, 38, 0.48)',
  },
  gold: {
    bg: '#facc15',
    color: '#141418',
    border: '#fef08a',
    shadow: '0 14px 35px rgba(250, 204, 21, 0.35)',
  },
  dark: {
    bg: '#141418',
    color: '#ffffff',
    border: 'rgba(255,255,255,0.28)',
    shadow: '0 14px 35px rgba(0, 0, 0, 0.45)',
  },
};

export const StampBadge: React.FC<StampBadgeProps> = ({
  label,
  triggerFrame,
  variant = 'green',
  rotateDeg = -5,
  fontSize = 36,
  showCheck = false,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < triggerFrame) return null;

  const slam = spring({
    frame: frame - triggerFrame,
    fps,
    config: { damping: 11, stiffness: 320, mass: 0.7 },
  });

  const scale = interpolate(slam, [0, 1], [1.9, 1]);
  const opacity = interpolate(slam, [0, 0.25], [0, 1], { extrapolateRight: 'clamp' });
  const palette = VARIANT_STYLES[variant];

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '14px 32px',
        borderRadius: 18,
        backgroundColor: palette.bg,
        color: palette.color,
        border: `3px solid ${palette.border}`,
        boxShadow: palette.shadow,
        fontFamily: FONTS.sans,
        fontSize,
        fontWeight: 800,
        letterSpacing: '0.03em',
        textTransform: 'uppercase',
        opacity,
        transform: `rotate(${rotateDeg}deg) scale(${scale})`,
        whiteSpace: 'nowrap',
        zIndex: 40,
        ...style,
      }}
    >
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
        {label}
        {showCheck ? <Check size={Math.round(fontSize * 0.9)} strokeWidth={3.4} /> : null}
      </span>
    </div>
  );
};
