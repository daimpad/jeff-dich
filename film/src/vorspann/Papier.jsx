import { AbsoluteFill, useVideoConfig } from 'remotion';
import { useSekunde } from '../format.js';
import { gerissen, kreis } from '../riss.js';

const PAPIER = '#efe8d2';

/**
 * Gerissenes Stück Papier, durch das man eine andere Szene sieht. punkte: Vieleck in Bildpunkten des Films.
 * Die Kinder füllen das ganze Bild, sichtbar ist nur, was im Vieleck liegt. lage: CSS transform des Stücks,
 * grund: Farbe jenseits des Bildrands, falls das Stück hereinfliegt.
 */
export function Papier({ punkte, saat, lage, rand = 11, grund, children }) {
  const { width, height } = useVideoConfig();
  const form = gerissen(punkte, saat, { zacken: 7 });
  const papier = gerissen(punkte, `${saat}-rand`, { zacken: 9, mehr: rand });
  return (
    <AbsoluteFill style={{ transform: lage }}>
      <svg width={width} height={height} style={{ position: 'absolute', overflow: 'visible' }}>
        <path d={papier} transform="translate(12 16)" fill="#0b0b0d" />
        <path d={papier} fill={PAPIER} stroke="#0b0b0d" strokeWidth={3} />
      </svg>
      <AbsoluteFill
        style={{ clipPath: `path("${form}")`, boxShadow: grund && `0 0 0 400px ${grund}` }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

/** Rundes Loch, das aufgeht: aus einem runden Ding im Bild wird das Fenster in die nächste Szene. */
export const Loch = ({ x, y, r, saat, children }) =>
  r <= 0 ? null : (
    <Papier punkte={kreis(x, y, r, 40)} saat={saat} rand={14}>
      {children}
    </Papier>
  );

/** Farbfläche mit Druckraster, das in Richtung winkel dichter wird. */
export function Raster({ farbe, punkt = '#000', winkel = 20, kraft = 0.35 }) {
  const t = useSekunde();
  const { width, height } = useVideoConfig();
  const [cx, cy] = [width / 2, height / 2];
  const kreise = [];
  const weite = 46;
  const halb = Math.hypot(width, height) / 2;
  for (let i = -Math.ceil(halb / weite); i * weite < halb; i++)
    for (let k = -Math.ceil(halb / weite); k * weite < halb; k++) {
      const r = ((k * weite) / halb + 1) * weite * 0.42;
      kreise.push(
        `M${i * weite + (k % 2 ? weite / 2 : 0) - r} ${k * weite}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`,
      );
    }
  return (
    <AbsoluteFill style={{ background: farbe }}>
      <svg width={width} height={height}>
        <path
          d={kreise.join('')}
          fill={`color-mix(in srgb, ${punkt} ${kraft * 100}%, ${farbe})`}
          transform={`translate(${cx} ${cy + ((t * 60) % 46)}) rotate(${winkel})`}
        />
      </svg>
    </AbsoluteFill>
  );
}

/** Ausgeschnittenes Motiv mit hellem Papierrand, wie mit der Schere aus einem Heft geholt. */
export const Ausschnitt = ({ breit = 6, children }) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      filter: [
        [breit, 0],
        [-breit, 0],
        [0, breit],
        [0, -breit],
      ]
        .map(([x, y]) => `drop-shadow(${x}px ${y}px 0 ${PAPIER})`)
        .join(' '),
    }}
  >
    {children}
  </div>
);
