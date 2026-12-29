/**
 * Überzeichnete Gangarten für die Rigs im Profil (Blickrichtung links).
 *
 *   import { beinmasse, schreiten, anhalten } from './gangarten.js';
 *   const masse = beinmasse(svg);
 *   setzePose(svg, schreiten(masse, 'stolz', phase));
 *
 * Anders als bei gehen() in steuerung.js steht zuerst fest, wo die Füße sind. Knie und Hüfte werden daraus
 * gerechnet, deshalb bleibt der Standfuß wirklich stehen, solange sich der Körper um schrittweg() bewegt.
 * phase: 1 = zwei Schritte. Der vordere Fuß setzt bei 0 auf, der hintere bei 0,5.
 */
const RAD = Math.PI / 180;
const PI2 = Math.PI * 2;
const klemme = (v, a, b) => Math.min(Math.max(v, a), b);
const weich = (t) => t * t * (3 - 2 * t);
const stufe = (t, a, b) => weich(klemme((t - a) / (b - a), 0, 1));
const mische = (a, b, u) => a + (b - a) * u;

/**
 * Lose hängende Arme. Der Oberarm schwingt, der Unterarm kommt später nach und die Hand zuletzt, wie an
 * einem Seil. Beim Auftreten sacken Unterarme und Hände noch einmal durch.
 *
 * mitte, schwung  Oberarm, gemessen zur Senkrechten, nicht zum Oberkörper: Die Arme hängen auch bei
 *                 vorgebeugtem oder zurückgelehntem Körper nach unten
 * beuge, knick    Ellbogen: Ruhelage und Ausschlag     hand  Ausschlag des Handgelenks
 * nach            Verzögerung von Glied zu Glied, in Gangzyklen
 * sacken          Nachfedern beim Auftreten            fern  Versatz des hinteren Arms, 0,5 = gegengleich
 */
function arme(p, lehne, { mitte, schwung, beuge, knick, hand, nach, sacken, fern = 0.5 }) {
  const pose = {};
  for (const [seite, ab] of [
    ['nah', 0.5],
    ['fern', 0.5 + fern],
  ]) {
    const welle = (spaeter) => Math.cos(PI2 * (p - ab - spaeter));
    const ruck = (spaeter) => Math.cos(2 * PI2 * (p - 0.12 - spaeter));
    pose[`oberarm_${seite}`] = mitte + schwung * welle(0) - lehne;
    pose[`unterarm_${seite}`] = Math.max(2, beuge + knick * welle(nach) - sacken * ruck(nach / 2));
    pose[`hand_${seite}`] = hand * welle(nach * 2.2) - sacken * 1.3 * ruck(nach);
  }
  return pose;
}

/**
 * weite  Weg je zwei Schritte in Einheiten des Rigs     stand  Anteil, in dem ein Fuß am Boden ist
 * hub    Höhe des Fußes beim Durchschwingen             ferse  Fußspitze hoch beim Aufsetzen, in Grad
 * tief   Hüfte dauerhaft tiefer                         federn Auf und Ab der Hüfte
 * fall   wann im Schritt die Hüfte am tiefsten ist      zug    Körper stockt beim Auftreten und zieht nach
 * doppelt  zweimal federn je Schritt statt einmal
 * oben   Haltung von Kopf und Oberkörper, k = Nicken je Schritt     arme  siehe arme()
 */
export const GANGARTEN = {
  // Rockstar auf dem Weg zur Bühne: Brust raus, Beine werfen, Arme schlenkern weit
  stolz: {
    weite: 600,
    stand: 0.56,
    hub: 120,
    ferse: 30,
    tief: 44,
    federn: 20,
    fall: 0.1,
    zug: 0.35,
    oben: (k) => ({ oberkoerper: 7 - 4 * k, kopf: 4 - 13 * k, braue: -4 }),
    arme: { mitte: -4, schwung: 36, beuge: 8, knick: 13, hand: 24, nach: 0.11, sacken: 4 },
  },
  // Monster im Anmarsch: Knie bis zur Hüfte, der Körper sackt ein, die Arme baumeln schwer davor
  stampfen: {
    weite: 470,
    stand: 0.62,
    hub: 215,
    ferse: 8,
    tief: 58,
    federn: 34,
    fall: 0.13,
    zug: 0.7,
    oben: (k) => ({ oberkoerper: -8 - 6 * k, kopf: 11 - 16 * k, braue: -8, kiefer: 3 + 9 * k }),
    arme: { mitte: 0, schwung: 23, beuge: 7, knick: 9, hand: 22, nach: 0.13, sacken: 8 },
  },
  // Lässig nach hinten gelehnt, die Stiefel gehen voraus, die Arme schleifen hinterher
  latschen: {
    weite: 720,
    stand: 0.54,
    hub: 90,
    ferse: 44,
    tief: 84,
    federn: 16,
    fall: 0.2,
    zug: 0.5,
    oben: (k) => ({ oberkoerper: 13 - 3 * k, kopf: -8 - 9 * k, braue: 8 }),
    arme: { mitte: -6, schwung: 25, beuge: 8, knick: 11, hand: 28, nach: 0.14, sacken: 5 },
  },
  // Tief in den Knien, zweimal Federn und Nicken je Schritt, beide Arme pendeln fast gemeinsam
  grooven: {
    weite: 400,
    stand: 0.6,
    hub: 70,
    ferse: 22,
    tief: 66,
    federn: 17,
    fall: 0.06,
    doppelt: true,
    zug: 0.45,
    oben: (k) => ({ oberkoerper: 8 - 6 * k, kopf: 9 - 27 * k, braue: -6 }),
    arme: {
      mitte: -2,
      schwung: 25,
      beuge: 9,
      knick: 14,
      hand: 28,
      nach: 0.12,
      sacken: 8,
      fern: 0.36,
    },
  },
};

/** Jede Figur hat ihren eigenen Gang und ist schon daran zu erkennen. */
export const GANG_JE_FIGUR = {
  saengerin: 'stolz',
  schlagzeuger: 'stampfen',
  gitarrist: 'latschen',
  bassistin: 'grooven',
};

/** Gelenke der Beine aus einem geladenen Rig im Profil. */
export function beinmasse(svg) {
  const lies = (teil) => {
    const { px, py } = svg.querySelector(`[data-teil="${teil}"]`).dataset;
    return [Number(px), Number(py)];
  };
  return {
    huefte: lies('oberschenkel_nah'),
    knie: lies('unterschenkel_nah'),
    knoechel: lies('fuss_nah'),
    sohle: 1006,
  };
}

// Abrollpunkte des Stiefels, vom Knöchel aus: Absatz hinten, Ballen vorn
const ABSATZ = 34;
const BALLEN = -72;

/**
 * Winkel eines Beins, damit der Fuß am Ziel steht. vor: Knöchel vor der Hüfte, hoch: Sohle über dem Boden,
 * neig: Fußspitze hoch (positiv, rollt über den Absatz) oder Ferse hoch (negativ, rollt über den Ballen).
 */
function bein({ huefte, knie, knoechel, sohle }, { vor, hoch = 0, neig = 0 }, tief) {
  const a = [knie[0] - huefte[0], knie[1] - huefte[1]];
  const b = [knoechel[0] - knie[0], knoechel[1] - knie[1]];
  const [la, lb] = [Math.hypot(...a), Math.hypot(...b)];
  const px = neig > 0 ? ABSATZ : BALLEN;
  const h = sohle - knoechel[1];
  const [c, s] = [Math.cos(neig * RAD), Math.sin(neig * RAD)];
  const x = -vor + px + (-px * c + h * s);
  const y = sohle - hoch + (-px * s - h * c) - huefte[1] - tief;
  const weit = Math.hypot(x, y);
  const d = klemme(weit, Math.abs(la - lb) + 1, (la + lb) * 0.9995);
  const phi = (v) => Math.atan2(-v[0], v[1]);
  const ziel = phi([x, y]);
  const oben = ziel + Math.acos(klemme((la * la + d * d - lb * lb) / (2 * la * d), -1, 1));
  const unten = ziel - Math.acos(klemme((lb * lb + d * d - la * la) / (2 * lb * d), -1, 1));
  const oberschenkel = (oben - phi(a)) / RAD;
  const unterschenkel = (phi(b) - unten) / RAD + oberschenkel;
  return {
    oberschenkel,
    unterschenkel,
    fuss: klemme(neig - oberschenkel + unterschenkel, -45, 45),
    fehlt: weit - d,
  };
}

function haltung(masse, nah, fern, tief, oben) {
  const pose = { ...oben, y: tief };
  const seiten = { nah: bein(masse, nah, tief), fern: bein(masse, fern, tief) };
  for (const [seite, w] of Object.entries(seiten))
    for (const teil of ['oberschenkel', 'unterschenkel', 'fuss'])
      pose[`${teil}_${seite}`] = w[teil];
  // Für Schatten unter der Figur: Lage der Stiefel vor der Hüfte und Höhe über dem Boden
  pose.boden = [nah, fern].map(({ vor, hoch = 0 }) => ({ vor: vor + 26, hoch }));
  pose.fehlt = Math.max(seiten.nah.fehlt, seiten.fern.fehlt);
  return pose;
}

/** Weg des Körpers in Schrittweiten, phase von 0 an. Zählt ganze Gangzyklen einfach weiter. */
export const schrittweg = (art, phase) =>
  phase - (GANGARTEN[art].zug * Math.sin(2 * PI2 * phase - 0.9)) / (2 * PI2) - versatz(art);
const versatz = (art) => (GANGARTEN[art].zug * Math.sin(0.9)) / (2 * PI2);

function fuss(art, q, weite) {
  const { stand, hub, ferse } = GANGARTEN[art];
  const vorn = (weite * stand) / 2;
  if (q < stand)
    return {
      vor: vorn - weite * schrittweg(art, q),
      hoch: 0,
      neig: ferse * (1 - stufe(q, 0, 0.09)) - 34 * stufe(q, stand - 0.16, stand),
    };
  const u = (q - stand) / (1 - stand);
  const start = vorn - weite * schrittweg(art, stand);
  return {
    vor: mische(start, vorn, weich(u) * 0.75 + Math.sin((u * Math.PI) / 2) * 0.25),
    // Am höchsten kurz nach dem Abheben, dann wirft sich das Bein nach vorn
    hoch: hub * Math.sin(Math.PI * u ** 0.8) ** 1.2,
    neig: mische(-34, ferse, stufe(u, 0.15, 0.8)),
  };
}

const hueftlage = ({ tief, federn, fall, doppelt }, p) =>
  tief + federn * Math.cos((doppelt ? 4 : 2) * PI2 * (p - fall));

function oberteil(art, p) {
  const { oben, arme: schwung, doppelt } = GANGARTEN[art];
  const k = (1 + Math.cos((doppelt ? 4 : 2) * PI2 * (p - (doppelt ? 0.08 : 0.12)))) / 2;
  const pose = oben(k);
  return { ...pose, ...arme(p, pose.oberkoerper, schwung) };
}

/** Pose im Gang. weite überschreibt die Schrittweite, wenn der Weg genau aufgehen soll. */
export function schreiten(masse, art, phase, weite = GANGARTEN[art].weite) {
  const p = ((phase % 1) + 1) % 1;
  return haltung(
    masse,
    fuss(art, p, weite),
    fuss(art, (p + 0.5) % 1, weite),
    hueftlage(GANGARTEN[art], p),
    oberteil(art, p),
  );
}

/** Weg des Körpers beim Anhalten, in Schrittweiten. */
export const ANHALTEWEG = 0.2;

/**
 * Letzter Schritt: Nach phase (0 oder 0,5 = ein Fuß hat gerade aufgesetzt) zieht der andere nach, und
 * Kopf und Arme gehen in die Pose danach über. u von 0 bis 1, danach bleibt die Figur so stehen.
 */
export function anhalten(masse, art, phase, u, danach = {}, weite = GANGARTEN[art].weite) {
  const p = Math.round((((phase % 1) + 1) % 1) * 2) / 2;
  const v = weich(klemme(u, 0, 1));
  const weg = weite * ANHALTEWEG * v;
  const [a, b] = [fuss(art, 0, weite), fuss(art, 0.5, weite)];
  const vorn = { vor: a.vor - weg, neig: a.neig * (1 - stufe(u, 0, 0.35)) };
  const hinten = {
    vor: mische(b.vor, a.vor - weite * ANHALTEWEG - 120, v),
    hoch: 60 * Math.sin(Math.PI * v),
    neig: mische(b.neig, 0, stufe(u, 0.2, 0.9)),
  };
  const [nah, fern] = p === 0 ? [vorn, hinten] : [hinten, vorn];
  const vorher = oberteil(art, p);
  const oben = { ...danach };
  for (const teil of new Set([...Object.keys(vorher), ...Object.keys(danach)]))
    if (typeof (vorher[teil] ?? danach[teil]) === 'number')
      oben[teil] = mische(vorher[teil] ?? 0, danach[teil] ?? 0, v);
  if (u < 0.5) {
    // Faust und Mikrofon erst, wenn die Hand schon oben ist
    delete oben.hand;
    delete oben.instrument;
  }
  const tief = mische(hueftlage(GANGARTEN[art], p), 12 + Math.max(0, danach.y ?? 0), v);
  return haltung(masse, nah, fern, tief, oben);
}
