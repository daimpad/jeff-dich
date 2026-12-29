/*
 * Fortbewegung der beiden Muffs. Sie haben keine Beine: Es bewegt sich immer nur ein Ende, das andere haftet am
 * Boden. So rutscht nichts, und beide bleiben auf der Standlinie. Rückgabe { x, quetsch } für <Muff>, x ab 0 nach rechts;
 * quetsch gehört zur Breite, weil <Muff> breiter wird, wenn er flacher wird.
 */
const weich = (u) => u * u * (3 - 2 * u);
const klemme = (v) => Math.min(1, Math.max(0, v));

/** Halbe Körperbreite bei mass 1, gemessen an der Seitenansicht. */
export const HALB = { muff: 190, 'breider-muff': 330 };

/** Ein Schub: erst strecken (Hinterteil haftet), dann nachziehen (Vorderteil haftet). u von 0 bis 1. */
function schub(u, halb, schmal, breit, strecken) {
  const w =
    u < strecken
      ? schmal + (breit - schmal) * weich(u / strecken)
      : breit - (breit - schmal) * weich((u - strecken) / (1 - strecken));
  const hinten = -halb * schmal;
  const x = u < strecken ? hinten + halb * w : hinten + 2 * halb * breit - halb * w;
  return { x, quetsch: 1 / w ** 2 };
}

/** De breide Muff kriecht wie eine Schnecke, ein Schub dauert 2,4 Sekunden. */
export function kriechen(t, mass = 1, { dauer = 2.4, schmal = 0.94, breit = 1.14 } = {}) {
  const halb = HALB['breider-muff'] * mass;
  const n = Math.floor(t / dauer);
  const { x, quetsch } = schub(t / dauer - n, halb, schmal, breit, 0.55);
  return { x: x + n * 2 * halb * (breit - schmal), quetsch };
}

/** Der kleine Muff huscht wie eine Staubflocke im Luftzug: drei schnelle Rucke, dann hält er an und sieht sich um. */
export function huschen(
  t,
  mass = 1,
  { ruck = 0.3, rucke = 3, pause = 1.5, schmal = 0.9, breit = 1.2 } = {},
) {
  const halb = HALB.muff * mass;
  const runde = rucke * ruck + pause;
  const n = Math.floor(t / runde);
  const inRunde = t - n * runde;
  const k = Math.min(rucke, Math.floor(inRunde / ruck));
  const schritt = 2 * halb * (breit - schmal);
  const { x, quetsch } = schub(k < rucke ? inRunde / ruck - k : 0, halb, schmal, breit, 0.4);
  return {
    x: x + (n * rucke + k) * schritt,
    quetsch,
    haelt: k === rucke,
    ruhe: klemme((inRunde - rucke * ruck) / pause),
  };
}

/** Zum Vergleich: gleiten wie ein Gespenst, gleichmäßig und mit leichtem Wabern. */
export const gleiten = (t, tempo, phase = 0) => ({
  x: t * tempo,
  quetsch: 1 + 0.07 * Math.sin(t * 4.2 + phase),
});
