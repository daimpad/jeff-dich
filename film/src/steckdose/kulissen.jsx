import { random } from 'remotion';
import { Flaeche, Ort } from '../danke-fuers-holz/helfer.jsx';
import { Element } from '../Element.jsx';
import { Umgebung } from '../Umgebung.jsx';
import { L, duenn, strich, ton } from '../weltstadt/strich.js';
import { KABEL, Kabel } from './requisiten.jsx';

/* Orte der Geschichte „Eine Steckdose“ */

const z = (n) => random(`steckdose-${n}`);

/** Der Saal im Bürgerhaus ohne Stühle und Kuchentafel */
export const Saal = ({ children }) => (
  <Umgebung name="raeume/dorfgemeinschaftshaus_nacht" bewegt ohne="stuhlstapel kuchentafel">
    {children}
  </Umgebung>
);

/** Kabel vom Tisch bei x=960 über den Boden hinaus in die Welt: Fenster, Bühne, Tür, Decke */
const WEGE = [
  'M640 905Q420 960 300 860T96 690Q70 640 66 560',
  'M690 905Q470 1000 250 930T60 760Q20 700 24 590',
  'M740 905Q560 900 420 800T216 620Q196 600 196 540',
  'M800 900Q720 800 700 720T660 560',
  'M850 900Q860 800 800 720T780 548',
  'M1000 905Q1060 800 1040 720T1120 556',
  'M1060 905Q1140 800 1180 720T1200 560',
  'M1110 905Q1300 880 1400 810T1690 700Q1730 690 1744 640',
  'M1160 905Q1380 960 1520 860T1770 760',
  'M1200 905Q1420 1030 1640 960T1960 880',
];
export const Kabelsalat = () => (
  <Flaeche>
    {WEGE.map((d, i) => (
      <Kabel key={d} d={d} farbe={KABEL[(i * 5) % 12]} dicke={8} />
    ))}
  </Flaeche>
);

/** Glockenstube von St. Mauritius: Bogen, dahinter das Dorf bei Nacht. children hängen im Bogen. */
export const Glockenstube = ({ children }) => (
  <>
    <Umgebung name="landschaften/steiningen_nacht" />
    <Flaeche>
      <path
        d="M-20 -20H1940V1100H1560V520Q1550 150 960 140Q370 150 360 520V1100H-20Z"
        fill="#4d5a55"
        {...strich}
        strokeWidth={8}
      />
      <path
        d="M360 1100V520Q370 150 960 140Q1550 150 1560 520V1100H1490V530Q1480 214 960 206Q440 214 430 530V1100Z"
        fill="#2b3733"
        {...strich}
        strokeWidth={7}
      />
      {Array.from({ length: 34 }, (_, i) => {
        const links = i % 2;
        const y = 40 + Math.floor(i / 2) * 64;
        const x = links ? 20 + z(`a${i}`) * 200 : 1600 + z(`b${i}`) * 180;
        const b = 80 + z(`c${i}`) * 60;
        return (
          <path
            key={i}
            d={`M${x} ${y}L${x + b} ${y - 5}L${x + b + 5} ${y + 40}L${x - 4} ${y + 44}Z`}
            fill={i % 3 ? '#5c6a63' : '#3f4b46'}
            {...duenn}
          />
        );
      })}
      {/* Joch aus Holz */}
      <path d="M340 236L1580 226L1582 300L342 312Z" fill="#6a4527" {...strich} strokeWidth={7} />
      <path d="M342 284L1581 272L1582 300L342 312Z" fill="#432b1a" />
      <path
        d="M420 258q120 -8 230 0M760 262q160 -10 300 -2M1180 250q120 -8 260 2"
        fill="none"
        stroke="#432b1a"
        strokeWidth={6}
        strokeLinecap="round"
      />
    </Flaeche>
    {children}
  </>
);
/** Das Maar ohne Wasser: Schlammbecken mit Abfluss. ebbe: Wattboden mit Muscheln statt frischem Abfluss */
export const LeeresMaar = ({ ebbe, children }) => (
  <>
    <Umgebung
      name="maar_nacht"
      bewegt
      ohne="ungeheuer maarwesen see wellen lichtbahn nebel-hinten nebel-vorn steg laterne ufer"
    />
    <Flaeche>
      <path d="M-20 590Q480 566 960 578T1940 588V1100H-20Z" fill="#3c4a35" {...strich} />
      <path
        d="M-20 640Q420 602 960 608T1940 640V1100H-20Z"
        fill={ebbe ? '#7b6a4c' : '#54462f'}
        {...strich}
      />
      <path
        d="M-20 730Q460 668 960 672T1940 724V1100H-20Z"
        fill={ebbe ? '#8c7a58' : '#463a28'}
        {...duenn}
      />
      <path
        d="M-20 850Q460 756 960 760T1940 842V1100H-20Z"
        fill={ebbe ? '#7b6a4c' : '#382e21'}
        {...duenn}
      />
      {Array.from({ length: 90 }, (_, i) => {
        const u = z(`my${i}`);
        const x = z(`mx${i}`) * 1920;
        return (
          <path
            key={i}
            d={`M${x} ${640 + u * 420}q${18 + 30 * u} ${ebbe ? -12 : -5} ${40 + 60 * u} ${2 - 4 * z(`mz${i}`)}`}
            fill="none"
            stroke={ebbe ? (i % 2 ? '#5b4c35' : '#a8966f') : i % 3 ? '#241d14' : '#6b5a3d'}
            strokeWidth={3 + 3 * u}
            strokeLinecap="round"
          />
        );
      })}
      {(ebbe
        ? [
            [300, 940, 190],
            [1500, 900, 220],
            [900, 1020, 260],
          ]
        : [
            [380, 900, 130],
            [1560, 880, 150],
          ]
      ).map(([x, y, r]) => (
        <g key={x}>
          <path
            d={`M${x - r} ${y}Q${x - r * 0.6} ${y - 28} ${x} ${y - 24}Q${x + r * 0.8} ${y - 26} ${x + r} ${y + 2}Q${x + r * 0.5} ${y + 28} ${x - r * 0.1} ${y + 24}Q${x - r * 0.8} ${y + 28} ${x - r} ${y}Z`}
            fill="#23474f"
            {...duenn}
          />
          <path
            d={`M${x - r * 0.5} ${y - 4}q${r * 0.3} -7 ${r * 0.6} 0M${x} ${y + 10}q${r * 0.2} -5 ${r * 0.4} 0`}
            fill="none"
            stroke="#6d9aa0"
            strokeWidth={5}
            strokeLinecap="round"
          />
        </g>
      ))}
    </Flaeche>
    {children}
  </>
);

/** Dorfstraße bei Nacht: St. Mauritius groß, Häuser daneben, Platz ab 760 */
export const Kirchplatz = ({ children }) => (
  <>
    <Ort x={-300} y={-330} mass={1.25}>
      <div style={{ position: 'absolute', width: 1920, height: 1080 }}>
        <Umgebung name="steiningen_nacht" bewegt ohne="dorf pferde vordergrund bachglanz" />
      </div>
    </Ort>
    <Flaeche>
      <path d="M-20 560Q500 520 960 530T1940 556V1100H-20Z" fill="#1d3427" {...strich} />
    </Flaeche>
    <Element name="fachwerkhaus" zeit="nacht" x={330} y={770} mass={1.75} />
    <Element name="haus" zeit="nacht" x={1660} y={770} mass={1.9} />
    <Element name="kirche" zeit="nacht" x={1010} y={770} mass={1.85} />
    <Flaeche>
      <path d="M-20 768Q700 744 1300 756T1940 766V1100H-20Z" fill="#3b4144" {...strich} />
      {Array.from({ length: 120 }, (_, i) => {
        const u = z(`py${i}`);
        return (
          <path
            key={i}
            d={`M${z(`px${i}`) * 1920} ${780 + u * 290}q${14 + 20 * u} ${-7 - 6 * u} ${30 + 34 * u} 0`}
            fill="none"
            stroke={i % 3 ? '#23282b' : '#5a6366'}
            strokeWidth={3 + 2 * u}
            strokeLinecap="round"
          />
        );
      })}
    </Flaeche>
    {children}
  </>
);
