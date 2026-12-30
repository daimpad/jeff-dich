import { useEffect, useState } from 'react';
import { cancelRender, continueRender, delayRender, random, staticFile } from 'remotion';
import { Element } from '../Element.jsx';
import { Umgebung } from '../Umgebung.jsx';
import { useSekunde } from '../format.js';
import { Flaeche, Ort } from '../danke-fuers-holz/helfer.jsx';
import { useLage } from '../weltstadt/lage.jsx';
import { grollt } from './leben.jsx';

/* Orte der Geschichte „Gerd“: die Wiese vor dem Vulkan, bei Nacht */

const L = '#0b1113';
const strich = { stroke: L, strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' };
const z = (n) => random(`gerd-${n}`);

/* Glutfarben des Vulkans aus der Bibliothek und was im Schlaf an ihre Stelle tritt: erkalteter Stein */
const KALT = {
  '#F28A1D': '#2b2740',
  '#D8431A': '#1f1c30',
  '#F6CF73': '#2b2740',
  '#EDAA2C': '#1a1829',
  '#66412F': '#1f1c30',
  '#722814': '#1f1c30',
};
/* Halb wach: Der Krater glimmt, die Adern sind noch dunkel */
const WARM = {
  '#F28A1D': '#8a3a1c',
  '#D8431A': '#54212a',
  '#F6CF73': '#a8542a',
  '#EDAA2C': '#EDAA2C',
};
const FARBEN = { schlaf: KALT, wach: WARM, glut: {} };

/** „Unser“ Vulkan; zustand: schlaf (erkaltet), wach (Krater glimmt) oder glut (kurz vor dem Weinen) */
export function Vulkan({ x, y, mass = 1, zustand = 'wach' }) {
  const [svg, setSvg] = useState(null);
  const [warten] = useState(() => delayRender('Vulkan'));
  useEffect(() => {
    fetch(staticFile('bibliothek/vulkan_nacht.svg'))
      .then((a) => a.text())
      .then((text) =>
        setSvg(
          Object.entries(FARBEN[zustand])
            .reduce((s, [von, zu]) => s.replaceAll(von, zu), text)
            .replaceAll('vulkan_nacht-clip', `gerd-${zustand}-clip`),
        ),
      )
      .catch(cancelRender);
  }, [zustand]);
  useEffect(() => {
    if (svg) continueRender(warten);
  }, [svg, warten]);
  return (
    <div
      style={{
        position: 'absolute',
        left: x - 470 * mass,
        top: y - 450 * mass,
        width: 940 * mass,
        height: 470 * mass,
        '--lauf': 'paused',
      }}
      dangerouslySetInnerHTML={{ __html: svg ?? '' }}
    />
  );
}

/** Bäume und ein Deckel aus Stein: So lange hat er geschlafen. Maße des Vulkans, Fußmitte im Nullpunkt */
const Bewuchs = ({ x, y, mass, wach }) => (
  <Ort x={x} y={y} mass={mass}>
    {[
      [-235, -128, 0.34],
      [-170, -196, 0.28],
      [150, -205, 0.3],
      [235, -128, 0.36],
      [300, -78, 0.4],
      [-315, -74, 0.4],
    ].map(([bx, by, m], i) => (
      <Element key={i} name={i % 2 ? 'fichte' : 'laubbaum'} x={bx} y={by} mass={m} versatz={i} />
    ))}
    {!wach && (
      <Flaeche>
        {/* Über dem Krater liegt ein Deckel aus erkaltetem Stein */}
        <path
          d="M-74 -414Q-66 -432 -44 -434Q-30 -446 -8 -440Q14 -449 34 -438Q58 -438 73 -416Q80 -402 66 -398Q58 -382 44 -392Q34 -374 20 -389Q6 -372 -6 -390Q-20 -376 -30 -392Q-46 -380 -56 -396Q-78 -398 -74 -414Z"
          fill="#1d1a2c"
          {...strich}
        />
        <path
          d="M-52 -418Q-30 -428 -12 -424M8 -430Q30 -430 46 -422M-26 -408L-14 -414L-4 -406L10 -412M30 -410L44 -406"
          fill="none"
          stroke="#3d3757"
          strokeWidth={3}
          strokeLinecap="round"
        />
      </Flaeche>
    )}
  </Ort>
);

/** Runde Rauchschwaden über dem Krater, sie wiegen sich langsam */
export const Rauch = ({ x, y, mass = 1 }) => {
  const { film } = useLage();
  const t = useSekunde();
  const wiegt = (i) =>
    film
      ? `translate(${(2 + 1.6 * i) * Math.sin(t * 0.9 + i)} ${3 * Math.sin(t * 1.4 + i * 2)})`
      : undefined;
  return (
    <Flaeche>
      <g transform={`translate(${x} ${y}) scale(${mass})`} {...strich}>
        {[
          [-14, -26, 34],
          [28, -52, 40],
          [-22, -88, 46],
          [34, -122, 52],
          [-6, -168, 44],
          [52, -190, 34],
        ].map(([cx, cy, r], i) => (
          <path
            key={i}
            transform={wiegt(i)}
            d={`M${cx - r} ${cy + 4}Q${cx - r * 1.1} ${cy - r * 0.8} ${cx - r * 0.2} ${cy - r * 0.9}Q${cx + r * 0.8} ${cy - r} ${cx + r} ${cy - r * 0.1}Q${cx + r * 1.05} ${cy + r * 0.7} ${cx + r * 0.1} ${cy + r * 0.8}Q${cx - r * 0.8} ${cy + r * 0.8} ${cx - r} ${cy + 4}Z`}
            fill={['#5a4a55', '#4a4250', '#3d3a4a', '#343344', '#2c2e3c', '#262a36'][i]}
          />
        ))}
      </g>
    </Flaeche>
  );
};

const bueschel = (x, y, g) =>
  `M${x - 7 * g} ${y}L${x - 13 * g} ${y - 17 * g}L${x - 2 * g} ${y - 3 * g}L${x + g} ${y - 26 * g}L${x + 5 * g} ${y - 2 * g}L${x + 15 * g} ${y - 15 * g}L${x + 9 * g} ${y}Z`;

const Gras = ({ oben }) => (
  <>
    <path
      d={`M-20 ${oben + 14}Q300 ${oben - 22} 700 ${oben}T1400 ${oben - 6}T1940 ${oben + 6}V1100H-20Z`}
      fill="#142a1f"
      {...strich}
    />
    <path
      d={`M-20 ${oben + 90}Q500 ${oben + 40} 980 ${oben + 74}T1940 ${oben + 58}V${oben + 130}Q1300 ${oben + 170} 900 ${oben + 140}T-20 ${oben + 160}Z`}
      fill="#0f2119"
    />
    {Array.from({ length: 150 }, (_, i) => {
      const [x, u] = [z(`x${i}`) * 1920, z(`y${i}`)];
      const lang = 18 + 46 * u * z(`l${i}`);
      return (
        <path
          key={i}
          d={`M${x} ${oben + 26 + u * (1070 - oben)}q${lang / 2} -3 ${lang} 1`}
          fill="none"
          stroke={i % 3 ? '#29503a' : '#08110d'}
          strokeWidth={2 + u * 2}
          strokeLinecap="round"
        />
      );
    })}
    {Array.from({ length: 60 }, (_, i) => {
      const u = z(`b${i}`);
      return (
        <path
          key={i}
          d={bueschel(z(`a${i}`) * 1920, oben + 60 + u * 470, 0.6 + u)}
          fill={i % 3 ? '#08110d' : '#234a34'}
        />
      );
    })}
  </>
);

/** Lage des großen Vulkans auf der Wiese und seines Kraters */
export const BERG = { x: 560, y: 560, mass: 1.08 };
export const KRATER = { x: BERG.x, y: BERG.y - 428 * BERG.mass };

/** Schmale, an beiden Enden spitze Welle */
const welle = (x, y, l, h) =>
  `M${x} ${y}Q${x + l * 0.3} ${y - h} ${x + l * 0.55} ${y - h * 0.3}T${x + l} ${y + 1}Q${x + l * 0.7} ${y + h * 0.5} ${x + l * 0.5} ${y + h * 0.4}T${x} ${y}Z`;
const UFER =
  'M1128 745C1140 728 1158 722 1172 708C1196 694 1232 690 1262 680C1300 672 1346 670 1392 662C1470 655 1560 657 1650 648C1750 646 1850 641 1960 640V831C1890 836 1830 832 1764 840C1680 846 1610 838 1540 838C1470 838 1420 826 1356 819C1310 812 1262 803 1222 788C1190 778 1150 766 1128 745Z';
/** Ein Halm mit Kolben oder ein Schilfblatt */
const Schilf = ({ x, y, g = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${g})`}>
    <path d="M-9 2Q-20 -34 -34 -52Q-14 -36 -3 0ZM4 2Q14 -40 32 -62Q20 -28 11 2Z" fill="#234a34" />
    <path
      d="M-2 2Q-4 -40 -1 -84M8 2Q12 -34 14 -62"
      fill="none"
      stroke="#3b6248"
      strokeWidth={2.4}
      strokeLinecap="round"
    />
    <path
      d="M-4 -98Q0 -103 3 -98L3 -78Q-1 -74 -5 -78ZM11 -78Q15 -82 18 -77L18 -60Q14 -56 11 -60Z"
      fill="#5a3a24"
      stroke={L}
      strokeWidth={1.6}
    />
  </g>
);
/** Das Maar: unregelmäßiges Ufer, flacher Saum, feine Wellen, Schilf */
const Wasser = () => (
  <>
    <path d={UFER} fill="#1c464f" {...strich} strokeWidth={3} />
    <path
      d="M1150 744C1166 728 1196 712 1232 702C1290 688 1380 678 1480 670C1620 662 1800 654 1960 652V816C1860 822 1720 830 1600 824C1480 822 1390 812 1310 796C1250 784 1184 768 1150 744Z"
      fill="#10303a"
    />
    <path
      d={Array.from({ length: 34 }, (_, i) => {
        const u = z(`w${i}`);
        const y = 672 + u * 138;
        const links = 1180 + Math.abs(y - 742) * 2.4;
        return welle(links + z(`v${i}`) * (1880 - links), y, 26 + 54 * u * z(`q${i}`), 2 + 2.6 * u);
      }).join('')}
      fill="#3b6f78"
    />
    <path
      d={[
        [1330, 772, 46],
        [1500, 800, 60],
        [1420, 716, 40],
      ]
        .map(([x, y, l]) => welle(x, y, l, 3))
        .join('')}
      fill="#7fa9a6"
    />
    <Schilf x={1330} y={682} g={0.5} />
    <Schilf x={1352} y={680} g={0.62} />
    <Schilf x={1712} y={654} g={0.5} />
  </>
);

/** Die Wiese am Fuß des Vulkans, Boden ab 560. maar: Wasser rechts, strasse: Landstraße quer durchs Bild */
export const Vulkanwiese = ({
  zustand = 'wach',
  maar,
  strasse,
  rauch = zustand !== 'schlaf',
  haltung = '',
  children,
}) => {
  const lage = useLage();
  // Beim Grollen zittert der Berg
  const stark = grollt(lage);
  const zittert = stark
    ? `translate(${2.2 * stark * Math.sin(lage.t * 47)}px, ${1.4 * stark * Math.sin(lage.t * 61)}px)`
    : '';
  return (
    <>
      <Ort y={-110}>
        <div style={{ position: 'absolute', width: 1920, height: 1080 }}>
          <Umgebung name="landschaften/steiningen_nacht" bewegt ohne="vulkan-fern pferde" />
        </div>
      </Ort>
      {rauch && <Rauch {...KRATER} mass={0.8} />}
      <div
        style={{
          position: 'absolute',
          width: 1920,
          height: 1080,
          transform: `${zittert} ${haltung}`.trim() || undefined,
          transformOrigin: `${BERG.x}px ${BERG.y}px`,
        }}
      >
        <Vulkan {...BERG} zustand={zustand} />
        <Bewuchs {...BERG} wach={zustand !== 'schlaf'} />
      </div>
      <Flaeche>
        <Gras oben={556} />
        {maar && <Wasser />}
        {strasse && (
          <>
            <path
              d="M-20 806Q500 782 980 794T1940 786V990Q1400 1006 900 996T-20 1004Z"
              fill="#1f262b"
              {...strich}
            />
            <path
              d="M40 902L250 893L252 905L42 914ZM440 890L660 889L660 901L440 902ZM860 891L1080 894L1079 906L859 903ZM1280 892L1500 888L1501 900L1281 904ZM1700 884L1900 880V892L1701 896Z"
              fill="#7f8a86"
            />
          </>
        )}
      </Flaeche>
      {children}
    </>
  );
};

/** Feines Gestein für den Blick aus der Nähe: Schraffur, Klüfte und Brocken am oberen Hang */
export const Gestein = ({ warm }) => {
  const breite = (y) => 70 + (y + 400) * 0.42 + Math.max(0, y + 320) * 0.18;
  const strichel = (von, anzahl, lang) =>
    Array.from({ length: anzahl }, (_, i) => {
      const y = -384 + 190 * z(`${von}y${i}`);
      const s = z(`${von}x${i}`) * 2 - 1;
      const x = s * (breite(y) - 9);
      const l = lang * (0.5 + z(`${von}l${i}`));
      const k = (z(`${von}k${i}`) - 0.5) * 3;
      return `M${x} ${y}q${s * l * 0.16 + k} ${l * 0.5} ${s * l * 0.42} ${l}`;
    }).join('');
  const linie = { fill: 'none', strokeLinecap: 'round' };
  return (
    <Ort {...BERG}>
      <Flaeche>
        <path
          d={strichel('a', 120, 13)}
          stroke={warm ? '#2a1420' : '#120f1e'}
          strokeWidth={1.3}
          {...linie}
        />
        <path
          d={strichel('b', 70, 9)}
          stroke={warm ? '#7d3a34' : '#4a4468'}
          strokeWidth={1.1}
          {...linie}
        />
        <path d={strichel('c', 26, 24)} stroke={L} strokeWidth={1.7} {...linie} />
        {Array.from({ length: 16 }, (_, i) => {
          const y = -372 + 175 * z(`sy${i}`);
          const x = (z(`sx${i}`) * 2 - 1) * (breite(y) - 14);
          const g = 2.4 + 3 * z(`sg${i}`);
          return (
            <path
              key={i}
              d={`M${x - g} ${y + g * 0.5}L${x - g * 0.6} ${y - g * 0.6}L${x + g * 0.3} ${y - g * 0.8}L${x + g} ${y}L${x + g * 0.6} ${y + g * 0.7}Z`}
              fill={warm ? '#4a2430' : '#35304f'}
              stroke={L}
              strokeWidth={1.1}
              strokeLinejoin="round"
            />
          );
        })}
      </Flaeche>
    </Ort>
  );
};

/** Der Steindeckel bekommt Risse, darunter ist es noch heiß; Maße wie beim Deckel im Bewuchs. anteil: so weit sind sie gelaufen */
export const Risse = ({ anteil = 1 }) => (
  <Ort {...BERG}>
    <Flaeche>
      {[L, '#D8431A', '#F6CF73'].map((farbe, i) => (
        <path
          key={farbe}
          {...(anteil < 1 && { pathLength: 100, strokeDasharray: `${100 * anteil} 200` })}
          d="M-70 -408L-50 -414L-38 -404L-22 -420L-8 -406L4 -428L16 -408L30 -418L44 -402L68 -410M-22 -420L-28 -436M4 -428L0 -441M30 -418L38 -434M-8 -406L-12 -390M16 -408L22 -392"
          fill="none"
          stroke={farbe}
          strokeWidth={[9, 5, 1.8][i]}
          strokeLinejoin="round"
        />
      ))}
    </Flaeche>
  </Ort>
);

/** Blick in den offenen Krater, leicht von oben; der vordere Rand ist die Glutkante des Vulkans */
export const Schlund = () => (
  <Flaeche>
    <path
      d="M484 99Q496 90 520 88Q544 82 566 86Q594 82 612 89Q630 91 637 99Q620 108 594 109Q560 113 528 109Q498 108 484 99Z"
      fill="#54212a"
      stroke={L}
      strokeWidth={2.4}
      strokeLinejoin="round"
    />
    <path
      d="M506 101Q530 93 562 95Q596 92 616 101Q596 107 562 109Q526 108 506 101Z"
      fill="#D8431A"
    />
    <path d="M528 103Q560 98 594 103Q562 109 528 103Z" fill="#F6CF73" />
  </Flaeche>
);

/** Die Lavaträne: ein praller, ruhiger Tropfen mit Glanz und dünner Spur, sie läuft einzeln den Hang herunter */
export const Traene = ({ x, y, mass = 1, dreh = 0 }) => (
  <Flaeche>
    <g transform={`translate(${x} ${y}) rotate(${dreh}) scale(${mass})`} strokeLinejoin="round">
      <path
        d="M-5 -176Q1 -140 -4 -104Q-7 -78 -2 -44L5 -46Q3 -80 5 -104Q8 -142 1 -177Z"
        fill="#D8431A"
        stroke={L}
        strokeWidth={3}
      />
      <path d="M-2 -160Q2 -132 0 -102Q-2 -78 1 -52" fill="none" stroke="#F6CF73" strokeWidth={2} />
      <path
        d="M1 -62C6 -38 34 -10 35 20C36 43 20 57 0 57C-21 57 -36 42 -35 19C-34 -10 -5 -36 1 -62Z"
        fill="#F28A22"
        stroke={L}
        strokeWidth={5}
      />
      <path d="M30 6C38 34 22 53 0 53C-14 53 -25 47 -30 36C-12 48 24 42 30 6Z" fill="#D8431A" />
      <path
        d="M0 -36C3 -18 17 -4 17 14C17 27 8 33 -2 32C-14 31 -20 22 -18 10C-16 -6 -4 -18 0 -36Z"
        fill="#F6CF73"
      />
      <path d="M-20 4C-25 12 -26 22 -21 30C-17 24 -18 12 -20 4Z" fill="#FFF3D0" />
      <path
        d="M-15 36Q-12 39 -9 40"
        fill="none"
        stroke="#FFF3D0"
        strokeWidth={4}
        strokeLinecap="round"
      />
    </g>
  </Flaeche>
);
