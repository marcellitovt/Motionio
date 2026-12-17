import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { AudioWaveform } from '../../components/AudioWaveform';
import { SceneProps, SceneShell } from '../../components/SceneShell';
import { StampBadge } from '../../components/StampBadge';
import { Window3D } from '../../components/Window3D';
import { FONTS } from '../../theme/fonts';

const WORD_TOKENS = [
  { word: 'Kokoro', time: '0.08s' },
  { word: 'voices', time: '0.49s' },
  { word: 'it,', time: '0.82s' },
  { word: 'Whisper', time: '1.18s' },
  { word: 'syncs', time: '1.62s' },
  { word: 'every', time: '2.04s' },
  { word: 'word', time: '2.41s' },
];

export const WfScene05KokoroWhisper: React.FC<SceneProps> = ({
  spec,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stampFrame = Math.round(durationInFrames * 0.72);

  return (
    <SceneShell
      spec={spec}
      durationInFrames={durationInFrames}
      shakeTriggerFrame={stampFrame}
    >
      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 30,
          width: 890,
        }}
      >
        <AudioWaveform promptLabel="kokoro-onnx · am_adam" width={880} />

        <Window3D
          title="timing.json — faster-whisper"
          theme="dark"
          statusText="16kHz · CUDA"
          statusColor="#22c55e"
          width={880}
          tiltX={4}
          tiltY={-4}
        >
          <div style={{ padding: '32px 34px', display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 21,
                color: '#a1a1aa',
              }}
            >
              word_timestamps = True → aligned to millisecond
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
              {WORD_TOKENS.map((tok, idx) => {
                const startF = 10 + idx * 10;
                const active = frame >= startF;
                const pop = spring({
                  frame: Math.max(0, frame - startF),
                  fps,
                  config: { damping: 14, stiffness: 260 },
                });
                return (
                  <div
                    key={tok.word}
                    style={{
                      padding: '12px 18px',
                      borderRadius: 14,
                      backgroundColor: active ? '#16a34a' : '#1e1e26',
                      border: `2px solid ${active ? '#86efac' : 'rgba(255,255,255,0.12)'}`,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 4,
                      transform: `scale(${active ? interpolate(pop, [0, 1], [0.85, 1]) : 1})`,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONTS.sans,
                        fontSize: 25,
                        fontWeight: 800,
                        color: '#ffffff',
                      }}
                    >
                      {tok.word}
                    </span>
                    <span
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 16,
                        color: active ? '#dcfce7' : '#71717a',
                      }}
                    >
                      {tok.time}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </Window3D>

        <StampBadge
          label="AUTO-SYNCED"
          showCheck
          triggerFrame={stampFrame}
          variant="green"
          rotateDeg={-5}
          fontSize={34}
          style={{ position: 'absolute', bottom: -32, right: 24 }}
        />
      </div>
    </SceneShell>
  );
};
