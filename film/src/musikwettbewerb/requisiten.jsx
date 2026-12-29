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

/** Butterbrot mit Biss, Mitte der Scheibe. */
export const Butterbrot = (ort) => (
  <Teil {...ort}>
    <path
      d="M-44 -18Q-46 -40 -22 -38Q0 -46 24 -38Q36 -38 40 -30Q28 -26 32 -16Q22 -10 30 0Q26 10 36 14L34 32Q0 40 -36 32Z"
      fill="#8a5426"
      {...strich}
    />
    <path
      d="M-34 -16Q-35 -30 -20 -29Q0 -36 20 -30Q20 -20 22 -14Q14 -4 20 6Q18 14 25 20L24 25Q0 31 -28 25Z"
      fill="#e7c98a"
    />
    <path d="M-28 -12Q-24 -24 -6 -22Q12 -26 13 -14Q6 0 11 14Q-6 22 -24 15Z" fill="#f4df7a" />
    <path d="M-34 14Q0 24 25 20L24 25Q0 31 -28 25Z" fill="#b98a4c" />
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

export const Sonnenbrille = (ort) => (
  <Teil {...ort}>
    <path
      d="M-50 -14L-4 -12Q0 -17 4 -12L50 -14L46 14Q26 26 8 10L4 -2Q0 -6 -4 -2L-8 10Q-26 26 -46 14Z"
      fill="#101417"
      {...strich}
      strokeWidth={3}
    />
    <path d="M-40 -6L-24 -5L-34 8ZM14 -5L30 -6L20 8Z" fill="#59636b" />
  </Teil>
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

/** Pokal mit Sickelzahns Lächeln; als Glocke mit band=true am Riemen. */
export const Pokal = ({ glocke, ...ort }) => (
  <Teil {...ort}>
    <g transform={glocke ? 'rotate(180)' : undefined}>
      {[-1, 1].map((s) => (
        <path
          key={s}
          d={`M${s * 36} -88Q${s * 78} -92 ${s * 66} -56Q${s * 56} -32 ${s * 26} -36`}
          fill="none"
          stroke={L}
          strokeWidth={15}
        />
      ))}
      {[-1, 1].map((s) => (
        <path
          key={`g${s}`}
          d={`M${s * 36} -88Q${s * 78} -92 ${s * 66} -56Q${s * 56} -32 ${s * 26} -36`}
          fill="none"
          stroke="#E9B628"
          strokeWidth={8}
        />
      ))}
      <path
        d="M-46 -106L46 -106Q46 -36 10 -22L10 -10L28 0L-28 0L-10 -10L-10 -22Q-46 -36 -46 -106Z"
        fill="#E9B628"
        {...strich}
      />
      <path d="M46 -106Q46 -36 10 -22L10 -10L28 0L4 0L2 -24Q26 -44 26 -106Z" fill="#b5861a" />
    </g>
    <g transform={glocke ? 'translate(0 62)' : 'translate(0 -72)'}>
      <path
        d="M-20 -8Q-14 -15 -8 -8M8 -8Q14 -15 20 -8"
        fill="none"
        stroke={L}
        strokeWidth={4}
        strokeLinecap="round"
      />
      <path
        d="M-22 4Q0 10 22 4Q14 24 0 24Q-14 24 -22 4Z"
        fill="#f7f4ea"
        {...strich}
        strokeWidth={3}
      />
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

export const Fussel = (ort) => (
  <Teil {...ort}>
    <path
      d="M-20 4Q-26 -14 -8 -16Q4 -26 16 -12Q28 -4 18 10Q8 22 -8 16Q-20 16 -20 4Z"
      fill="#a0a29a"
      {...strich}
      strokeWidth={3}
    />
    <path
      d="M-12 0Q-2 -12 8 -2Q12 8 0 8M-24 -8l-10 -8M20 -14l9 -9M22 8l11 6M-14 16l-7 9"
      fill="none"
      stroke="#d5d6cf"
      strokeWidth={3}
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

/** Wirtshaustisch, Mitte unten; Platte 230 über dem Boden. */
export const Tisch = (ort) => (
  <Teil {...ort}>
    {[-1, 1].map((s) => (
      <path
        key={s}
        d={`M${s * 300} -170L${s * 340} -170L${s * 352} 6L${s * 318} 6Z`}
        fill="#4b2f1b"
        {...strich}
      />
    ))}
    <path d="M-400 -212L398 -216L410 -168L-408 -164Z" fill="#6b4527" {...strich} />
    <path
      d="M-370 -190L-60 -194M20 -188L360 -192M-250 -176L120 -180"
      fill="none"
      stroke="#3b2413"
      strokeWidth={3}
      strokeLinecap="round"
    />
  </Teil>
);
