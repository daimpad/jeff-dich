import { random } from 'remotion';
import { Flaeche, Ort } from '../danke-fuers-holz/helfer.jsx';
import { BuehneFern, Wiesenblick } from '../klo-vier/kulissen.jsx';
import { Rau } from '../weltstadt/requisiten.jsx';
import { L, duenn, strich, ton } from '../weltstadt/strich.js';

/* Orte der Geschichte „Der Reifen“: Kornfeld am Boden und von oben, Hügel, Rückseite der Bühne */

const z = (n) => random(`der-reifen-${n}`);
const KORN = {
  tag: { grund: '#b98a34', tief: '#7f5a22', hell: '#dcb45a', platt: '#cfa24a', erde: '#5a4322' },
  nacht: { grund: '#4c4a2a', tief: '#26301f', hell: '#716a3c', platt: '#615c36', erde: '#1a2219' },
};

/** Ein stehender Halm mit Ähre, Fuß bei x/y */
const halm = (x, y, h, neige) =>
  `M${x} ${y}Q${x + neige * 0.3} ${y - h * 0.6} ${x + neige} ${y - h}`;
const Halme = ({ von, bis, y, hoehe, dichte = 13, farbe, name }) => (
  <g strokeLinecap="round" fill="none">
    {Array.from({ length: Math.round((bis - von) / dichte) }, (_, i) => {
      const x = von + i * dichte + (z(`${name}x${i}`) - 0.5) * dichte;
      const h = hoehe * (0.82 + 0.34 * z(`${name}h${i}`));
      const n = (z(`${name}n${i}`) - 0.35) * hoehe * 0.3;
      const f = i % 3 ? farbe.grund : farbe.hell;
      const a = [x + n, y - h];
      const g = hoehe / 120;
      return (
        <g key={i}>
          <path d={halm(x, y, h, n)} stroke={L} strokeWidth={6.5 * g} />
          <path d={halm(x, y, h, n)} stroke={f} strokeWidth={3 * g} />
          <path
            d={`M${a[0]} ${a[1] + 8 * g}Q${a[0] - 11 * g} ${a[1] - 14 * g} ${a[0] + 3 * g} ${a[1] - 38 * g}Q${a[0] + 14 * g} ${a[1] - 14 * g} ${a[0]} ${a[1] + 8 * g}Z`}
            fill={f}
            stroke={L}
            strokeWidth={2.4 * g}
          />
          {hoehe > 300 && (
            <path
              d={[-26, -18, -10, -2]
                .map((k) => {
                  const m = a[1] + k * g;
                  return `M${a[0] - 7 * g} ${m - 4 * g}L${a[0] + g} ${m + 2 * g}L${a[0] + 9 * g} ${m - 4 * g}`;
                })
                .join('')}
              stroke={L}
              strokeWidth={1.5 * g}
            />
          )}
        </g>
      );
    })}
  </g>
);

/** Kornwand quer durchs Bild, etwa als Vordergrund */
export const Kornrand = ({
  y = 1100,
  hoehe = 190,
  von = -20,
  bis = 1940,
  zeit = 'tag',
  name = 'r',
  dichte = 19,
}) => (
  <Flaeche>
    <Halme von={von} bis={bis} y={y} hoehe={hoehe} dichte={dichte} farbe={KORN[zeit]} name={name} />
  </Flaeche>
);

/** Kornfeld vom Boden aus; der Kreis liegt als plattgewalzte Fläche darin, hinten Steiningen. buehne: steht in der Mitte. */
export const Kornfeld = ({ zeit = 'tag', buehne = true, stehend, children }) => {
  const f = KORN[zeit];
  return (
    <Wiesenblick zeit={zeit}>
      <Flaeche>
        <path d="M-20 560Q500 536 960 542T1940 552V1100H-20Z" fill={f.tief} {...strich} />
        <Halme von={-20} bis={1940} y={606} hoehe={56} dichte={9} farbe={f} name="fern" />
        <path d="M-20 640Q300 596 960 592T1940 636V1100H-20Z" fill={f.platt} {...strich} />
        {Array.from({ length: 8 }, (_, i) => {
          const u = i / 7;
          const [rx, ry, cy] = [420 + 1050 * u, 26 + 330 * u, 650 + 130 * u];
          return (
            <path
              key={i}
              d={`M${960 - rx} ${cy}A${rx} ${ry} 0 0 0 ${960 + rx} ${cy}`}
              fill="none"
              stroke={i % 2 ? f.tief : f.grund}
              strokeWidth={4 + 7 * u}
            />
          );
        })}
        {Array.from({ length: 170 }, (_, i) => {
          const [x, u] = [z(`lx${i}`) * 1920, z(`ly${i}`)];
          const y = 618 + u * 450;
          const l = 14 + 50 * u;
          return (
            <path
              key={i}
              d={`M${x} ${y}q${l / 2} ${((x - 960) / 960) * -6} ${l} ${((960 - x) / 960) * 9 * u}`}
              fill="none"
              stroke={i % 3 ? f.hell : f.tief}
              strokeWidth={2 + 2.4 * u}
              strokeLinecap="round"
            />
          );
        })}
      </Flaeche>
      {buehne && <BuehneFern x={960} y={690} mass={0.36} />}
      {children}
      {stehend && <Kornrand zeit={zeit} />}
    </Wiesenblick>
  );
};

/* ---------- Von oben ---------- */

const DAECHER = [
  [0, 0, 92, 60, -8],
  [118, -26, 84, 56, 12],
  [236, 12, 96, 58, -4],
  [60, 96, 88, 58, 20],
  [190, 104, 110, 62, 4],
  [330, 84, 84, 56, -14],
  [366, -34, 80, 54, 8],
];
/** Steiningen von oben, am Bildrand */
const DorfOben = ({ x, y, zeit, mass = 1 }) => {
  const f = (farbe) => (zeit === 'tag' ? farbe : ton(farbe, '#0b1a1c', 0.5));
  return (
    <g transform={`translate(${x} ${y}) scale(${mass})`}>
      {DAECHER.map(([a, b, w, h, d], i) => (
        <g key={i} transform={`translate(${a} ${b}) rotate(${d})`}>
          <path
            d={`M${w * 0.5 + 8} ${-h / 2 + 10}V${h / 2 + 12}H${-w / 2 + 12}V${h / 2}Z`}
            fill={L}
          />
          <rect
            x={-w / 2}
            y={-h / 2}
            width={w}
            height={h / 2}
            fill={f(i % 3 ? '#3c4148' : '#9a4030')}
            {...strich}
          />
          <rect
            x={-w / 2}
            y={0}
            width={w}
            height={h / 2}
            fill={f(i % 3 ? '#2a2e34' : '#6e2c22')}
            {...strich}
          />
          {zeit === 'nacht' && i % 2 === 0 && (
            <rect x={-w / 2 - 12} y={8} width={9} height={14} fill="#E9B628" />
          )}
        </g>
      ))}
      {/* Kirche mit spitzem Turm */}
      <g transform="translate(150 40) rotate(8)">
        <rect x={-20} y={-24} width={120} height={48} fill={f('#30343b')} {...strich} />
        <path d="M-20 0H100" {...strich} />
        <path d="M-64 -24L-16 -24L-16 24L-64 24Z" fill={f('#23262c')} {...strich} />
        <path d="M-64 -24L-16 24M-16 -24L-64 24" {...duenn} />
      </g>
    </g>
  );
};
/** Bühne auf dem Anhänger von oben, Mitte 0/0 */
const BuehneOben = ({ zeit }) => {
  const f = (farbe) => (zeit === 'tag' ? farbe : ton(farbe, '#0b1a1c', 0.42));
  return (
    <g transform="rotate(-6)">
      <path d="M-104 -50L112 -50L122 66L-94 70Z" fill={L} />
      <path d="M-108 34L108 34L108 62L-108 62Z" fill={f('#7a5836')} {...strich} />
      <path d="M-114 -60L114 -60L114 34L-114 34Z" fill={f('#1f4a33')} {...strich} />
      <path d="M-114 -14L114 -14L114 34L-114 34Z" fill={f('#143423')} />
      <path d="M-114 -14H114M-58 -60V34M0 -60V34M58 -60V34" {...duenn} />
      <text x={0} y={18} textAnchor="middle" fontFamily="Blaka" fontSize={35} fill={f('#f3ead2')}>
        Jeff Dich
      </text>
      {[-1, 1].map((s) => (
        <path
          key={s}
          d={`M${s * 120} -14L${s * 168} -6L${s * 166} 30L${s * 120} 34Z`}
          fill={f('#c8502c')}
          {...strich}
        />
      ))}
    </g>
  );
};
/** Trecker von oben, fährt nach rechts, Mitte 0/0; rad: das vierte Rad ist dran */
export const TreckerOben = ({ zeit = 'tag', rad, x = 0, y = 0, dreh = 0, mass = 1 }) => {
  const f = (farbe) => (zeit === 'tag' ? farbe : ton(farbe, '#0b1a1c', 0.3));
  return (
    <g transform={`translate(${x} ${y}) rotate(${dreh}) scale(${mass})`}>
      {[
        [-34, -34, 44, 18],
        ...(rad ? [[-34, 34, 44, 18]] : []),
        [40, -26, 26, 12],
        [40, 26, 26, 12],
      ].map(([a, b, w, h]) => (
        <g key={`${a}${b}`}>
          <rect
            x={a - w / 2}
            y={b - h / 2}
            width={w}
            height={h}
            rx={4}
            fill={f('#1b2023')}
            {...strich}
          />
          <path
            d={`M${a - w / 4} ${b - h / 2}V${b + h / 2}M${a} ${b - h / 2}V${b + h / 2}M${a + w / 4} ${b - h / 2}V${b + h / 2}`}
            {...duenn}
          />
        </g>
      ))}
      <path d="M-34 -40V40M40 -30V30" {...strich} strokeWidth={9} />
      <path d="M-58 -20L14 -20L62 -15L66 0L62 15L14 20L-58 20Z" fill={f('#5a6e36')} {...strich} />
      <path d="M62 -15L66 0L62 15L22 9L40 0L22 -9Z" fill={f('#e8742c')} {...duenn} />
      <path d="M-50 -15L-14 -15L-14 15L-50 15Z" fill={f('#2c2f2a')} {...duenn} />
      {/* der Bauer mit Hut */}
      <circle cx={-30} cy={0} r={15} fill={f('#c9a25a')} {...strich} />
      <circle cx={-30} cy={0} r={8} fill={f('#a3803e')} {...duenn} />
      <circle cx={24} cy={-10} r={5} fill={f('#8d9698')} {...duenn} />
    </g>
  );
};

/** Feld von oben: kreis 0 bis 1 ist der Anteil der gefahrenen Runde. buehne steht in der Mitte 960/540. */
export const FeldOben = ({ zeit = 'tag', kreis = 1, buehne = true, zweiter, children }) => {
  const f = KORN[zeit];
  const gras = zeit === 'tag' ? '#4d5630' : '#16291f';
  const ringe = kreis >= 1 ? [330, 290, 250, 210, 170] : [330, 290];
  const bogen = (r, u) => {
    const w = u * Math.PI * 2 - Math.PI / 2;
    return `M960 ${540 - r}A${r} ${r} 0 ${u > 0.5 ? 1 : 0} 1 ${960 + r * Math.cos(w)} ${540 + r * Math.sin(w)}`;
  };
  return (
    <>
      <Flaeche>
        <rect x={-20} y={-20} width={1960} height={1120} fill={gras} />
        <Rau kasten={[-40, -40, 2000, 1160]} fein={9}>
          <path
            d="M250 -30L1960 -30L1960 840L1610 1110L330 1110L190 700Z"
            fill={f.grund}
            {...strich}
          />
          {/* Drillreihen */}
          {Array.from({ length: 330 }, (_, i) => {
            const x = 270 + z(`ox${i}`) * 1650;
            const y = z(`oy${i}`) * 1080;
            if (y > 840 && x > 1600) return null;
            if (x < 340 && y > 600) return null;
            const l = 24 + 46 * z(`ol${i}`);
            return (
              <path
                key={i}
                d={`M${x} ${y}l${l * 0.34} ${l}`}
                stroke={i % 3 ? f.hell : f.tief}
                strokeWidth={4}
                strokeLinecap="round"
              />
            );
          })}
          {/* Feldweg */}
          <path d="M-20 860Q120 800 176 700T230 -30" fill="none" stroke={L} strokeWidth={60} />
          <path
            d="M-20 860Q120 800 176 700T230 -30"
            fill="none"
            stroke={zeit === 'tag' ? '#8b7448' : '#3b3a2b'}
            strokeWidth={50}
          />
          {/* der Kreis */}
          {kreis >= 1 && (
            <circle cx={960} cy={540} r={352} fill={f.platt} stroke={L} strokeWidth={6} />
          )}
          {kreis < 1 && (
            <>
              <path d={bogen(310, kreis)} fill="none" stroke={L} strokeWidth={94} />
              <path d={bogen(310, kreis)} fill="none" stroke={f.platt} strokeWidth={84} />
            </>
          )}
          {ringe.map((r, i) => (
            <path
              key={r}
              d={kreis >= 1 ? `M960 ${540 - r}A${r} ${r} 0 1 1 959 ${540 - r}` : bogen(r, kreis)}
              fill="none"
              stroke={i % 2 ? f.hell : f.tief}
              strokeWidth={i % 2 ? 7 : 11}
              strokeDasharray={i % 2 ? '46 15' : undefined}
            />
          ))}
          {kreis >= 1 && (
            <circle cx={960} cy={540} r={142} fill={gras} stroke={L} strokeWidth={5} />
          )}
          {zweiter}
        </Rau>
        {buehne && (
          <g transform="translate(960 540)">
            <BuehneOben zeit={zeit} />
          </g>
        )}
        <DorfOben x={1560} y={900} zeit={zeit} mass={0.92} />
      </Flaeche>
      {children}
    </>
  );
};

/* ---------- Hügel und Bühnenrückwand ---------- */

/** Kuppe über dem Konzert: Kante links oben, der Hang fällt nach rechts zur Bühne hin ab */
export const Huegel = ({ children }) => (
  <Wiesenblick>
    <BuehneFern x={1400} y={800} mass={0.52} />
    <Flaeche>
      <Rau kasten={[-40, 300, 2000, 820]}>
        <path
          d="M-20 520Q260 470 520 500Q700 530 820 700T1180 940T1940 1010V1100H-20Z"
          fill="#3d4326"
          {...strich}
        />
        <path d="M-20 700Q260 640 500 680T900 960T1180 1100H-20Z" fill="#2f351f" />
        {Array.from({ length: 60 }, (_, i) => {
          const x = z(`hx${i}`) * 780;
          const y = 540 + z(`hy${i}`) * 500 + (x > 520 ? (x - 520) * 0.9 : 0);
          return (
            <path
              key={i}
              d={`M${x} ${y}q14 -5 34 2`}
              fill="none"
              stroke={i % 3 ? '#5d6434' : '#191f14'}
              strokeWidth={4}
              strokeLinecap="round"
            />
          );
        })}
      </Rau>
    </Flaeche>
    {children}
  </Wiesenblick>
);

/** Rückseite der Bühne: Plane, Gerüst, Kabel. Standlinie etwa 900 */
export const BuehneHinten = ({ x = 1450, y = 900, mass = 1 }) => (
  <Ort x={x} y={y} mass={mass}>
    <Flaeche>
      <Rau kasten={[-560, -720, 1120, 760]}>
        <path d="M-520 -470Q0 -720 520 -470L500 -430L-500 -430Z" fill="#1f3a2c" {...strich} />
        <path d="M-480 -440L480 -440L480 -90L-480 -90Z" fill="#2a3138" {...strich} />
        {[-400, -290, -170, -60, 60, 180, 290, 400].map((a, i) => (
          <path
            key={a}
            d={`M${a} -436Q${a + (i % 2 ? 14 : -14)} -260 ${a} -94`}
            fill="none"
            {...duenn}
            stroke="#14191d"
            strokeWidth={9}
          />
        ))}
        <path d="M-500 -100L500 -100L500 -52L-500 -52Z" fill="#6b4a2c" {...strich} />
        <path d="M-500 -52L500 -52L490 0L-490 0Z" fill="#14181a" {...strich} />
        {[-490, -245, 0, 245, 490].map((a) => (
          <g key={a}>
            <path d={`M${a} 4V-452`} {...strich} strokeWidth={19} />
            <path d={`M${a} 4V-452`} stroke="#8d9698" strokeWidth={9} />
          </g>
        ))}
        {[-490, 245].map((a) => (
          <g key={a}>
            <path
              d={`M${a} -100L${a + 245} -440M${a + 245} -100L${a} -440`}
              {...strich}
              strokeWidth={14}
            />
            <path
              d={`M${a} -100L${a + 245} -440M${a + 245} -100L${a} -440`}
              stroke="#6f7a7d"
              strokeWidth={6}
            />
          </g>
        ))}
        <path d="M-120 -4Q-60 -40 20 -14T190 -6" fill="none" {...strich} strokeWidth={9} />
      </Rau>
    </Flaeche>
  </Ort>
);
