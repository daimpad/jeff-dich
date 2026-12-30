import { Teil } from '../musikwettbewerb/requisiten.jsx';
import { L, duenn, strich, ton } from '../weltstadt/strich.js';

/* Maibaum am Grund des Maars, Restmülltonne, Handy ohne Netz */

const Zug = ({ d, farbe = L, breite = 4 }) => (
  <path
    d={d}
    fill="none"
    stroke={farbe}
    strokeWidth={breite}
    strokeLinecap="round"
    strokeLinejoin="round"
  />
);

/* ---------- Maibaum ---------- */

/* Ast als Fläche, zur Spitze hin schmal: [Ansatz, Mitte, Spitze, Breite am Ansatz] */
const AESTE = [
  [[-40, 14], [-120, 60], [-250, 66], 13],
  [[60, 14], [-10, 66], [-120, 96], 15],
  [[-150, -14], [-220, -60], [-318, -72], 10],
  [[30, -12], [-20, -90], [-130, -150], 17],
  [[110, -14], [70, -100], [0, -176], 16],
  [[-90, -8], [-150, -66], [-236, -112], 12],
  [[-190, 0], [-260, 26], [-330, 30], 9],
];
const ast = ([ax, ay], [mx, my], [bx, by], w) =>
  `M${ax - w} ${ay}Q${mx - w * 0.6} ${my + w * 0.5} ${bx} ${by}Q${mx + w * 0.6} ${my - w * 0.5} ${ax + w} ${ay}Z`;
const ZWEIGE =
  'M-60 -100L-74 -140M-84 -124L-128 -118M44 -110L8 -118M34 -128L40 -164M-178 -84L-190 -120M-236 -62L-262 -92M-262 -66L-296 -46M-160 62L-196 84M-40 78L-66 104M-270 24L-296 6';
/* Verblichene Bänder, flach, am Ende eingerissen: [Fläche, Schattenfalte, Farbe] */
const BAENDER = [
  [
    'M280 -28L312 -24C296 20 260 40 234 72C214 98 190 104 170 126L160 104L134 108C158 78 188 66 206 40C226 14 262 10 280 -28Z',
    'M234 72C214 98 190 104 170 126L160 104C190 88 214 66 226 44Z',
    '#3d7a74',
  ],
  [
    'M300 -30L334 -30C318 20 344 44 326 88C318 114 330 134 344 150L318 146L302 162C286 134 290 104 298 80C308 46 286 20 300 -30Z',
    'M326 88C318 114 330 134 344 150L318 146C304 120 308 90 318 60Z',
    '#8d2f3c',
  ],
  [
    'M322 -30L354 -34C356 14 366 40 392 70C414 96 432 100 452 116L426 124L424 146C392 130 372 104 358 78C340 46 324 14 322 -30Z',
    'M392 70C414 96 432 100 452 116L426 124C400 108 380 84 370 54Z',
    '#b08a2c',
  ],
  [
    'M340 -34L372 -32C392 8 430 18 462 44C490 66 520 66 548 84L522 92L518 114C484 106 456 92 430 70C396 46 356 22 340 -34Z',
    'M462 44C490 66 520 66 548 84L522 92C490 84 464 66 446 40Z',
    '#5d2f8c',
  ],
];
/** Liegt seit Jahrzehnten im Wasser: kahle Krone nach links, Kranz mit Bändern, Schild. Stamm von 0 bis 1150 */
export const Maibaum = (ort) => (
  <Teil {...ort}>
    <path
      d="M-120 40C120 60 700 46 1160 34C1190 52 1120 74 900 76C500 88 60 92 -120 40Z"
      fill="#1c160f"
    />
    {AESTE.map(([an, m, sp, w]) => (
      <path key={sp[0]} d={ast(an, m, sp, w)} fill="#6f5a3c" {...strich} strokeWidth={4} />
    ))}
    <Zug d={ZWEIGE} breite={6} />
    {/* Stamm, zur Krone hin dünner */}
    <path
      d="M-420 -4C-200 -18 0 -22 200 -28C500 -36 900 -38 1140 -34C1160 -20 1160 22 1142 36C800 38 300 32 0 20C-180 14 -300 8 -420 -4Z"
      fill="#a88c5f"
      {...strich}
    />
    <path
      d="M-300 4C-100 6 300 12 1148 10C1150 22 1148 30 1142 36C800 38 300 32 0 20C-140 15 -220 11 -300 4Z"
      fill="#6f5a3c"
    />
    <Zug
      d="M60 -10C120 -14 170 -12 220 -14M470 -18C540 -22 570 -20 600 -20M900 -16C960 -20 1020 -18 1080 -18M940 -2C980 -4 1000 -3 1030 -4"
      farbe="#7d6643"
      breite={4}
    />
    <path
      d="M1140 -34C1168 -30 1172 30 1142 36C1118 26 1118 -26 1140 -34Z"
      fill="#c9b083"
      {...duenn}
    />
    <Zug d="M1143 -14C1152 -8 1152 10 1143 16" farbe="#7d6643" breite={3} />
    {/* Algen */}
    <path
      d="M690 -36C720 -44 800 -42 842 -36C838 -10 826 -12 820 6C808 -10 796 -14 784 16C772 -12 748 -8 738 2C722 -14 700 -12 690 -36Z"
      fill="#3f5a35"
      {...duenn}
    />
    {/* Kranz aus Tannengrün, vorn über den Stamm */}
    <path
      d="M326 -136L338 -120L360 -132L362 -112L386 -110L378 -92L402 -80L388 -62L410 -44L392 -28L412 -4L392 8L406 32L386 42L392 66L370 70L370 92L350 90L342 110L326 98L306 112L300 92L280 92L282 72L260 64L270 46L250 32L264 14L246 -4L262 -22L248 -44L266 -56L256 -80L276 -86L276 -110L298 -108L304 -130L318 -120Z"
      fill="#35502f"
      {...strich}
    />
    <path
      d="M328 -78C346 -76 356 -50 357 -32L298 -30C300 -54 310 -78 328 -78ZM300 24L356 26C352 44 342 58 328 58C314 58 304 44 300 24Z"
      fill="#463a28"
      {...duenn}
    />
    <Zug
      d="M276 -70l12 -10M270 -30l14 -6M268 10l14 -2M282 52l12 -6M306 -102l12 -4M352 -100l8 10M376 -66l4 12M380 -20l2 14M374 30l-2 14M350 72l-10 8"
      farbe="#6d8a4e"
      breite={5}
    />
    {BAENDER.map(([d, falte, farbe]) => (
      <g key={farbe}>
        <path d={d} fill={farbe} {...strich} strokeWidth={4} />
        <path d={falte} fill={ton(farbe, L, 0.4)} />
      </g>
    ))}
    <path
      d="M276 -40C300 -50 350 -52 380 -42L376 -20C346 -28 304 -28 280 -18Z"
      fill="#8d2f3c"
      {...duenn}
    />
    {/* Schild */}
    <g transform="rotate(-5 560 -40)">
      <path d="M432 -128L700 -136L706 -6L690 -2L684 6L436 8Z" fill="#cbb78a" {...strich} />
      <path d="M434 -18L704 -26L706 -6L690 -2L684 6L436 8Z" fill="#8f7a52" />
      <path d="M432 -128L700 -136L706 -6L690 -2L684 6L436 8Z" fill="none" {...strich} />
      <g fontFamily="Alata" textAnchor="middle" fill="#2a2118">
        <text x={568} y={-78} fontSize={50}>
          Mehren
        </text>
        <text x={568} y={-32} fontSize={38}>
          Mai 1984
        </text>
      </g>
      <circle cx={452} cy={-110} r={6} fill="#3b2f20" />
      <circle cx={684} cy={-116} r={6} fill="#3b2f20" />
    </g>
  </Teil>
);

/* ---------- Restmülltonne ---------- */

const TONNE = { hell: '#5a666a', mittel: '#434d51', dunkel: '#2a3235' };
/** Standlinie auf y, etwa 250 hoch. offen: Deckel einen Spalt weit auf; aufkleber: Abholtag */
export const Tonne = ({ offen = 0, aufkleber, ...ort }) => (
  <Teil {...ort}>
    <path d="M-86 -4C-20 -14 90 -14 168 2C130 18 -40 20 -86 -4Z" fill="#1f2426" />
    <path d="M62 -44C84 -46 92 -30 90 -14C88 2 66 4 60 -8Z" fill="#171c1e" {...duenn} />
    <path d="M-72 -206L70 -210L60 -6Q0 2 -58 -4Z" fill={TONNE.mittel} {...strich} />
    <path d="M70 -210L98 -196L84 -22L60 -6Z" fill={TONNE.dunkel} {...strich} />
    <path d="M-60 -196L-40 -197L-34 -14L-48 -14Z" fill={TONNE.hell} />
    <Zug d="M-58 -170C-20 -166 30 -168 66 -172" farbe={TONNE.dunkel} breite={5} />
    {aufkleber && (
      <>
        <path d="M-32 -146L50 -150L49 -74L-28 -70Z" fill="#e6ddc4" {...duenn} />
        <g fontFamily="Alata" textAnchor="middle" fill="#1b2420" transform="rotate(-2 10 -110)">
          <text x={10} y={-116} fontSize={16}>
            Restmüll
          </text>
          <text x={10} y={-90} fontSize={16}>
            {aufkleber}
          </text>
        </g>
      </>
    )}
    <g transform={`translate(0 ${-offen * 0.6}) rotate(${-offen} 98 -206)`}>
      <path
        d="M-84 -212L78 -217L106 -200L104 -190L78 -202L-84 -196Z"
        fill={TONNE.dunkel}
        {...strich}
      />
      <path
        d="M-84 -212C-76 -238 -50 -246 -10 -247C40 -248 84 -238 106 -200L78 -217Z"
        fill={TONNE.hell}
        {...strich}
      />
      <Zug
        d="M-54 -228C-30 -236 0 -237 30 -235"
        farbe={ton(TONNE.hell, '#ffffff', 0.3)}
        breite={5}
      />
    </g>
  </Teil>
);

/* ---------- Handy ---------- */

/** Handy in der Hand des Gitarristen, die Mitte des Bildschirms auf x/y */
export const HandyInHand = ({ haut = '#7b3fa6', ...ort }) => {
  const schatten = ton(haut, L, 0.35);
  return (
    <Teil {...ort}>
      <path
        d="M-40 150C40 120 200 120 232 190C262 270 250 420 300 640H-90C-70 460 -110 300 -40 150Z"
        fill={schatten}
        {...strich}
      />
      <path
        d="M-150 -262Q0 -274 148 -264Q168 -262 168 -240L172 236Q172 260 150 262Q0 272 -148 262Q-168 260 -168 238L-172 -238Q-170 -260 -150 -262Z"
        fill="#1d2224"
        {...strich}
        strokeWidth={7}
      />
      <path d="M-146 -226L146 -228L149 222L-146 220Z" fill="#0f4a46" {...duenn} />
      {/* Empfang: nur leere Balken */}
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d={`M${-84 + i * 46} ${-26 - i * 30}l30 -1l1 ${56 + i * 30}l-31 1Z`}
          fill="#0a302e"
          stroke="#8fbcc0"
          strokeWidth={5}
          strokeLinejoin="round"
        />
      ))}
      <Zug d="M-100 44L104 -132" farbe="#E42441" breite={13} />
      <text x={6} y={118} textAnchor="middle" fontFamily="Alata" fontSize={50} fill="#f2ead2">
        Kein Netz
      </text>
      {/* Finger um den rechten Rand, Daumen links davor */}
      {[-40, 32, 104, 172].map((y, i) => (
        <g key={y}>
          <path
            d={`M216 ${y - 24}C180 ${y - 36} 134 ${y - 30} 126 ${y - 6}C122 ${y + 18} 142 ${y + 32} 172 ${y + 30}C200 ${y + 32} 220 ${y + 34} 226 ${y + 28}Z`}
            fill={i % 2 ? ton(haut, L, 0.1) : haut}
            {...strich}
          />
          <path
            d={`M128 ${y - 4}C134 ${y - 18} 150 ${y - 20} 156 ${y - 14}C156 ${y + 4} 148 ${y + 14} 134 ${y + 12}Z`}
            fill={ton(haut, '#ffffff', 0.35)}
            {...duenn}
          />
        </g>
      ))}
      <path
        d="M210 -66C246 -60 262 0 262 90C264 200 290 300 340 640H190C210 420 214 300 212 200Z"
        fill={haut}
        {...strich}
      />
      <path
        d="M-100 640C-150 480 -212 380 -214 270C-214 210 -200 160 -170 122C-150 96 -112 104 -108 134C-104 164 -126 190 -132 220C-132 260 -100 262 -60 264C0 270 40 420 40 640Z"
        fill={haut}
        {...strich}
      />
      <path
        d="M-168 130C-154 108 -124 110 -118 132C-120 150 -128 160 -138 168C-152 164 -166 150 -168 130Z"
        fill={ton(haut, '#ffffff', 0.35)}
        {...duenn}
      />
    </Teil>
  );
};

/** Rückseite in der Faust des Gitarristen, seine Finger liegen vorn um das untere Ende */
export const HandyRuecken = (
  <g>
    <g transform="translate(2 -58) rotate(6)">
      <path
        d="M-42 -76Q0 -82 42 -75Q50 -74 50 -64L52 58Q0 66 -50 60L-50 -66Q-50 -75 -42 -76Z"
        fill="#2a3235"
        {...strich}
        strokeWidth={7}
      />
      <path d="M30 -75L42 -75Q50 -74 50 -64L52 58L34 61Z" fill="#171c1e" />
      <path d="M-38 -64L-8 -66L-7 -34L-38 -32Z" fill="#434d51" {...duenn} />
      <circle cx={-23} cy={-49} r={8} fill="#8fbcc0" {...duenn} />
      <path d="M-26 6L16 -2L20 26L-22 34Z" fill="#E9B628" {...duenn} />
    </g>
    {[-22, 4, 30].map((y, i) => (
      <path
        key={y}
        d={`M58 ${y - 12}C30 ${y - 18} -20 ${y - 17} -38 ${y - 10}C-52 ${y - 4} -50 ${y + 12} -36 ${y + 14}C-10 ${y + 17} 30 ${y + 16} 58 ${y + 14}Z`}
        fill={i === 2 ? '#7b429e' : '#8b4fb3'}
        {...strich}
        strokeWidth={6}
      />
    ))}
  </g>
);
