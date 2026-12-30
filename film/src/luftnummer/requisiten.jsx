import { random } from 'remotion';
import { Flaeche, Ort } from '../danke-fuers-holz/helfer.jsx';

/* Kulissen und Gegenstände der Geschichte „Luftnummer“. Alles mit Farbe gehört dem Dorf, Megair steht in megair.jsx. */

const L = '#0b1113';
const strich = { stroke: L, strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' };
const duenn = { ...strich, strokeWidth: 2.8 };
const linie = { fill: 'none', ...strich };
const Teil = ({ x = 0, y = 0, mass = 1, dreh = 0, children }) => (
  <Ort {...{ x, y, mass, dreh }}>
    <Flaeche>{children}</Flaeche>
  </Ort>
);

/** Tafel auf Rollen mit der Frage des Abends, Standpunkt unten in der Mitte. */
export const Tafel = (ort) => (
  <Teil {...ort}>
    <path d="M-150 -40L-154 0M150 -42L156 0M-150 -20L152 -22" {...linie} strokeWidth={12} />
    <path
      d="M-150 -40L-154 0M150 -42L156 0M-150 -20L152 -22"
      {...linie}
      strokeWidth={5}
      stroke="#8a6236"
    />
    <path d="M-188 -258L186 -264L190 -40L-184 -36Z" fill="#8a6236" {...strich} />
    <path d="M-172 -242L171 -248L174 -56L-169 -52Z" fill="#17382b" {...strich} />
    <path
      d="M-150 -70l60 -2M96 -226l54 -2M-154 -214l30 -8"
      {...linie}
      stroke="#24503d"
      strokeWidth={7}
    />
    <g fontFamily="Alata" fill="#ece6d2" textAnchor="middle">
      <text y={-170} fontSize={50}>
        Welche Band
      </text>
      <text y={-108} fontSize={50}>
        nächstes Jahr?
      </text>
    </g>
    <path d="M60 -50L92 -51L92 -42L60 -41Z" fill="#ece6d2" {...duenn} />
  </Teil>
);

/** Fußmaschine: Trittplatte, Bügel, Schlegel. Nullpunkt an der Ferse unten. tritt 0 bis 1. */
export const Pedal = ({ tritt = 0, ...ort }) => (
  <Teil {...ort}>
    <path d="M-6 -4L150 -6L156 8L-8 10Z" fill="#3a4247" {...strich} />
    <path d="M118 -4L116 -92L132 -94L136 -4Z" fill="#8d9698" {...strich} />
    <g transform={`rotate(${-22 + 16 * tritt} 0 -4)`}>
      <path d="M-4 -14L122 -18L126 -4L-2 0Z" fill="#aab2b2" {...strich} />
      <path
        d="M14 -14L16 -2M34 -15L36 -3M54 -15L56 -3M74 -16L76 -4M94 -16L96 -4"
        {...linie}
        strokeWidth={3}
      />
    </g>
    <g transform={`rotate(${-34 + 50 * tritt} 126 -88)`}>
      <path d="M122 -88L122 -176L130 -176L130 -88Z" fill="#c9cfcd" {...duenn} />
      <path
        d="M104 -212C104 -228 148 -228 150 -212L150 -180C146 -168 108 -168 104 -180Z"
        fill="#e6dcc0"
        {...strich}
      />
      <path d="M140 -218L141 -176" {...linie} stroke="#b3a27a" strokeWidth={6} />
    </g>
    <circle cx={126} cy={-88} r={11} fill="#E9B628" {...strich} />
  </Teil>
);

/** Leere Bierflasche, Standpunkt unten. farbe des Glases */
export const Flasche = ({ farbe = '#5a3a1c', liegt, ...ort }) => (
  <Teil {...ort} dreh={(ort.dreh ?? 0) + (liegt ? 90 : 0)}>
    <path
      d="M-17 0L-18 -72C-18 -88 -8 -92 -7 -104L-7 -128L7 -128L7 -104C8 -92 18 -88 18 -72L17 0Z"
      fill={farbe}
      {...strich}
    />
    <path d="M-9 -128L9 -129L9 -118L-9 -117Z" fill="#c9cfcd" {...duenn} />
    <path d="M-16 -62L17 -63L16 -24L-16 -23Z" fill="#e6dcc0" {...duenn} />
    <path d="M-9 -44L9 -44" {...linie} stroke="#a5472f" strokeWidth={6} />
    <path d="M-10 -78L-9 -70" {...linie} stroke="#a77a48" strokeWidth={5} />
  </Teil>
);
export const Bierkasten = (ort) => (
  <Teil {...ort}>
    {[-52, -18, 18, 52].map((a, i) => (
      <g key={a} transform={`translate(${a} -60) scale(0.72)`}>
        <path
          d="M-15 0L-15 -50L-6 -66L-6 -88L6 -88L6 -66L15 -50L15 0Z"
          fill={i % 2 ? '#5a3a1c' : '#2f5a3a'}
          {...strich}
        />
      </g>
    ))}
    <path d="M-88 -78L88 -81L82 0L-82 2Z" fill="#a5472f" {...strich} />
    <path d="M60 -79L88 -81L82 0L58 1Z" fill="#7d3222" />
    <path d="M-36 -62L36 -63L34 -44L-34 -43Z" fill="#3b1812" {...duenn} />
    <path d="M-70 -26L70 -28" {...linie} stroke="#7d3222" strokeWidth={5} />
  </Teil>
);
export const Sofa = (ort) => (
  <Teil {...ort}>
    <path
      d="M-250 -10L-244 10L-222 10L-220 -10M222 -10L226 10L246 10L250 -10"
      fill="#4a3422"
      {...strich}
    />
    <path d="M-214 -196C-120 -214 120 -216 216 -198L222 -60L-220 -58Z" fill="#6a2a3a" {...strich} />
    <path
      d="M-2 -204L0 -70M-110 -150l6 4M108 -152l6 4"
      {...linie}
      stroke="#451a27"
      strokeWidth={5}
    />
    <path d="M-214 -88C-100 -104 100 -106 216 -90L220 -12L-218 -8Z" fill="#7d3446" {...strich} />
    <path d="M0 -100L2 -14" {...linie} strokeWidth={4} />
    <path d="M-218 -42L220 -46L220 -12L-218 -8Z" fill="#541f2d" />
    <path
      d="M-276 -140C-272 -168 -216 -168 -212 -138L-208 -6L-268 -4ZM212 -140C216 -168 272 -168 278 -138L270 -4L210 -6Z"
      fill="#7d3446"
      {...strich}
    />
    <path d="M60 -92L112 -98L118 -58L66 -52Z" fill="#c9a24a" {...duenn} />
    <path d="M70 -84l10 8M96 -88l-6 14M78 -64l24 -6" {...linie} strokeWidth={3} />
  </Teil>
);

/** Innenraum des Zelts hinter der Bühne. blick: Zeichnung in der Öffnung rechts, x 1290 bis 1650, y 250 bis 730 */
export const Zelt = ({ children, nacht }) => {
  const f = nacht
    ? {
        wand: '#1c2f26',
        falte: '#142219',
        dach: '#16261e',
        boden: '#3a2c1e',
        fuge: '#241a12',
        licht: '#0f1b1d',
      }
    : {
        wand: '#4c5a3c',
        falte: '#3b4730',
        dach: '#5b6a45',
        boden: '#6b5235',
        fuge: '#463522',
        licht: '#8c7a5c',
      };
  return (
    <>
      <Flaeche>
        <rect x={-20} y={-20} width={1960} height={1120} fill={f.falte} />
        <path d="M1270 740L1290 260Q1470 190 1650 262L1672 742Z" fill={f.licht} {...strich} />
      </Flaeche>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          clipPath:
            'polygon(1272px 740px, 1290px 260px, 1400px 222px, 1470px 214px, 1540px 222px, 1650px 262px, 1672px 742px)',
        }}
      >
        {children}
      </div>
      <Flaeche>
        <path
          fillRule="evenodd"
          d="M-20 150L960 40L1940 150V770H-20ZM1270 742L1290 260Q1470 190 1650 262L1672 742Z"
          fill={f.wand}
          {...strich}
        />
        <path d="M-20 -20H1940V150L960 40L-20 150Z" fill={f.dach} {...strich} />
        {[120, 330, 560, 780, 1010, 1190, 1790].map((a, i) => (
          <path
            key={a}
            d={`M${a} ${150 - 110 * (1 - Math.abs(a - 960) / 980)}Q${a + (i % 2 ? 16 : -14)} 420 ${a + 4} 760`}
            {...linie}
            stroke={f.falte}
            strokeWidth={i % 2 ? 9 : 14}
          />
        ))}
        {[260, 640, 1260, 1640].map((a) => (
          <path
            key={a}
            d={`M960 -30L${a} ${150 - 110 * (1 - Math.abs(a - 960) / 980)}`}
            {...linie}
            stroke={f.wand}
            strokeWidth={8}
          />
        ))}
        {/* zurückgeschlagene Bahnen am Eingang */}
        <path
          d="M1290 258Q1230 420 1196 560Q1222 580 1240 566L1262 744L1284 742Z"
          fill={f.dach}
          {...strich}
        />
        <path
          d="M1650 260Q1712 420 1746 560Q1720 580 1702 566L1680 744L1658 742Z"
          fill={f.dach}
          {...strich}
        />
        <path
          d="M1200 552L1244 560M1700 562L1744 552"
          {...linie}
          stroke="#E9B628"
          strokeWidth={9}
        />
        <path d="M-20 762L1940 752V1100H-20Z" fill={f.boden} {...strich} />
        {[-900, -620, -380, -170, 30, 240, 480, 760, 1080].map((a) => (
          <path
            key={a}
            d={`M${960 + a * 0.62} 757L${960 + a * 1.35} 1100`}
            {...linie}
            stroke={f.fuge}
            strokeWidth={5}
          />
        ))}
        {[820, 905, 1005].map((b, i) => (
          <path
            key={b}
            d={`M${-20 + i * 210} ${b}h${260 + i * 50}M${900 - i * 130} ${b + 22}h${240 + i * 40}M${1500 + i * 60} ${b - 8}h250`}
            {...linie}
            stroke={f.fuge}
            strokeWidth={4}
          />
        ))}
        {/* Lampenkette */}
        <path d="M-20 190Q480 300 960 130T1940 190" {...linie} strokeWidth={5} />
        {[110, 290, 470, 650, 830, 1090, 1290].map((a, i) => (
          <g key={a} transform={`translate(${a} ${[222, 243, 238, 205, 160, 118, 130][i]})`}>
            <path d="M-6 -4L6 -4L7 8L-7 8Z" fill="#23292e" {...duenn} />
            <path
              d="M-10 8Q0 38 10 8Z"
              fill={['#E9B628', '#E42441', '#8300E9'][i % 3]}
              {...duenn}
            />
          </g>
        ))}
      </Flaeche>
    </>
  );
};

/** Tanklöschfahrzeug, Heck links, Führerhaus rechts; Nullpunkt unten in der Mitte, 900 breit. */
export const Tankwagen = ({ nacht, ...ort }) => {
  const f = nacht
    ? { rot: '#7d1f28', tief: '#54151c', weiss: '#a9ab9d' }
    : { rot: '#b3303a', tief: '#80212a', weiss: '#e6dcc0' };
  return (
    <Teil {...ort}>
      <path d="M-450 -8L470 -10L500 14L-430 18Z" fill="#0b120e" />
      <path d="M-430 -70L440 -74L444 -44L-428 -42Z" fill="#2a3035" {...strich} />
      {/* Tank */}
      <path
        d="M-420 -96C-444 -160 -440 -270 -414 -316C-300 -330 0 -332 150 -318C168 -260 168 -160 152 -92Z"
        fill={f.rot}
        {...strich}
      />
      <path
        d="M-420 -96C-430 -130 -434 -160 -434 -190C-250 -172 0 -172 162 -188C162 -150 158 -116 152 -92Z"
        fill={f.tief}
      />
      <path
        d="M-424 -240Q-140 -252 160 -242L161 -214Q-140 -224 -432 -212Z"
        fill={f.weiss}
        {...duenn}
      />
      <path d="M-290 -322L-286 -94M20 -326L22 -92" {...linie} strokeWidth={5} />
      <text x={-134} y={-136} textAnchor="middle" fontFamily="Alata" fontSize={52} fill={f.weiss}>
        Feuerwehr Steiningen
      </text>
      {/* Domdeckel und Leiter */}
      <path d="M-170 -326L-166 -352L-90 -353L-86 -327Z" fill="#8d9698" {...strich} />
      <path d="M-400 -334L130 -340L131 -354L-400 -348Z" fill="#c79a45" {...duenn} />
      {[-360, -300, -240, 0, 60].map((a) => (
        <path key={a} d={`M${a} -335L${a + 1} -350`} {...linie} strokeWidth={5} />
      ))}
      {/* Heck: Pumpenstand mit Anschluss */}
      <path d="M-446 -210L-396 -214L-392 -96L-442 -92Z" fill="#8d9698" {...strich} />
      <circle cx={-420} cy={-176} r={15} fill={f.weiss} {...duenn} />
      <path d="M-420 -176L-412 -186" {...linie} strokeWidth={4} />
      <path d="M-470 -140L-430 -142L-430 -112L-470 -110Z" fill="#E9B628" {...strich} />
      {/* Führerhaus */}
      <path
        d="M176 -84L172 -330L200 -352L356 -346L416 -210L440 -190L446 -80Z"
        fill={f.rot}
        {...strich}
      />
      <path d="M178 -150L442 -150L446 -80L176 -84Z" fill={f.tief} />
      <path
        d="M206 -326L204 -214L292 -212L290 -328ZM312 -326L314 -212L396 -210L350 -324Z"
        fill="#26424a"
        {...strich}
      />
      <path d="M220 -310L218 -262M328 -310L332 -268" {...linie} stroke="#6d949a" strokeWidth={6} />
      <path d="M302 -330L304 -88M214 -186L238 -187" {...linie} strokeWidth={4} />
      <path d="M414 -150L446 -152L448 -122L416 -120Z" fill="#f3d782" {...strich} />
      <path d="M232 -352L236 -384L300 -385L304 -350Z" fill="#2f5fa8" {...strich} />
      <path d="M246 -378L249 -358" {...linie} stroke="#8fb5e6" strokeWidth={6} />
      {[-330, -230, 310].map((a) => (
        <g key={a} transform={`translate(${a} -46)`}>
          <circle r={54} fill="#14181a" {...strich} />
          <circle r={27} fill={f.weiss} {...strich} />
          <circle r={10} fill="#3a4247" {...duenn} />
          <path d="M-46 -8Q-40 -38 -10 -47" {...linie} stroke="#3a4247" strokeWidth={5} />
        </g>
      ))}
    </Teil>
  );
};
/** Feuerwehrschlauch entlang d mit Kupplung am Ende */
export const Schlauch = ({ d, ende, dreh = 0, b = 24 }) => (
  <Flaeche>
    <path d={d} {...linie} strokeWidth={b + 8} />
    <path d={d} {...linie} stroke="#cfc4a2" strokeWidth={b} />
    <path d={d} {...linie} stroke="#a5472f" strokeWidth={4} />
    {ende && (
      <g transform={`translate(${ende[0]} ${ende[1]}) rotate(${dreh})`}>
        <path d="M-10 -20L30 -22L32 22L-10 20Z" fill="#aab2b2" {...strich} />
        <path d="M30 -16L48 -16L48 16L30 16Z" fill="#E9B628" {...strich} />
        <path d="M2 -20L2 20M16 -21L16 21" {...linie} strokeWidth={3} />
      </g>
    )}
  </Flaeche>
);

/** Notizblock, eine Hand schreibt mit. zeilen: Text, der schon dasteht */
export const Block = ({ zeilen, groesse = 46, ...ort }) => (
  <Teil {...ort}>
    <path d="M-250 -190L246 -200L256 206L-240 214Z" fill="#0b1113" transform="translate(14 16)" />
    <path d="M-250 -190L246 -200L256 206L-240 214Z" fill="#e6dcc0" {...strich} />
    {[-90, -20, 50, 120, 180].map((b) => (
      <path key={b} d={`M-226 ${b}L234 ${b - 8}`} {...linie} stroke="#b9ad8a" strokeWidth={3} />
    ))}
    {Array.from({ length: 12 }, (_, i) => (
      <path
        key={i}
        d={`M${-222 + i * 40} -176C${-232 + i * 40} -212 ${-208 + i * 40} -222 ${-210 + i * 40} -186`}
        {...linie}
        strokeWidth={5}
      />
    ))}
    <g fontFamily="Alata" fill="#002808">
      {zeilen.map((z, i) => (
        <text
          key={z}
          x={-214}
          y={-102 + i * 70}
          fontSize={groesse}
          transform={`rotate(-1 0 ${-102 + i * 70})`}
        >
          {z}
        </text>
      ))}
    </g>
  </Teil>
);

/** Ordentlicher Halbschuh auf dem dritten Pedal, Hosenbein hochgekrempelt. Nullpunkt: Ferse */
/** lang: Das Hosenbein reicht weit nach oben aus dem Bild */
export const Halbschuh = ({ lang, ...ort }) => (
  <Teil {...ort}>
    {lang && <path d="M-120 -1200L60 -1200L96 -400L-60 -400Z" fill="#39424c" {...strich} />}
    <path d="M-34 -330L74 -334L70 -196L-28 -190Z" fill="#c99a78" {...strich} />
    <path d="M44 -330L74 -334L70 -196L44 -194Z" fill="#a97a5a" />
    <path d="M-60 -420L96 -426L92 -318L-52 -312Z" fill="#39424c" {...strich} />
    <path d="M-60 -346L94 -352L92 -312L-54 -306Z" fill="#525d69" {...strich} />
    <path d="M-36 -214L76 -220L80 -96L-34 -92Z" fill="#6a2a3a" {...strich} />
    <path
      d="M-34 -190L76 -194M-33 -166L77 -170M-32 -142L78 -146"
      {...linie}
      stroke="#8d4456"
      strokeWidth={6}
    />
    <path
      d="M-44 -122C-30 -132 -10 -128 4 -112C40 -124 70 -120 92 -104C140 -84 210 -80 238 -50C248 -34 246 -18 236 -12L-44 -8C-56 -40 -54 -90 -44 -122Z"
      fill="#5a3422"
      {...strich}
    />
    <path d="M236 -12L-44 -8L-48 -34C40 -28 160 -26 244 -36Z" fill="#3d2114" />
    <path d="M-46 -8L238 -12L240 6L70 8L64 18L-48 18Z" fill="#1c1512" {...strich} />
    <path
      d="M150 -78Q166 -56 158 -30M60 -102L86 -66M80 -106L106 -70M100 -100L122 -72"
      {...linie}
      strokeWidth={4}
    />
    <path d="M58 -92L104 -104M68 -78L116 -90" {...linie} stroke="#d9c08a" strokeWidth={6} />
    <path d="M176 -62Q206 -56 222 -44" {...linie} stroke="#a5714a" strokeWidth={8} />
  </Teil>
);

/** Lautschrift, handgeschrieben groß */
export const Laut = ({ text, x, y, groesse = 100, dreh = -6, farbe = '#E9B628' }) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      translate: '-50% -50%',
      rotate: `${dreh}deg`,
      fontFamily: 'Alata',
      fontSize: groesse,
      lineHeight: 1,
      color: farbe,
      whiteSpace: 'nowrap',
      WebkitTextStroke: `${groesse * 0.14}px #0b1113`,
      paintOrder: 'stroke fill',
    }}
  >
    {text}
  </div>
);
/** Ersatznebel: deckende, runde Schwaden in zwei Tönen */
export const Nebel = ({ y = 900, von = 0, bis = 1920, hell = '#5b6a66', tief = '#43504c' }) => {
  const b = (bis - von) / 14;
  const reihe = (name, dy, g) =>
    `M${von} ${y + dy}${Array.from({ length: 14 }, (_, i) => {
      const h = b * (0.42 + 0.24 * random(`${name}${i}`)) * g;
      return `c${-b * 0.12} ${-h * 1.5} ${b * 1.12} ${-h * 1.5} ${b} 0`;
    }).join('')}c60 40 20 80 -60 84L${von + 60} ${y + dy + 84}c-80 -4 -120 -44 -60 -84Z`;
  return (
    <Flaeche>
      <path d={reihe('hinten', -26, 1.2)} fill={tief} {...strich} />
      <path d={reihe('vorn', 10, 0.9)} fill={hell} {...strich} />
    </Flaeche>
  );
};

/** Strickzeug mit Nadeln; hängt an den Händen, Nullpunkt zwischen den Nadeln */
export const Strickzeug = (ort) => (
  <Teil {...ort}>
    <path d="M-40 6L-46 92C-20 104 24 102 46 90L38 4Z" fill="#8300E9" {...strich} />
    <path d="M-42 34L40 32M-44 62L43 60" {...linie} stroke="#E9B628" strokeWidth={8} />
    <path d="M-74 -34L46 14M74 -36L-46 16" {...linie} strokeWidth={11} />
    <path d="M-74 -34L46 14M74 -36L-46 16" {...linie} stroke="#d9d4c0" strokeWidth={5} />
  </Teil>
);
export const Akkuschrauber = (ort) => (
  <Teil {...ort}>
    <path d="M-34 -26L40 -30L44 6L-32 10Z" fill="#2f6f63" {...strich} />
    <path d="M40 -22L62 -18L62 -4L42 0Z" fill="#23292e" {...strich} />
    <path d="M62 -13L92 -12L92 -8L62 -8Z" fill="#c9cfcd" {...duenn} />
    <path d="M-24 8L6 6L-2 58L-32 56Z" fill="#23292e" {...strich} />
    <path d="M-42 54L10 56L8 82L-44 80Z" fill="#E9B628" {...strich} />
  </Teil>
);
/** Eine große Schraube, Kopf links */
export const Schraube = (ort) => (
  <Teil {...ort}>
    <path d="M-20 -44C-44 -36 -44 36 -20 44L4 40L6 -40Z" fill="#aeaeae" {...strich} />
    <path d="M-34 -4L-10 -6L-10 6L-34 8Z" fill="#282828" {...duenn} />
    <path d="M4 -18L130 -16L160 0L130 16L4 18Z" fill="#939393" {...strich} />
    <path
      d="M24 -20L34 19M46 -20L56 19M68 -20L78 18M90 -19L100 17M112 -18L122 17"
      {...linie}
      strokeWidth={5}
    />
  </Teil>
);
/** Aufgerollte Hülle, von der Seite wie ein Schlafsack; schuh: ein Stiefel schaut heraus */
export const Rolle = ({ schuh, ...ort }) => (
  <Teil {...ort}>
    <path d="M-130 -4L140 -8L160 10L-120 14Z" fill="#0a0a0a" />
    <path
      d="M-120 -96C-60 -108 80 -108 124 -98C140 -70 140 -30 122 0C60 8 -70 8 -120 0Z"
      fill="#121212"
      {...strich}
    />
    <path
      d="M-120 -96C-160 -92 -160 -4 -120 0C-84 -4 -84 -92 -120 -96Z"
      fill="#f3f3f3"
      {...strich}
    />
    <path
      d="M-120 -78C-144 -72 -142 -20 -120 -18C-102 -22 -102 -66 -118 -64C-130 -60 -130 -36 -120 -34"
      {...linie}
    />
    <path
      d="M-30 -104C-20 -70 -20 -30 -32 4M50 -106C60 -70 60 -30 50 4"
      {...linie}
      stroke="#f3f3f3"
      strokeWidth={9}
    />
    {schuh && (
      <path
        d="M112 -92L176 -100L180 -70C204 -62 202 -46 188 -44L118 -50Z"
        fill="#000"
        {...strich}
        stroke="#626262"
      />
    )}
  </Teil>
);

/**
 * Tourshirt von Megair, Nullpunkt in der Mitte des Halsausschnitts, b breit und h lang. Auf dem Rücken steht statt der Orte
 * immer dasselbe: spalten mal zeilen „Ortsname einsetzen“.
 */
export const Tourshirt = ({ b = 420, h = 520, spalten = 2, zeilen = 20, schrift = 17, ...ort }) => {
  const r = b / 2;
  const a = h * 0.17;
  const oben = a + schrift;
  const schritt = (h - oben - schrift * 0.6) / zeilen;
  return (
    <Teil {...ort}>
      <path
        d={`M${-r * 0.36} -6Q0 ${a * 0.7} ${r * 0.36} -6L${r} ${a * 0.3}L${r * 1.52} ${h * 0.34}L${r * 1.2} ${h * 0.47}L${r * 0.98} ${h * 0.33}L${r * 1.02} ${h}Q0 ${h * 1.04} ${-r * 1.03} ${h * 0.99}L${-r * 0.98} ${h * 0.33}L${-r * 1.22} ${h * 0.48}L${-r * 1.5} ${h * 0.33}L${-r} ${a * 0.28}Z`}
        fill="#121212"
        {...strich}
      />
      <path
        d={`M${-r * 0.36} -6Q0 ${a * 0.7} ${r * 0.36} -6M${-r * 1.42} ${h * 0.36}L${-r * 1.2} ${h * 0.44}M${r * 1.43} ${h * 0.37}L${r * 1.19} ${h * 0.43}`}
        {...linie}
        stroke="#4a4a4a"
        strokeWidth={5}
      />
      {Array.from({ length: spalten * zeilen }, (_, i) => (
        <text
          key={i}
          x={((i % spalten) - (spalten - 1) / 2) * ((b * 0.94) / spalten)}
          y={oben + schritt * (Math.floor(i / spalten) + 0.75)}
          textAnchor="middle"
          fontFamily="Alata"
          fontSize={schrift}
          fill="#f3f3f3"
        >
          Ortsname einsetzen
        </text>
      ))}
    </Teil>
  );
};
