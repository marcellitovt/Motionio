import React from 'react';
import { Code2, Film, Zap } from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneProps, SceneShell } from '../../components/SceneShell';
import { StampBadge } from '../../components/StampBadge';
import { Window3D } from '../../components/Window3D';
import { FONTS } from '../../theme/fonts';

export const WfScene01Hook: React.FC<SceneProps> = ({
  spec,
  durationInFrames,
  accentColor = '#ff4f28',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stampFrame = Math.round(durationInFrames * 0.66);
  const progress = interpolate(frame, [10, Math.round(durationInFrames * 0.6)], [0.1, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pct = Math.round(progress * 100);
  const dashOffset = -(frame * 4) % 40;

  const rightPop = spring({
    frame: Math.max(0, frame - Math.round(durationInFrames * 0.4)),
    fps,
    config: { damping: 12, stiffness: 200 },
  });

  return (
    <SceneShell
      spec={spec}
      durationInFrames={durationInFrames}
      accentColor={accentColor}
      shakeTriggerFrame={stampFrame}
    >
      <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
        <Window3D
          title="pipeline-converter"
          theme="dark"
          statusText={`${pct}%`}
          statusColor={pct === 100 ? '#22c55e' : '#ff9f43'}
          width={890}
          tiltX={5}
          tiltY={-5}
        >
          <div
            style={{
              padding: '48px 44px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 24,
              background:
                'radial-gradient(circle at 50% 60%, rgba(255,79,40,0.12), transparent 70%)',
            }}
          >
            {/* Left: Paid Agency */}
            <div
              style={{
                width: 290,
                height: 330,
                borderRadius: '145px 145px 24px 24px',
                border: '2px solid rgba(96, 165, 250, 0.45)',
                background:
                  'linear-gradient(180deg, rgba(37, 99, 235, 0.25) 0%, rgba(30, 64, 175, 0.65) 100%)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 18,
              }}
            >
              <div
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: 24,
                  backgroundColor: '#2563eb',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Film size={52} color="#ffffff" />
              </div>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 22,
                  fontWeight: 700,
                  color: '#bfdbfe',
                  letterSpacing: '0.08em',
                }}
              >
                AGENCY
              </div>
              <div
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 24,
                  fontWeight: 700,
                  color: '#93c5fd',
                }}
              >
                $1,500 / reel
              </div>
            </div>

            {/* Center Beam */}
            <div
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 18,
              }}
            >
              <svg width="170" height="24" viewBox="0 0 170 24">
                <line
                  x1="0"
                  y1="12"
                  x2="170"
                  y2="12"
                  stroke="#ff4f28"
                  strokeWidth="6"
                  strokeDasharray="16 10"
                  strokeDashoffset={dashOffset}
                  strokeLinecap="round"
                />
              </svg>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 99,
                  backgroundColor: 'rgba(255, 79, 40, 0.18)',
                  border: '2px solid rgba(255, 79, 40, 0.55)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Zap size={34} color="#ff6b3d" fill="#ff4f28" />
              </div>
            </div>

            {/* Right: Motionio */}
            <div
              style={{
                width: 290,
                height: 330,
                borderRadius: '145px 145px 24px 24px',
                border: '2px solid rgba(255, 79, 40, 0.55)',
                backgroundColor: '#101015',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 18,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  bottom: 0,
                  height: `${pct}%`,
                  background:
                    'linear-gradient(180deg, rgba(255,79,40,0.28) 0%, rgba(255,79,40,0.06) 100%)',
                }}
              />
              <div
                style={{
                  position: 'relative',
                  width: 96,
                  height: 96,
                  borderRadius: 24,
                  backgroundColor: '#1c1c24',
                  border: '2px solid #ff4f28',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: `scale(${interpolate(rightPop, [0, 1], [0.7, 1])})`,
                  opacity: interpolate(rightPop, [0, 0.4], [0.25, 1], {
                    extrapolateRight: 'clamp',
                  }),
                }}
              >
                <Code2 size={50} color="#ff4f28" strokeWidth={2.5} />
              </div>
              <div
                style={{
                  position: 'relative',
                  fontFamily: FONTS.mono,
                  fontSize: 22,
                  fontWeight: 700,
                  color: '#ff9678',
                  letterSpacing: '0.08em',
                }}
              >
                MOTIONIO
              </div>
              <div
                style={{
                  position: 'relative',
                  fontFamily: FONTS.sans,
                  fontSize: 24,
                  fontWeight: 800,
                  color: '#4ade80',
                }}
              >
                $0 / forever
              </div>
            </div>
          </div>
        </Window3D>

        <StampBadge
          label="OPEN SOURCE"
          showCheck
          triggerFrame={stampFrame}
          variant="green"
          rotateDeg={-6}
          fontSize={38}
          style={{ position: 'absolute', bottom: -36, right: 26 }}
        />
      </div>
    </SceneShell>
  );
};
