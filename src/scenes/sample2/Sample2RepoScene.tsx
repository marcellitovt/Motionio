import React from 'react';
import { FileText, Folder, GitFork, Scale, Star } from 'lucide-react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SAMPLE2_REPOS } from '../../data/sample2Repos';
import { RepoSwapItemData } from '../../data/queueTypes';
import { AnimatedCursor, CursorWaypoint } from '../../components/AnimatedCursor';
import { SceneProps } from '../../components/SceneShell';
import { FONTS } from '../../theme/fonts';
import { NeoBrutalBackground } from '../../components/sample2/NeoBrutalBackground';
import { GitHubOctoCircle, OssToolGlyph, PaidToolGlyph } from '../../components/sample2/Sample2Icons';

export interface Sample2RepoSceneProps extends SceneProps {
  repoIndex: number;
  repoItem?: RepoSwapItemData;
  items?: RepoSwapItemData[];
}

export const Sample2RepoScene: React.FC<Sample2RepoSceneProps> = ({
  repoIndex,
  repoItem,
  items = SAMPLE2_REPOS,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const item = repoItem ?? items[repoIndex] ?? SAMPLE2_REPOS[0];

  const cardEnter = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 220 },
  });

  const stampFrame = Math.round(durationInFrames * 0.22);
  const stampPop = spring({
    frame: Math.max(0, frame - stampFrame),
    fps,
    config: { damping: 11, stiffness: 320 },
  });

  const starClickFrame = Math.round(durationInFrames * 0.6);
  const isStarred = frame >= starClickFrame;
  const starPop = spring({
    frame: Math.max(0, frame - starClickFrame),
    fps,
    config: { damping: 12, stiffness: 280 },
  });

  const segFill = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cursorWaypoints: CursorWaypoint[] = [
    { frame: Math.round(durationInFrames * 0.3), x: 560, y: 1450 },
    { frame: starClickFrame - 6, x: 848, y: 1248 },
    { frame: starClickFrame, x: 848, y: 1248, click: true },
    { frame: durationInFrames - 6, x: 858, y: 1262 },
  ];

  const paddedNum = String(item.index).padStart(2, '0');

  return (
    <AbsoluteFill>
      <NeoBrutalBackground />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          padding: '62px 58px 54px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {/* Top Row: #01 pill + OPEN SOURCE / FREE pill */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              backgroundColor: '#111114',
              color: '#fadd46',
              padding: '12px 30px',
              borderRadius: 20,
              fontFamily: FONTS.sans,
              fontSize: 38,
              fontWeight: 800,
              letterSpacing: '0.02em',
            }}
          >
            #{paddedNum}
          </div>

          <div style={{ position: 'relative' }}>
            <div
              style={{
                backgroundColor: '#ffffff',
                border: '3.5px solid #111114',
                borderRadius: 999,
                padding: '10px 26px',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                fontFamily: FONTS.sans,
                fontSize: 25,
                fontWeight: 800,
                color: '#111114',
              }}
            >
              <GitHubOctoCircle size={36} />
              OPEN SOURCE
            </div>

            <div
              style={{
                position: 'absolute',
                bottom: -24,
                right: -6,
                backgroundColor: '#111114',
                color: '#ffffff',
                padding: '6px 18px',
                borderRadius: 999,
                fontFamily: FONTS.sans,
                fontSize: 22,
                fontWeight: 800,
                transform: 'rotate(8deg)',
              }}
            >
              FREE
            </div>
          </div>
        </div>

        {/* Paid -> Open-Source Swap Row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 32px',
            marginTop: 8,
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.9, 1])})`,
          }}
        >
          {/* Paid App Card */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                position: 'relative',
                width: 195,
                height: 195,
                borderRadius: 34,
                backgroundColor: '#ffffff',
                border: '4.5px solid #111114',
                boxShadow: '7px 9px 0px #111114',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <PaidToolGlyph
                index={item.index}
                size={86}
                iconName={item.paidIcon}
                accent={item.paidAccent}
              />
              {frame >= stampFrame ? (
                <>
                  <svg
                    width="195"
                    height="195"
                    viewBox="0 0 195 195"
                    style={{ position: 'absolute', inset: 0 }}
                  >
                    <path
                      d="M28 28L167 167M167 28L28 167"
                      stroke="#ef4444"
                      strokeWidth="16"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div
                    style={{
                      position: 'absolute',
                      bottom: -14,
                      backgroundColor: '#ffffff',
                      border: '3.5px solid #ef4444',
                      borderRadius: 12,
                      padding: '4px 16px',
                      color: '#ef4444',
                      fontFamily: FONTS.sans,
                      fontSize: 23,
                      fontWeight: 800,
                      transform: `rotate(-8deg) scale(${interpolate(stampPop, [0, 1], [1.6, 1])})`,
                    }}
                  >
                    CANCELLED
                  </div>
                </>
              ) : null}
            </div>
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 27,
                fontWeight: 800,
                color: '#3f3f46',
                marginTop: 8,
              }}
            >
              {item.paidName}
            </div>
          </div>

          {/* Bold Arrow */}
          <svg width="110" height="54" viewBox="0 0 110 54" fill="none">
            <path
              d="M8 27H96M96 27L72 8M96 27L72 46"
              stroke="#111114"
              strokeWidth="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* Open Source Replacement Card */}
          <div
            style={{
              width: 225,
              height: 225,
              borderRadius: 42,
              backgroundColor: '#fadd46',
              border: '5px solid #111114',
              boxShadow: '9px 11px 0px #111114',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <OssToolGlyph
              index={item.index}
              accent={item.ossAccent}
              size={82}
              iconName={item.ossIcon}
            />
          </div>
        </div>

        {/* Highlighted Repo Title & Tagline */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 12 }}>
          <div
            style={{
              backgroundColor: '#fadd46',
              padding: '6px 24px',
              borderRadius: 16,
              fontFamily: FONTS.sans,
              fontSize: 64,
              fontWeight: 800,
              color: '#111114',
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
            }}
          >
            {item.ossName}
          </div>

          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 30,
              fontWeight: 700,
              color: '#111114',
            }}
          >
            replaces{' '}
            <span style={{ color: '#ef4444', textDecoration: 'line-through' }}>
              {item.paidName}
            </span>{' '}
            · {item.tagline}
          </div>
        </div>

        {/* Neo-Brutalist GitHub Repo Browser Card */}
        <div style={{ position: 'relative' }}>
          {isStarred ? (
            <div
              style={{
                position: 'absolute',
                top: -28,
                right: 14,
                backgroundColor: '#fadd46',
                border: '4px solid #111114',
                borderRadius: 999,
                padding: '8px 22px',
                fontFamily: FONTS.sans,
                fontSize: 25,
                fontWeight: 800,
                color: '#111114',
                zIndex: 20,
                transform: `rotate(-3deg) scale(${interpolate(starPop, [0, 1], [0.6, 1])})`,
              }}
            >
              +1 STAR
            </div>
          ) : null}

          <div
            style={{
              borderRadius: 24,
              backgroundColor: '#ffffff',
              border: '4.5px solid #111114',
              boxShadow: '10px 12px 0px #111114',
              overflow: 'hidden',
            }}
          >
            {/* Browser Bar */}
            <div
              style={{
                height: 60,
                borderBottom: '3px solid #111114',
                display: 'flex',
                alignItems: 'center',
                padding: '0 20px',
                gap: 18,
              }}
            >
              <div style={{ display: 'flex', gap: 9 }}>
                {[0, 1, 2].map((d) => (
                  <div
                    key={d}
                    style={{
                      width: 15,
                      height: 15,
                      borderRadius: 99,
                      border: '2.5px solid #111114',
                    }}
                  />
                ))}
              </div>
              <div
                style={{
                  flex: 1,
                  height: 36,
                  borderRadius: 99,
                  border: '2.5px solid #111114',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: FONTS.mono,
                  fontSize: 20,
                  fontWeight: 700,
                  color: '#111114',
                }}
              >
                github.com/{item.owner}/{item.repo}
              </div>
            </div>

            {/* Dark GitHub Header */}
            <div
              style={{
                height: 48,
                backgroundColor: '#24292f',
                padding: '0 22px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                color: '#f4f4f5',
                fontFamily: FONTS.sans,
                fontSize: 17,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                <GitHubOctoCircle size={26} />
                <span>Platform</span>
                <span>Solutions</span>
                <span>Open Source</span>
                <span>Pricing</span>
              </div>
              <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                <span>Sign in</span>
                <span
                  style={{
                    border: '1px solid rgba(255,255,255,0.45)',
                    borderRadius: 6,
                    padding: '3px 10px',
                  }}
                >
                  Sign up
                </span>
              </div>
            </div>

            {/* Repo Title + Star Button */}
            <div
              style={{
                padding: '18px 24px',
                borderBottom: '1.5px solid #e4e4e7',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span
                  style={{
                    fontFamily: FONTS.sans,
                    fontSize: 25,
                    fontWeight: 800,
                    color: '#0969da',
                  }}
                >
                  {item.owner} / {item.repo}
                </span>
                <span
                  style={{
                    border: '1.5px solid #d4d4d8',
                    borderRadius: 99,
                    padding: '3px 12px',
                    fontFamily: FONTS.sans,
                    fontSize: 15,
                    color: '#52525b',
                  }}
                >
                  Public
                </span>
              </div>

              <div style={{ display: 'flex', gap: 10 }}>
                <div
                  style={{
                    border: '1.5px solid #d4d4d8',
                    borderRadius: 8,
                    padding: '7px 14px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    fontFamily: FONTS.sans,
                    fontSize: 17,
                    fontWeight: 700,
                    color: '#111114',
                    backgroundColor: '#f8fafc',
                  }}
                >
                  <GitFork size={16} />
                  Fork {item.forks}
                </div>
                <div
                  style={{
                    border: `2px solid ${isStarred ? '#111114' : '#d4d4d8'}`,
                    borderRadius: 8,
                    padding: '7px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 7,
                    fontFamily: FONTS.sans,
                    fontSize: 18,
                    fontWeight: 800,
                    color: '#111114',
                    backgroundColor: isStarred ? '#fadd46' : '#f8fafc',
                  }}
                >
                  <Star
                    size={18}
                    color={isStarred ? '#eab308' : '#71717a'}
                    fill={isStarred ? '#eab308' : 'none'}
                  />
                  {isStarred ? `Starred ${item.starsAfter}` : `Star ${item.starsBefore}`}
                </div>
              </div>
            </div>

            {/* File Tree + About Sidebar */}
            <div style={{ display: 'flex', padding: '18px 24px 22px', gap: 22 }}>
              {/* Left: File Tree & README */}
              <div style={{ flex: 1.55, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div
                  style={{
                    border: '1.5px solid #d4d4d8',
                    borderRadius: 12,
                    overflow: 'hidden',
                  }}
                >
                  {item.files.map((f, fIdx) => (
                    <div
                      key={f.name}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '10px 14px',
                        borderTop: fIdx === 0 ? 'none' : '1px solid #e4e4e7',
                        fontFamily: FONTS.sans,
                        fontSize: 16,
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 160 }}>
                        {f.isDir ? (
                          <Folder size={17} color="#54aeff" fill="#54aeff" />
                        ) : (
                          <FileText size={17} color="#71717a" />
                        )}
                        <span style={{ fontWeight: 700, color: '#111114' }}>{f.name}</span>
                      </div>
                      <span style={{ color: '#71717a', flex: 1 }}>{f.commit}</span>
                      <span style={{ color: '#71717a', fontSize: 14 }}>{f.time}</span>
                    </div>
                  ))}
                </div>

                {/* README Snippet */}
                <div
                  style={{
                    border: '1.5px solid #d4d4d8',
                    borderRadius: 12,
                    padding: '14px 16px',
                    backgroundColor: '#fafafa',
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 14,
                      fontWeight: 700,
                      color: '#52525b',
                      marginBottom: 6,
                    }}
                  >
                    README.md
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.sans,
                      fontSize: 20,
                      fontWeight: 800,
                      color: '#111114',
                      marginBottom: 4,
                    }}
                  >
                    {item.readmeTitle}
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.sans,
                      fontSize: 16,
                      color: '#52525b',
                      lineHeight: 1.35,
                    }}
                  >
                    {item.readmeDesc}
                  </div>
                </div>
              </div>

              {/* Right: About Sidebar */}
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div
                  style={{
                    fontFamily: FONTS.sans,
                    fontSize: 20,
                    fontWeight: 800,
                    color: '#111114',
                  }}
                >
                  About
                </div>
                <div
                  style={{
                    fontFamily: FONTS.sans,
                    fontSize: 16,
                    color: '#3f3f46',
                    lineHeight: 1.35,
                  }}
                >
                  {item.about}
                </div>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 15,
                    fontWeight: 700,
                    color: '#0969da',
                  }}
                >
                  {item.domain}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 2 }}>
                  {item.topics.map((topic) => (
                    <span
                      key={topic}
                      style={{
                        backgroundColor: '#ddf4ff',
                        color: '#0969da',
                        padding: '4px 10px',
                        borderRadius: 99,
                        fontFamily: FONTS.sans,
                        fontSize: 13,
                        fontWeight: 700,
                      }}
                    >
                      {topic}
                    </span>
                  ))}
                </div>
                <div
                  style={{
                    marginTop: 6,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 5,
                    fontFamily: FONTS.sans,
                    fontSize: 15,
                    color: '#52525b',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <Star size={14} color="#52525b" />
                    {isStarred ? item.starsAfter : item.starsBefore} stars
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <GitFork size={14} color="#52525b" />
                    {item.forks} forks
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <Scale size={14} color="#52525b" />
                    {item.license}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Segmented Progress Bar */}
        <div style={{ display: 'flex', gap: 12 }}>
          {items.map((seg, idx) => {
            const fillPct =
              idx < repoIndex ? 100 : idx === repoIndex ? Math.round(segFill * 100) : 0;
            return (
              <div
                key={seg.sceneId}
                style={{
                  flex: 1,
                  height: 18,
                  borderRadius: 99,
                  backgroundColor: '#ffffff',
                  border: '3px solid #111114',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${fillPct}%`,
                    height: '100%',
                    backgroundColor: '#fadd46',
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>

      <AnimatedCursor waypoints={cursorWaypoints} size={46} />
    </AbsoluteFill>
  );
};
