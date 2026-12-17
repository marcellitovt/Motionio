import React from 'react';
import { CheckCircle2, FileCode2 } from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { AnimatedCursor, CursorWaypoint } from '../components/AnimatedCursor';
import { AudioWaveform } from '../components/AudioWaveform';
import { SceneProps, SceneShell } from '../components/SceneShell';
import { StampBadge } from '../components/StampBadge';
import { Window3D } from '../components/Window3D';
import { FONTS } from '../theme/fonts';

export const Scene06DemoPlanBuild: React.FC<SceneProps> = ({
  spec,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clickFrame = Math.round(durationInFrames * 0.42);
  const stampFrame = Math.round(durationInFrames * 0.72);
  const isBuildMode = frame >= clickFrame;

  const diffPop = spring({
    frame: Math.max(0, frame - clickFrame - 6),
    fps,
    config: { damping: 16, stiffness: 190 },
  });

  const cursorWaypoints: CursorWaypoint[] = [
    { frame: 10, x: 740, y: 390 },
    { frame: clickFrame - 6, x: 325, y: 112 },
    { frame: clickFrame, x: 325, y: 112, click: true },
    { frame: durationInFrames - 10, x: 460, y: 265 },
  ];

  return (
    <SceneShell
      spec={spec}
      durationInFrames={durationInFrames}
      shakeTriggerFrame={stampFrame}
    >
      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 34,
        }}
      >
        <Window3D
          title="opencode — ~/auth-service"
          theme="cream"
          statusText={isBuildMode ? 'BUILD MODE' : 'PLAN MODE'}
          statusColor={isBuildMode ? '#16a34a' : '#2563eb'}
          width={890}
          tiltX={3}
          tiltY={-4}
        >
          <div style={{ padding: '26px 32px', display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Mode Toggle Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: '#f4f4f6',
                padding: '10px 14px',
                borderRadius: 16,
                border: '2px solid #e4e4e7',
              }}
            >
              <div style={{ display: 'flex', gap: 10 }}>
                <div
                  style={{
                    padding: '10px 22px',
                    borderRadius: 12,
                    fontFamily: FONTS.sans,
                    fontSize: 22,
                    fontWeight: 700,
                    backgroundColor: !isBuildMode ? '#141418' : 'transparent',
                    color: !isBuildMode ? '#ffffff' : '#52525b',
                  }}
                >
                  Plan Mode
                </div>
                <div
                  style={{
                    padding: '10px 22px',
                    borderRadius: 12,
                    fontFamily: FONTS.sans,
                    fontSize: 22,
                    fontWeight: 800,
                    backgroundColor: isBuildMode ? '#16a34a' : 'transparent',
                    color: isBuildMode ? '#ffffff' : '#52525b',
                  }}
                >
                  Build Mode
                </div>
              </div>

              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 19,
                  color: '#71717a',
                }}
              >
                model: qwen3-coder
              </div>
            </div>

            {/* File Diff Block */}
            <div
              style={{
                backgroundColor: '#141418',
                borderRadius: 18,
                padding: '22px 26px',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                fontFamily: FONTS.mono,
                fontSize: 22,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  color: '#a1a1aa',
                  marginBottom: 6,
                }}
              >
                <FileCode2 size={22} color="#60a5fa" />
                src/auth/verifySession.ts
              </div>
              <div
                style={{
                  backgroundColor: 'rgba(239, 68, 68, 0.16)',
                  color: '#fca5a5',
                  padding: '8px 14px',
                  borderRadius: 8,
                }}
              >
                - return decodeLegacy(token);
              </div>
              <div
                style={{
                  backgroundColor: 'rgba(34, 197, 94, 0.18)',
                  color: '#86efac',
                  padding: '8px 14px',
                  borderRadius: 8,
                  opacity: interpolate(diffPop, [0, 0.4], [0.2, 1], {
                    extrapolateRight: 'clamp',
                  }),
                  transform: `translateX(${interpolate(diffPop, [0, 1], [-18, 0])}px)`,
                }}
              >
                + return verifyJwtWithExpiry(token, key);
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  color: '#4ade80',
                  marginTop: 6,
                  opacity: isBuildMode ? 1 : 0.25,
                }}
              >
                <CheckCircle2 size={24} color="#4ade80" />
                npm test: 14 / 14 passing (0.4s)
              </div>
            </div>
          </div>
        </Window3D>

        <AudioWaveform promptLabel="Refactor auth & fix tests" width={880} />

        <StampBadge
          label="ALREADY CODING"
          triggerFrame={stampFrame}
          variant="green"
          rotateDeg={-5}
          fontSize={34}
          style={{
            position: 'absolute',
            bottom: 72,
            right: 22,
          }}
        />

        <AnimatedCursor waypoints={cursorWaypoints} />
      </div>
    </SceneShell>
  );
};
