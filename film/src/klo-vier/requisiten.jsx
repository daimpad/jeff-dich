import { Teil } from '../musikwettbewerb/requisiten.jsx';

/* Requisiten der Geschichte „Klo vier ist Lissabon“, gezeichnet um ihren Griff oder ihren Standpunkt */

const L = '#0b1113';
const strich = { stroke: L, strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' };

/** Klemmbrett mit der Liste der Türen, 100 × 136; ruecken: von hinten */
export const Klemmbrett = ({ ruecken, ...ort }) => (
  <Teil {...ort}>
    <path d="M-52 -66L48 -70L54 66L-48 70Z" fill="#7a4d28" {...strich} />
    {!ruecken && (
      <>
        <path d="M-42 -52L40 -56L45 56L-39 60Z" fill="#f1e8cf" stroke={L} strokeWidth={2.5} />
        {[1, 2, 3, 4, 5, 6].map((n, i) => (
          <g key={n} transform={`translate(-34 ${-34 + i * 16}) rotate(-2)`}>
            <text fontFamily="Alata" fontSize={14} fill="#002808">
              {n}
            </text>
            <path
              d={`M14 -4q6 -6 12 0t12 0${i % 2 ? 't12 0' : 't12 0t10 -1'}`}
              fill="none"
              stroke="#33424a"
              strokeWidth={2.4}
            />
          </g>
        ))}
        <path
          d="M8 24l6 7l14 -16"
          fill="none"
          stroke="#E42441"
          strokeWidth={4}
          strokeLinecap="round"
        />
      </>
    )}
    <path d="M-22 -78L18 -80L20 -60L-20 -58Z" fill="#aab3b1" {...strich} />
  </Teil>
);

/** Puddingtörtchen: gefältelter Blätterteig, der Pudding als Haube mit zwei Windungen und Zipfel, gebräunt. Mitte unten. */
export const Toertchen = (ort) => (
  <Teil {...ort}>
    <path
      d="M-38 -27L-26 -1Q0 7 26 -1L38 -27Q0 -14 -38 -27Z"
      fill="#c98a3a"
      {...strich}
      strokeWidth={3}
    />
    <path d="M14 -20L10 3Q20 2 26 -1L38 -27Q28 -22 14 -20Z" fill="#9c6426" />
    <path
      d="M-29 -23L-20 1M-19 -20L-13 3M-8 -19L-5 4M3 -19L2 4M24 -21L17 2"
      stroke="#7d4d1c"
      strokeWidth={1.8}
      strokeLinecap="round"
    />
    <path
      d="M-34 -21l7 17M-23 -18l5 17M-12 -16l3 16"
      stroke="#eebf70"
      strokeWidth={1.6}
      strokeLinecap="round"
    />
    {/* Haube: breite Windung, schmale Windung, Zipfel */}
    <path
      d="M-33 -27Q-37 -39 -21 -42Q-22 -54 -6 -56Q2 -58 1 -67Q14 -61 11 -52Q23 -50 20 -41Q37 -38 33 -27Q18 -18 0 -18T-33 -27Z"
      fill="#f4cb4e"
      {...strich}
      strokeWidth={3}
    />
    <path
      d="M11 -52Q23 -50 20 -41Q37 -38 33 -27Q22 -20 8 -19Q22 -26 17 -34Q12 -39 6 -40Q15 -44 11 -52Z"
      fill="#d99a2e"
    />
    <path
      d="M-21 -42Q-6 -34 13 -39M-6 -56Q1 -52 8 -53"
      fill="none"
      stroke={L}
      strokeWidth={2}
      strokeLinecap="round"
    />
    <path
      d="M-26 -30q6 -5 12 -1q-5 5 -12 1M-3 -27q7 -4 12 0q-6 4 -12 0M-13 -47q5 -4 10 -1q-4 4 -10 1M19 -31q4 -3 8 0q-4 3 -8 0"
      fill="#7a4318"
    />
    <path
      d="M-28 -35q3 -3 7 -3M-15 -51q3 -2 6 -2"
      fill="none"
      stroke="#fff0b0"
      strokeWidth={2.4}
      strokeLinecap="round"
    />
    {/* Unterer Rand: Blätterteig in Wellen */}
    <path
      d="M-41 -28Q-36 -34 -31 -28Q-26 -20 -20 -22Q-14 -14 -7 -18Q0 -11 8 -18Q15 -13 21 -21Q28 -19 32 -28Q38 -33 41 -28Q38 -14 0 -10Q-38 -14 -41 -28Z"
      fill="#e2ab57"
      {...strich}
      strokeWidth={2.6}
    />
    <path
      d="M-30 -20q4 4 9 4M-10 -13q5 2 10 1M14 -15q6 0 10 -4"
      fill="none"
      stroke="#8a5a22"
      strokeWidth={1.7}
      strokeLinecap="round"
    />
  </Teil>
);

/** Katze kopfüber in der Schüssel, Maße der Kabine; tief schiebt sie unter die Brille */
export const Katzenpo = ({ tief = 0, t = 0 }) => (
  <g>
    <clipPath id="katzenpo">
      <path d="M-90 -420H90V-148H33A33 8.5 0 0 1 -33 -148H-90Z" />
    </clipPath>
    <g clipPath="url(#katzenpo)">
      <g
        transform={`translate(0 ${-148 + tief})`}
        stroke={L}
        strokeWidth={2.6}
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {/* Schwanz, dunkel mit heller Spitze */}
        <path
          d={`M2 -48Q-4 -84 ${14 + 5 * Math.sin(t * 9)} -100Q${34 + 8 * Math.sin(t * 9)} -112 ${30 + 10 * Math.sin(t * 9)} -128Q${40 + 10 * Math.sin(t * 9)} -136 ${43 + 10 * Math.sin(t * 9)} -122Q${46 + 8 * Math.sin(t * 9)} -102 ${26 + 5 * Math.sin(t * 9)} -88Q12 -78 15 -48Z`}
          fill="#4b4640"
        />
        {/* Hinterbeine zappeln */}
        {[-1, 1].map((s) => (
          <g
            key={s}
            transform={`translate(${s * 19} -34) rotate(${s * 24 + 13 * Math.sin(t * 16 + s)})`}
          >
            <path
              d="M-9 8Q-12 -22 -6 -40Q-8 -52 3 -53Q13 -52 9 -40Q12 -16 10 8Z"
              fill={s < 0 ? '#f3ede0' : '#d9812f'}
            />
            <path d="M-3 -47v5M3 -48v6" strokeWidth={1.8} />
          </g>
        ))}
        <path d="M-31 30Q-36 -22 -20 -42Q0 -56 21 -42Q36 -22 31 30Z" fill="#f3ede0" />
        <path d="M3 -50Q14 -48 21 -42Q36 -22 32 8Q16 6 12 -10Q2 -24 3 -50Z" fill="#d9812f" />
        <path d="M-32 6Q-33 -18 -24 -34Q-10 -26 -14 -8Q-18 4 -32 6Z" fill="#4b4640" />
        <path
          d="M-6 -30l4 4M-4 -8l3 5M-12 12l4 5M8 10l4 6M20 16l3 5"
          strokeWidth={1.6}
          fill="none"
        />
      </g>
    </g>
  </g>
);

/** Zahnbürste quer im Mund, dazu Schaum; Einheiten der Figur, sitzt am Kopf (traegt) */
export const Zahnbuerste = () => (
  <g>
    <path
      d="M6 279L74 262L76 270L8 288Z"
      fill="#E42441"
      stroke={L}
      strokeWidth={2.6}
      strokeLinejoin="round"
    />
    <path
      d="M-15 281Q-18 292 -8 293Q-4 303 6 297Q16 300 17 290Q24 283 14 279Q0 274 -15 281Z"
      fill="#f7f5ec"
      stroke={L}
      strokeWidth={2.2}
    />
    <path d="M-6 287q3 3 6 0M5 291q3 2 6 -1" fill="none" stroke="#b9c4c4" strokeWidth={1.6} />
  </g>
);

/** Dieselbe Zahnbürste im Profil (Blick nach links) */
export const ZahnbuersteSeite = () => (
  <g>
    <path
      d="M70 270L18 284L20 292L72 279Z"
      fill="#8300E9"
      stroke={L}
      strokeWidth={2.6}
      strokeLinejoin="round"
    />
    <path
      d="M66 268Q58 270 60 277Q56 285 65 286Q72 292 79 285Q88 282 84 274Q78 266 66 268Z"
      fill="#f7f5ec"
      stroke={L}
      strokeWidth={2.2}
    />
  </g>
);

/** Hochzeitstorte, dreistöckig, 210 hoch. Mitte unten. */
export const Torte = (ort) => (
  <Teil {...ort}>
    <path d="M-92 0L92 0L84 12H-84Z" fill="#aab3b1" {...strich} />
    {[
      [0, 78, 66],
      [-62, 56, 58],
      [-116, 34, 50],
    ].map(([y, b, h]) => (
      <g key={y} transform={`translate(0 ${y})`}>
        <path
          d={`M${-b} 0V${-h}Q0 ${-h - 14} ${b} ${-h}V0Q0 10 ${-b} 0Z`}
          fill="#f3ead6"
          {...strich}
        />
        <path
          d={`M${-b} ${-h}Q0 ${-h - 14} ${b} ${-h}${Array.from({ length: 4 }, () => `q${-b / 4} 26 ${-b / 2} 2`).join('')}Z`}
          fill="#d9566d"
          stroke={L}
          strokeWidth={2.5}
        />
        <path
          d={`M${b * 0.62} -4V${-h + 20}`}
          stroke="#cfc3a6"
          strokeWidth={7}
          strokeLinecap="round"
        />
      </g>
    ))}
    {[-14, 14].map((x) => (
      <g key={x}>
        <circle cx={x} cy={-178} r={12} fill="#E9B628" {...strich} strokeWidth={3} />
        <path d={`M${x} -190V-202`} stroke={L} strokeWidth={3} />
      </g>
    ))}
    <path
      d="M0 -206q-13 -16 -20 -3q-3 11 20 24q23 -13 20 -24q-7 -13 -20 3Z"
      fill="#E42441"
      {...strich}
      strokeWidth={3}
    />
  </Teil>
);

/** Tisch der Oma: schmaler Klapptisch, 250 breit, 118 hoch. Mitte unten. */
export const Stummel = ({ farbe = '#3f8a80', ...ort }) => (
  <Teil {...ort}>
    <path d="M-74 6Q0 -14 78 6Q40 20 -74 6Z" fill="#191d13" />
    <path d="M-44 0V-70H44V0Q0 14 -44 0Z" fill={farbe} {...strich} />
    <path d="M22 -66V6L42 0V-68Z" fill="#7d611c" />
    <ellipse cy={-72} rx={54} ry={17} fill={farbe} {...strich} />
    <ellipse cy={-72} rx={38} ry={10} fill="#05090b" />
  </Teil>
);

/** Strichliste des kleinen Muffs: ein krummes, angenagtes Brettchen an einem Stock, die Striche mit Kreide. */
export const Strichliste = ({ zahl = 1, ...ort }) => (
  <Teil {...ort}>
    <path d="M-8 -20L9 -22L13 34L4 44L-6 32Z" fill="#6b4424" {...strich} />
    <path
      d="M-70 -92L-52 -99L-20 -95L4 -101L38 -97L69 -103L73 -84L66 -76L74 -62L71 -34L76 -18L44 -13L38 -20L30 -11L-8 -15L-40 -8L-74 -14L-70 -36L-77 -48L-69 -58Z"
      fill="#a5713c"
      {...strich}
    />
    <path
      d="M71 -34L76 -18L44 -13L38 -20L30 -11L-8 -15L-40 -8L-74 -14L-72 -25Q-30 -18 0 -26T71 -34Z"
      fill="#6b4424"
    />
    <path
      d="M-66 -78Q-40 -84 -22 -79T20 -84T67 -84M-68 -40Q-50 -44 -38 -38M36 -34Q50 -40 70 -40M46 -66Q58 -72 60 -62Q58 -54 48 -57Q42 -61 46 -66M38 -70Q58 -82 70 -66"
      fill="none"
      stroke="#5a3719"
      strokeWidth={3}
      strokeLinecap="round"
    />
    <path
      d="M-64 -88L-34 -91M8 -94L34 -91"
      stroke="#d6a264"
      strokeWidth={4}
      strokeLinecap="round"
    />
    {[
      [-60, -24],
      [60, -90],
    ].map(([x, y]) => (
      <circle key={x} cx={x} cy={y} r={5} fill="#aab3b1" {...strich} strokeWidth={3} />
    ))}
    <g fill="none" stroke="#f7f1df" strokeLinecap="round" strokeLinejoin="round">
      <path d="M-50 -54Q-38 -58 -24 -54" strokeWidth={9} />
      {Array.from({ length: zahl }, (_, i) => (
        <path
          key={i}
          d={`M${4 + i * 15} -32Q${2 + i * 15} -52 ${9 + i * 15} -74`}
          strokeWidth={9}
        />
      ))}
    </g>
  </Teil>
);

/* ---------- Unrat unter den Klos, Standpunkt unten in der Mitte ---------- */

/** Kothäufchen, 100 breit; fliege: eine kreist darüber */
export const Haufen = ({ fliege, ...ort }) => (
  <Teil {...ort}>
    <path
      d="M-50 -4Q-56 -26 -36 -30Q-42 -50 -20 -53Q-22 -70 -2 -78Q10 -84 8 -96Q24 -84 17 -68Q32 -64 27 -50Q46 -48 40 -28Q58 -24 50 -4Q0 8 -50 -4Z"
      fill="#9a6230"
      {...strich}
    />
    <path
      d="M17 -68Q32 -64 27 -50Q46 -48 40 -28Q58 -24 50 -4Q30 2 6 2Q34 -8 24 -24Q30 -38 12 -46Q18 -58 17 -68Z"
      fill="#5e3818"
    />
    <path
      d="M-36 -30Q-10 -20 18 -27M-20 -53Q-2 -45 14 -50M-2 -78Q4 -73 10 -74"
      fill="none"
      stroke={L}
      strokeWidth={3.5}
      strokeLinecap="round"
    />
    <path
      d="M-39 -14Q-40 -20 -33 -22M-26 -39Q-26 -45 -18 -46M-9 -65Q-7 -69 -2 -71"
      fill="none"
      stroke="#d69a58"
      strokeWidth={5}
      strokeLinecap="round"
    />
    {fliege && (
      <g transform="translate(38 -112) rotate(18)">
        <path
          d="M-2 -5Q-16 -24 -20 -10Q-18 -2 -2 -2ZM3 -5Q14 -26 21 -13Q20 -3 4 -2Z"
          fill="#dfe6dc"
          stroke={L}
          strokeWidth={2.5}
        />
        <ellipse rx={10} ry={7} fill={L} />
        <circle cx={9} cy={-3} r={4} fill="#E42441" stroke={L} strokeWidth={2} />
      </g>
    )}
  </Teil>
);

/** Haufen, der auf einem runden Kopf liegt: sackt der Wölbung nach und steckt im Fell. Nullpunkt = Scheitel des Kopfes. */
export const Kronhaufen = (ort) => (
  <Teil {...ort}>
    {/* Schatten im Fell */}
    <path
      d="M-140 38Q-120 76 -62 88Q-44 100 -26 92Q30 100 74 86Q128 72 146 36Q80 10 0 10T-140 38Z"
      fill="#4e5150"
    />
    <path
      d="M-136 30Q-146 4 -112 -10Q-94 -22 -92 -32Q-92 -58 -62 -66Q-60 -98 -26 -106Q-6 -120 -10 -144Q26 -128 28 -102Q58 -98 62 -70Q92 -62 94 -34Q104 -18 118 -10Q148 8 138 30Q126 54 92 60Q84 78 70 66Q36 74 4 72Q-6 98 -26 92Q-42 88 -40 68Q-108 62 -136 30Z"
      fill="#9a6230"
      {...strich}
      strokeWidth={6}
    />
    <path
      d="M28 -102Q58 -98 62 -70Q92 -62 94 -34Q104 -18 118 -10Q148 8 138 30Q126 54 92 60Q84 78 70 66Q48 71 28 72Q84 50 84 14Q74 -4 58 -10Q70 -34 38 -48Q44 -78 14 -88Q24 -94 28 -102Z"
      fill="#5e3818"
    />
    {/* Die Windungen wölben sich wie der Kopf darunter */}
    <path
      d="M-112 -10Q-50 26 24 22Q88 18 118 -10M-92 -32Q-48 -6 10 -10Q66 -14 94 -34M-62 -66Q-30 -46 8 -49Q44 -52 62 -70M-26 -106Q-6 -92 28 -102"
      fill="none"
      stroke={L}
      strokeWidth={5}
      strokeLinecap="round"
    />
    <path
      d="M-116 24Q-112 34 -98 40M-104 8Q-88 18 -70 22M-74 -40Q-70 -30 -56 -24M-46 -76Q-40 -68 -28 -64M-24 66Q-26 76 -22 80"
      fill="none"
      stroke="#d69a58"
      strokeWidth={8}
      strokeLinecap="round"
    />
    {/* Fell, das über den Rand steht */}
    <path
      d="M-150 60Q-140 36 -122 22L-118 62ZM-96 84Q-94 58 -84 44L-70 86ZM30 92Q34 66 44 54L58 90ZM104 78Q108 52 122 36L134 66ZM-4 92Q2 78 8 70L18 94Z"
      fill="#a3a7a5"
    />
    <path
      d="M-142 60Q-136 40 -122 22M-130 64Q-126 44 -114 32M-92 84Q-92 62 -84 44M-80 86Q-80 66 -70 52M34 92Q36 70 44 54M48 92Q50 74 60 62M108 76Q110 54 122 36M122 70Q126 52 138 42M0 94Q2 80 8 70"
      fill="none"
      stroke="#3b3f3e"
      strokeWidth={3}
      strokeLinecap="round"
    />
    <path
      d="M-136 62Q-131 42 -118 27M-86 85Q-86 64 -77 48M41 92Q43 72 52 58M115 73Q118 53 130 39"
      fill="none"
      stroke="#d5d9d6"
      strokeWidth={3}
      strokeLinecap="round"
    />
  </Teil>
);

/** Tasse, die gerade über die Kante geschoben wird, der Kaffee ist schon draußen */
export const Kippt = (ort) => (
  <Teil {...ort}>
    <g transform="rotate(-38)">
      <path d="M26 -40Q58 -44 56 -16Q52 10 22 4" fill="none" stroke={L} strokeWidth={15} />
      <path d="M26 -40Q58 -44 56 -16Q52 10 22 4" fill="none" stroke="#efe6cc" strokeWidth={7} />
      <path d="M-34 -56L-26 22Q0 32 26 22L34 -56Z" fill="#efe6cc" {...strich} />
      <path d="M14 -52H34L26 22Q18 27 8 28Z" fill="#b9ae90" />
      <text x={-3} y={2} fontFamily="Blaka" fontSize={32} fill="#002808" textAnchor="middle">
        JD
      </text>
      <ellipse cx={0} cy={-56} rx={34} ry={11} fill="#3b2213" {...strich} />
    </g>
    <path
      d="M-62 -30Q-40 -42 -14 -62Q-30 -34 -44 -14Q-50 12 -46 40Q-42 66 -56 72Q-72 70 -68 46Q-64 22 -74 4Q-84 -14 -62 -30Z"
      fill="#5c3a22"
      {...strich}
    />
    <path
      d="M-60 -18Q-66 0 -58 18"
      fill="none"
      stroke="#a8703c"
      strokeWidth={5}
      strokeLinecap="round"
    />
    <path
      d="M-86 58Q-98 76 -86 82Q-74 80 -86 58ZM-40 84Q-50 102 -40 108Q-28 104 -40 84Z"
      fill="#5c3a22"
      {...strich}
    />
  </Teil>
);

/** Kopfhörer mit Sprechbügel für die Katze, Nullpunkt = Scheitel */
export const Kopfhoerer = (ort) => (
  <Teil {...ort}>
    {/* Bügel: Stahlband, darunter das Polster mit Nähten */}
    <path d="M-54 50Q-54 -10 3 -12Q60 -10 58 48" fill="none" stroke={L} strokeWidth={13} />
    <path d="M-54 50Q-54 -10 3 -12Q60 -10 58 48" fill="none" stroke="#c8d2cd" strokeWidth={7} />
    <path
      d="M-40 14Q-28 -13 3 -14Q34 -13 45 13L36 18Q26 1 3 0Q-20 1 -31 19Z"
      fill="#E9B628"
      {...strich}
    />
    <path d="M22 -9Q38 -3 45 13L36 18Q31 6 18 2Z" fill="#a87a14" />
    <path
      d="M-26 -1L-20 7M-12 -10L-9 -1M3 -13V-1M18 -10L15 0M31 -1L25 7"
      stroke="#7a5510"
      strokeWidth={2.4}
      strokeLinecap="round"
    />
    {/* Gabeln und Muscheln */}
    {[
      [-57, 1],
      [61, -1],
    ].map(([x, s]) => (
      <g key={x} transform={`translate(${x} 58) scale(${s} 1)`}>
        <path d="M-2 -24V-6" stroke={L} strokeWidth={11} strokeLinecap="round" />
        <path d="M-2 -24V-6" stroke="#8f9a98" strokeWidth={5} strokeLinecap="round" />
        <path d="M3 -24Q18 -22 18 0T3 26Q-2 0 3 -24Z" fill="#2d2b35" {...strich} />
        <path
          d="M9 -17Q13 0 9 18"
          fill="none"
          stroke="#5a5766"
          strokeWidth={3}
          strokeLinecap="round"
        />
        <path d="M4 -26Q-18 -24 -19 0T4 27Q9 0 4 -26Z" fill="#E42441" {...strich} />
        <path d="M4 27Q-12 26 -17 10Q-6 16 7 10Z" fill="#931a2e" />
        <circle cx={-6} cy={-1} r={7} fill="#E9B628" stroke={L} strokeWidth={2.5} />
        <path
          d="M-13 -13Q-9 -19 -2 -20"
          fill="none"
          stroke="#ff9aa6"
          strokeWidth={3.4}
          strokeLinecap="round"
        />
      </g>
    ))}
    {/* Sprechbügel mit Schaumstoff */}
    <path
      d="M-62 82Q-60 104 -32 104"
      fill="none"
      stroke={L}
      strokeWidth={8}
      strokeLinecap="round"
    />
    <path
      d="M-62 82Q-60 104 -32 104"
      fill="none"
      stroke="#8f9a98"
      strokeWidth={3}
      strokeLinecap="round"
    />
    <path
      d="M-36 104Q-36 94 -24 94T-12 103T-24 112T-36 104Z"
      fill="#2d2b35"
      {...strich}
      strokeWidth={3}
    />
    <path
      d="M-30 100h2M-23 98h2M-26 105h2M-18 104h2"
      stroke="#77738a"
      strokeWidth={2.4}
      strokeLinecap="round"
    />
  </Teil>
);

/** Feinzeichnung über dem Gesicht der sitzenden Katze: Augen, Schnurrhaare, Fell. Nullpunkt zwischen den Augen */
export const Katzengesicht = ({ weit = 0, ...ort }) => (
  <Teil {...ort}>
    <g strokeLinecap="round" fill="none">
      <path
        d="M-44 -52l4 -11M-36 -57l5 -10M-28 -38l3 -12M-38 -30l2 -12M-18 -47l3 -10"
        stroke="#5d5964"
        strokeWidth={2}
      />
      <path
        d="M22 -56l4 -11M32 -50l5 -11M40 -34l5 -9M30 -30l4 -11M50 -22l5 -8"
        stroke="#f0a65e"
        strokeWidth={2}
      />
      <path d="M-1 -56v-12M6 -52v-11M-8 -50v-10" stroke="#b9ae9c" strokeWidth={2} />
    </g>
    {[
      [-31, 3, 1],
      [30, -5, -1],
    ].map(([x, y, s]) => (
      <g key={x} transform={`translate(${x} ${y}) scale(${s * 1.02} 1.02)`}>
        <path
          d={`M-17 ${-2 - 7 * weit}Q-2 ${-9 - 9 * weit} 16 ${1 - 3 * weit}Q11 15 -2 15Q-14 12 -17 ${-2 - 7 * weit}Z`}
          fill="#a9bd3a"
          stroke={L}
          strokeWidth={3}
          strokeLinejoin="round"
        />
        <path d="M-15 3Q-11 12 -2 13Q9 13 13 3Q0 9 -15 3Z" fill="#d5dc6a" />
        <path d={`M-1 ${-5 - 7 * weit}Q5 4 -1 14Q-7 4 -1 ${-5 - 7 * weit}Z`} fill={L} />
        <circle cx={-6} cy={1 - 4 * weit} r={2.6} fill="#fff" />
        <path
          d={`M-20 ${-3 - 7 * weit}Q-2 ${-12 - 9 * weit} 19 ${1 - 3 * weit}`}
          fill="none"
          stroke={L}
          strokeWidth={5}
          strokeLinecap="round"
        />
      </g>
    ))}
    {/* Nase, Mundwinkel, Schnurrhaarkissen */}
    <path
      d="M-13 23Q-3 19 7 21Q3 32 -2 34Q-10 31 -13 23Z"
      fill="#d98a92"
      stroke={L}
      strokeWidth={2.6}
      strokeLinejoin="round"
    />
    <path
      d="M-8 24Q-3 22 1 23"
      fill="none"
      stroke="#f6c4c8"
      strokeWidth={2.4}
      strokeLinecap="round"
    />
    <path
      d="M14 38h1M20 34h1M19 42h1M25 38h1"
      stroke="#6b6257"
      strokeWidth={3}
      strokeLinecap="round"
    />
    <path
      d="M24 34Q46 28 74 32M24 39Q48 40 76 48M22 43Q42 50 62 62M-30 32Q-50 28 -74 32M-32 38Q-52 40 -76 48"
      fill="none"
      stroke={L}
      strokeWidth={1.8}
      strokeLinecap="round"
    />
  </Teil>
);

/** Punkte einer weichen Linie durch die Stützpunkte */
const weich = (p) =>
  p.slice(1, -1).reduce((d, [x, y], i) => {
    const [nx, ny] = p[i + 2];
    const letzter = i === p.length - 3;
    return `${d}Q${x} ${y} ${letzter ? nx : (x + nx) / 2} ${letzter ? ny : (y + ny) / 2}`;
  }, `M${p[0]}`);
const FLIEGT = [
  [-4, -92],
  [10, -66],
  [-4, -38],
  [4, -8],
  [26, 16],
  [50, 22],
];
const LIEGT = [
  [-54, 40],
  [-46, 14],
  [-30, -10],
  [0, -20],
  [32, 2],
  [50, 38],
];
/**
 * Die Socke des breiden. lage 0: flattert im Fallen, 1: hängt schlaff über der Spitze, auf der sie gelandet ist.
 * wippt: Nachschwingen beider Enden, t treibt das Flattern an. Nullpunkt = Auflage.
 */
export const Socke = ({ lage = 0, wippt = 0, t = 0, ...ort }) => {
  const p = FLIEGT.map(([x, y], i) => {
    const flattert = (1 - lage) * (5 - i) * 4.2 * Math.sin(t * 9 - i * 1.1);
    const [a, b] = LIEGT[i];
    const ende = Math.abs(i - 2.6) / 2.6;
    return [x + (a - x) * lage + flattert, y + (b - y) * lage + wippt * 26 * ende * ende];
  });
  const d = weich(p);
  const [q0, q1] = p;
  const l = Math.hypot(q1[0] - q0[0], q1[1] - q0[1]);
  const [ux, uy] = [(q1[0] - q0[0]) / l, (q1[1] - q0[1]) / l];
  const quer = (s, b = 19) => {
    const [x, y] = [q0[0] + ux * s, q0[1] + uy * s];
    return `M${x - uy * b} ${y + ux * b}L${x + uy * b} ${y - ux * b}`;
  };
  const [z, y] = p.slice(-2);
  return (
    <Teil {...ort}>
      <g fill="none" strokeLinejoin="round">
        <path d={d} stroke={L} strokeWidth={47} />
        <circle cx={y[0]} cy={y[1]} r={23.5} fill={L} />
        <path d={quer(-1, 19)} stroke={L} strokeWidth={18} strokeLinecap="round" />
        <path d={d} stroke="#c9c2a8" strokeWidth={39} />
        <circle cx={y[0]} cy={y[1]} r={19.5} fill="#5f8f86" />
        <path d={d} stroke="#f4efe2" strokeWidth={29} transform="translate(-4 -4)" />
        <path
          d={`M${mischt(z, y, 0.62)}L${y}`}
          stroke="#5f8f86"
          strokeWidth={39}
          strokeLinecap="butt"
        />
        {/* Bund und Ringel */}
        <path d={quer(12)} stroke="#5f8f86" strokeWidth={7} />
        <path d={quer(25)} stroke="#5f8f86" strokeWidth={7} />
        <path d={quer(1, 18)} stroke="#fffdf4" strokeWidth={8} strokeLinecap="round" />
        {/* Falten am Knick, je schlaffer, desto tiefer */}
        <g stroke="#8f8870" strokeWidth={4} strokeLinecap="round">
          <path
            d={`M${p[2][0] - 9} ${p[2][1] - 4}q${8 + 4 * lage} ${6 + 8 * lage} ${14 + 4 * lage} ${10 + 12 * lage}`}
          />
          <path d={`M${p[3][0] - 6} ${p[3][1] - 8}q4 ${9 + 8 * lage} 2 ${16 + 10 * lage}`} />
          <path d={`M${p[3][0] + 14} ${p[3][1] - 4}q-2 ${8 + 6 * lage} -8 ${14 + 8 * lage}`} />
        </g>
        {/* Loch am großen Zeh */}
        <circle cx={y[0] + 5} cy={y[1] - 2} r={6} fill={L} />
      </g>
    </Teil>
  );
};
const mischt = ([x, y], [a, b], u) => [x + (a - x) * u, y + (b - y) * u];

/** Haltestellenschild für das gelbe Rohr, Nullpunkt oben in der Mitte */
export const Haltestelle = (ort) => (
  <Teil {...ort}>
    <path d="M-7 -60H7V20H-7Z" fill="#8f9a98" {...strich} />
    <path d="M-250 0L246 -8L254 236L-244 244Z" fill="#002808" {...strich} strokeWidth={8} />
    <circle cx={-168} cy={72} r={52} fill="#E9B628" {...strich} strokeWidth={6} />
    <text x={-168} y={100} fontFamily="Alata" fontSize={80} textAnchor="middle" fill="#002808">
      4
    </text>
    <g fontFamily="Alata" fill="#f3ead2">
      <text x={-92} y={62} fontSize={58}>
        Steiningen
      </text>
      <text x={-92} y={206} fontSize={58}>
        Lissabon
      </text>
    </g>
    <path
      d="M-60 82V142M-60 82l-15 18M-60 82l15 18M-10 146V86M-10 146l-15 -18M-10 146l15 -18"
      fill="none"
      stroke="#E9B628"
      strokeWidth={9}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <text x={26} y={126} fontFamily="Alata" fontSize={36} fill="#E9B628">
      hin un zurück
    </text>
  </Teil>
);

/** Aufgerollte Klorolle, das Papier läuft davon */
export const Klorolle = (ort) => (
  <Teil {...ort}>
    <path
      d="M-8 -6Q-50 -14 -80 0T-150 -2L-146 10Q-110 14 -78 12T-6 8Z"
      fill="#d8d2ba"
      {...strich}
    />
    <path
      d="M-116 -1l3 12M-80 0l2 12M-44 -9l2 14"
      stroke={L}
      strokeWidth={2.5}
      strokeDasharray="4 3"
    />
    <path d="M-10 -52H36Q48 -52 48 -22T36 8H-10Z" fill="#fbf7e9" {...strich} />
    <path d="M14 6H36Q48 8 48 -22Q46 -10 14 -8Z" fill="#c9c2a8" />
    <ellipse cx={-10} cy={-22} rx={17} ry={30} fill="#fbf7e9" {...strich} />
    <ellipse cx={-10} cy={-22} rx={7} ry={12} fill="#9a6b3c" stroke={L} strokeWidth={3} />
  </Teil>
);

/** Quietscheente mit Sonnenbrille */
export const Ente = (ort) => (
  <Teil {...ort}>
    <path
      d="M-52 -34Q-60 -54 -70 -56Q-66 -10 -34 0H28Q52 -8 48 -34Q46 -46 34 -50Q46 -64 40 -80Q32 -100 10 -98Q-14 -94 -14 -72Q-14 -58 -6 -50Q-30 -46 -52 -34Z"
      fill="#E9B628"
      {...strich}
    />
    <path d="M48 -34Q52 -8 28 0H-34Q-48 -5 -56 -16Q10 -4 48 -34Z" fill="#a87a14" />
    <path d="M-34 -26Q-10 -40 14 -24Q0 -6 -22 -12Z" fill="#c9971c" {...strich} strokeWidth={3} />
    <path d="M36 -78L64 -72Q62 -60 38 -62Z" fill="#E42441" {...strich} />
    <path d="M-2 -86L44 -84L42 -72Q34 -66 26 -72L23 -78L18 -73Q8 -66 2 -74Z" fill={L} />
    <path d="M8 -82l8 6" stroke="#f1e8cf" strokeWidth={3} strokeLinecap="round" />
  </Teil>
);

/** Gebiss im Wasserglas */
export const Gebiss = (ort) => (
  <Teil {...ort}>
    <path d="M-32 -78L-26 0Q0 8 26 0L32 -78Z" fill="#9cc3c4" {...strich} />
    <path d="M-30 -60Q0 -52 30 -60L26 0Q0 8 -26 0Z" fill="#5f979b" />
    <path
      d="M-22 -44Q0 -56 22 -44L19 -32Q0 -40 -19 -32Z"
      fill="#d9566d"
      stroke={L}
      strokeWidth={3}
    />
    <path
      d="M-19 -34Q0 -42 19 -34L16 -25Q0 -31 -16 -25Z"
      fill="#fbf7e9"
      stroke={L}
      strokeWidth={2.5}
    />
    <path d="M-17 -18Q0 -24 17 -18L20 -8Q0 2 -20 -8Z" fill="#d9566d" stroke={L} strokeWidth={3} />
    <path
      d="M-15 -22Q0 -28 15 -22L16 -13Q0 -17 -16 -13Z"
      fill="#fbf7e9"
      stroke={L}
      strokeWidth={2.5}
    />
    <path d="M-7 -37v9M0 -38v9M7 -37v9M-6 -25v9M1 -26v9M8 -24v9" stroke={L} strokeWidth={2} />
    <ellipse cy={-78} rx={32} ry={8} fill="#c4dcd9" {...strich} />
    <path d="M-24 -62L-21 -20" stroke="#eef6f0" strokeWidth={4} strokeLinecap="round" />
  </Teil>
);

/** Einzelner roter Gummistiefel */
export const Stiefel = (ort) => (
  <Teil {...ort}>
    <path d="M-30 -104H16L18 -42Q44 -36 56 -18V0H-30Z" fill="#E42441" {...strich} />
    <path d="M2 -98H16L18 -42Q44 -36 56 -18V-8H30Q26 -26 4 -32Z" fill="#931a2e" />
    <path d="M-34 -8H60V4H-34Z" fill="#23222A" {...strich} />
    <ellipse cx={-7} cy={-104} rx={24} ry={8} fill="#3b0e17" {...strich} />
    <path d="M-21 -88V-24" stroke="#f58a98" strokeWidth={5} strokeLinecap="round" />
  </Teil>
);

/** Krone, etwas verbeult: Wem sie gehört, weiß niemand */
export const Krone = (ort) => (
  <Teil {...ort} dreh={-9}>
    <path
      d="M-42 0L-52 -52L-26 -28L-6 -66L16 -30L44 -56L40 0Q0 10 -42 0Z"
      fill="#E9B628"
      {...strich}
    />
    <path d="M12 4L22 -34L44 -56L40 0Q28 4 12 4Z" fill="#a87a14" />
    <path d="M-43 -12Q0 -2 41 -12" fill="none" stroke={L} strokeWidth={3} />
    {[
      [-52, -54, '#E42441'],
      [-6, -69, '#8300E9'],
      [44, -58, '#E42441'],
    ].map(([x, y, f]) => (
      <circle key={x} cx={x} cy={y} r={7} fill={f} {...strich} strokeWidth={3} />
    ))}
  </Teil>
);
