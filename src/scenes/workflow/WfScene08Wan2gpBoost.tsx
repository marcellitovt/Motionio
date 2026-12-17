import React from 'react';
import { Check, FolderOpen, Mic, Music } from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneProps, SceneShell } from '../../components/SceneShell';
import { Window3D } from '../../components/Window3D';
import { FONTS } from '../../theme/fonts';

const OVERRIDES = [
  { file: 'voiceover.wav', source: 'Wan2GP Voice Clone', Icon: Mic, delay: 14 },
  { file: 'bgm_custom.mp3', source: 'Wan2GP Soundtrack', Icon: Music, delay: 32 },
];

export const WfScene08Wan2gpBoost: React.FC<SceneProps> = ({
  spec,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <SceneShell spec={spec} durationInFrames={durationInFrames}>
      <Window3D
        title="Google Drive / Motionio / assets"
        theme="cream"
        statusText="Auto Override"
        statusColor="#16a34a"
        width={890}
        tiltX={3}
        tiltY={-4}
      >
        <div style={{ padding: '32px 34px', display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              fontFamily: FONTS.sans,
              fontSize: 25,
              fontWeight: 800,
              color: '#141418',
            }}
          >
            <FolderOpen size={30} color="#2563eb" />
            Drop any Wan2GP export to override defaults:
          </div>

          {OVERRIDES.map((item) => {
            const pop = spring({
              frame: Math.max(0, frame - item.delay),
              fps,
              config: { damping: 14, stiffness: 220 },
            });
            const { Icon } = item;
            return (
              <div
                key={item.file}
                style={{
                  borderRadius: 20,
                  backgroundColor: '#f8fafc',
                  border: '3px solid #141418',
                  boxShadow: '6px 8px 0px #141418',
                  padding: '22px 26px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  transform: `translateY(${interpolate(pop, [0, 1], [30, 0])}px)`,
                  opacity: interpolate(pop, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' }),
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                  <div
                    style={{
                      width: 58,
                      height: 58,
                      borderRadius: 16,
                      backgroundColor: '#eff6ff',
                      border: '2px solid #3b82f6',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon size={28} color="#2563eb" />
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 24,
                        fontWeight: 700,
                        color: '#141418',
                      }}
                    >
                      {item.file}
                    </div>
                    <div
                      style={{
                        fontFamily: FONTS.sans,
                        fontSize: 20,
                        color: '#52525b',
                      }}
                    >
                      {item.source}
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: '#16a34a',
                    color: '#ffffff',
                    borderRadius: 99,
                    padding: '10px 18px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    fontFamily: FONTS.mono,
                    fontSize: 18,
                    fontWeight: 700,
                  }}
                >
                  <Check size={18} strokeWidth={3} />
                  SYNCED
                </div>
              </div>
            );
          })}
        </div>
      </Window3D>
    </SceneShell>
  );
};
