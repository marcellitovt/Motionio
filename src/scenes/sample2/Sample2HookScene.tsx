import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SAMPLE2_REPOS } from '../../data/sample2Repos';
import { RepoSwapItemData, Sample2HookConfig } from '../../data/queueTypes';
import { SceneProps } from '../../components/SceneShell';
import { FONTS } from '../../theme/fonts';
import { NeoBrutalBackground } from '../../components/sample2/NeoBrutalBackground';
import { GitHubOctoCircle, PaidToolGlyph } from '../../components/sample2/Sample2Icons';

const DEFAULT_HOOK_CONFIG: Sample2HookConfig = {
  badgeNumber: '9',
  highlightedLines: ['AI GitHub', 'repos'],
  plainMidLine: 'that replace',
  highlightedMetric: '$7,000+/yr',
  plainEndLine: 'of paid AI tools',
};

export interface Sample2HookSceneProps extends SceneProps {
  hookConfig?: Sample2HookConfig;
  items?: RepoSwapItemData[];
}

export const Sample2HookScene: React.FC<Sample2HookSceneProps> = ({
  durationInFrames,
  hookConfig = DEFAULT_HOOK_CONFIG,
  items = SAMPLE2_REPOS,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgePop = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 240 },
  });

  const headlinePop = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 14, stiffness: 220 },
  });

  return (
    <AbsoluteFill>
      <NeoBrutalBackground />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          padding: '96px 76px 86px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {/* Top Hook Header */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          {/* Big Number 9 + Octocat */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 28,
              transform: `scale(${interpolate(badgePop, [0, 1], [0.7, 1])})`,
              transformOrigin: 'left center',
            }}
          >
            <div
              style={{
                width: 220,
                height: 220,
                borderRadius: 34,
                backgroundColor: '#fadd46',
                border: '5px solid #111114',
                boxShadow: '10px 12px 0px #111114',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: FONTS.sans,
                fontSize: 148,
                fontWeight: 800,
                color: '#111114',
                lineHeight: 1,
              }}
            >
              {hookConfig.badgeNumber}
            </div>
            <GitHubOctoCircle size={126} />
          </div>

          {/* Highlighted Neo-Brutalist Headline */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: 12,
              opacity: interpolate(headlinePop, [0, 0.35], [0, 1], { extrapolateRight: 'clamp' }),
              transform: `translateY(${interpolate(headlinePop, [0, 1], [24, 0])}px)`,
            }}
          >
            {hookConfig.highlightedLines.map((line, lIdx) => (
              <span
                key={`${line}-${lIdx}`}
                style={{
                  backgroundColor: '#fadd46',
                  padding: '6px 22px',
                  borderRadius: 16,
                  fontFamily: FONTS.sans,
                  fontSize: 76,
                  fontWeight: 800,
                  color: '#111114',
                  lineHeight: 1.08,
                  letterSpacing: '-0.03em',
                }}
              >
                {line}
              </span>
            ))}
            <span
              style={{
                fontFamily: FONTS.sans,
                fontSize: 64,
                fontWeight: 800,
                color: '#111114',
                lineHeight: 1.12,
                letterSpacing: '-0.03em',
              }}
            >
              {hookConfig.plainMidLine}
            </span>
            <span
              style={{
                backgroundColor: '#fadd46',
                padding: '8px 24px',
                borderRadius: 16,
                fontFamily: FONTS.sans,
                fontSize: 80,
                fontWeight: 800,
                color: '#111114',
                lineHeight: 1.05,
                letterSpacing: '-0.03em',
              }}
            >
              {hookConfig.highlightedMetric}
            </span>
            <span
              style={{
                fontFamily: FONTS.sans,
                fontSize: 58,
                fontWeight: 800,
                color: '#111114',
                lineHeight: 1.12,
                letterSpacing: '-0.03em',
              }}
            >
              {hookConfig.plainEndLine}
            </span>
          </div>
        </div>

        {/* Bottom Grid of Paid Apps Getting X'd */}
        <div
          style={
            items.length === 9
              ? {
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 210px)',
                  justifyContent: 'space-between',
                  rowGap: 26,
                }
              : {
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                  maxWidth: items.length <= 6 ? 720 : undefined,
                  margin: '0 auto',
                  gap: 26,
                }
          }
        >
          {items.map((item, idx) => {
            const tilePop = spring({
              frame: Math.max(0, frame - (10 + idx * 3)),
              fps,
              config: { damping: 14, stiffness: 250 },
            });
            const slashStart = Math.round(durationInFrames * 0.42) + idx * 4;
            const slashPop = spring({
              frame: Math.max(0, frame - slashStart),
              fps,
              config: { damping: 12, stiffness: 320 },
            });
            const isSlashed = frame >= slashStart;

            return (
              <div
                key={item.sceneId}
                style={{
                  position: 'relative',
                  width: 210,
                  height: 190,
                  borderRadius: 34,
                  backgroundColor: '#ffffff',
                  border: '4.5px solid #111114',
                  boxShadow: '7px 9px 0px #111114',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  transform: `scale(${tilePop}) rotate(${idx % 2 === 0 ? -2 : 2}deg)`,
                }}
              >
                <PaidToolGlyph
                  index={item.index}
                  size={90}
                  iconName={item.paidIcon}
                  accent={item.paidAccent}
                />

                {isSlashed ? (
                  <svg
                    width="190"
                    height="190"
                    viewBox="0 0 190 190"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      margin: 'auto',
                      transform: `scale(${interpolate(slashPop, [0, 1], [1.6, 1])})`,
                    }}
                  >
                    <path
                      d="M32 32L158 158M158 32L32 158"
                      stroke="#ef4444"
                      strokeWidth="16"
                      strokeLinecap="round"
                    />
                  </svg>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
