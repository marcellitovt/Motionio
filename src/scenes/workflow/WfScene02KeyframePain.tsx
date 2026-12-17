import React from 'react';
import { Clock } from 'lucide-react';
import { interpolate, useCurrentFrame } from 'remotion';
import { SceneProps, SceneShell } from '../../components/SceneShell';
import { StampBadge } from '../../components/StampBadge';
import { Window3D } from '../../components/Window3D';
import { FONTS } from '../../theme/fonts';

const KEYFRAME_TRACKS = [
  { name: 'Camera 3D', color: '#ef4444', keys: [12, 24, 38, 52, 66, 78, 90] },
  { name: 'Text Layer 01', color: '#3b82f6', keys: [8, 19, 31, 47, 63, 74, 86] },
  { name: 'Glow Mask', color: '#f59e0b', keys: [15, 29, 44, 58, 70, 82, 93] },
  { name: 'Scale Ease', color: '#a855f7', keys: [10, 22, 35, 49, 61, 75, 88] },
  { name: 'Audio Sync', color: '#10b981', keys: [6, 18, 33, 50, 64, 79, 92] },
];

export const WfScene02KeyframePain: React.FC<SceneProps> = ({
  spec,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const stampFrame = Math.round(durationInFrames * 0.62);

  const playheadPct = interpolate(frame, [0, stampFrame], [12, 86], {
    extrapolateRight: 'clamp',
  });

  return (
    <SceneShell
      spec={spec}
      durationInFrames={durationInFrames}
      shakeTriggerFrame={stampFrame}
    >
      <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
        <Window3D
          title="timeline_final_v9_REALLY_FINAL.aep"
          theme="cream"
          statusText="6h 14m elapsed"
          statusColor="#dc2626"
          width={890}
          tiltX={3}
          tiltY={-4}
        >
          <div
            style={{
              backgroundColor: '#17171d',
              padding: '28px 30px',
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
              position: 'relative',
            }}
          >
            {/* Top Clock Pill */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 4,
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 20,
                  color: '#a1a1aa',
                }}
              >
                342 manual keyframes selected
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  backgroundColor: 'rgba(220, 38, 38, 0.2)',
                  border: '1.5px solid #ef4444',
                  color: '#fca5a5',
                  padding: '6px 14px',
                  borderRadius: 10,
                  fontFamily: FONTS.mono,
                  fontSize: 19,
                  fontWeight: 700,
                }}
              >
                <Clock size={18} />
                MANUAL PAIN
              </div>
            </div>

            {/* Keyframe Tracks */}
            <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 14 }}>
              {KEYFRAME_TRACKS.map((track) => (
                <div
                  key={track.name}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    backgroundColor: '#22222b',
                    borderRadius: 12,
                    padding: '12px 16px',
                  }}
                >
                  <div
                    style={{
                      width: 170,
                      fontFamily: FONTS.mono,
                      fontSize: 18,
                      color: '#e4e4e7',
                      flexShrink: 0,
                    }}
                  >
                    {track.name}
                  </div>
                  <div
                    style={{
                      flex: 1,
                      height: 22,
                      backgroundColor: '#121218',
                      borderRadius: 8,
                      position: 'relative',
                    }}
                  >
                    {track.keys.map((pos, idx) => (
                      <div
                        key={idx}
                        style={{
                          position: 'absolute',
                          left: `${pos}%`,
                          top: 4,
                          width: 13,
                          height: 13,
                          backgroundColor: track.color,
                          transform: 'translateX(-50%) rotate(45deg)',
                          borderRadius: 2,
                        }}
                      />
                    ))}
                  </div>
                </div>
              ))}

              {/* Sweeping Red Playhead */}
              <div
                style={{
                  position: 'absolute',
                  top: -8,
                  bottom: -8,
                  left: `calc(184px + (100% - 200px) * ${playheadPct / 100})`,
                  width: 3,
                  backgroundColor: '#ef4444',
                }}
              />
            </div>
          </div>
        </Window3D>

        <StampBadge
          label="SKIPPED"
          triggerFrame={stampFrame}
          variant="red"
          rotateDeg={-7}
          fontSize={44}
          style={{ position: 'absolute', bottom: -30, right: 36 }}
        />
      </div>
    </SceneShell>
  );
};
