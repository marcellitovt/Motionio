import { z } from 'zod';
import { SceneSpecSchema, TimingManifestSchema } from './types';

export const RepoFileItemSchema = z.object({
  name: z.string(),
  commit: z.string(),
  time: z.string(),
  isDir: z.boolean(),
});

export const RepoSwapItemSchema = z.object({
  index: z.number(),
  sceneId: z.string(),
  paidName: z.string(),
  paidPrice: z.string(),
  paidBg: z.string(),
  paidAccent: z.string(),
  ossName: z.string(),
  owner: z.string(),
  repo: z.string(),
  tagline: z.string(),
  about: z.string(),
  domain: z.string(),
  starsBefore: z.string(),
  starsAfter: z.string(),
  forks: z.string(),
  license: z.string(),
  topics: z.array(z.string()),
  files: z.array(RepoFileItemSchema),
  readmeTitle: z.string(),
  readmeDesc: z.string(),
  ossAccent: z.string(),
  paidIcon: z.string().optional(),
  ossIcon: z.string().optional(),
});
export type RepoSwapItemData = z.infer<typeof RepoSwapItemSchema>;

export const Sample2HookConfigSchema = z.object({
  badgeNumber: z.string(),
  highlightedLines: z.array(z.string()).min(1),
  plainMidLine: z.string(),
  highlightedMetric: z.string(),
  plainEndLine: z.string(),
});
export type Sample2HookConfig = z.infer<typeof Sample2HookConfigSchema>;

export const Sample2OutroConfigSchema = z.object({
  headerTitle: z.string(),
  badgeText: z.string(),
  barLeft: z.string(),
  barRight: z.string(),
  bannerText: z.string(),
  subPrefix: z.string(),
  subHighlight: z.string(),
});
export type Sample2OutroConfig = z.infer<typeof Sample2OutroConfigSchema>;

export const Sample2JobDataSchema = z.object({
  template: z.literal('sample2-listicle'),
  id: z.string(),
  enabled: z.boolean().optional(),
  outputFilename: z.string().optional(),
  accentColor: z.string().optional(),
  bgmVolume: z.number().min(0).max(1).optional(),
  hook: Sample2HookConfigSchema,
  items: z.array(RepoSwapItemSchema).min(1),
  outro: Sample2OutroConfigSchema,
});
export type Sample2JobData = z.infer<typeof Sample2JobDataSchema>;

const StampVariantSchema = z.enum(['green', 'red', 'gold', 'dark']);

export const Sample1ConverterBlockSchema = z.object({
  kind: z.literal('converter'),
  sceneId: z.string(),
  windowTitle: z.string().optional(),
  leftLabel: z.string(),
  leftSub: z.string(),
  leftBadge: z.string().optional(),
  rightLabel: z.string(),
  rightSub: z.string(),
  stampLabel: z.string(),
  stampVariant: StampVariantSchema.optional(),
});

export const Sample1StatGridBlockSchema = z.object({
  kind: z.literal('stat-grid'),
  sceneId: z.string(),
  headerTitle: z.string().optional(),
  bigNumber: z.string(),
  bigLabel: z.string(),
  cards: z
    .array(
      z.object({
        title: z.string(),
        subtitle: z.string(),
        badge: z.string().optional(),
      })
    )
    .min(1),
  stampLabel: z.string().optional(),
  stampVariant: StampVariantSchema.optional(),
});

export const Sample1CodeCardBlockSchema = z.object({
  kind: z.literal('code-card'),
  sceneId: z.string(),
  windowTitle: z.string(),
  statusText: z.string().optional(),
  statusColor: z.string().optional(),
  lines: z.array(z.string()).min(1),
  tags: z.array(z.string()).optional(),
  footerBadge: z.string().optional(),
});

export const Sample1NodeDiagramBlockSchema = z.object({
  kind: z.literal('node-diagram'),
  sceneId: z.string(),
  topPrompt: z.string().optional(),
  nodes: z
    .array(
      z.object({
        label: z.string(),
        sub: z.string(),
        icon: z.string().optional(),
        color: z.string().optional(),
      })
    )
    .min(2),
  windowTitle: z.string().optional(),
  tokens: z
    .array(
      z.object({
        label: z.string(),
        time: z.string().optional(),
      })
    )
    .optional(),
  statusBadge: z.string().optional(),
});

export const Sample1ClockRevealBlockSchema = z.object({
  kind: z.literal('clock-reveal'),
  sceneId: z.string(),
  leftTitle: z.string(),
  leftStat: z.string(),
  leftSub: z.string().optional(),
  rightTitle: z.string(),
  rightStat: z.string(),
  rightSub: z.string().optional(),
  stampLabel: z.string().optional(),
  stampVariant: StampVariantSchema.optional(),
});

export const Sample1CostFlipBlockSchema = z.object({
  kind: z.literal('cost-flip'),
  sceneId: z.string(),
  paidHeader: z.string(),
  paidAmount: z.number(),
  paidUnit: z.string().optional(),
  paidRows: z.array(z.string()).optional(),
  zeroLabel: z.string().optional(),
  perks: z.array(z.string()).min(1),
  stampLabel: z.string().optional(),
});

export const Sample1TwoCommandsBlockSchema = z.object({
  kind: z.literal('two-commands'),
  sceneId: z.string(),
  step1Command: z.string(),
  step2Command: z.string(),
  footerText: z.string().optional(),
});

export const Sample1GithubOutroBlockSchema = z.object({
  kind: z.literal('github-outro'),
  sceneId: z.string(),
  repoFullName: z.string(),
  repoDesc: z.string(),
  starsBefore: z.string(),
  starsAfter: z.string(),
  ctaUrl: z.string(),
  ctaLabel: z.string().optional(),
});

export const Sample1BlockSchema = z.discriminatedUnion('kind', [
  Sample1ConverterBlockSchema,
  Sample1StatGridBlockSchema,
  Sample1CodeCardBlockSchema,
  Sample1NodeDiagramBlockSchema,
  Sample1ClockRevealBlockSchema,
  Sample1CostFlipBlockSchema,
  Sample1TwoCommandsBlockSchema,
  Sample1GithubOutroBlockSchema,
]);
export type Sample1Block = z.infer<typeof Sample1BlockSchema>;

export const RawManifestSchema = z.object({
  title: z.string(),
  fps: z.number().default(30),
  width: z.number().default(1080),
  height: z.number().default(1920),
  scenes: z.array(SceneSpecSchema),
});
export type RawManifest = z.infer<typeof RawManifestSchema>;

export const Sample1StorySceneEntrySchema = SceneSpecSchema.extend({
  block: Sample1BlockSchema,
});
export type Sample1StorySceneEntry = z.infer<typeof Sample1StorySceneEntrySchema>;

export const Sample1JobDataSchema = z.object({
  template: z.literal('sample1-story'),
  id: z.string(),
  title: z.string(),
  enabled: z.boolean().optional(),
  outputFilename: z.string().optional(),
  accentColor: z.string().optional(),
  bgmVolume: z.number().min(0).max(1).optional(),
  fps: z.number().default(30),
  width: z.number().default(1080),
  height: z.number().default(1920),
  scenes: z.array(Sample1StorySceneEntrySchema).min(1),
});
export type Sample1JobData = z.infer<typeof Sample1JobDataSchema>;

export const Sample3HeroRouteBlockSchema = z.object({
  kind: z.literal('hero-route'),
  sceneId: z.string(),
  eyebrow: z.string(),
  title: z.string(),
  calloutTitle: z.string(),
  calloutSub: z.string(),
  waypoints: z.array(z.tuple([z.number(), z.number()])).optional(),
});

export const Sample3MeterSegmentsBlockSchema = z.object({
  kind: z.literal('meter-segments'),
  sceneId: z.string(),
  title: z.string(),
  eyebrow: z.string(),
  minLabel: z.string(),
  maxLabel: z.string(),
  segments: z.array(z.string()).min(2),
  metricPrefix: z.string(),
  metricHighlight: z.string(),
});

export const Sample3NodeTraceBlockSchema = z.object({
  kind: z.literal('node-trace'),
  sceneId: z.string(),
  title: z.string(),
  subTitle: z.string(),
  nodes: z.array(z.string()).min(2),
  ruleTitle: z.string(),
  ruleSub: z.string(),
});

export const Sample3RadarCardBlockSchema = z.object({
  kind: z.literal('radar-card'),
  sceneId: z.string(),
  eyebrow: z.string(),
  title: z.string(),
  accentTitle: z.string(),
  descLines: z.array(z.string()),
  pulseLabel: z.string(),
});

export const Sample3SplitLoadoutBlockSchema = z.object({
  kind: z.literal('split-loadout'),
  sceneId: z.string(),
  eyebrow: z.string(),
  title: z.string(),
  accentTitle: z.string(),
  leftIcon: z.string(),
  leftLabel: z.string(),
  rightIcon: z.string(),
  rightLabel: z.string(),
  footerLine: z.string(),
});

export const Sample3CtaOutroBlockSchema = z.object({
  kind: z.literal('cta-outro'),
  sceneId: z.string(),
  questionTop: z.string(),
  questionHighlight: z.string(),
  row1Icon: z.string(),
  row1Title: z.string(),
  row1Highlight: z.string(),
  row2Icon: z.string(),
  row2Title: z.string(),
  row2Sub: z.string(),
});

export const Sample3BlockSchema = z.discriminatedUnion('kind', [
  Sample3HeroRouteBlockSchema,
  Sample3MeterSegmentsBlockSchema,
  Sample3NodeTraceBlockSchema,
  Sample3RadarCardBlockSchema,
  Sample3SplitLoadoutBlockSchema,
  Sample3CtaOutroBlockSchema,
]);
export type Sample3Block = z.infer<typeof Sample3BlockSchema>;

export const Sample3HudDataSchema = z.object({
  badgeTag: z.string().default('GUIDE'),
  brandTitle: z.string().default('MOTIONIO TACTICAL GUIDE'),
  accentColor: z.string().default('#b8ff28'),
  blocks: z.record(z.string(), Sample3BlockSchema),
});
export type Sample3HudData = z.infer<typeof Sample3HudDataSchema>;

export const Sample4BarItemSchema = z.object({
  heightPct: z.number().min(5).max(100),
  color: z.string(),
  shape: z.enum(['block', 'ramp']).optional(),
});

export const Sample4ChecklistItemSchema = z.object({
  index: z.number(),
  title: z.string(),
  bars: z.array(Sample4BarItemSchema).min(2),
});

export const Sample4ChecklistHookBlockSchema = z.object({
  kind: z.literal('checklist-hook'),
  sceneId: z.string(),
  eyebrow: z.string(),
  title: z.string(),
  highlightTitle: z.string(),
  highlightColor: z.string().optional(),
  items: z.array(Sample4ChecklistItemSchema).min(2),
});

export const Sample4IntervalSprintBlockSchema = z.object({
  kind: z.literal('interval-sprint'),
  sceneId: z.string(),
  stepTag: z.string(),
  title: z.string(),
  highlightTitle: z.string(),
  accentColor: z.string(),
  pills: z
    .array(
      z.object({
        label: z.string(),
        color: z.string(),
      })
    )
    .min(1),
  counterPrefix: z.string().default('STEP'),
  bars: z.array(Sample4BarItemSchema).min(2),
  slopeDeg: z.number().default(0),
  proofHeader: z.string(),
  proofMetric: z.string(),
  proofSource: z.string(),
});

export const Sample4ChecklistOutroBlockSchema = z.object({
  kind: z.literal('checklist-outro'),
  sceneId: z.string(),
  eyebrow: z.string(),
  title: z.string(),
  highlightTitle: z.string(),
  highlightIndex: z.number().default(4),
  items: z.array(Sample4ChecklistItemSchema).min(2),
  commentTop: z.string().default('COMMENT'),
  commentKeyword: z.string().default('WORKFLOW'),
  sheetHeader: z.string(),
  sheetTitle: z.string(),
  sheetRows: z.array(
    z.object({
      day: z.string(),
      cells: z.array(
        z.object({
          label: z.string(),
          color: z.string(),
          textColor: z.string().optional(),
        })
      ),
    })
  ),
});

export const Sample4BlockSchema = z.discriminatedUnion('kind', [
  Sample4ChecklistHookBlockSchema,
  Sample4IntervalSprintBlockSchema,
  Sample4ChecklistOutroBlockSchema,
]);
export type Sample4Block = z.infer<typeof Sample4BlockSchema>;

export const Sample4BlueprintDataSchema = z.object({
  shirtColor: z.string().default('#ef4444'),
  blocks: z.record(z.string(), Sample4BlockSchema),
});
export type Sample4BlueprintData = z.infer<typeof Sample4BlueprintDataSchema>;

export const Sample5MythHookBlockSchema = z.object({
  kind: z.literal('myth-hook'),
  sceneId: z.string(),
  claimTag: z.string(),
  headline: z.string(),
  highlightPhrase: z.string(),
  subNote: z.string(),
  questionBadge: z.string().default('MITOS ATAU FAKTA?'),
});

export const Sample5MythVerdictBlockSchema = z.object({
  kind: z.literal('myth-verdict'),
  sceneId: z.string(),
  mythTitle: z.string(),
  mythQuote: z.string(),
  stampText: z.string().default('MITOS'),
  verdictVariant: z.enum(['red', 'green']).default('red'),
  factTag: z.string(),
  factAnswer: z.string(),
  factDetail: z.string(),
});

export const Sample5FactEvidenceBlockSchema = z.object({
  kind: z.literal('fact-evidence'),
  sceneId: z.string(),
  headerLabel: z.string(),
  keyStat: z.string(),
  keyLabel: z.string(),
  points: z
    .array(
      z.object({
        icon: z.string().optional(),
        title: z.string(),
        sub: z.string(),
      })
    )
    .min(2),
});

export const Sample5DailyRuleCtaBlockSchema = z.object({
  kind: z.literal('daily-rule-cta'),
  sceneId: z.string(),
  headerLabel: z.string(),
  rules: z.array(z.string()).min(2),
  ctaText: z.string(),
  ctaBadge: z.string(),
});

export const Sample5BlockSchema = z.discriminatedUnion('kind', [
  Sample5MythHookBlockSchema,
  Sample5MythVerdictBlockSchema,
  Sample5FactEvidenceBlockSchema,
  Sample5DailyRuleCtaBlockSchema,
]);
export type Sample5Block = z.infer<typeof Sample5BlockSchema>;

export const Sample5MythDataSchema = z.object({
  badgeTag: z.string().default('CEK FAKTA'),
  headerRight: z.string().default('EDISI HARIAN'),
  accentColor: z.string().default('#dc2626'),
  blocks: z.record(z.string(), Sample5BlockSchema),
});
export type Sample5MythData = z.infer<typeof Sample5MythDataSchema>;

export const TemplateRuntimePropsSchema = z.object({
  jobId: z.string().default('template-preview'),
  manifest: RawManifestSchema.optional(),
  timing: TimingManifestSchema.optional(),
  sample2Data: Sample2JobDataSchema.optional(),
  sample1Blocks: z.record(z.string(), Sample1BlockSchema).optional(),
  sample3Data: Sample3HudDataSchema.optional(),
  sample4Data: Sample4BlueprintDataSchema.optional(),
  sample5Data: Sample5MythDataSchema.optional(),
  accentColor: z.string().default('#ff4f28'),
  bgmVolume: z.number().min(0).max(1).default(0.14),
  showWatermark: z.boolean().default(false),
});
export type TemplateRuntimeProps = z.infer<typeof TemplateRuntimePropsSchema>;
