import React from 'react';
import { Check } from 'lucide-react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneProps } from '../../components/SceneShell';
import { WordHighlightCaption } from '../../components/WordHighlightCaption';
import { renderNamedLucideIcon } from '../../components/sample2/Sample2Icons';
import { Sample3Block } from '../../data/queueTypes';
import { FONTS } from '../../theme/fonts';

export interface Sample3TemplateSceneProps extends SceneProps {
  badgeTag: string;
  brandTitle: string;
  hudAccent?: string;
  block: Sample3Block;
}

const DEFAULT_WAYPOINTS: Array<[number, number]> = [
  [40, 220],
  [210, 175],
  [335, 250],
  [495, 130],
  [650, 185],
  [820, 95],
];

const HeroRouteView: React.FC<{
  block: Extract<Sample3Block, { kind: 'hero-route' }>;
  durationInFrames: number;
  hudAccent: string;
}> = ({ block, durationInFrames, hudAccent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerPop = spring({ frame, fps, config: { damping: 14, stiffness: 210 } });
  const traceProg = interpolate(frame, [6, Math.round(durationInFrames * 0.65)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cardPop = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 15, stiffness: 190 },
  });

  const pts = block.waypoints && block.waypoints.length >= 2 ? block.waypoints : DEFAULT_WAYPOINTS;
  const polyPoints = pts.map(([x, y]) => `${x},${y}`).join(' ');
  const activeCount = Math.max(1, Math.ceil(traceProg * pts.length));
  const headPt = pts[Math.min(pts.length - 1, activeCount - 1)];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 38, width: '100%' }}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          opacity: interpolate(headerPop, [0, 0.35], [0, 1], { extrapolateRight: 'clamp' }),
          transform: `translateY(${interpolate(headerPop, [0, 1], [26, 0])}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 112,
            fontWeight: 800,
            color: hudAccent,
            lineHeight: 0.96,
            letterSpacing: '-0.04em',
          }}
        >
          {block.eyebrow}
        </div>
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 68,
            fontWeight: 800,
            color: '#ffffff',
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
          }}
        >
          {block.title}
        </div>
      </div>

      {/* Tactical Vector Topology SVG */}
      <div style={{ width: '100%', height: 320, position: 'relative' }}>
        <svg width="880" height="310" viewBox="0 0 880 310" fill="none">
          <circle
            cx="440"
            cy="160"
            r="140"
            stroke="rgba(184, 255, 40, 0.14)"
            strokeWidth="2"
            strokeDasharray="8 8"
          />
          <circle
            cx="440"
            cy="160"
            r="88"
            stroke="rgba(184, 255, 40, 0.1)"
            strokeWidth="2"
          />
          <polyline
            points={polyPoints}
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points={pts
              .slice(0, activeCount)
              .map(([x, y]) => `${x},${y}`)
              .join(' ')}
            stroke={hudAccent}
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {pts.map(([x, y], idx) => (
            <circle
              key={idx}
              cx={x}
              cy={y}
              r={idx < activeCount ? 10 : 6}
              fill={idx < activeCount ? hudAccent : '#334139'}
              stroke="#080c0a"
              strokeWidth="4"
            />
          ))}
          <circle cx={headPt[0]} cy={headPt[1]} r="20" fill="rgba(184, 255, 40, 0.25)" />
        </svg>
      </div>

      {/* Rounded HUD Callout Box */}
      <div
        style={{
          width: '100%',
          borderRadius: 26,
          backgroundColor: 'rgba(18, 26, 21, 0.88)',
          border: '2px solid rgba(255, 255, 255, 0.32)',
          padding: '30px 36px',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          transform: `scale(${interpolate(cardPop, [0, 1], [0.9, 1])})`,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 64,
            fontWeight: 800,
            color: hudAccent,
            letterSpacing: '-0.03em',
          }}
        >
          {block.calloutTitle}
        </div>
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 23,
            fontWeight: 600,
            color: '#d4d4d8',
            letterSpacing: '0.04em',
          }}
        >
          {block.calloutSub}
        </div>
      </div>
    </div>
  );
};

const MeterSegmentsView: React.FC<{
  block: Extract<Sample3Block, { kind: 'meter-segments' }>;
  durationInFrames: number;
  hudAccent: string;
}> = ({ block, durationInFrames, hudAccent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fillPct = interpolate(frame, [8, Math.round(durationInFrames * 0.66)], [0.05, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const metricPop = spring({
    frame: Math.max(0, frame - Math.round(durationInFrames * 0.4)),
    fps,
    config: { damping: 14, stiffness: 220 },
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 46, width: '100%' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 64,
            fontWeight: 800,
            color: '#ffffff',
            lineHeight: 1.08,
            letterSpacing: '-0.03em',
          }}
        >
          {block.title}
        </div>
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 24,
            color: '#a1a1aa',
            letterSpacing: '0.06em',
          }}
        >
          {block.eyebrow}
        </div>
      </div>

      {/* Segmented Meter */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 18 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: FONTS.mono,
            fontSize: 23,
            fontWeight: 700,
          }}
        >
          <span style={{ color: '#a1a1aa' }}>{block.minLabel}</span>
          <span style={{ color: hudAccent }}>{block.maxLabel}</span>
        </div>

        <div
          style={{
            position: 'relative',
            width: '100%',
            height: 62,
            borderRadius: 12,
            backgroundColor: 'rgba(255,255,255,0.06)',
            border: '2px solid rgba(255,255,255,0.28)',
            overflow: 'hidden',
            display: 'flex',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              width: `${Math.round(fillPct * 100)}%`,
              backgroundColor: hudAccent,
            }}
          />
          {block.segments.map((seg, idx) => (
            <div
              key={seg}
              style={{
                flex: 1,
                zIndex: 2,
                borderLeft: idx === 0 ? 'none' : '2px solid #080c0a',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: FONTS.mono,
                fontSize: 20,
                fontWeight: 800,
                color: (idx + 0.5) / block.segments.length <= fillPct ? '#080c0a' : '#d4d4d8',
              }}
            >
              {seg}
            </div>
          ))}
        </div>
      </div>

      {/* Big Summary Stat */}
      <div
        style={{
          marginTop: 26,
          fontFamily: FONTS.sans,
          fontSize: 68,
          fontWeight: 800,
          letterSpacing: '-0.03em',
          transform: `scale(${interpolate(metricPop, [0, 1], [0.88, 1])})`,
          transformOrigin: 'left center',
        }}
      >
        <span style={{ color: '#ffffff' }}>{block.metricPrefix} </span>
        <span style={{ color: hudAccent }}>{block.metricHighlight}</span>
      </div>
    </div>
  );
};

const NodeTraceView: React.FC<{
  block: Extract<Sample3Block, { kind: 'node-trace' }>;
  durationInFrames: number;
  hudAccent: string;
}> = ({ block, durationInFrames, hudAccent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = interpolate(frame, [4, Math.round(durationInFrames * 0.55)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const count = block.nodes.length;
  const pts: Array<[number, number]> = block.nodes.map((_, i) => [
    Math.round(70 + (i * 740) / Math.max(1, count - 1)),
    i % 2 === 0 ? 110 : 210,
  ]);
  const activeCount = Math.max(1, Math.ceil(progress * count));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 38, width: '100%' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 64,
            fontWeight: 800,
            color: '#ffffff',
            letterSpacing: '-0.03em',
          }}
        >
          {block.title}
        </div>
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 44,
            fontWeight: 800,
            color: hudAccent,
            letterSpacing: '-0.02em',
          }}
        >
          {block.subTitle}
        </div>
      </div>

      <svg width="880" height="300" viewBox="0 0 880 300" fill="none">
        <polyline
          points={pts.map(([x, y]) => `${x},${y}`).join(' ')}
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <polyline
          points={pts
            .slice(0, activeCount)
            .map(([x, y]) => `${x},${y}`)
            .join(' ')}
          stroke={hudAccent}
          strokeWidth="7"
          strokeLinejoin="round"
        />
        {pts.map(([x, y], idx) => {
          const active = idx < activeCount;
          return (
            <g key={idx}>
              <circle
                cx={x}
                cy={y}
                r={active ? 14 : 9}
                fill={active ? hudAccent : '#27302a'}
                stroke="#080c0a"
                strokeWidth="4"
              />
              <text
                x={x}
                y={y + (idx % 2 === 0 ? -28 : 42)}
                textAnchor="middle"
                fill={active ? '#ffffff' : '#71717a'}
                fontSize="24"
                fontWeight="800"
                fontFamily={FONTS.mono}
              >
                {block.nodes[idx]}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Checkmark Row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 18 }}>
        {block.nodes.map((node, idx) => {
          const checkStart = Math.round(durationInFrames * 0.48) + idx * 4;
          const active = frame >= checkStart;
          const pop = spring({
            frame: Math.max(0, frame - checkStart),
            fps,
            config: { damping: 13, stiffness: 260 },
          });
          return (
            <div
              key={node}
              style={{
                flex: 1,
                height: 112,
                borderRadius: 20,
                backgroundColor: active ? 'rgba(184, 255, 40, 0.14)' : 'rgba(255,255,255,0.04)',
                border: `2.5px solid ${active ? hudAccent : 'rgba(255,255,255,0.18)'}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${active ? interpolate(pop, [0, 1], [0.8, 1]) : 1})`,
              }}
            >
              <Check size={48} color={active ? hudAccent : '#52525b'} strokeWidth={3.2} />
            </div>
          );
        })}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 34,
            fontWeight: 800,
            color: '#ffffff',
          }}
        >
          {block.ruleTitle}
        </div>
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 23,
            fontWeight: 700,
            color: hudAccent,
          }}
        >
          {block.ruleSub}
        </div>
      </div>
    </div>
  );
};

const RadarCardView: React.FC<{
  block: Extract<Sample3Block, { kind: 'radar-card' }>;
  hudAccent: string;
}> = ({ block, hudAccent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 15, stiffness: 210 } });
  const ringPulse = interpolate(Math.sin(frame * 0.18), [-1, 1], [0.85, 1.25]);

  return (
    <div
      style={{
        width: '100%',
        borderRadius: 28,
        backgroundColor: 'rgba(16, 23, 19, 0.9)',
        border: '2px solid rgba(255, 255, 255, 0.28)',
        padding: '44px 40px',
        display: 'flex',
        flexDirection: 'column',
        gap: 28,
        transform: `scale(${interpolate(pop, [0, 1], [0.92, 1])})`,
      }}
    >
      <div
        style={{
          fontFamily: FONTS.mono,
          fontSize: 24,
          color: '#a1a1aa',
          letterSpacing: '0.06em',
        }}
      >
        {block.eyebrow}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 64,
            fontWeight: 800,
            color: '#ffffff',
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
          }}
        >
          {block.title}
        </div>
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 52,
            fontWeight: 800,
            color: hudAccent,
            lineHeight: 1.08,
            letterSpacing: '-0.03em',
          }}
        >
          {block.accentTitle}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {block.descLines.map((line) => (
          <div
            key={line}
            style={{
              fontFamily: FONTS.mono,
              fontSize: 25,
              fontWeight: 600,
              color: '#e4e4e7',
            }}
          >
            {line}
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 22, marginTop: 14 }}>
        <div
          style={{
            width: 84,
            height: 84,
            borderRadius: 99,
            border: `2px solid ${hudAccent}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${ringPulse})`,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 99,
              border: `2px solid ${hudAccent}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                width: 18,
                height: 18,
                borderRadius: 99,
                backgroundColor: hudAccent,
              }}
            />
          </div>
        </div>
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 26,
            fontWeight: 700,
            color: '#ffffff',
          }}
        >
          {block.pulseLabel}
        </div>
      </div>
    </div>
  );
};

const SplitLoadoutView: React.FC<{
  block: Extract<Sample3Block, { kind: 'split-loadout' }>;
  hudAccent: string;
}> = ({ block, hudAccent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const leftPop = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 14, stiffness: 210 } });
  const rightPop = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: { damping: 14, stiffness: 210 },
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 40, width: '100%' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 23, color: '#a1a1aa' }}>{block.eyebrow}</div>
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 64,
            fontWeight: 800,
            color: '#ffffff',
            lineHeight: 1.05,
          }}
        >
          {block.title}
        </div>
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 58,
            fontWeight: 800,
            color: hudAccent,
            lineHeight: 1.05,
          }}
        >
          {block.accentTitle}
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'stretch',
          width: '100%',
          marginTop: 12,
        }}
      >
        <div
          style={{
            flex: 1,
            paddingRight: 28,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 24,
            transform: `scale(${leftPop})`,
          }}
        >
          <div
            style={{
              width: 170,
              height: 170,
              borderRadius: 34,
              border: `3px solid ${hudAccent}`,
              backgroundColor: 'rgba(184, 255, 40, 0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {renderNamedLucideIcon(block.leftIcon, 82, hudAccent, 2.2) ?? (
              <Check size={82} color={hudAccent} />
            )}
          </div>
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 28,
              fontWeight: 800,
              color: '#ffffff',
              textAlign: 'center',
            }}
          >
            {block.leftLabel}
          </div>
        </div>

        <div
          style={{
            width: 0,
            borderLeft: '2px dashed rgba(255, 255, 255, 0.35)',
          }}
        />

        <div
          style={{
            flex: 1,
            paddingLeft: 28,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 24,
            transform: `scale(${rightPop})`,
          }}
        >
          <div
            style={{
              width: 170,
              height: 170,
              borderRadius: 34,
              border: '3px solid #ffffff',
              backgroundColor: 'rgba(255, 255, 255, 0.06)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {renderNamedLucideIcon(block.rightIcon, 82, '#ffffff', 2.2) ?? (
              <Check size={82} color="#ffffff" />
            )}
          </div>
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 28,
              fontWeight: 800,
              color: hudAccent,
              textAlign: 'center',
            }}
          >
            {block.rightLabel}
          </div>
        </div>
      </div>

      <div
        style={{
          borderTop: '1.5px solid rgba(255,255,255,0.2)',
          paddingTop: 18,
          fontFamily: FONTS.mono,
          fontSize: 23,
          color: '#a1a1aa',
        }}
      >
        {block.footerLine}
      </div>
    </div>
  );
};

const CtaOutroView: React.FC<{
  block: Extract<Sample3Block, { kind: 'cta-outro' }>;
  hudAccent: string;
}> = ({ block, hudAccent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 200 } });

  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: 32,
        transform: `scale(${interpolate(pop, [0, 1], [0.92, 1])})`,
      }}
    >
      <div
        style={{
          width: '100%',
          borderRadius: 26,
          backgroundColor: 'rgba(18, 26, 21, 0.9)',
          border: '2px solid rgba(255, 255, 255, 0.28)',
          padding: '44px 40px',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 68,
            fontWeight: 800,
            color: '#ffffff',
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
          }}
        >
          {block.questionTop}
        </div>
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 68,
            fontWeight: 800,
            color: hudAccent,
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
          }}
        >
          {block.questionHighlight}
        </div>
      </div>

      <div
        style={{
          width: '100%',
          borderRadius: 24,
          backgroundColor: 'rgba(18, 26, 21, 0.85)',
          border: '2px solid rgba(255, 255, 255, 0.25)',
          padding: '28px 34px',
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              border: `2.5px solid ${hudAccent}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            {renderNamedLucideIcon(block.row1Icon, 36, hudAccent, 2.4) ?? (
              <Check size={36} color={hudAccent} />
            )}
          </div>
          <div>
            <div style={{ fontFamily: FONTS.sans, fontSize: 32, fontWeight: 800, color: '#ffffff' }}>
              {block.row1Title}
            </div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 24, fontWeight: 800, color: hudAccent }}>
              {block.row1Highlight}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              border: '2px solid rgba(255,255,255,0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            {renderNamedLucideIcon(block.row2Icon, 36, '#ffffff', 2.4) ?? (
              <Check size={36} color="#ffffff" />
            )}
          </div>
          <div>
            <div style={{ fontFamily: FONTS.sans, fontSize: 28, fontWeight: 700, color: '#d4d4d8' }}>
              {block.row2Title}
            </div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 23, color: '#a1a1aa' }}>
              {block.row2Sub}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Sample3TemplateScene: React.FC<Sample3TemplateSceneProps> = ({
  spec,
  timing,
  durationInFrames,
  badgeTag,
  brandTitle,
  hudAccent = '#b8ff28',
  block,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#080c0a', overflow: 'hidden' }}>
      {/* Tactical HUD Grid Overlay */}
      <AbsoluteFill
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(184, 255, 40, 0.065) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(184, 255, 40, 0.065) 1px, transparent 1px)
          `,
          backgroundSize: '54px 54px',
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle 560px at 50% 42%, rgba(184, 255, 40, 0.09), transparent 72%)',
        }}
      />

      {/* Top Left Tactical Guide Badge */}
      <div
        style={{
          position: 'absolute',
          top: 84,
          left: 72,
          display: 'inline-flex',
          alignItems: 'center',
          gap: 16,
          padding: '10px 26px 10px 12px',
          borderRadius: 999,
          backgroundColor: 'rgba(18, 25, 20, 0.88)',
          border: '1.5px solid rgba(255,255,255,0.2)',
          zIndex: 40,
        }}
      >
        <div
          style={{
            backgroundColor: hudAccent,
            color: '#080c0a',
            padding: '6px 16px',
            borderRadius: 999,
            fontFamily: FONTS.mono,
            fontSize: 19,
            fontWeight: 800,
            letterSpacing: '0.04em',
          }}
        >
          {badgeTag}
        </div>
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 23,
            fontWeight: 800,
            color: '#ffffff',
            letterSpacing: '0.03em',
          }}
        >
          {brandTitle}
        </div>
      </div>

      {/* Main Content Stage */}
      <div
        style={{
          position: 'absolute',
          top: 230,
          bottom: 240,
          left: 72,
          right: 72,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        {block.kind === 'hero-route' ? (
          <HeroRouteView block={block} durationInFrames={durationInFrames} hudAccent={hudAccent} />
        ) : block.kind === 'meter-segments' ? (
          <MeterSegmentsView block={block} durationInFrames={durationInFrames} hudAccent={hudAccent} />
        ) : block.kind === 'node-trace' ? (
          <NodeTraceView block={block} durationInFrames={durationInFrames} hudAccent={hudAccent} />
        ) : block.kind === 'radar-card' ? (
          <RadarCardView block={block} hudAccent={hudAccent} />
        ) : block.kind === 'split-loadout' ? (
          <SplitLoadoutView block={block} hudAccent={hudAccent} />
        ) : (
          <CtaOutroView block={block} hudAccent={hudAccent} />
        )}
      </div>

      <WordHighlightCaption
        spec={spec}
        timing={timing}
        durationInFrames={durationInFrames}
        activeColor={hudAccent}
        spokenColor="#ffffff"
        upcomingColor="rgba(255, 255, 255, 0.45)"
        fontSize={40}
        bottomPx={120}
        chunkSize={5}
      />
    </AbsoluteFill>
  );
};
