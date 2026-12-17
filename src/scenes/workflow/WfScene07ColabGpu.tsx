import React from 'react';
import { Check, Cpu, GitBranch, Laptop } from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneProps, SceneShell } from '../../components/SceneShell';
import { Window3D } from '../../components/Window3D';
import { FONTS } from '../../theme/fonts';

export const WfScene07ColabGpu: React.FC<SceneProps> = ({
  spec,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const renderProg = interpolate(
    frame,
    [Math.round(durationInFrames * 0.35), durationInFrames - 8],
    [0.05, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const pct = Math.round(renderProg * 100);
  const doneFrames = Math.round(renderProg * 1657);

  const nodes = [
    { label: 'Local PC', sub: 'git push', Icon: Laptop, color: '#60a5fa', delay: 4 },
    { label: 'GitHub', sub: 'origin/main', Icon: GitBranch, color: '#f5f4f0', delay: 18 },
    { label: 'Colab T4', sub: 'NVENC GPU', Icon: Cpu, color: '#facc15', delay: 34 },
  ];

  return (
    <SceneShell spec={spec} durationInFrames={durationInFrames}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 36,
          width: 890,
        }}
      >
        {/* 3-Node Pipeline */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            padding: '0 10px',
          }}
        >
          {nodes.map((node, idx) => {
            const pop = spring({
              frame: Math.max(0, frame - node.delay),
              fps,
              config: { damping: 14, stiffness: 220 },
            });
            const { Icon } = node;
            return (
              <React.Fragment key={node.label}>
                <div
                  style={{
                    width: 240,
                    padding: '22px 16px',
                    borderRadius: 22,
                    backgroundColor: '#181820',
                    border: `2.5px solid ${node.color}88`,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 10,
                    transform: `scale(${pop})`,
                  }}
                >
                  <Icon size={40} color={node.color} />
                  <div
                    style={{
                      fontFamily: FONTS.sans,
                      fontSize: 24,
                      fontWeight: 800,
                      color: '#ffffff',
                    }}
                  >
                    {node.label}
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 17,
                      color: '#a1a1aa',
                    }}
                  >
                    {node.sub}
                  </div>
                </div>
                {idx < 2 ? (
                  <div
                    style={{
                      flex: 1,
                      height: 4,
                      margin: '0 8px',
                      backgroundColor: frame >= nodes[idx + 1].delay ? '#22c55e' : '#2e2e38',
                      borderRadius: 99,
                    }}
                  />
                ) : null}
              </React.Fragment>
            );
          })}
        </div>

        {/* Colab Render Console */}
        <Window3D
          title="colab · motionio_colab.ipynb"
          theme="dark"
          statusText="headless-shell"
          statusColor="#22c55e"
          width={890}
          tiltX={4}
          tiltY={4}
        >
          <div style={{ padding: '30px 34px', display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontFamily: FONTS.mono,
                fontSize: 22,
              }}
            >
              <span style={{ color: '#e4e4e7' }}>
                Rendered {doneFrames} / 1657 frames
              </span>
              <span
                style={{
                  color: pct === 100 ? '#4ade80' : '#facc15',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                {pct}%
                {pct === 100 ? <Check size={22} color="#4ade80" strokeWidth={3} /> : null}
              </span>
            </div>

            <div
              style={{
                width: '100%',
                height: 24,
                borderRadius: 99,
                backgroundColor: '#252530',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${pct}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #ff4f28, #22c55e)',
                  borderRadius: 99,
                }}
              />
            </div>

            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 19,
                color: '#a1a1aa',
              }}
            >
              --disable-shared-memory-capture · --hardware-acceleration=if-possible
            </div>
          </div>
        </Window3D>
      </div>
    </SceneShell>
  );
};
