import React from 'react';
import { Clapperboard } from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneProps, SceneShell } from '../../components/SceneShell';
import { FONTS } from '../../theme/fonts';

export const WfScene11TwoCommands: React.FC<SceneProps> = ({
  spec,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const press1Frame = Math.round(durationInFrames * 0.22);
  const press2Frame = Math.round(durationInFrames * 0.54);

  const getKeyPressOffset = (trigger: number): number => {
    if (frame < trigger || frame > trigger + 14) return 0;
    const local = frame - trigger;
    return interpolate(local, [0, 4, 14], [0, 10, 0]);
  };

  const enter1 = spring({ frame, fps, config: { damping: 14, stiffness: 220 } });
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
        <div
          style={{
            width: 800,
            padding: '32px 38px',
            borderRadius: 26,
            backgroundColor: '#ffd4c4',
            border: '4px solid #141418',
            boxShadow: `0px ${12 - dy1}px 0px #141418`,
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            transform: `translateY(${dy1}px) scale(${enter1})`,
          }}
        >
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
              flexShrink: 0,
            }}
          >
            1
          </div>
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 31,
              fontWeight: 700,
              color: '#141418',
            }}
          >
            {'Edit manifests/<Reel>.json'}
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

        <div
          style={{
            width: 800,
            padding: '32px 38px',
            borderRadius: 26,
            backgroundColor: '#dcfce7',
            border: '4px solid #141418',
            boxShadow: `0px ${12 - dy2}px 0px #141418`,
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            transform: `translateY(${dy2}px) scale(${enter2})`,
          }}
        >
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
              flexShrink: 0,
            }}
          >
            2
          </div>
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 31,
              fontWeight: 700,
              color: '#141418',
            }}
          >
            Run Colab Cells 1–5
          </div>
        </div>

        <div
          style={{
            marginTop: 10,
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
          }}
        >
          <Clapperboard size={26} color="#ff4f28" />
          1080×1920 · 30fps · Ready to post
        </div>
      </div>
    </SceneShell>
  );
};
