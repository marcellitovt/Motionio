import React from 'react';
import { Check, HelpCircle } from 'lucide-react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneProps } from '../../components/SceneShell';
import { StampBadge } from '../../components/StampBadge';
import { WordHighlightCaption } from '../../components/WordHighlightCaption';
import { renderNamedLucideIcon } from '../../components/sample2/Sample2Icons';
import { Sample5Block } from '../../data/queueTypes';
import { FONTS } from '../../theme/fonts';

export interface Sample5TemplateSceneProps extends SceneProps {
  badgeTag: string;
  headerRight: string;
  accentColor?: string;
  block: Sample5Block;
}

const MythHookView: React.FC<{
  block: Extract<Sample5Block, { kind: 'myth-hook' }>;
  durationInFrames: number;
  accentColor: string;
}> = ({ block, durationInFrames, accentColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame, fps, config: { damping: 14, stiffness: 210 } });
  const badgeFrame = Math.round(durationInFrames * 0.45);
  const badgePop = spring({
    frame: Math.max(0, frame - badgeFrame),
    fps,
    config: { damping: 11, stiffness: 290 },
  });

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 32,
      }}
    >
      <div
        style={{
          width: '100%',
          borderRadius: 28,
          backgroundColor: '#ffffff',
          border: '5px solid #141418',
          boxShadow: '12px 14px 0px #141418',
          padding: '44px 40px',
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
          transform: `scale(${interpolate(cardPop, [0, 1], [0.9, 1])})`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span
            style={{
              backgroundColor: accentColor,
              color: '#ffffff',
              padding: '8px 20px',
              borderRadius: 10,
              fontFamily: FONTS.mono,
              fontSize: 21,
              fontWeight: 800,
              letterSpacing: '0.06em',
            }}
          >
            {block.claimTag}
          </span>
          <HelpCircle size={40} color="#141418" strokeWidth={2.5} />
        </div>

        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 64,
            fontWeight: 800,
            color: '#141418',
            lineHeight: 1.08,
            letterSpacing: '-0.03em',
          }}
        >
          {block.headline}
        </div>

        <div
          style={{
            alignSelf: 'flex-start',
            backgroundColor: '#facc15',
            border: '3.5px solid #141418',
            borderRadius: 14,
            padding: '10px 24px',
            fontFamily: FONTS.sans,
            fontSize: 44,
            fontWeight: 800,
            color: '#141418',
          }}
        >
          {block.highlightPhrase}
        </div>

        <div
          style={{
            borderTop: '2.5px dashed #d4d4d8',
            paddingTop: 18,
            fontFamily: FONTS.serifItalic,
            fontStyle: 'italic',
            fontSize: 30,
            color: '#52525b',
          }}
        >
          {block.subNote}
        </div>
      </div>

      {frame >= badgeFrame ? (
        <div
          style={{
            backgroundColor: '#141418',
            color: '#facc15',
            border: '4px solid #facc15',
            boxShadow: '7px 9px 0px #141418',
            borderRadius: 999,
            padding: '14px 36px',
            fontFamily: FONTS.sans,
            fontSize: 34,
            fontWeight: 800,
            letterSpacing: '0.04em',
            transform: `rotate(-3deg) scale(${interpolate(badgePop, [0, 1], [1.4, 1])})`,
          }}
        >
          {block.questionBadge}
        </div>
      ) : null}
    </div>
  );
};

const MythVerdictView: React.FC<{
  block: Extract<Sample5Block, { kind: 'myth-verdict' }>;
  durationInFrames: number;
}> = ({ block, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stampFrame = Math.round(durationInFrames * 0.24);
  const factFrame = Math.round(durationInFrames * 0.5);
  const showFact = frame >= factFrame;

  const factPop = spring({
    frame: Math.max(0, frame - factFrame),
    fps,
    config: { damping: 14, stiffness: 210 },
  });

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 28 }}>
      {/* Top Myth Card + Stamp */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          borderRadius: 26,
          backgroundColor: '#ffffff',
          border: '4.5px solid #141418',
          boxShadow: '9px 11px 0px #141418',
          padding: '32px 34px',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 20,
            fontWeight: 800,
            color: '#dc2626',
            letterSpacing: '0.06em',
          }}
        >
          {block.mythTitle}
        </div>
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 40,
            fontWeight: 800,
            color: '#141418',
            lineHeight: 1.15,
            textDecoration: frame >= stampFrame + 8 ? 'line-through' : 'none',
            textDecorationColor: '#dc2626',
            textDecorationThickness: '4px',
          }}
        >
          {block.mythQuote}
        </div>

        <StampBadge
          label={block.stampText}
          triggerFrame={stampFrame}
          variant={block.verdictVariant}
          rotateDeg={-6}
          fontSize={34}
          style={{ position: 'absolute', right: 26, top: -22 }}
        />
      </div>

      {/* Bottom Truth Card */}
      {showFact ? (
        <div
          style={{
            width: '100%',
            borderRadius: 28,
            backgroundColor: '#111613',
            border: '4.5px solid #16a34a',
            boxShadow: '10px 12px 0px #141418',
            padding: '34px 36px',
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
            transform: `translateY(${interpolate(factPop, [0, 1], [36, 0])}px) scale(${interpolate(
              factPop,
              [0, 1],
              [0.92, 1]
            )})`,
          }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                backgroundColor: '#16a34a',
                color: '#ffffff',
                padding: '6px 18px',
                borderRadius: 99,
                fontFamily: FONTS.mono,
                fontSize: 20,
                fontWeight: 800,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <Check size={20} strokeWidth={3.2} />
              {block.factTag}
            </div>
          </div>

          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 48,
              fontWeight: 800,
              color: '#ffffff',
              lineHeight: 1.12,
              letterSpacing: '-0.02em',
            }}
          >
            {block.factAnswer}
          </div>

          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 27,
              fontWeight: 600,
              color: '#d4d4d8',
              lineHeight: 1.35,
            }}
          >
            {block.factDetail}
          </div>
        </div>
      ) : null}
    </div>
  );
};

const FactEvidenceView: React.FC<{
  block: Extract<Sample5Block, { kind: 'fact-evidence' }>;
  accentColor: string;
}> = ({ block, accentColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const heroPop = spring({ frame, fps, config: { damping: 14, stiffness: 210 } });

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div
        style={{
          width: '100%',
          borderRadius: 26,
          backgroundColor: '#141418',
          padding: '28px 34px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 18,
          transform: `scale(${interpolate(heroPop, [0, 1], [0.92, 1])})`,
        }}
      >
        <div>
          <div style={{ fontFamily: FONTS.mono, fontSize: 19, color: '#a1a1aa', marginBottom: 4 }}>
            {block.headerLabel}
          </div>
          <div style={{ fontFamily: FONTS.sans, fontSize: 32, fontWeight: 800, color: '#ffffff' }}>
            {block.keyLabel}
          </div>
        </div>
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 64,
            fontWeight: 800,
            color: '#facc15',
            letterSpacing: '-0.03em',
          }}
        >
          {block.keyStat}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {block.points.map((pt, idx) => {
          const ptPop = spring({
            frame: Math.max(0, frame - (8 + idx * 7)),
            fps,
            config: { damping: 15, stiffness: 220 },
          });
          return (
            <div
              key={`${pt.title}-${idx}`}
              style={{
                borderRadius: 22,
                backgroundColor: '#ffffff',
                border: '4px solid #141418',
                boxShadow: '7px 9px 0px #141418',
                padding: '22px 26px',
                display: 'flex',
                alignItems: 'center',
                gap: 20,
                transform: `translateY(${interpolate(ptPop, [0, 1], [24, 0])}px)`,
                opacity: interpolate(ptPop, [0, 0.35], [0, 1], { extrapolateRight: 'clamp' }),
              }}
            >
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 16,
                  backgroundColor: '#facc15',
                  border: '3px solid #141418',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {renderNamedLucideIcon(pt.icon, 32, accentColor, 2.5) ?? (
                  <Check size={32} color="#141418" strokeWidth={3} />
                )}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <div style={{ fontFamily: FONTS.sans, fontSize: 30, fontWeight: 800, color: '#141418' }}>
                  {pt.title}
                </div>
                <div style={{ fontFamily: FONTS.sans, fontSize: 22, fontWeight: 600, color: '#52525b' }}>
                  {pt.sub}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const DailyRuleCtaView: React.FC<{
  block: Extract<Sample5Block, { kind: 'daily-rule-cta' }>;
}> = ({ block }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ctaPop = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 13, stiffness: 220 },
  });

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 26 }}>
      <div
        style={{
          width: '100%',
          borderRadius: 28,
          backgroundColor: '#ffffff',
          border: '4.5px solid #141418',
          boxShadow: '10px 12px 0px #141418',
          padding: '30px 32px',
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 21,
            fontWeight: 800,
            color: '#16a34a',
            letterSpacing: '0.06em',
          }}
        >
          {block.headerLabel}
        </div>
        {block.rules.map((rule, idx) => {
          const pop = spring({
            frame: Math.max(0, frame - idx * 6),
            fps,
            config: { damping: 14, stiffness: 240 },
          });
          return (
            <div
              key={`${idx}-${rule}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                transform: `scale(${interpolate(pop, [0, 1], [0.92, 1])})`,
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  backgroundColor: '#16a34a',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Check size={26} strokeWidth={3.2} />
              </div>
              <div
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 29,
                  fontWeight: 800,
                  color: '#141418',
                  lineHeight: 1.2,
                }}
              >
                {rule}
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          width: '100%',
          borderRadius: 24,
          backgroundColor: '#facc15',
          border: '4.5px solid #141418',
          boxShadow: '9px 11px 0px #141418',
          padding: '24px 30px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          transform: `rotate(-1.5deg) scale(${interpolate(ctaPop, [0, 1], [0.88, 1])})`,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 33,
            fontWeight: 800,
            color: '#141418',
          }}
        >
          {block.ctaText}
        </div>
        <div
          style={{
            backgroundColor: '#141418',
            color: '#ffffff',
            borderRadius: 14,
            padding: '10px 22px',
            fontFamily: FONTS.mono,
            fontSize: 22,
            fontWeight: 800,
            flexShrink: 0,
          }}
        >
          {block.ctaBadge}
        </div>
      </div>
    </div>
  );
};

export const Sample5TemplateScene: React.FC<Sample5TemplateSceneProps> = ({
  spec,
  timing,
  durationInFrames,
  badgeTag,
  headerRight,
  accentColor = '#dc2626',
  block,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#f6f2e8', overflow: 'hidden' }}>
      {/* Editorial Dossier Notebook Grid */}
      <AbsoluteFill
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(20, 20, 24, 0.055) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(20, 20, 24, 0.055) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
        }}
      />

      {/* Newspaper Fact-Check Masthead */}
      <div
        style={{
          position: 'absolute',
          top: 84,
          left: 72,
          right: 72,
          borderBottom: '4px solid #141418',
          paddingBottom: 18,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          zIndex: 40,
        }}
      >
        <div
          style={{
            backgroundColor: '#141418',
            color: '#facc15',
            padding: '8px 20px',
            borderRadius: 10,
            fontFamily: FONTS.mono,
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: '0.06em',
          }}
        >
          {badgeTag}
        </div>
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 21,
            fontWeight: 800,
            color: '#141418',
            letterSpacing: '0.08em',
          }}
        >
          {headerRight}
        </div>
      </div>

      {/* Center Stage */}
      <div
        style={{
          position: 'absolute',
          top: 230,
          bottom: 245,
          left: 72,
          right: 72,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        {block.kind === 'myth-hook' ? (
          <MythHookView block={block} durationInFrames={durationInFrames} accentColor={accentColor} />
        ) : block.kind === 'myth-verdict' ? (
          <MythVerdictView block={block} durationInFrames={durationInFrames} />
        ) : block.kind === 'fact-evidence' ? (
          <FactEvidenceView block={block} accentColor={accentColor} />
        ) : (
          <DailyRuleCtaView block={block} />
        )}
      </div>

      <WordHighlightCaption
        spec={spec}
        timing={timing}
        durationInFrames={durationInFrames}
        activeColor={accentColor}
        spokenColor="#141418"
        upcomingColor="#71717a"
        fontSize={40}
        bottomPx={120}
        chunkSize={5}
      />
    </AbsoluteFill>
  );
};
