import React from 'react';
import { Heart, Sparkles, Trophy } from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneProps, SceneShell } from '../components/SceneShell';
import { FONTS } from '../theme/fonts';

const FLOATERS = [
  { x: -240, delay: 8, speed: 4.5, kind: 'heart' as const },
  { x: 250, delay: 14, speed: 5.2, kind: 'spark' as const },
  { x: -195, delay: 24, speed: 4.1, kind: 'spark' as const },
  { x: 210, delay: 30, speed: 4.8, kind: 'heart' as const },
];

export const Scene03HeroTribute: React.FC<SceneProps> = ({
  spec,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const framePop = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 160 },
  });

  const badgePop = spring({
    frame: Math.max(0, frame - Math.round(durationInFrames * 0.35)),
    fps,
    config: { damping: 12, stiffness: 220 },
  });

  return (
    <SceneShell spec={spec} durationInFrames={durationInFrames} glowOpacity={0.2}>
      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 36,
        }}
      >
        {/* Twin volumetric spotlight beams */}
        <svg
          width="860"
          height="740"
          viewBox="0 0 860 740"
          style={{
            position: 'absolute',
            top: -80,
            pointerEvents: 'none',
            opacity: interpolate(framePop, [0, 1], [0, 0.75]),
          }}
        >
          <polygon
            points="120,0 320,0 430,740 250,740"
            fill="rgba(250, 204, 21, 0.08)"
          />
          <polygon
            points="540,0 740,0 610,740 430,740"
            fill="rgba(250, 204, 21, 0.08)"
          />
        </svg>

        {/* Gold-framed Hooded Builder Portrait */}
        <div
          style={{
            position: 'relative',
            width: 440,
            height: 510,
            borderRadius: 28,
            padding: 18,
            background: 'linear-gradient(145deg, #facc15, #ca8a04)',
            boxShadow: '0 32px 90px rgba(250, 204, 21, 0.25)',
            transform: `scale(${interpolate(framePop, [0, 1], [0.82, 1])})`,
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              borderRadius: 16,
              backgroundColor: '#0e0e13',
              border: '3px solid #18181f',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            {/* Glowing Hooded Dev Silhouette */}
            <svg width="310" height="360" viewBox="0 0 310 360" fill="none">
              <defs>
                <radialGradient id="heroGlow" cx="50%" cy="45%" r="55%">
                  <stop offset="0%" stopColor="#ff4f28" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#ff4f28" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="155" cy="175" r="145" fill="url(#heroGlow)" />
              <path
                d="M155 46C96 46 66 95 66 155L42 325H268L244 155C244 95 214 46 155 46Z"
                fill="#14141b"
                stroke="#ff4f28"
                strokeWidth="4.5"
              />
              <ellipse
                cx="155"
                cy="148"
                rx="46"
                ry="54"
                fill="#09090d"
                stroke="#ff4f28"
                strokeWidth="3.5"
              />
              {/* Terminalvisor eyes */}
              <rect x="128" y="138" width="18" height="6" rx="3" fill="#ff5b37" />
              <rect x="164" y="138" width="18" height="6" rx="3" fill="#ff5b37" />
            </svg>
          </div>

          {/* Floating Hearts & Sparks */}
          {FLOATERS.map((fl, i) => {
            const age = Math.max(0, frame - fl.delay);
            const y = interpolate(age, [0, 60], [340, 20], {
              extrapolateRight: 'clamp',
            });
            const opacity = interpolate(age, [0, 12, 48, 60], [0, 1, 1, 0], {
              extrapolateRight: 'clamp',
            });
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: 220 + fl.x,
                  top: y,
                  opacity,
                  transform: `translateX(${Math.sin(age * 0.15) * 14}px)`,
                }}
              >
                {fl.kind === 'heart' ? (
                  <Heart size={42} color="#fb7185" fill="#f43f5e" />
                ) : (
                  <Sparkles size={40} color="#facc15" fill="#fde047" />
                )}
              </div>
            );
          })}
        </div>

        {/* Gold Title Pill */}
        <div
          style={{
            backgroundColor: '#facc15',
            color: '#141418',
            padding: '16px 36px',
            borderRadius: 999,
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            fontFamily: FONTS.sans,
            fontSize: 30,
            fontWeight: 800,
            letterSpacing: '0.05em',
            boxShadow: '0 18px 42px rgba(250, 204, 21, 0.35)',
            transform: `scale(${badgePop})`,
          }}
        >
          <Trophy size={30} color="#141418" strokeWidth={2.5} />
          OPEN-SOURCE BUILDERS
        </div>
      </div>
    </SceneShell>
  );
};
