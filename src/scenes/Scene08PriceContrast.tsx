import React from 'react';
import { Check } from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  AppleGlyph,
  LinuxGlyph,
  OpenCodeLogo,
  WindowsGlyph,
} from '../components/BrandIcons';
import { SceneProps, SceneShell } from '../components/SceneShell';
import { FONTS } from '../theme/fonts';

export const Scene08PriceContrast: React.FC<SceneProps> = ({
  spec,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const switchFrame = Math.round(durationInFrames * 0.52);
  const isZeroReveal = frame >= switchFrame;

  const billCount = Math.round(
    interpolate(frame, [6, Math.round(switchFrame * 0.65)], [0, 200], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  const flipPop = spring({
    frame: Math.max(0, frame - switchFrame),
    fps,
    config: { damping: 13, stiffness: 210 },
  });

  const platforms = [
    { name: 'macOS', delay: 12, glyph: <AppleGlyph size={48} /> },
    { name: 'Windows', delay: 20, glyph: <WindowsGlyph size={44} /> },
    { name: 'Linux', delay: 28, glyph: <LinuxGlyph size={48} /> },
  ];

  return (
    <SceneShell
      spec={spec}
      durationInFrames={durationInFrames}
      themeOverride={isZeroReveal ? 'dark' : 'cream'}
      shakeTriggerFrame={switchFrame}
    >
      {!isZeroReveal ? (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 36,
          }}
        >
          {/* Cloud Invoice Card */}
          <div
            style={{
              width: 720,
              borderRadius: 28,
              backgroundColor: '#ffffff',
              border: '4px solid #141418',
              boxShadow: '12px 14px 0px #141418',
              padding: '38px 44px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 14,
            }}
          >
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 21,
                fontWeight: 700,
                color: '#71717a',
                letterSpacing: '0.1em',
              }}
            >
              YOUR MONTHLY AI BILL
            </div>
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 36,
                fontWeight: 800,
                color: '#141418',
              }}
            >
              Cloud Coding Pro
            </div>
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 122,
                fontWeight: 800,
                color: '#dc2626',
                lineHeight: 1,
                letterSpacing: '-0.04em',
                marginTop: 8,
              }}
            >
              ${billCount}
            </div>
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 28,
                fontWeight: 700,
                color: '#52525b',
                marginBottom: 14,
              }}
            >
              / month
            </div>
            <div
              style={{
                width: '100%',
                backgroundColor: '#141418',
                color: '#ffffff',
                borderRadius: 14,
                padding: '16px 24px',
                textAlign: 'center',
                fontFamily: FONTS.sans,
                fontSize: 28,
                fontWeight: 800,
              }}
            >
              Pay. Every. Month.
            </div>
          </div>

          {/* Cross-Platform Badges */}
          <div style={{ display: 'flex', gap: 22 }}>
            {platforms.map((p) => {
              const pPop = spring({
                frame: Math.max(0, frame - p.delay),
                fps,
                config: { damping: 14, stiffness: 240 },
              });
              return (
                <div
                  key={p.name}
                  style={{
                    position: 'relative',
                    width: 220,
                    padding: '20px 18px',
                    borderRadius: 20,
                    backgroundColor: '#ffffff',
                    border: '3px solid #141418',
                    boxShadow: '6px 8px 0px #141418',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 14,
                    transform: `scale(${pPop})`,
                  }}
                >
                  {p.glyph}
                  <div
                    style={{
                      fontFamily: FONTS.sans,
                      fontSize: 24,
                      fontWeight: 800,
                      color: '#141418',
                    }}
                  >
                    {p.name}
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      top: -12,
                      right: -12,
                      width: 34,
                      height: 34,
                      borderRadius: 99,
                      backgroundColor: '#16a34a',
                      border: '2.5px solid #141418',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Check size={20} color="#ffffff" strokeWidth={3} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* $0 Reveal Card */
        <div
          style={{
            width: 780,
            borderRadius: 34,
            backgroundColor: '#ffffff',
            border: '4px solid #22c55e',
            boxShadow: '0 34px 90px rgba(34, 197, 94, 0.25)',
            padding: '44px 48px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 24,
            transform: `scale(${interpolate(flipPop, [0, 1], [0.84, 1])})`,
          }}
        >
          <div
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <OpenCodeLogo size={54} />
              <span
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 32,
                  fontWeight: 800,
                  color: '#141418',
                }}
              >
                OpenCode + Ollama
              </span>
            </div>
            <div
              style={{
                backgroundColor: '#16a34a',
                color: '#ffffff',
                padding: '8px 20px',
                borderRadius: 999,
                fontFamily: FONTS.sans,
                fontSize: 22,
                fontWeight: 800,
              }}
            >
              open source
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: 28,
              margin: '12px 0',
            }}
          >
            <span
              style={{
                fontFamily: FONTS.sans,
                fontSize: 72,
                fontWeight: 800,
                color: '#ef4444',
                textDecoration: 'line-through',
                opacity: 0.45,
              }}
            >
              $200
            </span>
            <span
              style={{
                fontFamily: FONTS.sans,
                fontSize: 164,
                fontWeight: 800,
                color: '#16a34a',
                lineHeight: 1,
                letterSpacing: '-0.04em',
              }}
            >
              $0
            </span>
          </div>

          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 26,
              fontWeight: 600,
              color: '#52525b',
            }}
          >
            the entire stack costs nothing
          </div>
        </div>
      )}
    </SceneShell>
  );
};
