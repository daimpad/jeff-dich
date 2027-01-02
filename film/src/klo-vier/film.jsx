import { AbsoluteFill, Freeze, Sequence } from 'remotion';
import { useSekunde } from '../format.js';
import { Untertitel } from '../Untertitel.jsx';
import { SZENEN, TEILE } from './bilder.jsx';
import * as BLICKE from './blicke.jsx';
import { EINSTELLUNGEN } from './einstellungen.jsx';
import SCHNITT from './schnitt.json';
import { Ausschnitt, Spiel } from './spiel.jsx';
import ZEITEN from './zeiten.json';
import { FPS, uhr, zeitlinie } from './zeitlinie.js';

/* Film aus der freigegebenen Schnittfolge (einstellungen.jsx), Sätze aus bilder.jsx, Zeiten nach den Aufnahmen */

const TEXTE = new Map(
  SZENEN.flatMap(({ bilder }) => bilder.map(([, Bild, , saetze = []]) => [Bild, saetze])),
);
/** [{ bild, Bild, mal, saetze: [{ wer, text, deutsch, von, bis, echt }] }], Zeiten auf der Uhr des Bildes */
export const ABLAUF = ZEITEN.map(({ bild, saetze }) => {
  const [, name, mal] = bild.match(/^(\D+)(\d?)$/);
  const Bild = TEILE[name];
  const texte = TEXTE.get(Bild);
  return {
    bild,
    Bild,
    mal: Number(mal) || undefined,
    saetze: saetze.map(([von, bis, echt], i) => {
      const [wer, text, deutsch] = texte[i];
      return { wer, text, deutsch, von, bis, echt };
    }),
  };
});

/** Bild mit seinen Sätzen, auch die Zwischenbilder aus blicke.jsx, die keine eigene Uhr haben */
export const BILDER = (bild) => {
  const [, name, mal] = bild.match(/^(\D+)(\d?)$/);
  return (
    ABLAUF.find((a) => a.bild === bild) ?? {
      bild,
      Bild: BLICKE[name],
      mal: Number(mal) || undefined,
      saetze: [],
    }
  );
};

const LINIE = zeitlinie(ZEITEN, SCHNITT);
if (LINIE.length !== EINSTELLUNGEN.length)
  throw new Error('schnitt.json passt nicht zur Schnittfolge');
const letzte = LINIE.at(-1);
export const DAUER = (letzte.ab + letzte.dauer) / FPS;

// Untertitel stehen etwas länger als der Satz, aber nie über den nächsten Schnitt oder Satz hinaus
const ZEILEN = LINIE.flatMap(({ uhr: name, saetze }) =>
  saetze.map(({ i, von }) => {
    const { text, deutsch, echt } = ABLAUF.find((a) => a.bild === name).saetze[i];
    const ende = von + echt;
    const schnitt = LINIE.find((l) => (l.ab + l.dauer) / FPS >= ende);
    return {
      text: deutsch ? `${text} (${deutsch})` : text,
      von: von - 0.05,
      bis: Math.min(ende + 0.45, (schnitt.ab + schnitt.dauer) / FPS),
    };
  }),
).map((z, i, alle) => ({ ...z, bis: Math.min(z.bis, alle[i + 1]?.von ?? z.bis) }));

const NAH = 0.035;
/** Eine Einstellung: Bild auf seiner Uhr, der Ausschnitt rückt langsam näher oder weiter weg */
function Einstellung({ nr }) {
  const s = useSekunde();
  const { Bild, mal, quer, hoch } = EINSTELLUNGEN[nr];
  const { uhr: name, dauer, teile } = LINIE[nr];
  const u = (s * FPS) / dauer;
  const fahrt = ([x, y, h]) => [x, y, h * (1 - NAH * (h < 1000 && nr % 3 === 2 ? 1 - u : u))];
  return (
    <Freeze frame={uhr(teile, s) * FPS}>
      <Spiel.Provider value={{ saetze: ABLAUF.find((a) => a.bild === name)?.saetze ?? [], mal }}>
        <Ausschnitt.Provider value={{ quer: fahrt(quer), hoch: fahrt(hoch) }}>
          <Bild />
        </Ausschnitt.Provider>
      </Spiel.Provider>
    </Freeze>
  );
}

export const Film = () => (
  <AbsoluteFill style={{ background: '#0b1113' }}>
    {LINIE.map(({ ab, dauer }, nr) => (
      <Sequence key={nr} from={ab} durationInFrames={dauer} name={EINSTELLUNGEN[nr].name}>
        <Einstellung nr={nr} />
      </Sequence>
    ))}
    <Untertitel zeilen={ZEILEN} />
  </AbsoluteFill>
);
