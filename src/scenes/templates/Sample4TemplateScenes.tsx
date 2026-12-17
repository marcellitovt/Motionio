import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneProps } from '../../components/SceneShell';
import { WordHighlightCaption } from '../../components/WordHighlightCaption';
import { Sample4Block } from '../../data/queueTypes';
import { FONTS } from '../../theme/fonts';

export interface Sample4TemplateSceneProps extends SceneProps {
  shirtColor?: string;
  block: Sample4Block;
}

const MiniBarsPreview: React.FC<{
  bars: Array<{ heightPct: number; color: string; shape?: 'block' | 'ramp' }>;
}> = ({ bars }) => {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 5, height: 34 }}>
      {bars.map((bar, idx) => {
        const h = Math.max(8, Math.round((bar.heightPct / 100) * 34));
        return (
          <div
            key={idx}
            style={{
              width: 15,
              height: h,
              borderRadius: bar.shape === 'ramp' ? '8px 2px 2px 2px' : '3px 3px 0 0',
              backgroundColor: bar.color,
            }}
          />
        );
      })}
    </div>
  );
};

const StickRunnerTrack: React.FC<{
  shirtColor: string;
  slopeDeg?: number;
}> = ({ shirtColor, slopeDeg = 0 }) => {
  const frame = useCurrentFrame();
  const t = frame * 0.46;

  // Articulated leg stride cycle
  const hipA = Math.sin(t) * 0.72;
  const hipB = Math.sin(t + Math.PI) * 0.72;
  const armA = Math.sin(t + Math.PI) * 0.65;
  const armB = Math.sin(t) * 0.65;
  const bob = Math.abs(Math.cos(t)) * 8;
  const bandWave = Math.sin(frame * 0.52) * 8;

  const dashOffset = -(frame * 14) % 72;

  const cx = 310;
  const groundY = 230;
  const pelvisX = cx;
  const pelvisY = groundY - 96 - bob;
  const shoulderX = pelvisX + 12;
  const shoulderY = pelvisY - 56;
  const headX = shoulderX + 4;
  const headY = shoulderY - 28;

  const renderLeg = (hipAngle: number, color: string) => {
    const thighLen = 48;
    const shinLen = 46;
    const kneeX = pelvisX + Math.sin(hipAngle) * thighLen;
    const kneeY = pelvisY + Math.cos(hipAngle) * thighLen;
    const kneeBend = Math.max(0.15, hipAngle < 0 ? -hipAngle * 1.1 : 0.2);
    const ankleX = kneeX + Math.sin(hipAngle - kneeBend) * shinLen;
    const ankleY = Math.min(groundY, kneeY + Math.cos(hipAngle - kneeBend) * shinLen);
    return (
      <g>
        <line
          x1={pelvisX}
          y1={pelvisY}
          x2={kneeX}
          y2={kneeY}
          stroke={color}
          strokeWidth="12"
          strokeLinecap="round"
        />
        <line
          x1={kneeX}
          y1={kneeY}
          x2={ankleX}
          y2={ankleY}
          stroke="#475569"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <ellipse
          cx={ankleX + 8}
          cy={ankleY}
          rx="14"
          ry="6"
          fill="#94a3b8"
          stroke="#0e1828"
          strokeWidth="3"
        />
      </g>
    );
  };

  const renderArm = (armAngle: number, color: string) => {
    const elbowX = shoulderX + Math.sin(armAngle) * 30;
    const elbowY = shoulderY + Math.cos(armAngle) * 30;
    const handX = elbowX + Math.cos(armAngle * 0.4) * 26;
    const handY = elbowY - Math.sin(Math.abs(armAngle)) * 18;
    return (
      <polyline
        points={`${shoulderX},${shoulderY} ${elbowX},${elbowY} ${handX},${handY}`}
        fill="none"
        stroke={color}
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    );
  };

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: 1120,
        height: 350,
        pointerEvents: 'none',
      }}
    >
      <svg
        width="1080"
        height="340"
        viewBox="0 0 1080 340"
        style={{
          overflow: 'visible',
          transform: slopeDeg !== 0 ? `rotate(${slopeDeg}deg)` : undefined,
          transformOrigin: '310px 230px',
        }}
      >
        {/* Solid road top + rolling dashed center lane */}
        <line x1="-180" y1={groundY} x2="1260" y2={groundY} stroke="#0e1828" strokeWidth="4.5" />
        <line
          x1="-180"
          y1={groundY + 42}
          x2="1260"
          y2={groundY + 42}
          stroke="#64748b"
          strokeWidth="4.5"
          strokeDasharray="40 32"
          strokeDashoffset={dashOffset}
        />

        {/* Back Arm + Leg */}
        {renderArm(armB, '#64748b')}
        {renderLeg(hipB, '#0e1828')}

        {/* Shorts + Torso */}
        <line
          x1={pelvisX}
          y1={pelvisY}
          x2={shoulderX}
          y2={shoulderY}
          stroke={shirtColor}
          strokeWidth="22"
          strokeLinecap="round"
        />
        <line
          x1={pelvisX}
          y1={pelvisY + 4}
          x2={pelvisX + 4}
          y2={pelvisY - 12}
          stroke="#0e1828"
          strokeWidth="24"
          strokeLinecap="round"
        />

        {/* Front Leg + Arm */}
        {renderLeg(hipA, '#0e1828')}
        {renderArm(armA, '#334155')}

        {/* Head + Headband */}
        <circle cx={headX} cy={headY} r="23" fill="#ffffff" stroke="#0e1828" strokeWidth="4" />
        <rect x={headX - 24} y={headY - 14} width="48" height="8" rx="4" fill={shirtColor} />
        <path
          d={`M${headX - 22} ${headY - 10} Q${headX - 46} ${headY - 14 + bandWave} ${
            headX - 66
          } ${headY - 4 + bandWave}`}
          stroke={shirtColor}
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={`M${headX - 22} ${headY - 7} Q${headX - 42} ${headY - 2 - bandWave * 0.7} ${
            headX - 60
          } ${headY + 8 - bandWave * 0.6}`}
          stroke={shirtColor}
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />
        {/* Determined Eyes + Brow */}
        <circle cx={headX + 6} cy={headY - 2} r="2.5" fill="#0e1828" />
        <circle cx={headX + 16} cy={headY - 2} r="2.5" fill="#0e1828" />
        <line
          x1={headX + 2}
          y1={headY - 8}
          x2={headX + 19}
          y2={headY - 6}
          stroke="#0e1828"
          strokeWidth="2.5"
        />
        <line
          x1={headX + 5}
          y1={headY + 10}
          x2={headX + 15}
          y2={headY + 10}
          stroke="#0e1828"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

const ChecklistCard: React.FC<{
  items: Array<{
    index: number;
    title: string;
    bars: Array<{ heightPct: number; color: string; shape?: 'block' | 'ramp' }>;
  }>;
  highlightIndex?: number;
}> = ({ items, highlightIndex }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        width: '100%',
        borderRadius: 28,
        backgroundColor: '#ffffff',
        border: '4.5px solid #0e1828',
        boxShadow: '0 10px 0 #0e1828',
        padding: '22px 28px',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
      }}
    >
      {items.map((item, idx) => {
        const isHighlighted = highlightIndex === item.index;
        const rowPop = spring({
          frame: Math.max(0, frame - idx * 4),
          fps,
          config: { damping: 15, stiffness: 230 },
        });
        return (
          <div
            key={item.index}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px 16px',
              borderRadius: 16,
              border: isHighlighted ? '4px solid #ef4444' : '2px solid transparent',
              backgroundColor: isHighlighted ? '#fef2f2' : 'transparent',
              transform: `scale(${interpolate(rowPop, [0, 1], [0.94, 1])})`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 99,
                  backgroundColor: '#ef4444',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: FONTS.sans,
                  fontSize: 21,
                  fontWeight: 800,
                }}
              >
                {item.index}
              </div>
              <div
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 31,
                  fontWeight: 800,
                  color: '#0e1828',
                }}
              >
                {item.title}
              </div>
            </div>
            <MiniBarsPreview bars={item.bars} />
          </div>
        );
      })}
    </div>
  );
};

const IntervalSprintView: React.FC<{
  block: Extract<Sample4Block, { kind: 'interval-sprint' }>;
  durationInFrames: number;
  shirtColor: string;
}> = ({ block, durationInFrames, shirtColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerPop = spring({ frame, fps, config: { damping: 14, stiffness: 210 } });
  const proofFrame = Math.round(durationInFrames * 0.58);
  const showProof = frame >= proofFrame;
  const proofPop = spring({
    frame: Math.max(0, frame - proofFrame),
    fps,
    config: { damping: 12, stiffness: 240 },
  });

  const sweepProg = interpolate(frame, [4, Math.round(durationInFrames * 0.72)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const totalBars = block.bars.length;
  const activeStep = Math.min(totalBars, Math.max(1, Math.ceil(sweepProg * totalBars)));
  const chartInnerW = 790;
  const playheadX = Math.round(sweepProg * chartInnerW);

  return (
    <>
      <div
        style={{
          position: 'absolute',
          top: 150,
          left: 72,
          right: 72,
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            transform: `translateY(${interpolate(headerPop, [0, 1], [18, 0])}px)`,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 24,
              fontWeight: 800,
              color: '#64748b',
              letterSpacing: '0.06em',
            }}
          >
            {block.stepTag}
          </div>

          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 78,
              fontWeight: 800,
              color: '#0e1828',
              lineHeight: 1.02,
              letterSpacing: '-0.03em',
            }}
          >
            {block.title} <span style={{ color: block.accentColor }}>{block.highlightTitle}</span>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 6 }}>
            {block.pills.map((pill) => (
              <div
                key={pill.label}
                style={{
                  backgroundColor: pill.color,
                  border: '3.5px solid #0e1828',
                  borderRadius: 999,
                  padding: '8px 22px',
                  fontFamily: FONTS.sans,
                  fontSize: 22,
                  fontWeight: 800,
                  color: '#ffffff',
                }}
              >
                {pill.label}
              </div>
            ))}
          </div>
        </div>

        {/* Interval Playhead Box */}
        <div
          style={{
            width: '100%',
            borderRadius: 28,
            backgroundColor: '#ffffff',
            border: '4.5px solid #0e1828',
            boxShadow: '0 10px 0 #0e1828',
            padding: '24px 32px 26px',
            display: 'flex',
            flexDirection: 'column',
            gap: 28,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              paddingRight: 8,
              fontFamily: FONTS.sans,
              fontSize: 24,
              fontWeight: 800,
              color: block.accentColor,
            }}
          >
            {block.counterPrefix} {activeStep}/{totalBars}
          </div>

          <div
            style={{
              position: 'relative',
              width: chartInnerW,
              height: 210,
              borderBottom: '4px solid #0e1828',
              display: 'flex',
              alignItems: 'flex-end',
              gap: 10,
              margin: '0 auto',
            }}
          >
            {block.bars.map((bar, idx) => {
              const threshold = (idx + 0.35) / totalBars;
              const lit = sweepProg >= threshold;
              const h = Math.round((bar.heightPct / 100) * 185);
              const fillColor = lit ? bar.color : '#dbe4ec';

              if (bar.shape === 'ramp') {
                return (
                  <div key={idx} style={{ flex: 1, height: h, display: 'flex', alignItems: 'flex-end' }}>
                    <svg width="100%" height={h} viewBox="0 0 100 100" preserveAspectRatio="none">
                      <polygon points="0,100 100,0 100,100" fill={fillColor} />
                    </svg>
                  </div>
                );
              }

              return (
                <div
                  key={idx}
                  style={{
                    flex: 1,
                    height: h,
                    borderRadius: '8px 8px 0 0',
                    backgroundColor: fillColor,
                  }}
                />
              );
            })}

            {/* Sweeping Playhead Needle */}
            <div
              style={{
                position: 'absolute',
                left: playheadX,
                top: -6,
                bottom: 0,
                width: 4,
                backgroundColor: '#0e1828',
                zIndex: 10,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: -12,
                  left: -10,
                  width: 24,
                  height: 24,
                  borderRadius: 99,
                  backgroundColor: '#22c55e',
                  border: '4px solid #0e1828',
                }}
              />
            </div>
          </div>
        </div>

        {/* Benchmark Proof Callout */}
        {showProof ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                backgroundColor: '#ffffff',
                border: '4px solid #0e1828',
                boxShadow: '0 6px 0 #0e1828',
                borderRadius: 18,
                padding: '14px 30px',
                textAlign: 'center',
                transform: `scale(${interpolate(proofPop, [0, 1], [0.8, 1])})`,
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 18,
                  fontWeight: 700,
                  color: '#64748b',
                }}
              >
                {block.proofHeader}
              </div>
              <div
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 38,
                  fontWeight: 800,
                  color: block.accentColor,
                }}
              >
                {block.proofMetric}
              </div>
            </div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 17, color: '#64748b' }}>
              {block.proofSource}
            </div>
          </div>
        ) : null}
      </div>

      <StickRunnerTrack shirtColor={shirtColor} slopeDeg={block.slopeDeg} />
    </>
  );
};

export const Sample4TemplateScene: React.FC<Sample4TemplateSceneProps> = ({
  spec,
  timing,
  durationInFrames,
  shirtColor = '#ef4444',
  block,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const outroSwitchFrame = Math.round(durationInFrames * 0.5);
  const showOutroSheet = block.kind === 'checklist-outro' && frame >= outroSwitchFrame;
  const sheetPop = spring({
    frame: Math.max(0, frame - outroSwitchFrame),
    fps,
    config: { damping: 13, stiffness: 220 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#f3f7fa', overflow: 'hidden' }}>
      {/* Clean Graph-Paper Blueprint Grid */}
      <AbsoluteFill
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(14, 24, 40, 0.055) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(14, 24, 40, 0.055) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
        }}
      />

      {block.kind === 'checklist-hook' ? (
        <>
          <div
            style={{
              position: 'absolute',
              top: 160,
              left: 72,
              right: 72,
              display: 'flex',
              flexDirection: 'column',
              gap: 28,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 23,
                  fontWeight: 800,
                  color: '#64748b',
                  letterSpacing: '0.08em',
                  marginBottom: 8,
                }}
              >
                {block.eyebrow}
              </div>
              <div
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 64,
                  fontWeight: 800,
                  color: '#0e1828',
                  lineHeight: 1.06,
                  letterSpacing: '-0.03em',
                }}
              >
                {block.title}{' '}
                <span style={{ color: block.highlightColor ?? '#ef4444' }}>
                  {block.highlightTitle}
                </span>
              </div>
            </div>

            <ChecklistCard items={block.items} />
          </div>

          <StickRunnerTrack shirtColor={shirtColor} />
        </>
      ) : block.kind === 'interval-sprint' ? (
        <IntervalSprintView
          block={block}
          durationInFrames={durationInFrames}
          shirtColor={shirtColor}
        />
      ) : !showOutroSheet ? (
        <>
          <div
            style={{
              position: 'absolute',
              top: 160,
              left: 72,
              right: 72,
              display: 'flex',
              flexDirection: 'column',
              gap: 28,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 23,
                  fontWeight: 800,
                  color: '#64748b',
                  letterSpacing: '0.08em',
                  marginBottom: 8,
                }}
              >
                {block.eyebrow}
              </div>
              <div
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 78,
                  fontWeight: 800,
                  color: '#0e1828',
                  lineHeight: 1.04,
                  letterSpacing: '-0.03em',
                }}
              >
                {block.title} <span style={{ color: '#ef4444' }}>{block.highlightTitle}</span>
              </div>
            </div>

            <ChecklistCard items={block.items} highlightIndex={block.highlightIndex} />
          </div>

          <StickRunnerTrack shirtColor={shirtColor} />
        </>
      ) : (
        <div
          style={{
            position: 'absolute',
            top: 220,
            left: 76,
            right: 76,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 32,
            transform: `scale(${interpolate(sheetPop, [0, 1], [0.88, 1])})`,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 96,
              fontWeight: 800,
              color: '#0e1828',
              letterSpacing: '-0.03em',
              lineHeight: 1,
            }}
          >
            {block.commentTop}
          </div>

          <div
            style={{
              backgroundColor: '#ef4444',
              border: '5px solid #0e1828',
              boxShadow: '8px 10px 0 #0e1828',
              borderRadius: 24,
              padding: '20px 58px',
              fontFamily: FONTS.sans,
              fontSize: 92,
              fontWeight: 800,
              color: '#ffffff',
              letterSpacing: '-0.02em',
              transform: 'rotate(-2deg)',
            }}
          >
            {block.commentKeyword}
          </div>

          <div
            style={{
              width: '100%',
              borderRadius: 28,
              backgroundColor: '#ffffff',
              border: '4.5px solid #0e1828',
              boxShadow: '0 10px 0 #0e1828',
              padding: '28px 30px',
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
              marginTop: 12,
            }}
          >
            <div style={{ fontFamily: FONTS.mono, fontSize: 18, fontWeight: 700, color: '#64748b' }}>
              {block.sheetHeader}
            </div>
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 40,
                fontWeight: 800,
                color: '#0e1828',
              }}
            >
              {block.sheetTitle}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {block.sheetRows.map((row) => (
                <div
                  key={row.day}
                  style={{ display: 'flex', alignItems: 'center', gap: 10 }}
                >
                  <div
                    style={{
                      width: 68,
                      fontFamily: FONTS.mono,
                      fontSize: 22,
                      fontWeight: 800,
                      color: '#475569',
                    }}
                  >
                    {row.day}
                  </div>
                  <div style={{ flex: 1, display: 'flex', gap: 10 }}>
                    {row.cells.map((cell, cIdx) => (
                      <div
                        key={cIdx}
                        style={{
                          flex: 1,
                          padding: '12px 10px',
                          borderRadius: 12,
                          backgroundColor: cell.color,
                          color: cell.textColor ?? '#ffffff',
                          fontFamily: FONTS.sans,
                          fontSize: 20,
                          fontWeight: 800,
                          textAlign: 'center',
                        }}
                      >
                        {cell.label}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <WordHighlightCaption
        spec={spec}
        timing={timing}
        durationInFrames={durationInFrames}
        activeColor="#0e1828"
        spokenColor="#334155"
        upcomingColor="#94a3b8"
        fontSize={44}
        bottomPx={116}
        chunkSize={5}
      />
    </AbsoluteFill>
  );
};
