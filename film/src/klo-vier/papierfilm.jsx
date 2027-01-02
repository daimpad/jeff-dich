import { AbsoluteFill, Freeze, Sequence } from 'remotion';
import { Papierfilter } from '../scherenschnitt.jsx';
import { Untertitel } from '../Untertitel.jsx';
import { useFormat, useSekunde } from '../format.js';
import { BILDER } from './film.jsx';
import { Schere } from './papier.jsx';
import { Ausschnitt, Spiel } from './spiel.jsx';

/*
 * „Klo vier ist Lissabon“ als Scherenschnitt. Bilder und Sätze wie im Film, die Schnittfolgen stehen in schnitt-papier*.js.
 * Die Zeichnungen schneidet vor dem Rendern papierdateien.mjs im Bündel zu.
 */
const Einstellung = ({
  bild,
  uhr: [von, bis],
  ab,
  dauer: laenge,
  quer,
  schritte,
  spiel,
  saetze: SAETZE,
}) => {
  const s = useSekunde();
  const hoch = useFormat() === 'hoch';
  const { Bild, mal, saetze } = BILDER(bild);
  const anteil = Math.floor(s * schritte + 0.01) / schritte / laenge;
  const stand = bis === undefined ? von : von + (bis - von) * anteil;
  // Im Hochformat vorläufig derselbe Blickpunkt mit mehr Höhe
  const ausschnitt = hoch ? [quer[0], quer[1], Math.min(1080, quer[2] * 1.45)] : quer;
  const zoom = (hoch ? 1920 : 1080) / ausschnitt[2];
  const papier = { t: ab + Math.floor(s * 10 + 0.01) / 10 + 0.05, ab, saetze: SAETZE, zoom, spiel };
  return (
    <Schere>
      <Freeze frame={stand * 30}>
        <Spiel.Provider value={{ saetze, mal, papier }}>
          <Ausschnitt.Provider value={{ quer: ausschnitt, hoch: ausschnitt }}>
            <Bild />
          </Ausschnitt.Provider>
        </Spiel.Provider>
      </Freeze>
    </Schere>
  );
};

/** Clip aus einer Schnittfolge: { dauer, Clip } */
export function papierfilm(SCHNITT) {
  let ende = 0;
  const LINIE = SCHNITT.map(([bild, uhr, dauer, quer, ...rest]) => {
    const saetze = rest.find(Array.isArray) ?? [];
    const schritte = rest.find(Number.isFinite) ?? 5;
    const spiel = rest.find((r) => typeof r === 'object' && !Array.isArray(r)) ?? {};
    const ab = ende;
    ende = Math.round((ende + dauer) * 10) / 10;
    return { bild, uhr: [uhr].flat(), ab, dauer, quer, saetze, schritte, spiel };
  });

  /** [[wer, Text, von, bis, deutsch]] auf der Uhr des Films; aus: Bild, dessen Satz über einem Zwischenbild liegt */
  const SAETZE = LINIE.flatMap(({ bild, ab, saetze }) =>
    saetze.map(([i, los, aus = bild]) => {
      const { wer, text, deutsch, echt } = BILDER(aus).saetze[i];
      return [wer, text, ab + los, ab + los + echt, deutsch];
    }),
  );
  // Die Zeile geht spätestens mit der Einstellung, in der ihr Satz endet
  const ZEILEN = SAETZE.map(([, text, von, bis, deutsch]) => {
    const { ab, dauer: laenge } = LINIE.find((l) => l.ab + l.dauer > bis - 0.01);
    return {
      text: deutsch ? `${text} (${deutsch})` : text,
      von: von - 0.05,
      bis: Math.min(bis + 0.35, ab + laenge - 0.02),
    };
  });

  const Clip = () => (
    <AbsoluteFill style={{ background: '#0c231e' }}>
      <Papierfilter />
      {LINIE.map((l, i) => (
        <Sequence
          key={i}
          from={Math.round(l.ab * 30)}
          durationInFrames={Math.round(l.dauer * 30)}
          name={l.bild}
        >
          <Einstellung {...l} saetze={SAETZE} />
        </Sequence>
      ))}
      <Untertitel zeilen={ZEILEN} hochAb={150} />
    </AbsoluteFill>
  );
  return { dauer: ende, Clip };
}
