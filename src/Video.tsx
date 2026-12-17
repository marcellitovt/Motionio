import React from 'react';
import { AbsoluteFill, Html5Audio, Sequence, Series, staticFile } from 'remotion';
import { SceneProps } from './components/SceneShell';
import { resolveScenes } from './data/scriptLoader';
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

const SCENE_COMPONENTS: Record<string, React.FC<SceneProps>> = {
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

const SFX_FILES: Record<SfxType, string> = {
  whoosh: 'audio/sfx_whoosh.wav',
  pop: 'audio/sfx_pop.wav',
  click: 'audio/sfx_click.wav',
  stamp: 'audio/sfx_stamp.wav',
  type: 'audio/sfx_type.wav',
  chime: 'audio/sfx_chime.wav',
};

export const LocalAgentVideo: React.FC<VideoCompositionProps> = ({
  accentColor,
  bgmVolume,
}) => {
  const { scenes, timing } = resolveScenes();

  return (
    <AbsoluteFill style={{ backgroundColor: '#0b0b0e' }}>
      {/* Background Music Loop */}
      <Html5Audio
        src={staticFile(timing.bgmFile)}
        loop
        volume={bgmVolume}
      />

      {/* Voiceover Track (mounted automatically once Drive VO or TTS runs) */}
      {timing.hasVoiceover ? (
        <Html5Audio src={staticFile(timing.voiceoverFile)} volume={1.0} />
      ) : null}

      {/* Visual Scenes */}
      <Series>
        {scenes.map((scene) => {
          const Component = SCENE_COMPONENTS[scene.spec.id];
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

      {/* Frame-accurate SFX Cues */}
      {scenes.map((scene) =>
        scene.spec.sfx.map((cue, idx) => {
          const sfxFrame =
            scene.startFrame +
            Math.max(0, Math.round(cue.atProgress * scene.durationInFrames));
          const file = SFX_FILES[cue.type];
          return (
            <Sequence
              key={`${scene.spec.id}-sfx-${idx}`}
              from={sfxFrame}
              durationInFrames={24}
            >
              <Html5Audio
                src={staticFile(file)}
                volume={cue.volume ?? 0.6}
              />
            </Sequence>
          );
        })
      )}
    </AbsoluteFill>
  );
};
