import { loadFont as loadBricolage } from '@remotion/google-fonts/BricolageGrotesque';
import { loadFont as loadCaveat } from '@remotion/google-fonts/Caveat';
import { loadFont as loadPlusJakarta } from '@remotion/google-fonts/PlusJakartaSans';
import { loadFont as loadFraunces } from '@remotion/google-fonts/Fraunces';
import { loadFont as loadNewsreader } from '@remotion/google-fonts/Newsreader';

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

const fraunces = loadFraunces('normal', {
  weights: ['700', '800'],
  subsets: ['latin', 'latin-ext'],
});

const newsreader = loadNewsreader('normal', {
  weights: ['500', '700'],
  subsets: ['latin', 'latin-ext'],
});

export const FONTS = {
  display: bricolage.fontFamily,
  handwritten: caveat.fontFamily,
  subtitle: plusJakarta.fontFamily,
  serifDisplay: fraunces.fontFamily,
  serifBody: newsreader.fontFamily,
} as const;
