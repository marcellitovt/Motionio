import React from 'react';
import { Code2, Cpu, Database, GitBranch, Terminal, Wrench } from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { OpenCodeLogo } from '../components/BrandIcons';
import { SceneProps, SceneShell } from '../components/SceneShell';
import { FONTS } from '../theme/fonts';

const DEV_TILES = [
  { label: 'TS', color: '#3b82f6', Icon: Code2 },
  { label: 'Py', color: '#eab308', Icon: Terminal },
  { label: 'Go', color: '#06b6d4', Icon: Cpu },
  { label: 'Rust', color: '#f97316', Icon: Wrench },
  { label: 'Git', color: '#ef4444', Icon: GitBranch },
  { label: 'DB', color: '#8b5cf6', Icon: Database },
  { label: 'API', color: '#10b981', Icon: Code2 },
  { label: 'CLI', color: '#ec4899', Icon: Terminal },
  { label: 'AI', color: '#6366f1', Icon: Cpu },
  { label: 'Dev', color: '#14b8a6', Icon: Wrench },
  { label: 'Ops', color: '#f59e0b', Icon: GitBranch },
  { label: 'Lab', color: '#0ea5e9', Icon: Database },
];

export const Scene02SocialProof: React.FC<SceneProps> = ({
  spec,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const countProgress = interpolate(
    frame,
    [10, Math.round(durationInFrames * 0.72)],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const installs = Math.round(countProgress * 100000).toLocaleString('en-US');

  return (
    <SceneShell spec={spec} durationInFrames={durationInFrames}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 44,
          width: '100%',
        }}
      >
        {/* 4x3 Developer Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 195px)',
            gap: 20,
          }}
        >
          {DEV_TILES.map((tile, idx) => {
            const tilePop = spring({
              frame: Math.max(0, frame - idx * 2),
              fps,
              config: { damping: 14, stiffness: 240 },
            });
            const badgeDelay = 18 + idx * 3;
            const badgePop = spring({
              frame: Math.max(0, frame - badgeDelay),
              fps,
              config: { damping: 12, stiffness: 280 },
            });
            const { Icon } = tile;

            return (
              <div
                key={tile.label}
                style={{
                  position: 'relative',
                  height: 158,
                  borderRadius: 22,
                  backgroundColor: '#ffffff',
                  border: '3px solid #16161a',
                  boxShadow: '6px 8px 0px #16161a',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                  transform: `scale(${interpolate(tilePop, [0, 1], [0.72, 1])})`,
                  opacity: interpolate(tilePop, [0, 0.3], [0, 1], {
                    extrapolateRight: 'clamp',
                  }),
                }}
              >
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 18,
                    backgroundColor: `${tile.color}1e`,
                    border: `2px solid ${tile.color}55`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon size={34} color={tile.color} strokeWidth={2.4} />
                </div>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 20,
                    fontWeight: 700,
                    color: '#141418',
                  }}
                >
                  {tile.label}
                </div>

                {/* Mini OpenCode adoption badge */}
                <div
                  style={{
                    position: 'absolute',
                    top: -10,
                    right: -10,
                    transform: `scale(${badgePop})`,
                  }}
                >
                  <OpenCodeLogo size={38} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Counter Pill */}
        <div
          style={{
            backgroundColor: '#141418',
            borderRadius: 28,
            padding: '24px 44px',
            display: 'flex',
            alignItems: 'center',
            gap: 24,
            boxShadow: '0 24px 50px rgba(0, 0, 0, 0.2)',
          }}
        >
          <OpenCodeLogo size={64} />
          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 64,
              fontWeight: 800,
              color: '#ffffff',
              letterSpacing: '-0.03em',
              minWidth: 270,
            }}
          >
            {installs}+
          </div>
          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 26,
              fontWeight: 600,
              color: '#a1a1aa',
              lineHeight: 1.2,
            }}
          >
            local
            <br />
            installs
          </div>
        </div>
      </div>
    </SceneShell>
  );
};
