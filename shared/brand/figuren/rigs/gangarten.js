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
 * weite  Weg je zwei Schritte in Einheiten des Rigs     stand  Anteil, in dem ein Fuß am Boden ist
 * hub    Höhe des Fußes beim Durchschwingen             ferse  Fußspitze hoch beim Aufsetzen, in Grad
 * tief   Hüfte dauerhaft tiefer                         federn Auf und Ab der Hüfte
 * fall   wann im Schritt die Hüfte am tiefsten ist      zug    Körper stockt beim Auftreten und zieht nach
 * oben   Haltung von Kopf und Armen zur Phase p, s = −1 bis 1 (Beine gegengleich), k = Nicken je Schritt
 */
export const GANGARTEN = {
  // Rockstar auf dem Weg zur Bühne: Brust raus, Beine werfen, Ellbogen ausgestellt
  stolz: {
    weite: 600,
    stand: 0.56,
    hub: 120,
    ferse: 30,
    tief: 44,
    federn: 20,
    fall: 0.1,
    zug: 0.35,
    oben: ({ s, k }) => ({
      oberkoerper: 7 - 4 * k,
      kopf: 4 - 13 * k,
      braue: -4,
      oberarm_nah: 4 - 44 * s,
      unterarm_nah: 46 - 26 * s,
      hand_nah: 12 * s,
      oberarm_fern: 4 + 44 * s,
      unterarm_fern: 46 + 26 * s,
      hand_fern: -12 * s,
      hand: 'faust',
    }),
  },
  // Monster im Anmarsch: Knie bis zur Hüfte, der ganze Körper sackt beim Auftreten ein
  stampfen: {
    weite: 470,
    stand: 0.62,
    hub: 215,
    ferse: 8,
    tief: 58,
    federn: 34,
    fall: 0.13,
    zug: 0.7,
    oben: ({ s, k }) => ({
      oberkoerper: -7 - 6 * k,
      kopf: 10 - 16 * k,
      braue: -8,
      kiefer: 3 + 9 * k,
      oberarm_nah: 34 - 34 * s,
      unterarm_nah: 78 - 10 * k,
      oberarm_fern: 34 + 34 * s,
      unterarm_fern: 78 - 10 * k,
      hand: 'faust',
    }),
  },
  // Lässig nach hinten gelehnt, die Stiefel gehen voraus und der Rest kommt nach
  latschen: {
    weite: 720,
    stand: 0.54,
    hub: 90,
    ferse: 44,
    tief: 84,
    federn: 16,
    fall: 0.2,
    zug: 0.5,
    oben: ({ s, k }) => ({
      oberkoerper: 13 - 3 * k,
      kopf: -8 - 9 * k,
      braue: 8,
      oberarm_nah: -8 - 30 * s,
      unterarm_nah: 22 - 14 * s,
      hand_nah: -16 * s,
      oberarm_fern: -8 + 30 * s,
      unterarm_fern: 22 + 14 * s,
      hand_fern: 16 * s,
    }),
  },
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

const hueftlage = ({ tief, federn, fall }, p) => tief + federn * Math.cos(2 * PI2 * (p - fall));

const oberteil = (art, p) =>
  GANGARTEN[art].oben({
    s: Math.cos(PI2 * (p - 0.03)),
    k: (1 + Math.cos(2 * PI2 * (p - 0.12))) / 2,
  });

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
    oben.hand = vorher.hand;
    delete oben.instrument;
  }
  const tief = mische(hueftlage(GANGARTEN[art], p), 12 + Math.max(0, danach.y ?? 0), v);
  return haltung(masse, nah, fern, tief, oben);
}
