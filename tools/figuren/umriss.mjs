/**
 * Zeichnet die Kante einer Bildfläche als Pfad nach: Marching Squares, danach überflüssige Punkte weglassen.
 * Läuft im Browser und wird als Text in die Seite gesetzt, deshalb ohne Bezüge nach außen.
 *
 * daten: vier Werte je Bildpunkt, es zählt die Deckung. breit, hoch: Maße des Bildes. ort: Bildpunkt in Einheit der Figur.
 */
export function umriss(daten, B, H, { ort, klein = 14, genau = 0.7 }) {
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
      for (let i = 0; i < f.length; i += 2) naechste.set(kante(x, y, f[i]), kante(x, y, f[i + 1]));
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
    if (Math.abs(inhalt) < klein) continue;
    const mitte = ring.length >> 1;
    const p = [
      ...duenn(ring.slice(0, mitte + 1), genau),
      ...duenn(ring.slice(mitte), genau).slice(1),
    ];
    d += `M${p.map(([x, y]) => `${ort(x, 0)} ${ort(y, 1)}`).join('L')}Z`;
  }
  return d;
}
