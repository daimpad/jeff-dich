import { AbsoluteFill } from 'remotion';
import { poseFuer } from '../../shared/brand/figuren/rigs/steuerung.js';
import {
  nickenFrontal,
  poseFuerFrontal,
} from '../../shared/brand/figuren/rigs/steuerung-frontal.js';
import { Figur } from '../src/Figur.jsx';
import { Geher, gangVon } from '../src/Geher.jsx';
import { Kamera } from '../src/Kamera.jsx';
import { Umgebung } from '../src/Umgebung.jsx';
import { Untertitel } from '../src/Untertitel.jsx';
import { Weg } from '../src/Weg.jsx';
import { useSekunde } from '../src/format.js';

// Technische Probe: zeigt alle Bausteine in beiden Formaten. Kein Clip zum Veröffentlichen.
export const dauer = 6;

const HOCH = [
  { sek: 0, x: 1500, y: 700, hoehe: 760 },
  { sek: 3.5, x: 900, y: 700, hoehe: 760, gleichmaessig: true },
  { sek: 5.2, x: 690, y: 540, hoehe: 1080 },
];
const QUER = [
  { sek: 0, x: 1400, y: 760, hoehe: 640 },
  { sek: 3.5, x: 960, y: 760, hoehe: 640, gleichmaessig: true },
  { sek: 5.2, x: 960, y: 540, hoehe: 1080 },
];

export function Clip() {
  const t = useSekunde();
  const takt = (t * 2) % 1; // 120 Schläge je Minute
  return (
    <AbsoluteFill>
      <Kamera hoch={HOCH} quer={QUER}>
        <Umgebung name="vulkaneifel_nacht" />
        <Weg />
        <Figur
          name="schlagzeuger"
          ansicht="vorn"
          x={560}
          y={1010}
          hoehe={480}
          licht="vulkaneifel_nacht"
          pose={nickenFrontal(takt, poseFuerFrontal('schlagzeuger', 'sticks'))}
        />
        <Geher
          name="saengerin"
          y={1030}
          licht="vulkaneifel_nacht"
          danach={poseFuer('saengerin', 'singen')}
          gang={gangVon({ name: 'saengerin', von: 1500, bis: 820, bpm: 112 })}
        />
      </Kamera>
      <Untertitel
        zeilen={[
          { von: 0.4, bis: 3.2, text: 'Technische Probe: Gang und Kamerafahrt' },
          { von: 3.6, bis: 5.8, text: 'Hoch- und Querformat aus einer Szene' },
        ]}
      />
    </AbsoluteFill>
  );
}
