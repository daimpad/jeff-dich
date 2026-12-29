import { random } from 'remotion';
import { Flaeche } from '../danke-fuers-holz/helfer.jsx';
import { useLage } from './lage.jsx';
import { BUS, Rau } from './requisiten.jsx';
import { L, duenn, strich, ton } from './strich.js';

/* Steiningen von oben: Die Limousine führt, die Busse folgen, und vor der Limousine fährt schon wieder der letzte Bus. */

const z = (n) => random(`kreis-${n}`);
const [MX, MY, RX, RY] = [960, 556, 720, 372];
/** Ringstraße als Tabelle gleicher Weglängen, damit alle denselben Abstand halten */
const RING = (() => {
  const punkte = [];
  let s = 0;
  for (let i = 0; i <= 720; i += 1) {
    const w = (i / 720) * 2 * Math.PI;
    const p = [MX + RX * Math.cos(w), MY + RY * Math.sin(w)];
    if (i) s += Math.hypot(p[0] - punkte.at(-1)[1], p[1] - punkte.at(-1)[2]);
    punkte.push([s, ...p, (Math.atan2(RY * Math.cos(w), -RX * Math.sin(w)) * 180) / Math.PI]);
  }
  return punkte;
})();
const UMFANG = RING.at(-1)[0];
const auf = (s) => {
  const u = ((s % UMFANG) + UMFANG) % UMFANG;
  return RING.find((p) => p[0] >= u);
};

const Haus = ({ x, y, b, t, dreh, dach, n }) => (
  <g transform={`translate(${x} ${y}) rotate(${dreh})`}>
    <path
      d={`M${-b / 2 + 9} ${-t / 2 + 12}H${b / 2 + 12}V${t / 2 + 13}H${-b / 2 + 10}Z`}
      fill="#232a19"
    />
    <path
      d={`M${-b / 2} ${-t / 2}L${b / 2} ${-t / 2 + 2}L${b / 2 + 2} 0H${-b / 2 - 2}Z`}
      fill={ton(dach, '#fff3d6', 0.16)}
      {...duenn}
    />
    <path
      d={`M${-b / 2 - 2} 0H${b / 2 + 2}L${b / 2} ${t / 2}L${-b / 2} ${t / 2 - 2}Z`}
      fill={dach}
      {...duenn}
    />
    {[0.25, 0.55, 0.8].map((u) => (
      <path
        key={u}
        d={`M${-b / 2 + b * u} ${t * 0.13}l${b * 0.12} 1M${-b / 2 + b * u - 6} ${-t * 0.26}l${b * 0.1} -1`}
        stroke={ton(dach, L, 0.45)}
        strokeWidth={3}
        strokeLinecap="round"
      />
    ))}
    <path
      d={`M${-b / 4 + b * 0.3 * z(`s${n}`)} ${-t * 0.3}h13v13h-13Z`}
      fill="#8a4a35"
      {...duenn}
    />
  </g>
);
const Kirche = ({ x, y }) => (
  <g transform={`translate(${x} ${y}) rotate(-12)`}>
    <path d="M-92 -22H94V52H-92Z" fill="#232a19" />
    <path d="M-60 -36H78L96 0H-60Z" fill="#59636b" {...strich} />
    <path d="M-60 0H96L78 36H-60Z" fill="#39434b" {...strich} />
    <path d="M-108 -30H-50V30H-108Z" fill="#2f3b44" {...strich} />
    <path d="M-108 -30L-79 0L-50 -30M-108 30L-79 0L-50 30" fill="none" {...duenn} />
    <path d="M-108 -30L-79 0L-50 -30Z" fill="#6a757c" {...duenn} />
    <circle cx={-79} cy={0} r={6} fill="#E9B628" {...duenn} />
  </g>
);
const Baum = ({ x, y, r, n }) => (
  <g transform={`translate(${x} ${y}) rotate(${z(`b${n}`) * 360})`}>
    <path
      d={`M${-r} 2Q${-r * 1.1} ${-r * 0.8} ${-r * 0.3} ${-r * 0.9}Q${r * 0.4} ${-r * 1.25} ${r * 0.8} ${-r * 0.5}Q${r * 1.3} ${r * 0.3} ${r * 0.5} ${r * 0.8}Q${-r * 0.4} ${r * 1.2} ${-r} 2Z`}
      fill={n % 3 ? '#33431f' : '#43522a'}
      {...duenn}
    />
    <path
      d={`M${-r * 0.4} ${-r * 0.3}q${r * 0.4} ${-r * 0.4} ${r * 0.7} 0M${-r * 0.2} ${r * 0.4}q${r * 0.3} ${-r * 0.3} ${r * 0.6} 0`}
      fill="none"
      stroke="#6b7a3d"
      strokeWidth={4}
      strokeLinecap="round"
    />
  </g>
);
/** Bus von oben, fährt nach rechts, 200 lang */
const BusOben = ({ farbe }) => (
  <g>
    <path d="M-92 -26H108V50H-92Z" fill="#1c1e21" />
    <path
      d="M-100 -34Q-102 -40 -92 -40H88Q102 -38 104 -20V20Q102 38 88 40H-92Q-102 40 -100 34Z"
      fill={farbe}
      {...strich}
    />
    <path d="M-100 20H104Q102 38 88 40H-92Q-102 40 -100 34Z" fill={ton(farbe, L, 0.3)} />
    <path d="M78 -32Q92 -28 93 -12V12Q92 28 78 32Q84 0 78 -32Z" fill="#26343a" {...duenn} />
    <path d="M86 -14L88 6" stroke="#8fa3a6" strokeWidth={4} strokeLinecap="round" />
    <path d="M-76 -20H-34V20H-76ZM10 -16H44V16H10Z" fill={ton(farbe, '#fff3d6', 0.24)} {...duenn} />
    <path
      d="M-68 -10H-42M-68 0H-42M-68 10H-42"
      stroke={ton(farbe, L, 0.5)}
      strokeWidth={4}
      strokeLinecap="round"
    />
    <path d="M84 -42V-54H94V-41M84 42V54H94V41" fill="#23282d" {...duenn} />
  </g>
);
/** Limousine der Autoprolls von oben, 170 lang: graue Haube, Heckflügel */
const LimoOben = () => (
  <g>
    <path d="M-74 -22H94V44H-74Z" fill="#1c1e21" />
    <path
      d="M-84 -26Q-84 -34 -72 -34H66Q86 -30 88 -12V12Q86 30 66 34H-72Q-84 34 -84 26Z"
      fill="#17615F"
      {...strich}
    />
    <path d="M40 -33H66Q86 -30 88 -12V12Q86 30 66 34H40Z" fill="#9aa09c" {...duenn} />
    <path d="M18 -28Q34 -24 38 0Q34 24 18 28L10 0Z" fill="#26343a" {...duenn} />
    <path d="M-34 -26H8V26H-34Z" fill="#23807c" {...duenn} />
    <path d="M-38 -26Q-54 -20 -54 0T-38 26Z" fill="#26343a" {...duenn} />
    <path d="M-98 -40H-82V40H-98Z" fill="#E9B628" {...strich} />
    <path d="M-82 -20H-70M-82 20H-70" {...strich} />
  </g>
);

/** Festivalbühne von oben, die offene Seite zeigt zur Straße */
const Festival = ({ x, y }) => (
  <g transform={`translate(${x} ${y}) rotate(-38)`}>
    <path d="M-150 -30H165V92H-150Z" fill="#232a19" />
    <path d="M-104 -78H104V-20H-104Z" fill="#8a5a34" {...strich} />
    <path d="M-60 -76V-22M-20 -76V-22M20 -76V-22M60 -76V-22" {...duenn} />
    <path d="M-160 -56L-112 -44V38H-160ZM160 -56L112 -44V38H160Z" fill="#7d2b2b" {...strich} />
    <path d="M-120 -42Q0 -58 120 -42V72Q0 84 -120 72Z" fill="#2f3b44" {...strich} />
    <text y={30} fontFamily="Blaka" fontSize={50} textAnchor="middle" fill="#efe6cc">
      Jeff Dich
    </text>
  </g>
);

const HAEUSER = [
  [560, 420, 92, 60, 12],
  [690, 350, 104, 64, -8],
  [850, 318, 88, 58, 6],
  [1180, 330, 98, 60, -14],
  [1310, 400, 90, 62, 20],
  [1420, 510, 96, 60, 78],
  [1350, 650, 108, 64, -24],
  [1210, 742, 90, 58, 10],
  [1050, 780, 100, 62, -4],
  [870, 770, 92, 58, 8],
  [700, 730, 104, 62, 18],
  [560, 640, 88, 60, -62],
  [470, 540, 90, 58, 84],
  [700, 540, 96, 62, -20],
  [1200, 560, 94, 60, 32],
  [1050, 640, 84, 56, -12],
  [800, 640, 86, 56, 14],
  [1040, 420, 86, 56, 24],
];
const ZIELE = ['Paris', 'Tokio', 'Lagos', 'New York', 'Lima', 'Oslo'];
const ANZAHL = 13;

export const Kreis = () => {
  const { m } = useLage();
  // Die Limousine steht in der Mitte der Einstellung unten rechts, alle fahren im Uhrzeigersinn
  const vorn = UMFANG * 0.17 + 190 * m;
  const abstand = UMFANG / (ANZAHL + 1);
  return (
    <Flaeche>
      <Rau kasten={[-40, -40, 2000, 1160]} fein={5} weit={34}>
        <path d="M-40 -40H1960V1120H-40Z" fill="#46502c" />
        <path
          d="M-40 -40H620Q420 90 300 60T-40 330ZM1960 700Q1800 760 1700 930T1330 1120H1960Z"
          fill="#5a6034"
          {...duenn}
        />
        <path
          d="M1960 -40V300Q1780 240 1700 120T1420 -40ZM-40 760Q120 800 200 960T420 1120H-40Z"
          fill="#3a4526"
          {...duenn}
        />
        {Array.from({ length: 210 }, (_, i) => (
          <path
            key={i}
            d={`M${z(`x${i}`) * 1920} ${z(`y${i}`) * 1080}q${8 + 12 * z(`l${i}`)} -7 ${20 + 16 * z(`l${i}`)} 0`}
            fill="none"
            stroke={i % 3 ? '#2c351b' : '#77803f'}
            strokeWidth={3.5}
            strokeLinecap="round"
          />
        ))}
        {/* Dorfstraßen */}
        <path
          d="M250 590Q620 470 940 540T1680 470M880 190Q960 380 940 540T1010 930"
          fill="none"
          stroke={L}
          strokeWidth={48}
        />
        <path
          d="M250 590Q620 470 940 540T1680 470M880 190Q960 380 940 540T1010 930"
          fill="none"
          stroke="#55574f"
          strokeWidth={38}
        />
        {/* Ringstraße, in drei Tagen blank gefahren */}
        <ellipse cx={MX} cy={MY} rx={RX} ry={RY} fill="none" stroke={L} strokeWidth={142} />
        <ellipse cx={MX} cy={MY} rx={RX} ry={RY} fill="none" stroke="#3a3c40" strokeWidth={130} />
        {[-26, 26].map((r) => (
          <ellipse
            key={r}
            cx={MX}
            cy={MY}
            rx={RX + r}
            ry={RY + r}
            fill="none"
            stroke="#24262a"
            strokeWidth={15}
          />
        ))}
        <ellipse
          cx={MX}
          cy={MY}
          rx={RX}
          ry={RY}
          fill="none"
          stroke="#d8d2bd"
          strokeWidth={6}
          strokeDasharray="48 38"
        />
        {HAEUSER.map(([x, y, b, t, dreh], i) => (
          <Haus
            key={i}
            {...{ x, y, b, t, dreh }}
            n={i}
            dach={['#39434b', '#4a3b3a', '#2f3b44', '#5a4038'][i % 4]}
          />
        ))}
        <Kirche x={900} y={450} />
        {[
          [610, 500, 26],
          [780, 420, 30],
          [1130, 460, 28],
          [1290, 540, 30],
          [1120, 710, 26],
          [940, 700, 24],
          [640, 800, 24],
          [90, 150, 44],
          [170, 90, 36],
          [60, 250, 32],
          [1860, 780, 46],
          [1880, 1030, 40],
          [1840, 90, 40],
          [1770, 60, 30],
          [70, 960, 42],
          [150, 1020, 32],
        ].map(([x, y, r], i) => (
          <Baum key={i} {...{ x, y, r }} n={i} />
        ))}
        <Festival x={1668} y={930} />
        {Array.from({ length: ANZAHL + 1 }, (_, i) => {
          const [, x, y, dreh] = auf(vorn - i * abstand);
          return (
            <g key={i} transform={`translate(${x} ${y}) rotate(${dreh})`}>
              {i ? <BusOben farbe={BUS[ZIELE[(i - 1) % 6]]} /> : <LimoOben />}
            </g>
          );
        })}
      </Rau>
    </Flaeche>
  );
};

/** Tafel voller Striche, je fünf ein Bündel; steht auf x/y. neu: Länge des letzten Strichs 0 bis 1 */
export const Rundentafel = ({ x, y, mass = 1, neu = 1 }) => (
  <Flaeche>
    <g transform={`translate(${x} ${y}) scale(${mass})`}>
      <path
        d="M-250 10L-190 -560M250 10L190 -560"
        stroke={L}
        strokeWidth={30}
        strokeLinecap="round"
      />
      <path
        d="M-250 10L-190 -560M250 10L190 -560"
        stroke="#7a5a38"
        strokeWidth={20}
        strokeLinecap="round"
      />
      <path d="M-330 -640Q0 -652 332 -638L328 -130Q0 -120 -326 -132Z" fill="#7a5a38" {...strich} />
      <path d="M-306 -616Q0 -627 308 -614L304 -154Q0 -145 -302 -156Z" fill="#1f3a30" {...strich} />
      <text x={-280} y={-566} fontFamily="Alata" fontSize={48} fill="#efe6cc">
        Runden
      </text>
      <g stroke="#efe6cc" strokeWidth={6} strokeLinecap="round">
        {/* 82 Bündel und ein Strich: 411 */}
        {Array.from({ length: 83 }, (_, i) => (
          <g
            key={i}
            transform={`translate(${-276 + (i % 11) * 52} ${-542 + Math.floor(i / 11) * 47}) scale(0.74) rotate(${(z(`t${i}`) - 0.5) * 8})`}
          >
            {i === 82 ? (
              <path d={`M0 ${46 - 44 * neu}L-2 46`} stroke="#E9B628" strokeWidth={9} />
            ) : (
              <>
                {[0, 1, 2, 3].map((k) => (
                  <path
                    key={k}
                    d={`M${k * 11} ${3 * z(`u${i}${k}`)}l${-3 + 5 * z(`v${i}${k}`)} 46`}
                  />
                ))}
                <path d="M-8 38L44 10" />
              </>
            )}
          </g>
        ))}
      </g>
    </g>
  </Flaeche>
);
