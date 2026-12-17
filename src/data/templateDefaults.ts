import sample2Manifest from './manifests/Sample2AiReposReel.json';
import sample2TimingRaw from '../../public/audio/Sample2AiReposReel/timing.json';
import workflowManifest from './manifests/MotionioWorkflowReel.json';
import workflowTimingRaw from '../../public/audio/MotionioWorkflowReel/timing.json';
import { SAMPLE2_REPOS } from './sample2Repos';
import {
  RawManifest,
  RawManifestSchema,
  Sample1Block,
  Sample2JobData,
  TemplateRuntimeProps,
} from './queueTypes';
import { SceneSpecSchema, TimingManifest, TimingManifestSchema } from './types';

export const DEFAULT_SAMPLE2_DATA: Sample2JobData = {
  template: 'sample2-listicle',
  id: 'sample2-template-preview',
  accentColor: '#ff4f28',
  bgmVolume: 0.14,
  hook: {
    badgeNumber: String(SAMPLE2_REPOS.length),
    highlightedLines: ['AI GitHub', 'repos'],
    plainMidLine: 'that replace',
    highlightedMetric: '$7,000+/yr',
    plainEndLine: 'of paid AI tools',
  },
  items: SAMPLE2_REPOS,
  outro: {
    headerTitle: 'Save & Star',
    badgeText: '100% FREE',
    barLeft: 'marcellitovt / Motionio',
    barRight: 'GitHub',
    bannerText: `${SAMPLE2_REPOS.length} AI REPOS`,
    subPrefix: '+ zero subs · ',
    subHighlight: 'links in bio',
  },
};

const WORKFLOW_SCENES_PREVIEW = workflowManifest.scenes.slice(0, 3);
const WORKFLOW_TIMING_PARSED = TimingManifestSchema.parse(workflowTimingRaw);

export const DEFAULT_SAMPLE1_BLOCKS: Record<string, Sample1Block> = {
  [WORKFLOW_SCENES_PREVIEW[0].id]: {
    kind: 'converter',
    sceneId: WORKFLOW_SCENES_PREVIEW[0].id,
    windowTitle: 'motionio-template-preview',
    leftBadge: 'JSON DATA',
    leftLabel: 'Queue Job',
    leftSub: 'queue/*.json',
    rightLabel: 'Remotion Reel',
    rightSub: '1080x1920 @ 30fps',
    stampLabel: 'AUTO-GENERATED',
    stampVariant: 'green',
  },
  [WORKFLOW_SCENES_PREVIEW[1].id]: {
    kind: 'cost-flip',
    sceneId: WORKFLOW_SCENES_PREVIEW[1].id,
    paidHeader: 'MANUAL VIDEO PRODUCTION',
    paidAmount: 99,
    paidUnit: '/ month',
    paidRows: ['Per-video export limits', 'Seat licenses', 'Watermark upsells'],
    zeroLabel: 'Unlimited JSON-driven renders',
    perks: ['Drop queue JSON in Drive', 'GPU-accelerated Colab batching', 'Resume-safe MP4 outputs'],
    stampLabel: 'ZERO CODE',
  },
  [WORKFLOW_SCENES_PREVIEW[2].id]: {
    kind: 'github-outro',
    sceneId: WORKFLOW_SCENES_PREVIEW[2].id,
    repoFullName: 'marcellitovt / Motionio',
    repoDesc: 'Batch Remotion + Kokoro + Colab GPU Reels',
    starsBefore: '1.2k',
    starsAfter: '1.3k',
    ctaUrl: 'github.com/marcellitovt/Motionio',
    ctaLabel: 'Star Repo',
  },
};

export function getFallbackSample2Props(): {
  manifest: RawManifest;
  timing: TimingManifest;
  sample2Data: Sample2JobData;
} {
  return {
    manifest: RawManifestSchema.parse(sample2Manifest),
    timing: TimingManifestSchema.parse(sample2TimingRaw),
    sample2Data: DEFAULT_SAMPLE2_DATA,
  };
}

export function getFallbackSample1Props(): {
  manifest: RawManifest;
  timing: TimingManifest;
  sample1Blocks: Record<string, Sample1Block>;
} {
  let cursor = 0;
  const scenes: TimingManifest['scenes'] = {};
  for (const sc of WORKFLOW_SCENES_PREVIEW) {
    const existing = WORKFLOW_TIMING_PARSED.scenes[sc.id];
    const dur = existing?.durationSec ?? sc.defaultDurationSec;
    scenes[sc.id] = {
      startSec: Number(cursor.toFixed(3)),
      durationSec: dur,
      words: existing?.words ?? [],
    };
    cursor += dur;
  }

  return {
    manifest: {
      title: 'Sample1Template Preview',
      fps: workflowManifest.fps,
      width: workflowManifest.width,
      height: workflowManifest.height,
      scenes: WORKFLOW_SCENES_PREVIEW.map((sc) => SceneSpecSchema.parse(sc)),
    },
    timing: {
      hasVoiceover: false,
      voiceoverFile: WORKFLOW_TIMING_PARSED.voiceoverFile,
      bgmFile: WORKFLOW_TIMING_PARSED.bgmFile,
      customAssets: [],
      totalDurationSec: Number(cursor.toFixed(3)),
      scenes,
    },
    sample1Blocks: DEFAULT_SAMPLE1_BLOCKS,
  };
}

export type FallbackTemplateKind = 'sample2-listicle' | 'sample1-story';

export function resolveRuntimeManifestAndTiming(
  props: TemplateRuntimeProps,
  kind: FallbackTemplateKind
): {
  manifest: RawManifest;
  timing: TimingManifest;
  sample2Data: Sample2JobData;
  sample1Blocks: Record<string, Sample1Block>;
} {
  const s2Fallback = getFallbackSample2Props();
  const s1Fallback = getFallbackSample1Props();
  const manifest = props.manifest ?? (kind === 'sample2-listicle' ? s2Fallback.manifest : s1Fallback.manifest);
  const timing = props.timing ?? (kind === 'sample2-listicle' ? s2Fallback.timing : s1Fallback.timing);
  return {
    manifest,
    timing,
    sample2Data: props.sample2Data ?? s2Fallback.sample2Data,
    sample1Blocks: props.sample1Blocks ?? s1Fallback.sample1Blocks,
  };
}
