import { loadFont as loadBricolage } from '@remotion/google-fonts/BricolageGrotesque';
import { loadFont as loadCaveat } from '@remotion/google-fonts/Caveat';
import { loadFont as loadPlusJakarta } from '@remotion/google-fonts/PlusJakartaSans';

const bricolage = loadBricolage('normal', {
  weights: ['700', '800'],
  subsets: ['latin', 'latin-ext'],
});

const caveat = loadCaveat('normal', {
  weights: ['600', '700'],
  subsets: ['latin', 'latin-ext'],
});

const plusJakarta = loadPlusJakarta('normal', {
  weights: ['700', '800'],
  subsets: ['latin', 'latin-ext'],
});

export const FONTS = {
  display: bricolage.fontFamily,
  handwritten: caveat.fontFamily,
  subtitle: plusJakarta.fontFamily,
} as const;
