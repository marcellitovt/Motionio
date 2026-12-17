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
import { resolveRuntimeManifestAndTiming } from './data/templateDefaults';
import { VideoCompositionProps, VideoCompositionPropsSchema } from './data/types';
import {
  LocalAgentVideo,
  MotionioWorkflowVideo,
  Sample1TemplateVideo,
  Sample2AiReposVideo,
  Sample2TemplateVideo,
} from './Video';

interface ReelEntry {
  id: CompositionId;
  component: React.FC<VideoCompositionProps>;
}

const REELS: ReelEntry[] = [
  { id: 'Sample2AiReposReel', component: Sample2AiReposVideo },
  { id: 'MotionioWorkflowReel', component: MotionioWorkflowVideo },
  { id: 'LocalAgentReel', component: LocalAgentVideo },
];

export const RemotionRoot: React.FC = () => {
  const sample2Preview = resolveScenesFromData(
    ...(() => {
      const rt = resolveRuntimeManifestAndTiming(
        { jobId: 'sample2-template-preview', accentColor: '#ff4f28', bgmVolume: 0.14, showWatermark: false },
        'sample2-listicle'
      );
      return [rt.manifest, rt.timing, FPS] as const;
    })()
  );

  const sample1Preview = resolveScenesFromData(
    ...(() => {
      const rt = resolveRuntimeManifestAndTiming(
        { jobId: 'sample1-template-preview', accentColor: '#ff4f28', bgmVolume: 0.14, showWatermark: false },
        'sample1-story'
      );
      return [rt.manifest, rt.timing, FPS] as const;
    })()
  );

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
              accentColor: '#ff4f28',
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

      <Composition
        id="Sample2Template"
        component={Sample2TemplateVideo}
        durationInFrames={sample2Preview.totalFrames}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        schema={TemplateRuntimePropsSchema}
        defaultProps={{
          jobId: 'sample2-template-preview',
          accentColor: '#ff4f28',
          bgmVolume: 0.14,
          showWatermark: false,
        }}
        calculateMetadata={async ({ props }: { props: TemplateRuntimeProps }) => {
          const runtime = resolveRuntimeManifestAndTiming(props, 'sample2-listicle');
          const resolved = resolveScenesFromData(runtime.manifest, runtime.timing, runtime.manifest.fps);
          return {
            durationInFrames: resolved.totalFrames,
            fps: resolved.fps,
            width: resolved.width,
            height: resolved.height,
          };
        }}
      />

      <Composition
        id="Sample1Template"
        component={Sample1TemplateVideo}
        durationInFrames={sample1Preview.totalFrames}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        schema={TemplateRuntimePropsSchema}
        defaultProps={{
          jobId: 'sample1-template-preview',
          accentColor: '#ff4f28',
          bgmVolume: 0.14,
          showWatermark: false,
        }}
        calculateMetadata={async ({ props }: { props: TemplateRuntimeProps }) => {
          const runtime = resolveRuntimeManifestAndTiming(props, 'sample1-story');
          const resolved = resolveScenesFromData(runtime.manifest, runtime.timing, runtime.manifest.fps);
          return {
            durationInFrames: resolved.totalFrames,
            fps: resolved.fps,
            width: resolved.width,
            height: resolved.height,
          };
        }}
      />
    </>
  );
};
