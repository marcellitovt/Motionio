import React from 'react';
import { Eye, EyeOff, Globe, Lock, Router, ShieldCheck, Wifi } from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneProps } from '../../../components/SceneShell';
import { StampBadge } from '../../../components/StampBadge';
import { FONTS } from '../../../theme/fonts';
import { BespokeStage } from '../BespokeStage';

const stageCfg = {
  bg: '#070b0d',
  gridColor: 'rgba(34, 211, 238, 0.065)',
  glowColor: 'rgba(34, 211, 238, 0.14)',
  isDark: true,
  eyebrowTag: 'MITOS PRIVASI #03',
  eyebrowBg: '#22d3ee',
  eyebrowText: '#070b0d',
  activeCaptionColor: '#22d3ee',
};

const Scene01Hook: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stampFrame = Math.round(durationInFrames * 0.6);
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 200 } });

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ position: 'relative', width: 840, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28, transform: `scale(${interpolate(pop, [0, 1], [0.9, 1])})` }}>
        <div
          style={{
            width: 240,
            height: 240,
            borderRadius: 44,
            backgroundColor: '#0f172a',
            border: '4px solid #22d3ee',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12,
          }}
        >
          <EyeOff size={96} color="#22d3ee" />
          <div style={{ fontFamily: FONTS.mono, fontSize: 22, fontWeight: 800, color: '#ffffff' }}>INCOGNITO</div>
        </div>

        <div style={{ fontFamily: FONTS.sans, fontSize: 52, fontWeight: 800, color: '#ffffff', textAlign: 'center', lineHeight: 1.1 }}>
          100% Bebas Jejak di Internet?
        </div>

        <StampBadge
          label="TIDAK RAHASIA"
          triggerFrame={stampFrame}
          variant="red"
          fontSize={34}
          style={{ position: 'absolute', bottom: -56 }}
        />
      </div>
    </BespokeStage>
  );
};

const Scene02PacketTrace: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 15, stiffness: 220 } });

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 840, display: 'flex', flexDirection: 'column', gap: 26, transform: `scale(${interpolate(pop, [0, 1], [0.92, 1])})` }}>
        <div style={{ borderRadius: 24, backgroundColor: '#0f172a', border: '2.5px solid #22d3ee', padding: '28px 32px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ fontFamily: FONTS.mono, fontSize: 21, color: '#22d3ee', fontWeight: 800 }}>YANG TERHAPUS HANYA DI PERANGKATMU:</div>
          <div style={{ display: 'flex', gap: 16 }}>
            {['Browser History', 'Local Cookies', 'Form Cache'].map((item) => (
              <div
                key={item}
                style={{
                  flex: 1,
                  padding: '16px 14px',
                  borderRadius: 14,
                  backgroundColor: 'rgba(34,211,238,0.1)',
                  border: '1.5px solid #22d3ee',
                  fontFamily: FONTS.mono,
                  fontSize: 19,
                  fontWeight: 700,
                  color: '#ffffff',
                  textAlign: 'center',
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </BespokeStage>
  );
};

const Scene03WhoSees: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stampFrame = Math.round(durationInFrames * 0.55);

  const hops = [
    { label: 'Router Wi-Fi Kantor', Icon: Router },
    { label: 'Provider Internet (ISP)', Icon: Wifi },
    { label: 'Server Website Tujuan', Icon: Globe },
  ];

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ position: 'relative', width: 840, display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 22, color: '#f87171', fontWeight: 800 }}>MASIH BISA MELIHAT IP & DOMAINMU:</div>
        {hops.map(({ label, Icon }, idx) => {
          const hopPop = spring({ frame: Math.max(0, frame - idx * 8), fps, config: { damping: 14, stiffness: 220 } });
          return (
            <div
              key={label}
              style={{
                borderRadius: 20,
                backgroundColor: '#191114',
                border: '2.5px solid #ef4444',
                padding: '20px 26px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                transform: `scale(${hopPop})`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <Icon size={34} color="#f87171" />
                <span style={{ fontFamily: FONTS.sans, fontSize: 27, fontWeight: 800, color: '#ffffff' }}>{label}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#fca5a5', fontFamily: FONTS.mono, fontSize: 18, fontWeight: 800 }}>
                <Eye size={22} color="#fca5a5" />
                TERLIHAT
              </div>
            </div>
          );
        })}

        <StampBadge label="IP TETAP TERCATAT" triggerFrame={stampFrame} variant="red" fontSize={30} style={{ position: 'absolute', bottom: -46, right: 16 }} />
      </div>
    </BespokeStage>
  );
};

const Scene04RealPrivacy: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 210 } });

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 840, display: 'flex', flexDirection: 'column', gap: 22, transform: `scale(${interpolate(pop, [0, 1], [0.92, 1])})` }}>
        <div style={{ borderRadius: 24, backgroundColor: '#0c1f1a', border: '3px solid #10b981', padding: '30px 32px', display: 'flex', alignItems: 'center', gap: 22 }}>
          <Lock size={54} color="#34d399" />
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 19, color: '#6ee7b7' }}>PRIVASI JARINGAN NYATA</div>
            <div style={{ fontFamily: FONTS.sans, fontSize: 32, fontWeight: 800, color: '#ffffff' }}>
              Enkripsi DNS + VPN Tepercaya
            </div>
            <div style={{ fontFamily: FONTS.sans, fontSize: 22, color: '#d1fae5', marginTop: 6 }}>
              Mengacak trafik agar Wi-Fi publik tidak mengintip
            </div>
          </div>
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
      <div style={{ width: 840, borderRadius: 26, backgroundColor: '#0f172a', border: '3px solid #22d3ee', padding: '38px 36px', display: 'flex', alignItems: 'center', gap: 24, transform: `scale(${interpolate(pop, [0, 1], [0.92, 1])})` }}>
        <ShieldCheck size={64} color="#22d3ee" />
        <div>
          <div style={{ fontFamily: FONTS.sans, fontSize: 34, fontWeight: 800, color: '#ffffff', lineHeight: 1.2 }}>
            Aman dari teman pinjam HP, bukan dari jaringan!
          </div>
          <div style={{ fontFamily: FONTS.mono, fontSize: 20, color: '#22d3ee', marginTop: 10 }}>
            SHARE FAKTA PRIVASI INI
          </div>
        </div>
      </div>
    </BespokeStage>
  );
};

export const MITOS_INCOGNITO_SCENES: Record<string, React.FC<SceneProps>> = {
  '01-hook': Scene01Hook,
  '02-packet-trace': Scene02PacketTrace,
  '03-who-sees': Scene03WhoSees,
  '04-real-privacy': Scene04RealPrivacy,
  '05-cta': Scene05Cta,
};
