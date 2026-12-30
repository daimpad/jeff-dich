import { AbsoluteFill, Sequence, useVideoConfig } from 'remotion';
import { Untertitel } from '../src/Untertitel.jsx';
import { useSekunde } from '../src/format.js';
import { BILDER } from '../src/gerd/bilder.jsx';
import { EIFER, GROLLEN, HUEPFT, TOENE, WORTE } from '../src/gerd/ereignisse.js';
import { DAUER, SAETZE } from '../src/gerd/zeiten.js';
import { MitLage } from '../src/weltstadt/lage.jsx';

// „Gerd“ im Quer- und im Hochformat. Der Ton liegt nicht im Repo (npm run film -- gerd quer --ton=…).
const AB = DAUER.map((_, i) => DAUER.slice(0, i).reduce((s, d) => s + d, 0));
export const dauer = AB.at(-1) + DAUER.at(-1);

const zeilen = SAETZE.map(([bild, , text, von, bis]) => ({
  bild,
  text,
  von: AB[bild - 1] + von - 0.05,
  bis: AB[bild - 1] + Math.min(bis + 0.3, DAUER[bild - 1]),
}));
// Auf dem Krater sitzen die Muffs da, wo im Hochformat sonst die Schrift steht
const aufKrater = ({ bild }) => bild >= 72 && bild <= 74;
/** Die Lippen folgen dem gesprochenen Satz, bei Oma also dem Platt */
const GESPROCHEN = SAETZE.map(([bild, wer, text, von, bis, lippen = text]) => [
  bild,
  wer,
  lippen,
  von,
  bis,
]);

function Einstellung({ nummer }) {
  const Bild = BILDER[nummer - 1];
  return (
    <MitLage
      t={useSekunde()}
      dauer={DAUER[nummer - 1]}
      saetze={GESPROCHEN.filter(([b]) => b === nummer)}
      nummer={nummer}
      toene={TOENE[nummer]}
      worte={WORTE[nummer]}
      grollen={GROLLEN[nummer]}
      eifer={EIFER[nummer]}
      huepft={HUEPFT.includes(nummer)}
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
      <Untertitel zeilen={zeilen.filter((z) => !aufKrater(z))} />
      <Untertitel zeilen={zeilen.filter(aufKrater)} hochAb={900} />
    </AbsoluteFill>
  );
}
