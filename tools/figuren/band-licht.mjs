/**
 * Rechnet das Szenenlicht der Bühnenband einmal aus und zeichnet es als Pfade nach. So braucht die Webseite
 * keine Filter, und das Licht wippt und nickt mit den Figuren.
 *
 *   BROWSER=<pfad zu chrome> node tools/figuren/band-licht.mjs && python3 tools/umgebungen/bauen.py
 *
 * Liest shared/brand/figuren/band/band_buehne.svg, schreibt tools/umgebungen/band-licht.json. Nötig, wenn sich
 * die Band oder shared/brand/figuren/szenenlicht.js ändert.
 */
/* global document, Image */
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  RAND_DECKUNG,
  SZENENSCHATTEN,
  TEILE,
  lichtFuer,
  lichtfilter,
} from '../../shared/brand/figuren/szenenlicht.js';
import { umriss } from './umriss.mjs';

const WURZEL = new URL('../../', import.meta.url);
const band = readFileSync(new URL('shared/brand/figuren/band/band_buehne.svg', WURZEL), 'utf8');
if (!process.env.BROWSER) throw new Error('BROWSER=<pfad zu chrome> fehlt');

// Brusthöhe der Figuren auf der Bühne in Einheiten der Szene
const FIGUREN = {
  schlagzeuger: [1000, 700],
  gitarrist: [755, 740],
  bassistin: [1165, 730],
  saengerin: [905, 750],
};
const RAND = 120; // Luft um die Figur, damit nichts am Bildrand abgeschnitten wird
const MASSE = [1500, 1700];

const auftraege = Object.entries(FIGUREN).flatMap(([figur, ort]) => {
  const licht = lichtFuer('buehne_nacht', ...ort);
  return Object.keys(TEILE)
    .map((teil) => {
      const treffer = band.match(new RegExp(`<g id="${figur}-${teil}"[\\s\\S]*?</g>`));
      return treffer && { figur, teil, inhalt: treffer[0] };
    })
    .filter(Boolean)
    .map((auftrag) => ({
      ...auftrag,
      farbe: licht.farbe,
      filter: ['schatten', 'rand'].map((nur) =>
        lichtfilter(nur, licht, { teil: auftrag.teil, nur }),
      ),
      // Instrument und Kopf werfen einen Schatten auf den Körper
      wurf:
        { instrument: figur === 'saengerin' ? 0 : 30, kopf: 13 }[auftrag.teil] &&
        licht.richtung.map((r) => -r * { instrument: 30, kopf: 13 }[auftrag.teil]),
    }));
});

/** Läuft im Browser: Filter rastern und die Kanten nachzeichnen. */
async function nachzeichnen({ auftraege, RAND, MASSE: [B, H] }) {
  const bild = async (defs, inhalt, attr = '') => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${B}" height="${H}" viewBox="${-RAND} ${-RAND} ${B} ${H}" stroke-linejoin="round" stroke-linecap="round"><defs>${defs}</defs><g ${attr}>${inhalt}</g></svg>`;
    const img = new Image();
    img.src = `data:image/svg+xml,${encodeURIComponent(svg)}`;
    await img.decode();
    return img;
  };
  const flaeche = document.createElement('canvas');
  [flaeche.width, flaeche.height] = [B, H];
  const stift = flaeche.getContext('2d', { willReadFrequently: true });
  const deckung = (...lagen) => {
    stift.globalCompositeOperation = 'source-over';
    stift.clearRect(0, 0, B, H);
    for (const [img, art = 'source-over', dx = 0, dy = 0] of lagen) {
      stift.globalCompositeOperation = art;
      stift.drawImage(img, dx, dy);
    }
    return stift.getImageData(0, 0, B, H).data;
  };
  const pfad = (daten) => umriss(daten, B, H, { ort: (v) => Math.round(v - RAND + 0.5) });
  const ergebnis = {};
  const koerper = {};
  const lagen = {};
  for (const { figur, teil, inhalt, filter, farbe, wurf } of auftraege) {
    const roh = await bild('', inhalt);
    (lagen[figur] ??= []).push([roh]);
    const [schatten, rand] = [
      await bild(filter[0], inhalt, 'filter="url(#schatten)"'),
      await bild(filter[1], inhalt, 'filter="url(#rand)"'),
    ];
    if (teil === 'koerper') koerper[figur] = { roh, schatten };
    ergebnis[`${figur}-${teil}`] = {
      farbe,
      schatten: pfad(deckung([schatten])),
      rand: pfad(deckung([rand])),
      // Wo der Körper schon im Schatten liegt, nicht noch einmal abdunkeln
      wurf: wurf
        ? pfad(
            deckung(
              [koerper[figur].roh],
              [roh, 'source-in', ...wurf],
              [koerper[figur].schatten, 'destination-out'],
            ),
          )
        : '',
    };
  }
  // Umriss für den Schatten auf dem Bühnenboden
  for (const figur in lagen) ergebnis[figur] = { umriss: pfad(deckung(...lagen[figur])) };
  return ergebnis;
}

const ordner = mkdtempSync(join(tmpdir(), 'band-licht-'));
const seite = join(ordner, 'seite.html');
const daten = JSON.stringify({ auftraege, RAND, MASSE }).replaceAll('<', '\\u003c');
writeFileSync(
  seite,
  `<!doctype html><meta charset="utf-8"><pre></pre><script>${umriss}
const fertig=${nachzeichnen};
fertig(${daten}).then((e)=>{document.querySelector('pre').textContent='LICHT'+JSON.stringify(e)+'ENDE'},(e)=>{document.querySelector('pre').textContent=String(e.stack)})</script>`,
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
const treffer = stdout.match(/LICHT(\{.*\})ENDE/s);
if (!treffer) throw new Error(`Keine Pfade erhalten: ${stdout.slice(0, 600)}`);
writeFileSync(
  new URL('tools/umgebungen/band-licht.json', WURZEL),
  `${JSON.stringify({ toene: { schatten: SZENENSCHATTEN, rand: RAND_DECKUNG }, ...JSON.parse(treffer[1]) }, null, 2)}\n`,
);
