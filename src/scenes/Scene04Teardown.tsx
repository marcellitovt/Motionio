import React from 'react';
import { Check, Cpu, FileDiff, Terminal } from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { OllamaLogo, OpenCodeLogo } from '../components/BrandIcons';
import { SceneProps, SceneShell } from '../components/SceneShell';
import { Window3D } from '../components/Window3D';
import { FONTS } from '../theme/fonts';

export const Scene04Teardown: React.FC<SceneProps> = ({
  spec,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const switchFrame = Math.round(durationInFrames * 0.44);
  const showTeardown = frame >= switchFrame;

  const postEnter = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 180 },
  });

  const mappedPct = Math.round(
    interpolate(frame, [switchFrame, durationInFrames - 10], [45, 100], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  const nodes = [
    { label: 'Terminal', Icon: Terminal, x: 165, y: 120, delay: 8 },
    { label: 'LSP + Diffs', Icon: FileDiff, x: 165, y: 380, delay: 16 },
    { label: 'Ollama', Icon: Cpu, x: 645, y: 240, delay: 24 },
  ];

  return (
    <SceneShell spec={spec} durationInFrames={durationInFrames}>
      {!showTeardown ? (
        <div
          style={{
            width: 830,
            borderRadius: 28,
            backgroundColor: '#16161c',
            border: '2px solid rgba(255, 79, 40, 0.45)',
            boxShadow: '0 30px 80px rgba(0, 0, 0, 0.65)',
            padding: '44px 48px',
            transform: `perspective(1400px) rotateX(4deg) rotateY(-4deg) scale(${interpolate(
              postEnter,
              [0, 1],
              [0.88, 1]
            )})`,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 28,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              <OpenCodeLogo size={64} />
              <div>
                <div
                  style={{
                    fontFamily: FONTS.sans,
                    fontSize: 30,
                    fontWeight: 800,
                    color: '#ffffff',
                  }}
                >
                  OpenCode Dev
                </div>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 21,
                    color: '#a1a1aa',
                  }}
                >
                  @opencode_ai
                </div>
              </div>
            </div>
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 34,
                fontWeight: 800,
                color: '#ffffff',
              }}
            >
              𝕏
            </div>
          </div>

          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 36,
              fontWeight: 700,
              lineHeight: 1.35,
              color: '#f5f4f0',
              marginBottom: 26,
            }}
          >
            I hooked{' '}
            <span style={{ backgroundColor: '#e63b1c', padding: '2px 10px', borderRadius: 10 }}>
              OpenCode
            </span>{' '}
            straight into{' '}
            <span style={{ backgroundColor: '#16a34a', padding: '2px 10px', borderRadius: 10 }}>
              local Ollama
            </span>{' '}
            models.
          </div>

          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 28,
              color: '#a1a1aa',
            }}
          >
            5 minutes later, zero API bills—everything runs on my machine.
          </div>
        </div>
      ) : (
        <Window3D
          title="opencode.ai — architecture"
          theme="dark"
          statusText={`${mappedPct}% mapped`}
          statusColor="#22c55e"
          width={890}
          tiltX={4}
          tiltY={4}
          tiltZ={0.8}
        >
          <div style={{ position: 'relative', height: 530, width: '100%' }}>
            {/* Connecting lines from center (445, 265) to nodes */}
            <svg
              width="890"
              height="530"
              viewBox="0 0 890 530"
              style={{ position: 'absolute', inset: 0 }}
            >
              {nodes.map((node, idx) => {
                const localF = Math.max(0, frame - switchFrame - node.delay);
                const prog = interpolate(localF, [0, 14], [0, 1], {
                  extrapolateRight: 'clamp',
                });
                const x2 = interpolate(prog, [0, 1], [445, node.x + 70]);
                const y2 = interpolate(prog, [0, 1], [265, node.y + 45]);
                return (
                  <line
                    key={idx}
                    x1="445"
                    y1="265"
                    x2={x2}
                    y2={y2}
                    stroke="#22c55e"
                    strokeWidth="4"
                    strokeLinecap="round"
                    opacity={0.78}
                  />
                );
              })}
            </svg>

            {/* Center OpenCode Hub */}
            <div
              style={{
                position: 'absolute',
                left: 445 - 85,
                top: 265 - 85,
                width: 170,
                height: 170,
                borderRadius: 34,
                backgroundColor: '#1a1a22',
                border: '3px solid #ff4f28',
                boxShadow: '0 0 50px rgba(255, 79, 40, 0.42)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
              }}
            >
              <OpenCodeLogo size={76} />
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 20,
                  fontWeight: 700,
                  color: '#ffffff',
                }}
              >
                OpenCode
              </div>
            </div>

            {/* Outer Nodes */}
            {nodes.map((node, idx) => {
              const localF = Math.max(0, frame - switchFrame - node.delay);
              const pop = spring({
                frame: localF,
                fps,
                config: { damping: 14, stiffness: 220 },
              });
              const { Icon } = node;
              return (
                <div
                  key={idx}
                  style={{
                    position: 'absolute',
                    left: node.x - 15,
                    top: node.y - 10,
                    width: 170,
                    padding: '18px 14px',
                    borderRadius: 22,
                    backgroundColor: '#1e1e26',
                    border: '2px solid rgba(255,255,255,0.16)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 10,
                    transform: `scale(${pop})`,
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      top: -10,
                      right: -10,
                      width: 30,
                      height: 30,
                      borderRadius: 99,
                      backgroundColor: '#16a34a',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Check size={18} color="#ffffff" strokeWidth={3} />
                  </div>
                  {node.label === 'Ollama' ? (
                    <OllamaLogo size={54} />
                  ) : (
                    <Icon size={48} color="#60a5fa" />
                  )}
                  <div
                    style={{
                      fontFamily: FONTS.sans,
                      fontSize: 21,
                      fontWeight: 700,
                      color: '#f5f4f0',
                    }}
                  >
                    {node.label}
                  </div>
                </div>
              );
            })}
          </div>
        </Window3D>
      )}
    </SceneShell>
  );
};
