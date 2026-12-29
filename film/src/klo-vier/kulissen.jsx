import { useId } from 'react';
import { Img, random, staticFile } from 'remotion';
import { Flaeche, Ort } from '../danke-fuers-holz/helfer.jsx';
import { Element } from '../Element.jsx';
import { Umgebung } from '../Umgebung.jsx';
import * as R from './requisiten.jsx';

/* Orte der Geschichte „Klo vier ist Lissabon“: Festivalwiese mit sechs Klohäuschen, der Blick unter die Erde, das Cockpit */

const L = '#0b1113';
const strich = { stroke: L, strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' };
const duenn = { ...strich, strokeWidth: 2.5 };

/** Zeichnung in Tagfarben; nachts liegt sie im Dunkeln */
const NACHT = 'brightness(0.6) saturate(0.8)';

const GRAS = {
  tag: { grund: '#3d4326', tief: '#2f351f', halm: '#5d6434', dunkel: '#191f14', weg: '#7d6a46' },
  nacht: { grund: '#142a1f', tief: '#0f2119', halm: '#29503a', dunkel: '#08110d', weg: '#3b3a2b' },
};
const z = (n) => random(`klo-vier-${n}`);

/** Büschel aus drei Halmen */
const bueschel = (x, y, g) =>
  `M${x - 7 * g} ${y}L${x - 13 * g} ${y - 17 * g}L${x - 2 * g} ${y - 3 * g}L${x + g} ${y - 26 * g}L${x + 5 * g} ${y - 2 * g}L${x + 15 * g} ${y - 15 * g}L${x + 9 * g} ${y}Z`;

/** Wiese ab der Kante oben bis zum unteren Bildrand; weg: ausgetretener Pfad vor den Kabinen */
const Wiese = ({ zeit, oben = 505, weg = true }) => {
  const f = GRAS[zeit];
  return (
    <g>
      <path
        d={`M-20 ${oben + 14}Q300 ${oben - 22} 700 ${oben}T1400 ${oben - 6}T1940 ${oben + 6}V1100H-20Z`}
        fill={f.grund}
        {...strich}
      />
      <path
        d={`M-20 ${oben + 90}Q500 ${oben + 40} 980 ${oben + 74}T1940 ${oben + 58}V${oben + 130}Q1300 ${oben + 170} 900 ${oben + 140}T-20 ${oben + 160}Z`}
        fill={f.tief}
      />
      {weg && (
        <path
          d="M-20 792Q200 770 480 778T1080 772T1940 784V868Q1500 846 1120 862T420 858T-20 880Z"
          fill={f.weg}
          {...duenn}
        />
      )}
      {Array.from({ length: 150 }, (_, i) => {
        const [x, u] = [z(`x${i}`) * 1920, z(`y${i}`)];
        const y = oben + 26 + u * (1070 - oben);
        const lang = 12 + 46 * u * z(`l${i}`) + 6;
        return (
          <path
            key={i}
            d={`M${x} ${y}q${lang / 2} ${-3} ${lang} ${1}`}
            fill="none"
            stroke={i % 3 ? f.halm : f.dunkel}
            strokeWidth={2 + u * 2}
            strokeLinecap="round"
          />
        );
      })}
      {Array.from({ length: 34 }, (_, i) => {
        const u = z(`b${i}`);
        return (
          <path
            key={i}
            d={bueschel(z(`a${i}`) * 1920, oben + 60 + u * 480, 0.6 + u * 0.9)}
            fill={f.dunkel}
          />
        );
      })}
    </g>
  );
};
/** Gras am vorderen Bildrand, etwa als Versteck der Muffs */
export const Grasrand = ({ zeit = 'tag', y = 1080, hoch = 1, von = -20, bis = 1940 }) => (
  <Flaeche>
    {Array.from({ length: Math.round((bis - von) / 26) }, (_, i) => (
      <path
        key={i}
        d={bueschel(von + i * 26 + 8 * z(`r${i}`), y + 4, (1.5 + 1.6 * z(`h${i}`)) * hoch)}
        fill={i % 4 ? GRAS[zeit].dunkel : GRAS[zeit].halm}
        stroke={L}
        strokeWidth={2}
        strokeLinejoin="round"
      />
    ))}
  </Flaeche>
);

/* ---------- Was hinter den Türen liegt: Türöffnung von -82 bis 82, von -390 bis -22 ---------- */

const Lissabon = () => (
  <g>
    <rect x={-90} y={-400} width={180} height={390} fill="#e9dfc6" />
    {/* Kacheln */}
    <g stroke="#2f5f9a" strokeWidth={2.4} fill="none">
      {Array.from({ length: 7 }, (_, r) =>
        Array.from({ length: 6 }, (__, s) => {
          const [x, y] = [-75 + s * 30, -207 + r * 30];
          return (
            <g key={`${r}-${s}`}>
              <rect x={x - 15} y={y - 15} width={30} height={30} fill="#d8dfe2" strokeWidth={1.4} />
              <path d={`M${x} ${y - 10}L${x + 10} ${y}L${x} ${y + 10}L${x - 10} ${y}Z`} />
              <path
                d={`M${x - 15} ${y - 6}Q${x - 9} ${y - 9} ${x - 6} ${y - 15}M${x + 15} ${y + 6}Q${x + 9} ${y + 9} ${x + 6} ${y + 15}`}
              />
            </g>
          );
        }),
      )}
    </g>
    <path d="M-90 -222H90" stroke="#24508a" strokeWidth={7} />
    {/* Fenster: Dächer, Fluss, Standseilbahn */}
    <rect x={-72} y={-378} width={88} height={132} fill="#f0b36a" />
    <path d="M-72 -322H16V-300H-72Z" fill="#7fa7b5" />
    <path
      d="M-72 -300L-58 -316L-44 -300V-306L-30 -322L-14 -306V-298L0 -312L16 -300V-246H-72Z"
      fill="#c65b36"
      {...duenn}
    />
    <path d="M-68 -284H-46V-246H-68ZM-40 -290H-16V-246H-40ZM-10 -284H16V-246H-10Z" fill="#f3e7cd" />
    <path d="M-36 -274h14v28h-14Z" fill="#E9B628" {...duenn} strokeWidth={2} />
    <path d="M-34 -271h10v9h-10Z" fill="#2c3a44" />
    <circle cx={-52} cy={-356} r={10} fill="#fbe3a4" />
    <path
      d="M-72 -378H16V-246H-72ZM-28 -378V-246M-72 -312H16"
      fill="none"
      stroke="#f3ead2"
      strokeWidth={6}
    />
    <path d="M-76 -382H20V-242H-76Z" fill="none" {...duenn} />
    {/* Spiegel über dem Waschbecken */}
    <ellipse cx={55} cy={-300} rx={27} ry={40} fill="#c9d9da" stroke="#a97c28" strokeWidth={7} />
    <ellipse cx={55} cy={-300} rx={31} ry={44} fill="none" {...duenn} />
    <path
      d="M42 -312L58 -330M46 -290L68 -314"
      stroke="#f4f8f4"
      strokeWidth={4}
      strokeLinecap="round"
    />
    <path d="M20 -196H90V-176Q84 -152 58 -150Q30 -152 24 -178Z" fill="#f4efe2" {...duenn} />
    <path d="M50 -150H66L72 -30H46Z" fill="#ded6c2" {...duenn} />
    <path d="M55 -196V-216Q55 -224 44 -222" fill="none" stroke="#8e979b" strokeWidth={6} />
    <path d="M-90 -40H90V-10H-90Z" fill="#a8633c" />
  </g>
);

const Fest = () => (
  <g>
    <rect x={-90} y={-400} width={180} height={390} fill="#7a3a2a" />
    <path d="M-90 -400H90V-250Q0 -200 -90 -250Z" fill="#a4562f" />
    {[-60, -18, 26, 66].map((x, i) => (
      <g key={x}>
        <path d={`M${x} -400V${-344 + (i % 2) * 16}`} stroke={L} strokeWidth={2.5} />
        <circle cx={x} cy={-334 + (i % 2) * 16} r={13} fill="#ffd98a" {...duenn} />
      </g>
    ))}
    <path d="M-90 -290Q0 -246 90 -290" fill="none" stroke="#3E7A46" strokeWidth={9} />
    {[-66, -34, 0, 34, 66].map((x, i) => (
      <circle
        key={x}
        cx={x}
        cy={-268 - (x * x) / 260}
        r={9}
        fill={['#E42441', '#f3f0e8', '#E9B628'][i % 3]}
        {...duenn}
      />
    ))}
    <path d="M-90 -150H90V-60H-90Z" fill="#f1eadb" {...duenn} />
    <path
      d="M-60 -150q-3 -26 6 -42q9 16 6 42M44 -150q-3 -26 6 -42q9 16 6 42"
      fill="#6f9c8a"
      {...duenn}
    />
    <path d="M-90 -60H90V-10H-90Z" fill="#4c2a1c" />
  </g>
);

/** Cockpit durch die Türöffnung: Wolken, Instrumente, leerer Sitz */
const CockpitTuer = () => (
  <g>
    <rect x={-90} y={-400} width={180} height={390} fill="#39424b" />
    <path
      d="M-78 -352L-6 -366V-236L-78 -226ZM6 -366L78 -352V-226L6 -236Z"
      fill="#8fc0d6"
      {...duenn}
    />
    <path
      d="M-78 -270Q-60 -292 -44 -276Q-28 -296 -6 -272V-238L-78 -228ZM6 -300Q26 -318 40 -298Q60 -306 78 -290V-262Q50 -254 6 -270Z"
      fill="#f3f0e4"
    />
    <path d="M-90 -224L0 -234L90 -224V-150H-90Z" fill="#20272d" {...duenn} />
    {[
      [-66, -200, '#7fd08a'],
      [-34, -204, '#E9B628'],
      [0, -206, '#7fd08a'],
      [34, -204, '#E42441'],
      [66, -200, '#E9B628'],
    ].map(([x, y, f]) => (
      <g key={x}>
        <circle cx={x} cy={y} r={12} fill="#0f1518" stroke="#8b959b" strokeWidth={2.5} />
        <path d={`M${x} ${y}l6 -7`} stroke={f} strokeWidth={3} strokeLinecap="round" />
        <circle cx={x} cy={y + 24} r={4} fill={f} />
      </g>
    ))}
    <path d="M-90 -150H90V-10H-90Z" fill="#2b3339" />
    <path d="M-34 -60V-176Q-34 -196 0 -196Q34 -196 34 -176V-60Z" fill="#5c4a3a" {...strich} />
    <path d="M-42 -76H42V-44H-42Z" fill="#6d5846" {...strich} />
    <path d="M-20 -176V-90M20 -176V-90" stroke={L} strokeWidth={2.5} />
  </g>
);

const Leer = () => (
  <g>
    <rect x={-90} y={-400} width={180} height={390} fill="#3c4b45" />
    <path d="M-90 -400L-60 -370V-60L-90 -20ZM90 -400L60 -370V-60L90 -20Z" fill="#2c3934" />
    <path d="M-60 -60H60L90 -10H-90Z" fill="#26312d" />
    {/* Sitzkasten, hochgeklappter Deckel, Schüssel mit Brille */}
    <path d="M-62 -158H62V-58H-62Z" fill="#6f7f73" {...duenn} />
    <path d="M-62 -158H62V-146H-62Z" fill="#93a394" {...duenn} />
    <path d="M-42 -152V-206Q-42 -238 0 -238Q42 -238 42 -206V-152Z" fill="#d8d2ba" {...duenn} />
    <path
      d="M-31 -160V-203Q-31 -227 0 -227Q31 -227 31 -203V-160Z"
      fill="#c2bca3"
      stroke={L}
      strokeWidth={2}
    />
    <path
      d="M-47 -144Q-46 -92 -25 -62L-32 -34H32L25 -62Q46 -92 47 -144Z"
      fill="#f2ecd8"
      {...duenn}
    />
    <path d="M47 -144Q46 -92 25 -62L32 -34H14L10 -62Q28 -92 30 -140Z" fill="#c9c2a8" />
    <path d="M-25 -62Q0 -55 25 -62" fill="none" {...duenn} />
    <ellipse cx={0} cy={-148} rx={52} ry={16} fill="#fbf7e9" {...duenn} />
    <ellipse cx={0} cy={-147} rx={33} ry={8.5} fill="#10181a" {...duenn} />
    {/* Klopapier: Rolle quer auf dem Halter, das letzte Blatt hängt herunter */}
    <path d="M42 -290H80V-278H42Z" fill="#8e979b" {...duenn} />
    <path
      d="M43 -270Q43 -286 52 -286H75Q82 -286 82 -270T75 -254H52Q43 -254 43 -270Z"
      fill="#fbf7e9"
      {...duenn}
    />
    <path d="M58 -254H82V-206L76 -210L70 -204L64 -209L58 -205Z" fill="#fbf7e9" {...duenn} />
    <path d="M58 -231H82" stroke={L} strokeWidth={2} strokeDasharray="4 3" />
    <path d="M82 -270V-206L77 -209V-256Z" fill="#cfc8b0" />
    <ellipse cx={51} cy={-270} rx={9} ry={16} fill="#fbf7e9" {...duenn} />
    <ellipse cx={51} cy={-270} rx={4} ry={7} fill="#9a6b3c" stroke={L} strokeWidth={2} />
  </g>
);
const Dunkel = () => (
  <g>
    <rect x={-90} y={-400} width={180} height={390} fill="#05090b" />
    <path d="M-60 -60Q0 -90 60 -60Q90 -30 90 -10H-90Q-88 -40 -60 -60Z" fill="#1c2a2b" />
    <ellipse cx={0} cy={-52} rx={52} ry={18} fill="#000" stroke="#3f5f5c" strokeWidth={5} />
  </g>
);
const INNEN = { leer: Leer, lissabon: Lissabon, fest: Fest, cockpit: CockpitTuer, dunkel: Dunkel };

/* ---------- Kabine ---------- */

const AUFKLEBER = [
  <path key={0} d="M-54 -300q18 -10 36 0q0 22 -18 36q-18 -14 -18 -36Z" fill="#8300E9" {...duenn} />,
  <g key={1}>
    {['#E42441', '#ef8b2c', '#E9B628', '#3f9b56', '#3563b0', '#8300E9'].map((f, i) => (
      <path key={f} d={`M-58 ${-150 + i * 5}l46 -4v5l-46 4Z`} fill={f} />
    ))}
    <path d="M-58 -150l46 -4v30l-46 4Z" fill="none" {...duenn} />
  </g>,
  <path key={2} d="M-58 -120l40 -7l5 26l-40 7Z" fill="#E9B628" {...duenn} />,
  <path
    key={3}
    d="M-52 -290q14 -14 24 2q10 -16 24 -2q2 18 -24 34q-26 -16 -24 -34Z"
    fill="#E42441"
    {...duenn}
  />,
  <g key={4}>
    <circle cx={-36} cy={-128} r={17} fill="#f1e7c9" {...duenn} />
    <path d="M-46 -117L-36 -143L-26 -117M-47 -124H-24" fill="none" stroke={L} strokeWidth={4} />
  </g>,
  <path key={5} d="M-56 -296l42 6l-4 24l-42 -6Z" fill="#f1e7c9" {...duenn} />,
];

const TUER = 'M-82 -390H82V-22H-82Z';

/** Klohäuschen ohne Marke, Standpunkt unten in der Mitte. rot: verriegelt. innen: Tür offen, dahinter liegt dieser Ort. */
export function Kabine({ n, x = 0, y = 0, mass = 1, rot = false, innen, dreh = 0 }) {
  const id = `kabine${useId().replace(/\W/g, '')}`;
  const Innen = innen && INNEN[innen];
  const schild = (
    <g>
      <path d="M-26 -372H26V-318H-26Z" fill="#002808" {...duenn} />
      <text y={-328} fontSize={50} fontFamily="Alata" textAnchor="middle" fill="#E9B628">
        {n}
      </text>
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${dreh}) scale(${mass})`}>
      <path d="M-128 4Q0 -10 150 6Q90 22 -10 20T-128 4Z" fill="#191d13" />
      {/* Lüftungsrohr, Korpus mit Rippen, Dach */}
      <path d="M66 -446V-496H84V-440Z" fill="#56625e" {...strich} />
      <path d="M60 -496H90V-508H60Z" fill="#6e7b75" {...strich} />
      <path d="M-106 -420L104 -424L108 -14L-108 -12Z" fill="#1f5a52" {...strich} />
      <path d="M86 -422L104 -424L108 -14L88 -14Z" fill="#143f3b" />
      <path d="M-97 -414V-16M-90 -414V-16M97 -416V-18" stroke="#0f322f" strokeWidth={3} />
      <path d="M-114 -8L112 -10L110 8L-112 10Z" fill="#2b3433" {...strich} />
      <path
        d="M-116 -414Q-112 -446 -84 -452Q0 -470 88 -452Q112 -446 116 -416Z"
        fill="#b9c4ae"
        {...strich}
      />
      <path
        d="M-96 -430Q0 -450 96 -430"
        fill="none"
        stroke="#e4ead2"
        strokeWidth={4}
        strokeLinecap="round"
      />
      {Innen ? (
        <>
          <clipPath id={id}>
            <path d={TUER} />
          </clipPath>
          <g clipPath={`url(#${id})`}>
            <Innen />
            <path d="M-82 -390H82V-376H-68V-22H-82Z" fill="#10201d" />
          </g>
          <path d={TUER} fill="none" {...strich} />
          {/* Türblatt, nach außen aufgeklappt */}
          <path d="M-82 -390L-148 -408V-2L-82 -22Z" fill="#2c6f64" {...strich} />
          <path
            d="M-92 -292L-138 -300V-206L-92 -204ZM-92 -190L-138 -192V-26L-92 -40Z"
            fill="#225850"
            {...duenn}
          />
          <circle cx={-134} cy={-200} r={6} fill="#c8cfc4" {...duenn} />
          <g transform="matrix(.62 .1 0 .9 -115 38)">{schild}</g>
        </>
      ) : (
        <>
          <path d={TUER} fill="#2c6f64" {...strich} />
          <path d="M-66 -304H66V-196H-66ZM-66 -172H66V-44H-66Z" fill="#286459" {...duenn} />
          <path
            d="M-60 -298H60M-60 -166H60"
            stroke="#4a9384"
            strokeWidth={3}
            strokeLinecap="round"
          />
          <path
            d="M-20 -60H50M-20 -70H50M-20 -80H50"
            stroke="#143f3b"
            strokeWidth={4}
            strokeLinecap="round"
          />
          {AUFKLEBER[n - 1]}
          {/* Griff und Riegel */}
          <path d="M42 -200H74V-150H42Z" fill="#c8cfc4" {...duenn} />
          <circle cx={58} cy={-184} r={11} fill={rot ? '#E42441' : '#4fae5b'} {...duenn} />
          <path d="M48 -162H68" stroke={L} strokeWidth={6} strokeLinecap="round" />
          {schild}
        </>
      )}
    </g>
  );
}

/** Mitte der Kabine n auf der Wiese */
export const KX = (n) => 262 + (n - 1) * 276;
export const KY = 768;

/** Nacht oder Tag über der Wiese: der Himmel und das Dorf aus der Bibliothek, höher gesetzt */
const Dorf = ({ zeit }) => (
  <Ort y={-130}>
    <Img
      src={staticFile(`umgebungen/landschaften/steiningen_${zeit}.svg`)}
      style={{ position: 'absolute', width: 1920, height: 1080 }}
    />
  </Ort>
);

/** Festivalwiese mit den sechs Klohäuschen. offen: { nummer: ort }, rot: verriegelte Nummern. */
export const Kloplatz = ({ zeit = 'tag', offen = {}, rot = [5], ohne = [], children }) => (
  <>
    <Dorf zeit={zeit} />
    <Flaeche>
      <Wiese zeit={zeit} />
    </Flaeche>
    <Flaeche style={{ filter: zeit === 'nacht' ? NACHT : undefined }}>
      {[1, 2, 3, 4, 5, 6]
        .filter((n) => !ohne.includes(n))
        .map((n) => (
          <Kabine
            key={n}
            n={n}
            x={KX(n)}
            y={KY + (n % 2) * 5}
            dreh={[0, -0.8, 0.6, -0.4, 0.5, -0.6, 0.9][n]}
            rot={rot.includes(n)}
            innen={offen[n]}
          />
        ))}
    </Flaeche>
    {children}
  </>
);

/** Die Wiese ohne Klohäuschen, etwa für Bilder mit Blick zu Oma */
export const Wiesenblick = ({ zeit = 'tag', children }) => (
  <>
    <Dorf zeit={zeit} />
    <Flaeche>
      <Wiese zeit={zeit} weg={false} />
    </Flaeche>
    {children}
  </>
);

/* ---------- Unter der Erde ---------- */

const ROHRFARBE = ['#b5652f', '#3f8a80', '#8a5aa8', '#c79a2c', '#7d8a86', '#a83a46'];

/** Deckender Ton statt halbdurchsichtiger Fläche: farbe zu anteil mit ziel gemischt */
const ton = (farbe, ziel, anteil) =>
  `#${[1, 3, 5]
    .map((i) => {
      const [a, b] = [farbe, ziel].map((f) => parseInt(f.slice(i, i + 2), 16));
      return Math.round(a + (b - a) * anteil)
        .toString(16)
        .padStart(2, '0');
    })
    .join('')}`;

/** Rohr entlang eines Pfades; muffen: Orte der Verbindungsringe [x, y, Drehung] */
export const Leitung = ({ d, farbe, breite = 62, muffen = [] }) => (
  <g fill="none" strokeLinejoin="round">
    <path d={d} stroke={L} strokeWidth={breite + 9} />
    <path d={d} stroke={farbe} strokeWidth={breite} />
    <path
      d={d}
      stroke={ton(farbe, L, 0.42)}
      strokeWidth={breite * 0.36}
      transform={`translate(${breite * 0.26} ${breite * 0.2})`}
    />
    <path
      d={d}
      stroke={ton(farbe, '#ffffff', 0.42)}
      strokeWidth={breite * 0.1}
      transform={`translate(${-breite * 0.26} ${-breite * 0.2})`}
    />
    {muffen.map(([x, y, w = 0]) => (
      <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${w})`}>
        <rect
          x={-breite * 0.64}
          y={-13}
          width={breite * 1.28}
          height={26}
          rx={4}
          fill={farbe}
          {...strich}
        />
        <path
          d={`M${-breite * 0.5} 5H${breite * 0.5}`}
          stroke={ton(farbe, L, 0.55)}
          strokeWidth={6}
        />
      </g>
    ))}
  </g>
);

const STEINE = [
  [120, 560, 60],
  [330, 960, 84],
  [610, 900, 46],
  [1010, 980, 70],
  [1310, 930, 54],
  [1660, 990, 92],
  [1830, 620, 64],
  [60, 860, 50],
  [1500, 560, 38],
];

/** Erdreich ab der Höhe oben, mit Basaltbrocken und Wurzeln */
export const Erde = ({ oben = 330, zeit = 'nacht' }) => {
  const f = GRAS[zeit];
  return (
    <g>
      <path
        d={`M-20 ${oben}Q480 ${oben - 16} 960 ${oben}T1940 ${oben - 4}V1100H-20Z`}
        fill="#3a2a1f"
        {...strich}
      />
      <path
        d={`M-20 ${oben + 250}Q360 ${oben + 190} 800 ${oben + 240}T1940 ${oben + 210}V1100H-20Z`}
        fill="#2c2019"
      />
      <path
        d={`M-20 ${oben - 6}Q480 ${oben - 24} 960 ${oben - 6}T1940 ${oben - 10}V${oben + 34}Q1500 ${oben + 52} 1100 ${oben + 34}T400 ${oben + 40}T-20 ${oben + 36}Z`}
        fill={f.grund}
        {...strich}
      />
      {Array.from({ length: 70 }, (_, i) => {
        const [x, y] = [z(`ex${i}`) * 1920, oben + 70 + z(`ey${i}`) * (990 - oben)];
        return (
          <path
            key={i}
            d={`M${x} ${y}q${10 + 20 * z(`el${i}`)} -4 ${20 + 40 * z(`el${i}`)} 1`}
            stroke={i % 2 ? '#574030' : '#150e0a'}
            strokeWidth={3.5}
            strokeLinecap="round"
            fill="none"
          />
        );
      })}
      {STEINE.filter(([, y, r]) => y - r > oben + 60).map(([x, y, r]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path
            d={`M${-r} ${r * 0.2}L${-r * 0.6} ${-r * 0.6}L${r * 0.2} ${-r * 0.7}L${r} ${-r * 0.1}L${r * 0.7} ${r * 0.6}L${-r * 0.5} ${r * 0.7}Z`}
            fill="#3d4547"
            {...strich}
          />
          <path
            d={`M${-r * 0.6} ${-r * 0.6}L${-r * 0.1} ${-r * 0.1}L${r} ${-r * 0.1}M${-r * 0.1} ${-r * 0.1}L${-r * 0.5} ${r * 0.7}`}
            fill="none"
            stroke={L}
            strokeWidth={3}
          />
          <path
            d={`M${-r * 0.5} ${-r * 0.5}L${r * 0.15} ${-r * 0.58}`}
            stroke="#6d787a"
            strokeWidth={4}
            strokeLinecap="round"
          />
        </g>
      ))}
    </g>
  );
};

/** Was sich unter den Klos angesammelt hat, und manches, was niemand erklären kann. vorn: liegt vor den Muffs */
const Unrat = ({ y, vorn }) =>
  vorn ? (
    <>
      <R.Haufen x={610} y={y + 632} mass={0.95} />
      <R.Gebiss x={948} y={y + 636} mass={0.95} />
      <R.Ente x={1085} y={y + 640} mass={0.9} />
      <R.Haufen x={1590} y={y + 612} mass={1.15} fliege />
      <Element name="hufeisen" zeit="tag" x={1450} y={y + 632} mass={0.7} />
    </>
  ) : (
    <>
      {/* Braune Brühe und Urin in Pfützen */}
      <Flaeche>
        <path
          d={`M390 ${y + 584}Q470 ${y + 556} 640 ${y + 566}T850 ${y + 584}Q760 ${y + 606} 610 ${y + 600}T390 ${y + 584}Z`}
          fill="#7a4a1f"
          {...strich}
        />
        <path
          d={`M450 ${y + 581}Q520 ${y + 570} 590 ${y + 574}M660 ${y + 588}Q710 ${y + 592} 760 ${y + 586}`}
          fill="none"
          stroke="#b57a3a"
          strokeWidth={5}
          strokeLinecap="round"
        />
        <path
          d={`M1390 ${y + 596}Q1470 ${y + 576} 1580 ${y + 582}T1700 ${y + 596}Q1600 ${y + 616} 1510 ${y + 610}T1390 ${y + 596}Z`}
          fill="#cfa928"
          {...strich}
        />
        <path
          d={`M1450 ${y + 594}Q1500 ${y + 586} 1550 ${y + 588}`}
          fill="none"
          stroke="#f3dc7a"
          strokeWidth={5}
          strokeLinecap="round"
        />
      </Flaeche>
      <Element name="treckerreifen" zeit="tag" x={318} y={y + 578} mass={0.95} />
      <R.Haufen x={452} y={y + 572} mass={1.1} fliege />
      <Element name="lavalampe" x={620} y={y + 564} mass={0.62} />
      <R.Klorolle x={905} y={y + 572} />
      <R.Haufen x={1010} y={y + 566} mass={0.8} />
      <R.Stiefel x={1100} y={y + 566} mass={0.95} />
      <Element name="trompete" zeit="tag" x={1470} y={y + 410} mass={0.62} />
      <R.Haufen x={1535} y={y + 566} mass={0.75} />
      <R.Krone x={1655} y={y + 562} />
    </>
  );

/** Schnitt durch die Wiese: oben die Kabinen, unten eine Höhle voller Rohre. vertauscht: die Leitungen kreuzen sich schon */
export const Unterwelt = ({
  zeit = 'nacht',
  kante = 330,
  vertauscht,
  rot = [5],
  offen = {},
  kinder,
  children,
}) => (
  <>
    <Ort y={kante - 520}>
      <Dorf zeit={zeit} />
    </Ort>
    <Flaeche style={{ filter: zeit === 'nacht' ? NACHT : undefined }}>
      {[1, 2, 3, 4, 5, 6].map((n) => (
        <Kabine key={n} n={n} x={KX(n)} y={kante} rot={rot.includes(n)} innen={offen[n]} />
      ))}
    </Flaeche>
    {kinder}
    <Flaeche>
      <Erde oben={kante} zeit={zeit} />
      {/* Höhle */}
      <path
        d={`M150 ${kante + 420}Q120 ${kante + 160} 420 ${kante + 150}T980 ${kante + 130}T1560 ${kante + 150}Q1800 ${kante + 170} 1770 ${kante + 430}Q1780 ${kante + 640} 1500 ${kante + 650}T900 ${kante + 660}T360 ${kante + 650}Q150 ${kante + 630} 150 ${kante + 420}Z`}
        fill="#140f0d"
        {...strich}
      />
      {(vertauscht ? [3, 5, 0, 1, 2, 4] : [0, 1, 2, 3, 4, 5]).map((ziel, i) => {
        const [a, b] = [KX(i + 1), KX(ziel + 1) * 0.8 + 190];
        return (
          <Leitung
            key={i}
            farbe={ROHRFARBE[i]}
            d={`M${a} ${kante - 4}V${kante + 160}C${a} ${kante + 330} ${b} ${kante + 200} ${b} ${kante + 400}V${kante + 600}`}
            muffen={[
              [a, kante + 60],
              [a, kante + 160],
              [b, kante + 400],
            ]}
          />
        );
      })}
      <path
        d={`M176 ${kante + 520}Q340 ${kante + 548} 600 ${kante + 540}T1200 ${kante + 536}T1752 ${kante + 530}Q1700 ${kante + 652} 1500 ${kante + 650}T900 ${kante + 660}T360 ${kante + 650}Q200 ${kante + 640} 176 ${kante + 520}Z`}
        fill="#4a3524"
        {...strich}
      />
    </Flaeche>
    <Unrat y={kante} />
    {children}
    <Unrat y={kante} vorn />
  </>
);

/* ---------- Bühne, Cockpit ---------- */

export const Buehne = ({ band = true, children }) => (
  <Umgebung name="buehne_tag" bewegt={band} band={band}>
    {children}
  </Umgebung>
);

/** Die Bühne klein auf der Wiese, freigestellt; x/y Mitte unten */
export const BuehneFern = ({ x, y, mass }) => (
  <Ort x={x - 960 * mass} y={y - 960 * mass} mass={mass}>
    <div
      style={{
        position: 'absolute',
        width: 1920,
        height: 1080,
        clipPath:
          'polygon(0px 455px, 330px 455px, 420px 400px, 620px 330px, 960px 290px, 1300px 330px, 1500px 400px, 1590px 455px, 1920px 455px, 1920px 965px, 0px 965px)',
      }}
    >
      <Umgebung name="buehne_tag" bewegt band />
    </div>
  </Ort>
);

const Wolke = ({ x, y, g = 1 }) => (
  <path
    transform={`translate(${x} ${y}) scale(${g})`}
    d="M-150 40Q-190 30 -170 -4Q-150 -34 -112 -22Q-96 -74 -40 -62Q0 -100 48 -62Q100 -72 112 -26Q160 -34 168 6Q176 38 140 42Z"
    fill="#efe9d8"
    {...strich}
  />
);
/** Leeres Cockpit von innen; schraeg: das Flugzeug neigt sich */
export const Cockpit = ({ schraeg = 0, children }) => (
  <>
    <Flaeche>
      <rect width={1920} height={1080} fill="#7eb0c6" />
      <g transform={`rotate(${schraeg} 960 420)`}>
        <path d="M-400 520H2400V1300H-400Z" fill="#e3dcc6" />
        <path
          d="M-400 520Q-200 450 0 500T500 490T1000 500T1500 480T2400 510V600H-400Z"
          fill="#f4efdf"
          {...strich}
        />
        <Wolke x={420} y={250} g={1.2} />
        <Wolke x={1290} y={330} g={1.6} />
        <Wolke x={1720} y={150} g={0.8} />
      </g>
      {/* Rahmen der Scheiben */}
      <path
        fillRule="evenodd"
        d="M-20 -20H1940V1100H-20ZM150 610L230 150Q240 120 280 116L900 84V560ZM1020 84L1640 116Q1680 120 1690 150L1770 610L1020 560Z"
        fill="#46515a"
        {...strich}
        strokeWidth={6}
      />
      <path
        d="M190 90Q960 10 1730 90"
        fill="none"
        stroke="#6b7882"
        strokeWidth={10}
        strokeLinecap="round"
      />
      {/* Instrumente */}
      <path
        d="M-20 640L300 590Q960 540 1620 590L1940 640V1100H-20Z"
        fill="#20282e"
        {...strich}
        strokeWidth={6}
      />
      <path
        d="M-20 660L300 610Q960 562 1620 610L1940 660"
        fill="none"
        stroke="#3b464e"
        strokeWidth={10}
      />
      {[260, 450, 640, 1280, 1470, 1660].map((x, i) => {
        const y = 716 + Math.abs(x - 960) * 0.035;
        return (
          <g key={x}>
            <circle cx={x} cy={y} r={66} fill="#0e1417" stroke="#8b959b" strokeWidth={8} />
            <circle cx={x} cy={y} r={70} fill="none" {...strich} />
            {Array.from({ length: 9 }, (_, k) => {
              const w = ((k * 30 - 210) / 180) * Math.PI;
              return (
                <path
                  key={k}
                  d={`M${x + Math.cos(w) * 44} ${y + Math.sin(w) * 44}L${x + Math.cos(w) * 55} ${y + Math.sin(w) * 55}`}
                  stroke="#dfe5dc"
                  strokeWidth={4}
                />
              );
            })}
            <path
              d={`M${x} ${y}L${x + 40 * Math.cos(i * 1.3 - 1)} ${y + 40 * Math.sin(i * 1.3 - 1)}`}
              stroke={['#E9B628', '#7fd08a', '#E42441'][i % 3]}
              strokeWidth={7}
              strokeLinecap="round"
            />
          </g>
        );
      })}
      <rect
        x={820}
        y={640}
        width={280}
        height={150}
        rx={12}
        fill="#0e1417"
        stroke="#8b959b"
        strokeWidth={8}
      />
      <g transform={`rotate(${schraeg} 960 715)`}>
        <path d="M850 722H1070" stroke="#7fd08a" strokeWidth={6} />
        <path
          d="M900 700H940L960 722L980 700H1020"
          fill="none"
          stroke="#E9B628"
          strokeWidth={7}
          strokeLinejoin="round"
        />
      </g>
      {Array.from({ length: 14 }, (_, i) => (
        <circle
          key={i}
          cx={795 + i * 26}
          cy={836}
          r={8}
          fill={['#E42441', '#E9B628', '#7fd08a', '#39454c'][(i * 7) % 4]}
          {...duenn}
        />
      ))}
    </Flaeche>
    {children}
  </>
);
