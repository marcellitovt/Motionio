import React from 'react';
import { AlertTriangle, Check, Gauge, HardDrive } from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneProps } from '../../../components/SceneShell';
import { StampBadge } from '../../../components/StampBadge';
import { FONTS } from '../../../theme/fonts';
import { BespokeStage } from '../BespokeStage';

const stageCfg = {
  bg: '#100c0c',
  gridColor: 'rgba(249, 115, 22, 0.065)',
  glowColor: 'rgba(249, 115, 22, 0.14)',
  isDark: true,
  eyebrowTag: 'TIPS HARDWARE #10',
  eyebrowBg: '#f97316',
  eyebrowText: '#100c0c',
  activeCaptionColor: '#fb923c',
};

const Scene01Hook: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stampFrame = Math.round(durationInFrames * 0.6);
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 200 } });

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ position: 'relative', width: 840, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26, transform: `scale(${interpolate(pop, [0, 1], [0.92, 1])})` }}>
        <div style={{ width: '100%', borderRadius: 26, backgroundColor: '#1c1414', border: '3px solid #ef4444', padding: '32px 36px', display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <HardDrive size={42} color="#f97316" />
              <span style={{ fontFamily: FONTS.mono, fontSize: 25, fontWeight: 800, color: '#ffffff' }}>Local Disk (C:)</span>
            </div>
            <span style={{ fontFamily: FONTS.mono, fontSize: 24, fontWeight: 800, color: '#f87171' }}>98% PENUH</span>
          </div>
          <div style={{ width: '100%', height: 34, borderRadius: 10, backgroundColor: '#291d1d', overflow: 'hidden' }}>
            <div style={{ width: '98%', height: '100%', backgroundColor: '#ef4444' }} />
          </div>
        </div>

        <div style={{ fontFamily: FONTS.sans, fontSize: 46, fontWeight: 800, color: '#ffffff', textAlign: 'center' }}>
          Kenapa Laptop Tiba-Tiba Lemot?
        </div>

        <StampBadge label="CACHE HABIS!" triggerFrame={stampFrame} variant="red" fontSize={34} style={{ position: 'absolute', bottom: -56 }} />
      </div>
    </BespokeStage>
  );
};

const Scene02NandGrid: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const filled = Math.min(23, Math.round(interpolate(frame, [4, Math.round(durationInFrames * 0.65)], [12, 23], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })));

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 840, borderRadius: 28, backgroundColor: '#1a1414', border: '2.5px solid #f97316', padding: '32px 36px', display: 'flex', flexDirection: 'column', gap: 22, alignItems: 'center' }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 22, fontWeight: 800, color: '#fdba74' }}>
          BLOK MEMORI NAND FLASH TERISI {filled}/24
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 100px)', gap: 14 }}>
          {Array.from({ length: 24 }).map((_, i) => (
            <div
              key={i}
              style={{
                height: 64,
                borderRadius: 12,
                backgroundColor: i < filled ? '#ef4444' : '#22c55e',
                border: '2px solid rgba(255,255,255,0.2)',
              }}
            />
          ))}
        </div>
      </div>
    </BespokeStage>
  );
};

const Scene03SlcCollapse: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const mbps = Math.round(
    interpolate(frame, [6, Math.round(durationInFrames * 0.68)], [3200, 95], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const stampFrame = Math.round(durationInFrames * 0.68);

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ position: 'relative', width: 820, borderRadius: 28, backgroundColor: '#1c1212', border: '3px solid #f97316', padding: '44px 40px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
        <Gauge size={58} color={mbps < 500 ? '#ef4444' : '#f97316'} />
        <div style={{ fontFamily: FONTS.mono, fontSize: 21, color: '#fdba74' }}>KECEPATAN TULIS SLC CACHE</div>
        <div style={{ fontFamily: FONTS.sans, fontSize: 92, fontWeight: 800, color: mbps < 500 ? '#ef4444' : '#ffffff', lineHeight: 1 }}>
          {mbps} <span style={{ fontSize: 38 }}>MB/s</span>
        </div>

        <StampBadge label="DROP PARAH!" triggerFrame={stampFrame} variant="red" fontSize={32} style={{ position: 'absolute', bottom: -34 }} />
      </div>
    </BespokeStage>
  );
};

const Scene04WearLevel: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 210 } });

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 840, borderRadius: 26, backgroundColor: '#1f1512', border: '3px solid #f59e0b', padding: '36px 34px', display: 'flex', alignItems: 'center', gap: 22, transform: `scale(${interpolate(pop, [0, 1], [0.92, 1])})` }}>
        <AlertTriangle size={62} color="#f59e0b" />
        <div>
          <div style={{ fontFamily: FONTS.mono, fontSize: 20, color: '#fcd34d' }}>EFEK SAMPING WRITE AMPLIFICATION</div>
          <div style={{ fontFamily: FONTS.sans, fontSize: 33, fontWeight: 800, color: '#ffffff', marginTop: 6 }}>
            Blok yang sama dihapus ulang terus — umur sel SSD ikut memendek!
          </div>
        </div>
      </div>
    </BespokeStage>
  );
};

const Scene05HeadroomCta: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 210 } });

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 840, borderRadius: 28, backgroundColor: '#0f2419', border: '3px solid #22c55e', padding: '34px 36px', display: 'flex', flexDirection: 'column', gap: 18, transform: `scale(${interpolate(pop, [0, 1], [0.92, 1])})` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, backgroundColor: '#16a34a', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Check size={30} color="#ffffff" strokeWidth={3.2} />
          </div>
          <div style={{ fontFamily: FONTS.sans, fontSize: 33, fontWeight: 800, color: '#ffffff' }}>
            Sisakan 15% - 20% Ruang Kosong SSD
          </div>
        </div>
        <div style={{ width: '100%', height: 28, borderRadius: 99, backgroundColor: '#14532d', overflow: 'hidden', display: 'flex' }}>
          <div style={{ width: '80%', height: '100%', backgroundColor: '#4ade80' }} />
          <div style={{ flex: 1, height: '100%', borderLeft: '3px dashed #ffffff', backgroundColor: 'rgba(255,255,255,0.12)' }} />
        </div>
      </div>
    </BespokeStage>
  );
};

export const TIPS_SSD_PENUH_SCENES: Record<string, React.FC<SceneProps>> = {
  '01-hook': Scene01Hook,
  '02-nand-grid': Scene02NandGrid,
  '03-slc-collapse': Scene03SlcCollapse,
  '04-wear-level': Scene04WearLevel,
  '05-headroom-cta': Scene05HeadroomCta,
};
