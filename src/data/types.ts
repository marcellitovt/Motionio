import { z } from 'zod';

export const ThemePolaritySchema = z.enum(['dark', 'cream']);
export type ThemePolarity = z.infer<typeof ThemePolaritySchema>;

export const CaptionStyleSchema = z.enum([
  'normal',
  'serifItalic',
  'pillGreen',
  'pillRed',
  'pillDark',
  'highlight',
]);
export type CaptionStyle = z.infer<typeof CaptionStyleSchema>;

export const CaptionTokenSchema = z.object({
  text: z.string(),
  style: CaptionStyleSchema.optional(),
});
export type CaptionToken = z.infer<typeof CaptionTokenSchema>;

export const SfxTypeSchema = z.enum([
  'whoosh',
  'pop',
  'click',
  'stamp',
  'type',
  'chime',
]);
export type SfxType = z.infer<typeof SfxTypeSchema>;

export const SfxCueSchema = z.object({
  type: SfxTypeSchema,
  /** Relative progress within the scene [0..1] or explicit frame offset */
  atProgress: z.number().min(0).max(1),
  volume: z.number().min(0).max(1).optional(),
});
export type SfxCue = z.infer<typeof SfxCueSchema>;

export const WordTimingSchema = z.object({
  word: z.string(),
  startSec: z.number(),
  endSec: z.number(),
});
export type WordTiming = z.infer<typeof WordTimingSchema>;

export const SceneTimingSchema = z.object({
  startSec: z.number(),
  durationSec: z.number(),
  words: z.array(WordTimingSchema),
});
export type SceneTiming = z.infer<typeof SceneTimingSchema>;

export const TimingManifestSchema = z.object({
  hasVoiceover: z.boolean(),
  voiceoverFile: z.string(),
  bgmFile: z.string(),
  customAssets: z.array(z.string()),
  totalDurationSec: z.number(),
  scenes: z.record(z.string(), SceneTimingSchema),
});
export type TimingManifest = z.infer<typeof TimingManifestSchema>;

export const SceneSpecSchema = z.object({
  id: z.string(),
  theme: ThemePolaritySchema,
  defaultDurationSec: z.number(),
  spokenText: z.string(),
  captionGroups: z.array(
    z.object({
      startProgress: z.number().min(0).max(1),
      endProgress: z.number().min(0).max(1),
      lines: z.array(z.array(CaptionTokenSchema)),
    })
  ),
  sfx: z.array(SfxCueSchema),
});
export type SceneSpec = z.infer<typeof SceneSpecSchema>;

export const VideoCompositionPropsSchema = z.object({
  accentColor: z.string().default('#ff4f28'),
  bgmVolume: z.number().min(0).max(1).default(0.16),
  showWatermark: z.boolean().default(false),
});
export type VideoCompositionProps = z.infer<typeof VideoCompositionPropsSchema>;
