import { TEIL1 } from './szenen-1.jsx';
import { TEIL2 } from './szenen-2.jsx';
import { TEIL3 } from './szenen-3.jsx';

export const SZENEN = [...TEIL1, ...TEIL2, ...TEIL3];
export const BILDER = SZENEN.flatMap(({ bilder }) => bilder.map(([, Bild]) => Bild));
