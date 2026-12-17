import narrationManifest from './narrationManifest.json';
import timingRaw from '../../public/audio/timing.json';
import {
  SceneSpec,
  SceneSpecSchema,
  SceneTiming,
  TimingManifest,
  TimingManifestSchema,
} from './types';

export const FPS = narrationManifest.fps;
export const WIDTH = narrationManifest.width;
export const HEIGHT = narrationManifest.height;

export const SCENES: SceneSpec[] = narrationManifest.scenes.map((scene) =>
  SceneSpecSchema.parse(scene)
);

export const TIMING: TimingManifest = TimingManifestSchema.parse(timingRaw);

export interface ResolvedScene {
  spec: SceneSpec;
  timing: SceneTiming;
  startFrame: number;
  durationInFrames: number;
}

export function resolveScenes(fps: number = FPS): {
  scenes: ResolvedScene[];
  totalFrames: number;
  timing: TimingManifest;
} {
  let frameCursor = 0;
  const resolved: ResolvedScene[] = SCENES.map((spec) => {
    const timing = TIMING.scenes[spec.id] ?? {
      startSec: frameCursor / fps,
      durationSec: spec.defaultDurationSec,
      words: [],
    };
    const durationInFrames = Math.max(30, Math.round(timing.durationSec * fps));
    const entry: ResolvedScene = {
      spec,
      timing,
      startFrame: frameCursor,
      durationInFrames,
    };
    frameCursor += durationInFrames;
    return entry;
  });

  return {
    scenes: resolved,
    totalFrames: frameCursor,
    timing: TIMING,
  };
}
