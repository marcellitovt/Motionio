import React from 'react';
import { Laptop } from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneProps, SceneShell } from '../components/SceneShell';
import { StampBadge } from '../components/StampBadge';
import { Window3D } from '../components/Window3D';
import { FONTS } from '../theme/fonts';

const TERMINAL_LINES = [
  '> ollama run qwen3-coder',
  '> running on 127.0.0.1:11434',
  '> no API key needed',
  '> works 100% offline',
];

export const Scene10OfflineProof: React.FC<SceneProps> = ({
  spec,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stampFrame = Math.round(durationInFrames * 0.66);
  const coinDrop = spring({
    frame: Math.max(0, frame - Math.round(durationInFrames * 0.48)),
    fps,
    config: { damping: 14, stiffness: 200 },
  });

  return (
    <SceneShell
      spec={spec}
      durationInFrames={durationInFrames}
      shakeTriggerFrame={stampFrame}
    >
      <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
        <Window3D
          title="your computer · local model"
          theme="dark"
          statusText="offline"
          statusColor="#22c55e"
          width={890}
          tiltX={4}
          tiltY={-5}
        >
          <div
            style={{
              padding: '36px 40px',
              display: 'flex',
              flexDirection: 'column',
              gap: 30,
            }}
          >
            {/* Top Row: Laptop Icon + Terminal Lines */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
              <div
                style={{
                  width: 185,
                  height: 185,
                  borderRadius: 24,
                  backgroundColor: '#1d1d26',
                  border: '2px solid rgba(34, 197, 94, 0.4)',
                  boxShadow: '0 0 40px rgba(34, 197, 94, 0.16)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Laptop size={88} color="#4ade80" strokeWidth={1.8} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
                {TERMINAL_LINES.map((line, idx) => {
                  const appear = frame >= 8 + idx * 10;
                  return (
                    <div
                      key={line}
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 25,
                        fontWeight: 600,
                        color: idx === 0 ? '#ffffff' : '#4ade80',
                        opacity: appear ? 1 : 0.12,
                      }}
                    >
                      {line}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* AI Bill Readout */}
            <div
              style={{
                borderRadius: 22,
                backgroundColor: '#0e0e12',
                border: '2px solid rgba(255,255,255,0.1)',
                padding: '26px 34px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 26,
                  fontWeight: 700,
                  color: '#a1a1aa',
                  lineHeight: 1.3,
                }}
              >
                AI bill
                <br />
                this month
              </div>

              {/* Coin attempting to enter */}
              <div
                style={{
                  width: 78,
                  height: 78,
                  borderRadius: 99,
                  backgroundColor: '#f59e0b',
                  border: '4px solid #fde68a',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: FONTS.sans,
                  fontSize: 30,
                  fontWeight: 800,
                  color: '#451a03',
                  transform: `translateY(${interpolate(coinDrop, [0, 1], [-80, 0])}px)`,
                  opacity: frame >= stampFrame ? 0.25 : coinDrop,
                }}
              >
                1¢
              </div>

              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 78,
                  fontWeight: 800,
                  color: '#22c55e',
                  letterSpacing: '-0.03em',
                }}
              >
                $0.00
              </div>
            </div>
          </div>
        </Window3D>

        <StampBadge
          label="NOT ONE CENT"
          triggerFrame={stampFrame}
          variant="red"
          rotateDeg={-6}
          fontSize={40}
          style={{
            position: 'absolute',
            bottom: -34,
            right: 40,
          }}
        />
      </div>
    </SceneShell>
  );
};
