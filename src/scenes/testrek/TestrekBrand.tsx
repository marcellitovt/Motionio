import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { SceneSpec, SceneTiming } from '../../data/types';
import { FONTS } from '../../theme/fonts';

export const TESTREK_COLORS = {
  cosmicDark: '#1A0033',
  cosmicDeep: '#110022',
  cosmicCard: '#240846',
  cosmicCardInner: '#1A0536',
  lightCanvas: '#FFFFFF',
  lavenderCanvas: '#FAF5FF',
  brandPurple: '#7127BA',
  brandPurpleHover: '#5A1F94',
  logoPurpleLight: '#6301B6',
  logoPurpleDark: '#A855F7',
  vibrantViolet: '#9333EA',
  softLavender: '#C4B5FD',
  electricCyan: '#00F6FF',
  ctaPlumText: '#1A0B2E',
  logoTeal: '#01B6B4',
  logoTealBright: '#14E8E5',
  yellowUnderline: '#FACC15',
  pinkKicker: '#EC4899',
  optimaIndigo: '#4F46E5',
  optimaCyan: '#06B6D4',
  emeraldValid: '#10B981',
  dangerRed: '#EF4444',
  warningAmber: '#F59E0B',
  inkDark: '#111827',
  inkBody: '#374151',
  inkMuted: '#6B7280',
} as const;

interface TestrekLogoProps {
  iconSize?: number;
  wordmarkSize?: number;
  showWordmark?: boolean;
  onDark?: boolean;
}

/**
 * Vector recreation of https://testrek.id/testrek-logo-icon.svg + two-tone TESTREK lockup:
 * Symmetrical hexagonal circuit-labyrinth shield with Cyan-Teal outer chevron facets
 * and Brand Purple central 'T' pillars, paired with TEST (Purple) + REK (Cyan-Teal).
 */
export const TestrekLogo: React.FC<TestrekLogoProps> = ({
  iconSize = 48,
  wordmarkSize = 30,
  showWordmark = true,
  onDark = true,
}) => {
  const purpleStroke = onDark ? TESTREK_COLORS.logoPurpleDark : TESTREK_COLORS.logoPurpleLight;
  const tealStroke = onDark ? TESTREK_COLORS.logoTealBright : TESTREK_COLORS.logoTeal;
  const wordTestColor = onDark ? '#B266FF' : TESTREK_COLORS.logoPurpleLight;
  const wordRekColor = onDark ? TESTREK_COLORS.logoTealBright : TESTREK_COLORS.logoTeal;

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: Math.round(iconSize * 0.26),
      }}
    >
      <svg
        width={iconSize}
        height={Math.round(iconSize * 1.1)}
        viewBox="0 0 120 132"
        fill="none"
      >
        {/* Outer Cyan-Teal Upper Left & Right Nested Chevron Facets */}
        <path
          d="M54 9 L14 32 L14 64 L24 64 L24 38 L54 21 Z"
          fill={tealStroke}
        />
        <path
          d="M54 27 L30 41 L30 64 L39 64 L39 46 L54 37 Z"
          fill={tealStroke}
        />
        <path
          d="M66 9 L106 32 L106 64 L96 64 L96 38 L66 21 Z"
          fill={tealStroke}
        />
        <path
          d="M66 27 L90 41 L90 64 L81 64 L81 46 L66 37 Z"
          fill={tealStroke}
        />

        {/* Lower Outer Cyan-Teal Hexagonal Corner Brackets */}
        <path
          d="M14 78 L14 97 L46 116 L46 105 L24 92 L24 78 Z"
          fill={tealStroke}
        />
        <path
          d="M106 78 L106 97 L74 116 L74 105 L96 92 L96 78 Z"
          fill={tealStroke}
        />

        {/* Central Purple Hexagonal 'T' Crossbar & Twin Vertical Pillars */}
        <path
          d="M28 66 H56 V121 L47 116 V76 H28 Z"
          fill={purpleStroke}
        />
        <path
          d="M92 66 H64 V121 L73 116 V76 H92 Z"
          fill={purpleStroke}
        />
        <path
          d="M57 12 L60 10 L63 12 V124 L60 126 L57 124 Z"
          fill={purpleStroke}
        />
      </svg>

      {showWordmark ? (
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: wordmarkSize,
            fontWeight: 800,
            letterSpacing: '0.04em',
            lineHeight: 1,
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <span style={{ color: wordTestColor }}>TEST</span>
          <span style={{ color: wordRekColor }}>REK</span>
        </div>
      ) : null}
    </div>
  );
};

/**
 * Flowing 3D wireframe sine-wave ribbons matching https://testrek.id/ornament.png
 * across the lower half of #1A0033 dark sections.
 */
export const CosmicWaveMesh: React.FC = () => {
  const frame = useCurrentFrame();
  const lines = Array.from({ length: 14 }, (_, idx) => idx);

  return (
    <svg
      width="1080"
      height="1920"
      viewBox="0 0 1080 1920"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
      }}
    >
      <defs>
        <linearGradient id="testrekWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.46" />
          <stop offset="52%" stopColor="#C026D3" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#00F6FF" stopOpacity="0.36" />
        </linearGradient>
      </defs>

      {lines.map((i) => {
        const phase = frame * 0.025 + i * 0.24;
        const baseY = 1040 + i * 38;
        const c1y = baseY - 170 + Math.sin(phase) * 28 - i * 8;
        const c2y = baseY + 195 + Math.cos(phase * 0.9) * 26 + i * 6;
        const endY = baseY - 40 + Math.sin(phase + 1.1) * 20;
        const d = `M -60 ${baseY} C 310 ${c1y}, 730 ${c2y}, 1140 ${endY}`;
        return (
          <path
            key={i}
            d={d}
            fill="none"
            stroke="url(#testrekWaveGrad)"
            strokeWidth={1.7}
            opacity={0.32 + (i % 4) * 0.08}
          />
        );
      })}
    </svg>
  );
};

/**
 * Subtle decorative 4x4 dot matrices & soft cyan/lavender ambient glows
 * matching testrek.id's light sections (Why Choose Us & Formulir Kontak).
 */
export const LightSectionDecor: React.FC<{ lavenderTint?: boolean }> = ({
  lavenderTint = false,
}) => {
  const dots = Array.from({ length: 16 }, (_, idx) => idx);

  const renderDotMatrix = (top: number, left?: number, right?: number) => (
    <div
      style={{
        position: 'absolute',
        top,
        left,
        right,
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 14px)',
        gap: 14,
        opacity: 0.45,
        pointerEvents: 'none',
      }}
    >
      {dots.map((d) => (
        <div
          key={d}
          style={{
            width: 7,
            height: 7,
            borderRadius: 99,
            backgroundColor: '#CBD5E1',
          }}
        />
      ))}
    </div>
  );

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <AbsoluteFill
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(113, 39, 186, 0.045) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(113, 39, 186, 0.045) 1px, transparent 1px)
          `,
          backgroundSize: '56px 56px',
        }}
      />
      <AbsoluteFill
        style={{
          background: lavenderTint
            ? 'radial-gradient(circle 620px at 50% 45%, rgba(147, 51, 234, 0.09), transparent 72%)'
            : 'radial-gradient(circle 600px at 82% 78%, rgba(6, 182, 212, 0.11), transparent 70%), radial-gradient(circle 540px at 20% 28%, rgba(113, 39, 186, 0.08), transparent 70%)',
        }}
      />
      {renderDotMatrix(420, 26, undefined)}
      {renderDotMatrix(1280, undefined, 26)}
    </AbsoluteFill>
  );
};

/**
 * Highlights a headline word with testrek.id's signature #FACC15 golden underline bar.
 */
export const YellowUnderlineWord: React.FC<{
  children: React.ReactNode;
  color?: string;
  delayFrames?: number;
}> = ({ children, color, delayFrames = 8 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const grow = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: { damping: 16, stiffness: 190 },
  });

  return (
    <span
      style={{
        position: 'relative',
        display: 'inline-block',
        color,
        paddingBottom: 4,
      }}
    >
      {children}
      <span
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: -2,
          height: 6,
          borderRadius: 99,
          backgroundColor: TESTREK_COLORS.yellowUnderline,
          transform: `scaleX(${interpolate(grow, [0, 1], [0, 1])})`,
          transformOrigin: 'left center',
        }}
      />
    </span>
  );
};

interface TestrekWindowProps {
  title: string;
  isDark: boolean;
  statusText?: string;
  statusColor?: string;
  width?: number;
  tiltX?: number;
  tiltY?: number;
  tiltZ?: number;
  delayFrames?: number;
  children: React.ReactNode;
}

/**
 * 3D floating SaaS browser/dashboard card styled directly with Testrek's
 * Cosmic Purple (#240846) and Crisp White (#FFFFFF rounded-3xl shadow-2xl) tokens.
 */
export const TestrekWindow: React.FC<TestrekWindowProps> = ({
  title,
  isDark,
  statusText,
  statusColor = TESTREK_COLORS.emeraldValid,
  width = 910,
  tiltX = 3.5,
  tiltY = -4.5,
  tiltZ = -0.8,
  delayFrames = 0,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: { damping: 16, stiffness: 155, mass: 0.9 },
  });

  const driftY = Math.sin((frame + delayFrames) * 0.05) * 5;
  const driftRotY = Math.sin((frame + delayFrames) * 0.038) * 1.2;

  const translateY = interpolate(enter, [0, 1], [72, 0]) + driftY;
  const scale = interpolate(enter, [0, 1], [0.9, 1]);
  const opacity = interpolate(enter, [0, 0.35], [0, 1], { extrapolateRight: 'clamp' });

  const bg = isDark ? 'rgba(34, 8, 68, 0.94)' : '#FFFFFF';
  const headerBg = isDark ? 'rgba(20, 3, 43, 0.95)' : '#F8F5FF';
  const borderColor = isDark
    ? 'rgba(168, 85, 247, 0.42)'
    : 'rgba(113, 39, 186, 0.22)';
  const boxShadow = isDark
    ? '0 34px 85px rgba(0, 0, 0, 0.68), 0 0 0 1px rgba(0, 246, 255, 0.16), 0 14px 40px rgba(113, 39, 186, 0.34)'
    : '0 28px 65px rgba(113, 39, 186, 0.16), 0 10px 24px rgba(17, 24, 39, 0.06)';

  return (
    <div
      style={{
        width,
        opacity,
        transform: `perspective(1500px) translateY(${translateY}px) scale(${scale}) rotateX(${tiltX}deg) rotateY(${
          tiltY + driftRotY
        }deg) rotateZ(${tiltZ}deg)`,
        borderRadius: 28,
        backgroundColor: bg,
        border: `2.5px solid ${borderColor}`,
        boxShadow,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          height: 54,
          backgroundColor: headerBg,
          borderBottom: `1.5px solid ${
            isDark ? 'rgba(168, 85, 247, 0.22)' : 'rgba(113, 39, 186, 0.12)'
          }`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 22px',
        }}
      >
        <div style={{ display: 'flex', gap: 9, alignItems: 'center', minWidth: 80 }}>
          <div style={{ width: 13, height: 13, borderRadius: 99, backgroundColor: '#FF5F56' }} />
          <div style={{ width: 13, height: 13, borderRadius: 99, backgroundColor: '#FFBD2E' }} />
          <div style={{ width: 13, height: 13, borderRadius: 99, backgroundColor: '#27C93F' }} />
        </div>

        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 18,
            fontWeight: 700,
            color: isDark ? 'rgba(243, 232, 255, 0.85)' : TESTREK_COLORS.brandPurple,
            backgroundColor: isDark
              ? 'rgba(113, 39, 186, 0.28)'
              : 'rgba(113, 39, 186, 0.08)',
            padding: '5px 16px',
            borderRadius: 999,
          }}
        >
          {title}
        </div>

        <div
          style={{
            minWidth: 80,
            display: 'flex',
            justifyContent: 'flex-end',
            alignItems: 'center',
          }}
        >
          {statusText ? (
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 16,
                fontWeight: 700,
                color: statusColor,
                display: 'flex',
                alignItems: 'center',
                gap: 7,
              }}
            >
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: 99,
                  backgroundColor: statusColor,
                  boxShadow: `0 0 10px ${statusColor}`,
                  display: 'inline-block',
                }}
              />
              {statusText}
            </div>
          ) : null}
        </div>
      </div>

      <div style={{ position: 'relative' }}>{children}</div>
    </div>
  );
};

interface KaraokeBarProps {
  spec: SceneSpec;
  timing: SceneTiming;
  durationInFrames: number;
  isDark: boolean;
}

/**
 * High-contrast frosted subtitle pill band at the bottom of the 1080x1920 frame
 * highlighting each spoken word in Electric Cyan (#00F6FF) on dark scenes
 * or Brand Purple (#7127BA) on light scenes.
 */
const TestrekKaraokeBar: React.FC<KaraokeBarProps> = ({
  spec,
  timing,
  durationInFrames,
  isDark,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const chunkSize = 5;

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
        left: 58,
        right: 58,
        bottom: 86,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 55,
      }}
    >
      <div
        style={{
          backgroundColor: isDark
            ? 'rgba(17, 0, 34, 0.86)'
            : 'rgba(255, 255, 255, 0.95)',
          border: isDark
            ? '2px solid rgba(0, 246, 255, 0.28)'
            : '2px solid rgba(113, 39, 186, 0.22)',
          boxShadow: isDark
            ? '0 14px 36px rgba(0, 0, 0, 0.55)'
            : '0 14px 34px rgba(113, 39, 186, 0.14)',
          borderRadius: 24,
          padding: '16px 28px',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '8px 12px',
          maxWidth: 940,
        }}
      >
        {visible.map((item, i) => {
          const globalIdx = start + i;
          const isCurrent = globalIdx === activeIdx;
          const isPast = globalIdx < activeIdx;

          let bg = 'transparent';
          let color = isDark
            ? 'rgba(243, 232, 255, 0.46)'
            : 'rgba(17, 24, 39, 0.42)';

          if (isCurrent) {
            bg = isDark
              ? TESTREK_COLORS.electricCyan
              : TESTREK_COLORS.brandPurple;
            color = isDark ? TESTREK_COLORS.ctaPlumText : '#FFFFFF';
          } else if (isPast) {
            color = isDark ? '#FFFFFF' : TESTREK_COLORS.inkDark;
          }

          return (
            <span
              key={`${globalIdx}-${item.word}`}
              style={{
                fontFamily: FONTS.sans,
                fontSize: 35,
                fontWeight: 800,
                color,
                backgroundColor: bg,
                padding: isCurrent ? '3px 13px' : '3px 4px',
                borderRadius: 12,
                lineHeight: 1.22,
                letterSpacing: '-0.02em',
              }}
            >
              {item.word}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export interface TestrekStageProps {
  spec: SceneSpec;
  timing: SceneTiming;
  durationInFrames: number;
  isDark: boolean;
  lavenderTint?: boolean;
  kickerText: string;
  kickerColor?: string;
  kickerBg?: string;
  headline: React.ReactNode;
  subheadline?: string;
  shakeTriggerFrame?: number;
  children: React.ReactNode;
}

/**
 * Master 1080x1920 stage wrapper replicating testrek.id's dual-theme design:
 * - Top eyebrow kicker + Testrek brand mark
 * - Bold 2-line display headline with yellow underline / cyan accents
 * - Centered 3D hero viewport
 * - Word-synced bottom karaoke subtitle pill bar
 */
export const TestrekStage: React.FC<TestrekStageProps> = ({
  spec,
  timing,
  durationInFrames,
  isDark,
  lavenderTint = false,
  kickerText,
  kickerColor,
  kickerBg,
  headline,
  subheadline,
  shakeTriggerFrame,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 180 },
  });

  let shakeX = 0;
  let shakeY = 0;
  if (shakeTriggerFrame !== undefined && frame >= shakeTriggerFrame) {
    const dt = frame - shakeTriggerFrame;
    if (dt < 10) {
      const amp = interpolate(dt, [0, 9], [10, 0]);
      shakeX = Math.sin(dt * 2.7) * amp;
      shakeY = Math.cos(dt * 3.1) * amp * 0.7;
    }
  }

  const canvasBg = isDark
    ? TESTREK_COLORS.cosmicDark
    : lavenderTint
      ? TESTREK_COLORS.lavenderCanvas
      : TESTREK_COLORS.lightCanvas;

  const defaultKickerBg = isDark
    ? 'rgba(113, 39, 186, 0.36)'
    : 'rgba(113, 39, 186, 0.1)';
  const defaultKickerText = isDark
    ? TESTREK_COLORS.electricCyan
    : TESTREK_COLORS.brandPurple;

  return (
    <AbsoluteFill style={{ backgroundColor: canvasBg, overflow: 'hidden' }}>
      {isDark ? (
        <>
          <AbsoluteFill
            style={{
              background:
                'radial-gradient(circle 620px at 50% 24%, rgba(113, 39, 186, 0.34), transparent 72%), radial-gradient(circle 520px at 85% 75%, rgba(0, 246, 255, 0.11), transparent 70%)',
            }}
          />
          <CosmicWaveMesh />
        </>
      ) : (
        <LightSectionDecor lavenderTint={lavenderTint} />
      )}

      <AbsoluteFill
        style={{
          transform: `translate(${shakeX}px, ${shakeY}px)`,
        }}
      >
        {/* Top Bar: Eyebrow Kicker + Testrek Brand Lockup */}
        <div
          style={{
            position: 'absolute',
            top: 66,
            left: 60,
            right: 60,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            zIndex: 40,
            opacity: interpolate(headerSpring, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(headerSpring, [0, 1], [-16, 0])}px)`,
          }}
        >
          <div
            style={{
              backgroundColor: kickerBg ?? defaultKickerBg,
              color: kickerColor ?? defaultKickerText,
              border: isDark
                ? '1.5px solid rgba(0, 246, 255, 0.32)'
                : '1.5px solid rgba(113, 39, 186, 0.25)',
              padding: '8px 20px',
              borderRadius: 999,
              fontFamily: FONTS.mono,
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: '0.08em',
            }}
          >
            {kickerText}
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              backgroundColor: isDark
                ? 'rgba(17, 0, 34, 0.65)'
                : 'rgba(255, 255, 255, 0.9)',
              border: isDark
                ? '1.5px solid rgba(168, 85, 247, 0.3)'
                : '1.5px solid rgba(113, 39, 186, 0.16)',
              padding: '7px 16px',
              borderRadius: 999,
            }}
          >
            <TestrekLogo
              iconSize={28}
              wordmarkSize={20}
              onDark={isDark}
              showWordmark
            />
          </div>
        </div>

        {/* Display Headline Band */}
        <div
          style={{
            position: 'absolute',
            top: 164,
            left: 60,
            right: 60,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: 12,
            zIndex: 35,
            opacity: interpolate(headerSpring, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(headerSpring, [0, 1], [18, 0])}px)`,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 50,
              fontWeight: 800,
              lineHeight: 1.14,
              letterSpacing: '-0.025em',
              color: isDark ? '#FFFFFF' : TESTREK_COLORS.inkDark,
              maxWidth: 950,
            }}
          >
            {headline}
          </div>
          {subheadline ? (
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 23,
                fontWeight: 600,
                color: isDark
                  ? 'rgba(221, 214, 254, 0.85)'
                  : TESTREK_COLORS.inkMuted,
                maxWidth: 880,
              }}
            >
              {subheadline}
            </div>
          ) : null}
        </div>

        {/* Centered 3D Hero Stage */}
        <div
          style={{
            position: 'absolute',
            top: 292,
            bottom: 268,
            left: 56,
            right: 56,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 25,
          }}
        >
          {children}
        </div>

        {/* Bottom Word-Synced Karaoke Subtitle Pill Bar */}
        <TestrekKaraokeBar
          spec={spec}
          timing={timing}
          durationInFrames={durationInFrames}
          isDark={isDark}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
