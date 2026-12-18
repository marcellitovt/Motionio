import React from 'react';
import {
  AlertTriangle,
  Award,
  BarChart3,
  Brain,
  CheckCircle2,
  Compass,
  Cpu,
  Dna,
  FileWarning,
  Layers,
  Lock,
  ShieldCheck,
  TrendingUp,
  UserCheck,
  Users,
} from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { AnimatedCursor } from '../../components/AnimatedCursor';
import { SceneProps } from '../../components/SceneShell';
import { StampBadge } from '../../components/StampBadge';
import { FONTS } from '../../theme/fonts';
import {
  TESTREK_COLORS,
  TestrekLogo,
  TestrekStage,
  TestrekWindow,
  YellowUnderlineWord,
} from './TestrekBrand';

export const Scene01Hook: React.FC<SceneProps> = ({
  spec,
  timing,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stampFrame = Math.round(durationInFrames * 0.62);

  const riskProgress = interpolate(
    frame,
    [12, Math.round(durationInFrames * 0.58)],
    [0.08, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const risks = [
    {
      label: 'Risiko Turnover & Resign Dini',
      value: `${Math.round(78 * riskProgress)}%`,
      pct: 78 * riskProgress,
      color: TESTREK_COLORS.dangerRed,
    },
    {
      label: 'Kerugian Biaya Rekrut & Training Ulang',
      value: '3x Gaji',
      pct: 86 * riskProgress,
      color: TESTREK_COLORS.warningAmber,
    },
    {
      label: 'Kecocokan Kompetensi & Budaya (Job Fit)',
      value: '34% RENDAH',
      pct: 34 * riskProgress,
      color: TESTREK_COLORS.dangerRed,
    },
  ];

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 15, stiffness: 180 },
  });

  return (
    <TestrekStage
      spec={spec}
      timing={timing}
      durationInFrames={durationInFrames}
      isDark
      kickerText="HR PAIN POINT"
      kickerBg="rgba(239, 68, 68, 0.2)"
      kickerColor="#FCA5A5"
      shakeTriggerFrame={stampFrame}
      headline={
        <>
          Masih Rekrut Modal{' '}
          <YellowUnderlineWord color={TESTREK_COLORS.electricCyan}>
            Feeling?
          </YellowUnderlineWord>
        </>
      }
      subheadline="Wawancara subjektif tanpa data psikometri bikin tim & budget boncos"
    >
      <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
        <TestrekWindow
          title="catatan-interview-subjektif.doc"
          isDark
          statusText="BIAS TINGGI"
          statusColor={TESTREK_COLORS.dangerRed}
          width={900}
          tiltX={4}
          tiltY={-4}
        >
          <div
            style={{
              padding: '34px 36px',
              display: 'flex',
              flexDirection: 'column',
              gap: 22,
            }}
          >
            {/* Candidate Resume Row */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: 'rgba(255, 255, 255, 0.06)',
                border: '1.5px solid rgba(239, 68, 68, 0.35)',
                borderRadius: 20,
                padding: '20px 24px',
                transform: `scale(${interpolate(cardPop, [0, 1], [0.94, 1])})`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                <div
                  style={{
                    width: 58,
                    height: 58,
                    borderRadius: 16,
                    backgroundColor: 'rgba(239, 68, 68, 0.18)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <FileWarning size={32} color="#FCA5A5" />
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: FONTS.sans,
                      fontSize: 23,
                      fontWeight: 800,
                      color: '#FFFFFF',
                    }}
                  >
                    Kandidat A — &ldquo;Kelihatan Meyakinkan&rdquo;
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.sans,
                      fontSize: 18,
                      fontWeight: 500,
                      color: 'rgba(221, 214, 254, 0.75)',
                      marginTop: 4,
                    }}
                  >
                    CV Rapi · Lancar Bicara · Tanpa Tes Psikologi Terstandar
                  </div>
                </div>
              </div>

              <div
                style={{
                  backgroundColor:
                    frame >= stampFrame
                      ? 'rgba(239, 68, 68, 0.25)'
                      : 'rgba(245, 158, 11, 0.22)',
                  color: frame >= stampFrame ? '#FCA5A5' : '#FDE68A',
                  border: '1.5px solid rgba(252, 165, 165, 0.4)',
                  padding: '8px 16px',
                  borderRadius: 999,
                  fontFamily: FONTS.mono,
                  fontSize: 16,
                  fontWeight: 700,
                }}
              >
                {frame >= stampFrame ? 'MIS-HIRE!' : 'MODAL FEELING'}
              </div>
            </div>

            {/* Alert Divider */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                fontFamily: FONTS.mono,
                fontSize: 17,
                fontWeight: 700,
                color: '#FCA5A5',
                letterSpacing: '0.05em',
              }}
            >
              <AlertTriangle size={20} color={TESTREK_COLORS.warningAmber} />
              DAMPAK 3 BULAN SETELAH REKRUTMEN SUBJEKTIF:
            </div>

            {/* 3 Animated Risk Meters */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              {risks.map((item) => (
                <div
                  key={item.label}
                  style={{ display: 'flex', flexDirection: 'column', gap: 8 }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONTS.sans,
                        fontSize: 21,
                        fontWeight: 700,
                        color: '#F3E8FF',
                      }}
                    >
                      {item.label}
                    </span>
                    <span
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 21,
                        fontWeight: 800,
                        color: item.color,
                      }}
                    >
                      {item.value}
                    </span>
                  </div>
                  <div
                    style={{
                      width: '100%',
                      height: 20,
                      borderRadius: 999,
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${Math.min(100, Math.round(item.pct))}%`,
                        height: '100%',
                        borderRadius: 999,
                        backgroundColor: item.color,
                        boxShadow: `0 0 18px ${item.color}`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TestrekWindow>

        <StampBadge
          label="SALAH REKRUT!"
          variant="red"
          triggerFrame={stampFrame}
          rotateDeg={-6}
          fontSize={36}
          style={{
            position: 'absolute',
            right: 28,
            bottom: -24,
          }}
        />
      </div>
    </TestrekStage>
  );
};

export const Scene02BrandReveal: React.FC<SceneProps> = ({
  spec,
  timing,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clickFrame = Math.round(durationInFrames * 0.72);
  const isClicked = frame >= clickFrame;

  const pillars = [
    {
      name: 'Testrek Assessment',
      desc: 'Psikotes CBT & Person-Job Fit',
      accent: TESTREK_COLORS.electricCyan,
      icon: Brain,
    },
    {
      name: 'Testrek CustomAssess',
      desc: 'Alat Tes Sesuai DNA & IP Klien',
      accent: '#C084FC',
      icon: Dna,
    },
    {
      name: 'Testrek Optima',
      desc: 'Sistem HRIS & Aplikasi CAT',
      accent: '#38BDF8',
      icon: Cpu,
    },
    {
      name: 'Testrek Catalyst',
      desc: '13 Modul Training & Outbound',
      accent: TESTREK_COLORS.yellowUnderline,
      icon: TrendingUp,
    },
  ];

  return (
    <TestrekStage
      spec={spec}
      timing={timing}
      durationInFrames={durationInFrames}
      isDark
      kickerText="PARTNER STRATEGIS SDM"
      headline={
        <>
          <div>
            Optimalkan{' '}
            <span
              style={{
                background: 'linear-gradient(90deg, #9333EA 0%, #DDD6FE 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Potensi.
            </span>
          </div>
          <div>
            Hadirkan{' '}
            <span style={{ color: TESTREK_COLORS.electricCyan }}>Inovasi.</span>
          </div>
        </>
      }
    >
      <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
        <TestrekWindow
          title="https://testrek.id"
          isDark
          statusText="HIMPSI"
          statusColor={TESTREK_COLORS.electricCyan}
          width={905}
          tiltX={3}
          tiltY={4}
          tiltZ={0.6}
        >
          <div
            style={{
              padding: '34px 36px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 24,
            }}
          >
            {/* Brand Hero Lockup + Terstandar HIMPSI Pill */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 14,
              }}
            >
              <TestrekLogo iconSize={66} wordmarkSize={44} onDark showWordmark />
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 9,
                  backgroundColor: 'rgba(250, 204, 21, 0.14)',
                  border: '1.5px solid rgba(250, 204, 21, 0.55)',
                  color: TESTREK_COLORS.yellowUnderline,
                  padding: '7px 20px',
                  borderRadius: 999,
                  fontFamily: FONTS.mono,
                  fontSize: 17,
                  fontWeight: 700,
                }}
              >
                <ShieldCheck size={20} color={TESTREK_COLORS.yellowUnderline} />
                TERSTANDAR HIMPSI · SCIENTIFIC INNOVATION
              </div>
            </div>

            {/* 2x2 Mega-Dropdown Ecosystem Cards */}
            <div
              style={{
                width: '100%',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 16,
              }}
            >
              {pillars.map((p, idx) => {
                const Icon = p.icon;
                const pop = spring({
                  frame: Math.max(0, frame - (10 + idx * 6)),
                  fps,
                  config: { damping: 14, stiffness: 190 },
                });
                return (
                  <div
                    key={p.name}
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.06)',
                      border: `1.5px solid ${p.accent}55`,
                      borderRadius: 20,
                      padding: '18px 20px',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 14,
                      opacity: interpolate(pop, [0, 1], [0, 1]),
                      transform: `translateY(${interpolate(pop, [0, 1], [18, 0])}px)`,
                    }}
                  >
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 12,
                        backgroundColor: `${p.accent}22`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={24} color={p.accent} />
                    </div>
                    <div>
                      <div
                        style={{
                          fontFamily: FONTS.sans,
                          fontSize: 20,
                          fontWeight: 800,
                          color: '#FFFFFF',
                        }}
                      >
                        {p.name}
                      </div>
                      <div
                        style={{
                          fontFamily: FONTS.sans,
                          fontSize: 16,
                          fontWeight: 500,
                          color: 'rgba(221, 214, 254, 0.8)',
                          marginTop: 4,
                        }}
                      >
                        {p.desc}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Official Electric Cyan Hero CTA Pill */}
            <div
              style={{
                backgroundColor: TESTREK_COLORS.electricCyan,
                color: TESTREK_COLORS.ctaPlumText,
                padding: '15px 40px',
                borderRadius: 999,
                fontFamily: FONTS.sans,
                fontSize: 23,
                fontWeight: 800,
                boxShadow: isClicked
                  ? '0 0 38px rgba(0, 246, 255, 0.85)'
                  : '0 10px 28px rgba(0, 246, 255, 0.35)',
                transform: `scale(${isClicked ? 0.96 : 1})`,
              }}
            >
              Konsultasi Sekarang
            </div>
          </div>
        </TestrekWindow>

        <AnimatedCursor
          waypoints={[
            { frame: 14, x: 760, y: 120 },
            { frame: clickFrame - 6, x: 480, y: 470 },
            { frame: clickFrame, x: 480, y: 470, click: true },
            { frame: durationInFrames - 4, x: 520, y: 485 },
          ]}
        />
      </div>
    </TestrekStage>
  );
};

export const Scene03AssessmentCbt: React.FC<SceneProps> = ({
  spec,
  timing,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const stampFrame = Math.round(durationInFrames * 0.72);

  const barFill = interpolate(
    frame,
    [10, Math.round(durationInFrames * 0.65)],
    [0.08, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const activeUsers = Math.round(
    interpolate(frame, [6, Math.round(durationInFrames * 0.55)], [180, 1250], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  const dimensions = [
    { label: 'Tes Potensi Kognitif', score: 92, color: TESTREK_COLORS.brandPurple },
    { label: 'Tes Kepribadian', score: 89, color: TESTREK_COLORS.logoTeal },
    { label: 'Tes Sikap Kerja', score: 95, color: TESTREK_COLORS.optimaIndigo },
    { label: 'Tes Kompetensi Jabatan', score: 93, color: TESTREK_COLORS.vibrantViolet },
    { label: 'Tes Minat & Bakat', score: 90, color: TESTREK_COLORS.optimaCyan },
  ];

  return (
    <TestrekStage
      spec={spec}
      timing={timing}
      durationInFrames={durationInFrames}
      isDark={false}
      kickerText="01 · TESTREK ASSESSMENT"
      headline={
        <>
          Psikotes CBT Massal &{' '}
          <YellowUnderlineWord color={TESTREK_COLORS.brandPurple}>
            Real-Time
          </YellowUnderlineWord>
        </>
      }
      subheadline="Your digital partner for measuring potential and competence"
    >
      <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
        <TestrekWindow
          title="cbt.testrek.id — Live Psychometric Scoring"
          isDark={false}
          statusText="ONLINE CBT"
          statusColor={TESTREK_COLORS.emeraldValid}
          width={905}
          tiltX={3}
          tiltY={-3.5}
        >
          <div
            style={{
              padding: '30px 34px',
              display: 'flex',
              flexDirection: 'column',
              gap: 20,
            }}
          >
            {/* Massive User Capacity + Problem Mitigation Badges */}
            <div style={{ display: 'flex', gap: 14 }}>
              <div
                style={{
                  flex: 1,
                  backgroundColor: '#FAF5FF',
                  border: '2px solid rgba(113, 39, 186, 0.22)',
                  borderRadius: 18,
                  padding: '14px 18px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <Users size={28} color={TESTREK_COLORS.brandPurple} />
                <div>
                  <div
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 14,
                      fontWeight: 700,
                      color: TESTREK_COLORS.inkMuted,
                    }}
                  >
                    MASSIVE USER CAPACITY
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.sans,
                      fontSize: 22,
                      fontWeight: 800,
                      color: TESTREK_COLORS.brandPurple,
                    }}
                  >
                    {activeUsers.toLocaleString('id-ID')}+ Peserta Aktif
                  </div>
                </div>
              </div>

              <div
                style={{
                  flex: 1,
                  backgroundColor: '#ECFDF5',
                  border: '2px solid rgba(16, 185, 129, 0.28)',
                  borderRadius: 18,
                  padding: '14px 18px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <ShieldCheck size={28} color={TESTREK_COLORS.emeraldValid} />
                <div>
                  <div
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 14,
                      fontWeight: 700,
                      color: '#047857',
                    }}
                  >
                    PROBLEM MITIGATION
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.sans,
                      fontSize: 22,
                      fontWeight: 800,
                      color: '#065F46',
                    }}
                  >
                    Auto-Recovery ON
                  </div>
                </div>
              </div>
            </div>

            {/* 5 Psychometric Dimension Bars */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {dimensions.map((d) => {
                const currentScore = Math.round(d.score * barFill);
                return (
                  <div
                    key={d.label}
                    style={{ display: 'flex', flexDirection: 'column', gap: 6 }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <span
                        style={{
                          fontFamily: FONTS.sans,
                          fontSize: 20,
                          fontWeight: 700,
                          color: TESTREK_COLORS.inkDark,
                        }}
                      >
                        {d.label}
                      </span>
                      <span
                        style={{
                          fontFamily: FONTS.mono,
                          fontSize: 20,
                          fontWeight: 800,
                          color: d.color,
                        }}
                      >
                        {currentScore}%
                      </span>
                    </div>
                    <div
                      style={{
                        width: '100%',
                        height: 17,
                        borderRadius: 999,
                        backgroundColor: '#F3F4F6',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          width: `${currentScore}%`,
                          height: '100%',
                          borderRadius: 999,
                          backgroundColor: d.color,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </TestrekWindow>

        <StampBadge
          label="93% PERSON-JOB FIT"
          variant="green"
          showCheck
          triggerFrame={stampFrame}
          rotateDeg={-3}
          fontSize={30}
          style={{
            position: 'absolute',
            right: 26,
            bottom: -24,
          }}
        />
      </div>
    </TestrekStage>
  );
};

export const Scene04AssessmentPrograms: React.FC<SceneProps> = ({
  spec,
  timing,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const selectFrame = Math.round(durationInFrames * 0.36);
  const selected = frame >= selectFrame;

  const programs = [
    {
      num: '#01',
      title: 'Assessment for Hiring',
      desc: 'Seleksi kandidat akurat sesuai person-job fit',
      icon: UserCheck,
      color: TESTREK_COLORS.brandPurple,
    },
    {
      num: '#02',
      title: 'Potential Review',
      desc: 'Pemetaan kekuatan & area pengembangan SDM',
      icon: BarChart3,
      color: TESTREK_COLORS.logoTeal,
    },
    {
      num: '#03',
      title: 'Assessment for Promotion',
      desc: 'Evaluasi objektif kesiapan naik jabatan',
      icon: Award,
      color: TESTREK_COLORS.optimaIndigo,
      featured: true,
    },
    {
      num: '#04',
      title: 'Career Preference',
      desc: 'Penyelarasan minat bakat & jalur karier',
      icon: Compass,
      color: TESTREK_COLORS.pinkKicker,
    },
  ];

  return (
    <TestrekStage
      spec={spec}
      timing={timing}
      durationInFrames={durationInFrames}
      isDark={false}
      kickerText="KEPUTUSAN TALENTA OBJEKTIF"
      headline={
        <>
          Rekrutmen hingga{' '}
          <YellowUnderlineWord color={TESTREK_COLORS.brandPurple}>
            Promosi
          </YellowUnderlineWord>{' '}
          Jabatan
        </>
      }
      subheadline="4 program asesmen komprehensif tanpa bias subjektif"
    >
      <div
        style={{
          position: 'relative',
          width: 905,
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 18,
          }}
        >
          {programs.map((prog, idx) => {
            const Icon = prog.icon;
            const pop = spring({
              frame: Math.max(0, frame - idx * 5),
              fps,
              config: { damping: 15, stiffness: 190 },
            });
            const isActive = Boolean(prog.featured && selected);

            return (
              <div
                key={prog.num}
                style={{
                  backgroundColor: isActive ? '#FAF5FF' : '#FFFFFF',
                  borderRadius: 24,
                  padding: '24px 24px',
                  border: isActive
                    ? `3px solid ${TESTREK_COLORS.brandPurple}`
                    : '2px solid rgba(113, 39, 186, 0.16)',
                  boxShadow: isActive
                    ? '0 22px 45px rgba(113, 39, 186, 0.22)'
                    : '0 14px 32px rgba(17, 24, 39, 0.07)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                  transform: `scale(${interpolate(pop, [0, 1], [0.92, isActive ? 1.03 : 1])})`,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 19,
                      fontWeight: 800,
                      color: prog.color,
                      backgroundColor: `${prog.color}16`,
                      padding: '5px 14px',
                      borderRadius: 999,
                    }}
                  >
                    {prog.num}
                  </span>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 14,
                      backgroundColor: `${prog.color}16`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon size={24} color={prog.color} />
                  </div>
                </div>

                <div
                  style={{
                    fontFamily: FONTS.sans,
                    fontSize: 23,
                    fontWeight: 800,
                    color: TESTREK_COLORS.inkDark,
                    lineHeight: 1.2,
                  }}
                >
                  {prog.title}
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
                  {prog.desc}
                </div>
              </div>
            );
          })}
        </div>

        {/* Objective Verification Summary Strip */}
        <div
          style={{
            backgroundColor: TESTREK_COLORS.brandPurple,
            borderRadius: 22,
            padding: '20px 28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            color: '#FFFFFF',
            boxShadow: '0 18px 40px rgba(113, 39, 186, 0.28)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <CheckCircle2 size={30} color={TESTREK_COLORS.electricCyan} />
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 22,
                fontWeight: 800,
              }}
            >
              Custom Alignment Meeting + Norma Terstandar
            </div>
          </div>
          <div
            style={{
              backgroundColor: TESTREK_COLORS.yellowUnderline,
              color: TESTREK_COLORS.ctaPlumText,
              padding: '7px 18px',
              borderRadius: 999,
              fontFamily: FONTS.mono,
              fontSize: 17,
              fontWeight: 800,
            }}
          >
            0% BIAS
          </div>
        </div>

        <AnimatedCursor
          waypoints={[
            { frame: 8, x: 690, y: 95 },
            { frame: selectFrame - 4, x: 240, y: 340 },
            { frame: selectFrame, x: 240, y: 340, click: true },
            { frame: durationInFrames - 5, x: 290, y: 365 },
          ]}
        />
      </div>
    </TestrekStage>
  );
};

export const Scene05CustomAssess: React.FC<SceneProps> = ({
  spec,
  timing,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stampFrame = Math.round(durationInFrames * 0.68);

  const stages = [
    { step: '01', label: 'Analisis DNA, Budaya & Model Kompetensi Klien' },
    { step: '02', label: 'Riset Psikometri, Uji Validitas & Kalibrasi Norma' },
    { step: '03', label: 'Deployment Fleksibel: Digital CBT maupun Paper-Based' },
  ];

  return (
    <TestrekStage
      spec={spec}
      timing={timing}
      durationInFrames={durationInFrames}
      isDark
      kickerText="02 · TESTREK CUSTOMASSESS"
      headline={
        <>
          Alat Tes Sesuai{' '}
          <YellowUnderlineWord color={TESTREK_COLORS.electricCyan}>
            DNA
          </YellowUnderlineWord>{' '}
          Organisasi
        </>
      }
      subheadline="Tailored to Your Organisation's DNA — dengan Hak Milik Eksklusif"
    >
      <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
        <TestrekWindow
          title="custom-assess.testrek.id — Psychometric R&D"
          isDark
          statusText="7-STAGE R&D"
          statusColor={TESTREK_COLORS.electricCyan}
          width={905}
          tiltX={3.5}
          tiltY={4}
        >
          <div
            style={{
              padding: '32px 34px',
              display: 'flex',
              flexDirection: 'column',
              gap: 20,
            }}
          >
            {/* Input DNA Chips */}
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              {['Core Values Perusahaan', 'Kamus Kompetensi Unik', 'Budaya Kerja Internal'].map(
                (tag) => (
                  <div
                    key={tag}
                    style={{
                      backgroundColor: 'rgba(0, 246, 255, 0.12)',
                      border: '1.5px solid rgba(0, 246, 255, 0.36)',
                      color: TESTREK_COLORS.electricCyan,
                      padding: '8px 18px',
                      borderRadius: 999,
                      fontFamily: FONTS.sans,
                      fontSize: 18,
                      fontWeight: 700,
                    }}
                  >
                    + {tag}
                  </div>
                )
              )}
            </div>

            {/* R&D Pipeline Steps */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {stages.map((s, idx) => {
                const pop = spring({
                  frame: Math.max(0, frame - (8 + idx * 9)),
                  fps,
                  config: { damping: 15, stiffness: 185 },
                });
                return (
                  <div
                    key={s.step}
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.06)',
                      border: '1.5px solid rgba(168, 85, 247, 0.32)',
                      borderRadius: 18,
                      padding: '16px 20px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 16,
                      opacity: interpolate(pop, [0, 1], [0, 1]),
                      transform: `translateX(${interpolate(pop, [0, 1], [-24, 0])}px)`,
                    }}
                  >
                    <div
                      style={{
                        width: 42,
                        height: 42,
                        borderRadius: 12,
                        backgroundColor: TESTREK_COLORS.brandPurple,
                        color: '#FFFFFF',
                        fontFamily: FONTS.mono,
                        fontSize: 19,
                        fontWeight: 800,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {s.step}
                    </div>
                    <div
                      style={{
                        fontFamily: FONTS.sans,
                        fontSize: 21,
                        fontWeight: 700,
                        color: '#FFFFFF',
                      }}
                    >
                      {s.label}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Exclusive IP Ownership Vault Card */}
            <div
              style={{
                background:
                  'linear-gradient(90deg, rgba(113, 39, 186, 0.48) 0%, rgba(1, 182, 180, 0.38) 100%)',
                border: '2px solid rgba(250, 204, 21, 0.55)',
                borderRadius: 20,
                padding: '18px 22px',
                display: 'flex',
                alignItems: 'center',
                gap: 16,
              }}
            >
              <div
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 14,
                  backgroundColor: 'rgba(250, 204, 21, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Lock size={28} color={TESTREK_COLORS.yellowUnderline} />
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
                  EXCLUSIVE IP OWNERSHIP
                </div>
                <div
                  style={{
                    fontFamily: FONTS.sans,
                    fontSize: 20,
                    fontWeight: 700,
                    color: '#FFFFFF',
                  }}
                >
                  Instrumen tes menjadi hak milik eksklusif perusahaan Anda
                </div>
              </div>
              <Layers
                size={28}
                color={TESTREK_COLORS.electricCyan}
                style={{ marginLeft: 'auto', flexShrink: 0 }}
              />
            </div>
          </div>
        </TestrekWindow>

        <StampBadge
          label="100% HAK MILIK EKSKLUSIF"
          variant="gold"
          showCheck
          triggerFrame={stampFrame}
          rotateDeg={-3}
          fontSize={27}
          style={{
            position: 'absolute',
            right: 24,
            bottom: -24,
          }}
        />
      </div>
    </TestrekStage>
  );
};
