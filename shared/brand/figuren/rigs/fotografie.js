/**
 * Historische Figuren beim Festival: wie eine alte Fotografie, in Braun- und Cremetönen mit goldenem Schein.
 * Regel dazu: REGELN.md, Abschnitt 4. Umgefärbt wird der Text des SVG vor dem Einfügen, Gelenke und Gesicht bleiben beweglich.
 *
 *   figurfeld.innerHTML = alsFotografie(await antwort.text());
 *   figurfeld.style.filter = SCHEIN;
 */

/** Figuren mit einer zweiten Erscheinung als Rückkehrer. Ihre eigenen Farben gelten in Szenen aus ihrer Zeit. */
export const HISTORISCH = new Set([
  'mausefallenkraemer',
  'auswanderer',
  'auswanderin',
  'auswanderkind',
]);

export const SCHEIN =
  'drop-shadow(0 0 3px rgb(255 199 82 / 0.85)) drop-shadow(0 0 11px rgb(255 199 82 / 0.6))';

const DUNKEL = [38, 24, 14];
const HELL = [255, 236, 190];

/** stark: Anteil des Brauntons von 0 bis 1, der Rest bleibt die eigene Farbe. */
export function alsFotografie(text, stark = 0.82) {
  return text.replace(/((?:fill|stroke)=")#([0-9A-Fa-f]{6})"/g, (_, vor, hex) => {
    const farbe = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
    const hell = (0.3 * farbe[0] + 0.59 * farbe[1] + 0.11 * farbe[2]) / 255;
    const ton = Math.min(1, hell * 1.18 + 0.05);
    const neu = farbe.map((f, i) =>
      Math.round(f * (1 - stark) + (DUNKEL[i] + (HELL[i] - DUNKEL[i]) * ton) * stark),
    );
    return `${vor}#${neu.map((f) => f.toString(16).padStart(2, '0')).join('')}"`;
  });
}
