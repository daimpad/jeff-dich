import { AbsoluteFill, Sequence, useVideoConfig } from 'remotion';
import { Untertitel } from '../src/Untertitel.jsx';
import { useSekunde } from '../src/format.js';
import { BILDER } from '../src/musikwettbewerb/bilder.jsx';
import { MitFilm } from '../src/musikwettbewerb/film.jsx';
import { EINSTELLUNG } from '../src/musikwettbewerb/schnitte.js';
import { DAUER, SAETZE } from '../src/musikwettbewerb/zeiten.js';

// „Musikwettbewerb“ im Quer- und im Hochformat. Der Ton liegt nicht im Repo (npm run film -- musikwettbewerb quer --ton=…).
const AB = DAUER.map((_, i) => DAUER.slice(0, i).reduce((s, d) => s + d, 0));
export const dauer = AB.at(-1) + DAUER.at(-1);

// Das Echo steht schon als Schrift im Bild
const zeilen = SAETZE.filter(([, wer]) => wer !== 'Echo').map(([bild, , text, von, bis]) => ({
  text,
  von: AB[bild - 1] + von - 0.05,
  bis: AB[bild - 1] + Math.min(bis + 0.3, DAUER[bild - 1]),
}));

function Einstellung({ nummer }) {
  const Bild = BILDER[nummer - 1];
  const { quer, hoch, ...mehr } = EINSTELLUNG[nummer] ?? {};
  return (
    <MitFilm
      t={useSekunde()}
      dauer={DAUER[nummer - 1]}
      saetze={SAETZE.filter(([b]) => b === nummer)}
      schnitte={{ quer, hoch }}
      {...mehr}
    >
      <Bild />
    </MitFilm>
  );
}

export function Clip() {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: '#0b1113' }}>
      {DAUER.map((d, i) => (
        <Sequence
          key={i}
          layout="none"
          from={Math.round(AB[i] * fps)}
          durationInFrames={Math.round((AB[i] + d) * fps) - Math.round(AB[i] * fps)}
        >
          <Einstellung nummer={i + 1} />
        </Sequence>
      ))}
      <Untertitel zeilen={zeilen} />
    </AbsoluteFill>
  );
}
