import { AbsoluteFill, Sequence } from 'remotion';
import { Autoproll } from '../src/Autoproll.jsx';
import { Kamera } from '../src/Kamera.jsx';
import { Umgebung } from '../src/Umgebung.jsx';
import { Weg } from '../src/Weg.jsx';
import { useSekunde } from '../src/format.js';

// Wagen und Mofa fahren vor und warten, die Zweier-Gang rast durch. Kein Clip zum Veröffentlichen.
const LICHT = 'vulkaneifel_nacht';
const HOEHE = 620;
const WARTEND = [
  { name: 'kompaktwagen', halt: 930 },
  { name: 'limousine', halt: 950 },
  { name: 'mofafahrer', halt: 920 },
];
const JE = 4;
const GANG_DAUER = 6;
export const dauer = JE * WARTEND.length + GANG_DAUER;

/** Rollt aus, wartet und fährt wieder an. */
const ort = (t, halt) => halt + 760 * Math.max(0, 1.2 - t) ** 2 - 1500 * Math.max(0, t - 3.1) ** 2;

function Szene({ x, y, hoch, quer, children }) {
  return (
    <AbsoluteFill>
      <Kamera hoch={[{ sek: 0, x, y, hoehe: hoch }]} quer={[{ sek: 0, x, y, hoehe: quer }]}>
        <Umgebung name={LICHT} />
        <Weg />
        {children}
      </Kamera>
    </AbsoluteFill>
  );
}

function Fahrt({ name, halt }) {
  const t = useSekunde();
  return (
    <Szene x={halt} y={790} hoch={800} quer={620}>
      <Autoproll name={name} x={ort(t, halt)} y={1016} hoehe={HOEHE} licht={LICHT} versatz={1.2} />
    </Szene>
  );
}

/** Schlängelt durchs Bild: vor, zurückfallen, wieder überholen. */
function Gang() {
  const t = useSekunde();
  const u = 2 * Math.PI * t;
  const rein = 1500 * Math.max(0, 0.8 - t) ** 2;
  const raus = 1900 * Math.max(0, t - 5) ** 2;
  return (
    <Szene x={900} y={700} hoch={1080} quer={800}>
      <Autoproll
        name="rollerriese"
        x={1040 + 90 * Math.sin(u / 3) + rein - raus}
        y={990}
        hoehe={HOEHE}
        licht={LICHT}
      />
      <Autoproll
        name="rollerwinzling"
        x={760 - 110 * Math.sin(u / 3 + 0.6) + rein - raus}
        y={1032}
        hoehe={HOEHE}
        licht={LICHT}
        versatz={0.45}
      />
    </Szene>
  );
}

export function Clip() {
  return (
    <>
      {WARTEND.map((fahrzeug, i) => (
        <Sequence key={fahrzeug.name} from={i * JE * 30} durationInFrames={JE * 30}>
          <Fahrt {...fahrzeug} />
        </Sequence>
      ))}
      <Sequence from={WARTEND.length * JE * 30} durationInFrames={GANG_DAUER * 30}>
        <Gang />
      </Sequence>
    </>
  );
}
