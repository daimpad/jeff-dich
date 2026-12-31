import { random } from 'remotion';
import { FLAECHE, FLUSEN_BREIT, Muff } from '../Muff.jsx';
import { L } from '../weltstadt/strich.js';

/* Ein Muff zerfällt zu Pulver: von oben nach unten, wie Sand. Übrig bleibt ein Häufchen, aus dem er noch einmal schaut. */

const FELL = {
  muff: ['#b4b6ae', '#a0a29a', '#8b8d86', '#6c6e68'],
  'breider-muff': [...FLUSEN_BREIT, '#57532e'],
};
/** So lange dauert der Zerfall, danach rieselt es noch nach */
const ZERFALL = 0.7;
const FALL = 0.55;
const HAUFEN = 74;
const KOERNER = 900;
const klemme = (v) => Math.min(1, Math.max(0, v));
/** Höhe des Häufchens an der Stelle x, -1 bis 1 */
const huegel = (x) => (1 - x * x) ** 1.4;

export function Pulver({ figur = 'muff', bild, x, y, mass = 1, alter }) {
  const f = FLAECHE[figur];
  const gross = figur === 'muff' ? 1 : 1.45;
  const [b, h] = [190 * gross, f.oben * 0.86];
  const weg = klemme(alter / ZERFALL);
  const farben = FELL[figur];
  const da = klemme((alter - 0.6) / 0.45);
  const haufen = HAUFEN * gross * da;
  const breit = b * (0.75 + 0.35 * da);
  const korn = farben.map(() => '');
  for (let i = 0; i < KOERNER; i++) {
    const z = (was) => random(`pulver-${figur}-${i}-${was}`);
    // Platz im Körper: u von -1 bis 1 quer, v von 0 oben bis 1 unten
    const v = z('v');
    const u = (2 * z('u') - 1) * Math.sqrt(1 - (0.92 * (1 - v)) ** 2);
    const seit = alter - v * ZERFALL - 0.1 * z('spaet');
    if (seit < 0) continue;
    const ziel = 0.92 * u * (0.6 + 0.4 * z('ziel'));
    const p = klemme(seit / (FALL * (0.35 + 0.65 * (1 - v)) + 0.12));
    const unten = -haufen * huegel(ziel) * z('tief');
    const kx = u * b + (ziel * breit - u * b) * p + 46 * (z('weht') - 0.5) * Math.sin(p * Math.PI);
    const ky = -h * (1 - v) + (unten + h * (1 - v)) * p * p;
    const r = 2.5 + 5 * z('r');
    const w = 6 * z('w') + 5 * p;
    const ecke = (k) =>
      `${(kx + r * Math.cos(w + k)).toFixed(1)} ${(ky + r * Math.sin(w + k)).toFixed(1)}`;
    korn[i % farben.length] += `M${ecke(0)}L${ecke(1.7)}L${ecke(3)}L${ecke(4.5)}Z`;
  }
  const kante = Array.from({ length: 25 }, (_, i) => {
    const q = i / 12 - 1;
    const rau = 1 + 0.12 * (random(`kante-${figur}-${i}`) - 0.5);
    return `${(q * breit * 1.06).toFixed(1)} ${(8 - (haufen + 8) * huegel(q) * rau).toFixed(1)}`;
  });
  return (
    <>
      {weg < 1 && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: 1920,
            height: 1080,
            clipPath: `inset(${y - h * mass * (1 - weg) - (weg ? 0 : 200)}px 0 0 0)`,
          }}
        >
          <Muff figur={figur} bild={bild} x={x} y={y} mass={mass} />
        </div>
      )}
      <svg
        width={1}
        height={1}
        style={{ position: 'absolute', left: x, top: y, overflow: 'visible' }}
      >
        <g transform={`scale(${mass})`}>
          {da > 0 && (
            <>
              <path
                d={`M${kante.join('L')}Z`}
                fill={farben[1]}
                stroke={L}
                strokeWidth={7}
                strokeLinejoin="round"
              />
            </>
          )}
          {korn.map((d, i) => (
            <path key={farben[i]} d={d} fill={farben[i]} />
          ))}
        </g>
      </svg>
    </>
  );
}
