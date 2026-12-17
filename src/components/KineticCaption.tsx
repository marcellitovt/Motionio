import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CaptionStyle, CaptionToken, SceneSpec, ThemePolarity } from '../data/types';
import { FONTS } from '../theme/fonts';

interface KineticCaptionProps {
  spec: SceneSpec;
  durationInFrames: number;
  themeOverride?: ThemePolarity;
  align?: 'left' | 'center';
}

function getTokenAppearance(
  style: CaptionStyle | undefined,
  theme: ThemePolarity
): React.CSSProperties {
  const isDark = theme === 'dark';

  switch (style) {
    case 'serifItalic':
      return {
        fontFamily: FONTS.serifItalic,
        fontStyle: 'italic',
        fontWeight: 700,
        color: isDark ? '#ff5b37' : '#e03e1a',
        padding: '0 4px',
      };
    case 'pillGreen':
      return {
        fontFamily: FONTS.sans,
        fontWeight: 800,
        color: '#ffffff',
        backgroundColor: '#16a34a',
        padding: '6px 22px',
        borderRadius: 16,
        boxShadow: isDark
          ? '0 8px 24px rgba(22, 163, 74, 0.35)'
          : '0 6px 18px rgba(22, 163, 74, 0.25)',
        display: 'inline-block',
      };
    case 'pillRed':
      return {
        fontFamily: FONTS.sans,
        fontWeight: 800,
        color: '#ffffff',
        backgroundColor: '#e63b1c',
        padding: '6px 22px',
        borderRadius: 16,
        boxShadow: isDark
          ? '0 8px 24px rgba(230, 59, 28, 0.38)'
          : '0 6px 18px rgba(230, 59, 28, 0.25)',
        display: 'inline-block',
      };
    case 'pillDark':
      return {
        fontFamily: FONTS.sans,
        fontWeight: 800,
        color: '#ffffff',
        backgroundColor: isDark ? '#25252e' : '#141418',
        border: isDark ? '1.5px solid rgba(255,255,255,0.22)' : 'none',
        padding: '6px 22px',
        borderRadius: 16,
        display: 'inline-block',
      };
    case 'highlight':
      return {
        fontFamily: FONTS.sans,
        fontWeight: 800,
        color: '#141418',
        backgroundColor: '#facc15',
        padding: '4px 18px',
        borderRadius: 14,
        display: 'inline-block',
      };
    case 'normal':
    default:
      return {
        fontFamily: FONTS.sans,
        fontWeight: 800,
        color: isDark ? '#f5f3ed' : '#141418',
      };
  }
}

export const KineticCaption: React.FC<KineticCaptionProps> = ({
  spec,
  durationInFrames,
  themeOverride,
  align = 'left',
}) => {
  const activeTheme = themeOverride ?? spec.theme;
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = Math.min(1, frame / Math.max(1, durationInFrames));

  const activeGroup =
    spec.captionGroups.find(
      (g) => progress >= g.startProgress && progress < g.endProgress
    ) ?? spec.captionGroups[spec.captionGroups.length - 1];

  if (!activeGroup) return null;

  const groupStartFrame = Math.floor(activeGroup.startProgress * durationInFrames);
  const localFrame = Math.max(0, frame - groupStartFrame);

  // Flatten tokens for tight progressive stagger
  let tokenCounter = 0;

  return (
    <div
      style={{
        position: 'absolute',
        top: 112,
        left: 84,
        right: 84,
        display: 'flex',
        flexDirection: 'column',
        alignItems: align === 'center' ? 'center' : 'flex-start',
        gap: 12,
        zIndex: 30,
      }}
    >
      {activeGroup.lines.map((line, lineIdx) => (
        <div
          key={`${activeGroup.startProgress}-${lineIdx}`}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: align === 'center' ? 'center' : 'flex-start',
            gap: '12px 16px',
            fontSize: 64,
            lineHeight: 1.12,
            letterSpacing: '-0.03em',
          }}
        >
          {line.map((token: CaptionToken, tokIdx: number) => {
            const idx = tokenCounter++;
            const delay = idx * 3;
            const pop = spring({
              frame: Math.max(0, localFrame - delay),
              fps,
              config: { damping: 14, stiffness: 260, mass: 0.6 },
            });
            const y = interpolate(pop, [0, 1], [22, 0]);
            const scale = interpolate(pop, [0, 1], [0.85, 1]);
            const opacity = interpolate(pop, [0, 0.4], [0, 1], {
              extrapolateRight: 'clamp',
            });

            return (
              <span
                key={`${lineIdx}-${tokIdx}`}
                style={{
                  ...getTokenAppearance(token.style, activeTheme),
                  opacity,
                  transform: `translateY(${y}px) scale(${scale})`,
                  transformOrigin: 'center bottom',
                }}
              >
                {token.text}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};
