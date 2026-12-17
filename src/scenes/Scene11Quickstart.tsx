import React from 'react';
import { Terminal } from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneProps, SceneShell } from '../components/SceneShell';
import { FONTS } from '../theme/fonts';

export const Scene11Quickstart: React.FC<SceneProps> = ({
  spec,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const press1Frame = Math.round(durationInFrames * 0.22);
  const press2Frame = Math.round(durationInFrames * 0.52);

  const getKeyPressOffset = (trigger: number): number => {
    if (frame < trigger || frame > trigger + 14) return 0;
    const local = frame - trigger;
    return interpolate(local, [0, 4, 14], [0, 10, 0]);
  };

  const enter1 = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 220 },
  });
  const enter2 = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14, stiffness: 220 },
  });

  const dy1 = getKeyPressOffset(press1Frame);
  const dy2 = getKeyPressOffset(press2Frame);

  return (
    <SceneShell spec={spec} durationInFrames={durationInFrames}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 36,
          width: '100%',
        }}
      >
        {/* Keycap 1 */}
        <div
          style={{
            width: 780,
            padding: '34px 40px',
            borderRadius: 26,
            backgroundColor: '#ffd4c4',
            border: '4px solid #141418',
            boxShadow: `0px ${12 - dy1}px 0px #141418`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            transform: `translateY(${dy1}px) scale(${enter1})`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 14,
                backgroundColor: '#141418',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: FONTS.sans,
                fontSize: 28,
                fontWeight: 800,
              }}
            >
              1
            </div>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 36,
                fontWeight: 700,
                color: '#141418',
              }}
            >
              ollama pull qwen3
            </div>
          </div>
        </div>

        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 48,
            fontWeight: 800,
            color: '#141418',
          }}
        >
          +
        </div>

        {/* Keycap 2 */}
        <div
          style={{
            width: 780,
            padding: '34px 40px',
            borderRadius: 26,
            backgroundColor: '#dcfce7',
            border: '4px solid #141418',
            boxShadow: `0px ${12 - dy2}px 0px #141418`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            transform: `translateY(${dy2}px) scale(${enter2})`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 14,
                backgroundColor: '#16a34a',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: FONTS.sans,
                fontSize: 28,
                fontWeight: 800,
              }}
            >
              2
            </div>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 38,
                fontWeight: 700,
                color: '#141418',
              }}
            >
              opencode
            </div>
          </div>
        </div>

        {/* Bottom Capsule */}
        <div
          style={{
            marginTop: 12,
            backgroundColor: '#141418',
            color: '#ffffff',
            borderRadius: 999,
            padding: '16px 34px',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            fontFamily: FONTS.sans,
            fontSize: 26,
            fontWeight: 700,
            boxShadow: '0 18px 40px rgba(0,0,0,0.18)',
          }}
        >
          <Terminal size={26} color="#ff4f28" />
          Ready to code locally in seconds
        </div>
      </div>
    </SceneShell>
  );
};
