import React from 'react';
import { ExternalLink, Star } from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { AnimatedCursor, CursorWaypoint } from '../components/AnimatedCursor';
import { OllamaLogo, OpenCodeLogo } from '../components/BrandIcons';
import { SceneProps, SceneShell } from '../components/SceneShell';
import { Window3D } from '../components/Window3D';
import { FONTS } from '../theme/fonts';

export const Scene12Outro: React.FC<SceneProps> = ({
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
        {/* GitHub Repo Card */}
        <Window3D
          title="github.com/anomalyco/opencode"
          theme="dark"
          statusText="MIT License"
          statusColor="#22c55e"
          width={890}
          tiltX={3}
          tiltY={-4}
        >
          <div
            style={{
              padding: '34px 38px',
              display: 'flex',
              flexDirection: 'column',
              gap: 24,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                <OpenCodeLogo size={68} />
                <div>
                  <div
                    style={{
                      fontFamily: FONTS.sans,
                      fontSize: 34,
                      fontWeight: 800,
                      color: '#ffffff',
                    }}
                  >
                    anomalyco / opencode
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 20,
                      color: '#a1a1aa',
                    }}
                  >
                    Open-source terminal AI coding agent
                  </div>
                </div>
              </div>

              {/* Star Button */}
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

            <div
              style={{
                display: 'flex',
                gap: 16,
                flexWrap: 'wrap',
              }}
            >
              {['100% Open Source', 'Works with Ollama', 'Mac · Win · Linux'].map(
                (tag) => (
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
                )
              )}
            </div>
          </div>
        </Window3D>

        {/* Clean Link in Bio / GitHub CTA */}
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
            <OpenCodeLogo size={62} />
            <OllamaLogo size={62} />
            <div>
              <div
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 32,
                  fontWeight: 800,
                  color: '#141418',
                }}
              >
                OpenCode + Ollama
              </div>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 22,
                  color: '#52525b',
                }}
              >
                opencode.ai · ollama.com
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
