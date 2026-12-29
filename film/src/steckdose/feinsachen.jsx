import { Teil } from '../musikwettbewerb/requisiten.jsx';
import { L, duenn, strich, ton } from '../weltstadt/strich.js';

/* Badekappe, Quietscheente, Abfluss, Glocke und Leuchtturm: von Hand geführte Linien, je Material drei ruhige Töne */

const Strich = ({ d, farbe = L, breite = 4 }) => (
  <path
    d={d}
    fill="none"
    stroke={farbe}
    strokeWidth={breite}
    strokeLinecap="round"
    strokeLinejoin="round"
  />
);
/** Spitz auslaufende Falte von a über die Mitte m nach b, bei a w breit */
const falte = ([ax, ay], [mx, my], [bx, by], w) =>
  `M${ax - w} ${ay}Q${mx - w * 0.5} ${my} ${bx} ${by}Q${mx + w * 0.7} ${my} ${ax + w} ${ay}Z`;

/* ---------- Badekappe ---------- */

const KAPPE = {
  form: 'M-90 4C-112 -8 -127 -38 -112 -64C-114 -92 -84 -114 -58 -108C-42 -133 4 -140 26 -119C58 -128 90 -108 92 -80C115 -62 112 -20 91 3C50 17 -46 19 -90 4Z',
  hell: '#eaa0ba',
  mittel: '#cf7396',
  dunkel: '#93486a',
};
/* Blüten folgen der Wölbung: am Rand schmaler und gedreht */
const BLUETEN = [
  [-78, -58, 0.62, 1, -28],
  [-34, -92, 0.95, 0.8, -8],
  [-22, -40, 1.05, 1, 6],
  [28, -78, 1, 0.92, 14],
  [44, -30, 0.92, 1, -10],
  [81, -62, 0.55, 0.95, 24],
];
const RUESCHE = [-104, -87, -66, -49, -27, -9, 13, 31, 52, 68, 87, 103];
/** Badekappe mit gerafftem Stoff und Rüsche, Mitte des Gummis auf x/y */
export const Duschhaube = (ort) => (
  <Teil {...ort}>
    <path d={KAPPE.form} fill={KAPPE.hell} {...strich} />
    <path
      d="M26 -119C58 -128 90 -108 92 -80C115 -62 112 -20 91 3C64 13 24 16 -10 15C30 6 58 -8 66 -34C78 -58 62 -74 58 -88C54 -104 42 -112 26 -119Z"
      fill={KAPPE.mittel}
    />
    {BLUETEN.map(([x, y, sx, sy, dreh]) => (
      <g key={x} transform={`translate(${x} ${y}) rotate(${dreh}) scale(${sx} ${sy})`}>
        <path
          d="M-2 -5C-9 -17 5 -21 5 -8C14 -17 21 -5 9 -1C20 5 11 16 3 7C2 19 -12 16 -7 5C-19 8 -20 -7 -8 -5C-9 -8 -5 -8 -2 -5Z"
          fill={x > 60 ? '#d8cda9' : '#f4ead0'}
          {...duenn}
          strokeWidth={2.4}
        />
        <path d="M-4 -1C-3 -6 5 -5 5 0C4 5 -4 5 -4 -1Z" fill="#c98f1f" />
      </g>
    ))}
    {[
      [[-72, 6], [-92, -28], [-86, -62], 5],
      [[-42, 11], [-56, -22], [-48, -58], 4],
      [[-4, 13], [-2, -20], [-10, -52], 4.5],
      [[24, 12], [22, -12], [12, -26], 3.5],
      [[62, 9], [72, -18], [62, -50], 5],
      [[84, 4], [98, -22], [94, -46], 3.5],
    ].map(([a, m, b, w]) => (
      <path key={a[0]} d={falte(a, m, b, w)} fill={KAPPE.dunkel} />
    ))}
    <Strich
      d="M-58 -108C-50 -100 -46 -92 -50 -80M26 -119C20 -112 19 -104 25 -95M92 -80C84 -84 77 -83 72 -76"
      breite={3.4}
    />
    <path d="M-98 -72C-94 -88 -82 -98 -68 -99C-80 -90 -89 -82 -91 -66Z" fill="#f8cbd8" />
    <path d="M-36 -117C-18 -127 0 -127 12 -119C-6 -120 -20 -117 -32 -109Z" fill="#f8cbd8" />
    {/* Rüsche: jeder Bogen anders breit, darüber der Gummizug */}
    {RUESCHE.slice(0, -1).map((x, i) => {
      const r = RUESCHE[i + 1];
      const t = (v) => 3 + 13 * (1 - (v / 104) ** 2);
      const tief = 15 + ((i * 7) % 6);
      const m = (x + r) / 2;
      return (
        <g key={x}>
          <path
            d={`M${x + 3} ${t(x) + 1}C${x - 5} ${t(x) + 10} ${x - 2} ${t(m) + tief} ${m} ${t(m) + tief + 1}C${r + 3} ${t(m) + tief} ${r + 4} ${t(r) + 8} ${r - 2} ${t(r) + 1}Z`}
            fill={i > 6 ? KAPPE.mittel : KAPPE.hell}
            {...duenn}
          />
          <path
            d={falte(
              [m + 2, t(m) - 2],
              [m + 3, t(m) + 6],
              [m + (i % 2 ? 3 : -1), t(m) + tief - 4],
              2.6,
            )}
            fill={KAPPE.dunkel}
          />
        </g>
      );
    })}
    <path
      d="M-103 -2C-60 14 -30 14 2 13C36 13 70 9 103 -4C106 2 104 6 99 8C66 19 32 23 0 22C-36 23 -70 19 -99 8C-104 6 -106 2 -103 -2Z"
      fill={KAPPE.dunkel}
      {...duenn}
    />
    <Strich
      d="M-84 8q8 4 15 5M-52 14q9 3 17 3M-14 17h17M24 17q8 0 15 -2M56 12q8 -1 15 -4"
      farbe={KAPPE.hell}
      breite={2.8}
    />
    {/* Es war gerade beim Baden */}
    <path
      d="M-109 26C-117 40 -114 49 -106 49C-98 48 -98 38 -109 26ZM95 30C89 42 91 50 98 50C105 48 104 40 95 30Z"
      fill="#86b3b8"
      {...duenn}
      strokeWidth={2.4}
    />
  </Teil>
);

/* ---------- Quietscheente ---------- */

const GELB = { hell: '#f6cf5c', mittel: '#e0a823', dunkel: '#a8741a' };
/** Quietscheente mit Sonnenbrille, schaut nach rechts, Standlinie auf y */
export const Ente = ({ mass = 1, ...ort }) => (
  <Teil mass={mass * 0.52} {...ort}>
    <path
      d="M-122 -80C-126 -100 -142 -112 -158 -118C-150 -134 -112 -132 -88 -108C-62 -98 -34 -104 -14 -118C-38 -136 -44 -164 -31 -188C-14 -216 28 -224 56 -208C82 -192 90 -160 74 -134C70 -126 66 -120 66 -112C98 -96 110 -64 98 -34C88 -8 62 2 30 1C-4 6 -34 5 -62 1C-104 -4 -126 -38 -122 -80Z"
      fill={GELB.mittel}
      {...strich}
      strokeWidth={8}
    />
    <path
      d="M-120 -62C-104 -34 -62 -20 -10 -21C42 -21 82 -40 103 -66C108 -28 80 2 30 1C-4 6 -34 5 -62 1C-96 -3 -119 -28 -120 -62Z"
      fill={GELB.dunkel}
    />
    <path
      d="M-12 -119C12 -104 44 -103 67 -114C64 -98 40 -87 12 -91C-2 -93 -10 -104 -12 -119Z"
      fill={GELB.dunkel}
    />
    <path
      d="M-22 -168C-18 -194 6 -208 32 -205C12 -198 -2 -186 -8 -164C-10 -156 -22 -156 -22 -168Z"
      fill={GELB.hell}
    />
    <path
      d="M70 -98C88 -86 96 -68 92 -50C84 -56 80 -76 62 -90C60 -96 64 -101 70 -98Z"
      fill={GELB.hell}
    />
    <path
      d="M-146 -120C-128 -122 -110 -114 -96 -102C-112 -104 -130 -110 -146 -120Z"
      fill={GELB.hell}
    />
    {/* Flügel mit drei Federn */}
    <path
      d="M-84 -70C-70 -98 -20 -104 14 -80C20 -74 14 -64 2 -63C6 -54 -6 -44 -18 -46C-22 -34 -42 -32 -50 -40C-68 -36 -88 -50 -84 -70Z"
      fill={GELB.mittel}
      {...strich}
      strokeWidth={6}
    />
    <path
      d="M-84 -66C-66 -54 -24 -54 2 -63C6 -54 -6 -44 -18 -46C-22 -34 -42 -32 -50 -40C-68 -36 -86 -50 -84 -66Z"
      fill={GELB.dunkel}
    />
    <Strich d="M2 -63C-10 -60 -20 -62 -30 -66M-18 -46C-30 -46 -40 -50 -48 -56" breite={5} />
    <path d="M-68 -76C-54 -90 -26 -92 -8 -84C-28 -84 -46 -80 -62 -70Z" fill={GELB.hell} />
    {/* Schopf */}
    <path
      d="M12 -211C2 -226 10 -240 20 -230C24 -246 42 -240 36 -224C46 -230 50 -218 42 -211C32 -215 22 -215 12 -211Z"
      fill={GELB.mittel}
      {...strich}
      strokeWidth={6}
    />
    {/* Schnabel */}
    <path
      d="M68 -152C86 -146 106 -148 118 -156C112 -136 88 -128 68 -136Z"
      fill="#8e2431"
      {...strich}
      strokeWidth={6}
    />
    <path
      d="M66 -172C82 -188 104 -184 116 -172C124 -168 132 -168 134 -162C124 -150 92 -146 68 -152Z"
      fill="#d4472f"
      {...strich}
      strokeWidth={6}
    />
    <path d="M78 -171C88 -178 98 -177 106 -171C96 -171 88 -169 80 -165Z" fill="#ee8a5f" />
    <Strich d="M101 -166l7 2" breite={4} />
    {/* Sonnenbrille */}
    <Strich d="M12 -182C0 -180 -14 -176 -26 -170" breite={9} />
    <path
      d="M8 -190C24 -196 42 -196 56 -190C62 -186 62 -164 50 -154C36 -146 18 -152 12 -166C8 -174 7 -182 8 -190Z"
      fill="#1a2226"
      {...strich}
      strokeWidth={6}
    />
    <path
      d="M62 -188C70 -192 80 -190 84 -185C86 -174 82 -164 74 -160C64 -164 61 -176 62 -188Z"
      fill="#1a2226"
      {...strich}
      strokeWidth={6}
    />
    <path d="M18 -182L30 -184L20 -168ZM68 -183L74 -184L69 -174Z" fill="#8fa6a8" />
    {/* Naht der Gussform, Wasserrand */}
    <Strich d="M-92 -20C-60 -10 -20 -8 14 -9" farbe="#7d5414" breite={4} />
  </Teil>
);

/* ---------- Abfluss im Maar ---------- */

const bezier = (p, t) =>
  [0, 1].map(
    (i) =>
      (1 - t) ** 3 * p[0][i] +
      3 * (1 - t) ** 2 * t * p[1][i] +
      3 * (1 - t) * t * t * p[2][i] +
      t ** 3 * p[3][i],
  );
const KETTE = Array.from({ length: 21 }, (_, i) =>
  bezier(
    [
      [100, 14],
      [170, 96],
      [232, 6],
      [356, 62],
    ],
    i / 20,
  ),
);
/** Abfluss mit Strudel, Kugelkette und Stöpsel, Mitte auf x/y */
export const Abfluss = (ort) => (
  <Teil {...ort}>
    {/* aufgeworfener Schlamm, dann das letzte Wasser */}
    <path
      d="M-268 6C-262 -40 -180 -52 -120 -72C-50 -92 66 -86 128 -70C190 -60 262 -34 266 8C250 52 176 58 110 74C40 90 -70 86 -132 70C-200 62 -262 46 -268 6Z"
      fill="#2c2318"
      {...duenn}
    />
    <path
      d="M-236 2C-222 -36 -158 -40 -104 -58C-40 -72 60 -70 112 -56C168 -48 230 -28 234 6C218 38 156 44 98 58C36 70 -62 68 -116 54C-176 48 -230 34 -236 2Z"
      fill="#1f424b"
      {...strich}
    />
    <path
      d="M-184 8C-178 -22 -112 -44 -28 -50C64 -54 156 -34 178 0C166 -10 120 -30 40 -34C-50 -38 -120 -18 -126 8C-122 30 -60 46 10 46C-80 56 -176 40 -184 8Z"
      fill="#34656e"
    />
    <path
      d="M190 14C176 38 110 52 38 54C100 44 138 28 142 8C142 -2 134 -12 122 -18C160 -12 192 -2 190 14Z"
      fill="#34656e"
    />
    <path
      d="M-206 -8C-184 -30 -128 -42 -76 -50C-120 -36 -168 -18 -180 4C-190 8 -204 2 -206 -8ZM-150 30C-122 46 -84 52 -46 54C-86 60 -140 52 -164 38C-166 30 -158 26 -150 30ZM64 -46C112 -42 150 -28 166 -10C142 -24 104 -34 62 -38ZM150 36C176 28 196 20 206 8C208 24 180 38 154 42Z"
      fill="#8fbcbd"
    />
    {/* Messingring mit Dicke, darin das Loch */}
    <path
      d="M-106 0C-104 -28 -54 -42 2 -41C60 -41 106 -26 107 2C108 14 100 24 88 30C60 44 -58 46 -90 28C-100 22 -106 12 -106 0Z"
      fill="#6d5a2c"
      {...strich}
    />
    <path
      d="M-104 -4C-100 -30 -54 -41 2 -41C60 -41 104 -28 106 -2C102 22 56 34 0 34C-56 34 -102 22 -104 -4Z"
      fill="#b08d3e"
    />
    <path
      d="M-92 -8C-82 -26 -44 -35 -6 -36C-44 -28 -70 -18 -78 0C-84 4 -92 0 -92 -8Z"
      fill="#dcc27a"
    />
    <path
      d="M-78 -2C-74 -20 -38 -28 2 -28C44 -28 78 -19 80 -1C76 16 42 24 0 24C-42 24 -76 15 -78 -2Z"
      fill="#0b1113"
      {...duenn}
    />
    {/* Sieb: vier gebogene Stege, einer ist verbogen */}
    {[
      'M-76 -3C-40 4 44 5 78 -2L78 5C44 12 -40 11 -75 4Z',
      'M-5 -28C-1 -10 -2 8 -6 24L5 24C9 8 8 -10 5 -28Z',
      'M-46 -23C-37 -8 -38 6 -47 19L-37 21C-28 7 -28 -10 -37 -25Z',
      'M37 -25C48 -16 34 -2 46 6C50 12 46 17 42 21L52 19C62 8 44 -2 56 -12C58 -18 52 -22 47 -24Z',
    ].map((d) => (
      <path key={d} d={d} fill="#94762f" {...duenn} strokeWidth={2.4} />
    ))}
    <Strich d="M-66 -1C-40 4 -24 5 -12 5M-2 -22C1 -14 1 -10 0 -4" farbe="#dcc27a" breite={3} />
    {/* Wasserzunge läuft über den Rand hinein */}
    <path
      d="M-122 14C-104 2 -84 4 -66 8C-52 10 -46 16 -50 22C-60 26 -64 16 -76 18C-92 24 -112 26 -122 14Z"
      fill="#5f979d"
      {...duenn}
    />
    <path d="M-108 13C-96 8 -84 8 -74 11C-86 12 -96 16 -108 13Z" fill="#b9d6d2" />
    {/* Kugelkette */}
    <Strich d={`M${KETTE.map((p) => p.join(' ')).join('L')}`} breite={6} />
    {KETTE.map(([x, y], i) => (
      <g key={x} transform={`translate(${x} ${y}) scale(${1 + 0.12 * Math.sin(i * 2.3)})`}>
        <path d="M-7 1C-7 -7 6 -8 7 0C7 8 -6 8 -7 1Z" fill="#a39c85" {...duenn} strokeWidth={3} />
        <path d="M-4 -1C-3 -5 1 -5 2 -3C0 -2 -2 -1 -4 -1Z" fill="#ece5cd" />
      </g>
    ))}
    {/* Stöpsel, liegt schräg im Schlamm */}
    <g transform="translate(404 78) rotate(9)">
      <path d="M-74 20C-50 38 46 42 76 18C70 4 -66 4 -74 20Z" fill="#241c13" />
      <path
        d="M-54 -16C-54 2 -48 16 -38 22C-16 31 22 31 40 21C50 14 55 0 54 -16Z"
        fill="#6f1f2b"
        {...strich}
      />
      <path d="M12 26C24 25 34 24 40 21C50 14 55 0 54 -16L34 -8C32 8 26 18 12 26Z" fill="#4a141d" />
      <path
        d="M-58 -18C-56 -34 -26 -42 2 -41C32 -41 58 -34 58 -17C54 -3 26 4 -2 3C-30 3 -56 -3 -58 -18Z"
        fill="#a83241"
        {...strich}
      />
      <path
        d="M-46 -20C-40 -30 -20 -35 -2 -35C-18 -30 -32 -25 -36 -15C-42 -12 -46 -15 -46 -20Z"
        fill="#d96a6f"
      />
      <path
        d="M-14 -17C-15 -40 16 -42 15 -18L8 -18C8 -32 -6 -31 -6 -17Z"
        fill="#a39c85"
        {...duenn}
      />
    </g>
  </Teil>
);

/* ---------- Glocke ---------- */

/** Glocke am Joch, hängt bei x/y; dreh: Ausschlag, kloeppel: eigener Ausschlag */
export const Glocke = ({ kloeppel = 0, ...ort }) => (
  <Teil {...ort}>
    {/* Krone: drei geschmiedete Bügel */}
    <path
      d="M-48 -22C-22 -30 26 -30 50 -20L46 2C20 -4 -20 -4 -46 2Z"
      fill="#3c464b"
      {...strich}
      strokeWidth={6}
    />
    {[-30, 0, 30].map((x) => (
      <path
        key={x}
        d={`M${x - 15} 46C${x - 20} 14 ${x - 12} -8 ${x} -9C${x + 13} -8 ${x + 20} 14 ${x + 14} 46L${x + 4} 46C${x + 8} 22 ${x + 5} 8 ${x} 8C${x - 6} 8 ${x - 9} 22 ${x - 5} 46Z`}
        fill="#8a6426"
        {...duenn}
        strokeWidth={4}
      />
    ))}
    {/* dunkler Innenraum hinter der Lippe */}
    <path
      d="M-214 380C-130 350 130 348 214 378C190 424 -186 428 -214 380Z"
      fill="#17100a"
      {...strich}
      strokeWidth={8}
    />
    <g transform={`translate(0 120) rotate(${kloeppel})`}>
      <path
        d="M-9 0L-12 200C-14 250 -12 280 -15 306H15C12 280 13 250 12 200L9 0Z"
        fill="#3c464b"
        {...strich}
      />
      <path
        d="M-42 332C-40 304 -18 296 2 297C26 297 42 308 41 334C39 354 26 364 13 366L10 388C4 394 -6 394 -11 388L-14 366C-30 362 -42 350 -42 332Z"
        fill="#59666d"
        {...strich}
        strokeWidth={6}
      />
      <path
        d="M14 299C32 304 42 316 41 334C39 354 26 364 13 366L10 388C6 391 2 392 -1 392C8 366 24 336 14 299Z"
        fill="#333d42"
      />
      <path
        d="M-30 326C-28 314 -18 308 -8 308C-16 316 -20 326 -22 338C-28 338 -31 334 -30 326Z"
        fill="#8f9da2"
      />
    </g>
    <path
      d="M-64 44C-36 24 38 24 66 45C98 70 106 118 112 176C120 262 152 330 212 366C224 376 222 392 208 396C150 372 -148 374 -206 398C-222 392 -224 376 -212 368C-154 330 -122 262 -112 176C-106 118 -98 70 -64 44Z"
      fill="#b8862f"
      {...strich}
      strokeWidth={8}
    />
    <path
      d="M40 30C50 32 60 38 66 45C98 70 106 118 112 176C120 262 152 330 212 366C224 376 222 392 208 396C178 386 134 381 92 380C104 352 74 306 62 250C52 200 62 130 56 84C54 60 48 42 40 30Z"
      fill="#7c561f"
    />
    <path
      d="M-62 66C-86 92 -92 130 -96 172C-86 168 -80 166 -74 165C-74 128 -68 96 -50 68C-50 58 -56 58 -62 66Z"
      fill="#e3bd5b"
    />
    <path
      d="M-104 256C-116 296 -136 326 -164 350C-150 350 -136 346 -126 344C-104 320 -90 290 -84 254Z"
      fill="#e3bd5b"
    />
    {/* Zierband mit Blattranke, von Hand gegossen */}
    <path
      d="M-114 186C-50 204 52 204 114 184C115 198 117 212 120 226C54 246 -54 246 -120 228C-117 214 -115 200 -114 186Z"
      fill="#94691f"
      {...duenn}
      strokeWidth={4}
    />
    {[-92, -58, -22, 14, 50, 84].map((x, i) => (
      <path
        key={x}
        d="M-13 5C-10 -9 4 -13 14 -6C10 7 -2 12 -13 5Z"
        transform={`translate(${x} ${217 - (x / 114) ** 2 * 10}) rotate(${i % 2 ? 24 : -22}) scale(${1 - Math.abs(x) / 420})`}
        fill={x > 40 ? '#a8792a' : '#dcb452'}
        {...duenn}
      />
    ))}
    <Strich d="M-186 352C-90 326 96 326 184 350M-86 76C-40 90 44 90 86 74" breite={5} />
    {/* Grünspan und ein alter Sprung */}
    <path
      d="M-34 262C-14 254 4 262 2 276C14 284 6 300 -8 296C-20 304 -38 294 -34 282C-44 276 -42 266 -34 262ZM66 104C76 98 88 108 86 122C92 134 82 142 74 134C64 128 60 112 66 104Z"
      fill="#5f8a6d"
    />
    <Strich d="M-34 378L-26 358L-36 344L-24 326L-30 316" breite={4.5} />
  </Teil>
);

/* ---------- Leuchtturm ---------- */

const ROT = '#b8303f';
/** Kleiner, etwas schiefer Leuchtturm fürs Watt, Fuß auf x/y */
export const Leuchtturm = (ort) => (
  <Teil {...ort}>
    <path
      d="M-74 6C-78 -12 -58 -22 -44 -16C-36 -30 -14 -26 -10 -18C6 -28 28 -28 34 -16C52 -24 74 -12 72 6C40 16 -40 16 -74 6Z"
      fill="#4c5653"
      {...strich}
    />
    <path d="M34 -16C52 -24 74 -12 72 6C54 12 34 13 14 13C30 6 38 -4 34 -16Z" fill="#2f3836" />
    <path
      d="M-48 -12C-42 -90 -30 -180 -25 -262L37 -264C36 -180 42 -92 52 -12C22 -2 -20 -2 -48 -12Z"
      fill="#e6ddc4"
      {...strich}
    />
    <path
      d="M-43 -66C-14 -56 24 -58 47 -70L42 -128C18 -116 -12 -115 -37 -122ZM-32 -178C-12 -170 18 -172 38 -182L37 -234C16 -226 -8 -225 -28 -230Z"
      fill={ROT}
      {...duenn}
    />
    <path
      d="M18 -262L37 -264C36 -180 42 -92 52 -12C44 -8 34 -6 24 -5C28 -92 22 -178 18 -262Z"
      fill="#a39b82"
    />
    <path
      d="M23 -60C32 -62 40 -66 47 -70L42 -128C36 -124 30 -121 23 -119ZM20 -173C27 -175 33 -178 38 -182L37 -234C31 -231 25 -229 19 -228Z"
      fill={ton(ROT, L, 0.42)}
    />
    <path d="M-20 -8C-21 -32 -14 -44 -4 -45C8 -44 13 -32 12 -6Z" fill="#33251a" {...duenn} />
    <path
      d="M-10 -146C-11 -160 4 -162 5 -148L5 -136L-9 -135ZM-6 -206C-6 -217 6 -218 7 -208L7 -198L-5 -197Z"
      fill="#E9B628"
      {...duenn}
    />
    {/* abgeplatzte Farbe, Tang und Seepocken vom letzten Hochwasser */}
    <path
      d="M-34 -98C-28 -106 -18 -102 -19 -94C-10 -92 -12 -80 -21 -82C-28 -76 -38 -84 -36 -90ZM-20 -214C-14 -220 -6 -216 -8 -209C-4 -202 -14 -198 -18 -203Z"
      fill="#d5cbad"
      {...duenn}
      strokeWidth={2.2}
    />
    <path
      d="M-36 -150C-30 -153 -25 -152 -21 -150M0 -88C5 -90 10 -89 14 -87M-26 -28C-31 -30 -35 -29 -39 -27M-6 -184C-1 -186 5 -186 10 -184"
      fill="none"
      stroke="#8c8369"
      strokeWidth={3}
      strokeLinecap="round"
    />
    <path
      d="M-52 -8C-54 -22 -44 -24 -44 -34C-38 -28 -40 -18 -34 -14C-30 -24 -26 -22 -26 -10C-34 -2 -46 -2 -52 -8Z"
      fill="#3f6a3e"
      {...duenn}
      strokeWidth={2.4}
    />
    {/* Umgang mit Geländer */}
    <path
      d="M-42 -262C-16 -254 28 -255 54 -266L48 -282C24 -276 -14 -275 -36 -278Z"
      fill="#2f373d"
      {...strich}
    />
    <path
      d="M-22 -280L-17 -328C-4 -334 20 -334 32 -330L35 -282C16 -277 -6 -277 -22 -280Z"
      fill="#E9B628"
      {...strich}
    />
    <path
      d="M12 -278L14 -332C22 -332 28 -331 32 -330L35 -282C28 -280 20 -279 12 -278Z"
      fill="#b8832a"
    />
    <Strich d="M-4 -278L-2 -331M16 -279L16 -332" breite={4} />
    <Strich
      d="M-44 -302C-20 -296 34 -297 56 -306M-42 -302L-38 -278M-24 -298L-22 -276M10 -297L10 -275M34 -300L34 -278M55 -306L49 -281"
      breite={4}
    />
    <path
      d="M-34 -326C-24 -350 -6 -364 8 -384C16 -362 38 -352 48 -330C20 -322 -14 -321 -34 -326Z"
      fill="#8e2431"
      {...strich}
    />
    <path
      d="M8 -384C16 -362 38 -352 48 -330C36 -327 26 -325 16 -324C24 -340 14 -362 8 -384Z"
      fill="#581722"
    />
    <path d="M1 -388C2 -398 14 -398 15 -388C14 -380 2 -380 1 -388Z" fill="#c9992a" {...duenn} />
  </Teil>
);
