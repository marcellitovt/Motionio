import localAgentManifest from './manifests/LocalAgentReel.json';
import workflowManifest from './manifests/MotionioWorkflowReel.json';
import sample2Manifest from './manifests/Sample2AiReposReel.json';
import localAgentTimingRaw from '../../public/audio/LocalAgentReel/timing.json';
import workflowTimingRaw from '../../public/audio/MotionioWorkflowReel/timing.json';
import sample2TimingRaw from '../../public/audio/Sample2AiReposReel/timing.json';
import {
  SceneSpec,
  SceneSpecSchema,
  SceneTiming,
  TimingManifest,
  TimingManifestSchema,
} from './types';

export type CompositionId =
  | 'Sample2AiReposReel'
  | 'MotionioWorkflowReel'
  | 'LocalAgentReel';

interface RawManifest {
  title: string;
  fps: number;
  width: number;
  height: number;
  scenes: unknown[];
}

const PROJECT_REGISTRY: Record<
  CompositionId,
  { manifest: RawManifest; timing: unknown }
> = {
  Sample2AiReposReel: {
    manifest: sample2Manifest,
    timing: sample2TimingRaw,
  },
  LocalAgentReel: {
    manifest: localAgentManifest,
    timing: localAgentTimingRaw,
  },
  MotionioWorkflowReel: {
    manifest: workflowManifest,
    timing: workflowTimingRaw,
  },
};

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export interface ResolvedScene {
  spec: SceneSpec;
  timing: SceneTiming;
  startFrame: number;
  durationInFrames: number;
}

export function resolveScenesFromData(
  manifest: RawManifest,
  rawTiming: unknown,
  fpsOverride?: number
): {
  scenes: ResolvedScene[];
  totalFrames: number;
  timing: TimingManifest;
  fps: number;
  width: number;
  height: number;
} {
  const fps = fpsOverride ?? manifest.fps;
  const specs: SceneSpec[] = manifest.scenes.map((scene) =>
    SceneSpecSchema.parse(scene)
  );
  const timing = TimingManifestSchema.parse(rawTiming);

  let frameCursor = 0;
  const resolved: ResolvedScene[] = specs.map((spec) => {
    const sceneTiming = timing.scenes[spec.id] ?? {
      startSec: frameCursor / fps,
      durationSec: spec.defaultDurationSec,
      words: [],
    };
    const durationInFrames = Math.max(30, Math.round(sceneTiming.durationSec * fps));
    const item: ResolvedScene = {
      spec,
      timing: sceneTiming,
      startFrame: frameCursor,
      durationInFrames,
    };
    frameCursor += durationInFrames;
    return item;
  });

  return {
    scenes: resolved,
    totalFrames: Math.max(30, frameCursor),
    timing,
    fps,
    width: manifest.width,
    height: manifest.height,
  };
}

export function resolveScenes(
  compositionId: CompositionId = 'LocalAgentReel',
  fpsOverride?: number
): {
  scenes: ResolvedScene[];
  totalFrames: number;
  timing: TimingManifest;
  fps: number;
  width: number;
  height: number;
} {
  const entry = PROJECT_REGISTRY[compositionId];
  return resolveScenesFromData(entry.manifest, entry.timing, fpsOverride);
}
