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

export const TemplateRuntimePropsSchema = z.object({
  jobId: z.string().default('template-preview'),
  manifest: RawManifestSchema.optional(),
  timing: TimingManifestSchema.optional(),
  sample2Data: Sample2JobDataSchema.optional(),
  sample1Blocks: z.record(z.string(), Sample1BlockSchema).optional(),
  accentColor: z.string().default('#ff4f28'),
  bgmVolume: z.number().min(0).max(1).default(0.14),
  showWatermark: z.boolean().default(false),
});
export type TemplateRuntimeProps = z.infer<typeof TemplateRuntimePropsSchema>;
