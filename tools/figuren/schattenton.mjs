/**
 * Gibt den fertigen Motiven der Band denselben ruhigen Schattenton wie den beweglichen Figuren:
 *
 *   BROWSER=<pfad zu chrome> node tools/figuren/schattenton.mjs
 *
 * 1. Schwarze Flecken (Tusche, die breiter ist als eine Linie) bekommen den dunkleren Ton der Farbe daneben. Es bleibt eine
 *    Linie am Umriss und zwischen zwei Farben. Augen, Brauen, Nase und Mund sind ausgenommen (GESICHT).
 * 2. Ein gleichmäßiger Schatten liegt auf der abgewandten Seite von Körper, Händen und Schlagzeug sowie unter dem Kinn.
 *
 * Liest und schreibt die SVGs in shared/brand/figuren (Motive, Teile, Bandbilder, Schlagzeug). Mehrfach
 * anwendbar: Vorhandene Schattentöne (id "schatten" und "ton-…") werden zuerst entfernt, die Zeichnung selbst bleibt unberührt.
 * Danach rig/bau_frontal.py (Köpfe), band-licht.mjs und tools/umgebungen/bauen.py ausführen, PNGs mit bilder.py.
 */
/* global document, Image, ImageData */
import { execFile } from 'node:child_process';
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { SCHATTEN } from '../../shared/brand/figuren/szenenlicht.js';
import { umriss } from './umriss.mjs';

const ORT = fileURLToPath(new URL('../../shared/brand/figuren/', import.meta.url));
if (!process.env.BROWSER) throw new Error('BROWSER=<pfad zu chrome> fehlt');

// Bereich mit Augen, Brauen, Nase und Mund je Kopf: links, oben, rechts, unten
const GESICHT = {
  saengerin: [250, 112, 372, 222],
  gitarrist: [243, 148, 350, 275],
  bassistin: [130, 286, 250, 410],
  schlagzeuger: [216, 138, 322, 262],
};

/** Farbe unter dem Schatten, deckend gemischt. Dunkle Stoffe nur wenig, sonst wirken sie gescheckt. */
const ton = (farbe) => {
  const dunkel = parseInt(farbe.slice(3, 5), 16) < 80 && parseInt(farbe.slice(1, 3), 16) < 80;
  const deckung = dunkel ? SCHATTEN.deckung * 0.55 : SCHATTEN.deckung;
  return `#${[1, 3, 5]
    .map((i) => {
      const [a, b] = [farbe, SCHATTEN.farbe].map((f) => parseInt(f.slice(i, i + 2), 16));
      return Math.round(a + (b - a) * deckung)
        .toString(16)
        .padStart(2, '0');
    })
    .join('')
    .toUpperCase()}`;
};

// ---------------------------------------------------------------- Dateien und Gruppen einlesen
const liste = (ordner, wahl = /\.svg$/) =>
  readdirSync(join(ORT, ordner))
    .filter((d) => wahl.test(d))
    .map((d) => `${ordner}/${d}`);
const figuren = Object.keys(GESICHT);
const dateien = [
  ...figuren.flatMap((f) => liste(`${f}/svg`)),
  ...liste('band'),
  ...figuren.flatMap((f) => [
    ...liste(`${f}/hell`),
    ...liste(`${f}/animiert`),
    // Die Sprechmünder entstehen mit rig/sprechen.py aus dem neutralen Kopf
    ...liste(`teile/${f}`, /^(koerper|kopf_(?!sprechen|schmunzeln)).*\.svg$/),
  ]),
  'instrumente/schlagzeug.svg',
];
const ALT = /<path id="[^"]*?(?:schatten|ton-[a-z]+)"[^>]*\/>/g;
const texte = new Map(dateien.map((d) => [d, readFileSync(join(ORT, d), 'utf8').replace(ALT, '')]));
const PFAD = /<path id="([^"]*)" fill="(#\w+)" d="([^"]*)"\/>/g;
// Folge von Farbflächen, die mit den Linien endet: ein Körper, ein Kopf, eine Hand
const FOLGE =
  /(?:<path id="[^"]*" fill="#\w+" d="[^"]*"\/>)*<path id="[^"]*linien" fill="#131211" d="[^"]*"\/>/g;

const auftraege = new Map();
const figurVon = (datei, id) =>
  figuren.find((f) => id.startsWith(f)) ?? figuren.find((f) => datei.includes(f));
for (const [datei, text] of texte) {
  const kopf = [...text.matchAll(/<g id="([^"]*)kopf"([^>]*)>((?:<path[^>]*\/>)+)<\/g>/g)];
  for (const [folge] of text.matchAll(FOLGE)) {
    if (auftraege.has(folge)) continue;
    const pfade = [...folge.matchAll(PFAD)].map(([, id, farbe, d]) => ({ id, farbe, d }));
    const linien = pfade.at(-1).id;
    const figur = figurVon(datei, linien);
    const art =
      /kopf_/.test(datei) || /kopf-linien$/.test(linien)
        ? 'kopf'
        : /hand-linien$/.test(linien)
          ? 'hand'
          : 'koerper';
    const stelle = text.indexOf(folge);
    // Nächster Kopf nach dem Körper: wirft den Schatten auf den Hals
    const naechster = art === 'koerper' && kopf.find((k) => k.index > stelle);
    auftraege.set(folge, {
      art,
      gesicht: art === 'kopf' ? GESICHT[figur] : null,
      pfade,
      kopf: naechster && {
        lage: naechster[2].match(/transform="([^"]*)"/)?.[1] ?? '',
        d: [...naechster[3].matchAll(/ d="([^"]*)"/g)].map((m) => m[1]).join(''),
      },
    });
  }
}

/** Läuft im Browser: Flecken und Schatten einer Gruppe als Pfade. */
async function rechne(auftraege, { umriss }) {
  const Z = 2; // Bildpunkte je Einheit
  const WEG = [-0.5, 0.87]; // Schatten fällt nach links unten, das Licht kommt von rechts oben
  const NS = 'http://www.w3.org/2000/svg';
  const mess = document.body.appendChild(document.createElementNS(NS, 'svg'));
  const ergebnis = [];
  for (const { art, gesicht, pfade, kopf } of auftraege) {
    mess.innerHTML = pfade.map(({ d }) => `<path d="${d}"/>`).join('');
    const r = mess.getBBox();
    const [x0, y0] = [Math.floor(r.x) - 12, Math.floor(r.y) - 12];
    const [B, H] = [Math.ceil(r.width + 24) * Z, Math.ceil(r.height + 24) * Z];
    const flaeche = document.createElement('canvas');
    [flaeche.width, flaeche.height] = [B, H];
    const stift = flaeche.getContext('2d', { willReadFrequently: true });
    const maske = async (inhalt) => {
      const img = new Image();
      img.src = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="${NS}" width="${B}" height="${H}" viewBox="${x0} ${y0} ${B / Z} ${H / Z}">${inhalt}</svg>`)}`;
      await img.decode();
      stift.clearRect(0, 0, B, H);
      stift.drawImage(img, 0, 0);
      const { data } = stift.getImageData(0, 0, B, H);
      return Uint8Array.from({ length: B * H }, (_, i) => data[i * 4 + 3] > 127);
    };
    /** Weichzeichnen der Maske und Schwelle: rundet Ecken, lässt kleine Zacken weg. */
    const ruhig = (m, breite, schwelle) => {
      const quelle = new ImageData(B, H);
      m.forEach((v, i) => (quelle.data[i * 4 + 3] = v ? 255 : 0));
      const roh = document.createElement('canvas');
      [roh.width, roh.height] = [B, H];
      roh.getContext('2d').putImageData(quelle, 0, 0);
      stift.clearRect(0, 0, B, H);
      stift.filter = `blur(${breite * Z}px)`;
      stift.drawImage(roh, 0, 0);
      stift.filter = 'none';
      const bild = stift.getImageData(0, 0, B, H);
      // Schwelle auf 127 schieben, damit umriss() die Kante zwischen den Bildpunkten findet
      for (let i = 3; i < bild.data.length; i += 4)
        bild.data[i] = Math.max(0, Math.min(255, 127.5 + (bild.data[i] - schwelle * 255) * 1.6));
      return bild.data;
    };
    /** Abstand jedes Bildpunkts zur nächsten Stelle mit m = 0, in Einheiten (Näherung 3-4). */
    const abstand = (m) => {
      const a = new Float32Array(B * H).fill(1e6);
      const [G, D] = [0.95 / Z, 1.36 / Z];
      for (let i = 0; i < a.length; i++) if (!m[i]) a[i] = 0;
      for (let y = 1; y < H - 1; y++)
        for (let x = 1; x < B - 1; x++) {
          const i = y * B + x;
          a[i] = Math.min(a[i], a[i - 1] + G, a[i - B] + G, a[i - B - 1] + D, a[i - B + 1] + D);
        }
      for (let y = H - 2; y > 0; y--)
        for (let x = B - 2; x > 0; x--) {
          const i = y * B + x;
          a[i] = Math.min(a[i], a[i + 1] + G, a[i + B] + G, a[i + B + 1] + D, a[i + B - 1] + D);
        }
      return a;
    };
    const zeichne = (daten, klein) =>
      umriss(daten, B, H, {
        ort: (v, achse) => Number(((v + 0.5) / Z + (achse ? y0 : x0)).toFixed(1)),
        klein: klein * Z * Z,
        genau: 0.5,
      });

    const p = (d, f = '#000') => `<path fill="${f}" d="${d}"/>`;
    const farben = pfade.slice(0, -1);
    const tusche = await maske(p(pfade.at(-1).d));
    // Welche Farbe liegt wo; unter der Tusche die nächste
    const wer = new Int16Array(B * H).fill(-1);
    for (const [n, { d }] of farben.entries()) {
      const m = await maske(p(d));
      m.forEach((v, i) => v && !tusche[i] && (wer[i] = n));
    }
    const figur = tusche.map((v, i) => v || wer[i] >= 0);
    // Nieten, Ketten, Zähne und Augen geben ihre Farbe nicht weiter
    const hell = farben.map(({ id }) => !/(weiss|iris|lippen|mund|zunge|metall|flamme)$/.test(id));
    let rand = [];
    for (let i = 0; i < wer.length; i++) if (wer[i] >= 0 && hell[wer[i]]) rand.push(i);
    while (rand.length) {
      const weiter = [];
      for (const i of rand)
        for (const j of [i - 1, i + 1, i - B, i + B])
          if (tusche[j] && wer[j] < 0) {
            wer[j] = wer[i];
            weiter.push(j);
          }
      rand = weiter;
    }

    // ---------- Flecken: breiter als eine Linie, mit Rest von einer Linie am Umriss und zwischen Farben
    const HALB = { kopf: 3.6, hand: 3.2, koerper: 3.5 }[art];
    const innen = abstand(tusche);
    const kern = innen.map((v) => v > HALB);
    const nah = abstand(kern.map((v) => !v));
    const saum = abstand(figur);
    const grenze = new Uint8Array(B * H).fill(1);
    for (let i = B; i < wer.length - B; i++)
      if (
        wer[i] >= 0 &&
        ((wer[i + 1] >= 0 && wer[i + 1] !== wer[i]) || (wer[i + B] >= 0 && wer[i + B] !== wer[i]))
      )
        grenze[i] = 0;
    const naht = abstand(grenze);
    const frei = (i) => {
      if (!gesicht) return true;
      const [x, y] = [x0 + (i % B) / Z, y0 + Math.floor(i / B) / Z];
      return x < gesicht[0] || y < gesicht[1] || x > gesicht[2] || y > gesicht[3];
    };
    const fleck = tusche.map(
      (v, i) => v && nah[i] < HALB + 0.6 && saum[i] > 3.4 && naht[i] > 1.4 && frei(i),
    );
    const toene = [];
    for (const [n, { id, farbe }] of farben.entries()) {
      const m = fleck.map((v, i) => v && wer[i] === n);
      if (!m.some(Boolean)) continue;
      // Einen Strich in die Farbe hinein, damit kein schwarzer Saum stehen bleibt
      const weit = abstand(m.map((v) => !v));
      const d = zeichne(
        ruhig(
          m.map((_, i) => weit[i] < 0.9 && wer[i] === n && saum[i] > 2.9 && naht[i] > 1),
          1.4,
          0.5,
        ),
        // Kleine Reste bleiben Tusche, sonst entstehen einzelne Punkte
        { kopf: 220, hand: 60, koerper: 130 }[art],
      );
      if (d) toene.push({ id, farbe, d });
    }

    // ---------- Schatten auf der abgewandten Seite, unter den Linien
    const BREIT = { kopf: 7, hand: 6, koerper: 13 }[art];
    const form = abstand(figur).map((v) => v > 2);
    const [dx, dy] = WEG.map((v) => Math.round(v * BREIT * Z));
    const band = new Uint8Array(B * H);
    for (let y = 0; y < H; y++)
      for (let x = 0; x < B; x++) {
        const [u, v] = [x + dx, y + dy];
        band[y * B + x] = u < 0 || v < 0 || u >= B || v >= H || !form[v * B + u] ? 1 : 0;
      }
    const weiches = ruhig(band, art === 'koerper' ? 4 : 2, 0.55);
    let kinn = null;
    if (kopf) {
      const [m, k] = [Math.round(-4 * Z), Math.round(24 * Z)];
      const roh = await maske(`<g transform="${kopf.lage}"><path d="${kopf.d}"/></g>`);
      kinn = roh.map((_, i) => roh[i - k * B - m] ?? 0);
    }
    const haut = farben.map(({ id }) => /haut$/.test(id));
    const tief = new Uint8Array(B * H);
    for (let i = 0; i < tief.length; i++)
      if (wer[i] >= 0 && hell[wer[i]] && frei(i))
        tief[i] = weiches[i * 4 + 3] > 127 || (kinn?.[i] && haut[wer[i]]) ? 1 : 0;
    ergebnis.push({ toene, schatten: zeichne(ruhig(tief, 0.7, 0.5), 30) });
  }
  return ergebnis;
}

// ---------------------------------------------------------------- Browser starten, die Gruppen auf vier verteilt
async function imBrowser(daten) {
  const ordner = mkdtempSync(join(tmpdir(), 'schattenton-'));
  const seite = join(ordner, 'seite.html');
  const text = JSON.stringify(daten).replaceAll('<', '\\u003c');
  writeFileSync(
    seite,
    `<!doctype html><meta charset="utf-8"><body><pre></pre><script>${umriss}\n${rechne}
rechne(${text},{umriss}).then((e)=>{document.querySelector('pre').textContent='FERTIG'+JSON.stringify(e)+'ENDE'},(e)=>{document.querySelector('pre').textContent=String(e.stack)})</script>`,
  );
  const { stdout } = await promisify(execFile)(
    process.env.BROWSER,
    [
      '--headless',
      '--no-sandbox',
      '--disable-gpu',
      `--user-data-dir=${ordner}/profil`,
      '--virtual-time-budget=600000',
      '--dump-dom',
      `file://${seite}`,
    ],
    { maxBuffer: 1 << 29 },
  );
  rmSync(ordner, { recursive: true, force: true, maxRetries: 5 });
  const treffer = stdout.match(/FERTIG(\[.*?\])ENDE/s);
  if (!treffer) throw new Error(`Kein Ergebnis: ${stdout.slice(0, 800)}`);
  return JSON.parse(treffer[1]);
}
const daten = [...auftraege.values()];
const VIER = 4;
const teile = await Promise.all(
  Array.from({ length: VIER }, (_, k) => imBrowser(daten.filter((_, i) => i % VIER === k))),
);
const ergebnis = daten.map((_, i) => teile[i % VIER][Math.floor(i / VIER)]);

// ---------------------------------------------------------------- Schreiben
const neu = new Map([...auftraege.keys()].map((folge, i) => [folge, ergebnis[i]]));
for (const [datei, text] of texte)
  writeFileSync(
    join(ORT, datei),
    text.replace(FOLGE, (folge) => {
      const { toene, schatten } = neu.get(folge);
      const linien = folge.lastIndexOf('<path ');
      const vor = folge.slice(linien).match(/id="([^"]*)linien"/)[1];
      return (
        folge.slice(0, linien) +
        (schatten &&
          `<path id="${vor}schatten" fill="${SCHATTEN.farbe}" fill-opacity="${SCHATTEN.deckung}" d="${schatten}"/>`) +
        folge.slice(linien) +
        toene
          .map(
            ({ id, farbe, d }) =>
              `<path id="${vor}ton-${id.slice(vor.length)}" fill="${ton(farbe)}" d="${d}"/>`,
          )
          .join('')
      );
    }),
  );
console.log(`${dateien.length} Dateien, ${daten.length} Gruppen`);
