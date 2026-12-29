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

/**
 * Blick quer durch den Saal: links das Publikum, rechts die Bühne von der Seite. Alles läuft auf den Fluchtpunkt
 * (600, 381) zu, die Bühne reicht bis zu ihrer Rückwand am rechten Rand. Bühnenboden bei y 610 (hinten) bis 780 (vorn);
 * wer dort steht, ist im Maßstab (y - 381) / 371 so groß wie bei y 752.
 */
export const Seitblick = ({ kante = 1130 }) => {
  const flucht = ([x, y], k = 0.55) => [600 + (x - 600) * k, 381 + (y - 381) * k].map(Math.round);
  const [ho, hu] = [flucht([kante, 780]), flucht([kante, 870])];
  const wand = flucht([2400, 780]);
  const wandVorn = [1960, 381 + ((780 - 381) / 1800) * 1360];
  const tiefe = (x, k) => flucht([x, 780], k);
  return (
    <Flaeche>
      <Wand bis={650} />
      <Fenster x={130} y={210} />
      <Fenster x={560} y={210} />
      <Wimpel von={[-20, 130]} nach={[ho[0] + 20, 150]} zahl={10} />
      <Dielen oben={650} flucht={600} />
      {/* Seitenbühne gegenüber */}
      <path d={`M${ho[0]} 0L1920 0L1920 700L${ho[0]} 700Z`} fill="#24121d" />
      {[1130, 1300, 1470].map((x) => (
        <g key={x}>
          <path
            d={`M${x} 0L${x + 92} 0Q${x + 84} 330 ${x + 90} ${ho[1] + 4}L${x + 2} ${ho[1] + 4}Q${x + 10} 330 ${x} 0Z`}
            fill="#3a1620"
            {...strich}
          />
          <path
            d={`M${x + 32} 0Q${x + 40} 330 ${x + 32} ${ho[1]}M${x + 62} 0Q${x + 56} 330 ${x + 62} ${ho[1]}`}
            fill="none"
            stroke="#220c13"
            strokeWidth={9}
          />
        </g>
      ))}
      {/* Rückwand der Bühne mit Nachthimmel, Mond und Tannen, stark verkürzt */}
      <path d={`M${wand[0]} 0L1960 0L${wandVorn}L${wand}Z`} fill="#2b1534" {...strich} />
      <ellipse cx={1745} cy={300} rx={48} ry={92} fill="#d8cc9c" opacity={0.9} />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const x = wand[0] + 26 + i * 54 + i * i * 4;
        const u = wand[1] + ((x - wand[0]) / (1960 - wand[0])) * (wandVorn[1] - wand[1]);
        const h = 130 + i * 24;
        const b = 22 + i * 4;
        return (
          <path
            key={i}
            d={`M${x} ${u - h}L${x + b * 0.6} ${u - h * 0.6}L${x + b * 0.35} ${u - h * 0.62}L${x + b} ${u - h * 0.25}L${x + b * 0.5} ${u - h * 0.28}L${x + b * 1.2} ${u}L${x - b * 1.2} ${u}L${x - b * 0.5} ${u - h * 0.28}L${x - b} ${u - h * 0.25}L${x - b * 0.35} ${u - h * 0.62}L${x - b * 0.6} ${u - h * 0.6}Z`}
            fill="#143529"
            {...strich}
            strokeWidth={3}
          />
        );
      })}
      {/* Scheinwerferbänder */}
      {[
        [1240, '#8300E9'],
        [1420, '#E9B628'],
        [1610, '#E42441'],
      ].map(([x, f]) => (
        <path
          key={x}
          d={`M${x - 12} 0L${x + 12} 0L${x + 170} 740L${x - 170} 740Z`}
          fill={f}
          opacity={0.13}
        />
      ))}
      {/* Bühnenboden bis zur Rückwand, Dielen quer zur Blickrichtung des Publikums */}
      <path d={`M${ho}L${wand}L${wandVorn}L1960 780L${kante} 780Z`} fill="#4b3320" {...strich} />
      {[1310, 1490, 1670, 1850, 2030, 2210].map((x) => (
        <path key={x} d={`M${x} 780L${tiefe(x, 0.55)}`} {...strich} strokeWidth={3} />
      ))}
      {[
        [1200, 0.7, 60],
        [1420, 0.82, 80],
        [1600, 0.66, 70],
        [1800, 0.9, 60],
      ].map(([x, k, b]) => (
        <path key={x} d={`M${tiefe(x, k)}l${b} 0`} {...strich} strokeWidth={3} />
      ))}
      {/* Vorderkante zum Saal (schräg weg) und Seitenwange */}
      <path d={`M${kante} 780L${ho}L${hu}L${kante} 870Z`} fill="#2b1d13" {...strich} />
      <path d={`M${kante} 780L1960 780L1960 870L${kante} 870Z`} fill="#38261a" {...strich} />
      {[180, 360, 540, 720].map((x) => (
        <path key={x} d={`M${kante + x} 782L${kante + x + 2} 868`} {...strich} strokeWidth={3} />
      ))}
      <path d={`M${kante} 780L1960 780`} stroke="#7a5a38" strokeWidth={4} />
      <path
        d={`M${hu}L${kante} 870L1960 870L1960 900L${kante - 10} 892L${hu[0] - 26} 652Z`}
        fill={L}
        opacity={0.4}
      />
      {/* Hauptvorhang, zur Wand gerafft */}
      <path
        d={`M${ho[0] - 6} 0L${ho[0] + 150} 0Q${ho[0] + 132} 320 ${ho[0] + 138} ${ho[1] + 12}Q${ho[0] + 70} ${ho[1] + 26} ${ho[0] + 8} ${ho[1] + 12}Q${ho[0] + 18} 320 ${ho[0] - 6} 0Z`}
        fill="#6d1f2b"
        {...strich}
      />
      {[34, 70, 106].map((x) => (
        <path
          key={x}
          d={`M${ho[0] + x} 0Q${ho[0] + x + 12} 320 ${ho[0] + x} ${ho[1] + 14}`}
          fill="none"
          stroke="#3c1019"
          strokeWidth={12}
        />
      ))}
    </Flaeche>
  );
};

/** Hinter dem Vorhang: Rückseite des Stoffs, ein Spalt zum hellen Saal bei x = spalt, Seilzug und Kisten. Boden ab y 700. */
export const Hinterbuehne = ({ spalt = 1000, breite = 34 }) => {
  const falten = Array.from({ length: 25 }, (_, i) => i * 80);
  return (
    <Flaeche>
      <path d="M0 0L1920 0L1920 720L0 720Z" fill="#4a1722" />
      {falten.map((x, i) => (
        <g key={x}>
          <path
            d={`M${x} 0Q${x + 16} 350 ${x + (i % 2 ? 6 : -4)} 706L${x + 34} 712Q${x + 48} 350 ${x + 36} 0Z`}
            fill="#320e17"
          />
          <path
            d={`M${x} 0Q${x + 16} 350 ${x + (i % 2 ? 6 : -4)} 706`}
            fill="none"
            {...strich}
            strokeWidth={i % 3 ? 2.5 : 4}
          />
        </g>
      ))}
      <path d="M0 96L1920 88M0 112L1920 104" stroke="#250a11" strokeWidth={5} />
      <Dielen oben={700} farbe="#2c2018" />
      {/* Licht aus dem Saal: unter dem Saum und durch den Spalt */}
      <path d="M0 694L1920 694L1920 708L0 708Z" fill="#E9B628" opacity={0.55} />
      <path d="M0 704L1920 704L1920 764L0 764Z" fill="#E9B628" opacity={0.08} />
      <path
        d={`M${spalt - 6} 0L${spalt + 6} 0Q${spalt + breite * 0.6} 380 ${spalt + breite} 706L${spalt - breite} 706Q${spalt - breite * 0.6} 380 ${spalt - 6} 0Z`}
        fill="#f3d683"
        {...strich}
      />
      <path
        d={`M${spalt - breite} 706L${spalt + breite} 706L${spalt + breite * 7} 1080L${spalt - breite * 7} 1080Z`}
        fill="#FFE9A8"
        opacity={0.17}
      />
      {/* Seilzug mit Sandsack */}
      {[1748, 1782].map((x) => (
        <g key={x}>
          <path d={`M${x} 0L${x} ${x === 1748 ? 420 : 640}`} stroke={L} strokeWidth={12} />
          <path
            d={`M${x} 0L${x} ${x === 1748 ? 420 : 640}`}
            stroke="#a5834e"
            strokeWidth={6}
            strokeDasharray="9 4"
          />
        </g>
      ))}
      <path
        d="M1734 416Q1748 404 1762 416Q1800 470 1788 520Q1748 540 1708 520Q1698 470 1734 416Z"
        fill="#7d6a48"
        {...strich}
      />
      <path d="M1764 430Q1794 476 1784 520Q1770 528 1758 530Q1778 470 1764 430Z" fill="#574930" />
      {/* Kisten am linken Rand */}
      {[
        [60, 610, 250, 180],
        [96, 480, 170, 130],
      ].map(([x, y, b, h]) => (
        <g key={x}>
          <path
            d={`M${x} ${y}L${x + b} ${y + 3}L${x + b - 3} ${y + h}L${x + 2} ${y + h}Z`}
            fill="#5d432a"
            {...strich}
          />
          <path
            d={`M${x + 4} ${y + h * 0.33}L${x + b - 4} ${y + h * 0.33}M${x + 4} ${y + h * 0.66}L${x + b - 4} ${y + h * 0.66}M${x + 22} ${y + 3}L${x + 22} ${y + h}M${x + b - 24} ${y + 3}L${x + b - 24} ${y + h}`}
            {...strich}
            strokeWidth={3}
          />
        </g>
      ))}
    </Flaeche>
  );
};
