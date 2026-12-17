import React from 'react';
import { Aperture, Check, Focus, Sparkles } from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneProps } from '../../../components/SceneShell';
import { StampBadge } from '../../../components/StampBadge';
import { FONTS } from '../../../theme/fonts';
import { BespokeStage } from '../BespokeStage';

const stageCfg = {
  bg: '#f5f6fb',
  gridColor: 'rgba(79, 70, 229, 0.065)',
  glowColor: 'rgba(79, 70, 229, 0.1)',
  isDark: false,
  eyebrowTag: 'MITOS KAMERA #02',
  eyebrowBg: '#4f46e5',
  eyebrowText: '#ffffff',
  activeCaptionColor: '#4f46e5',
};

const Scene01Hook: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stampFrame = Math.round(durationInFrames * 0.6);
  const pulse = interpolate(Math.sin(frame * 0.18), [-1, 1], [0.95, 1.06]);

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ position: 'relative', width: 840, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28 }}>
        <div
          style={{
            width: 280,
            height: 280,
            borderRadius: 999,
            backgroundColor: '#1e1b4b',
            border: '8px solid #141418',
            boxShadow: '12px 14px 0px #141418',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            transform: `scale(${pulse})`,
          }}
        >
          <Aperture size={96} color="#818cf8" />
          <div style={{ fontFamily: FONTS.sans, fontSize: 44, fontWeight: 800, color: '#ffffff' }}>108 MP</div>
        </div>

        <div style={{ fontFamily: FONTS.sans, fontSize: 54, fontWeight: 800, color: '#141418', textAlign: 'center', lineHeight: 1.08 }}>
          Angka Besar = Foto Pasti Tajam?
        </div>

        <StampBadge
          label="BELUM TENTU"
          triggerFrame={stampFrame}
          variant="red"
          fontSize={36}
          style={{ position: 'absolute', bottom: -56 }}
        />
      </div>
    </BespokeStage>
  );
};

const Scene02SensorSize: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 200 } });

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 840, display: 'flex', flexDirection: 'column', gap: 26, transform: `scale(${interpolate(enter, [0, 1], [0.92, 1])})` }}>
        <div style={{ fontFamily: FONTS.sans, fontSize: 42, fontWeight: 800, color: '#141418', textAlign: 'center' }}>
          Ukuran Tiap Piksel di Sensor
        </div>

        <div style={{ display: 'flex', gap: 24 }}>
          {/* 108MP Tiny Cells */}
          <div style={{ flex: 1, borderRadius: 26, backgroundColor: '#ffffff', border: '4px solid #141418', boxShadow: '8px 10px 0px #141418', padding: 26, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
            <div style={{ fontFamily: FONTS.mono, fontSize: 21, fontWeight: 800, color: '#dc2626' }}>108 MP PADAT</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 26px)', gap: 4 }}>
              {Array.from({ length: 36 }).map((_, i) => (
                <div key={i} style={{ width: 26, height: 26, borderRadius: 4, backgroundColor: '#fca5a5', border: '1.5px solid #dc2626' }} />
              ))}
            </div>
            <div style={{ fontFamily: FONTS.sans, fontSize: 24, fontWeight: 800, color: '#141418' }}>0.6 um · Sempit</div>
          </div>

          {/* 12MP Big Cells */}
          <div style={{ flex: 1, borderRadius: 26, backgroundColor: '#ffffff', border: '4px solid #141418', boxShadow: '8px 10px 0px #141418', padding: 26, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
            <div style={{ fontFamily: FONTS.mono, fontSize: 21, fontWeight: 800, color: '#16a34a' }}>12 MP LEBAR</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 56px)', gap: 8 }}>
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} style={{ width: 56, height: 56, borderRadius: 8, backgroundColor: '#86efac', border: '2px solid #16a34a' }} />
              ))}
            </div>
            <div style={{ fontFamily: FONTS.sans, fontSize: 24, fontWeight: 800, color: '#141418' }}>2.4 um · Terang</div>
          </div>
        </div>
      </div>
    </BespokeStage>
  );
};

const Scene03PhotonRain: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const dropY = (frame * 6) % 120;

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 840, display: 'flex', flexDirection: 'column', gap: 24, alignItems: 'center' }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 22, fontWeight: 800, color: '#4f46e5' }}>
          SIMULASI FOTO MALAM / LOW LIGHT
        </div>

        <div style={{ width: '100%', borderRadius: 26, backgroundColor: '#141418', padding: 30, border: '4px solid #141418' }}>
          <svg width="780" height="310" viewBox="0 0 780 310" fill="none">
            {[110, 210, 520, 620, 680].map((x, idx) => (
              <circle
                key={idx}
                cx={x}
                cy={(dropY + idx * 32) % 150 + 20}
                r="7"
                fill="#facc15"
              />
            ))}
            <rect x="60" y="185" width="260" height="90" rx="14" fill="#27272a" stroke="#ef4444" strokeWidth="3" />
            <text x="190" y="226" textAnchor="middle" fill="#fca5a5" fontSize="22" fontWeight="800" fontFamily={FONTS.sans}>
              Sensor Kecil: Gelap + Noise
            </text>
            <text x="190" y="256" textAnchor="middle" fill="#a1a1aa" fontSize="17" fontFamily={FONTS.mono}>
              Sedikit foton tertangkap
            </text>

            <rect x="440" y="170" width="280" height="105" rx="14" fill="#14532d" stroke="#4ade80" strokeWidth="4" />
            <text x="580" y="218" textAnchor="middle" fill="#ffffff" fontSize="24" fontWeight="800" fontFamily={FONTS.sans}>
              Sensor Besar: Bersih
            </text>
            <text x="580" y="250" textAnchor="middle" fill="#86efac" fontSize="17" fontFamily={FONTS.mono}>
              Tangkap cahaya 4x lebih banyak
            </text>
          </svg>
        </div>
      </div>
    </BespokeStage>
  );
};

const Scene04PixelBinning: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const merge = interpolate(frame, [10, Math.round(durationInFrames * 0.65)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const gap = Math.round(interpolate(merge, [0, 1], [18, 2]));

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 840, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28 }}>
        <div style={{ fontFamily: FONTS.sans, fontSize: 44, fontWeight: 800, color: '#141418' }}>
          Rahasia <span style={{ color: '#4f46e5' }}>Pixel Binning 4-in-1</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 76px)', gap, transition: 'none' }}>
            {[0, 1, 2, 3].map((i) => (
              <div key={i} style={{ width: 76, height: 76, borderRadius: 12, backgroundColor: '#6366f1', border: '3px solid #141418' }} />
            ))}
          </div>
          <div style={{ fontFamily: FONTS.sans, fontSize: 54, fontWeight: 800, color: '#141418' }}>=</div>
          <div style={{ width: 170, height: 170, borderRadius: 24, backgroundColor: '#facc15', border: '4.5px solid #141418', boxShadow: '8px 10px 0px #141418', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <Sparkles size={44} color="#141418" />
            <div style={{ fontFamily: FONTS.sans, fontSize: 28, fontWeight: 800, color: '#141418', marginTop: 6 }}>12 MP PRO</div>
          </div>
        </div>
      </div>
    </BespokeStage>
  );
};

const Scene05Checklist: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const items = [
    { label: 'Ukuran Sensor Fisik (mis. 1/1.3 inch)', sub: 'Makin besar angkanya makin jernih' },
    { label: 'Bukaan Lensa Lebar (f/1.4 - f/1.8)', sub: 'Foto malam & bokeh lebih rapi' },
    { label: 'OIS Hardware (Optical Stabilization)', sub: 'Anti goyang saat rekam video' },
  ];

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 840, display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
          <Focus size={36} color="#4f46e5" />
          <div style={{ fontFamily: FONTS.sans, fontSize: 38, fontWeight: 800, color: '#141418' }}>
            3 Spesifikasi Wajib Cek
          </div>
        </div>
        {items.map((it, idx) => {
          const pop = spring({ frame: Math.max(0, frame - idx * 6), fps, config: { damping: 14, stiffness: 220 } });
          return (
            <div
              key={it.label}
              style={{
                borderRadius: 22,
                backgroundColor: '#ffffff',
                border: '4px solid #141418',
                boxShadow: '7px 9px 0px #141418',
                padding: '20px 26px',
                display: 'flex',
                alignItems: 'center',
                gap: 18,
                transform: `scale(${interpolate(pop, [0, 1], [0.92, 1])})`,
              }}
            >
              <div style={{ width: 42, height: 42, borderRadius: 12, backgroundColor: '#16a34a', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Check size={24} color="#ffffff" strokeWidth={3.2} />
              </div>
              <div>
                <div style={{ fontFamily: FONTS.sans, fontSize: 27, fontWeight: 800, color: '#141418' }}>{it.label}</div>
                <div style={{ fontFamily: FONTS.sans, fontSize: 20, color: '#52525b' }}>{it.sub}</div>
              </div>
            </div>
          );
        })}
      </div>
    </BespokeStage>
  );
};

export const MITOS_MEGAPIXEL_SCENES: Record<string, React.FC<SceneProps>> = {
  '01-hook': Scene01Hook,
  '02-sensor-size': Scene02SensorSize,
  '03-photon-rain': Scene03PhotonRain,
  '04-pixel-binning': Scene04PixelBinning,
  '05-checklist': Scene05Checklist,
};
