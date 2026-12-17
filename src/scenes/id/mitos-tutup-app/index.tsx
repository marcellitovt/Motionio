import React from 'react';
import { BatteryCharging, Check, Cpu, Flame, Smartphone } from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneProps } from '../../../components/SceneShell';
import { StampBadge } from '../../../components/StampBadge';
import { FONTS } from '../../../theme/fonts';
import { BespokeStage } from '../BespokeStage';

const stageCfg = {
  bg: '#0a0c10',
  gridColor: 'rgba(245, 158, 11, 0.06)',
  glowColor: 'rgba(245, 158, 11, 0.14)',
  isDark: true,
  eyebrowTag: 'MITOS TECH #01',
  eyebrowBg: '#f59e0b',
  eyebrowText: '#0a0c10',
  activeCaptionColor: '#f59e0b',
};

const Scene01Hook: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stampFrame = Math.round(durationInFrames * 0.58);

  const cards = ['WhatsApp', 'Instagram', 'YouTube'];

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ position: 'relative', width: 820, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28 }}>
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 54,
            fontWeight: 800,
            color: '#ffffff',
            textAlign: 'center',
            lineHeight: 1.1,
          }}
        >
          Geser Tutup Semua App <span style={{ color: '#f59e0b' }}>Bikin Irit?</span>
        </div>

        {/* Phone App Switcher Stack being swiped away */}
        <div style={{ position: 'relative', width: 660, height: 420, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          {cards.map((name, idx) => {
            const swipeOut = interpolate(
              frame,
              [12 + idx * 14, 28 + idx * 14],
              [0, -420],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
            );
            const fadeOut = interpolate(
              frame,
              [16 + idx * 14, 30 + idx * 14],
              [1, 0.15],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
            );
            return (
              <div
                key={name}
                style={{
                  position: 'absolute',
                  left: 110 + idx * 95,
                  width: 240,
                  height: 320,
                  borderRadius: 28,
                  backgroundColor: '#161b24',
                  border: '3px solid #f59e0b',
                  boxShadow: '0 22px 45px rgba(0,0,0,0.6)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 14,
                  opacity: fadeOut,
                  transform: `translateY(${swipeOut}px)`,
                }}
              >
                <Smartphone size={44} color="#f59e0b" />
                <div style={{ fontFamily: FONTS.sans, fontSize: 25, fontWeight: 800, color: '#ffffff' }}>
                  {name}
                </div>
                <div style={{ fontFamily: FONTS.mono, fontSize: 16, color: '#94a3b8' }}>
                  Swipe Up X
                </div>
              </div>
            );
          })}
        </div>

        <StampBadge
          label="MITOS BOROS"
          triggerFrame={stampFrame}
          variant="red"
          fontSize={36}
          style={{ position: 'absolute', bottom: 16 }}
        />
      </div>
    </BespokeStage>
  );
};

const Scene02RamSleep: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 200 } });

  const slots = [
    { app: 'Maps', ram: '240 MB', cpu: '0.0% CPU' },
    { app: 'Chrome', ram: '410 MB', cpu: '0.0% CPU' },
    { app: 'Notes', ram: '95 MB', cpu: '0.0% CPU' },
  ];

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 840, display: 'flex', flexDirection: 'column', gap: 26, transform: `scale(${interpolate(enter, [0, 1], [0.92, 1])})` }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 22, color: '#38bdf8', fontWeight: 800 }}>
          DI DALAM RAM · STATUS HIBERNASI
        </div>
        <div
          style={{
            borderRadius: 26,
            backgroundColor: '#111824',
            border: '2.5px solid #38bdf8',
            padding: '28px 30px',
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          {slots.map((s, idx) => {
            const pop = spring({ frame: Math.max(0, frame - idx * 8), fps, config: { damping: 15, stiffness: 220 } });
            return (
              <div
                key={s.app}
                style={{
                  borderRadius: 16,
                  backgroundColor: '#182233',
                  padding: '18px 22px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  opacity: pop,
                }}
              >
                <div>
                  <div style={{ fontFamily: FONTS.sans, fontSize: 28, fontWeight: 800, color: '#ffffff' }}>{s.app}</div>
                  <div style={{ fontFamily: FONTS.mono, fontSize: 18, color: '#94a3b8' }}>Cached: {s.ram}</div>
                </div>
                <div
                  style={{
                    backgroundColor: 'rgba(56, 189, 248, 0.16)',
                    border: '2px solid #38bdf8',
                    color: '#bae6fd',
                    padding: '8px 18px',
                    borderRadius: 99,
                    fontFamily: FONTS.mono,
                    fontSize: 19,
                    fontWeight: 800,
                  }}
                >
                  FROZEN · {s.cpu}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </BespokeStage>
  );
};

const Scene03ColdSpike: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const trace = interpolate(frame, [8, Math.round(durationInFrames * 0.68)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const stampFrame = Math.round(durationInFrames * 0.68);
  const spikeW = Math.round(interpolate(trace, [0, 1], [12, 38]));

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ position: 'relative', width: 840, display: 'flex', flexDirection: 'column', gap: 26 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontFamily: FONTS.sans, fontSize: 38, fontWeight: 800, color: '#ffffff' }}>
            Buka Ulang Dari Nol
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#ef4444', fontFamily: FONTS.mono, fontSize: 28, fontWeight: 800 }}>
            <Flame size={30} color="#ef4444" />
            {`${(spikeW / 10).toFixed(1)}W SPIKE`}
          </div>
        </div>

        {/* Power Spike SVG Comparison */}
        <div style={{ borderRadius: 26, backgroundColor: '#13161f', border: '2.5px solid rgba(255,255,255,0.16)', padding: 28 }}>
          <svg width="780" height="290" viewBox="0 0 780 290" fill="none">
            <line x1="40" y1="240" x2="740" y2="240" stroke="#334155" strokeWidth="3" />
            <line x1="40" y1="140" x2="740" y2="140" stroke="rgba(255,255,255,0.08)" strokeDasharray="8 8" strokeWidth="2" />
            {/* Resume from RAM curve */}
            <path d="M50 222 Q240 218 730 220" stroke="#22c55e" strokeWidth="6" strokeLinecap="round" />
            {/* Cold Relaunch Power Spike curve */}
            <path
              d={`M50 222 L190 220 L250 ${Math.round(220 - 170 * trace)} L350 ${Math.round(220 - 150 * trace)} L460 155 L730 205`}
              stroke="#ef4444"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text x="58" y="205" fill="#4ade80" fontSize="20" fontWeight="700" fontFamily={FONTS.mono}>
              Resume RAM (0.3W)
            </text>
            <text x="275" y="45" fill="#f87171" fontSize="22" fontWeight="800" fontFamily={FONTS.mono}>
              Cold Boot CPU + Storage (3.8W)
            </text>
          </svg>
        </div>

        <StampBadge
          label="SEDOOT DAYA 4X"
          triggerFrame={stampFrame}
          variant="red"
          fontSize={32}
          style={{ position: 'absolute', bottom: -26, left: '50%', marginLeft: -170 }}
        />
      </div>
    </BespokeStage>
  );
};

const Scene04OsSmart: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 200 } });
  const rot = frame * 2.5;

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 840, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 32, transform: `scale(${interpolate(pop, [0, 1], [0.9, 1])})` }}>
        <div
          style={{
            width: 240,
            height: 240,
            borderRadius: 999,
            border: '6px dashed #f59e0b',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `rotate(${rot}deg)`,
          }}
        >
          <div style={{ transform: `rotate(${-rot}deg)`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
            <Cpu size={68} color="#f59e0b" />
            <span style={{ fontFamily: FONTS.mono, fontSize: 22, fontWeight: 800, color: '#ffffff' }}>AUTO RAM</span>
          </div>
        </div>

        <div style={{ width: '100%', display: 'flex', gap: 22 }}>
          {[
            { label: 'Android LMK', desc: 'Tutup otomatis saat penuh' },
            { label: 'iOS Jetsam', desc: 'Prioritas memori pintar' },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                flex: 1,
                borderRadius: 22,
                backgroundColor: '#161b24',
                border: '2px solid rgba(245,158,11,0.4)',
                padding: '24px 22px',
                textAlign: 'center',
              }}
            >
              <div style={{ fontFamily: FONTS.sans, fontSize: 28, fontWeight: 800, color: '#f59e0b' }}>{item.label}</div>
              <div style={{ fontFamily: FONTS.sans, fontSize: 21, color: '#cbd5e1', marginTop: 8 }}>{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </BespokeStage>
  );
};

const Scene05RuleCta: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 210 } });

  return (
    <BespokeStage spec={spec} timing={timing} durationInFrames={durationInFrames} {...stageCfg}>
      <div style={{ width: 840, display: 'flex', flexDirection: 'column', gap: 24, transform: `scale(${interpolate(pop, [0, 1], [0.92, 1])})` }}>
        <div
          style={{
            borderRadius: 26,
            backgroundColor: '#0f2419',
            border: '3px solid #22c55e',
            padding: '28px 32px',
            display: 'flex',
            alignItems: 'center',
            gap: 20,
          }}
        >
          <BatteryCharging size={54} color="#4ade80" />
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 19, color: '#86efac' }}>CARA BENAR</div>
            <div style={{ fontFamily: FONTS.sans, fontSize: 32, fontWeight: 800, color: '#ffffff' }}>
              Biarkan App Penting Tetap di RAM
            </div>
          </div>
        </div>

        {[
          'Force close HANYA kalau aplikasi freeze atau lag',
          'Matikan fitur background refresh yang jarang dipakai',
        ].map((rule) => (
          <div
            key={rule}
            style={{
              borderRadius: 20,
              backgroundColor: '#161b24',
              border: '2px solid rgba(255,255,255,0.14)',
              padding: '20px 26px',
              display: 'flex',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <div style={{ width: 38, height: 38, borderRadius: 10, backgroundColor: '#16a34a', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Check size={24} color="#ffffff" strokeWidth={3} />
            </div>
            <div style={{ fontFamily: FONTS.sans, fontSize: 27, fontWeight: 700, color: '#ffffff' }}>{rule}</div>
          </div>
        ))}
      </div>
    </BespokeStage>
  );
};

export const MITOS_TUTUP_APP_SCENES: Record<string, React.FC<SceneProps>> = {
  '01-hook': Scene01Hook,
  '02-ram-sleep': Scene02RamSleep,
  '03-cold-spike': Scene03ColdSpike,
  '04-os-smart': Scene04OsSmart,
  '05-rule-cta': Scene05RuleCta,
};
