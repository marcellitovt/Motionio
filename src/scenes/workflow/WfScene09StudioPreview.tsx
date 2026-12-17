import React from 'react';
import { Play } from 'lucide-react';
import { interpolate, useCurrentFrame } from 'remotion';
import { AnimatedCursor, CursorWaypoint } from '../../components/AnimatedCursor';
import { SceneProps, SceneShell } from '../../components/SceneShell';
import { Window3D } from '../../components/Window3D';
import { FONTS } from '../../theme/fonts';

const TIMELINE_CLIPS = [
  { label: '01-Hook', color: '#ef4444' },
  { label: '03-React', color: '#3b82f6' },
  { label: '05-Whisper', color: '#16a34a' },
  { label: '07-Colab', color: '#f59e0b' },
];

export const WfScene09StudioPreview: React.FC<SceneProps> = ({
  spec,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const playheadPct = interpolate(frame, [10, durationInFrames - 8], [16, 86], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cursorWaypoints: CursorWaypoint[] = [
    { frame: 8, x: 210, y: 495 },
    { frame: Math.round(durationInFrames * 0.45), x: 520, y: 495, click: true },
    { frame: durationInFrames - 8, x: 740, y: 495 },
  ];

  return (
    <SceneShell spec={spec} durationInFrames={durationInFrames}>
      <div style={{ position: 'relative', width: 890 }}>
        <Window3D
          title="https://motionio.trycloudflare.com"
          theme="dark"
          statusText="Remotion Studio"
          statusColor="#22c55e"
          width={890}
          tiltX={4}
          tiltY={4}
        >
          <div style={{ padding: '28px 30px', display: 'flex', flexDirection: 'column', gap: 24 }}>
            {/* Mini Preview Canvas */}
            <div
              style={{
                height: 280,
                borderRadius: 18,
                backgroundColor: '#0e0e14',
                border: '1.5px solid rgba(255,255,255,0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 28,
              }}
            >
              <div
                style={{
                  width: 140,
                  height: 230,
                  borderRadius: 18,
                  background: 'linear-gradient(145deg, #1b1b24, #101016)',
                  border: '2px solid #ff4f28',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 99,
                    backgroundColor: '#ff4f28',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Play size={24} color="#ffffff" fill="#ffffff" />
                </div>
                <span
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 16,
                    color: '#f5f4f0',
                  }}
                >
                  9:16 Live
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div
                  style={{
                    fontFamily: FONTS.sans,
                    fontSize: 28,
                    fontWeight: 800,
                    color: '#ffffff',
                  }}
                >
                  Interactive Colab Tunnel
                </div>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 20,
                    color: '#4ade80',
                  }}
                >
                  Frame {Math.round(playheadPct * 16)} / 1657 · 30 fps
                </div>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 18,
                    color: '#a1a1aa',
                  }}
                >
                  Scrub scenes live before exporting MP4
                </div>
              </div>
            </div>

            {/* Multi-Track Scrubber */}
            <div
              style={{
                backgroundColor: '#1a1a22',
                borderRadius: 16,
                padding: '18px 20px',
                position: 'relative',
              }}
            >
              <div style={{ display: 'flex', gap: 12 }}>
                {TIMELINE_CLIPS.map((clip) => (
                  <div
                    key={clip.label}
                    style={{
                      flex: 1,
                      height: 56,
                      borderRadius: 12,
                      backgroundColor: clip.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: FONTS.mono,
                      fontSize: 18,
                      fontWeight: 700,
                      color: '#ffffff',
                    }}
                  >
                    {clip.label}
                  </div>
                ))}
              </div>

              <div
                style={{
                  position: 'absolute',
                  top: 8,
                  bottom: 8,
                  left: `${playheadPct}%`,
                  width: 4,
                  backgroundColor: '#ffffff',
                  borderRadius: 99,
                  boxShadow: '0 0 14px rgba(255,255,255,0.85)',
                }}
              />
            </div>
          </div>
        </Window3D>

        <AnimatedCursor waypoints={cursorWaypoints} />
      </div>
    </SceneShell>
  );
};
