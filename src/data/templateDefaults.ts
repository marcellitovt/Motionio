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
  Sample3HudData,
  Sample4BlueprintData,
  Sample5MythData,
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

export const DEFAULT_SAMPLE3_DATA: Sample3HudData = {
  badgeTag: 'TACTICAL',
  brandTitle: 'MOTIONIO PIPELINE GUIDE',
  accentColor: '#b8ff28',
  blocks: {
    '01-hero': {
      kind: 'hero-route',
      sceneId: '01-hero',
      eyebrow: 'T4 GPU',
      title: 'AI VIDEO GUIDE',
      calloutTitle: '3 RULES',
      calloutSub: '| REMOTION + KOKORO + WHISPER · $0 CLOUD CREDITS',
    },
    '02-meter': {
      kind: 'meter-segments',
      sceneId: '02-meter',
      title: '1. VRAM BUDGET',
      eyebrow: '| COLAB T4 ALLOCATION',
      minLabel: '0 GB',
      maxLabel: '15 GB MAX',
      segments: ['KOKORO', 'WHISPER', 'CHROME', 'NVENC'],
      metricPrefix: '1080P REEL',
      metricHighlight: '$0 CLOUD',
    },
  },
};

export const DEFAULT_SAMPLE4_DATA: Sample4BlueprintData = {
  shirtColor: '#ef4444',
  blocks: {
    '01-hook': {
      kind: 'checklist-hook',
      sceneId: '01-hook',
      eyebrow: 'AI ENGINEERING',
      title: 'One workflow',
      highlightTitle: 'per sprint.',
      highlightColor: '#ef4444',
      items: [
        {
          index: 1,
          title: 'Spec before code',
          bars: [
            { heightPct: 85, color: '#ef4444' },
            { heightPct: 30, color: '#16a34a' },
            { heightPct: 85, color: '#ef4444' },
          ],
        },
        {
          index: 2,
          title: 'Test-first loop',
          bars: [
            { heightPct: 60, color: '#f97316', shape: 'ramp' },
            { heightPct: 75, color: '#f97316', shape: 'ramp' },
            { heightPct: 90, color: '#f97316', shape: 'ramp' },
          ],
        },
      ],
    },
    '02-step': {
      kind: 'interval-sprint',
      sceneId: '02-step',
      stepTag: '1 OF 2',
      title: 'Spec before',
      highlightTitle: 'code',
      accentColor: '#ef4444',
      pills: [
        { label: '5 MIN PLAN', color: '#ef4444' },
        { label: 'ZERO DRIFT', color: '#16a34a' },
      ],
      counterPrefix: 'STEP',
      bars: [
        { heightPct: 88, color: '#ef4444' },
        { heightPct: 32, color: '#16a34a' },
        { heightPct: 88, color: '#ef4444' },
        { heightPct: 32, color: '#16a34a' },
      ],
      slopeDeg: 0,
      proofHeader: 'REDUCES REWORK',
      proofMetric: '3X FEWER RETRIES',
      proofSource: 'Agent Sprint Benchmark',
    },
  },
};

export const DEFAULT_SAMPLE5_DATA: Sample5MythData = {
  badgeTag: 'CEK FAKTA',
  headerRight: 'EDISI HARIAN',
  accentColor: '#dc2626',
  blocks: {
    '01-hook': {
      kind: 'myth-hook',
      sceneId: '01-hook',
      claimTag: 'MITOS POPULER',
      headline: 'Cas HP semalaman',
      highlightPhrase: 'merusak baterai?',
      subNote: 'Sering didengar, jarang dicek faktanya.',
      questionBadge: 'MITOS ATAU FAKTA?',
    },
    '02-verdict': {
      kind: 'myth-verdict',
      sceneId: '02-verdict',
      mythTitle: 'ANGGAPAN UMUM',
      mythQuote: '"Listrik terus masuk sampai baterai meledak."',
      stampText: 'MITOS',
      verdictVariant: 'red',
      factTag: 'FAKTA TEKNIS',
      factAnswer: 'Chip PMIC otomatis memutus arus saat 100%.',
      factDetail: 'Smartphone modern mengatur trickle charge dengan aman.',
    },
  },
};

function buildPreviewTiming(scenesInput: Array<{ id: string; defaultDurationSec: number; spokenText: string }>): {
  manifest: RawManifest;
  timing: TimingManifest;
} {
  let cursor = 0;
  const scenesMap: TimingManifest['scenes'] = {};
  const specs = scenesInput.map((sc) =>
    SceneSpecSchema.parse({
      id: sc.id,
      theme: 'dark',
      defaultDurationSec: sc.defaultDurationSec,
      spokenText: sc.spokenText,
      captionGroups: [],
      sfx: [],
    })
  );
  for (const sc of specs) {
    scenesMap[sc.id] = {
      startSec: Number(cursor.toFixed(3)),
      durationSec: sc.defaultDurationSec,
      words: [],
    };
    cursor += sc.defaultDurationSec;
  }
  return {
    manifest: {
      title: 'Template Preview',
      fps: 30,
      width: 1080,
      height: 1920,
      scenes: specs,
    },
    timing: {
      hasVoiceover: false,
      voiceoverFile: WORKFLOW_TIMING_PARSED.voiceoverFile,
      bgmFile: WORKFLOW_TIMING_PARSED.bgmFile,
      customAssets: [],
      totalDurationSec: Number(cursor.toFixed(3)),
      scenes: scenesMap,
    },
  };
}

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

export function getFallbackSample3Props(): {
  manifest: RawManifest;
  timing: TimingManifest;
  sample3Data: Sample3HudData;
} {
  const base = buildPreviewTiming([
    {
      id: '01-hero',
      defaultDurationSec: 4.0,
      spokenText: 'Three architecture rules for zero dollar AI reels on Colab T4.',
    },
    {
      id: '02-meter',
      defaultDurationSec: 4.0,
      spokenText: 'Keep every stage under fifteen gigabytes of T4 VRAM.',
    },
  ]);
  return { ...base, sample3Data: DEFAULT_SAMPLE3_DATA };
}

export function getFallbackSample4Props(): {
  manifest: RawManifest;
  timing: TimingManifest;
  sample4Data: Sample4BlueprintData;
} {
  const base = buildPreviewTiming([
    {
      id: '01-hook',
      defaultDurationSec: 4.0,
      spokenText: 'Two high leverage coding workflows that cut rework.',
    },
    {
      id: '02-step',
      defaultDurationSec: 4.0,
      spokenText: 'Number one: write a tight spec before letting agents edit files.',
    },
  ]);
  return { ...base, sample4Data: DEFAULT_SAMPLE4_DATA };
}

export function getFallbackSample5Props(): {
  manifest: RawManifest;
  timing: TimingManifest;
  sample5Data: Sample5MythData;
} {
  const base = buildPreviewTiming([
    {
      id: '01-hook',
      defaultDurationSec: 4.0,
      spokenText: 'Katanya cas HP semalaman bikin baterai rusak, benarkah?',
    },
    {
      id: '02-verdict',
      defaultDurationSec: 4.0,
      spokenText: 'Faktanya, chip manajemen daya memutus arus penuh secara otomatis.',
    },
  ]);
  return { ...base, sample5Data: DEFAULT_SAMPLE5_DATA };
}

export type FallbackTemplateKind =
  | 'sample2-listicle'
  | 'sample1-story'
  | 'sample3-hud'
  | 'sample4-blueprint'
  | 'sample5-mythbuster';

export function resolveRuntimeManifestAndTiming(
  props: TemplateRuntimeProps,
  kind: FallbackTemplateKind
): {
  manifest: RawManifest;
  timing: TimingManifest;
  sample2Data: Sample2JobData;
  sample1Blocks: Record<string, Sample1Block>;
  sample3Data: Sample3HudData;
  sample4Data: Sample4BlueprintData;
  sample5Data: Sample5MythData;
} {
  const s2Fallback = getFallbackSample2Props();
  const s1Fallback = getFallbackSample1Props();
  const s3Fallback = getFallbackSample3Props();
  const s4Fallback = getFallbackSample4Props();
  const s5Fallback = getFallbackSample5Props();

  const defaultByKind =
    kind === 'sample2-listicle'
      ? s2Fallback
      : kind === 'sample1-story'
        ? s1Fallback
        : kind === 'sample3-hud'
          ? s3Fallback
          : kind === 'sample4-blueprint'
            ? s4Fallback
            : s5Fallback;

  return {
    manifest: props.manifest ?? defaultByKind.manifest,
    timing: props.timing ?? defaultByKind.timing,
    sample2Data: props.sample2Data ?? s2Fallback.sample2Data,
    sample1Blocks: props.sample1Blocks ?? s1Fallback.sample1Blocks,
    sample3Data: props.sample3Data ?? s3Fallback.sample3Data,
    sample4Data: props.sample4Data ?? s4Fallback.sample4Data,
    sample5Data: props.sample5Data ?? s5Fallback.sample5Data,
  };
}
