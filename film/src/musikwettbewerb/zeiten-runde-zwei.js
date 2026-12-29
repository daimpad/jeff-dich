/* Runde zwei: alle Zeiten. Der Schlag dauert 25 Bilder (72 Schläge je Minute), Schnitte liegen auf Schlägen. */

export const SCHLAG = 25 / 30;
const s = (schlaege) => schlaege * SCHLAG;

export const SCHNITT = { kelle: s(10), spalt: s(14), ende: s(24) };

/** Gesungenes: [Silbe, Beginn, Dauer in Schlägen, Laute, Ton als Halbtöne über A] */
export const GESANG = [
  ['Bei', 2, 0.5, 'ai', 3],
  ['Nicht', 2.5, 0.5, 'nich', 5],
  ['er', 3, 0.5, 'e', 7],
  ['schei', 3.5, 1.3, 'schaai', 12],
  ['nen', 4.8, 0.8, 'ne', 10],
  ['fällt', 6, 0.5, 'fäl', 8],
  ['ei', 6.5, 0.5, 'ai', 7],
  ['ne', 7, 0.5, 'ne', 5],
  ['Stra', 7.5, 1, 'schaa', 8],
  ['fe', 8.5, 0.5, 'fe', 7],
  ['an', 9, 3.4, 'aaaaa', 12],
  // hinter dem Vorhang, gedämpft
  ['zu', 18, 0.4, 'zu', 3],
  ['züg', 18.4, 0.4, 'zü', 5],
  ['lich', 18.8, 0.4, 'li', 7],
  ['Mehr', 19.2, 0.5, 'mee', 12],
  ['wert', 19.7, 0.4, 'we', 10],
  ['steu', 20.1, 0.6, 'eu', 8],
  ['er', 20.7, 1.2, 'aa', 7],
].map(([silbe, von, lang, laute, ton]) => ({
  silbe,
  laute,
  ton,
  von: s(von),
  bis: s(von + lang),
}));

/** Zweite Stimme: „Uh“ unter den langen Tönen */
export const CHOR = [
  { von: s(3.5), bis: s(5.6), ton: 7 },
  { von: s(9), bis: s(12.4), ton: 8 },
];

/** Die Kelle trifft die Saiten */
export const KELLE = [1, 3, 5, 7, 9, 11, 12, 13].map(s);
/** Trommeln: rechte und linke Hand abwechselnd, leise */
export const TROMMEL = Array.from({ length: 28 }, (_, i) => ({
  t: s(i / 2),
  hand: i % 2 ? 'links' : 'rechts',
}));

export const SATZ = {
  schlechter: { von: s(15), bis: s(17.7), text: 'Die sind ja noch schlechter als wir!' },
  profis: { von: s(21.9), bis: s(22.7), text: 'Profis.' },
};

export const ZEILEN = [
  { von: s(2), bis: s(5.8), text: '♪ Bei Nichterscheinen … ♪' },
  { von: s(6), bis: s(12.6), text: '♪ … fällt eine Strafe an … ♪' },
  { ...SATZ.schlechter, bis: SATZ.schlechter.bis + 0.15 },
  { von: s(18), bis: s(21.7), text: '♪ … zuzüglich Mehrwertsteuer. ♪' },
  { ...SATZ.profis, bis: SATZ.profis.bis + 0.7 },
];
