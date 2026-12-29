/**
 * Szenenlicht: setzt eine Bandfigur ins Licht ihrer Umgebung, ohne sie umzuzeichnen. Schwarze Schattenflächen
 * auf der abgewandten Seite, ein warmer Lichtrand zur Lichtquelle hin, dazu die Neigung des Bodenschattens.
 *
 *   import { lichtFuer, beleuchte } from './szenenlicht.js';
 *   beleuchte(svg, lichtFuer('vulkaneifel_nacht', x, y));   // nach jedem setzePose()
 *
 * Gesichter bleiben frei: Am Kopf ist der Schatten nur ein schmaler Strich.
 * Der Filter rechnet je Bild und ist für Film und Standbild gedacht. Auf der Webseite liegt das Licht der Band
 * fertig als Pfad in umgebungen/ebenen/band.svg (tools/figuren/band-licht.mjs).
 */

const GLUT = '#FF9A3C';
const MOND = '#F1E2A6';

/** Hauptlicht je Szene in Einheiten der Szene (1920 × 1080). Eine Angabe unter tag oder nacht geht vor. */
export const SZENENLICHT = {
  vulkaneifel: { x: 690, y: 240, farbe: GLUT },
  buehne: { x: 960, y: 420, farbe: '#FFC45C' },
  backhaus: { x: 1000, y: 740, farbe: GLUT },
  bushaltestelle: {
    x: 1140,
    y: 520,
    farbe: '#FFD27A',
    tag: { x: 1700, y: 190, farbe: '#FFB25A' },
  },
  dorfgemeinschaftshaus: { x: 960, y: 180, farbe: '#FFD27A' },
  grillhuette: { x: 960, y: 750, farbe: GLUT },
  kino: { x: 960, y: 400, farbe: GLUT, tag: { farbe: '#FFF3D6' } },
  kneipe: { x: 240, y: 590, farbe: GLUT },
  buchenwald: { x: 1000, y: 250, farbe: MOND },
  maar: { x: 1290, y: 250, farbe: MOND },
  steinbruch: { x: 960, y: 330, farbe: GLUT },
  streuobstwiese: { x: 1010, y: 240, farbe: MOND },
};

/**
 * Licht für eine Figur an der Stelle x, y (Brusthöhe). szene wie bei den Dateien, etwa "kino_tag" oder
 * "landschaften/maar_nacht". Das Licht kommt immer auch etwas von oben, damit eine Figur direkt vor der
 * Quelle nicht ohne Rand bleibt.
 */
export function lichtFuer(szene, x, y) {
  const [, name, zeit] = szene.match(/([a-z]+)_(tag|nacht)$/) ?? [];
  const eintrag = SZENENLICHT[name];
  if (!eintrag) throw new Error(`Kein Szenenlicht für ${szene}`);
  const { x: lx, y: ly, farbe } = { ...eintrag, ...eintrag[zeit] };
  const weit = Math.max(260, Math.hypot(lx - x, ly - y));
  const [dx, dy] = [(lx - x) / weit, Math.min(0, (ly - y) / weit) - 0.55];
  const lang = Math.hypot(dx, dy);
  return { richtung: [dx / lang, dy / lang], farbe };
}

/** Breiten in Einheiten der Figur: Lichtrand, Schattenfläche, Schraffur, kleinste beleuchtete Dicke. */
export const TEILE = {
  // ganzes Rig: schmaler, sonst liegen waagerecht gestreckte Arme völlig im Schwarz
  figur: { rand: 14, schatten: 23, strich: 20, dicke: 12 },
  koerper: { rand: 15, schatten: 38, strich: 28, dicke: 13 },
  instrument: { rand: 9, schatten: 12, strich: 10, dicke: 8 },
  hand: { rand: 8, schatten: 8, strich: 8, dicke: 9 },
  kopf: { rand: 12, schatten: 5, strich: 1, dicke: 8 },
};

// Im Profil liegt das Licht auf dem Gesicht: schmal halten, damit Nase und Mund lesbar bleiben
const RAND_GESICHT = 5;

/**
 * SVG-Filter für ein Figurenteil. kopf: Rechteck [x, y, breite, hoehe], in dem Schatten und Rand schmal bleiben.
 * nur: 'schwarz' oder 'rand' liefert die Ebene einzeln (zum Nachzeichnen als Pfad).
 */
export function lichtfilter(id, { richtung: [x, y], farbe }, { teil = 'figur', kopf, nur } = {}) {
  const { rand, schatten, strich, dicke } = TEILE[teil];
  const zahl = (v) => Number(v.toFixed(2));
  // Fläche minus verschobene Fläche ergibt den Streifen; das Rauschen macht die Kante unregelmäßig
  const streifen = (von, weg, rau, ziel) =>
    `<feOffset in="${von}" dx="${zahl(x * weg)}" dy="${zahl(y * weg)}" result="${ziel}1"/>` +
    `<feDisplacementMap in="${ziel}1" in2="rauschen" scale="${zahl(rau)}" xChannelSelector="R" yChannelSelector="G" result="${ziel}2"/>` +
    `<feComposite in="${von}" in2="${ziel}2" operator="out" result="${ziel}"/>`;
  // Schrumpfen und Wachsen über Weichzeichnen und Schwelle, rund zehnmal so schnell wie feMorphology
  const weich = (von, breite, schwelle, ziel) =>
    `<feGaussianBlur in="${von}" stdDeviation="${breite}"/>` +
    `<feComponentTransfer result="${ziel}"><feFuncA type="linear" slope="12" intercept="${zahl(0.5 - 12 * schwelle)}"/></feComponentTransfer>`;
  const { schatten: schmal } = TEILE.kopf;
  const amKopf = kopf
    ? `<feFlood x="${zahl(kopf[0])}" y="${zahl(kopf[1])}" width="${zahl(kopf[2])}" height="${zahl(kopf[3])}" flood-color="#000" result="kopf"/>` +
      `<feComposite in="breit" in2="kopf" operator="out" result="unten"/>` +
      streifen('dick', schmal, schmal, 'schmal') +
      `<feComposite in="schmal" in2="kopf" operator="in" result="oben"/>` +
      `<feMerge result="dunkel"><feMergeNode in="unten"/><feMergeNode in="oben"/></feMerge>`
    : `<feMerge result="dunkel"><feMergeNode in="breit"/></feMerge>`;
  const lagen = { schwarz: ['schwarz'], rand: ['licht'] }[nur] ?? [
    'SourceGraphic',
    'schwarz',
    'licht',
  ];
  return (
    `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB">` +
    `<feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="4" result="rauschen"/>` +
    `<feTurbulence type="fractalNoise" baseFrequency="0.009 0.13" numOctaves="1" seed="9"/>` +
    `<feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 14 0 0 0 -7" result="striche"/>` +
    // Kontur aussparen, dünne Teile wie Ständer und Finger weglassen
    weich('SourceAlpha', 4.5, 0.84, 'innen') +
    weich('SourceAlpha', dicke, 0.68, 'kern') +
    weich('kern', dicke / 2, 0.08, 'grob') +
    `<feComposite in="innen" in2="grob" operator="in" result="flaeche"/>` +
    `<feComposite in="SourceAlpha" in2="grob" operator="in" result="dick"/>` +
    streifen('dick', schatten, schatten * 1.1, 'tief') +
    streifen('dick', schatten + strich, schatten * 1.1, 'halb') +
    `<feComposite in="halb" in2="striche" operator="in" result="schraffur"/>` +
    `<feMerge result="breit"><feMergeNode in="tief"/><feMergeNode in="schraffur"/></feMerge>` +
    amKopf +
    `<feFlood flood-color="#0D0E0E"/><feComposite in2="dunkel" operator="in" result="schwarz"/>` +
    streifen('flaeche', -rand, rand * 1.3, 'kante') +
    (kopf
      ? `<feComposite in="kante" in2="kopf" operator="out" result="kanteUnten"/>` +
        streifen('flaeche', -RAND_GESICHT, RAND_GESICHT, 'fein') +
        `<feComposite in="fein" in2="kopf" operator="in" result="kanteOben"/>` +
        `<feMerge result="saum"><feMergeNode in="kanteUnten"/><feMergeNode in="kanteOben"/></feMerge>`
      : `<feMerge result="saum"><feMergeNode in="kante"/></feMerge>`) +
    `<feFlood flood-color="${farbe}"/><feComposite in2="saum" operator="in" result="licht"/>` +
    `<feMerge>${lagen.map((l) => `<feMergeNode in="${l}"/>`).join('')}</feMerge></filter>`
  );
}

/**
 * Beleuchtet ein geladenes Rig (shared/brand/figuren/rigs). Nach jeder neuen Pose erneut aufrufen.
 * Liefert die id der unbeleuchteten Figur, für den Bodenschatten per <use>.
 */
export function beleuchte(svg, licht, id = `licht-${svg.dataset.figur}`) {
  const NS = 'http://www.w3.org/2000/svg';
  let huelle = svg.querySelector('[data-licht]');
  if (!huelle) {
    // Eigene Hülle um die Figur: Die Lichtrichtung dreht sich nicht mit der Pose
    huelle = document.createElementNS(NS, 'g');
    huelle.dataset.licht = '';
    // Äußerste Gruppe nehmen: Figuren im Rollstuhl sind als Ganzes auf die Standlinie verschoben
    let figur = svg.querySelector('[data-teil="figur"]');
    while (figur.parentNode !== svg) figur = figur.parentNode;
    figur.id = `${id}-figur`;
    huelle.append(figur);
    svg.append(document.createElementNS(NS, 'defs'), huelle);
  }
  const kopf = svg.querySelector('[data-teil="kopf"]');
  const { x, y, width, height } = kopf.getBBox();
  const lage = huelle.getCTM().inverse().multiply(kopf.getCTM());
  const ecken = [
    [x, y],
    [x + width, y],
    [x, y + height],
    [x + width, y + height],
  ].map(([px, py]) => new DOMPoint(px, py).matrixTransform(lage));
  const [xs, ys] = [ecken.map((p) => p.x), ecken.map((p) => p.y)];
  const [links, oben] = [Math.min(...xs), Math.min(...ys)];
  const feld = [links - 20, oben - 20, Math.max(...xs) - links + 40, Math.max(...ys) - oben + 20];
  huelle.previousElementSibling.innerHTML = lichtfilter(id, licht, { kopf: feld });
  huelle.setAttribute('filter', `url(#${id})`);
  return huelle.firstElementChild.id;
}

/**
 * Bodenschatten: transform, das die Silhouette an der Standlinie sohle nach vorn klappt, vom Licht weg.
 * Eine Figur in der Luft löst sich damit von selbst von ihrem Schatten.
 */
export function schattenlage([x], sohle, tiefe = 0.17) {
  const schraeg = Number((x * 0.4).toFixed(3));
  return `matrix(1 0 ${schraeg} ${-tiefe} ${-schraeg * sohle} ${sohle * (1 + tiefe)})`;
}
