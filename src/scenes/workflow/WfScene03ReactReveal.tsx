import React from 'react';
import { ArrowDown, Layers } from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneProps, SceneShell } from '../../components/SceneShell';
import { Window3D } from '../../components/Window3D';
import { FONTS } from '../../theme/fonts';

const CODE_LINES = [
  { text: 'const enter = spring({ frame, fps });', color: '#93c5fd' },
  { text: 'return (', color: '#e4e4e7' },
  { text: '  <Window3D tiltX={5} tiltY={-4}>', color: '#ff8f70' },
  { text: '    <StampBadge label="OPEN SOURCE" />', color: '#4ade80' },
  { text: '  </Window3D>', color: '#ff8f70' },
  { text: ');', color: '#e4e4e7' },
];

export const WfScene03ReactReveal: React.FC<SceneProps> = ({
  spec,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - Math.round(durationInFrames * 0.42)),
    fps,
    config: { damping: 14, stiffness: 200 },
  });

  return (
    <SceneShell spec={spec} durationInFrames={durationInFrames} glowOpacity={0.28}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 28,
          width: '100%',
        }}
      >
        <Window3D
          title="src/scenes/Scene01Hook.tsx"
          theme="dark"
          statusText="React · TSX"
          statusColor="#60a5fa"
          width={880}
          tiltX={3}
          tiltY={-4}
        >
          <div
            style={{
              padding: '28px 34px',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              fontFamily: FONTS.mono,
              fontSize: 23,
            }}
          >
            {CODE_LINES.map((line, idx) => {
              const visible = frame >= idx * 4;
              return (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    gap: 18,
                    opacity: visible ? 1 : 0.15,
                  }}
                >
                  <span style={{ color: '#52525b', width: 26 }}>{idx + 1}</span>
                  <span style={{ color: line.color, whiteSpace: 'pre' }}>{line.text}</span>
                </div>
              );
            })}
          </div>
        </Window3D>

        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 99,
            backgroundColor: '#ff4f28',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 28px rgba(255, 79, 40, 0.5)',
            transform: `scale(${interpolate(cardPop, [0, 1], [0.5, 1])})`,
          }}
        >
          <ArrowDown size={30} color="#ffffff" strokeWidth={2.8} />
        </div>

        {/* Rendered Component Output Card */}
        <div
          style={{
            width: 780,
            borderRadius: 24,
            backgroundColor: '#1a1a22',
            border: '2.5px solid #22c55e',
            boxShadow: '0 22px 60px rgba(34, 197, 94, 0.22)',
            padding: '26px 34px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            transform: `scale(${interpolate(cardPop, [0, 1], [0.82, 1])})`,
            opacity: interpolate(cardPop, [0, 0.35], [0, 1], { extrapolateRight: 'clamp' }),
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: 16,
                backgroundColor: 'rgba(34, 197, 94, 0.16)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Layers size={34} color="#4ade80" />
            </div>
            <div>
              <div
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 30,
                  fontWeight: 800,
                  color: '#ffffff',
                }}
              >
                Reusable Motion Kit
              </div>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 20,
                  color: '#a1a1aa',
                }}
              >
                1080×1920 · 30fps · deterministic
              </div>
            </div>
          </div>

          <div
            style={{
              backgroundColor: '#16a34a',
              color: '#ffffff',
              padding: '10px 22px',
              borderRadius: 999,
              fontFamily: FONTS.mono,
              fontSize: 20,
              fontWeight: 700,
            }}
          >
            0% drift
          </div>
        </div>
      </div>
    </SceneShell>
  );
};
