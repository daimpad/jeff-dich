import {
  ANHALTEWEG,
  GANGARTEN,
  GANG_JE_FIGUR,
  anhalten,
  beinmasse,
  schreiten,
  schrittweg,
} from '../../shared/brand/figuren/rigs/gangarten.js';
import { hoeheVon } from '../../shared/brand/figuren/rigs/groessen.js';
import { Figur, EINHEITEN } from './Figur.jsx';
import { Staub } from './Staub.jsx';
import { useSekunde } from './format.js';

/**
 * Plant einen Gang von A nach B, ein Schritt je Schlag. Die Schrittweite passt sich dem Weg an, die Füße
 * rutschen deshalb nie. Liefert die Zeiten, zu denen ein Fuß aufsetzt (für Ton und Kamera), und das Ende.
 */
export function gangplan({ art, von, bis, start = 0, bpm = 110, hoehe = 480 }) {
  const mass = hoehe / EINHEITEN;
  const weg = Math.abs(bis - von) / mass;
  const schritte = Math.max(2, Math.round((weg / GANGARTEN[art].weite - ANHALTEWEG) * 2));
  const weite = weg / (schritte / 2 + ANHALTEWEG);
  const schlag = 60 / bpm;
  const richtung = bis < von ? -1 : 1;
  const tritte = Array.from({ length: schritte }, (_, i) => {
    const n = i + 1;
    const vorn = (weite * GANGARTEN[art].stand) / 2 + 30 - 35 * (GANGARTEN[art].lot ?? 0);
    return {
      sek: start + n * schlag,
      x: von + richtung * mass * (weite * schrittweg(art, n / 2) + vorn),
    };
  });
  return { mass, schritte, weite, schlag, richtung, tritte, ende: start + (schritte + 1) * schlag };
}

/** Lage der Körpermitte zur Zeit t, etwa damit die Kamera mitgeht. */
export function gangort(gang, t) {
  const { mass, schritte, weite, schlag, richtung } = gangplan(gang);
  const n = Math.max(0, (t - (gang.start ?? 0)) / schlag);
  const weg =
    n < schritte
      ? schrittweg(gang.art, n / 2)
      : schritte / 2 + ANHALTEWEG * weich(Math.min(1, n - schritte));
  return gang.von + richtung * mass * weite * weg;
}
const weich = (u) => u * u * (3 - 2 * u);

/** Gang einer Figur: { name, von, bis, start, bpm, hoehe }, ohne `art` geht sie wie im Alltag. */
export const gangVon = ({ name, ...gang }) => ({
  art: GANG_JE_FIGUR[name],
  hoehe: hoeheVon(name, 480),
  ...gang,
});

/** Gehende Bandfigur mit Staub an den Füßen. Bleibt am Ende in der Pose danach stehen. licht wie bei Figur. */
export function Geher({ name, y, danach, gang, staub, licht }) {
  const t = useSekunde();
  const { schritte, weite, schlag, richtung, tritte } = gangplan(gang);
  const n = Math.max(0, (t - (gang.start ?? 0)) / schlag);
  const pose = (svg) => {
    const masse = beinmasse(svg);
    return n < schritte
      ? schreiten(masse, gang.art, n / 2, weite)
      : anhalten(masse, gang.art, schritte / 2, n - schritte, danach, weite);
  };
  return (
    <>
      <Figur
        name={name}
        nach={richtung < 0 ? 'links' : 'rechts'}
        x={gangort(gang, t)}
        y={y}
        hoehe={gang.hoehe ?? 480}
        pose={pose}
        licht={licht}
      />
      {tritte.map((tritt) => (
        <Staub
          key={tritt.sek}
          x={tritt.x}
          y={y}
          alter={t - tritt.sek}
          wucht={gang.art === 'stampfen' ? 1.7 : 0.45}
          farbe={staub}
        />
      ))}
    </>
  );
}
