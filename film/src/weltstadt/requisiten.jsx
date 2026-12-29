import { useId } from 'react';
import { Element } from '../Element.jsx';
import { Flaeche, Ort } from '../danke-fuers-holz/helfer.jsx';
import { Teil } from '../musikwettbewerb/requisiten.jsx';

/* Fahrzeuge und Dinge der Geschichte „Weltstadt“: Linienbusse, reisende Haltestellen, Netzplan */

export const L = '#0b1113';
export const strich = {
  stroke: L,
  strokeWidth: 5,
  strokeLinejoin: 'round',
  strokeLinecap: 'round',
};
export const duenn = { ...strich, strokeWidth: 3 };

/** Farbe zu anteil mit ziel gemischt: fester Ton statt halbdurchsichtiger Fläche */
export const ton = (farbe, ziel, anteil) =>
  `#${[1, 3, 5]
    .map((i) => {
      const [a, b] = [farbe, ziel].map((f) => parseInt(f.slice(i, i + 2), 16));
      return Math.round(a + (b - a) * anteil)
        .toString(16)
        .padStart(2, '0');
    })
    .join('')}`;
const dunkler = (f, a = 0.3) => ton(f, L, a);
const heller = (f, a = 0.18) => ton(f, '#fff3d6', a);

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
/** Wer am Steuer sitzt: Haut, Haar, Jacke. Paris fährt `buerger-2` */
const STEUER = {
  Paris: ['#5fa58c', '#46302a', '#b5532c'],
  Tokio: ['#e0b48c', '#22252b', '#2c5f94'],
  'New York': ['#8a5a3c', '#c9c2ae', '#8300E9'],
  Lagos: ['#6d432c', '#17181c', '#a83a46'],
  Lima: ['#b97f5a', '#2a2020', '#2f7d6d'],
  Oslo: ['#e3bfa4', '#d9a548', '#3E7A46'],
};
/** Bus von vorn, steht auf 0/0, 440 breit und 560 hoch. blinkt: 'links', 'rechts'; licht: Scheinwerfer an */
export const BusVorn = ({ ziel = 'Paris', blinkt, licht, fahrerin = true, ...ort }) => {
  const f = BUS[ziel];
  const [d, h] = [dunkler(f), heller(f)];
  const [haut, haar, jacke] = STEUER[ziel] ?? STEUER.Lima;
  return (
    <Teil {...ort}>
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
      {/* Karosserie */}
      <path
        d="M-206 -520Q-200 -556 -160 -560Q0 -570 162 -559Q201 -555 207 -518Q222 -280 216 -44Q0 -30 -215 -43Q-221 -280 -206 -520Z"
        fill={f}
        {...strich}
      />
      <path d="M170 -557Q201 -553 207 -518Q222 -280 216 -44L172 -40Q186 -300 170 -557Z" fill={d} />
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
      {/* Scheibe */}
      <path
        d="M-188 -466Q0 -476 189 -465Q198 -350 193 -252Q0 -240 -194 -251Q-198 -350 -188 -466Z"
        fill="#27363c"
        {...strich}
      />
      {fahrerin && (
        <g>
          <path d="M34 -250Q36 -318 88 -322Q144 -318 148 -250Z" fill={jacke} {...duenn} />
          <path
            d="M66 -374Q66 -406 92 -407Q120 -405 119 -372Q116 -332 92 -331Q68 -334 66 -374Z"
            fill={haut}
            {...duenn}
          />
          <path
            d="M60 -376Q58 -424 94 -424Q129 -422 125 -374Q104 -392 60 -376Z"
            fill={haar}
            {...duenn}
          />
          <path
            d="M82 -368V-362M103 -368V-362M84 -347Q93 -342 102 -348"
            fill="none"
            {...duenn}
            strokeWidth={4}
          />
          <path d="M42 -252Q92 -298 142 -252" fill="none" stroke="#0b1113" strokeWidth={11} />
        </g>
      )}
      <path
        d="M-160 -300L-92 -440M-128 -290L-66 -420"
        stroke="#5f787e"
        strokeWidth={9}
        strokeLinecap="round"
      />
      <path d="M0 -470V-248" {...strich} />
      <path d="M-40 -252L-120 -284M44 -250L-20 -282" {...strich} strokeWidth={6} />
      {/* Front */}
      <path d="M-214 -214Q0 -200 215 -213" fill="none" stroke={h} strokeWidth={9} />
      <path d="M-82 -178L83 -179L78 -112L-79 -111Z" fill={d} {...strich} />
      <path d="M-68 -160H68M-67 -145H67M-66 -129H66" stroke={L} strokeWidth={5} />
      {[-1, 1].map((s) => (
        <g key={s}>
          <path
            d={`M${s * 112} -148Q${s * 114} -182 ${s * 148} -181Q${s * 182} -178 ${s * 181} -146Q${s * 178} -112 ${s * 146} -113Q${s * 112} -115 ${s * 112} -148Z`}
            fill={licht ? '#fff0b0' : '#d8cfa8'}
            {...strich}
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
    </Teil>
  );
};

/** Bus von der Seite, fährt nach links: vorn 0, hinten 1180, steht auf 0/0. children sitzen hinter den Fenstern,
 * gezeichnet in denselben Maßen (Boden bei -100). offen: Tür offen */
const FENSTER = [
  'M196 -494L372 -496L374 -286L197 -284Z',
  'M398 -496L574 -497L573 -287L399 -286Z',
  'M776 -497L950 -496L951 -286L778 -287Z',
  'M976 -496L1138 -493L1136 -284L977 -286Z',
];
const TUER = ['M58 -500L168 -502L170 -72L58 -74Z', 'M600 -502L750 -502L752 -72L601 -72Z'];
export const BusSeite = ({
  ziel = 'Paris',
  offen,
  x,
  y,
  mass = 1,
  dreh = 0,
  spiegeln,
  children,
}) => {
  const id = `bus${useId().replace(/\W/g, '')}`;
  const f = BUS[ziel];
  const [d, h] = [dunkler(f), heller(f)];
  const kasten =
    'M30 -520Q36 -566 86 -570Q600 -582 1120 -568Q1168 -562 1172 -520Q1182 -290 1176 -76Q600 -62 14 -76Q2 -150 12 -300Z';
  return (
    <Ort x={x} y={y} mass={mass} dreh={dreh}>
      <div style={{ transform: spiegeln ? 'scaleX(-1)' : undefined, transformOrigin: '0 0' }}>
        <Flaeche>
          <path d="M-10 4Q600 -20 1190 3Q1196 24 600 26Q-12 24 -10 4Z" fill="#11161a" />
          <path d="M40 -510H1150V-80H40Z" fill="#33454a" />
          <path d="M40 -150H1150V-80H40Z" fill="#1c2429" />
        </Flaeche>
        <div style={{ position: 'absolute', transform: spiegeln ? 'scaleX(-1)' : undefined }}>
          {children}
        </div>
        <Flaeche>
          <defs>
            <clipPath id={id}>
              <path d={kasten} />
            </clipPath>
          </defs>
          <path
            d={`${kasten}${FENSTER.join('')}${TUER.join('')}`}
            fillRule="evenodd"
            fill={f}
            {...strich}
          />
          <g clipPath={`url(#${id})`}>
            <path d="M0 -190H58V-150H0ZM170 -190H600V-150H170ZM752 -190H1190V-150H752Z" fill={h} />
            <path d="M0 -108H58V-60H0ZM170 -108H600V-60H170ZM752 -108H1190V-60H752Z" fill={d} />
          </g>
          <path
            d="M100 -554Q600 -566 1080 -554"
            fill="none"
            stroke={h}
            strokeWidth={7}
            strokeLinecap="round"
          />
          {FENSTER.map((p) => (
            <path key={p} d={p} fill="none" {...strich} strokeWidth={8} />
          ))}
          {TUER.map((p, i) => (
            <g key={p}>
              {offen ? (
                <path
                  d={
                    i
                      ? 'M600 -502L570 -490L570 -62L601 -72ZM750 -502L781 -490L781 -62L752 -72Z'
                      : 'M58 -500L30 -488L30 -62L58 -74ZM168 -502L198 -490L198 -62L170 -72Z'
                  }
                  fill="#52686c"
                  {...strich}
                />
              ) : (
                <>
                  <path d={i ? 'M675 -502V-72' : 'M113 -501V-73'} {...strich} strokeWidth={8} />
                  <path
                    d={i ? 'M600 -200H752V-72H600Z' : 'M58 -200H170V-72H58Z'}
                    fill={d}
                    {...strich}
                  />
                </>
              )}
              <path d={p} fill="none" {...strich} strokeWidth={8} />
            </g>
          ))}
          <path d="M790 -548L1010 -548L1009 -508L791 -508Z" fill="#14181b" {...duenn} />
          <g transform={spiegeln ? 'translate(1800 0) scale(-1 1)' : undefined}>
            <Schrift x={900} y={-517} fontSize={34}>
              {ziel}
            </Schrift>
          </g>
          {[330, 880].map((cx) => (
            <g key={cx}>
              <path
                d={`M${cx - 86} -74Q${cx - 80} -152 ${cx} -153Q${cx + 82} -150 ${cx + 86} -72Z`}
                fill="#14181b"
                {...strich}
              />
              <path
                d={`M${cx - 64} -62Q${cx - 62} -126 ${cx} -127Q${cx + 64} -124 ${cx + 64} -62Q${cx + 60} 1 ${cx} 2Q${cx - 62} 0 ${cx - 64} -62Z`}
                fill="#1d2024"
                {...strich}
              />
              <path
                d={`M${cx - 32} -62Q${cx - 30} -94 ${cx} -95Q${cx + 32} -92 ${cx + 32} -62Q${cx + 28} -30 ${cx} -30Q${cx - 32} -32 ${cx - 32} -62Z`}
                fill="#8b9492"
                {...duenn}
              />
              <path
                d={`M${cx - 20} -76L${cx + 20} -48M${cx + 18} -78L${cx - 18} -46`}
                stroke={L}
                strokeWidth={5}
              />
            </g>
          ))}
          <path d="M8 -168Q24 -174 40 -166L38 -128Q22 -122 8 -128Z" fill="#e6dba6" {...duenn} />
          <path d="M1160 -236L1178 -236L1178 -168L1160 -168Z" fill="#c22a35" {...duenn} />
        </Flaeche>
      </div>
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
  <path
    d="M-246 494Q-120 506 0 506T246 494L250 548Q0 560 -250 548Z"
    fill="#17615F"
    {...strich}
    strokeWidth={6}
  />
);
