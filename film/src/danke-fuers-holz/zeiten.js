// Zeiten des Clips „Danke fürs Holz“ in Sekunden. Grundraster: 120 Schläge pro Minute, also ein Schlag je halbe Sekunde.

// Beginn und Ende jedes Satzes, gemessen an der Aufnahme. Ändert sie sich, nur hier anpassen: Mund und Untertitel
// richten sich danach. formen: Mundbild ab der genannten Sekunde, eines je Laut.
export const SATZ = {
  joode: {
    von: 3.1,
    bis: 5.05,
    formen: [
      [3.1, 'sprechen_a'],
      [3.6, 'sprechen_e'],
      [3.74, 'neutral'],
      [3.83, 'sprechen_e'],
      [4.08, 'sprechen_e'],
      [4.16, 'sprechen_o'],
      [4.42, 'sprechen_e'],
      [4.54, 'neutral'],
      [4.64, 'sprechen_o'],
      [4.86, 'neutral'],
    ],
    text: 'Ah, der joode Muff.',
  },
  noch: { von: 5.7, bis: 6.68, silben: 5, text: 'Brauchst du die noch?' },
  watt: {
    von: 15.2,
    bis: 17.92,
    // Watt soll dat werden, wenn et fertisch is?
    formen: 'u i n u n i n u i n zu u i n i n i i ch i ch'.split(' '),
    text: 'Watt soll dat werden, wenn et fertisch is?',
  },
  jeff: { von: 20.6, bis: 21.57, silben: 2, text: 'Jeff dich.' },
  ihr: { von: 22.5, bis: 23.01, silben: 2, text: 'Un ihr?' },
  rein: { von: 23.4, bis: 24.07, silben: 2, text: 'Kommt rein!' },
};

// Leise Laute des Muffs, gemessen an der Mischung: ein „E“ im Licht, „O, O, O, O, A“ um die Latten
export const LAUTE = [
  { von: 2.72, bis: 2.97, laut: 'e' },
  { von: 8.3, bis: 8.56, laut: 'o' },
  { von: 8.8, bis: 9.06, laut: 'o' },
  { von: 9.3, bis: 9.56, laut: 'o' },
  { von: 9.7, bis: 9.97, laut: 'o' },
  { von: 10.05, bis: 10.44, laut: 'a' },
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
  watt: 15.1,
  fertig: 18,
  jeff: 20.45,
  finale: 22,
};
export const PLOPP = 7.5;
export const SCHLAG = 20;
export const TERMIN_AB = 23.6;
