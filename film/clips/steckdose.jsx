import { AbsoluteFill, Sequence, useVideoConfig } from 'remotion';
import { Untertitel } from '../src/Untertitel.jsx';
import { useSekunde } from '../src/format.js';
import { BILDER } from '../src/steckdose/bilder.jsx';
import { DAUER, SAETZE } from '../src/steckdose/zeiten.js';
import { MitLage } from '../src/weltstadt/lage.jsx';

// „Eine Steckdose“ im Quer- und im Hochformat. Der Ton liegt nicht im Repo (npm run film -- steckdose quer --ton=…).
const AB = DAUER.map((_, i) => DAUER.slice(0, i).reduce((s, d) => s + d, 0));
export const dauer = AB.at(-1) + DAUER.at(-1);

const zeilen = SAETZE.map(([bild, , text, von, bis]) => ({
  text,
  von: AB[bild - 1] + von - 0.05,
  bis: AB[bild - 1] + Math.min(bis + 0.3, DAUER[bild - 1] - 0.04),
}));

function Einstellung({ nummer }) {
  const Bild = BILDER[nummer - 1];
  return (
    <MitLage
      t={useSekunde()}
      dauer={DAUER[nummer - 1]}
      saetze={SAETZE.filter(([b]) => b === nummer)}
    >
      <Bild />
    </MitLage>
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
          durationInFrames={Math.round(d * fps)}
        >
          <Einstellung nummer={i + 1} />
        </Sequence>
      ))}
      <Untertitel zeilen={zeilen} />
    </AbsoluteFill>
  );
}
