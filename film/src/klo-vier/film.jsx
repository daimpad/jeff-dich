import { AbsoluteFill, Freeze, Sequence } from 'remotion';
import { Termin } from '../Termin.jsx';
import { Untertitel } from '../Untertitel.jsx';
import { SZENEN, TEILE } from './bilder.jsx';
import { Spiel } from './spiel.jsx';
import ZEITEN from './zeiten.json';

/* Ablauf aus zeiten.json (gemessen an den Leitstimmen), Bilder und Sätze aus bilder.jsx */

const FPS = 30;
const TEXTE = new Map(
  SZENEN.flatMap(({ bilder }) => bilder.map(([, Bild, , saetze = []]) => [Bild, saetze])),
);
let ab = 0;
/** [{ Bild, ab, dauer, mal, saetze: [{ wer, text, von, bis }] }], ab und dauer in Bildern des Films */
export const ABLAUF = ZEITEN.map(({ bild, dauer, saetze }) => {
  const [, name, mal] = bild.match(/^(\D+)(\d?)$/);
  const Bild = TEILE[name];
  const texte = TEXTE.get(Bild);
  const teil = {
    bild,
    Bild,
    ab,
    dauer: Math.round(dauer * FPS),
    mal: Number(mal) || undefined,
    saetze: saetze.map(([von, bis], i) => ({
      wer: texte[i][0],
      text: texte[i][1],
      deutsch: texte[i][2],
      von,
      bis,
    })),
  };
  ab += teil.dauer;
  return teil;
});
export const DAUER = ab / FPS;

// Untertitel stehen etwas länger als der Satz, aber nie in den nächsten hinein
const stehen = (saetze, ende) =>
  saetze.map((s, i) => ({
    text: s.deutsch ? `${s.text} (${s.deutsch})` : s.text,
    von: s.von - 0.05,
    bis: Math.min(s.bis + 0.55, saetze[i + 1]?.von - 0.05 || ende),
  }));

export const Film = () => (
  <AbsoluteFill style={{ background: '#0b1113' }}>
    {ABLAUF.map(({ bild, Bild, ab: von, dauer, mal, saetze }) => (
      <Sequence key={bild} from={von} durationInFrames={dauer} name={bild}>
        <Spiel.Provider value={{ saetze, mal }}>
          <Bild />
        </Spiel.Provider>
        {bild === 'Totale' && <Termin zeilen={['27. bis 29.', 'August 2027']} ab={0.6} />}
        <Untertitel zeilen={stehen(saetze, dauer / FPS)} />
      </Sequence>
    ))}
  </AbsoluteFill>
);

/** Standbild einer Einstellung, kurz vor ihrem Ende oder während des ersten Satzes */
export const Standbild = ({ Bild }) => {
  const { saetze, mal, dauer } = ABLAUF.findLast((a) => a.Bild === Bild);
  const sek = saetze.length ? (saetze[0].von + saetze[0].bis) / 2 : (dauer / FPS) * 0.7;
  return (
    <Freeze frame={Math.round(sek * FPS)}>
      <Spiel.Provider value={{ saetze, mal }}>
        <Bild />
      </Spiel.Provider>
    </Freeze>
  );
};
