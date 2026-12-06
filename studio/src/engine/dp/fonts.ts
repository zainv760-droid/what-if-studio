import { loadFont } from '@remotion/fonts';
import { staticFile } from 'remotion';

// Montserrat (bold geometric sans, STYLE.md section 3). Files live in public/fonts/ (copied from @fontsource/montserrat).
for (const w of ['700', '800', '900']) loadFont({ family: 'Montserrat', url: staticFile(`fonts/montserrat-latin-${w}-normal.woff2`), weight: w });
