import { AbsoluteFill, Sequence } from 'remotion';
import { poseFuer } from '../../shared/brand/figuren/rigs/steuerung.js';
import { Geher, gangort, gangplan } from '../src/Geher.jsx';
import { Kamera } from '../src/Kamera.jsx';
import { Umgebung } from '../src/Umgebung.jsx';
import { Untertitel } from '../src/Untertitel.jsx';
import { Weg } from '../src/Weg.jsx';
import { useSekunde } from '../src/format.js';

// Vergleich der Gangarten, zum Auswählen. Kein Clip zum Veröffentlichen.
const Y = 1022;
const TEILE = [
  {
    titel: 'A: Stolzieren',
    name: 'saengerin',
    danach: poseFuer('saengerin', 'singen'),
    gang: { art: 'stolz', von: 1480, bis: 640, bpm: 112, hoehe: 480 },
  },
  {
    titel: 'B: Stampfen',
    name: 'schlagzeuger',
    danach: poseFuer('schlagzeuger', 'faust'),
    gang: { art: 'stampfen', von: 1330, bis: 700, bpm: 100, hoehe: 480 },
  },
  {
    titel: 'C: Latschen',
    name: 'gitarrist',
    danach: poseFuer('gitarrist', 'faust'),
    gang: { art: 'latschen', von: 1540, bis: 600, bpm: 104, hoehe: 480 },
  },
];
const NACHKLANG = 0.7;
const laenge = (teil) => gangplan(teil.gang).ende + NACHKLANG;

export const dauer = TEILE.reduce((summe, teil) => summe + laenge(teil), 0);

/** Kurzer Ruck der Kamera bei jedem schweren Tritt. */
const ruck = (tritte, t) => {
  const alter = Math.min(...tritte.map((a) => (t >= a.sek ? t - a.sek : 9)));
  return 9 * Math.exp(-alter * 16) * Math.cos(alter * 70);
};

function Teil({ titel, gang, ...figur }) {
  const t = useSekunde();
  const x = gangort(gang, t);
  const y = 720 + (gang.art === 'stampfen' ? ruck(gangplan(gang).tritte, t) : 0);
  return (
    <AbsoluteFill>
      <Kamera
        hoch={[{ sek: 0, x: x - 30, y, hoehe: 700 }]}
        quer={[{ sek: 0, x: x - 90, y, hoehe: 700 }]}
      >
        <Umgebung name="vulkaneifel_nacht" />
        <Weg />
        <Geher {...figur} y={Y} gang={gang} />
      </Kamera>
      <Untertitel oben zeilen={[{ von: 0, bis: 99, text: titel }]} />
    </AbsoluteFill>
  );
}

export function Clip() {
  let ab = 0;
  return TEILE.map((teil) => {
    const von = ab;
    ab += laenge(teil);
    const [a, b] = [Math.round(von * 30), Math.round(ab * 30)];
    return (
      <Sequence key={teil.titel} name={teil.titel} from={a} durationInFrames={b - a}>
        <Teil {...teil} />
      </Sequence>
    );
  });
}
