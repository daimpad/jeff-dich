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
  sickelzahn: 1.03,
  lederfigur: 1.02,
  pfauenfigur: 1,
  bartfigur: 1,
  tollenfigur: 0.98,
  wuschelfigur: 0.96,
  blondfigur: 0.95,
  saengerin: 0.95,
  elfe: 0.95,
  spiegelfigur: 0.95,
  rotfigur: 0.93,
  grossauge: 0.93,
  tuerkisfigur: 0.92,
  bassistin: 0.92,
  fotofigur: 0.9,
  rapfigur: 0.89,
  // Dorfbewohner
  buergermeister: 0.9,
  sparkassenleitung: 0.92,
  baecker: 0.92,
  handwerkerin: 0.93,
  lehrer: 1.04,
  altenpfleger: 0.92,
  oma: 0.96,
  tierforscherin: 0.94,
  direktorin: 0.98,
  wirtin: 0.89,
  baeuerin: 0.92,
  bauer: 0.95,
  foersterin: 1,
  steinbrucharbeiter: 0.9,
  'polizist-1': 0.92,
  'polizist-2': 1.05,
  polizistin: 0.93,
  feuerwehrfrau: 0.95,
  feuerwehrmann: 0.93,
  sanitaeter: 1,
  sanitaeterin: 0.84,
  'buerger-1': 0.93,
  'buerger-2': 0.97,
  'buerger-3': 0.88,
  'buerger-4': 0.86,
  'buerger-5': 1.05,
  'buerger-6': 0.86,
  'kind-1': 0.78,
  'kind-2': 0.74,
  'crew-1': 0.9,
  'crew-2': 1.02,
  'crew-3': 0.86,
  'crew-4': 0.86,
  'crew-5': 0.84,
  // die Kleinen
  brillenfigur: 0.83,
  pinkfigur: 0.74,
  // Reisende
  pilotin: 0.94,
  zahnputzer: 0.99,
  braut: 0.93,
  'braut-2': 0.96,
  // Superfans
  punkfan: 1.03,
  corefan: 0.9,
  // „Der Reifen“: Ufo-Familie und Sonderkommission
  ufomutter: 0.97,
  ufovater: 0.98,
  ufokind: 0.7,
  kommissarin: 0.95,
  kommissar: 1.05,
  // „Die große Integration“
  nachbar: 0.99,
  nachbarin: 0.92,
  nachbarssohn: 0.78,
  physiklehrerin: 0.93,
  grossvater: 0.97,
  kursjunge: 0.7,
  // historische Figuren
  mausefallenkraemer: 0.97,
  auswanderer: 0.96,
  auswanderin: 0.9,
  auswanderkind: 0.62,
};

export const GROESSTE = Math.max(...Object.values(GROESSE));

/** Höhe einer Figur in der Szene. basis: Höhe, die eine Figur mit dem Wert 1 dort hätte. */
export const hoeheVon = (name, basis) => basis * (GROESSE[name] ?? 1);
