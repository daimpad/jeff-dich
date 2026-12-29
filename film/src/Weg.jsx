import { useMemo } from 'react';
import { random } from 'remotion';

/**
 * Weg quer durch den Vordergrund, auf dem die Figuren stehen und gehen. Kanten und Schraffur wie
 * geschnitzt, passend zu den Umgebungen. Standlinie der Figuren: zwischen oben + 35 und unten − 25.
 */
export function Weg({ oben = 922, unten = 1062, breite = 1920, farben = WEG_NACHT, saat = 'weg' }) {
  const { flaeche, licht, schatten, gras } = useMemo(() => {
    const z = (name, a, b) => a + (b - a) * random(`${saat}-${name}`);
    const kante = (y, name) => {
      const punkte = [];
      for (let x = -20, i = 0; x <= breite + 40; i++) {
        punkte.push([x, y + z(`${name}y${i}`, -5, 5)]);
        x += z(`${name}x${i}`, 30, 80);
      }
      return punkte;
    };
    const text = (punkte) => punkte.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L');
    // Keil: vorn spitz, in der Mitte am dicksten
    const schnitt = (x, y, l, d) =>
      `M${x} ${y}L${x + l * 0.5} ${y - d}L${x + l} ${y + d * 0.4}L${x + l * 0.45} ${y + d * 0.6}Z`;
    const schnitte = (name, anzahl, von, bis, lang) =>
      Array.from({ length: anzahl }, (_, i) =>
        schnitt(
          z(`${name}a${i}`, -20, breite),
          z(`${name}b${i}`, von, bis),
          z(`${name}c${i}`, lang / 3, lang),
          z(`${name}d${i}`, 0.8, 2.2),
        ),
      ).join('');
    const halme = (y, name, hoch) => {
      let d = '';
      for (let x = -10, i = 0; x < breite + 10; i++) {
        const h = z(`${name}h${i}`, 0.35, 1) * hoch;
        const n = z(`${name}n${i}`, -10, 10);
        d += `M${x - 4} ${y + 9}L${x + n} ${y - h}L${x + 5} ${y + 9}Z`;
        x += z(`${name}s${i}`, 5, 34);
      }
      return d;
    };
    return {
      flaeche: `M${text(kante(oben, 'o'))}L${text(kante(unten, 'u').reverse())}Z`,
      licht: schnitte('l', 90, oben + 12, unten - 10, 90),
      schatten: schnitte('s', 70, oben + 8, unten - 6, 120),
      gras: [halme(oben - 2, 'go', 14), halme(unten + 4, 'gu', 30)],
    };
  }, [oben, unten, breite, saat]);
  return (
    <svg
      style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}
      width={breite}
      height={1080}
    >
      <path d={gras[0]} fill={farben.gras} />
      <path d={flaeche} fill={farben.flaeche} stroke="#131211" strokeWidth={5} />
      <path d={schatten} fill={farben.schatten} />
      <path d={licht} fill={farben.licht} />
      <rect x={-20} y={unten + 6} width={breite + 40} height={1080 - unten} fill={farben.gras} />
      <path d={gras[1]} fill={farben.gras} />
    </svg>
  );
}

export const WEG_NACHT = {
  flaeche: '#6a644c',
  licht: '#8f8767',
  schatten: '#45412f',
  gras: '#0f1a12',
};
