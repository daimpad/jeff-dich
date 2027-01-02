/*
 * Zweite Hälfte von „Musikwettbewerb“ (Szenen 7 bis 13) als Scherenschnitt. Aufbau wie schnitt-papier.js, dort steht auch,
 * wie die Zeilen zu lesen sind. Wer im Off spricht, steht davor kurz im Bild, damit klar ist, wem die Stimme gehört.
 */
/** Wer spricht, Text, gemessene Länge der Aufnahme. Mit langer Pause in Teilen: [Text, von, bis], so erscheint keine Pointe zu früh. */
export const SATZ = [
  ['Türkise Frau', 'Bei Nichterscheinen fällt eine Strafe an …', 6.52],
  [
    'Punk-Superfan',
    [
      ['Drei Akkord, meh braucht koi Mensch.', 0, 2.5],
      ['Welche, woiß i grad au net.', 3.22, 4.65],
    ],
    4.713,
  ],
  ['Sängerin', 'Die sind ja noch schlechter als wir!', 2.074],
  ['Türkise Frau', '… zuzüglich Mehrwertsteuer.', 4.41],
  [
    'Gitarrist',
    [
      ['Fuck.', 0.05, 0.68],
      ['Um sich so zu blamieren, muss man richtig gut sein.', 1.18, 3.9],
    ],
    3.954,
  ],
  ['Sängerin', 'Die wollen auch verlieren. Profis.', 2.722],
  [
    'Pinke Haare',
    [
      ['Butterbrot essen.', 0, 0.9],
      ['Ist wahrscheinlich die niceste Aktion, die man hier bringen kann.', 1.37, 4.05],
      ['Damit werden wir auf jeden Fall Letzte.', 4.46, 6.36],
    ],
    6.481,
  ],
  [
    'Metalcore-Superfan',
    [
      ['Das ist so brutal ehrlich.', 0, 2.32],
      ['Was ist das für ein Instrument?', 2.96, 4.3],
    ],
    4.37,
  ],
  ['De breide Muff', 'Du. Da steht, wir sind blöd.', 2.651],
  ['De biese Muff', 'Wer hat das aufgehängt?!', 1.611],
  ['De breide Muff', 'Du.', 0.663],
  ['Sickelzahn', 'Gleichstand! Dann eben beide gleichzeitig. Das spart Zeit für mich.', 3.852],
  ['Türkise Frau', 'Das klang fast schön!', 1.611],
  ['Sängerin', 'Nimm das zurück!', 1.074],
  ['Bassistin', 'Ich mach ein Bass-Solo. Da geht jeder.', 2.074],
  ['Bassistin', 'Mist.', 0.481],
  [
    'Sickelzahn',
    [
      ['Kommen wir zur Preisverleihung! Und gewonnen hat …', 0, 3.27],
      ['Wieso trägt die Kuh meinen Pokal?', 4.02, 5.92],
    ],
    6.037,
  ],
  ['Sickelzahn', 'Fangt mich auf!', 0.944],
  ['Sickelzahn', 'Danke! Danke! Bitte nicht alle auf einmal.', 2.982],
  ['Sickelzahn', 'Einer reicht auch.', 0.907],
  ['Sängerin', 'Haben wir verloren?', 0.889],
  ['Türkise Frau', 'Keine Ahnung. Den Pokal hat die Kuh.', 2.463],
  ['Schlagzeuger', 'Das ist vollkommen egal.', 1.389],
  ['Gitarrist', 'Dann muss die Kuh mit ihm auf Tournee.', 1.778],
  ['Bassistin', 'Abflug jetzt.', 0.741],
  ['Sickelzahn', 'Ich war wunderbar.', 1.76],
  ['Echo', '…bar. …bar. …bar.', 3.7],
  ['De biese Muff', 'Das sollte schiefgehen, du Fransenfladen!', 2.389],
  ['De breide Muff', 'Ist es doch.', 0.897],
  ['De biese Muff', 'Aber net so schön!', 1.611],
  ['Elfe', 'Jeff dich.', 1.2],
  ['De breide Muff', 'Nächstes Jahr wieder?', 1.111],
  ['De biese Muff', 'Halt die Klappe, du Sofaritze.', 2.148],
];

const DUDUS = { tuerkisfigur: [], pinkfigur: [], dreadfigur: [], baerenfigur: [] };
const AUFTRITT = { sickelzahn: ['rechts'], pfauenfigur: [], spiegelfigur: [] };
const BEIDE = { ...DUDUS, pinkfigur: ['links', 'rechts'], saengerin: [], schlagzeuger: [] };
const SOLO = { bassistin: [] };
const LIEGT = { sickelzahn: [] };
export const FREI = {
  ...{ 28: AUFTRITT, 38: DUDUS, 39: DUDUS, 41: DUDUS, 42: DUDUS, 44: DUDUS },
  ...{ 45: { baerenfigur: [] }, 48: BEIDE, 49: BEIDE, 51: SOLO, 53: SOLO },
  ...{ 55: LIEGT, 56: LIEGT, 57: LIEGT, 59: LIEGT, 60: { spiegelfigur: [], pfauenfigur: [] } },
};

const SELIG = { saal: ['freude', 'neutral', 'staunen', 'freude'] };
const VERDUTZT = { saal: ['staunen', 'ratlos', 'neutral', 'skeptisch', 'staunen'] };
const JUBEL = { saal: ['begeistert', 'freude', 'begeistert', 'staunen'] };
const SCHNULZE = { tuerkisfigur: 'traurig', pinkfigur: 'traurig', baerenfigur: 'stolz' };
const ENTSETZT = {
  ...{ tuerkisfigur: 'schreck', pinkfigur: 'panik', dreadfigur: 'schreck', baerenfigur: 'schreck' },
};
const GALA = { sickelzahn: 'stolz', pfauenfigur: 'stolz', spiegelfigur: 'stolz' };
const SPIELT = {
  ...{ gitarrist: 'stolz', schlagzeuger: 'freude', bassistin: 'freude', saengerin: 'begeistert' },
  ...{ pinkfigur: 'begeistert', baerenfigur: 'freude', tuerkisfigur: 'begeistert' },
};
const FEIERT = {
  ...{ tuerkisfigur: 'freude', pinkfigur: 'begeistert', schlagzeuger: 'begeistert' },
  ...{ gitarrist: 'begeistert', saengerin: 'freude' },
};
const KOEPFE = { saengerin: 'neutral', gitarrist: 'neutral', schlagzeuger: 'neutral' };

export const SCHNITT = [
  // 7. Runde zwei
  [38, [0, 2.6], 2.6, [960, 580, 600], [[0, 0.3]], { ...SELIG, ...SCHNULZE }, 10],
  [38, [2.6, 5], 2.4, [765, 480, 230], [], SCHNULZE, 10],
  [38, [5, 7.1], 2.1, [925, 450, 250], [], { ...SCHNULZE, pinkfigur: 'begeistert' }, 10],
  [39, [0, 2.4], 2.4, [1235, 490, 150], [], {}, 10],
  [39, [2.4, 4.2], 1.8, [1240, 440, 250], [], { dreadfigur: 'stolz' }, 10],
  [37, 0, 3, [815, 640, 250], [[1, 0.2]], { ...SELIG, punkfan: 'begeistert' }],
  [37, 0, 2.3, [815, 612, 160], [], { ...SELIG, punkfan: 'staunen 0.5 ratlos' }],
  [40, 0, 2.7, [980, 610, 430], [[2, 0.4]], { saengerin: 'schreck', gitarrist: 'staunen' }],
  [40, 0, 2.6, [815, 515, 210], [[3, 0.1]], { gitarrist: 'staunen 1.3 traurig' }],
  [40, 0, 2.1, [1135, 575, 200], [], { saengerin: 'traurig 1.2 genervt' }],
  [40, 0, 1.3, [805, 505, 130], [[4, 0.2]], { gitarrist: 'schreck' }],
  [40, 0, 3, [830, 540, 270], [], { gitarrist: 'begeistert' }],
  [40, 0, 3.2, [1135, 560, 220], [[5, 0.2]], { saengerin: 'staunen 2 stolz' }],
  // 8. Die Zugabe
  [41, 0, 2.5, [960, 580, 600], [], { ...VERDUTZT, baerenfigur: 'neutral' }],
  [42, 0, 2.2, [768, 455, 150], [], {}],
  [42, 0, 1.7, [828, 500, 80], [], {}],
  [43, 0, 2.5, [955, 600, 530], [], { ...VERDUTZT, elfe: 'staunen' }],
  [43, 0, 2, [985, 700, 230], [], { ...VERDUTZT, elfe: 'skeptisch', oma: 'staunen' }],
  [44, 0, 1.7, [745, 440, 140], [[6, 0.3]], { pinkfigur: 'stolz' }],
  [44, 0, 2.9, [780, 445, 90], [], { pinkfigur: 'begeistert' }],
  [44, 0, 2.5, [745, 438, 100], [], { tuerkisfigur: 'staunen 1.2 freude', pinkfigur: 'stolz' }],
  [45, 0, 2.2, [1170, 620, 760], [], { ...JUBEL, ...ENTSETZT }, 10],
  [45, 0, 3, [1100, 700, 180], [[7, 0.2]], { ...JUBEL, corefan: 'begeistert' }, 10],
  [45, 0, 1.9, [1100, 700, 120], [], { ...JUBEL, corefan: 'staunen' }, 10],
  [45, 0, 2.2, [1350, 520, 330], [], ENTSETZT],
  // 9. Am Rand
  [46, 0, 1.9, [1330, 690, 560]],
  [46, 0, 3, [1400, 770, 300], [[8, 0.2]]],
  [46, 0, 2, [1110, 810, 240], [[9, 0.2]]],
  [47, 0, 2.5, [1360, 775, 230], [[10, 1.3]]],
  [46, 0, 1.6, [1100, 815, 170]],
  // 10. Runde drei
  [28, 0, 3.1, [920, 418, 200], [[11, 0.3]], GALA],
  [48, [0, 2.6], 2.6, [960, 590, 640], [], { ...JUBEL, ...SPIELT }, 10],
  [48, [2.6, 4.6], 2, [850, 715, 195], [], { ...JUBEL }, 10],
  [49, [0.2, 2.2], 2, [870, 690, 290], [], {}, 10],
  [48, 5, 2.1, [965, 470, 330], [], { ...SPIELT, saengerin: 'schreck', tuerkisfigur: 'schreck' }],
  [50, 0, 2.1, [969, 425, 120], [[12, 0.3]], { tuerkisfigur: 'schreck', saengerin: 'skeptisch' }],
  [50, 0, 1.6, [915, 425, 90], [[13, 0.2]], { saengerin: 'wut' }],
  [
    51,
    0,
    2.9,
    [912, 462, 410],
    [[14, 0.5]],
    { bassistin: 'stolz', gitarrist: 'freude', schlagzeuger: 'freude' },
  ],
  [52, [0, 2.6], 2.6, [955, 640, 620], [], { saal: ['freude', 'begeistert', 'neutral'] }, 10],
  [52, 0, 1.7, [955, 590, 260], [], { saal: ['freude', 'begeistert', 'neutral'] }, 10],
  [53, 0, 3, [912, 470, 180], [[15, 1.7]], { ...JUBEL, bassistin: 'staunen 1.5 traurig' }, 10],
  // 11. Der Preis
  [28, 0, 2.2, [925, 430, 220], [[16, 0.3]], { ...GALA, sickelzahn: 'begeistert' }],
  [28, 0, 2.3, [900, 440, 110], [], { ...GALA, sickelzahn: 'stolz 1.2 staunen 1.8 schreck' }],
  [54, [0, 2.2], 2.2, [905, 585, 250], [], FEIERT, 10],
  [54, [2.2, 3.7], 1.5, [885, 572, 112], [], FEIERT, 10],
  [55, [0, 2.7], 2.7, [1010, 640, 740], [[17, 0.3]], { ...JUBEL, ...FEIERT }, 10],
  [56, [0, 1.7], 1.7, [1010, 865, 400], [[18, 0.4]], { sickelzahn: 'begeistert' }, 10],
  [56, [1.7, 3.8], 2.1, [1080, 925, 190], [], { sickelzahn: 'freude' }, 10],
  [57, [0, 2.6], 2.6, [1105, 945, 110], [[19, 1.1]], {}, 10],
  [58, 0, 1.8, [960, 420, 290], [[20, 0.5]], { ...KOEPFE, saengerin: 'staunen' }],
  [58, 0, 2.9, [1062, 430, 130], [[21, 0.2]], { tuerkisfigur: 'ratlos 1.3 begeistert' }],
  [58, 0, 1.8, [1155, 395, 150], [[22, 0.2]], { schlagzeuger: 'freude' }],
  [58, 0, 2.2, [848, 370, 170], [[23, 0.2]], { gitarrist: 'stolz' }],
  [
    58,
    0,
    1.6,
    [960, 420, 290],
    [[24, 0.3]],
    {
      ...{ bassistin: 'begeistert', saengerin: 'freude', tuerkisfigur: 'freude' },
      ...{ schlagzeuger: 'freude', gitarrist: 'freude' },
    },
  ],
  // 12. Licht aus
  [59, 0, 2.3, [1040, 420, 220], [], { sickelzahn: 'stolz' }],
  [59, 0, 2.2, [1040, 440, 120], [[25, 0.3]], { sickelzahn: 'stolz' }],
  [60, [0, 2.5], 2.5, [1180, 590, 800], [[26, 0]], {}, 10],
  [60, [2.5, 4.3], 1.8, [1090, 470, 320], [], {}, 10],
  [61, 0, 2.3, [1270, 440, 300]],
  [62, [0, 1.8], 1.8, [1300, 935, 170], [], {}, 10],
  [63, 0, 2.4, [960, 650, 800], [], JUBEL, 10],
  [63, 0, 1.7, [690, 840, 330], [], JUBEL, 10],
  [63, 0, 1.7, [1330, 840, 300], [], JUBEL, 10],
  [
    64,
    0,
    2.4,
    [960, 632, 350],
    [],
    {
      ...{ gitarrist: 'freude', baerenfigur: 'freude' },
      ...{ schlagzeuger: 'begeistert', tuerkisfigur: 'staunen' },
    },
  ],
  [64, 0, 1.6, [970, 610, 150]],
  // 13. Der letzte Schlag
  [65, 0, 2.8, [1110, 800, 230], [[27, 0.2]]],
  [65, 0, 1.9, [1400, 790, 250], [[28, 0.6]]],
  [65, 0, 2.2, [1190, 790, 290], [[29, 0.3]]],
  [66, [0, 2.3], 2.3, [1130, 665, 620], [], {}, 10],
  [67, 0, 2.4, [872, 685, 130], [[30, 0.7]]],
  [68, [0, 1.6], 1.6, [640, 820, 430], [], JUBEL, 10],
  [69, [0, 2.6], 2.6, [1322, 690, 670], [], {}, 10],
  [70, 0, 2.3, [1403, 862, 120], [[31, 0.9]]],
  [70, 0, 2.6, [1365, 860, 95], [[32, 0.2]]],
  [70, [4.6, 6.6], 2, [1400, 738, 330], [], {}, 10],
  [71, [0, 4.5], 4.5, [960, 540, 1080], [], {}, 10],
];
