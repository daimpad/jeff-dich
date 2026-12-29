import { Flaeche, feder, klemme, mische, stufe } from '../danke-fuers-holz/helfer.jsx';
import { F } from '../musikwettbewerb/bilder.jsx';
import { Kabine, Leitung, ROHRFARBE } from './kulissen.jsx';
import { Breit, Klein } from './muffs.jsx';
import { Poempel } from './rohrtausch.jsx';
import * as R from './requisiten.jsx';
import { GAST, Fahrt, useHoch, useSpiel } from './spiel.jsx';

/*
 * Die Weltkugel im Müllall, räumlich gerechnet: Punkte liegen auf und in einer Kugel mit Radius 1
 * (x rechts, y oben, z zum Betrachter) und werden mit starker Perspektive ins Bild gesetzt.
 */

const L = '#0b1113';
const strich = { stroke: L, strokeWidth: 5, strokeLinejoin: 'round', strokeLinecap: 'round' };
const GANZ = [[0, 960, 540, 1080]];
const [MX, MY, RAD] = [960, 600, 300];
const NAH = 4.2;
const PI = Math.PI;
const grad = (g) => (g * PI) / 180;
const kugel = (lon, lat, r = 1) => [
  r * Math.cos(grad(lat)) * Math.sin(grad(lon)),
  r * Math.sin(grad(lat)),
  r * Math.cos(grad(lat)) * Math.cos(grad(lon)),
];
const plus = (a, b, f = 1) => a.map((v, i) => v + f * b[i]);
const kreuz = (a, b) => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const norm = (a) => a.map((v) => v / Math.hypot(...a));
/** Blick auf die Kugel: um die Achse gedreht, zum Betrachter geneigt, seitlich gekippt */
const blick = (dreh, neig, kipp) => {
  const [a, b, c] = [dreh, neig, kipp].map(grad);
  const raum = ([x, y, z]) => {
    const [x1, z1] = [x * Math.cos(a) + z * Math.sin(a), z * Math.cos(a) - x * Math.sin(a)];
    const [y2, z2] = [y * Math.cos(b) - z1 * Math.sin(b), y * Math.sin(b) + z1 * Math.cos(b)];
    return [x1 * Math.cos(c) + y2 * Math.sin(c), y2 * Math.cos(c) - x1 * Math.sin(c), z2];
  };
  const bild = (p) => {
    const [x, y, z] = raum(p);
    const f = NAH / (NAH - z);
    return [MX + x * RAD * f, MY - y * RAD * f, z, f];
  };
  return { raum, bild };
};
const zug = (punkte, zu) =>
  punkte.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('') +
  (zu ? 'Z' : '');
const reihe = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));

/* ---------- Die Erde ---------- */

/** Grob geschnitzte Kontinente, [Länge, Breite] */
const LAND = [
  [
    [-10, 36],
    [-8, 44],
    [2, 50],
    [8, 56],
    [24, 60],
    [40, 66],
    [60, 58],
    [48, 44],
    [34, 38],
    [24, 36],
    [14, 42],
    [2, 38],
  ],
  [
    [-16, 16],
    [-8, 32],
    [12, 34],
    [32, 30],
    [44, 10],
    [50, 10],
    [38, -8],
    [34, -26],
    [20, -36],
    [12, -18],
    [8, 2],
    [-8, 4],
  ],
  [
    [62, 56],
    [70, 70],
    [110, 72],
    [150, 66],
    [170, 62],
    [140, 46],
    [122, 32],
    [108, 12],
    [98, 16],
    [80, 8],
    [70, 22],
    [56, 28],
  ],
  [
    [-165, 64],
    [-120, 70],
    [-80, 72],
    [-58, 52],
    [-76, 38],
    [-82, 26],
    [-98, 18],
    [-112, 28],
    [-126, 44],
    [-140, 58],
  ],
  [
    [-78, 8],
    [-60, 10],
    [-36, -6],
    [-42, -24],
    [-60, -38],
    [-70, -54],
    [-74, -30],
    [-82, -6],
  ],
  [
    [114, -22],
    [130, -12],
    [144, -12],
    [153, -28],
    [140, -38],
    [116, -34],
  ],
].map((form) =>
  form.flatMap(([lon, lat], i) => {
    const [lon2, lat2] = form[(i + 1) % form.length];
    return [0, 0.5].map((u) => [mische(lon, lon2, u), mische(lat, lat2, u)]);
  }),
);
/** Punkt auf der Schale; hinter dem Rand rutscht er auf den Umriss */
const schale = (b, lon, lat, r) => {
  const p = b.bild(kugel(lon, lat, r));
  const rand = 0.24 * r;
  if (p[2] >= rand) return p;
  const w = Math.atan2(p[1] - MY, p[0] - MX);
  const rr = RAD * r * 1.029;
  return [MX + rr * Math.cos(w), MY + rr * Math.sin(w), p[2]];
};
const Rinde = ({ b, dreh }) => (
  <g>
    <circle cx={MX} cy={MY} r={RAD * 1.029} fill="#1f5c9c" {...strich} strokeWidth={8} />
    <path
      d={`M${MX + 90} ${MY - 294}A309 309 0 1 1 ${MX - 250} ${MY + 181}A330 330 0 0 0 ${MX + 90} ${MY - 294}Z`}
      fill="#143d72"
    />
    {/* Wellenringe */}
    {[-50, -25, 0, 25].map((lat) => (
      <path
        key={lat}
        d={reihe(9, (u) => u * 360 + dreh * 0.2 + lat)
          .map((lon) => {
            const [p, m, q] = [0, 6, 12].map((g) =>
              b.bild(kugel(lon + g, lat + (g === 6 ? 3 : 0))),
            );
            return p[2] < 0.35 ? '' : `M${p[0]} ${p[1]}Q${m[0]} ${m[1]} ${q[0]} ${q[1]}`;
          })
          .join('')}
        fill="none"
        stroke="#7fb4e0"
        strokeWidth={5}
        strokeLinecap="round"
      />
    ))}
    {LAND.map((form, i) => {
      if (Math.max(...form.map(([lon, lat]) => b.bild(kugel(lon, lat))[2])) < 0.3) return null;
      const unten = form.map(([lon, lat]) => schale(b, lon, lat, 1));
      const oben = form.map(([lon, lat]) => schale(b, lon, lat, 1.07));
      const mitte = form
        .reduce((s, p) => [s[0] + p[0] / form.length, s[1] + p[1] / form.length], [0, 0])
        .map((v) => v);
      const gipfel = form.map(([lon, lat]) =>
        schale(b, mische(mitte[0], lon, 0.55), mische(mitte[1], lat, 0.55), 1.12),
      );
      return (
        <g key={i}>
          {/* Steilküste: Land steht wie eine Scheibe Kuchen auf dem Meer */}
          {unten.map((p, k) => {
            const n = (k + 1) % unten.length;
            return (
              <path
                key={k}
                d={zug([p, unten[n], oben[n], oben[k]], true)}
                fill="#6b4a2c"
                stroke="#6b4a2c"
                strokeWidth={2}
              />
            );
          })}
          <path d={zug(unten, true)} fill="none" {...strich} strokeWidth={4} />
          <path d={zug(oben, true)} fill="#3f8a4a" {...strich} strokeWidth={4} />
          <path d={zug(gipfel, true)} fill="#63ab55" />
        </g>
      );
    })}
  </g>
);

const OFFEN = 60;
const DECKEL = 50;
const SCHICHT = [
  [0.985, '#6b4a30', '#523722'],
  [0.86, '#8a3f22', '#6a2e19'],
  [0.68, '#c0531f', '#983d17'],
  [0.5, '#e8842a', '#bd641d'],
];
/** Der Ausschnitt, wie aus einer Apfelsine geschnitten: zwei Wände, die an der Achse zusammenstoßen */
const Schnitt = ({ b, offen }) =>
  [-1, 1].map((s) => (
    <g key={s}>
      {SCHICHT.map(([r, hell, dunkel], i) => (
        <path
          key={r}
          d={zug(
            reihe(30, (u) => b.bild(kugel(s * OFFEN * offen, -90 + 180 * u, r))),
            true,
          )}
          fill={s < 0 ? hell : dunkel}
          {...strich}
          strokeWidth={i ? 3 : 6}
        />
      ))}
    </g>
  ));
/** Im Kern hängt eine Discokugel */
const Kern = ({ b, t }) => {
  const r = 0.3;
  const felder = [];
  for (let i = 0; i < 9; i++)
    for (let k = 0; k < 18; k++) {
      const [la, lb] = [-90 + i * 20, -70 + i * 20];
      const [a, c] = [k * 20 + t * 60, k * 20 + 20 + t * 60];
      const ecken = [
        [a, la],
        [c, la],
        [c, lb],
        [a, lb],
      ].map(([lon, lat]) => b.bild(kugel(lon, lat, r)));
      if (ecken.reduce((s, e) => s + e[2], 0) < 0.12) continue;
      const farbe = ['#f6c33a', '#fff0b0', '#E9B628', '#c98a17', '#f08a2a'][(i * 7 + k * 3) % 5];
      felder.push(
        <path
          key={`${i}-${k}`}
          d={zug(ecken, true)}
          fill={farbe}
          stroke="#5a3a0c"
          strokeWidth={2.5}
        />,
      );
    }
  const [x, y] = b.bild([0, 0, 0]);
  return (
    <g>
      <circle cx={x} cy={y} r={RAD * r * 1.03} fill="#5a3a0c" {...strich} />
      {felder}
    </g>
  );
};

/* ---------- Rohre im Raum ---------- */

const OBEN = (n) => (n - 3.5) * 27;
/** [Klo, Stützpunkte des Rohrs, Fuß der Tür (Länge, Breite, Abstand), Ort, was hinter der Tür liegt, Schild] */
const ZIELE = [
  [
    1,
    [
      [-0.3, 0.42, 0.6],
      [-0.42, 0.05, 0.95],
      [0.1, -0.12, 1.2],
      [0.6, 0.3, 1.15],
      [1.05, 0.62, 0.8],
    ],
    [98, 40, 1],
    'Daun',
    'leer',
    [150, -190, 'start'],
  ],
  [
    2,
    [
      [-0.12, 0.4, 0.65],
      [-0.5, -0.3, 0.95],
      [-0.05, -0.62, 1.1],
      [0.5, -0.45, 1.2],
      [0.78, -0.75, 0.75],
    ],
    [100, -44, 1],
    'Hochzeit',
    'fest',
    [150, 160, 'start'],
  ],
  [
    3,
    [
      [0.02, 0.45, 0.6],
      [0.4, 0.2, 1.0],
      [0.5, -0.25, 1.15],
      [1.15, -0.3, 1.0],
      [1.5, 0.12, 0.55],
    ],
    [90, 4, 1.62],
    'Flugzeug',
    'cockpit',
    [60, 118, 'middle'],
  ],
  [
    6,
    [
      [0.3, 0.4, 0.6],
      [0.55, -0.05, 0.85],
      [0.05, -0.4, 1.0],
      [-0.45, -0.55, 1.1],
      [-0.62, -0.95, 0.6],
    ],
    [-104, -58, 1],
    '?',
    'dunkel',
    [-60, 215, 'end'],
  ],
  [
    4,
    [
      [0.12, 0.4, 0.7],
      [0.42, -0.02, 1.05],
      [0.02, -0.3, 1.25],
      [-0.5, 0.02, 1.25],
      [-1.15, 0.5, 1.0],
      [-1.42, 0.2, 0.55],
    ],
    [-96, 0, 1],
    'Lissabon',
    'lissabon',
    [-215, 60, 'end'],
  ],
];
const fussVon = ([, , [lon, lat, r]]) => kugel(lon, lat, r);
/** Weiche Kurve durch alle Stützpunkte, vom Klo bis neben die Tür */
const rohrPunkte = (ziel) => {
  const [n, mitte] = ziel;
  const fuss = fussVon(ziel);
  const p = [
    kugel(OBEN(n), 66, 0.9),
    kugel(OBEN(n) * 0.8, 52, 0.8),
    ...mitte,
    plus(fuss, [0, 0, 0.12]),
  ];
  const an = (i) => p[klemme(i, 0, p.length - 1)];
  return p.slice(0, -1).flatMap((_, i) =>
    Array.from({ length: 12 }, (__, k) => {
      const u = k / 12;
      return [0, 1, 2].map((a) => {
        const [q0, q1, q2, q3] = [an(i - 1)[a], an(i)[a], an(i + 1)[a], an(i + 2)[a]];
        return (
          0.5 *
          (2 * q1 +
            (q2 - q0) * u +
            (2 * q0 - 5 * q1 + 4 * q2 - q3) * u * u +
            (3 * q1 - q0 - 3 * q2 + q3) * u ** 3)
        );
      });
    }),
  );
};
const PFADE = Object.fromEntries(ZIELE.map((z) => [z[0], rohrPunkte(z)]));
/** Stücke aller Rohre, von hinten nach vorn; dick, wo sie dem Betrachter nahe sind */
const Schlangen = ({ b, bis }) => {
  const stuecke = Object.entries(PFADE).flatMap(([n, punkte]) => {
    const ende = Math.floor((punkte.length - 1) * bis);
    const p = punkte.slice(0, ende + 1).map((q) => b.bild(q));
    const teile = [];
    for (let i = 0; i < p.length - 1; i += 12) {
      const s = p.slice(i, i + 13);
      if (s.length > 1)
        teile.push({ n, i, s, vor: p[i - 1], z: s.reduce((a, q) => a + q[2], 0) / s.length });
    }
    return teile;
  });
  return stuecke
    .sort((a, c) => a.z - c.z)
    .map(({ n, i, s, vor }) => {
      const farbe = ROHRFARBE[n - 1];
      const breite = 40 * (s[0][3] / 1.25) ** 2.4;
      const muffe = i > 0 && vor;
      const w = muffe && (Math.atan2(s[0][1] - vor[1], s[0][0] - vor[0]) * 180) / PI - 90;
      return (
        <g key={`${n}-${i}`}>
          <Leitung
            farbe={farbe}
            breite={breite}
            d={zug(s)}
            muffen={muffe ? [[s[0][0], s[0][1], w]] : []}
          />
        </g>
      );
    });
};

/* ---------- Was auf der Kugel steht ---------- */

/** Klohäuschen als Quader: vorn die gezeichnete Kabine, daneben Seitenwand und Dach in deckenden Tönen */
const Klotz = ({ b, fuss, auf, vorn, mass, weit, ...kabine }) => {
  const rechts = norm(kreuz(auf, vorn));
  const m = mass / RAD;
  const ort = (u, v, w) => b.bild(plus(plus(plus(fuss, rechts, u * m), auf, v * m), vorn, w * m));
  const T = 105;
  const [o, r, h] = [ort(0, 0, T), ort(100, 0, T), ort(0, 100, T)];
  const matrix = [r[0] - o[0], r[1] - o[1], o[0] - h[0], o[1] - h[1]].map((v) => v / 100);
  const wand = (ecken, farbe, k) => (
    <path
      key={k}
      d={zug(
        ecken.map((e) => ort(...e)),
        true,
      )}
      fill={farbe}
      {...strich}
      strokeWidth={4}
    />
  );
  const zumBlick = (v) => b.raum(v)[2] > 0.02;
  const minus = (v) => v.map((q) => -q);
  return (
    <g>
      {zumBlick(auf) &&
        wand(
          [
            [-112, 440, T],
            [112, 440, T],
            [112, 440, -T],
            [-112, 440, -T],
          ],
          '#8f9a88',
          'dach',
        )}
      {[-1, 1].map(
        (s) =>
          zumBlick(s > 0 ? rechts : minus(rechts)) &&
          wand(
            [
              [s * 107, 0, T],
              [s * 107, 430, T],
              [s * 107, 430, -T],
              [s * 107, 0, -T],
            ],
            '#123a36',
            s,
          ),
      )}
      {zumBlick(vorn) ? (
        <g transform={`matrix(${matrix.join(' ')} ${o[0]} ${o[1]})`}>
          <Kabine {...kabine} auf={weit} />
        </g>
      ) : (
        wand(
          [
            [-107, 0, -T],
            [107, 0, -T],
            [107, 430, -T],
            [-107, 430, -T],
          ],
          '#1a4a44',
          'hinten',
        )
      )}
    </g>
  );
};
const Haeuser = () => (
  <g {...strich}>
    <path d="M-150 8V-66H-96V8Z" fill="#f3ead2" />
    <path d="M-158 -64L-123 -96L-88 -64Z" fill="#c4562f" />
    <path d="M-98 8V-92H-46V8Z" fill="#8fb3d9" />
    <path d="M-104 -90L-72 -120L-40 -90Z" fill="#c4562f" />
    <path d="M50 8V-78H104V8Z" fill="#E9B628" />
    <path d="M42 -76L77 -108L112 -76Z" fill="#c4562f" />
    <path d="M-134 -46h16v18h-16ZM-82 -70h16v20h-16ZM68 -56h16v20h-16Z" fill="#24508a" />
  </g>
);

const Kirchlein = () => (
  <g {...strich}>
    <path d="M-60 6V-40H10V6Z" fill="#efe3c4" />
    <path d="M-68 -38L-26 -68L18 -38Z" fill="#39434a" />
    <path d="M8 6V-74H36V6Z" fill="#efe3c4" />
    <path d="M4 -72L22 -118L40 -72Z" fill="#39434a" />
  </g>
);

const Flugzeug = () => (
  <g fill="#e9e4d2" {...strich}>
    <path d="M40 -52L96 -150L128 -146L104 -46Z" fill="#E42441" />
    <path d="M-150 -20Q-146 -64 -84 -66H96L150 -116L166 -112L146 -36Q140 -8 96 -6H-104Q-148 -4 -150 -20Z" />
    <path d="M-20 -30L70 44L98 40L52 -30Z" fill="#b9c4c4" />
    <path d="M-132 -44L-104 -46V-30L-146 -28Z" fill="#7fb2c9" />
  </g>
);

/** Zeichnung, die senkrecht auf der Kugel steht */
const Steht = ({ b, lon, lat, r = 1, mass = 1, children }) => {
  const [p, q] = [b.bild(kugel(lon, lat, r)), b.bild(kugel(lon, lat, r + 0.2))];
  const w = (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / PI + 90;
  return (
    <g transform={`translate(${p[0]} ${p[1]}) rotate(${w}) scale(${mass * p[3]})`}>{children}</g>
  );
};

/* ---------- Das Müllall ---------- */

const STERNE = Array.from({ length: 90 }, (_, i) => [
  (i * 397 + (i % 5) * 83) % 1920,
  (i * 211 + (i % 7) * 60) % 1080,
  3 + ((i * 7) % 5),
]);
const NEBEL = [
  [
    '#1d1140',
    'M-60 820C260 560 520 760 820 560S1420 120 1980 260V560C1500 420 1300 700 960 820S300 940 -60 1120Z',
  ],
  [
    '#331a66',
    'M-60 900C300 680 560 850 860 660S1460 240 1980 360V470C1500 340 1260 640 930 760S320 860 -60 1030Z',
  ],
  ['#0f3540', 'M-60 -60H760C640 120 420 60 300 200S60 300 -60 280Z'],
  ['#17505a', 'M-60 -60H520C440 60 260 40 180 130S20 190 -60 180Z'],
  ['#0f3540', 'M1980 1140H1240C1360 980 1540 1040 1660 900S1880 800 1980 820Z'],
];
const All = () => (
  <Flaeche>
    <rect width={1920} height={1080} fill="#0a0a1c" />
    {NEBEL.map(([farbe, d]) => (
      <path key={d} d={d} fill={farbe} />
    ))}
    {STERNE.map(([x, y, r], i) =>
      i % 6 ? (
        <circle key={i} cx={x} cy={y} r={r * 0.6} fill="#f3ead2" />
      ) : (
        <path
          key={i}
          d={`M${x} ${y - r * 4}Q${x} ${y} ${x + r * 4} ${y}Q${x} ${y} ${x} ${y + r * 4}Q${x} ${y} ${x - r * 4} ${y}Q${x} ${y} ${x} ${y - r * 4}Z`}
          fill={i % 12 ? '#E9B628' : '#fff'}
        />
      ),
    )}
  </Flaeche>
);
/** Schallplatte, im Raum gekippt; flach: 1 von oben, 0 von der Kante */
const Platte = ({ x, y, mass = 1, dreh = 0, flach = 0.4, farbe = '#E42441', lauf = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${dreh}) scale(${mass})`}>
    <ellipse cy={9} rx={100} ry={100 * flach} fill="#0b1113" {...strich} />
    <ellipse rx={100} ry={100 * flach} fill="#23222a" {...strich} />
    {[88, 76, 64, 52].map((r) => (
      <ellipse key={r} rx={r} ry={r * flach} fill="none" stroke="#4a4856" strokeWidth={2.5} />
    ))}
    {[0, PI].map((v) => {
      const p = (r, w) =>
        `${(r * Math.cos(w + v)).toFixed(1)} ${(r * flach * Math.sin(w + v)).toFixed(1)}`;
      return (
        <path
          key={v}
          d={`M${p(94, -0.5)}L${p(40, -0.5)}L${p(40, -0.2)}L${p(94, -0.2)}Z`}
          fill="#8a87a0"
        />
      );
    })}
    <ellipse rx={36} ry={36 * flach} fill={farbe} {...strich} strokeWidth={3} />
    <ellipse
      cx={20 * Math.cos(lauf)}
      cy={20 * flach * Math.sin(lauf)}
      rx={6}
      ry={6 * flach}
      fill="#f3ead2"
    />
    <ellipse rx={6} ry={6 * flach} fill={L} />
  </g>
);
/** Klopapier als Ring um die Erde; vorn: die Hälfte vor der Kugel */
const Papierring = ({ b, t, vorn }) => {
  const felder = Array.from({ length: 64 }, (_, i) => {
    const w = (i / 64) * 2 * PI + t * 0.35;
    const e = (v, r) => {
      const h = 0.09 * Math.sin(3 * v + t);
      return b.bild([r * Math.cos(v), -0.12 + 0.34 * Math.cos(v) + h, r * Math.sin(v)]);
    };
    const v = w + (2 * PI) / 64;
    return { i, z: Math.sin(w), ecken: [e(w, 1.42), e(v, 1.42), e(v, 1.68), e(w, 1.68)] };
  }).filter((f) => f.z > 0 === vorn);
  return (
    <g>
      {felder.map(({ i, ecken }) => (
        <path
          key={i}
          d={zug(ecken, true)}
          fill={L}
          stroke={L}
          strokeWidth={9}
          strokeLinejoin="round"
        />
      ))}
      {felder.map(({ i, ecken }) => (
        <path
          key={`f${i}`}
          d={zug(ecken, true)}
          fill={vorn ? (i % 2 ? '#fbf7e9' : '#ece5cd') : '#a9a48f'}
        />
      ))}
      {felder
        .filter(({ i }) => i % 4 === 0)
        .map(({ i, ecken: [p, , , q] }) => (
          <path key={`p${i}`} d={zug([p, q])} stroke={L} strokeWidth={3} strokeDasharray="6 5" />
        ))}
    </g>
  );
};
/** Haufen, mit Klopapier umwickelt */
const Mumie = ({ t, ...ort }) => (
  <>
    <R.Haufen {...ort} />
    <Flaeche>
      <g
        transform={`translate(${ort.x} ${ort.y}) rotate(${ort.dreh ?? 0}) scale(${ort.mass ?? 1})`}
        fill="none"
        strokeLinecap="round"
      >
        {[
          ['#0b1113', 17],
          ['#fbf7e9', 11],
        ].map(([farbe, breite]) => (
          <path
            key={farbe}
            d={`M-38 -14Q0 6 40 -18M-27 -36Q0 -20 28 -38M40 -18Q70 -30 ${88 + 6 * Math.sin(t * 2)} -8T140 ${-14 + 10 * Math.sin(t * 2)}`}
            stroke={farbe}
            strokeWidth={breite}
          />
        ))}
      </g>
    </Flaeche>
  </>
);
const treibt = (t, i, weite = 16) => ({
  dx: weite * Math.sin(t * 0.8 + i * 2),
  dy: weite * Math.cos(t * 0.7 + i),
  w: 14 * t + i * 40,
});
/** Was hinter und vor der Erde treibt; ganz vorn groß und angeschnitten */
const Muell = ({ t, vorn, hoch, vortrag }) => {
  const o = (i, x, y, mass, dreh = 0) => {
    const { dx, dy } = treibt(t, i);
    return { x: x + dx, y: y + dy, mass, dreh: dreh + 8 * Math.sin(t * 0.9 + i) };
  };
  // Beim Vortrag stehen die Muffs auf Schallplatten, dann rückt der Müll zur Seite
  if (vortrag && vorn)
    return hoch ? (
      <R.Ente {...o(1, 1130, 1020, 0.8, -14)} />
    ) : (
      <R.Ente {...o(1, 120, 790, 1.4, -16)} />
    );
  if (hoch)
    return vorn ? (
      <>
        <R.Ente {...o(1, 760, 1035, 1.7, -14)} />
        <Mumie t={t} {...o(2, 1160, 190, 1.1, 18)} />
      </>
    ) : (
      <>
        <Flaeche>
          {!vortrag && <Platte {...o(3, 1150, 900, 0.95, -24)} flach={0.5} lauf={t * 3} />}
        </Flaeche>
        <R.Gebiss {...o(4, 760, 230, 1, -25)} />
        <R.Stiefel {...o(5, 1000, 1010, 0.55, 60)} />
        <R.Krone {...o(6, 900, 110, 0.6, 20)} />
      </>
    );
  return vorn ? (
    <>
      <R.Ente {...o(1, 190, 1010, 2.7, -16)} />
      <Mumie t={t} {...o(2, 1660, 1010, 1.8, 14)} />
    </>
  ) : (
    <>
      <Flaeche>
        <Platte {...o(3, 1700, 210, 1.35, -24)} flach={0.5} lauf={t * 3} />
        {!vortrag && (
          <Platte {...o(7, 470, 830, 0.6, 30)} flach={0.3} farbe="#8300E9" lauf={t * 3} />
        )}
      </Flaeche>
      <R.Gebiss {...o(4, 300, 330, 1.5, -25)} />
      <R.Stiefel {...o(5, 1860, 640, 0.9, 40)} />
      <R.Klorolle {...o(8, 640, 1010, 1.1, -20)} />
      <R.Krone {...o(6, 1330, 130, 0.8, 24)} />
      <R.Toertchen {...o(9, 90, 560, 1.1, 30)} />
    </>
  );
};

/** Der böse Muff hält mit dem Pömpel einen Vortrag, beide Muffs reisen auf Schallplatten mit */
const Vortrag = ({ t, hoch }) => {
  const { satz } = useSpiel();
  const zeigt = t < satz(1) ? 0 : t < satz(2) ? 1 : 2;
  const wippt = 7 * Math.sin(t * 1.7);
  const [kx, ky, km] = hoch ? [1105, 880 + wippt, 0.4] : [1625, 905 + wippt, 0.6];
  const [bx, by, bm] = hoch ? [835, 1000 - wippt, 0.34] : [365, 965 - wippt, 0.46];
  return (
    <>
      <Flaeche>
        <Platte x={kx} y={ky - 8 * km} mass={3.1 * km} flach={0.26} lauf={t * 3} />
        <Platte x={bx} y={by - 8 * bm} mass={5.2 * bm} flach={0.2} farbe="#8300E9" lauf={t * 2} />
        <Poempel
          x={kx - 150 * km}
          y={ky - 120 * km}
          mass={km * 1.15}
          dreh={[-22, -58, -40][zeigt] + 9 * Math.sin(t * 6)}
        />
      </Flaeche>
      <Klein tag={false} bild="meckert_halb_links" zu="ertappt" x={kx} y={ky} mass={km} />
      <Breit
        tag={false}
        bild={t > satz(3) - 0.4 ? 'gelangweilt_halb_rechts' : 'ratlos_halb_rechts'}
        x={bx}
        y={by}
        mass={bm}
      />
    </>
  );
};

/* ---------- Bilder ---------- */

const Reisender = ({ n, ort: [x, y, , f], dreh }) => (
  <>
    <Flaeche>
      <circle cx={x} cy={y} r={52 * f} fill="#f3ead2" {...strich} strokeWidth={9} />
      <circle cx={x} cy={y} r={43 * f} fill="#bfe0dc" />
    </Flaeche>
    <div
      style={{
        position: 'absolute',
        inset: 0,
        transformOrigin: `${x}px ${y}px`,
        transform: `rotate(${dreh}deg)`,
      }}
    >
      <F n={n} licht="steiningen_tag" x={x} y={y + 44 * f} basis={98 * f} frei pose={{}} />
    </div>
  </>
);
/**
 * mal 1: Die Erde dreht sich, klappt auf wie eine Apfelsine, und die Rohre schlängeln sich zu anderen Türen.
 * mal 2: Der Gast rauscht nach Lissabon. mal 3: Auf demselben Rohr kommt der Mann aus Lissabon zurück.
 */
export const Globus = () => {
  const { t, mal, satz } = useSpiel();
  const hoch = useHoch();
  const auf = satz(1);
  const offen = mal === 1 ? stufe(t, auf, auf + 0.8) : 1;
  const wachsen = mal === 1 ? stufe(t, auf + 0.5, satz(2) + 0.6) : 1;
  const dreh =
    mal === 1
      ? mische(-150, 0, stufe(t, -0.4, auf + 0.6)) + 9 * Math.sin(t * 0.9) * offen
      : 9 * Math.sin(t * 0.9 + mal);
  const b = blick(dreh, 13, -7 + 3 * Math.sin(t * 0.6));
  // Die Klos bleiben im Blick, auch wenn sich die Kugel darunter dreht
  const k = blick(dreh * 0.12, 13, -7 + 3 * Math.sin(t * 0.6));
  const fahrt = klemme((t - 0.2) / 1.8);
  const reisend = mal > 1 && fahrt < 1;
  const vier = PFADE[4];
  const stelle =
    vier[Math.round((vier.length - 1) * mische(0.12, 1, mal === 2 ? fahrt : 1 - fahrt))];
  const deckel = zug(reihe(24, (u) => b.bild(kugel(-dreh - 100 + 200 * u, DECKEL))));
  const ruckelt = mal === 1 && t > auf && t < satz(2) + 0.4 ? 5 : 0;
  return (
    <Fahrt quer={GANZ} hoch={GANZ}>
      <All />
      <Muell t={t} hoch={hoch} vortrag={mal === 1} />
      <div
        style={{
          position: 'absolute',
          width: 1920,
          height: 1080,
          transformOrigin: '960px 560px',
          transform: hoch ? 'scale(0.56)' : 'scale(0.94)',
        }}
      >
        <Flaeche>
          <clipPath id="deckel">
            <path d={`${deckel}L2400 -400H-400Z`} />
          </clipPath>
          <Papierring b={k} t={t} />
          <Rinde b={b} dreh={dreh} />
          {offen > 0.02 && (
            <>
              <Schnitt b={b} offen={offen} />
              {offen > 0.5 && <Kern b={b} t={t} />}
            </>
          )}
          {wachsen > 0.03 && <Schlangen b={b} bis={wachsen} />}
          {offen > 0.02 && (
            <g clipPath="url(#deckel)">
              <Rinde b={b} dreh={dreh} />
              <path d={deckel} fill="none" {...strich} strokeWidth={14} />
            </g>
          )}
          <Steht b={k} lon={-88} lat={48} mass={0.8}>
            <Kirchlein />
          </Steht>
          {[1, 6, 2, 5, 3, 4].map((n) => {
            const auf = kugel(OBEN(n), 72);
            const ost = norm(kreuz([0, 1, 0], auf));
            return (
              <Klotz
                key={n}
                b={k}
                fuss={auf}
                auf={auf}
                vorn={norm(kreuz(ost, auf))}
                mass={0.24}
                n={n}
                rot={n === 5 || (n === 4 && reisend)}
                dreh={ruckelt * Math.sin(t * 40 + n)}
              />
            );
          })}
          {wachsen > 0.75 &&
            ZIELE.map((ziel, i) => {
              const [n, , [lon, lat, r], , tuer] = ziel;
              const da = mal === 1 ? Math.max(0.01, feder(t - satz(2) - 0.2 - i * 0.12)) : 1;
              const fuss = fussVon(ziel);
              return (
                <g key={n}>
                  {n === 4 && (
                    <Steht b={b} lon={lon} lat={lat} mass={1.15}>
                      <Haeuser />
                    </Steht>
                  )}
                  {n === 1 && (
                    <Steht b={b} lon={lon} lat={lat - 20} mass={0.75}>
                      <Kirchlein />
                    </Steht>
                  )}
                  {n === 3 ? (
                    <g transform={`translate(${b.bild(fuss)[0] + 40} ${b.bild(fuss)[1] + 34})`}>
                      <Flugzeug />
                    </g>
                  ) : (
                    <Klotz
                      b={b}
                      fuss={fuss}
                      auf={kugel(lon, lat, r)}
                      vorn={norm(
                        kreuz(
                          kreuz(kugel(lon, lat), [n === 4 ? 0.25 : -0.25, 0, 1]),
                          kugel(lon, lat),
                        ),
                      )}
                      mass={0.36 * da}
                      n={n}
                      innen={mal === 1 || n === 4 ? tuer : undefined}
                      weit={n === 4 && mal === 2 ? stufe(t, 1.9, 2.3) : 1}
                    />
                  )}
                </g>
              );
            })}
          <Papierring b={k} t={t} vorn />
          <g
            fontFamily="Alata"
            fontSize={48}
            fill="#fff"
            stroke={L}
            strokeWidth={10}
            paintOrder="stroke"
            strokeLinejoin="round"
          >
            <text x={hoch ? 700 : 620} y={hoch ? 40 : 200} textAnchor={hoch ? 'start' : 'end'}>
              Steiningen
            </text>
            {(mal > 1 || t > satz(2) + 0.5) &&
              ZIELE.map((ziel) => {
                const [n, , , name, , [dx, dy, anker]] = ziel;
                const [x, y] = b.bild(fussVon(ziel));
                return (
                  <text
                    key={n}
                    x={hoch ? klemme(x + dx, 660, 1260) : x + dx}
                    y={hoch && n === 4 ? y + 210 : y + dy}
                    textAnchor={hoch ? 'middle' : anker}
                  >
                    {/* Wohin die übrigen Rohre führen, verrät erst die Handlung */}
                    {mal > 1 && n === 4 ? name : '?'}
                  </text>
                );
              })}
          </g>
        </Flaeche>
        {reisend && (
          <Reisender n={mal === 2 ? GAST : 'zahnputzer'} ort={b.bild(stelle)} dreh={t * 200} />
        )}
      </div>
      <Muell t={t} hoch={hoch} vortrag={mal === 1} vorn />
      {mal === 1 && <Vortrag t={t} hoch={hoch} />}
    </Fahrt>
  );
};

/* ---------- Im Rohr ---------- */

const FELDER = 48;
/** Sicht durch das gelbe Rohr: gedrehte Streifen, die Wände biegen sich weg, am Ende leuchten die Kacheln von Lissabon */
export const ImRohr = () => {
  const { t } = useSpiel();
  const hoch = useHoch();
  const mitte = (z) => [
    960 + 210 * Math.sin(z * 0.42 + t * 1.3) * (1 - 1 / z),
    540 + 150 * Math.cos(z * 0.5 + t) * (1 - 1 / z),
  ];
  const ring = (z) => {
    const [x, y] = mitte(z);
    const r = 1250 / z;
    return Array.from({ length: FELDER }, (_, k) => {
      const w = (k / FELDER) * 2 * PI + z * 0.22 + t * 0.8;
      return [x + r * Math.cos(w), y + r * Math.sin(w), w];
    });
  };
  const lauf = (t * 3) % 1;
  const tiefen = Array.from({ length: 15 }, (_, i) =>
    Math.max(0.8, 1.14 ** (i * 1.35 - lauf * 1.35) * 0.9),
  );
  const ringe = tiefen.map(ring);
  const [ex, ey] = mitte(tiefen.at(-1));
  const er = 1250 / tiefen.at(-1);
  // Alles, was mitfliegt, bei Tiefe z an der Wand oder in der Mitte
  const dort = (z, w, ab) => {
    const [x, y] = mitte(z);
    return {
      x: x + ((1250 * ab) / z) * Math.cos(w),
      y: y + ((1250 * ab) / z) * Math.sin(w),
      mass: 6.2 / z,
    };
  };
  const eng = hoch ? 0.5 : 1;
  const gast = dort(3, 0.3, 0.08);
  return (
    <Fahrt quer={GANZ} hoch={GANZ}>
      <Flaeche>
        <rect width={1920} height={1080} fill="#7a5a12" />
        {ringe.slice(0, -1).map((nah, i) => {
          const fern = ringe[i + 1];
          return (
            <g key={i}>
              {nah.map((p, k) => {
                const n = (k + 1) % FELDER;
                // Das Licht läuft mit den Streifen, sonst zackt die Kante von Ring zu Ring
                const licht = Math.sin(((Math.floor(k / 4) * 4) / FELDER) * 2 * PI + 2.4);
                const streif = Math.floor(k / 4) % 2;
                const farbe = streif
                  ? ['#5c1a86', '#7a2bb0', '#9a4ad0'][licht > 0.4 ? 2 : licht > -0.4 ? 1 : 0]
                  : ['#a87a14', '#d9a522', '#f4cc4e'][licht > 0.4 ? 2 : licht > -0.4 ? 1 : 0];
                return (
                  <path
                    key={k}
                    d={zug([p, nah[n], fern[n], fern[k]], true)}
                    fill={farbe}
                    stroke={farbe}
                    strokeWidth={1.5}
                  />
                );
              })}
              {i % 3 === 2 && (
                <path d={zug(fern, true)} fill="none" stroke={L} strokeWidth={34 / tiefen[i]} />
              )}
            </g>
          );
        })}
        <clipPath id="lissabonkacheln">
          <path d={zug(ringe.at(-1), true)} />
        </clipPath>
        <g clipPath="url(#lissabonkacheln)">
          <circle cx={ex} cy={ey} r={er + 5} fill="#fbf7e9" />
          {Array.from({ length: 49 }, (_, i) => {
            const s = er / 3;
            const [x, y] = [ex + ((i % 7) - 3) * s, ey + (Math.floor(i / 7) - 3) * s];
            return (
              <path
                key={i}
                d={`M${x} ${y - s * 0.4}L${x + s * 0.4} ${y}L${x} ${y + s * 0.4}L${x - s * 0.4} ${y}Z`}
                fill="#2f6db5"
              />
            );
          })}
        </g>
        <path
          d={zug(ringe.at(-1), true)}
          fill="none"
          stroke={L}
          strokeWidth={10}
          strokeLinejoin="round"
        />
        <Platte
          {...dort(4.6, 4.3, 0.75)}
          mass={0.95}
          dreh={-30 + t * 50}
          flach={0.55}
          lauf={t * 4}
        />
      </Flaeche>
      <R.Krone {...dort(5.6, 4.9, 0.9)} dreh={t * 80} />
      <R.Gebiss {...dort(3.9, 5.4, 0.62 * eng)} mass={1.5} dreh={30 + t * 60} />
      <R.Klorolle {...dort(3.4, 3.5, 0.8 * eng)} mass={1.7} dreh={-30 - t * 40} />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transformOrigin: `${gast.x}px ${gast.y}px`,
          transform: `rotate(${-38 + 26 * Math.sin(t * 2)}deg)`,
        }}
      >
        <F
          n={GAST}
          frei
          licht="steiningen_tag"
          x={gast.x}
          y={gast.y + 300}
          basis={600}
          pose={{
            oberarm_links: 128,
            unterarm_links: 24,
            oberarm_rechts: 112,
            unterarm_rechts: 40,
            kopf: 8,
            gesicht: { auf: 0.8, rund: 0.6, staunen: 1 },
          }}
        />
      </div>
      <R.Ente
        {...dort(1.9, 0.75, hoch ? 0.42 : 0.72)}
        mass={hoch ? 1.7 : 2.6}
        dreh={18 + 12 * Math.sin(t * 2)}
      />
      <Mumie
        t={t}
        {...dort(1.9, 2.45, hoch ? 0.42 : 1.05)}
        mass={hoch ? 1.5 : 2.2}
        dreh={-24 + 10 * Math.sin(t * 1.7)}
      />
    </Fahrt>
  );
};
