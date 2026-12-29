import { random } from 'remotion';

export const klemme = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
export const weich = (u) => u * u * (3 - 2 * u);
export const mische = (a, b, u) => a + (b - a) * u;
/** 0 bis 1 zwischen den Zeiten a und b, weich an- und auslaufend. */
export const stufe = (t, a, b) => weich(klemme((t - a) / (b - a)));
/** Schnappt über das Ziel hinaus und federt zurück. */
export const feder = (alter, daempfung = 9, takt = 22) =>
  alter < 0 ? 0 : 1 - Math.exp(-alter * daempfung) * Math.cos(alter * takt);

/** Kreis als Punktfolge, etwa für gerissene oder gewellte Ränder. */
export const kreis = (x, y, r, anzahl = 64) =>
  Array.from({ length: anzahl }, (_, i) => {
    const w = (i / anzahl) * Math.PI * 2;
    return [x + Math.cos(w) * r, y + Math.sin(w) * r];
  });

/**
 * Gerissene Kante: teilt jede Strecke des Vielecks in kurze Stücke und versetzt sie. saat hält die Form
 * über alle Bilder gleich, mehr schiebt die Kante nach außen (für den Papierrand).
 */
export function gerissen(punkte, saat, { zacken = 7, schritt = 26, mehr = 0 } = {}) {
  const mitte = punkte.reduce((s, p) => [s[0] + p[0], s[1] + p[1]], [0, 0]);
  const [mx, my] = mitte.map((v) => v / punkte.length);
  const kante = punkte.flatMap(([x1, y1], i) => {
    const [x2, y2] = punkte[(i + 1) % punkte.length];
    const teile = Math.max(1, Math.min(90, Math.round(Math.hypot(x2 - x1, y2 - y1) / schritt)));
    return Array.from({ length: teile }, (_, k) => {
      const [x, y] = [mische(x1, x2, k / teile), mische(y1, y2, k / teile)];
      const l = Math.hypot(x - mx, y - my) || 1;
      const ab = (random(`${saat}-${i}-${k}`) - 0.5) * 2 * zacken + mehr;
      return [x + ((x - mx) / l) * ab, y + ((y - my) / l) * ab];
    });
  });
  return `M${kante.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L')}Z`;
}
