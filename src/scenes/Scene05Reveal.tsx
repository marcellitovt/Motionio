import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { OllamaLogo, OpenCodeLogo } from '../components/BrandIcons';
import { SceneProps, SceneShell } from '../components/SceneShell';
import { HalftoneFlash } from '../components/SceneTransition';
import { FONTS } from '../theme/fonts';

export const Scene05Reveal: React.FC<SceneProps> = ({
  spec,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const switchFrame = Math.round(durationInFrames * 0.42);
  const isRevealed = frame >= switchFrame;

  const minuteAngle = interpolate(frame, [0, switchFrame], [0, 320], {
    extrapolateRight: 'clamp',
  });
  const hourAngle = minuteAngle / 12;

  const revealPop = spring({
    frame: Math.max(0, frame - switchFrame),
    fps,
    config: { damping: 12, stiffness: 200 },
  });

  return (
    <SceneShell
      spec={spec}
      durationInFrames={durationInFrames}
      themeOverride={isRevealed ? 'dark' : 'cream'}
      glowOpacity={isRevealed ? 0.34 : 0.1}
      shakeTriggerFrame={switchFrame}
    >
      <HalftoneFlash triggerFrame={switchFrame - 4} durationFrames={14} />

      {!isRevealed ? (
        /* Analog Ticking Clock */
        <div
          style={{
            width: 390,
            height: 390,
            borderRadius: 999,
            backgroundColor: '#ffffff',
            border: '12px solid #141418',
            boxShadow: '0 28px 65px rgba(0, 0, 0, 0.16)',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Tick marks */}
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                width: i % 3 === 0 ? 7 : 4,
                height: i % 3 === 0 ? 22 : 13,
                backgroundColor: '#141418',
                borderRadius: 4,
                top: 16,
                left: '50%',
                transformOrigin: '50% 179px',
                transform: `translateX(-50%) rotate(${i * 30}deg)`,
              }}
            />
          ))}

          {/* Hour Hand */}
          <div
            style={{
              position: 'absolute',
              width: 10,
              height: 92,
              backgroundColor: '#141418',
              borderRadius: 99,
              bottom: '50%',
              transformOrigin: '50% 100%',
              transform: `rotate(${hourAngle}deg)`,
            }}
          />

          {/* Minute Hand */}
          <div
            style={{
              position: 'absolute',
              width: 7,
              height: 138,
              backgroundColor: '#ff4f28',
              borderRadius: 99,
              bottom: '50%',
              transformOrigin: '50% 100%',
              transform: `rotate(${minuteAngle}deg)`,
            }}
          />

          {/* Center Pin */}
          <div
            style={{
              width: 24,
              height: 24,
              borderRadius: 99,
              backgroundColor: '#ff4f28',
              border: '4px solid #141418',
              zIndex: 4,
            }}
          />
        </div>
      ) : (
        /* Dramatic Logo Drop */
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 34,
            transform: `scale(${interpolate(revealPop, [0, 1], [0.72, 1])})`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
            <OpenCodeLogo size={142} />
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 64,
                fontWeight: 800,
                color: '#ff4f28',
              }}
            >
              +
            </div>
            <OllamaLogo size={142} />
          </div>

          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 72,
              fontWeight: 800,
              color: '#ffffff',
              letterSpacing: '-0.03em',
              textAlign: 'center',
            }}
          >
            Local Stack
          </div>

          <div
            style={{
              backgroundColor: '#16a34a',
              color: '#ffffff',
              padding: '14px 36px',
              borderRadius: 999,
              fontFamily: FONTS.mono,
              fontSize: 26,
              fontWeight: 700,
              boxShadow: '0 14px 35px rgba(22, 163, 74, 0.4)',
            }}
          >
            open source · MIT · $0
          </div>
        </div>
      )}
    </SceneShell>
  );
};
