import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SAMPLE2_REPOS } from '../../data/sample2Repos';
import { RepoSwapItemData, Sample2OutroConfig } from '../../data/queueTypes';
import { SceneProps } from '../../components/SceneShell';
import { FONTS } from '../../theme/fonts';
import { NeoBrutalBackground } from '../../components/sample2/NeoBrutalBackground';
import { OssToolGlyph } from '../../components/sample2/Sample2Icons';

const DEFAULT_OUTRO_CONFIG: Sample2OutroConfig = {
  headerTitle: 'Save & Star',
  badgeText: '100% FREE',
  barLeft: 'marcellitovt / Motionio',
  barRight: 'GitHub',
  bannerText: '9 AI REPOS',
  subPrefix: '+ zero subs · ',
  subHighlight: 'links in bio',
};

export interface Sample2OutroSceneProps extends SceneProps {
  outroConfig?: Sample2OutroConfig;
  items?: RepoSwapItemData[];
}

export const Sample2OutroScene: React.FC<Sample2OutroSceneProps> = ({
  outroConfig = DEFAULT_OUTRO_CONFIG,
  items = SAMPLE2_REPOS,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bannerPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 12, stiffness: 220 },
  });

  return (
    <AbsoluteFill>
      <NeoBrutalBackground />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          padding: '86px 70px 76px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        {/* Top Header */}
        <div
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 80,
              fontWeight: 800,
              color: '#111114',
              letterSpacing: '-0.03em',
            }}
          >
            {outroConfig.headerTitle}
          </div>

          <div
            style={{
              backgroundColor: '#ef4444',
              border: '4px solid #111114',
              borderRadius: 999,
              padding: '10px 28px',
              fontFamily: FONTS.sans,
              fontSize: 28,
              fontWeight: 800,
              color: '#ffffff',
              transform: 'rotate(-8deg)',
            }}
          >
            {outroConfig.badgeText}
          </div>
        </div>

        {/* Link Pill Bar */}
        <div
          style={{
            width: '100%',
            borderRadius: 999,
            backgroundColor: '#ffffff',
            border: '4.5px solid #111114',
            boxShadow: '7px 9px 0px #111114',
            padding: '18px 28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 99,
                backgroundColor: '#fadd46',
                border: '3px solid #111114',
              }}
            />
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 28,
                fontWeight: 700,
                color: '#111114',
              }}
            >
              {outroConfig.barLeft}
            </span>
          </div>
          <span
            style={{
              fontFamily: FONTS.sans,
              fontSize: 28,
              fontWeight: 800,
              color: '#2563eb',
            }}
          >
            {outroConfig.barRight}
          </span>
        </div>

        {/* Giant Tilted Yellow Banner */}
        <div
          style={{
            width: '100%',
            borderRadius: 34,
            backgroundColor: '#fadd46',
            border: '5px solid #111114',
            boxShadow: '11px 13px 0px #111114',
            padding: '38px 24px',
            textAlign: 'center',
            fontFamily: FONTS.sans,
            fontSize: 94,
            fontWeight: 800,
            color: '#111114',
            letterSpacing: '-0.03em',
            transform: `rotate(-2deg) scale(${interpolate(bannerPop, [0, 1], [0.84, 1])})`,
          }}
        >
          {outroConfig.bannerText}
        </div>

        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 40,
            fontWeight: 800,
            color: '#111114',
          }}
        >
          {outroConfig.subPrefix}
          <span
            style={{
              backgroundColor: '#fadd46',
              padding: '4px 16px',
              borderRadius: 12,
            }}
          >
            {outroConfig.subHighlight}
          </span>
        </div>

        {/* Bottom Grid of Open Source Tools */}
        <div
          style={
            items.length === 9
              ? {
                  width: '100%',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 210px)',
                  justifyContent: 'space-between',
                  rowGap: 26,
                }
              : {
                  width: '100%',
                  maxWidth: items.length <= 6 ? 720 : undefined,
                  margin: '0 auto',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                  gap: 26,
                }
          }
        >
          {items.map((item, idx) => {
            const tilePop = spring({
              frame: Math.max(0, frame - (12 + idx * 2)),
              fps,
              config: { damping: 14, stiffness: 260 },
            });
            return (
              <div
                key={item.sceneId}
                style={{
                  width: 210,
                  height: 190,
                  borderRadius: 34,
                  backgroundColor: '#ffffff',
                  border: '4.5px solid #111114',
                  boxShadow: '7px 9px 0px #111114',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: `scale(${tilePop})`,
                }}
              >
                <OssToolGlyph
                  index={item.index}
                  accent={item.ossAccent}
                  size={66}
                  iconName={item.ossIcon}
                />
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
