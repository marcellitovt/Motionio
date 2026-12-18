import localAgentManifest from './manifests/LocalAgentReel.json';
import workflowManifest from './manifests/MotionioWorkflowReel.json';
import sample2Manifest from './manifests/Sample2AiReposReel.json';
import mitosTutupAppManifest from './manifests/MitosTutupAppReel.json';
import mitosMegapixelManifest from './manifests/MitosMegapixelReel.json';
import mitosIncognitoManifest from './manifests/MitosIncognitoReel.json';
import mitosKurangTidurManifest from './manifests/MitosKurangTidurReel.json';
import mitosSikatGigiManifest from './manifests/MitosSikatGigiReel.json';
import tipsAturan202020Manifest from './manifests/TipsAturan202020Reel.json';
import tipsTidurCepatManifest from './manifests/TipsTidurCepatReel.json';
import tipsWifiLemotManifest from './manifests/TipsWifiLemotReel.json';
import tipsAturGajiManifest from './manifests/TipsAturGaji503020Reel.json';
import tipsSsdPenuhManifest from './manifests/TipsSsdPenuhReel.json';
import ngakunyaMagangManifest from './manifests/NgakunyaMagangReel.json';
import bimaRevisiDikitManifest from './manifests/BimaRevisiDikitReel.json';
import bimaKaosOblongManifest from './manifests/BimaKaosOblongReel.json';
import bimaCalonMertuaManifest from './manifests/BimaCalonMertuaReel.json';
import testrekPromoManifest from './manifests/TestrekPromoReel.json';
import localAgentTimingRaw from '../../public/audio/LocalAgentReel/timing.json';
import workflowTimingRaw from '../../public/audio/MotionioWorkflowReel/timing.json';
import sample2TimingRaw from '../../public/audio/Sample2AiReposReel/timing.json';
import mitosTutupAppTimingRaw from '../../public/audio/MitosTutupAppReel/timing.json';
import mitosMegapixelTimingRaw from '../../public/audio/MitosMegapixelReel/timing.json';
import mitosIncognitoTimingRaw from '../../public/audio/MitosIncognitoReel/timing.json';
import mitosKurangTidurTimingRaw from '../../public/audio/MitosKurangTidurReel/timing.json';
import mitosSikatGigiTimingRaw from '../../public/audio/MitosSikatGigiReel/timing.json';
import tipsAturan202020TimingRaw from '../../public/audio/TipsAturan202020Reel/timing.json';
import tipsTidurCepatTimingRaw from '../../public/audio/TipsTidurCepatReel/timing.json';
import tipsWifiLemotTimingRaw from '../../public/audio/TipsWifiLemotReel/timing.json';
import tipsAturGajiTimingRaw from '../../public/audio/TipsAturGaji503020Reel/timing.json';
import tipsSsdPenuhTimingRaw from '../../public/audio/TipsSsdPenuhReel/timing.json';
import ngakunyaMagangTimingRaw from '../../public/audio/NgakunyaMagangReel/timing.json';
import bimaRevisiDikitTimingRaw from '../../public/audio/BimaRevisiDikitReel/timing.json';
import bimaKaosOblongTimingRaw from '../../public/audio/BimaKaosOblongReel/timing.json';
import bimaCalonMertuaTimingRaw from '../../public/audio/BimaCalonMertuaReel/timing.json';
import testrekPromoTimingRaw from '../../public/audio/TestrekPromoReel/timing.json';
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
  | 'LocalAgentReel'
  | 'MitosTutupAppReel'
  | 'MitosMegapixelReel'
  | 'MitosIncognitoReel'
  | 'MitosKurangTidurReel'
  | 'MitosSikatGigiReel'
  | 'TipsAturan202020Reel'
  | 'TipsTidurCepatReel'
  | 'TipsWifiLemotReel'
  | 'TipsAturGaji503020Reel'
  | 'TipsSsdPenuhReel'
  | 'NgakunyaMagangReel'
  | 'BimaRevisiDikitReel'
  | 'BimaKaosOblongReel'
  | 'BimaCalonMertuaReel'
  | 'TestrekPromoReel';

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
  MitosTutupAppReel: {
    manifest: mitosTutupAppManifest,
    timing: mitosTutupAppTimingRaw,
  },
  MitosMegapixelReel: {
    manifest: mitosMegapixelManifest,
    timing: mitosMegapixelTimingRaw,
  },
  MitosIncognitoReel: {
    manifest: mitosIncognitoManifest,
    timing: mitosIncognitoTimingRaw,
  },
  MitosKurangTidurReel: {
    manifest: mitosKurangTidurManifest,
    timing: mitosKurangTidurTimingRaw,
  },
  MitosSikatGigiReel: {
    manifest: mitosSikatGigiManifest,
    timing: mitosSikatGigiTimingRaw,
  },
  TipsAturan202020Reel: {
    manifest: tipsAturan202020Manifest,
    timing: tipsAturan202020TimingRaw,
  },
  TipsTidurCepatReel: {
    manifest: tipsTidurCepatManifest,
    timing: tipsTidurCepatTimingRaw,
  },
  TipsWifiLemotReel: {
    manifest: tipsWifiLemotManifest,
    timing: tipsWifiLemotTimingRaw,
  },
  TipsAturGaji503020Reel: {
    manifest: tipsAturGajiManifest,
    timing: tipsAturGajiTimingRaw,
  },
  TipsSsdPenuhReel: {
    manifest: tipsSsdPenuhManifest,
    timing: tipsSsdPenuhTimingRaw,
  },
  NgakunyaMagangReel: {
    manifest: ngakunyaMagangManifest,
    timing: ngakunyaMagangTimingRaw,
  },
  BimaRevisiDikitReel: {
    manifest: bimaRevisiDikitManifest,
    timing: bimaRevisiDikitTimingRaw,
  },
  BimaKaosOblongReel: {
    manifest: bimaKaosOblongManifest,
    timing: bimaKaosOblongTimingRaw,
  },
  BimaCalonMertuaReel: {
    manifest: bimaCalonMertuaManifest,
    timing: bimaCalonMertuaTimingRaw,
  },
  TestrekPromoReel: {
    manifest: testrekPromoManifest,
    timing: testrekPromoTimingRaw,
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
