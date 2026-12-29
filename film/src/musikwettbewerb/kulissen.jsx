import { Flaeche } from '../danke-fuers-holz/helfer.jsx';

/* Der Saal des Dorfgemeinschaftshauses aus zwei weiteren Blickrichtungen, für Gegenschuss und Seitenblick */

const L = '#0b1113';
const strich = { stroke: L, strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' };

const Dielen = ({ oben, flucht = 960, farbe = '#33261b' }) => (
  <g>
    <path d={`M0 ${oben}L1920 ${oben}L1920 1080L0 1080Z`} fill={farbe} />
    {Array.from({ length: 27 }, (_, i) => flucht + (i - 13) * 90).map((x, i) => (
      <path
        key={x}
        d={`M${x} ${oben}L${flucht + (x - flucht) * 2.6} 1080`}
        stroke={L}
        strokeWidth={i % 3 ? 2.5 : 4}
      />
    ))}
    {[
      [420, 760, 90],
      [760, 830, 150],
      [1180, 742, 80],
      [1400, 890, 170],
      [240, 930, 180],
      [980, 985, 210],
    ].map(([x, y, b]) => (
      <path key={x} d={`M${x} ${y}l${b} 2`} stroke={L} strokeWidth={3} />
    ))}
  </g>
);

const Wimpel = ({ von, nach, hang = 70, zahl = 11 }) => {
  const punkt = (u) => [
    von[0] + (nach[0] - von[0]) * u,
    von[1] + (nach[1] - von[1]) * u + hang * 4 * u * (1 - u),
  ];
  const farben = ['#7b2434', '#1c2428', '#4b2a6b', '#8a6d1e', '#1f4a3c'];
  return (
    <g>
      <path
        d={`M${von}Q${(von[0] + nach[0]) / 2} ${(von[1] + nach[1]) / 2 + hang * 2} ${nach}`}
        fill="none"
        stroke="#5b4326"
        strokeWidth={6}
      />
      {Array.from({ length: zahl }, (_, i) => (i + 0.5) / zahl).map((u, i) => {
        const [x, y] = punkt(u);
        return (
          <path
            key={u}
            d={`M${x - 24} ${y - 3}L${x + 24} ${y + 2}L${x + (i % 2 ? 6 : -5)} ${y + 58}Z`}
            fill={farben[i % farben.length]}
            {...strich}
            strokeWidth={3}
          />
        );
      })}
    </g>
  );
};

const Fenster = ({ x, y, b = 190, h = 260 }) => (
  <g transform={`translate(${x} ${y})`}>
    <path
      d={`M-12 -12L${b + 12} -14L${b + 10} ${h + 12}L-10 ${h + 10}Z`}
      fill="#4a3422"
      {...strich}
    />
    <path d={`M0 0L${b} 0L${b} ${h}L0 ${h}Z`} fill="#101d26" {...strich} />
    <path
      d={`M0 ${h}L0 ${h * 0.66}Q${b * 0.4} ${h * 0.56} ${b} ${h * 0.7}L${b} ${h}Z`}
      fill="#12291f"
    />
    {[
      [30, 40],
      [72, 90],
      [128, 34],
      [160, 104],
      [52, 128],
    ].map(([a, c]) => (
      <circle key={a} cx={a} cy={c} r={2.6} fill="#f2ead2" />
    ))}
    <path
      d={`M${b / 2} 0L${b / 2} ${h}M0 ${h * 0.42}L${b} ${h * 0.42}`}
      stroke={L}
      strokeWidth={13}
    />
    <path
      d={`M${b / 2} 0L${b / 2} ${h}M0 ${h * 0.42}L${b} ${h * 0.42}`}
      stroke="#4a3422"
      strokeWidth={7}
    />
  </g>
);

const Wand = ({ bis }) => (
  <g>
    <path d={`M0 0L1920 0L1920 ${bis}L0 ${bis}Z`} fill="#17352e" />
    <path d={`M0 0L1920 0L1920 150Q960 90 0 150Z`} fill="#121c22" {...strich} />
    <path
      d={`M0 ${bis - 150}L1920 ${bis - 150}L1920 ${bis}L0 ${bis}Z`}
      fill="#3a2919"
      {...strich}
    />
    {Array.from({ length: 24 }, (_, i) => 40 + i * 80).map((x) => (
      <path key={x} d={`M${x} ${bis - 146}L${x + 2} ${bis - 4}`} stroke={L} strokeWidth={3} />
    ))}
    <path
      d={`M0 ${bis - 162}L1920 ${bis - 164}L1920 ${bis - 146}L0 ${bis - 146}Z`}
      fill="#563d26"
      {...strich}
    />
    {[
      [140, 230],
      [560, 300],
      [890, 210],
      [1290, 330],
      [1730, 240],
    ].map(([x, y]) => (
      <path
        key={x}
        d={`M${x} ${y}l0 46M${x + 16} ${y + 20}l0 30`}
        stroke="#24483e"
        strokeWidth={4}
        strokeLinecap="round"
      />
    ))}
  </g>
);

/** Blick von der Bühne in den Saal: Rückwand mit Eingang, davor der Dielenboden ab y 640. */
export const Gegenblick = () => (
  <Flaeche>
    <Wand bis={640} />
    <Fenster x={250} y={190} />
    <Fenster x={1480} y={190} />
    {/* Doppeltür */}
    <path d="M790 636L786 206L1134 202L1130 636Z" fill="#4a3422" {...strich} />
    {[0, 1].map((i) => (
      <g key={i} transform={`translate(${812 + i * 152} 226)`}>
        <path d="M0 0L144 0L144 410L0 410Z" fill="#5d432a" {...strich} />
        <path d="M34 40L110 40L110 176L34 176Z" fill="#d98a2b" {...strich} />
        <path d="M72 40L72 176M34 108L110 108" {...strich} strokeWidth={7} />
        <circle cx={i ? 16 : 128} cy={312} r={8} fill="#E9B628" {...strich} strokeWidth={3} />
      </g>
    ))}
    <Wimpel von={[-20, 120]} nach={[960, 110]} />
    <Wimpel von={[960, 110]} nach={[1940, 120]} />
    <Dielen oben={640} />
    <path d="M700 640L1220 640L1700 1080L220 1080Z" fill="#E9B628" opacity={0.07} />
  </Flaeche>
);

/** Blick an der Bühnenkante entlang: links der Saal, rechts die Bühne von der Seite, Bühnenboden bei y 700 bis 760. */
export const Seitblick = ({ kante = 1130 }) => (
  <Flaeche>
    <Wand bis={650} />
    <Fenster x={130} y={210} />
    <Fenster x={560} y={210} />
    <Wimpel von={[-20, 130]} nach={[kante + 20, 150]} zahl={12} />
    <Dielen oben={650} flucht={600} />
    {/* Bühnenraum: dunkle Seitenbühne, Scheinwerferbänder, Vorhang in Falten */}
    <path d={`M${kante} 0L1920 0L1920 700L${kante} 700Z`} fill="#24121d" />
    {[
      [1370, '#8300E9'],
      [1560, '#E9B628'],
      [1740, '#E42441'],
    ].map(([x, f]) => (
      <path
        key={x}
        d={`M${x - 10} 60L${x + 10} 60L${x + 150} 730L${x - 150} 730Z`}
        fill={f}
        opacity={0.13}
      />
    ))}
    <path d={`M${kante + 40} 690L1920 690L1920 780L${kante} 780Z`} fill="#4b3320" {...strich} />
    <path
      d={`M${kante + 170} 692L${kante + 140} 778M${kante + 350} 692L${kante + 340} 778M${kante + 540} 692L${kante + 550} 778M${kante + 80} 726L1920 726`}
      {...strich}
      strokeWidth={3}
    />
    <path d={`M${kante} 780L1920 780L1920 850L${kante} 850Z`} fill="#38261a" {...strich} />
    {[150, 330, 520, 700].map((x) => (
      <path key={x} d={`M${kante + x} 782L${kante + x + 2} 848`} {...strich} strokeWidth={3} />
    ))}
    <path d={`M${kante} 850L1920 850L1920 880L${kante + 20} 872Z`} fill={L} opacity={0.45} />
    <path
      d={`M${kante + 20} 0L${kante + 170} 0Q${kante + 150} 340 ${kante + 160} 700Q${kante + 90} 716 ${kante + 34} 700Q${kante + 44} 330 ${kante + 20} 0Z`}
      fill="#6d1f2b"
      {...strich}
    />
    {[56, 92, 128].map((x) => (
      <path
        key={x}
        d={`M${kante + x} 0Q${kante + x + 12} 340 ${kante + x} 704`}
        fill="none"
        stroke="#3c1019"
        strokeWidth={12}
      />
    ))}
  </Flaeche>
);
