import { Teil } from './requisiten.jsx';

/* Die Topfpflanze der Bassistin: hinten Blätter und Topfrand, vorn Erde, Topf und Blätter vor den Beinen.
   Nullpunkt ist die Mitte der Standfläche. Der Blick geht leicht von oben auf Rand und Erde, wie bei den Trommeln. */

const L = '#0b1113';
const linie = (w) => ({
  fill: 'none',
  stroke: L,
  strokeWidth: w,
  strokeLinejoin: 'round',
  strokeLinecap: 'round',
});
const z = (v) => v.toFixed(1);
const zug = (punkte) => punkte.map(([x, y], i) => `${i ? 'L' : 'M'}${z(x)} ${z(y)}`).join('');

/** Ein Blatt an der Mittelrippe entlang. winkel: Richtung ab senkrecht, fall: wie weit die Spitze überhängt, dreh: Drehung zur Kamera, risse: [Seite, Stelle] */
const Blatt = ({ x, y, winkel, lang, breit, fall = 0, dreh = 0, ton = 0, risse = [] }) => {
  const N = 40;
  const stiel = 0.2;
  const rippe = [];
  let [px, py] = [x, y];
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const w = ((winkel * (0.4 + 0.6 * t) + Math.sign(winkel) * fall * t * t) * Math.PI) / 180;
    rippe.push({ t, x: px, y: py, w });
    px += (Math.sin(w) * lang) / N;
    py -= (Math.cos(w) * lang) / N;
  }
  const spreite = rippe.filter((p) => p.t >= stiel);
  const u = (p) => (p.t - stiel) / (1 - stiel);
  const rand = (p, s, anteil = 1) => {
    const v = u(p);
    const profil = Math.sin(Math.PI * v ** 0.72) ** 0.85;
    const welle = 1 + 0.05 * Math.sin(v * 16 + winkel);
    const riss = risse.some(([seite, wo]) => seite === s && Math.abs(v - wo) < 0.014) ? 0.42 : 1;
    const b = (breit / 2) * profil * welle * riss * (1 + s * dreh * 0.45) * anteil;
    return [p.x + Math.cos(p.w) * s * b, p.y + Math.sin(p.w) * s * b];
  };
  const mitte = spreite.map((p) => [p.x, p.y]);
  const links = spreite.map((p) => rand(p, -1));
  const rechts = spreite.map((p) => rand(p, 1));
  const [hell, dunkel, ader] = [
    ['#2f8554', '#216744', '#134a30'],
    ['#277549', '#1b593a', '#103f29'],
    ['#1c5a3d', '#15482f', '#0d3523'],
  ][ton];
  const oben = winkel < 0 ? rechts : links;
  const unten = winkel < 0 ? links : rechts;
  return (
    <g>
      <path
        d={zug(rippe.filter((p) => p.t <= stiel + 0.03).map((p) => [p.x, p.y]))}
        {...linie(6)}
      />
      <path
        d={zug(rippe.filter((p) => p.t <= stiel + 0.05).map((p) => [p.x, p.y]))}
        {...linie(3.4)}
        stroke={hell}
      />
      <path d={`${zug([...mitte, ...[...oben].reverse()])}Z`} fill={hell} />
      <path d={`${zug([...mitte, ...[...unten].reverse()])}Z`} fill={dunkel} />
      {[0.16, 0.3, 0.44, 0.58, 0.72].flatMap((v) =>
        [-1, 1].map((s) => {
          const a = spreite[Math.round(v * (spreite.length - 1))];
          const e = spreite[Math.round((v + 0.15) * (spreite.length - 1))];
          const [ex, ey] = rand(e, s, 0.8);
          const [mx, my] = rand(a, s, 0.42);
          return (
            <path
              key={`${v}${s}`}
              d={`M${z(a.x)} ${z(a.y)}Q${z(mx)} ${z(my)} ${z(ex)} ${z(ey)}`}
              {...linie(0.9)}
              stroke={ader}
            />
          );
        }),
      )}
      <path d={zug(mitte)} {...linie(1.2)} stroke={ader} />
      <path d={zug(oben.slice(5, 17))} {...linie(2.6)} stroke="#8a9c5c" />
      <path d={`${zug([...links, ...[...rechts].reverse()])}Z`} {...linie(1.3)} />
    </g>
  );
};

const HINTEN = [
  { x: 8, y: -114, winkel: 14, lang: 205, breit: 46, fall: 24, dreh: 0.5, ton: 2 },
  {
    x: -12,
    y: -114,
    winkel: -24,
    lang: 200,
    breit: 50,
    fall: 26,
    dreh: -0.4,
    ton: 2,
    risse: [[-1, 0.6]],
  },
  { x: -34, y: -112, winkel: -62, lang: 188, breit: 52, fall: 62, dreh: 0.5, ton: 1 },
  {
    x: 34,
    y: -112,
    winkel: 58,
    lang: 186,
    breit: 54,
    fall: 58,
    dreh: -0.5,
    ton: 1,
    risse: [[-1, 0.52]],
  },
  {
    x: -26,
    y: -110,
    winkel: -42,
    lang: 206,
    breit: 58,
    fall: 44,
    dreh: -0.2,
    ton: 0,
    risse: [
      [-1, 0.42],
      [1, 0.66],
    ],
  },
  {
    x: 28,
    y: -110,
    winkel: 36,
    lang: 196,
    breit: 56,
    fall: 46,
    dreh: 0.3,
    ton: 0,
    risse: [[1, 0.5]],
  },
];
const VORN = [
  { x: -46, y: -106, winkel: -70, lang: 112, breit: 38, fall: 78, dreh: 0.4, ton: 0 },
  {
    x: 50,
    y: -106,
    winkel: 66,
    lang: 104,
    breit: 36,
    fall: 84,
    dreh: -0.4,
    ton: 0,
    risse: [[1, 0.55]],
  },
  { x: 24, y: -104, winkel: 38, lang: 62, breit: 24, fall: 60, dreh: 0.2, ton: 1 },
];

export const PflanzeHinten = (ort) => (
  <Teil {...ort}>
    <path d="M-78 4Q-40 -10 20 -8Q92 -6 128 12Q84 30 6 28Q-60 24 -78 4Z" fill="#1d140f" />
    <ellipse cy={-118} rx={86} ry={18} {...linie(2)} style={{ fill: '#b8633d' }} />
    <ellipse cy={-116} rx={77} ry={14} style={{ fill: '#3a1d14' }} {...linie(1.5)} />
    <ellipse cy={-111} rx={72} ry={10.5} fill="#2a1c13" />
    {HINTEN.map((b) => (
      <Blatt key={b.winkel} {...b} />
    ))}
  </Teil>
);

export const PflanzeVorn = (ort) => (
  <Teil {...ort}>
    {/* Erde bis an den vorderen Rand, an den Beinen angehäufelt */}
    <path
      d="M-74 -112Q-60 -113 -46 -117Q-34 -124 -22 -120Q-8 -126 6 -121Q20 -126 32 -119Q44 -117 74 -112Q60 -99 0 -98Q-60 -99 -74 -112Z"
      fill="#3b281b"
    />
    <path
      d="M-46 -117Q-34 -124 -22 -120Q-8 -126 6 -121Q20 -126 32 -119M-30 -110l7 -2M8 -108l8 -1M36 -111l6 -1M-8 -114l5 -1"
      {...linie(1.5)}
    />
    {/* Untersetzer */}
    <path d="M-72 0Q-70 14 0 16Q70 14 72 0Q40 -8 0 -8Q-40 -8 -72 0Z" fill="#8a4128" />
    <path d="M-72 0Q-70 14 0 16Q70 14 72 0" {...linie(1.9)} />
    <path d="M-72 0Q-60 7 0 8Q60 7 72 0" {...linie(1.3)} />
    {/* Topf, nach unten schmaler, Boden gewölbt wie der Rand */}
    <path d="M-76 -92L-55 -4Q-30 6 0 6Q30 6 55 -4L76 -92Q0 -66 -76 -92Z" fill="#a5502f" />
    <path d="M22 -78Q58 -82 76 -92L55 -4Q40 3 18 5Q30 -36 22 -78Z" fill="#84402a" />
    <path d="M52 -84Q66 -88 76 -92L55 -4Q50 -1 42 1Q56 -40 52 -84Z" fill="#652f20" />
    <path d="M-68 -84Q-60 -82 -52 -80L-40 -16Q-44 -14 -46 -8L-52 -10Z" fill="#bb6a45" />
    <path d="M-34 -20Q-26 -34 -14 -26Q-2 -36 8 -22Q2 -12 -12 -14Q-26 -8 -34 -20Z" fill="#b4704f" />
    <path
      d="M-66 -52Q-30 -39 6 -39M20 -39Q46 -41 58 -46M-14 -72l5 13l-4 8l6 11M30 -22l14 -3M34 -14l12 -3"
      {...linie(0.9)}
    />
    <path d="M-76 -92L-55 -4Q-30 6 0 6Q30 6 55 -4L76 -92" {...linie(2)} />
    {/* Schlagschatten unter dem Wulst, dann der Wulst mit einer abgeplatzten Stelle */}
    <path d="M-76 -93Q0 -68 76 -93L74 -84Q0 -58 -74 -84Z" fill="#4e2317" />
    <path
      d="M-86 -118Q-84 -101 0 -100Q84 -101 86 -118L81 -92Q50 -76 0 -75Q-50 -76 -81 -92Z"
      fill="#bb6039"
    />
    <path d="M30 -101Q82 -104 86 -118L81 -92Q62 -80 28 -77Z" fill="#96492d" />
    <path d="M-84 -112Q-78 -104 -52 -102L-50 -96Q-74 -98 -82 -104Z" fill="#e0a068" />
    <path
      d="M-86 -118Q-84 -100 0 -100Q84 -100 86 -118L77 -116Q72 -102 0 -102Q-72 -102 -77 -116Z"
      fill="#cf7a50"
    />
    <path d="M-77 -116Q-72 -102 0 -102Q72 -102 77 -116" {...linie(1.5)} />
    <path d="M-86 -118Q-84 -100 0 -100Q84 -100 86 -118" {...linie(1.5)} />
    <path d="M-30 -101L-24 -91L-12 -89L-6 -100Z" fill="#e2b08c" />
    <path d="M-30 -101L-24 -91L-12 -89L-6 -100M-19 -90l4 13" {...linie(1.3)} />
    <path d="M-86 -118L-81 -92Q-50 -76 0 -75Q50 -76 81 -92L86 -118" {...linie(2)} />
    {VORN.map((b) => (
      <Blatt key={b.winkel} {...b} />
    ))}
  </Teil>
);
