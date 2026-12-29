import { AbsoluteFill, Freeze } from 'remotion';
import { Termin } from '../src/Termin.jsx';
import { EINSTELLUNGEN } from '../src/klo-vier/einstellungen.jsx';
import { ABLAUF } from '../src/klo-vier/film.jsx';
import { Ausschnitt, Spiel } from '../src/klo-vier/spiel.jsx';
import { useSekunde } from '../src/format.js';

// Storyboard: je Sekunde das Standbild einer Einstellung. Kein Clip zum Veröffentlichen.
export const dauer = EINSTELLUNGEN.length;

export function Clip() {
  const nr = Math.min(EINSTELLUNGEN.length - 1, Math.floor(useSekunde()));
  const { Bild, name, mal, sek, quer, hoch } = EINSTELLUNGEN[nr];
  const teil = ABLAUF.find((a) => a.Bild === Bild && a.mal === mal);
  return (
    <AbsoluteFill style={{ background: '#0b1113' }}>
      <Freeze frame={Math.round(sek * 30)}>
        <Spiel.Provider value={{ saetze: teil?.saetze ?? [], mal }}>
          <Ausschnitt.Provider value={{ quer, hoch }}>
            <Bild />
          </Ausschnitt.Provider>
          {name === 'Totale' && <Termin zeilen={['27. bis 29.', 'August 2027']} ab={0.6} />}
        </Spiel.Provider>
      </Freeze>
    </AbsoluteFill>
  );
}
