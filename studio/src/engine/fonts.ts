import { loadFont } from '@remotion/fonts';
import { staticFile } from 'remotion';
import { STUDIO } from '../studio.config';

// Offline fonts: same three faces as the original (Bricolage Grotesque, Fragment Mono, Kalam),
// loaded from public/fonts/ (copied from @fontsource) so rendering works without Google Fonts.
const f = (family: string, file: string, weight: string) =>
  loadFont({ family, url: staticFile(`fonts/${file}`), weight });

for (const w of ['600', '700', '800']) f('Bricolage Grotesque', `bricolage-grotesque-latin-${w}-normal.woff2`, w);
f('Fragment Mono', 'fragment-mono-latin-400-normal.woff2', '400');
for (const w of ['400', '700']) f('Kalam', `kalam-latin-${w}-normal.woff2`, w);
if (STUDIO.titleFont) loadFont({ family: STUDIO.titleFont.family, url: staticFile(STUDIO.titleFont.file), weight: STUDIO.titleFont.weight });

export const FONT = {
  title: STUDIO.titleFont ? STUDIO.titleFont.family : 'Bricolage Grotesque',
  ui: 'Fragment Mono',
  hand: 'Kalam',
};
