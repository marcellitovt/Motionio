import { loadFont as loadSans } from '@remotion/google-fonts/PlusJakartaSans';
import { loadFont as loadSerif } from '@remotion/google-fonts/PlayfairDisplay';
import { loadFont as loadMono } from '@remotion/google-fonts/JetBrainsMono';

const sans = loadSans('normal', {
  weights: ['500', '600', '700', '800'],
  subsets: ['latin'],
});

const serifItalic = loadSerif('italic', {
  weights: ['600', '700'],
  subsets: ['latin'],
});

const mono = loadMono('normal', {
  weights: ['500', '700'],
  subsets: ['latin'],
});

export const FONTS = {
  sans: sans.fontFamily,
  serifItalic: serifItalic.fontFamily,
  mono: mono.fontFamily,
} as const;
