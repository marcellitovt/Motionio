import React from 'react';
import { Check } from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { OllamaLogo, OpenCodeLogo } from '../components/BrandIcons';
import { SceneProps, SceneShell } from '../components/SceneShell';
import { FONTS } from '../theme/fonts';

const MODELS = [
  { name: 'Qwen3-Coder', tag: '32B · local', color: '#6366f1', startX: 170, delay: 8 },
  { name: 'DeepSeek-R1', tag: 'Reasoning', color: '#3b82f6', startX: 460, delay: 24 },
  { name: 'Llama 3.3', tag: 'Fast edit', color: '#ff4f28', startX: 750, delay: 40 },
];

export const Scene09Models: React.FC<SceneProps> = ({
  spec,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const activeModelIdx = MODELS.reduce(
    (acc, m, idx) => (frame >= m.delay + 12 ? idx : acc),
    0
  );

  return (
    <SceneShell spec={spec} durationInFrames={durationInFrames}>
      <div
        style={{
          position: 'relative',
          width: 920,
          height: 680,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Top Row: 3 Model Cards */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            width: '100%',
            padding: '0 24px',
            zIndex: 4,
          }}
        >
          {MODELS.map((model, idx) => {
            const pop = spring({
              frame: Math.max(0, frame - model.delay),
              fps,
              config: { damping: 14, stiffness: 220 },
            });
            const isConnected = frame >= model.delay + 14;
            return (
              <div
                key={model.name}
                style={{
                  width: 260,
                  padding: '26px 20px',
                  borderRadius: 24,
                  backgroundColor: '#ffffff',
                  border: `3.5px solid ${isConnected ? model.color : '#141418'}`,
                  boxShadow: '8px 10px 0px #141418',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 12,
                  transform: `scale(${pop})`,
                }}
              >
                <div
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: 18,
                    backgroundColor: `${model.color}1a`,
                    border: `2px solid ${model.color}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: FONTS.mono,
                    fontSize: 28,
                    fontWeight: 800,
                    color: model.color,
                  }}
                >
                  {model.name.slice(0, 2).toUpperCase()}
                </div>
                <div
                  style={{
                    fontFamily: FONTS.sans,
                    fontSize: 26,
                    fontWeight: 800,
                    color: '#141418',
                  }}
                >
                  {model.name}
                </div>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 18,
                    color: '#71717a',
                  }}
                >
                  {model.tag}
                </div>
              </div>
            );
          })}
        </div>

        {/* SVG Bezier Cables */}
        <svg
          width="920"
          height="240"
          viewBox="0 0 920 240"
          style={{
            position: 'absolute',
            top: 225,
            left: 0,
            zIndex: 1,
          }}
        >
          {MODELS.map((m, idx) => {
            const targetX = 360 + idx * 100;
            const pathD = `M ${m.startX} 0 C ${m.startX} 120, ${targetX} 110, ${targetX} 240`;
            const prog = interpolate(
              frame,
              [m.delay + 6, m.delay + 20],
              [0, 1],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
            );
            return (
              <path
                key={m.name}
                d={pathD}
                fill="none"
                stroke={m.color}
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray="360"
                strokeDashoffset={interpolate(prog, [0, 1], [360, 0])}
              />
            );
          })}
        </svg>

        {/* Bottom Hub Bar */}
        <div
          style={{
            width: 820,
            borderRadius: 28,
            backgroundColor: '#141418',
            border: '3px solid #272730',
            boxShadow: '0 26px 65px rgba(0,0,0,0.28)',
            padding: '28px 36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            zIndex: 4,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <OpenCodeLogo size={76} />
            <OllamaLogo size={76} />
            <div>
              <div
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 36,
                  fontWeight: 800,
                  color: '#ffffff',
                }}
              >
                OpenCode + Ollama
              </div>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 22,
                  color: '#4ade80',
                  marginTop: 4,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <span>model: {MODELS[activeModelIdx].name}</span>
                <Check size={20} color="#4ade80" strokeWidth={3} />
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 14 }}>
            {MODELS.map((m, idx) => {
              const lit = frame >= m.delay + 16;
              return (
                <div
                  key={idx}
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: 99,
                    backgroundColor: lit ? '#22c55e' : '#2e2e38',
                    boxShadow: lit ? '0 0 18px rgba(34, 197, 94, 0.8)' : 'none',
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </SceneShell>
  );
};
