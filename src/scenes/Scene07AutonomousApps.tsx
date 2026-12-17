import React from 'react';
import { Check, FileSearch, FlaskConical, GitCommit, Terminal } from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { OpenCodeLogo } from '../components/BrandIcons';
import { SceneProps, SceneShell } from '../components/SceneShell';
import { Window3D } from '../components/Window3D';
import { FONTS } from '../theme/fonts';

const AGENT_TASKS = [
  { label: 'Files', detail: 'Scanning 48 source files...', Icon: FileSearch, color: '#60a5fa' },
  { label: 'Terminal', detail: '$ npm run typecheck', Icon: Terminal, color: '#f59e0b' },
  { label: 'Git', detail: 'Patching src/auth/jwt.ts (+18/-4)', Icon: GitCommit, color: '#f472b6' },
  { label: 'Tests', detail: '14/14 unit tests passed', Icon: FlaskConical, color: '#4ade80' },
];

export const Scene07AutonomousApps: React.FC<SceneProps> = ({
  spec,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stepFrames = Math.max(12, Math.floor(durationInFrames / AGENT_TASKS.length));
  const activeIdx = Math.min(AGENT_TASKS.length - 1, Math.floor(frame / stepFrames));
  const activeTask = AGENT_TASKS[activeIdx];

  const cardPop = spring({
    frame: frame % stepFrames,
    fps,
    config: { damping: 14, stiffness: 220 },
  });

  return (
    <SceneShell spec={spec} durationInFrames={durationInFrames}>
      <Window3D
        title="Finder · OpenCode Agent"
        theme="dark"
        statusText="Autonomous"
        statusColor="#ff4f28"
        width={890}
        tiltX={4}
        tiltY={4}
      >
        <div
          style={{
            padding: '38px 40px',
            display: 'flex',
            flexDirection: 'column',
            gap: 32,
            background:
              'radial-gradient(circle at 50% 35%, rgba(255,79,40,0.14), transparent 70%)',
          }}
        >
          {/* Active Tool Spotlight Card */}
          <div
            style={{
              height: 250,
              borderRadius: 22,
              backgroundColor: '#1d1d25',
              border: '2px solid rgba(255,255,255,0.12)',
              padding: '30px 34px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              transform: `scale(${interpolate(cardPop, [0, 1], [0.94, 1])})`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              <div
                style={{
                  width: 68,
                  height: 68,
                  borderRadius: 18,
                  backgroundColor: `${activeTask.color}22`,
                  border: `2px solid ${activeTask.color}66`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <activeTask.Icon size={36} color={activeTask.color} />
              </div>
              <div>
                <div
                  style={{
                    fontFamily: FONTS.sans,
                    fontSize: 32,
                    fontWeight: 800,
                    color: '#ffffff',
                  }}
                >
                  {activeTask.label}
                </div>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 21,
                    color: '#a1a1aa',
                  }}
                >
                  Step {activeIdx + 1} of {AGENT_TASKS.length}
                </div>
              </div>
            </div>

            <div
              style={{
                backgroundColor: '#111116',
                borderRadius: 14,
                padding: '18px 22px',
                fontFamily: FONTS.mono,
                fontSize: 25,
                fontWeight: 600,
                color: activeIdx === 3 ? '#4ade80' : '#f5f4f0',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <span>{activeTask.detail}</span>
              {activeIdx === 3 ? <Check size={24} color="#4ade80" strokeWidth={3} /> : null}
            </div>
          </div>

          {/* macOS Dock */}
          <div
            style={{
              alignSelf: 'center',
              backgroundColor: 'rgba(255,255,255,0.08)',
              border: '1.5px solid rgba(255,255,255,0.16)',
              borderRadius: 28,
              padding: '18px 28px',
              display: 'flex',
              alignItems: 'center',
              gap: 28,
            }}
          >
            {AGENT_TASKS.map((t, idx) => {
              const isActive = idx === activeIdx;
              const isDone = idx < activeIdx;
              const { Icon } = t;
              return (
                <div
                  key={t.label}
                  style={{
                    position: 'relative',
                    width: 86,
                    height: 86,
                    borderRadius: 22,
                    backgroundColor: isActive ? '#ff4f28' : '#252530',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transform: `translateY(${isActive ? -14 : 0}px) scale(${
                      isActive ? 1.12 : 1
                    })`,
                    boxShadow: isActive
                      ? '0 14px 30px rgba(255,79,40,0.5)'
                      : 'none',
                  }}
                >
                  <Icon size={40} color="#ffffff" />
                  {isDone ? (
                    <div
                      style={{
                        position: 'absolute',
                        top: -8,
                        right: -8,
                        width: 28,
                        height: 28,
                        borderRadius: 99,
                        backgroundColor: '#16a34a',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Check size={17} color="#ffffff" strokeWidth={3} />
                    </div>
                  ) : null}
                  {isActive ? (
                    <div
                      style={{
                        position: 'absolute',
                        bottom: -14,
                        right: -10,
                      }}
                    >
                      <OpenCodeLogo size={36} />
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </Window3D>
    </SceneShell>
  );
};
