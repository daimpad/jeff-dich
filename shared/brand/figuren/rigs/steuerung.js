/**
 * Steuerung der 2D-Rigs im Profil (Blickrichtung links).
 *
 *   import { setzePose, poseFuer, gehen } from './steuerung.js';
 *   setzePose(svg, poseFuer('saengerin', 'singen'));
 *   setzePose(svg, { oberarm_nah: 90 });
 *
 * Winkel in Grad, 0 = Ruhelage. Arme und Beine: positiv = nach vorn. Knie und Ellbogen: positiv = beugen.
 * Kiefer: positiv = öffnen. Kopf und Oberkörper: positiv = nach hinten.
 */
import { setzeRad } from './rad.js';
import { setzeSpiel } from './instrument.js';
import { setzeRock } from './rock.js';
import { setzeGesicht, standardgesicht, verformungFuer } from './mimik.js';

export const GELENKE = {
  kopf: ['Kopf', -20, 20],
  braue: ['Braue', -10, 14],
  kiefer: ['Mund öffnen', 0, 12],
  oberkoerper: ['Oberkörper', -14, 10],
  oberarm_nah: ['Schulter vorn', -60, 170],
  unterarm_nah: ['Ellbogen vorn', 0, 125],
  hand_nah: ['Handgelenk vorn', -35, 35],
  oberarm_fern: ['Schulter hinten', -60, 170],
  unterarm_fern: ['Ellbogen hinten', 0, 125],
  hand_fern: ['Handgelenk hinten', -35, 35],
  oberschenkel_nah: ['Hüfte vorn', -40, 95],
  unterschenkel_nah: ['Knie vorn', 0, 110],
  fuss_nah: ['Fuß vorn', -20, 20],
  oberschenkel_fern: ['Hüfte hinten', -40, 95],
  unterschenkel_fern: ['Knie hinten', 0, 110],
  fuss_fern: ['Fuß hinten', -20, 20],
};

/** Handformen; alle Figuren haben sie in jeder Ansicht. */
export const HANDFORMEN = {
  offen: 'Offen',
  faust: 'Faust',
  rock: 'Rockhand',
  peace: 'Peace',
  zeigen: 'Zeigen',
  daumen: 'Daumen',
};

export const POSEN = {
  stehen: {},
  schritt: {
    oberarm_nah: -26,
    unterarm_nah: 18,
    oberarm_fern: 28,
    unterarm_fern: 30,
    oberschenkel_nah: 24,
    unterschenkel_nah: 6,
    fuss_nah: 6,
    oberschenkel_fern: -22,
    unterschenkel_fern: 18,
    fuss_fern: -12,
    y: 26,
  },
  singen: {
    kopf: 8,
    braue: 8,
    kiefer: 11,
    oberkoerper: 3,
    oberarm_nah: 57,
    unterarm_nah: 82,
    oberarm_fern: -24,
    unterarm_fern: 30,
    oberschenkel_nah: 9,
    oberschenkel_fern: -10,
    unterschenkel_fern: 6,
    y: 3,
    hand: 'faust',
    instrument: 'mikro',
  },
  sticks: {
    kopf: 4,
    kiefer: 6,
    oberarm_nah: 50,
    unterarm_nah: 52,
    hand_nah: -10,
    oberarm_fern: 100,
    unterarm_fern: 42,
    hand_fern: -10,
    oberschenkel_nah: 8,
    oberschenkel_fern: -9,
    y: 3,
    hand: 'faust',
    instrument: 'stick',
  },
  faust: {
    kopf: 6,
    braue: -6,
    kiefer: 10,
    oberarm_nah: -22,
    unterarm_nah: 46,
    oberarm_fern: 128,
    unterarm_fern: 16,
    oberschenkel_nah: 10,
    oberschenkel_fern: -12,
    unterschenkel_fern: 8,
    y: 5,
    hand: 'faust',
  },
  rennen: {
    oberkoerper: -9,
    kopf: 5,
    oberarm_nah: -46,
    unterarm_nah: 82,
    oberarm_fern: 42,
    unterarm_fern: 88,
    oberschenkel_nah: 58,
    unterschenkel_nah: 66,
    oberschenkel_fern: -28,
    unterschenkel_fern: 52,
    fuss_fern: -16,
    y: -14,
    hand: 'faust',
  },
  rock: {
    kopf: 6,
    oberarm_nah: -10,
    unterarm_nah: 20,
    oberarm_fern: 120,
    unterarm_fern: 18,
    oberschenkel_nah: 9,
    oberschenkel_fern: -10,
    unterschenkel_fern: 6,
    y: 4,
    hand_form_fern: 'rock',
  },
  winken: { kopf: 3, oberarm_fern: 104, unterarm_fern: 46 },
  peace: { kopf: 2, oberarm_fern: 78, unterarm_fern: 78, hand_form_fern: 'peace' },
  zeigen: { oberarm_fern: 82, unterarm_fern: 6, hand_form_fern: 'zeigen' },
  daumen: { oberarm_fern: 34, unterarm_fern: 58, hand_form_fern: 'daumen' },
  sprung: {
    kopf: 6,
    braue: 8,
    kiefer: 11,
    oberkoerper: -3,
    oberarm_nah: -38,
    unterarm_nah: 70,
    oberarm_fern: 126,
    unterarm_fern: 18,
    oberschenkel_nah: 62,
    unterschenkel_nah: 92,
    fuss_nah: -10,
    oberschenkel_fern: -8,
    unterschenkel_fern: 72,
    fuss_fern: -14,
    y: -60,
    hand: 'faust',
  },
  sitzen: {
    kopf: 2,
    oberarm_nah: 34,
    unterarm_nah: 52,
    oberarm_fern: 42,
    unterarm_fern: 50,
    oberschenkel_nah: 86,
    unterschenkel_nah: 84,
    oberschenkel_fern: 82,
    unterschenkel_fern: 78,
    y: 150,
  },
};

/** Breite Schultern, kurze Reichweite: Mikrofon weiter vom Mund, erhobene Faust weiter vor dem Gesicht. */
const FAUST_FREI = { oberarm_fern: 116, unterarm_fern: 4 };
// Hand vor dem Gesicht statt dahinter
const HAND_FREI = {
  rock: FAUST_FREI,
  winken: { oberarm_fern: 94, unterarm_fern: 30 },
  peace: { oberarm_fern: 62, unterarm_fern: 58 },
};
/** Dorfbewohner, Kinder und Crew (tools/figuren/rig/dorf.py): gleiche Gelenke, gleiche Reichweite. */
export const DORF = [
  'buergermeister',
  'sparkassenleitung',
  'baecker',
  'handwerkerin',
  'lehrer',
  'altenpfleger',
  'oma',
  'tierforscherin',
  'direktorin',
  'wirtin',
  'baeuerin',
  'bauer',
  'foersterin',
  'steinbrucharbeiter',
  'polizist-1',
  'polizist-2',
  'polizistin',
  'feuerwehrfrau',
  'feuerwehrmann',
  'sanitaeter',
  'sanitaeterin',
  'buerger-1',
  'buerger-2',
  'buerger-3',
  'buerger-4',
  'buerger-5',
  'buerger-6',
  'kind-1',
  'kind-2',
  'crew-1',
  'crew-2',
  'crew-3',
  'crew-4',
  'crew-5',
  'pilotin',
  'zahnputzer',
  'braut',
  'braut-2',
  'punkfan',
  'corefan',
  'ufomutter',
  'ufovater',
  'ufokind',
  'kommissarin',
  'kommissar',
  'nachbar',
  'nachbarin',
  'nachbarssohn',
  'physiklehrerin',
  'grossvater',
  'kursjunge',
];
const JE_FIGUR = {
  ...Object.fromEntries(DORF.map((figur) => [figur, HAND_FREI])),
  festivalfigur: HAND_FREI,
  rotfigur: HAND_FREI,
  // Kurze Arme an einem breiten Körper: Die Hand braucht mehr Abstand
  wuschelfigur: {
    rock: { oberarm_fern: 104, unterarm_fern: 8 },
    winken: { oberarm_fern: 98, unterarm_fern: 12 },
    peace: { oberarm_fern: 84, unterarm_fern: 14 },
    daumen: { oberarm_fern: 66, unterarm_fern: 20 },
  },
  grossauge: HAND_FREI,
  dreadfigur: HAND_FREI,
  sickelzahn: HAND_FREI,
  pfauenfigur: HAND_FREI,
  spiegelfigur: {
    ...HAND_FREI,
    spiegel: { instrument: 'spiegel', oberarm_nah: 24, unterarm_nah: 72, kopf: 4 },
  },
  gitarrist: {
    ...HAND_FREI,
    singen: { oberarm_nah: 67, unterarm_nah: 54, hand_nah: 14 },
    faust: FAUST_FREI,
    sprung: FAUST_FREI,
  },
  // Der linke Arm endet unter dem Ellbogen, der rechte ist kurz und hält das Mikrofon
  elfe: {
    rock: { oberarm_fern: 92, unterarm_fern: 14 },
    winken: { oberarm_fern: 82, unterarm_fern: 22 },
    peace: { oberarm_fern: 76, unterarm_fern: 28 },
    singen: { oberarm_nah: 12, unterarm_nah: 40, oberarm_fern: 66, unterarm_fern: 66 },
    sticks: { oberarm_nah: 20, unterarm_nah: 40, oberarm_fern: 74, unterarm_fern: 50 },
    faust: { oberarm_nah: 10, unterarm_nah: 40, oberarm_fern: 92, unterarm_fern: 14 },
  },
  schlagzeuger: {
    ...HAND_FREI,
    singen: { oberarm_nah: 71, unterarm_nah: 53, hand_nah: 12 },
    faust: FAUST_FREI,
    sprung: FAUST_FREI,
  },
};

/** Figuren im Rollstuhl: Posen bewegen nur, was über dem Sitz liegt. */
export const IM_ROLLSTUHL = new Set(['elfe', 'grossauge']);
const BEINE = /^(oberschenkel|unterschenkel|fuss)_|^y$/;
export const ohneBeine = (pose) =>
  Object.fromEntries(Object.entries(pose).filter(([name]) => !BEINE.test(name)));

/** Gespeicherte Pose, passend zur Figur. */
export const poseFuer = (figur, name) => {
  const pose = { ...POSEN[name], ...JE_FIGUR[figur]?.[name] };
  return IM_ROLLSTUHL.has(figur) ? ohneBeine(pose) : pose;
};

/** Ruhehaltung aus dem SVG; nur Figuren im Rollstuhl haben eine eigene. */
export const grundpose = (svg) => JSON.parse(svg.dataset.grund ?? '{}');

const GEGENLAEUFIG = /^(kiefer|braue|unterschenkel_)/;

/** Mundhöhle als geschlossene Form zwischen Oberlippe (fest) und Unterlippe (dreht mit dem Kiefer). */
function oeffneMund(svg, winkel, feld) {
  const mund = svg.querySelector('[data-mund]');
  const kiefer = svg.querySelector('[data-teil="kiefer"]');
  if (!mund || !kiefer) return;
  const lies = (text) =>
    text.split(' ').map((p) => {
      const [x, y] = p.split(',').map(Number);
      const [dx, dy] = feld ? feld(x, y) : [0, 0];
      return [x + dx, y + dy];
    });
  const text = (p) => p.map((v) => v.toFixed(1)).join(' ');
  const linie = (punkte) => punkte.map(text).join('L');
  const [hoehle, zaehne] = mund.children;
  const oben = lies(mund.dataset.oben);
  zaehne.setAttribute('d', '');
  if (winkel < 1) {
    hoehle.setAttribute('fill', 'none');
    hoehle.setAttribute('d', `M${linie(oben)}`);
    return;
  }
  const [px, py] = [Number(kiefer.dataset.px), Number(kiefer.dataset.py)];
  const a = (-winkel * Math.PI) / 180;
  const [c, s] = [Math.cos(a), Math.sin(a)];
  const unten = lies(mund.dataset.unten).map(([x, y]) => [
    px + (x - px) * c - (y - py) * s,
    py + (x - px) * s + (y - py) * c,
  ]);
  const n = oben.length - 1;
  const weite = Math.hypot(oben[0][0] - unten[0][0], oben[0][1] - unten[0][1]);
  const bogen = (p, q, dx) => `Q${text([(p[0] + q[0]) / 2 + dx, (p[1] + q[1]) / 2])} ${text(q)}`;
  hoehle.setAttribute('fill', mund.dataset.farbe);
  hoehle.setAttribute(
    'd',
    `M${linie(oben)}${bogen(oben[n], unten[n], weite * 0.35)}L${linie(unten.slice(0, n).reverse())}${bogen(unten[0], oben[0], weite * 0.55)}Z`,
  );
  if (mund.dataset.zaehne !== '1' || weite < 4) return;
  const hoehe = Math.min(3.4, weite * 0.3);
  const kante = oben.slice(Math.round(n * 0.4), Math.round(n * 0.85) + 1);
  const versetzt = (dy) => kante.map(([x, y]) => [x, y + dy]);
  zaehne.setAttribute('d', `M${linie(versetzt(1))}L${linie(versetzt(1 + hoehe).reverse())}Z`);
}

/** Schwingt das vordere Bein nach hinten, endet die Beckenlinie dort, wo der Umriss des Oberschenkels sie schneidet. */
function kuerzeBeckenlinie(svg, winkel) {
  const linie = svg.querySelector('[data-beckenlinie]');
  if (!linie) return;
  linie.removeAttribute('stroke-dasharray');
  if (winkel >= 0) return;
  const laenge = linie.getTotalLength();
  // 4 Einheiten Zugabe, damit sich beide Linien sicher überdecken
  const weg = Number(linie.dataset.beckenlinie) * Math.tan((-winkel * Math.PI) / 360) - 4;
  if (weg <= 0) return;
  linie.setAttribute(
    'stroke-dasharray',
    `${Math.max(laenge * 0.2, laenge - weg).toFixed(1)} ${Math.ceil(laenge) + 9}`,
  );
}

/** Pose auf ein geladenes Rig-SVG anwenden; nicht genannte Gelenke gehen in die Ruhelage. */
export function setzePose(svg, winkelwerte = {}) {
  const pose = { ...grundpose(svg), ...winkelwerte };
  pose.gesicht ??= standardgesicht(svg.dataset.figur);
  // Beim Sprechen geht der Kiefer mit, höchstens 8 Grad
  if (pose.gesicht) pose.kiefer = (pose.kiefer ?? 0) + 8 * (pose.gesicht.auf ?? 0);
  for (const g of svg.querySelectorAll('[data-teil]')) {
    const { teil, px, py } = g.dataset;
    const winkel = (pose[teil] ?? 0) * (GEGENLAEUFIG.test(teil) ? -1 : 1);
    const lage = teil === 'figur' ? `translate(${pose.x ?? 0} ${pose.y ?? 0}) ` : '';
    g.setAttribute('transform', `${lage}rotate(${winkel} ${px} ${py})`);
  }
  setzeSpiel(svg, pose.spiel, pose);
  setzeRad(svg, pose.rad);
  setzeGesicht(svg, pose.gesicht);
  oeffneMund(svg, pose.kiefer ?? 0, verformungFuer(svg, pose.gesicht));
  kuerzeBeckenlinie(svg, pose.oberschenkel_nah ?? 0);
  const zeige = (auswahl, an) => {
    for (const e of svg.querySelectorAll(auswahl)) {
      if (an) e.removeAttribute('display');
      else e.setAttribute('display', 'none');
    }
  };
  const instrument = pose.instrument ?? 'ohne';
  // hand gilt für beide Hände, hand_form_nah und hand_form_fern für eine
  for (const seite of ['nah', 'fern']) {
    const form =
      instrument === 'ohne' ? (pose[`hand_form_${seite}`] ?? pose.hand ?? 'offen') : 'faust';
    const hand = `[data-teil="hand_${seite}"] [data-variante`;
    zeige(`${hand}]`, false);
    zeige(`${hand}~="${form}"]`, true);
  }
  zeige('[data-variante="auge_offen"]', pose.auge !== 'zu');
  zeige('[data-variante="auge_zu"]', pose.auge === 'zu');
  // Rock und Schürze liegen im Sitzen auf den Oberschenkeln
  const sitzt = (pose.oberschenkel_nah ?? 0) > 50;
  zeige('[data-haltung="steht"]', !sitzt);
  zeige('[data-haltung="sitzt"]', sitzt);
  zeige('[data-instrument]', false);
  // Mikrofon und Handspiegel nur in einer Hand, möglichst der vorderen, Sticks in beiden
  const mikrohand = svg.querySelector('[data-teil="hand_nah"]') ? 'hand_nah' : 'hand_fern';
  if (['mikro', 'spiegel'].includes(instrument))
    zeige(`[data-teil="${mikrohand}"] [data-instrument="${instrument}"]`, true);
  if (instrument === 'stick') zeige('[data-instrument="stick"]', true);
  setzeRock(svg);
}

/** Gangzyklus, t von 0 bis 1 (endlos wiederholbar). */
export function gehen(t) {
  const p = t * 2 * Math.PI;
  const bein = (q) => ({
    huefte: 24 * Math.sin(q),
    knie: 5 + 46 * Math.max(0, Math.cos(q)) ** 1.3,
    fuss: 9 * Math.sin(q),
  });
  const nah = bein(p);
  const fern = bein(p + Math.PI);
  return {
    kopf: 1.5 * Math.cos(2 * p),
    oberkoerper: -2,
    oberarm_nah: -26 * Math.sin(p),
    unterarm_nah: 24 - 10 * Math.sin(p),
    oberarm_fern: 26 * Math.sin(p),
    unterarm_fern: 24 + 10 * Math.sin(p),
    oberschenkel_nah: nah.huefte,
    unterschenkel_nah: nah.knie,
    fuss_nah: nah.fuss,
    oberschenkel_fern: fern.huefte,
    unterschenkel_fern: fern.knie,
    fuss_fern: fern.fuss,
    y: 20 * Math.sin(p) ** 2,
  };
}

// Rollstuhl im Maß des Rigs: Achse und Griffweite am Greifreifen, Schulter, Ellbogen und Handteller der Ruhelage
const RAD = { x: 165, y: 720, r: 131 };
const ARM = { schulter: [146, 345], ellbogen: [154, 462], griff: [109, 618] };
const GRAD = 180 / Math.PI;
const richtung = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]) * GRAD;
const abstand = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);

/** Schulter- und Ellbogenwinkel, mit denen die Hand den Punkt erreicht; der Ellbogen zeigt nach hinten. */
function greife(ziel) {
  const { schulter, ellbogen, griff } = ARM;
  const [a, b] = [abstand(schulter, ellbogen), abstand(ellbogen, griff)];
  const d = Math.min(abstand(schulter, ziel), a + b - 0.5);
  const oben = richtung(schulter, ziel) - Math.acos((a * a + d * d - b * b) / (2 * a * d)) * GRAD;
  const spitze = [schulter[0] + a * Math.cos(oben / GRAD), schulter[1] + a * Math.sin(oben / GRAD)];
  const oberarm = oben - richtung(schulter, ellbogen);
  return { oberarm, unterarm: richtung(spitze, ziel) - richtung(ellbogen, griff) - oberarm };
}

/**
 * Rollstuhl fahren, t von 0 bis 1 (endlos wiederholbar). schieben: Die Hände treiben die Greifreifen an;
 * sonst rollen nur die Räder, zum Beispiel wenn jemand schiebt.
 */
export function rollen(t, schieben = false) {
  const pose = {
    rad_nah: -90 * t,
    rad_fern: -90 * t,
    lenkrad_nah: -360 * t,
    lenkrad_fern: -360 * t,
    kopf: 1.2 * Math.sin(t * 2 * Math.PI),
  };
  if (!schieben) return pose;
  // Erste Hälfte: Die Hand geht mit dem Reifen nach vorn. Zweite Hälfte: Sie kehrt über dem Reifen zurück.
  const vor = t < 0.5;
  const s = (1 - Math.cos((vor ? t : 1 - t) * 2 * Math.PI)) / 2;
  const w = (289 - 52 * s) / GRAD;
  const r = RAD.r + (vor ? 0 : 26 * Math.sin((t - 0.5) * 2 * Math.PI));
  const { oberarm, unterarm } = greife([RAD.x + r * Math.cos(w), RAD.y + r * Math.sin(w)]);
  for (const seite of ['nah', 'fern']) {
    pose[`oberarm_${seite}`] = oberarm;
    pose[`unterarm_${seite}`] = unterarm;
  }
  return { ...pose, hand: 'faust', instrument: 'ohne' };
}

/** Kopfnicken im Takt über einer beliebigen Pose, t von 0 bis 1. */
export function nicken(t, pose = {}) {
  const s = (1 - Math.cos(t * 2 * Math.PI)) / 2;
  return {
    ...pose,
    kopf: (pose.kopf ?? 0) - 12 * s,
    oberkoerper: (pose.oberkoerper ?? 0) - 3 * s,
    oberarm_nah: (pose.oberarm_nah ?? 0) + 5 * s,
    unterarm_nah: (pose.unterarm_nah ?? 0) + 6 * s,
  };
}

/** Kräftiges Kopfschwingen im Takt über einer beliebigen Pose, t von 0 bis 1. */
export function headbangen(t, pose = {}) {
  const s = (1 - Math.cos(t * 2 * Math.PI)) / 2;
  return {
    ...pose,
    kopf: (pose.kopf ?? 0) - 24 * s,
    oberkoerper: (pose.oberkoerper ?? 0) - 7 * s,
    oberarm_nah: (pose.oberarm_nah ?? 0) + 8 * s,
    unterarm_nah: (pose.unterarm_nah ?? 0) + 8 * s,
  };
}

/** Arme wiegen über einer beliebigen Pose, erhobene stärker als hängende; t von 0 bis 1, für alle Ansichten. */
export function armeBewegen(t, pose = {}, seiten = ['nah', 'fern']) {
  const neu = { ...pose };
  seiten.forEach((seite, i) => {
    const [o, u] = [pose[`oberarm_${seite}`] ?? 0, pose[`unterarm_${seite}`] ?? 0];
    const hoch = Math.abs(o) > 55 || Math.abs(o + u) > 95;
    const welle = (v) => Math.sin((t + i / 2 + v) * 2 * Math.PI);
    neu[`oberarm_${seite}`] = o + (hoch ? 5 : 2) * welle(0);
    neu[`unterarm_${seite}`] = u + (hoch ? 12 : 3) * welle(-0.08);
  });
  return neu;
}
