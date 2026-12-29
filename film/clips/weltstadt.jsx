import { AbsoluteFill, Sequence, useVideoConfig } from 'remotion';
import { Untertitel } from '../src/Untertitel.jsx';
import { useFormat, useSekunde } from '../src/format.js';
import { FARBE } from '../src/schrift.js';
import { BILDER } from '../src/weltstadt/bilder.jsx';
import { MitLage } from '../src/weltstadt/lage.jsx';
import { Schnitt } from '../src/weltstadt/schnitt.jsx';
import { DAUER, SAETZE, TAFELN } from '../src/weltstadt/zeiten.js';

// „Weltstadt“, erste bewegte Fassung im Quer- und im Hochformat. Der Ton liegt nicht im Repo (npm run film -- weltstadt quer --ton=…).
const AB = DAUER.map((_, i) => DAUER.slice(0, i).reduce((s, d) => s + d, 0));
export const dauer = AB.at(-1) + DAUER.at(-1);

const zeilen = SAETZE.map(([bild, , text, von, bis]) => ({
  text,
  von: AB[bild - 1] + von - 0.05,
  bis: AB[bild - 1] + Math.min(bis + 0.3, DAUER[bild - 1]),
}));

function Einstellung({ nummer }) {
  const Bild = BILDER[nummer - 1];
  const t = useSekunde();
  const tafel = TAFELN[nummer];
  const hoch = useFormat() === 'hoch';
  return (
    <MitLage t={t} dauer={DAUER[nummer - 1]} saetze={SAETZE.filter(([b]) => b === nummer)}>
      <Schnitt nummer={nummer}>
        <Bild />
      </Schnitt>
      {tafel && t < 2.4 && (
        <div
          style={{
            position: 'absolute',
            left: hoch ? 120 : 70,
            top: hoch ? 160 : 60,
            fontFamily: 'Alata',
            fontSize: 58,
          }}
        >
          <span style={{ background: FARBE.gruen, color: FARBE.gold, padding: '0.1em 0.45em' }}>
            {tafel}
          </span>
        </div>
      )}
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
