import { useId } from 'react';
import { Flaeche } from '../danke-fuers-holz/helfer.jsx';

/* Requisiten der Geschichte „Musikwettbewerb“, gezeichnet um ihren Standpunkt oder ihre Mitte */

const L = '#0b1113';
const strich = { stroke: L, strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' };

export const Teil = ({ x = 0, y = 0, dreh = 0, mass = 1, children }) => (
  <Flaeche>
    <g transform={`translate(${x} ${y}) rotate(${dreh}) scale(${mass})`}>{children}</g>
  </Flaeche>
);

const PLAKATE = [
  { grund: '#E9B628', schrift: '#002808', text: 'KOM', dx: -58, streifen: ['#8300E9'] },
  { grund: '#8300E9', schrift: '#f2ead2', text: 'ALLE', dx: -40, streifen: ['#E9B628'] },
  {
    grund: '#efe6cc',
    schrift: '#E42441',
    text: 'BUN',
    dx: -70,
    streifen: ['#e4402f', '#ef8b2c', '#f0c93a', '#3f9b56', '#3563b0', '#7a3f9d'],
  },
  { grund: '#E42441', schrift: '#f2ead2', text: 'IEB', dx: -66, streifen: ['#0b1113'] },
  { grund: '#1f6f63', schrift: '#E9B628', text: 'OFF', dx: -48, streifen: ['#efe6cc'] },
];

/** Plakat, 120 × 168. Die Schrift ist absichtlich angeschnitten: Parolen bleiben nur angedeutet. */
export function Plakat({ art = 0, ...ort }) {
  const id = `plakat${useId().replace(/\W/g, '')}`;
  const p = PLAKATE[art % PLAKATE.length];
  const form = 'M-61 -83L-20 -86L58 -82L62 -10L59 84L10 81L-58 85L-62 20Z';
  return (
    <Teil {...ort}>
      <path d={form} fill={L} opacity={0.35} transform="translate(5 7)" />
      <clipPath id={id}>
        <path d={form} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={-70} y={-95} width={140} height={190} fill={p.grund} />
        <text
          x={p.dx}
          y={-2}
          fontFamily="Alata"
          fontSize={104}
          fill={p.schrift}
          transform="rotate(-7)"
        >
          {p.text}
        </text>
        {p.streifen.map((f, i) => {
          const h = 58 / p.streifen.length;
          return (
            <path
              key={f}
              d={`M-70 ${24 + i * h}L70 ${14 + i * h}V${15 + (i + 1) * h}L-70 ${25 + (i + 1) * h}Z`}
              fill={f}
            />
          );
        })}
        <path d="M-70 95L70 95L70 62L20 74L-70 70Z" fill={L} opacity={0.22} />
      </g>
      <path d={form} fill="none" {...strich} strokeWidth={4 / Math.max(1, ort.mass ?? 1)} />
    </Teil>
  );
}

/** Butterbrot: zwei Scheiben Graubrot mit Käse, Gurke und Radieschen, oben rechts abgebissen. Mitte der Scheibe. */
export const Butterbrot = (ort) => (
  <Teil {...ort}>
    <path
      d="M-50 -20Q-62 -44 -34 -48Q0 -58 36 -48Q62 -42 50 -18L50 44Q0 54 -50 46Z"
      transform="translate(9 7) rotate(5)"
      fill="#6b4020"
      {...strich}
    />
    <path
      d="M-50 -20Q-64 -46 -34 -50Q-14 -56 4 -54Q2 -40 14 -38Q16 -24 30 -26Q36 -14 51 -18L50 44Q0 54 -50 46Z"
      fill="#7d4c25"
      {...strich}
    />
    <path
      d="M-41 -22Q-52 -40 -32 -42Q-14 -47 -4 -46Q-2 -34 8 -31Q12 -17 26 -18Q32 -8 42 -9L41 36Q0 45 -41 38Z"
      fill="#dcc08a"
    />
    {/* Käsescheibe mit Löchern, eine Ecke hängt über */}
    <path
      d="M-34 -26L-6 -34L6 -22L20 -10L36 -4L32 28L4 58L-36 30Z"
      fill="#f0bd2c"
      {...strich}
      strokeWidth={3}
    />
    {[
      [-24, 18, 5],
      [16, 34, 4],
      [24, 4, 4.5],
    ].map(([x, y, r]) => (
      <circle key={x} cx={x} cy={y} r={r} fill="#b98614" />
    ))}
    {[
      [-16, -8, '#8fc45c', '#dcedb4'],
      [4, 14, '#c9304a', '#f7ece6'],
      [-14, 32, '#8fc45c', '#dcedb4'],
    ].map(([x, y, rand, innen]) => (
      <g key={y} transform={`translate(${x} ${y})`}>
        <path
          d="M-12 0Q-12 -11 0 -11Q12 -11 12 0Q11 11 0 11Q-12 11 -12 0Z"
          fill={rand}
          {...strich}
          strokeWidth={2.5}
        />
        <path d="M-8 0Q-8 -7 0 -7Q8 -7 8 0Q7 7 0 7Q-8 7 -8 0Z" fill={innen} />
      </g>
    ))}
  </Teil>
);

/** Krümel, die vom Mund fallen */
export const Kruemel = ({ x, y }) => (
  <Teil x={x} y={y}>
    {[
      [-14, 4],
      [3, 14],
      [16, 2],
      [-5, 26],
      [12, 30],
      [-18, 36],
    ].map(([a, b], i) => (
      <path
        key={i}
        d={`M${a} ${b}l5 -3l4 4l-3 5l-6 -1Z`}
        fill="#d3a45c"
        stroke={L}
        strokeWidth={1.6}
      />
    ))}
  </Teil>
);

/** Mikrofon am Ständer, Standpunkt unten, Kopf bei hoehe. */
export const Mikrostaender = ({ hoehe = 240, neige = 0, ...ort }) => (
  <Teil {...ort}>
    <path d={`M-34 0Q0 -14 34 0Z`} fill="#2a3036" {...strich} />
    <path
      d={`M0 -6L${neige} ${-hoehe + 18}`}
      fill="none"
      stroke={L}
      strokeWidth={13}
      strokeLinecap="round"
    />
    <path
      d={`M0 -6L${neige} ${-hoehe + 18}`}
      fill="none"
      stroke="#59636b"
      strokeWidth={6}
      strokeLinecap="round"
    />
    <g transform={`translate(${neige} ${-hoehe})`}>
      <path d="M-9 2L9 2L6 34L-6 34Z" fill="#2a3036" {...strich} />
      <path
        d="M-16 -10Q-17 -28 0 -29Q17 -28 16 -10Q15 6 0 6Q-15 6 -16 -10Z"
        fill="#8c979c"
        {...strich}
      />
      <path
        d="M-16 -8Q0 -3 16 -8M-9 -25Q-3 -10 -7 4M9 -25Q3 -10 7 4"
        fill="none"
        stroke={L}
        strokeWidth={2}
      />
    </g>
  </Teil>
);

/** Der Scheinwerfer als eigenes Wesen: langer Hals, müder Blick. kopf: Lage des Kopfes, blick: Drehung. */
export function Scheinwerferwesen({
  x,
  y,
  kopf = [0, -420],
  blick = 0,
  lid = 0.55,
  gaehnt = false,
  stecker,
}) {
  const [kx, ky] = kopf;
  const hals = `M0 -34C${-kx * 0.25 - 60} ${ky * 0.4} ${kx - 90} ${ky * 0.55} ${kx} ${ky}`;
  return (
    <Teil x={x} y={y}>
      {stecker && (
        <g fill="none" strokeLinecap="round">
          <path d={stecker} stroke={L} strokeWidth={13} />
          <path d={stecker} stroke="#59636b" strokeWidth={6} />
        </g>
      )}
      {[-1, 1].map((s) => (
        <path
          key={s}
          d={`M${s * 16} -46L${s * 74} -8L${s * 92} 0L${s * 52} 4L${s * 6} -24Z`}
          fill="#2f373d"
          {...strich}
        />
      ))}
      <path d="M-34 -52Q0 -66 34 -52L28 -14Q0 -4 -28 -14Z" fill="#454f56" {...strich} />
      <path d={hals} fill="none" stroke={L} strokeWidth={34} strokeLinecap="round" />
      <path d={hals} fill="none" stroke="#454f56" strokeWidth={25} strokeLinecap="round" />
      <path d={hals} fill="none" stroke="#2f373d" strokeWidth={25} strokeDasharray="5 13" />
      <g transform={`translate(${kx} ${ky}) rotate(${blick})`}>
        {/* Gehäuse, Klappen als Ohren, das Glas ist das Auge */}
        <path d="M-92 -46Q-104 0 -92 46L-14 62L-12 -62Z" fill="#2f373d" {...strich} />
        <path d="M-84 -20L-60 -24M-86 0L-60 0M-84 20L-60 24" fill="none" {...strich} />
        <path d="M-16 -66L20 -108L62 -98L22 -60Z" fill="#454f56" {...strich} />
        <path d="M-16 66L20 104L58 92L22 60Z" fill="#454f56" {...strich} />
        <path d="M-16 -68Q36 -72 40 0Q36 72 -16 68Q-30 0 -16 -68Z" fill="#59636b" {...strich} />
        <ellipse cx={10} cy={0} rx={24} ry={54} fill="#FFE9A8" {...strich} />
        <ellipse cx={16} cy={8} rx={8} ry={16} fill={L} />
        <path
          d={`M-16 0Q-16 -56 10 -56Q36 -56 35 ${-54 + lid * 62}Q10 ${-40 + lid * 62} -15 ${-54 + lid * 62}Z`}
          fill="#454f56"
          {...strich}
        />
        <path
          d="M-12 40Q10 58 32 40Q28 56 10 56Q-8 56 -12 40Z"
          fill="#37424a"
          {...strich}
          strokeWidth={3}
        />
        {gaehnt && (
          <g>
            <path d="M-14 26Q8 8 32 26Q44 84 10 90Q-26 84 -14 26Z" fill="#17100b" {...strich} />
            <path d="M-12 68Q8 50 32 66Q28 86 10 87Q-10 86 -12 68Z" fill="#E42441" />
          </g>
        )}
      </g>
    </Teil>
  );
}

/** Lichtkegel vom Punkt von zum Bodenfleck bei nach. */
export const Kegel = ({ von, nach, breite = 150, farbe = '#FFE9A8', deckung = 0.3 }) => (
  <Flaeche>
    <path
      d={`M${von[0] - 8} ${von[1]}L${von[0] + 8} ${von[1]}L${nach[0] + breite} ${nach[1]}L${nach[0] - breite} ${nach[1]}Z`}
      fill={farbe}
      opacity={deckung}
    />
    <ellipse
      cx={nach[0]}
      cy={nach[1]}
      rx={breite}
      ry={breite * 0.16}
      fill={farbe}
      opacity={deckung * 1.1}
    />
  </Flaeche>
);

/** Gitarre ohne Saiten, Mitte des Körpers. */
export const LeereGitarre = (ort) => (
  <Teil {...ort}>
    <path
      d="M-9 -58L-7 -196L-15 -204L-13 -246L13 -248L15 -204L7 -196L9 -58Z"
      fill="#5b3a22"
      {...strich}
    />
    <path
      d="M-34 -66Q-62 -52 -50 -14Q-76 6 -72 44Q-62 88 0 88Q62 88 72 44Q76 6 50 -14Q62 -52 34 -66Q0 -76 -34 -66Z"
      fill="#efe9dc"
      {...strich}
    />
    <path d="M-72 44Q-62 88 0 88Q62 88 72 44Q50 70 0 70Q-50 70 -72 44Z" fill="#c9c0ab" />
    <circle cy={-4} r={21} fill={L} />
    <path d="M-26 44L26 44L22 54L-22 54Z" fill="#5b3a22" {...strich} />
  </Teil>
);

export const Lampenschirm = (ort) => (
  <Teil {...ort}>
    <path d="M-46 -112L46 -114L98 6Q0 28 -98 8Z" fill="#E9B628" {...strich} />
    <path d="M46 -114L98 6Q60 16 34 17L22 -113Z" fill="#b5861a" />
    <path d="M-46 -112L46 -114L98 6Q0 28 -98 8Z" fill="none" {...strich} />
    {Array.from({ length: 13 }, (_, i) => -90 + i * 15).map((a) => (
      <path
        key={a}
        d={`M${a} ${19 - (a / 98) ** 2 * 11}l-2 22`}
        stroke="#E42441"
        strokeWidth={5}
        strokeLinecap="round"
      />
    ))}
    <path d="M62 14L64 92" fill="none" stroke="#f2ead2" strokeWidth={3} />
    <circle cx={64} cy={96} r={7} fill="#f2ead2" {...strich} strokeWidth={3} />
  </Teil>
);

export const Topf = (ort) => (
  <Teil {...ort}>
    <path d="M-78 -92L78 -92L58 2Q0 12 -58 2Z" fill="#a5502f" {...strich} />
    <path d="M34 -92L78 -92L58 2Q42 6 28 6Z" fill="#743420" />
    <path d="M-88 -122L88 -122L84 -88L-84 -88Z" fill="#bb6039" {...strich} />
  </Teil>
);

/** Große Blätter hinter oder vor einer Figur, Mitte unten. */
export const Blaetter = ({ winkel, laenge = 170, ...ort }) => (
  <Teil {...ort}>
    {winkel.map((w, i) => (
      <g key={w} transform={`rotate(${w}) scale(${1 - (i % 3) * 0.12})`}>
        <path
          d={`M0 0Q-44 ${-laenge * 0.5} 0 ${-laenge}Q46 ${-laenge * 0.5} 0 0Z`}
          fill={i % 2 ? '#1f6b45' : '#2f8554'}
          {...strich}
        />
        <path d={`M0 -6L0 ${-laenge * 0.86}`} fill="none" stroke="#0f4029" strokeWidth={4} />
      </g>
    ))}
  </Teil>
);

export const Hut = (ort) => (
  <Teil {...ort}>
    <path d="M-88 4Q0 -20 88 2Q70 24 0 22Q-72 24 -88 4Z" fill="#5a3b24" {...strich} />
    <path
      d="M-48 2Q-52 -60 -26 -62Q0 -50 28 -62Q52 -58 48 2Q0 14 -48 2Z"
      fill="#74502f"
      {...strich}
    />
    <path d="M-49 -14Q0 0 49 -14L48 2Q0 14 -48 2Z" fill="#E42441" {...strich} strokeWidth={3} />
  </Teil>
);

export const Schnurrbart = (ort) => (
  <Teil {...ort}>
    <path
      d="M0 -4Q-14 -14 -28 -2Q-38 6 -46 -4Q-40 18 -22 14Q-8 12 0 4Q8 12 22 14Q40 18 46 -4Q38 6 28 -2Q14 -14 0 -4Z"
      fill="#17100b"
      {...strich}
      strokeWidth={2.5}
    />
  </Teil>
);

const BRILLEN = {
  // Gemessen am neutralen Kopf von vorn, 800 Punkte auf 300 Einheiten: Bügel, Steg, zwei Gläser, zwei Glanzflächen
  schlagzeuger: [
    'M464 345L524 361L522 375L466 364Z',
    'M342 360Q354 350 366 359L366 374Q354 365 344 376Z',
    'M283 349L347 355Q351 392 338 409Q312 420 294 405Q283 380 283 349Z',
    'M360 355L470 342Q473 388 452 409Q412 425 378 409Q361 388 360 355Z',
    'M297 361L315 363L300 388Z',
    'M384 364L414 360L388 394Z',
  ],
  gitarrist: [
    'M356 350L292 350L292 365L356 372Z',
    'M460 374Q472 368 484 378L483 393Q472 383 460 390Z',
    'M349 349L466 367Q468 412 447 432Q406 441 371 421Q350 397 349 349Z',
    'M479 371L556 382Q556 418 542 437Q514 447 492 431Q479 408 479 371Z',
    'M364 362L396 367L370 400Z',
    'M492 383L512 386L496 412Z',
  ],
};
/** Sonnenbrille für `traegt` an <Figur>, im Dreiviertelblick der jeweiligen Figur */
export const Sonnenbrille = ({ figur }) => (
  <g transform="translate(-150 0) scale(0.375)">
    {BRILLEN[figur].map((d, i) => (
      <path
        key={d}
        d={d}
        fill={i < 4 ? '#101417' : '#59636b'}
        {...(i < 4 && strich)}
        strokeWidth={5}
      />
    ))}
  </g>
);

export const Jacke = ({ farbe = '#7b2434', schatten = '#54172a', ...ort }) => (
  <Teil {...ort}>
    <path
      d="M-14 -6Q0 8 14 -6L46 12L62 96L42 102L36 62L40 136L-40 138L-36 62L-44 102L-62 94L-46 12Z"
      fill={farbe}
      {...strich}
    />
    <path d="M14 -6L46 12L62 96L42 102L36 62L40 136L10 137Z" fill={schatten} />
    <path d="M0 4L2 136M-14 -6Q0 8 14 -6" fill="none" {...strich} strokeWidth={3} />
  </Teil>
);

export const Besen = (ort) => (
  <Teil {...ort}>
    <path d="M-5 -330L5 -330L6 -76L-6 -76Z" fill="#9a6b3a" {...strich} />
    <path d="M-20 -84L20 -84L42 -4L20 2L4 -2L-14 3L-42 -3Z" fill="#c79a45" {...strich} />
    <path
      d="M-10 -70L-20 -8M4 -70L4 -10M14 -70L26 -10M-24 -66L24 -66"
      fill="none"
      stroke="#7a5820"
      strokeWidth={4}
    />
  </Teil>
);

const Laecheln = () => (
  <g>
    {/* Sickelzahns Bildnis als Relief: Haartolle, geschlossene Augen, Zähne */}
    <path
      d="M-30 0Q-30 -32 0 -32Q30 -32 30 0Q28 34 0 38Q-28 34 -30 0Z"
      fill="#f3cf5c"
      {...strich}
      strokeWidth={3}
    />
    <path
      d="M-31 -6Q-36 -38 -4 -42Q30 -46 33 -8Q22 -24 4 -22Q-16 -20 -31 -6Z"
      fill="#c8951f"
      {...strich}
      strokeWidth={3}
    />
    <path d="M-20 0Q-13 -7 -6 0M6 0Q13 -7 20 0" fill="none" {...strich} strokeWidth={3.5} />
    <path
      d="M-18 13Q0 18 18 13Q12 30 0 30Q-12 30 -18 13Z"
      fill="#f7f4ea"
      {...strich}
      strokeWidth={3}
    />
  </g>
);

/** Pokal, Standfuß im Nullpunkt, mit Sickelzahns Bildnis. */
export const Pokal = (ort) => (
  <Teil {...ort}>
    <Kelch />
    <g transform="translate(0 -110)">
      <Laecheln />
    </g>
  </Teil>
);

function Kelch() {
  return (
    <g>
      {[-1, 1].map((s) =>
        [
          [L, 20],
          ['#E9B628', 11],
        ].map(([farbe, breite]) => (
          <path
            key={s + farbe}
            d={`M${s * 50} -152Q${s * 104} -160 ${s * 96} -118Q${s * 84} -82 ${s * 38} -80`}
            fill="none"
            stroke={farbe}
            strokeWidth={breite}
            strokeLinecap="round"
          />
        )),
      )}
      <path
        d="M-32 0L-28 -18L-10 -24L-10 -44Q-54 -58 -58 -112L-64 -176L64 -176L58 -112Q54 -58 10 -44L10 -24L28 -18L32 0Z"
        fill="#E9B628"
        {...strich}
      />
      <path
        d="M64 -176L58 -112Q54 -58 10 -44L10 -24L28 -18L32 0L10 0L0 -40Q34 -66 38 -112L40 -176Z"
        fill="#b5861a"
      />
      <path d="M-68 -186L68 -186L64 -168L-64 -168Z" fill="#f3cf5c" {...strich} />
      <path d="M-10 -34L10 -34" {...strich} />
    </g>
  );
}

/**
 * Der Pokal als Kuhglocke: kopfüber am Halsband. Nullpunkt ist die Aufhängung am Halsband, nach unten hängen
 * Lasche, Ring, Kelch und Klöppel. pendel: Ausschlag in Grad, der Klöppel schwingt weiter aus.
 */
export const Pokalglocke = ({ pendel = 0, ...ort }) => (
  <Teil {...ort}>
    <g transform={`rotate(${pendel})`}>
      {/* Klöppel hinter dem Rand */}
      <g transform={`translate(0 150) rotate(${pendel * 1.4})`}>
        <path d="M0 0L0 92" stroke={L} strokeWidth={14} />
        <path d="M0 0L0 92" stroke="#59636b" strokeWidth={7} />
        <path
          d="M-17 96Q-16 78 0 78Q17 78 17 96Q16 114 0 114Q-17 114 -17 96Z"
          fill="#59636b"
          {...strich}
        />
      </g>
      <g transform="translate(0 44) rotate(180)">
        <Kelch />
      </g>
      <g transform="translate(0 150)">
        <Laecheln />
      </g>
      {/* Der Fuß sitzt in einer Lederlasche, vernietet am Halsband */}
      <path d="M-26 -14L26 -14L36 62L-36 62Z" fill="#4b2f1b" {...strich} />
      <path d="M12 -14L26 -14L36 62L16 62Z" fill="#33200f" />
      <path
        d="M-20 -4L-27 54M20 -4L27 54"
        fill="none"
        stroke="#b08d55"
        strokeWidth={3}
        strokeDasharray="7 6"
      />
      {[8, 44].map((y) => (
        <circle key={y} cy={y} r={6.5} fill="#8c979c" {...strich} strokeWidth={3} />
      ))}
    </g>
  </Teil>
);

/** Kleisterspur: nasse, unregelmäßige Bahn an der Wand */
export const Kleister = ({ breite = 300, hoehe = 90, ...ort }) => (
  <Teil {...ort}>
    <path
      d={`M0 0Q${breite * 0.3} -14 ${breite * 0.55} 2T${breite} -4L${breite + 8} ${hoehe * 0.8}Q${breite * 0.86} ${hoehe * 0.9} ${breite * 0.84} ${hoehe * 1.35}Q${breite * 0.8} ${hoehe * 1.45} ${breite * 0.77} ${hoehe * 0.95}L${breite * 0.45} ${hoehe}Q${breite * 0.42} ${hoehe * 1.7} ${breite * 0.37} ${hoehe}L${breite * 0.16} ${hoehe * 0.94}Q${breite * 0.13} ${hoehe * 1.3} ${breite * 0.09} ${hoehe * 0.92}L-6 ${hoehe * 0.86}Z`}
      fill="#dfe6b4"
      opacity={0.62}
      stroke={L}
      strokeWidth={3}
      strokeOpacity={0.5}
    />
    <path
      d={`M${breite * 0.08} ${hoehe * 0.2}L${breite * 0.5} ${hoehe * 0.24}M${breite * 0.3} ${hoehe * 0.5}L${breite * 0.9} ${hoehe * 0.46}`}
      stroke="#f7f9e2"
      strokeWidth={6}
      strokeLinecap="round"
      opacity={0.7}
    />
  </Teil>
);

/** Selbst gemaltes Herz auf Pappe */
export const Pappherz = ({ farbe = '#E42441', ...ort }) => (
  <Teil {...ort}>
    <path d="M-5 30L5 30L6 110L-6 110Z" fill="#9a6b3a" {...strich} />
    <path
      d="M0 46Q-60 8 -52 -28Q-40 -58 -2 -30Q34 -60 52 -30Q62 6 0 46Z"
      fill={farbe}
      {...strich}
    />
    <path d="M0 46Q62 6 52 -30Q46 -42 36 -44Q42 -4 0 46Z" fill={L} opacity={0.28} />
  </Teil>
);

/** Vertrag als endlose Papierbahn entlang der Punkte (glatte Kurve als Pfad). */
export const Papierbahn = ({ pfad, breite = 58 }) => (
  <Flaeche>
    <path d={pfad} fill="none" stroke={L} strokeWidth={breite + 8} strokeLinejoin="round" />
    <path d={pfad} fill="none" stroke="#efe6cc" strokeWidth={breite} strokeLinejoin="round" />
    <path
      d={pfad}
      fill="none"
      stroke="#8d8570"
      strokeWidth={breite * 0.62}
      strokeDasharray="3 13"
    />
    <path d={pfad} fill="none" stroke="#efe6cc" strokeWidth={breite * 0.1} />
  </Flaeche>
);

export const Papierrolle = (ort) => (
  <Teil {...ort}>
    <path d="M-34 -26L30 -30Q48 0 30 30L-34 26Z" fill="#efe6cc" {...strich} />
    <ellipse cx={-34} cy={0} rx={15} ry={27} fill="#cfc4a2" {...strich} />
    <path d="M-34 -14Q-26 0 -34 12Q-42 2 -36 -4" fill="none" {...strich} strokeWidth={3} />
  </Teil>
);

/** Wollfussel: lose Flocke aus verfilzten Fasern */
export const Fussel = (ort) => (
  <Teil {...ort}>
    <path
      d="M-24 -4Q-36 -8 -38 -20M-10 -18Q-16 -30 -8 -36M12 -17Q14 -30 26 -30M23 3Q34 0 40 8M8 17Q12 28 4 34M-18 13Q-30 18 -32 28"
      fill="none"
      stroke="#c3c5bd"
      strokeWidth={2.2}
      strokeLinecap="round"
    />
    <path
      d="M-22 6L-29 0L-22 -5Q-24 -14 -14 -14L-13 -22L-6 -17Q2 -25 9 -16L18 -20L17 -10Q26 -6 21 2L29 7L19 10Q16 19 7 15L3 23L-4 16Q-14 20 -17 11L-26 14Z"
      fill="#a0a29a"
      {...strich}
      strokeWidth={3}
    />
    <path d="M-20 6Q-4 13 18 10Q16 18 7 14L3 21L-4 15Q-14 18 -17 10Z" fill="#7d7f78" />
    <path
      d="M-17 1Q-8 -10 3 -9M-10 4Q2 -4 14 -3M-14 -6Q-6 -13 1 -14M-6 10Q6 9 13 4M9 -13Q15 -10 16 -5"
      fill="none"
      stroke="#d5d6cf"
      strokeWidth={2.4}
      strokeLinecap="round"
    />
  </Teil>
);

/** Aufgeklappter Brief mit strahlendem Bildnis; Strahlen als breite Bänder. */
export const Strahlebrief = ({ children, ...ort }) => (
  <Teil {...ort}>
    {Array.from({ length: 13 }, (_, i) => -96 + i * 16).map((w, i) => (
      <path
        key={w}
        transform={`rotate(${w})`}
        d={`M-9 -30L9 -30L${i % 2 ? 34 : 50} ${i % 2 ? -330 : -420}L${i % 2 ? -34 : -50} ${i % 2 ? -330 : -420}Z`}
        fill="#FFE9A8"
        opacity={i % 2 ? 0.16 : 0.26}
      />
    ))}
    <path d="M-70 -96L70 -100L74 64L-72 66Z" fill="#f7f1dc" {...strich} />
    <path d="M-72 66L74 64L66 108L-66 110Z" fill="#cfc4a2" {...strich} />
    <path d="M-52 40L50 38M-52 52L20 51" stroke="#8d8570" strokeWidth={5} strokeLinecap="round" />
    {children}
  </Teil>
);

export const Stecker = (ort) => (
  <Teil {...ort}>
    <path d="M-22 -14L14 -14L22 -8L22 8L14 14L-22 14Z" fill="#2f373d" {...strich} />
    <path d="M22 -7L42 -7M22 7L42 7" {...strich} strokeWidth={6} />
  </Teil>
);

/** Musiknoten, keine Zickzacklinien */
export const Noten = ({ farbe = '#E9B628', ...ort }) => (
  <Teil {...ort}>
    {[
      [0, 0, -8],
      [62, -44, 10],
      [-58, -52, 14],
    ].map(([a, b, w], i) => (
      <g key={i} transform={`translate(${a} ${b}) rotate(${w})`}>
        <ellipse cx={-6} cy={14} rx={12} ry={9} fill={farbe} {...strich} strokeWidth={3} />
        <path
          d="M5 14L5 -28Q18 -24 20 -8"
          fill="none"
          stroke={L}
          strokeWidth={9}
          strokeLinecap="round"
        />
        <path
          d="M5 14L5 -28Q18 -24 20 -8"
          fill="none"
          stroke={farbe}
          strokeWidth={4}
          strokeLinecap="round"
        />
      </g>
    ))}
  </Teil>
);

/** Blatt, das aus den Händen bis auf den Boden hängt; Nullpunkt oben in der Mitte */
export const Haengebahn = ({ breite = 96, laenge = 330, ...ort }) => {
  const b = breite / 2;
  return (
    <Teil {...ort}>
      <path
        d={`M${-b} 4L${b} -2Q${b + 5} ${laenge * 0.4} ${b - 2} ${laenge * 0.7}T${b + 8} ${laenge}Q0 ${laenge + 16} ${-b + 4} ${laenge - 4}Q${-b - 6} ${laenge * 0.6} ${-b} 4Z`}
        fill="#efe6cc"
        {...strich}
      />
      {Array.from({ length: Math.floor((laenge - 30) / 15) }, (_, i) => (
        <path
          key={i}
          d={`M${-b + 13} ${22 + i * 15}L${b - 13 - ((i * 7) % 4) * 9} ${20 + i * 15}`}
          stroke="#8d8570"
          strokeWidth={3.2}
          strokeLinecap="round"
        />
      ))}
    </Teil>
  );
};

/** Daumen, der von der Seite über den Blattrand greift; seite 1 = greift nach rechts */
export const Daumen = ({ seite = 1, farbe, ...ort }) => (
  <Teil {...ort}>
    <g transform={`scale(${seite} 1)`}>
      <path
        d="M-12 -5Q-6 -11 6 -10Q17 -11 22 -5Q26 1 19 5Q9 8 -4 8Q-15 7 -12 -5Z"
        fill={farbe}
        {...strich}
        strokeWidth={2.6}
      />
      <path
        d="M13 -7Q21 -6 20 0Q15 2 12 -1Q10 -5 13 -7Z"
        fill="#dff0c8"
        {...strich}
        strokeWidth={1.6}
      />
    </g>
  </Teil>
);

/** Becken am Ständer, Standpunkt unten */
export const Becken = ({ hoehe = 230, neige = 8, ...ort }) => (
  <Teil {...ort}>
    <path
      d={`M0 -40L-40 0M0 -40L40 0M0 0L0 ${-hoehe}`}
      fill="none"
      stroke={L}
      strokeWidth={14}
      strokeLinecap="round"
    />
    <path
      d={`M0 -40L-40 0M0 -40L40 0M0 0L0 ${-hoehe}`}
      fill="none"
      stroke="#59636b"
      strokeWidth={7}
      strokeLinecap="round"
    />
    <g transform={`translate(0 ${-hoehe}) rotate(${neige})`}>
      <path
        d="M-84 4Q-40 -8 -14 -14Q0 -24 14 -14Q40 -8 84 4Q0 18 -84 4Z"
        fill="#c79a45"
        {...strich}
      />
      <path
        d="M-60 4Q0 12 60 4M-30 -4L-12 -8"
        fill="none"
        stroke="#7a5820"
        strokeWidth={3}
        strokeLinecap="round"
      />
    </g>
  </Teil>
);

/** Trommel mit Fell oben, Standpunkt unten */
export const Standtrommel = ({ breite = 100, hoehe = 90, farbe = '#a5301f', ...ort }) => {
  const b = breite / 2;
  return (
    <Teil {...ort}>
      {[-1, 1].map((s) => (
        <path
          key={s}
          d={`M${s * b * 0.8} ${-hoehe * 0.5}L${s * b * 0.95} 0`}
          stroke={L}
          strokeWidth={11}
          strokeLinecap="round"
        />
      ))}
      <path
        d={`M${-b} ${-hoehe}L${-b + 5} -18Q0 0 ${b - 5} -18L${b} ${-hoehe}Z`}
        fill={farbe}
        {...strich}
      />
      <path
        d={`M${b * 0.4} ${-hoehe}L${b * 0.4} -9Q${b * 0.8} -12 ${b - 5} -18L${b} ${-hoehe}Z`}
        fill={L}
        opacity={0.35}
      />
      <ellipse cy={-hoehe} rx={b} ry={b * 0.24} fill="#e7dcc0" {...strich} />
      {[-0.7, 0, 0.7].map((u) => (
        <path
          key={u}
          d={`M${u * b} ${-hoehe + 16}L${u * b} ${-hoehe + 34}`}
          stroke="#8c979c"
          strokeWidth={7}
        />
      ))}
    </Teil>
  );
};

/** Sabberspur, die de breide Muff auf dem Boden hinterlässt: von x1 nach x2 auf der Standlinie y */
export const Sabberspur = ({ x1, x2, y, dicke = 9 }) => (
  <Flaeche>
    <path
      d={`M${x1} ${y}Q${(x1 + x2) / 2} ${y - dicke} ${x2} ${y - dicke * 0.6}L${x2} ${y + dicke * 0.7}Q${(x1 + x2) / 2} ${y + dicke * 1.3} ${x1} ${y}Z`}
      fill="#cfe0c4"
      opacity={0.55}
      stroke={L}
      strokeWidth={2}
      strokeOpacity={0.4}
    />
    <path
      d={`M${x1 + (x2 - x1) * 0.35} ${y - 1}L${x1 + (x2 - x1) * 0.6} ${y - 2}M${x1 + (x2 - x1) * 0.72} ${y + 2}L${x1 + (x2 - x1) * 0.9} ${y + 1}`}
      stroke="#f7f9e2"
      strokeWidth={3}
      strokeLinecap="round"
      opacity={0.7}
    />
  </Flaeche>
);

/** Aufprall: Staubwölkchen links und rechts */
export const Staub = (ort) => (
  <Teil {...ort}>
    {[-1, 1].map((s) => (
      <path
        key={s}
        transform={`scale(${s} 1)`}
        d="M40 0Q46 -22 68 -18Q82 -38 102 -22Q126 -26 126 -6Q138 4 120 8Q80 14 40 0Z"
        fill="#8f8468"
        opacity={0.75}
        {...strich}
        strokeWidth={3}
      />
    ))}
  </Teil>
);

/** Schatten am Boden unter etwas, das in der Luft ist */
export const Bodenschatten = ({ breite = 150, ...ort }) => (
  <Teil {...ort}>
    <path
      d={`M${-breite} 0Q${-breite * 0.5} -20 ${breite * 0.1} -18Q${breite * 0.8} -16 ${breite} 2Q${breite * 0.5} 20 ${-breite * 0.2} 16Q${-breite * 0.8} 14 ${-breite} 0Z`}
      fill="#080D12"
      opacity={0.5}
    />
  </Teil>
);
