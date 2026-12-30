import { random } from 'remotion';
import { Teil } from '../musikwettbewerb/requisiten.jsx';
import { L, duenn, strich, ton } from '../weltstadt/strich.js';

/* Requisiten der Geschichte „Die große Integration“: Türgriff, Briefe, Nudelsalat, Listen, Kursheft */

const zug = { fill: 'none', ...strich };
const z = (n) => random(`gi-${n}`);
const Schrift = ({ groesse = 40, farbe = '#0b1113', ...mehr }) => (
  <text fontFamily="Alata" fontSize={groesse} fill={farbe} textAnchor="middle" {...mehr} />
);

/* ---------- Tür ---------- */

/** Alter Bügelgriff, Mitte 0/0, etwa 150 hoch */
export const GriffForm = ({ lose }) => (
  <g>
    {lose && (
      <path
        d="M-10 -92l-8 -26l12 6l6 -18l10 20l14 -4l-10 22ZM-8 92l-12 22l14 -4l4 18l12 -16l16 6l-12 -26Z"
        fill="#a5713c"
        {...duenn}
      />
    )}
    <path
      d="M-20 -94Q0 -106 22 -92L18 -64Q46 -52 44 -4Q46 50 18 64L22 92Q0 104 -20 94L-18 60Q-22 50 -8 46Q18 38 18 -2Q18 -40 -8 -46Q-22 -50 -18 -62Z"
      fill="#59676a"
      {...strich}
    />
    <path d="M18 -64Q46 -52 44 -4Q46 50 18 64L20 52Q34 40 32 -4Q32 -42 16 -52Z" fill="#36444a" />
    <path d="M-10 -84L10 -82M-10 84L10 82" {...zug} strokeWidth={6} stroke="#aab3b1" />
  </g>
);
export const Griff = ({ lose, ...ort }) => (
  <Teil {...ort}>
    <GriffForm lose={lose} />
  </Teil>
);
/** Wo der Griff war: zwei ausgerissene Löcher */
export const Loecher = (ort) => (
  <Teil {...ort}>
    {[-78, 78].map((y) => (
      <g key={y} transform={`translate(0 ${y})`}>
        <path
          d="M-24 -10L-10 -24L-6 -14L10 -26L12 -12L28 -8L18 4L26 18L8 16L0 28L-10 16L-26 16L-16 4Z"
          fill="#c79a5a"
          {...duenn}
        />
        <path d="M-10 -9L4 -13L13 -2L6 11L-8 10L-13 1Z" fill="#070a0b" {...duenn} />
      </g>
    ))}
    <path d="M-20 -52Q-28 0 -20 52" {...zug} stroke="#3b2617" strokeWidth={5} />
  </Teil>
);
/** Schild an der Tür, Mitte 0/0 */
export const Tuerschild = ({ text, ...ort }) => {
  const b = text.length * 13 + 22;
  return (
    <Teil {...ort}>
      <path d={`M${-b} -34L${b - 4} -38L${b} 32L${-b + 3} 37Z`} fill="#f1e4c4" {...strich} />
      <path d={`M${-b + 2} 22L${b} 18L${b} 32L${-b + 3} 37Z`} fill="#b8a878" />
      <Schrift y={15} groesse={42} letterSpacing={2}>
        {text}
      </Schrift>
      {[-b + 13, b - 13].map((x) => (
        <circle key={x} cx={x} cy={-23} r={4.4} fill="#59676a" {...duenn} strokeWidth={2} />
      ))}
    </Teil>
  );
};
/** Der Griff im Gefrierbeutel; für die Hand: Oberkante liegt im Nullpunkt */
export const BeutelForm = (
  <g>
    <path
      d="M-92 -12Q0 -26 94 -14L98 40Q92 150 104 292Q10 312 -98 294Q-90 150 -98 40Z"
      fill="#a9cfd6"
      {...strich}
    />
    <path d="M62 -16L94 -14L98 40Q92 150 104 292L66 298Q74 150 62 -16Z" fill="#7fabb4" />
    <path d="M-94 2Q0 -10 95 1M-96 20Q0 10 96 18" {...zug} stroke="#2c5f94" strokeWidth={7} />
    <path d="M-70 60L-64 210M-78 240L-40 262" {...zug} stroke="#e2f2ea" strokeWidth={9} />
    <g transform="translate(-6 150) rotate(14) scale(1.05)">
      <GriffForm lose />
    </g>
    <path d="M-66 236L62 230L66 278L-62 284Z" fill="#f7f1df" {...duenn} />
    <Schrift y={270} groesse={30} transform="rotate(-2)">
      Beweis A
    </Schrift>
  </g>
);
export const Beutel = (ort) => <Teil {...ort}>{BeutelForm}</Teil>;

/* ---------- Papier ---------- */

const KULTUR = ['Bitte bringen Sie etwas', 'Typisches aus Ihrer', 'Kultur mit.'];
/** Einladung. zeilen: großer Text; klein: Zusatz */
export const BriefForm = ({ zeilen, klein, farbe = '#E42441' }) => (
  <g>
    <path d="M-160 -214L152 -222L164 206L-150 220Z" fill="#f1e4c4" {...strich} />
    <path d="M-160 -214L152 -222L154 -176L-158 -168Z" fill={farbe} {...duenn} />
    <path d="M118 208L164 206L162 166Z" fill="#b8a878" {...duenn} />
    <g transform="rotate(-1)">
      {zeilen.map((t, i) => (
        <Schrift key={t} y={-96 + i * 62} groesse={zeilen.length > 2 ? 46 : 54}>
          {t}
        </Schrift>
      ))}
      {klein && (
        <Schrift y={34} groesse={30}>
          {klein}
        </Schrift>
      )}
      <path d="M-120 72L122 68" stroke={L} strokeWidth={3} />
      {KULTUR.map((t, i) => (
        <Schrift key={t} y={106 + i * 34} groesse={26}>
          {t}
        </Schrift>
      ))}
    </g>
  </g>
);
export const Brief = ({ zeilen, klein, farbe, ...ort }) => (
  <Teil {...ort}>
    <BriefForm {...{ zeilen, klein, farbe }} />
  </Teil>
);
/** Rückseite des Briefs für Bilder, auf denen gelesen wird */
export const BriefRueck = (
  <g>
    <path d="M-104 -146L108 -140L102 144L-110 138Z" fill="#f1e4c4" {...strich} />
    <path d="M70 -141L108 -140L102 144L66 143Z" fill="#cdbd92" />
    <path d="M-104 -146L2 -40L108 -140" {...zug} strokeWidth={4} />
  </g>
);
/** Klemmbrett mit der Liste des Lehrers. zeilen: [Text, durchgestrichen]; ruecken: von hinten */
export const ListeForm = ({ zeilen = [], titel = 'Nicht von hier', ruecken, bruch }) => (
  <g>
    <path d="M-176 -232L172 -238L180 236L-172 242Z" fill="#7a4d28" {...strich} />
    {ruecken ? (
      <>
        <path d="M128 -236L172 -238L180 236L134 239Z" fill="#54321a" />
        <path d="M-120 -160Q-40 -172 40 -160M-130 90Q-30 80 70 94" {...zug} stroke="#54321a" />
      </>
    ) : (
      <>
        <path d="M-154 -196L152 -202L158 214L-150 220Z" fill="#f7f1df" {...duenn} />
        <Schrift y={-140} groesse={40}>
          {titel}
        </Schrift>
        <path d="M-128 -120L132 -124" stroke="#E42441" strokeWidth={6} />
        {zeilen.map(([t, weg], i) => (
          <g key={i}>
            <text x={-126} y={-66 + i * 54} fontFamily="Alata" fontSize={35} fill="#2c3a5c">
              {t}
            </text>
            {weg && (
              <path
                d={`M-130 ${-78 + i * 54}L${-112 + t.length * 15} ${-82 + i * 54}`}
                stroke="#E42441"
                strokeWidth={7}
              />
            )}
          </g>
        ))}
        {bruch && (
          <path d="M60 60l10 -9l4 14l16 -5M96 88l5 5M54 88l-6 6" {...zug} strokeWidth={5} />
        )}
      </>
    )}
    <path d="M-52 -262L50 -264L62 -206L-60 -204Z" fill="#8d9698" {...strich} />
    <circle cx={0} cy={-238} r={10} fill="#36444a" {...duenn} />
  </g>
);
export const Liste = ({ zeilen, titel, ruecken, bruch, ...ort }) => (
  <Teil {...ort}>
    <ListeForm {...{ zeilen, titel, ruecken, bruch }} />
  </Teil>
);
/** Bleistift, Spitze im Nullpunkt, zeigt nach oben rechts. bruch: Mine ab */
export const BleistiftForm = ({ bruch }) => (
  <g transform="rotate(38)">
    <path d="M-18 -46L18 -46L18 -300L-18 -300Z" fill="#E9B628" {...strich} />
    <path d="M6 -46L18 -46L18 -300L6 -300Z" fill="#a87a17" />
    <path d="M-18 -300H18V-326H-18Z" fill="#aab3b1" {...duenn} />
    <path d="M-17 -326H17V-352Q0 -362 -17 -352Z" fill="#E42441" {...duenn} />
    {bruch ? (
      <path d="M-18 -46L18 -46L9 -20L4 -27L-1 -16L-6 -25L-9 -20Z" fill="#e6c48c" {...duenn} />
    ) : (
      <>
        <path d="M-18 -46L18 -46L0 2Z" fill="#e6c48c" {...duenn} />
        <path d="M-6 -14L6 -14L0 2Z" fill={L} />
      </>
    )}
  </g>
);
export const Bleistift = ({ bruch, ...ort }) => (
  <Teil {...ort}>
    <BleistiftForm bruch={bruch} />
  </Teil>
);
export const Spaene = (ort) => (
  <Teil {...ort}>
    {Array.from({ length: 9 }, (_, i) => (
      <path
        key={i}
        d="M-14 4Q-10 -12 6 -10Q18 -6 14 6Q6 -2 -14 4Z"
        fill={i % 2 ? '#e6c48c' : '#E9B628'}
        {...duenn}
        transform={`translate(${(z(`sx${i}`) - 0.5) * 220} ${z(`sy${i}`) * 30}) rotate(${z(`sd${i}`) * 300})`}
      />
    ))}
  </Teil>
);
/** Handy mit der Liste der Kids. weg: die unterste Zeile wird gerade gelöscht */
export const InOut = ({ weg, ...ort }) => (
  <Teil {...ort}>
    <path
      d="M-168 -300Q0 -318 168 -300Q186 0 170 300Q0 316 -170 300Q-186 0 -168 -300Z"
      fill="#1d2224"
      {...strich}
    />
    <path d="M-146 -258L146 -260L148 262L-148 260Z" fill="#0f4a46" {...duenn} />
    <path d="M2 -250V250" stroke={L} strokeWidth={5} />
    <path d="M-146 -258L146 -260L146 -186L-146 -184Z" fill="#8300E9" {...duenn} />
    <Schrift x={-72} y={-206} groesse={48} farbe="#ffffff">
      In
    </Schrift>
    <Schrift x={76} y={-206} groesse={48} farbe="#ffffff">
      Out
    </Schrift>
    {[
      ['Brot', 'Tofu'],
      ['Mofa', 'Neubau'],
      ['Oma', 'Mathe'],
      ['WLAN', 'Socken in'],
      ['', 'Sandalen'],
    ].map(([a, b], i) => (
      <g key={i}>
        <Schrift x={-72} y={-128 + i * 66} groesse={36} farbe="#f1e4c4">
          {a}
        </Schrift>
        <Schrift x={76} y={-128 + i * 66 - (i === 4 ? 24 : 0)} groesse={32} farbe="#E9B628">
          {b}
        </Schrift>
      </g>
    ))}
    {weg && (
      <>
        <path d="M14 44L136 40M14 108L136 104" stroke="#E42441" strokeWidth={9} />
        <path d="M-126 172L126 170L128 232L-126 234Z" fill="#E42441" {...strich} />
        <Schrift y={216} groesse={40} farbe="#ffffff">
          Löschen?
        </Schrift>
      </>
    )}
  </Teil>
);

/** Kursheft, aufgeschlagen. haken: letzte Zeile bekommt einen Haken */
export const Heft = ({ kapitel, zeilen, haken = true, bild = 'fenster', ...ort }) => (
  <Teil {...ort}>
    <path
      d="M-330 -190Q-160 -226 0 -186Q160 -226 330 -190L340 200Q160 168 0 206Q-160 168 -340 200Z"
      fill="#8300E9"
      {...strich}
    />
    <path d="M-312 -184Q-150 -212 0 -172L0 190Q-160 156 -320 184Z" fill="#f7f1df" {...duenn} />
    <path d="M312 -184Q150 -212 0 -172L0 190Q160 156 320 184Z" fill="#f1e4c4" {...duenn} />
    <path d="M0 -172L0 190L30 182L26 -178Z" fill="#cdbd92" />
    <g transform="rotate(-2)">
      <Schrift x={-160} y={-104} groesse={38} farbe="#8300E9">
        {kapitel}
      </Schrift>
      {zeilen.map((t, i) => (
        <Schrift key={t} x={-160} y={-34 + i * 50} groesse={37}>
          {t}
        </Schrift>
      ))}
    </g>
    <g transform="translate(160 -20)">
      {bild === 'gruss' ? (
        <>
          <path
            d="M-92 40Q-88 -8 -52 -10Q-16 -8 -12 40ZM12 40Q16 -8 52 -10Q88 -8 92 40Z"
            fill="#2f6f63"
            {...duenn}
          />
          <circle cx={-52} cy={-40} r={27} fill="#e6b08f" {...duenn} />
          <circle cx={52} cy={-40} r={27} fill="#8a5a38" {...duenn} />
          <path d="M-46 -30h14M32 -30h14" stroke={L} strokeWidth={4} />
          <path d="M-14 -88L-14 -66M14 -88L14 -66" stroke="#8300E9" strokeWidth={9} />
        </>
      ) : bild === 'uhr' ? (
        <>
          <circle cx={0} cy={-62} r={46} fill="#f7f1df" {...strich} />
          <path d="M0 -62L0 -94M0 -62L1 -86" {...zug} strokeWidth={9} />
          <path d="M0 -24L0 -20M-38 -62L-34 -62M38 -62L34 -62" {...zug} strokeWidth={5} />
          <path d="M-88 38Q0 10 88 38Q0 78 -88 38Z" fill="#ffffff" {...duenn} />
          <path d="M-52 38Q0 24 52 38Q0 56 -52 38Z" fill="#d9d2bd" {...duenn} strokeWidth={3} />
        </>
      ) : (
        <>
          <path d="M-86 -92L88 -96L90 60L-86 64Z" fill="#a9cfd6" {...duenn} />
          <path d="M0 -94L4 62M-86 -14L90 -18" stroke={L} strokeWidth={6} />
          <path d="M8 -90L70 -66L72 40L10 58Z" fill="#7fabb4" {...duenn} />
        </>
      )}
      <path d="M-110 120L-66 118L-64 160L-108 162Z" fill="#f7f1df" {...duenn} />
      {haken && <path d="M-104 136L-84 154L-44 96" {...zug} stroke="#E42441" strokeWidth={12} />}
      <path d="M-40 140L92 134" stroke={L} strokeWidth={4} />
    </g>
  </Teil>
);
/** Zugeklapptes Kursheft für die Hand */
export const HeftForm = (
  <g>
    <path d="M-66 -92L62 -96L68 88L-62 94Z" fill="#8300E9" {...strich} strokeWidth={7} />
    <path d="M-66 -92L-48 -93L-44 93L-62 94Z" fill="#43087a" />
    <path d="M-32 -62L46 -65L47 -14L-30 -11Z" fill="#f7f1df" {...duenn} />
    <Schrift x={8} y={-28} groesse={26}>
      Kurs
    </Schrift>
    <circle cx={10} cy={36} r={22} fill="#E9B628" {...duenn} />
  </g>
);

/* ---------- Essen ---------- */

const NUDEL = [
  'M-17 5Q-12 -12 5 -11Q18 -9 17 4L8 5Q7 -2 1 -2Q-7 -2 -8 7Z',
  'M-18 -4L-4 -9L4 -5L16 -10L19 1L6 5L-3 2L-15 8Z',
  'M-16 8L-12 -8L-1 0L10 -10L17 6L2 7Z',
];
/** Schüssel Nudelsalat, Standfläche im Nullpunkt, etwa 180 breit */
export const Schuessel = ({ mayo = true, farbe = '#2f6f63', name = 's', frei, kuhle, ...ort }) => {
  const [hell, tief] = mayo ? ['#f3e3b0', '#d3b978'] : ['#e7a546', '#b06a24'];
  return (
    <Teil {...ort}>
      {!frei && <path d="M-92 4Q0 -8 100 5Q60 16 0 16Q-64 16 -92 4Z" fill="#0c1210" />}
      <path
        d={
          kuhle
            ? 'M-94 -70Q-90 -96 -58 -98Q-34 -84 0 -82Q40 -84 62 -100Q92 -96 96 -70Z'
            : 'M-94 -70Q-84 -108 -46 -116Q-10 -138 34 -122Q84 -112 96 -70Z'
        }
        fill={hell}
        {...strich}
      />
      <path d="M20 -124Q84 -112 96 -70L50 -70Q58 -104 20 -124Z" fill={tief} />
      {!kuhle &&
        Array.from({ length: 15 }, (_, i) => {
          const u = i / 14;
          const x = -76 + u * 152;
          const y = -80 - Math.sin(u * Math.PI) * 34 * z(`${name}${i}`) - (i % 2) * 6;
          return (
            <path
              key={i}
              d={NUDEL[i % 3]}
              fill={i % 4 === 3 ? tief : hell}
              {...duenn}
              transform={`translate(${x} ${y}) rotate(${z(`${name}d${i}`) * 180})`}
            />
          );
        })}
      {[
        [-50, -88, '#E42441'],
        [8, -112, '#5f8f3f'],
        [52, -90, '#E42441'],
      ].map(([x, y, f]) => (
        <path
          key={x}
          d={`M${x - 11} ${y - 7}L${x + 10} ${y - 9}L${x + 12} ${y + 8}L${x - 9} ${y + 9}Z`}
          fill={f}
          {...duenn}
        />
      ))}
      <path
        d="M-104 -72Q0 -58 104 -74Q100 -18 52 0Q0 8 -52 0Q-100 -18 -104 -72Z"
        fill={farbe}
        {...strich}
      />
      <path d="M56 -68L104 -74Q100 -18 52 0L22 4Q62 -22 56 -68Z" fill={ton(farbe, L, 0.4)} />
      <path
        d="M-82 -50Q-76 -28 -56 -14"
        {...zug}
        stroke={ton(farbe, '#ffffff', 0.5)}
        strokeWidth={8}
      />
    </Teil>
  );
};
/** Eine einzelne Nudel */
export const Nudel = (ort) => (
  <Teil {...ort}>
    <path d={NUDEL[0]} fill="#f3e3b0" {...duenn} transform="scale(1.6)" />
  </Teil>
);
/** Aufsteller mit Aufschrift, Standfläche im Nullpunkt */
export const Aufsteller = ({ text, ...ort }) => {
  const b = 30 + text.length * 10.5;
  return (
    <Teil {...ort}>
      <path d={`M${-b} -68L${b - 3} -72L${b + 5} 0L${-b - 5} 3Z`} fill="#f7f1df" {...strich} />
      <path d={`M${-b - 2} -14L${b + 3} -18L${b + 5} 0L${-b - 5} 3Z`} fill="#cdbd92" />
      <Schrift y={-26} groesse={38}>
        {text}
      </Schrift>
    </Teil>
  );
};
const Wolken = ({ punkte }) =>
  punkte.map(([x, y, r]) => (
    <path
      key={`${x}${y}`}
      d={`M${x - r} ${y + r * 0.4}Q${x - r * 1.3} ${y - r * 0.4} ${x - r * 0.5} ${y - r * 0.6}Q${x - r * 0.1} ${y - r * 1.4} ${x + r * 0.5} ${y - r * 0.7}Q${x + r * 1.4} ${y - r * 0.6} ${x + r} ${y + r * 0.3}Q${x + r * 0.5} ${y + r * 0.9} ${x} ${y + r * 0.6}Q${x - r * 0.6} ${y + r} ${x - r} ${y + r * 0.4}Z`}
      fill="#b9c4bd"
      {...duenn}
    />
  ));
/** Der einzige Topf. offen: Deckel daneben, etwas dreht sich um; auge: 0 schaut her, über 1 abgewandt; lid: 1 zu */
export const Topf = ({ offen, dampf = true, auge = 0, lid = 0, ...ort }) => (
  <Teil {...ort}>
    <path d="M-126 5Q0 -10 136 6Q80 20 0 20Q-84 20 -126 5Z" fill="#0c1210" />
    {dampf && (
      <Wolken
        punkte={[
          [-30, -250, 26],
          [24, -302, 32],
          [-14, -362, 22],
        ]}
      />
    )}
    {offen && (
      <>
        <path
          d="M-116 -164Q0 -196 116 -166Q60 -146 0 -144Q-60 -146 -116 -164Z"
          fill="#241a10"
          {...strich}
        />
        <path d="M-96 -164Q0 -184 96 -166Q50 -150 0 -150Q-50 -150 -96 -164Z" fill="#6f7a2c" />
        <path
          d="M-58 -160Q-44 -206 -4 -204Q42 -204 54 -162Q0 -150 -58 -160Z"
          fill="#8a5a6b"
          {...strich}
        />
        <path d="M14 -202Q42 -196 54 -162L22 -157Q34 -180 14 -202Z" fill="#5f3a49" />
        {Math.abs(auge) < 1 && (
          <g
            transform={`translate(${-16 + 52 * auge} ${-180 + 14 * auge * auge}) scale(${Math.sqrt(1 - auge * auge)} ${1 - 0.94 * lid})`}
          >
            <circle r={13} fill="#f2ead2" {...duenn} />
            <circle cx={-3} cy={1} r={5.4} fill={L} />
            <path d="M-16 -10Q-2 -20 14 -8" {...zug} strokeWidth={6} />
          </g>
        )}
      </>
    )}
    <path d="M-120 -160Q0 -130 120 -162L112 -8Q0 14 -112 -8Z" fill="#8c1f30" {...strich} />
    <path d="M66 -150L120 -162L112 -8Q90 0 62 4Z" fill="#54121d" />
    <path d="M-96 -128L-92 -40" {...zug} stroke="#d2606c" strokeWidth={10} />
    <path
      d="M-120 -130Q-160 -128 -156 -100Q-152 -78 -118 -86M120 -132Q160 -130 156 -102Q152 -80 118 -88"
      {...zug}
      strokeWidth={14}
    />
    {!offen && (
      <>
        <path
          d="M-126 -160Q-100 -206 0 -210Q100 -206 128 -162Q0 -134 -126 -160Z"
          fill="#a62b3d"
          {...strich}
        />
        <path d="M60 -200Q108 -190 128 -162L76 -150Q92 -178 60 -200Z" fill="#6b1724" />
        <path d="M-22 -210Q-20 -236 0 -236Q22 -236 22 -210Z" fill="#23282d" {...strich} />
      </>
    )}
  </Teil>
);
export const DeckelForm = (
  <g>
    <path d="M-126 10Q-100 -36 0 -40Q100 -36 128 8Q0 36 -126 10Z" fill="#a62b3d" {...strich} />
    <path d="M60 -30Q108 -20 128 8L76 20Q92 -8 60 -30Z" fill="#6b1724" />
    <path d="M-22 -40Q-20 -66 0 -66Q22 -66 22 -40Z" fill="#23282d" {...strich} />
  </g>
);
/** Brotkorb für die Hände, Mitte 0/0 */
export const KorbForm = (
  <g>
    {[
      [-60, -30, -20],
      [-10, -44, 8],
      [46, -32, 24],
    ].map(([x, y, d]) => (
      <g key={x} transform={`translate(${x} ${y}) rotate(${d})`}>
        <path d="M-34 24Q-44 -26 -22 -34Q0 -44 24 -34Q44 -24 34 24Z" fill="#c98a45" {...strich} />
        <path d="M-24 20Q-32 -16 -16 -24Q0 -32 16 -24Q30 -16 24 20Z" fill="#edd09a" />
      </g>
    ))}
    <path d="M-110 -8L112 -12L88 62Q0 74 -86 64Z" fill="#8a6236" {...strich} />
    <path d="M60 -10L112 -12L88 62L48 67Z" fill="#5a3a1c" />
    <path d="M-102 16L60 12M-94 40L52 38M-60 -6L-50 64M-10 -8L-6 68" {...zug} stroke="#5a3a1c" />
  </g>
);
export const KammForm = (
  <g>
    <path d="M-70 -14L72 -18L74 -2L-68 2Z" fill="#E9B628" {...strich} />
    {Array.from({ length: 12 }, (_, i) => (
      <path key={i} d={`M${-62 + i * 11.6} 0V24`} {...strich} stroke="#a87a17" />
    ))}
  </g>
);
/** Teller mit Bratkartoffeln, Mitte 0/0 */
export const TellerForm = ({ leer, art = 'kartoffeln' }) => (
  <g>
    <path
      d="M-104 0Q-80 -26 0 -28Q82 -26 104 0Q70 26 0 28Q-72 26 -104 0Z"
      fill="#f1e4c4"
      {...strich}
    />
    <path d="M-70 -2Q-50 -16 0 -16Q50 -16 70 -2Q44 12 0 12Q-46 12 -70 -2Z" fill="#cdbd92" />
    {!leer &&
      [
        [-40, -8],
        [-10, -20],
        [26, -12],
        [-18, 0],
        [12, 0],
        [44, -2],
      ].map(([x, y], i) => (
        <path
          key={x}
          d={`M${x - 17} ${y + 6}Q${x - 18} ${y - 13} ${x + 1} ${y - 13}Q${x + 19} ${y - 11} ${x + 16} ${y + 6}Q${x} ${y + 12} ${x - 17} ${y + 6}Z`}
          fill={art === 'kartoffeln' ? ['#e0a63a', '#c47f26', '#eebd58'][i % 3] : '#f3e3b0'}
          {...duenn}
        />
      ))}
  </g>
);
export const Teller = ({ leer, art, ...ort }) => (
  <Teil {...ort}>
    <TellerForm leer={leer} art={art} />
  </Teil>
);
export const Loeffel = (ort) => (
  <Teil {...ort}>
    <path d="M-8 -20L8 -20L12 -150L-12 -150Z" fill="#aab3b1" {...strich} />
    <path
      d="M-34 30Q-36 -20 0 -26Q36 -20 34 30Q20 66 0 66Q-20 66 -34 30Z"
      fill="#c9cfca"
      {...strich}
    />
    <path d="M10 -24Q36 -20 34 30Q20 66 4 66Q24 20 10 -24Z" fill="#7d898b" />
  </Teil>
);

/* ---------- Füße, Hände, Kleines ---------- */

/** Beine in Socken und Sandalen von vorn, Sohle im Nullpunkt */
export const Sandalen = ({ hose = '#3d4f63', schritt = [0, 0], ...ort }) => (
  <Teil {...ort}>
    {[-1, 1].map((s, i) => (
      <g key={s} transform={`translate(${s * 120} ${-schritt[i]}) scale(${s} 1)`}>
        <path d="M-84 6Q0 -14 110 8Q60 26 0 24Q-60 24 -84 6Z" fill="#0c1210" />
        <path
          d="M-52 -150L48 -150L54 -60Q88 -34 84 -4Q10 12 -62 -4Q-66 -40 -54 -62Z"
          fill="#f1e4c4"
          {...strich}
        />
        <path d="M14 -150L48 -150L54 -60Q88 -34 84 -4L44 3Q50 -40 20 -66Z" fill="#c2b184" />
        <path
          d="M-52 -128Q0 -118 50 -128M-52 -110Q0 -100 51 -110"
          {...zug}
          stroke="#E42441"
          strokeWidth={9}
        />
        <path d="M-68 -8Q10 6 92 -8L94 12Q10 26 -70 12Z" fill="#5a3a22" {...strich} />
        <path d="M-62 -40Q0 -72 80 -36L84 -12Q10 -44 -64 -14Z" fill="#8a5a32" {...strich} />
        <path d="M-58 -78Q0 -94 56 -76L58 -56Q0 -72 -58 -56Z" fill="#8a5a32" {...strich} />
        <path d="M22 -86L44 -82L44 -60L22 -64Z" fill="#E9B628" {...duenn} />
        <path d="M-74 -620L74 -620L62 -146Q0 -132 -66 -146Z" fill={hose} {...strich} />
        <path d="M34 -620L74 -620L62 -146L26 -139Z" fill={ton(hose, L, 0.4)} />
      </g>
    ))}
  </Teil>
);
/** Hosenbeine, in die Socken gesteckt */
export const Turnschuhe = ({ hose = '#4a3b6b', ...ort }) => (
  <Teil {...ort}>
    {[-1, 1].map((s) => (
      <g key={s} transform={`translate(${s * 105} 0) scale(${s} 1)`}>
        <path d="M-66 -420L66 -420L64 -148L-58 -148Z" fill={hose} {...strich} />
        <path d="M28 -420L66 -420L64 -148L28 -148Z" fill={ton(hose, L, 0.4)} />
        <path d="M-60 -166Q0 -186 66 -166L52 -56L-50 -56Z" fill="#E42441" {...strich} />
        <path
          d="M-58 -146Q0 -162 62 -146M-56 -126Q0 -142 60 -126"
          {...zug}
          stroke="#f7f1df"
          strokeWidth={8}
        />
        <path d="M-60 -64L52 -66Q92 -36 90 0L-66 2Z" fill="#f1e4c4" {...strich} />
        <path d="M-66 -14L91 -14L90 4L-66 6Z" fill="#8300E9" {...strich} />
        <path d="M-20 -58L34 -50M-14 -42L44 -36" {...zug} strokeWidth={5} />
      </g>
    ))}
  </Teil>
);
/** Alter Heizkörper, Unterkante im Nullpunkt */
export const Heizkoerper = (ort) => (
  <Teil {...ort}>
    <path d="M-190 -20H190M-190 -150H190" {...zug} strokeWidth={18} />
    {Array.from({ length: 9 }, (_, i) => (
      <g key={i} transform={`translate(${-168 + i * 42} 0)`}>
        <path
          d="M-17 -8Q-20 -90 -16 -172Q0 -184 16 -172Q20 -90 17 -8Q0 2 -17 -8Z"
          fill="#8d9698"
          {...strich}
        />
        <path d="M5 -177L16 -172Q20 -90 17 -8L6 -3Z" fill="#59676a" />
      </g>
    ))}
  </Teil>
);
/** Stehtisch oder Esstisch mit Decke bis zum Boden. b Breite, h Höhe; hub: Zipfel angehoben bei x */
export const Tafel = ({ b = 1300, h = 210, t = 60, farbe = '#e6dcc0', hub, children, ...ort }) => {
  const r = b / 2;
  const falten = Math.round(b / 95);
  return (
    <Teil {...ort}>
      <path d={`M${-r - 30} 6Q0 -14 ${r + 40} 8Q0 34 ${-r - 30} 6Z`} fill="#0c1210" />
      <path d={`M${-r} ${-h}H${r}L${r + 16} -2Q0 10 ${-r - 16} -2Z`} fill={farbe} {...strich} />
      {Array.from({ length: falten }, (_, i) => {
        const x = -r + 40 + (i * (b - 60)) / falten;
        return (
          <path
            key={i}
            d={`M${x} ${-h + 4}L${x + 22} ${-h + 4}L${x + 34} -2L${x - 4} -1Z`}
            fill={ton(farbe, L, 0.24)}
          />
        );
      })}
      <path d={`M${-r} ${-h + 34}H${r}`} stroke="#8c1f30" strokeWidth={9} />
      {hub !== undefined && (
        <g transform={`translate(${hub} 0)`}>
          <path d="M-128 4Q-116 -92 -10 -112Q104 -100 132 4Z" fill="#070a0b" {...strich} />
          <path
            d="M-128 4Q-116 -92 -10 -112Q104 -100 132 4L112 4Q92 -78 -8 -92Q-100 -76 -108 4Z"
            fill={ton(farbe, L, 0.12)}
            {...duenn}
          />
        </g>
      )}
      <path
        d={`M${-r + t} ${-h - t}H${r - t}L${r + 4} ${-h + 4}H${-r - 4}Z`}
        fill={ton(farbe, '#ffffff', 0.3)}
        {...strich}
      />
      {children}
    </Teil>
  );
};
/** Augen im Dunkeln unter der Tischdecke; paare: [x, y, mass, Farbe] */
export const Augen = ({ paare, ...ort }) => (
  <Teil {...ort}>
    {paare.map(([x, y, m, f = '#f2ead2']) => (
      <g key={x} transform={`translate(${x} ${y}) scale(${m})`}>
        {[-20, 20].map((a) => (
          <g key={a}>
            <path d={`M${a - 15} 2Q${a} -20 ${a + 15} 0Q${a} 13 ${a - 15} 2Z`} fill={f} />
            <circle cx={a + 2} cy={-1} r={5.4} fill={L} />
            <path
              d={`M${a - 18} ${a < 0 ? -15 : -5}L${a + 18} ${a < 0 ? -5 : -15}`}
              stroke="#8b8d86"
              strokeWidth={6}
            />
          </g>
        ))}
      </g>
    ))}
  </Teil>
);
/** Lange Bank. b Breite, Standfläche im Nullpunkt, Sitz bei -150 */
export const Bank = ({ b = 1500, h = 150, ...ort }) => {
  const r = b / 2;
  return (
    <Teil {...ort}>
      <path d={`M${-r} 8Q0 -14 ${r} 8Q0 30 ${-r} 8Z`} fill="#0c1210" />
      {[-r + 90, 0, r - 90].map((x) => (
        <g key={x}>
          <path
            d={`M${x - 26} ${-h + 20}L${x + 26} ${-h + 20}L${x + 40} 4L${x + 16} 4L${x} -60L${x - 16} 4L${x - 40} 4Z`}
            fill="#5a3a22"
            {...strich}
          />
        </g>
      ))}
      <path
        d={`M${-r + 14} ${-h - 24}L${r - 14} ${-h - 26}L${r} ${-h + 6}L${-r} ${-h + 8}Z`}
        fill="#a5713c"
        {...strich}
      />
      <path
        d={`M${-r} ${-h + 8}L${r} ${-h + 6}L${r - 2} ${-h + 28}L${-r + 2} ${-h + 30}Z`}
        fill="#6b4424"
        {...strich}
      />
      <path
        d={`M${-r + 80} ${-h - 10}h${b * 0.3}M${r * 0.1} ${-h - 14}h${b * 0.34}`}
        {...zug}
        stroke="#6b4424"
        strokeWidth={4}
      />
    </Teil>
  );
};
/** Stuhl von vorn für die Hand oder den Boden, Standfläche im Nullpunkt */
export const StuhlForm = ({ farbe = '#1f6f66' }) => (
  <g>
    <path
      d="M-52 -110L-56 0M52 -112L58 0M-40 -110L-40 -20M42 -112L42 -20"
      {...zug}
      strokeWidth={15}
    />
    <path
      d="M-52 -110L-56 0M52 -112L58 0M-40 -110L-40 -20M42 -112L42 -20"
      {...zug}
      strokeWidth={7}
      stroke="#8d9698"
    />
    <path d="M-48 -120L-46 -250M48 -122L48 -252" {...zug} strokeWidth={15} />
    <path d="M-48 -120L-46 -250M48 -122L48 -252" {...zug} strokeWidth={7} stroke="#8d9698" />
    <path d="M-58 -258Q0 -270 58 -260L56 -188Q0 -180 -56 -186Z" fill={farbe} {...strich} />
    <path d="M28 -264L58 -260L56 -188L28 -184Z" fill={ton(farbe, L, 0.4)} />
    <path d="M-60 -136Q0 -146 60 -138L68 -102Q0 -92 -68 -100Z" fill={farbe} {...strich} />
  </g>
);
export const Stuhl = ({ farbe, ...ort }) => (
  <Teil {...ort}>
    <StuhlForm farbe={farbe} />
  </Teil>
);
/** Bündel der Auswanderer liegt in der Bibliothek; hier Schraubendreher für den Bürgermeister */
export const SchraubenzieherForm = (
  <g>
    <path d="M-6 -20L6 -20L5 -150L9 -168L-9 -168L-5 -150Z" fill="#c9cfca" {...strich} />
    <path d="M-20 60Q-24 0 -14 -22L14 -22Q24 0 20 60Q0 72 -20 60Z" fill="#E42441" {...strich} />
    <path d="M6 -22L14 -22Q24 0 20 60Q14 66 6 67Q12 20 6 -22Z" fill="#8c1f30" />
  </g>
);
/** Geräusch als Comicwort */
export const Wort = ({ text, groesse = 90, farbe = '#E9B628', ...ort }) => (
  <Teil {...ort}>
    <text
      textAnchor="middle"
      fontFamily="Alata"
      fontSize={groesse}
      fill={farbe}
      stroke={L}
      strokeWidth={groesse / 8}
      strokeLinejoin="round"
      paintOrder="stroke"
    >
      {text}
    </text>
  </Teil>
);
/** Feuerwehrhelm von der Seite, Mitte 0/0 */
export const Helm = (ort) => (
  <Teil {...ort}>
    <path d="M-150 60Q-40 40 180 74Q120 96 0 92Q-120 90 -150 60Z" fill="#160c05" />
    <path
      d="M-126 48Q-140 -92 0 -104Q120 -100 132 40Q160 48 176 66Q60 84 -126 48Z"
      fill="#d8cf3a"
      {...strich}
    />
    <path d="M44 -98Q124 -78 132 40Q160 48 176 66L96 68Q112 -30 44 -98Z" fill="#9a8f1e" />
    <path d="M-60 -92Q-10 -140 50 -98L40 -82Q-6 -112 -48 -76Z" fill="#aaa124" {...strich} />
    <path d="M34 -46Q92 -44 120 -8L128 30Q80 6 26 8Z" fill="#8fbcc0" {...strich} />
    <path d="M-124 10Q-20 34 26 22L24 40Q-40 48 -126 30Z" fill="#aab3b1" {...duenn} />
  </Teil>
);
/** Kaffeebecher von schräg oben */
export const Tasse = (ort) => (
  <Teil {...ort}>
    <path d="M-80 50Q0 30 90 56Q40 84 -20 80Q-70 76 -80 50Z" fill="#160c05" />
    <path d="M54 -30Q112 -34 106 14Q98 52 44 42" {...zug} strokeWidth={26} />
    <path d="M54 -30Q112 -34 106 14Q98 52 44 42" {...zug} strokeWidth={14} stroke="#E42441" />
    <path d="M-66 -54Q0 -84 66 -54L56 50Q0 78 -56 50Z" fill="#E42441" {...strich} />
    <path d="M30 -66L66 -54L56 50Q40 62 22 64Z" fill="#8c1f30" />
    <path d="M-66 -54Q0 -84 66 -54Q0 -26 -66 -54Z" fill="#3b2110" {...strich} />
  </Teil>
);

/** Autoheck mit Kennzeichen, Mitte ist das Kennzeichen */
export const Heck = ({ farbe, dunkel, kennung, ...ort }) => (
  <Teil {...ort}>
    <path
      d="M-306 120L-206 120L-210 232Q-256 242 -300 232ZM206 120L306 120L300 232Q256 242 210 232Z"
      fill="#161c20"
      {...strich}
    />
    <path
      d="M-250 -330Q-236 -350 -206 -352L204 -356Q236 -354 250 -330L306 -170L-304 -166Z"
      fill={dunkel}
      {...strich}
    />
    <path d="M-218 -312L216 -316L258 -186L-256 -182Z" fill="#22323a" {...duenn} />
    <path d="M-190 -306L-96 -308L-150 -184L-246 -182Z" fill="#3a4f58" />
    <path
      d="M-330 -172Q0 -196 332 -174Q352 -90 346 84L-344 88Q-352 -84 -330 -172Z"
      fill={farbe}
      {...strich}
    />
    <path d="M-340 22Q0 8 346 18L346 84L-344 88Z" fill={dunkel} />
    <path
      d="M-332 -120L-214 -114L-222 -34L-342 -30ZM334 -122L216 -114L224 -36L344 -32Z"
      fill="#E42441"
      {...duenn}
    />
    <path
      d="M-338 -62L-219 -64L-222 -34L-342 -30ZM340 -64L221 -65L224 -36L344 -32Z"
      fill="#E9B628"
      {...duenn}
    />
    <path d="M-358 74Q0 60 360 72L354 150Q0 168 -352 152Z" fill="#36444a" {...strich} />
    <path d="M-346 118Q0 132 350 114L354 150Q0 168 -352 152Z" fill="#26323a" />
    <path d="M-172 -46L172 -50L174 38L-172 42Z" fill="#f7f1df" {...strich} />
    <path d="M-172 -46L-138 -47L-138 41L-172 42Z" fill="#2c5f94" {...duenn} />
    <text x={18} y={20} textAnchor="middle" fontFamily="Alata" fontSize={62} fill="#0b1113">
      {kennung}
    </text>
    <path d="M200 154L250 152L250 172L202 174Z" fill="#8d9698" {...duenn} />
  </Teil>
);
