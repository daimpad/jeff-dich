import { random } from 'remotion';
import { Teil } from '../musikwettbewerb/requisiten.jsx';
import { blinzeln, useLage } from './lage.jsx';
import { L, duenn, strich, ton } from './strich.js';

/* Das Fabelwesen am Steuer: in jedem Bus dasselbe, nur die Fellfarbe wechselt */

const z = (n) => random(`fahrwesen-${n}`);
const dunkler = (f, a = 0.3) => ton(f, L, a);
const heller = (f, a = 0.25) => ton(f, '#fff3d6', a);
const kontur = { ...strich, strokeWidth: 3.8 };
const fein = { ...duenn, strokeWidth: 2.2 };

/** Umriss aus Fellbüscheln verschiedener Länge */
const zotteln = (cx, cy, rx, ry, spitzen, n) => {
  const b = (Math.PI * 2) / spitzen;
  const punkt = (w, r) =>
    `${(cx + Math.cos(w) * (rx + r)).toFixed(1)} ${(cy + Math.sin(w) * (ry + r)).toFixed(1)}`;
  return `M${Array.from({ length: spitzen }, (_, i) => {
    const w = i * b;
    const lang = 5 + (i % 3 ? 6 : 13) * z(`${n}r${i}`);
    return `${i ? 'L' : ''}${punkt(w, 0)}Q${punkt(w + b * 0.5, 1.5)} ${punkt(w + b * (0.75 + 0.4 * z(`${n}w${i}`)), lang)}`;
  }).join('')}Z`;
};
/** Fell aus kleinen Strähnen, die von (mx, my) weg und nach unten fallen, oben liegende verdecken die unteren */
const Fell = ({ cx, cy, rx, ry, mx = cx, my = cy, farbe, anzahl, n, lang = 15 }) => {
  const toene = [dunkler(farbe, 0.16), heller(farbe, 0.12), dunkler(farbe, 0.28), heller(farbe)];
  return Array.from({ length: anzahl }, (_, i) => {
    const [w, r] = [z(`${n}a${i}`) * Math.PI * 2, Math.sqrt(z(`${n}b${i}`)) * 0.93];
    return [cx + Math.cos(w) * r * rx, cy + Math.sin(w) * r * ry, i];
  })
    .sort((a, b) => b[1] - a[1])
    .map(([x, y, i]) => {
      const a =
        (Math.atan2(y - my + 46, x - mx) * 180) / Math.PI - 90 + 16 * (z(`${n}c${i}`) - 0.5);
      const l = lang * (0.7 + 0.6 * z(`${n}l${i}`));
      const schatten = y > cy + ry * 0.35 ? 0 : 1;
      return (
        <path
          key={i}
          transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(1)})`}
          d={`M-3.6 0Q-3 ${l * 0.6} ${1.5 + 2 * z(`${n}s${i}`)} ${l}Q3.4 ${l * 0.5} 3.6 0Z`}
          fill={toene[(i % 3) + (schatten && i % 5 === 0 ? 1 : 0)]}
        />
      );
    });
};

export const Auge = ({ x, y, r, blick = [0, 0], lid = 0.25, farbe }) => {
  const [bx, by] = [blick[0] * r * 0.42, blick[1] * r * 0.42 + r * 0.08];
  const kante = 2 * r * (2 * lid - 1);
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d={`M${-r * 1.15} ${r * 0.5}Q0 ${r * 1.75} ${r * 1.15} ${r * 0.5}`}
        fill="none"
        stroke={dunkler(farbe, 0.35)}
        strokeWidth={r * 0.2}
        strokeLinecap="round"
      />
      <circle r={r} fill="#f4ecd2" {...kontur} strokeWidth={3} />
      <path
        d={`M${-r * 0.95} ${r * 0.2}Q0 ${r * 1.25} ${r * 0.95} ${r * 0.2}Q${r * 0.7} ${r * 0.93} 0 ${r * 0.95}Q${-r * 0.7} ${r * 0.93} ${-r * 0.95} ${r * 0.2}Z`}
        fill="#cfc3a0"
      />
      <g transform={`translate(${bx} ${by})`}>
        <circle r={r * 0.56} fill="#E9B628" {...fein} />
        {Array.from({ length: 10 }, (_, i) => {
          const [c, s] = [Math.cos(i * 0.628) * r, Math.sin(i * 0.628) * r];
          return (
            <path
              key={i}
              d={`M${c * 0.34} ${s * 0.34}L${c * 0.5} ${s * 0.5}`}
              stroke="#9a6a14"
              strokeWidth={1.8}
              strokeLinecap="round"
            />
          );
        })}
        <circle r={r * 0.29} fill={L} />
        <circle cx={-r * 0.2} cy={-r * 0.22} r={r * 0.13} fill="#fffbe8" />
      </g>
      <path
        d={`M${-r - 1.5} 0A${r + 1.5} ${r + 1.5} 0 0 1 ${r + 1.5} 0Q0 ${kante} ${-r - 1.5} 0Z`}
        fill={farbe}
        {...kontur}
        strokeWidth={3}
      />
      <path
        d={`M${-r * 0.75} ${-r * 0.42}Q0 ${Math.min(-r * 0.72, kante * 0.5) - r * 0.18} ${r * 0.75} ${-r * 0.42}`}
        fill="none"
        stroke={dunkler(farbe, 0.4)}
        strokeWidth={2.2}
        strokeLinecap="round"
      />
    </g>
  );
};
const Braue = ({ x, y, b, dreh, farbe }) => (
  <path
    transform={`translate(${x} ${y}) rotate(${dreh})`}
    d={`M${-b} 5L${-b * 1.12} -3L${-b * 0.7} -4L${-b * 0.6} -12L${-b * 0.25} -7L0 -15L${b * 0.25} -7L${b * 0.65} -12L${b * 0.68} -4L${b * 1.1} -4L${b} 5Q0 -3 ${-b} 5Z`}
    fill={farbe}
    {...fein}
  />
);

const WESTE = '#1f3a2a';
const NAHT = ton(WESTE, '#fff3d6', 0.35);
/** Vierfingrige Pranke mit Krallen, Ballen und Fell am Handgelenk; Finger zeigen nach oben */
const Pranke = ({ x, y, farbe, dreh = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${dreh})`}>
    {[
      [-15, -10, -26, 0.9],
      [-5, -17, -8, 1.08],
      [6, -17, 8, 1.05],
      [16, -10, 27, 0.86],
    ].map(([fx, fy, w, g]) => (
      <g key={fx} transform={`translate(${fx} ${fy}) rotate(${w}) scale(${g})`}>
        <path d="M-2.6 -15Q0 -28 4 -16Z" fill="#efe6cc" {...fein} />
        <path
          d="M-6 8Q-8 -10 -5 -16Q0 -20 5.5 -16Q8 -8 6 8Z"
          fill={farbe}
          {...kontur}
          strokeWidth={3}
        />
        <path
          d="M-3 -7Q0 -5 4 -7M-3 -2Q0 0 4 -2"
          fill="none"
          stroke={dunkler(farbe, 0.35)}
          strokeWidth={1.8}
          strokeLinecap="round"
        />
      </g>
    ))}
    <path
      d="M-19 13L-23 20L-14 17L-10 25L-4 18L2 26L6 18L14 23L15 16L22 17L17 9Q24 -4 15 -11Q0 -17 -15 -11Q-24 -2 -19 13Z"
      fill={farbe}
      {...kontur}
      strokeWidth={3}
    />
    <path d="M-15 -9Q0 -14 15 -9Q18 -5 17 0Q0 -8 -17 0Q-18 -5 -15 -9Z" fill={heller(farbe)} />
    <path
      d="M-12 6q3 5 1 9M-3 8q3 5 1 9M7 7q3 5 1 8"
      fill="none"
      stroke={dunkler(farbe, 0.35)}
      strokeWidth={2}
      strokeLinecap="round"
    />
  </g>
);
/** Ärmel aus Fell: Umriss, Fläche, Lichtkante und Strähnen quer zum Arm */
const Fellarm = ({ punkte: [a, q, b], farbe, n }) => {
  const weg = `M${a}Q${q} ${b}`;
  const strähnen = Array.from({ length: 13 }, (_, i) => {
    const u = 0.06 + i * 0.07;
    const [x, y] = [0, 1].map(
      (k) =>
        (1 - u) ** 2 * a[k] +
        2 * u * (1 - u) * q[k] +
        u * u * b[k] +
        20 * (z(`${n}${i}${k}`) - 0.5),
    );
    const [dx, dy] = [0, 1].map((k) => 2 * (1 - u) * (q[k] - a[k]) + 2 * u * (b[k] - q[k]));
    const w = (Math.atan2(dy, dx) * 180) / Math.PI - 90;
    return (
      <path
        key={i}
        transform={`translate(${x} ${y}) rotate(${w + 14 * (i % 2 ? 1 : -1)})`}
        d="M-3.6 -7Q-3 4 1 10Q4 3 3.6 -7Z"
        fill={i % 2 ? dunkler(farbe, 0.2) : heller(farbe, 0.2)}
      />
    );
  });
  return (
    <>
      <path d={weg} fill="none" {...kontur} strokeWidth={41} />
      <path d={weg} fill="none" stroke={L} strokeWidth={46} strokeDasharray="3 13" />
      <path d={weg} fill="none" stroke={farbe} strokeWidth={33} strokeLinecap="round" />
      {strähnen}
    </>
  );
};
/** Dienstmütze mit Stoffkante, Kordel, Abzeichen und lackiertem Schirm; seitlich: Schirm nach links */
const Muetze = ({ y, seitlich }) => (
  <g transform={`translate(0 ${y})`}>
    <path
      d="M-51 0Q-68 -26 -45 -39Q-4 -57 43 -41Q68 -28 51 -2Q0 -14 -51 0Z"
      fill="#23434f"
      {...kontur}
    />
    <path d="M20 -47Q60 -38 60 -22Q58 -9 51 -2Q40 -6 31 -7Q42 -26 20 -47Z" fill="#162c35" />
    <path
      d="M-42 -33Q-4 -49 34 -39M-54 -18Q-50 -26 -42 -31"
      fill="none"
      stroke="#3f6b7a"
      strokeWidth={3}
      strokeLinecap="round"
    />
    <path
      d="M-56 -22Q-4 -42 58 -25"
      fill="none"
      stroke="#0f2028"
      strokeWidth={2}
      strokeDasharray="5 5"
    />
    <path d="M-51 0Q0 -15 51 -2L49 13Q0 -1 -49 14Z" fill="#E9B628" {...fein} />
    <path d="M-50 6Q0 -9 50 4" fill="none" stroke="#8f6a12" strokeWidth={3} strokeDasharray="4 4" />
    <g transform={seitlich ? 'translate(-26 2)' : undefined}>
      {/* Abzeichen: Haltestelle */}
      <path
        d="M-15 -21Q-15 -36 0 -36Q15 -36 15 -21Q14 -6 0 -5Q-14 -6 -15 -21Z"
        fill="#E9B628"
        {...fein}
      />
      <path
        d="M-5 -28V-13M5 -28V-13M-5 -20.500H5"
        fill="none"
        stroke="#1d3b24"
        strokeWidth={4}
        strokeLinecap="round"
      />
    </g>
    <path
      d={
        seitlich
          ? 'M-50 12Q-20 3 14 5Q0 14 -34 20Q-70 30 -88 22Q-78 14 -50 12Z'
          : 'M-46 13Q0 0 46 12Q40 27 0 24Q-40 28 -46 13Z'
      }
      fill="#12181c"
      {...kontur}
      strokeWidth={3}
    />
    <path
      d={seitlich ? 'M-76 19Q-52 14 -30 11' : 'M-34 15Q-14 8 8 9'}
      fill="none"
      stroke="#6d868b"
      strokeWidth={3}
      strokeLinecap="round"
    />
  </g>
);
const Stiefel = ({ x, farbe }) => (
  <g>
    <path d={`M${x - 20} -56L${x - 22} -14H${x + 22}L${x + 20} -56Z`} fill={farbe} {...kontur} />
    <path
      d={`M${x - 34} 0Q${x - 38} -24 ${x - 10} -25Q${x + 24} -26 ${x + 28} 0Z`}
      fill="#3a2b22"
      {...kontur}
    />
    <path
      d={`M${x - 34} -4H${x + 27}M${x - 14} -21l8 7M${x - 4} -22l8 7`}
      fill="none"
      stroke="#7a5a42"
      strokeWidth={2.4}
      strokeLinecap="round"
    />
  </g>
);
const Knopf = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={5.4} fill="#E9B628" {...fein} strokeWidth={1.8} />
    <path d="M-1.8 -1.5h.1M1.8 1.5h.1" stroke={L} strokeWidth={2} strokeLinecap="round" />
  </g>
);
const zahn = (x, y, b, h) =>
  `M${x - b} ${y}Q${x - b * 0.5} ${y + h * 0.7} ${x} ${y + h}Q${x + b * 0.6} ${y + h * 0.6} ${x + b} ${y}Z`;

/** Mund von x1 bis x2 an der Oberkante y, um auf geöffnet (0 bis 1) */
const Maul = ({ x1, x2, y, auf, zaehne }) => {
  const [m, b] = [(x1 + x2) / 2, x2 - x1];
  const tief = 6 + 38 * auf;
  return auf > 0.08 ? (
    <>
      <path
        d={`M${x1} ${y}Q${m} ${y - 8} ${x2} ${y}Q${x2 - b * 0.02} ${y + tief} ${m} ${y + tief}Q${x1 + b * 0.02} ${y + tief} ${x1} ${y}Z`}
        fill="#3a1420"
        {...kontur}
      />
      <path
        d={`M${m - b * 0.27} ${y + tief - 3}Q${m - b * 0.2} ${y + tief * 0.55} ${m} ${y + tief * 0.62}Q${m + b * 0.22} ${y + tief * 0.55} ${m + b * 0.27} ${y + tief - 3}Q${m} ${y + tief + 1} ${m - b * 0.27} ${y + tief - 3}Z`}
        fill="#b8475a"
      />
      <path
        d={zaehne
          .map(([u, h]) => zahn(x1 + b * u, y - 3.5, b * 0.052, Math.min(h, tief * 0.6)))
          .join('')}
        fill="#f4ecd2"
        {...fein}
        strokeWidth={1.8}
      />
    </>
  ) : (
    <>
      <path d={`M${x1 - 3} ${y - 2}Q${m} ${y + 15} ${x2 + 3} ${y - 2}`} fill="none" {...kontur} />
      <path
        d={zaehne
          .filter((_, i) => i % 2 === 0)
          .map(([u, h]) => {
            const v = y - 2 + 17 * 2 * u * (1 - u);
            return zahn(x1 + b * u, v, b * 0.05, -h * 0.9);
          })
          .join('')}
        fill="#f4ecd2"
        {...fein}
        strokeWidth={1.8}
      />
    </>
  );
};
const ZAEHNE = [
  [0.14, 15],
  [0.3, 9],
  [0.46, 10],
  [0.62, 9],
  [0.82, 16],
];

/**
 * Fabelwesen am Steuer. Steht auf 0/0, etwa 400 hoch.
 * ansicht: vorn, links oder rechts; rede: Mund offen (true oder 0 bis 1); hand: 'steuer' oder 'hoch'
 */
export const Fahrwesen = ({ farbe, ansicht = 'vorn', rede, hand = 'steuer', ...ort }) => {
  const { film, t } = useLage();
  const auf = Number(rede ?? 0);
  const zu = film ? blinzeln(t, z(farbe) * 3) : 0;
  const lid = (ruhe) => ruhe + (1 - ruhe) * zu;
  const nick = film ? 1.6 * Math.sin(t * 1.9 + z(farbe) * 6) + 2.5 * auf : 0;
  const [d, h] = [dunkler(farbe), heller(farbe)];
  const wink = film && hand === 'hoch' ? 8 * Math.sin(t * 5) : 0;

  if (ansicht === 'vorn') {
    return (
      <Teil {...ort}>
        <Stiefel x={-36} farbe={d} />
        <Stiefel x={38} farbe={d} />
        <path d={zotteln(0, -126, 84, 90, 46, 'kv')} fill={farbe} {...kontur} />
        <Fell cx={0} cy={-126} rx={84} ry={88} my={-240} farbe={farbe} anzahl={70} n="kf" />
        <path
          d="M-72 -176Q-88 -110 -74 -58Q0 -34 74 -58Q90 -110 72 -178Q0 -160 -72 -176Z"
          fill={WESTE}
          {...kontur}
        />
        <path
          d="M46 -170Q58 -110 42 -47Q62 -51 74 -58Q90 -110 72 -178Z"
          fill={dunkler(WESTE, 0.4)}
        />
        {/* Revers, Taschen, Nähte */}
        <path
          d="M-34 -170L-8 -120L-26 -112L-56 -160ZM34 -170L9 -120L27 -112L57 -161Z"
          fill={heller(WESTE, 0.12)}
          {...fein}
        />
        <path
          d="M-62 -92L-32 -88L-33 -80L-63 -84ZM62 -92L32 -88L33 -80L63 -84Z"
          fill={heller(WESTE, 0.12)}
          {...fein}
        />
        <path
          d="M-72 -66Q0 -43 72 -66M-61 -78L-59 -62M61 -78L59 -62"
          fill="none"
          stroke={NAHT}
          strokeWidth={1.8}
          strokeDasharray="5 5"
        />
        <path d="M-10 -166L10 -166L16 -98L0 -78L-15 -98Z" fill="#8300E9" {...fein} />
        <path d="M-11 -170L11 -170L8 -154L-8 -154Z" fill="#a94df0" {...fein} />
        <path
          d="M-8 -136L10 -146M-11 -118L12 -130M-12 -102L14 -114"
          stroke="#E9B628"
          strokeWidth={3}
        />
        <Knopf x={-20} y={-74} />
        <Knopf x={-19} y={-54} />
        <path d="M40 -142L68 -145L69 -131L41 -128Z" fill="#efe6cc" {...fein} />
        <path d="M45 -136L63 -138" stroke={L} strokeWidth={2.4} strokeLinecap="round" />
        {[-1, 1].map((s) => {
          const hoch = hand === 'hoch' && s > 0;
          return (
            <g key={s}>
              <Fellarm
                n={`av${s}`}
                farbe={farbe}
                punkte={
                  hoch
                    ? [
                        [76, -166],
                        [128, -170],
                        [124, -236],
                      ]
                    : [
                        [s * 74, -164],
                        [s * 122, -128],
                        [s * 62, -96],
                      ]
                }
              />
              <Pranke
                x={hoch ? 124 : s * 58}
                y={hoch ? -250 : -98}
                farbe={h}
                dreh={hoch ? 8 + wink : s * -40}
              />
            </g>
          );
        })}
        <g transform={`rotate(${nick * 0.6} 0 -200)`}>
          {[-1, 1].map((s) => (
            <g key={s} transform={s < 0 ? 'scale(-1 1)' : undefined}>
              <path
                d="M72 -324Q104 -352 122 -326Q136 -300 131 -262L136 -250L126 -246L126 -230L116 -232L108 -214L101 -230Q86 -238 82 -276Z"
                fill={d}
                {...kontur}
              />
              <path
                d="M88 -314Q108 -326 114 -298Q119 -266 108 -240Q96 -256 95 -284Z"
                fill={ton(farbe, '#7a2f45', 0.55)}
              />
              <path
                d="M100 -304q8 14 6 32M108 -300q6 14 4 30"
                fill="none"
                stroke={dunkler(farbe, 0.5)}
                strokeWidth={2}
                strokeLinecap="round"
              />
            </g>
          ))}
          <path d={zotteln(0, -272, 92, 78, 56, 'fv')} fill={farbe} {...kontur} />
          <Fell cx={0} cy={-276} rx={90} ry={74} my={-262} farbe={farbe} anzahl={150} n="gv" />
          {/* Schnauze mit Lichtfläche, Grübchen und Barthaaren */}
          <path
            d="M-62 -254Q-34 -274 0 -270Q38 -276 64 -252Q82 -214 44 -196Q0 -184 -46 -196Q-80 -216 -62 -254Z"
            fill={h}
            {...kontur}
            strokeWidth={3}
          />
          <path
            d="M-60 -218Q-50 -196 -8 -192Q40 -190 62 -216Q60 -202 44 -196Q0 -184 -46 -196Q-58 -203 -60 -218Z"
            fill={ton(h, L, 0.18)}
          />
          <path
            d="M-54 -246Q-36 -260 -22 -261M24 -262Q42 -262 56 -248"
            fill="none"
            stroke={heller(farbe, 0.5)}
            strokeWidth={4}
            strokeLinecap="round"
          />
          <Maul x1={-46} x2={48} y={-236} auf={auf} zaehne={ZAEHNE} />
          <path
            d="M-54 -244h.1M-61 -238h.1M-56 -231h.1M56 -244h.1M63 -238h.1M58 -231h.1"
            stroke={dunkler(farbe, 0.5)}
            strokeWidth={4}
            strokeLinecap="round"
          />
          <path
            d="M-62 -240L-92 -246M-63 -232L-94 -230M64 -240L94 -247M65 -232L96 -231"
            stroke={L}
            strokeWidth={1.8}
            strokeLinecap="round"
          />
          <path
            d="M-17 -262Q-16 -273 0 -274Q18 -273 19 -262Q17 -250 6 -246L1 -240L-4 -246Q-15 -250 -17 -262Z"
            fill="#33222c"
            {...fein}
          />
          <path
            d="M-9 -268Q0 -272 9 -269"
            fill="none"
            stroke="#8a6f7c"
            strokeWidth={3}
            strokeLinecap="round"
          />
          <path d="M-8 -256q3 -4 6 0M5 -256q3 -4 6 0" fill="none" stroke={L} strokeWidth={3} />
          <Auge x={-48} y={-297} r={20} blick={[0.4, 0.3]} lid={lid(0.34)} farbe={d} />
          <Auge x={52} y={-296} r={18} blick={[-0.5, 0.3]} lid={lid(0.42)} farbe={d} />
          <Auge x={2} y={-307} r={27} blick={[0, 0.2]} lid={lid(0.26)} farbe={d} />
          <Braue x={-52} y={-322} b={20} dreh={-9} farbe={dunkler(farbe, 0.5)} />
          <Braue x={56} y={-319} b={18} dreh={11} farbe={dunkler(farbe, 0.5)} />
          <Muetze y={-344} />
        </g>
      </Teil>
    );
  }
  // Seite, nach links gezeichnet
  const oben = hand === 'hoch';
  return (
    <Teil {...ort}>
      <g transform={ansicht === 'rechts' ? 'scale(-1 1)' : undefined}>
        <Stiefel x={-14} farbe={d} />
        <Stiefel x={26} farbe={d} />
        <path d={zotteln(8, -126, 68, 88, 44, 'ks')} fill={farbe} {...kontur} />
        <Fell cx={8} cy={-126} rx={68} ry={86} my={-240} farbe={farbe} anzahl={56} n="kt" />
        <path
          d="M-44 -178Q-66 -110 -52 -58Q0 -38 64 -56Q84 -110 60 -180Q6 -162 -44 -178Z"
          fill={WESTE}
          {...kontur}
        />
        <path
          d="M36 -172Q50 -110 34 -48Q54 -51 64 -56Q84 -110 60 -180Z"
          fill={dunkler(WESTE, 0.4)}
        />
        <path d="M-26 -172L-14 -124L-30 -112L-44 -168Z" fill={heller(WESTE, 0.12)} {...fein} />
        <path d="M-6 -92L30 -90L30 -81L-6 -83Z" fill={heller(WESTE, 0.12)} {...fein} />
        <path
          d="M-50 -66Q0 -47 64 -64M-4 -78L-2 -60M28 -76L29 -58M22 -170Q32 -110 20 -48"
          fill="none"
          stroke={NAHT}
          strokeWidth={1.8}
          strokeDasharray="5 5"
        />
        <path d="M-46 -170L-32 -168L-38 -94L-54 -82L-59 -104Z" fill="#8300E9" {...fein} />
        <path d="M-48 -174L-30 -171L-32 -156L-47 -158Z" fill="#a94df0" {...fein} />
        <path
          d="M-50 -140L-36 -146M-54 -122L-37 -130M-57 -104L-39 -112"
          stroke="#E9B628"
          strokeWidth={3}
        />
        <Knopf x={-28} y={-78} />
        <Knopf x={-27} y={-60} />
        <Fellarm
          n="as"
          farbe={farbe}
          punkte={
            oben
              ? [
                  [-10, -164],
                  [-78, -150],
                  [-92, -206],
                ]
              : [
                  [-10, -160],
                  [-60, -112],
                  [-110, -146],
                ]
          }
        />
        <Pranke
          x={oben ? -94 : -116}
          y={oben ? -220 : -150}
          farbe={h}
          dreh={oben ? -8 + wink : -76}
        />
        <g transform={`rotate(${-nick} 10 -200)`}>
          <path d={zotteln(6, -274, 80, 76, 54, 'fs')} fill={farbe} {...kontur} />
          <Fell
            cx={10}
            cy={-276}
            rx={77}
            ry={72}
            mx={-30}
            my={-262}
            farbe={farbe}
            anzahl={130}
            n="gs"
          />
          {/* Schnauze */}
          <path
            d="M-46 -270Q-84 -280 -106 -266Q-120 -254 -115 -232Q-106 -198 -62 -198Q-14 -196 -12 -232Q-16 -262 -46 -270Z"
            fill={h}
            {...kontur}
          />
          <path
            d="M-108 -216Q-90 -204 -58 -204Q-24 -204 -13 -224Q-14 -198 -62 -198Q-96 -198 -108 -216Z"
            fill={ton(h, L, 0.18)}
          />
          <path
            d="M-84 -266Q-62 -270 -44 -261"
            fill="none"
            stroke={heller(farbe, 0.5)}
            strokeWidth={4}
            strokeLinecap="round"
          />
          <Maul x1={-107} x2={-35} y={-231} auf={auf * 0.85} zaehne={ZAEHNE} />
          <path
            d="M-32 -246h.1M-25 -239h.1M-34 -238h.1M-24 -230h.1"
            stroke={dunkler(farbe, 0.5)}
            strokeWidth={4}
            strokeLinecap="round"
          />
          <path
            d="M-28 -243L8 -250M-26 -234L10 -232"
            stroke={L}
            strokeWidth={1.8}
            strokeLinecap="round"
          />
          <path
            d="M-124 -258Q-124 -273 -108 -274Q-92 -273 -91 -262Q-94 -250 -106 -248Q-120 -247 -124 -258Z"
            fill="#33222c"
            {...fein}
          />
          <path
            d="M-116 -267Q-108 -271 -100 -268"
            fill="none"
            stroke="#8a6f7c"
            strokeWidth={3}
            strokeLinecap="round"
          />
          <path d="M-116 -257q3 -5 7 -1" fill="none" stroke={L} strokeWidth={3} />
          <Auge x={-57} y={-293} r={18} blick={[-0.7, 0.2]} lid={lid(0.34)} farbe={d} />
          <Auge x={-17} y={-305} r={26} blick={[-0.6, 0.2]} lid={lid(0.26)} farbe={d} />
          <Braue x={-62} y={-317} b={15} dreh={-4} farbe={dunkler(farbe, 0.5)} />
          {/* Schlappohr */}
          <path
            d="M40 -322Q74 -342 88 -314Q97 -290 92 -262L98 -252L88 -246L86 -230L76 -230L64 -210L57 -226Q44 -240 44 -276Z"
            fill={d}
            {...kontur}
          />
          <path
            d="M56 -312Q74 -320 78 -294Q80 -262 68 -238M56 -290q8 16 5 34M88 -292q2 14 -1 26"
            fill="none"
            stroke={dunkler(farbe, 0.5)}
            strokeWidth={2.4}
            strokeLinecap="round"
          />
          <Muetze y={-342} seitlich />
        </g>
      </g>
    </Teil>
  );
};
