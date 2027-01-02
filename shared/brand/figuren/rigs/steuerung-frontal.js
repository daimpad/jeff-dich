/**
 * Steuerung der 2D-Rigs von vorn und von hinten.
 *
 *   import { setzePoseFrontal, poseFuerFrontal, gehenFrontal } from './steuerung-frontal.js';
 *   setzePoseFrontal(svg, poseFuerFrontal('saengerin', 'singen'));
 *   setzePoseFrontal(svg, { oberarm_links: 90, mimik: 'lachen' });
 *
 * „links“ und „rechts“ meinen die Seite der Figur, nicht die des Bildes. Dieselbe Pose passt deshalb
 * auf Front und Rücken. Winkel in Grad, 0 = Ruhelage. Arme und Beine: positiv = vom Körper weg.
 * Kopf und Oberkörper: positiv = Neigung zur linken Seite der Figur.
 * hinten: { … } gilt nur für das Rückenbild, zum Beispiel für Beine, die beim Sitzen vom Betrachter weg zeigen.
 * kurz_<teil>: Verkürzung für Glieder, die auf den Betrachter zu oder von ihm weg zeigen (1 = volle Länge).
 */
import { setzeRad } from './rad.js';
import { setzeSpiel } from './instrument.js';
import { setzeGesicht, standardgesicht } from './mimik.js';
import { setzeRock } from './rock.js';
import { DORF, IM_ROLLSTUHL, armeBewegen, grundpose, ohneBeine } from './steuerung.js';

export const GELENKE_FRONTAL = {
  kopf: ['Kopf neigen', -18, 18],
  oberkoerper: ['Oberkörper', -10, 10],
  oberarm_links: ['Schulter links', -10, 165],
  unterarm_links: ['Ellbogen links', -150, 90],
  hand_links: ['Handgelenk links', -40, 40],
  oberarm_rechts: ['Schulter rechts', -10, 165],
  unterarm_rechts: ['Ellbogen rechts', -150, 90],
  hand_rechts: ['Handgelenk rechts', -40, 40],
  oberschenkel_links: ['Hüfte links', -10, 60],
  unterschenkel_links: ['Knie links', -60, 20],
  fuss_links: ['Fuß links', -12, 12],
  oberschenkel_rechts: ['Hüfte rechts', -10, 60],
  unterschenkel_rechts: ['Knie rechts', -60, 20],
  fuss_rechts: ['Fuß rechts', -12, 12],
};

const beide = (werte) =>
  Object.fromEntries(
    Object.entries(werte).flatMap(([k, v]) => [
      [`${k}_links`, v],
      [`${k}_rechts`, v],
    ]),
  );

const stand = { ...beide({ oberschenkel: 9, fuss: -3 }), y: 7 };
// Linke Hand in der Hüfte, die rechte bleibt frei
const HUEFTE = {
  oberarm_links: 42,
  unterarm_links: -96,
  hand_links: -14,
  hand_form_links: 'faust',
};

export const POSEN_FRONTAL = {
  stehen: {},
  breit: { ...beide({ oberarm: 14, unterarm: 6, oberschenkel: 12, fuss: -4 }), y: 13 },
  singen: {
    mimik: 'singen',
    kopf: 3,
    oberkoerper: -1,
    oberarm_links: 26,
    unterarm_links: 20,
    flaeche_rechts: 'a',
    ...beide({ oberschenkel: 7, fuss: -3 }),
    y: 5,
    instrument: 'mikro',
  },
  sticks: {
    mimik: 'schreien',
    ...beide({ oberarm: 62, unterarm: 88, hand: 0, oberschenkel: 8, fuss: -3 }),
    y: 6,
    instrument: 'stick',
  },
  faust: {
    mimik: 'schreien',
    kopf: -4,
    oberarm_rechts: 122,
    unterarm_rechts: 44,
    oberarm_links: 20,
    unterarm_links: 6,
    ...beide({ oberschenkel: 9, fuss: -3 }),
    y: 7,
    hand_form: 'faust',
  },
  jubel: {
    mimik: 'lachen',
    ...beide({ oberarm: 128, unterarm: 24, hand: 6, oberschenkel: 7, fuss: -3 }),
    y: 5,
  },
  rock: {
    mimik: 'grinsen',
    kopf: -4,
    ...stand,
    oberarm_rechts: 118,
    unterarm_rechts: 46,
    hand_form_rechts: 'rock',
    ...HUEFTE,
  },
  winken: { mimik: 'lachen', kopf: 3, oberarm_rechts: 92, unterarm_rechts: 66, hand_rechts: 6 },
  peace: {
    mimik: 'zwinkern',
    kopf: 3,
    ...stand,
    oberarm_rechts: 58,
    unterarm_rechts: 88,
    hand_form_rechts: 'peace',
  },
  zeigen: {
    kopf: -3,
    ...stand,
    oberarm_rechts: 82,
    unterarm_rechts: 10,
    hand_form_rechts: 'zeigen',
    ...HUEFTE,
  },
  daumen: {
    mimik: 'grinsen',
    kopf: 3,
    oberarm_rechts: 30,
    unterarm_rechts: 60,
    hand_form_rechts: 'daumen',
    flaeche_rechts: 'b', // Daumen nach oben
  },
  tanzen: {
    mimik: 'lachen',
    oberkoerper: 6,
    kopf: -5,
    oberarm_links: 92,
    unterarm_links: 66,
    oberarm_rechts: 46,
    unterarm_rechts: -84,
    oberschenkel_links: 28,
    unterschenkel_links: -44,
    fuss_links: 6,
    oberschenkel_rechts: 8,
    fuss_rechts: -3,
    y: 5,
    hand_form: 'faust',
  },
  mikro_hoch: {
    mimik: 'schreien',
    kopf: -3,
    ...stand,
    oberarm_rechts: 126,
    unterarm_rechts: 34,
    instrument: 'mikro',
    ...HUEFTE,
  },
  huefte: {
    ...beide({ oberarm: 42, unterarm: -96, hand: -14, oberschenkel: 6, fuss: -2 }),
    hand_form: 'faust',
    y: 4,
  },
  sprung: {
    mimik: 'lachen',
    ...beide({ oberarm: 118, unterarm: 30 }),
    oberschenkel_links: 44,
    unterschenkel_links: -58,
    fuss_links: 8,
    oberschenkel_rechts: 30,
    unterschenkel_rechts: -8,
    fuss_rechts: 8,
    y: -50,
    hand_form: 'faust',
  },
  sitzen: {
    ...beide({
      oberarm: 16,
      unterarm: -34,
      kurz_unterarm: 0.8,
      oberschenkel: 26,
      kurz_oberschenkel: 0.42,
      unterschenkel: -24,
      fuss: 0,
    }),
    y: 110,
  },
};

/** Damit das Mikrofon bei jeder Figur vor dem Mund sitzt. */
const mikro = (oberarm, kurz, unterarm, hand) => ({
  singen: {
    oberarm_rechts: oberarm,
    kurz_oberarm_rechts: kurz,
    unterarm_rechts: unterarm,
    hand_rechts: hand,
  },
});
const EINHAENDIG = ['mikro', 'spiegel'];
const JE_FIGUR = {
  ...Object.fromEntries(
    DORF.map((figur) => [
      figur,
      figur.startsWith('crew') ? mikro(12, 0.7, -155, 0) : mikro(10, 0.86, -150, 4),
    ]),
  ),
  saengerin: mikro(12, 0.6, -148, 6),
  gitarrist: mikro(12, 0.5, -125, 0),
  bassistin: mikro(12, 0.7, -155, 0),
  schlagzeuger: mikro(12, 0.5, -138, 10),
  tuerkisfigur: mikro(12, 0.7, -155, 0),
  grossauge: mikro(12, 0.7, -155, 0),
  fotofigur: mikro(12, 0.7, -155, 0),
  brillenfigur: mikro(12, 0.7, -155, 0),
  pinkfigur: mikro(12, 0.7, -155, 0),
  rapfigur: mikro(12, 0.7, -155, 0),
  tollenfigur: mikro(12, 0.7, -155, 0),
  rotfigur: mikro(12, 0.7, -155, 0),
  bartfigur: mikro(12, 0.7, -155, 0),
  blondfigur: mikro(12, 0.7, -155, 0),
  lederfigur: mikro(12, 0.7, -155, 0),
  festivalfigur: mikro(12, 0.7, -155, 0),
  baerenfigur: mikro(12, 0.7, -155, 0),
  dreadfigur: mikro(12, 0.7, -155, 0),
  mausefallenkraemer: mikro(12, 0.7, -155, 0),
  auswanderer: mikro(12, 0.7, -155, 0),
  auswanderin: mikro(12, 0.7, -155, 0),
  auswanderkind: mikro(12, 0.7, -155, 0),
  sickelzahn: mikro(12, 0.7, -155, 0),
  pfauenfigur: mikro(12, 0.7, -155, 0),
  spiegelfigur: {
    ...mikro(12, 0.7, -155, 0),
    // Handfläche nach vorn, damit das Glas über der Faust steht
    spiegel: {
      instrument: 'spiegel',
      oberarm_rechts: 14,
      unterarm_rechts: 104,
      flaeche_rechts: 'b',
      kopf: -7,
    },
  },
  // Breite Figur: der freie Arm bleibt näher am Körper, damit die Hand im Bild bleibt
  wuschelfigur: {
    singen: { ...mikro(12, 0.7, -155, 0).singen, oberarm_links: 14, unterarm_links: 8 },
  },
  // Kurzer rechter Arm: Das Mikrofon steht schräg vor dem Kinn
  elfe: {
    ...mikro(34, 0.9, -172, 0),
    rock: { oberarm_rechts: 84, unterarm_rechts: 36 },
    mikro_hoch: { oberarm_rechts: 84, unterarm_rechts: 36 },
  },
};

// Im Rollstuhl liegen die Hände in Ruhe auf den Beinen; jede andere Pose beginnt mit ausgestreckten Armen
const ARME_FREI = beide({ kurz_unterarm: 1, hand: 0 });

/** Gespeicherte Pose, passend zur Figur. */
export const poseFuerFrontal = (figur, name) => {
  const pose = { ...POSEN_FRONTAL[name], ...JE_FIGUR[figur]?.[name] };
  if (!IM_ROLLSTUHL.has(figur)) return pose;
  return name === 'stehen' ? {} : { ...ARME_FREI, ...ohneBeine(pose) };
};

const summe = (pose, seite) =>
  ['oberarm', 'unterarm', 'hand'].reduce((s, t) => s + (pose[`${t}_${seite}`] ?? 0), 0);

/** Pose auf ein geladenes Front- oder Rückenbild anwenden; nicht genannte Gelenke gehen in die Ruhelage. */
export function setzePoseFrontal(svg, winkelwerte = {}) {
  const hinten = svg.dataset.ansicht === 'hinten';
  // hinten: abweichende Werte nur für die Rückansicht
  const pose = { ...grundpose(svg), ...winkelwerte, ...(hinten && winkelwerte.hinten) };
  setzeSpiel(svg, pose.spiel, pose);
  setzeRad(svg, pose.rad);
  for (const g of svg.querySelectorAll('[data-teil]')) {
    const { teil, px, py } = g.dataset;
    const mitte = /^(kopf|oberkoerper|figur)$/.test(teil);
    const winkel = (pose[teil] ?? 0) * (mitte && !hinten ? 1 : -1);
    let lage = '';
    if (teil === 'figur') lage = `translate(${pose.x ?? 0} ${pose.y ?? 0}) `;
    if (teil === 'kopf') lage = `translate(0 ${pose.kopf_y ?? 0}) `;
    g.setAttribute('transform', `${lage}rotate(${winkel} ${px} ${py})`);
  }
  for (const g of svg.querySelectorAll('[data-kurz]')) {
    const { kurz, px, py, achse } = g.dataset;
    const k = pose[`kurz_${kurz}`] ?? 1;
    g.setAttribute(
      'transform',
      k === 1
        ? ''
        : `translate(${px} ${py}) rotate(${achse}) scale(1 ${k}) rotate(${-achse}) translate(${-px} ${-py})`,
    );
  }
  for (const g of svg.querySelectorAll('[data-schub]')) {
    const { schub, dx, dy } = g.dataset;
    const k = (pose[`kurz_${schub}`] ?? 1) - 1;
    g.setAttribute(
      'transform',
      k ? `translate(${(dx * k).toFixed(2)} ${(dy * k).toFixed(2)})` : '',
    );
  }
  const zeige = (e, an) => {
    if (an) e.removeAttribute('display');
    else e.setAttribute('display', 'none');
  };
  // Zeigt das Glied auf den Betrachter zu, liegt das nächste sichtbar davor: Umriss am Gelenk stehen lassen
  for (const g of svg.querySelectorAll('[data-flicken]'))
    zeige(g, (pose[`kurz_${g.dataset.flicken}`] ?? 1) > 0.72);
  for (const g of svg.querySelectorAll('[data-davor]'))
    zeige(g, (pose[`kurz_${g.dataset.davor}`] ?? 1) <= 0.72);
  const instrument = pose.instrument ?? 'ohne';
  for (const seite of ['links', 'rechts']) {
    // Mikrofon und Handspiegel nur in der rechten Hand, Sticks in beiden
    const haelt = instrument === 'stick' || (EINHAENDIG.includes(instrument) && seite === 'rechts');
    const form = haelt ? 'faust' : (pose[`hand_form_${seite}`] ?? pose.hand_form ?? 'offen');
    // Hängt der Arm, zeigt der Handrücken nach vorn, ist er erhoben, die Handfläche
    const gedreht = Math.abs(summe(pose, seite)) > 115;
    const flaeche = pose[`flaeche_${seite}`] ?? (gedreht ? 'b' : 'a');
    for (const e of svg.querySelectorAll(`[data-teil="hand_${seite}"] [data-variante]`))
      zeige(e, e.dataset.variante.split(' ').includes(form) && e.dataset.seite === flaeche);
    for (const e of svg.querySelectorAll(`[data-teil="hand_${seite}"] [data-instrument]`))
      zeige(e, haelt && e.dataset.instrument === instrument);
  }
  const koepfe = [...svg.querySelectorAll('[data-mimik]')];
  const ersatz = { singen: 'schreien', schreien: 'singen', lachen: 'grinsen', grinsen: 'lachen' };
  const wunsch = pose.mimik ? [pose.mimik, ersatz[pose.mimik], 'lachen'] : [];
  // Lebendiges Gesicht: der Kopf mit den Maßen für mimik.js, meist der neutrale
  const gesicht = pose.gesicht ?? standardgesicht(svg.dataset.figur);
  const lebendig = gesicht && !pose.mimik ? svg.querySelector('[data-mimik] [data-gesicht]') : null;
  const mimik =
    lebendig?.closest('[data-mimik]').dataset.mimik ??
    wunsch.find((m) => koepfe.some((k) => k.dataset.mimik === m)) ??
    'neutral';
  setzeGesicht(svg, lebendig ? gesicht : null);
  for (const k of koepfe) zeige(k, k.dataset.mimik === mimik);
  setzeRock(svg);
}

/** Gang auf den Betrachter zu oder von ihm weg, t von 0 bis 1 (endlos wiederholbar). */
export function gehenFrontal(t) {
  const p = t * 2 * Math.PI;
  const pose = { x: -5 * Math.sin(p), oberkoerper: 1.2 * Math.sin(p), kopf: -1.2 * Math.sin(p) };
  for (const [seite, q] of [
    ['links', p],
    ['rechts', p + Math.PI],
  ]) {
    const hub = Math.max(0, Math.sin(q));
    const schwung = Math.max(0, -Math.sin(q));
    pose[`oberschenkel_${seite}`] = -3 + 2 * hub;
    pose[`kurz_oberschenkel_${seite}`] = 1 - 0.14 * hub;
    pose[`kurz_unterschenkel_${seite}`] = 1 - 0.2 * hub;
    pose[`oberarm_${seite}`] = 4 + 2 * schwung;
    pose[`unterarm_${seite}`] = -4 - 8 * schwung;
    pose[`kurz_oberarm_${seite}`] = 1 - 0.07 * schwung;
    pose[`kurz_unterarm_${seite}`] = 1 - 0.24 * schwung;
  }
  pose.y = 5 * Math.cos(2 * p) - 5;
  return pose;
}

/** Rollstuhl fahren, von vorn oder hinten gesehen, t von 0 bis 1 (endlos wiederholbar). */
export function rollenFrontal(t, schieben = false) {
  const p = t * 2 * Math.PI;
  const pose = { kopf: 1.2 * Math.sin(p) };
  if (!schieben) return pose;
  const s = (1 - Math.cos(p)) / 2;
  for (const seite of ['links', 'rechts']) {
    pose[`oberarm_${seite}`] = 34 - 6 * s;
    pose[`kurz_oberarm_${seite}`] = 0.86 + 0.1 * s;
    pose[`unterarm_${seite}`] = -38 + 14 * s;
    pose[`kurz_unterarm_${seite}`] = 0.78 + 0.14 * s;
    pose[`hand_${seite}`] = 4;
  }
  return { ...pose, hand_form: 'faust', instrument: 'ohne' };
}

/** Kopfnicken und Federn in den Knien über einer beliebigen Pose, t von 0 bis 1. */
export function nickenFrontal(t, pose = {}) {
  const s = (1 - Math.cos(t * 2 * Math.PI)) / 2;
  const neu = { ...pose, kopf_y: 7 * s, y: (pose.y ?? 0) + 8 * s };
  for (const seite of ['links', 'rechts'])
    for (const teil of ['oberschenkel', 'unterschenkel']) {
      const name = `kurz_${teil}_${seite}`;
      neu[name] = (pose[name] ?? 1) * (1 - 0.022 * s);
    }
  return neu;
}

/** Kräftiges Kopfschwingen im Takt über einer beliebigen Pose, t von 0 bis 1 (zwei Schläge). */
export function headbangenFrontal(t, pose = {}) {
  const neu = nickenFrontal((2 * t) % 1, pose);
  const seitlich = Math.sin(t * 2 * Math.PI);
  neu.kopf = (pose.kopf ?? 0) + 11 * seitlich;
  neu.kopf_y *= 1.6;
  neu.oberkoerper = (pose.oberkoerper ?? 0) + 3 * seitlich;
  return neu;
}

/** Arme wiegen, siehe `armeBewegen()` in steuerung.js. */
export const armeBewegenFrontal = (t, pose) => armeBewegen(t, pose, ['links', 'rechts']);
