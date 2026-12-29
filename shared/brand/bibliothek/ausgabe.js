/**
 * Bilder des Bestands als SVG-Text, daraus Vorschau und Download. Ein Eintrag aus bestand.json hat Varianten, etwa Ansichten,
 * eine Variante hat Fassungen, etwa Tag und Nacht:
 *
 *   svgText(eintrag, variante, 'nacht')  SVG-Text, bei Figuren mit Pose und Szenenlicht
 *   pngBlob(text, 2000)                  Bild, längste Seite 2000 Pixel, Hintergrund bleibt durchsichtig
 */
import { grundpose, poseFuer, setzePose } from '../figuren/rigs/steuerung.js';
import { poseFuerFrontal, setzePoseFrontal } from '../figuren/rigs/steuerung-frontal.js';
import { spielen } from '../figuren/rigs/instrument.js';
import { baueAutoproll } from '../figuren/autoprolls/baustein.js';
import { beleuchte, lichtFuer } from '../figuren/szenenlicht.js';

// Figuren haben eine Zeichnung, Tag und Nacht unterscheiden sich im Licht der Szene
const LICHT = { tag: 'bushaltestelle_tag', nacht: 'maar_nacht' };
// Mikrofon und Schlagzeug bringen eine ganze Haltung mit, die übrigen Instrumente nur die Arme
const AUFTRITT = new Set(['saengerin', 'schlagzeuger']);
// Zeitpunkt, bei dem bewegte Bilder für ein PNG anhalten
const SEKUNDE = 2.5;

const cache = new Map();
/** Datei aus shared/brand laden, jede nur einmal. */
export function lade(datei) {
  if (!cache.has(datei))
    cache.set(
      datei,
      fetch(`../${datei}`).then((r) => {
        if (r.ok) return r.text();
        cache.delete(datei);
        throw new Error(`${datei} fehlt (${r.status})`);
      }),
    );
  return cache.get(datei);
}

/** Fassungen einer Variante: { tag: Datei oder null, nacht: … }. Figuren gibt es auch ohne Szenenlicht. */
export const fassungen = (v) => {
  const datei = v.rig ?? v.fahrzeug;
  return v.fassungen ?? v.lagen ?? { tag: datei, nacht: datei, ohne: datei };
};

/** Datei, wenn diese Fassung fertig im Bestand liegt; sonst entsteht sie erst beim Laden. */
export const fertigeDatei = (v, fassung) => v.fassungen?.[fassung];

const lies = (text) => new DOMParser().parseFromString(text, 'image/svg+xml').documentElement;
const schreibe = (svg) => new XMLSerializer().serializeToString(svg);

function figurText(text, id, { ansicht, spielt, druck }, fassung) {
  const svg = lies(text);
  // getBBox und getCTM rechnen nur im Dokument
  const ablage = document.createElement('div');
  ablage.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;visibility:hidden';
  ablage.append(svg);
  document.body.append(ablage);
  const seite = ansicht === 'Seite';
  let pose = seite ? poseFuer(id, 'stehen') : poseFuerFrontal(id, 'stehen');
  if (spielt && AUFTRITT.has(id))
    pose = { ...spielen(id, 0.25, seite ? { von: 'links' } : {}), gesicht: undefined };
  else if (spielt) pose = { ...pose, spiel: {} };
  if (pose.spiel) pose.spiel = { ...pose.spiel, von: 'links' };
  (seite ? setzePose : setzePoseFrontal)(svg, { ...grundpose(svg), ...pose });
  if (druck !== undefined)
    for (const e of svg.querySelectorAll('[data-druck]'))
      druck ? e.removeAttribute('display') : e.setAttribute('display', 'none');
  for (const e of svg.querySelectorAll('[display="none"]')) e.remove();
  if (LICHT[fassung]) beleuchte(svg, lichtFuer(LICHT[fassung], 960, 600));
  const b = svg.getBBox();
  const rand = 10;
  const box = [b.x - rand, b.y - rand, b.width + 2 * rand, b.height + 2 * rand].map(Math.round);
  svg.setAttribute('viewBox', box.join(' '));
  svg.setAttribute('width', box[2]);
  svg.setAttribute('height', box[3]);
  ablage.remove();
  return schreibe(svg);
}

/** Fahrzeug mit Leuten im Licht der Szene; { root, play, pause } wie bei baueElement(). */
export async function fahrzeug(v, fassung) {
  const auto = baueAutoproll(await lade(v.fahrzeug), v.wahl);
  if (!LICHT[fassung]) return auto;
  const ablage = document.createElement('div');
  ablage.style.cssText = 'position:absolute;width:900px;opacity:0;pointer-events:none';
  ablage.append(auto.root);
  document.body.append(ablage);
  const licht = lichtFuer(LICHT[fassung], 960, 600);
  const [x, y] = licht.richtung;
  beleuchte(
    auto.root,
    { ...licht, richtung: [v.wahl.spiegeln ? -x : x, y] },
    `licht-fahrzeug-${lichter++}`,
  );
  ablage.remove();
  auto.root.remove();
  return auto;
}
let lichter = 0;
async function fahrzeugText(v, fassung) {
  const { root } = await fahrzeug(v, fassung);
  for (const e of root.querySelectorAll('[display="none"]')) e.remove();
  const [, , b, h] = root.getAttribute('viewBox').split(' ');
  root.setAttribute('width', b);
  root.setAttribute('height', h);
  return schreibe(root);
}

/** Ebenen zu einem Bild stapeln; Kennungen je Ebene eindeutig, damit Masken und Verläufe nicht verwechselt werden. */
function gestapelt(texte) {
  const box = lies(texte[0]).getAttribute('viewBox');
  const [, , b, h] = box.split(/\s+/);
  const ebenen = texte.map((text, i) =>
    text
      .replace(/^<\?xml[^>]*\?>\s*/, '')
      .replace(/(\sid=")([^"]+)"/g, `$1e${i}-$2"`)
      .replace(/(url\(#)([^)]+)\)/g, `$1e${i}-$2)`)
      .replace(/(href="#)([^"]+)"/g, `$1e${i}-$2"`),
  );
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" width="${b}" height="${h}">${ebenen.join('')}</svg>`;
}

export async function svgText(eintrag, v, fassung) {
  if (v.rig) return figurText(await lade(v.rig), eintrag.id, v, fassung);
  if (v.fahrzeug) return fahrzeugText(v, fassung);
  if (v.lagen) return gestapelt(await Promise.all(v.lagen[fassung].map(lade)));
  return lade(v.fassungen[fassung]);
}

/** Dateien der Szene in Bewegung, von hinten nach vorn. Die Band auf der Bühne gehört nicht zum leeren Raum. */
export async function szenenEbenen(eintrag, zeit) {
  const ordner = eintrag.ebenen.replace('{zeit}', zeit);
  const liste = JSON.parse(await lade(`${ordner}/ebenen.json`));
  return liste
    .filter((e) => !e.band)
    .map((e) => ({ bewegt: e.bewegt, datei: `${ordner}/${e.datei}` }));
}

export const szeneBewegt = async (eintrag, zeit) =>
  gestapelt(await Promise.all((await szenenEbenen(eintrag, zeit)).map(({ datei }) => lade(datei))));

export async function pngBlob(text, laenge) {
  const svg = lies(text);
  const [, , b, h] = svg
    .getAttribute('viewBox')
    .split(/[\s,]+/)
    .map(Number);
  const mass = laenge / Math.max(b, h);
  const [breite, hoehe] = [Math.round(b * mass), Math.round(h * mass)];
  svg.setAttribute('width', breite);
  svg.setAttribute('height', hoehe);
  svg.style.setProperty('--lauf', 'paused');
  svg.style.setProperty('--t', `${SEKUNDE}s`);
  const url = URL.createObjectURL(new Blob([schreibe(svg)], { type: 'image/svg+xml' }));
  try {
    const bild = new Image();
    bild.src = url;
    await bild.decode();
    const flaeche = Object.assign(document.createElement('canvas'), {
      width: breite,
      height: hoehe,
    });
    flaeche.getContext('2d').drawImage(bild, 0, 0, breite, hoehe);
    const blob = await new Promise((fertig) => flaeche.toBlob(fertig, 'image/png'));
    if (!blob) throw new Error('Das Bild ist für dieses Gerät zu groß');
    return blob;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function speichere(blob, name) {
  const a = Object.assign(document.createElement('a'), {
    href: URL.createObjectURL(blob),
    download: name,
  });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
}
