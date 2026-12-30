import { createContext, useContext } from 'react';
import { lautspur, mundBei } from '../../../shared/brand/figuren/rigs/mimik.js';

/*
 * Zeit und Gespräch der laufenden Einstellung. Im Storyboard steht alles still (film: false, t = m = 0), im Film
 * läuft t ab dem Schnitt; m ist null in der Mitte der Einstellung, dort steht alles wie im Storyboard.
 */
const STILL = { film: false, t: 0, m: 0, u: 0, spur: () => [], saetze: [], laut: () => undefined };
const Lage = createContext(STILL);
export const useLage = () => useContext(Lage);

/** saetze: [Einstellung, wer, Text, von, bis] der laufenden Einstellung; weitere Angaben gibt useLage() mit aus */
export function MitLage({ t, dauer, saetze, children, ...mehr }) {
  const spur = (wer) =>
    saetze.filter((s) => s[1] === wer).flatMap(([, , text, von, bis]) => lautspur(text, von, bis));
  const wert = {
    ...mehr,
    film: true,
    t,
    dauer,
    m: t - dauer / 2,
    u: t / dauer,
    spur,
    saetze,
    /** Mundöffnung 0 bis 1 */
    laut: (wer) => Math.min(1, (mundBei(spur(wer), t).auf ?? 0) * 1.5),
    /** Ende des letzten Satzes */
    ende: Math.max(0, ...saetze.map((s) => s[4])),
  };
  return <Lage.Provider value={wert}>{children}</Lage.Provider>;
}

/** Lidschlag 0 bis 1 für alles, was keine Bibliotheksfigur ist */
export const blinzeln = (t, versatz = 0) => {
  const s = ((t + versatz) % 3.4) / 0.24;
  return s > 1 ? 0 : Math.sin(Math.PI * s);
};
