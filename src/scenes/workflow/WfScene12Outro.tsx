import React from 'react';
import { Code2, ExternalLink, Star } from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { AnimatedCursor, CursorWaypoint } from '../../components/AnimatedCursor';
import { SceneProps, SceneShell } from '../../components/SceneShell';
import { Window3D } from '../../components/Window3D';
import { FONTS } from '../../theme/fonts';

export const WfScene12Outro: React.FC<SceneProps> = ({
  spec,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const starClickFrame = Math.round(durationInFrames * 0.44);
  const isStarred = frame >= starClickFrame;

  const plusStarPop = spring({
    frame: Math.max(0, frame - starClickFrame),
    fps,
    config: { damping: 12, stiffness: 280 },
  });

  const ctaPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 15, stiffness: 200 },
  });

  const cursorWaypoints: CursorWaypoint[] = [
    { frame: 4, x: 480, y: 330 },
    { frame: starClickFrame - 6, x: 775, y: 145 },
    { frame: starClickFrame, x: 775, y: 145, click: true },
    { frame: durationInFrames - 6, x: 785, y: 158 },
  ];

  return (
    <SceneShell spec={spec} durationInFrames={durationInFrames} glowOpacity={0.3}>
      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 38,
          width: 890,
        }}
      >
        <Window3D
          title="github.com/marcellitovt/Motionio"
          theme="dark"
          statusText="Open Source"
          statusColor="#22c55e"
          width={890}
          tiltX={3}
          tiltY={-4}
        >
          <div style={{ padding: '34px 38px', display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                <div
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: 18,
                    backgroundColor: '#1b1b24',
                    border: '2px solid #ff4f28',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Code2 size={38} color="#ff4f28" />
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: FONTS.sans,
                      fontSize: 34,
                      fontWeight: 800,
                      color: '#ffffff',
                    }}
                  >
                    marcellitovt / Motionio
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 20,
                      color: '#a1a1aa',
                    }}
                  >
                    Remotion + Kokoro + Colab GPU Reels
                  </div>
                </div>
              </div>

              <div style={{ position: 'relative' }}>
                <div
                  style={{
                    backgroundColor: isStarred ? '#facc15' : '#262630',
                    color: isStarred ? '#141418' : '#ffffff',
                    border: `2px solid ${isStarred ? '#fde047' : 'rgba(255,255,255,0.2)'}`,
                    borderRadius: 16,
                    padding: '12px 24px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    fontFamily: FONTS.sans,
                    fontSize: 24,
                    fontWeight: 800,
                  }}
                >
                  <Star
                    size={24}
                    color={isStarred ? '#141418' : '#facc15'}
                    fill={isStarred ? '#141418' : 'none'}
                  />
                  {isStarred ? 'Starred' : 'Star'}
                </div>

                {isStarred ? (
                  <div
                    style={{
                      position: 'absolute',
                      top: -42,
                      right: 0,
                      backgroundColor: '#16a34a',
                      color: '#ffffff',
                      padding: '6px 14px',
                      borderRadius: 99,
                      fontFamily: FONTS.mono,
                      fontSize: 20,
                      fontWeight: 700,
                      transform: `translateY(${interpolate(
                        plusStarPop,
                        [0, 1],
                        [12, 0]
                      )}px) scale(${plusStarPop})`,
                    }}
                  >
                    +1 STAR
                  </div>
                ) : null}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              {['Remotion v4', 'Colab Notebook', 'Kokoro + Whisper'].map((tag) => (
                <div
                  key={tag}
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 20,
                    color: '#d4d4d8',
                    backgroundColor: '#20202a',
                    border: '1.5px solid rgba(255,255,255,0.12)',
                    padding: '10px 18px',
                    borderRadius: 12,
                  }}
                >
                  {tag}
                </div>
              ))}
            </div>
          </div>
        </Window3D>

        <div
          style={{
            width: 820,
            borderRadius: 28,
            backgroundColor: '#ffffff',
            border: '4px solid #16a34a',
            boxShadow: '0 24px 70px rgba(22, 163, 74, 0.35)',
            padding: '28px 36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            transform: `scale(${ctaPop})`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <div
              style={{
                width: 58,
                height: 58,
                borderRadius: 16,
                backgroundColor: '#141418',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Code2 size={32} color="#ff4f28" />
            </div>
            <div>
              <div
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 32,
                  fontWeight: 800,
                  color: '#141418',
                }}
              >
                Motionio Studio
              </div>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 20,
                  color: '#52525b',
                }}
              >
                github.com/marcellitovt/Motionio
              </div>
            </div>
          </div>

          <div
            style={{
              backgroundColor: '#16a34a',
              color: '#ffffff',
              borderRadius: 18,
              padding: '16px 26px',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              fontFamily: FONTS.sans,
              fontSize: 26,
              fontWeight: 800,
            }}
          >
            Link in Bio
            <ExternalLink size={24} />
          </div>
        </div>

        <AnimatedCursor waypoints={cursorWaypoints} />
      </div>
    </SceneShell>
  );
};
