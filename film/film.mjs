/**
 * Rendert einen Clip in beiden Formaten nach film/dist/.
 *
 *   npm run film -- probe               Hoch- und Querformat
 *   npm run film -- probe hoch          nur ein Format
 *   npm run film -- probe --bild=45     Standbild statt Film (Bild 45)
 *
 * BROWSER=<pfad> nutzt einen vorhandenen Chrome statt des von Remotion geladenen.
 */
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ORDNER = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const [id, format] = args.filter((a) => !a.startsWith('--'));
const bild = args.find((a) => a.startsWith('--bild='))?.split('=')[1];

if (!id || !existsSync(`${ORDNER}/clips/${id}.jsx`) || (format && !/^(hoch|quer)$/.test(format))) {
  console.error('Aufruf: npm run film -- <clip> [hoch|quer] [--bild=<nummer>]');
  process.exit(1);
}

for (const f of format ? [format] : ['hoch', 'quer']) {
  const ziel = `dist/${id}-${f}${bild ? `-${bild}.png` : '.mp4'}`;
  const { status } = spawnSync(
    'npx',
    [
      'remotion',
      bild ? 'still' : 'render',
      'src/index.jsx',
      `${id}-${f}`,
      ziel,
      '--log=error',
      // Mit mehreren Tabs bremst das Szenenlicht (SVG-Filter) ohne Grafikkarte auf ein Vielfaches
      ...(bild ? [`--frame=${bild}`] : ['--concurrency=1']),
      ...(process.env.BROWSER ? [`--browser-executable=${process.env.BROWSER}`] : []),
    ],
    { cwd: ORDNER, stdio: 'inherit', shell: process.platform === 'win32' },
  );
  if (status !== 0) process.exit(status ?? 1);
  console.log(`film/${ziel}`);
}
