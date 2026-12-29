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
import { TEILE, lichtFuer, lichtfilter } from '../../shared/brand/figuren/szenenlicht.js';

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
      filter: ['schwarz', 'rand'].map((nur) =>
        lichtfilter(nur, licht, { teil: auftrag.teil, nur }),
      ),
      // Instrument und Kopf werfen einen Schatten auf den Körper
      wurf:
        { instrument: figur === 'saengerin' ? 0 : 30, kopf: 13 }[auftrag.teil] &&
        licht.richtung.map((r) => -r * { instrument: 30, kopf: 13 }[auftrag.teil]),
    }));
});

/** Läuft im Browser: Filter rastern, Kante mit Marching Squares verfolgen, Punkte ausdünnen. */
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
  const duenn = (p, tol) => {
    const bleibt = new Uint8Array(p.length);
    bleibt[0] = bleibt[p.length - 1] = 1;
    const stapel = [[0, p.length - 1]];
    while (stapel.length) {
      const [a, b] = stapel.pop();
      const [ax, ay] = p[a];
      const [ex, ey] = [p[b][0] - ax, p[b][1] - ay];
      const lang = Math.hypot(ex, ey);
      let [weit, wo] = [tol, -1];
      for (let i = a + 1; i < b; i++) {
        const [qx, qy] = [p[i][0] - ax, p[i][1] - ay];
        const d = lang ? Math.abs(ex * qy - ey * qx) / lang : Math.hypot(qx, qy);
        if (d > weit) [weit, wo] = [d, i];
      }
      if (wo > 0) {
        bleibt[wo] = 1;
        stapel.push([a, wo], [wo, b]);
      }
    }
    return p.filter((_, i) => bleibt[i]);
  };
  const pfad = (daten) => {
    const w = (x, y) => (x < 0 || y < 0 || x >= B || y >= H ? 0 : daten[(y * B + x) * 4 + 3]);
    const naechste = new Map();
    const punkte = new Map();
    const kante = (x, y, s) => {
      const [x1, y1, x2, y2] = [
        [x, y, x + 1, y],
        [x + 1, y, x + 1, y + 1],
        [x, y + 1, x + 1, y + 1],
        [x, y, x, y + 1],
      ][s];
      const [a, b] = [w(x1, y1), w(x2, y2)];
      const u = (127.5 - a) / (b - a);
      const id = (y1 * (B + 2) + x1) * 2 + (s % 2);
      punkte.set(id, [x1 + (x2 - x1) * u, y1 + (y2 - y1) * u]);
      return id;
    };
    // Seiten je Fall: 0 oben, 1 rechts, 2 unten, 3 links; die Fläche liegt immer auf derselben Seite
    const FAELLE = [
      [],
      [3, 0],
      [0, 1],
      [3, 1],
      [1, 2],
      [3, 0, 1, 2],
      [0, 2],
      [3, 2],
      [2, 3],
      [2, 0],
      [0, 1, 2, 3],
      [2, 1],
      [1, 3],
      [1, 0],
      [0, 3],
      [],
    ];
    for (let y = -1; y < H; y++)
      for (let x = -1; x < B; x++) {
        const fall =
          (w(x, y) > 127) +
          (w(x + 1, y) > 127) * 2 +
          (w(x + 1, y + 1) > 127) * 4 +
          (w(x, y + 1) > 127) * 8;
        const f = FAELLE[fall];
        for (let i = 0; i < f.length; i += 2)
          naechste.set(kante(x, y, f[i]), kante(x, y, f[i + 1]));
      }
    let d = '';
    while (naechste.size) {
      const [start] = naechste.keys();
      const ring = [];
      for (let id = start; naechste.has(id);) {
        ring.push(punkte.get(id));
        const weiter = naechste.get(id);
        naechste.delete(id);
        id = weiter;
      }
      const inhalt = ring.reduce((s, [x, y], i) => {
        const [x2, y2] = ring[(i + 1) % ring.length];
        return s + (x * y2 - x2 * y) / 2;
      }, 0);
      if (Math.abs(inhalt) < 14) continue;
      const mitte = ring.length >> 1;
      const p = [
        ...duenn(ring.slice(0, mitte + 1), 0.7),
        ...duenn(ring.slice(mitte), 0.7).slice(1),
      ];
      d += `M${p.map(([x, y]) => `${Math.round(x - RAND + 0.5)} ${Math.round(y - RAND + 0.5)}`).join('L')}Z`;
    }
    return d;
  };
  const ergebnis = {};
  const koerper = {};
  const lagen = {};
  for (const { figur, teil, inhalt, filter, farbe, wurf } of auftraege) {
    const roh = await bild('', inhalt);
    if (teil === 'koerper') koerper[figur] = roh;
    (lagen[figur] ??= []).push([roh]);
    const [schwarz, rand] = [
      await bild(filter[0], inhalt, 'filter="url(#schwarz)"'),
      await bild(filter[1], inhalt, 'filter="url(#rand)"'),
    ];
    ergebnis[`${figur}-${teil}`] = {
      farbe,
      schwarz: pfad(deckung([schwarz])),
      rand: pfad(deckung([rand])),
      wurf: wurf ? pfad(deckung([koerper[figur]], [roh, 'source-in', ...wurf])) : '',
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
  `<!doctype html><meta charset="utf-8"><pre></pre><script>const fertig=${nachzeichnen};
fertig(${daten}).then((e)=>{document.querySelector('pre').textContent='LICHT'+JSON.stringify(e)+'ENDE'},(e)=>{document.querySelector('pre').textContent=String(e.stack)})</script>`,
);
const { stdout } = spawnSync(
  process.env.BROWSER,
  [
    '--headless',
    '--no-sandbox',
    '--disable-gpu',
    '--virtual-time-budget=60000',
    '--dump-dom',
    `file://${seite}`,
  ],
  { encoding: 'utf8', maxBuffer: 1 << 28 },
);
rmSync(ordner, { recursive: true });
const treffer = stdout.match(/LICHT(\{.*\})ENDE/s);
if (!treffer) throw new Error(`Keine Pfade erhalten: ${stdout.slice(-600)}`);
writeFileSync(
  new URL('tools/umgebungen/band-licht.json', WURZEL),
  `${JSON.stringify(JSON.parse(treffer[1]), null, 2)}\n`,
);
