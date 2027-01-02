/**
 * Stimmungen: überzeichnete Mimik und Gestik für alle Figuren und Ansichten (Regeln: REGELN.md, Abschnitt 5).
 *
 *   setzePoseFrontal(svg, spiele('oma', { t, stimmung: 'panik' }));
 *   setzePose(svg, spiele('gitarrist', { t, ansicht: 'seite', stimmung: [[0, 'neutral'], [1.2, 'staunen']], rede: [[2, 3.4]] }));
 *
 * Alles springt in harten Stufen und steht dann still. Den Mund beim Sprechen setzt der Film (papiermund) oder gesichtBei().
 */
import { IM_ROLLSTUHL } from './steuerung.js';
import { hatGrosseAugen, hektischerBlick, standardgesicht } from './mimik.js';

/** Kurzform: Schulter, Ellbogen, Handgelenk, Handform */
const arm = (oberarm, unterarm, hand = 0, form = 'offen') => ({ oberarm, unterarm, hand, form });
const HAENGT = arm(0, 0);

/**
 * gesicht: Werte für mimik.js. vorn: [rechter, linker Arm], gilt auch von hinten. seite: [vorderer, hinterer Arm].
 * zittert: Die Arme springen hin und her, solange die Stimmung anhält. kopf: Neigung in Grad.
 */
export const STIMMUNGEN = {
  // Normalzustand: schaut doof in die Gegend. Außer bei Band und Fabelwesen gilt standardgesicht() aus mimik.js
  neutral: {
    gesicht: {
      glotz: 0.22,
      lid: 0.46,
      zorn: -0.9,
      braue: 0.5,
      braue_links: 0.4,
      winkel: -1.7,
      auf: 0.6,
      rund: 0.35,
    },
    vorn: [HAENGT, HAENGT],
    seite: [HAENGT, HAENGT],
  },
  freude: {
    gesicht: { glotz: 0.2, braue: 1.5, winkel: 2, breit: 1.3, auf: 1.2, zaehne: 1, unterlid: 0.8 },
    vorn: [arm(44, 92), arm(44, 92)],
    seite: [arm(30, 58), arm(56, 42)],
    kopf: 4,
  },
  begeistert: {
    gesicht: { glotz: 0.55, braue: 1.7, winkel: 1.6, breit: 1, auf: 1.6, zaehne: 1, zunge: 0.7 },
    vorn: [arm(132, 26, 0, 'faust'), arm(132, 26, 0, 'faust')],
    seite: [arm(104, 2, 0, 'faust'), arm(124, 2, 0, 'faust')],
    zittert: 7,
  },
  staunen: {
    gesicht: { glotz: 1, braue: 2.1, auf: 1.5, rund: 0.9, winkel: -2 },
    vorn: [arm(34, 84), arm(34, 84)],
    seite: [arm(30, 50), arm(56, 36)],
  },
  schreck: {
    gesicht: { glotz: 1, braue: 2.3, zorn: -0.8, auf: 1.9, ober: 0.8, rund: 0.4, winkel: -3.6 },
    vorn: [arm(66, 104), arm(66, 104)],
    seite: [arm(68, 34), arm(86, 26)],
    kopf: -4,
  },
  panik: {
    gesicht: {
      glotz: 1,
      braue: 2.3,
      zorn: -1,
      auf: 2.4,
      ober: 0.8,
      breit: 0.4,
      winkel: -3.6,
      zaehne: 0.5,
      zunge: 0.6,
    },
    vorn: [arm(138, 22), arm(138, 22)],
    seite: [arm(108, 2), arm(128, 4)],
    zittert: 13,
  },
  wut: {
    gesicht: {
      glotz: 0.3,
      lid: 0.1,
      zorn: 3.4,
      braue: -0.8,
      auf: 1.6,
      breit: 1.3,
      winkel: -1.8,
      zaehne: 1,
    },
    vorn: [arm(118, 42, 0, 'faust'), arm(36, -70, 0, 'faust')],
    seite: [arm(24, 76, 0, 'faust'), arm(112, 6, 0, 'faust')],
    kopf: 3,
  },
  genervt: {
    gesicht: {
      glotz: 0.3,
      lid: 0.42,
      blick_y: -1,
      braue: 0.5,
      zorn: 0.9,
      winkel: -1.8,
      breit: 0.5,
      auf: 0.1,
    },
    vorn: [arm(42, -96, -14, 'faust'), arm(42, -96, -14, 'faust')],
    seite: [arm(-34, 92, 0, 'faust'), arm(10, 20)],
    kopf: 6,
  },
  traurig: {
    gesicht: {
      glotz: 0.3,
      zorn: -3.2,
      braue: 0.6,
      lid: 0.3,
      blick_y: 0.8,
      winkel: -2.6,
      auf: 0.35,
      rund: 0.2,
    },
    vorn: [arm(-4, -6), arm(-4, -6)],
    seite: [arm(8, 4), arm(12, 6)],
    kopf: -9,
  },
  ratlos: {
    gesicht: {
      glotz: 0.3,
      braue_links: 2.4,
      braue_rechts: 0.8,
      zorn: -1.2,
      winkel: -1.8,
      breit: 1,
      blick_x: 0.5,
      blick_y: -0.5,
    },
    vorn: [arm(18, 92), arm(18, 92)],
    seite: [arm(24, 62), arm(46, 48)],
    kopf: 9,
  },
  skeptisch: {
    gesicht: { lid_rechts: 0.55, glotz: 0.25, braue_links: 2.6, braue_rechts: -1.3, winkel: -1.7 },
    vorn: [arm(42, -96, -14, 'faust'), HAENGT],
    seite: [arm(-34, 92, 0, 'faust'), HAENGT],
    kopf: -6,
  },
  stolz: {
    gesicht: { lid: 0.6, braue: 1.8, winkel: 2, breit: 1.1 },
    vorn: [arm(42, -96, -14, 'faust'), arm(42, -96, -14, 'faust')],
    seite: [arm(-34, 92, 0, 'faust'), arm(-30, 88, 0, 'faust')],
    kopf: 3,
  },
};

/** Gesten beim Sprechen: je Betonung eine andere, abwechselnd von beiden Armen. Erster Wert vorn, zweiter Seite. */
const REDE = {
  ruhig: [
    [
      [arm(30, 86), HAENGT],
      [arm(20, 74), HAENGT],
    ],
    [
      [arm(40, 62), arm(40, 62)],
      [arm(30, 60), arm(48, 54)],
    ],
    [
      [HAENGT, arm(44, 88)],
      [HAENGT, arm(52, 66)],
    ],
    [
      [arm(50, 96, 0, 'zeigen'), HAENGT],
      [arm(4, 10), arm(64, 40, 0, 'zeigen')],
    ],
    [
      [arm(62, 44), arm(26, 70)],
      [arm(56, 20), arm(26, 66)],
    ],
  ],
  froh: [
    [
      [arm(70, 70), arm(70, 70)],
      [arm(56, 30), arm(76, 20)],
    ],
    [
      [arm(120, 30), arm(40, 84)],
      [arm(30, 58), arm(112, 4)],
    ],
    [
      [arm(44, 92), arm(100, 50)],
      [arm(88, 12), arm(40, 54)],
    ],
  ],
  laut: [
    [
      [arm(122, 40, 0, 'faust'), arm(36, -70, 0, 'faust')],
      [arm(24, 76, 0, 'faust'), arm(114, 6, 0, 'faust')],
    ],
    [
      [arm(84, 6, 0, 'zeigen'), arm(42, -96, -14, 'faust')],
      [arm(-34, 92, 0, 'faust'), arm(86, 4, 0, 'zeigen')],
    ],
    [
      [arm(88, 82, 0, 'faust'), arm(88, 82, 0, 'faust')],
      [arm(60, 46, 0, 'faust'), arm(84, 36, 0, 'faust')],
    ],
  ],
  bang: [
    [
      [arm(134, 24), arm(134, 24)],
      [arm(106, 2), arm(126, 4)],
    ],
    [
      [arm(72, 100), arm(72, 100)],
      [arm(66, 34), arm(84, 26)],
    ],
    [
      [arm(104, 60), arm(130, 24)],
      [arm(112, 2), arm(84, 28)],
    ],
  ],
  matt: [
    [
      [arm(14, 24), HAENGT],
      [arm(14, 34), HAENGT],
    ],
    [
      [HAENGT, arm(16, 28)],
      [HAENGT, arm(22, 36)],
    ],
    [
      [arm(20, 40), arm(20, 40)],
      [arm(16, 46), arm(26, 42)],
    ],
  ],
};
const REDEART = {
  ...{ freude: 'froh', begeistert: 'froh', staunen: 'froh', wut: 'laut', genervt: 'ruhig' },
  ...{ schreck: 'bang', panik: 'bang', traurig: 'matt' },
};
/** Kurze Arme: größter Ausschlag [Schulter, Ellbogen], damit keine Hand vor dem Gesicht landet */
const GRENZE = {
  elfe: { nah: [14, 40], fern: [88, 20], rechts: [84, 36], links: [100, 60] },
};
/** Historische Figuren bleiben behutsam dargestellt: kleine Mimik, kleine Gesten, kein doofer Blick */
const BEHUTSAM = new Set(['mausefallenkraemer', 'auswanderer', 'auswanderin', 'auswanderkind']);
/** So lange steht eine Geste beim Sprechen, in Sekunden */
const GESTE = 0.75;

const keim = (text) => {
  let h = 2166136261;
  for (const z of text) h = Math.imul(h ^ z.codePointAt(0), 16777619);
  h = Math.imul(h ^ (h >>> 15), 2246822519);
  return ((h ^ (h >>> 13)) >>> 0) / 4294967296;
};
const misch = (a, b, k) => {
  const neu = {};
  for (const n of new Set([...Object.keys(a), ...Object.keys(b)]))
    neu[n] = (a[n] ?? 0) + ((b[n] ?? 0) - (a[n] ?? 0)) * k;
  return neu;
};
const mischArm = (a, b, k) => {
  const { form: alt, ...von } = a;
  const { form, ...zu } = b;
  return { ...misch(von, zu, k), form: k < 0.5 ? alt : form };
};
const mienenspiel = (figur, stimmung) =>
  (stimmung === STIMMUNGEN.neutral && standardgesicht(figur)) || stimmung.gesicht;
/** Umschlag in Stufen: erst halb, dann etwas zu weit, dann still */
const stufe = (seit) => (seit < 0 ? 0 : seit < 0.1 ? 0.5 : seit < 0.2 ? 1.12 : 1);

/**
 * Haltung mit Mimik und Gestik zur Sekunde t.
 * ansicht: vorn, hinten, seite. stimmung: Name oder Folge [[ab Sekunde, Name], …].
 * rede: Sprechzeiten der Figur [[von, bis], …], dann gestikuliert sie.
 * frei: Arme, die sie bewegen darf (links, rechts oder nah, fern); wer etwas hält, lässt diesen Arm weg.
 * pose: eigene Werte, sie gehen vor; gesicht wird ergänzt statt ersetzt.
 */
export function spiele(
  figur,
  { t = 0, ansicht = 'vorn', stimmung = 'neutral', rede = [], frei, pose = {} } = {},
) {
  const seitlich = ansicht === 'seite';
  const folge = typeof stimmung === 'string' ? [[-9, stimmung]] : stimmung;
  const i = Math.max(
    0,
    folge.findLastIndex(([ab]) => t >= ab),
  );
  const [ab, name] = folge[i];
  const ziel = STIMMUNGEN[name];
  if (!ziel) throw new Error(`Stimmung ${name} fehlt`);
  const vorher = STIMMUNGEN[folge[i - 1]?.[1]] ?? ziel;
  const k = stufe(t - ab);
  const sicht = seitlich ? 'seite' : 'vorn';
  const eigen = keim(figur);

  let arme = ziel[sicht].map((a, n) => mischArm(vorher[sicht][n], a, k));
  if (ziel.zittert && k === 1) {
    const hin = Math.floor(t * 7) % 2 ? 1 : -1;
    arme = arme.map((a, n) => ({ ...a, unterarm: a.unterarm + ziel.zittert * hin * (n ? -1 : 1) }));
  }
  const satz = rede.find(([von, bis]) => t >= von && t < bis);
  if (satz) {
    const gesten = REDE[REDEART[name] ?? 'ruhig'];
    const n = Math.floor((t - satz[0]) / GESTE);
    const geste = (m) =>
      m < 0
        ? ziel[sicht]
        : gesten[(m + Math.floor(eigen * 97 + satz[0] * 7)) % gesten.length][seitlich ? 1 : 0];
    const u = stufe(t - satz[0] - n * GESTE);
    arme = geste(n).map((a, s) => mischArm(geste(n - 1)[s], a, u));
  }

  const neu = {
    kopf: misch({ w: vorher.kopf ?? 0 }, { w: ziel.kopf ?? 0 }, k).w * (eigen < 0.5 ? 1 : -1),
  };
  // Im Profil heißt positiv nach hinten, dort gilt für alle dieselbe Richtung
  if (seitlich) neu.kopf = Math.abs(neu.kopf) * (ziel.kopf < 0 ? -1 : 1);
  const namen = seitlich ? ['nah', 'fern'] : ['rechts', 'links'];
  // Nicht alle machen es gleich: andere Seite zuerst, etwas mehr oder weniger Ausschlag
  const tausch = !seitlich && eigen > 0.5;
  const leise = BEHUTSAM.has(figur) ? 0.3 : 1;
  const kraft = leise * (0.92 + 0.14 * keim(`${figur}-kraft`));
  namen.forEach((seite, n) => {
    if (frei && !frei.includes(seite)) return;
    const a = arme[tausch ? 1 - n : n];
    if (!a.oberarm && !a.unterarm) return;
    const [ober, unter] = GRENZE[figur]?.[seite] ?? [180, 180];
    neu[`oberarm_${seite}`] = Math.min(a.oberarm * kraft, ober);
    neu[`unterarm_${seite}`] = Math.min(a.unterarm * kraft, unter);
    neu[`hand_${seite}`] = a.hand;
    neu[`hand_form_${seite}`] = a.form;
    if (IM_ROLLSTUHL.has(figur) && !seitlich) neu[`kurz_unterarm_${seite}`] = 1;
  });
  const { gesicht, ...fest } = pose;
  Object.assign(neu, fest);
  if (ansicht === 'hinten') return neu;
  const miene = misch(mienenspiel(figur, vorher), mienenspiel(figur, ziel), k);
  for (const n in miene) miene[n] *= leise < 1 && name === 'neutral' ? 0 : leise;
  if (satz && hatGrosseAugen(figur)) {
    [miene.blick_x, miene.blick_y] = hektischerBlick(figur, t);
    // Der kleine geschlossene Mund gibt beim Reden seine volle Breite frei
    if (name === 'neutral') miene.breit = 0;
  }
  neu.gesicht = { ...miene, ...gesicht };
  return neu;
}
