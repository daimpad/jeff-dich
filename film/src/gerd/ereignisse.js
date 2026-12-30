/* Was in den Einstellungen des Films wann geschieht. Bild und Tonmischung lesen dieselben Zeiten (Sekunden ab dem Schnitt). */
import { DAUER } from './zeiten.js';

const reihe = (von, bis, abstand) =>
  Array.from({ length: Math.max(0, Math.ceil((bis - von) / abstand - 0.01)) }, (_, i) =>
    Number((von + i * abstand).toFixed(3)),
  );
/** Ihre Finger werden vor Schreck immer schneller */
const schneller = (bis) => {
  const zeiten = [];
  for (let t = 0.1, d = 0.4; t < bis; t += d, d = Math.max(0.09, d * 0.88))
    zeiten.push(Number(t.toFixed(3)));
  return zeiten;
};

/** Angeschlagene Töne: Bass, in 48 bis 50 in den Händen von Sickelzahn */
export const TOENE = {
  1: reihe(0, DAUER[0] - 0.1, 0.3),
  2: [0.05, 0.65],
  3: [0.05, 0.65, 1.1],
  28: [0.4],
  29: [0.15],
  30: reihe(0.05, DAUER[29] - 0.1, 0.15).filter((_, i) => ![3, 6, 11, 14].includes(i % 16)),
  33: [0.05, 0.3, 0.55, 0.8],
  34: schneller(DAUER[33] - 0.05),
  48: [2.9, 3.4, 3.9],
  49: reihe(0.1, 1.5, 0.42),
  50: [0.45],
  66: [0.3],
};
/** Geräuschwörter im Bild, je Wort die Zeiten, zu denen es aufspringt */
export const WORTE = {
  3: { dumm: TOENE[3] },
  4: { grrrmmm: [0.25] },
  5: { grrrmmm: [0] },
  19: { 'aber! wie? jetzt?': [0, 0.7, 1.6, 2.6, 3.7] },
  29: { grrrmmm: [0.35] },
  30: { dugga: [0.05, 1.25], djent: [0.65, 1.85], dugga2: [0.95, 2.15] },
  36: { 'miau!': [0.75] },
  38: { aaaah: [0.35] },
  40: { 'grrrm?': [0.8] },
  41: { 'bumm bumm bumm': reihe(0.2, 2.3, 0.45) },
  42: { 'bumm bumm bumm': [0] },
  49: { 'hum ta ta': TOENE[49] },
  50: { plimm: [0.45] },
  57: { klirr: [0.35] },
  67: { chrrr: [1.5, 2.6] },
  75: { hhk: [0.9], hhk2: [1.8], hhhrrrk: [2.8] },
  76: { 'ptuh!': [0.05] },
};
/** Der Vulkan grollt: [von, bis, Stärke] */
export const GROLLEN = {
  4: [[0.2, 2.1, 1]],
  5: [[0, 0.9, 0.8]],
  8: [[0, 0.7, 0.4]],
  29: [[0.3, 1.7, 1]],
  40: [[0.8, 2, 0.8]],
  43: [[0, 1.1, 0.8]],
  63: [[2.7, 4.2, 0.5]],
  74: [[0, 3, 0.5]],
  75: [
    [0.8, 1.2, 0.8],
    [1.7, 2.2, 1.2],
    [2.7, 4.5, 1.6],
  ],
};
/** Wie aufgeregt alle sind, 0 (ruhig) bis 1; -1: starr vor Schreck */
export const EIFER = {
  4: 0.1,
  8: 0.25,
  19: 1,
  20: 0.7,
  21: 0.6,
  22: 0.35,
  25: 0.2,
  45: 0.4,
  46: 0.4,
  47: 0.9,
  49: 0.4,
  53: 0.4,
  56: 0.5,
  57: 0.8,
  62: -1,
  68: 1,
  69: 1,
  70: 1,
};
/** Freudensprünge */
export const HUEPFT = [68, 69, 70];
