import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTS } from '../../theme/fonts';

interface CompareHudPillProps {
  fakeLabel: string;
  fakeValue: string;
  realLabel: string;
  realValue: string;
}

/**
 * Top Sample5 comparison HUD: "Ngakunya ..." / "Aslinya ...".
 */
export const CompareHudPill: React.FC<CompareHudPillProps> = ({
  fakeLabel,
  fakeValue,
  realLabel,
  realValue,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const row1 = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14, stiffness: 200 } });
  const row2 = spring({ frame: Math.max(0, frame - 26), fps, config: { damping: 14, stiffness: 200 } });

  return (
    <div
      style={{
        position: 'absolute',
        top: 132,
        left: 72,
        right: 72,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 14,
        zIndex: 62,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 740,
          borderRadius: 20,
          backgroundColor: 'rgba(28, 22, 19, 0.88)',
          border: '3px solid rgba(255, 245, 230, 0.2)',
          padding: '16px 28px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          opacity: interpolate(row1, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(row1, [0, 1], [-18, 0])}px)`,
        }}
      >
        <span style={{ fontFamily: FONTS.sans, fontSize: 30, fontWeight: 700, color: '#cbd5e1' }}>
          {fakeLabel}
        </span>
        <span style={{ fontFamily: FONTS.sans, fontSize: 34, fontWeight: 800, color: '#fde68a' }}>
          {fakeValue}
        </span>
      </div>

      <div
        style={{
          width: '100%',
          maxWidth: 740,
          borderRadius: 20,
          backgroundColor: 'rgba(28, 22, 19, 0.92)',
          border: '3px solid rgba(123, 241, 43, 0.45)',
          padding: '16px 28px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          opacity: interpolate(row2, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(row2, [0, 1], [-16, 0])}px)`,
        }}
      >
        <span style={{ fontFamily: FONTS.sans, fontSize: 30, fontWeight: 700, color: '#cbd5e1' }}>
          {realLabel}
        </span>
        <span style={{ fontFamily: FONTS.sans, fontSize: 34, fontWeight: 800, color: '#86efac' }}>
          {realValue}
        </span>
      </div>
    </div>
  );
};

interface TimePillBannerProps {
  text: string;
}

export const TimePillBanner: React.FC<TimePillBannerProps> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 14, stiffness: 200 } });

  return (
    <div
      style={{
        position: 'absolute',
        top: 138,
        left: '50%',
        transform: `translate(-50%, ${interpolate(pop, [0, 1], [-14, 0])}px)`,
        opacity: interpolate(pop, [0, 1], [0, 1]),
        borderRadius: 999,
        backgroundColor: 'rgba(30, 24, 20, 0.88)',
        border: '3px solid rgba(255, 245, 230, 0.25)',
        padding: '14px 38px',
        fontFamily: FONTS.sans,
        fontSize: 36,
        fontWeight: 800,
        color: '#faf4e8',
        zIndex: 62,
        pointerEvents: 'none',
      }}
    >
      {text}
    </div>
  );
};

interface FloatingScreenCardProps {
  header: string;
  title: string;
  subtitle?: string;
  badgeText?: string;
  headerBg?: string;
  left?: number;
  right?: number;
  top?: number;
  maxWidth?: number;
  delayFrames?: number;
  accentTone?: 'teal' | 'red' | 'amber' | 'green';
}

/**
 * Sample5 translucent/outlined smartphone screen popup ("TRANSFER MASUK", "Grup Keluarga", "SALDO TABUNGAN").
 */
export const FloatingScreenCard: React.FC<FloatingScreenCardProps> = ({
  header,
  title,
  subtitle,
  badgeText,
  headerBg = '#244d47',
  left,
  right,
  top = 240,
  maxWidth = 610,
  delayFrames = 10,
  accentTone = 'teal',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: { damping: 14, stiffness: 210 },
  });

  const accentMap = {
    teal: '#0f766e',
    red: '#b91c1c',
    amber: '#b45309',
    green: '#15803d',
  }[accentTone];

  return (
    <div
      style={{
        position: 'absolute',
        top,
        left,
        right,
        width: '86%',
        maxWidth,
        borderRadius: 34,
        backgroundColor: '#3a424d',
        border: '6px solid #241b16',
        padding: 16,
        boxShadow: '0 18px 40px rgba(0, 0, 0, 0.38)',
        opacity: interpolate(pop, [0, 1], [0, 1]),
        transform: `translateY(${interpolate(pop, [0, 1], [24, 0])}px) scale(${interpolate(pop, [0, 1], [0.92, 1])})`,
        zIndex: 61,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          borderRadius: 22,
          backgroundColor: '#f5f1e6',
          border: '4px solid #241b16',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            backgroundColor: headerBg,
            padding: '16px 26px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: '0.06em',
              color: '#f8fafc',
              textTransform: 'uppercase',
            }}
          >
            {header}
          </span>
          {badgeText ? (
            <span
              style={{
                borderRadius: 999,
                padding: '4px 12px',
                backgroundColor: 'rgba(255,255,255,0.18)',
                fontFamily: FONTS.mono,
                fontSize: 18,
                fontWeight: 700,
                color: '#ffffff',
              }}
            >
              {badgeText}
            </span>
          ) : null}
        </div>

        <div
          style={{
            padding: '30px 28px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: 10,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 46,
              fontWeight: 800,
              color: accentMap,
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
            }}
          >
            {title}
          </div>
          {subtitle ? (
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 26,
                fontWeight: 700,
                color: '#475569',
                lineHeight: 1.35,
              }}
            >
              {subtitle}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

interface CartoonSpeechBubbleProps {
  text: string;
  top: number;
  left?: number;
  right?: number;
  tailSide?: 'left' | 'right' | 'center';
  delayFrames?: number;
  maxWidth?: number;
}

export const CartoonSpeechBubble: React.FC<CartoonSpeechBubbleProps> = ({
  text,
  top,
  left,
  right,
  tailSide = 'left',
  delayFrames = 12,
  maxWidth = 680,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: { damping: 13, stiffness: 220 },
  });

  const tailLeft = tailSide === 'left' ? '22%' : tailSide === 'right' ? '74%' : '50%';

  return (
    <div
      style={{
        position: 'absolute',
        top,
        left,
        right,
        maxWidth,
        borderRadius: 28,
        backgroundColor: '#faf4e8',
        border: '5px solid #241b16',
        padding: '24px 32px',
        boxShadow: '0 10px 26px rgba(0, 0, 0, 0.28)',
        opacity: interpolate(pop, [0, 1], [0, 1]),
        transform: `scale(${interpolate(pop, [0, 1], [0.88, 1])})`,
        zIndex: 61,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          fontFamily: FONTS.sans,
          fontSize: 36,
          fontWeight: 800,
          color: '#1e1612',
          lineHeight: 1.25,
          textAlign: 'center',
        }}
      >
        {text}
      </div>

      {/* Bottom comic speech pointer */}
      <svg
        width="56"
        height="42"
        viewBox="0 0 56 42"
        style={{
          position: 'absolute',
          bottom: -38,
          left: tailLeft,
          transform: 'translateX(-50%)',
        }}
      >
        <polygon points="8,0 44,0 14,38" fill="#faf4e8" />
        <polyline points="8,0 14,38 44,0" fill="none" stroke="#241b16" strokeWidth="5" strokeLinejoin="round" />
      </svg>
    </div>
  );
};

interface CartoonThoughtBubbleProps {
  top: number;
  left: number;
  width?: number;
  height?: number;
  delayFrames?: number;
  children: React.ReactNode;
}

export const CartoonThoughtBubble: React.FC<CartoonThoughtBubbleProps> = ({
  top,
  left,
  width = 360,
  height = 290,
  delayFrames = 10,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: { damping: 14, stiffness: 200 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        top,
        left,
        width,
        height: height + 90,
        opacity: interpolate(pop, [0, 1], [0, 1]),
        transform: `scale(${interpolate(pop, [0, 1], [0.85, 1])})`,
        transformOrigin: '60% 100%',
        zIndex: 60,
        pointerEvents: 'none',
      }}
    >
      {/* Cloud container */}
      <div
        style={{
          position: 'relative',
          width,
          height,
          borderRadius: 999,
          backgroundColor: '#faf4e8',
          border: '6px solid #241b16',
          boxShadow: '0 14px 30px rgba(0, 0, 0, 0.3)',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {children}
      </div>
      {/* Ascending thought circles */}
      <div
        style={{
          position: 'absolute',
          bottom: 44,
          left: width * 0.62,
          width: 34,
          height: 34,
          borderRadius: 999,
          backgroundColor: '#faf4e8',
          border: '5px solid #241b16',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 10,
          left: width * 0.72,
          width: 22,
          height: 22,
          borderRadius: 999,
          backgroundColor: '#faf4e8',
          border: '4.5px solid #241b16',
        }}
      />
    </div>
  );
};
