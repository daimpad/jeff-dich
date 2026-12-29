import { useEffect, useState } from 'react';
import { cancelRender, continueRender, delayRender, random, staticFile } from 'remotion';
import { Element } from '../Element.jsx';
import { Umgebung } from '../Umgebung.jsx';
import { Flaeche, Ort } from '../danke-fuers-holz/helfer.jsx';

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

/** Bäume, Moos und ein Vogelnest: So lange hat er geschlafen. Maße des Vulkans, Fußmitte im Nullpunkt */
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
        <path
          d="M-70 -420Q-40 -446 0 -441Q44 -446 72 -418L60 -398L44 -410L30 -388L10 -408L-8 -384L-24 -406L-44 -388L-54 -408Z"
          fill="#2f5638"
          {...strich}
        />
      </Flaeche>
    )}
  </Ort>
);

/** Runde Rauchschwaden über dem Krater */
export const Rauch = ({ x, y, mass = 1 }) => (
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
          d={`M${cx - r} ${cy + 4}Q${cx - r * 1.1} ${cy - r * 0.8} ${cx - r * 0.2} ${cy - r * 0.9}Q${cx + r * 0.8} ${cy - r} ${cx + r} ${cy - r * 0.1}Q${cx + r * 1.05} ${cy + r * 0.7} ${cx + r * 0.1} ${cy + r * 0.8}Q${cx - r * 0.8} ${cy + r * 0.8} ${cx - r} ${cy + 4}Z`}
          fill={['#5a4a55', '#4a4250', '#3d3a4a', '#343344', '#2c2e3c', '#262a36'][i]}
        />
      ))}
    </g>
  </Flaeche>
);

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

/** Die Wiese am Fuß des Vulkans, Boden ab 560. maar: Wasser rechts, strasse: Landstraße quer durchs Bild */
export const Vulkanwiese = ({
  zustand = 'wach',
  maar,
  strasse,
  rauch = zustand !== 'schlaf',
  children,
}) => (
  <>
    <Ort y={-110}>
      <div style={{ position: 'absolute', width: 1920, height: 1080 }}>
        <Umgebung name="landschaften/steiningen_nacht" bewegt ohne="vulkan-fern pferde" />
      </div>
    </Ort>
    {rauch && <Rauch {...KRATER} mass={0.8} />}
    <Vulkan {...BERG} zustand={zustand} />
    <Bewuchs {...BERG} wach={zustand !== 'schlaf'} />
    <Flaeche>
      <Gras oben={556} />
      {maar && (
        <>
          <path
            d="M1130 742Q1180 672 1420 660T1960 640V830Q1700 850 1440 832T1130 742Z"
            fill="#10303a"
            {...strich}
          />
          <path
            d="M1240 742h120M1420 704h170M1480 790h210M1700 740h150M1330 790h70M1640 690h90"
            fill="none"
            stroke="#3b6f78"
            strokeWidth={5}
            strokeLinecap="round"
          />
        </>
      )}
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
