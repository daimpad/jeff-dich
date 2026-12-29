import { loadFont } from '@remotion/fonts';
import alata from '@fontsource/alata/files/alata-latin-400-normal.woff2';
import blaka from '@fontsource/blaka/files/blaka-latin-400-normal.woff2';

loadFont({ family: 'Alata', url: alata });
loadFont({ family: 'Blaka', url: blaka });

/** Farben der CI, siehe shared/theme.css. */
export const FARBE = { gruen: '#002808', gold: '#E9B628', lila: '#8300E9', rot: '#E42441' };
