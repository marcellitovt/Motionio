import React from 'react';
import { Sparkles } from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { AnimatedCursor, CursorWaypoint } from '../../components/AnimatedCursor';
import { SceneProps, SceneShell } from '../../components/SceneShell';
import { Window3D } from '../../components/Window3D';
import { FONTS } from '../../theme/fonts';

const BEATS = [
  { id: '01-hook', line: '"Agencies charge $1,500/reel..."', badge: 'pillRed', bg: '#e63b1c' },
  { id: '02-pain', line: '"No dragging keyframes 6 hours..."', badge: 'serifItalic', bg: '#141418' },
  { id: '03-code', line: '"Clean React components frame by frame"', badge: 'pillGreen', bg: '#16a34a' },
];

export const WfScene04AiBrainstorm: React.FC<SceneProps> = ({
  spec,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clickFrame = Math.round(durationInFrames * 0.62);
  const locked = frame >= clickFrame;

  const cursorWaypoints: CursorWaypoint[] = [
    { frame: 8, x: 240, y: 360 },
    { frame: clickFrame - 6, x: 745, y: 382 },
    { frame: clickFrame, x: 745, y: 382, click: true },
    { frame: durationInFrames - 8, x: 760, y: 396 },
  ];

  return (
    <SceneShell spec={spec} durationInFrames={durationInFrames}>
      <div style={{ position: 'relative', width: 890 }}>
        <Window3D
          title="src/data/manifests/MotionioWorkflowReel.json"
          theme="cream"
          statusText={locked ? 'Beats Locked' : 'Drafting...'}
          statusColor={locked ? '#16a34a' : '#f59e0b'}
          width={890}
          tiltX={3}
          tiltY={4}
        >
          <div style={{ padding: '30px 32px', display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                fontFamily: FONTS.sans,
                fontSize: 24,
                fontWeight: 800,
                color: '#141418',
              }}
            >
              <Sparkles size={26} color="#ff4f28" />
              AI Script & Beat Sheet
            </div>

            {BEATS.map((beat, idx) => {
              const pop = spring({
                frame: Math.max(0, frame - (8 + idx * 12)),
                fps,
                config: { damping: 14, stiffness: 220 },
              });
              return (
                <div
                  key={beat.id}
                  style={{
                    borderRadius: 18,
                    border: '2.5px solid #141418',
                    backgroundColor: '#f8f7f4',
                    padding: '18px 22px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 16,
                    transform: `scale(${interpolate(pop, [0, 1], [0.9, 1])})`,
                    opacity: interpolate(pop, [0, 0.35], [0, 1], { extrapolateRight: 'clamp' }),
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 18,
                        fontWeight: 700,
                        color: '#ff4f28',
                      }}
                    >
                      {beat.id}
                    </div>
                    <div
                      style={{
                        fontFamily: FONTS.sans,
                        fontSize: 23,
                        fontWeight: 700,
                        color: '#141418',
                        marginTop: 4,
                      }}
                    >
                      {beat.line}
                    </div>
                  </div>
                  <div
                    style={{
                      backgroundColor: beat.bg,
                      color: '#ffffff',
                      padding: '8px 16px',
                      borderRadius: 12,
                      fontFamily: FONTS.mono,
                      fontSize: 18,
                      fontWeight: 700,
                      flexShrink: 0,
                    }}
                  >
                    {beat.badge}
                  </div>
                </div>
              );
            })}
          </div>
        </Window3D>

        <AnimatedCursor waypoints={cursorWaypoints} />
      </div>
    </SceneShell>
  );
};
