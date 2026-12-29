import { Teil } from '../musikwettbewerb/requisiten.jsx';
import { L, duenn, strich, ton } from '../weltstadt/strich.js';

/* Campingzeug der Ufo-Familie: Kühlbox und gefüllter Kofferraum. Schatten liegen immer rechts als dunklerer Ton des Materials. */

const dunkler = (f, a = 0.35) => ton(f, L, a);
const heller = (f, a = 0.35) => ton(f, '#fff3d6', a);
/** Umriss und Innenlinie im Kofferraum, der in doppelter Größe gezeichnet ist */
const aussen = { ...strich, strokeWidth: 5.4 };
const innen = { ...strich, strokeWidth: 3, fill: 'none' };
const Linie = ({ d, farbe = L, w = 3 }) => <path d={d} {...innen} stroke={farbe} strokeWidth={w} />;

/* ---------- Kühlbox ---------- */

/** Alte Kühlbox: Kunststoffdeckel mit Rille, Klemmbügel, Roststellen, Aufkleber vom letzten Urlaub, Schmelzwasser am Ablauf */
export const Kuehlbox = (ort) => (
  <Teil {...ort}>
    {/* Bügel, links in der Halterung verbogen, Griff mit Klebeband */}
    <path
      d="M-57 -72Q-63 -102 -41 -109Q-3 -118 38 -110Q58 -104 55 -74"
      fill="none"
      {...strich}
      strokeWidth={12}
    />
    <path
      d="M-57 -72Q-63 -102 -41 -109Q-3 -118 38 -110Q58 -104 55 -74"
      fill="none"
      stroke="#aeb6b2"
      strokeWidth={5.6}
    />
    <path
      d="M-24 -118Q-2 -122 21 -118Q25 -112 21 -106Q-2 -110 -23 -106Q-28 -112 -24 -118Z"
      fill="#2b3134"
      {...duenn}
    />
    <path d="M-7 -120L5 -120L4 -108L-6 -108Z" fill="#c9a24a" {...duenn} strokeWidth={2} />
    <Linie d="M-17 -117L-18 -108M12 -118L12 -108" farbe="#566064" w={2} />
    {/* Kasten: Vorderseite, Schattenseite, eingezogener Sockel */}
    <path
      d="M-65 -60Q0 -55 65 -62Q66 -40 62 -15Q61 -1 52 1Q0 5 -51 2Q-60 1 -61 -12Q-66 -38 -65 -60Z"
      fill="#2f7f8f"
      {...strich}
    />
    <path d="M42 -59Q55 -60 65 -62Q66 -40 62 -15Q61 -1 52 1L31 2.6Q43 -26 42 -59Z" fill="#1f5663" />
    <path d="M-63.5 -52Q0 -47 64.5 -54L65 -61.5Q0 -55 -65 -59.5Z" fill="#184751" />
    <Linie d="M-61 -13Q-20 -8 14 -9M27 -10L61 -15" farbe="#184751" w={2.6} />
    <path d="M-60 -38Q-58 -24 -57 -17L-53 -17Q-56 -28 -56 -39Z" fill="#69b3bb" />
    {/* Beule mit abgeplatztem Lack */}
    <path d="M46 -39Q53 -43 58 -37Q58 -29 51 -28Q45 -32 46 -39Z" fill="#153f49" />
    <path d="M47 -31Q51 -27 57 -31L55 -26L49 -26Z" fill="#8d9698" />
    <path d="M-51 -5L-43 -7L-40 -2L-46 1L-52 0ZM17 -5L24 -4L22 0L16 -1Z" fill="#a1562a" />
    {/* Aufkleber: Berg, See und Sonne, eine Ecke hängt ab */}
    <path d="M-49 -45L-3 -42L-5 -12L-41 -14L-50 -22Z" fill="#efe6cc" {...duenn} strokeWidth={2.4} />
    <path d="M-46 -42L-6 -39.5L-7 -23L-46.5 -25Z" fill="#E9B628" />
    <path d="M-46.5 -26L-37 -36L-31 -30L-21 -39.5L-7 -24L-7 -22L-46.5 -24Z" fill="#5a4a6a" />
    <path
      d="M-37 -36L-34 -33L-37 -31.5L-40 -33ZM-21 -39.5L-16 -34L-21 -33L-25 -35.5Z"
      fill="#fffdf2"
    />
    <path d="M-46.5 -25L-7 -23L-7.5 -15.5L-41 -17.5L-47 -22Z" fill="#2f6f9a" />
    <Linie d="M-40 -21L-29 -20.5M-22 -19L-12 -18.5" farbe="#9cc7d4" w={1.8} />
    <path d="M-50 -22L-41 -14L-42 -21.5Z" fill="#c9bf9f" {...duenn} strokeWidth={2} />
    {/* runder Aufkleber mit drei Augen, halb abgekratzt */}
    <path
      d="M15 -43Q29 -47 33 -34Q32 -22 21 -20L18 -25L13 -23Q8 -35 15 -43Z"
      fill="#8300E9"
      {...duenn}
      strokeWidth={2.2}
    />
    <path
      d="M14 -33Q17 -37 20 -33Q17 -30 14 -33ZM23 -34Q26 -38 29 -34Q26 -31 23 -34ZM18 -39.5Q21.5 -43 25 -39.5Q21.5 -36.5 18 -39.5Z"
      fill="#fffdf2"
    />
    <path
      d="M17 -33.5h.1M26 -34.5h.1M21.5 -39.800h.1"
      stroke={L}
      strokeWidth={2.6}
      strokeLinecap="round"
    />
    {/* Deckel: Wölbung, Lichtkante, Fuge, Gebrauchsspuren */}
    <path
      d="M-73 -77Q-74 -87 -64 -89Q-48 -95 0 -95Q48 -95 63 -90Q74 -88 73 -78L71 -64Q70 -59 63 -58.5Q0 -52 -63 -57Q-70 -57 -71 -63Z"
      fill="#e6dfca"
      {...strich}
    />
    <path
      d="M-72 -70Q0 -64 72 -71.5L71 -64Q70 -59 63 -58.5Q0 -52 -63 -57Q-70 -57 -71 -63Z"
      fill="#b3a98d"
    />
    <path d="M48 -93Q58 -92 63 -90Q74 -88 73 -78L71.5 -71L55 -69.5Q57 -82 48 -93Z" fill="#c7bda1" />
    <Linie d="M-58 -82Q-20 -86 -2 -86M8 -86L22 -85.5" farbe="#fffdf2" w={3.4} />
    <Linie d="M-72 -70Q-30 -66 -14 -66.5M16 -66.5Q50 -68 72 -71.5" farbe="#7d745c" w={2.2} />
    <path
      d="M28 -80Q35 -84 41 -79Q39 -74 31 -75ZM-46 -76L-40 -78L-36 -74L-43 -73Z"
      fill="#b3a98d"
    />
    {/* Klemmbügel aus Blech mit Niete */}
    <path d="M-13 -78Q0 -80 13 -78L12 -63L-12 -63Z" fill="#8d9698" {...duenn} strokeWidth={2.4} />
    <path d="M-9 -68L9 -68L10 -47Q0 -43 -10 -47Z" fill="#cdd4ce" {...duenn} strokeWidth={2.6} />
    <path d="M3 -67L9 -68L10 -47L4 -45.5Z" fill="#8d9698" />
    <Linie d="M-6 -52Q0 -50 6 -52" w={2.2} />
    <circle cx={0} cy={-73} r={2.2} fill={L} />
    {/* Halterungen des Bügels */}
    {[-58, 57].map((x) => (
      <g key={x}>
        <path
          d={`M${x - 8} -77Q${x} -82 ${x + 8} -76L${x + 7} -63Q${x} -59 ${x - 7} -63Z`}
          fill="#566064"
          {...duenn}
          strokeWidth={2.4}
        />
        <circle cx={x} cy={-71} r={2.6} fill="#cdd4ce" />
      </g>
    ))}
    {/* Ablauf mit Schmelzwasser */}
    <path d="M37 -9L46 -10L46 -2L38 -1Z" fill="#2b3134" {...duenn} strokeWidth={2} />
    <path d="M41 -1Q36 7 41 9Q47 8 44 -1Z" fill="#9cc7d4" {...duenn} strokeWidth={1.8} />
  </Teil>
);

/* ---------- Kofferraum, gezeichnet in doppelter Größe: Regalbrett bei y -206, Boden bei y -40 ---------- */

/** Konservendose mit Rillen, Banderole und Schattenseite; leer: aufgebogener Deckel mit Löffel */
const Dose = ({ x, y, farbe, b = 21, h = 48, dreh = 0, leer, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${dreh})`}>
    {leer && (
      <>
        <path
          d={`M-4 ${-h}L-15 ${-h - 27}L-10 ${-h - 30}L4 ${-h - 2}Z`}
          fill="#aeb6b2"
          {...duenn}
        />
        <path
          d={`M-6 ${-h - 4}Q2 ${-h - 28} 23 ${-h - 27}Q26 ${-h - 12} ${b - 2} ${-h}Z`}
          fill="#cdd4ce"
          {...duenn}
        />
        <Linie d={`M4 ${-h - 9}Q10 ${-h - 21} 20 ${-h - 21}`} farbe="#8d9698" w={2.6} />
      </>
    )}
    <path
      d={`M${-b} -4Q${-b - 1} ${-h / 2} ${-b} ${-h + 3}Q0 ${-h - 6} ${b} ${-h + 3}Q${b - 1.5} ${-h / 2} ${b} -4Q0 5 ${-b} -4Z`}
      fill="#aeb6b2"
      {...aussen}
      strokeWidth={4.6}
    />
    <path
      d={`M${-b + 1.5} -11Q0 -4 ${b - 1.5} -11L${b - 2} ${-h + 11}Q0 ${-h + 18} ${-b + 1.5} ${-h + 11}Z`}
      fill={farbe}
    />
    {children}
    <path
      d={`M${b * 0.45} -3Q${b * 0.75} -3 ${b - 2} -5L${b - 2} ${-h + 5}Q${b * 0.7} ${-h + 8} ${b * 0.45} ${-h + 9}Q${b * 0.62} ${-h / 2} ${b * 0.45} -3Z`}
      fill={dunkler(farbe, 0.5)}
    />
    <Linie d={`M${-b + 2} ${-h + 5}Q0 ${-h + 12} ${b - 2} ${-h + 5}`} w={2.4} />
    <Linie d={`M${-b + 5} ${-h + 3}Q-4 ${-h - 1} 6 ${-h}`} farbe="#eef1ec" w={2.4} />
  </g>
);

/** Klopapier unter dem gehäkelten Hut */
const Haekelhut = () => (
  <g transform="translate(-124 -206)">
    <path d="M-25 -2L-26 -34L25 -35L26 -3Q0 6 -25 -2Z" fill="#efe9d8" {...aussen} />
    <path d="M10 1L11 -34L25 -35L26 -3Q18 1 10 1Z" fill="#b9b09a" />
    <path d="M-25 -9L-34 -5L-31 3L-22 -1Z" fill="#fffdf2" {...duenn} />
    <path
      d="M-40 -32Q-37 -22 -29 -27Q-22 -17 -14 -24Q-6 -15 1 -24Q9 -16 16 -25Q25 -18 29 -28Q38 -25 39 -34Q35 -46 24 -48Q27 -78 4 -84Q-24 -86 -26 -49Q-38 -45 -40 -32Z"
      fill="#c9213b"
      {...aussen}
    />
    <path
      d="M8 -83Q27 -77 24 -48Q35 -46 39 -34Q38 -25 29 -28Q25 -18 16 -25Q21 -50 8 -83Z"
      fill="#861a2c"
    />
    <path d="M-27 -51Q-2 -39 24 -50L24 -41Q-2 -30 -28 -41Z" fill="#efe9d8" {...duenn} />
    {/* Maschen als kurze, ungleiche Bögen */}
    <Linie
      d="M-19 -59q4 5 8 1q4 5 8 1q4 4 7 0M-17 -70q4 5 8 1q4 4 7 0M-33 -34q4 4 7 0M-20 -33q4 4 7 0M-6 -31q4 4 7 0"
      farbe="#f08c98"
      w={2.6}
    />
    <path
      d="M-10 -84L-16 -94L-6 -91L-3 -101L3 -92L12 -96L8 -86L14 -80L4 -79L-1 -74L-5 -80Z"
      fill="#E9B628"
      {...duenn}
    />
  </g>
);

/** Gartenzwerg mit drittem Auge und Bierkrug */
const Zwerg = () => (
  <g transform="translate(52 -207)">
    {/* Stiefel, Kittel, Gürtel */}
    <path
      d="M-28 -10L-31 1Q-16 6 -3 1L-3 -10ZM4 -10L4 1Q18 6 32 0L27 -10Z"
      fill="#4a2f1c"
      {...duenn}
    />
    <path d="M-30 -8Q-38 -34 -24 -57L25 -58Q39 -34 31 -8Q0 4 -30 -8Z" fill="#2c6b8f" {...aussen} />
    <path d="M12 -3Q23 -28 14 -57L25 -58Q39 -34 31 -8Q22 -4 12 -3Z" fill="#1b4560" />
    <path d="M-33 -23Q0 -13 34 -23L33 -13Q0 -3 -32 -13Z" fill="#2b1d14" {...duenn} />
    <path d="M-7 -20L6 -20L6 -6L-6 -6Z" fill="#E9B628" {...duenn} />
    {/* Bart aus Strähnen */}
    <path
      d="M-25 -70Q-32 -50 -23 -37L-19 -43Q-16 -30 -9 -24L-6 -33Q-1 -21 3 -20L6 -32Q14 -26 16 -31L18 -42L25 -36Q33 -52 25 -70Z"
      fill="#e6dfca"
      {...aussen}
      strokeWidth={4.4}
    />
    <path
      d="M12 -66L25 -70Q33 -52 25 -36L18 -42L16 -31Q12 -30 9 -31Q17 -48 12 -66Z"
      fill="#b3a98d"
    />
    <Linie
      d="M-17 -56Q-17 -47 -13 -41M-5 -50Q-6 -41 -3 -34M6 -52Q7 -46 6 -41"
      farbe="#8f866d"
      w={2.6}
    />
    {/* Gesicht */}
    <path
      d="M-24 -72Q-26 -101 0 -103Q26 -101 25 -72Q14 -61 0 -62Q-14 -61 -24 -72Z"
      fill="#d59a86"
      {...duenn}
      strokeWidth={3.6}
    />
    <path d="M13 -99Q27 -92 25 -72Q18 -65 11 -63Q19 -80 13 -99Z" fill="#a4685c" />
    <path
      d="M-20 -71Q-14 -76 -9 -71Q-14 -66 -20 -71ZM10 -71Q15 -76 20 -71Q16 -66 10 -71Z"
      fill="#c4604a"
    />
    <path
      d="M-18 -81Q-11 -88 -4 -81Q-11 -76 -18 -81ZM5 -81Q12 -88 19 -81Q12 -76 5 -81Z"
      fill="#fffdf2"
      {...duenn}
      strokeWidth={2.4}
    />
    <path d="M-10 -81h.1M11 -81h.1" stroke={L} strokeWidth={5} strokeLinecap="round" />
    <Linie d="M-19 -84Q-11 -90 -3 -84M4 -84Q12 -90 20 -84" w={3.4} />
    <path d="M-10 -94Q0 -104 10 -94Q0 -87 -10 -94Z" fill="#fffdf2" {...duenn} strokeWidth={2.4} />
    <circle cx={1} cy={-94.5} r={3.6} fill="#8300E9" />
    <circle cx={1} cy={-94.5} r={1.6} fill={L} />
    <path d="M-7 -73Q-6 -82 1 -82Q8 -81 8 -73Q1 -66 -7 -73Z" fill="#c4604a" {...duenn} />
    <path
      d="M0 -68Q-9 -72 -21 -62Q-10 -57 0 -63Q11 -57 22 -62Q10 -72 0 -68Z"
      fill="#fffdf2"
      {...duenn}
    />
    {/* Mütze, Spitze nach links geknickt */}
    <path
      d="M-29 -95Q-26 -122 -8 -130Q-22 -133 -35 -122Q-32 -141 -8 -142Q22 -139 30 -96Q18 -108 1 -108Q-17 -108 -29 -95Z"
      fill="#c9213b"
      {...aussen}
    />
    <path d="M4 -141Q23 -134 30 -96Q22 -104 14 -106Q17 -126 4 -141Z" fill="#861a2c" />
    <Linie d="M-8 -130Q0 -128 4 -122M-19 -110Q-15 -119 -8 -122" farbe="#861a2c" w={3.4} />
    {/* Krug in der Faust */}
    <path
      d="M-52 -60L-31 -61L-32 -35Q-42 -31 -51 -35Z"
      fill="#c78f22"
      {...duenn}
      strokeWidth={3.6}
    />
    <path
      d="M-54 -59Q-57 -67 -49 -69Q-45 -75 -39 -70Q-30 -72 -29 -62Q-34 -56 -39 -60Q-41 -52 -45 -59Z"
      fill="#fffdf2"
      {...duenn}
    />
    <Linie d="M-46 -53L-45 -41" farbe="#f4dc8e" w={3} />
    <path
      d="M-27 -52Q-40 -46 -40 -36L-31 -32Q-24 -38 -20 -42Z"
      fill="#2c6b8f"
      {...duenn}
      strokeWidth={3.6}
    />
    <path d="M-41 -48Q-33 -52 -29 -45Q-28 -36 -36 -35Q-43 -38 -41 -48Z" fill="#d59a86" {...duenn} />
    <Linie d="M-40 -44L-33 -45M-39 -40L-32 -40" w={2} />
  </g>
);

/** Zusammengerollte Isomatte, liegt schräg: vorn die Schnecke, dahinter die Länge mit Gurten */
const Matte = ({ x, y, r, farbe, lang = 34, dreh = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${dreh})`}>
    <path
      d={`M0 ${-r}L${lang} ${-r * 1.14}Q${lang + r * 0.9} ${-r * 0.9} ${lang + r * 0.85} 0Q${lang + r * 0.8} ${r * 0.8} ${lang} ${r * 0.86}L0 ${r}Z`}
      fill={dunkler(farbe, 0.32)}
      {...aussen}
      strokeWidth={4.6}
    />
    <path
      d={`M${lang * 0.62} ${-r * 1.08}q9 ${r} 0 ${r * 2}l8 -1q9 ${-r} 0 ${-r * 2}z`}
      fill="#2b1d14"
    />
    <path
      d={`M${-r} 1Q${-r * 0.96} ${-r} 1 ${-r}Q${r} ${-r * 0.94} ${r} -1Q${r * 0.95} ${r} -1 ${r}Q${-r} ${r * 0.94} ${-r} 1Z`}
      fill={farbe}
      {...aussen}
      strokeWidth={4.6}
    />
    <Linie
      d={`M${r * 0.98} 1Q${r * 0.66} ${r * 0.76} 0 ${r * 0.7}Q${-r * 0.72} ${r * 0.6} ${-r * 0.7} 0Q${-r * 0.62} ${-r * 0.7} 0 ${-r * 0.68}Q${r * 0.66} ${-r * 0.6} ${r * 0.62} 0Q${r * 0.5} ${r * 0.44} 0 ${r * 0.38}Q${-r * 0.4} ${r * 0.3} ${-r * 0.36} -1Q${-r * 0.2} ${-r * 0.4} ${r * 0.2} ${-r * 0.2}`}
      farbe={dunkler(farbe, 0.6)}
      w={3.4}
    />
    <Linie
      d={`M${-r * 0.82} ${-r * 0.3}Q${-r * 0.7} ${-r * 0.8} ${-r * 0.2} ${-r * 0.86}`}
      farbe={heller(farbe, 0.4)}
      w={3.4}
    />
  </g>
);

const Grill = () => (
  <g transform="translate(106 -40)">
    <path d="M-20 -52L-36 1M22 -52L39 0M2 -50L4 -7" fill="none" {...strich} strokeWidth={10} />
    <path d="M-20 -52L-36 1M22 -52L39 0M2 -50L4 -7" fill="none" stroke="#6f7a7d" strokeWidth={4} />
    <path d="M-30 -18Q2 -10 34 -19L33 -12Q2 -3 -31 -11Z" fill="#566064" {...duenn} />
    <path d="M-43 -77Q-38 -40 1 -38Q41 -41 45 -78Q0 -66 -43 -77Z" fill="#2b3134" {...aussen} />
    <path d="M20 -73Q34 -74 45 -78Q41 -41 1 -38Q22 -50 20 -73Z" fill="#171c1f" />
    <Linie d="M-34 -64Q-28 -50 -15 -46" farbe="#5b666a" w={4} />
    <path
      d="M-46 -77Q-46 -112 -8 -119Q40 -119 48 -79Q26 -69 0 -69Q-26 -69 -46 -77Z"
      fill="#c9213b"
      {...aussen}
    />
    <path d="M12 -118Q42 -111 48 -79Q35 -73 22 -71Q31 -98 12 -118Z" fill="#861a2c" />
    <Linie d="M-36 -86Q-33 -103 -16 -110" farbe="#f08c98" w={5} />
    <path d="M-2 -86Q4 -92 9 -85L7 -78L0 -78ZM-22 -80L-15 -83L-13 -77Z" fill="#861a2c" />
    {/* Holzgriff, Lüftung, Grillzange am Rand */}
    <path d="M-15 -118L-15 -127L18 -127L17 -118" fill="none" {...duenn} strokeWidth={5} />
    <path d="M-19 -134Q0 -139 22 -133L21 -124Q0 -129 -18 -125Z" fill="#a3703c" {...duenn} />
    <Linie d="M-46 -77Q0 -62 48 -79" w={4} />
    <path d="M45 -72L58 -29M51 -73L56 -29" {...innen} strokeWidth={6} />
    <path d="M45 -72L58 -29M51 -73L56 -29" {...innen} stroke="#aeb6b2" strokeWidth={2.4} />
  </g>
);

const Lichter = () => (
  <g>
    <Linie
      d="M-160 -332Q-122 -296 -76 -326Q-34 -296 6 -328Q46 -298 86 -326Q124 -302 160 -332"
      w={4}
    />
    {[
      [-133, -314, '#E42441', 8],
      [-101, -313, '#E9B628', -6],
      [-51, -314, '#7CC3B4', 5],
      [-18, -312, '#8300E9', -9],
      [32, -316, '#E9B628', 7],
      [62, -314, '#E42441', -5],
      [110, -315, '#7CC3B4', 9],
      [138, -318, '#E9B628', -8],
    ].map(([x, y, f, w]) => (
      <g key={x} transform={`translate(${x} ${y}) rotate(${w})`}>
        <path d="M-6 7Q-10 17 0 27Q10 17 6 7Z" fill={f} {...duenn} />
        <path d="M2 8L6 8Q9 17 1 25Q5 16 2 8Z" fill={dunkler(f)} />
        <path d="M-5 -2L5 -2L6 8L-6 8Z" fill="#2f4a3a" {...duenn} strokeWidth={2.4} />
        <Linie d="M-4 12Q-5 16 -2 19" farbe="#fffdf2" w={2.2} />
      </g>
    ))}
  </g>
);

/** Kofferraum der Dauercamper, Fläche von -82/-178 bis 82/2 */
export const Kofferraum = () => (
  <g transform="scale(.5)">
    {/* Rückwand aus ungleichen Brettern mit Maserung und Astloch */}
    <path d="M-162 -346Q0 -364 162 -346L158 -40L-158 -40Z" fill="#6b4527" />
    <path d="M-161 -196L161 -196L158 -40L-158 -40Z" fill="#3c2919" />
    <path
      d="M-104 -350L-100 -204M-45 -354L-49 -204M14 -354L10 -204M66 -352L70 -204M121 -350L118 -204M-92 -180L-90 -44M-14 -180L-17 -44M54 -180L58 -44"
      {...innen}
      stroke="#2e1b0f"
      strokeWidth={4}
    />
    <Linie
      d="M-142 -262Q-137 -240 -140 -218M-86 -340Q-80 -316 -84 -290M-30 -290Q-25 -272 -29 -250M95 -290Q101 -262 97 -236M140 -276Q144 -256 141 -240"
      farbe="#8a5c33"
      w={3.4}
    />
    <Linie
      d="M88 -240Q95 -248 101 -240Q96 -232 88 -240ZM82 -242Q95 -258 107 -240"
      farbe="#3f2614"
      w={3}
    />
    <path d="M-162 -346Q0 -364 162 -346L161 -330Q60 -342 -20 -338T-161 -328Z" fill="#2e1b0f" />
    {/* Federballschläger am Nagel, Fliegenklatsche dahinter */}
    <g transform="translate(131 -300) rotate(9)">
      <path d="M0 34L2 92" {...innen} strokeWidth={11} />
      <path d="M0 34L2 92" {...innen} stroke="#cdd4ce" strokeWidth={4.4} />
      <path d="M-4 62L6 62L7 94L-3 94Z" fill="#2f7f8f" {...duenn} />
      <Linie d="M-3 71L6 68M-3 80L6 77M-3 89L7 86" farbe="#184751" w={2.6} />
      <path
        d="M-19 8Q-20 -20 0 -21Q20 -20 19 8Q14 32 0 35Q-14 32 -19 8Z"
        fill="#4b2f1a"
        {...strich}
        strokeWidth={9}
      />
      <Linie
        d="M-16 -4L16 -6M-17 7L17 5M-14 18L14 16M-8 -17L-9 28M1 -19L0 32M10 -16L9 27"
        farbe="#d8cfb4"
        w={2}
      />
      <path
        d="M-19 8Q-20 -20 0 -21Q20 -20 19 8Q14 32 0 35Q-14 32 -19 8Z"
        fill="none"
        stroke="#E9B628"
        strokeWidth={4}
      />
    </g>
    <Lichter />
    <Haekelhut />
    {/* Dosenvorrat: Erbsen, Ravioli, oben eine offene mit Löffel */}
    <Dose x={-65} y={-205} farbe="#4f8a4a" h={50}>
      <path
        d="M-13 -23h.1M-4 -20h.1M-8 -29h.1M2 -27h.1"
        stroke="#b9d27a"
        strokeWidth={9}
        strokeLinecap="round"
      />
    </Dose>
    <Dose x={-20} y={-204} farbe="#c9213b" h={46} b={22}>
      <path d="M-15 -30L4 -28L3 -13L-14 -15Z" fill="#f4dc8e" {...duenn} strokeWidth={2.4} />
      <Linie d="M-10 -25L-1 -24L-2 -18L-9 -19Z" farbe="#c78f22" w={2.4} />
    </Dose>
    <Dose x={-45} y={-252} farbe="#E9B628" h={40} b={20} dreh={-4} leer>
      <Linie d="M-13 -18Q-6 -26 1 -18T9 -20" farbe="#8a3a22" w={3.4} />
    </Dose>
    <Zwerg />
    {/* Sonnenmilch, schief und ausgelaufen */}
    <g transform="translate(104 -207) rotate(7)">
      <path
        d="M-14 0Q-17 -34 -10 -42L9 -42Q17 -34 14 0Q0 5 -14 0Z"
        fill="#e08a2b"
        {...aussen}
        strokeWidth={4.4}
      />
      <path d="M5 2Q10 -22 3 -42L9 -42Q17 -34 14 0Z" fill="#96541d" />
      <path d="M-7 -42L-6 -55L7 -55L7 -42Z" fill="#efe9d8" {...duenn} />
      <path
        d="M-8 -25L-4 -29L-1 -25L3 -26L2 -21L5 -17L0 -15L-3 -11L-6 -15L-11 -17L-8 -20Z"
        fill="#fff3d6"
      />
      <path
        d="M-7 -50Q-16 -44 -13 -32Q-12 -26 -9 -32Q-9 -42 -4 -46Z"
        fill="#fffdf2"
        {...duenn}
        strokeWidth={2.4}
      />
    </g>
    {/* Regalbrett mit Kerben und Schatten darunter */}
    <path
      d="M-161 -207Q-60 -200 20 -202T161 -207L160 -184Q70 -178 0 -180T-160 -184Z"
      fill="#a3703c"
      {...aussen}
    />
    <path d="M-160 -193Q-30 -187 160 -193L160 -184Q70 -178 0 -180T-160 -184Z" fill="#6f4824" />
    <Linie
      d="M-146 -200L-88 -198M-70 -197L6 -196M30 -196L58 -197M92 -198L148 -201"
      farbe="#cf9b5e"
      w={3}
    />
    <path d="M-158 -178Q0 -172 158 -178L158 -164Q40 -156 -60 -160T-158 -164Z" fill="#26180e" />
    {/* Geschirrtuch mit Falten und Brandfleck, hängt an zwei Nägeln */}
    <path
      d="M-54 -178Q-36 -168 -18 -176Q0 -168 16 -178Q21 -142 14 -108Q3 -116 -8 -106Q-20 -114 -31 -104Q-42 -112 -51 -108Q-57 -146 -54 -178Z"
      fill="#e6dfca"
      {...aussen}
      strokeWidth={4.6}
    />
    <path
      d="M-23 -173Q-18 -140 -20 -110L-31 -104Q-27 -140 -30 -171ZM8 -174L16 -178Q21 -142 14 -108L6 -111Q12 -142 8 -174Z"
      fill="#b3a98d"
    />
    <Linie
      d="M-54 -156Q-36 -147 -18 -154Q0 -147 18 -156M-53 -146Q-36 -137 -18 -144Q0 -137 18 -146"
      farbe="#2c6b8f"
      w={4.6}
    />
    <path d="M-44 -131Q-37 -137 -34 -129Q-36 -122 -43 -124Z" fill="#8a5c33" />
    {/* unten: Isomatten, Grill */}
    <Matte x={-128} y={-64} r={25} farbe="#4f8f74" />
    <Matte x={-72} y={-62} r={23} farbe="#7a2bc0" lang={28} />
    <Matte x={-106} y={-106} r={22} farbe="#b8552f" lang={40} dreh={-5} />
    <Grill />
    {/* Boden mit Läufer, Fransen */}
    <path d="M-164 -40L164 -40L164 4L-164 4Z" fill="#4d3018" />
    <path d="M-164 -40L164 -40" stroke="#7a5230" strokeWidth={7} />
    <path d="M-92 -34Q0 -29 90 -35L108 1L-110 2Z" fill="#8a3a22" {...aussen} strokeWidth={4.4} />
    <Linie
      d="M-92 -23L-74 -15L-56 -24L-38 -15L-20 -23L-2 -14L16 -23L34 -15L52 -24L70 -15L90 -24"
      farbe="#E9B628"
      w={4}
    />
    <Linie d="M-104 -8Q0 -3 101 -9" farbe="#d59a86" w={3.4} />
  </g>
);

/* ---------- Ufo innen ---------- */

const VORHANG = 'M-40 -40L430 -40Q400 220 250 420Q170 540 150 800L-40 860Z';
/** Blick durch die Frontscheibe des Ufos: Vorhänge, Wackelblume, Duftbaum; Bildmitte bleibt frei */
export const Frontscheibe = () => (
  <Teil>
    <path
      fillRule="evenodd"
      d="M-60 -60H1980V1140H-60ZM250 96Q960 20 1670 96Q1790 420 1740 850Q960 930 180 850Q130 420 250 96Z"
      fill="#8d9b98"
      {...strich}
      strokeWidth={9}
    />
    <path
      fillRule="evenodd"
      d="M214 62Q960 -20 1706 62Q1834 420 1778 884Q960 968 142 884Q86 420 214 62ZM250 96Q960 20 1670 96Q1790 420 1740 850Q960 930 180 850Q130 420 250 96Z"
      fill="#2b3134"
      {...strich}
    />
    {[1, -1].map((s) => (
      <g key={s} transform={s < 0 ? 'translate(1920 0) scale(-1 1)' : undefined}>
        <path d={VORHANG} fill="#c9213b" {...strich} strokeWidth={8} />
        <path
          d="M60 -40Q90 260 20 800L-40 860L-40 -40ZM300 -40Q270 230 150 400Q90 520 84 820L40 830Q50 500 120 340Q210 180 220 -40Z"
          fill="#861a2c"
        />
        <Linie d="M390 -20Q350 210 220 390M160 -20Q160 200 90 420" farbe="#e8606f" w={7} />
        <path d="M-40 440Q80 470 226 424L214 478Q80 520 -40 496Z" fill="#E9B628" {...strich} />
      </g>
    ))}
    {/* Ablage unter der Scheibe mit Kissenreihe */}
    <path d="M-60 900Q960 990 1980 900V1140H-60Z" fill="#6b4527" {...strich} strokeWidth={8} />
    <path d="M-60 960Q960 1046 1980 960V1140H-60Z" fill="#3c2919" />
    <Linie d="M300 948Q700 984 1100 984M1240 978L1600 958" farbe="#a3703c" w={7} />
    {/* Duftbaum am Rahmen */}
    <g transform="translate(1290 60) rotate(5)">
      <Linie d="M0 0L2 96" farbe="#efe6cc" w={5} />
      <path
        d="M2 92L34 138L20 138L48 178L30 178L60 222L10 222L10 244L-8 244L-8 222L-56 222L-28 178L-44 178L-18 138L-30 138Z"
        fill="#4f8a4a"
        {...strich}
      />
      <path d="M2 92L34 138L20 138L48 178L30 178L60 222L16 222Q28 160 2 92Z" fill="#2f5a34" />
    </g>
    {/* Blume im Topf */}
    <g transform="translate(560 950)">
      <Linie d="M0 -70Q-14 -130 6 -176" farbe={L} w={16} />
      <Linie d="M0 -70Q-14 -130 6 -176" farbe="#4f8a4a" w={8} />
      <path d="M-6 -110Q-50 -140 -62 -104Q-36 -88 -6 -104Z" fill="#4f8a4a" {...strich} />
      <path
        d="M6 -184Q-8 -232 22 -232Q44 -224 26 -190Q68 -214 74 -184Q72 -162 30 -174Q56 -140 30 -128Q6 -126 10 -164Q-16 -128 -40 -146Q-50 -172 -6 -178Q-42 -204 -24 -222Q-2 -228 6 -184Z"
        fill="#E9B628"
        {...strich}
      />
      <path
        d="M-4 -190Q12 -202 26 -188Q32 -170 16 -162Q-4 -162 -4 -190Z"
        fill="#8a3a22"
        {...duenn}
      />
      <path d="M-44 -76L46 -78L34 2L-32 3Z" fill="#b8552f" {...strich} />
      <path d="M18 -77L46 -78L34 2L10 3Z" fill="#7a3520" />
      <path d="M-52 -92L54 -94L52 -70L-50 -68Z" fill="#d06a3f" {...strich} />
    </g>
  </Teil>
);

/* ---------- Plakat und Wäsche ---------- */

/** Holzschild am Feldweg mit Plakat und Pfeil zur Festwiese; Fuß bei 0/0, etwa 380 hoch */
export const Plakatschild = ({ nacht, ...ort }) => {
  const f = (farbe) => (nacht ? ton(farbe, '#0b1a1c', 0.36) : farbe);
  return (
    <Teil {...ort}>
      <path
        d="M-104 -366L-84 -368L-80 6L-102 8ZM84 -372L105 -370L101 8L80 6Z"
        fill={f('#7a5230')}
        {...strich}
      />
      <path d="M-91 -366L-84 -368L-80 6L-90 7ZM97 -371L105 -370L101 8L92 7Z" fill={f('#4b2f1a')} />
      <path d="M-128 -362L126 -368L130 -128L-124 -122Z" fill={f('#8a5c33')} {...strich} />
      <Linie d="M-126 -282L128 -288M-125 -204L129 -208" farbe={f('#4b2f1a')} w={4} />
      {/* Papier, eine Ecke lose */}
      <path
        d="M-112 -352L112 -356L115 -160L94 -139L-110 -134Z"
        fill={f('#efe6cc')}
        {...strich}
        strokeWidth={4}
      />
      <path d="M115 -160L94 -139L92 -163Z" fill={f('#b9ad8a')} {...duenn} />
      <path d="M-112 -352L112 -356L113 -306L-111 -302Z" fill={f('#E42441')} />
      <g textAnchor="middle">
        <text
          transform="translate(0 -316) rotate(-1)"
          fontFamily="Alata"
          fontSize={33}
          fill={f('#ffffff')}
        >
          Heute Abend!
        </text>
        <text
          transform="translate(0 -244) rotate(-1)"
          fontFamily="Blaka"
          fontSize={64}
          fill={f('#002808')}
        >
          Jeff Dich
        </text>
        <text
          transform="translate(0 -206) rotate(-1)"
          fontFamily="Alata"
          fontSize={34}
          fill={f('#002808')}
        >
          Festival
        </text>
      </g>
      <path
        d="M-84 -186L-52 -190L-22 -182L10 -188L44 -182L82 -187"
        fill="none"
        stroke={f('#8300E9')}
        strokeWidth={6}
        strokeLinecap="round"
      />
      <text
        transform="translate(-6 -152) rotate(-1)"
        textAnchor="middle"
        fontFamily="Alata"
        fontSize={22}
        fill={f('#002808')}
      >
        auf der Festwiese
      </text>
      {[
        [-104, -345],
        [104, -348],
        [-102, -142],
      ].map(([x, y]) => (
        <circle key={x + y} cx={x} cy={y} r={4.4} fill={f('#8d9698')} {...duenn} strokeWidth={2} />
      ))}
      {/* Pfeil */}
      <path
        d="M-116 -108L112 -114L156 -78L114 -44L-114 -42L-104 -76Z"
        fill={f('#E9B628')}
        {...strich}
      />
      <path d="M-112 -56L128 -56L114 -44L-114 -42Z" fill={f('#a87c18')} />
      <text
        transform="translate(8 -64) rotate(-1)"
        textAnchor="middle"
        fontFamily="Alata"
        fontSize={39}
        fill={f('#002808')}
      >
        Festwiese
      </text>
    </Teil>
  );
};

/** Omas Unterhemd, hängt über einem Kopf: Mitte oben */
export const Unterhemd = (ort) => (
  <Teil {...ort}>
    <path
      d="M-58 -58Q-50 -76 -36 -74L-26 -34Q0 -20 26 -36L34 -78Q50 -80 58 -60Q62 -20 104 18L128 78Q100 66 82 90Q58 70 34 94Q6 72 -20 92Q-46 72 -72 90Q-96 70 -124 82L-102 16Q-64 -18 -58 -58Z"
      fill="#e9b9c4"
      {...strich}
    />
    <path
      d="M44 -76Q54 -74 58 -60Q62 -20 104 18L128 78Q100 66 82 90Q72 82 62 80Q74 20 40 -30Z"
      fill="#b57f90"
    />
    <Linie d="M-50 -30Q-60 10 -78 40M-10 -4Q-14 34 -30 60M30 0Q36 30 32 60" farbe="#b57f90" w={5} />
    <path
      d="M-116 66Q-96 58 -74 74Q-46 58 -20 76Q6 58 34 78Q58 56 82 74Q100 54 122 64"
      fill="none"
      stroke="#fffdf2"
      strokeWidth={7}
      strokeDasharray="5 7"
      strokeLinecap="round"
    />
    <path
      d="M-8 -30Q-18 -40 -8 -42Q0 -44 0 -32Q4 -44 12 -40Q18 -34 6 -28Z"
      fill="#c9213b"
      {...duenn}
    />
  </Teil>
);
