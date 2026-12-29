import { createContext, useContext } from 'react';
import { useSekunde } from '../format.js';

/*
 * Ein Bild, zwei Fassungen: Im Storyboard steht es still, im Film läuft dieselbe Zeichnung.
 * Der Film legt { dauer, saetze } um das Bild, im Storyboard fehlt das.
 */
export const Lauf = createContext(null);

const klemme = (v) => Math.min(1, Math.max(0, v));
/** Von a nach b zwischen den Sekunden von und bis, weich angefahren und gebremst */
export const zug = (t, von, bis, a, b) => {
  const u = klemme((t - von) / (bis - von));
  return a + (b - a) * u * u * (3 - 2 * u);
};
/** Dasselbe gleichmäßig */
export const gerade = (t, von, bis, a, b) => a + (b - a) * klemme((t - von) / (bis - von));

export function useLauf() {
  const lauf = useContext(Lauf);
  const t = useSekunde();
  if (!lauf) return { film: false, t: 0, spricht: () => false };
  return {
    film: true,
    t,
    dauer: lauf.dauer,
    spricht: (wer) => lauf.saetze.some((s) => s.wer === wer && t >= s.von && t < s.bis),
    redet: (wer) => lauf.saetze.some((s) => s.wer === wer),
  };
}

const MARKE = Symbol('von');
/** Wert, der im Storyboard feststeht und im Film aus der Zeit kommt: x={von(300, (t) => 100 + 80 * t)} */
export const von = (bild, film) => ({ [MARKE]: true, bild, film });

/** Macht aus einem Bauteil eines, das `von()`-Werte versteht. da: (t) => im Film sichtbar oder nicht */
export const lebt = (Bauteil) =>
  function Lebt({ da, ...angaben }) {
    const lauf = useLauf();
    if (lauf.film && da && !da(lauf.t, lauf)) return null;
    const fertig = Object.fromEntries(
      Object.entries(angaben).map(([k, w]) => [
        k,
        w?.[MARKE] ? (lauf.film ? w.film(lauf.t, lauf) : w.bild) : w,
      ]),
    );
    return <Bauteil {...fertig} />;
  };

const zahl = (name) => [...name].reduce((s, b) => (s * 31 + b.charCodeAt(0)) % 997, 7);
/** Offener Mund beim Sprechen, 0 bis 1: ungleiche, kleine Bewegungen */
export const mundauf = (t) => Math.abs(Math.sin(t * 11.3) * 0.7 + Math.sin(t * 17.9) * 0.3);

/** Haltung im Film: atmen, blinzeln, beim Sprechen Mund und Kopf bewegen */
export function belebe(pose, name, lauf) {
  if (!lauf.film || !pose || typeof pose !== 'object') return pose;
  const { t } = lauf;
  const eigen = zahl(name);
  const spricht = lauf.spricht(name);
  const g = pose.gesicht ?? {};
  const blinzelt = (t + eigen * 0.37) % (2.9 + (eigen % 7) * 0.23) < 0.13;
  const arm = Math.sin(t * 1.9 + eigen) * 1.6 + (spricht ? Math.sin(t * 4.3) * 3.5 : 0);
  const mit = (k) => (pose[k] === undefined ? {} : { [k]: pose[k] + arm });
  return {
    ...pose,
    kopf:
      (pose.kopf ?? 0) + Math.sin(t * 1.3 + eigen) * 1.2 + (spricht ? Math.sin(t * 5.1) * 1.8 : 0),
    ...mit('unterarm_fern'),
    ...mit('unterarm_links'),
    ...mit('unterarm_rechts'),
    gesicht: {
      ...g,
      ...(spricht ? { auf: 0.08 + 0.42 * mundauf(t) } : lauf.redet(name) ? { auf: 0 } : {}),
      ...(blinzelt ? { lid: 1 } : {}),
    },
  };
}
const MUND = {
  klein: ['laut_a', 'mund_zu', 'laut_e', 'mund_i', 'laut_o', 'mund_u'],
  breit: ['mund_a', 'mund_zu', 'mund_e', 'mund_m', 'mund_o', 'mund_zu'],
};
/** Bild eines Muffs im Film: Mundbilder beim Sprechen, sonst Mund zu, wenn er im Bild noch etwas sagt */
export function muffbild(bild, wer, lauf) {
  if (!lauf.film || !bild) return bild;
  if (lauf.spricht(wer)) return MUND[wer][Math.floor(lauf.t * 8.5) % 6];
  if (!lauf.redet(wer)) return bild;
  return bild.startsWith('laut') ? 'mund_zu' : bild.replace('meckert', 'beleidigt');
}
