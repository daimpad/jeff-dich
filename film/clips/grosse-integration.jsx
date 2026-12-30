import { AbsoluteFill, Sequence, useVideoConfig } from 'remotion';
import { Untertitel } from '../src/Untertitel.jsx';
import { BILDER } from '../src/grosse-integration/bilder.jsx';
import { Spiel } from '../src/grosse-integration/spiel.jsx';
import { DAUER, SAETZE, ZEILEN } from '../src/grosse-integration/zeiten.js';

// „Die große Integration“ im Quer- und im Hochformat. Der Ton liegt nicht im Repo.
const AB = DAUER.map((_, i) => DAUER.slice(0, i).reduce((s, d) => s + d, 0));
export const dauer = AB.at(-1) + DAUER.at(-1);

const zeilen = ZEILEN.map(([bild, text, von, bis]) => ({
  text,
  von: AB[bild - 1] + von - 0.04,
  bis: AB[bild - 1] + Math.min(bis, DAUER[bild - 1]) - 0.04,
}));
const SPIEL = DAUER.map((d, i) => ({
  nummer: i + 1,
  dauer: d,
  saetze: SAETZE.filter(([bild]) => bild === i + 1).map(([, wer, text, von, bis]) => ({
    wer,
    text,
    von,
    bis,
  })),
}));

export function Clip() {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: '#0b1113' }}>
      {BILDER.map((Bild, i) => {
        const von = Math.round(AB[i] * fps);
        return (
          <Sequence
            key={i}
            layout="none"
            from={von}
            durationInFrames={Math.round((AB[i] + DAUER[i]) * fps) - von}
          >
            <Spiel.Provider value={SPIEL[i]}>
              <Bild />
            </Spiel.Provider>
          </Sequence>
        );
      })}
      <Untertitel zeilen={zeilen} />
    </AbsoluteFill>
  );
}
