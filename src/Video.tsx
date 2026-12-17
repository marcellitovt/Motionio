import React from 'react';
import { AbsoluteFill, Html5Audio, Sequence, Series, staticFile } from 'remotion';
import { SceneProps } from './components/SceneShell';
import { SAMPLE2_REPOS } from './data/sample2Repos';
import { CompositionId, resolveScenes } from './data/scriptLoader';
import { SfxType, VideoCompositionProps } from './data/types';
import { Scene01Hook } from './scenes/Scene01Hook';
import { Scene02SocialProof } from './scenes/Scene02SocialProof';
import { Scene03HeroTribute } from './scenes/Scene03HeroTribute';
import { Scene04Teardown } from './scenes/Scene04Teardown';
import { Scene05Reveal } from './scenes/Scene05Reveal';
import { Scene06DemoPlanBuild } from './scenes/Scene06DemoPlanBuild';
import { Scene07AutonomousApps } from './scenes/Scene07AutonomousApps';
import { Scene08PriceContrast } from './scenes/Scene08PriceContrast';
import { Scene09Models } from './scenes/Scene09Models';
import { Scene10OfflineProof } from './scenes/Scene10OfflineProof';
import { Scene11Quickstart } from './scenes/Scene11Quickstart';
import { Scene12Outro } from './scenes/Scene12Outro';
import { Sample2HookScene } from './scenes/sample2/Sample2HookScene';
import { Sample2OutroScene } from './scenes/sample2/Sample2OutroScene';
import { Sample2RepoScene } from './scenes/sample2/Sample2RepoScene';
import { WfScene01Hook } from './scenes/workflow/WfScene01Hook';
import { WfScene02KeyframePain } from './scenes/workflow/WfScene02KeyframePain';
import { WfScene03ReactReveal } from './scenes/workflow/WfScene03ReactReveal';
import { WfScene04AiBrainstorm } from './scenes/workflow/WfScene04AiBrainstorm';
import { WfScene05KokoroWhisper } from './scenes/workflow/WfScene05KokoroWhisper';
import { WfScene06SfxLayer } from './scenes/workflow/WfScene06SfxLayer';
import { WfScene07ColabGpu } from './scenes/workflow/WfScene07ColabGpu';
import { WfScene08Wan2gpBoost } from './scenes/workflow/WfScene08Wan2gpBoost';
import { WfScene09StudioPreview } from './scenes/workflow/WfScene09StudioPreview';
import { WfScene10CostContrast } from './scenes/workflow/WfScene10CostContrast';
import { WfScene11TwoCommands } from './scenes/workflow/WfScene11TwoCommands';
import { WfScene12Outro } from './scenes/workflow/WfScene12Outro';

const LOCAL_AGENT_SCENES: Record<string, React.FC<SceneProps>> = {
  '01-hook': Scene01Hook,
  '02-social-proof': Scene02SocialProof,
  '03-hero-tribute': Scene03HeroTribute,
  '04-teardown': Scene04Teardown,
  '05-reveal': Scene05Reveal,
  '06-demo-plan-build': Scene06DemoPlanBuild,
  '07-autonomous-apps': Scene07AutonomousApps,
  '08-price-contrast': Scene08PriceContrast,
  '09-models': Scene09Models,
  '10-offline-proof': Scene10OfflineProof,
  '11-quickstart': Scene11Quickstart,
  '12-cta-outro': Scene12Outro,
};

const WORKFLOW_SCENES: Record<string, React.FC<SceneProps>> = {
  '01-hook': WfScene01Hook,
  '02-keyframe-pain': WfScene02KeyframePain,
  '03-react-reveal': WfScene03ReactReveal,
  '04-ai-brainstorm': WfScene04AiBrainstorm,
  '05-kokoro-whisper': WfScene05KokoroWhisper,
  '06-sfx-layer': WfScene06SfxLayer,
  '07-colab-gpu': WfScene07ColabGpu,
  '08-wan2gp-boost': WfScene08Wan2gpBoost,
  '09-studio-preview': WfScene09StudioPreview,
  '10-cost-contrast': WfScene10CostContrast,
  '11-two-commands': WfScene11TwoCommands,
  '12-cta-outro': WfScene12Outro,
};

const SAMPLE2_REPO_SCENES: Record<string, React.FC<SceneProps>> = Object.fromEntries(
  SAMPLE2_REPOS.map((repo, idx) => [
    repo.sceneId,
    (props: SceneProps) => <Sample2RepoScene {...props} repoIndex={idx} />,
  ])
);

const SAMPLE2_SCENES: Record<string, React.FC<SceneProps>> = {
  '01-hook': Sample2HookScene,
  ...SAMPLE2_REPO_SCENES,
  '11-outro': Sample2OutroScene,
};

const SFX_FILES: Record<SfxType, string> = {
  whoosh: 'audio/sfx_whoosh.wav',
  pop: 'audio/sfx_pop.wav',
  click: 'audio/sfx_click.wav',
  stamp: 'audio/sfx_stamp.wav',
  type: 'audio/sfx_type.wav',
  chime: 'audio/sfx_chime.wav',
};

interface ReelVideoProps extends VideoCompositionProps {
  compositionId: CompositionId;
  sceneComponents: Record<string, React.FC<SceneProps>>;
}

const ReelVideo: React.FC<ReelVideoProps> = ({
  compositionId,
  sceneComponents,
  accentColor,
  bgmVolume,
}) => {
  const { scenes, timing } = resolveScenes(compositionId);

  return (
    <AbsoluteFill style={{ backgroundColor: '#0b0b0e' }}>
      <Html5Audio src={staticFile(timing.bgmFile)} loop volume={bgmVolume} />

      {timing.hasVoiceover ? (
        <Html5Audio src={staticFile(timing.voiceoverFile)} volume={1.0} />
      ) : null}

      <Series>
        {scenes.map((scene) => {
          const Component = sceneComponents[scene.spec.id];
          if (!Component) return null;
          return (
            <Series.Sequence
              key={scene.spec.id}
              durationInFrames={scene.durationInFrames}
            >
              <Component
                spec={scene.spec}
                timing={scene.timing}
                durationInFrames={scene.durationInFrames}
                accentColor={accentColor}
              />
            </Series.Sequence>
          );
        })}
      </Series>

      {scenes.map((scene) =>
        scene.spec.sfx.map((cue, idx) => {
          const sfxFrame =
            scene.startFrame +
            Math.max(0, Math.round(cue.atProgress * scene.durationInFrames));
          return (
            <Sequence
              key={`${scene.spec.id}-sfx-${idx}`}
              from={sfxFrame}
              durationInFrames={24}
            >
              <Html5Audio
                src={staticFile(SFX_FILES[cue.type])}
                volume={cue.volume ?? 0.6}
              />
            </Sequence>
          );
        })
      )}
    </AbsoluteFill>
  );
};

export const Sample2AiReposVideo: React.FC<VideoCompositionProps> = (props) => (
  <ReelVideo
    {...props}
    compositionId="Sample2AiReposReel"
    sceneComponents={SAMPLE2_SCENES}
  />
);

export const LocalAgentVideo: React.FC<VideoCompositionProps> = (props) => (
  <ReelVideo
    {...props}
    compositionId="LocalAgentReel"
    sceneComponents={LOCAL_AGENT_SCENES}
  />
);

export const MotionioWorkflowVideo: React.FC<VideoCompositionProps> = (props) => (
  <ReelVideo
    {...props}
    compositionId="MotionioWorkflowReel"
    sceneComponents={WORKFLOW_SCENES}
  />
);
