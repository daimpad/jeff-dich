import { random } from 'remotion';

const TINTE = '#131211';
const HOLZ = { flaeche: '#6d6350', licht: '#94886d', schatten: '#3f3829' };
const zahl = (v) => v.toFixed(1);

/** Umriss, Maserung und Nagel eines Bretts, Nullpunkt unten in der Mitte. */
function brett(saat, breite, hoehe) {
  const z = (n, a, b) => a + (b - a) * random(`${saat}-${n}`);
  const h = breite / 2;
  const rand = (seite, von, bis) =>
    Array.from({ length: 6 }, (_, i) => {
      const y = von + ((bis - von) * i) / 5;
      return `${zahl(seite * h + z(`r${seite}${i}`, -1.6, 1.6))} ${zahl(y)}`;
    });
  // Oben schräg abgesägt, mit einer ausgesplitterten Ecke
  const schraeg = z('s', -12, 12);
  const spitze = `${zahl(z('t', -0.3, 0.3) * breite)} ${zahl(-hoehe - z('u', 4, 16))}`;
  const umriss = `M${[...rand(-1, 0, -hoehe + schraeg), spitze, ...rand(1, -hoehe - schraeg, 0)].join('L')}Z`;
  const keil = (n, x, y, l, d) =>
    `M${zahl(x)} ${zahl(y)}L${zahl(x + d)} ${zahl(y - l * z(`${n}m`, 0.35, 0.65))}L${zahl(x + z(`${n}e`, -2, 2))} ${zahl(y - l)}L${zahl(x - d * 0.5)} ${zahl(y - l * 0.5)}Z`;
  const schnitte = (art, anzahl) =>
    Array.from({ length: anzahl }, (_, i) =>
      keil(
        `${art}${i}`,
        z(`${art}x${i}`, -0.4, 0.4) * breite,
        -z(`${art}y${i}`, 0.02, 0.8) * hoehe,
        z(`${art}l${i}`, 0.08, 0.2) * hoehe,
        z(`${art}d${i}`, 0.8, 2.6),
      ),
    ).join('');
  return { umriss, dunkel: schnitte('d', 9), hell: schnitte('h', 6) };
}

/** Einzelnes Brett. x/y ist der Fußpunkt, dreh dreht um die Mitte des Bretts. */
export function Latte({ saat, x, y, breite = 60, hoehe = 380, dreh = 0, mass = 1, naegel = true }) {
  const { umriss, dunkel, hell } = brett(saat, breite, hoehe);
  return (
    <g
      transform={`translate(${zahl(x)} ${zahl(y - hoehe / 2)}) rotate(${zahl(dreh)}) scale(${mass}) translate(0 ${hoehe / 2})`}
    >
      <path d={umriss} fill={HOLZ.flaeche} stroke={TINTE} strokeWidth={5} strokeLinejoin="round" />
      <path
        d={`M${zahl(breite * 0.27)} -4L${zahl(breite * 0.46)} -4L${zahl(breite * 0.46)} ${-hoehe + 16}Z`}
        fill={HOLZ.schatten}
      />
      <path d={dunkel} fill={HOLZ.schatten} />
      <path d={hell} fill={HOLZ.licht} />
      {naegel &&
        [0.24, 0.76].map((a) => (
          <circle key={a} cx={-breite * 0.12} cy={-hoehe * a} r={3.2} fill={TINTE} />
        ))}
    </g>
  );
}

/** Waagerechter Balken von x1 bis x2, etwa an der Rückseite des Zauns. */
export const Balken = ({ saat, x1, x2, y, dicke = 24 }) => (
  <g transform={`translate(${x1} ${y}) rotate(90)`}>
    <Latte saat={saat} x={0} y={0} breite={dicke} hoehe={x2 - x1} naegel={false} />
  </g>
);

/** Rampe aus Brettern: steigt von x1/y1 nach x2/y2. anteil: wie weit sie schon gebaut ist, 0 bis 1. */
export function Rampe({ x1, y1, x2, y2, anteil = 1, dicke = 16 }) {
  const bretter = 9;
  const fertig = Math.round(bretter * anteil);
  const punkt = (u) => [x1 + (x2 - x1) * u, y1 + (y2 - y1) * u];
  if (!fertig) return null;
  const [ex, ey] = punkt(fertig / bretter);
  const n = (v) => v.map(zahl).join(' ');
  return (
    <g strokeLinejoin="round">
      <path
        d={`M${n([x1, y1])}L${n([ex, ey])}L${n([ex, y1])}Z`}
        fill="#1d1912"
        stroke={TINTE}
        strokeWidth={4}
      />
      {Array.from({ length: fertig }, (_, i) => {
        const [ax, ay] = punkt(i / bretter);
        const [bx, by] = punkt((i + 1) / bretter);
        const v = (random(`rampe${i}`) - 0.5) * 3;
        return (
          <g key={i}>
            {i % 2 === 1 && (
              <path
                d={`M${n([ax - 4, ay])}L${n([ax + 5, ay])}L${n([ax + 5, y1])}L${n([ax - 4, y1])}Z`}
                fill={HOLZ.schatten}
                stroke={TINTE}
                strokeWidth={2.5}
              />
            )}
            <path
              d={`M${n([ax, ay + v])}L${n([bx, by + v])}L${n([bx, by + dicke + v])}L${n([ax, ay + dicke + v])}Z`}
              fill={HOLZ.flaeche}
              stroke={TINTE}
              strokeWidth={3}
            />
            <path
              d={`M${n([ax + 3, ay + 3 + v])}L${n([bx - 4, by + 2.5 + v])}L${n([bx - 6, by + 6 + v])}Z`}
              fill={HOLZ.licht}
            />
          </g>
        );
      })}
    </g>
  );
}
