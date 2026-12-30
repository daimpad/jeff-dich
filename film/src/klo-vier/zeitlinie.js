/*
 * Schnittfolge auf der Uhr des Films. Jedes Bild läuft auf seiner eigenen Uhr (zeiten.json, geplante Zeiten).
 * Während eines Satzes geht sie so schnell, dass Satz und Aufnahme gleich lang sind: [von, bis, echte Länge].
 * schnitt.json: je Einstellung [Uhr, von, bis, Länge?], ohne Uhr läuft ein Zwischenbild für sich,
 * mit Länge wird die Einstellung gedehnt.
 */
export const FPS = 30;

/** Abschnitte gleichen Tempos zwischen von und bis: [{ von, bis, ab, tempo }], ab in echten Sekunden */
function abschnitte(saetze, von, bis, laenge) {
  const kanten = saetze.flatMap(([a, b]) => [a, b]).filter((k) => k > von && k < bis);
  const stellen = [von, ...kanten, bis];
  let ab = 0;
  const teile = stellen.slice(1).map((b, i) => {
    const a = stellen[i];
    const satz = saetze.find(([sa, sb]) => a >= sa && b <= sb);
    const tempo = satz ? (satz[1] - satz[0]) / satz[2] : 1;
    const teil = { von: a, bis: b, ab, tempo };
    ab += (b - a) / tempo;
    return teil;
  });
  if (!laenge) return [teile, ab];
  const f = laenge / ab;
  return [teile.map((t) => ({ ...t, ab: t.ab * f, tempo: t.tempo / f })), laenge];
}

/** Stand der Bilduhr nach s echten Sekunden in der Einstellung */
export const uhr = (teile, s) => {
  const t = teile.findLast((a) => a.ab <= s) ?? teile[0];
  return Math.min(t.bis, t.von + (s - t.ab) * t.tempo);
};

/** [{ uhr, ab, dauer, teile, saetze: [{ i, von }] }], ab und dauer in Bildern, von in Sekunden des Films */
export function zeitlinie(zeiten, schnitt) {
  let ende = 0;
  return schnitt.map(([name, von, bis, laenge]) => {
    const saetze = zeiten.find((z) => z.bild === name)?.saetze ?? [];
    const [teile, dauer] = abschnitte(saetze, von, bis, laenge);
    const ab = Math.round(ende * FPS);
    ende += dauer;
    return {
      uhr: name,
      ab,
      dauer: Math.round(ende * FPS) - ab,
      teile,
      saetze: saetze.flatMap(([a], i) => {
        const teil = teile.find((t) => t.von <= a && a < t.bis);
        return teil ? [{ i, von: ab / FPS + teil.ab + (a - teil.von) / teil.tempo }] : [];
      }),
    };
  });
}
