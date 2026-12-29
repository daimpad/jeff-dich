import { Flaeche } from '../danke-fuers-holz/helfer.jsx';

/* Sickelzahns Lächeln als Detail, 1920 × 1080: glasiertes Porzellan, Zähne einzeln, Linien fein und an den Enden spitz. */

const L = '#131211';
const P = {
  grund: '#F1F3F1',
  glanz: '#FFFFFF',
  zart: '#E2E9EE',
  ton: '#C9D6E1',
  tief: '#A9BCCD',
  lippe: '#D5DFE8',
  schlund: '#4A1420',
};
const rund = (v) => Number(v.toFixed(1));

/** Unterkante der Oberlippe, Oberkante der Unterlippe und Schneidekante der oberen Zähne; x ab der Mitte. */
const WEIT = 448;
const oben = (x) => -26 - 96 * (Math.abs(x) / WEIT) ** 1.7;
const unten = (x) => 204 - 326 * (Math.abs(x) / WEIT) ** 2.3;
const schneide = (x) => 150 - 272 * (Math.abs(x) / WEIT) ** 2.15;

/** Kante als Linienzug von a nach b */
const kante = (f, a, b, schritte = 40) =>
  Array.from({ length: schritte + 1 }, (_, i) => {
    const x = a + ((b - a) * i) / schritte;
    return `${rund(x)} ${rund(f(x))}`;
  }).join('L');

/** Grenzen der Zähne ab der Mitte: vorn breit, zur Seite hin durch die Rundung schmaler */
const GRENZEN = [0, 112, 202, 282, 344, 390, 422, 440];
const FARBEN = ['#F8FAF9', '#F4F7F7', '#ECF1F3', '#DDE6EC', '#CCD8E2', '#B9C9D6', '#A3B6C6'];

const Zahn = ({ nummer, seite }) => {
  const [a, b] = [GRENZEN[nummer], GRENZEN[nummer + 1]];
  const breit = b - a;
  // Schneidezähne gerade mit runden Ecken, der Eckzahn läuft leicht zu
  const kurz = [0, 9, -3, 6, 5, 3, 2][nummer];
  const ecke = Math.min(18, breit * 0.24);
  const y = (x) => schneide(x) - kurz;
  const mitte = a + breit * (nummer === 2 ? 0.45 : 0.5);
  const form =
    `M${a} ${rund(oben(a) - 14)}L${b} ${rund(oben(b) - 14)}` +
    `L${rund(b - 1)} ${rund(y(b) - ecke * 1.5)}Q${rund(b - 2)} ${rund(y(b) - 2)} ${rund(b - ecke)} ${rund(y(b - ecke))}` +
    `Q${rund(mitte)} ${rund(y(mitte) + 5)} ${rund(a + ecke)} ${rund(y(a + ecke))}` +
    `Q${rund(a + 2)} ${rund(y(a) - 2)} ${rund(a + 1)} ${rund(y(a) - ecke * 1.5)}Z`;
  const hoch = y(mitte) - oben(mitte);
  const lichtseite = a + breit * 0.24;
  return (
    <g transform={`scale(${seite} 1)`}>
      <path d={form} fill={FARBEN[nummer]} />
      {nummer < 5 && (
        // Rundung: zur Außenseite hin ein Ton dunkler
        <path
          d={`M${b} ${rund(oben(b))}L${rund(b - breit * 0.1)} ${rund(oben(b))}Q${rund(b - breit * 0.26)} ${rund(oben(b) + hoch * 0.5)} ${rund(b - breit * 0.16)} ${rund(y(b - breit * 0.16) - 2)}Q${b} ${rund(y(b) - 4)} ${rund(b - 1)} ${rund(y(b) - ecke * 1.5)}Z`}
          fill={FARBEN[Math.min(6, nummer + 2)]}
        />
      )}
      {nummer < 3 && (
        <path
          d={`M${rund(lichtseite)} ${rund(oben(lichtseite) + 34)}Q${rund(lichtseite + breit * 0.13)} ${rund(oben(lichtseite) + hoch * 0.34)} ${rund(lichtseite + breit * 0.02)} ${rund(oben(lichtseite) + hoch * 0.68)}Q${rund(lichtseite - breit * 0.09)} ${rund(oben(lichtseite) + hoch * 0.38)} ${rund(lichtseite)} ${rund(oben(lichtseite) + 34)}Z`}
          fill={P.glanz}
        />
      )}
      <path d={form} fill="none" stroke="#6F8496" strokeWidth={3 - nummer * 0.2} />
    </g>
  );
};

/** Im Schneidezahn spiegelt sich, wen er am liebsten sieht: er selbst. */
const Spiegelbild = () => (
  <g transform="translate(58 62) scale(0.82)">
    <path d="M-27 -10Q-28 30 0 40Q28 30 27 -10Q0 -26 -27 -10Z" fill="#E6EDF4" />
    <path
      d="M-30 2Q-38 -34 -12 -42Q18 -52 31 -28Q36 -12 30 2Q26 -8 22 -16Q4 -8 -10 -20Q-24 -16 -30 2Z"
      fill="#8FA9DC"
    />
    <path d="M-15 -34Q-2 -42 12 -37Q-2 -34 -12 -27Z" fill="#C3D3F1" />
    <path
      d="M-14 4Q-9 -1 -4 4M5 4Q10 -1 15 4M-13 18Q0 32 14 18"
      fill="none"
      stroke="#6A82B4"
      strokeWidth={2.6}
      strokeLinecap="round"
    />
  </g>
);

/** Feder des Pfauenrads am Bildrand */
const Federn = ({ seite }) => (
  <g transform={`scale(${seite} 1)`}>
    <path d="M470 -760H1100V760H300Z" fill={seite < 0 ? '#1B7F8C' : '#14414F'} />
    <path
      d="M700 -760Q790 -350 1100 -230V-760ZM640 60Q800 40 1100 160V370Q800 240 610 250Z"
      fill={seite < 0 ? '#0F8E69' : '#1B6573'}
    />
    <path
      d="M690 -200L1000 -130M680 -40L1000 10M600 330L1000 470M720 -420L1000 -380"
      fill="none"
      stroke={L}
      strokeWidth={7}
      strokeLinecap="round"
    />
    <path
      d="M770 -182Q800 -240 860 -262M850 -164Q880 -225 950 -250M770 -26Q805 -80 870 -98M860 -12Q890 -70 960 -88M760 388Q800 330 870 330M860 420Q900 365 970 372M770 -168Q810 -130 850 -120M860 -148Q900 -105 950 -98"
      fill="none"
      stroke={L}
      strokeWidth={3.2}
      strokeLinecap="round"
    />
  </g>
);

// Weit über den Bildrand hinaus, damit auch gedreht keine Kante ins Bild kommt
const wange =
  'M-812 -760C-812 -330 -770 -60 -610 196C-470 420 -250 552 0 552C250 552 470 420 610 196C770 -60 812 -330 812 -760Z';
const lippenrand =
  'M-478 -140C-370 -118 -270 -132 -190 -152C-130 -168 -86 -176 -52 -170C-28 -166 -14 -152 0 -146C14 -152 28 -166 52 -170C86 -176 130 -168 190 -152C270 -132 370 -118 478 -140' +
  'C444 66 250 306 0 306C-250 306 -444 66 -478 -140Z';

export const Laecheln = () => (
  <Flaeche>
    <rect width={1920} height={1080} fill="#2F1218" />
    <g transform="translate(960 540) rotate(1.6)">
      <clipPath id="laecheln-gesicht">
        <path d={wange} />
      </clipPath>
      <clipPath id="laecheln-mund">
        <path d={`M${kante(oben, -WEIT, WEIT)}L${kante(unten, WEIT, -WEIT)}Z`} />
      </clipPath>
      <clipPath id="laecheln-lippen">
        <path d={lippenrand} />
      </clipPath>

      <Federn seite={-1} />
      <Federn seite={1} />
      {/* Hals und Kragen unter dem Kinn */}
      <path d="M-430 380H430V640H-430Z" fill={P.ton} stroke={L} strokeWidth={9} />
      <path d="M-430 440Q0 640 430 440V400H-430Z" fill={P.tief} />

      <path d={wange} fill={P.grund} />
      <g clipPath="url(#laecheln-gesicht)">
        {/* Rundung der Wangen und des Kinns in zwei Stufen, das Licht kommt von links oben */}
        <path
          d="M820 -760V570H20C250 545 420 420 530 230C650 20 700 -300 700 -760Z"
          fill={P.zart}
        />
        <path
          d="M820 -760V570H90C300 530 460 400 572 215C710 -20 758 -320 758 -760Z"
          fill={P.ton}
        />
        <path
          d="M-820 -760V570H-90C-300 530 -470 400 -584 205C-726 -40 -782 -330 -782 -760Z"
          fill={P.zart}
        />
        {/* Glasur: Fenster aus Licht auf der linken Wange, kleiner Glanz am Kinn */}
        <path
          d="M-676 -470Q-600 -500 -560 -470Q-590 -290 -556 -150Q-600 -130 -628 -160Q-684 -310 -676 -470Z"
          fill={P.glanz}
        />
        <path
          d="M-548 -108Q-530 -114 -516 -104Q-500 -60 -478 -24Q-498 -14 -514 -32Q-538 -66 -548 -108Z"
          fill={P.glanz}
        />
        <path d="M-120 436Q0 402 112 432Q70 470 -8 472Q-84 470 -120 436Z" fill={P.glanz} />
        {/* Schatten unter der Nase, Rinne zur Oberlippe, Mulde unter der Unterlippe */}
        <path
          d="M-104 -372Q-40 -330 4 -330Q60 -332 116 -374Q104 -306 46 -290Q0 -282 -44 -292Q-92 -312 -104 -372Z"
          fill={P.zart}
        />
        <path
          d="M2 -284Q26 -284 34 -278Q28 -232 40 -186Q22 -180 6 -166Q-2 -226 2 -284Z"
          fill={P.zart}
        />
        <path d="M-178 334Q0 402 184 330Q120 392 6 396Q-112 394 -178 334Z" fill={P.ton} />
        {/* Grübchen */}
        <path d="M506 -196Q560 -140 524 -62Q528 -136 498 -178Z" fill={P.tief} />
        <path d="M-506 -196Q-556 -140 -524 -66Q-530 -136 -498 -178Z" fill={P.ton} />
      </g>
      {/* Nase */}
      <path
        d="M-34 -560Q-22 -470 -46 -420Q-20 -392 14 -396Q42 -404 40 -424Q22 -470 32 -560Z"
        fill={P.glanz}
      />
      <path
        d="M-118 -404Q-112 -352 -68 -338Q-40 -334 -28 -322Q0 -308 28 -322Q42 -334 70 -338Q114 -352 120 -404Q104 -362 68 -350Q36 -346 24 -332Q0 -320 -24 -332Q-36 -346 -66 -350Q-102 -362 -118 -404Z"
        fill={L}
      />

      {/* Lippen */}
      <path d={lippenrand} fill={P.lippe} />
      <g clipPath="url(#laecheln-lippen)">
        <path
          d="M-470 -134Q-300 -84 -190 -88Q-60 -76 0 -66Q60 -76 190 -88Q300 -84 470 -134L448 -90L0 0L-448 -90Z"
          fill={P.tief}
        />
        <path d="M-300 214Q-150 330 0 330Q200 330 330 160L400 60L460 -40V400H-300Z" fill={P.ton} />
        <path
          d="M-236 190Q-120 276 0 278Q160 274 268 178Q160 254 0 254Q-124 252 -236 190Z"
          fill={P.zart}
        />
        <path
          d="M-168 236Q-104 268 -20 272Q-34 284 -70 280Q-134 268 -168 236ZM6 273Q32 274 50 270Q44 282 20 283Z"
          fill={P.glanz}
        />
        <path
          d="M-176 -136Q-110 -156 -62 -152Q-80 -138 -120 -132Q-154 -126 -176 -136ZM50 -152Q86 -156 116 -148Q90 -138 64 -138Z"
          fill={P.glanz}
        />
      </g>
      <path d={lippenrand} fill="none" stroke={L} strokeWidth={5} strokeLinejoin="round" />

      {/* Mund */}
      <g clipPath="url(#laecheln-mund)">
        <rect x={-500} y={-200} width={1000} height={500} fill={P.schlund} />
        <path d="M-190 210Q-90 158 0 172Q90 158 190 210Z" fill="#8E3440" />
        {[6, 5, 4, 3, 2, 1, 0].map((nummer) =>
          [-1, 1].map((seite) => <Zahn key={seite * (nummer + 1)} nummer={nummer} seite={seite} />),
        )}
        <Spiegelbild />
        {/* Schatten der Oberlippe auf den Zähnen */}
        <path
          d={`M${kante(oben, -WEIT, WEIT)}L${kante((x) => oben(x) + 24 - 14 * (Math.abs(x) / WEIT), WEIT, -WEIT)}Z`}
          fill={P.tief}
        />
      </g>
      <path
        d={`M${kante(oben, -WEIT, WEIT)}L${kante(unten, WEIT, -WEIT)}Z`}
        fill="none"
        stroke={L}
        strokeWidth={9}
        strokeLinejoin="round"
      />
      {/* Mundwinkel: kurze Falten, die spitz auslaufen */}
      <path
        d="M-444 -120Q-476 -132 -494 -172Q-506 -128 -484 -92Q-488 -124 -444 -120ZM444 -120Q476 -132 494 -172Q506 -128 484 -92Q488 -124 444 -120Z"
        fill={L}
      />
      {/* Blinken am Eckzahn */}
      <g transform="translate(-330 -44) scale(0.62)">
        <path
          d="M0 -92Q8 -14 74 0Q8 12 0 92Q-8 12 -74 0Q-8 -14 0 -92Z"
          fill={P.glanz}
          stroke={L}
          strokeWidth={5}
          strokeLinejoin="round"
        />
      </g>
      <path d={wange} fill="none" stroke={L} strokeWidth={11} />
    </g>
  </Flaeche>
);
