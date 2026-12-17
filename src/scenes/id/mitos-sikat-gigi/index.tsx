import React from 'react';
import { Check, Clock, Droplets, ShieldAlert } from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneProps } from '../../../components/SceneShell';
import { StampBadge } from '../../../components/StampBadge';
import { FONTS } from '../../../theme/fonts';
import { BespokeStage } from '../BespokeStage';

const stageCfg = {
  bg: '#f4faf8',
  gridColor: 'rgba(13, 148, 136, 0.065)',
  glowColor: 'rgba(13, 148, 136, 0.1)',
  isDark: false,
  eyebrowTag: 'MITOS KESEHATAN #05',
  eyebrowBg: '#0d9488',
  eyebrowText: '#ffffff',
  activeCaptionColor: '#0d9488',
};

const Scene01Hook: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stampFrame = Math.round(durationInFrames * 0.6);
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 210 } });

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ position: 'relative', width: 840, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28, transform: `scale(${interpolate(pop, [0, 1], [0.92, 1])})` }}>
        <div style={{ borderRadius: 28, backgroundColor: '#ffffff', border: '4.5px solid #141418', boxShadow: '10px 12px 0px #141418', padding: '38px 42px', textAlign: 'center' }}>
          <div style={{ fontFamily: FONTS.mono, fontSize: 22, color: '#0d9488', fontWeight: 800 }}>5 MENIT HABIS MAKAN</div>
          <div style={{ fontFamily: FONTS.sans, fontSize: 52, fontWeight: 800, color: '#141418', marginTop: 12, lineHeight: 1.1 }}>
            Langsung Sikat Gigi?
          </div>
        </div>

        <StampBadge label="ENAMEL BISA KIKIS" triggerFrame={stampFrame} variant="red" fontSize={32} style={{ position: 'absolute', bottom: -56 }} />
      </div>
    </BespokeStage>
  );
};

const Scene02PhDrop: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const phVal = interpolate(frame, [6, Math.round(durationInFrames * 0.65)], [7.0, 5.2], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 840, display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div style={{ borderRadius: 26, backgroundColor: '#ffffff', border: '4.5px solid #141418', boxShadow: '9px 11px 0px #141418', padding: '32px 34px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontFamily: FONTS.mono, fontSize: 22, fontWeight: 800, color: '#141418' }}>TINGKAT pH MULUT</div>
            <div style={{ fontFamily: FONTS.sans, fontSize: 54, fontWeight: 800, color: phVal < 5.8 ? '#dc2626' : '#0d9488' }}>
              pH {phVal.toFixed(1)}
            </div>
          </div>

          <svg width="760" height="190" viewBox="0 0 760 190" fill="none">
            <rect x="0" y="105" width="760" height="80" rx="12" fill="rgba(220, 38, 38, 0.12)" />
            <text x="16" y="170" fill="#dc2626" fontSize="18" fontWeight="800" fontFamily={FONTS.mono}>ZONA ASAM (ENAMEL MELUNAK)</text>
            <path d="M24 34 Q180 42 320 142 T730 146" stroke="#dc2626" strokeWidth="8" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </BespokeStage>
  );
};

const Scene03SoftEnamel: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const scrubX = Math.sin(frame * 0.45) * 32;

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 840, borderRadius: 28, backgroundColor: '#fff1f2', border: '4.5px solid #dc2626', boxShadow: '9px 11px 0px #141418', padding: '38px 36px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22 }}>
        <ShieldAlert size={56} color="#dc2626" />
        <div style={{ width: 420, height: 24, borderRadius: 99, backgroundColor: '#141418', transform: `translateX(${scrubX}px)` }} />
        <div style={{ fontFamily: FONTS.sans, fontSize: 38, fontWeight: 800, color: '#991b1b', textAlign: 'center' }}>
          Bulu Sikat Mengikis Lapisan Enamel Lunak
        </div>
        <div style={{ fontFamily: FONTS.sans, fontSize: 25, color: '#7f1d1d', textAlign: 'center' }}>
          Memicu gigi ngilu dan warna lebih cepat menguning
        </div>
      </div>
    </BespokeStage>
  );
};

const Scene04Wait30m: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const mins = Math.round(
    interpolate(frame, [6, Math.round(durationInFrames * 0.7)], [0, 30], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 820, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24 }}>
        <div style={{ width: 260, height: 260, borderRadius: 999, backgroundColor: '#ffffff', border: '8px solid #0d9488', boxShadow: '10px 12px 0px #141418', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <Clock size={46} color="#0d9488" />
          <div style={{ fontFamily: FONTS.sans, fontSize: 64, fontWeight: 800, color: '#141418', lineHeight: 1 }}>{mins}m</div>
        </div>
        <div style={{ fontFamily: FONTS.sans, fontSize: 40, fontWeight: 800, color: '#0f766e', textAlign: 'center' }}>
          Tunggu 30 Menit Air Liur Netralkan Asam
        </div>
      </div>
    </BespokeStage>
  );
};

const Scene05RinseCta: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 210 } });

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 840, display: 'flex', flexDirection: 'column', gap: 20, transform: `scale(${interpolate(pop, [0, 1], [0.92, 1])})` }}>
        <div style={{ borderRadius: 24, backgroundColor: '#ffffff', border: '4px solid #141418', boxShadow: '7px 9px 0px #141418', padding: '26px 30px', display: 'flex', alignItems: 'center', gap: 18 }}>
          <Droplets size={44} color="#0284c7" />
          <div style={{ fontFamily: FONTS.sans, fontSize: 30, fontWeight: 800, color: '#141418' }}>
            1. Kumur Air Putih Dulu Sesaat Setelah Makan
          </div>
        </div>
        <div style={{ borderRadius: 24, backgroundColor: '#0d9488', border: '4px solid #141418', boxShadow: '7px 9px 0px #141418', padding: '26px 30px', display: 'flex', alignItems: 'center', gap: 18 }}>
          <Check size={44} color="#ffffff" strokeWidth={3} />
          <div style={{ fontFamily: FONTS.sans, fontSize: 30, fontWeight: 800, color: '#ffffff' }}>
            2. Tunggu 30 Menit Baru Sikat dengan Lembut
          </div>
        </div>
      </div>
    </BespokeStage>
  );
};

export const MITOS_SIKAT_GIGI_SCENES: Record<string, React.FC<SceneProps>> = {
  '01-hook': Scene01Hook,
  '02-ph-drop': Scene02PhDrop,
  '03-soft-enamel': Scene03SoftEnamel,
  '04-wait-30m': Scene04Wait30m,
  '05-rinse-cta': Scene05RinseCta,
};
