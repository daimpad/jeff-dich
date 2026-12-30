import { createContext, useContext } from 'react';
import { random } from 'remotion';
import {
  gesichtBei,
  kopfBeimSprechen,
  lautspur,
  mundBei,
} from '../../../shared/brand/figuren/rigs/mimik.js';
import { gehen, poseFuer } from '../../../shared/brand/figuren/rigs/steuerung.js';
import { poseFuerFrontal } from '../../../shared/brand/figuren/rigs/steuerung-frontal.js';

/*
 * Zeit und Gespräch der laufenden Einstellung. Im Storyboard steht alles still (film: false, t = m = 0), im Film
 * läuft t ab dem Schnitt; m ist null in der Mitte der Einstellung, dort steht alles wie im Storyboard.
 */
const STILL = { film: false, t: 0, m: 0, u: 0, spur: () => [], saetze: [], laut: () => undefined };
const Lage = createContext(STILL);
export const useLage = () => useContext(Lage);

/** saetze: [Einstellung, wer, Text, von, bis] der laufenden Einstellung; alles Weitere steht so auch in useLage() */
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

export const phase = (n) => random(`phase-${n}`) * 6;

/** Im Film lebt jede Figur: Lidschläge, Blicke, kleine Kopfbewegung, Mund zur Stimme von wer. */
export const lebt = ({ film, t, spur }, n, blick, pose, wer) => {
  if (!film) return pose;
  const seitlich = blick === 'links' || blick === 'rechts';
  const haltung =
    pose === 'gehen'
      ? gehen(t / 1.25 + phase(n))
      : typeof pose === 'string'
        ? (seitlich ? poseFuer : poseFuerFrontal)(n, pose)
        : (pose ?? {});
  const laute = wer ? spur(wer) : [];
  const kopf =
    (haltung.kopf ?? 0) + 1.1 * Math.sin(t * 1.3 + phase(n)) + kopfBeimSprechen(n, t, laute);
  if (blick === 'hinten') return { ...haltung, kopf };
  const grund = { ...haltung.gesicht, ...(wer && { auf: 0 }) };
  return {
    ...haltung,
    kopf,
    gesicht: gesichtBei(n, t + phase(n), { grund, spur: verschoben(laute, phase(n)) }),
  };
};
const verschoben = (laute, um) => laute.map((l) => ({ ...l, von: l.von + um, bis: l.bis + um }));
