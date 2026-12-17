import React from 'react';
import { Check, Gauge, Router, Signal, Wifi } from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneProps } from '../../../components/SceneShell';
import { FONTS } from '../../../theme/fonts';
import { BespokeStage } from '../BespokeStage';

const stageCfg = {
  bg: '#eff4fb',
  gridColor: 'rgba(37, 99, 235, 0.065)',
  glowColor: 'rgba(37, 99, 235, 0.1)',
  isDark: false,
  eyebrowTag: 'TIPS WIFI #08',
  eyebrowBg: '#2563eb',
  eyebrowText: '#ffffff',
  activeCaptionColor: '#2563eb',
};

const Scene01Hook: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 210 } });

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 840, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28, transform: `scale(${interpolate(pop, [0, 1], [0.92, 1])})` }}>
        <div style={{ width: 220, height: 220, borderRadius: 44, backgroundColor: '#ffffff', border: '4.5px solid #141418', boxShadow: '9px 11px 0px #141418', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Wifi size={108} color="#dc2626" />
        </div>
        <div style={{ fontFamily: FONTS.sans, fontSize: 52, fontWeight: 800, color: '#141418', textAlign: 'center', lineHeight: 1.08 }}>
          Wi-Fi Kamar Lemot? <span style={{ color: '#2563eb' }}>Cek 3 Hal Ini</span>
        </div>
      </div>
    </BespokeStage>
  );
};

const Scene02DeadZone: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 210 } });

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 840, display: 'flex', gap: 22, transform: `scale(${interpolate(pop, [0, 1], [0.92, 1])})` }}>
        <div style={{ flex: 1, borderRadius: 24, backgroundColor: '#fee2e2', border: '4px solid #dc2626', boxShadow: '7px 9px 0px #141418', padding: 28, textAlign: 'center' }}>
          <Router size={48} color="#dc2626" />
          <div style={{ fontFamily: FONTS.sans, fontSize: 28, fontWeight: 800, color: '#991b1b', marginTop: 12 }}>Di Pojok Lantai</div>
          <div style={{ fontFamily: FONTS.sans, fontSize: 21, color: '#7f1d1d', marginTop: 8 }}>Sinyal terblokir tembok beton & belakang TV</div>
        </div>
        <div style={{ flex: 1, borderRadius: 24, backgroundColor: '#ffffff', border: '4px solid #16a34a', boxShadow: '7px 9px 0px #141418', padding: 28, textAlign: 'center' }}>
          <Router size={48} color="#16a34a" />
          <div style={{ fontFamily: FONTS.sans, fontSize: 28, fontWeight: 800, color: '#166534', marginTop: 12 }}>Meja Tengah Tinggi</div>
          <div style={{ fontFamily: FONTS.sans, fontSize: 21, color: '#14532d', marginTop: 8 }}>Gelombang Wi-Fi memancar merata ke ruangan</div>
        </div>
      </div>
    </BespokeStage>
  );
};

const Scene03BandSplit: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 210 } });

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 840, display: 'flex', flexDirection: 'column', gap: 20, transform: `scale(${interpolate(pop, [0, 1], [0.92, 1])})` }}>
        <div style={{ borderRadius: 24, backgroundColor: '#ffffff', border: '4px solid #141418', boxShadow: '7px 9px 0px #141418', padding: '24px 30px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 19, color: '#f59e0b', fontWeight: 800 }}>2.4 GHz</div>
            <div style={{ fontFamily: FONTS.sans, fontSize: 28, fontWeight: 800, color: '#141418' }}>Jangkauan Jauh · Lebih Ramai</div>
          </div>
          <Signal size={40} color="#f59e0b" />
        </div>
        <div style={{ borderRadius: 24, backgroundColor: '#2563eb', border: '4px solid #141418', boxShadow: '7px 9px 0px #141418', padding: '24px 30px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 19, color: '#bfdbfe', fontWeight: 800 }}>5 GHz (REKOMENDASI DEKAT)</div>
            <div style={{ fontFamily: FONTS.sans, fontSize: 28, fontWeight: 800, color: '#ffffff' }}>Ngebut & Minim Interferensi</div>
          </div>
          <Gauge size={42} color="#ffffff" />
        </div>
      </div>
    </BespokeStage>
  );
};

const Scene04ChannelCrowd: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const channels = ['CH 1', 'CH 6', 'CH 11'];

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 840, borderRadius: 28, backgroundColor: '#ffffff', border: '4.5px solid #141418', boxShadow: '9px 11px 0px #141418', padding: '32px 34px', display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 21, fontWeight: 800, color: '#2563eb' }}>CHANNEL NON-TUMPANG TINDIH (2.4 GHz)</div>
        <div style={{ display: 'flex', gap: 20 }}>
          {channels.map((ch, idx) => {
            const pop = spring({ frame: Math.max(0, frame - idx * 7), fps, config: { damping: 14, stiffness: 230 } });
            return (
              <div
                key={ch}
                style={{
                  flex: 1,
                  borderRadius: 18,
                  backgroundColor: '#dbeafe',
                  border: '3px solid #2563eb',
                  padding: '24px 14px',
                  textAlign: 'center',
                  fontFamily: FONTS.sans,
                  fontSize: 42,
                  fontWeight: 800,
                  color: '#1e3a8a',
                  transform: `scale(${pop})`,
                }}
              >
                {ch}
              </div>
            );
          })}
        </div>
      </div>
    </BespokeStage>
  );
};

const Scene05Cta: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 210 } });

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 840, borderRadius: 26, backgroundColor: '#141418', padding: '34px 36px', display: 'flex', alignItems: 'center', gap: 20, transform: `scale(${interpolate(pop, [0, 1], [0.92, 1])})` }}>
        <div style={{ width: 64, height: 64, borderRadius: 16, backgroundColor: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Check size={36} color="#ffffff" strokeWidth={3.2} />
        </div>
        <div>
          <div style={{ fontFamily: FONTS.sans, fontSize: 32, fontWeight: 800, color: '#ffffff' }}>
            Posisi Terbuka + Band 5 GHz + Channel Bersih
          </div>
          <div style={{ fontFamily: FONTS.mono, fontSize: 20, color: '#93c5fd', marginTop: 8 }}>
            GRATIS TANPA BELI ROUTER BARU
          </div>
        </div>
      </div>
    </BespokeStage>
  );
};

export const TIPS_WIFI_LEMOT_SCENES: Record<string, React.FC<SceneProps>> = {
  '01-hook': Scene01Hook,
  '02-dead-zone': Scene02DeadZone,
  '03-band-split': Scene03BandSplit,
  '04-channel-crowd': Scene04ChannelCrowd,
  '05-3step-cta': Scene05Cta,
};
