import { useId } from 'react';
import { Element } from '../Element.jsx';
import { Flaeche, Ort } from '../danke-fuers-holz/helfer.jsx';
import { Teil } from '../musikwettbewerb/requisiten.jsx';
import { L, duenn, strich, ton } from './strich.js';
import { Fahrwesen } from './unsinn.jsx';

/* Fahrzeuge und Dinge der Geschichte „Weltstadt“: Linienbusse, reisende Haltestellen, Netzplan */

const dunkler = (f, a = 0.3) => ton(f, L, a);
const heller = (f, a = 0.18) => ton(f, '#fff3d6', a);

/** Zittrige, handgezeichnete Kanten: verschiebt alles darin leicht, fein (Strich) und weit (schiefe Flächen) */
export const Rau = ({ fein = 5, weit = 0, kasten = [-300, -700, 1800, 800], children }) => {
  const id = `rau${useId().replace(/\W/g, '')}`;
  const [x, y, width, height] = kasten;
  return (
    <>
      <filter
        id={id}
        filterUnits="userSpaceOnUse"
        {...{ x, y, width, height }}
        colorInterpolationFilters="sRGB"
      >
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.028"
          numOctaves="2"
          seed="7"
          result="a"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="a"
          scale={fein}
          xChannelSelector="R"
          yChannelSelector="G"
          result="b"
        />
        {weit > 0 && (
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.006"
            numOctaves="1"
            seed="3"
            result="c"
          />
        )}
        {weit > 0 && (
          <feDisplacementMap
            in="b"
            in2="c"
            scale={weit}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        )}
      </filter>
      <g filter={`url(#${id})`}>{children}</g>
    </>
  );
};

const Schrift = ({ children, farbe = '#E9B628', ...ort }) => (
  <text fontFamily="Alata" textAnchor="middle" fill={farbe} {...ort}>
    {children}
  </text>
);

/* ---------- Haltestellen auf Reisen ---------- */

/** Sonnenbrille auf dem Schild, Mitte 0/0 */
const Brille = () => (
  <g {...duenn}>
    <path d="M-46 -13L-41 -17L44 -13L47 -8L2 -5Z" fill="#15191d" />
    <path d="M-42 -15Q-22 -20 -5 -13Q-3 9 -20 14Q-40 13 -42 -15Z" fill="#15191d" />
    <path d="M42 -12Q24 -18 6 -12Q4 10 21 15Q40 14 42 -12Z" fill="#15191d" />
    <path d="M-33 -8L-24 -11M15 -7L24 -10" stroke="#8fa3a8" strokeWidth={4} />
  </g>
);
/** Reisekoffer, steht auf 0/0 */
export const Koffer = ({ farbe = '#a5472f', ...ort }) => (
  <Teil {...ort}>
    <path d="M-17 -72Q-18 -92 0 -92Q20 -93 18 -71" fill="none" {...strich} strokeWidth={9} />
    <path
      d="M-52 -70Q-2 -76 53 -69Q57 -34 52 -2Q0 3 -53 -1Q-57 -36 -52 -70Z"
      fill={farbe}
      {...strich}
    />
    <path d="M26 -72L52 -69Q57 -34 52 -2L30 0Q37 -36 26 -72Z" fill={dunkler(farbe)} />
    <path d="M-30 -73L-28 0M22 -73L25 0" stroke="#e2c58a" strokeWidth={9} fill="none" />
    <path d="M-18 -52L6 -56L9 -36L-15 -31Z" fill="#E9B628" {...duenn} />
    <path d="M-10 -22L14 -20L13 -6L-11 -7Z" fill="#8300E9" {...duenn} />
    <path
      d="M-52 -70Q-2 -76 53 -69Q57 -34 52 -2Q0 3 -53 -1Q-57 -36 -52 -70Z"
      fill="none"
      {...strich}
    />
  </Teil>
);

const Mast = ({ farbe = '#5c6764', oben = -395 }) => (
  <g>
    <path d={`M-7 -4Q-10 -190 -6 ${oben}L7 ${oben}Q4 -200 8 -4Z`} fill={farbe} {...strich} />
    <path d="M-34 2Q-30 -17 -4 -17Q28 -18 34 1Q0 7 -34 2Z" fill="#2b3034" {...strich} />
  </g>
);
const FAHRPLAN = (
  <g>
    <path d="M-33 -285L35 -288L33 -190L-35 -187Z" fill="#e6dcc0" {...duenn} />
    <path
      d="M-22 -268L22 -270M-22 -252L14 -253M-22 -236L20 -238M-22 -220L8 -221M-22 -205L18 -206"
      stroke="#59605a"
      strokeWidth={4}
    />
  </g>
);
/** Schilder frei erfunden, ohne die Zeichen der wirklichen Verkehrsbetriebe. mitte: Höhe des Schilds für die Brille */
const SCHILDER = {
  Paris: {
    mitte: -400,
    bild: (
      <g>
        <Mast farbe="#2f5a48" oben={-318} />
        <path
          d="M-24 -316Q-30 -302 -10 -302M24 -316Q31 -302 10 -302"
          fill="none"
          {...strich}
          strokeWidth={8}
        />
        <path
          d="M-84 -428Q-60 -452 0 -451Q62 -453 85 -427L82 -322Q0 -314 -83 -323Z"
          fill="#23538f"
          {...strich}
        />
        <path
          d="M-73 -421Q-52 -441 0 -440Q54 -441 74 -420L71 -332Q0 -325 -72 -333Z"
          fill="none"
          stroke="#f1ead6"
          strokeWidth={4}
        />
        {FAHRPLAN}
      </g>
    ),
    text: [0, -342, 34, '#f1ead6'],
  },
  Tokio: {
    mitte: -388,
    bild: (
      <g>
        <Mast oben={-330} />
        <path
          d="M-62 -388Q-60 -451 2 -450Q64 -447 62 -386Q59 -327 -2 -327Q-62 -329 -62 -388Z"
          fill="#f1ead6"
          {...strich}
        />
        <path d="M-50 -372L51 -370Q44 -338 -2 -338Q-42 -340 -50 -372Z" fill="#E42441" />
        {FAHRPLAN}
      </g>
    ),
    text: [0, -346, 23, '#ffffff'],
  },
  'New York': {
    mitte: -404,
    bild: (
      <g>
        <Mast farbe="#74807c" oben={-300} />
        <path d="M-46 -444Q0 -452 47 -443L45 -304Q0 -298 -47 -305Z" fill="#2d6f9e" {...strich} />
        <path d="M-46 -356L46 -357L45 -304Q0 -298 -47 -305Z" fill="#f1ead6" {...duenn} />
        <path d="M-46 -444Q0 -452 47 -443L45 -304Q0 -298 -47 -305Z" fill="none" {...strich} />
      </g>
    ),
    text: [0, -322, 20, '#17324a'],
  },
  Lagos: {
    mitte: -384,
    bild: (
      <g>
        <Mast farbe="#8a6a2c" oben={-320} />
        <path d="M-2 -458L72 -386L2 -312L-73 -384Z" fill="#E9B628" {...strich} />
        <path d="M-2 -440L54 -386L2 -330L-55 -384Z" fill="none" stroke="#1d3b24" strokeWidth={5} />
        {FAHRPLAN}
      </g>
    ),
    text: [0, -350, 20, '#1d3b24'],
  },
};
/** Haltestelle; ort: Steiningen (aus der Bibliothek) oder eine Weltstadt. Kein Gesicht, nur Brille und Gepäck. */
export const Schild = ({ ort = 'Steiningen', x, y, mass = 1, dreh = 0, brille, zeit = 'tag' }) => {
  const s = SCHILDER[ort];
  return (
    <Ort x={x} y={y} mass={mass} dreh={dreh}>
      {s ? (
        <Flaeche
          style={{ filter: zeit === 'nacht' ? 'brightness(0.72) saturate(0.85)' : undefined }}
        >
          {s.bild}
          <Schrift x={s.text[0]} y={s.text[1]} fontSize={s.text[2]} farbe={s.text[3]}>
            {ort}
          </Schrift>
        </Flaeche>
      ) : (
        <Element name="haltestellenschild" zeit={zeit} x={0} y={0} />
      )}
      {brille && (
        <Teil y={s?.mitte ?? -404} mass={ort === 'Steiningen' ? 0.95 : 1.05}>
          <Brille />
        </Teil>
      )}
    </Ort>
  );
};

/* ---------- Linienbusse ---------- */

export const BUS = {
  Paris: '#2f7d6d',
  Tokio: '#c9c2ae',
  'New York': '#2c5f94',
  Lagos: '#d9a21f',
  Lima: '#a83a46',
  Oslo: '#7a3f9d',
  Steiningen: '#3E7A46',
};
/** Fellfarbe des Fabelwesens am Steuer; sonst sind alle gleich */
export const FELL = {
  Paris: '#e07a3f',
  Tokio: '#3f9f9a',
  'New York': '#e3a52c',
  Lagos: '#8a4fc0',
  Lima: '#8fb03a',
  Oslo: '#d85c86',
};
/** Bus von vorn, steht auf 0/0, 440 breit und 560 hoch. blinkt: 'links', 'rechts'; licht: Scheinwerfer an */
export const BusVorn = ({ ziel = 'Paris', blinkt, licht, fahrerin = true, ...ort }) => {
  const f = BUS[ziel];
  const [d, dd, h] = [dunkler(f, 0.24), dunkler(f, 0.48), heller(f)];
  const id = `scheibe${useId().replace(/\W/g, '')}`;
  return (
    <Teil {...ort}>
      <Rau kasten={[-330, -660, 660, 720]} fein={4}>
        <path d="M-236 6Q0 -22 238 5Q240 22 0 24Q-238 22 -236 6Z" fill="#11161a" />
        <path
          d="M-176 -50H-108V4Q-142 10 -176 4ZM108 -50H176V4Q142 10 108 4Z"
          fill="#16181b"
          {...strich}
        />
        {/* Spiegel */}
        <path
          d="M-206 -470Q-252 -476 -248 -430M206 -472Q250 -478 249 -430"
          fill="none"
          {...strich}
          strokeWidth={10}
        />
        <path
          d="M-268 -434L-230 -436L-232 -352L-266 -354ZM231 -436L269 -433L266 -354L233 -351Z"
          fill="#23282d"
          {...strich}
        />
        <path
          d="M-120 -556Q-116 -592 -92 -594Q0 -602 92 -594Q116 -592 120 -556Z"
          fill={d}
          {...strich}
        />
        <path
          d="M-261 -424L-240 -426M240 -426L260 -424"
          stroke="#5f787e"
          strokeWidth={6}
          strokeLinecap="round"
        />
        {/* Karosserie */}
        <path
          d="M-206 -520Q-200 -556 -160 -560Q0 -570 162 -559Q201 -555 207 -518Q222 -280 216 -44Q0 -30 -215 -43Q-221 -280 -206 -520Z"
          fill={f}
          {...strich}
        />
        <path
          d="M170 -557Q201 -553 207 -518Q222 -280 216 -44L172 -40Q186 -300 170 -557Z"
          fill={d}
        />
        <path
          d="M-190 -540Q-120 -553 60 -553"
          fill="none"
          stroke={h}
          strokeWidth={7}
          strokeLinecap="round"
        />
        {/* Zielanzeige */}
        <path d="M-150 -540L150 -541L147 -482L-148 -480Z" fill="#14181b" {...strich} />
        <Schrift y={-496} fontSize={ziel.length > 8 ? 36 : 44}>
          {ziel}
        </Schrift>
        <path d="M-152 -472Q0 -480 152 -472" fill="none" stroke={dd} strokeWidth={5} />
        <path
          d="M-170 -528v34M172 -528v34"
          stroke="#e08a2a"
          strokeWidth={9}
          strokeLinecap="round"
        />
        {/* Scheibe */}
        <path
          d="M-188 -466Q0 -476 189 -465Q198 -350 193 -252Q0 -240 -194 -251Q-198 -350 -188 -466Z"
          fill="#27363c"
          {...strich}
        />
        <path d="M-184 -458Q0 -468 184 -458L186 -424Q0 -432 -186 -424Z" fill="#17262b" />
        <path
          d="M-150 -252L-146 -330Q-118 -344 -92 -330L-88 -250ZM-66 -250L-62 -316Q-42 -326 -20 -316L-16 -249Z"
          fill="#5b2a75"
          {...duenn}
        />
        <path d="M-78 -424V-250M20 -428V-250" stroke="#E9B628" strokeWidth={6} />
        {fahrerin && (
          <g>
            <clipPath id={id}>
              <path d="M-188 -466Q0 -476 189 -465Q198 -350 193 -252Q0 -240 -194 -251Q-198 -350 -188 -466Z" />
            </clipPath>
            <g clipPath={`url(#${id})`}>
              <Fahrwesen farbe={FELL[ziel]} x={94} y={-168} mass={0.72} />
              <path d="M30 -246Q94 -304 160 -246" fill="none" stroke={L} strokeWidth={12} />
            </g>
          </g>
        )}
        <path
          d="M-172 -352L-128 -416M-168 -312L-98 -414M174 -300L186 -330"
          stroke="#5f787e"
          strokeWidth={6}
          strokeLinecap="round"
        />
        <path d="M0 -470V-248" {...strich} />
        <path
          d="M-188 -466Q0 -476 189 -465Q198 -350 193 -252Q0 -240 -194 -251Q-198 -350 -188 -466Z"
          fill="none"
          {...strich}
          strokeWidth={11}
        />
        <path
          d="M-36 -244L-104 -268M-150 -292L-66 -252M44 -244L-24 -268"
          {...strich}
          strokeWidth={6}
        />
        {/* Blechnähte und Gebrauchsspuren */}
        <path
          d="M-206 -232Q0 -218 208 -231M-96 -204V-92M98 -204V-92"
          fill="none"
          stroke={dd}
          strokeWidth={4}
        />
        <path
          d="M-190 -196l24 4M-182 -98l30 -4M126 -196l34 -5M-60 -196l22 2"
          stroke={d}
          strokeWidth={5}
          strokeLinecap="round"
        />
        {/* Front */}
        <path d="M-214 -214Q0 -200 215 -213" fill="none" stroke={h} strokeWidth={9} />
        <path d="M-82 -178L83 -179L78 -112L-79 -111Z" fill={d} {...strich} />
        <path
          d="M-70 -166H70M-69 -154H69M-68 -142H68M-67 -130H67M-66 -119H66"
          stroke={L}
          strokeWidth={4}
        />
        {[-1, 1].map((s) => (
          <g key={s}>
            <path
              d={`M${s * 112} -148Q${s * 114} -182 ${s * 148} -181Q${s * 182} -178 ${s * 181} -146Q${s * 178} -112 ${s * 146} -113Q${s * 112} -115 ${s * 112} -148Z`}
              fill={licht ? '#fff0b0' : '#d8cfa8'}
              {...strich}
            />
            <path
              d={`M${s * 124} -147Q${s * 126} -170 ${s * 147} -170Q${s * 170} -168 ${s * 170} -146Q${s * 168} -124 ${s * 146} -124Q${s * 125} -126 ${s * 124} -147Z`}
              fill="none"
              stroke={licht ? '#e0b64e' : '#9a9272'}
              strokeWidth={5}
            />
            {licht && (
              <path
                d={`M${s * 128} -160Q${s * 138} -172 ${s * 152} -168`}
                fill="none"
                stroke="#ffffff"
                strokeWidth={8}
                strokeLinecap="round"
              />
            )}
            <path
              d={`M${s * 186} -178L${s * 210} -177L${s * 210} -118L${s * 187} -117Z`}
              fill={(blinkt === 'links') === s < 0 && blinkt ? '#ff9a2a' : '#8a4a1c'}
              {...duenn}
            />
            {blinkt && (blinkt === 'links') === s < 0 && (
              <path
                d={`M${s * 224} -176L${s * 252} -194M${s * 228} -148L${s * 262} -148M${s * 224} -120L${s * 252} -102`}
                stroke="#ffb347"
                strokeWidth={9}
                strokeLinecap="round"
              />
            )}
          </g>
        ))}
        <path d="M-224 -84Q0 -72 225 -83L221 -38Q0 -26 -221 -37Z" fill="#30363b" {...strich} />
        <path d="M-46 -72L46 -72L45 -46L-45 -46Z" fill="#e9e2cc" {...duenn} />
        <path d="M-34 -59h16M-10 -59h12M10 -59h24" stroke="#30363b" strokeWidth={7} />
        <path
          d="M-196 -58Q-180 -68 -160 -60M160 -60Q180 -68 198 -58"
          fill="none"
          stroke="#5b6368"
          strokeWidth={8}
          strokeLinecap="round"
        />
      </Rau>
    </Teil>
  );
};

/** Bus von der Seite, fährt nach links: vorn 0, hinten 1180, steht auf 0/0. children sitzen hinter den Fenstern,
 * gezeichnet in denselben Maßen (Boden bei -100). offen: Türseite mit offenen Türen, sonst die Fahrerseite ohne Türen */
const SCHEIBEN = [
  'M202 -490Q286 -496 370 -492Q376 -390 372 -290Q288 -284 200 -288Q196 -390 202 -490Z',
  'M402 -492Q486 -497 570 -493Q575 -390 571 -290Q486 -285 400 -289Q397 -390 402 -492Z',
  'M782 -493Q866 -497 948 -492Q953 -390 949 -290Q864 -285 780 -289Q777 -390 782 -493Z',
  'M980 -492Q1056 -496 1130 -488Q1138 -390 1134 -290Q1056 -285 978 -289Q975 -390 980 -492Z',
];
const FAHRERSEITE = [
  'M66 -488Q118 -496 168 -492Q173 -390 169 -272Q116 -262 62 -270Q54 -380 66 -488Z',
  'M604 -493Q676 -497 748 -493Q753 -390 749 -290Q676 -285 602 -289Q598 -390 604 -493Z',
];
const TUEREN = [
  'M62 -498Q114 -506 166 -502Q172 -280 168 -76Q114 -70 60 -76Q54 -290 62 -498Z',
  'M602 -503Q676 -508 750 -503Q756 -280 751 -76Q676 -70 601 -76Q596 -290 602 -503Z',
];
const Sitz = ({ x }) => (
  <g>
    <path
      d={`M${x + 34} -380Q${x + 62} -392 ${x + 70} -366L${x + 74} -200L${x + 24} -200Q${x + 40} -290 ${x + 34} -380Z`}
      fill="#5b2a75"
      {...duenn}
    />
    <path
      d={`M${x + 58} -378Q${x + 66} -300 ${x + 62} -204`}
      fill="none"
      stroke="#3b1a4e"
      strokeWidth={7}
    />
  </g>
);
const Rad = ({ x, farbe }) => (
  <g transform={`translate(${x} -62)`}>
    <path d="M-92 -6Q-92 -98 -2 -100Q92 -98 94 -6Z" fill="#0e1113" {...strich} />
    <path
      d="M-102 -10Q-100 -108 -1 -110Q102 -108 104 -10"
      fill="none"
      {...strich}
      strokeWidth={13}
    />
    <path
      d="M-102 -10Q-100 -108 -1 -110Q102 -108 104 -10"
      fill="none"
      stroke={farbe}
      strokeWidth={6}
    />
    <path
      d="M-66 1Q-65 -65 1 -66Q66 -64 66 0Q64 64 -1 65Q-64 63 -66 1Z"
      fill="#23272b"
      {...strich}
    />
    <path
      d="M-53 -20Q-40 -52 -8 -56M20 -53Q44 -42 53 -16"
      fill="none"
      stroke="#474d52"
      strokeWidth={5}
      strokeLinecap="round"
    />
    <path
      d="M-42 0Q-40 -42 1 -42Q42 -40 42 1Q40 42 -1 42Q-41 40 -42 0Z"
      fill="#8b9492"
      {...duenn}
    />
    <path d="M14 -38Q42 -30 42 1Q40 42 -1 42Q30 22 14 -38Z" fill="#666f6e" />
    <path
      d="M-28 1Q-27 -28 1 -28Q28 -26 28 0Q26 28 -1 28Q-27 26 -28 1Z"
      fill="#59615f"
      {...duenn}
    />
    {Array.from({ length: 8 }, (_, i) => {
      const w = (i * Math.PI) / 4 + 0.3;
      return (
        <path
          key={i}
          d={`M${35 * Math.cos(w)} ${35 * Math.sin(w)}h0.1`}
          {...strich}
          strokeWidth={7}
        />
      );
    })}
    <path d="M-11 0Q-10 -11 1 -11Q11 -10 11 1Q10 11 -1 11Q-11 9 -11 0Z" fill="#b9bfb6" {...duenn} />
  </g>
);
export const BusSeite = ({
  ziel = 'Paris',
  offen,
  fahrer = 'links',
  rede,
  hand,
  x,
  y,
  mass = 1,
  dreh = 0,
  children,
}) => {
  const f = BUS[ziel];
  const [d, dd, h] = [dunkler(f, 0.24), dunkler(f, 0.48), heller(f)];
  const fenster = offen ? SCHEIBEN : [...SCHEIBEN, ...FAHRERSEITE];
  const kasten =
    'M20 -300Q24 -470 44 -520Q56 -562 104 -568Q360 -581 640 -577Q900 -579 1110 -566Q1158 -560 1166 -516Q1182 -320 1175 -96Q1172 -70 1140 -69Q700 -60 46 -70Q14 -72 13 -104Q10 -200 20 -300Z';
  const loecher = [...fenster, ...(offen ? TUEREN : [])].join('');
  return (
    <Ort x={x} y={y} mass={mass} dreh={dreh}>
      <Flaeche>
        <path d="M-10 4Q600 -20 1190 3Q1196 24 600 26Q-12 24 -10 4Z" fill="#11161a" />
        {/* innen */}
        <path d="M40 -520H1150V-80H40Z" fill="#2c3b40" />
        <path d="M40 -520H1150V-470Q600 -462 40 -470Z" fill="#46585c" />
        <path d="M40 -150H1150V-80H40Z" fill="#1c2429" />
        {[230, 310, 430, 510, 800, 880, 1000, 1070].map((s) => (
          <Sitz key={s} x={s} />
        ))}
        <path
          d="M186 -500V-90M586 -500V-90M766 -500V-90M190 -458Q600 -450 1140 -458"
          fill="none"
          {...strich}
          strokeWidth={12}
        />
        <path
          d="M186 -500V-90M586 -500V-90M766 -500V-90M190 -458Q600 -450 1140 -458"
          fill="none"
          stroke="#E9B628"
          strokeWidth={6}
        />
        {offen && <path d="M56 -112H172V-76H56ZM598 -112H754V-76H598Z" fill="#59615f" {...duenn} />}
      </Flaeche>
      {fahrer && !offen && (
        <Flaeche>
          <Fahrwesen farbe={FELL[ziel]} ansicht={fahrer} rede={rede} x={122} y={-134} mass={0.84} />
        </Flaeche>
      )}
      {children}
      <Flaeche>
        <Rau>
          {/* Dach */}
          <path
            d="M404 -574Q410 -606 436 -608Q560 -616 668 -606Q690 -602 694 -574Z"
            fill={d}
            {...strich}
          />
          <path
            d="M452 -596V-580M480 -598V-580M508 -599V-580M536 -600V-580M564 -600V-580"
            {...duenn}
            strokeWidth={4}
          />
          <path
            d="M900 -574Q904 -590 920 -591L1000 -590Q1014 -588 1018 -572Z"
            fill={dd}
            {...strich}
          />
          <path d={`${kasten}${loecher}`} fillRule="evenodd" fill={f} {...strich} strokeWidth={6} />
          {/* Flächenton: Unterkante und Heck liegen im Schatten */}
          <path
            d="M18 -122Q320 -114 600 -119T1130 -124Q1140 -330 1128 -556Q1160 -550 1166 -516Q1182 -320 1173 -96Q1170 -72 1140 -71Q700 -62 46 -72Q16 -74 18 -122Z"
            fill={d}
          />
          <path
            d={
              offen
                ? 'M174 -214Q380 -206 596 -212V-184Q380 -178 174 -186ZM756 -212Q960 -207 1129 -213V-186Q960 -180 756 -184Z'
                : 'M18 -216Q560 -204 1130 -213V-186Q560 -177 17 -188Z'
            }
            fill={h}
          />
          <path
            d="M110 -555Q420 -568 640 -563Q900 -566 1086 -553"
            fill="none"
            stroke={h}
            strokeWidth={6}
            strokeLinecap="round"
          />
          <path d="M52 -530Q600 -546 1160 -528" fill="none" stroke={dd} strokeWidth={4} />
          {/* Blechnähte, Klappen, Tankdeckel */}
          <path
            d="M182 -270V-74M386 -276V-196M584 -276V-74M764 -276V-74M964 -276V-196M1130 -276V-72M456 -170L560 -168L561 -96L455 -97ZM1000 -170L1110 -170L1112 -98L1002 -96Z"
            fill="none"
            stroke={dd}
            strokeWidth={4}
            strokeLinejoin="round"
          />
          <path d="M498 -156h22M1044 -156h22" {...duenn} strokeWidth={6} />
          <path
            d="M786 -262Q812 -266 820 -260L821 -232Q804 -228 787 -232Z"
            fill={d}
            stroke={dd}
            strokeWidth={4}
          />
          {/* Gebrauchsspuren */}
          <path
            d="M214 -254l34 5M224 -244l18 3M640 -250l26 -4M652 -240l40 -5M900 -246l22 4M1040 -252l44 -6M1052 -240l20 -3"
            stroke={d}
            strokeWidth={4}
            strokeLinecap="round"
          />
          <path
            d="M432 -92l14 -22M446 -88l12 -18M208 -92l-14 -20M982 -90l16 -24M760 -90l-12 -20M1090 -90l12 -16M1112 -88l10 -20"
            stroke={dd}
            strokeWidth={5}
            strokeLinecap="round"
          />
          {/* Scheiben: Gummi, Schiebefenster, ein fester Lichtstrich */}
          {fenster.map((p) => (
            <g key={p}>
              <path d={p} fill="none" stroke={L} strokeWidth={13} strokeLinejoin="round" />
              <path d={p} fill="none" stroke="#33393d" strokeWidth={5} strokeLinejoin="round" />
            </g>
          ))}
          <path
            d="M204 -430L371 -432M403 -432L571 -432M783 -432L949 -432M980 -432L1132 -431M288 -490V-434M488 -491V-434M866 -491V-434M1056 -490V-434"
            fill="none"
            {...strich}
            strokeWidth={6}
          />
          <path
            d="M216 -402L238 -424M216 -376L262 -424M416 -404L436 -424M796 -404L816 -424M796 -378L840 -424M994 -404L1014 -424"
            stroke="#6d868b"
            strokeWidth={6}
            strokeLinecap="round"
          />
          {offen &&
            TUEREN.map((p, i) => (
              <g key={p}>
                <path d={p} fill="none" {...strich} strokeWidth={9} />
                {(i
                  ? [
                      [602, -34],
                      [751, 34],
                    ]
                  : [
                      [62, -30],
                      [167, 30],
                    ]
                ).map(([tx, b]) => (
                  <g key={tx}>
                    <path
                      d={`M${tx} -502L${tx + b} -488Q${tx + b * 1.1} -280 ${tx + b} -60L${tx} -75Z`}
                      fill={d}
                      {...strich}
                    />
                    <path
                      d={`M${tx + b * 0.24} -478L${tx + b * 0.78} -468L${tx + b * 0.8} -118L${tx + b * 0.24} -126Z`}
                      fill="#5b7378"
                      {...duenn}
                    />
                    <path
                      d={`M${tx + b * 0.4} -330L${tx + b * 0.66} -372`}
                      stroke="#8fa8ab"
                      strokeWidth={5}
                      strokeLinecap="round"
                    />
                    <path d={`M${tx - b * 0.3} -330V-190`} {...strich} strokeWidth={11} />
                    <path
                      d={`M${tx - b * 0.3} -330V-190`}
                      stroke="#E9B628"
                      strokeWidth={5}
                      strokeLinecap="round"
                    />
                  </g>
                ))}
              </g>
            ))}
          {/* Bug mit Frontscheibe, Spiegel, Stoßstange, Lampen */}
          <path d="M46 -500Q28 -440 24 -300L42 -292Q44 -420 56 -498Z" fill="#33454a" {...strich} />
          <path d="M34 -330L44 -400" stroke="#6d868b" strokeWidth={5} strokeLinecap="round" />
          <path d="M52 -520Q6 -540 -14 -500" fill="none" {...strich} strokeWidth={9} />
          <path
            d="M-28 -502Q-12 -510 0 -500L2 -424Q-12 -416 -26 -424Z"
            fill="#23282d"
            {...strich}
          />
          <path
            d="M8 -116Q200 -106 214 -110L208 -72Q100 -62 14 -64Q4 -70 8 -116Z"
            fill="#30363b"
            {...strich}
          />
          <path
            d="M1178 -118Q1080 -108 1000 -110L1006 -72Q1100 -62 1172 -64Q1184 -70 1178 -118Z"
            fill="#30363b"
            {...strich}
          />
          <path
            d="M16 -176Q38 -184 50 -166Q54 -140 40 -130Q24 -126 14 -132Z"
            fill="#e6dba6"
            {...strich}
          />
          <path
            d="M24 -168Q36 -166 38 -148"
            fill="none"
            stroke="#fffbe8"
            strokeWidth={5}
            strokeLinecap="round"
          />
          <path
            d="M1150 -262Q1164 -266 1174 -260L1176 -166Q1164 -160 1150 -164Z"
            fill="#b32834"
            {...strich}
          />
          <path d="M1151 -226L1175 -226L1176 -200L1151 -200Z" fill="#e08a2a" {...duenn} />
          <path
            d="M400 -132h16M724 -132h16M1128 -132h14"
            stroke="#e08a2a"
            strokeWidth={9}
            strokeLinecap="round"
          />
          <Rad x={300} farbe={h} />
          <Rad x={890} farbe={h} />
          <path
            d="M792 -556Q900 -560 1008 -556L1006 -514Q900 -510 794 -514Z"
            fill="#14181b"
            {...strich}
          />
        </Rau>
        {/* Bei offener Tür lehnt sich das Fabelwesen hinaus */}
        {fahrer && offen && (
          <Fahrwesen
            farbe={FELL[ziel]}
            ansicht={fahrer}
            {...{ rede, hand }}
            x={112}
            y={-92}
            mass={0.9}
          />
        )}
        <Schrift x={900} y={-523} fontSize={34}>
          {ziel}
        </Schrift>
      </Flaeche>
    </Ort>
  );
};

/** Tomatenpflanze im Topf, steht auf 0/0 */
export const Tomaten = (ort) => (
  <Teil {...ort}>
    <path d="M-34 -58L34 -59L26 0Q0 5 -26 1Z" fill="#a5562f" {...strich} />
    <path d="M10 -58L34 -59L26 0L8 2Z" fill="#74381f" />
    <path d="M-40 -74L40 -75L38 -54L-39 -53Z" fill="#b86339" {...strich} />
    <path d="M2 -72Q-6 -160 4 -268" fill="none" stroke="#c9a468" strokeWidth={8} />
    <path
      d="M-4 -72Q18 -130 -8 -176Q-22 -220 6 -264"
      fill="none"
      stroke="#2f6a35"
      strokeWidth={9}
      strokeLinecap="round"
    />
    {[
      [-6, -140, -1, 1],
      [6, -176, 1, 1.05],
      [-12, -214, -1, 0.9],
      [6, -250, 1, 0.8],
      [2, -106, 1, 0.8],
    ].map(([x, y, s, g]) => (
      <path
        key={y}
        transform={`translate(${x} ${y}) scale(${s * g} ${g})`}
        d="M0 0Q14 -28 34 -22Q40 -38 58 -30Q56 -16 70 -8Q58 6 46 2Q42 18 26 12Q12 16 0 0Z"
        fill="#3E7A46"
        {...duenn}
      />
    ))}
    {[
      [-34, -116, 17],
      [38, -146, 19],
      [-40, -186, 15],
      [34, -220, 14],
      [18, -92, 15],
    ].map(([x, y, r]) => (
      <g key={y}>
        <path
          d={`M${x - r} ${y}Q${x - r} ${y - r} ${x} ${y - r * 0.9}Q${x + r * 1.1} ${y - r} ${x + r} ${y + 1}Q${x + r * 0.8} ${y + r} ${x} ${y + r}Q${x - r} ${y + r * 0.9} ${x - r} ${y}Z`}
          fill="#d2352b"
          {...duenn}
        />
        <path
          d={`M${x - r * 0.5} ${y - r * 0.9}L${x} ${y - r * 0.5}L${x + r * 0.5} ${y - r * 0.9}`}
          fill="none"
          stroke="#2f6a35"
          strokeWidth={5}
          strokeLinecap="round"
        />
      </g>
    ))}
  </Teil>
);

/** Wahlplakat im Bus, frei erfundene Parteien */
export const Wahlzettel = ({ zeilen, farbe = '#E9B628', schrift = '#002808', ...ort }) => (
  <Teil {...ort}>
    <path d="M-88 -58L86 -62L90 56L-84 61Z" fill={farbe} {...strich} />
    {zeilen.map((z, i) => (
      <Schrift key={z} x={1} y={-8 + i * 42} fontSize={39} farbe={schrift}>
        {z}
      </Schrift>
    ))}
    <path d="M-20 -72L22 -74L20 -54L-19 -52Z" fill="#d8cfb0" {...duenn} strokeWidth={2} />
  </Teil>
);

/** Zettel am leeren Platz der Haltestelle */
export const Zettel = ({ zeilen, ...ort }) => (
  <Teil {...ort}>
    <path d="M-7 60L8 60L10 128L-5 128Z" fill="#8a5a38" {...strich} />
    <path d="M-92 -70L88 -76L96 62L30 70L22 62L-88 72Z" fill="#efe6cc" {...strich} />
    {zeilen.map((z, i) => (
      <Schrift key={z} x={2} y={-26 + i * 38} fontSize={31} farbe="#1c2a22">
        {z}
      </Schrift>
    ))}
  </Teil>
);

/** Loch im Gehweg mit Rissen, wo die Haltestelle stand */
export const Loch = (ort) => (
  <Teil {...ort}>
    <path d="M-62 2L-40 -14L-8 -18L30 -17L60 -4L52 12L14 20L-34 17Z" fill="#8a8c84" {...duenn} />
    <path d="M-38 1L-14 -9L20 -8L38 2L18 11L-20 10Z" fill="#0b0d0f" {...duenn} />
    <path d="M60 -4L92 -12L104 -4M-62 2L-92 8M14 20L24 34" fill="none" {...duenn} />
  </Teil>
);

/** Mikrofon für Durchsagen, in der Hand */
export const Funkgeraet = ({ mass = 1 }) => (
  <g transform={`scale(${mass})`}>
    <path d="M-15 -62L15 -63L18 20L-17 21Z" fill="#23282d" {...strich} />
    <path d="M-9 -52H9M-9 -42H9M-9 -32H9" stroke="#8b9492" strokeWidth={4} />
    <path d="M11 -62V-104" {...strich} strokeWidth={7} />
    <path d="M-9 -16L9 -17V-4L-9 -3Z" fill="#E42441" {...duenn} />
  </g>
);

/* ---------- Netzplan ---------- */

const LINIEN = [
  [
    '#2f8f7d',
    'Paris',
    'New York',
    [
      [-560, -190],
      [-330, -170],
      [-190, -20],
      [0, 0],
      [210, 30],
      [350, 190],
      [560, 200],
    ],
  ],
  [
    '#E42441',
    'Tokio',
    'Lagos',
    [
      [560, -210],
      [330, -190],
      [170, -60],
      [0, 0],
      [-190, 60],
      [-300, 205],
      [-545, 215],
    ],
  ],
  [
    '#E9B628',
    'Lima',
    'Oslo',
    [
      [-590, 10],
      [-400, 22],
      [-220, -10],
      [0, 0],
      [200, -16],
      [400, 6],
      [590, -8],
    ],
  ],
  [
    '#8300E9',
    'Daun',
    'Mars',
    [
      [-30, -270],
      [-46, -180],
      [18, -90],
      [0, 0],
      [-24, 90],
      [34, 190],
      [12, 268],
    ],
  ],
];
/** Netzplan, Mitte 0/0, 1400 × 740; alle Linien kreuzen sich in einem Punkt */
export const Netzplan = (ort) => (
  <Teil {...ort}>
    <path
      d="M-700 -372Q-340 -384 0 -374T702 -366Q712 0 700 372Q300 380 -40 372T-698 376Q-712 60 -700 -372Z"
      fill="#efe6cc"
      {...strich}
      strokeWidth={8}
    />
    <path d="M-692 -364Q0 -376 694 -358L696 -320Q0 -334 -694 -324Z" fill="#dccfab" />
    <path d="M-230 -372L-222 372M236 -372L230 372" stroke="#d3c59f" strokeWidth={6} />
    {LINIEN.map(([farbe, von, bis, punkte]) => {
      const mitte = (i) => [
        (punkte[i][0] + punkte[i + 1][0]) / 2,
        (punkte[i][1] + punkte[i + 1][1]) / 2,
      ];
      const d = `M${punkte[0]}${punkte
        .slice(1, -1)
        .map((p, i) => `Q${p} ${i === punkte.length - 3 ? punkte.at(-1) : mitte(i + 1)}`)
        .join('')}`;
      return (
        <g key={farbe}>
          <path d={d} fill="none" stroke={L} strokeWidth={27} strokeLinecap="round" />
          <path d={d} fill="none" stroke={farbe} strokeWidth={18} strokeLinecap="round" />
          {[
            [von, punkte[0]],
            [bis, punkte.at(-1)],
          ].map(([name, [x, y]]) => (
            <g key={name}>
              <path
                d={`M${x - 19} ${y}Q${x - 18} ${y - 20} ${x + 1} ${y - 20}Q${x + 20} ${y - 18} ${x + 19} ${y + 1}Q${x + 17} ${y + 20} ${x - 1} ${y + 19}Q${x - 20} ${y + 17} ${x - 19} ${y}Z`}
                fill="#fffaf0"
                {...strich}
              />
              <Schrift
                x={Math.abs(x) < 100 ? x + 34 : x}
                y={Math.abs(x) < 100 ? y + 14 : y - 36}
                fontSize={42}
                farbe="#1c2a22"
                textAnchor={Math.abs(x) < 100 ? 'start' : 'middle'}
              >
                {name}
              </Schrift>
            </g>
          ))}
        </g>
      );
    })}
    <path
      d="M-62 4Q-60 -56 2 -58Q62 -54 60 2Q56 58 -2 58Q-60 56 -62 4Z"
      fill="#fffaf0"
      {...strich}
      strokeWidth={10}
    />
    <path d="M-34 2Q-32 -32 1 -32Q34 -30 33 1Q30 32 -1 32Q-34 30 -34 2Z" fill="#002808" />
    <path d="M78 -120L396 -128L400 -58L80 -52Z" fill="#002808" {...strich} />
    <Schrift x={238} y={-72} fontSize={52}>
      Steiningen
    </Schrift>
  </Teil>
);

/** Kofferraum der Limousine von hinten: Öffnung und hochgeklappter Deckel, in den Maßen der Zeichnung (Mitte 0, Standlinie 700).
 * Zwischen beiden Teilen sitzen die Muffs. */
export const KofferraumHinten = () => (
  <g>
    <path
      d="M-246 350Q-244 150 -226 120Q0 104 226 120Q244 150 246 350Z"
      fill="#17615F"
      {...strich}
      strokeWidth={6}
    />
    <path
      d="M-214 336Q-212 168 -198 146Q0 134 198 146Q212 168 214 336Z"
      fill="#202428"
      {...strich}
    />
    <path
      d="M-150 190Q0 180 150 190M-150 300Q0 292 150 300"
      fill="none"
      stroke="#33373D"
      strokeWidth={9}
    />
    <path
      d="M-232 352Q0 340 232 352L238 520Q0 532 -238 520Z"
      fill="#0d1012"
      {...strich}
      strokeWidth={6}
    />
  </g>
);
export const KofferraumKante = () => (
  <g>
    <path
      d="M-246 494Q-120 506 0 506T246 494L250 548Q0 560 -250 548Z"
      fill="#17615F"
      {...strich}
      strokeWidth={6}
    />
    <path d="M-64 516L64 516L64 547L-64 547Z" fill="#ffffff" {...duenn} />
    <path d="M-62 518H-51V545H-62Z" fill="#2B5FA8" />
    <Schrift x={7} y={540} fontSize={25} farbe="#202428">
      JD 2027
    </Schrift>
  </g>
);
