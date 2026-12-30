import { Ente } from './steckdose/feinsachen.jsx';

/* Fundstücke: sinnlose Dinge, die auf leeren Flächen herumliegen. Von Hand geführte Linien, je Material drei ruhige Töne.
   Jedes Stück liegt mit der Mitte auf x/y und ist bei mass 1 rund 200 Einheiten breit. */

const L = '#0b1113';
const tusche = { stroke: L, strokeWidth: 5.5, strokeLinejoin: 'round', strokeLinecap: 'round' };
const Zug = ({ d, farbe = L, breite = 3.5 }) => (
  <path
    d={d}
    fill="none"
    stroke={farbe}
    strokeWidth={breite}
    strokeLinecap="round"
    strokeLinejoin="round"
  />
);

/** flach: wie stark das Stück auf dem Boden verkürzt ist (1 = von oben gesehen). schatten: Umriss auf dem Boden. */
const Stueck = ({
  x,
  y,
  mass = 1,
  dreh = 0,
  flach = 1,
  hell = 1,
  spiegeln,
  schatten,
  children,
}) => (
  <svg
    width={1}
    height={1}
    style={{
      position: 'absolute',
      left: x,
      top: y,
      overflow: 'visible',
      filter: hell === 1 ? undefined : `brightness(${hell}) saturate(${0.55 + hell * 0.45})`,
    }}
  >
    <g transform={`scale(${spiegeln ? -mass : mass} ${mass * flach}) rotate(${dreh})`}>
      <path d={schatten} fill="#05090c" opacity={0.46} transform="translate(9 12)" />
      {children}
    </g>
  </svg>
);

/* ---------- Fischgräte ---------- */

const G = { hell: '#efe6cc', mittel: '#cfc19a', dunkel: '#8d8160' };
/* Gräten: Ansatz auf dem Rückgrat, Länge oben und unten. Eine fehlt, eine ist abgebrochen. */
const GRAETEN = [
  [-40, 46, 40],
  [-22, 50, 47],
  [-3, 47, 20],
  [15, 42, 43],
  [33, 0, 36],
  [49, 30, 28],
  [63, 21, 19],
];
const grat = (x) => -4 + Math.sin((x + 60) / 48) * 5;
export const Fischgraete = ({ flach = 0.74, ...ort }) => (
  <Stueck
    flach={flach}
    schatten="M-104 -4Q-84 -36 -52 -30L64 -10L106 -34L98 0L108 30L64 10L-50 32Q-88 32 -104 -4Z"
    {...ort}
  >
    {GRAETEN.map(([x, oben, unten], i) => {
      const y = grat(x);
      const rippe = (l, r) =>
        `M${x - 6} ${y}Q${x - 1} ${y + r * l * 0.55} ${x + 13 + (i % 3) * 2} ${y + r * l}Q${x + 12} ${y + r * l * 0.5} ${x + 6} ${y}Z`;
      return (
        <g key={x} fill={i % 2 ? G.mittel : G.hell} {...tusche} strokeWidth={3}>
          {oben > 0 && <path d={rippe(oben, -1)} />}
          <path d={rippe(unten, 1)} fill={G.mittel} />
        </g>
      );
    })}
    <path
      d="M-54 -10Q-30 -8 -8 -3T38 -1Q58 -4 80 -7L82 2Q58 6 36 8Q10 9 -10 5T-54 3Z"
      fill={G.hell}
      {...tusche}
    />
    <path d="M-54 -1Q-30 1 -8 4T38 4L80 0L82 2Q58 6 36 8Q10 9 -10 5T-54 3Z" fill={G.dunkel} />
    <Zug d="M-33 -8l-1 9M-13 -4l-1 9M6 -2l0 9M24 -1l0 8M41 -2l1 8M56 -4l1 8M70 -6l1 8" breite={3} />
    {/* Schwanzflosse mit Riss */}
    <path
      d="M78 -8C86 -20 96 -34 110 -42C106 -30 108 -22 104 -14L96 -9L106 -4C104 8 110 18 116 32C100 26 88 14 78 3Z"
      fill={G.mittel}
      {...tusche}
    />
    <Zug d="M86 -10Q96 -20 104 -31M87 1Q98 8 107 20" farbe={G.dunkel} breite={3} />
    {/* Kopf: Maul offen, schaut empört */}
    <path
      d="M-52 -31C-66 -38 -86 -34 -100 -20L-114 -9L-96 -5L-108 6C-98 22 -78 32 -56 27C-46 24 -48 14 -51 7C-54 -4 -44 -24 -52 -31Z"
      fill={G.hell}
      {...tusche}
    />
    <path
      d="M-108 6C-98 22 -78 32 -56 27C-46 24 -48 14 -51 7C-58 18 -84 18 -100 0Z"
      fill={G.mittel}
    />
    <Zug d="M-61 -29C-70 -14 -70 8 -61 22" farbe={G.dunkel} breite={4} />
    <path
      d="M-93 -17C-90 -27 -76 -28 -73 -18C-72 -8 -88 -5 -93 -17Z"
      fill="#f8f2de"
      {...tusche}
      strokeWidth={4}
    />
    <path d="M-85 -20l6 6M-79 -21l-5 8" stroke={L} strokeWidth={3} strokeLinecap="round" />
    <Zug d="M-96 -5L-82 -3" breite={4} />
  </Stueck>
);

/* ---------- Klopapierrolle ---------- */

export const Klopapier = ({ flach = 1, ...ort }) => (
  <Stueck
    flach={flach}
    schatten="M-150 24Q-100 6 -60 16L40 30Q74 30 88 6Q84 34 58 40L-40 42Q-110 28 -150 32Z"
    {...ort}
  >
    <path
      d="M-22 40C-52 44 -74 30 -98 34C-118 38 -132 50 -158 44L-150 25C-130 31 -116 18 -94 15C-70 12 -48 24 -20 18Z"
      fill="#ddd5bd"
      {...tusche}
    />
    <path
      d="M-98 34C-118 38 -132 50 -158 44L-155 37C-132 43 -118 30 -97 27C-74 24 -50 38 -21 33L-22 40C-52 44 -74 30 -98 34Z"
      fill="#aca386"
    />
    <path
      d="M-124 21l4 18M-74 15l3 17"
      stroke="#8d8468"
      strokeWidth={3}
      strokeDasharray="4 4"
      strokeLinecap="round"
    />
    <path
      d="M-24 -46C6 -52 40 -53 64 -47C82 -42 90 -22 88 0C86 24 76 38 58 41C32 45 2 44 -24 41Z"
      fill="#f1ead5"
      {...tusche}
    />
    <path
      d="M-10 41C22 45 38 44 58 41C76 38 86 24 88 0C89 -10 88 -20 85 -28C84 -6 76 14 58 19C34 25 8 23 -6 20Z"
      fill="#c3b999"
    />
    <path
      d="M-26 -47C-8 -48 4 -28 4 -3C4 22 -8 42 -25 42C-43 42 -54 22 -54 -2C-54 -27 -44 -46 -26 -47Z"
      fill="#e4dcc4"
      {...tusche}
    />
    <Zug
      d="M-27 -37C-14 -37 -5 -22 -5 -3C-5 17 -14 32 -25 33M-44 -13C-42 -24 -37 -31 -31 -33M-45 6C-43 17 -39 24 -34 28"
      farbe="#a89e80"
      breite={3}
    />
    <path
      d="M-26 -21C-17 -21 -12 -12 -12 -2C-12 9 -18 17 -26 17C-34 17 -39 8 -39 -2C-39 -13 -34 -21 -26 -21Z"
      fill="#9a6b3c"
      {...tusche}
      strokeWidth={4.5}
    />
    <path
      d="M-25 -15C-19 -14 -16 -8 -16 -1C-16 7 -20 12 -26 12C-31 11 -34 5 -34 -2C-34 -8 -30 -15 -25 -15Z"
      fill="#3a2414"
    />
    <Zug d="M14 -41Q38 -45 60 -39" farbe="#fffaea" breite={5} />
    <Zug d="M30 -20l5 3M52 -6l5 2M24 6l5 2" farbe="#c3b999" breite={4} />
  </Stueck>
);

/* ---------- Tampon, unbenutzt ---------- */

export const Tampon = ({ flach = 0.86, ...ort }) => (
  <Stueck flach={flach} schatten="M-86 -18Q-70 -30 34 -24L42 20Q-60 28 -84 16Z" {...ort}>
    <Zug d="M34 -1C62 -8 70 18 92 12C116 6 98 -24 122 -28C142 -31 144 -8 160 -12" breite={11} />
    <Zug
      d="M34 -1C62 -8 70 18 92 12C116 6 98 -24 122 -28C142 -31 144 -8 160 -12"
      farbe="#8fb7bb"
      breite={5}
    />
    <Zug d="M158 -12l9 -7M159 -11l11 2" breite={4} />
    <path
      d="M-62 -27C-34 -31 6 -30 34 -26C41 -12 41 10 35 23C6 27 -34 27 -62 23C-82 19 -92 9 -92 -2C-92 -14 -82 -24 -62 -27Z"
      fill="#f3eedd"
      {...tusche}
    />
    <path
      d="M-62 23C-34 27 6 27 35 23C38 17 40 9 40 1C10 11 -40 12 -91 2C-90 11 -80 19 -62 23Z"
      fill="#c8c0a6"
    />
    <Zug d="M-80 -8C-50 -14 -4 -13 26 -11M-84 5C-52 7 -6 7 30 5" farbe="#9d947a" breite={3.5} />
    <Zug d="M26 -26C31 -12 31 9 27 24" farbe="#9d947a" breite={3.5} />
    <Zug d="M-60 -20Q-34 -24 -10 -23" farbe="#fffdf4" breite={4.5} />
  </Stueck>
);

/* ---------- Ein Stück Code, abgerissen vom Endlospapier ---------- */

const ZEILEN = [
  ['while (laut) {', 0],
  ['jeff(dich);', 22],
  ['} // geht net', 0],
];
export const Code = ({ flach = 0.62, ...ort }) => (
  <Stueck flach={flach} schatten="M-110 -66L98 -72L112 64L-100 74Z" {...ort}>
    <path
      d="M-108 -64L96 -70L101 -26L94 -8L104 14L98 34L109 60L70 57L52 66L24 58L2 68L-28 60L-52 70L-78 63L-100 70Z"
      fill="#efe7cd"
      {...tusche}
    />
    <path
      d="M-105 -34L99 -40L101 -26L96 -13L-103 -8ZM-102 22L102 17L98 34L104 47L-100 50Z"
      fill="#bcd0ab"
    />
    <path d="M109 60L70 57L82 34L99 38Z" fill="#a99e7c" {...tusche} strokeWidth={4} />
    {[-52, -26, 0, 26, 52].map((y) => (
      <circle key={y} cx={-95 + y * 0.05} cy={y} r={4.6} fill="#1c2422" />
    ))}
    <path d="M-82 -65L-76 62" stroke="#a99e7c" strokeWidth={2.5} strokeDasharray="5 5" />
    <g
      fontFamily="'DejaVu Sans Mono', 'Liberation Mono', monospace"
      fontWeight="bold"
      fontSize={19}
      fill="#22302b"
      transform="rotate(-1.4)"
    >
      {ZEILEN.map(([z, ein], i) => (
        <text key={z} x={-68 + ein} y={-36 + i * 32}>
          {z}
        </text>
      ))}
    </g>
    <Zug d="M-20 -67L-14 -40M40 58L34 38" farbe="#a99e7c" breite={3} />
    <path d="M-108 -64L96 -70L101 -26L94 -8L104 14L98 34L109 60" fill="none" {...tusche} />
  </Stueck>
);

/* ---------- Kassette mit Bandsalat ---------- */

const BAND =
  'M-30 42C-40 74 -84 58 -98 80C-112 104 -58 110 -44 88C-32 68 -2 64 6 84C14 106 -26 112 -22 92C-16 66 44 58 58 82C68 102 104 98 122 78';
export const Kassette = ({ flach = 0.68, ...ort }) => (
  <Stueck flach={flach} schatten="M-92 -58L84 -64L96 50L-84 58Z" {...ort}>
    <Zug d={BAND} breite={9} />
    <Zug d={BAND} farbe="#7a4a2c" breite={4.5} />
    <path
      d="M-86 -56C-60 -60 54 -64 78 -62C86 -61 89 -56 90 -48L94 38C94 46 90 50 82 51L-76 57C-85 57 -88 52 -89 45L-94 -44C-94 -52 -92 -55 -86 -56Z"
      fill="#2b3a40"
      {...tusche}
    />
    <path
      d="M-88 46L94 38C94 46 90 50 82 51L-76 57C-85 57 -88 52 -88 46ZM82 -60L90 -48L93 38L85 40Z"
      fill="#18242a"
    />
    <path d="M-74 -45L68 -51L73 16L-70 22Z" fill="#E9B628" {...tusche} strokeWidth={4} />
    <path d="M-72 -8L71 -14L73 16L-70 22Z" fill="#8300E9" />
    <path d="M-72 -8L71 -14" stroke={L} strokeWidth={3} />
    <text
      x={-2}
      y={-22}
      fontFamily="Blaka"
      fontSize={24}
      textAnchor="middle"
      fill="#1d1608"
      transform="rotate(-2.4)"
    >
      Demo 3
    </text>
    <path
      d="M-44 -6C-20 -9 20 -11 44 -9C52 -7 54 8 46 11C20 14 -18 16 -42 14C-52 12 -52 -3 -44 -6Z"
      fill="#141b1e"
      {...tusche}
      strokeWidth={4}
    />
    {[-28, 30].map((x) => (
      <g key={x} transform={`translate(${x} ${2.6 - x * 0.04})`}>
        <circle r={8.5} fill="#e4dcc4" stroke={L} strokeWidth={3} />
        <path d="M-5 0h10M0 -5v10" stroke={L} strokeWidth={2.6} />
      </g>
    ))}
    <path d="M-48 55L-40 32L44 28L56 51Z" fill="#3c4f56" {...tusche} strokeWidth={4} />
    <circle cx={-26} cy={44} r={3.6} fill={L} />
    <circle cx={34} cy={41} r={3.6} fill={L} />
    <Zug d="M-78 -50Q-30 -54 10 -55" farbe="#5e757c" breite={3.5} />
  </Stueck>
);

/* ---------- Ein einzelner Badelatschen mit Zehensteg ---------- */

const RIEMEN = ['M62 -6C44 -22 18 -44 -22 -47', 'M62 -6C46 14 22 40 -18 45'];
export const Latschen = ({ flach = 0.7, ...ort }) => (
  <Stueck
    flach={flach}
    schatten="M-110 0C-112 -30 -84 -44 -50 -38L30 -52C76 -62 112 -36 112 0C112 36 80 58 36 50L-52 38C-90 42 -110 26 -110 0Z"
    {...ort}
  >
    <path
      d="M-110 4C-112 -24 -88 -39 -56 -35C-26 -31 -6 -39 26 -49C70 -61 108 -38 110 0C111 38 76 58 34 49C2 42 -24 36 -54 39C-88 42 -108 28 -110 4Z"
      fill="#17494c"
      {...tusche}
    />
    <path
      d="M-105 0C-106 -23 -86 -35 -56 -31C-26 -27 -4 -35 27 -44C67 -55 102 -35 104 -4C105 30 74 49 35 41C3 34 -24 29 -54 31C-84 33 -103 22 -105 0Z"
      fill="#2f8a86"
    />
    <path
      d="M-99 -2C-98 -19 -82 -28 -60 -25C-42 -22 -38 -10 -40 2C-42 18 -56 25 -72 24C-90 22 -99 12 -99 -2ZM36 -34C66 -42 92 -26 94 -4C94 20 74 36 46 31C26 27 18 14 18 -2C18 -18 24 -30 36 -34Z"
      fill="#256f6d"
    />
    <Zug
      d="M-86 -12l9 0M-88 0l9 0M-84 12l9 0M-68 -14l9 1M-67 0l9 0M-66 13l9 -1M36 -22l9 -2M34 -8l9 0M36 8l9 1M44 22l9 1M76 -20l8 3M80 6l8 -1"
      farbe="#1b5354"
      breite={3.5}
    />
    {RIEMEN.map((d, i) => (
      <g key={d}>
        <Zug d={d} breite={21} />
        <Zug d={d} farbe={i ? '#b5432c' : '#d4553c'} breite={12} />
      </g>
    ))}
    <Zug d="M52 -15C38 -27 16 -40 -8 -45" farbe="#f0b09a" breite={3} />
    <circle cx={63} cy={-6} r={10.5} fill="#d4553c" {...tusche} strokeWidth={4.5} />
    <circle cx={61} cy={-8} r={3} fill="#f0b09a" />
  </Stueck>
);

/* ---------- Gummihuhn ---------- */

const H = { hell: '#f3e2a0', mittel: '#dcbf62', dunkel: '#9f7f2e' };
export const Gummihuhn = ({ flach = 0.84, ...ort }) => (
  <Stueck
    flach={flach}
    schatten="M-150 -14Q-120 -36 -84 -14L-30 -8Q10 -44 62 -24L150 -30L156 22L60 34Q0 44 -34 12L-120 22Z"
    {...ort}
  >
    {/* Beine und Füße */}
    <path
      d="M66 -12C92 -20 110 -16 126 -24L140 -38L142 -26L158 -28L148 -18L160 -10L140 -10C120 -2 96 0 70 4Z"
      fill="#d98a2b"
      {...tusche}
    />
    <path
      d="M58 14C84 16 100 26 120 24L138 14L136 26L152 30L138 34L144 46L126 38C104 42 78 34 56 30Z"
      fill="#b86c1c"
      {...tusche}
    />
    {/* Körper und langer Hals */}
    <path
      d="M-96 -13C-74 -20 -56 -10 -38 -12C-20 -16 -8 -36 18 -40C50 -44 78 -28 80 0C80 26 54 42 22 39C-6 37 -18 20 -36 13C-56 8 -76 16 -96 9Z"
      fill={H.mittel}
      {...tusche}
    />
    <path
      d="M-96 9C-76 16 -56 8 -36 13C-18 20 -6 37 22 39C54 42 80 26 80 0C70 18 44 24 20 19C-4 14 -18 3 -38 1C-58 -1 -78 5 -96 1Z"
      fill={H.dunkel}
    />
    <path
      d="M-14 -20C-2 -32 16 -36 34 -33C20 -28 6 -20 -6 -10C-14 -6 -20 -12 -14 -20Z"
      fill={H.hell}
    />
    <Zug d="M-84 -10C-70 -12 -58 -6 -46 -6" farbe={H.hell} breite={5} />
    {/* Flügelstummel, Gänsehaut */}
    <path
      d="M14 -14C30 -24 54 -18 58 -4C50 -2 48 6 38 6C32 12 20 8 16 2C10 -2 8 -10 14 -14Z"
      fill={H.mittel}
      {...tusche}
      strokeWidth={4.5}
    />
    <Zug
      d="M0 6l4 2M10 22l4 1M34 20l4 0M54 14l4 -2M-10 -4l4 1M36 -28l4 1M62 -18l3 3"
      farbe="#7d6122"
      breite={4}
    />
    {/* Kamm, Kopf, Schnabel, Kehllappen */}
    <path
      d="M-112 -28C-120 -42 -110 -50 -102 -42C-102 -56 -88 -56 -88 -42C-80 -48 -72 -40 -80 -26Z"
      fill="#c23b2a"
      {...tusche}
      strokeWidth={4.5}
    />
    <path
      d="M-126 -10C-126 -26 -110 -34 -94 -30C-80 -26 -74 -14 -78 0C-82 14 -98 20 -112 14C-122 10 -126 0 -126 -10Z"
      fill={H.mittel}
      {...tusche}
    />
    <path
      d="M-124 0C-118 8 -92 10 -78 0C-82 14 -98 20 -112 14C-118 12 -122 6 -124 0Z"
      fill={H.dunkel}
    />
    <path
      d="M-122 -18C-136 -22 -148 -18 -158 -12L-132 -8L-154 4C-142 8 -130 6 -120 0Z"
      fill="#d98a2b"
      {...tusche}
      strokeWidth={4.5}
    />
    <path d="M-132 -8L-122 -12L-121 -4Z" fill="#6e1d18" />
    <path
      d="M-116 12C-124 20 -122 34 -112 34C-104 32 -104 20 -108 13Z"
      fill="#c23b2a"
      {...tusche}
      strokeWidth={4}
    />
    <circle cx={-101} cy={-13} r={9} fill="#f8f2de" stroke={L} strokeWidth={3.5} />
    <circle cx={-104} cy={-15} r={3.4} fill={L} />
  </Stueck>
);

/** Badewannenente aus der Bibliothek, umgekippt oder aufrecht */
export const Badeente = ({ x, y, mass = 1, dreh = 0, hell = 1 }) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      filter: hell === 1 ? undefined : `brightness(${hell}) saturate(${0.55 + hell * 0.45})`,
    }}
  >
    <svg
      width={1}
      height={1}
      style={{ position: 'absolute', left: x, top: y, overflow: 'visible' }}
    >
      <ellipse
        cx={10 * mass}
        cy={2 * mass}
        rx={86 * mass}
        ry={13 * mass}
        fill="#05090c"
        opacity={0.46}
      />
    </svg>
    <Ente x={x} y={y} mass={mass * 1.25} dreh={dreh} />
  </div>
);
