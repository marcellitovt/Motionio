import React from 'react';
import {
  Award,
  Building2,
  CheckCircle2,
  Database,
  FlaskConical,
  Globe,
  Handshake,
  Instagram,
  Laptop,
  LineChart,
  Linkedin,
  Mail,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { AnimatedCursor } from '../../components/AnimatedCursor';
import { SceneProps } from '../../components/SceneShell';
import { FONTS } from '../../theme/fonts';
import {
  TESTREK_COLORS,
  TestrekLogo,
  TestrekStage,
  TestrekWindow,
  YellowUnderlineWord,
} from './TestrekBrand';

export const Scene06OptimaTech: React.FC<SceneProps> = ({
  spec,
  timing,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const modules = [
    {
      title: 'Custom HRIS Platform',
      sub: 'Otomasi database karyawan, absensi & workflow SDM',
      metric: '+68% Efisiensi',
      icon: Database,
      color: TESTREK_COLORS.optimaIndigo,
    },
    {
      title: 'Computer Assisted Test (CAT)',
      sub: 'Aplikasi ujian & seleksi digital modular berkapasitas besar',
      metric: '99.9% Stabil',
      icon: Laptop,
      color: TESTREK_COLORS.optimaCyan,
    },
    {
      title: 'Real-Time People Analytics',
      sub: 'Dashboard eksekutif berbasis data akurat & terintegrasi',
      metric: 'Live Report',
      icon: LineChart,
      color: TESTREK_COLORS.brandPurple,
    },
  ];

  const chartProgress = interpolate(
    frame,
    [10, Math.round(durationInFrames * 0.65)],
    [0.15, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <TestrekStage
      spec={spec}
      timing={timing}
      durationInFrames={durationInFrames}
      isDark={false}
      kickerText="03 · TESTREK OPTIMA"
      kickerBg="rgba(79, 70, 229, 0.1)"
      kickerColor={TESTREK_COLORS.optimaIndigo}
      headline={
        <>
          Sistem{' '}
          <YellowUnderlineWord color={TESTREK_COLORS.optimaIndigo}>
            HRIS & CAT
          </YellowUnderlineWord>{' '}
          Terintegrasi
        </>
      }
      subheadline="Empowering HR and Business Performance Through Smart Technology"
    >
      <TestrekWindow
        title="optima.testrek.id — Smart HR & Business System"
        isDark={false}
        statusText="MODULAR"
        statusColor={TESTREK_COLORS.optimaCyan}
        width={905}
        tiltX={3}
        tiltY={-3.5}
      >
        <div
          style={{
            padding: '28px 34px',
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
          }}
        >
          {/* Indigo-to-Cyan Banner (matching Formulir Kontak gradient on testrek.id) */}
          <div
            style={{
              background: 'linear-gradient(90deg, #4F46E5 0%, #06B6D4 100%)',
              borderRadius: 20,
              padding: '18px 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              color: '#FFFFFF',
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 15,
                  fontWeight: 700,
                  opacity: 0.9,
                }}
              >
                CUSTOM SOFTWARE ENGINEERING + PSIKOLOGI INDUSTRI
              </div>
              <div
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 23,
                  fontWeight: 800,
                  marginTop: 4,
                }}
              >
                Otomasi Penuh Ekosistem Digital SDM Anda
              </div>
            </div>
            <div
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                padding: '8px 16px',
                borderRadius: 999,
                fontFamily: FONTS.mono,
                fontSize: 17,
                fontWeight: 800,
              }}
            >
              API READY
            </div>
          </div>

          {/* 3 Modular Software Rows */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {modules.map((m, idx) => {
              const Icon = m.icon;
              const pop = spring({
                frame: Math.max(0, frame - (8 + idx * 7)),
                fps,
                config: { damping: 15, stiffness: 185 },
              });
              return (
                <div
                  key={m.title}
                  style={{
                    backgroundColor: '#F8FAFC',
                    border: '2px solid #E2E8F0',
                    borderRadius: 18,
                    padding: '16px 20px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    opacity: interpolate(pop, [0, 1], [0, 1]),
                    transform: `translateY(${interpolate(pop, [0, 1], [16, 0])}px)`,
                  }}
                >
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 14,
                      backgroundColor: `${m.color}18`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={26} color={m.color} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontFamily: FONTS.sans,
                        fontSize: 21,
                        fontWeight: 800,
                        color: TESTREK_COLORS.inkDark,
                      }}
                    >
                      {m.title}
                    </div>
                    <div
                      style={{
                        fontFamily: FONTS.sans,
                        fontSize: 17,
                        fontWeight: 500,
                        color: TESTREK_COLORS.inkBody,
                      }}
                    >
                      {m.sub}
                    </div>
                  </div>
                  <div
                    style={{
                      backgroundColor: `${m.color}18`,
                      color: m.color,
                      padding: '7px 15px',
                      borderRadius: 999,
                      fontFamily: FONTS.mono,
                      fontSize: 16,
                      fontWeight: 800,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {m.metric}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mini Throughput Bar Strip */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              paddingTop: 4,
            }}
          >
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 16,
                fontWeight: 700,
                color: TESTREK_COLORS.inkMuted,
                whiteSpace: 'nowrap',
              }}
            >
              KECEPATAN PROSES HR:
            </span>
            <div
              style={{
                flex: 1,
                height: 16,
                borderRadius: 999,
                backgroundColor: '#E2E8F0',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${Math.round(94 * chartProgress)}%`,
                  height: '100%',
                  borderRadius: 999,
                  background: 'linear-gradient(90deg, #4F46E5, #06B6D4)',
                }}
              />
            </div>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 18,
                fontWeight: 800,
                color: TESTREK_COLORS.optimaIndigo,
              }}
            >
              {Math.round(94 * chartProgress)}%
            </span>
          </div>
        </div>
      </TestrekWindow>
    </TestrekStage>
  );
};

export const Scene07CatalystTraining: React.FC<SceneProps> = ({
  spec,
  timing,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const modules = [
    { code: '#01', name: 'HR System Development', tag: 'Core HR' },
    { code: '#03', name: 'Leadership Acceleration', tag: 'Executive' },
    { code: '#04', name: 'Recruiting Potential Candidates', tag: 'Talent' },
    { code: '#06', name: 'Capacity Building & Fun Outbound', tag: 'Teamwork' },
    { code: '#13', name: 'Psychological First Aid & Stress Mgmt', tag: 'Wellbeing' },
  ];

  const quotePop = spring({
    frame: Math.max(0, frame - Math.round(durationInFrames * 0.42)),
    fps,
    config: { damping: 15, stiffness: 180 },
  });

  return (
    <TestrekStage
      spec={spec}
      timing={timing}
      durationInFrames={durationInFrames}
      isDark
      kickerText="04 · TESTREK CATALYST"
      headline={
        <>
          13 Modul{' '}
          <YellowUnderlineWord color={TESTREK_COLORS.electricCyan}>
            Training
          </YellowUnderlineWord>{' '}
          & Akselerasi Tim
        </>
      }
      subheadline="Upgrade Your Team. Elevate Your Performance."
    >
      <div
        style={{
          width: 905,
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
        }}
      >
        {/* Training Modules Card */}
        <div
          style={{
            backgroundColor: 'rgba(36, 8, 70, 0.92)',
            border: '2px solid rgba(168, 85, 247, 0.38)',
            borderRadius: 26,
            padding: '24px 28px',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.55)',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 4,
            }}
          >
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 17,
                fontWeight: 800,
                color: TESTREK_COLORS.electricCyan,
              }}
            >
              INDOOR · OUTDOOR · HANDS-ON PRACTICE
            </span>
            <span
              style={{
                backgroundColor: 'rgba(250, 204, 21, 0.18)',
                color: TESTREK_COLORS.yellowUnderline,
                padding: '4px 14px',
                borderRadius: 999,
                fontFamily: FONTS.mono,
                fontSize: 16,
                fontWeight: 800,
              }}
            >
              13 PROGRAM
            </span>
          </div>

          {modules.map((m, idx) => {
            const pop = spring({
              frame: Math.max(0, frame - idx * 4),
              fps,
              config: { damping: 15, stiffness: 190 },
            });
            return (
              <div
                key={m.code}
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.06)',
                  borderRadius: 15,
                  padding: '12px 18px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  opacity: interpolate(pop, [0, 1], [0, 1]),
                  transform: `translateX(${interpolate(pop, [0, 1], [20, 0])}px)`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <span
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 18,
                      fontWeight: 800,
                      color: TESTREK_COLORS.electricCyan,
                    }}
                  >
                    {m.code}
                  </span>
                  <span
                    style={{
                      fontFamily: FONTS.sans,
                      fontSize: 20,
                      fontWeight: 700,
                      color: '#FFFFFF',
                    }}
                  >
                    {m.name}
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 15,
                    fontWeight: 700,
                    color: '#DDD6FE',
                    backgroundColor: 'rgba(113, 39, 186, 0.45)',
                    padding: '4px 12px',
                    borderRadius: 999,
                  }}
                >
                  {m.tag}
                </span>
              </div>
            );
          })}
        </div>

        {/* Authentic Client Testimonial Card from testrek.id */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 24,
            padding: '22px 28px',
            boxShadow: '0 22px 50px rgba(0, 0, 0, 0.45)',
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            opacity: interpolate(quotePop, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(quotePop, [0, 1], [24, 0])}px)`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 21,
                  fontWeight: 800,
                  color: TESTREK_COLORS.inkDark,
                }}
              >
                Fauzan Nu&apos;man
              </div>
              <div
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 16,
                  fontWeight: 600,
                  color: TESTREK_COLORS.brandPurple,
                }}
              >
                Direktur Utama PT MGS
              </div>
            </div>
            <div style={{ display: 'flex', gap: 4 }}>
              {[0, 1, 2, 3, 4].map((s) => (
                <Star
                  key={s}
                  size={22}
                  color={TESTREK_COLORS.yellowUnderline}
                  fill={TESTREK_COLORS.yellowUnderline}
                />
              ))}
            </div>
          </div>
          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 19,
              fontStyle: 'italic',
              fontWeight: 600,
              color: TESTREK_COLORS.inkBody,
              lineHeight: 1.35,
            }}
          >
            &ldquo;Training yang menarik dipadukan dengan teori-teori psikologi,
            tidak hanya prakteknya saja.&rdquo;
          </div>
        </div>
      </div>
    </TestrekStage>
  );
};

export const Scene08WhyChooseUs: React.FC<SceneProps> = ({
  spec,
  timing,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Exact icon circle colors extracted live from testrek.id's WHY CHOOSE US section
  const values = [
    {
      title: 'Scientific Innovation',
      desc: 'Alat ukur psikologi valid, reliabel & berbasis riset terkini',
      iconColor: '#2563EB',
      circleBg: '#EFF6FF',
      icon: FlaskConical,
    },
    {
      title: 'Integrity & Privacy',
      desc: 'Layanan objektif, transparan & jaminan kerahasiaan data klien',
      iconColor: '#EC4899',
      circleBg: '#FDF2F8',
      icon: Handshake,
    },
    {
      title: 'Collaborative',
      desc: 'Kemitraan erat agar solusi selaras kebutuhan nyata organisasi',
      iconColor: '#F97316',
      circleBg: '#FFF7ED',
      icon: Users,
    },
    {
      title: 'Competent Experts',
      desc: 'Psikolog Industri & Organisasi (M.Psi., Psikolog) & Ahli Psikometri',
      iconColor: '#9333EA',
      circleBg: '#FAF5FF',
      icon: Award,
    },
  ];

  return (
    <TestrekStage
      spec={spec}
      timing={timing}
      durationInFrames={durationInFrames}
      isDark={false}
      lavenderTint
      kickerText="WHY CHOOSE US"
      kickerBg="#FDF2F8"
      kickerColor={TESTREK_COLORS.pinkKicker}
      headline={
        <>
          Validitas Ilmiah &{' '}
          <YellowUnderlineWord color={TESTREK_COLORS.brandPurple}>
            Privasi
          </YellowUnderlineWord>{' '}
          Data
        </>
      }
      subheadline="Kualitas terbaik adalah pelayanan kami"
    >
      <div
        style={{
          width: 905,
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
        }}
      >
        {/* Central HIMPSI Standardization Banner */}
        <div
          style={{
            background: 'linear-gradient(90deg, #1A0033 0%, #5A1F94 100%)',
            borderRadius: 24,
            padding: '22px 28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            color: '#FFFFFF',
            boxShadow: '0 20px 45px rgba(113, 39, 186, 0.24)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                width: 54,
                height: 54,
                borderRadius: 16,
                backgroundColor: 'rgba(0, 246, 255, 0.16)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ShieldCheck size={32} color={TESTREK_COLORS.electricCyan} />
            </div>
            <div>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 16,
                  fontWeight: 800,
                  color: TESTREK_COLORS.yellowUnderline,
                }}
              >
                TERSTANDAR HIMPSI
              </div>
              <div
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 22,
                  fontWeight: 800,
                }}
              >
                Psikolog Berlisensi & Enkripsi Data Klien
              </div>
            </div>
          </div>
          <Sparkles size={30} color={TESTREK_COLORS.yellowUnderline} />
        </div>

        {/* 2x2 Core Values Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 18,
          }}
        >
          {values.map((v, idx) => {
            const Icon = v.icon;
            const pop = spring({
              frame: Math.max(0, frame - (6 + idx * 5)),
              fps,
              config: { damping: 15, stiffness: 190 },
            });
            return (
              <div
                key={v.title}
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: 24,
                  padding: '24px 22px',
                  border: '2px solid rgba(113, 39, 186, 0.12)',
                  boxShadow: '0 14px 34px rgba(17, 24, 39, 0.06)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                  opacity: interpolate(pop, [0, 1], [0, 1]),
                  transform: `scale(${interpolate(pop, [0, 1], [0.92, 1])})`,
                }}
              >
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 999,
                    backgroundColor: v.circleBg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon size={28} color={v.iconColor} />
                </div>
                <div
                  style={{
                    fontFamily: FONTS.sans,
                    fontSize: 23,
                    fontWeight: 800,
                    color: TESTREK_COLORS.inkDark,
                  }}
                >
                  {v.title}
                </div>
                <div
                  style={{
                    fontFamily: FONTS.sans,
                    fontSize: 18,
                    fontWeight: 500,
                    color: TESTREK_COLORS.inkBody,
                    lineHeight: 1.35,
                  }}
                >
                  {v.desc}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </TestrekStage>
  );
};

export const Scene09TrustedProof: React.FC<SceneProps> = ({
  spec,
  timing,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const countFactor = interpolate(
    frame,
    [4, Math.round(durationInFrames * 0.45)],
    [0.15, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const stats = [
    { num: Math.round(120 * countFactor), label: 'Users' },
    { num: Math.round(15 * countFactor), label: 'Klien Institusi' },
    { num: Math.round(13 * countFactor), label: 'Test Tools' },
    { num: Math.round(30 * countFactor), label: 'Events' },
  ];

  const clients = [
    { name: 'BRI Manajemen Investasi', sector: 'BUMN / Finansial' },
    { name: 'PLN Icon Plus', sector: 'BUMN / Teknologi' },
    { name: 'BKD Provinsi DKI Jakarta', sector: 'Pemerintahan' },
    { name: 'BKPSDM Kab. Cilacap', sector: 'Pemerintahan' },
    { name: 'Pos Indonesia / SAS', sector: 'Logistik Nasional' },
    { name: 'Qiscus', sector: 'SaaS & Tech' },
    { name: 'FK & Psikologi UAD', sector: 'Seleksi Kampus' },
    { name: 'HIMPSI & LPT UAD', sector: 'Asosiasi Profesi' },
    { name: 'PT MGS & Bestalent', sector: 'Korporasi' },
  ];

  return (
    <TestrekStage
      spec={spec}
      timing={timing}
      durationInFrames={durationInFrames}
      isDark={false}
      kickerText="TRUSTED & PROVEN"
      headline={
        <>
          Dipercaya{' '}
          <YellowUnderlineWord color={TESTREK_COLORS.brandPurple}>
            BUMN
          </YellowUnderlineWord>
          , Kampus & Korporasi
        </>
      }
      subheadline="Rekam jejak nyata di instansi pemerintah, perguruan tinggi, hingga enterprise"
    >
      <div
        style={{
          width: 910,
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
        }}
      >
        {/* 4-Column Stat Counters matching testrek.id Trusted & Proven */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 24,
            border: '2px solid rgba(113, 39, 186, 0.18)',
            boxShadow: '0 16px 38px rgba(113, 39, 186, 0.12)',
            padding: '22px 18px',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
          }}
        >
          {stats.map((s, idx) => (
            <div
              key={s.label}
              style={{
                textAlign: 'center',
                borderRight:
                  idx < stats.length - 1 ? '1.5px solid #E5E7EB' : 'none',
                padding: '0 10px',
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 40,
                  fontWeight: 800,
                  color: TESTREK_COLORS.brandPurple,
                  lineHeight: 1.05,
                }}
              >
                {s.num}+
              </div>
              <div
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 17,
                  fontWeight: 700,
                  color: TESTREK_COLORS.inkBody,
                  marginTop: 6,
                }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* 3x3 Client & Institution Wall */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 14,
          }}
        >
          {clients.map((c, idx) => {
            const pop = spring({
              frame: Math.max(0, frame - (6 + idx * 3)),
              fps,
              config: { damping: 15, stiffness: 200 },
            });
            return (
              <div
                key={c.name}
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: 18,
                  border: '1.8px solid rgba(113, 39, 186, 0.15)',
                  boxShadow: '0 10px 24px rgba(17, 24, 39, 0.05)',
                  padding: '16px 16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                  opacity: interpolate(pop, [0, 1], [0, 1]),
                  transform: `scale(${interpolate(pop, [0, 1], [0.9, 1])})`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Building2 size={18} color={TESTREK_COLORS.brandPurple} />
                  <span
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 13,
                      fontWeight: 700,
                      color: TESTREK_COLORS.logoTeal,
                    }}
                  >
                    {c.sector}
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: FONTS.sans,
                    fontSize: 19,
                    fontWeight: 800,
                    color: TESTREK_COLORS.inkDark,
                    lineHeight: 1.22,
                  }}
                >
                  {c.name}
                </div>
              </div>
            );
          })}
        </div>

        {/* Real Case Study Portfolio Banner */}
        <div
          style={{
            backgroundColor: '#FAF5FF',
            border: '2px solid rgba(113, 39, 186, 0.22)',
            borderRadius: 20,
            padding: '16px 22px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <CheckCircle2 size={24} color={TESTREK_COLORS.brandPurple} />
            <span
              style={{
                fontFamily: FONTS.sans,
                fontSize: 19,
                fontWeight: 700,
                color: TESTREK_COLORS.inkDark,
              }}
            >
              Seleksi PMB Kedokteran UAD & Aplikasi Asesmen BKPSDM
            </span>
          </div>
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 15,
              fontWeight: 800,
              color: TESTREK_COLORS.brandPurple,
            }}
          >
            PROVEN
          </span>
        </div>
      </div>
    </TestrekStage>
  );
};

export const Scene10CtaOutro: React.FC<SceneProps> = ({
  spec,
  timing,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clickFrame = Math.round(durationInFrames * 0.56);
  const isClicked = frame >= clickFrame;

  const cardEnter = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 170 },
  });

  const pulse = 1 + Math.sin(frame * 0.16) * 0.025;

  const contacts = [
    { icon: Instagram, text: '@testrek.asesmen' },
    { icon: Linkedin, text: 'LinkedIn: Testrek' },
    { icon: Mail, text: 'cs@testrek.id' },
  ];

  return (
    <TestrekStage
      spec={spec}
      timing={timing}
      durationInFrames={durationInFrames}
      isDark
      kickerText="LET'S COLLABORATE"
      headline={
        <>
          Jadwalkan{' '}
          <YellowUnderlineWord color={TESTREK_COLORS.electricCyan}>
            Konsultasi
          </YellowUnderlineWord>{' '}
          Sekarang
        </>
      }
    >
      <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
        <div
          style={{
            width: 905,
            backgroundColor: 'rgba(34, 8, 68, 0.94)',
            border: '2.5px solid rgba(0, 246, 255, 0.42)',
            borderRadius: 32,
            padding: '40px 38px',
            boxShadow:
              '0 34px 90px rgba(0, 0, 0, 0.72), 0 0 45px rgba(113, 39, 186, 0.45)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 24,
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.9, 1])})`,
          }}
        >
          <TestrekLogo iconSize={76} wordmarkSize={48} onDark showWordmark />

          {/* Terstandar HIMPSI Verification Pill */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              backgroundColor: 'rgba(250, 204, 21, 0.15)',
              border: '1.5px solid rgba(250, 204, 21, 0.55)',
              color: TESTREK_COLORS.yellowUnderline,
              padding: '8px 22px',
              borderRadius: 999,
              fontFamily: FONTS.mono,
              fontSize: 18,
              fontWeight: 800,
            }}
          >
            <ShieldCheck size={22} color={TESTREK_COLORS.yellowUnderline} />
            TERSTANDAR HIMPSI · ASSESSMENT · HR TECH · TRAINING
          </div>

          {/* URL Address Pill */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              backgroundColor: 'rgba(17, 0, 34, 0.85)',
              border: '2px solid rgba(168, 85, 247, 0.45)',
              borderRadius: 20,
              padding: '14px 32px',
            }}
          >
            <Globe size={28} color={TESTREK_COLORS.electricCyan} />
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 32,
                fontWeight: 800,
                color: '#FFFFFF',
                letterSpacing: '0.02em',
              }}
            >
              https://testrek.id
            </span>
          </div>

          {/* Official Electric Cyan CTA Pill */}
          <div
            style={{
              backgroundColor: TESTREK_COLORS.electricCyan,
              color: TESTREK_COLORS.ctaPlumText,
              padding: '18px 50px',
              borderRadius: 999,
              fontFamily: FONTS.sans,
              fontSize: 27,
              fontWeight: 800,
              boxShadow: isClicked
                ? '0 0 48px rgba(0, 246, 255, 0.95)'
                : '0 14px 34px rgba(0, 246, 255, 0.42)',
              transform: `scale(${isClicked ? 0.95 : pulse})`,
            }}
          >
            Konsultasi Sekarang &rarr;
          </div>

          {/* Contact & Social Handle Chips */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: 14,
              marginTop: 4,
            }}
          >
            {contacts.map((c) => {
              const Icon = c.icon;
              return (
                <div
                  key={c.text}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 9,
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    border: '1.5px solid rgba(255, 255, 255, 0.16)',
                    borderRadius: 999,
                    padding: '9px 18px',
                    color: '#F3E8FF',
                    fontFamily: FONTS.sans,
                    fontSize: 18,
                    fontWeight: 700,
                  }}
                >
                  <Icon size={19} color={TESTREK_COLORS.electricCyan} />
                  {c.text}
                </div>
              );
            })}
          </div>
        </div>

        <AnimatedCursor
          waypoints={[
            { frame: 10, x: 760, y: 120 },
            { frame: clickFrame - 5, x: 475, y: 342 },
            { frame: clickFrame, x: 475, y: 342, click: true },
            { frame: durationInFrames - 4, x: 515, y: 360 },
          ]}
        />
      </div>
    </TestrekStage>
  );
};
