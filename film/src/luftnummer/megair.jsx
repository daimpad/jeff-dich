import { useId } from 'react';
import { Flaeche, Ort } from '../danke-fuers-holz/helfer.jsx';

/* Megair, die größte Band der Welt: Tross, Helfer und Rockstars. Nur Schwarz und Weiß, Grau allein dort, wo eine Form sonst
   nicht zu lesen wäre. Die Helfer sind Maschinen ohne Gesicht, der Mund ist ein gerader Schlitz. */

export const S = {
  tief: '#060606',
  schwarz: '#121212',
  matt: '#1d1d1d',
  kante: '#626262',
  weiss: '#f3f3f3',
};
const L = '#000000';
const strich = (b = 4, farbe = L) => ({
  stroke: farbe,
  strokeWidth: b,
  strokeLinejoin: 'round',
  strokeLinecap: 'round',
});
const linie = (b, farbe) => ({ fill: 'none', ...strich(b, farbe) });

/* ---------- Schriftzug ---------- */

/** Mittellinien der Buchstaben, 200 hoch. Im A und im G ist Platz für je einen Muff. */
export const BUCHSTABEN = [
  { d: 'M0 200L2 4L74 116L146 0L150 200', x: 0 },
  { d: 'M112 2L0 0L2 200L114 198M4 100L94 98', x: 226 },
  {
    d: 'M150 34C116 -8 50 -10 18 34C-12 76 -12 130 18 170C52 212 118 208 152 172L150 112L96 112',
    x: 420,
  },
  { d: 'M0 200L78 0L98 0L178 200M34 142L144 142', x: 640 },
  { d: 'M0 86L2 200', x: 896 },
  { d: 'M0 200L2 2L84 4C150 10 150 98 84 104L4 106M78 106L144 200', x: 976 },
];
export const SCHRIFTBREITE = 1120;
const alle = (b, farbe, dx = 0, dy = 0) =>
  BUCHSTABEN.map(({ d, x }) => (
    <path key={x} d={d} transform={`translate(${x + dx} ${dy})`} {...linie(b, farbe)} />
  ));
/** Das i trägt statt des Punkts ein Ventil. */
const Ventil = () => (
  <g transform="translate(897 14)">
    <path d="M-15 30L-13 2L13 2L15 30Z" fill={S.weiss} {...strich(6)} />
    <path d="M-24 2L-22 -18L22 -18L24 2Z" fill={S.weiss} {...strich(6)} />
    <path d="M-10 -18L-9 -34L9 -34L10 -18Z" fill={S.weiss} {...strich(6)} />
    <path d="M-10 -16L-10 0M0 -16L0 0M10 -16L10 0" {...linie(3)} />
  </g>
);
/** x/y ist die Mitte des Schriftzugs. Ganz breite, pralle weiße Buchstaben. */
export const Schrift = ({ x = 0, y = 0, breite = 600, dreh = 0 }) => {
  const m = breite / (SCHRIFTBREITE + 60);
  return (
    <g
      transform={`translate(${x} ${y}) rotate(${dreh}) scale(${m} ${m * 0.8}) translate(${-SCHRIFTBREITE / 2} -100)`}
    >
      {alle(76, L)}
      {alle(60, '#b9b9b9')}
      {alle(50, S.weiss, -3, -4)}
      <Ventil />
      {/* Nähte und Falten wie bei einem Schlauchboot */}
      <path
        d="M22 60l14 10M128 56l-12 12M240 20l14 -6M240 182l12 8M438 62l-14 8M560 160l-12 -10M700 66l12 6M770 176l14 -4M992 20l12 -8M1080 170l12 -8"
        {...linie(4, '#8e8e8e')}
      />
    </g>
  );
};

/** Ein einzelner Riesenbuchstabe aus Pappe, i ist die Stelle im Schriftzug (2 = G, 3 = A), Standlinie im Nullpunkt. */
export const Buchstabe = ({ i, x, y, mass = 1, dreh = 0, kippt = 1, dicke = 50 }) => {
  const { d } = BUCHSTABEN[i];
  const mitte = [75, 57, 78, 89, 1, 75][i];
  const lage = (dx, dy) => `translate(${-mitte + dx} ${-200 - dicke / 2 + dy})`;
  return (
    <Ort x={x} y={y} mass={mass} dreh={dreh}>
      <Flaeche style={{ transform: `scale(1, ${kippt})`, transformOrigin: '0 0' }}>
        <path d={d} transform={lage(9, 0)} {...linie(dicke + 8, L)} />
        <path d={d} transform={lage(9, 0)} {...linie(dicke, '#8e8e8e')} />
        <path d={d} transform={lage(0, 0)} {...linie(dicke + 7, L)} />
        <path d={d} transform={lage(0, 0)} {...linie(dicke, S.weiss)} />
        {i === 4 && (
          <g transform="translate(0 -202)">
            <Ventil />
          </g>
        )}
      </Flaeche>
    </Ort>
  );
};

/* ---------- Helfer ---------- */

const glied = (laenge, oben, unten, kante) => (
  <g>
    <path
      d={`M${-oben} -4L${oben} -4L${unten} ${laenge}L${-unten} ${laenge}Z`}
      fill={S.schwarz}
      {...strich(5)}
    />
    <path d={`M${-oben + 5} 6L${-unten + 5} ${laenge - 6}`} {...linie(3, kante)} />
  </g>
);
const gelenk = (r = 13) => (
  <g>
    <circle r={r} fill={S.matt} {...strich(5)} />
    <circle r={r * 0.36} fill={S.kante} />
  </g>
);
/** Greifer mit drei Fingern */
const greifer = (
  <g>
    <path d="M-10 -2L10 -2L14 16L-14 16Z" fill={S.matt} {...strich(4)} />
    <path
      d="M-12 16L-16 40L-6 38L-4 18ZM-3 18L-3 46L6 46L6 18ZM8 18L12 38L20 34L15 16Z"
      fill={S.schwarz}
      {...strich(4)}
    />
  </g>
);
const Arm = ({ x, y, ober, unter, griff }) => (
  <g transform={`translate(${x} ${y}) rotate(${ober})`}>
    {glied(104, 17, 14, S.kante)}
    <g transform={`translate(0 104) rotate(${unter})`}>
      {glied(96, 14, 11, S.kante)}
      <g transform="translate(0 96)">
        {greifer}
        {griff}
      </g>
      {gelenk()}
    </g>
    {gelenk(18)}
  </g>
);
const Bein = ({ x, ober, unter }) => (
  <g transform={`translate(${x} -262) rotate(${ober})`}>
    {glied(128, 22, 18, S.kante)}
    <g transform={`translate(0 128) rotate(${unter})`}>
      {glied(112, 18, 15, S.kante)}
      <path d="M-22 108L20 108L30 134L-30 134Z" fill={S.tief} {...strich(5)} />
      {gelenk(15)}
    </g>
  </g>
);
/** Kopf: glatter Block, davon nur der Mund zu sehen. mund: 0 zu bis 1 offen */
const Haube = ({ mund, seite }) => (
  <g>
    <path d="M-16 4L-14 -26L14 -26L16 4Z" fill={S.matt} {...strich(5)} />
    <path
      d="M-44 -22L-50 -96L-34 -128L32 -130L50 -98L46 -22L30 -8L-30 -8Z"
      fill={S.schwarz}
      {...strich(5)}
    />
    <path d="M-42 -28L-43 -94L-30 -120L24 -121" {...linie(4, S.kante)} />
    <path d="M-34 -84L38 -85" {...linie(3, '#2e2e2e')} />
    <g transform={`translate(${seite * 16} 0)`}>
      {mund > 0.05 ? (
        <path
          d={`M-22 ${-42 - 9 * mund}L22 ${-42 - 9 * mund}L20 ${-36 + 14 * mund}L-20 ${-36 + 14 * mund}Z`}
          fill={L}
          {...strich(4, S.weiss)}
        />
      ) : (
        <path d="M-20 -40L20 -40" {...linie(5, S.weiss)} />
      )}
    </g>
  </g>
);
export const HALTUNG = {
  stehen: { al: [8, 0], ar: [-8, 0], bl: [3, 0], br: [-3, 0] },
  schritt: { al: [34, -40], ar: [-30, -24], bl: [28, 8], br: [-24, 18] },
  rennen: { al: [58, -96], ar: [-46, -92], bl: [52, 34], br: [-38, 62], neig: 10 },
  tragen: { al: [150, 24], ar: [-150, -24], bl: [4, 0], br: [-4, 0] },
  zeigen: { al: [8, 0], ar: [-92, 4], bl: [4, 0], br: [-4, 0] },
  schieben: { al: [-84, -6], ar: [-74, -10], bl: [22, 14], br: [-30, 8], neig: -12 },
  halten: { al: [52, -110], ar: [-52, 110], bl: [4, 0], br: [-4, 0] },
  suchen: { al: [40, -70], ar: [-40, 70], bl: [8, 0], br: [-8, 0], neig: 16 },
  heben: { al: [128, 40], ar: [-128, -40], bl: [10, 0], br: [-10, 0] },
  knien: { al: [22, -30], ar: [-22, 30], bl: [62, -122], br: [-62, 122], tiefer: 128, neig: 6 },
};
/** Helfer: x/y Standpunkt, hoehe wie bei den Figuren. griff: Zeichnung in der rechten Hand (im Bild), griffLinks in der anderen. */
export const Helfer = ({
  x,
  y,
  hoehe = 330,
  haltung = 'stehen',
  mund = 0,
  seite = 0,
  spiegeln,
  griff,
  griffLinks,
}) => {
  const {
    al,
    ar,
    bl,
    br,
    neig = 0,
    tiefer = 0,
  } = { ...HALTUNG.stehen, ...(HALTUNG[haltung] ?? haltung) };
  const m = hoehe / 640;
  return (
    <Ort x={x} y={y}>
      <Flaeche>
        <path
          d={`M${-120 * m} 0L${-50 * m} ${-14 * m}L${80 * m} ${-12 * m}L${140 * m} 2L${60 * m} ${15 * m}L${-70 * m} ${13 * m}Z`}
          fill="#070707"
        />
        <g transform={`scale(${spiegeln ? -m : m} ${m}) translate(0 ${-4 + tiefer})`}>
          <Bein x={26} ober={-br[0]} unter={-br[1]} />
          <Bein x={-26} ober={bl[0]} unter={bl[1]} />
          <g transform={`rotate(${neig} 0 -262)`}>
            <Arm x={62} y={-470} ober={ar[0]} unter={ar[1]} griff={griff} />
            <path
              d="M-34 -262L-60 -400L-66 -478L-40 -496L40 -496L66 -478L60 -400L34 -262Z"
              fill={S.schwarz}
              {...strich(5)}
            />
            <path d="M-54 -470L-49 -400L-28 -274" {...linie(4, S.kante)} />
            <path d="M-34 -262L34 -262L38 -240L-38 -240Z" fill={S.matt} {...strich(5)} />
            <path d="M-40 -440L40 -440M-36 -396L36 -396" {...linie(3, '#2e2e2e')} />
            <Arm x={-62} y={-470} ober={al[0]} unter={al[1]} griff={griffLinks} />
            <g transform={`translate(0 -494) rotate(${-neig * 0.5}) scale(1.1)`}>
              <Haube mund={mund} seite={seite} />
            </g>
          </g>
        </g>
      </Flaeche>
    </Ort>
  );
};
/** Nur Kopf und Schultern, für Großaufnahmen: x/y ist der Hals. */
export const HelferKopf = ({ x, y, mass = 1, mund = 0, seite = 0, dreh = 0 }) => (
  <Ort x={x} y={y} mass={mass}>
    <Flaeche>
      <path d="M-150 160L-128 26L-70 2L70 2L128 26L150 160Z" fill={S.schwarz} {...strich(5)} />
      <path d="M-120 34L-138 150" {...linie(4, S.kante)} />
      <path d="M-76 44L76 44M-80 96L80 96" {...linie(3, '#2e2e2e')} />
      <g transform={`rotate(${dreh}) scale(1.35)`}>
        <Haube mund={mund} seite={seite} />
      </g>
    </Flaeche>
  </Ort>
);

/* ---------- Fahrzeuge ---------- */

const Rad = ({ x, y = -34, r = 34 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={S.tief} {...strich(4)} />
    <circle r={r * 0.86} {...linie(2.5, '#373737')} />
    <circle r={r * 0.46} fill={S.matt} {...strich(3)} />
    {[0, 72, 144, 216, 288].map((w) => (
      <circle
        key={w}
        cx={Math.cos((w * Math.PI) / 180) * r * 0.27}
        cy={Math.sin((w * Math.PI) / 180) * r * 0.27}
        r={r * 0.06}
        fill={S.kante}
      />
    ))}
  </g>
);
/** Sattelzug nach links, Nullpunkt unter dem Führerhaus. fracht: Aufschrift unter dem Logo. */
export const Laster = ({ x, y, mass = 1, fracht, dreh = 0, spiegeln }) => (
  <Ort x={x} y={y} mass={mass} dreh={dreh}>
    <Flaeche>
      <g transform={spiegeln ? 'scale(-1 1)' : undefined}>
        <path d="M-150 -6L960 -8L990 14L-130 16Z" fill="#070707" />
        <path d="M120 -70L930 -72L932 -48L120 -46Z" fill={S.matt} {...strich(4)} />
        <path d="M110 -384L936 -388L940 -72L112 -70Z" fill={S.schwarz} {...strich(5)} />
        <path d="M118 -374L928 -378" {...linie(4, S.kante)} />
        <path d="M118 -372L120 -82" {...linie(3, S.kante)} />
        {[300, 510, 720].map((a) => (
          <path key={a} d={`M${a} -366L${a + 1} -84`} {...linie(2.5, '#262626')} />
        ))}
        <path d="M150 -118L330 -120M760 -346L900 -347" {...linie(2.5, '#2e2e2e')} />
        {/* Führerhaus */}
        <path
          d="M96 -46L98 -300L70 -326L-34 -322L-76 -296L-112 -170L-122 -46Z"
          fill={S.schwarz}
          {...strich(5)}
        />
        <path d="M62 -316L-30 -312L-68 -290L-102 -168" {...linie(4, S.kante)} />
        <path d="M-66 -272L-94 -176L-34 -172L-32 -276Z" fill={S.tief} {...strich(4)} />
        <path d="M-58 -262L-76 -198" {...linie(3, '#4f4f4f')} />
        <path d="M-16 -276L-16 -174L56 -172L58 -278Z" fill={S.tief} {...strich(4)} />
        <path d="M-120 -96L-52 -94M-120 -76L-52 -74" {...linie(3, '#3f3f3f')} />
        <path d="M-118 -132L-96 -134L-92 -116L-119 -114Z" fill={S.weiss} {...strich(3)} />
        <path d="M-128 -44L100 -44L104 -22L-126 -22Z" fill={S.matt} {...strich(4)} />
        {[-62, 62, 690, 776, 862].map((a) => (
          <Rad key={a} x={a} />
        ))}
      </g>
      <Schrift x={spiegeln ? -524 : 524} y={fracht ? -258 : -230} breite={fracht ? 560 : 660} />
      {fracht && (
        <text
          x={spiegeln ? -524 : 524}
          y={-112}
          textAnchor="middle"
          fontFamily="Alata"
          fontSize={58}
          fill={S.weiss}
          letterSpacing={2}
        >
          {fracht}
        </text>
      )}
    </Flaeche>
  </Ort>
);
/** Bandbus nach links, ganz schwarz, auch die Scheiben. */
export const Bandbus = ({ x, y, mass = 1 }) => (
  <Ort x={x} y={y} mass={mass}>
    <Flaeche>
      <path d="M-20 -6L850 -8L880 14L0 16Z" fill="#070707" />
      <path
        d="M0 -40L-10 -170L16 -330L60 -362L820 -364L842 -340L844 -40Z"
        fill={S.schwarz}
        {...strich(5)}
      />
      <path d="M2 -176L26 -324L64 -350L812 -352" {...linie(4, S.kante)} />
      <path d="M14 -186L34 -312L84 -314L82 -186Z" fill={S.tief} {...strich(4)} />
      <path d="M104 -314L824 -318L826 -236L102 -232Z" fill={S.tief} {...strich(4)} />
      {[250, 400, 550, 700].map((a) => (
        <path key={a} d={`M${a} -314L${a} -236`} {...linie(4, '#2e2e2e')} />
      ))}
      <path d="M130 -300L170 -302M430 -302L500 -304" {...linie(3, '#4f4f4f')} />
      <path d="M4 -88L34 -90L36 -70L4 -68Z" fill={S.weiss} {...strich(3)} />
      <Rad x={130} r={38} y={-38} />
      <Rad x={640} r={38} y={-38} />
      <Rad x={730} r={38} y={-38} />
      <Schrift x={470} y={-276} breite={430} />
    </Flaeche>
  </Ort>
);

/* ---------- Megabühne ---------- */

const Traverse = ({ x, oben, unten, b = 34 }) => (
  <g>
    <path d={`M${x} ${oben}L${x} ${unten}M${x + b} ${oben}L${x + b} ${unten}`} {...linie(9)} />
    <path
      d={`M${x} ${oben}L${x} ${unten}M${x + b} ${oben}L${x + b} ${unten}`}
      {...linie(4, '#4f4f4f')}
    />
    {Array.from({ length: Math.floor((unten - oben) / b) }, (_, i) => (
      <path
        key={i}
        d={`M${x + (i % 2 ? b : 0)} ${oben + i * b}L${x + (i % 2 ? 0 : b)} ${oben + (i + 1) * b}`}
        {...linie(3, '#373737')}
      />
    ))}
  </g>
);
const Lautsprecher = ({ x, y, n = 9, g = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${g})`}>
    {Array.from({ length: n }, (_, i) => (
      <g key={i} transform={`translate(${-(i * i) * 0.5} ${i * 42})`}>
        <path d="M0 0L104 2L102 38L2 38Z" fill={S.schwarz} {...strich(4)} />
        <path d="M6 5L96 6" {...linie(2.5, S.kante)} />
        <circle cx={28} cy={21} r={11} fill={S.tief} {...strich(2.5, '#373737')} />
        <circle cx={76} cy={21} r={11} fill={S.tief} {...strich(2.5, '#373737')} />
      </g>
    ))}
  </g>
);
/**
 * Die Megabühne von vorn, 1500 breit und 1000 hoch, Nullpunkt unten in der Mitte. licht: weiße Scheinwerferbahnen.
 * Der Schriftzug ist ein eigenes, riesiges Bauteil über der Bühne.
 */
export const Megabuehne = ({ x, y, mass = 1, dreh = 0, licht }) => (
  <Ort x={x} y={y} mass={mass} dreh={dreh}>
    <Flaeche>
      <path d="M-820 0L800 -4L860 24L-780 28Z" fill="#070707" />
      <path d="M-720 0L-720 -960L720 -966L722 0Z" fill={S.tief} {...strich(7)} />
      <path d="M-712 -950L712 -955M-711 -948L-711 -10" {...linie(5, S.kante)} />
      {/* Bühnenöffnung */}
      <path d="M-500 -120L-500 -640L500 -642L502 -120Z" fill="#000" {...strich(6, '#2e2e2e')} />
      {[-420, -300, -180, -60, 60, 180, 300, 420].map((a) => (
        <path key={a} d={`M${a} -636Q${a + 12} -380 ${a} -230`} {...linie(4, '#161616')} />
      ))}
      <path d="M-500 -120L-420 -230L420 -230L502 -120Z" fill={S.matt} {...strich(5)} />
      {[-300, -150, 0, 150, 300].map((a) => (
        <path key={a} d={`M${a * 0.84} -228L${a} -122`} {...linie(3, '#060606')} />
      ))}
      {licht &&
        [-380, -190, 0, 190, 380].map((a) => (
          <path
            key={a}
            d={`M${a - 12} -630L${a + 12} -630L${a * 0.8 + 52} -168L${a * 0.8 - 52} -168Z`}
            fill="#272727"
          />
        ))}
      {[-380, -190, 0, 190, 380].map((a) => (
        <g key={a} transform={`translate(${a} -628)`}>
          <path d="M-16 -10L16 -10L22 22L-22 22Z" fill={S.matt} {...strich(4)} />
          <path d="M-18 22L18 22" {...linie(5, licht ? S.weiss : '#4f4f4f')} />
        </g>
      ))}
      <path d="M-520 -122L522 -122L526 0L-522 0Z" fill={S.schwarz} {...strich(5)} />
      <path d="M-512 -112L514 -112" {...linie(4, S.kante)} />
      <Traverse x={-566} oben={-660} unten={0} b={44} />
      <Traverse x={522} oben={-660} unten={0} b={44} />
      <Lautsprecher x={-700} y={-640} n={11} g={1.1} />
      <Lautsprecher x={596} y={-640} n={11} g={1.1} />
      <path d="M-716 -668L718 -672L716 -694L-716 -690Z" fill={S.matt} {...strich(4)} />
      <Schrift y={-820} breite={1290} />
    </Flaeche>
  </Ort>
);
/** Rückseite: Pappe, Latten, Klebeband. Gleiche Maße wie die Vorderseite. */
export const Rueckseite = ({ x, y, mass = 1, dreh = 0, flach = 1 }) => (
  <Ort x={x} y={y} mass={mass} dreh={dreh}>
    <Flaeche style={{ transform: `scale(1, ${flach})`, transformOrigin: '0 0' }}>
      <path d="M-720 0L-714 -958L722 -950L726 -4Z" fill="#8e8e8e" {...strich(8)} />
      <path d="M-700 -30L-694 -936L700 -930" {...linie(4, '#c8c8c8')} />
      {[-560, -210, 190, 540].map((a, i) => (
        <path
          key={a}
          d={`M${a} -2L${a + 8 - i * 4} -952L${a + 52} -951L${a + 46} -4Z`}
          fill="#6b6b6b"
          {...strich(6)}
        />
      ))}
      {[-760, -430, -130].map((b, i) => (
        <path
          key={b}
          d={`M-712 ${b}L716 ${b - 12 + i * 10}L716 ${b + 32}L-712 ${b + 44}Z`}
          fill="#777777"
          {...strich(6)}
        />
      ))}
      {[
        [-540, -740, 24],
        [-190, -410, -18],
        [210, -740, 32],
        [560, -110, -28],
        [-540, -110, 12],
        [210, -110, 8],
        [560, -410, -10],
      ].map(([a, b, w]) => (
        <g key={`${a}${b}`} transform={`translate(${a} ${b}) rotate(${w})`}>
          <path d="M-70 -14L66 -18L74 -6L68 16L-68 18L-76 4Z" fill={S.weiss} {...strich(5)} />
        </g>
      ))}
    </Flaeche>
  </Ort>
);

/* ---------- Rockstars ---------- */

/* Drei Mähnen: Ricky Ventil (Locken), Vince Vakuum (glatt und lang), Slim Schlaff (hochtoupiert) */
const MAEHNE = {
  ricky:
    'M-70 -34C-112 -60 -104 -128 -58 -146C-44 -178 34 -182 54 -148C102 -138 112 -72 78 -44C116 -20 118 40 84 60C100 92 70 128 40 112L34 40L-34 40L-42 114C-76 126 -100 88 -84 58C-118 34 -112 -18 -70 -34Z',
  vince:
    'M-64 -20C-84 -96 -50 -156 0 -158C52 -156 86 -96 66 -20L92 126L64 112L56 146L34 116L32 30L-32 30L-36 118L-58 144L-66 110L-94 124Z',
  slim: 'M-60 -30L-108 -60L-78 -76L-116 -122L-66 -114L-82 -172L-32 -142L-14 -196L16 -146L62 -186L64 -124L114 -132L82 -82L110 -56L62 -30L78 44L40 30L-38 30L-76 46Z',
};
const STRAEHNEN = {
  ricky:
    'M-78 -80C-60 -110 -40 -90 -52 -70M44 -140C70 -130 76 -100 60 -92M-84 20C-70 0 -56 20 -66 36M82 10C68 -4 54 12 64 30M-20 -160C0 -150 6 -140 0 -128M70 80C60 70 52 84 58 96M-70 84C-60 72 -50 86 -56 98',
  vince:
    'M-50 -110L-62 90M-30 -140L-44 -40M46 -112L62 88M26 -142L44 -40M-74 40L-76 100M74 40L78 100M0 -154L0 -122',
  slim: 'M-84 -108L-50 -90M-60 -150L-36 -110M-10 -176L-4 -124M50 -164L30 -116M90 -118L54 -92M-80 -58L-54 -52M84 -58L56 -52',
};
/** Gesicht: Sonnenbrille, große Nase, breiter Mund. brille 'unten' zeigt die Augen; blick [x, y] von -1 bis 1. */
export const Gesicht = ({ wer, mund = 0.5, blick, prall = 1 }) => (
  <g>
    <path
      d={`M-52 -70C-${60 + 10 * prall} -20 -${54 + 18 * prall} 34 -30 62C-14 78 16 78 32 60C${54 + 18 * prall} 32 ${60 + 10 * prall} -22 52 -70C38 -104 -38 -104 -52 -70Z`}
      fill={S.weiss}
      {...strich(5)}
    />
    <path
      d={`M34 58C${50 + 16 * prall} 32 ${56 + 8 * prall} -16 48 -62C52 -10 44 30 14 66Q26 66 34 58Z`}
      fill="#b7b7b7"
    />
    {/* Falten alter Männer */}
    <path
      d="M-40 18Q-32 30 -36 44M40 18Q32 30 36 44M-26 -78Q0 -86 26 -78M-20 -68Q0 -74 20 -68"
      {...linie(3)}
    />
    {blick ? (
      <g>
        {[-24, 24].map((a) => (
          <g key={a} transform={`translate(${a} -28)`}>
            <path d="M-19 0C-18 -20 18 -20 19 0C18 17 -18 17 -19 0Z" fill="#fff" {...strich(4)} />
            <circle cx={blick[0] * 10} cy={blick[1] * 8} r={7} fill={L} />
            <path d="M-19 -2C-16 -18 16 -18 19 -2Q0 -12 -19 -2Z" fill="#8e8e8e" {...strich(3)} />
          </g>
        ))}
        <path
          d="M-52 -72L-6 -76L-10 -56Q-28 -48 -46 -56ZM6 -76L52 -72L46 -56Q28 -48 10 -56Z"
          fill={L}
          {...strich(3)}
        />
      </g>
    ) : (
      <g>
        <path
          d="M-54 -46L-4 -44L-8 -20Q-28 -4 -48 -20ZM4 -44L54 -46L48 -20Q28 -4 8 -20Z"
          fill={L}
          {...strich(4)}
        />
        <path d="M-8 -40L8 -40" {...linie(5)} />
        <path d="M-44 -38L-34 -22M14 -36L24 -20" {...linie(4, S.weiss)} />
      </g>
    )}
    <path d="M-6 -18C-20 4 -18 14 -4 14C10 16 20 10 12 0" {...linie(4)} />
    {mund > 0.1 ? (
      <g>
        <path
          d={`M-30 30Q0 ${22 - 4 * mund} 30 30Q26 ${36 + 34 * mund} 0 ${38 + 34 * mund}Q-26 ${36 + 34 * mund} -30 30Z`}
          fill={L}
          {...strich(4)}
        />
        <path d={`M-24 31Q0 25 24 31L20 ${36 + 6 * mund}L-20 ${36 + 6 * mund}Z`} fill={S.weiss} />
      </g>
    ) : (
      <path d="M-28 38Q0 32 28 36" {...linie(5)} />
    )}
    {wer === 'vince' && (
      <path d="M-34 24Q-16 14 0 22Q16 14 34 24Q24 32 0 28Q-24 32 -34 24Z" fill={L} />
    )}
    {wer === 'slim' && <path d="M-12 58L12 58L4 82L-4 82Z" fill={L} {...strich(3)} />}
  </g>
);
export const Maehne = ({ wer }) => (
  <g>
    <path d={MAEHNE[wer]} fill={wer === 'vince' ? '#d5d5d5' : S.schwarz} {...strich(5)} />
    <path d={STRAEHNEN[wer]} {...linie(4, wer === 'vince' ? '#717171' : S.kante)} />
  </g>
);
const nieten = (punkte) =>
  punkte.map(([a, b]) => (
    <circle key={`${a}${b}`} cx={a} cy={b} r={5} fill={S.weiss} {...strich(2.5)} />
  ));

/**
 * Prall aufgeblasener Rockstar, 640 hoch, Nullpunkt in der Körpermitte. leer: 0 prall bis 1 halb leer (dünner, faltig).
 * ventil: Der Schlauchanschluss sitzt an der Ferse. arme: [links, rechts] in Grad.
 */
export const Rocker = ({
  x,
  y,
  mass = 1,
  wer = 'ricky',
  mund = 0.7,
  blick,
  dreh = 0,
  leer = 0,
  arme = [118, -118],
  beine = [16, -16],
}) => {
  const d = 1 - leer * 0.55;
  const arm = (seite, w) => (
    <g transform={`translate(${seite * 92 * d} -96) rotate(${w})`}>
      <path
        d={`M${-30 * d} -8C${-46 * d} 40 ${-44 * d} 96 ${-26 * d} 128L${26 * d} 128C${44 * d} 96 ${46 * d} 40 ${30 * d} -8Z`}
        fill={wer === 'slim' ? S.schwarz : S.weiss}
        {...strich(5)}
      />
      <path
        d={`M${20 * d} 16C${34 * d} 50 ${32 * d} 96 ${18 * d} 120`}
        {...linie(6, wer === 'slim' ? S.kante : '#b7b7b7')}
      />
      <path
        d={`M${-28 * d} 122L${28 * d} 122L${26 * d} 146L${-26 * d} 146Z`}
        fill={L}
        {...strich(4)}
      />
      {nieten([
        [-14 * d, 134],
        [0, 134],
        [14 * d, 134],
      ])}
      {/* Handschuhfinger, prall wie Würstchen */}
      <path
        d="M-22 146C-34 160 -34 178 -24 184C-28 204 -14 210 -8 196C-6 216 8 216 10 196C18 208 28 198 24 182C36 174 34 156 22 146Z"
        fill={S.weiss}
        {...strich(5)}
      />
      <path d="M-8 194L-8 174M10 194L9 174" {...linie(3.5)} />
    </g>
  );
  const bein = (seite, w) => (
    <g transform={`translate(${seite * 44 * d} 92) rotate(${w})`}>
      <path
        d={`M${-42 * d} -20C${-56 * d} 50 ${-46 * d} 120 ${-28 * d} 162L${28 * d} 162C${46 * d} 120 ${56 * d} 50 ${42 * d} -20Z`}
        fill={S.schwarz}
        {...strich(5)}
      />
      <path
        d={`M${-34 * d} 4C${-44 * d} 60 ${-36 * d} 110 ${-24 * d} 144`}
        {...linie(5, S.kante)}
      />
      <path d={`M${-10 * d} 70l${18 * d} 8M${-12 * d} 88l${16 * d} 5`} {...linie(3.5, S.kante)} />
      <path
        d={`M${-32 * d} 156L${32 * d} 156L${34 * d} 206C${64 * d} 214 ${60 * d} 240 ${40 * d} 242L${-32 * d} 242Z`}
        fill={L}
        {...strich(5)}
      />
      <path
        d={`M${-24 * d} 166L${-24 * d} 230M${-22 * d} 180L${26 * d} 180`}
        {...linie(4, S.kante)}
      />
      <path d={`M${-34 * d} 236L${54 * d} 236`} {...linie(6, S.weiss)} />
    </g>
  );
  return (
    <Ort x={x} y={y} mass={mass} dreh={dreh}>
      <Flaeche>
        {bein(-1, beine[0])}
        {bein(1, beine[1])}
        {arm(-1, arme[0])}
        {arm(1, arme[1])}
        <path
          d={`M${-84 * d} -132C${-130 * d} -60 ${-126 * d} 50 ${-84 * d} 104C${-40 * d} 122 ${40 * d} 122 ${84 * d} 104C${126 * d} 50 ${130 * d} -60 ${84 * d} -132C${40 * d} -150 ${-40 * d} -150 ${-84 * d} -132Z`}
          fill={S.weiss}
          {...strich(5)}
        />
        <path
          d={`M${82 * d} 98C${118 * d} 50 ${122 * d} -50 ${84 * d} -122C${100 * d} -40 ${90 * d} 50 ${40 * d} 108Z`}
          fill="#b7b7b7"
        />
        {/* offene Lederweste */}
        <path
          d={`M${-84 * d} -134C${-134 * d} -60 ${-130 * d} 52 ${-86 * d} 106L${-34 * d} 112C${-58 * d} 30 ${-56 * d} -60 ${-30 * d} -144Z`}
          fill={S.schwarz}
          {...strich(5)}
        />
        <path
          d={`M${84 * d} -134C${134 * d} -60 ${130 * d} 52 ${86 * d} 106L${34 * d} 112C${58 * d} 30 ${56 * d} -60 ${30 * d} -144Z`}
          fill={S.schwarz}
          {...strich(5)}
        />
        <path
          d={`M${-94 * d} -100C${-118 * d} -40 ${-112 * d} 40 ${-82 * d} 86`}
          {...linie(5, S.kante)}
        />
        {nieten([
          [-52 * d, -110],
          [-66 * d, -76],
          [-70 * d, -40],
          [52 * d, -110],
          [66 * d, -76],
          [70 * d, -40],
        ])}
        <path
          d={`M${-8 * d} -40Q0 -30 ${8 * d} -40M${-26 * d} 0Q0 10 ${26 * d} 0`}
          {...linie(3.5)}
        />
        <circle cx={0} cy={56} r={5} fill={L} />
        <path
          d={`M${-86 * d} 92Q0 116 ${86 * d} 92L${88 * d} 116Q0 140 ${-88 * d} 116Z`}
          fill={L}
          {...strich(4)}
        />
        <path d="M-22 100L22 100L20 130L-20 130Z" fill={S.weiss} {...strich(4)} />
        <path d="M-10 108L10 108L10 122L-10 122Z" fill={L} />
        {leer > 0 && (
          <path
            d={`M${-30 * d} -90l${20 * d} 14M${26 * d} -70l${-18 * d} 12M${-20 * d} 30l${22 * d} -8M${-34 * d} 70l${20 * d} -6`}
            {...linie(4)}
          />
        )}
        <g transform="translate(0 -196) scale(1.08)">
          <Maehne wer={wer} />
          <Gesicht {...{ wer, mund, blick }} prall={1 - leer} />
        </g>
      </Flaeche>
    </Ort>
  );
};

/**
 * Leere Hülle, 620 lang, Nullpunkt in der Mitte, Kopf oben. flach: Verkürzung, wenn sie am Boden liegt.
 * hand: false lässt die rechte Hand weg (sie liegt woanders).
 */
export const Huelle = ({
  x,
  y,
  mass = 1,
  wer = 'ricky',
  dreh = 0,
  flach = 1,
  mund = 0,
  hand = true,
  schatten = true,
  knitter = 74,
}) => {
  const id = `schlaff${useId().replace(/\W/g, '')}`;
  return (
    <Ort x={x} y={y}>
      <div
        style={{
          position: 'absolute',
          transform: `scale(${mass}, ${mass * flach}) rotate(${dreh}deg)`,
          transformOrigin: '0 0',
        }}
      >
        <Flaeche>
          <defs>
            <filter
              colorInterpolationFilters="sRGB"
              id={id}
              filterUnits="userSpaceOnUse"
              x={-340}
              y={-480}
              width={720}
              height={860}
            >
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.011"
                numOctaves={2}
                seed={wer.length + wer.charCodeAt(0)}
                result="welle"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="welle"
                scale={knitter}
                xChannelSelector="R"
                yChannelSelector="G"
                result="form"
              />
              {schatten && (
                <>
                  <feOffset in="form" dx={9} dy={13} result="versatz" />
                  <feColorMatrix
                    in="versatz"
                    values="0 0 0 0 0.02 0 0 0 0 0.02 0 0 0 0 0.02 0 0 0 1 0"
                    result="schatten"
                  />
                </>
              )}
              <feMerge>
                {schatten && <feMergeNode in="schatten" />}
                <feMergeNode in="form" />
              </feMerge>
            </filter>
          </defs>
          <g filter={`url(#${id})`}>
            {/* Hosenbeine wie ausgezogen */}
            <path
              d="M-64 60C-84 130 -104 190 -92 250L-28 254C-20 190 -10 130 2 98C14 140 30 196 44 252L108 240C100 180 82 120 66 56Z"
              fill={S.schwarz}
              {...strich(5)}
            />
            <path
              d="M-58 90Q-76 160 -78 226M54 90Q78 160 88 218M-50 140l28 14M-64 190l30 8M44 150l30 -10M62 200l28 -8M-12 84L0 100L14 82"
              {...linie(4, S.kante)}
            />
            <path
              d="M-94 246L-26 250L-22 300C-50 312 -96 316 -120 302C-124 290 -104 286 -94 284ZM42 248L110 236L118 274C142 278 144 294 128 300C100 308 70 306 52 298Z"
              fill={L}
              {...strich(5)}
            />
            <path d="M-116 300L-26 302M54 298L128 296" {...linie(6, S.weiss)} />
            {/* Ärmel */}
            <path
              d="M-60 -106C-112 -84 -140 -20 -162 34L-128 52C-104 10 -84 -30 -50 -44Z"
              fill={S.weiss}
              {...strich(5)}
            />
            <path
              d="M58 -106C100 -92 134 -70 176 -86L186 -50C140 -26 92 -30 54 -44Z"
              fill={S.weiss}
              {...strich(5)}
            />
            <path d="M-100 -60l22 14M-126 -14l20 12M100 -84l6 26M136 -78l2 24" {...linie(3.5)} />
            <path d="M-168 30L-124 54L-134 74L-178 48Z" fill={L} {...strich(4)} />
            <path
              d="M-178 48L-134 74C-142 98 -158 118 -170 108C-180 120 -192 110 -188 98C-202 100 -204 84 -194 76Z"
              fill={S.weiss}
              {...strich(5)}
            />
            {hand && <Handhuelle />}
            {/* Rumpf mit Weste */}
            <path
              d="M-66 -128C-84 -60 -80 10 -72 66C-30 78 30 78 72 64C80 10 82 -60 64 -128C30 -140 -30 -140 -66 -128Z"
              fill={S.weiss}
              {...strich(5)}
            />
            <path
              d="M-66 -128C-86 -60 -82 10 -74 66L-26 74C-40 10 -34 -60 -16 -136ZM64 -128C84 -60 80 10 74 64L30 72C42 10 34 -60 16 -136Z"
              fill={S.schwarz}
              {...strich(5)}
            />
            <path d="M-10 -96L8 -70L-8 -44L10 -20M-14 10Q0 18 18 6M-12 36L14 44" {...linie(4)} />
            <path
              d="M-70 -50l22 10M-74 10l24 -8M70 -60l-20 14M72 0l-22 -6"
              {...linie(4, S.kante)}
            />
            <path d="M-76 58Q0 82 76 56L78 80Q0 104 -78 82Z" fill={L} {...strich(4)} />
            <path d="M-22 64L22 64L20 96L-22 96Z" fill={S.weiss} {...strich(4)} />
            {/* Kopf, eingesunken */}
            <g transform="translate(0 -190) scale(1.08 0.94)">
              <Maehne wer={wer} />
              <Gesicht {...{ wer, mund }} prall={-0.6} />
              <path
                d="M-44 0Q-30 10 -40 22M44 -2Q28 8 40 24M-8 -96Q0 -84 10 -94M-30 52Q-20 44 -10 54"
                {...linie(3.5)}
              />
            </g>
          </g>
        </Flaeche>
      </div>
    </Ort>
  );
};

/** Die Hand allein, hängt in der Hülle am rechten Ärmel */
const Handhuelle = () => (
  <g>
    <path d="M174 -90L188 -48L208 -54L198 -96Z" fill={L} {...strich(4)} />
    <path
      d="M198 -96C216 -108 238 -108 252 -101C272 -114 304 -114 308 -101C309 -90 284 -88 272 -84C300 -90 328 -86 326 -73C323 -62 292 -66 276 -65C300 -62 318 -52 311 -43C301 -35 278 -49 265 -49C281 -41 290 -28 281 -23C269 -18 250 -35 240 -39C232 -22 212 -22 218 -40L208 -54Z"
      fill={S.weiss}
      {...strich(5)}
    />
    <path
      d="M252 -86L236 -80M256 -66L236 -66M248 -50L232 -54M288 -104l4 8M304 -80l3 8M292 -56l-2 8"
      {...linie(3.5)}
    />
  </g>
);
export const Hand = ({ x, y, mass = 1, dreh = 0, flach = 0.6 }) => (
  <Ort x={x} y={y}>
    <div
      style={{
        position: 'absolute',
        transform: `scale(${mass}, ${mass * flach}) rotate(${dreh}deg)`,
        transformOrigin: '0 0',
      }}
    >
      <Flaeche>
        <g transform="translate(-226 70)">
          <path
            d="M180 -76L200 -36L240 -30L272 -44L280 -56L250 -90Z"
            fill="#070707"
            transform="translate(4 10)"
          />
          <Handhuelle />
        </g>
      </Flaeche>
    </div>
  </Ort>
);

/** Schwarze Sänfte ohne Zierrat; offen zeigt sie das leere Innere. Nullpunkt unten in der Mitte. */
export const Saenfte = ({ x, y, mass = 1, offen }) => (
  <Ort x={x} y={y} mass={mass}>
    <Flaeche>
      <path d="M-470 -96L470 -100L470 -76L-470 -72Z" fill={S.matt} {...strich(5)} />
      <path d="M-466 -92L466 -96" {...linie(3, S.kante)} />
      <path
        d="M-200 -20L-206 -300L206 -304L202 -20Z"
        fill={offen ? '#000' : S.schwarz}
        {...strich(6)}
      />
      <path d="M-240 -296L-196 -348L0 -384L198 -350L242 -300Z" fill={S.schwarz} {...strich(6)} />
      <path d="M-226 -302L-188 -340L0 -374" {...linie(4, S.kante)} />
      <path
        d={
          offen
            ? 'M-202 -296L-120 -297Q-150 -160 -166 -30L-198 -26ZM202 -300L124 -299Q150 -160 168 -30L200 -26Z'
            : 'M-200 -296L0 -300L0 -24L-198 -22ZM200 -300L0 -300L0 -24L200 -24Z'
        }
        fill={S.matt}
        {...strich(5)}
      />
      {!offen && (
        <path
          d="M-150 -290L-146 -32M-100 -292L-98 -32M-50 -294L-50 -30M50 -296L50 -30M100 -296L100 -30M150 -296L148 -30"
          {...linie(4, '#333333')}
        />
      )}
      <path d="M-212 -26L212 -28L216 0L-214 0Z" fill={S.matt} {...strich(6)} />
      <Schrift y={-326} breite={210} />
    </Flaeche>
  </Ort>
);
/** Leere schwarze Kiste, Deckel offen. */
export const Kiste = ({ x, y, mass = 1, text }) => (
  <Ort x={x} y={y} mass={mass}>
    <Flaeche>
      <path d="M-120 -130L120 -134L150 -230L-90 -226Z" fill={S.matt} {...strich(5)} />
      <path d="M-120 -130L120 -134L118 -112L-118 -108Z" fill="#000" {...strich(5)} />
      <path d="M-122 -112L122 -116L118 0L-118 0Z" fill={S.schwarz} {...strich(5)} />
      <path d="M-112 -102L112 -106M-113 -100L-110 -8" {...linie(3, S.kante)} />
      {text && (
        <text y={-42} textAnchor="middle" fontFamily="Alata" fontSize={42} fill={S.weiss}>
          {text}
        </text>
      )}
    </Flaeche>
  </Ort>
);
/** Kassettenrekorder, der den Applaus abspielt. */
export const Rekorder = ({ x, y, mass = 1, dreh = 0 }) => (
  <Ort x={x} y={y} mass={mass} dreh={dreh}>
    <Flaeche>
      <path d="M-120 -4L120 -6L140 12L-110 14Z" fill="#070707" />
      <path d="M-70 -128L-64 -164L66 -166L72 -130" {...linie(16)} />
      <path d="M-70 -128L-64 -164L66 -166L72 -130" {...linie(8, S.kante)} />
      <path d="M-122 -126L122 -130L120 0L-120 2Z" fill={S.schwarz} {...strich(5)} />
      <path d="M-112 -116L112 -120" {...linie(3, S.kante)} />
      {[-80, 80].map((a) => (
        <g key={a} transform={`translate(${a} -56)`}>
          <circle r={34} fill={S.tief} {...strich(4, S.kante)} />
          <circle r={14} fill={S.matt} {...strich(3)} />
        </g>
      ))}
      <path d="M-38 -92L38 -94L38 -44L-38 -42Z" fill={S.weiss} {...strich(4)} />
      <text y={-61} textAnchor="middle" fontFamily="Alata" fontSize={17} fill={L}>
        Applaus
      </text>
      <path
        d="M-36 -26L-20 -26L-20 -14L-36 -14ZM-10 -26L6 -26L6 -14L-10 -14ZM16 -26L34 -26L34 -14L16 -14Z"
        fill={S.weiss}
        {...strich(3)}
      />
    </Flaeche>
  </Ort>
);
