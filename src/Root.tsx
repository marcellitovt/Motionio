import React from 'react';
import { Composition } from 'remotion';
import { FPS, HEIGHT, resolveScenes, WIDTH } from './data/scriptLoader';
import { VideoCompositionPropsSchema } from './data/types';
import { LocalAgentVideo } from './Video';

export const RemotionRoot: React.FC = () => {
  const { totalFrames } = resolveScenes(FPS);

  return (
    <Composition
      id="LocalAgentReel"
      component={LocalAgentVideo}
      durationInFrames={totalFrames}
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
        const latest = resolveScenes(FPS);
        return {
          durationInFrames: latest.totalFrames,
          fps: FPS,
          width: WIDTH,
          height: HEIGHT,
        };
      }}
    />
  );
};
