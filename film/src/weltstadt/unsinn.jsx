import { random } from 'remotion';
import { Teil } from '../musikwettbewerb/requisiten.jsx';
import { L, duenn, strich, ton } from './strich.js';

/* Fabelwesen am Steuer und übertriebene Dinge im Hintergrund der Geschichte „Weltstadt“ */

const z = (n) => random(`unsinn-${n}`);
const dunkler = (f, a = 0.3) => ton(f, L, a);
const heller = (f, a = 0.25) => ton(f, '#fff3d6', a);

/** Zotteliger Umriss: Ellipse mit ungleichen Fellspitzen */
const zotteln = (cx, cy, rx, ry, spitzen, n) =>
  `M${Array.from({ length: spitzen }, (_, i) => {
    const punkt = (w, r) =>
      `${(cx + Math.cos(w) * (rx + r)).toFixed(1)} ${(cy + Math.sin(w) * (ry + r)).toFixed(1)}`;
    const w = (i / spitzen) * Math.PI * 2;
    const b = (Math.PI * 2) / spitzen;
    return `${i ? 'L' : ''}${punkt(w, 0)}Q${punkt(w + b * 0.55, 1)} ${punkt(w + b * (0.7 + 0.3 * z(`${n}w${i}`)), 7 + 8 * z(`${n}r${i}`))}`;
  }).join('')}Z`;
/** Kurze Fellstriche in einer Ellipse */
const Fell = ({ cx, cy, rx, ry, farbe, anzahl, n }) =>
  Array.from({ length: anzahl }, (_, i) => {
    const [w, r] = [z(`${n}a${i}`) * Math.PI * 2, Math.sqrt(z(`${n}b${i}`)) * 0.92];
    const [x, y] = [cx + Math.cos(w) * r * rx, cy + Math.sin(w) * r * ry];
    return (
      <path
        key={i}
        d={`M${x} ${y}q${-3 + 6 * z(`${n}c${i}`)} 6 ${-4 + 8 * z(`${n}d${i}`)} ${10 + 7 * z(`${n}e${i}`)}`}
        fill="none"
        stroke={farbe}
        strokeWidth={3}
        strokeLinecap="round"
      />
    );
  });
const Auge = ({ x, y, r, blick = [0, 0], lid = 0.3, farbe }) => (
  <g transform={`translate(${x} ${y})`}>
    <path
      d={`M${-r} 1Q${-r} ${-r} 1 ${-r}Q${r} ${-r} ${r} 0Q${r} ${r} -1 ${r}Q${-r} ${r} ${-r} 1Z`}
      fill="#f4ecd2"
      {...duenn}
    />
    <path
      d={`M${blick[0] * r * 0.4} ${blick[1] * r * 0.4 + r * 0.15}h0.1`}
      stroke="#E9B628"
      strokeWidth={r * 1.05}
      strokeLinecap="round"
    />
    <path
      d={`M${blick[0] * r * 0.45} ${blick[1] * r * 0.45 + r * 0.15}h0.1`}
      stroke={L}
      strokeWidth={r * 0.55}
      strokeLinecap="round"
    />
    <path
      d={`M${-r - 1} 0Q${-r} ${-r - 1} 0 ${-r - 1}Q${r} ${-r - 1} ${r + 1} 0Q0 ${-r * (1 - lid * 2.2)} ${-r - 1} 0Z`}
      fill={farbe}
      {...duenn}
    />
  </g>
);
const WESTE = '#1f3a2a';
const Pranke = ({ x, y, farbe, dreh = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${dreh})`}>
    <path
      d="M-15 14Q-24 0 -18 -12Q-15 -20 -9 -13Q-8 -26 0 -24Q7 -25 7 -13Q14 -21 18 -11Q23 0 14 15Q0 20 -15 14Z"
      fill={farbe}
      {...duenn}
    />
    <path
      d="M-12 -14l2 -8l4 6M-2 -22l3 -8l4 8M10 -15l5 -6l2 8"
      fill="#efe6cc"
      {...duenn}
      strokeWidth={2}
    />
  </g>
);
const Muetze = ({ y }) => (
  <g transform={`translate(0 ${y})`}>
    <path
      d="M-50 2Q-66 -26 -44 -38Q-4 -56 42 -40Q66 -28 50 0Q0 -12 -50 2Z"
      fill="#23434f"
      {...strich}
    />
    <path d="M22 -45Q58 -34 58 -20Q56 -8 50 0Q40 -4 30 -5Q40 -24 22 -45Z" fill="#162c35" />
    <path d="M-50 2Q0 -13 50 0L48 13Q0 0 -48 15Z" fill="#E9B628" {...duenn} />
    <path d="M-11 -32L11 -34L9 -14Q0 -8 -9 -13Z" fill="#E9B628" {...duenn} />
  </g>
);

/**
 * Fabelwesen am Steuer: alle gleich, nur die Fellfarbe wechselt. Steht auf 0/0, etwa 400 hoch.
 * ansicht: vorn, links oder rechts; rede: Mund offen; hand: 'steuer' oder 'hoch'
 */
export const Fahrwesen = ({ farbe, ansicht = 'vorn', rede, hand = 'steuer', ...ort }) => {
  const [d, h] = [dunkler(farbe), heller(farbe)];
  const fuss = (x) => (
    <g key={x}>
      <path d={`M${x - 20} -56L${x - 22} -14H${x + 22}L${x + 20} -56Z`} fill={d} {...strich} />
      <path
        d={`M${x - 34} 0Q${x - 38} -24 ${x - 10} -25Q${x + 24} -26 ${x + 28} 0Z`}
        fill="#3a2b22"
        {...strich}
      />
    </g>
  );
  if (ansicht === 'vorn') {
    return (
      <Teil {...ort}>
        {fuss(-36)}
        {fuss(38)}
        <path d={zotteln(0, -126, 84, 90, 34, 'kv')} fill={farbe} {...strich} />
        <path
          d="M-72 -176Q-88 -110 -74 -58Q0 -34 74 -58Q90 -110 72 -178Q0 -160 -72 -176Z"
          fill={WESTE}
          {...strich}
        />
        <path
          d="M46 -170Q58 -110 42 -47Q62 -51 74 -58Q90 -110 72 -178Z"
          fill={dunkler(WESTE, 0.4)}
        />
        <path d="M-10 -168L10 -168L16 -96L0 -78L-15 -96Z" fill="#8300E9" {...duenn} />
        <path
          d="M-40 -120h1M-42 -92h1M40 -120h1M42 -92h1"
          stroke="#E9B628"
          strokeWidth={9}
          strokeLinecap="round"
        />
        {[-1, 1].map((s) => {
          const hoch = hand === 'hoch' && s > 0;
          const weg = hoch
            ? 'M76 -166Q128 -170 124 -236'
            : `M${s * 74} -164Q${s * 122} -128 ${s * 62} -96`;
          return (
            <g key={s}>
              <path d={weg} fill="none" {...strich} strokeWidth={42} />
              <path d={weg} fill="none" stroke={farbe} strokeWidth={32} strokeLinecap="round" />
              <Pranke
                x={hoch ? 124 : s * 58}
                y={hoch ? -250 : -98}
                farbe={h}
                dreh={hoch ? 8 : s * -40}
              />
            </g>
          );
        })}
        {/* Schlappohren, Kopf */}
        {[-1, 1].map((s) => (
          <path
            key={s}
            d={`M${s * 74} -322Q${s * 126} -350 ${s * 128} -286Q${s * 130} -232 ${s * 108} -214Q${s * 86} -230 ${s * 82} -276Z`}
            fill={d}
            {...strich}
          />
        ))}
        <path d={zotteln(0, -272, 92, 78, 38, 'fv')} fill={farbe} {...strich} />
        <Fell cx={0} cy={-284} rx={84} ry={62} farbe={d} anzahl={34} n="gv" />
        <path
          d="M-62 -254Q0 -284 64 -252Q82 -214 44 -200Q0 -188 -46 -200Q-80 -216 -62 -254Z"
          fill={h}
          {...duenn}
        />
        {rede ? (
          <path
            d="M-46 -238Q0 -250 48 -237Q44 -198 2 -198Q-42 -198 -46 -238Z"
            fill="#3a1420"
            {...strich}
          />
        ) : (
          <path d="M-54 -236Q-10 -212 52 -234" fill="none" {...strich} />
        )}
        <path
          d={
            rede
              ? 'M-34 -240l4 14l8 -15M14 -243l7 16l8 -14M-18 -199l6 -13l8 13'
              : 'M-34 -228l5 -17l9 21M16 -223l7 -20l8 17M-6 -221l5 -11l6 11'
          }
          fill="#f4ecd2"
          {...duenn}
        />
        <path d="M-15 -262Q0 -274 17 -261Q14 -246 0 -246Q-13 -247 -15 -262Z" fill={d} {...duenn} />
        <Auge x={-48} y={-298} r={21} blick={[0.4, 0.3]} lid={0.35} farbe={d} />
        <Auge x={2} y={-310} r={28} blick={[0, 0.2]} lid={0.2} farbe={d} />
        <Auge x={52} y={-297} r={18} blick={[-0.5, 0.3]} lid={0.5} farbe={d} />
        <Muetze y={-342} />
      </Teil>
    );
  }
  // Seite, nach links gezeichnet
  const weg = hand === 'hoch' ? 'M-10 -164Q-78 -150 -92 -206' : 'M-10 -160Q-60 -112 -110 -146';
  return (
    <Teil {...ort}>
      <g transform={ansicht === 'rechts' ? 'scale(-1 1)' : undefined}>
        {fuss(-14)}
        {fuss(26)}
        <path d={zotteln(8, -126, 68, 88, 32, 'ks')} fill={farbe} {...strich} />
        <path
          d="M-44 -178Q-66 -110 -52 -58Q0 -38 64 -56Q84 -110 60 -180Q6 -162 -44 -178Z"
          fill={WESTE}
          {...strich}
        />
        <path
          d="M36 -172Q50 -110 34 -48Q54 -51 64 -56Q84 -110 60 -180Z"
          fill={dunkler(WESTE, 0.4)}
        />
        <path d="M-46 -172L-30 -169L-38 -92L-54 -82L-59 -104Z" fill="#8300E9" {...duenn} />
        <path d={weg} fill="none" {...strich} strokeWidth={42} />
        <path d={weg} fill="none" stroke={farbe} strokeWidth={32} strokeLinecap="round" />
        <Pranke
          x={hand === 'hoch' ? -94 : -116}
          y={hand === 'hoch' ? -220 : -150}
          farbe={h}
          dreh={hand === 'hoch' ? -8 : -76}
        />
        <path d={zotteln(6, -274, 80, 76, 36, 'fs')} fill={farbe} {...strich} />
        <Fell cx={12} cy={-280} rx={70} ry={62} farbe={d} anzahl={30} n="gs" />
        {/* Schnauze */}
        <path
          d="M-50 -268Q-112 -276 -114 -244Q-114 -200 -62 -200Q-14 -198 -14 -232Q-20 -262 -50 -268Z"
          fill={h}
          {...strich}
        />
        {rede ? (
          <path
            d="M-106 -230Q-70 -242 -36 -232Q-42 -202 -74 -201Q-104 -204 -106 -230Z"
            fill="#3a1420"
            {...strich}
          />
        ) : (
          <path d="M-110 -230Q-70 -214 -34 -232" fill="none" {...strich} />
        )}
        <path
          d={
            rede
              ? 'M-94 -235l5 14l8 -16M-60 -238l5 13l8 -11'
              : 'M-94 -224l4 -16l9 19M-62 -220l6 -17l8 14'
          }
          fill="#f4ecd2"
          {...duenn}
        />
        <path
          d="M-122 -262Q-116 -276 -100 -272Q-92 -260 -102 -252Q-118 -250 -122 -262Z"
          fill={d}
          {...duenn}
        />
        <Auge x={-58} y={-294} r={19} blick={[-0.7, 0.2]} lid={0.35} farbe={d} />
        <Auge x={-18} y={-308} r={27} blick={[-0.6, 0.2]} lid={0.2} farbe={d} />
        <path d="M40 -322Q92 -340 92 -278Q90 -222 64 -212Q44 -232 44 -276Z" fill={d} {...strich} />
        <Muetze y={-340} />
      </g>
    </Teil>
  );
};

/* ---------- Hintergrund ---------- */

/** Arm eines Kraken entlang einer Kurve; punkte: [x, y, Dicke] */
const Arm = ({ punkte, farbe, saug = 1 }) => {
  const seite = (s) =>
    punkte.map(([x, y, r], i) => {
      const [a, b] = [punkte[Math.max(0, i - 1)], punkte[Math.min(punkte.length - 1, i + 1)]];
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      return [x - ((b[1] - a[1]) / l) * r * s, y + ((b[0] - a[0]) / l) * r * s];
    });
  const kurve = (p) =>
    p
      .slice(1)
      .map(([x, y], i) => `Q${p[i]} ${(p[i][0] + x) / 2} ${(p[i][1] + y) / 2}`)
      .join('') + `L${p.at(-1)}`;
  const [l, r] = [seite(1), seite(-1).reverse()];
  const innen = seite(0.45 * saug);
  return (
    <g>
      <path d={`M${l[0]}${kurve(l)}L${r[0]}${kurve(r)}Z`} fill={farbe} {...strich} />
      {innen.slice(1, -1).map(([x, y], i) => (
        <g key={i}>
          <path
            d={`M${x} ${y}h0.1`}
            stroke={L}
            strokeWidth={punkte[i + 1][2] * 0.95}
            strokeLinecap="round"
          />
          <path
            d={`M${x} ${y}h0.1`}
            stroke="#e6b7cf"
            strokeWidth={punkte[i + 1][2] * 0.62}
            strokeLinecap="round"
          />
        </g>
      ))}
    </g>
  );
};
const Riesenbrot = (ort) => (
  <Teil {...ort}>
    <path
      d="M-86 10Q-104 -8 -78 -20Q0 -46 82 -16Q104 -4 88 12Q0 34 -86 10Z"
      fill="#c08a3e"
      {...strich}
    />
    <path
      d="M-60 8l22 -26M-24 14l24 -34M14 16l22 -34M50 12l18 -24"
      stroke="#e9c684"
      strokeWidth={8}
      strokeLinecap="round"
    />
  </Teil>
);
/** Krake, der in einem Haus wohnt: Arme aus mehreren Fenstern, Brot und Regenschirm in der Hand. 0/0: Mitte der Fassade */
export const Hauskrake = (ort) => (
  <Teil {...ort}>
    <Arm
      farbe="#7a3aa8"
      punkte={[
        [-80, 60, 24],
        [-128, 56, 22],
        [-160, 14, 19],
        [-150, -34, 16],
        [-112, -48, 13],
        [-88, -24, 9],
        [-100, -8, 4],
      ]}
    />
    <Arm
      farbe="#7a3aa8"
      saug={-1}
      punkte={[
        [84, 70, 24],
        [134, 74, 22],
        [168, 44, 19],
        [172, -2, 16],
        [148, -32, 13],
        [122, -24, 9],
        [120, -8, 4],
      ]}
    />
    <Arm
      farbe="#6b3096"
      saug={-1}
      punkte={[
        [-76, -60, 22],
        [-116, -84, 20],
        [-128, -128, 17],
        [-104, -166, 14],
        [-66, -168, 11],
        [-52, -146, 6],
      ]}
    />
    <Riesenbrot x={-92} y={-176} mass={0.82} dreh={-24} />
    {/* Kopf füllt das mittlere Fenster */}
    <path
      d="M-62 86Q-74 20 -58 -24Q-46 -84 4 -88Q56 -84 64 -22Q76 24 62 86Q0 104 -62 86Z"
      fill="#8a45bd"
      {...strich}
    />
    <path d="M30 -78Q58 -60 64 -22Q76 24 62 86Q48 92 34 94Q52 10 30 -78Z" fill="#5e2a86" />
    <path
      d="M-34 -52h1M-10 -66h1M-44 -18h1M14 -50h1"
      stroke="#a86ad4"
      strokeWidth={13}
      strokeLinecap="round"
    />
    <Auge x={-24} y={14} r={20} blick={[0.2, 0.6]} lid={0.4} farbe="#5e2a86" />
    <Auge x={26} y={12} r={23} blick={[0, 0.6]} lid={0.25} farbe="#5e2a86" />
    <path d="M-24 58Q2 44 28 57Q18 74 2 73Q-14 74 -24 58Z" fill="#3a1420" {...duenn} />
  </Teil>
);
/** Schnecke mit einem Haus als Haus; sitzt auf 0/0, kriecht nach links */
export const Hausschnecke = (ort) => (
  <Teil {...ort}>
    <path
      d="M-196 -6Q-214 -70 -186 -112Q-160 -132 -136 -104Q-120 -60 -76 -48L150 -40Q196 -30 214 0Q0 22 -196 -6Z"
      fill="#b59a5a"
      {...strich}
    />
    <path
      d="M-150 -22Q0 -8 190 -8"
      fill="none"
      stroke="#7c6637"
      strokeWidth={9}
      strokeLinecap="round"
    />
    <path
      d="M-176 -58l14 4M-172 -36l18 3M-120 -30l22 3M-30 -28l26 2M90 -28l28 2"
      stroke="#7c6637"
      strokeWidth={5}
      strokeLinecap="round"
    />
    <path
      d="M-178 -112Q-196 -150 -214 -166M-150 -118Q-146 -156 -130 -176"
      fill="none"
      {...strich}
      strokeWidth={17}
    />
    <path
      d="M-178 -112Q-196 -150 -214 -166M-150 -118Q-146 -156 -130 -176"
      fill="none"
      stroke="#b59a5a"
      strokeWidth={9}
      strokeLinecap="round"
    />
    <Auge x={-216} y={-172} r={17} blick={[-0.5, 0.2]} lid={0.4} farbe="#7c6637" />
    <Auge x={-128} y={-182} r={19} blick={[-0.5, 0.3]} lid={0.25} farbe="#7c6637" />
    <path d="M-200 -78Q-184 -68 -166 -78" fill="none" {...strich} />
    {/* Gehäuse: Fachwerkhaus in Spiralform */}
    <path
      d="M-84 -44Q-122 -176 -12 -228Q104 -258 158 -150Q186 -84 146 -38Q30 -24 -84 -44Z"
      fill="#9a4a3a"
      {...strich}
      strokeWidth={6}
    />
    <path d="M96 -226Q142 -200 158 -150Q186 -84 146 -38L104 -35Q150 -120 96 -226Z" fill="#64291f" />
    <path
      d="M118 -62Q148 -136 84 -180Q8 -206 -28 -142Q-42 -84 18 -72Q70 -72 72 -118Q62 -150 28 -142Q8 -130 22 -112"
      fill="none"
      stroke="#4a1f19"
      strokeWidth={10}
      strokeLinecap="round"
    />
    <path d="M-62 -46V-104Q-42 -122 -22 -104V-42Z" fill="#3d5a55" {...duenn} />
    <path d="M-30 -74h1" stroke="#E9B628" strokeWidth={8} strokeLinecap="round" />
    <path
      d="M92 -96L128 -98L130 -62L94 -60ZM-4 -190L30 -194L33 -160L-1 -157Z"
      fill="#d99f43"
      {...duenn}
    />
    <path d="M110 -97V-61M93 -78H129M14 -192V-158M-2 -174H32" {...duenn} />
    <path d="M44 -230L42 -278L74 -280L76 -224Z" fill="#6d4a3c" {...strich} />
    <path
      d="M58 -284Q40 -304 62 -318Q82 -330 66 -350"
      fill="none"
      stroke="#7d7886"
      strokeWidth={13}
      strokeLinecap="round"
    />
  </Teil>
);
/** Taube, so groß wie ein Dach, mit Sonnenbrille; sitzt auf 0/0 */
export const Riesentaube = (ort) => (
  <Teil {...ort}>
    <path
      d="M-22 -16L-26 6L-40 8M-24 6L-14 10M20 -16L22 6L8 9M22 6L36 9"
      fill="none"
      stroke="#c0584a"
      strokeWidth={8}
      strokeLinecap="round"
    />
    <path d="M58 -78Q130 -58 156 -22Q110 -16 48 -26Z" fill="#454f5e" {...strich} />
    <path
      d="M-72 -76Q-88 -20 -20 -10Q52 -4 82 -54Q92 -100 30 -128L-36 -138Q-62 -112 -72 -76Z"
      fill="#6f7b8c"
      {...strich}
    />
    <path d="M-14 -98Q46 -116 92 -48Q60 -30 22 -38Q-20 -52 -14 -98Z" fill="#59647a" {...strich} />
    <path
      d="M12 -76Q36 -72 58 -50M8 -60Q28 -54 42 -42M24 -88Q52 -80 74 -54"
      fill="none"
      stroke="#343c4c"
      strokeWidth={6}
      strokeLinecap="round"
    />
    <path
      d="M-68 -88Q-84 -150 -52 -178Q-14 -196 4 -158Q8 -128 30 -128Q-10 -92 -68 -88Z"
      fill="#3f7a6a"
      {...strich}
    />
    <path
      d="M-62 -98Q-30 -98 6 -122M-64 -112Q-36 -112 -6 -130"
      fill="none"
      stroke="#8a4fc0"
      strokeWidth={7}
      strokeLinecap="round"
    />
    <path d="M-68 -150L-104 -138L-70 -132Z" fill="#d8b04a" {...duenn} />
    <path
      d="M-74 -160L4 -164L4 -154L-6 -152Q-12 -136 -28 -140Q-38 -144 -40 -152L-48 -152Q-54 -140 -66 -142Q-74 -146 -74 -160Z"
      fill="#15191d"
      {...duenn}
    />
    <path
      d="M-30 -186Q-42 -206 -24 -210Q18 -218 24 -200Q26 -188 10 -178Q-12 -190 -30 -186Z"
      fill="#b8303f"
      {...strich}
    />
    <path d="M-2 -212V-222" {...strich} strokeWidth={7} />
  </Teil>
);
/** Croissant als Luftschiff mit Badewanne darunter, Mitte des Croissants 0/0 */
export const Luftcroissant = (ort) => (
  <Teil {...ort}>
    <path
      d="M-96 46L-44 140M94 48L46 140M-20 52L-20 140M24 52L22 140"
      fill="none"
      {...strich}
      strokeWidth={5}
    />
    <path
      d="M-206 74Q-214 -10 -128 -56Q0 -112 130 -54Q214 -8 204 76Q186 84 172 66Q150 26 96 44Q0 74 -96 42Q-150 26 -174 66Q-190 84 -206 74Z"
      fill="#c98a3a"
      {...strich}
      strokeWidth={6}
    />
    <path
      d="M-174 66Q-150 26 -96 42Q0 74 96 44Q150 26 172 66Q186 84 204 76Q206 52 198 32Q150 0 98 18Q0 50 -100 16Q-152 0 -200 34Q-208 54 -206 74Q-190 84 -174 66Z"
      fill="#96602a"
    />
    <path
      d="M-164 -34Q-134 -4 -140 26M-106 -66Q-72 -26 -78 38M-38 -84Q-16 -30 -24 58M38 -84Q22 -30 28 58M106 -64Q74 -26 82 40M162 -34Q136 -4 144 24"
      fill="none"
      {...strich}
    />
    <path
      d="M-130 -38l12 14M-74 -66l12 18M-4 -78l4 20M64 -68l-6 18M126 -40l-10 14"
      stroke="#edc27a"
      strokeWidth={8}
      strokeLinecap="round"
    />
    <path
      d="M-78 138Q0 130 80 137Q80 190 46 196Q0 202 -46 196Q-78 190 -78 138Z"
      fill="#d8d2bd"
      {...strich}
    />
    <path d="M44 137L80 137Q80 190 46 196Q34 198 22 198Q46 176 44 137Z" fill="#9b9786" />
    <path d="M-88 138Q0 126 90 137L88 148Q0 138 -86 149Z" fill="#efe6cc" {...duenn} />
    <path
      d="M-40 198l-10 14M42 197l10 14"
      stroke="#E9B628"
      strokeWidth={10}
      strokeLinecap="round"
    />
    <path d="M-20 132Q-22 104 0 104Q20 106 20 131Z" fill="#c78ab0" {...duenn} />
    <path d="M-10 118h1M8 118h1" stroke={L} strokeWidth={6} strokeLinecap="round" />
    <path d="M-18 106Q0 88 20 107Q2 100 -18 106Z" fill="#E42441" {...duenn} />
    <path
      d="M-54 132q8 -14 18 -4q10 -10 16 5M26 132q8 -14 16 -3q12 -8 16 4"
      fill="#f4ecd2"
      {...duenn}
    />
  </Teil>
);
/** Blume, die aus dem Laden über die Fassade wächst und nach Gebäck schnappt; Wurzel auf 0/0, 420 hoch */
export const Schnappblume = (ort) => (
  <Teil {...ort}>
    <path d="M0 0Q-40 -80 14 -150Q62 -210 8 -282" fill="none" {...strich} strokeWidth={34} />
    <path
      d="M0 0Q-40 -80 14 -150Q62 -210 8 -282"
      fill="none"
      stroke="#4c6b3a"
      strokeWidth={24}
      strokeLinecap="round"
    />
    <path
      d="M-14 -40Q-26 -80 8 -130"
      fill="none"
      stroke="#6f8a48"
      strokeWidth={6}
      strokeLinecap="round"
    />
    <path
      d="M-14 -72Q-60 -112 -104 -84Q-74 -46 -14 -72ZM36 -176Q86 -196 118 -154Q76 -130 36 -176Z"
      fill="#4c6b3a"
      {...strich}
    />
    <path
      d="M-88 -82Q-52 -84 -24 -74M106 -154Q74 -160 48 -172"
      fill="none"
      stroke="#2f4526"
      strokeWidth={5}
      strokeLinecap="round"
    />
    {Array.from({ length: 9 }, (_, i) => (
      <path
        key={i}
        transform={`translate(4 -330) rotate(${i * 40 + 8 * z(`bl${i}`)})`}
        d="M-26 -40Q-40 -92 -4 -108Q36 -96 26 -40Z"
        fill={i % 2 ? '#E42441' : '#c01f3a'}
        {...strich}
      />
    ))}
    <path d={zotteln(4, -330, 58, 54, 26, 'blume')} fill="#E9B628" {...strich} />
    <path
      d="M-46 -326Q4 -340 54 -324Q44 -284 4 -284Q-38 -286 -46 -326Z"
      fill="#3a1420"
      {...strich}
    />
    <path
      d="M-34 -329l7 14l8 -16M-6 -333l7 15l8 -15M24 -331l6 15l9 -12M-16 -287l6 -12l8 11M10 -286l7 -12l7 9"
      fill="#f4ecd2"
      {...duenn}
    />
    <Auge x={-20} y={-356} r={14} blick={[0.3, 0.6]} lid={0.4} farbe="#a8781a" />
    <Auge x={26} y={-358} r={17} blick={[0, 0.6]} lid={0.25} farbe="#a8781a" />
  </Teil>
);
