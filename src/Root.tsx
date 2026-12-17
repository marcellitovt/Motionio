import React from 'react';
import { Composition } from 'remotion';
import { CompositionId, FPS, HEIGHT, resolveScenes, WIDTH } from './data/scriptLoader';
import { VideoCompositionProps, VideoCompositionPropsSchema } from './data/types';
import { LocalAgentVideo, MotionioWorkflowVideo, Sample2AiReposVideo } from './Video';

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
    </>
  );
};
