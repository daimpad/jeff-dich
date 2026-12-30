import { useLage } from '../weltstadt/lage.jsx';
import { Teil } from '../musikwettbewerb/requisiten.jsx';
import { Striche } from '../der-reifen/requisiten.jsx';
import { Rau } from '../weltstadt/requisiten.jsx';
import { L, duenn, strich } from '../weltstadt/strich.js';

/* Dinge der Geschichte „Lost in Translation“, gezeichnet um ihren Standpunkt unten in der Mitte, wenn nichts anderes dasteht */

const fein = { ...duenn, strokeWidth: 2.4 };

/* ---------- Die Ochsen ---------- */

const FELL = {
  braun: { grund: '#8f5a31', tief: '#5f3820', hell: '#b67c48', schopf: '#3c2418' },
  hell: { grund: '#cdb285', tief: '#94794f', hell: '#e6d3a8', schopf: '#7a4a24' },
};
const Bein = ({ x, y = 0, f, hinten }) => (
  <g transform={`translate(${x} ${y})`}>
    <path
      d="M-15 -62Q-17 -30 -14 -13L15 -13Q17 -34 15 -62Z"
      fill={hinten ? f.tief : f.grund}
      {...strich}
      strokeWidth={4}
    />
    {!hinten && <path d="M4 -58Q8 -34 5 -15L14 -15Q16 -36 14 -60Z" fill={f.tief} />}
    <path d="M-16 -14L16 -14L19 0L-19 1Z" fill="#2b2320" {...strich} strokeWidth={4} />
    <path d="M0 -13L1 0" {...fein} />
  </g>
);
const Ohr = ({ s, f }) => (
  <g transform={`translate(${-34 + s * 56} -168) scale(${s} 1) rotate(14)`}>
    <path
      d="M0 -12Q30 -26 52 -8Q44 14 16 14Q2 12 0 -12Z"
      fill={f.grund}
      {...strich}
      strokeWidth={4}
    />
    <path d="M10 -5Q28 -14 42 -5Q34 6 16 6Z" fill="#c98d7c" />
  </g>
);
const Horn = ({ s }) => (
  <g transform={`translate(${-34 + s * 36} -205) scale(${s} 1)`}>
    <path
      d="M-10 6Q12 4 20 -8Q28 -20 24 -34Q40 -18 32 4Q22 24 -4 22Z"
      fill="#e8dcb6"
      {...strich}
      strokeWidth={4}
    />
    <path d="M2 18Q22 16 29 2Q32 -8 30 -16Q38 -4 30 8Q20 22 0 21Z" fill="#a8956a" />
  </g>
);
/** Auge mit eigener Blickrichtung: Die beiden Ochsen schauen gern in zwei Richtungen zugleich. */
const Glupsch = ({ x, y, r = 19, px, py, lid = 0, f }) => (
  <g transform={`translate(${x} ${y})`}>
    <path
      d={`M${-r} 1Q${-r + 1} ${-r - 2} 0 ${-r - 1}Q${r + 1} ${-r} ${r} 1Q${r - 1} ${r + 1} 0 ${r}Q${-r - 1} ${r} ${-r} 1Z`}
      fill="#f6f1de"
      {...strich}
      strokeWidth={4}
    />
    <circle cx={px} cy={py} r={r * 0.42} fill={L} />
    <circle cx={px - 3} cy={py - 3} r={2.4} fill="#f6f1de" />
    {lid > 0 && (
      <path
        d={`M${-r - 1} 0Q${-r} ${-r - 4} 0 ${-r - 3}Q${r + 2} ${-r - 2} ${r + 1} 0Q0 ${-r + 2 * r * lid + 5} ${-r - 1} 0Z`}
        fill={f.grund}
        {...strich}
        strokeWidth={3.4}
      />
    )}
  </g>
);
const MAUL = {
  zu: (
    <>
      <path d="M-78 -88Q-36 -72 8 -90" fill="none" {...strich} strokeWidth={4} />
      <path
        d="M-26 -82Q-28 -58 -14 -55Q-1 -56 -3 -84Z"
        fill="#d5606a"
        {...strich}
        strokeWidth={3.4}
      />
      <path d="M-15 -80L-14 -66" {...fein} />
    </>
  ),
  kaut: (
    <>
      <path d="M-76 -92Q-52 -78 -30 -86T10 -84" fill="none" {...strich} strokeWidth={4} />
      <path
        d="M-52 -84L-96 -66M-54 -83L-88 -52M-50 -84L-104 -84"
        fill="none"
        stroke={L}
        strokeWidth={9}
        strokeLinecap="round"
      />
      <path
        d="M-52 -84L-96 -66M-54 -83L-88 -52M-50 -84L-104 -84"
        fill="none"
        stroke="#d9b04a"
        strokeWidth={4.4}
        strokeLinecap="round"
      />
    </>
  ),
  auf: (
    <>
      <path
        d="M-74 -94Q-34 -106 6 -94Q14 -52 -12 -36Q-34 -26 -58 -38Q-82 -56 -74 -94Z"
        fill="#3a1216"
        {...strich}
        strokeWidth={4}
      />
      <path d="M-62 -50Q-34 -72 -4 -50Q-14 -36 -34 -34Q-52 -36 -62 -50Z" fill="#d5606a" />
      <path
        d="M-54 -97L-52 -86L-35 -87L-34 -99ZM-32 -99L-31 -86L-15 -86L-13 -97Z"
        fill="#efe6c8"
        {...fein}
      />
    </>
  ),
};
/** Kleiner Ochse, süß und bescheuert. maul: zu, kaut oder auf (blökt). fell: braun oder hell */
export const Ochse = ({
  fell = 'braun',
  maul: gezeichnet = 'zu',
  schielt = 1,
  takt = 1,
  schlag = 0,
  ...ort
}) => {
  const { film, t } = useLage();
  // Im Film kaut er wirklich und blökt auf seinem Schlag (takt in Sekunden, schlag: Versatz; takt 0: ein langer Ton)
  let maul = gezeichnet;
  if (film && maul === 'kaut') maul = t % 0.62 < 0.36 ? 'kaut' : 'zu';
  if (film && maul === 'auf' && takt) maul = (t - schlag + takt * 4) % takt < 0.42 ? 'auf' : 'zu';
  const f = FELL[fell];
  const tief = maul === 'auf' ? 16 : 0;
  return (
    <Teil {...ort}>
      <path d="M-120 4Q-30 -12 118 -2Q140 8 60 14Q-60 18 -120 4Z" fill="#12180f" />
      {/* Schwanz */}
      <path
        d="M116 -132Q150 -128 146 -88Q144 -70 150 -58"
        fill="none"
        {...strich}
        strokeWidth={13}
      />
      <path
        d="M116 -132Q150 -128 146 -88Q144 -70 150 -58"
        fill="none"
        stroke={f.grund}
        strokeWidth={6}
      />
      <path
        d="M150 -66Q168 -46 158 -22Q148 -30 144 -20Q134 -44 150 -66Z"
        fill={f.schopf}
        {...strich}
        strokeWidth={4}
      />
      <Bein x={92} y={-8} f={f} hinten />
      <Bein x={-14} y={-8} f={f} hinten />
      <path
        d="M-58 -92Q-54 -152 6 -162Q70 -172 112 -146Q136 -124 128 -84Q118 -48 62 -44Q0 -38 -36 -50Q-58 -62 -58 -92Z"
        fill={f.grund}
        {...strich}
      />
      <path
        d="M-44 -66Q20 -50 76 -62Q112 -72 126 -104Q130 -60 92 -48Q30 -38 -28 -48Q-42 -54 -44 -66Z"
        fill={f.tief}
      />
      <path d="M62 -140Q92 -150 112 -128Q112 -104 90 -100Q62 -104 62 -140Z" fill={f.hell} />
      <Striche
        farbe={f.tief}
        liste={[
          [[20, -148], [48, -152], 2.6, -0.1],
          [[30, -132], [52, -134], 2.6, -0.1],
          [[84, -84], [108, -92], 2.6, 0.1],
          [[40, -92], [64, -94], 2.6, 0.1],
        ]}
      />
      <Bein x={66} f={f} />
      <Bein x={-34} f={f} />
      {/* Kopf */}
      <g transform={`rotate(${maul === 'auf' ? -7 : 0} -34 -120)`}>
        <Ohr s={-1} f={f} />
        <Ohr s={1} f={f} />
        <Horn s={-1} />
        <Horn s={1} />
        <path
          d={`M-98 -160Q-98 -212 -34 -214Q32 -212 32 -160Q34 -132 28 -${104 - tief}Q10 -${58 - tief} -34 -${56 - tief}Q-78 -${58 - tief} -94 -${104 - tief}Q-102 -132 -98 -160Z`}
          fill={f.grund}
          {...strich}
        />
        <path
          d="M12 -200Q30 -186 29 -156Q30 -132 24 -112Q14 -122 14 -150Q18 -180 12 -200Z"
          fill={f.tief}
        />
        <path d="M-90 -168Q-88 -196 -60 -206Q-66 -188 -80 -176Z" fill={f.hell} />
        {/* Maulpartie */}
        <path
          d={`M-92 -112Q-88 -136 -34 -136Q20 -136 26 -112Q32 -${74 - tief} 4 -${54 - tief}Q-34 -${40 - tief} -72 -${54 - tief}Q-100 -${74 - tief} -92 -112Z`}
          fill="#dcb196"
          {...strich}
        />
        <path
          d={`M20 -104Q26 -${76 - tief} 2 -${59 - tief}Q-30 -${48 - tief} -58 -${56 - tief}Q-10 -${60 - tief} 4 -84Q14 -94 20 -104Z`}
          fill="#b3806a"
        />
        <path
          d="M-66 -118Q-54 -126 -48 -116Q-52 -108 -62 -109ZM-4 -118Q-16 -126 -22 -116Q-18 -108 -8 -109Z"
          fill="#5a2a22"
          {...fein}
        />
        {MAUL[maul]}
        <Glupsch x={-62} y={-160} r={22} px={-8 * schielt} py={3} f={f} />
        <Glupsch x={-10} y={-162} r={18} px={7 * schielt} py={-5} lid={0.34} f={f} />
        <path
          d="M-66 -206Q-70 -226 -48 -222Q-44 -240 -28 -226Q-14 -238 -10 -220Q8 -220 2 -204Q-6 -190 -14 -198Q-22 -180 -32 -196Q-46 -182 -50 -198Q-60 -192 -66 -206Z"
          fill={f.schopf}
          {...strich}
          strokeWidth={4}
        />
      </g>
    </Teil>
  );
};

/* ---------- Das Honigkuchenpferd ---------- */

const PFERD =
  'M-104 -4L-108 -84Q-122 -120 -98 -138Q-60 -152 -8 -146Q30 -150 44 -184Q52 -222 76 -238L80 -264L98 -244Q132 -238 148 -208Q164 -190 158 -170Q146 -154 124 -160Q110 -158 104 -140Q104 -110 88 -92L90 -4L56 -4L52 -72Q0 -62 -56 -72L-66 -4Z';
export const Ticket = ({ glanz, name = 'JEFF DICH', ...ort }) => (
  <Teil {...ort}>
    <path
      d="M-62 -30L62 -33L63 -10Q52 -6 53 2Q54 9 64 10L63 31L-61 33L-62 11Q-52 8 -52 0Q-53 -7 -63 -9Z"
      fill="#E9B628"
      {...strich}
      strokeWidth={4}
    />
    <path d="M-61 22L62 19L63 31L-61 33Z" fill="#b5851a" />
    <path
      d="M30 -28V-20M30 -14V-6M30 0V8M30 14V22"
      stroke={L}
      strokeWidth={3}
      strokeLinecap="round"
    />
    <text x={-14} y={-6} textAnchor="middle" fontFamily="Alata" fontSize={17} fill="#002808">
      {name}
    </text>
    <text x={-14} y={14} textAnchor="middle" fontFamily="Alata" fontSize={14} fill="#002808">
      EINLASS
    </text>
    <path d="M42 -12L46 -4L54 -4L48 2L50 10L42 6L36 10L38 2L33 -4L40 -4Z" fill="#8300E9" />
    {glanz && (
      <g fill="#fff3c4" stroke={L} strokeWidth={2}>
        {[
          [-70, -44, 1.3],
          [70, -38, 1],
          [60, 46, 1.2],
          [-54, 46, 0.8],
        ].map(([x, y, g]) => (
          <path
            key={x}
            transform={`translate(${x} ${y}) scale(${g})`}
            d="M0 -20Q3 -4 18 0Q3 4 0 20Q-3 4 -18 0Q-3 -4 0 -20Z"
          />
        ))}
      </g>
    )}
  </Teil>
);
/** Grinst. Hört nicht auf zu grinsen. ticket: klemmt hinter dem Ohr */
export const Honigkuchenpferd = ({ ticket, ohneSchatten, ...ort }) => (
  <Teil {...ort}>
    {!ohneSchatten && <path d="M-124 2Q0 -12 122 0Q100 12 0 12Q-100 12 -124 2Z" fill="#12180f" />}
    <path d={PFERD} transform="translate(9 5)" fill="#5a2f14" {...strich} />
    <path d={PFERD} fill="#a9652d" {...strich} />
    <path
      d="M-98 -20L-100 -84Q-108 -118 -92 -128Q-56 -140 -8 -134L-10 -122Q-60 -128 -84 -116Q-94 -106 -88 -80L-86 -20Z"
      fill="#c98442"
    />
    {/* Zuckerguss */}
    <path
      d="M-96 -14L-98 -84Q-110 -116 -92 -128Q-56 -140 -6 -135Q40 -138 54 -180Q62 -216 84 -228Q124 -230 138 -204Q150 -188 146 -176Q134 -166 118 -171Q98 -166 94 -142Q94 -114 78 -98L80 -14M-74 -14L-64 -84Q0 -72 60 -84L64 -14"
      fill="none"
      stroke="#f7efdc"
      strokeWidth={5.5}
      strokeLinecap="round"
      strokeDasharray="1 11"
    />
    <path
      d="M74 -240Q54 -236 58 -216Q40 -212 46 -194Q30 -188 38 -170Q22 -164 24 -150"
      fill="none"
      stroke={L}
      strokeWidth={21}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M74 -240Q54 -236 58 -216Q40 -212 46 -194Q30 -188 38 -170Q22 -164 24 -150"
      fill="none"
      stroke="#E9B628"
      strokeWidth={13}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M-106 -124Q-140 -120 -136 -88Q-146 -74 -132 -60"
      fill="none"
      stroke={L}
      strokeWidth={21}
      strokeLinecap="round"
    />
    <path
      d="M-106 -124Q-140 -120 -136 -88Q-146 -74 -132 -60"
      fill="none"
      stroke="#E9B628"
      strokeWidth={13}
      strokeLinecap="round"
    />
    {/* Sattel aus Guss, darauf ein Herz */}
    <path
      d="M-62 -142Q-24 -150 18 -142Q20 -110 2 -94Q-24 -86 -48 -94Q-64 -112 -62 -142Z"
      fill="#E42441"
      {...strich}
      strokeWidth={4}
    />
    <path
      d="M-22 -100Q-46 -116 -38 -130Q-28 -136 -22 -124Q-16 -136 -5 -130Q2 -116 -22 -100Z"
      fill="#f7efdc"
      {...fein}
    />
    {[
      [-84, -100, 20],
      [36, -112, -30],
      [70, -122, 40],
      [-86, -46, 80],
      [72, -50, 95],
    ].map(([x, y, w]) => (
      <path
        key={x + y}
        transform={`translate(${x} ${y}) rotate(${w})`}
        d="M-11 0Q-6 -8 11 0Q-6 8 -11 0Z"
        fill="#ecd3a0"
        {...fein}
      />
    ))}
    {/* Gesicht: Augen aus Guss, sehr breites Grinsen */}
    <circle cx={98} cy={-212} r={12} fill="#f7efdc" {...fein} />
    <circle cx={101} cy={-211} r={5.4} fill={L} />
    <circle cx={126} cy={-210} r={10} fill="#f7efdc" {...fein} />
    <circle cx={126} cy={-212} r={4.6} fill={L} />
    <path
      d="M80 -194Q98 -176 122 -180Q142 -182 154 -196Q158 -170 138 -164Q104 -158 80 -194Z"
      fill="#f7efdc"
      {...strich}
      strokeWidth={4}
    />
    <path d="M96 -184L98 -174M110 -180L111 -168M124 -181L125 -166M138 -186L141 -170" {...fein} />
    <path d="M78 -198Q82 -192 86 -196" fill="none" {...strich} strokeWidth={4} />
    <circle cx={84} cy={-182} r={6} fill="#E42441" />
    {ticket && <Ticket x={72} y={-262} dreh={-24} mass={0.62} />}
  </Teil>
);

/* ---------- Kartons ---------- */

const PAPPE = { grund: '#a87b48', tief: '#7c5730', hell: '#c99d64', licht: '#dcb780' };
export const KLOMANN = { petrol: '#0f4a46', tief: '#0a302e', gold: '#E9B628', creme: '#efe3c0' };
/** Zeichen des Versands: ein K aus einem Plektrum und einem Notenhals */
export const Klomannzeichen = ({ schrift = true, farbe = KLOMANN.gold, ...ort }) => (
  <Teil {...ort}>
    <path d="M-30 -34Q2 -46 30 -34Q36 -12 0 36Q-36 -12 -30 -34Z" fill={farbe} {...fein} />
    <path
      d="M-12 -28L-12 14M-11 -8L12 -28M-8 -10L10 8"
      fill="none"
      stroke={KLOMANN.tief}
      strokeWidth={8}
      strokeLinecap="round"
    />
    {schrift && (
      <text x={44} y={14} fontFamily="Alata" fontSize={44} letterSpacing={4} fill={farbe}>
        KLOMANN
      </text>
    )}
  </Teil>
);
const Glas = ({ x, y, g = 1 }) => (
  <g
    transform={`translate(${x} ${y}) scale(${g})`}
    fill="none"
    stroke="#5a2418"
    strokeWidth={4}
    strokeLinejoin="round"
  >
    <path d="M-14 -26L14 -26Q14 0 0 4Q-14 0 -14 -26ZM0 4V22M-11 23H11" />
    <path d="M4 -26L0 -16L6 -10" />
  </g>
);
/**
 * Karton, Standpunkt unten in der Mitte der Vorderseite. offen: Deckel steht hoch. darin: Zeichnung im offenen Karton,
 * wird von der Vorderwand verdeckt. schnitt: Länge des Schnitts oben in Einheiten.
 */
export const Karton = ({
  b = 260,
  h = 220,
  t = 62,
  offen,
  darin,
  schnitt = 0,
  bruch,
  aufdruck = true,
  ...ort
}) => {
  const [l, r] = [-b / 2, b / 2];
  const s = Math.min(b / 11, 30);
  return (
    <Teil {...ort}>
      <path
        d={`M${l - 12} 4Q0 -8 ${r + t + 14} -10Q${r + t} 12 0 14Q${l} 14 ${l - 12} 4Z`}
        fill="#12180f"
      />
      {offen && (
        <>
          <path
            d={`M${l + t * 0.8} ${-h - t * 0.6}L${r + t} ${-h - t * 0.62}L${r + t - 4} ${-h + 40}L${l + t} ${-h + 40}Z`}
            fill="#3b2817"
            {...strich}
          />
          <path
            d={`M${l + t * 0.8} ${-h - t * 0.6}L${l + t * 1.1} ${-h - t * 0.6 - h * 0.26}L${r + t * 1.3} ${-h - t * 0.6 - h * 0.28}L${r + t} ${-h - t * 0.62}Z`}
            fill={PAPPE.tief}
            {...strich}
          />
          {darin}
        </>
      )}
      <path
        d={`M${r} ${-h}L${r + t} ${-h - t * 0.62}L${r + t + 2} ${-t * 0.6}L${r} 0Z`}
        fill={PAPPE.tief}
        {...strich}
      />
      <path
        d={`M${l} ${-h + 2}Q0 ${-h - 5} ${r} ${-h}L${r + 2} -3Q0 4 ${l - 1} 0Z`}
        fill={PAPPE.grund}
        {...strich}
      />
      <path
        d={`M${l} ${-h * 0.12}Q0 ${-h * 0.08} ${r} ${-h * 0.13}L${r + 2} -3Q0 4 ${l - 1} 0Z`}
        fill="#8f6538"
      />
      {!offen && (
        <>
          <path
            d={`M${l} ${-h + 2}L${l + t * 0.8} ${-h - t * 0.6}L${r + t} ${-h - t * 0.62}L${r} ${-h}Q0 ${-h - 5} ${l} ${-h + 2}Z`}
            fill={PAPPE.hell}
            {...strich}
          />
          <path
            d={`M${l + b * 0.44} ${-h - 2}L${l + b * 0.44 + t * 0.85} ${-h - t * 0.61}L${l + b * 0.58 + t * 0.85} ${-h - t * 0.61}L${l + b * 0.58} ${-h - 2}L${l + b * 0.58} ${-h + h * 0.13}L${l + b * 0.44} ${-h + h * 0.12}Z`}
            fill={PAPPE.licht}
            {...fein}
          />
          {schnitt > 0 && (
            <path
              d={`M${l + b * 0.5} ${-h + 4}q${schnitt * 0.4} -5 ${schnitt} -${schnitt * 0.7}`}
              fill="none"
              stroke={L}
              strokeWidth={6}
              strokeLinecap="round"
            />
          )}
        </>
      )}
      {offen && (
        <path
          d={`M${l} ${-h + 2}Q0 ${-h - 5} ${r} ${-h}L${r + 16} ${-h + h * 0.22}Q0 ${-h + h * 0.2} ${l - 18} ${-h + h * 0.24}Z`}
          fill={PAPPE.hell}
          {...strich}
        />
      )}
      {aufdruck && (
        <g transform={`translate(${-b * 0.02} ${-h * (offen ? 0.34 : 0.44)}) rotate(-1.5)`}>
          <text
            textAnchor="middle"
            fontFamily="Alata"
            fontSize={s * 1.12}
            letterSpacing={1.5}
            fill="#5a2418"
          >
            VORSICHT, GLAS
          </text>
          <path d={`M${-s * 4.4} ${s * 0.42}H${s * 4.4}`} stroke="#5a2418" strokeWidth={3} />
          <Glas x={-s * 3.3} y={s * 1.9} g={s / 26} />
          <Glas x={-s * 1.9} y={s * 1.9} g={s / 26} />
        </g>
      )}
      <path
        d={`M${r - b * 0.3} ${-h * 0.1}L${r - b * 0.06} ${-h * 0.11}L${r - b * 0.06} ${-h * 0.25}L${r - b * 0.3} ${-h * 0.24}Z`}
        fill={KLOMANN.petrol}
        {...fein}
      />
      <text
        x={r - b * 0.18}
        y={-h * 0.14}
        textAnchor="middle"
        fontFamily="Alata"
        fontSize={b * 0.045}
        fill={KLOMANN.gold}
      >
        KLOMANN
      </text>
      <Striche
        farbe={PAPPE.tief}
        liste={[
          [[l + 8, -h * 0.72], [l + 36, -h * 0.75], 3, 0.05],
          [[r - 40, -h * 0.84], [r - 8, -h * 0.8], 3, 0.05],
          [[l + 6, -h * 0.3], [l + 26, -h * 0.29], 3, 0],
        ]}
      />
      {bruch && (
        <path
          d={`M${l + 20} ${-h * 0.6}l18 -8l10 14l20 -4l-8 18l12 14l-22 2l-8 16l-12 -16l-18 -2l8 -14Z`}
          fill="#1a120a"
          {...fein}
        />
      )}
    </Teil>
  );
};

/* ---------- Postauto ---------- */

const Rad = ({ x, r = 66 }) => (
  <g transform={`translate(${x} ${-r})`}>
    <circle r={r} fill="#1d2224" {...strich} />
    <path
      d={`M${-r * 0.8} ${-r * 0.3}A${r * 0.86} ${r * 0.86} 0 0 1 ${-r * 0.1} ${-r * 0.86}`}
      fill="none"
      stroke="#454d50"
      strokeWidth={7}
      strokeLinecap="round"
    />
    <circle r={r * 0.54} fill="#8d9698" {...strich} />
    <path
      d={`M${-r * 0.5} ${r * 0.12}Q0 ${r * 0.4} ${r * 0.5} ${r * 0.12}Q${r * 0.4} ${r * 0.52} 0 ${r * 0.52}Q${-r * 0.4} ${r * 0.5} ${-r * 0.5} ${r * 0.12}Z`}
      fill="#5c6669"
    />
    <circle r={r * 0.17} fill="#2b3234" {...fein} />
    {[0, 72, 144, 216, 288].map((w) => (
      <circle key={w} transform={`rotate(${w})`} cx={0} cy={-r * 0.34} r={5} fill="#2b3234" />
    ))}
  </g>
);
/** Riesiges Postauto von der Seite, fährt nach links. Mitte unten, etwa 1240 breit und 640 hoch. auf: Hecktür steht offen */
export const Postauto = ({ auf, ...ort }) => (
  <Teil {...ort}>
    <Rau kasten={[-720, -760, 1440, 820]} fein={5}>
      <path d="M-640 4Q0 -20 650 0Q600 22 0 24Q-600 22 -640 4Z" fill="#12180f" />
      <path
        d="M-300 -620Q160 -640 600 -622L606 -96L-296 -92Z"
        fill="#d8a526"
        {...strich}
        strokeWidth={7}
      />
      <path d="M-300 -170Q160 -180 604 -172L606 -96L-296 -92Z" fill="#a87a17" />
      <path d="M-294 -612Q160 -630 594 -614L594 -588Q160 -604 -294 -586Z" fill="#f0c95a" />
      <path
        d="M-299 -456L603 -462L604 -286L-298 -280Z"
        fill={KLOMANN.petrol}
        {...strich}
        strokeWidth={5}
      />
      <path d="M-298 -306L604 -312L604 -286L-298 -280Z" fill={KLOMANN.tief} />
      {/* Fahrerhaus */}
      <path
        d="M-300 -512L-440 -508Q-486 -494 -520 -404L-548 -300Q-618 -284 -624 -230L-622 -92L-296 -92Z"
        fill="#d8a526"
        {...strich}
        strokeWidth={7}
      />
      <path d="M-622 -170Q-460 -182 -298 -174L-296 -92L-622 -92Z" fill="#a87a17" />
      <path
        d="M-442 -478L-346 -480L-346 -322L-524 -318L-502 -396Q-478 -468 -442 -478Z"
        fill="#20343c"
        {...strich}
      />
      <path d="M-478 -404L-440 -462L-420 -462L-486 -340L-506 -340Z" fill="#4f6d76" />
      <path d="M-330 -500L-332 -112M-346 -270H-316" fill="none" {...duenn} />
      <path
        d="M-624 -236L-600 -238L-598 -200L-624 -198Z"
        fill="#fff0b8"
        {...strich}
        strokeWidth={4}
      />
      <path d="M-644 -122L-560 -124L-558 -84L-644 -82Z" fill="#3b4447" {...strich} />
      <path d="M-300 -92L604 -96L604 -66L-296 -62Z" fill="#23292b" {...strich} />
      {auf && (
        <>
          <path
            d="M606 -616L668 -592L672 -116L606 -96Z"
            fill="#7d5a12"
            {...strich}
            strokeWidth={6}
          />
          <path d="M622 -560L656 -548L658 -340L622 -340Z" fill="#a87a17" {...duenn} />
        </>
      )}
      <path d="M582 -210L604 -210L604 -130L582 -130Z" fill="#E42441" {...strich} strokeWidth={4} />
      <Striche
        farbe="#a87a17"
        liste={[
          [[-250, -540], [-120, -546], 4, 0.02],
          [[380, -540], [560, -536], 4, 0.02],
          [[-240, -222], [-60, -226], 4, 0.02],
          [[200, -230], [420, -226], 4, 0.02],
        ]}
      />
      {/* Schlamm von der Fahrt */}
      <path
        d="M-290 -96Q-240 -134 -190 -112Q-120 -150 -70 -110Q40 -124 110 -100Q220 -140 330 -106Q460 -138 600 -98Z"
        fill="#5a4322"
      />
    </Rau>
    <Rad x={-470} />
    <Rad x={330} />
    <Rad x={490} />
    <Klomannzeichen x={-190} y={-372} mass={1.55} />
    <text x={330} y={-352} fontFamily="Alata" fontSize={54} letterSpacing={3} fill={KLOMANN.creme}>
      EILPOST
    </text>
  </Teil>
);
/** Das Heck von hinten. offen 0 bis 1: wie weit die Klappe oben ist. darin: was auf der Ladefläche steht */
export const Heck = ({ offen = 1, darin, ...ort }) => (
  <Teil {...ort}>
    <path d="M-360 4Q0 -14 360 4Q300 22 0 24Q-300 22 -360 4Z" fill="#12180f" />
    <path
      d="M-290 -70L-160 -70L-160 0L-290 0ZM160 -70L290 -70L290 0L160 0Z"
      fill="#1d2224"
      {...strich}
    />
    <path
      d="M-320 -640Q0 -656 320 -640L326 -66L-326 -66Z"
      fill="#d8a526"
      {...strich}
      strokeWidth={7}
    />
    <path d="M-268 -596L268 -596L272 -120L-272 -120Z" fill="#1b1a16" {...strich} />
    <path d="M-268 -596L-190 -540L-190 -170L-272 -120Z" fill="#3a3123" />
    <path d="M268 -596L190 -540L190 -170L272 -120Z" fill="#2b2419" />
    <path d="M-272 -120L-190 -170L190 -170L272 -120Z" fill="#6b4a2c" {...duenn} />
    {darin}
    {offen < 1 && (
      <>
        <path
          d={`M-268 -596L268 -596L271 ${-596 + 476 * (1 - offen)}L-271 ${-596 + 476 * (1 - offen)}Z`}
          fill={KLOMANN.petrol}
          {...strich}
        />
        {[0.2, 0.4, 0.6, 0.8].map((u) => (
          <path
            key={u}
            d={`M-268 ${-596 + 476 * (1 - offen) * u}H268`}
            stroke={KLOMANN.tief}
            strokeWidth={6}
          />
        ))}
        <path
          d={`M-40 ${-596 + 476 * (1 - offen) - 22}H40`}
          stroke="#c7ccc4"
          strokeWidth={11}
          strokeLinecap="round"
        />
      </>
    )}
    <path d="M-326 -112L326 -112L326 -66L-326 -66Z" fill="#a87a17" {...strich} />
    <path d="M-312 -106H-250V-76H-312ZM250 -106H312V-76H250Z" fill="#E42441" {...duenn} />
    <Klomannzeichen x={-96} y={-616} mass={0.6} farbe={KLOMANN.petrol} />
  </Teil>
);

/* ---------- Kleinkram ---------- */

/** Leere Getränkekiste. kaputt: Sie hat nachgegeben */
export const Kiste = ({ kaputt, ...ort }) => (
  <Teil {...ort}>
    <path d="M-86 3Q0 -8 92 2Q60 13 -10 13Q-76 12 -86 3Z" fill="#12180f" />
    {kaputt ? (
      <>
        <path d="M-96 -20L-30 -30L40 -22L98 -32L104 0L-100 2Z" fill="#8c1f30" {...strich} />
        <path d="M-96 -8L104 -10L104 0L-100 2Z" fill="#5f1420" />
        <path
          d="M-118 -4L-96 -30L-84 -22L-100 2ZM112 -2L92 -34L106 -42L128 -8Z"
          fill="#b52a3f"
          {...strich}
          strokeWidth={4}
        />
      </>
    ) : (
      <>
        <path d="M-74 -92L70 -94L92 -108L-52 -106Z" fill="#3a0f17" {...strich} />
        <path d="M70 -94L92 -108L90 -14L72 0Z" fill="#5f1420" {...strich} />
        <path d="M-76 -92L70 -94L72 0L-74 1Z" fill="#a8263a" {...strich} />
        <path d="M-76 -24L72 -26L72 0L-74 1Z" fill="#7a1a2a" />
        <path d="M-30 -80L26 -81L26 -62L-30 -61Z" fill="#3a0f17" {...duenn} />
        <path d="M-64 -52H60M-64 -34H60" stroke="#5f1420" strokeWidth={5} strokeLinecap="round" />
        <path d="M-68 -86L-40 -87" stroke="#d8606e" strokeWidth={5} strokeLinecap="round" />
      </>
    )}
  </Teil>
);

const STIEFEL =
  'M-34 -118Q-6 -124 24 -118L26 -52Q34 -36 66 -30Q92 -24 92 -8L92 0L-40 0Q-42 -30 -36 -58Z';
/** Ein ganz normaler Schuh von der Seite, Spitze nach rechts */
export const Schuh = ({ spiegeln, ...ort }) => (
  <Teil {...ort}>
    <g transform={spiegeln ? 'scale(-1 1)' : undefined}>
      <path d="M-50 3Q20 -6 104 2Q70 13 0 13Q-44 12 -50 3Z" fill="#12180f" />
      <path d={STIEFEL} fill="#7A1F2B" {...strich} strokeWidth={4.4} />
      <path d="M-40 -14Q20 -22 90 -14L92 0L-40 0Z" fill="#5A1518" />
      <path d="M-43 -9L93 -9L94 3L-43 4Z" fill="#1d1b25" {...strich} strokeWidth={4} />
      <path
        d="M-26 -108Q-30 -80 -28 -60"
        fill="none"
        stroke="#a83a48"
        strokeWidth={6}
        strokeLinecap="round"
      />
      <path
        d="M50 -28Q64 -26 74 -20"
        fill="none"
        stroke="#a83a48"
        strokeWidth={6}
        strokeLinecap="round"
      />
      <path
        d="M8 -110L26 -104M8 -94L27 -88M8 -78L27 -72M9 -62L28 -56M16 -46L34 -44"
        stroke="#efe3c0"
        strokeWidth={5}
        strokeLinecap="round"
      />
      <path d="M-34 -50Q-14 -44 12 -48Q24 -36 44 -30" fill="none" {...fein} />
    </g>
  </Teil>
);
/** Beine von fünf Leuten von der Seite: verschiedene Hosen, dieselben Schuhe */
export const Beine = ({ x, y, mass = 1, hosen, schritt = 1 }) =>
  hosen.map((farbe, i) => (
    <Teil key={farbe} x={x + i * 235 * mass} y={y - (i % 2) * 10} mass={mass}>
      {[-1, 1].map((s) => {
        const [fx, dreh] = [s * 62 * schritt, s < 0 ? 12 : -4];
        return (
          <g key={s}>
            <path
              d={`M-40 -560L48 -560L${fx + 40} -104L${fx - 48} -104Z`}
              fill={farbe}
              {...strich}
            />
            <path d={`M20 -560L48 -560L${fx + 40} -104L${fx + 14} -104Z`} fill={L} opacity={0.35} />
            <g transform={`translate(${fx} ${s < 0 ? -10 : 0}) rotate(${dreh})`}>
              <Schuh />
            </g>
          </g>
        );
      })}
    </Teil>
  ));

/** Vier Goldfische im Glas, noch etwas Erde daran */
export const Goldfische = (ort) => (
  <Teil {...ort}>
    <path
      d="M-52 -96Q-82 -60 -66 -18Q-50 0 0 0Q50 0 66 -18Q82 -60 52 -96Z"
      fill="#4c8f98"
      {...strich}
    />
    <path
      d="M-60 -76Q0 -68 60 -76Q80 -50 65 -18Q50 0 0 0Q-50 0 -66 -18Q-80 -50 -60 -76Z"
      fill="#2f6f7a"
    />
    <path
      d="M-64 -20Q-30 -34 0 -22Q36 -36 65 -20Q50 0 0 0Q-50 0 -64 -20Z"
      fill="#5a4322"
      {...fein}
    />
    {[
      [-26, -58, 1, 0],
      [24, -62, -1, -8],
      [-16, -36, -1, 10],
      [28, -38, 1, -4],
    ].map(([x, y, s, w]) => (
      <g key={x} transform={`translate(${x} ${y}) rotate(${w}) scale(${s} 1)`}>
        <path d="M-10 0L-24 -9L-21 0L-24 9Z" fill="#d9701c" {...fein} />
        <path d="M-13 0Q-2 -13 15 -1Q-2 12 -13 0Z" fill="#F08A24" {...fein} />
        <circle cx={7} cy={-2} r={2.4} fill={L} />
        <path d="M-6 4L-2 7M0 -7L3 -8" stroke="#5a4322" strokeWidth={4} strokeLinecap="round" />
      </g>
    ))}
    <path d="M-56 -100H56V-90H-56Z" fill="#a9cdd0" {...strich} strokeWidth={4} />
    <path
      d="M-58 -72Q-68 -50 -58 -30"
      fill="none"
      stroke="#d8ecea"
      strokeWidth={6}
      strokeLinecap="round"
    />
  </Teil>
);

/** Döner im Papier, Mitte im Nullpunkt */
export const Doener = (ort) => (
  <Teil {...ort}>
    <path
      d="M-86 -8Q-80 -66 0 -70Q80 -68 88 -8Q60 24 0 26Q-60 24 -86 -8Z"
      fill="#c98f4c"
      {...strich}
    />
    <path d="M-72 -26Q-56 -60 0 -62Q38 -60 56 -44Q10 -52 -30 -40Q-56 -32 -72 -26Z" fill="#e2b676" />
    <path
      d="M-82 -14Q-70 -34 -54 -22Q-44 -40 -26 -24Q-10 -42 6 -24Q24 -42 38 -24Q56 -38 82 -14Q70 6 0 8Q-68 6 -82 -14Z"
      fill="#6f3a1e"
      {...duenn}
    />
    <path
      d="M-70 -14Q-60 -28 -48 -14Q-38 -2 -58 0ZM18 -16Q32 -30 44 -14Q46 2 26 0Z"
      fill="#7fae48"
      {...fein}
    />
    <path
      d="M-34 -14Q-24 -28 -10 -16Q-8 0 -26 0ZM52 -12Q62 -22 72 -10Q68 2 56 0Z"
      fill="#c9362f"
      {...fein}
    />
    <path d="M-10 -22Q4 -30 14 -18Q12 -4 -4 -6Z" fill="#8a4f9c" {...fein} />
    <path
      d="M-92 -4L-70 6L-44 0L-18 8L10 0L40 8L68 0L92 -4L58 86Q0 100 -56 86Z"
      fill="#efe9d8"
      {...strich}
    />
    <path d="M40 8L68 0L92 -4L58 86Q34 92 20 93Z" fill="#bdb49c" />
    <path d="M-60 24L-40 70M-20 26L-14 78" fill="none" {...fein} />
  </Teil>
);

/** Alter Telefonhörer mit Kabel, Mitte im Nullpunkt */
export const Hoerer = ({ kabel = true, ...ort }) => (
  <Teil {...ort}>
    {kabel && (
      <path
        d="M0 50q22 10 0 20t0 20t0 20t0 20t0 20t0 20t0 20"
        fill="none"
        stroke={L}
        strokeWidth={6}
        strokeLinecap="round"
      />
    )}
    <path
      d="M-18 -62Q14 -60 14 -36Q30 0 14 36Q14 60 -18 62Q-26 44 -16 32Q-2 0 -16 -32Q-26 -44 -18 -62Z"
      fill="#8c1f30"
      {...strich}
      strokeWidth={4}
    />
    <path d="M10 -34Q22 0 10 36Q8 54 -14 58Q2 48 2 34Q14 0 2 -34Z" fill="#5f1420" />
  </Teil>
);
/** Taschenmesserchen, sehr klein: Griff in der Hand, Klinge nach oben links */
export const Messerchen = (ort) => (
  <Teil {...ort}>
    <path d="M-4 -6L-30 -34L-22 -38L8 -14Z" fill="#c9cdd3" {...fein} />
    <path d="M-10 -8L10 -20L42 14Q40 28 28 26Z" fill="#E42441" {...strich} strokeWidth={3.4} />
  </Teil>
);
/** Bestellzettel, wird mit jeder Station unleserlicher. zeilen: Text */
export const Zettel = ({ zeilen, ...ort }) => (
  <Teil {...ort}>
    <path d="M-110 -140L104 -146L112 132L60 146L-104 140Z" fill="#efe6cc" {...strich} />
    <path d="M112 132L60 146L66 116Z" fill="#b8ad8c" {...fein} />
    <path d="M-110 -140L104 -146L105 -112L-109 -106Z" fill={KLOMANN.petrol} {...duenn} />
    <text x={-2} y={-116} textAnchor="middle" fontFamily="Alata" fontSize={24} fill={KLOMANN.gold}>
      BESTELLUNG
    </text>
    {zeilen.map(([text, dreh = 0, weg], i) => (
      <g key={text} transform={`translate(-88 ${-62 + i * 58}) rotate(${dreh})`}>
        <text fontFamily="Alata" fontSize={29} fill="#1d2a4a">
          {text}
        </text>
        {weg && (
          <path
            d="M-4 -8Q50 -18 90 -6T180 -12"
            fill="none"
            stroke="#E42441"
            strokeWidth={5}
            strokeLinecap="round"
          />
        )}
      </g>
    ))}
  </Teil>
);
/** Geräusch als kleine Schwaden, nicht als Linienpaare: Knoblauch, Rauch */
export const Schwaden = ({
  farbe = '#8a9a6a',
  tief = '#5d6b46',
  x = 0,
  y = 0,
  mass = 1,
  dreh = 0,
  ab = -9,
  ...ort
}) => {
  const { film, t } = useLage();
  if (film && t < ab) return null;
  // Quillt auf, steigt und zieht sich zusammen
  const u = ((t + Math.abs(x * 0.37 + y * 0.21)) / 2.4) % 1;
  const lage = film
    ? {
        x: x + 9 * Math.sin(u * 6.3),
        y: y + 34 - 80 * u,
        mass: mass * (0.25 + 0.9 * Math.sin(Math.PI * u) ** 0.7),
        dreh: dreh + 26 * (u - 0.5),
      }
    : { x, y, mass, dreh };
  return (
    <Teil {...lage} {...ort}>
      <path
        d="M-26 0Q-52 -20 -30 -40Q-44 -72 -10 -74Q4 -104 30 -80Q58 -78 46 -48Q62 -22 30 -10Q8 10 -26 0Z"
        fill={tief}
        {...strich}
        strokeWidth={4}
      />
      <path
        d="M-24 -10Q-42 -22 -24 -40Q-34 -64 -8 -66Q6 -90 26 -72Q44 -66 34 -46Q10 -58 2 -34Q-8 -18 -24 -10Z"
        fill={farbe}
      />
    </Teil>
  );
};
/** Kopfhörer mit Bügelmikrofon am Kopf (`traegt`), Einheiten der Figur; y: Höhe der Ohren */
export const Sprechgarnitur = ({ y = 232, b = 52 }) => (
  <g>
    <path
      d={`M${-b} ${y}Q${-b - 4} ${y - 66} 0 ${y - 68}Q${b + 4} ${y - 66} ${b} ${y}`}
      fill="none"
      stroke={L}
      strokeWidth={15}
      strokeLinecap="round"
    />
    <path
      d={`M${-b} ${y}Q${-b - 4} ${y - 66} 0 ${y - 68}Q${b + 4} ${y - 66} ${b} ${y}`}
      fill="none"
      stroke={KLOMANN.gold}
      strokeWidth={7}
      strokeLinecap="round"
    />
    {[-1, 1].map((s) => (
      <path
        key={s}
        d={`M${s * (b - 8)} ${y - 20}L${s * (b + 14)} ${y - 18}L${s * (b + 14)} ${y + 20}L${s * (b - 8)} ${y + 22}Z`}
        fill={KLOMANN.tief}
        {...duenn}
        strokeWidth={4}
      />
    ))}
    <path
      d={`M${-b - 6} ${y + 20}Q${-b} ${y + 52} ${-20} ${y + 50}`}
      fill="none"
      stroke={L}
      strokeWidth={6}
      strokeLinecap="round"
    />
    <circle cx={-18} cy={y + 50} r={8} fill={L} />
  </g>
);
/** Dienstmütze des Postboten (`traegt`) */
export const Postmuetze = ({ y = 200 }) => (
  <g transform={`translate(0 ${y})`}>
    <path
      d="M-62 -18Q-74 -58 0 -64Q74 -58 62 -18Q30 -8 0 -8Q-30 -8 -62 -18Z"
      fill={KLOMANN.petrol}
      {...strich}
    />
    <path
      d="M-54 -20Q0 -6 54 -20L52 2Q0 14 -52 2Z"
      fill={KLOMANN.gold}
      {...strich}
      strokeWidth={4}
    />
    <path
      d="M-50 2Q0 12 50 2Q46 22 0 24Q-46 22 -50 2Z"
      fill="#14191d"
      {...strich}
      strokeWidth={4}
    />
    <path d="M-12 -46Q0 -52 12 -46Q14 -36 0 -24Q-14 -36 -12 -46Z" fill={KLOMANN.gold} {...fein} />
  </g>
);

/** Geräuschwort wie im Musikwettbewerb, aber mit Platz für breite Buchstaben */
const BREIT = {
  M: 0.98,
  W: 1.04,
  m: 1.02,
  w: 0.9,
  O: 0.86,
  Q: 0.86,
  N: 0.82,
  H: 0.8,
  U: 0.78,
  G: 0.8,
  C: 0.76,
  K: 0.76,
  I: 0.4,
  i: 0.36,
  l: 0.36,
  f: 0.44,
  ' ': 0.4,
  '…': 0.9,
};
export const Laut = ({
  text,
  groesse = 40,
  farbe = '#E9B628',
  ab = 0.15,
  bis = 99,
  takt,
  mass = 1,
  dreh = 0,
  ...ort
}) => {
  const { film, t } = useLage();
  if (film && (t < ab || t > bis)) return null;
  const alter = takt ? (t - ab) % takt : t - ab;
  // Springt auf und zittert nach
  const auf = film ? Math.min(1, 0.3 + alter * 7) * (1 + 0.25 * Math.exp(-alter * 7)) : 1;
  const wackelt = film ? 5 * Math.exp(-alter * 2.5) * Math.sin(alter * 34) : 0;
  let x = 0;
  return (
    <Teil {...ort} mass={mass * auf} dreh={dreh + wackelt}>
      <g
        fontFamily="Alata"
        fill={farbe}
        stroke={L}
        strokeWidth={6}
        paintOrder="stroke"
        strokeLinejoin="round"
      >
        {[...text].map((b, i) => {
          const [hier, gross] = [x, groesse * (1 + i * 0.05)];
          x += gross * (BREIT[b] ?? 0.68);
          return (
            <text key={i} x={hier} y={-Math.sin(i * 1.2) * groesse * 0.2} fontSize={gross}>
              {b}
            </text>
          );
        })}
      </g>
    </Teil>
  );
};
/** Kleiner brauner Vogel, Standpunkt an den Füßen; dreh: 90 kippt nach rechts, 180 steht kopf */
export const Vogel = ({ bauch = '#d8b98a', kleid = '#7a5636', ...ort }) => (
  <Teil {...ort}>
    <path
      d="M-9 -26L-12 -2M8 -26L11 -2M-20 0L-12 -3L-4 1M3 1L11 -3L20 0"
      fill="none"
      {...strich}
      strokeWidth={5}
    />
    <path
      d="M-38 -48L-92 -34L-86 -48L-94 -58L-42 -70Z"
      fill="#4d3522"
      {...strich}
      strokeWidth={5}
    />
    <path
      d="M-48 -56Q-46 -96 -8 -104Q0 -138 32 -134Q60 -128 58 -98Q58 -84 50 -76Q48 -30 8 -23Q-34 -20 -48 -56Z"
      fill={kleid}
      {...strich}
      strokeWidth={6}
    />
    <path d="M48 -78Q46 -34 8 -28Q-14 -27 -26 -38Q14 -40 24 -74Q36 -86 48 -78Z" fill={bauch} />
    <path d="M-40 -66Q-16 -88 10 -74Q6 -46 -30 -42Q-36 -48 -40 -66Z" fill="#4d3522" {...duenn} />
    <path
      d="M-28 -60Q-12 -70 0 -66M-24 -52Q-12 -58 -4 -56"
      fill="none"
      stroke="#a57a4e"
      strokeWidth={4}
    />
    <path d="M57 -112L80 -102L56 -94Z" fill="#E9B628" {...duenn} />
    {/* Benommen: das Auge ist ein Kringel */}
    <circle cx={36} cy={-108} r={12} fill="#f1e7c9" {...duenn} />
    <path
      d="M36 -108q4 -4 5 1q-1 6 -7 4q-6 -4 -2 -10q6 -5 11 1"
      fill="none"
      stroke={L}
      strokeWidth={3}
    />
  </Teil>
);
export const Feder = ({ ...ort }) => (
  <Teil {...ort}>
    <path d="M-22 6Q-8 -14 24 -8Q8 10 -22 6Z" fill="#a57a4e" {...duenn} />
    <path d="M-30 9L14 -5" stroke={L} strokeWidth={2.5} />
  </Teil>
);

const RUSS = '#1b1a17';
/**
 * Was vom Klohäuschen übrig ist: verkohlter Umriss, offene Tür, Schüssel, Rauch. Maße wie `Kabine`,
 * darin steht in der Türöffnung.
 */
export const Umriss = ({ darin, ...ort }) => (
  <>
    <Teil {...ort}>
      <path
        d="M-214 14L-168 -6L-150 -22L-96 -16L-40 -30L36 -18L98 -28L142 -10L206 -4L176 16L196 30L104 28L40 42L-44 30L-120 38Z"
        fill="#24241c"
      />
      <path d="M-148 10L-104 0L-30 6L60 -2L132 6L96 18L10 22L-86 20Z" fill="#12120f" />
      <Schwaden x={34} y={-190} mass={0.6} farbe="#8d9698" tief="#5c6669" />
      <Schwaden x={8} y={-300} mass={0.85} farbe="#a9b1b0" tief="#5c6669" />
      <Schwaden x={-104} y={-478} mass={0.6} farbe="#8d9698" tief="#5c6669" />
      <Schwaden x={36} y={-455} mass={1.1} farbe="#a9b1b0" tief="#5c6669" />
      <Schwaden x={118} y={-350} mass={0.6} farbe="#8d9698" tief="#5c6669" />
      <Schwaden x={-28} y={-585} mass={1.3} farbe="#8d9698" tief="#5c6669" />
      {/* Schüssel, unversehrt */}
      <path d="M10 -148L70 -150L68 -84L16 -82Z" fill="#c9c4b0" {...strich} strokeWidth={6} />
      <path
        d="M-36 -92Q18 -104 72 -92Q70 -56 44 -44L48 -8L-12 -6L-8 -44Q-34 -58 -36 -92Z"
        fill="#efe9d8"
        {...strich}
        strokeWidth={6}
      />
      <path d="M44 -44Q70 -56 72 -92L52 -90Q48 -60 24 -50L28 -8L48 -8Z" fill="#c9c4b0" />
      <path d="M-42 -96Q18 -112 78 -96Q60 -82 18 -82T-42 -96Z" fill="#8d673e" {...duenn} />
    </Teil>
    {darin}
    <Teil {...ort}>
      {/* Pfosten, Dachbogen und Rohr, mit Lücken */}
      <path
        d="M-112 6L-108 -418L-116 -430L-92 -462L-40 -478L-30 -464L-22 -474L-26 -454L-82 -440L-90 -414L-84 -380L-86 4Z"
        fill={RUSS}
        {...strich}
      />
      <path
        d="M112 6L106 -300L112 -330L98 -350L104 -372L90 -360L84 -384L78 -340L86 -300L84 4Z"
        fill={RUSS}
        {...strich}
      />
      <path
        d="M22 -470L60 -462L98 -446L112 -424L100 -410L92 -428L54 -444L30 -452L38 -460Z"
        fill={RUSS}
        {...duenn}
      />
      <path
        d="M-100 -60L-98 -390M97 -40L94 -290"
        stroke="#4a4639"
        strokeWidth={5}
        strokeLinecap="round"
      />
      {/* Türblatt, nach links aufgeklappt, der Riegel ist noch rot */}
      <path
        d="M-86 -388L-152 -410L-158 -372L-150 -352L-156 6L-86 -20Z"
        fill="#26443d"
        {...strich}
      />
      <path
        d="M-86 -388L-152 -410L-158 -372L-150 -352L-152 -270L-132 -306L-120 -250L-104 -300L-86 -262Z"
        fill={RUSS}
      />
      <circle cx={-138} cy={-196} r={10} fill="#E42441" {...duenn} />
      {/* Glut an den Bruchkanten */}
      <path
        d="M-40 -475L-32 -464L-25 -471M80 -376L84 -356L92 -350M24 -469L33 -463L36 -457M103 -330L108 -316M-104 -30L-98 -20L-100 -8M-156 -370L-151 -356"
        fill="none"
        stroke="#E42441"
        strokeWidth={9}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M-38 -473L-32 -466M82 -372L85 -358M27 -467L33 -462M-101 -26L-98 -18"
        fill="none"
        stroke="#E9B628"
        strokeWidth={4}
        strokeLinecap="round"
      />
      <path d="M-184 20L-150 12L-142 24ZM118 24L160 14L168 26Z" fill="#1f5a52" {...duenn} />
    </Teil>
  </>
);
/* ---------- Am Einlass: Stempel und Bändchen ---------- */

const SABBER = { grund: '#b9cfa0', hell: '#e4eecb', tief: '#7f9a68' };
/**
 * Offene Hand mit dem Abdruck von de breide Muff: ein feuchter Haufen mit Gesicht. Handgelenk unten in der Mitte.
 */
export const Stempelhand = ({
  haut = '#c98f62',
  tief = '#8f5f3c',
  aermel = '#2f6f4a',
  aermeltief = '#1c4a30',
  ...ort
}) => (
  <Teil {...ort}>
    <path d="M-74 250L-66 60L70 58L84 250Z" fill={aermel} {...strich} />
    <path d="M40 62L70 58L84 250L46 250Z" fill={aermeltief} />
    <path d="M-72 92Q0 112 78 88L72 52Q0 72 -68 56Z" fill={aermel} {...strich} />
    <path
      d="M-58 66Q-62 20 -84 -20Q-128 -54 -150 -98Q-152 -122 -128 -118Q-98 -88 -76 -76Q-82 -150 -84 -212Q-80 -234 -60 -228Q-46 -190 -38 -122Q-34 -190 -26 -262Q-14 -282 4 -264Q10 -200 8 -122Q22 -190 38 -240Q54 -254 66 -234Q62 -180 50 -108Q70 -150 92 -180Q110 -188 116 -168Q104 -110 88 -58Q78 10 62 62Q0 84 -58 66Z"
      fill={haut}
      {...strich}
    />
    <path
      d="M88 -58Q78 10 62 62Q34 72 8 73Q44 40 54 -10Q64 -52 84 -92Q96 -110 104 -124Q98 -90 88 -58Z"
      fill={tief}
    />
    <path
      d="M-74 -146Q-64 -150 -54 -146M-24 -186Q-12 -191 2 -186M28 -166Q40 -170 54 -164M-108 -86L-98 -98"
      fill="none"
      {...fein}
    />
    {/* Abdruck */}
    <path
      d="M-72 -6Q-80 -44 -46 -62Q-22 -90 20 -78Q58 -76 66 -36Q82 -14 60 6L54 44Q46 58 42 40L40 14Q14 20 -8 16L-12 70Q-20 88 -28 70L-30 14Q-62 18 -72 -6Z"
      fill={SABBER.grund}
      {...strich}
      strokeWidth={5}
    />
    <path
      d="M66 -36Q82 -14 60 6L54 44Q50 52 46 48L48 6Q58 -8 52 -40Q60 -46 66 -36ZM-8 16L-12 70Q-16 80 -20 78L-18 15Z"
      fill={SABBER.tief}
    />
    <path d="M-56 -26Q-50 -50 -28 -60Q-34 -44 -46 -34Z" fill={SABBER.hell} />
    <path
      d="M-40 -30Q-28 -38 -16 -30M10 -34Q22 -42 34 -32M-26 -6Q4 6 30 -8M-34 -22L-24 -22M16 -25L28 -25"
      fill="none"
      stroke="#3d5230"
      strokeWidth={6}
      strokeLinecap="round"
    />
    <path
      d="M46 -66Q66 -84 58 -98M-52 -56Q-72 -66 -74 -84"
      fill="none"
      stroke="#8c8a4e"
      strokeWidth={4}
      strokeLinecap="round"
    />
  </Teil>
);

const BAENDCHEN = [
  ['#8300E9', '#efe9d8'],
  ['#E9B628', '#002808'],
  ['#1f7a72', '#efe9d8'],
  ['#E42441', '#efe9d8'],
  ['#efe9d8', '#002808'],
  ['#d9628f', '#1c1a22'],
  ['#4f8a3c', '#E9B628'],
  ['#2f4f86', '#efe9d8'],
  ['#c96a24', '#1c1a22'],
];
/** Ausgestreckter Arm des Superfans, nach rechts, 1000 lang: Bändchen vom Handgelenk bis zur Schulter */
export const Baendchenarm = ({ zahl = 23, ...ort }) => {
  const [von, bis] = [-420, 262];
  const oben = (x) => -74 + (x + 440) * 0.05 + 6 * Math.sin(x / 90);
  const unten = (x) => 72 - (x + 440) * 0.056 + 7 * Math.sin(x / 110 + 1);
  return (
    <Teil {...ort}>
      <path
        d={`M-470 ${oben(-470)}Q-180 -78 40 -56Q180 -50 290 -36Q330 -52 372 -50Q420 -74 446 -62Q450 -46 420 -34L404 -26Q470 -36 540 -34Q560 -24 542 -12L462 -4Q520 -4 552 4Q566 16 548 24L460 24Q504 30 526 38Q534 50 516 54L440 50Q472 58 484 66Q486 78 468 78Q400 74 356 58Q320 48 290 38Q160 58 40 58Q-200 84 -470 ${unten(-470)}Z`}
        fill="#FB9F3C"
        {...strich}
      />
      <path
        d={`M-470 ${unten(-470)}L-470 34Q-200 48 40 26Q180 20 290 16Q330 24 380 34L440 50L516 54L484 66Q486 78 468 78Q400 74 356 58Q320 48 290 38Q160 58 40 58Q-200 84 -470 ${unten(-470)}Z`}
        fill="#c96f22"
      />
      {Array.from({ length: zahl }, (_, i) => {
        const x = von + ((bis - von) * i) / (zahl - 1);
        const [f, muster] = BAENDCHEN[(i * 4 + (i % 3)) % BAENDCHEN.length];
        const [schief, b] = [((i * 7) % 5) * 3 - 6, 22 + ((i * 5) % 3) * 3];
        const [o, u] = [oben(x) - 6, unten(x) + 6];
        const m = (o + u) / 2;
        return (
          <g key={i}>
            <path
              d={`M${x + schief} ${o}Q${x + schief + 15} ${m} ${x - schief} ${u}L${x - schief + b} ${u - 2}Q${x + schief + b + 15} ${m} ${x + schief + b} ${o - 1}Z`}
              fill={f}
              {...duenn}
            />
            {i % 3 === 0 && (
              <path
                d={`M${x + b / 2 + 7 + schief / 2} ${o + 18}L${x + b / 2 + 11} ${m}L${x + b / 2 + 3 - schief / 2} ${u - 22}`}
                fill="none"
                stroke={muster}
                strokeWidth={6}
                strokeDasharray="9 8"
              />
            )}
            {i % 3 === 1 && (
              <path d={`M${x + b / 2 + 10} ${m - 9}l9 9l-9 9l-9 -9Z`} fill={muster} />
            )}
            {i % 4 === 2 && (
              <path d={`M${x - schief + 4} ${u - 3}l-5 34l9 -5l7 8l3 -37Z`} fill={f} {...duenn} />
            )}
          </g>
        );
      })}
      {/* hochgeschobener Ärmel */}
      <path
        d="M-520 -58Q-470 -98 -418 -88Q-398 -70 -408 -44Q-392 -14 -404 18Q-394 58 -414 86Q-470 100 -524 70Q-536 6 -520 -58Z"
        fill="#F1E9D6"
        {...strich}
      />
      <path
        d="M-408 -44Q-392 -14 -404 18Q-394 58 -414 86Q-470 100 -524 70L-526 40Q-470 58 -430 44Q-416 0 -408 -44Z"
        fill="#bfb59c"
      />
      <path d="M-460 -78Q-444 -20 -456 40M-436 -80Q-420 -30 -430 30" fill="none" {...duenn} />
    </Teil>
  );
};
/** Was der Ochse fallen lässt */
export const Fladen = ({ ...ort }) => (
  <Teil {...ort}>
    <path d="M-92 6Q-40 -8 40 -4Q100 0 92 12Q20 24 -60 18Q-96 16 -92 6Z" fill="#12180f" />
    <path
      d="M-76 6Q-92 -18 -58 -28Q-62 -52 -26 -54Q-22 -80 8 -78Q24 -66 20 -52Q54 -50 48 -28Q86 -20 74 6Q0 18 -76 6Z"
      fill="#6b4a26"
      {...strich}
    />
    <path
      d="M48 -28Q86 -20 74 6Q30 13 -10 12Q50 2 52 -12Q30 -18 -8 -18Q36 -26 36 -38Q20 -44 -4 -44Q16 -52 14 -70Q24 -64 20 -52Q54 -50 48 -28Z"
      fill="#452d15"
    />
    <path
      d="M-56 -8Q-50 -18 -34 -18M-34 -38Q-28 -44 -16 -44"
      fill="none"
      stroke="#96703e"
      strokeWidth={5}
      strokeLinecap="round"
    />
  </Teil>
);
