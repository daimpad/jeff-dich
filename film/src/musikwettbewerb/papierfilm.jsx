import { AbsoluteFill, Freeze, Sequence } from 'remotion';
import { Untertitel } from '../Untertitel.jsx';
import { useFormat, useSekunde } from '../format.js';
import { Schere } from '../klo-vier/papier.jsx';
import { Papierfilter } from '../scherenschnitt.jsx';
import { BILDER } from './bilder.jsx';
import { MitFilm } from './film.jsx';
import { EINSTELLUNG } from './schnitte.js';

/** 'neutral 1.3 schreck' wird zu [[ab, 'neutral'], [ab + 1.3, 'schreck']] auf der Uhr des Films */
const folge = (text, ab) => {
  const [erste, ...rest] = text.split(' ');
  const liste = [[ab - 9, erste]];
  for (let i = 0; i < rest.length; i += 2) liste.push([ab + Number(rest[i]), rest[i + 1]]);
  return liste;
};

const Einstellung = ({
  film,
  nummer,
  uhr: [von, bis],
  ab,
  dauer: laenge,
  quer,
  spiel,
  schritte,
}) => {
  const s = useSekunde();
  const hoch = useFormat() === 'hoch';
  const Bild = BILDER[nummer - 1];
  const { takt, laune, wut, kaut, hieb } = EINSTELLUNG[nummer] ?? {};
  const anteil = Math.floor(s * schritte + 0.01) / schritte / laenge;
  const stand = bis === undefined ? von : von + (bis - von) * anteil;
  // Im Hochformat vorläufig derselbe Blickpunkt mit mehr Höhe
  const fest = quer && {
    x: quer[0],
    y: quer[1],
    hoehe: hoch ? Math.min(1080, quer[2] * 1.45) : quer[2],
  };
  return (
    <Schere>
      <Freeze frame={stand * 30}>
        <MitFilm
          t={stand}
          uhr={ab + Math.floor(s * 10 + 0.01) / 10 + 0.05}
          dauer={30}
          saetze={film.saetze}
          schnitte={{ fest }}
          spiel={{
            saal: spiel.saal,
            frei: film.frei[nummer] ?? {},
            stimmung: (n) => spiel[n] && folge(spiel[n], ab),
          }}
          papier={{ zoom: (hoch ? 1920 : 1080) / (fest?.hoehe ?? 600) }}
          {...{ nummer, takt, laune, wut, kaut, hieb }}
        >
          <Bild />
        </MitFilm>
      </Freeze>
    </Schere>
  );
};

/**
 * „Musikwettbewerb“ als Scherenschnitt: Bilder wie im Film, Schnittfolge und Sätze aus schnitt-papier.js und -2.js. Die
 * Zeichnungen schneidet vor dem Rendern papierdateien.mjs im Bündel zu.
 */
export function papierfilm({ SATZ, FREI, SCHNITT }) {
  let ende = 0;
  const LINIE = SCHNITT.map(([nummer, uhr, dauer, quer, saetze = [], spiel = {}, schritte = 5]) => {
    const ab = ende;
    ende = Math.round((ende + dauer) * 10) / 10;
    return { nummer, uhr: [uhr].flat(), ab, dauer, quer, saetze, spiel, schritte };
  });
  const dauer = ende;

  /** [Einstellung, wer, Text, von, bis] auf der Uhr des Films */
  const SAETZE = LINIE.flatMap(({ nummer, ab, saetze }) =>
    saetze.flatMap(([i, los]) => {
      const [wer, text, lang] = SATZ[i];
      const teile = Array.isArray(text) ? text : [[text, 0, lang]];
      return teile.map(([teil, von, bis]) => [nummer, wer, teil, ab + los + von, ab + los + bis]);
    }),
  );
  // Die Zeile geht spätestens mit der Einstellung, in der ihr Satz endet. Das Echo steht schon als Schrift im Bild
  const ZEILEN = SAETZE.filter(([, wer]) => wer !== 'Echo').map(([, , text, von, bis]) => {
    const { ab, dauer: laenge } = LINIE.find((l) => l.ab + l.dauer > bis - 0.01);
    return { text, von: von - 0.05, bis: Math.min(bis + 0.35, ab + laenge) };
  });

  const Clip = () => (
    <AbsoluteFill style={{ background: '#0b1113' }}>
      <Papierfilter />
      {LINIE.map((l, i) => (
        <Sequence
          key={i}
          from={Math.round(l.ab * 30)}
          durationInFrames={Math.round(l.dauer * 30)}
          name={`${l.nummer}`}
        >
          <Einstellung film={{ saetze: SAETZE, frei: FREI }} {...l} />
        </Sequence>
      ))}
      <Untertitel zeilen={ZEILEN} hochAb={150} />
    </AbsoluteFill>
  );
  return { dauer, Clip };
}
