/*
 * Schnitte und Stimmung je Einstellung im Film, Schlüssel ist die Nummer der Einstellung (ab 1).
 * quer, hoch: [ab Sekunde, x, y, Höhe, Endhöhe, End-x, End-y]; nur [ab] zeigt den Ausschnitt des Storyboards.
 * takt: Sekunden je Schlag, wenn Musik läuft. laune: 'jubel' oder 'starr'. kaut: wer isst. hieb: Zeitpunkt eines
 * einzelnen Trommelschlags. zweier: bewegt sich auf Zweien, siehe film.jsx. wut: Der kleine Muff bebt beim Sprechen.
 */
/** Sekunden je Schlag, dieselben Werte nutzt die Mischung */
export const TAKT = {
  schnulze: 60 / 72,
  eins: 60 / 150,
  drei: 60 / 140,
  solo: 60 / 76,
  party: 60 / 150,
};

export const EINSTELLUNG = {
  1: {
    quer: [[0], [2.25, 1000, 610, 330]],
    hoch: [[0], [2.25, 1010, 625, 520]],
  },
  3: {
    quer: [[0], [3.05, 1180, 975, 260, 245, 1240, 975], [5.15, 1000, 609, 190]],
    hoch: [[0], [3.05, 1120, 960, 420, 400, 1160, 960], [5.15, 1005, 625, 300]],
  },
  10: {
    quer: [
      [0],
      [3.45, 830, 520, 200],
      [4.9, 1170, 505, 200],
      [5.85, 985, 592, 190],
      [7.7, 1170, 505, 170],
    ],
    hoch: [
      [0],
      [3.45, 875, 530, 330],
      [4.9, 1100, 515, 330],
      [5.85, 985, 555, 320],
      [7.7, 1100, 515, 290],
    ],
  },
  11: {
    quer: [[0], [0.95, 1000, 772, 128, 56, 950, 816]],
    hoch: [[0], [0.95, 1000, 800, 330, 110, 950, 816]],
  },
  12: {
    quer: [[0], [3.2, 1130, 520, 170]],
    hoch: [[0], [3.2, 1065, 540, 300]],
  },
  15: {
    quer: [[0, 640, 900, 330], [3.1], [6.6, 640, 880, 300]],
    hoch: [[0, 705, 880, 560], [3.1], [6.6, 705, 818, 560]],
    wut: true,
  },
  20: {
    quer: [[0], [1.9, 905, 520, 190], [3.85, 1095, 600, 190]],
    hoch: [[0], [1.9, 935, 570, 330], [3.85, 1085, 625, 330]],
  },
  25: {
    quer: [[0], [1.45, 925, 730, 260]],
    hoch: [[0], [1.45, 925, 740, 480]],
  },
  29: { zweier: true },
  30: {
    zweier: true,
    quer: [[0, 925, 420, 220, 680, 940, 530]],
    hoch: [[0, 925, 440, 360, 1080, 890, 540]],
  },
  34: { zweier: true, takt: TAKT.eins },
  37: {
    zweier: true,
    laune: 'jubel',
    quer: [[0], [1.2, 1225, 745, 240], [3.95, 922, 715, 240], [5.55]],
    hoch: [[0], [1.2, 1225, 745, 430], [3.95, 922, 720, 430], [5.55]],
  },
  38: { zweier: true, takt: TAKT.schnulze },
  39: {
    takt: TAKT.schnulze,
    quer: [[0, 1235, 490, 130, 380, 1130, 480]],
    hoch: [[0, 1240, 398, 300, 640, 1110, 460]],
  },
  40: {
    quer: [
      [0],
      [2.75, 980, 560, 300],
      [5],
      [7.45, 815, 520, 200, 165],
      [11.7, 1135, 545, 210, 180],
    ],
    hoch: [
      [0],
      [2.75, 980, 560, 560],
      [5],
      [7.45, 870, 510, 330, 290],
      [11.7, 1085, 560, 350, 300],
    ],
  },
  41: { zweier: true, kaut: ['tuerkisfigur', 'pinkfigur'] },
  42: { kaut: ['tuerkisfigur', 'pinkfigur'] },
  43: { zweier: true },
  44: {
    kaut: ['tuerkisfigur'],
    quer: [[0], [2.9, 735, 440, 95], [5]],
    hoch: [[0], [2.9, 740, 427, 185], [5]],
  },
  45: {
    zweier: true,
    laune: 'jubel',
    quer: [[0], [1.15, 1095, 620, 220], [3.25, 1340, 500, 330], [3.85, 1095, 620, 190]],
    hoch: [[0], [1.15, 1095, 620, 400], [3.25, 1340, 500, 560], [3.85, 1095, 620, 350]],
  },
  46: {
    quer: [[0], [1.1, 1400, 770, 300], [3.95, 1100, 800, 260]],
    hoch: [[0], [1.1, 1400, 760, 560], [3.95, 1190, 800, 430]],
    wut: true,
  },
  47: {
    quer: [[0, 1360, 775, 230, 165]],
    hoch: [[0, 1400, 760, 520, 380]],
  },
  48: { zweier: true, takt: TAKT.drei },
  49: { takt: TAKT.drei },
  52: { zweier: true, takt: TAKT.solo },
  53: { takt: TAKT.solo },
  54: {
    laune: 'jubel',
    quer: [[0, 960, 480, 400], [4.3]],
    hoch: [[0, 960, 480, 760], [4.3]],
  },
  55: { laune: 'jubel' },
  56: { zweier: true, laune: 'jubel' },
  57: { laune: 'jubel' },
  58: {
    quer: [[0], [1.6, 1067, 425, 130], [4.35, 1165, 385, 140], [6.05, 848, 360, 150], [8.1]],
    hoch: [[0], [1.6, 1042, 425, 230], [4.35, 1110, 390, 240], [6.05, 878, 365, 250], [8.1]],
  },
  60: {
    quer: [[0, 1040, 430, 260, 800, 1180, 590]],
    hoch: [[0, 1080, 450, 640, 1080, 1160, 540]],
  },
  63: { zweier: true, takt: TAKT.party },
  64: { takt: TAKT.party },
  65: {
    quer: [[0, 1110, 800, 230], [3.35, 1400, 790, 250], [4.7]],
    hoch: [
      [0, 1180, 800, 420],
      [3.35, 1400, 770, 480],
      [4.7, 1325, 632, 720],
    ],
    wut: true,
  },
  68: { zweier: true, laune: 'jubel', hieb: 0.7 },
  70: {
    quer: [[0, 1403, 850, 150], [4.7]],
    hoch: [[0, 1403, 835, 420], [4.7]],
    wut: true,
  },
};
