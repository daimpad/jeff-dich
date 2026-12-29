import { beinmasse, schreiten, GANGARTEN } from '../../../shared/brand/figuren/rigs/gangarten.js';
import { rollen } from '../../../shared/brand/figuren/rigs/steuerung.js';
import { Element } from '../Element.jsx';
import { EINHEITEN, Figur } from '../Figur.jsx';
import { Latte } from '../Holz.jsx';
import { Kamera } from '../Kamera.jsx';
import { useFormat, useSekunde } from '../format.js';
import { Flaeche, ORT, Ort, Wiesenteil, blickVon } from './helfer.jsx';
import { SCHNITT } from './zeiten.js';

/* Vier schnelle Nahaufnahmen, je ein Schlag: Alle tragen, was sie finden */

const TEMPO = 620;
// Höhe der hochgestreckten Hände im Verhältnis zur Größe, je Figur
export const GRIFFHOEHE = {
  gitarrist: 0.92,
  saengerin: 0.91,
  schlagzeuger: 0.88,
  brillenfigur: 0.86,
  pinkfigur: 0.84,
  bassistin: 0.82,
  rapfigur: 0.82,
  tollenfigur: 0.82,
  wuschelfigur: 0.73,
};
const LAST = 470;
const Brett = ({ saat, x, y, lang = 520, breite = 62, dreh = 0 }) => (
  <Flaeche>
    <Latte saat={saat} x={x} y={y + lang / 2} hoehe={lang} breite={breite} dreh={90 + dreh} />
  </Flaeche>
);

/** Läuft schnell durchs Bild, beide Arme hoch. art: Gangart, nach: 1 = nach rechts. */
function Laeufer({ name, x, nach, takt = 0 }) {
  // So groß, dass alle die Last auf gleicher Höhe halten
  const hoehe = LAST / GRIFFHOEHE[name];
  const weite = GANGARTEN.fest.weite * (hoehe / EINHEITEN);
  const pose = (svg) => ({
    ...schreiten(beinmasse(svg), 'fest', (nach * x) / weite + takt),
    oberarm_nah: 168,
    unterarm_nah: 14,
    oberarm_fern: 160,
    unterarm_fern: 18,
    hand: 'offen',
    kopf: 3,
    kiefer: 5,
  });
  return (
    <Figur name={name} nach={nach > 0 ? 'rechts' : 'links'} x={x} y={0} hoehe={hoehe} pose={pose} />
  );
}

/** Höhe der Last über dem Boden, sie hüpft im Schritt mit. */
const last = (x) => -LAST - 22 - 6 * Math.abs(Math.sin(x / 45));

const Rollende = ({ name, x, hoehe = 470 }) => {
  const rad = ((160 * Math.PI) / 2) * (hoehe / EINHEITEN);
  return (
    <>
      <Figur
        name={name}
        nach="rechts"
        x={x}
        y={6}
        hoehe={hoehe}
        pose={{ ...rollen(x / rad), kopf: -4, kiefer: 6 }}
      />
      {/* Der Stapel liegt quer auf dem Schoß */}
      {[0, 1, 2].map((n) => (
        <Brett
          key={n}
          saat={`schoss${name}${n}`}
          x={x + 62 + 8 * n}
          y={-134 - 30 * n - 3 * Math.abs(Math.sin(x / 40 + n))}
          lang={330 - 30 * n}
          breite={34}
          dreh={-3 + 4 * n}
        />
      ))}
    </>
  );
};

const EINSTELLUNGEN = [
  // Drei Leute, zwei lange Bretter
  {
    hoch: [0, -340, 800],
    quer: [0, -400, 400],
    Bild: ({ u }) => {
      const x = -230 + TEMPO * u;
      return (
        <>
          <Laeufer name="wuschelfigur" x={x - 210} nach={1} takt={0.3} />
          <Laeufer name="pinkfigur" x={x + 40} nach={1} />
          <Laeufer name="gitarrist" x={x + 290} nach={1} takt={0.6} />
          <Brett saat="lang1" x={x + 60} y={last(x)} lang={820} dreh={-2} />
          <Brett saat="lang2" x={x + 20} y={last(x) - 58} lang={700} breite={54} dreh={1.5} />
        </>
      );
    },
  },
  // Gegenrichtung
  {
    hoch: [0, -350, 780],
    quer: [0, -420, 370],
    Bild: ({ u }) => {
      const x = 230 - TEMPO * u;
      return (
        <>
          <Laeufer name="bassistin" x={x - 230} nach={-1} takt={0.4} />
          <Laeufer name="schlagzeuger" x={x + 40} nach={-1} />
          <Laeufer name="brillenfigur" x={x + 300} nach={-1} takt={0.2} />
          <Brett saat="lang3" x={x - 90} y={last(x)} lang={560} dreh={3} />
          <Brett saat="lang4" x={x + 250} y={last(x) - 8} lang={440} dreh={-4} />
          <Brett saat="lang5" x={x + 60} y={last(x) - 62} lang={640} breite={50} />
        </>
      );
    },
  },
  // Zwei im Rollstuhl mit Stapeln auf dem Schoß
  {
    hoch: [0, -230, 800],
    quer: [0, -215, 460],
    Bild: ({ u }) => (
      <>
        <Rollende name="grossauge" x={-300 + (TEMPO + 120) * u} />
        <Rollende name="elfe" x={60 + (TEMPO + 120) * u} />
      </>
    ),
  },
  // Und dann geht es los mit dem Unsinn
  {
    hoch: [0, -370, 860],
    quer: [0, -430, 430],
    Bild: ({ u }) => {
      const x = 190 - TEMPO * u;
      return (
        <>
          <Laeufer name="rapfigur" x={x - 250} nach={-1} takt={0.1} />
          <Laeufer name="tollenfigur" x={x - 90} nach={-1} takt={0.5} />
          <Element name="badewanne" x={x - 165} y={last(x) + 26} mass={1.25} />
          <Laeufer name="saengerin" x={x + 190} nach={-1} />
          <Element name="banane" x={x + 190} y={last(x) + 26} mass={1.5} />
        </>
      );
    },
  },
];

/** Waagerechte Wischer im Hintergrund, damit das Tempo zu sehen ist. */
const Wischer = ({ u, nach }) => (
  <g fill="#7f9a86" fillOpacity={0.22}>
    {Array.from({ length: 14 }, (_, i) => {
      const y = -720 + i * 53 + 17 * Math.sin(i * 7);
      const lang = 260 + 170 * Math.sin(i * 3.7);
      const x = ((i * 389) % 1500) - 750 - nach * 900 * u;
      return (
        <path
          key={i}
          d={`M${x} ${y}L${x + lang / 2} ${y - 3}L${x + lang} ${y}L${x + lang / 2} ${y + 3}Z`}
        />
      );
    })}
  </g>
);

export function Traeger() {
  const t = useSekunde();
  const ort = ORT[useFormat()];
  const blick = blickVon(ort);
  const n = Math.min(3, Math.floor((t - SCHNITT.tragen) / 0.5));
  const u = t - SCHNITT.tragen - 0.5 * n;
  const { hoch, quer, Bild } = EINSTELLUNGEN[n];
  const nach = n % 2 ? -1 : 1;
  const ruck = 6 * Math.sin(t * 38);
  const fest = ([x, y, h]) => [blick(0, x, y + ruck, h)];
  return (
    <Kamera hoch={fest(hoch)} quer={fest(quer)} breite={ort.breite} hoehe={ort.hoehe}>
      <Wiesenteil name="himmel" />
      <Wiesenteil name="wald" />
      <Wiesenteil name="wiese" />
      <Ort x={ort.x} y={ort.y} mass={ort.mass}>
        <Flaeche>
          <Wischer u={u} nach={nach} />
        </Flaeche>
        <Bild key={n} u={u} />
      </Ort>
    </Kamera>
  );
}
