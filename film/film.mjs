/**
 * Rendert einen Clip in beiden Formaten nach film/dist/.
 *
 *   npm run film -- probe               Hoch- und Querformat
 *   npm run film -- probe hoch          nur ein Format
 *   npm run film -- probe --bild=45     Standbild statt Film (Bild 45)
 *   npm run film -- probe --ton=x.wav   legt eine Tonspur unter den Film (dist/probe-hoch-ton.mp4)
 *
 * BROWSER=<pfad> nutzt einen vorhandenen Chrome statt des von Remotion geladenen.
 */
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ORDNER = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const [id, format] = args.filter((a) => !a.startsWith('--'));
const wert = (name) => args.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const bild = wert('bild');
const ton = wert('ton') && resolve(wert('ton'));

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
  if (!ton || bild) continue;
  const mitTon = ziel.replace('.mp4', '-ton.mp4');
  const eingaben = ['-i', ziel, '-i', ton, '-map', '0:v', '-map', '1:a'];
  const mischen = spawnSync(
    'npx',
    [
      'remotion',
      'ffmpeg',
      '-y',
      ...eingaben,
      '-c:v',
      'copy',
      '-c:a',
      'aac',
      '-b:a',
      '192k',
      mitTon,
    ],
    { cwd: ORDNER, stdio: ['ignore', 'ignore', 'inherit'], shell: process.platform === 'win32' },
  );
  if (mischen.status !== 0) process.exit(mischen.status ?? 1);
  console.log(`film/${mitTon}`);
}
