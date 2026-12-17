import React from 'react';
import { AlarmClock, Check, Moon, Sun, Zap } from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneProps } from '../../../components/SceneShell';
import { StampBadge } from '../../../components/StampBadge';
import { FONTS } from '../../../theme/fonts';
import { BespokeStage } from '../BespokeStage';

const stageCfg = {
  bg: '#0b0c18',
  gridColor: 'rgba(129, 140, 248, 0.065)',
  glowColor: 'rgba(129, 140, 248, 0.14)',
  isDark: true,
  eyebrowTag: 'MITOS TIDUR #04',
  eyebrowBg: '#818cf8',
  eyebrowText: '#0b0c18',
  activeCaptionColor: '#a5b4fc',
};

const Scene01Hook: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const stampFrame = Math.round(durationInFrames * 0.62);

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ position: 'relative', width: 840, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26 }}>
        <div style={{ display: 'flex', gap: 20, width: '100%' }}>
          <div style={{ flex: 1, borderRadius: 24, backgroundColor: '#1b1420', border: '3px solid #fb7185', padding: 28, textAlign: 'center' }}>
            <Moon size={44} color="#fb7185" />
            <div style={{ fontFamily: FONTS.mono, fontSize: 19, color: '#fda4af', marginTop: 8 }}>SENIN - JUMAT</div>
            <div style={{ fontFamily: FONTS.sans, fontSize: 48, fontWeight: 800, color: '#ffffff' }}>5 Jam</div>
          </div>
          <div style={{ flex: 1, borderRadius: 24, backgroundColor: '#14192e', border: '3px solid #818cf8', padding: 28, textAlign: 'center' }}>
            <Sun size={44} color="#818cf8" />
            <div style={{ fontFamily: FONTS.mono, fontSize: 19, color: '#c7d2fe', marginTop: 8 }}>MINGGU</div>
            <div style={{ fontFamily: FONTS.sans, fontSize: 48, fontWeight: 800, color: '#ffffff' }}>12 Jam</div>
          </div>
        </div>
        <div style={{ fontFamily: FONTS.sans, fontSize: 44, fontWeight: 800, color: '#ffffff', textAlign: 'center' }}>
          Utang Tidur Langsung Lunas?
        </div>

        <StampBadge label="BELUM TENTU LUNAS" triggerFrame={stampFrame} variant="red" fontSize={32} style={{ position: 'absolute', bottom: -54 }} />
      </div>
    </BespokeStage>
  );
};

const Scene02SleepDebt: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const days = [
    { d: 'Sen', h: 5, ok: false },
    { d: 'Sel', h: 5, ok: false },
    { d: 'Rab', h: 5, ok: false },
    { d: 'Kam', h: 5, ok: false },
    { d: 'Jum', h: 5, ok: false },
    { d: 'Sab', h: 10, ok: true },
    { d: 'Min', h: 11, ok: true },
  ];

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 840, display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 21, color: '#c7d2fe', fontWeight: 800 }}>
          GRAFIK DURASI TIDUR VS TARGET 8 JAM
        </div>
        <div style={{ position: 'relative', borderRadius: 26, backgroundColor: '#131628', border: '2.5px solid rgba(129,140,248,0.4)', padding: '36px 32px 26px', height: 340, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 18 }}>
          <div style={{ position: 'absolute', left: 24, right: 24, bottom: 200, borderTop: '3px dashed #22c55e' }} />
          {days.map((item, idx) => {
            const grow = spring({ frame: Math.max(0, frame - idx * 4), fps, config: { damping: 14, stiffness: 200 } });
            const barH = Math.round((item.h / 12) * 230 * grow);
            return (
              <div key={item.d} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
                <div style={{ fontFamily: FONTS.mono, fontSize: 17, color: '#e2e8f0', fontWeight: 700 }}>{item.h}j</div>
                <div style={{ width: '100%', height: barH, borderRadius: '10px 10px 0 0', backgroundColor: item.ok ? '#818cf8' : '#fb7185' }} />
                <div style={{ fontFamily: FONTS.mono, fontSize: 18, color: '#94a3b8' }}>{item.d}</div>
              </div>
            );
          })}
        </div>
      </div>
    </BespokeStage>
  );
};

const Scene03CircadianShift: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const shiftAngle = interpolate(frame, [6, Math.round(durationInFrames * 0.7)], [0, 105], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 840, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26 }}>
        <svg width="260" height="260" viewBox="0 0 260 260">
          <circle cx="130" cy="130" r="112" fill="#131628" stroke="#818cf8" strokeWidth="6" />
          <line x1="130" y1="130" x2="130" y2="52" stroke="#4ade80" strokeWidth="6" strokeLinecap="round" />
          <line
            x1="130"
            y1="130"
            x2={130 + Math.sin((shiftAngle * Math.PI) / 180) * 86}
            y2={130 - Math.cos((shiftAngle * Math.PI) / 180) * 86}
            stroke="#fb7185"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <circle cx="130" cy="130" r="10" fill="#ffffff" />
        </svg>
        <div style={{ fontFamily: FONTS.sans, fontSize: 44, fontWeight: 800, color: '#fb7185' }}>
          Social Jetlag +3.5 Jam
        </div>
        <div style={{ fontFamily: FONTS.sans, fontSize: 27, color: '#cbd5e1', textAlign: 'center' }}>
          Jam biologis tergeser sehingga Senin pagi terasa berat
        </div>
      </div>
    </BespokeStage>
  );
};

const Scene04ReactionDrop: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const score = Math.round(
    interpolate(frame, [6, Math.round(durationInFrames * 0.65)], [98, 54], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 820, borderRadius: 28, backgroundColor: '#131628', border: '3px solid #fb7185', padding: '44px 40px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
        <Zap size={54} color="#fb7185" />
        <div style={{ fontFamily: FONTS.mono, fontSize: 22, color: '#fda4af' }}>KECEPATAN REAKSI & FOKUS</div>
        <div style={{ fontFamily: FONTS.sans, fontSize: 112, fontWeight: 800, color: '#ffffff', lineHeight: 1 }}>
          {score}%
        </div>
        <div style={{ width: '100%', height: 22, borderRadius: 99, backgroundColor: '#1e293b', overflow: 'hidden' }}>
          <div style={{ width: `${score}%`, height: '100%', backgroundColor: '#fb7185' }} />
        </div>
      </div>
    </BespokeStage>
  );
};

const Scene05AnchorWake: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 210 } });

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 840, display: 'flex', flexDirection: 'column', gap: 20, transform: `scale(${interpolate(pop, [0, 1], [0.92, 1])})` }}>
        <div style={{ borderRadius: 24, backgroundColor: '#10241c', border: '3px solid #34d399', padding: '28px 32px', display: 'flex', alignItems: 'center', gap: 20 }}>
          <AlarmClock size={50} color="#34d399" />
          <div>
            <div style={{ fontFamily: FONTS.sans, fontSize: 32, fontWeight: 800, color: '#ffffff' }}>
              Jaga Jam Bangun Konsisten
            </div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 20, color: '#6ee7b7', marginTop: 4 }}>
              Selisih maksimal 1 jam saat akhir pekan
            </div>
          </div>
        </div>
        <div style={{ borderRadius: 20, backgroundColor: '#131628', border: '2px solid #818cf8', padding: '22px 28px', display: 'flex', alignItems: 'center', gap: 16 }}>
          <Check size={32} color="#818cf8" strokeWidth={3} />
          <div style={{ fontFamily: FONTS.sans, fontSize: 27, fontWeight: 700, color: '#ffffff' }}>
            Tambah power nap 20 menit di siang hari bila masih ngantuk
          </div>
        </div>
      </div>
    </BespokeStage>
  );
};

export const MITOS_KURANG_TIDUR_SCENES: Record<string, React.FC<SceneProps>> = {
  '01-hook': Scene01Hook,
  '02-sleep-debt': Scene02SleepDebt,
  '03-circadian-shift': Scene03CircadianShift,
  '04-reaction-drop': Scene04ReactionDrop,
  '05-anchor-wake': Scene05AnchorWake,
};
