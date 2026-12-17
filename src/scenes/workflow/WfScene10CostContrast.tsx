import React from 'react';
import { Check } from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneProps, SceneShell } from '../../components/SceneShell';
import { StampBadge } from '../../components/StampBadge';
import { FONTS } from '../../theme/fonts';

export const WfScene10CostContrast: React.FC<SceneProps> = ({
  spec,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const switchFrame = Math.round(durationInFrames * 0.48);
  const stampFrame = Math.round(durationInFrames * 0.72);
  const isZeroReveal = frame >= switchFrame;

  const billCount = Math.round(
    interpolate(frame, [6, Math.round(switchFrame * 0.65)], [0, 60], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  const flipPop = spring({
    frame: Math.max(0, frame - switchFrame),
    fps,
    config: { damping: 13, stiffness: 210 },
  });

  const perks = ['No Watermarks', 'No Credit Caps', 'Own Every Line'];

  return (
    <SceneShell
      spec={spec}
      durationInFrames={durationInFrames}
      themeOverride={isZeroReveal ? 'dark' : 'cream'}
      shakeTriggerFrame={isZeroReveal ? stampFrame : switchFrame}
    >
      {!isZeroReveal ? (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 34,
          }}
        >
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
              VIDEO EDITOR + AI CAPTION SAAS
            </div>
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 122,
                fontWeight: 800,
                color: '#dc2626',
                lineHeight: 1,
                letterSpacing: '-0.04em',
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
                fontSize: 26,
                fontWeight: 800,
              }}
            >
              Pay. Every. Month.
            </div>
          </div>

          <div style={{ display: 'flex', gap: 18 }}>
            {perks.map((perk, idx) => {
              const pPop = spring({
                frame: Math.max(0, frame - (10 + idx * 8)),
                fps,
                config: { damping: 14, stiffness: 240 },
              });
              return (
                <div
                  key={perk}
                  style={{
                    padding: '16px 22px',
                    borderRadius: 18,
                    backgroundColor: '#ffffff',
                    border: '3px solid #141418',
                    boxShadow: '5px 7px 0px #141418',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    fontFamily: FONTS.sans,
                    fontSize: 21,
                    fontWeight: 800,
                    color: '#141418',
                    transform: `scale(${pPop})`,
                  }}
                >
                  <Check size={20} color="#16a34a" strokeWidth={3} />
                  {perk}
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div style={{ position: 'relative' }}>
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
                display: 'flex',
                alignItems: 'baseline',
                gap: 28,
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
                $60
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
              code once · render unlimited reels
            </div>
          </div>

          <StampBadge
            label="ZERO WATERMARKS"
            triggerFrame={stampFrame}
            variant="green"
            rotateDeg={-6}
            fontSize={32}
            style={{ position: 'absolute', bottom: -30, right: 24 }}
          />
        </div>
      )}
    </SceneShell>
  );
};
