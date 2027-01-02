import { random } from 'remotion';
import { hoeheVon } from '../../shared/brand/figuren/rigs/groessen.js';
import { Figur } from './Figur.jsx';
import { useSekunde } from './format.js';
import { winkt } from './publikum.js';

/** Team, Dorf und Gäste. Ohne Band, Muffs und Narzissten-Crew, ohne Shirts mit Parolen. */
export const LEUTE = [
  ...[
    'festivalfigur',
    'oma',
    'blondfigur',
    'crew-1',
    'fotofigur',
    'buerger-5',
    'wirtin',
    'pinkfigur',
  ],
  ...['feuerwehrmann', 'tierforscherin', 'dreadfigur', 'kind-1', 'baecker', 'crew-3', 'lederfigur'],
  ...['buergermeister', 'tollenfigur', 'buerger-2', 'handwerkerin', 'brillenfigur', 'baerenfigur'],
  ...['crew-4', 'direktorin', 'buerger-1', 'tuerkisfigur', 'bauer', 'feuerwehrfrau', 'kind-2'],
  ...[
    'altenpfleger',
    'crew-2',
    'baeuerin',
    'rapfigur',
    'buerger-6',
    'lehrer',
    'crew-5',
    'foersterin',
  ],
  ...['buerger-3', 'steinbrucharbeiter', 'sanitaeterin', 'buerger-4', 'sparkassenleitung'],
];
/**
 * Reihen von der Bühne zur Kamera: Scheitelhöhe einer Figur der Größe 1, Körperhöhe, Abstand. Die Füße liegen
 * verdeckt hinter der nächsten Reihe oder unter dem Bildrand. Die letzten beiden sieht man nur im Hochformat.
 */
const REIHEN = [
  { scheitel: 822, hoehe: 290, abstand: 70 },
  { scheitel: 852, hoehe: 310, abstand: 76 },
  { scheitel: 888, hoehe: 335, abstand: 84 },
  { scheitel: 930, hoehe: 365, abstand: 93 },
  { scheitel: 978, hoehe: 400, abstand: 103 },
  { scheitel: 1032, hoehe: 440, abstand: 114 },
  { scheitel: 1092, hoehe: 480, abstand: 126 },
  { scheitel: 1158, hoehe: 520, abstand: 138 },
];

/** Wer steht wo: Jeder Platz bekommt die Figur, deren nächste Doppelgängerin am weitesten weg ist. */
const PLAETZE = (() => {
  const orte = Object.fromEntries(LEUTE.map((name) => [name, []]));
  return REIHEN.map(({ scheitel, hoehe, abstand }, r) =>
    Array.from({ length: Math.ceil(1920 / abstand) + 1 }, (_, i) => {
      const z = (n) => random(`menge-${r}-${i}-${n}`);
      const x = (i + (r % 2) / 2) * abstand + (z('x') - 0.5) * abstand * 0.4;
      const abstandZu = (name) =>
        Math.min(3000, ...orte[name].map(([ox, or]) => Math.hypot(ox - x, (or - r) * 120))) +
        120 * z(name);
      const name = LEUTE.reduce((a, b) => (abstandZu(b) > abstandZu(a) ? b : a));
      orte[name].push([x, r]);
      return {
        name,
        x,
        y: scheitel + hoehe + (z('y') - 0.5) * 22,
        hoehe: hoeheVon(name, hoehe),
      };
    }),
  );
})();

/**
 * Dichtes Publikum vor der Festivalbühne, von hinten, in Einheiten der Bühne (1920 × 1080).
 * reihen: welche Reihen, 0 steht direkt an der Bühne, 7 ganz vorn. Jeder winkt anders, niemand hüpft (publikum.js).
 * ansicht "vorn" mit gesicht: Blick von der Bühne ins Publikum. luecke [von, bis]: Hier macht die Menge Platz.
 * ohne: Figuren, die in der Szene schon groß vorkommen, an ihrer Stelle steht jemand anderes.
 * ruhig: Das Publikum wartet noch, niemand winkt.
 * kleide: wie bei Figur. teil 0 oder 1: nur jeder zweite Platz, damit sich Nachbarn als eigene Papierlagen abheben.
 */
export function Menge({
  reihen = [0, 1, 2, 3, 4, 5],
  ansicht = 'hinten',
  licht = 'buehne_nacht',
  gesicht,
  ruhig,
  luecke: [von, bis] = [0, 0],
  ohne = [],
  kleide,
  teil,
}) {
  const t = useSekunde();
  const ersatz = LEUTE.filter((name) => !ohne.includes(name));
  return reihen.flatMap((r) =>
    PLAETZE[r].map(({ name: wer, x, y, hoehe: hoch }, i) => {
      if ((x > von && x < bis) || (teil !== undefined && i % 2 !== teil)) return null;
      const name = ohne.includes(wer) ? ersatz[(i * 7 + r * 3) % ersatz.length] : wer;
      const hoehe = name === wer ? hoch : hoeheVon(name, REIHEN[r].hoehe);
      return (
        <Figur
          key={`${r}-${i}`}
          frei
          name={name}
          ansicht={ansicht}
          licht={licht}
          kleide={kleide}
          x={x}
          y={y}
          hoehe={hoehe}
          pose={winkt(name, `${r}-${i}`, t, { ansicht, ruhig, gesicht })}
        />
      );
    }),
  );
}
