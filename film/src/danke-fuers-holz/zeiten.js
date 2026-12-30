// Zeiten des Clips „Danke fürs Holz“ in Sekunden. Grundraster: 120 Schläge pro Minute, also ein Schlag je halbe Sekunde.

// Beginn und Ende jedes Satzes, gemessen an der Aufnahme. Ändert sie sich, nur hier anpassen: Mund und Untertitel
// richten sich danach. formen: Mundbild ab der genannten Sekunde, eines je Laut.
export const SATZ = {
  biese: {
    von: 3.1,
    bis: 5.05,
    formen: [
      [3.1, 'sprechen_a'],
      [3.5, 'sprechen_e'],
      [3.7, 'neutral'],
      [3.85, 'sprechen_e'],
      [4.02, 'neutral'],
      [4.16, 'sprechen_e'],
      [4.38, 'neutral'],
      [4.46, 'sprechen_e'],
      [4.57, 'neutral'],
      [4.77, 'sprechen_o'],
      [4.86, 'neutral'],
    ],
    text: 'Ah, de biese Muff.',
  },
  noch: { von: 5.7, bis: 6.68, silben: 5, text: 'Brauchst du die noch?' },
  watt: {
    von: 18.2,
    bis: 20.97,
    // Mundform ab der genannten Sekunde nach Satzbeginn, gemessen an der Aufnahme
    formen: [
      [0, 'u'],
      [0.1, 'i'],
      [0.25, 'n'],
      [0.36, 'u'],
      [0.5, 'n'],
      [0.6, 'i'],
      [0.68, 'n'],
      [0.76, 'u'],
      [0.86, 'i'],
      [1, 'n'],
      [1.2, 'zu'],
      [1.41, 'u'],
      [1.47, 'i'],
      [1.53, 'n'],
      [1.56, 'i'],
      [1.62, 'n'],
      [1.68, 'i'],
      [1.95, 'ch'],
      [2.1, 'i'],
      [2.4, 'ch'],
    ],
    text: 'Watt soll dat werden, wenn et fertisch is?',
  },
  holz: { von: 22.7, bis: 23.96, silben: 3, text: 'Danke fürs Holz.' },
  jeff: { von: 25.05, bis: 26.02, silben: 2, text: 'Jeff dich.' },
  ihr: { von: 28, bis: 28.51, silben: 2, text: 'Un ihr?' },
  rein: { von: 28.9, bis: 29.57, silben: 2, text: 'Kommt rein!' },
};

// Leise Laute des Muffs, gemessen an der Mischung: ein „E“ im Licht, „O, O, O, O, A“ um die Latten
export const LAUTE = [
  { von: 2.72, bis: 3.05, laut: 'e' },
  { von: 8.3, bis: 8.6, laut: 'o' },
  { von: 8.8, bis: 9.15, laut: 'o' },
  { von: 9.3, bis: 9.62, laut: 'o' },
  { von: 9.7, bis: 10, laut: 'o' },
  { von: 10.05, bis: 10.46, laut: 'a' },
];

// Beginn der Einstellungen
export const SCHNITT = {
  licht: 2.5,
  kabel: 5.15,
  latten: 8,
  tragen: 10.5,
  bauen: 12.5,
  hammer: 13.5,
  banane: 14,
  kuh: 14.5,
  kette: 15,
  watt: 18.1,
  fertig: 21,
  dank: 22.5,
  stolz: 24.1,
  jeff: 24.9,
  schlag: 26.1,
  finale: 27.5,
  termin: 30,
};
// Die erste Latte fliegt auf „noch“, bevor jemand antworten kann
export const PLOPP = 6.5;
export const SCHLAG = 26.5;
