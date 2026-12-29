import { random } from 'remotion';

const DAUER = 0.45;

/** Kleine Staubwolken an einem auftretenden Fuß. alter: Sekunden seit dem Auftreten. */
export function Staub({ x, y, alter, wucht = 1, farbe = '#9a9272' }) {
  if (alter < 0 || alter > DAUER) return null;
  const u = alter / DAUER;
  const weg = 1 - (1 - u) ** 3;
  const ballen = [-1, 1].flatMap((seite) =>
    [0, 1, 2, 3].map((i) => {
      const z = random(`${Math.round(x)}-${seite}-${i}`);
      const r = (15 - 2.6 * i + 5 * z) * wucht * Math.sin(Math.PI * Math.min(1, 0.3 + u * 0.7));
      return {
        x: seite * (5 + (9 + 13 * i) * (0.4 + 0.6 * weg) * wucht),
        y: -r * 0.55 - 9 * weg * z * wucht,
        r,
      };
    }),
  );
  // Erst alle Umrisse, dann alle Flächen: so wird aus den Ballen eine zusammenhängende Wolke
  return (
    <svg
      style={{ position: 'absolute', left: x, top: y, overflow: 'visible' }}
      width={1}
      height={1}
    >
      {['#131211', farbe].map((ton, lage) =>
        ballen.map((b, i) => (
          <circle
            key={`${lage}${i}`}
            cx={b.x}
            cy={b.y}
            r={Math.max(0, b.r + (lage ? 0 : 2.5))}
            fill={ton}
          />
        )),
      )}
    </svg>
  );
}
