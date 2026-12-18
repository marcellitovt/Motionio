import React from 'react';
import { Composition } from 'remotion';
import {
  TemplateRuntimeProps,
  TemplateRuntimePropsSchema,
} from './data/queueTypes';
import {
  CompositionId,
  FPS,
  HEIGHT,
  resolveScenes,
  resolveScenesFromData,
  WIDTH,
} from './data/scriptLoader';
import {
  FallbackTemplateKind,
  resolveRuntimeManifestAndTiming,
} from './data/templateDefaults';
import { VideoCompositionProps, VideoCompositionPropsSchema } from './data/types';
import {
  BimaCalonMertuaVideo,
  BimaKaosOblongVideo,
  BimaRevisiDikitVideo,
  LocalAgentVideo,
  MitosIncognitoVideo,
  MitosKurangTidurVideo,
  MitosMegapixelVideo,
  MitosSikatGigiVideo,
  MitosTutupAppVideo,
  MotionioWorkflowVideo,
  NgakunyaMagangVideo,
  Sample1TemplateVideo,
  Sample2AiReposVideo,
  Sample2TemplateVideo,
  Sample3TemplateVideo,
  Sample4TemplateVideo,
  Sample5TemplateVideo,
  TestrekPromoVideo,
  TipsAturan202020Video,
  TipsAturGaji503020Video,
  TipsSsdPenuhVideo,
  TipsTidurCepatVideo,
  TipsWifiLemotVideo,
} from './Video';

interface ReelEntry {
  id: CompositionId;
  component: React.FC<VideoCompositionProps>;
}

const REELS: ReelEntry[] = [
  { id: 'Sample2AiReposReel', component: Sample2AiReposVideo },
  { id: 'MotionioWorkflowReel', component: MotionioWorkflowVideo },
  { id: 'LocalAgentReel', component: LocalAgentVideo },
  { id: 'MitosTutupAppReel', component: MitosTutupAppVideo },
  { id: 'MitosMegapixelReel', component: MitosMegapixelVideo },
  { id: 'MitosIncognitoReel', component: MitosIncognitoVideo },
  { id: 'MitosKurangTidurReel', component: MitosKurangTidurVideo },
  { id: 'MitosSikatGigiReel', component: MitosSikatGigiVideo },
  { id: 'TipsAturan202020Reel', component: TipsAturan202020Video },
  { id: 'TipsTidurCepatReel', component: TipsTidurCepatVideo },
  { id: 'TipsWifiLemotReel', component: TipsWifiLemotVideo },
  { id: 'TipsAturGaji503020Reel', component: TipsAturGaji503020Video },
  { id: 'TipsSsdPenuhReel', component: TipsSsdPenuhVideo },
  { id: 'NgakunyaMagangReel', component: NgakunyaMagangVideo },
  { id: 'BimaRevisiDikitReel', component: BimaRevisiDikitVideo },
  { id: 'BimaKaosOblongReel', component: BimaKaosOblongVideo },
  { id: 'BimaCalonMertuaReel', component: BimaCalonMertuaVideo },
  { id: 'TestrekPromoReel', component: TestrekPromoVideo },
];

interface TemplateEntry {
  id: string;
  kind: FallbackTemplateKind;
  defaultJobId: string;
  component: React.FC<TemplateRuntimeProps>;
}

const TEMPLATES: TemplateEntry[] = [
  {
    id: 'Sample2Template',
    kind: 'sample2-listicle',
    defaultJobId: 'sample2-template-preview',
    component: Sample2TemplateVideo,
  },
  {
    id: 'Sample1Template',
    kind: 'sample1-story',
    defaultJobId: 'sample1-template-preview',
    component: Sample1TemplateVideo,
  },
  {
    id: 'Sample3Template',
    kind: 'sample3-hud',
    defaultJobId: 'sample3-template-preview',
    component: Sample3TemplateVideo,
  },
  {
    id: 'Sample4Template',
    kind: 'sample4-blueprint',
    defaultJobId: 'sample4-template-preview',
    component: Sample4TemplateVideo,
  },
  {
    id: 'Sample5Template',
    kind: 'sample5-mythbuster',
    defaultJobId: 'sample5-template-preview',
    component: Sample5TemplateVideo,
  },
];

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {REELS.map(({ id, component }) => {
        const initial = resolveScenes(id, FPS);
        return (
          <Composition
            key={id}
            id={id}
            component={component}
            durationInFrames={initial.totalFrames}
            fps={FPS}
            width={WIDTH}
            height={HEIGHT}
            schema={VideoCompositionPropsSchema}
            defaultProps={{
              accentColor: id === 'TestrekPromoReel' ? '#7127ba' : '#ff4f28',
              bgmVolume: 0.12,
              showWatermark: false,
            }}
            calculateMetadata={async () => {
              const latest = resolveScenes(id, FPS);
              return {
                durationInFrames: latest.totalFrames,
                fps: latest.fps,
                width: latest.width,
                height: latest.height,
              };
            }}
          />
        );
      })}

      {TEMPLATES.map(({ id, kind, defaultJobId, component }) => {
        const baseDefaults: TemplateRuntimeProps = {
          jobId: defaultJobId,
          accentColor: '#ff4f28',
          bgmVolume: 0.14,
          showWatermark: false,
        };
        const rt = resolveRuntimeManifestAndTiming(baseDefaults, kind);
        const preview = resolveScenesFromData(rt.manifest, rt.timing, rt.manifest.fps);

        return (
          <Composition
            key={id}
            id={id}
            component={component}
            durationInFrames={preview.totalFrames}
            fps={preview.fps}
            width={preview.width}
            height={preview.height}
            schema={TemplateRuntimePropsSchema}
            defaultProps={baseDefaults}
            calculateMetadata={async ({ props }: { props: TemplateRuntimeProps }) => {
              const runtime = resolveRuntimeManifestAndTiming(props, kind);
              const resolved = resolveScenesFromData(
                runtime.manifest,
                runtime.timing,
                runtime.manifest.fps
              );
              return {
                durationInFrames: resolved.totalFrames,
                fps: resolved.fps,
                width: resolved.width,
                height: resolved.height,
              };
            }}
          />
        );
      })}
    </>
  );
};
