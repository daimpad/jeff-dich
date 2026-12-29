import { Element } from '../Element.jsx';
import { Flaeche } from '../danke-fuers-holz/helfer.jsx';

/* Das Cockpit hinter der Drei. Wer es gebaut hat, hatte vor allem Hausrat zur Hand: Klobrille als Steuer, Aquarium als Horizont. */

const L = '#0b1113';
const strich = { stroke: L, strokeWidth: 6, strokeLinejoin: 'round', strokeLinecap: 'round' };
const fein = { ...strich, strokeWidth: 4 };
const Wort = ({ x, y, g = 26, f = '#f1e8cf', dreh = 0, children }) => (
  <text
    x={x}
    y={y}
    fontFamily="Alata"
    fontSize={g}
    fill={f}
    textAnchor="middle"
    transform={`rotate(${dreh} ${x} ${y})`}
  >
    {children}
  </text>
);
const Wolke = ({ x, y, g }) => (
  <path
    d="M-130 40Q-170 36 -160 2Q-150 -26 -112 -22Q-96 -74 -42 -62Q-6 -100 44 -68Q92 -76 102 -30Q150 -34 152 8Q152 42 112 42Z"
    fill="#efe9d8"
    {...strich}
    strokeWidth={6 / g}
    transform={`translate(${x} ${y}) scale(${g})`}
  />
);
/** Rundes Instrument mit Messingring, children liegen auf dem Zifferblatt */
const Uhr = ({ x, y, r = 78, blatt = '#f1e8cf', children }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r + 13} fill="#8d681c" {...strich} />
    <path
      d={`M${-r - 6} 4A${r + 6} ${r + 6} 0 0 1 ${r * 0.5} ${-r * 0.94}`}
      fill="none"
      stroke="#E9B628"
      strokeWidth={9}
      strokeLinecap="round"
    />
    <circle r={r} fill={blatt} {...fein} />
    {children}
  </g>
);
const Zeiger = ({ w, l = 52, f = '#E42441' }) => (
  <g transform={`rotate(${w})`}>
    <path d={`M-6 10L0 ${-l}L6 10Z`} fill={f} {...fein} strokeWidth={3} />
    <circle r={9} fill={L} />
  </g>
);

/** Aquarium als künstlicher Horizont: Das Wasser bleibt waagerecht, der Goldfisch nimmt es gelassen */
const Aquarium = ({ schraeg }) => (
  <g>
    <defs>
      <clipPath id="kv-aquarium">
        <path d="M466 762Q640 750 822 760L816 950Q640 962 474 952Z" />
      </clipPath>
    </defs>
    <path d="M444 742Q640 726 844 740L838 970Q640 984 452 974Z" fill="#8d681c" {...strich} />
    <g clipPath="url(#kv-aquarium)">
      <rect x={440} y={730} width={420} height={260} fill="#cfe0d6" />
      <g transform={`rotate(${schraeg * 1.4} 644 850)`}>
        <path
          d="M340 836Q420 822 500 836T660 836T820 836T960 836V1120H340Z"
          fill="#2f7f8c"
          {...fein}
        />
        <path d="M340 890Q640 876 960 892V1120H340Z" fill="#23626d" />
        <path
          d="M560 884Q590 852 640 866Q668 874 684 890L716 868Q722 892 714 916L684 898Q650 924 604 914Q572 906 560 884Z"
          fill="#e8792b"
          {...fein}
        />
        <path d="M618 866Q634 842 660 854L652 872Z" fill="#c4581a" {...fein} strokeWidth={3} />
        <circle cx={588} cy={882} r={11} fill="#fff" stroke={L} strokeWidth={3} />
        <circle cx={586} cy={883} r={5} fill={L} />
        <path d="M562 896Q572 900 580 897" fill="none" stroke={L} strokeWidth={3} />
        <circle cx={540} cy={862} r={7} fill="#cfe0d6" stroke={L} strokeWidth={3} />
        <circle cx={528} cy={844} r={4} fill="#cfe0d6" stroke={L} strokeWidth={2.5} />
      </g>
      <path d="M452 940Q560 916 660 936T850 930V990H452Z" fill="#c7a765" {...fein} />
      <path
        d="M770 940Q752 906 774 880Q760 856 780 828M784 940Q806 912 794 886"
        fill="none"
        stroke="#3f8a4d"
        strokeWidth={9}
        strokeLinecap="round"
      />
    </g>
    <path d="M490 778L528 776L500 846L484 848Z" fill="#fff" />
    <path d="M466 762Q640 750 822 760L816 950Q640 962 474 952Z" fill="none" {...fein} />
  </g>
);

/** Telefonwählscheibe */
const Waehlscheibe = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <path
      d="M-104 -78Q-96 -100 -70 -100H72Q98 -100 104 -78L112 92Q0 108 -112 92Z"
      fill="#8a2230"
      {...strich}
    />
    <path d="M74 -96Q96 -98 102 -78L110 90L78 96Z" fill="#5e1520" />
    <circle r={76} fill="#e7dcc0" {...strich} />
    {Array.from({ length: 10 }, (_, i) => {
      const w = ((i * 30 - 50) * Math.PI) / 180;
      return (
        <circle
          key={i}
          cx={Math.cos(w) * 54}
          cy={Math.sin(w) * 54}
          r={12}
          fill="#2a1a18"
          {...fein}
          strokeWidth={3}
        />
      );
    })}
    <circle r={28} fill="#E9B628" {...fein} />
    <Wort x={0} y={8} g={22} f="#002808">
      Mama
    </Wort>
  </g>
);

const Toaster = () => (
  <g>
    <path
      d="M176 940V884Q170 862 190 860Q216 848 246 860Q264 862 258 886V940Z"
      fill="#a8672d"
      {...strich}
    />
    <path d="M188 940V888Q186 874 200 873Q216 866 238 873Q248 874 246 890V940Z" fill="#e2ad62" />
    <path
      d="M286 940V904Q280 884 300 882Q324 872 350 882Q366 884 360 906V940Z"
      fill="#a8672d"
      {...strich}
    />
    <path d="M298 940V908Q296 896 310 895Q326 888 342 895Q350 896 348 910V940Z" fill="#e2ad62" />
    <path
      d="M112 962Q114 928 150 926H392Q428 928 430 962L442 1110H100Z"
      fill="#9fb0ae"
      {...strich}
    />
    <path d="M384 926Q428 928 430 962L442 1110H396Z" fill="#5f706f" />
    <path d="M156 944H384" stroke={L} strokeWidth={12} strokeLinecap="round" />
    <path
      d="M140 966L132 1070"
      stroke="#e7efe9"
      strokeWidth={10}
      strokeLinecap="round"
      fill="none"
    />
    <path d="M408 970V1070" stroke={L} strokeWidth={9} strokeLinecap="round" />
    <path d="M386 988H434V1014H386Z" fill="#E42441" {...fein} />
    <Wort x={262} y={1030} g={38} f="#0b1113" dreh={-2}>
      TURBO
    </Wort>
  </g>
);

const Kuckucksuhr = () => (
  <g>
    <path d="M1682 812L1782 726L1882 812L1866 834V962H1698V834Z" fill="#5c3a22" {...strich} />
    <path d="M1782 726L1882 812L1866 834V962H1836V826Z" fill="#3d2514" />
    <path d="M1664 818L1782 714L1900 818L1884 836L1782 748L1680 836Z" fill="#8f5a30" {...strich} />
    <circle cx={1782} cy={894} r={50} fill="#f1e8cf" {...fein} />
    <path d="M1782 894V858M1782 894L1806 908" stroke={L} strokeWidth={7} strokeLinecap="round" />
    <path d="M1758 838V796Q1782 774 1806 796V838Z" fill="#1d120b" {...fein} />
    {/* Der Kuckuck hängt an seiner Feder weit heraus */}
    <path
      d="M1770 818l-14 14l-8 -18l-14 16l-8 -18l-14 16l-8 -16l-14 12"
      fill="none"
      stroke="#aebcb8"
      strokeWidth={6}
      strokeLinejoin="round"
    />
    <path
      d="M1694 834Q1680 862 1642 858Q1606 852 1604 818Q1606 786 1638 784Q1662 784 1670 804Q1688 808 1694 834Z"
      fill="#8300E9"
      {...strich}
    />
    <path d="M1650 826Q1674 822 1690 836Q1674 858 1648 850Z" fill="#5a0aa0" {...fein} />
    <path d="M1608 808L1566 800L1602 826Z" fill="#E9B628" {...fein} />
    <path d="M1602 828L1574 838L1612 838Z" fill="#a87c14" {...fein} />
    <circle cx={1626} cy={808} r={13} fill="#fff" {...fein} />
    <circle cx={1621} cy={810} r={5} fill={L} />
    <path
      d="M1636 784Q1630 758 1612 752M1644 784Q1646 760 1636 746"
      fill="none"
      {...strich}
      strokeWidth={5}
    />
  </g>
);

/** Klobrille als Steuer, in der Mitte die Hupe */
const Steuer = () => (
  <g transform="rotate(-9 960 1010)">
    <path d="M930 1010H990V1160H930Z" fill="#6e7d7c" {...strich} />
    <path
      fillRule="evenodd"
      d="M960 836Q1132 840 1138 984Q1140 1104 1050 1150H870Q780 1104 782 984Q788 840 960 836ZM960 894Q864 896 860 988Q858 1090 960 1096Q1062 1090 1060 988Q1056 896 960 894Z"
      fill="#f3ecd8"
      {...strich}
    />
    <path
      d="M1100 880Q1140 920 1138 984Q1140 1104 1050 1150H1012Q1100 1090 1104 984Q1104 924 1078 876Z"
      fill="#bdb498"
    />
    <path
      d="M812 960Q824 880 900 862"
      fill="none"
      stroke="#fff"
      strokeWidth={12}
      strokeLinecap="round"
    />
    <path d="M862 984L920 990M1000 990L1058 984" stroke="#6e7d7c" strokeWidth={24} />
    <path d="M862 972L916 977M1004 977L1058 972M862 997L916 1003M1004 1003L1058 997" {...fein} />
    <circle cx={960} cy={992} r={50} fill="#E42441" {...strich} />
    <path d="M976 946Q1010 962 1008 1000Q1002 1030 976 1040Q996 996 976 946Z" fill="#9c1830" />
    <Wort x={958} y={1002} g={30}>
      Hup
    </Wort>
  </g>
);

/** Pult: Ablage unter der Scheibe, vordere Kante, darunter die Geräte */
const Pult = ({ schraeg }) => (
  <Flaeche>
    <path
      d="M-20 640L150 606Q960 520 1770 606L1940 640V760Q960 636 -20 760Z"
      fill="#2c6655"
      {...strich}
    />
    <path d="M-20 640L150 606Q960 520 1770 606L1940 640V664Q960 556 -20 664Z" fill="#1c4539" />
    {/* Nähte laufen auf den Fluchtpunkt zu */}
    <path
      d="M420 612L250 722M690 590L610 700M1230 590L1310 700M1500 612L1670 722"
      stroke="#1c4539"
      strokeWidth={6}
      strokeLinecap="round"
    />
    <path d="M-20 790Q960 666 1940 790V1100H-20Z" fill="#0f3529" {...strich} />
    <path d="M-20 756Q960 632 1940 756V800Q960 676 -20 800Z" fill="#a5722f" {...strich} />
    <path d="M-20 768Q960 644 1940 768" fill="none" stroke="#d9a455" strokeWidth={8} />
    <path d="M-20 1000Q960 900 1940 1000V1100H-20Z" fill="#0a261d" />
    {/* Schläuche und Kabel */}
    <g fill="none" strokeLinecap="round">
      {[
        ['M400 850Q430 1010 560 1010T760 1120', '#e8792b'],
        ['M1180 1110Q1210 960 1290 1000T1480 990T1600 1110', '#8300E9'],
        ['M1240 1110Q1280 1030 1360 1046T1520 1040T1680 1000', '#E9B628'],
      ].map(([d, f]) => (
        <g key={d}>
          <path d={d} stroke={L} strokeWidth={26} />
          <path d={d} stroke={f} strokeWidth={15} />
        </g>
      ))}
    </g>
    <Waehlscheibe x={112} y={852} />
    <Uhr x={326} y={808} r={72}>
      {['Eifel', 'Eifel', 'Eifel', 'Eifel'].map((t, i) => (
        <Wort
          key={i}
          x={[0, 45, 0, -45][i]}
          y={[-42, 8, 58, 8][i]}
          g={21}
          f="#002808"
          dreh={[0, 90, 0, -90][i]}
        >
          {t}
        </Wort>
      ))}
      <Zeiger w={-38} l={34} />
    </Uhr>
    <Aquarium schraeg={schraeg} />
    <Toaster />
    <Uhr x={1340} y={822} r={80} blatt="#5a3320">
      {/* Kuchendiagramm: Vulkankuchen, ein Stück fehlt */}
      <path d="M0 0L0 -64A64 64 0 1 1 -55 -32Z" fill="#e2ad62" {...fein} />
      <path d="M0 0L0 -64A64 64 0 0 1 55 -32Z" fill="#c4486a" {...fein} />
      <path d="M0 0L55 32A64 64 0 0 1 -30 56Z" fill="#8f5a30" {...fein} />
      <path d="M-14 -44L-44 -26" stroke="#d9a455" strokeWidth={6} strokeLinecap="round" />
    </Uhr>
    <Wort x={1340} y={950} g={32} f="#E9B628" dreh={2}>
      KUCHEN
    </Wort>
    {/* Der Knopf */}
    <g transform="translate(1530 916)">
      <path d="M-84 14Q-84 -14 0 -16Q84 -14 84 14V44Q0 66 -84 44Z" fill="#E9B628" {...strich} />
      <path d="M-46 8V-26Q-44 -54 0 -56Q44 -54 46 -26V8Q0 24 -46 8Z" fill="#E42441" {...strich} />
      <path d="M16 -54Q44 -50 46 -26V8Q34 14 20 15Z" fill="#9c1830" />
      <path
        d="M-28 -30Q-22 -42 -4 -43"
        fill="none"
        stroke="#ffc2c8"
        strokeWidth={8}
        strokeLinecap="round"
      />
      <Wort x={0} y={44} g={27} f="#0b1113">
        BESSER NIE
      </Wort>
    </g>
    <Kuckucksuhr />
    {/* Zapfhahn */}
    <g transform="translate(1790 1010)">
      <path d="M-30 100V20H-80Q-104 22 -104 58H-72Q-72 50 -60 50H-30Z" fill="#c9a03a" {...strich} />
      <path d="M-30 100V0H34V100Z" fill="#c9a03a" {...strich} />
      <path d="M10 2H34V100H10Z" fill="#8d681c" />
      <path d="M-12 2L-22 -52Q2 -70 26 -52L16 2Z" fill="#5c3a22" {...strich} />
    </g>
    <Wort x={1660} y={1066} g={30} f="#f1e8cf" dreh={-3}>
      HÖHER
    </Wort>
    <Steuer />
  </Flaeche>
);

/** Deckenpult: Kippschalter und Lampen; bebt: Die Schalter springen, die Warnlampen gehen an */
const Decke = ({ bebt, t }) => (
  <g>
    <path d="M300 -30H1620L1560 92Q960 40 360 92Z" fill="#0f3529" {...strich} />
    <path d="M330 -30H1590L1544 70Q960 22 376 70Z" fill="#23222a" {...fein} />
    {['LICHT', 'KAFFEE', 'EIFEL', 'WIPPE', 'OMA', 'HUPE', 'LUFT', 'SENF'].map((wort, i) => {
      const x = 440 + i * 149 + (i > 3 ? 0 : -4);
      const y = 34 - 12 * Math.sin(((x - 376) / 1168) * Math.PI);
      const an = bebt > 0.1 ? Math.sin(t * 17 + i * 2) > 0 : i % 3 === 0;
      return (
        <g key={wort} transform={`translate(${x} ${y})`}>
          <rect x={-52} y={-34} width={104} height={60} rx={8} fill="#4a5557" {...fein} />
          <circle
            cx={-28}
            cy={-10}
            r={11}
            fill={an ? (bebt > 0.1 ? '#ff4a5f' : '#7fe08a') : '#5a1a22'}
            {...fein}
          />
          <path
            d={an ? 'M18 -4L30 -28' : 'M18 -4L8 -26'}
            stroke={L}
            strokeWidth={16}
            strokeLinecap="round"
          />
          <path
            d={an ? 'M18 -4L30 -28' : 'M18 -4L8 -26'}
            stroke="#c8d2cd"
            strokeWidth={9}
            strokeLinecap="round"
          />
          <Wort x={0} y={21} g={19}>
            {wort}
          </Wort>
        </g>
      );
    })}
  </g>
);
/** Flugzeugnase und Flügelspitzen vor der Scheibe */
const Nase = () => (
  <g>
    <path d="M470 640Q560 470 960 452Q1360 470 1450 640Z" fill="#f3ecd8" {...strich} />
    <path d="M1130 470Q1370 500 1450 640H1290Q1270 520 1130 470Z" fill="#bdb498" />
    <path
      d="M520 566Q640 490 960 480T1400 566L1420 592Q1280 510 960 506T500 592Z"
      fill="#E42441"
      {...fein}
    />
  </g>
);
/** Fluginstrumente auf der Ablage: Horizont, Höhe, Kurs */
const Instrumente = ({ schraeg, bebt, t }) => {
  const zittert = bebt * 26 * Math.sin(t * 31);
  return (
    <g>
      {[
        [560, 640],
        [1392, 640],
      ].map(([x, y], i) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path
            d="M-178 62L-160 -66Q0 -92 160 -66L178 62Q0 40 -178 62Z"
            fill="#23222a"
            {...strich}
          />
          {[-82, 82].map((dx, k) => {
            const nr = i * 2 + k;
            return (
              <g key={dx} transform={`translate(${dx} -12)`}>
                <circle r={62} fill="#8d681c" {...fein} />
                <circle r={52} fill={nr ? '#f1e8cf' : '#4f9fd0'} {...fein} />
                {nr === 0 && (
                  <g transform={`rotate(${schraeg + zittert * 0.4})`}>
                    <path d="M-52 4A52 52 0 0 0 52 4Z" fill="#8f5a30" {...fein} strokeWidth={3} />
                    <path d="M-18 -16H18M-26 -30H26M-18 22H18" stroke="#fff" strokeWidth={4} />
                  </g>
                )}
                {nr === 0 && (
                  <path d="M-34 4H-12L0 14L12 4H34" fill="none" stroke="#E9B628" strokeWidth={8} />
                )}
                {nr > 0 && (
                  <>
                    {Array.from({ length: 12 }, (_, m) => (
                      <path
                        key={m}
                        d="M0 -46V-36"
                        stroke={L}
                        strokeWidth={4}
                        transform={`rotate(${m * 30})`}
                      />
                    ))}
                    <Zeiger w={[0, -40, 65, 150][nr] + zittert * (nr % 2 ? 1 : -1)} l={36} />
                    <Wort x={0} y={34} g={18} f="#002808">
                      {['', 'HOCH', 'KURS', 'SENF'][nr]}
                    </Wort>
                  </>
                )}
              </g>
            );
          })}
        </g>
      ))}
    </g>
  );
};
/** Lehnen von Pilotinnensitz und Beifahrersitz, von hinten angeschnitten */
const Sitze = () => (
  <g>
    {[610, 1310].map((x) => (
      <g key={x} transform={`translate(${x} 1090)`}>
        <path
          d="M-104 30Q-112 -86 -72 -100Q0 -122 72 -100Q112 -86 104 30Z"
          fill="#7a2a38"
          {...strich}
        />
        <path d="M40 -108Q112 -98 104 30H58Q76 -60 40 -108Z" fill="#4f1822" />
        <path
          d="M-66 -78Q0 -96 62 -78"
          fill="none"
          stroke="#b5505f"
          strokeWidth={8}
          strokeLinecap="round"
        />
      </g>
    ))}
  </g>
);
/** Wackelstriche an einem Gegenstand */
export const Zittern = ({ x, y, b = 60, h = 60 }) => (
  <Flaeche>
    <g transform={`translate(${x} ${y})`} fill="none" strokeLinecap="round">
      {[
        [L, 15],
        ['#f3ead2', 7],
      ].map(([f, w]) => (
        <path
          key={f}
          d={[-1, 1]
            .map(
              (s) =>
                `M${s * b} ${-h / 2}Q${s * (b + 16)} 0 ${s * b} ${h / 2}M${s * (b + 24)} ${-h / 3}Q${s * (b + 38)} 0 ${s * (b + 24)} ${h / 3}`,
            )
            .join('')}
          stroke={f}
          strokeWidth={w}
        />
      ))}
    </g>
  </Flaeche>
);

/**
 * Cockpit von innen; schraeg: das Flugzeug neigt sich, Hängendes und Wasser bleiben im Lot.
 * bebt 0 bis 1: Alles wackelt, auch die Kamera; t treibt das Zittern an.
 */
export const Cockpit = ({ schraeg = 0, bebt = 0, t = 0, children }) => (
  <div
    style={{
      position: 'absolute',
      width: 1920,
      height: 1080,
      transformOrigin: '960px 540px',
      transform: `translate(${bebt * 16 * Math.sin(t * 43)}px, ${bebt * 14 * Math.sin(t * 37 + 1)}px) rotate(${bebt * (-6 + 1.6 * Math.sin(t * 29))}deg) scale(${1 + 0.13 * bebt})`,
    }}
  >
    <Flaeche>
      <rect width={1920} height={1080} fill="#5d9db8" />
      <g transform={`rotate(${schraeg} 960 420)`}>
        <path d="M-400 500H2400V1300H-400Z" fill="#d8cfb4" />
        <path
          d="M-400 500Q-200 430 0 480T500 470T1000 480T1500 460T2400 490V570H-400Z"
          fill="#f4efdf"
          {...strich}
        />
        <Wolke x={400} y={270} g={1.2} />
        <Wolke x={1420} y={350} g={1.5} />
        <Wolke x={1000} y={170} g={0.8} />
      </g>
      <Nase />
      <path
        fillRule="evenodd"
        d="M-20 -20H1940V1100H-20ZM130 640L214 170Q224 132 268 126L890 86V600ZM1030 86L1652 126Q1696 132 1706 170L1790 640L1030 600Z"
        fill="#17473a"
        {...strich}
      />
      <path
        d="M130 640L214 170Q224 132 268 126L890 86M1030 86L1652 126Q1696 132 1706 170L1790 640"
        fill="none"
        stroke="#a5722f"
        strokeWidth={14}
      />
      <path d="M890 86L918 70V600H890ZM1030 86L1002 70V600H1030Z" fill="#0f3529" {...fein} />
      <path
        d="M-20 40Q960 -40 1940 40"
        fill="none"
        stroke="#2c6655"
        strokeWidth={16}
        strokeLinecap="round"
      />
      {[60, 1850].map((x) =>
        [180, 330, 480].map((y) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r={11} fill="#a5722f" {...fein} />
        )),
      )}
      <Decke bebt={bebt} t={t} />
      {/* Spülkette als Schubhebel */}
      <g transform={`rotate(${schraeg + bebt * 14} 1590 40)`}>
        <path
          d="M1590 30V330"
          stroke={L}
          strokeWidth={14}
          strokeDasharray="16 9"
          strokeLinecap="round"
        />
        <path
          d="M1590 30V330"
          stroke="#c8d2cd"
          strokeWidth={7}
          strokeDasharray="16 9"
          strokeLinecap="round"
        />
        <path
          d="M1560 332Q1590 318 1620 332L1636 440Q1590 466 1544 440Z"
          fill="#f3ecd8"
          {...strich}
        />
        <path d="M1608 328L1620 332L1636 440Q1626 448 1614 452Z" fill="#bdb498" />
        <Wort x={1588} y={402} g={27} f="#0b1113">
          SCHUB
        </Wort>
      </g>
    </Flaeche>
    <div
      style={{
        position: 'absolute',
        inset: 0,
        transform: `rotate(${schraeg + bebt * 16}deg)`,
        transformOrigin: '960px 60px',
      }}
    >
      <Element name="spiegelkugel" zeit="tag" x={960} y={40} mass={0.9} />
    </div>
    <Pult schraeg={schraeg} />
    <Flaeche>
      <Instrumente schraeg={schraeg} bebt={bebt} t={t} />
      <Sitze />
    </Flaeche>
    {children}
  </div>
);

/** Dasselbe Cockpit durch die Türöffnung, auf das Erkennbare verkürzt */
export const CockpitTuer = () => {
  const d = { ...strich, strokeWidth: 3 };
  return (
    <g>
      <rect x={-90} y={-400} width={180} height={390} fill="#17473a" />
      <path
        d="M-78 -352L-6 -366V-236L-78 -226ZM6 -366L78 -352V-226L6 -236Z"
        fill="#5d9db8"
        {...d}
      />
      <path
        d="M-78 -270Q-60 -292 -44 -276Q-28 -296 -6 -272V-238L-78 -228ZM6 -300Q26 -318 40 -298Q60 -306 78 -290V-262Q50 -254 6 -270Z"
        fill="#f3f0e4"
      />
      <path d="M-90 -400H90V-368Q0 -384 -90 -368Z" fill="#23222a" {...d} />
      {[-64, -40, -16, 8, 32, 56].map((x, i) => (
        <circle
          key={x}
          cx={x + 4}
          cy={-386}
          r={6}
          fill={i % 2 ? '#E42441' : '#7fe08a'}
          {...d}
          strokeWidth={2}
        />
      ))}
      <path d="M-46 -236Q-34 -262 0 -264Q34 -262 46 -236Z" fill="#f3ecd8" {...d} />
      <path d="M-90 -232Q0 -246 90 -232V-200H-90Z" fill="#2c6655" {...d} />
      {[-58, 58].map((x) => (
        <g key={x} transform={`translate(${x} -228)`}>
          <circle r={15} fill="#8d681c" {...d} />
          <circle r={11} fill={x < 0 ? '#4f9fd0' : '#f1e8cf'} {...d} strokeWidth={2} />
          <path
            d={x < 0 ? 'M-11 2A11 11 0 0 0 11 0Z' : 'M0 2L5 -8'}
            fill="#8f5a30"
            stroke={L}
            strokeWidth={2}
          />
        </g>
      ))}
      <path d="M-90 -210Q0 -222 90 -210V-198Q0 -210 -90 -198Z" fill="#a5722f" {...d} />
      <path d="M-90 -198Q0 -210 90 -198V-10H-90Z" fill="#0f3529" />
      {/* Aquarium */}
      <path d="M-86 -194L-30 -198V-146L-86 -144Z" fill="#8d681c" {...d} />
      <path d="M-81 -189L-35 -192V-151L-81 -149Z" fill="#cfe0d6" />
      <path d="M-81 -178L-35 -174V-151L-81 -149Z" fill="#2f7f8c" />
      <path
        d="M-70 -164Q-60 -172 -52 -164L-45 -170V-157L-52 -162Q-60 -155 -70 -164Z"
        fill="#e8792b"
      />
      {/* Kuchen, Knopf, Kuckuck */}
      <circle cx={46} cy={-172} r={17} fill="#8d681c" {...d} />
      <path d="M46 -172V-184A12 12 0 1 1 36 -178Z" fill="#e2ad62" />
      <path d="M66 -186L78 -196L90 -186V-154H66Z" fill="#5c3a22" {...d} />
      <circle cx={70} cy={-176} r={7} fill="#8300E9" {...d} strokeWidth={2} />
      <path d="M36 -132Q36 -146 48 -146Q60 -146 60 -132Z" fill="#E42441" {...d} />
      {/* Klobrille als Steuer, davor der leere Sitz */}
      <path
        fillRule="evenodd"
        d="M0 -206Q36 -204 36 -168V-140H-36V-168Q-36 -204 0 -206ZM0 -192Q-21 -190 -21 -166V-140H21V-166Q21 -190 0 -192Z"
        fill="#f3ecd8"
        {...d}
      />
      <circle cx={0} cy={-164} r={11} fill="#E42441" {...d} />
      <path d="M-36 -56V-130Q-36 -150 0 -150Q36 -150 36 -130V-56Z" fill="#7a2a38" {...d} />
      <path d="M-44 -76H44V-40H-44Z" fill="#963647" {...d} />
      <path d="M-20 -132V-82M20 -132V-82" stroke={L} strokeWidth={2.5} />
    </g>
  );
};
