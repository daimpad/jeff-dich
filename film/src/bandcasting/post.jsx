import { memo } from 'react';
import { random } from 'remotion';
import { Flaeche } from '../danke-fuers-holz/helfer.jsx';
import { Teil } from '../musikwettbewerb/requisiten.jsx';
import { useLage } from '../weltstadt/lage.jsx';
import { L, duenn, strich, ton } from '../weltstadt/strich.js';
import { mitWeg, useRegie } from './leben.jsx';

/* Die Postflut der Geschichte „Bandcasting“: Platten, CDs, Kassetten, Pakete und Umschläge mit Bandnamen */

const kante = { ...strich, strokeWidth: 3.6 };
const PAPPE = { grund: '#b58550', hell: '#cda06a', tief: '#8f6538', dunkel: '#5f4022' };

/** Erfundene Bands aus dem Vorrat der Superfans: [Zeilen, Grund, Schrift, Größe] */
const HUELLEN = [
  [['GULLY', 'KINDER'], '#E9B628', '#002808', 34],
  [['GRIMM', 'GURKE'], '#12181a', '#8fc044', 36],
  [['ROTZ', 'AM STIEL'], '#8300E9', '#f2ead2', 30],
  [['KÜCHEN', 'PUNX'], '#E42441', '#f2ead2', 34],
  [['LAUWARMES', 'BIER'], '#0f4a46', '#E9B628', 25],
  [['PFAND', 'FLASCHE'], '#e6dcc0', '#8c1f30', 30],
  [['BETRAYED', 'BY MUTTI'], '#2a1836', '#E9B628', 27],
  [['MY DYING', 'DACKEL'], '#5a1420', '#e6dcc0', 28],
  [['ZWEIEINHALB', 'AKKORDE'], '#1f6f63', '#f2ead2', 22],
  [['THIS IS', 'SCHMERZ'], '#e6dcc0', '#12181a', 29],
];

const Rille = ({ r }) => <circle r={r} fill="none" stroke="#3b4447" strokeWidth={2.4} />;
/** Plattenhülle, Mitte 0/0, 150 breit; die Platte schaut oben heraus */
const Platte = ({ i }) => {
  const [zeilen, grund, schrift, gross] = HUELLEN[(Math.floor(i / 10) * 3 + i) % HUELLEN.length];
  return (
    <g>
      <g transform="translate(8 -34)">
        <circle r={66} fill="#171c1e" {...kante} />
        <Rille r={50} />
        <Rille r={38} />
      </g>
      <path d="M-76 -72L74 -77L78 73L-74 77Z" fill={grund} {...kante} />
      <path d="M-75 58L78 54L78 73L-74 77Z" fill={ton(grund, L, 0.35)} />
      <g
        fontFamily="Alata"
        fontSize={gross}
        fill={schrift}
        stroke={schrift}
        strokeWidth={1.2}
        textAnchor="middle"
      >
        <text y={-14} transform="rotate(-4)">
          {zeilen[0]}
        </text>
        <text y={gross * 0.95 - 14} transform="rotate(3)">
          {zeilen[1]}
        </text>
      </g>
    </g>
  );
};
export const CD = ({ i = 0, ...ort }) => (
  <Teil {...ort}>
    <Scheibe i={i} />
  </Teil>
);
const Scheibe = ({ i }) => {
  const farbe = ['#E9B628', '#8300E9', '#E42441', '#1f6f63'][i % 4];
  return (
    <g>
      <circle r={44} fill="#b9c4c2" {...kante} />
      <path d="M0 0L-30 -31A43 43 0 0 1 4 -43ZM0 0L30 31A43 43 0 0 1 -4 43Z" fill="#e2e8e2" />
      <circle r={29} fill={farbe} {...duenn} strokeWidth={2} />
      <path d="M-20 -8L18 -11M-16 12L16 10" stroke={L} strokeWidth={4} strokeLinecap="round" />
      <circle r={8} fill="#2b3234" {...duenn} strokeWidth={2} />
    </g>
  );
};
const Tonband = ({ i }) => (
  <g>
    <path d="M-52 -33L51 -35L54 32L-53 35Z" fill={i % 2 ? '#2f3a3e' : '#c9c2ae'} {...kante} />
    <path d="M-44 -26L43 -28L44 4L-44 6Z" fill={['#E9B628', '#E42441', '#8300E9'][i % 3]} />
    <path d="M-34 -16L30 -18" stroke={L} strokeWidth={4} strokeLinecap="round" />
    <circle cx={-20} cy={14} r={9} fill="#f2ead2" {...duenn} strokeWidth={2.4} />
    <circle cx={21} cy={13} r={9} fill="#f2ead2" {...duenn} strokeWidth={2.4} />
  </g>
);
const Paket = ({ i }) => {
  const b = 74 + (i % 4) * 14;
  const h = 52 + (i % 3) * 13;
  return (
    <g>
      <path
        d={`M${-b} ${-h + 3}L${b} ${-h}L${b + 3} ${h}L${-b + 2} ${h - 2}Z`}
        fill={PAPPE.grund}
        {...kante}
      />
      <path
        d={`M${-b} ${h * 0.6}L${b + 2} ${h * 0.56}L${b + 3} ${h}L${-b + 2} ${h - 2}Z`}
        fill={PAPPE.tief}
      />
      <path
        d={`M-14 ${-h + 2}L12 ${-h + 1}L13 ${h - 1}L-13 ${h - 1}Z`}
        fill="#d9b684"
        {...duenn}
        strokeWidth={2}
      />
      <path
        d={`M${b * 0.36} ${-h * 0.62}L${b * 0.86} ${-h * 0.66}L${b * 0.87} ${-h * 0.05}L${b * 0.37} 0Z`}
        fill="#e6dcc0"
        {...duenn}
        strokeWidth={2}
      />
      <path
        d={`M${b * 0.45} ${-h * 0.42}L${b * 0.76} ${-h * 0.44}M${b * 0.45} ${-h * 0.2}L${b * 0.66} ${-h * 0.22}`}
        stroke="#5a2418"
        strokeWidth={3}
        strokeLinecap="round"
      />
    </g>
  );
};
const Brief = ({ i }) => (
  <g>
    <path
      d="M-66 -40L64 -43L67 40L-65 43Z"
      fill={['#e6dcc0', '#d8c08c', '#c9c2ae'][i % 3]}
      {...kante}
    />
    <path d="M-65 -39L2 8L64 -42" fill="none" {...duenn} />
    <path
      d="M36 14L56 13L57 32L37 33Z"
      fill={['#E42441', '#8300E9', '#1f6f63'][i % 3]}
      {...duenn}
      strokeWidth={2}
    />
  </g>
);
const ARTEN = [Platte, Paket, Scheibe, Platte, Brief, Tonband, Paket, Platte, Brief, Scheibe];
export const Sendung = ({ i, art, ...ort }) => {
  const A =
    { platte: Platte, cd: Scheibe, band: Tonband, paket: Paket, brief: Brief }[art] ??
    ARTEN[i % ARTEN.length];
  return (
    <Teil {...ort}>
      <A i={i} />
    </Teil>
  );
};

/**
 * Eine Lage Post: hoehe(x) ist die Oberkante. Darunter liegt alles dicht bis unten.
 * Mehrere Lagen hintereinander, Figuren dazwischen, dann stecken sie darin.
 */
export const Lage = (props) => {
  const { film } = useLage();
  const { name, dunkel = 0 } = props;
  const r = useRegie(`lage-${name}`);
  const Inhalt = film ? Ruhig : Stapel;
  return (
    <Flaeche
      style={{
        ...(dunkel && { filter: `brightness(${1 - dunkel})` }),
        ...((r.x || r.y) && { transform: `translate(${r.x ?? 0}px, ${r.y ?? 0}px)` }),
      }}
    >
      <Inhalt {...props} />
    </Flaeche>
  );
};
const Stapel = ({ name, von = -60, bis = 1980, hoehe, unten = 1120, mass = 1, frei = [] }) => {
  const z = (n) => random(`post-${name}-${n}`);
  const schritt = 88 * mass;
  const stuecke = [];
  const reihen =
    Math.ceil(
      (unten - Math.min(...[0, 0.25, 0.5, 0.75, 1].map((u) => hoehe(von + (bis - von) * u)))) /
        (74 * mass),
    ) + 1;
  for (let r = 0; r < reihen; r += 1)
    for (let x = von + (r % 2) * schritt * 0.5; x <= bis; x += schritt) {
      const k = `${r}-${Math.round(x)}`;
      const px = x + (z(`x${k}`) - 0.5) * 40 * mass;
      const py = hoehe(px) + 46 * mass + r * 74 * mass + (z(`y${k}`) - 0.5) * 26 * mass;
      if (py > unten + 60) continue;
      if (frei.some(([a, b, c, d]) => px > a && px < b && py > c && py < d)) continue;
      stuecke.push({
        k,
        x: px,
        y: py,
        dreh: (z(`d${k}`) - 0.5) * (r ? 70 : 54),
        i: Math.floor(z(`i${k}`) * 60),
      });
    }
  const punkte = Array.from({ length: 25 }, (_, i) => von + ((bis - von) * i) / 24);
  return (
    <>
      <path
        d={`M${von} ${unten + 40}${punkte.map((x) => `L${x} ${hoehe(x) + 34 * mass}`).join('')}L${bis} ${unten + 40}Z`}
        fill={PAPPE.dunkel}
      />
      {stuecke.map(({ k, x, y, dreh, i }) => {
        const A = ARTEN[i % ARTEN.length];
        return (
          <g key={k} transform={`translate(${x} ${y}) rotate(${dreh}) scale(${mass})`}>
            <A i={i} />
          </g>
        );
      })}
    </>
  );
};
/** Im Film liegt der Stapel still: einmal rechnen, dann behalten */
const Ruhig = memo(Stapel, (a, b) => a.name === b.name);
/** Fliegende Post: Schwall von a nach b */
export const Schwall = ({
  name,
  von: [ax, ay],
  nach: [bx, by],
  zahl = 14,
  breit = 120,
  mass = 0.9,
}) => {
  const { film, t } = useLage();
  // tempo: Durchläufe je Sekunde; einmal: Anteil der Strecke, dann fliegt jedes Stück nur einmal
  const { tempo = 0.75, einmal, x = 0, y = 0, fort } = useRegie(`schwall-${name}`);
  if (fort) return null;
  return (
    <>
      {Array.from({ length: zahl }, (_, i) => {
        const z = (n) => random(`schwall-${name}-${i}-${n}`);
        const ruhe = (i + 0.5) / zahl;
        const u = einmal != null ? ruhe * einmal : film ? (ruhe + t * tempo) % 1 : ruhe;
        return (
          <Sendung
            key={i}
            i={Math.floor(z('i') * 60)}
            x={x + ax + (bx - ax) * u + (z('x') - 0.5) * breit}
            y={y + ay + (by - ay) * u * u + (z('y') - 0.5) * breit}
            dreh={(z('d') - 0.5) * 200 + (film ? t * (z('q') - 0.5) * 320 : 0)}
            mass={mass * (0.8 + 0.3 * z('m'))}
          />
        );
      })}
    </>
  );
};

/* ---------- Der schmuddelige Umschlag, das schmuddelige Paket ---------- */

const FLECK =
  'M-20 -4Q-24 -18 -8 -18Q4 -26 14 -14Q28 -10 20 4Q22 18 6 16Q-8 22 -14 12Q-28 8 -20 -4Z';
export const Schmuddelbrief = (lage) => {
  const r = useRegie('brief');
  return r.fort ? null : (
    <Teil {...mitWeg(lage, r)}>
      <path d="M-104 -62L-40 -66L98 -64L106 58L72 66L-98 64L-108 10Z" fill="#a9a184" {...strich} />
      <path d="M-104 44L106 38L106 58L72 66L-98 64Z" fill="#7d7659" />
      <path d="M-103 -60L4 14L98 -63" fill="none" {...strich} strokeWidth={4} />
      <g transform="translate(-58 28)" fill="#6a5a34">
        <path d={FLECK} />
      </g>
      <g transform="translate(66 -14) scale(0.6)" fill="#5d6b46">
        <path d={FLECK} />
      </g>
      <path d="M-20 22Q0 44 26 24Q34 6 12 2Q-16 0 -20 22Z" fill="#8c8a80" {...duenn} />
      <path
        d="M-20 14l-12 -8M-8 4l-6 -12M16 2l4 -13M28 16l13 -4M20 32l10 9M-6 36l-6 11"
        {...duenn}
        fill="none"
      />
      <path d="M70 34L94 32L96 52L73 54Z" fill="#8c1f30" {...duenn} />
    </Teil>
  );
};
/** Großes schmuddeliges Paket, Standpunkt unten. offen: aufgeplatzt, darin: was heraussteht */
export const Schmuddelpaket = ({ offen: auf, darin, ...lage }) => {
  const r = useRegie('paket');
  const ort = mitWeg(lage, r);
  const offen = r.zu ? false : auf;
  return (
    <>
      {offen && (
        <Teil {...ort}>
          <path d="M-300 4Q0 -20 310 4Q250 24 0 26Q-260 24 -300 4Z" fill="#12180f" />
          <path d="M-230 -270L220 -278L232 -20L-236 -16Z" fill="#3b2817" {...strich} />
          <path
            d="M-230 -270L-330 -330L-352 -180L-236 -120ZM220 -278L330 -330L352 -170L232 -110Z"
            fill={PAPPE.tief}
            {...strich}
          />
        </Teil>
      )}
      {darin}
      <Teil {...ort}>
        {offen ? (
          <>
            <path
              d="M-240 -118L-200 -96L-160 -124L-110 -90L-60 -112L-10 -84L50 -110L96 -88L150 -122L196 -96L238 -116L240 0L-242 2Z"
              fill="#a08250"
              {...strich}
            />
            <path d="M-242 -26L240 -30L240 0L-242 2Z" fill="#6e5630" />
          </>
        ) : (
          <>
            <path d="M-260 6Q0 -14 300 0Q250 22 0 24Q-240 22 -260 6Z" fill="#12180f" />
            <path d="M210 -290L290 -330L294 -40L214 0Z" fill="#6e5630" {...strich} />
            <path d="M-226 -286L-140 -334L290 -330L210 -290Z" fill="#bda06a" {...strich} />
            <path d="M-226 -286L210 -290L214 0L-222 2Z" fill="#a08250" {...strich} />
            <path d="M-224 -36L213 -42L214 0L-222 2Z" fill="#7d6238" />
            <path d="M-30 -290L20 -291L24 -1L-28 1Z" fill="#c9b684" {...duenn} />
            <g transform="translate(-130 -90) scale(1.7)" fill="#6a5a34">
              <path d={FLECK} />
            </g>
            <g transform="translate(150 -60) scale(1.1)" fill="#5d6b46">
              <path d={FLECK} />
            </g>
          </>
        )}
        <g transform={offen ? 'translate(0 -30) rotate(-3)' : 'translate(-6 -196) rotate(-4)'}>
          <path d="M-148 -32L146 -36L150 30L-146 34Z" fill="#E42441" {...strich} />
          <text
            y={20}
            textAnchor="middle"
            fontFamily="Alata"
            fontSize={52}
            letterSpacing={6}
            fill="#f2ead2"
          >
            EILPOST
          </text>
        </g>
      </Teil>
    </>
  );
};
