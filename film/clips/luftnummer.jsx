import { AbsoluteFill, Sequence, useVideoConfig } from 'remotion';
import { Untertitel } from '../src/Untertitel.jsx';
import { useSekunde } from '../src/format.js';
import { BILDER, Ernst, Kenner } from '../src/luftnummer/bilder.jsx';
import { KAMERA } from '../src/luftnummer/kamera.js';
import { DAUER, SAETZE } from '../src/luftnummer/zeiten.js';
import { MitLage } from '../src/weltstadt/lage.jsx';

// „Luftnummer“ im Quer- und im Hochformat. Der Ton liegt nicht im Repo (npm run film -- luftnummer quer --ton=…).
const AB = DAUER.map((_, i) => DAUER.slice(0, i).reduce((s, d) => s + d, 0));
export const dauer = AB.at(-1) + DAUER.at(-1);

/** Hier säßen die Untertitel im Hochformat oben auf den Gesichtern, darum stehen sie tiefer */
const TIEFER = { 5: 1380, 6: 880, 45: 1380, 62: 1380, 69: 1380 };
const zeilen = SAETZE.map(([bild, , text, von, bis]) => ({
  hochAb: TIEFER[bild] ?? 280,
  text,
  von: AB[bild] + von - 0.05,
  bis: AB[bild] + Math.min(bis + 0.3, DAUER[bild]),
}));

/** Zwischenschnitte: Bild, Einschub, von Satz bis Satz (Nummer im Bild) */
const EINSCHUB = {
  4: [
    [Kenner, 1, 2],
    [Kenner, 3, 5],
  ],
  14: [[Ernst, 2, 3]],
};

function Einstellung({ nummer }) {
  const t = useSekunde();
  const saetze = SAETZE.filter(([b]) => b === nummer);
  const beginn = (k) => (saetze[k]?.[3] ?? DAUER[nummer] + 1) - 0.12;
  const dran = EINSCHUB[nummer]?.find(([, a, b]) => t >= beginn(a) && t < beginn(b));
  const Bild = dran?.[0] ?? BILDER[nummer];
  return (
    <MitLage
      t={t}
      dauer={DAUER[nummer]}
      saetze={saetze}
      kamera={KAMERA[dran ? `${nummer}-einschub` : nummer]}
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
          durationInFrames={Math.round((AB[i] + d) * fps) - Math.round(AB[i] * fps)}
        >
          <Einstellung nummer={i} />
        </Sequence>
      ))}
      {[280, 880, 1380].map((ab) => (
        <Untertitel key={ab} zeilen={zeilen.filter((z) => z.hochAb === ab)} hochAb={ab} />
      ))}
    </AbsoluteFill>
  );
}
