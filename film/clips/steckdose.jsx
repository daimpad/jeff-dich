import { AbsoluteFill, Sequence } from 'remotion';
import { Untertitel } from '../src/Untertitel.jsx';
import { useSekunde } from '../src/format.js';
import { BILDER, ZWISCHENBILDER } from '../src/steckdose/bilder.jsx';
import PLAN from '../src/steckdose/schnitt.json';
import { MitLage } from '../src/weltstadt/lage.jsx';

// „Eine Steckdose“ im Quer- und im Hochformat. Der Ton liegt nicht im Repo (npm run film -- steckdose quer --ton=…).
export const dauer = PLAN.n / 30;

/**
 * Ein Schnitt. Eine Zahl in `bild` ist eine Einstellung aus BILDER: Ihre Zeit läuft ab `start` durch, auch wenn
 * dazwischen etwas anderes zu sehen ist (t0: späterer Einstieg, tempo: Zeitraffer, ruhe: Zuhörer stehen still). Ein Name ist ein Zwischenbild ab null.
 */
function Schnitt({ schnitt }) {
  const { bild, ab, n, start, laenge, t0 = 0, tempo = 1, kamera, ruhe, ...mehr } = schnitt;
  const s = useSekunde();
  const eigen = typeof bild === 'string' || bild !== schnitt.szene;
  const Bild = ZWISCHENBILDER[bild] ?? BILDER[bild - 1];
  const null0 = (eigen ? ab : start) / 30;
  const zeit = (sek) => (sek - null0) * tempo + t0;
  return (
    <MitLage
      t={zeit(ab / 30 + s)}
      dauer={((eigen ? n : laenge) / 30) * tempo + t0}
      kamera={kamera}
      ruhe={ruhe}
      saetze={PLAN.saetze
        .filter(([, , von, bis]) => bis > start / 30 && von < (start + laenge) / 30)
        .map(([wer, text, von, bis]) => [0, wer, text, zeit(von), zeit(bis)])}
    >
      <Bild {...mehr} />
    </MitLage>
  );
}

export const Clip = () => (
  <AbsoluteFill style={{ background: '#0b1113' }}>
    {PLAN.schnitte.map((s) => (
      <Sequence key={s.ab} layout="none" from={s.ab} durationInFrames={s.n}>
        <Schnitt schnitt={s} />
      </Sequence>
    ))}
    <Untertitel
      zeilen={PLAN.saetze.map(([, text, von, bis]) => ({ text, von, bis: bis + 0.04 }))}
      hochAb={150}
    />
  </AbsoluteFill>
);
