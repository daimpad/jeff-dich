/**
 * Stellt die Bandbilder in den Körpergrößen aus rigs/groessen.js zusammen und zieht die helle Kontur neu.
 *
 *   BROWSER=<pfad zu chrome> node tools/figuren/bandgroesse.mjs
 *
 * Ändert in shared/brand/figuren/band/band_*.svg nur Lage und Maßstab der vier Figuren, deshalb beliebig oft
 * wiederholbar. Danach tools/umgebungen/bauen.py (Bühne) und bilder.py (PNGs) ausführen.
 */
/* global document, Image */
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { GROESSE } from '../../shared/brand/figuren/rigs/groessen.js';
import { umriss } from './umriss.mjs';

if (!process.env.BROWSER) throw new Error('BROWSER=<pfad zu chrome> fehlt');
const ORT = new URL('../../shared/brand/figuren/band/', import.meta.url);
const CREME = '#FBF6E9';

// eins: gezeichnete Höhe, die dem Wert 1 entspricht. Je Figur: gezeichnete Höhe (auf der Bühne die Höhe im Stehen),
// fester Punkt auf der Standlinie in der Zeichnung (x, y) und sein Platz im Bild (x, y).
const BILDER = {
  stehend: {
    box: [-30, -79, 1988, 1668],
    eins: 1385,
    figuren: {
      gitarrist: [1439, 280, 1474, 279, 1516],
      saengerin: [1305, 331.5, 1341, 768.5, 1546],
      schlagzeuger: [1491, 297, 1524, 1270.5, 1505],
      bassistin: [1502, 254, 1540, 1719.5, 1536],
    },
  },
  // Der Gitarrist steht so weit links, dass die Gitarre die Hand der Sängerin nicht berührt
  buehne: {
    box: [-115, -30, 3312, 1600],
    eins: 1385,
    figuren: {
      gitarrist: [1439, 900, 1290, 859, 1399],
      saengerin: [1305, 330, 1235, 1123, 1495],
      schlagzeuger: [1491, 636, 1070, 1842, 1154],
      bassistin: [1502, 472, 1440, 2765, 1411],
    },
  },
  unterwegs: {
    box: [-30, -114, 2531, 1539],
    eins: 1296,
    figuren: {
      gitarrist: [1344, 202.5, 1408, 370, 1382],
      saengerin: [1258, 198.5, 1331, 1006.5, 1381],
      schlagzeuger: [1331, 205.5, 1407, 1627, 1381],
      bassistin: [1367, 192.5, 1431, 2196, 1381],
    },
  },
};

/** Läuft im Browser: Silhouette um 9 Einheiten erweitern und ihre Kante nachzeichnen. */
async function kontur({ svg, box: [x, y, b, h], fein, rand }) {
  const [B, H] = [b * fein, h * fein];
  const img = new Image();
  img.src = `data:image/svg+xml,${encodeURIComponent(svg.replace('<svg ', `<svg width="${B}" height="${H}" `))}`;
  await img.decode();
  const flaeche = document.createElement('canvas');
  [flaeche.width, flaeche.height] = [B, H];
  const stift = flaeche.getContext('2d', { willReadFrequently: true });
  for (let i = 0; i < 48; i++) {
    const w = (i / 48) * 2 * Math.PI;
    stift.drawImage(img, Math.cos(w) * rand * fein, Math.sin(w) * rand * fein);
  }
  stift.drawImage(img, 0, 0);
  return umriss(stift.getImageData(0, 0, B, H).data, B, H, {
    ort: (v, achse) => Math.round(((v + 0.5) / fein + [x, y][achse]) * 10) / 10,
    klein: 1500,
  });
}

const zahl = (v, n = 1) => String(Number(v.toFixed(n)));

for (const [name, { box, eins, figuren }] of Object.entries(BILDER)) {
  const datei = new URL(`band_${name}.svg`, ORT);
  let svg = readFileSync(datei, 'utf8').replace(/viewBox="[^"]+"/, `viewBox="${box.join(' ')}"`);
  for (const [figur, [hoehe, x, y, X, Y]] of Object.entries(figuren)) {
    const s = (GROESSE[figur] * eins) / hoehe;
    const lage = `translate(${zahl(X - x * s)} ${zahl(Y - y * s)}) scale(${zahl(s, 3)})`;
    const alt = new RegExp(`(<g id="${figur}" transform=")[^"]+`);
    if (!alt.test(svg)) throw new Error(`${figur} fehlt in band_${name}.svg`);
    svg = svg.replace(alt, `$1${lage}`);
  }
  writeFileSync(datei, svg);

  const ordner = mkdtempSync(join(tmpdir(), 'bandgroesse-'));
  const seite = join(ordner, 'seite.html');
  const daten = JSON.stringify({ svg, box, fein: 2, rand: 9 }).replaceAll('<', '\\u003c');
  writeFileSync(
    seite,
    `<!doctype html><meta charset="utf-8"><pre></pre><script>${umriss}
const fertig=${kontur};
fertig(${daten}).then((d)=>{document.querySelector('pre').textContent='PFAD'+d+'ENDE'},(e)=>{document.querySelector('pre').textContent=String(e.stack)})</script>`,
  );
  const { stdout } = spawnSync(
    process.env.BROWSER,
    [
      '--headless',
      '--no-sandbox',
      '--disable-gpu',
      '--virtual-time-budget=600000',
      '--dump-dom',
      `file://${seite}`,
    ],
    { encoding: 'utf8', maxBuffer: 1 << 28 },
  );
  rmSync(ordner, { recursive: true });
  const pfad = stdout.match(/PFAD(M[^<]*Z)ENDE/)?.[1];
  if (!pfad) throw new Error(`Keine Kontur erhalten: ${stdout.slice(0, 600)}`);
  writeFileSync(
    new URL(`band_${name}_hell.svg`, ORT),
    svg.replace('</title>', `</title><path id="kontur" fill="${CREME}" d="${pfad}"/>`),
  );
  console.log(`band_${name}: Kontur ${pfad.length} Zeichen`);
}
