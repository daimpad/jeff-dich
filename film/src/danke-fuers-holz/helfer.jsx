import { Img, staticFile } from 'remotion';
import { useFormat } from '../format.js';
import { Fundstueck } from '../fundstuecke.jsx';

export const klemme = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const weich = (u) => u * u * (3 - 2 * u);
export const stufe = (t, a, b) => weich(klemme((t - a) / (b - a)));
export const mische = (a, b, u) => a + (b - a) * u;
/** Schnappt über das Ziel hinaus und federt zurück. */
export const feder = (alter) => (alter < 0 ? 0 : 1 - Math.exp(-alter * 9) * Math.cos(alter * 22));

/** Mundöffnung 0 bis 1: je Silbe einmal auf und zu. */
export const mund = (satz, t) => {
  if (t < satz.von || t >= satz.bis) return 0;
  const u = (t - satz.von) / (satz.bis - satz.von);
  return Math.abs(Math.sin(u * satz.silben * Math.PI)) ** 0.7;
};

/** Kleine Mundbilder für ruhiges Sprechen; danach bleibt ein Schmunzeln. */
export const mundbild = (satz, t) => {
  if (t >= satz.bis) return 'schmunzeln';
  return satz.formen.findLast(([ab]) => t >= ab)?.[1] ?? 'neutral';
};

export const Flaeche = ({ children, style }) => (
  <svg
    width={1}
    height={1}
    style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', ...style }}
  >
    {children}
  </svg>
);

/** Gruppe am Ort x/y, die sich um diesen Punkt dreht und streckt. */
export const Ort = ({ x = 0, y = 0, dreh = 0, mass = 1, children }) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      transformOrigin: '0 0',
      transform: `rotate(${dreh}deg) scale(${mass})`,
    }}
  >
    {children}
  </div>
);

// Nullpunkt der Figuren ist der Platz des Muffs. Je Format liegt er woanders im Hintergrund.
// halt: wo die Rollstuhlfahrerin stehen bleibt, zug: wie weit sie zurückrollt, bis das Seil sie hält.
export const ORT = {
  hoch: { breite: 1080, hoehe: 1920, x: 540, y: 1560, mass: 1.45, halt: 258, zug: 34 },
  quer: { breite: 1920, hoehe: 1080, x: 960, y: 960, mass: 1.3, halt: 330, zug: 75 },
};

/** Wegpunkt der Kamera in Einheiten der Figuren: x/y Bildmitte, hoehe der Ausschnitt. */
export const blickVon =
  (ort) =>
  (sek, x, y, hoehe, mehr = {}) => ({
    sek,
    x: ort.x + x * ort.mass,
    y: ort.y + y * ort.mass,
    hoehe: hoehe * ort.mass,
    ...mehr,
  });

export const Wiesenteil = ({ name, style }) => {
  const format = useFormat();
  return (
    <Img
      src={staticFile(`umgebungen/nachtwiese/${name}_${format}.svg`)}
      style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', ...style }}
    />
  );
};
/** Was auf der Wiese herumliegt, in jeder Einstellung an derselben Stelle. */
export const Fundstuecke = () => (
  <>
    <Fundstueck name="fischgraete" x={-168} y={80} mass={0.3} dreh={-9} hell={0.65} />
    <Fundstueck name="ente" x={196} y={84} mass={0.26} hell={0.65} />
    <Fundstueck name="code-zettel" x={545} y={66} mass={0.3} dreh={8} hell={0.65} />
  </>
);

export const Schild = ({ neu = 0 }) => (
  <g>
    <path
      d="M-132 -46L-60 -51L134 -44L130 6L136 44L20 49L-134 45L-129 4Z"
      fill="#cfc8b0"
      stroke="#131211"
      strokeWidth={3.4}
      strokeLinejoin="round"
    />
    <path d="M-120 36L40 41L126 37L124 28L-20 33L-122 28Z" fill="#a69d82" />
    <text
      y={25}
      textAnchor="middle"
      fontFamily="Alata"
      fontSize={72}
      letterSpacing={3}
      fill="#131211"
    >
      MEINS
    </text>
    {[-116, 116].map((x) => (
      <circle key={x} cx={x} cy={-30} r={5} fill="#131211" />
    ))}
    {neu > 0 && (
      // Mit dem Pinsel durchgestrichen und überschrieben
      <g opacity={neu}>
        <path d="M-118 8L-20 -8L116 4L112 -10L-10 -20L-116 -6Z" fill="#E42441" />
        <text
          y={-58}
          textAnchor="middle"
          fontFamily="Alata"
          fontSize={62}
          fill="#E9B628"
          stroke="#131211"
          strokeWidth={9}
          paintOrder="stroke"
          transform="rotate(-4)"
        >
          UNSERS
        </text>
      </g>
    )}
  </g>
);
