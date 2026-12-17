import React from 'react';
import { ArrowRight, Check, PiggyBank, TrendingUp, Wallet } from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneProps } from '../../../components/SceneShell';
import { FONTS } from '../../../theme/fonts';
import { BespokeStage } from '../BespokeStage';

const stageCfg = {
  bg: '#f6f4ec',
  gridColor: 'rgba(21, 128, 61, 0.065)',
  glowColor: 'rgba(21, 128, 61, 0.1)',
  isDark: false,
  eyebrowTag: 'TIPS KEUANGAN #09',
  eyebrowBg: '#15803d',
  eyebrowText: '#ffffff',
  activeCaptionColor: '#15803d',
};

const Scene01Hook: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 210 } });

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 840, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26, transform: `scale(${interpolate(pop, [0, 1], [0.92, 1])})` }}>
        <Wallet size={72} color="#15803d" />
        <div style={{ fontFamily: FONTS.sans, fontSize: 52, fontWeight: 800, color: '#141418', textAlign: 'center', lineHeight: 1.08 }}>
          Gaji Ludes Pertengahan Bulan?
        </div>
        <div style={{ display: 'flex', gap: 18 }}>
          {[
            { pct: '50%', label: 'KEBUTUHAN', bg: '#2563eb' },
            { pct: '30%', label: 'KEINGINAN', bg: '#f59e0b' },
            { pct: '20%', label: 'TABUNGAN', bg: '#15803d' },
          ].map((b) => (
            <div key={b.label} style={{ width: 230, borderRadius: 24, backgroundColor: b.bg, border: '4px solid #141418', boxShadow: '7px 9px 0px #141418', padding: '24px 16px', textAlign: 'center', color: '#ffffff' }}>
              <div style={{ fontFamily: FONTS.sans, fontSize: 64, fontWeight: 800, lineHeight: 1 }}>{b.pct}</div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 19, fontWeight: 800, marginTop: 8 }}>{b.label}</div>
            </div>
          ))}
        </div>
      </div>
    </BespokeStage>
  );
};

const Scene02SplitBars: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const fill = interpolate(frame, [6, Math.round(durationInFrames * 0.68)], [0.05, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const rows = [
    { label: '50% Kebutuhan Pokok (Kos, Makan, Tagihan)', pct: 50, color: '#2563eb' },
    { label: '30% Keinginan & Hiburan (Kopi, Nonton, Hobi)', pct: 30, color: '#f59e0b' },
    { label: '20% Tabungan & Dana Darurat', pct: 20, color: '#15803d' },
  ];

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 840, borderRadius: 28, backgroundColor: '#ffffff', border: '4.5px solid #141418', boxShadow: '9px 11px 0px #141418', padding: '32px 34px', display: 'flex', flexDirection: 'column', gap: 20 }}>
        {rows.map((r) => (
          <div key={r.label} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ fontFamily: FONTS.sans, fontSize: 23, fontWeight: 800, color: '#141418' }}>{r.label}</div>
            <div style={{ width: '100%', height: 28, borderRadius: 99, backgroundColor: '#e4e4e7', border: '2.5px solid #141418', overflow: 'hidden' }}>
              <div style={{ width: `${Math.round(r.pct * fill * 1.4)}%`, maxWidth: '100%', height: '100%', backgroundColor: r.color }} />
            </div>
          </div>
        ))}
      </div>
    </BespokeStage>
  );
};

const Scene03PaydayAuto: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 210 } });

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 840, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 18, transform: `scale(${interpolate(pop, [0, 1], [0.92, 1])})` }}>
        <div style={{ flex: 1, borderRadius: 24, backgroundColor: '#ffffff', border: '4px solid #141418', boxShadow: '7px 9px 0px #141418', padding: 28, textAlign: 'center' }}>
          <div style={{ fontFamily: FONTS.mono, fontSize: 20, color: '#52525b', fontWeight: 800 }}>HARI GAJIAN</div>
          <div style={{ fontFamily: FONTS.sans, fontSize: 36, fontWeight: 800, color: '#141418', marginTop: 8 }}>100% Masuk</div>
        </div>
        <ArrowRight size={48} color="#15803d" strokeWidth={3} />
        <div style={{ flex: 1.2, borderRadius: 24, backgroundColor: '#15803d', border: '4px solid #141418', boxShadow: '7px 9px 0px #141418', padding: 28, textAlign: 'center' }}>
          <PiggyBank size={44} color="#facc15" />
          <div style={{ fontFamily: FONTS.sans, fontSize: 32, fontWeight: 800, color: '#ffffff', marginTop: 8 }}>
            Sisihkan 20% Duluan!
          </div>
        </div>
      </div>
    </BespokeStage>
  );
};

const Scene04BufferGrowth: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 840, borderRadius: 28, backgroundColor: '#ffffff', border: '4.5px solid #141418', boxShadow: '9px 11px 0px #141418', padding: '32px 36px', display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <TrendingUp size={34} color="#15803d" />
          <div style={{ fontFamily: FONTS.sans, fontSize: 30, fontWeight: 800, color: '#141418' }}>Pertumbuhan 6 Bulan</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 18, height: 220, paddingTop: 12 }}>
          {[1, 2, 3, 4, 5, 6].map((m, idx) => {
            const grow = spring({ frame: Math.max(0, frame - idx * 5), fps, config: { damping: 14, stiffness: 210 } });
            return (
              <div key={m} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <div style={{ width: '100%', height: Math.round(m * 30 * grow), borderRadius: '10px 10px 0 0', backgroundColor: '#15803d', border: '2.5px solid #141418' }} />
                <div style={{ fontFamily: FONTS.mono, fontSize: 18, fontWeight: 800, color: '#141418' }}>Bln {m}</div>
              </div>
            );
          })}
        </div>
      </div>
    </BespokeStage>
  );
};

const Scene05WalletCta: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 210 } });

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 840, borderRadius: 26, backgroundColor: '#141418', padding: '34px 36px', display: 'flex', alignItems: 'center', gap: 20, transform: `scale(${interpolate(pop, [0, 1], [0.92, 1])})` }}>
        <div style={{ width: 64, height: 64, borderRadius: 16, backgroundColor: '#15803d', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Check size={36} color="#ffffff" strokeWidth={3.2} />
        </div>
        <div>
          <div style={{ fontFamily: FONTS.sans, fontSize: 31, fontWeight: 800, color: '#ffffff' }}>
            Fleksibel ke 60-20-20 Saat Sewa Mahal
          </div>
          <div style={{ fontFamily: FONTS.mono, fontSize: 20, color: '#86efac', marginTop: 8 }}>
            KONSISTEN TIAP BULAN = DANA DARURAT AMAN
          </div>
        </div>
      </div>
    </BespokeStage>
  );
};

export const TIPS_ATUR_GAJI_SCENES: Record<string, React.FC<SceneProps>> = {
  '01-hook': Scene01Hook,
  '02-split-bars': Scene02SplitBars,
  '03-payday-auto': Scene03PaydayAuto,
  '04-buffer-growth': Scene04BufferGrowth,
  '05-wallet-cta': Scene05WalletCta,
};
