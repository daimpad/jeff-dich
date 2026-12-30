import { AbsoluteFill, Sequence, useVideoConfig } from 'remotion';
import { Untertitel } from '../src/Untertitel.jsx';
import { useSekunde } from '../src/format.js';
import { BILDER, GEGENSCHNITTE } from '../src/lost-in-translation/bilder.jsx';
import { DAUER, SAETZE } from '../src/lost-in-translation/zeiten.js';
import { MitLage } from '../src/weltstadt/lage.jsx';

// „Lost in Translation“ im Quer- und im Hochformat. Der Ton liegt nicht im Repo (npm run film -- lost-in-translation quer --ton=…).
const AB = DAUER.map((_, i) => DAUER.slice(0, i).reduce((s, d) => s + d, 0));
export const dauer = AB.at(-1) + DAUER.at(-1);

/** Lange Reden in lesbaren Stücken: Satz für Satz, zu lange Sätze am Komma. Die Zeit verteilt sich nach der Länge. */
const stuecke = (text) =>
  text
    .split(/(?<=[.!?…]) (?=\S)/)
    .flatMap((satz) => (satz.length > 78 ? satz.split(/(?<=,) /) : [satz]))
    .reduce((liste, teil) => {
      const vorher = liste.at(-1);
      if (vorher && vorher.length + teil.length < 62)
        return [...liste.slice(0, -1), `${vorher} ${teil}`];
      return [...liste, teil];
    }, []);
const zeilen = SAETZE.flatMap(([bild, , text, von, bis]) => {
  const teile = stuecke(text);
  const ganz = teile.reduce((s, teil) => s + teil.length, 0);
  let ab = von;
  return teile.map((teil, i) => {
    const ende = ab + ((bis - von) * teil.length) / ganz;
    const letztes = i === teile.length - 1;
    const zeile = {
      text: teil,
      von: AB[bild - 1] + ab - (i ? 0 : 0.05),
      bis: AB[bild - 1] + (letztes ? Math.min(ende + 0.3, DAUER[bild - 1]) : ende),
    };
    ab = ende;
    return zeile;
  });
});

function Einstellung({ nummer }) {
  const t = useSekunde();
  const Bild =
    GEGENSCHNITTE[nummer]?.find(([von, bis]) => t >= von && t < bis)?.[2] ?? BILDER[nummer - 1];
  return (
    <MitLage t={t} dauer={DAUER[nummer - 1]} saetze={SAETZE.filter(([b]) => b === nummer)}>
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
