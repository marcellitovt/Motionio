import React from 'react';
import { Volume2 } from 'lucide-react';
import { interpolate, useCurrentFrame } from 'remotion';
import { SceneProps, SceneShell } from '../../components/SceneShell';
import { Window3D } from '../../components/Window3D';
import { FONTS } from '../../theme/fonts';

const SFX_TRACKS = [
  { name: 'sfx_whoosh.wav', frameTag: 'f:02', pos: 0.14, color: '#3b82f6' },
  { name: 'sfx_pop.wav', frameTag: 'f:26', pos: 0.38, color: '#a855f7' },
  { name: 'sfx_click.wav', frameTag: 'f:48', pos: 0.58, color: '#ff4f28' },
  { name: 'sfx_stamp.wav', frameTag: 'f:68', pos: 0.78, color: '#16a34a' },
];

export const WfScene06SfxLayer: React.FC<SceneProps> = ({
  spec,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const sweep = interpolate(frame, [6, durationInFrames - 8], [0.05, 0.92], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <SceneShell spec={spec} durationInFrames={durationInFrames}>
      <Window3D
        title="scripts/generate_default_sfx.py"
        theme="cream"
        statusText="44.1kHz WAV"
        statusColor="#16a34a"
        width={890}
        tiltX={3}
        tiltY={-4}
      >
        <div
          style={{
            padding: '32px 34px',
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
            position: 'relative',
          }}
        >
          {SFX_TRACKS.map((track) => {
            const triggered = sweep >= track.pos;
            return (
              <div
                key={track.name}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 18,
                  padding: '16px 20px',
                  borderRadius: 18,
                  backgroundColor: triggered ? '#141418' : '#f4f4f6',
                  border: `2.5px solid ${triggered ? track.color : '#e4e4e7'}`,
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    backgroundColor: triggered ? track.color : '#e4e4e7',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Volume2 size={24} color={triggered ? '#ffffff' : '#52525b'} />
                </div>

                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 22,
                      fontWeight: 700,
                      color: triggered ? '#ffffff' : '#141418',
                    }}
                  >
                    {track.name}
                  </div>
                  <div
                    style={{
                      marginTop: 8,
                      height: 10,
                      borderRadius: 99,
                      backgroundColor: triggered ? 'rgba(255,255,255,0.12)' : '#e4e4e7',
                      position: 'relative',
                    }}
                  >
                    <div
                      style={{
                        position: 'absolute',
                        left: `${track.pos * 100}%`,
                        top: -5,
                        width: 44,
                        height: 20,
                        borderRadius: 99,
                        backgroundColor: track.color,
                        transform: 'translateX(-50%)',
                      }}
                    />
                  </div>
                </div>

                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 19,
                    fontWeight: 700,
                    color: triggered ? '#4ade80' : '#71717a',
                  }}
                >
                  {track.frameTag}
                </div>
              </div>
            );
          })}
        </div>
      </Window3D>
    </SceneShell>
  );
};
