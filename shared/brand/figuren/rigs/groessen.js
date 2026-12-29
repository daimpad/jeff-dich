/**
 * Körpergrößen aller Figuren im Verhältnis zueinander, 1 = wie gezeichnet. Gilt überall, wo mehrere Figuren in einem Bild stehen.
 * Skaliert wird die ganze Figur um ihre Standlinie, die Proportionen bleiben. Regel dazu: REGELN.md, Abschnitt 4.
 */
export const GROESSE = {
  // die Größten
  gitarrist: 1.12,
  schlagzeuger: 1.1,
  dreadfigur: 1.09,
  baerenfigur: 1.12,
  festivalfigur: 1.07,
  // dazwischen
  lederfigur: 1.02,
  bartfigur: 1,
  tollenfigur: 0.98,
  wuschelfigur: 0.96,
  blondfigur: 0.95,
  saengerin: 0.95,
  elfe: 0.95,
  rotfigur: 0.93,
  grossauge: 0.93,
  tuerkisfigur: 0.92,
  bassistin: 0.92,
  fotofigur: 0.9,
  rapfigur: 0.89,
  // die Kleinen
  brillenfigur: 0.83,
  pinkfigur: 0.74,
  // historische Figuren
  mausefallenkraemer: 0.97,
  auswanderer: 0.96,
  auswanderin: 0.9,
  auswanderkind: 0.62,
};

export const GROESSTE = Math.max(...Object.values(GROESSE));

/** Höhe einer Figur in der Szene. basis: Höhe, die eine Figur mit dem Wert 1 dort hätte. */
export const hoeheVon = (name, basis) => basis * (GROESSE[name] ?? 1);
