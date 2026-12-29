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

/** Puddingtörtchen in Blätterteig, oben dunkel gebacken. Mitte unten. */
export const Toertchen = (ort) => (
  <Teil {...ort}>
    <path d="M-34 -28L-24 0Q0 7 24 0L34 -28Z" fill="#c98a3a" {...strich} />
    <path
      d="M-20 -22L-15 0M0 -20V3M20 -22L15 0"
      stroke="#8a5a22"
      strokeWidth={3}
      strokeLinecap="round"
    />
    <path
      d="M-38 -28Q-32 -42 0 -43Q32 -42 38 -28Q30 -16 0 -15Q-30 -16 -38 -28Z"
      fill="#dda24a"
      {...strich}
    />
    <path d="M-28 -29Q-22 -37 0 -37Q22 -37 28 -29Q20 -21 0 -21Q-20 -21 -28 -29Z" fill="#f4cb4e" />
    <path
      d="M-16 -31q7 -5 14 -1q-5 5 -14 1M6 -26q6 -5 14 -2q-5 5 -14 2M8 -34q4 -2 8 0"
      fill="#7a4318"
    />
  </Teil>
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
    <path d="M-74 6Q0 -14 78 6Q40 20 -74 6Z" fill="#05090c" opacity={0.5} />
    <path d="M-44 0V-70H44V0Q0 14 -44 0Z" fill={farbe} {...strich} />
    <path d="M22 -66V6L42 0V-68Z" fill="#05090c" opacity={0.28} />
    <ellipse cy={-72} rx={54} ry={17} fill={farbe} {...strich} />
    <ellipse cy={-72} rx={38} ry={10} fill="#05090b" />
  </Teil>
);

/** Strichliste des kleinen Muffs auf einem Holzbrett; zahl der Striche, plus: Zeichen davor */
export const Strichliste = ({ zeichen = '−', zahl = 1, ...ort }) => (
  <Teil {...ort}>
    <path d="M-60 -78L56 -84L64 -6L-54 0Z" fill="#8a6238" {...strich} />
    <path d="M-50 -58L50 -63M-48 -20L58 -24" stroke="#5f4023" strokeWidth={3} />
    <text x={-46} y={-22} fontFamily="Alata" fontSize={52} fill="#f1e8cf">
      {zeichen}
    </text>
    {Array.from({ length: zahl }, (_, i) => (
      <path
        key={i}
        d={`M${-6 + i * 13} -24l3 -36`}
        stroke="#f1e8cf"
        strokeWidth={6}
        strokeLinecap="round"
      />
    ))}
  </Teil>
);
