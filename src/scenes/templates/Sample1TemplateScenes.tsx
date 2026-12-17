import React from 'react';
import { Check, Clock, Code2, ExternalLink, Server, Star, Zap } from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { AnimatedCursor, CursorWaypoint } from '../../components/AnimatedCursor';
import { AudioWaveform } from '../../components/AudioWaveform';
import { SceneProps, SceneShell } from '../../components/SceneShell';
import { HalftoneFlash } from '../../components/SceneTransition';
import { StampBadge } from '../../components/StampBadge';
import { Window3D } from '../../components/Window3D';
import { renderNamedLucideIcon } from '../../components/sample2/Sample2Icons';
import { Sample1Block } from '../../data/queueTypes';
import { FONTS } from '../../theme/fonts';

interface TemplateBlockSceneProps extends SceneProps {
  block: Sample1Block;
}

const ConverterView: React.FC<
  SceneProps & { block: Extract<Sample1Block, { kind: 'converter' }> }
> = ({ spec, durationInFrames, accentColor = '#ff4f28', block }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stampFrame = Math.round(durationInFrames * 0.65);
  const progress = interpolate(frame, [8, Math.round(durationInFrames * 0.58)], [0.1, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pct = Math.round(progress * 100);
  const dashOffset = -(frame * 4) % 40;

  const rightPop = spring({
    frame: Math.max(0, frame - Math.round(durationInFrames * 0.36)),
    fps,
    config: { damping: 12, stiffness: 200 },
  });

  return (
    <SceneShell
      spec={spec}
      durationInFrames={durationInFrames}
      accentColor={accentColor}
      shakeTriggerFrame={stampFrame}
    >
      <HalftoneFlash triggerFrame={stampFrame} dotColor={accentColor} />
      <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
        <Window3D
          title={block.windowTitle ?? 'stack-converter'}
          theme={spec.theme}
          statusText={`${pct}%`}
          statusColor={pct === 100 ? '#22c55e' : '#ff9f43'}
          width={890}
          tiltX={0}
          tiltY={0}
          tiltZ={0}
        >
          <div
            style={{
              padding: '48px 40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 20,
              backgroundColor: spec.theme === 'dark' ? '#121217' : '#ffffff',
            }}
          >
            <div
              style={{
                width: 280,
                height: 310,
                borderRadius: '140px 140px 24px 24px',
                border: '2px solid rgba(59, 130, 246, 0.5)',
                background:
                  'linear-gradient(180deg, rgba(37, 99, 235, 0.22) 0%, rgba(30, 64, 175, 0.72) 100%)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 14,
                padding: 18,
                textAlign: 'center',
              }}
            >
              {block.leftBadge ? (
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 18,
                    fontWeight: 700,
                    padding: '6px 14px',
                    borderRadius: 99,
                    backgroundColor: 'rgba(255,255,255,0.16)',
                    color: '#ffffff',
                  }}
                >
                  {block.leftBadge}
                </div>
              ) : null}
              <div
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 32,
                  fontWeight: 800,
                  color: '#ffffff',
                }}
              >
                {block.leftLabel}
              </div>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 22,
                  fontWeight: 700,
                  color: '#bfdbfe',
                }}
              >
                {block.leftSub}
              </div>
            </div>

            <div
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 16,
              }}
            >
              <svg width="160" height="24" viewBox="0 0 160 24">
                <line
                  x1="0"
                  y1="12"
                  x2="160"
                  y2="12"
                  stroke={accentColor}
                  strokeWidth="6"
                  strokeDasharray="16 10"
                  strokeDashoffset={dashOffset}
                  strokeLinecap="round"
                />
              </svg>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 99,
                  backgroundColor: 'rgba(255, 79, 40, 0.16)',
                  border: `2px solid ${accentColor}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Zap size={34} color={accentColor} fill={accentColor} />
              </div>
            </div>

            <div
              style={{
                width: 280,
                height: 310,
                borderRadius: '140px 140px 24px 24px',
                border: `2px solid ${accentColor}`,
                backgroundColor: '#101015',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 14,
                padding: 18,
                textAlign: 'center',
                transform: `scale(${interpolate(rightPop, [0, 1], [0.85, 1])})`,
              }}
            >
              <div
                style={{
                  width: 82,
                  height: 82,
                  borderRadius: 22,
                  backgroundColor: accentColor,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Server size={44} color="#ffffff" />
              </div>
              <div
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 32,
                  fontWeight: 800,
                  color: '#ffffff',
                }}
              >
                {block.rightLabel}
              </div>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 22,
                  fontWeight: 700,
                  color: '#86efac',
                }}
              >
                {block.rightSub}
              </div>
            </div>
          </div>
        </Window3D>

        <StampBadge
          label={block.stampLabel}
          triggerFrame={stampFrame}
          variant={block.stampVariant ?? 'green'}
          showCheck
          style={{ position: 'absolute', bottom: -34 }}
        />
      </div>
    </SceneShell>
  );
};

const StatGridView: React.FC<
  SceneProps & { block: Extract<Sample1Block, { kind: 'stat-grid' }> }
> = ({ spec, durationInFrames, accentColor = '#ff4f28', block }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isDark = spec.theme === 'dark';
  const stampFrame = Math.round(durationInFrames * 0.68);

  const heroPop = spring({ frame, fps, config: { damping: 14, stiffness: 210 } });

  return (
    <SceneShell
      spec={spec}
      durationInFrames={durationInFrames}
      accentColor={accentColor}
      shakeTriggerFrame={block.stampLabel ? stampFrame : undefined}
    >
      <div
        style={{
          position: 'relative',
          width: 890,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 30,
        }}
      >
        <div
          style={{
            width: '100%',
            borderRadius: 28,
            backgroundColor: isDark ? '#16161d' : '#ffffff',
            border: isDark ? '2px solid rgba(255,255,255,0.14)' : '4px solid #141418',
            boxShadow: isDark ? '0 24px 60px rgba(0,0,0,0.45)' : '10px 12px 0px #141418',
            padding: '32px 36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            transform: `scale(${interpolate(heroPop, [0, 1], [0.9, 1])})`,
          }}
        >
          <div>
            {block.headerTitle ? (
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 20,
                  fontWeight: 700,
                  color: accentColor,
                  marginBottom: 6,
                }}
              >
                {block.headerTitle}
              </div>
            ) : null}
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 34,
                fontWeight: 800,
                color: isDark ? '#ffffff' : '#141418',
              }}
            >
              {block.bigLabel}
            </div>
          </div>
          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 78,
              fontWeight: 800,
              color: accentColor,
              letterSpacing: '-0.03em',
            }}
          >
            {block.bigNumber}
          </div>
        </div>

        <div
          style={{
            width: '100%',
            display: 'grid',
            gridTemplateColumns: block.cards.length === 1 ? '1fr' : 'repeat(2, 1fr)',
            gap: 20,
          }}
        >
          {block.cards.map((card, idx) => {
            const cardPop = spring({
              frame: Math.max(0, frame - (8 + idx * 5)),
              fps,
              config: { damping: 14, stiffness: 230 },
            });
            return (
              <div
                key={`${card.title}-${idx}`}
                style={{
                  borderRadius: 22,
                  backgroundColor: isDark ? '#1a1a22' : '#ffffff',
                  border: isDark ? '1.5px solid rgba(255,255,255,0.12)' : '3px solid #141418',
                  boxShadow: isDark ? 'none' : '6px 8px 0px #141418',
                  padding: '24px 26px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                  transform: `scale(${cardPop})`,
                }}
              >
                {card.badge ? (
                  <span
                    style={{
                      alignSelf: 'flex-start',
                      backgroundColor: isDark ? 'rgba(255,79,40,0.18)' : '#fef3c7',
                      color: isDark ? '#ff8a6d' : '#92400e',
                      padding: '4px 12px',
                      borderRadius: 99,
                      fontFamily: FONTS.mono,
                      fontSize: 16,
                      fontWeight: 700,
                    }}
                  >
                    {card.badge}
                  </span>
                ) : null}
                <div
                  style={{
                    fontFamily: FONTS.sans,
                    fontSize: 30,
                    fontWeight: 800,
                    color: isDark ? '#ffffff' : '#141418',
                  }}
                >
                  {card.title}
                </div>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 19,
                    color: isDark ? '#a1a1aa' : '#52525b',
                  }}
                >
                  {card.subtitle}
                </div>
              </div>
            );
          })}
        </div>

        {block.stampLabel ? (
          <StampBadge
            label={block.stampLabel}
            triggerFrame={stampFrame}
            variant={block.stampVariant ?? 'red'}
            style={{ position: 'absolute', bottom: -44 }}
          />
        ) : null}
      </div>
    </SceneShell>
  );
};

const CodeCardView: React.FC<
  SceneProps & { block: Extract<Sample1Block, { kind: 'code-card' }> }
> = ({ spec, durationInFrames, accentColor = '#ff4f28', block }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <SceneShell spec={spec} durationInFrames={durationInFrames} accentColor={accentColor}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26 }}>
        <Window3D
          title={block.windowTitle}
          theme={spec.theme}
          statusText={block.statusText ?? 'READY'}
          statusColor={block.statusColor ?? '#22c55e'}
          width={890}
          tiltX={0}
          tiltY={0}
          tiltZ={0}
        >
          <div
            style={{
              backgroundColor: '#121218',
              padding: '32px 34px',
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
            }}
          >
            {block.lines.map((line, idx) => {
              const show = spring({
                frame: Math.max(0, frame - idx * 6),
                fps,
                config: { damping: 16, stiffness: 220 },
              });
              const isCmd = line.trimStart().startsWith('$') || line.trimStart().startsWith('docker');
              const isComment = line.trimStart().startsWith('#');
              return (
                <div
                  key={`${idx}-${line}`}
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 25,
                    fontWeight: 600,
                    color: isComment ? '#71717a' : isCmd ? '#86efac' : '#f5f4f0',
                    backgroundColor: isCmd ? 'rgba(34,197,94,0.08)' : 'transparent',
                    padding: isCmd ? '10px 14px' : '2px 4px',
                    borderRadius: 10,
                    opacity: show,
                    transform: `translateY(${interpolate(show, [0, 1], [12, 0])}px)`,
                  }}
                >
                  {line}
                </div>
              );
            })}

            {block.tags && block.tags.length > 0 ? (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 14 }}>
                {block.tags.map((tag) => (
                  <div
                    key={tag}
                    style={{
                      padding: '8px 18px',
                      borderRadius: 99,
                      backgroundColor: 'rgba(255,79,40,0.16)',
                      border: `1.5px solid ${accentColor}`,
                      color: '#ffd4c4',
                      fontFamily: FONTS.mono,
                      fontSize: 19,
                      fontWeight: 700,
                    }}
                  >
                    {tag}
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </Window3D>

        {block.footerBadge ? (
          <div
            style={{
              padding: '12px 26px',
              borderRadius: 999,
              backgroundColor: '#16a34a',
              color: '#ffffff',
              fontFamily: FONTS.sans,
              fontSize: 26,
              fontWeight: 800,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <Check size={24} strokeWidth={3} />
            {block.footerBadge}
          </div>
        ) : null}
      </div>
    </SceneShell>
  );
};

const NodeDiagramView: React.FC<
  SceneProps & { block: Extract<Sample1Block, { kind: 'node-diagram' }> }
> = ({ spec, durationInFrames, accentColor = '#ff4f28', block }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isDark = spec.theme === 'dark';

  return (
    <SceneShell spec={spec} durationInFrames={durationInFrames} accentColor={accentColor}>
      <div
        style={{
          width: 890,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 32,
        }}
      >
        {block.topPrompt ? <AudioWaveform promptLabel={block.topPrompt} width={880} /> : null}

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            gap: 12,
          }}
        >
          {block.nodes.map((node, idx) => {
            const pop = spring({
              frame: Math.max(0, frame - idx * 8),
              fps,
              config: { damping: 14, stiffness: 220 },
            });
            const color = node.color ?? accentColor;
            const iconNode =
              renderNamedLucideIcon(node.icon, 38, color, 2.4) ?? (
                <Zap size={38} color={color} />
              );

            return (
              <React.Fragment key={`${node.label}-${idx}`}>
                <div
                  style={{
                    flex: 1,
                    padding: '24px 16px',
                    borderRadius: 22,
                    backgroundColor: isDark ? '#181820' : '#ffffff',
                    border: `3px solid ${isDark ? color : '#141418'}`,
                    boxShadow: isDark ? 'none' : '7px 9px 0px #141418',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    gap: 10,
                    transform: `scale(${pop})`,
                  }}
                >
                  {iconNode}
                  <div
                    style={{
                      fontFamily: FONTS.sans,
                      fontSize: 24,
                      fontWeight: 800,
                      color: isDark ? '#ffffff' : '#141418',
                    }}
                  >
                    {node.label}
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 17,
                      color: isDark ? '#a1a1aa' : '#52525b',
                    }}
                  >
                    {node.sub}
                  </div>
                </div>
                {idx < block.nodes.length - 1 ? (
                  <div
                    style={{
                      width: 34,
                      height: 4,
                      backgroundColor: accentColor,
                      borderRadius: 99,
                    }}
                  />
                ) : null}
              </React.Fragment>
            );
          })}
        </div>

        {block.tokens && block.tokens.length > 0 ? (
          <Window3D
            title={block.windowTitle ?? 'pipeline-events'}
            theme={spec.theme}
            statusText={block.statusBadge ?? 'ACTIVE'}
            statusColor="#22c55e"
            width={880}
            tiltX={0}
            tiltY={0}
            tiltZ={0}
          >
            <div style={{ padding: '26px 30px', display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              {block.tokens.map((tok, idx) => {
                const active = frame >= 8 + idx * 7;
                return (
                  <div
                    key={`${tok.label}-${idx}`}
                    style={{
                      padding: '10px 18px',
                      borderRadius: 14,
                      backgroundColor: active ? '#16a34a' : '#1e1e26',
                      border: `2px solid ${active ? '#86efac' : 'rgba(255,255,255,0.12)'}`,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 4,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONTS.sans,
                        fontSize: 23,
                        fontWeight: 800,
                        color: '#ffffff',
                      }}
                    >
                      {tok.label}
                    </span>
                    {tok.time ? (
                      <span
                        style={{
                          fontFamily: FONTS.mono,
                          fontSize: 15,
                          color: '#d4d4d8',
                        }}
                      >
                        {tok.time}
                      </span>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </Window3D>
        ) : null}
      </div>
    </SceneShell>
  );
};

const ClockRevealView: React.FC<
  SceneProps & { block: Extract<Sample1Block, { kind: 'clock-reveal' }> }
> = ({ spec, durationInFrames, accentColor = '#ff4f28', block }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stampFrame = Math.round(durationInFrames * 0.64);

  const rightPop = spring({
    frame: Math.max(0, frame - Math.round(durationInFrames * 0.36)),
    fps,
    config: { damping: 12, stiffness: 220 },
  });

  return (
    <SceneShell
      spec={spec}
      durationInFrames={durationInFrames}
      accentColor={accentColor}
      shakeTriggerFrame={block.stampLabel ? stampFrame : undefined}
    >
      <div
        style={{
          position: 'relative',
          width: 890,
          display: 'flex',
          alignItems: 'stretch',
          justifyContent: 'space-between',
          gap: 28,
        }}
      >
        <div
          style={{
            flex: 1,
            borderRadius: 28,
            backgroundColor: '#1f1416',
            border: '3px solid #ef4444',
            padding: '42px 28px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: 16,
          }}
        >
          <Clock size={54} color="#f87171" />
          <div style={{ fontFamily: FONTS.mono, fontSize: 22, color: '#fca5a5' }}>
            {block.leftTitle}
          </div>
          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 64,
              fontWeight: 800,
              color: '#ffffff',
            }}
          >
            {block.leftStat}
          </div>
          {block.leftSub ? (
            <div style={{ fontFamily: FONTS.sans, fontSize: 22, color: '#d4d4d8' }}>
              {block.leftSub}
            </div>
          ) : null}
        </div>

        <div
          style={{
            flex: 1,
            borderRadius: 28,
            backgroundColor: '#0f2217',
            border: '3px solid #22c55e',
            padding: '42px 28px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: 16,
            transform: `scale(${interpolate(rightPop, [0, 1], [0.85, 1])})`,
          }}
        >
          <Zap size={54} color="#4ade80" fill="#22c55e" />
          <div style={{ fontFamily: FONTS.mono, fontSize: 22, color: '#86efac' }}>
            {block.rightTitle}
          </div>
          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 64,
              fontWeight: 800,
              color: '#ffffff',
            }}
          >
            {block.rightStat}
          </div>
          {block.rightSub ? (
            <div style={{ fontFamily: FONTS.sans, fontSize: 22, color: '#d4d4d8' }}>
              {block.rightSub}
            </div>
          ) : null}
        </div>

        {block.stampLabel ? (
          <StampBadge
            label={block.stampLabel}
            triggerFrame={stampFrame}
            variant={block.stampVariant ?? 'green'}
            showCheck
            style={{ position: 'absolute', bottom: -36, left: '50%', marginLeft: -180 }}
          />
        ) : null}
      </div>
    </SceneShell>
  );
};

const CostFlipView: React.FC<
  SceneProps & { block: Extract<Sample1Block, { kind: 'cost-flip' }> }
> = ({ spec, durationInFrames, accentColor = '#ff4f28', block }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const switchFrame = Math.round(durationInFrames * 0.48);
  const stampFrame = Math.round(durationInFrames * 0.72);
  const isZeroReveal = frame >= switchFrame;

  const billCount = Math.round(
    interpolate(frame, [6, Math.round(switchFrame * 0.65)], [0, block.paidAmount], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  const flipPop = spring({
    frame: Math.max(0, frame - switchFrame),
    fps,
    config: { damping: 13, stiffness: 210 },
  });

  return (
    <SceneShell
      spec={spec}
      durationInFrames={durationInFrames}
      accentColor={accentColor}
      themeOverride={isZeroReveal ? 'dark' : 'cream'}
      shakeTriggerFrame={isZeroReveal ? stampFrame : switchFrame}
    >
      {!isZeroReveal ? (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30 }}>
          <div
            style={{
              width: 740,
              borderRadius: 28,
              backgroundColor: '#ffffff',
              border: '4px solid #141418',
              boxShadow: '12px 14px 0px #141418',
              padding: '38px 44px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 14,
            }}
          >
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 21,
                fontWeight: 700,
                color: '#71717a',
                letterSpacing: '0.08em',
              }}
            >
              {block.paidHeader}
            </div>
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 120,
                fontWeight: 800,
                color: '#dc2626',
                lineHeight: 1,
                letterSpacing: '-0.04em',
              }}
            >
              ${billCount}
            </div>
            <div style={{ fontFamily: FONTS.sans, fontSize: 28, fontWeight: 700, color: '#52525b' }}>
              {block.paidUnit ?? '/ month'}
            </div>
            {block.paidRows && block.paidRows.length > 0 ? (
              <div
                style={{
                  width: '100%',
                  marginTop: 12,
                  borderTop: '2px solid #e4e4e7',
                  paddingTop: 16,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                {block.paidRows.map((row) => (
                  <div
                    key={row}
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 20,
                      color: '#52525b',
                      textAlign: 'center',
                    }}
                  >
                    {row}
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      ) : (
        <div
          style={{
            position: 'relative',
            width: 820,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 28,
            transform: `scale(${interpolate(flipPop, [0, 1], [0.85, 1])})`,
          }}
        >
          <div
            style={{
              width: '100%',
              borderRadius: 30,
              backgroundColor: '#0f2217',
              border: '3px solid #22c55e',
              padding: '38px 44px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 132,
                fontWeight: 800,
                color: '#4ade80',
                lineHeight: 1,
              }}
            >
              $0
            </div>
            <div style={{ fontFamily: FONTS.sans, fontSize: 32, fontWeight: 700, color: '#ffffff' }}>
              {block.zeroLabel ?? 'Self-hosted with zero limits'}
            </div>
          </div>

          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 14 }}>
            {block.perks.map((perk) => (
              <div
                key={perk}
                style={{
                  borderRadius: 18,
                  backgroundColor: '#181820',
                  border: '2px solid rgba(255,255,255,0.14)',
                  padding: '18px 26px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 99,
                    backgroundColor: '#16a34a',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Check size={22} color="#ffffff" strokeWidth={3} />
                </div>
                <span
                  style={{
                    fontFamily: FONTS.sans,
                    fontSize: 28,
                    fontWeight: 700,
                    color: '#ffffff',
                  }}
                >
                  {perk}
                </span>
              </div>
            ))}
          </div>

          <StampBadge
            label={block.stampLabel ?? 'OWNED 100%'}
            triggerFrame={stampFrame}
            variant="green"
            showCheck
            style={{ position: 'absolute', bottom: -84 }}
          />
        </div>
      )}
    </SceneShell>
  );
};

const TwoCommandsView: React.FC<
  SceneProps & { block: Extract<Sample1Block, { kind: 'two-commands' }> }
> = ({ spec, durationInFrames, accentColor = '#ff4f28', block }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const press1Frame = Math.round(durationInFrames * 0.22);
  const press2Frame = Math.round(durationInFrames * 0.54);

  const getKeyPressOffset = (trigger: number): number => {
    if (frame < trigger || frame > trigger + 14) return 0;
    const local = frame - trigger;
    return interpolate(local, [0, 4, 14], [0, 10, 0]);
  };

  const enter1 = spring({ frame, fps, config: { damping: 14, stiffness: 220 } });
  const enter2 = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14, stiffness: 220 },
  });

  const dy1 = getKeyPressOffset(press1Frame);
  const dy2 = getKeyPressOffset(press2Frame);

  return (
    <SceneShell spec={spec} durationInFrames={durationInFrames} accentColor={accentColor}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 32,
          width: '100%',
        }}
      >
        {[
          { num: 1, cmd: block.step1Command, dy: dy1, enter: enter1, bg: '#ffd4c4' },
          { num: 2, cmd: block.step2Command, dy: dy2, enter: enter2, bg: '#dcfce7' },
        ].map((step) => (
          <div
            key={step.num}
            style={{
              width: 820,
              padding: '32px 36px',
              borderRadius: 26,
              backgroundColor: step.bg,
              border: '4px solid #141418',
              boxShadow: `0px ${12 - step.dy}px 0px #141418`,
              display: 'flex',
              alignItems: 'center',
              gap: 18,
              transform: `translateY(${step.dy}px) scale(${step.enter})`,
            }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 14,
                backgroundColor: '#141418',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: FONTS.sans,
                fontSize: 28,
                fontWeight: 800,
                flexShrink: 0,
              }}
            >
              {step.num}
            </div>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 29,
                fontWeight: 700,
                color: '#141418',
                wordBreak: 'break-word',
              }}
            >
              {step.cmd}
            </div>
          </div>
        ))}

        {block.footerText ? (
          <div
            style={{
              padding: '12px 26px',
              borderRadius: 999,
              backgroundColor: '#141418',
              color: '#ffffff',
              fontFamily: FONTS.mono,
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            {block.footerText}
          </div>
        ) : null}
      </div>
    </SceneShell>
  );
};

const GithubOutroView: React.FC<
  SceneProps & { block: Extract<Sample1Block, { kind: 'github-outro' }> }
> = ({ spec, durationInFrames, accentColor = '#ff4f28', block }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const starClickFrame = Math.round(durationInFrames * 0.44);
  const isStarred = frame >= starClickFrame;

  const plusStarPop = spring({
    frame: Math.max(0, frame - starClickFrame),
    fps,
    config: { damping: 12, stiffness: 280 },
  });

  const cursorWaypoints: CursorWaypoint[] = [
    { frame: 4, x: 480, y: 330 },
    { frame: starClickFrame - 6, x: 775, y: 145 },
    { frame: starClickFrame, x: 775, y: 145, click: true },
    { frame: durationInFrames - 6, x: 785, y: 158 },
  ];

  return (
    <SceneShell spec={spec} durationInFrames={durationInFrames} accentColor={accentColor} glowOpacity={0.3}>
      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 36,
          width: 890,
        }}
      >
        <Window3D
          title={block.ctaUrl}
          theme="dark"
          statusText="Open Source"
          statusColor="#22c55e"
          width={890}
          tiltX={0}
          tiltY={0}
          tiltZ={0}
        >
          <div style={{ padding: '34px 38px', display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                <div
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: 18,
                    backgroundColor: '#1b1b24',
                    border: `2px solid ${accentColor}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Code2 size={38} color={accentColor} />
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: FONTS.sans,
                      fontSize: 33,
                      fontWeight: 800,
                      color: '#ffffff',
                    }}
                  >
                    {block.repoFullName}
                  </div>
                  <div style={{ fontFamily: FONTS.mono, fontSize: 19, color: '#a1a1aa' }}>
                    {block.repoDesc}
                  </div>
                </div>
              </div>

              <div style={{ position: 'relative' }}>
                {isStarred ? (
                  <div
                    style={{
                      position: 'absolute',
                      top: -28,
                      right: 0,
                      backgroundColor: '#facc15',
                      color: '#141418',
                      padding: '4px 12px',
                      borderRadius: 99,
                      fontFamily: FONTS.mono,
                      fontSize: 16,
                      fontWeight: 800,
                      transform: `scale(${interpolate(plusStarPop, [0, 1], [0.6, 1])})`,
                    }}
                  >
                    +1 STAR
                  </div>
                ) : null}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '12px 22px',
                    borderRadius: 14,
                    backgroundColor: isStarred ? '#facc15' : '#27272a',
                    color: isStarred ? '#141418' : '#ffffff',
                    fontFamily: FONTS.sans,
                    fontSize: 22,
                    fontWeight: 800,
                  }}
                >
                  <Star
                    size={22}
                    color={isStarred ? '#141418' : '#facc15'}
                    fill={isStarred ? '#141418' : 'none'}
                  />
                  {isStarred ? block.starsAfter : block.starsBefore}
                </div>
              </div>
            </div>
          </div>
        </Window3D>

        <div
          style={{
            width: 890,
            padding: '24px 34px',
            borderRadius: 24,
            backgroundColor: accentColor,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 25,
              fontWeight: 700,
              color: '#ffffff',
            }}
          >
            {block.ctaUrl}
          </span>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '10px 20px',
              borderRadius: 12,
              backgroundColor: '#141418',
              color: '#ffffff',
              fontFamily: FONTS.sans,
              fontSize: 22,
              fontWeight: 800,
            }}
          >
            {block.ctaLabel ?? 'Star & Clone'}
            <ExternalLink size={20} />
          </span>
        </div>

        <AnimatedCursor waypoints={cursorWaypoints} size={46} />
      </div>
    </SceneShell>
  );
};

export const Sample1TemplateScene: React.FC<TemplateBlockSceneProps> = (props) => {
  const { block } = props;
  switch (block.kind) {
    case 'converter':
      return <ConverterView {...props} block={block} />;
    case 'stat-grid':
      return <StatGridView {...props} block={block} />;
    case 'code-card':
      return <CodeCardView {...props} block={block} />;
    case 'node-diagram':
      return <NodeDiagramView {...props} block={block} />;
    case 'clock-reveal':
      return <ClockRevealView {...props} block={block} />;
    case 'cost-flip':
      return <CostFlipView {...props} block={block} />;
    case 'two-commands':
      return <TwoCommandsView {...props} block={block} />;
    case 'github-outro':
      return <GithubOutroView {...props} block={block} />;
  }
};
