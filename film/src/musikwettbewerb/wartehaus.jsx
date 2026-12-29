import { Img, staticFile } from 'remotion';
import { Flaeche } from '../danke-fuers-holz/helfer.jsx';
import { Umgebung } from '../Umgebung.jsx';

/* Die Haltestelle als richtiges Wartehäuschen: Bretterwand, Fenster, lange Bank, Fahrplan. Dazu das Festivalplakat. */

const L = '#0b1113';
const strich = { stroke: L, strokeWidth: 3, strokeLinejoin: 'round', strokeLinecap: 'round' };
const TON = {
  nacht: {
    wand: ['#1c3f37', '#1a3a33', '#1e443b', '#19372f'],
    fuge: '#0f2420',
    faser: '#28544a',
    schatten: '#142c27',
    holz: ['#5a422b', '#46331f', '#73563a'],
    eisen: ['#4f5455', '#343a3c'],
    papier: ['#8f8b78', '#5f5c4f', '#a9a48f'],
    himmel: ['#16241f', '#22392e', '#122119'],
    rahmen: '#2c3338',
    akzent: '#a8851f',
  },
  tag: {
    wand: ['#3c6b5a', '#386454', '#417262', '#355f50'],
    fuge: '#1f3d33',
    faser: '#528572',
    schatten: '#2a4d41',
    holz: ['#8a6743', '#6d4f31', '#a88258'],
    eisen: ['#7b8385', '#565d5f'],
    papier: ['#e0d8bd', '#8d8774', '#f1ebd6'],
    himmel: ['#c79a6c', '#6c6a48', '#454a2e'],
    rahmen: '#4a5257',
    akzent: '#c99b22',
  },
};
/** Wiederholbare Unregelmäßigkeit zwischen -1 und 1 */
const wackel = (i) => Math.sin(i * 12.9898) * Math.cos(i * 4.1414);

const LINKS = 562;
const RECHTS = 1280;
const OBEN = 413;
const UNTEN = 797;
const BRETT = 42;

const Bretterwand = ({ t }) => (
  <g>
    {Array.from({ length: Math.ceil((RECHTS - LINKS) / BRETT) }, (_, i) => {
      const x = LINKS + i * BRETT;
      const b = Math.min(BRETT, RECHTS - x);
      const [w, v] = [wackel(i + 1), wackel(i + 7)];
      return (
        <g key={x}>
          <path
            d={`M${x} ${OBEN}H${x + b}V${UNTEN}H${x}Z`}
            fill={t.wand[Math.floor(Math.abs(w) * 3.99)]}
          />
          <path
            d={`M${x + 11 + v * 4} ${OBEN + 40 + w * 30}q${w * 5} 70 ${v * 3} ${130 + v * 40}M${x + 25 + w * 5} ${590 + v * 40}q${v * 4} 60 ${w * 3} ${110 + w * 30}`}
            fill="none"
            stroke={t.faser}
            strokeWidth={1.8}
            strokeLinecap="round"
          />
          <path
            d={`M${x} ${OBEN}q${w * 2} 190 ${v} ${UNTEN - OBEN}`}
            fill="none"
            stroke={t.fuge}
            strokeWidth={2.6}
          />
          <path
            d={`M${x + 20} ${OBEN + 26}h.1M${x + 20} ${UNTEN - 14}h.1`}
            stroke={L}
            strokeWidth={4.4}
            strokeLinecap="round"
          />
        </g>
      );
    })}
    {/* Schatten des Dachs und des linken Pfeilers */}
    <path
      d={`M${LINKS} ${OBEN}H${RECHTS}V${OBEN + 24}Q940 ${OBEN + 34} ${LINKS + 30} ${OBEN + 27}L${LINKS + 24} ${UNTEN}H${LINKS}Z`}
      fill={t.schatten}
    />
    <path d={`M${LINKS} ${UNTEN}H${RECHTS}`} {...strich} strokeWidth={4} />
  </g>
);

const Fenster = ({ t }) => (
  <g>
    <path d="M1020 474L1236 470L1238 640L1018 642Z" fill={t.holz[1]} {...strich} />
    <path d="M1032 486L1225 483L1226 628L1031 630Z" fill={t.himmel[0]} />
    <path
      d="M1032 574Q1080 548 1122 562Q1172 540 1226 566V628L1031 630Z"
      fill={t.himmel[1]}
      stroke={L}
      strokeWidth={2}
    />
    <path
      d="M1031 630V604l8 -20 8 18 7 -34 11 34 9 -16 8 20 12 -42 13 40 9 -14 10 18 11 -30 10 28 12 -12 9 14 10 -38 13 40 9 -18 9 20 8 -10V628Z"
      fill={t.himmel[2]}
    />
    <path
      d="M1050 486L1036 536V486ZM1092 485L1040 616 1050 616 1106 485Z"
      fill={t.papier[2]}
      opacity={0.16}
    />
    <path d="M1032 486L1225 483L1226 628L1031 630Z" fill="none" {...strich} strokeWidth={2.4} />
    <path
      d="M1124 485L1132 485L1133 629L1125 629Z"
      fill={t.holz[0]}
      {...strich}
      strokeWidth={2.2}
    />
    <path d="M1010 641L1246 638L1250 653L1007 656Z" fill={t.holz[0]} {...strich} />
    <path d="M1016 645L1160 643" stroke={t.holz[2]} strokeWidth={2} strokeLinecap="round" />
  </g>
);

/** Aushang hinter Glas: Fahrplan mit genau einer Fahrt */
const Fahrplan = ({ t }) => (
  <g transform="translate(944 480)">
    <path d="M-2 0L58 -2L60 124L-1 126Z" fill={t.rahmen} {...strich} />
    <path d="M5 7L52 5L53 117L6 119Z" fill={t.papier[0]} />
    <path d="M5 7L52 5L52 24L5 26Z" fill={t.akzent} />
    <text x={28.5} y={20} fontFamily="Alata" fontSize={11} textAnchor="middle" fill={L}>
      Fahrplan
    </text>
    <path
      d="M11 36h36M11 47h36M11 58h36M11 69h36M11 80h36M11 91h36M24 32v64"
      stroke={t.papier[1]}
      strokeWidth={1.4}
    />
    <text x={27} y={56} fontFamily="Alata" fontSize={9} fill={L}>
      7:12
    </text>
    <path d="M12 104h26M12 110h18" stroke={t.papier[1]} strokeWidth={2.2} />
    <path d="M44 9L22 74 28 74 50 9Z" fill={t.papier[2]} opacity={0.35} />
  </g>
);

const Bank = ({ t }) => {
  const latte = (y, h, links = 654, rechts = 1000) => (
    <g key={y}>
      <path
        d={`M${links} ${y + 1}L${rechts} ${y - 1}L${rechts + 2} ${y + h}L${links - 2} ${y + h + 1}Z`}
        fill={t.holz[0]}
        {...strich}
      />
      <path
        d={`M${links + 14} ${y + 4}Q820 ${y + 2} ${rechts - 50} ${y + 4}`}
        fill="none"
        stroke={t.holz[2]}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
      <path
        d={`M${links + 50} ${y + h * 0.58}q60 3 130 0M${links + 220} ${y + h * 0.66}q50 -3 96 0`}
        fill="none"
        stroke={t.holz[1]}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
    </g>
  );
  return (
    <g>
      {/* Schatten an der Wand */}
      <path d="M664 640H1004V792H676V700H664Z" fill={t.schatten} />
      {[700, 954].map((x) => (
        <g key={x}>
          <path
            d={`M${x - 5} 616L${x + 5} 616L${x + 4} 730L${x - 6} 730ZM${x - 14} 752L${x - 4} 752L${x - 8} 838L${x - 18} 838ZM${x + 12} 752L${x + 21} 752L${x + 25} 838L${x + 15} 838Z`}
            fill={t.eisen[0]}
            {...strich}
            strokeWidth={2.4}
          />
          <path d={`M${x - 22} 838h18M${x + 11} 838h18`} {...strich} strokeWidth={5} />
        </g>
      ))}
      {[622, 652].map((y) => latte(y, 20))}
      {[631, 661].map((y) =>
        [700, 954].map((x) => (
          <circle
            key={x + y}
            cx={x}
            cy={y}
            r={2.6}
            fill={t.eisen[0]}
            stroke={L}
            strokeWidth={1.4}
          />
        )),
      )}
      {/* Sitzfläche: drei Latten von oben, vorn die Kante */}
      <path d="M660 716L994 714L1012 742L640 745Z" fill={t.holz[0]} {...strich} />
      <path d="M654 725L1000 723M647 735L1006 732" stroke={L} strokeWidth={1.8} />
      <path
        d="M680 720Q800 717 930 719M664 729Q760 727 850 728M720 740Q860 736 980 737"
        fill="none"
        stroke={t.holz[2]}
        strokeWidth={1.6}
        strokeLinecap="round"
      />
      <path d="M640 745L1012 742L1011 755L641 758Z" fill={t.holz[1]} {...strich} />
    </g>
  );
};

/** Kratzer im Holz: Hier hat jemand lange gewartet. */
const Striche = ({ t }) => (
  <path
    d="M1040 690l2 26M1049 689l1 27M1058 690l2 26M1067 689l1 27M1034 710l42 -14M1090 690l2 26M1099 690l1 26M1108 689l2 27"
    fill="none"
    stroke={t.papier[0]}
    strokeWidth={2.4}
    strokeLinecap="round"
  />
);

export const Haltestelle = ({ zeit = 'nacht', children }) => {
  const t = TON[zeit];
  // Die Figuren stehen auf dem Gehweg, also vor der Bordsteinkante der Szene
  return (
    <>
      <Umgebung
        name={`raeume/bushaltestelle_${zeit}`}
        bewegt
        ohne="minibuehne lichtkegel lichterkette wandbild bank"
      >
        <Flaeche>
          <Bretterwand t={t} />
          <Fenster t={t} />
          <Fahrplan t={t} />
          <Bank t={t} />
          <Striche t={t} />
        </Flaeche>
      </Umgebung>
      {children}
    </>
  );
};

/** Plakat des Festivals 2026, 120 × 170 um die Mitte: Vulkan, Wortmarke, Jahr. hell: unter 1 im dunklen Raum. */
export const Festivalplakat = ({ x, y, mass = 1, dreh = 0, hell = 1 }) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: 0,
      height: 0,
      transform: `rotate(${dreh}deg) scale(${mass})`,
      filter: hell === 1 ? undefined : `brightness(${hell})`,
    }}
  >
    <svg
      viewBox="-70 -95 140 190"
      width={140}
      height={190}
      style={{ position: 'absolute', left: -70, top: -95 }}
    >
      <path d="M-57 -80L64 -82L65 90L-55 88Z" fill="#0c1512" />
      <path d="M-60 -85L60 -84L59 60L45 84L-61 85Z" fill="#0f2a20" />
      {/* Nachthimmel, Hügel, Vulkan */}
      <path d="M-60 24Q-30 8 -8 16Q24 2 59 20V60L45 84L-61 85Z" fill="#1d4a36" />
      <path d="M-46 64L-13 -6Q0 -11 14 -6L48 64Z" fill="#3b2a55" />
      <path d="M14 -6L48 64H18Q22 26 6 -8Z" fill="#2a1d40" />
      <path
        d="M-13 -6Q0 -11 14 -6L20 10L15 6L13 26L6 10L2 34L-4 10L-10 22L-12 6L-20 10Z"
        fill="#f0a72c"
      />
      <path d="M-8 -4L-6 8L-2 -2L2 22L6 -3L10 8L10 -5Q0 -8 -8 -4Z" fill="#e4502a" />
      <path
        d="M-61 62l6 -18 5 14 6 -24 8 26 6 -12 5 12H20l6 -14 6 16 7 -28 8 26 6 -12 6 14V60L45 84L-61 85Z"
        fill="#0c1f17"
      />
      <path
        d="M-48 -20h.1M-36 -2h.1M38 -14h.1M49 2h.1M-52 8h.1M30 6h.1"
        stroke="#e8dcae"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <text
        x={-1}
        y={78}
        fontFamily="Blaka"
        fontSize={39}
        textAnchor="middle"
        fill="#E9B628"
        stroke="#0b1113"
        strokeWidth={4}
        paintOrder="stroke"
        strokeLinejoin="round"
      >
        2026
      </text>
      {/* Umgeschlagene Ecke, Kontur, Klebestreifen */}
      <path
        d="M59 60L45 84L42 63Z"
        fill="#cfc7ab"
        stroke={L}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
      <path d="M-60 -85L60 -84L59 60L45 84L-61 85Z" fill="none" {...strich} strokeWidth={2.6} />
      <path
        d="M-68 -78L-48 -92L-42 -84L-62 -70ZM48 -91L68 -78L62 -70L42 -83Z"
        fill="#c9c0a0"
        stroke={L}
        strokeWidth={1.6}
      />
    </svg>
    <Img
      src={staticFile('logos/wortmarke-weiss.svg')}
      style={{ position: 'absolute', left: -51, top: -78, width: 102 }}
    />
  </div>
);
