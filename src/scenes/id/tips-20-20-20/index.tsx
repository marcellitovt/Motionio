import React from 'react';
import { Bell, Check, Eye, Laptop, Trees } from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneProps } from '../../../components/SceneShell';
import { FONTS } from '../../../theme/fonts';
import { BespokeStage } from '../BespokeStage';

const stageCfg = {
  bg: '#f5f6ef',
  gridColor: 'rgba(22, 163, 74, 0.065)',
  glowColor: 'rgba(22, 163, 74, 0.1)',
  isDark: false,
  eyebrowTag: 'TIPS MATA #06',
  eyebrowBg: '#16a34a',
  eyebrowText: '#ffffff',
  activeCaptionColor: '#16a34a',
};

const Scene01Hook: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const nums = [
    { val: '20', sub: 'MENIT' },
    { val: '20', sub: 'KAKI' },
    { val: '20', sub: 'DETIK' },
  ];

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 840, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30 }}>
        <Eye size={68} color="#16a34a" />
        <div style={{ fontFamily: FONTS.sans, fontSize: 48, fontWeight: 800, color: '#141418', textAlign: 'center' }}>
          Mata Lelah Depan Layar? Pakai Rumus Ini
        </div>
        <div style={{ display: 'flex', gap: 22, width: '100%' }}>
          {nums.map((n, idx) => {
            const pop = spring({ frame: Math.max(0, frame - idx * 8), fps, config: { damping: 12, stiffness: 230 } });
            return (
              <div
                key={n.sub}
                style={{
                  flex: 1,
                  borderRadius: 26,
                  backgroundColor: '#ffffff',
                  border: '4.5px solid #141418',
                  boxShadow: '8px 10px 0px #141418',
                  padding: '28px 14px',
                  textAlign: 'center',
                  transform: `scale(${pop})`,
                }}
              >
                <div style={{ fontFamily: FONTS.sans, fontSize: 82, fontWeight: 800, color: '#16a34a', lineHeight: 1 }}>{n.val}</div>
                <div style={{ fontFamily: FONTS.mono, fontSize: 21, fontWeight: 800, color: '#141418', marginTop: 8 }}>{n.sub}</div>
              </div>
            );
          })}
        </div>
      </div>
    </BespokeStage>
  );
};

const Scene02EyeStrain: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const tension = interpolate(Math.sin(frame * 0.25), [-1, 1], [0.95, 1.06]);

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 840, borderRadius: 28, backgroundColor: '#fff1f2', border: '4.5px solid #dc2626', boxShadow: '10px 12px 0px #141418', padding: '40px 36px', display: 'flex', flexDirection: 'column', gap: 24, alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 40, transform: `scale(${tension})` }}>
          <Eye size={76} color="#dc2626" />
          <div style={{ width: 200, borderTop: '5px dashed #dc2626', textAlign: 'center', paddingTop: 10, fontFamily: FONTS.mono, fontSize: 22, fontWeight: 800, color: '#dc2626' }}>
            30 CM TERLALU DEKAT
          </div>
          <Laptop size={76} color="#141418" />
        </div>
        <div style={{ fontFamily: FONTS.sans, fontSize: 34, fontWeight: 800, color: '#991b1b', textAlign: 'center' }}>
          Otot Fokus Siliaris Menegang Terus-Menerus
        </div>
      </div>
    </BespokeStage>
  );
};

const Scene03Rule20: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const sec = Math.min(20, Math.round(interpolate(frame, [6, Math.round(durationInFrames * 0.72)], [1, 20], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })));

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 840, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26 }}>
        <div style={{ width: '100%', borderRadius: 28, backgroundColor: '#ffffff', border: '4.5px solid #141418', boxShadow: '9px 11px 0px #141418', padding: '32px 34px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Eye size={58} color="#16a34a" />
          <div style={{ flex: 1, margin: '0 22px', borderTop: '5px solid #16a34a', textAlign: 'center', paddingTop: 10, fontFamily: FONTS.mono, fontSize: 22, fontWeight: 800, color: '#16a34a' }}>
            TATAP JARAK 6 METER
          </div>
          <Trees size={62} color="#16a34a" />
        </div>

        <div style={{ width: 220, height: 220, borderRadius: 999, backgroundColor: '#16a34a', border: '5px solid #141418', boxShadow: '8px 10px 0px #141418', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ fontFamily: FONTS.sans, fontSize: 78, fontWeight: 800, color: '#ffffff', lineHeight: 1 }}>{sec}</div>
          <div style={{ fontFamily: FONTS.mono, fontSize: 20, fontWeight: 800, color: '#dcfce7' }}>DETIK RILEKS</div>
        </div>
      </div>
    </BespokeStage>
  );
};

const Scene04BlinkMeter: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 210 } });

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 840, display: 'flex', gap: 22, transform: `scale(${interpolate(pop, [0, 1], [0.92, 1])})` }}>
        <div style={{ flex: 1, borderRadius: 24, backgroundColor: '#ffffff', border: '4px solid #141418', boxShadow: '7px 9px 0px #141418', padding: 28, textAlign: 'center' }}>
          <div style={{ fontFamily: FONTS.mono, fontSize: 19, color: '#16a34a', fontWeight: 800 }}>NORMAL</div>
          <div style={{ fontFamily: FONTS.sans, fontSize: 64, fontWeight: 800, color: '#141418', marginTop: 8 }}>15x</div>
          <div style={{ fontFamily: FONTS.sans, fontSize: 22, color: '#52525b' }}>kedipan / menit</div>
        </div>
        <div style={{ flex: 1, borderRadius: 24, backgroundColor: '#fee2e2', border: '4px solid #dc2626', boxShadow: '7px 9px 0px #141418', padding: 28, textAlign: 'center' }}>
          <div style={{ fontFamily: FONTS.mono, fontSize: 19, color: '#dc2626', fontWeight: 800 }}>DEPAN LAYAR</div>
          <div style={{ fontFamily: FONTS.sans, fontSize: 64, fontWeight: 800, color: '#dc2626', marginTop: 8 }}>5x</div>
          <div style={{ fontFamily: FONTS.sans, fontSize: 22, color: '#7f1d1d' }}>mata cepat kering!</div>
        </div>
      </div>
    </BespokeStage>
  );
};

const Scene05HabitCta: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 210 } });

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 840, borderRadius: 28, backgroundColor: '#141418', padding: '36px 38px', display: 'flex', alignItems: 'center', gap: 22, transform: `scale(${interpolate(pop, [0, 1], [0.92, 1])})` }}>
        <div style={{ width: 72, height: 72, borderRadius: 18, backgroundColor: '#16a34a', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Bell size={38} color="#ffffff" />
        </div>
        <div>
          <div style={{ fontFamily: FONTS.sans, fontSize: 32, fontWeight: 800, color: '#ffffff' }}>
            Pasang Alarm Ringan Tiap 20 Menit
          </div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: FONTS.mono, fontSize: 20, color: '#4ade80', marginTop: 8 }}>
            <Check size={20} strokeWidth={3} /> MATA SEGAR SAMPAI MALAM
          </div>
        </div>
      </div>
    </BespokeStage>
  );
};

export const TIPS_ATURAN_202020_SCENES: Record<string, React.FC<SceneProps>> = {
  '01-hook': Scene01Hook,
  '02-eye-strain': Scene02EyeStrain,
  '03-rule-20': Scene03Rule20,
  '04-blink-meter': Scene04BlinkMeter,
  '05-habit-cta': Scene05HabitCta,
};
