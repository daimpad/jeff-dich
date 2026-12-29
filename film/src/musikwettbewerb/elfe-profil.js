/**
 * Die Elfe von der Seite in voller Fahrt: Haare im Fahrtwind, ruhige Tonstufen in Gesicht und Ohr.
 * Züge, Arme und Stuhl bleiben, wie die Vorlage sie zeigt. Einheiten des Kopfes, sie schaut nach links.
 */
const HAAR = { dunkel: '#AEB8C3', hell: '#EDF0F2', tief: '#7F8B98' };
const HAUT = { zart: '#E7E9E8', ton: '#CBD4DC' };

/** Vom Scheitel nach hinten über den Kopf hinaus, dann Strähne für Strähne zurück zum Hals */
const HINTERKOPF =
  'C234 150 240 166 247 182C258 208 280 228 312 236C292 242 274 239 260 231C272 254 294 271 324 278C298 285 274 279 257 264' +
  'C266 288 284 305 308 313C280 318 254 308 238 290C242 307 252 319 266 327C238 329 214 317 200 299C199 309 201 317 206 324' +
  'C184 322 164 308 152.3 288.5';

const mitte = (a, b, t) => a.map((p, i) => p.map((v, k) => v + (b[i][k] - v) * t));
const punkt = (k, t) =>
  [0, 1].map(
    (i) =>
      (1 - t) ** 3 * k[0][i] +
      3 * (1 - t) ** 2 * t * k[1][i] +
      3 * (1 - t) * t * t * k[2][i] +
      t ** 3 * k[3][i],
  );
/** Strähne entlang der Kurve k von a bis b, an beiden Enden spitz */
const straehne = (k, a, b, breit) => {
  const n = 14;
  const reihe = Array.from({ length: n + 1 }, (_, i) => {
    const t = a + ((b - a) * i) / n;
    const [p, q] = [punkt(k, t), punkt(k, Math.min(1, t + 0.01))];
    const lang = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
    const w = (breit / 2) * Math.sin((Math.PI * i) / n) ** 0.8;
    return [p, [(-(q[1] - p[1]) / lang) * w, ((q[0] - p[0]) / lang) * w]];
  });
  const z = (v) => v.toFixed(1);
  const hin = reihe.map(([p, s]) => `${z(p[0] + s[0])} ${z(p[1] + s[1])}`);
  const her = reihe.map(([p, s]) => `${z(p[0] - s[0])} ${z(p[1] - s[1])}`).reverse();
  return `M${[...hin, ...her].join('L')}Z`;
};

// Leitkurven: oben über den Kopf, unten hinter dem Ohr hinaus in den Wind
const SCHEITEL = [
  [62, 120],
  [84, 82],
  [168, 70],
  [226, 134],
];
const SCHLAEFE = [
  [116, 158],
  [122, 146],
  [160, 146],
  [212, 146],
];
const NACKEN = [
  [160, 262],
  [166, 290],
  [180, 312],
  [206, 324],
];
const WIND = [
  [230, 146],
  [244, 196],
  [262, 226],
  [312, 236],
];
const lage = (von, nach, liste) =>
  liste.map(([t, a, b, w]) => straehne(mitte(von, nach, t), a, b, w)).join('');

const DUNKEL =
  lage(SCHEITEL, SCHLAEFE, [
    [0.14, 0.05, 0.62, 3.4],
    [0.3, 0.3, 0.98, 4.6],
    [0.44, 0.02, 0.55, 3.6],
    [0.6, 0.25, 0.95, 5],
    [0.76, 0.03, 0.6, 3.6],
    [0.9, 0.2, 0.9, 4.4],
  ]) +
  lage(NACKEN, WIND, [
    [0.06, 0, 0.9, 6],
    [0.26, 0, 0.75, 6],
    [0.43, 0.1, 0.98, 6],
    [0.6, 0, 0.7, 6.5],
    [0.78, 0.1, 0.92, 6],
    [0.94, 0, 0.75, 4],
  ]);
const HELL =
  lage(SCHEITEL, SCHLAEFE, [
    [0.08, 0.3, 0.8, 3.4],
    [0.22, 0.08, 0.5, 4],
    [0.37, 0.12, 0.7, 4.2],
    [0.53, 0.1, 0.5, 3.6],
    [0.69, 0.3, 0.85, 3.4],
  ]) +
  lage(NACKEN, WIND, [
    [0.17, 0.2, 0.8, 4],
    [0.52, 0.2, 0.85, 4],
    [0.7, 0.25, 0.9, 4],
    [0.87, 0.2, 0.9, 3.4],
  ]);
const FEIN =
  lage(SCHEITEL, SCHLAEFE, [
    [0.18, 0.02, 0.44, 1.3],
    [0.33, 0.04, 0.4, 1.3],
    [0.48, 0.04, 0.48, 1.3],
    [0.57, 0.5, 0.92, 1.2],
    [0.64, 0.02, 0.4, 1.3],
    [0.8, 0.02, 0.44, 1.3],
    [0.95, 0.03, 0.5, 1.3],
  ]) +
  lage(NACKEN, WIND, [
    [0.12, 0.05, 0.7, 1.4],
    [0.32, 0.05, 0.6, 1.4],
    [0.47, 0.3, 0.9, 1.4],
    [0.65, 0.05, 0.6, 1.4],
    [0.83, 0.1, 0.75, 1.4],
  ]);

/** Schläfe, Augenhöhle, Wange, Nasenflügel und Kiefer; das Licht kommt von vorn oben */
const GESICHT = {
  zart:
    'M116 150Q104 168 108 196Q112 236 128 262Q136 292 118 316Q152 312 156 288L152 232Q128 210 116 150Z' +
    'M50 186Q56 180 66 178Q80 177 92 186Q80 181 68 182Q58 184 51 194Z' +
    'M70 222Q88 214 112 226Q124 234 128 246Q110 230 92 228Q80 226 70 222Z' +
    'M38 262Q50 276 66 268Q58 282 44 282Q36 274 38 262Z',
  ton:
    'M150 236Q142 266 146 290Q138 306 112 318Q142 316 152 300L156 250Z' +
    'M36 238Q46 240 50 230Q51 238 44 242Q38 242 36 238Z' +
    'M56 206Q68 211 82 206Q72 215 60 212Z' +
    'M40 316Q66 324 90 315Q74 312 60 312Q50 313 40 316Z',
};
const OHR = {
  zart: 'M150 206Q152 190 172 180Q192 170 206 160Q190 186 172 206Q160 220 150 222Q148 214 150 206Z',
  ton: 'M144 212Q142 196 160 184Q178 173 200 160Q180 178 166 190Q154 202 152 222Q146 220 144 212Z',
};

const feder = (farbe, d) => `<path fill="${farbe}" d="${d}"/>`;
const schnitt = (id, d) => `<clipPath id="elfe-profil-${id}"><path d="${d}"/></clipPath>`;
const im = (id, inhalt) => `<g clip-path="url(#elfe-profil-${id})">${inhalt}</g>`;

/** Für die Prop kleide der Figur, nur Ansicht von der Seite. */
export const elfeProfil = (svg) => {
  const anfang = svg.indexOf('data-teil="kopf"');
  const ende = svg.indexOf('data-mund=', anfang);
  let kopf = svg.slice(anfang, ende);

  // Haar: Umriss im Wind, statt gleichmäßiger Striche spitze Strähnen in zwei Tönen
  const haar = kopf.match(/<path data-farbe="haar"[^>]* d="([^"]+)"[^>]*\/>/);
  const [vorn, rest] = [haar[1].indexOf('C227.8 146.6'), haar[1].indexOf('C151.4 277.1')];
  const umriss = haar[1].slice(0, vorn) + HINTERKOPF + haar[1].slice(rest);
  const farbe = haar[0].match(/fill="([^"]+)"/)[1];
  kopf = kopf.replace(
    haar[0],
    schnitt('haar', umriss) +
      feder(farbe, umriss) +
      im('haar', feder(HAAR.dunkel, DUNKEL) + feder(HAAR.hell, HELL) + feder(HAAR.tief, FEIN)) +
      `<path fill="none" stroke="#131211" stroke-width="2.6" stroke-linejoin="round" d="${umriss}"/>`,
  );
  kopf = kopf.replace(/<path data-farbe="haar_s"[^>]*\/>/, '');
  kopf = kopf.replace(/<path fill="none" stroke="#131211" stroke-width="1.3"[^>]*\/>/, '');

  // Gesicht: Stufen direkt über der Fläche, unter allen Linien
  const haut = [...kopf.matchAll(/<path data-farbe="haut" fill="[^"]*" d="([^"]+)"[^>]*\/>/g)];
  const wange = haut.at(-1);
  // Hinter dem Ohrring war die Vorlage offen
  const hals = feder(HAUT.ton, 'M136 236L154 236L154 288L132 288Z');
  kopf = kopf.replace(
    wange[0],
    hals +
      wange[0] +
      schnitt('haut', wange[1]) +
      im('haut', feder(HAUT.zart, GESICHT.zart) + feder(HAUT.ton, GESICHT.ton)),
  );

  // Ohrmuschel
  const ohr = kopf.match(
    /<path data-farbe="haut" fill="[^"]*" stroke="[^"]*" stroke-width="3" d="([^"]+)"[^>]*\/>/,
  );
  kopf = kopf.replace(
    ohr[0],
    ohr[0].replace('stroke-width="3"', 'stroke-width="2.6"') +
      schnitt('ohr', ohr[1]) +
      im('ohr', feder(HAUT.zart, OHR.zart) + feder(HAUT.ton, OHR.ton)),
  );
  // Oberlippe im eigenen Schatten
  const lippen = [...kopf.matchAll(/<path data-farbe="lippen"[^>]*>/g)].at(-1)[0];
  kopf = kopf.replace(lippen, lippen.replace(/ fill="[^"]*"/, ' fill="#A62A24"'));
  return svg.slice(0, anfang) + kopf + svg.slice(ende);
};
