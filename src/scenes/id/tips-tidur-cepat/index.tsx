import React from 'react';
import { Activity, Check, HeartPulse, Moon, Wind } from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneProps } from '../../../components/SceneShell';
import { FONTS } from '../../../theme/fonts';
import { BespokeStage } from '../BespokeStage';

const stageCfg = {
  bg: '#0c0914',
  gridColor: 'rgba(168, 85, 247, 0.065)',
  glowColor: 'rgba(168, 85, 247, 0.16)',
  isDark: true,
  eyebrowTag: 'TIPS TIDUR #07',
  eyebrowBg: '#a855f7',
  eyebrowText: '#ffffff',
  activeCaptionColor: '#c084fc',
};

const Scene01Hook: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const steps = ['4', '7', '8'];

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 840, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30 }}>
        <Moon size={64} color="#c084fc" />
        <div style={{ fontFamily: FONTS.sans, fontSize: 48, fontWeight: 800, color: '#ffffff', textAlign: 'center' }}>
          Susah Merem Jam 2 Pagi? Pakai Teknik Napas
        </div>
        <div style={{ display: 'flex', gap: 22 }}>
          {steps.map((num, idx) => {
            const pop = spring({ frame: Math.max(0, frame - idx * 8), fps, config: { damping: 12, stiffness: 220 } });
            return (
              <div
                key={num}
                style={{
                  width: 170,
                  height: 170,
                  borderRadius: 34,
                  backgroundColor: '#1a122b',
                  border: '3px solid #a855f7',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: FONTS.sans,
                  fontSize: 88,
                  fontWeight: 800,
                  color: '#e9d5ff',
                  transform: `scale(${pop})`,
                }}
              >
                {num}
              </div>
            );
          })}
        </div>
      </div>
    </BespokeStage>
  );
};

const Scene02Stress: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const pulse = Math.round(86 + Math.sin(frame * 0.4) * 4);

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 840, borderRadius: 28, backgroundColor: '#1a1224', border: '3px solid #fb7185', padding: '38px 36px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
        <HeartPulse size={56} color="#fb7185" />
        <div style={{ fontFamily: FONTS.mono, fontSize: 21, color: '#fda4af' }}>SARAF SIMPATIK AKTIF (OVERTHINKING)</div>
        <div style={{ fontFamily: FONTS.sans, fontSize: 82, fontWeight: 800, color: '#ffffff' }}>{pulse} BPM</div>
        <div style={{ fontFamily: FONTS.sans, fontSize: 26, color: '#e2e8f0' }}>Detak tinggi mencegah otak masuk fase ngantuk</div>
      </div>
    </BespokeStage>
  );
};

const Scene03Breath478: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const prog = frame / Math.max(1, durationInFrames);

  let phaseLabel = '4 DETIK · TARIK LEWAT HIDUNG';
  let scale = 1.0;
  let orbColor = '#38bdf8';

  if (prog < 0.32) {
    phaseLabel = '4 DETIK · TARIK NAPAS';
    scale = interpolate(prog, [0, 0.32], [0.75, 1.18]);
    orbColor = '#38bdf8';
  } else if (prog < 0.68) {
    phaseLabel = '7 DETIK · TAHAN TENANG';
    scale = 1.18;
    orbColor = '#a855f7';
  } else {
    phaseLabel = '8 DETIK · HEMBUS PELAN';
    scale = interpolate(prog, [0.68, 1], [1.18, 0.72]);
    orbColor = '#34d399';
  }

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 840, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 40 }}>
        <div
          style={{
            width: 260,
            height: 260,
            borderRadius: 999,
            backgroundColor: `${orbColor}28`,
            border: `6px solid ${orbColor}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${scale})`,
          }}
        >
          <Wind size={88} color={orbColor} />
        </div>
        <div
          style={{
            padding: '16px 32px',
            borderRadius: 999,
            backgroundColor: '#1a122b',
            border: `2.5px solid ${orbColor}`,
            fontFamily: FONTS.mono,
            fontSize: 28,
            fontWeight: 800,
            color: '#ffffff',
          }}
        >
          {phaseLabel}
        </div>
      </div>
    </BespokeStage>
  );
};

const Scene04BpmDrop: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const bpm = Math.round(
    interpolate(frame, [6, Math.round(durationInFrames * 0.72)], [88, 62], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 820, borderRadius: 28, backgroundColor: '#111d20', border: '3px solid #34d399', padding: '42px 38px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
        <Activity size={54} color="#34d399" />
        <div style={{ fontFamily: FONTS.mono, fontSize: 21, color: '#6ee7b7' }}>SARAF VAGUS AKTIF · RELAKSASI</div>
        <div style={{ fontFamily: FONTS.sans, fontSize: 96, fontWeight: 800, color: '#34d399', lineHeight: 1 }}>
          {bpm} BPM
        </div>
        <div style={{ fontFamily: FONTS.sans, fontSize: 28, fontWeight: 700, color: '#ffffff' }}>
          Detak jantung melambat siap tidur nyenyak
        </div>
      </div>
    </BespokeStage>
  );
};

const Scene05CycleCta: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 210 } });

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 840, display: 'flex', flexDirection: 'column', gap: 18, transform: `scale(${interpolate(pop, [0, 1], [0.92, 1])})` }}>
        {[
          'Ulangi cukup 4 siklus saat lampu kamar dimatikan',
          'Simpan tips ini agar tidurmu lebih cepat malam ini',
        ].map((line) => (
          <div key={line} style={{ borderRadius: 22, backgroundColor: '#1a122b', border: '2.5px solid #a855f7', padding: '24px 28px', display: 'flex', alignItems: 'center', gap: 18 }}>
            <div style={{ width: 42, height: 42, borderRadius: 12, backgroundColor: '#a855f7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Check size={24} color="#ffffff" strokeWidth={3} />
            </div>
            <div style={{ fontFamily: FONTS.sans, fontSize: 29, fontWeight: 800, color: '#ffffff' }}>{line}</div>
          </div>
        ))}
      </div>
    </BespokeStage>
  );
};

export const TIPS_TIDUR_CEPAT_SCENES: Record<string, React.FC<SceneProps>> = {
  '01-hook': Scene01Hook,
  '02-sympathetic-stress': Scene02Stress,
  '03-breath-478': Scene03Breath478,
  '04-bpm-drop': Scene04BpmDrop,
  '05-cycle-cta': Scene05CycleCta,
};
