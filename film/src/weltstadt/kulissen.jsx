import { Img, random, staticFile } from 'remotion';
import { Flaeche, Ort } from '../danke-fuers-holz/helfer.jsx';
import { Element } from '../Element.jsx';
import { Wiesenblick } from '../klo-vier/kulissen.jsx';
import { L, duenn, strich, ton } from './requisiten.jsx';

/* Orte der Geschichte „Weltstadt“: Großstadt, Landstraße bei Steiningen, das Innere von Bus und Kofferraum */

const z = (n) => random(`weltstadt-${n}`);
const Landschaft = ({ name, y = 0 }) => (
  <Ort y={y}>
    <Img
      src={staticFile(`umgebungen/${name}.svg`)}
      style={{ position: 'absolute', width: 1920, height: 1080 }}
    />
  </Ort>
);

/** Hochhaus mit schiefen Kanten und einzelnen hellen Fenstern */
const Haus = ({ x, b, h, farbe, n }) => {
  const s = (z(`s${n}`) - 0.5) * 26;
  const spalten = Math.max(2, Math.round(b / 52));
  const reihen = Math.floor((h - 50) / 66);
  return (
    <g>
      <path
        d={`M${x} 800Q${x - 6 + s / 2} ${800 - h / 2} ${x + s} ${800 - h}L${x + b * 0.55 + s} ${794 - h}L${x + b + s} ${804 - h}Q${x + b + 7} ${800 - h / 2} ${x + b} 800Z`}
        fill={farbe}
        {...strich}
      />
      <path
        d={`M${x + b * 0.78 + s} ${800 - h}L${x + b + s} ${804 - h}Q${x + b + 7} ${800 - h / 2} ${x + b} 800H${x + b * 0.8}Z`}
        fill={ton(farbe, L, 0.32)}
      />
      {Array.from({ length: spalten * reihen }, (_, i) => {
        const [r, c] = [Math.floor(i / spalten), i % spalten];
        const u = r / reihen;
        const fx = x + 16 + s * (1 - u) + (c * (b - 26)) / spalten;
        const fy = 830 - h + r * 66 + 6 * z(`f${n}-${i}`);
        const an = z(`a${n}-${i}`) > 0.66;
        return (
          <path
            key={i}
            d={`M${fx} ${fy}l23 ${-2 + 3 * z(`g${i}`)}l1 34l-25 1Z`}
            fill={an ? '#e2b24e' : ton(farbe, L, 0.55)}
            stroke={L}
            strokeWidth={2.5}
            strokeLinejoin="round"
          />
        );
      })}
    </g>
  );
};
/** Straße einer Großstadt, Gehweg ab 790, Fahrbahn ab 900 */
export const Stadt = ({ children }) => (
  <>
    <Landschaft name="landschaften/allscheid_tag" y={-150} />
    <Flaeche>
      <path d="M-20 440Q900 400 1940 440V830H-20Z" fill="#3c3a4c" />
      {[
        [-30, 170, 520],
        [160, 130, 640],
        [330, 190, 470],
        [540, 120, 700],
        [690, 210, 560],
        [930, 140, 660],
        [1100, 200, 500],
        [1330, 130, 720],
        [1490, 190, 540],
        [1710, 230, 640],
      ].map(([x, b, h], i) => (
        <Haus
          key={x}
          n={`h${i}`}
          x={x}
          b={b}
          h={h}
          farbe={['#4a4660', '#34505a', '#5a4048', '#3d4a44'][i % 4]}
        />
      ))}
      {[
        [40, 320, '#5a3b33'],
        [400, 360, '#2f4a45'],
        [800, 330, '#4c3558'],
        [1170, 340, '#5b4a2c'],
        [1550, 390, '#33455a'],
      ].map(([x, b, farbe], i) => (
        <g key={x}>
          <path
            d={`M${x} 800L${x + 6} ${612 + (i % 2) * 18}Q${x + b / 2} ${600 + (i % 2) * 18} ${x + b - 4} ${614 + (i % 2) * 18}L${x + b} 800Z`}
            fill={farbe}
            {...strich}
          />
          <path
            d={`M${x + 24} 790L${x + 26} 690L${x + b - 26} 688L${x + b - 24} 790Z`}
            fill="#d9a548"
            {...strich}
          />
          <path d={`M${x + b * 0.5} 690V790M${x + 26} 734L${x + b - 26} 733`} {...strich} />
          <path
            d={`M${x + 12} 690L${x + 2} 656L${x + b - 2} 654L${x + b - 12} 689Z`}
            fill={i % 2 ? '#E42441' : '#8300E9'}
            {...strich}
          />
        </g>
      ))}
      <path d="M-20 790Q500 780 960 788T1940 784V912H-20Z" fill="#77766f" {...strich} />
      <path
        d="M150 786L90 902M470 784L440 904M800 787L790 902M1120 787L1140 904M1450 785L1500 902M1770 785L1850 900M-20 842Q900 834 1940 840"
        fill="none"
        stroke="#5b5b56"
        strokeWidth={4}
      />
      <path d="M-20 898Q900 888 1940 896V924Q900 914 -20 924Z" fill="#a9a79c" {...strich} />
      <path d="M-20 922Q900 912 1940 922V1100H-20Z" fill="#2b2d33" />
      <path
        d="M60 1012L260 1008L262 1024L56 1028ZM480 1008L700 1006L702 1022L478 1024ZM920 1006L1140 1006L1142 1022L918 1022ZM1360 1006L1580 1008L1584 1024L1360 1022ZM1780 1008L1940 1010V1026L1782 1024Z"
        fill="#d8d2bd"
      />
    </Flaeche>
    {children}
  </>
);

/** Landstraße quer durchs Bild, Fahrbahn 800 bis 990 */
export const Strasse = ({ zeit = 'tag', children }) => (
  <Wiesenblick zeit={zeit}>
    <Flaeche>
      <path
        d="M-20 806Q500 782 980 794T1940 786V990Q1400 1006 900 996T-20 1004Z"
        fill={zeit === 'tag' ? '#3a3c40' : '#1f262b'}
        {...strich}
      />
      <path
        d="M-20 822Q500 799 980 811T1940 803M-20 988Q500 976 900 981T1940 974"
        fill="none"
        stroke={zeit === 'tag' ? '#d8d2bd' : '#7f8a86'}
        strokeWidth={7}
      />
      <path
        d="M40 902L250 893L252 905L42 914ZM440 890L660 889L660 901L440 902ZM860 891L1080 894L1079 906L859 903ZM1280 892L1500 888L1501 900L1281 904ZM1700 884L1900 880V892L1701 896Z"
        fill={zeit === 'tag' ? '#d8d2bd' : '#7f8a86'}
      />
    </Flaeche>
    {children}
  </Wiesenblick>
);

/** Landstraße, die aus der Tiefe auf uns zukommt: Fluchtpunkt etwa 960/500 */
export const StrasseTief = ({ zeit = 'tag', children }) => (
  <Wiesenblick zeit={zeit}>
    <Flaeche>
      <path
        d="M900 508Q820 640 560 800T-120 1100H2040Q1640 950 1380 800T1020 508Z"
        fill="#3a3c40"
        {...strich}
      />
      <path
        d="M908 512Q830 650 580 804T-60 1100M1012 512Q1090 650 1360 804T1980 1100"
        fill="none"
        stroke="#d8d2bd"
        strokeWidth={8}
      />
      <path
        d="M957 520L963 520L965 556L955 556ZM953 590L967 590L971 650L949 650ZM946 700L974 700L980 800L940 800ZM936 870L984 870L992 1040L928 1040Z"
        fill="#d8d2bd"
      />
    </Flaeche>
    {children}
  </Wiesenblick>
);

/** Maar mit Liegewiese vorn, Ufer ab 800 */
export const Maar = ({ children }) => (
  <>
    <Landschaft name="landschaften/maar_tag" y={-90} />
    <Flaeche>
      <path d="M-20 850Q300 800 760 822T1500 806T1940 830V1100H-20Z" fill="#4a5130" {...strich} />
      <path d="M-20 900Q500 866 1000 890T1940 880V940Q1200 970 700 944T-20 960Z" fill="#3a4227" />
      {Array.from({ length: 90 }, (_, i) => {
        const [x, u] = [z(`x${i}`) * 1920, z(`y${i}`)];
        return (
          <path
            key={i}
            d={`M${x} ${850 + u * 210}q${10 + 16 * u} -4 ${20 + 30 * u} 1`}
            fill="none"
            stroke={i % 3 ? '#6b7340' : '#1d2414'}
            strokeWidth={2.5 + u * 2}
            strokeLinecap="round"
          />
        );
      })}
    </Flaeche>
    {children}
  </>
);
/** Gestreiftes Handtuch, liegt auf der Wiese */
export const Handtuch = ({ x, y, farbe = '#E42441', b = 300 }) => (
  <Flaeche>
    <g transform={`translate(${x} ${y})`}>
      <path
        d={`M${-b / 2 + 26} -34Q0 -40 ${b / 2 + 20} -32L${b / 2 - 14} 26Q0 34 ${-b / 2 - 16} 24Z`}
        fill={farbe}
        {...strich}
      />
      <path
        d={`M${-b / 4 + 20} -36L${-b / 4 - 10} 28M${b / 4 + 14} -34L${b / 4 - 8} 29M12 -37L0 30`}
        stroke="#efe6cc"
        strokeWidth={12}
      />
    </g>
  </Flaeche>
);

/** Innenraum des Busses, Blick auf die Fensterseite: Fenster 230 bis 560, Boden ab 880. children stehen im Gang. */
export const Innenraum = ({ buehne, children }) => (
  <>
    <Landschaft name="landschaften/steiningen_tag" y={-110} />
    {buehne && (
      <Ort x={352} y={-28} mass={0.63}>
        <Img
          src={staticFile('umgebungen/buehne_tag.svg')}
          style={{ position: 'absolute', width: 1920, height: 1080 }}
        />
      </Ort>
    )}
    <Flaeche>
      <path
        fillRule="evenodd"
        d="M-20 -20H1940V900H-20ZM60 232Q300 222 600 230L604 566Q330 574 58 566ZM680 230Q960 224 1240 230L1242 566Q960 572 678 566ZM1320 230Q1580 224 1864 232L1862 566Q1600 574 1318 566Z"
        fill="#c9bd9a"
        {...strich}
      />
      <path d="M-20 -20H1940V96Q960 116 -20 98Z" fill="#e4dabb" {...strich} />
      <path
        d="M60 232Q300 222 600 230L604 566Q330 574 58 566ZM680 230Q960 224 1240 230L1242 566Q960 572 678 566ZM1320 230Q1580 224 1864 232L1862 566Q1600 574 1318 566Z"
        fill="none"
        stroke="#2b3034"
        strokeWidth={20}
        strokeLinejoin="round"
      />
      <path
        d="M60 330L602 328M680 328L1240 328M1320 328L1863 330"
        stroke="#2b3034"
        strokeWidth={10}
      />
      <path d="M-20 160Q960 178 1940 160" fill="none" stroke={L} strokeWidth={22} />
      <path d="M-20 160Q960 178 1940 160" fill="none" stroke="#E9B628" strokeWidth={13} />
      {[150, 520, 1010, 1420, 1790].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 170L${x - 3} 214`} {...strich} strokeWidth={8} />
          <path
            d={`M${x - 3} 212L${x - 30} 258L${x + 25} 259Z`}
            fill="none"
            stroke={i % 2 ? '#8b9492' : '#8b9492'}
            strokeWidth={10}
            strokeLinejoin="round"
          />
        </g>
      ))}
      <path d="M-20 700Q960 690 1940 700V890H-20Z" fill="#a3966f" {...duenn} />
      <path d="M-20 880Q960 868 1940 880V1100H-20Z" fill="#4c4f50" {...strich} />
      <path
        d="M-20 950Q960 936 1940 950M-20 1030Q960 1016 1940 1030"
        fill="none"
        stroke="#3a3d3f"
        strokeWidth={6}
      />
      {[250, 640, 1030, 1420].map((x) => (
        <g key={x}>
          <path
            d={`M${x - 84} 850L${x - 88} 900M${x + 92} 850L${x + 96} 900`}
            {...strich}
            strokeWidth={14}
          />
          <path
            d={`M${x - 96} 780Q${x - 104} 650 ${x - 82} 632Q${x} 612 ${x + 88} 630Q${x + 108} 652 ${x + 102} 780Z`}
            fill="#6a2f86"
            {...strich}
          />
          <path d={`M${x + 4} 622L${x + 4} 780`} {...duenn} />
          <path
            d={`M${x - 60} 700L${x - 44} 680L${x - 28} 700L${x - 44} 720ZM${x + 34} 700L${x + 50} 680L${x + 66} 700L${x + 50} 720Z`}
            fill="#E9B628"
          />
          <path
            d={`M${x - 112} 778Q${x} 760 ${x + 118} 776Q${x + 128} 830 ${x + 116} 856Q${x} 868 ${x - 110} 858Q${x - 124} 830 ${x - 112} 778Z`}
            fill="#7d3b9c"
            {...strich}
          />
          <path
            d={`M${x - 116} 832Q${x} 846 ${x + 122} 830L${x + 116} 856Q${x} 868 ${x - 110} 858Z`}
            fill="#4a1f60"
          />
        </g>
      ))}
    </Flaeche>
    {children}
  </>
);

/** Platz am Steuer, verdeckt die Beine der Fahrerin; fährt nach rechts */
export const Fahrerplatz = ({ x }) => (
  <Flaeche>
    <g transform={`translate(${x} 0)`}>
      <path d="M118 760L196 690" {...strich} strokeWidth={20} />
      <path d="M154 610L226 722" stroke={L} strokeWidth={26} strokeLinecap="round" />
      <path d="M154 610L226 722" stroke="#4c5254" strokeWidth={14} strokeLinecap="round" />
      <path d="M-150 742Q30 728 300 738V1100H-154Q-140 900 -150 742Z" fill="#8f845f" {...strich} />
      <path d="M-150 742Q30 728 300 738V772Q30 762 -150 776Z" fill="#b5a97f" {...duenn} />
    </g>
  </Flaeche>
);

/** Im Kofferraum: Teppich, Deckel, ein Spalt Licht */
export const Kofferraum = ({ children, spalt = 20 }) => (
  <>
    <Flaeche>
      <path d="M-20 -20H1940V1100H-20Z" fill="#1b1f24" />
      <path d="M-20 -20H1940V150Q960 220 -20 160Z" fill="#101316" {...strich} />
      <path
        d={`M120 196Q960 262 1800 190L1796 ${190 + spalt}Q960 ${262 + spalt} 124 ${196 + spalt}Z`}
        fill="#e9b45a"
        {...duenn}
      />
      <path d="M-20 820Q900 780 1940 826V1100H-20Z" fill="#3a2e3e" {...strich} />
      <path
        d="M-20 260L130 330L110 800L-20 900ZM1940 260L1800 330L1820 800L1940 900Z"
        fill="#14181b"
        {...strich}
      />
      {Array.from({ length: 90 }, (_, i) => (
        <path
          key={i}
          d={`M${z(`k${i}`) * 1920} ${850 + z(`l${i}`) * 220}l${8 + 8 * z(`m${i}`)} ${-6 + 12 * z(`n${i}`)}`}
          stroke={i % 2 ? '#524359' : '#241c28'}
          strokeWidth={5}
          strokeLinecap="round"
        />
      ))}
    </Flaeche>
    {children}
  </>
);

/** Steiningen klein am Horizont, für Bilder ohne Landschaftskulisse */
export const DorfFern = (ort) => <Element name="dorf-steiningen" zeit="tag" {...ort} />;
