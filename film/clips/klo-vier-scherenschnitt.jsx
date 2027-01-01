import { AbsoluteFill, Freeze, Sequence } from 'remotion';
import { Papierfilter } from '../src/scherenschnitt.jsx';
import { Untertitel } from '../src/Untertitel.jsx';
import { useFormat, useSekunde } from '../src/format.js';
import { BILDER } from '../src/klo-vier/film.jsx';
import { Schere } from '../src/klo-vier/papier.jsx';
import { SCHNITT } from '../src/klo-vier/schnitt-papier.js';
import { Ausschnitt, Spiel } from '../src/klo-vier/spiel.jsx';

/*
 * „Klo vier ist Lissabon“ als Scherenschnitt, erste Hälfte zur Probe (Damian, 1.1.2027). Bilder und Sätze wie im Film,
 * Schnittfolge in schnitt-papier.js. Die Zeichnungen schneidet vor dem Rendern papierdateien.mjs im Bündel zu.
 */
let ende = 0;
const LINIE = SCHNITT.map(([bild, uhr, dauer, quer, saetze = [], schritte = 5]) => {
  const ab = ende;
  ende = Math.round((ende + dauer) * 10) / 10;
  return { bild, uhr: [uhr].flat(), ab, dauer, quer, saetze, schritte };
});
export const dauer = ende;

/** [[wer, Text, von, bis, deutsch]] auf der Uhr des Films */
const SAETZE = LINIE.flatMap(({ bild, ab, saetze }) =>
  saetze.map(([i, los]) => {
    const { wer, text, deutsch, echt } = BILDER(bild).saetze[i];
    return [wer, text, ab + los, ab + los + echt, deutsch];
  }),
);
// Die Zeile geht spätestens mit der Einstellung, in der ihr Satz endet
const ZEILEN = SAETZE.map(([, text, von, bis, deutsch]) => {
  const { ab, dauer: laenge } = LINIE.find((l) => l.ab + l.dauer > bis - 0.01);
  return {
    text: deutsch ? `${text} (${deutsch})` : text,
    von: von - 0.05,
    bis: Math.min(bis + 0.35, ab + laenge),
  };
});

const Einstellung = ({ bild, uhr: [von, bis], ab, dauer: laenge, quer, schritte }) => {
  const s = useSekunde();
  const hoch = useFormat() === 'hoch';
  const { Bild, mal, saetze } = BILDER(bild);
  const anteil = Math.floor(s * schritte + 0.01) / schritte / laenge;
  const stand = bis === undefined ? von : von + (bis - von) * anteil;
  // Im Hochformat vorläufig derselbe Blickpunkt mit mehr Höhe
  const ausschnitt = hoch ? [quer[0], quer[1], Math.min(1080, quer[2] * 1.45)] : quer;
  const zoom = (hoch ? 1920 : 1080) / ausschnitt[2];
  const papier = { t: ab + Math.floor(s * 10 + 0.01) / 10 + 0.05, saetze: SAETZE, zoom };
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

export const Clip = () => (
  <AbsoluteFill style={{ background: '#0c231e' }}>
    <Papierfilter />
    {LINIE.map((l, i) => (
      <Sequence
        key={i}
        from={Math.round(l.ab * 30)}
        durationInFrames={Math.round(l.dauer * 30)}
        name={l.bild}
      >
        <Einstellung {...l} />
      </Sequence>
    ))}
    <Untertitel zeilen={ZEILEN} hochAb={150} />
  </AbsoluteFill>
);
