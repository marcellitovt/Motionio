import React from 'react';
import { AbsoluteFill, Html5Audio, Sequence, Series, staticFile } from 'remotion';
import { SceneProps } from './components/SceneShell';
import { TemplateRuntimeProps } from './data/queueTypes';
import { SAMPLE2_REPOS } from './data/sample2Repos';
import {
  CompositionId,
  ResolvedScene,
  resolveScenes,
  resolveScenesFromData,
} from './data/scriptLoader';
import { resolveRuntimeManifestAndTiming } from './data/templateDefaults';
import { SfxType, TimingManifest, VideoCompositionProps } from './data/types';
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
import { Sample1TemplateScene } from './scenes/templates/Sample1TemplateScenes';
import { Sample3TemplateScene } from './scenes/templates/Sample3TemplateScenes';
import { Sample4TemplateScene } from './scenes/templates/Sample4TemplateScenes';
import { Sample5TemplateScene } from './scenes/templates/Sample5TemplateScenes';
import { MITOS_INCOGNITO_SCENES } from './scenes/id/mitos-incognito';
import { MITOS_KURANG_TIDUR_SCENES } from './scenes/id/mitos-kurang-tidur';
import { MITOS_MEGAPIXEL_SCENES } from './scenes/id/mitos-megapixel';
import { MITOS_SIKAT_GIGI_SCENES } from './scenes/id/mitos-sikat-gigi';
import { MITOS_TUTUP_APP_SCENES } from './scenes/id/mitos-tutup-app';
import { TIPS_ATUR_GAJI_SCENES } from './scenes/id/tips-gaji-503020';
import { TIPS_ATURAN_202020_SCENES } from './scenes/id/tips-20-20-20';
import { TIPS_SSD_PENUH_SCENES } from './scenes/id/tips-ssd-penuh';
import { TIPS_TIDUR_CEPAT_SCENES } from './scenes/id/tips-tidur-cepat';
import { TIPS_WIFI_LEMOT_SCENES } from './scenes/id/tips-wifi-lemot';
import { NGAKUNYA_MAGANG_SCENES } from './scenes/cartoon/ngakunya-magang';
import { BIMA_REVISI_DIKIT_SCENES } from './scenes/cartoon/bima-revisi-dikit';
import { BIMA_KAOS_OBLONG_SCENES } from './scenes/cartoon/bima-kaos-oblong';
import { BIMA_CALON_MERTUA_SCENES } from './scenes/cartoon/bima-calon-mertua';
import { TESTREK_PROMO_SCENES } from './scenes/testrek';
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

interface TimelineVideoProps {
  scenes: ResolvedScene[];
  timing: TimingManifest;
  bgmVolume: number;
  renderScene: (scene: ResolvedScene) => React.ReactNode;
}

const TimelineVideo: React.FC<TimelineVideoProps> = ({
  scenes,
  timing,
  bgmVolume,
  renderScene,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0b0b0e' }}>
      <Html5Audio src={staticFile(timing.bgmFile)} loop volume={bgmVolume} />

      {timing.hasVoiceover ? (
        <Html5Audio src={staticFile(timing.voiceoverFile)} volume={1.0} />
      ) : null}

      <Series>
        {scenes.map((scene) => {
          const content = renderScene(scene);
          if (!content) return null;
          return (
            <Series.Sequence
              key={scene.spec.id}
              durationInFrames={scene.durationInFrames}
            >
              {content}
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
    <TimelineVideo
      scenes={scenes}
      timing={timing}
      bgmVolume={bgmVolume}
      renderScene={(scene) => {
        const Component = sceneComponents[scene.spec.id];
        if (!Component) return null;
        return (
          <Component
            spec={scene.spec}
            timing={scene.timing}
            durationInFrames={scene.durationInFrames}
            accentColor={accentColor}
          />
        );
      }}
    />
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

function makeReelVideo(
  compositionId: CompositionId,
  sceneComponents: Record<string, React.FC<SceneProps>>
): React.FC<VideoCompositionProps> {
  return (props) => (
    <ReelVideo
      {...props}
      compositionId={compositionId}
      sceneComponents={sceneComponents}
    />
  );
}

export const MitosTutupAppVideo = makeReelVideo('MitosTutupAppReel', MITOS_TUTUP_APP_SCENES);
export const MitosMegapixelVideo = makeReelVideo('MitosMegapixelReel', MITOS_MEGAPIXEL_SCENES);
export const MitosIncognitoVideo = makeReelVideo('MitosIncognitoReel', MITOS_INCOGNITO_SCENES);
export const MitosKurangTidurVideo = makeReelVideo('MitosKurangTidurReel', MITOS_KURANG_TIDUR_SCENES);
export const MitosSikatGigiVideo = makeReelVideo('MitosSikatGigiReel', MITOS_SIKAT_GIGI_SCENES);
export const TipsAturan202020Video = makeReelVideo('TipsAturan202020Reel', TIPS_ATURAN_202020_SCENES);
export const TipsTidurCepatVideo = makeReelVideo('TipsTidurCepatReel', TIPS_TIDUR_CEPAT_SCENES);
export const TipsWifiLemotVideo = makeReelVideo('TipsWifiLemotReel', TIPS_WIFI_LEMOT_SCENES);
export const TipsAturGaji503020Video = makeReelVideo('TipsAturGaji503020Reel', TIPS_ATUR_GAJI_SCENES);
export const TipsSsdPenuhVideo = makeReelVideo('TipsSsdPenuhReel', TIPS_SSD_PENUH_SCENES);
export const NgakunyaMagangVideo = makeReelVideo('NgakunyaMagangReel', NGAKUNYA_MAGANG_SCENES);
export const BimaRevisiDikitVideo = makeReelVideo('BimaRevisiDikitReel', BIMA_REVISI_DIKIT_SCENES);
export const BimaKaosOblongVideo = makeReelVideo('BimaKaosOblongReel', BIMA_KAOS_OBLONG_SCENES);
export const BimaCalonMertuaVideo = makeReelVideo('BimaCalonMertuaReel', BIMA_CALON_MERTUA_SCENES);
export const TestrekPromoVideo = makeReelVideo('TestrekPromoReel', TESTREK_PROMO_SCENES);

export const Sample2TemplateVideo: React.FC<TemplateRuntimeProps> = (props) => {
  const runtime = resolveRuntimeManifestAndTiming(props, 'sample2-listicle');
  const { scenes, timing } = resolveScenesFromData(
    runtime.manifest,
    runtime.timing,
    runtime.manifest.fps
  );
  const s2 = runtime.sample2Data;
  const itemsBySceneId = new Map(
    s2.items.map((item, idx) => [item.sceneId, { item, idx }])
  );

  return (
    <TimelineVideo
      scenes={scenes}
      timing={timing}
      bgmVolume={props.bgmVolume ?? s2.bgmVolume ?? 0.14}
      renderScene={(scene, ) => {
        const baseProps: SceneProps = {
          spec: scene.spec,
          timing: scene.timing,
          durationInFrames: scene.durationInFrames,
          accentColor: props.accentColor ?? s2.accentColor ?? '#ff4f28',
        };
        if (scene.spec.id === '01-hook') {
          return (
            <Sample2HookScene
              {...baseProps}
              hookConfig={s2.hook}
              items={s2.items}
            />
          );
        }
        const entry = itemsBySceneId.get(scene.spec.id);
        if (entry) {
          return (
            <Sample2RepoScene
              {...baseProps}
              repoIndex={entry.idx}
              repoItem={entry.item}
              items={s2.items}
            />
          );
        }
        return (
          <Sample2OutroScene
            {...baseProps}
            outroConfig={s2.outro}
            items={s2.items}
          />
        );
      }}
    />
  );
};

export const Sample1TemplateVideo: React.FC<TemplateRuntimeProps> = (props) => {
  const runtime = resolveRuntimeManifestAndTiming(props, 'sample1-story');
  const { scenes, timing } = resolveScenesFromData(
    runtime.manifest,
    runtime.timing,
    runtime.manifest.fps
  );
  const blocks = runtime.sample1Blocks;

  return (
    <TimelineVideo
      scenes={scenes}
      timing={timing}
      bgmVolume={props.bgmVolume ?? 0.14}
      renderScene={(scene) => {
        const block = blocks[scene.spec.id] ?? {
          kind: 'code-card' as const,
          sceneId: scene.spec.id,
          windowTitle: runtime.manifest.title,
          lines: [scene.spec.spokenText],
        };
        return (
          <Sample1TemplateScene
            spec={scene.spec}
            timing={scene.timing}
            durationInFrames={scene.durationInFrames}
            accentColor={props.accentColor}
            block={block}
          />
        );
      }}
    />
  );
};

export const Sample3TemplateVideo: React.FC<TemplateRuntimeProps> = (props) => {
  const runtime = resolveRuntimeManifestAndTiming(props, 'sample3-hud');
  const { scenes, timing } = resolveScenesFromData(
    runtime.manifest,
    runtime.timing,
    runtime.manifest.fps
  );
  const s3 = runtime.sample3Data;

  return (
    <TimelineVideo
      scenes={scenes}
      timing={timing}
      bgmVolume={props.bgmVolume ?? 0.14}
      renderScene={(scene) => {
        const block = s3.blocks[scene.spec.id] ?? {
          kind: 'hero-route' as const,
          sceneId: scene.spec.id,
          eyebrow: 'HUD',
          title: runtime.manifest.title,
          calloutTitle: scene.spec.id,
          calloutSub: scene.spec.spokenText,
        };
        return (
          <Sample3TemplateScene
            spec={scene.spec}
            timing={scene.timing}
            durationInFrames={scene.durationInFrames}
            badgeTag={s3.badgeTag}
            brandTitle={s3.brandTitle}
            hudAccent={s3.accentColor}
            block={block}
          />
        );
      }}
    />
  );
};

export const Sample4TemplateVideo: React.FC<TemplateRuntimeProps> = (props) => {
  const runtime = resolveRuntimeManifestAndTiming(props, 'sample4-blueprint');
  const { scenes, timing } = resolveScenesFromData(
    runtime.manifest,
    runtime.timing,
    runtime.manifest.fps
  );
  const s4 = runtime.sample4Data;

  return (
    <TimelineVideo
      scenes={scenes}
      timing={timing}
      bgmVolume={props.bgmVolume ?? 0.14}
      renderScene={(scene) => {
        const fallbackHook = Object.values(s4.blocks)[0];
        const block = s4.blocks[scene.spec.id] ?? fallbackHook;
        return (
          <Sample4TemplateScene
            spec={scene.spec}
            timing={scene.timing}
            durationInFrames={scene.durationInFrames}
            shirtColor={s4.shirtColor}
            block={block}
          />
        );
      }}
    />
  );
};

export const Sample5TemplateVideo: React.FC<TemplateRuntimeProps> = (props) => {
  const runtime = resolveRuntimeManifestAndTiming(props, 'sample5-mythbuster');
  const { scenes, timing } = resolveScenesFromData(
    runtime.manifest,
    runtime.timing,
    runtime.manifest.fps
  );
  const s5 = runtime.sample5Data;

  return (
    <TimelineVideo
      scenes={scenes}
      timing={timing}
      bgmVolume={props.bgmVolume ?? 0.14}
      renderScene={(scene) => {
        const fallbackHook = Object.values(s5.blocks)[0];
        const block = s5.blocks[scene.spec.id] ?? fallbackHook;
        return (
          <Sample5TemplateScene
            spec={scene.spec}
            timing={scene.timing}
            durationInFrames={scene.durationInFrames}
            badgeTag={s5.badgeTag}
            headerRight={s5.headerRight}
            accentColor={s5.accentColor}
            block={block}
          />
        );
      }}
    />
  );
};
