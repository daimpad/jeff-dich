import { beinmasse, schreiten, GANGARTEN } from '../../../shared/brand/figuren/rigs/gangarten.js';
import { hoeheVon } from '../../../shared/brand/figuren/rigs/groessen.js';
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
const BASIS = 540;
const groesse = (name) => hoeheVon(name, BASIS);
/** Höhe der hochgestreckten Hände über dem Boden. */
const griff = (name) => groesse(name) * GRIFFHOEHE[name];
const Brett = ({ saat, x, y, lang = 520, breite = 62, dreh = 0 }) => (
  <Flaeche>
    <Latte saat={saat} x={x} y={y + lang / 2} hoehe={lang} breite={breite} dreh={90 + dreh} />
  </Flaeche>
);

/** Läuft schnell durchs Bild, beide Arme hoch. art: Gangart, nach: 1 = nach rechts. */
function Laeufer({ name, x, nach, takt = 0 }) {
  const hoehe = groesse(name);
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

/** Die Last hüpft im Schritt mit. */
const huepf = (x) => -22 - 6 * Math.abs(Math.sin(x / 45));

/** Drei Leute hintereinander und ihre Bretter. Weil sie verschieden groß sind, liegt die Last schräg auf den Händen. */
function Zug({ x, nach, leute, bretter }) {
  const [erste, letzte] = [leute[0], leute.at(-1)];
  const steigung = (griff(letzte.name) - griff(erste.name)) / (letzte.x - erste.x);
  const last = (dx) => -griff(erste.name) - steigung * (dx - erste.x) + huepf(x);
  const neigung = (-Math.atan(steigung) * 180) / Math.PI;
  return (
    <>
      {leute.map((l) => (
        <Laeufer key={l.name} name={l.name} x={x + l.x} nach={nach} takt={l.takt} />
      ))}
      {bretter.map(({ saat, x: dx, hoch, lang, breite, dreh = 0 }) => (
        <Brett
          key={saat}
          saat={saat}
          x={x + dx}
          y={last(dx) - hoch}
          lang={lang}
          breite={breite}
          dreh={neigung + dreh}
        />
      ))}
    </>
  );
}

/** Treibt einen Treckerreifen vor sich her. */
function Reifenlauf({ x }) {
  const hoehe = groesse('fotofigur');
  const weite = GANGARTEN.fest.weite * (hoehe / EINHEITEN);
  const mass = 1.7;
  const radius = 74 * mass;
  const pose = (svg) => ({
    ...schreiten(beinmasse(svg), 'fest', x / weite),
    oberkoerper: -14,
    kopf: 10,
    kiefer: 7,
    oberarm_nah: 58,
    unterarm_nah: 8 + 14 * Math.sin(x / 30),
    oberarm_fern: 64,
    unterarm_fern: 8 - 14 * Math.sin(x / 30),
  });
  return (
    <>
      <Figur name="fotofigur" nach="rechts" x={x} y={0} hoehe={hoehe} pose={pose} />
      <Ort x={x + 195} y={-radius} dreh={((x / radius) * 180) / Math.PI}>
        <Element name="treckerreifen" x={0} y={radius} mass={mass} />
      </Ort>
    </>
  );
}

const EINSTELLUNGEN = [
  // Drei Leute, zwei lange Bretter
  {
    hoch: [0, -300, 800],
    quer: [0, -350, 400],
    Bild: ({ u }) => (
      <Zug
        x={-230 + TEMPO * u}
        nach={1}
        leute={[
          { name: 'rapfigur', x: -210, takt: 0.3 },
          { name: 'bassistin', x: 40, takt: 0 },
          { name: 'tollenfigur', x: 290, takt: 0.6 },
        ]}
        bretter={[
          { saat: 'lang1', x: 60, hoch: 0, lang: 820 },
          { saat: 'lang2', x: 20, hoch: 58, lang: 700, breite: 54, dreh: 2 },
        ]}
      />
    ),
  },
  // Gegenrichtung, die Großen
  {
    hoch: [0, -370, 880],
    quer: [0, -480, 430],
    Bild: ({ u }) => (
      <Zug
        x={230 - TEMPO * u}
        nach={-1}
        leute={[
          { name: 'saengerin', x: -230, takt: 0.4 },
          { name: 'schlagzeuger', x: 40, takt: 0 },
          { name: 'gitarrist', x: 300, takt: 0.2 },
        ]}
        bretter={[
          { saat: 'lang3', x: -90, hoch: 0, lang: 560, dreh: 1 },
          { saat: 'lang4', x: 250, hoch: 8, lang: 440, dreh: -3 },
          { saat: 'lang5', x: 60, hoch: 62, lang: 640, breite: 50 },
        ]}
      />
    ),
  },
  // Ein Treckerreifen, immer der Bühne nach
  {
    hoch: [0, -230, 800],
    quer: [0, -215, 460],
    Bild: ({ u }) => (
      <>
        <Reifenlauf x={-260 + TEMPO * u} />
      </>
    ),
  },
  // Und dann geht es los mit dem Unsinn, die Kleinste trägt die Banane
  {
    hoch: [0, -300, 860],
    quer: [0, -330, 430],
    Bild: ({ u }) => {
      const x = 190 - TEMPO * u;
      return (
        <>
          <Laeufer name="wuschelfigur" x={x - 265} nach={-1} takt={0.1} />
          <Laeufer name="brillenfigur" x={x - 80} nach={-1} takt={0.5} />
          <Element
            name="badewanne"
            x={x - 165}
            y={44 - griff('brillenfigur') + huepf(x)}
            mass={1.25}
          />
          <Laeufer name="pinkfigur" x={x + 190} nach={-1} />
          <Element name="banane" x={x + 190} y={26 - griff('pinkfigur') + huepf(x)} mass={1.5} />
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
