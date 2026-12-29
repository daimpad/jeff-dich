/**
 * Szenenlicht: setzt eine Bandfigur ins Licht ihrer Umgebung, ohne sie umzuzeichnen. Ein ruhiger Schatten auf
 * der abgewandten Seite, im dunkleren Ton der jeweiligen Farbe, ein schmaler Lichtrand zur Lichtquelle hin, dazu die Neigung
 * des Bodenschattens.
 *
 *   import { lichtFuer, beleuchte } from './szenenlicht.js';
 *   beleuchte(svg, lichtFuer('vulkaneifel_nacht', x, y));   // nach jedem setzePose()
 *
 * Gesichter bleiben frei: Am Kopf ist der Schatten nur ein schmaler Streifen.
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
  steiningen: { x: 1500, y: 170, farbe: MOND },
  allscheid: { x: 1180, y: 200, farbe: MOND },
  allscheidinnen: { x: 960, y: 560, farbe: GLUT, tag: { farbe: '#FFF3D6' } },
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

/** Gemalter Schattenton der Rigs (tools/figuren/schattenton.mjs). */
export const SCHATTEN = { farbe: '#080D12', deckung: 0.34 };

/**
 * Licht der Szene: Der Schatten ist deckend, jede Farbe der Figur bekommt darin ihren eigenen dunkleren Ton.
 * deckung ist der Anteil der Schattenfarbe an diesem Ton. Der Lichtrand deckt ganz.
 */
export const SZENENSCHATTEN = { farbe: '#080D12', deckung: 0.46 };
export const RAND_DECKUNG = 1;

/** Breiten in Einheiten der Figur: Lichtrand, Schattenfläche, kleinste beleuchtete Dicke. */
export const TEILE = {
  // ganzes Rig: schmaler, sonst liegen waagerecht gestreckte Arme völlig im Schatten
  figur: { rand: 7, schatten: 22, dicke: 12 },
  koerper: { rand: 8, schatten: 34, dicke: 13 },
  instrument: { rand: 5, schatten: 12, dicke: 8 },
  hand: { rand: 5, schatten: 8, dicke: 9 },
  kopf: { rand: 7, schatten: 8, dicke: 8 },
};

// Im Profil liegt das Licht auf dem Gesicht: schmal halten, damit Nase und Mund lesbar bleiben
const RAND_GESICHT = 4;

/**
 * SVG-Filter für ein Figurenteil. kopf: Rechteck [x, y, breite, hoehe], in dem Schatten und Rand schmal bleiben.
 * fein: für Großaufnahmen, mit scharfen Kanten und schmalerem Licht, das bis in die Haarspitzen läuft.
 * nur: 'schatten' oder 'rand' liefert die Ebene einzeln und deckend (zum Nachzeichnen als Pfad).
 */
export function lichtfilter(
  id,
  { richtung: [x, y], farbe },
  { teil = 'figur', kopf, nur, fein } = {},
) {
  const { schatten } = TEILE[teil];
  const [rand, dicke] = fein
    ? [TEILE[teil].rand * 0.7, TEILE[teil].dicke * 0.9]
    : [TEILE[teil].rand, TEILE[teil].dicke];
  const steil = fein ? 40 : 12;
  const zahl = (v) => Number(v.toFixed(2));
  // Schrumpfen, Wachsen und Runden über Weichzeichnen und Schwelle, rund zehnmal so schnell wie feMorphology
  const weich = (von, breite, schwelle, ziel) =>
    `<feGaussianBlur in="${von}" stdDeviation="${zahl(breite)}"/>` +
    `<feComponentTransfer result="${ziel}"><feFuncA type="linear" slope="${steil}" intercept="${zahl(0.5 - steil * schwelle)}"/></feComponentTransfer>`;
  // Fläche minus verschobene, gerundete Fläche ergibt einen gleichmäßigen Streifen
  const streifen = (von, form, weg, ziel) =>
    `<feOffset in="${form}" dx="${zahl(x * weg)}" dy="${zahl(y * weg)}" result="${ziel}1"/>` +
    `<feComposite in="${von}" in2="${ziel}1" operator="out" result="${ziel}"/>`;
  // Am Kopf eigene Breite: außerhalb des Rechtecks breit, innerhalb schmal
  const mitKopf = (breit, schmal, ziel) =>
    kopf
      ? `<feComposite in="${breit}" in2="kopf" operator="out" result="${ziel}Unten"/>` +
        `<feComposite in="${schmal}" in2="kopf" operator="in" result="${ziel}Oben"/>` +
        `<feMerge result="${ziel}"><feMergeNode in="${ziel}Unten"/><feMergeNode in="${ziel}Oben"/></feMerge>`
      : `<feMerge result="${ziel}"><feMergeNode in="${breit}"/></feMerge>`;
  const lagen = { schatten: ['dunkel'], rand: ['licht'] }[nur] ?? [
    'SourceGraphic',
    'dunkel',
    'licht',
  ];
  // Dunklerer Ton jeder Farbe statt einer durchscheinenden Fläche darüber
  const ton = [1, 3, 5].map((i, k) => {
    const zeile = [0, 0, 0, 0, 0];
    zeile[k] = zahl(1 - SZENENSCHATTEN.deckung);
    zeile[4] = Number(
      ((parseInt(SZENENSCHATTEN.farbe.slice(i, i + 2), 16) / 255) * SZENENSCHATTEN.deckung).toFixed(
        4,
      ),
    );
    return zeile.join(' ');
  });
  const schattenton = nur
    ? `<feFlood flood-color="${SZENENSCHATTEN.farbe}"/>`
    : `<feColorMatrix in="SourceGraphic" values="${ton.join(' ')} 0 0 0 1 0"/>`;
  return (
    `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB">` +
    (kopf
      ? `<feFlood x="${zahl(kopf[0])}" y="${zahl(kopf[1])}" width="${zahl(kopf[2])}" height="${zahl(kopf[3])}" flood-color="#000" result="kopf"/>`
      : '') +
    // Kontur aussparen, dünne Teile wie Ständer und Finger weglassen
    weich('SourceAlpha', 2.8, 0.93, 'innen') +
    weich('SourceAlpha', dicke, 0.68, 'kern') +
    weich('kern', dicke / 2, 0.08, 'grob') +
    `<feComposite in="innen" in2="grob" operator="in" result="flaeche"/>` +
    // Fransen, Falten und Haarspitzen glätten, damit die Schattenkante ruhig verläuft
    weich('flaeche', dicke / 2, 0.5, 'form') +
    `<feFlood flood-color="#000" result="alles"/>` +
    // Runden lässt kleine Flecken weg, etwa aus der Lücke zwischen Arm und Rumpf
    streifen('alles', 'form', schatten, 'breitRoh') +
    weich('breitRoh', dicke / 1.7, 0.56, 'breit') +
    // In der Großaufnahme trägt der gemalte Schatten das Gesicht, ein zweiter darüber ergäbe Flecken
    (kopf && fein
      ? '<feFlood flood-opacity="0" result="schmal"/>'
      : kopf
        ? streifen('alles', 'form', TEILE.kopf.schatten, 'schmalRoh') +
          weich('schmalRoh', 3, 0.56, 'schmal')
        : '') +
    mitKopf('breit', 'schmal', 'streif') +
    `<feComposite in="flaeche" in2="streif" operator="in" result="schattenflaeche"/>` +
    `${schattenton}<feComposite in2="schattenflaeche" operator="in" result="dunkel"/>` +
    streifen('flaeche', 'flaeche', -rand, 'kante') +
    (kopf
      ? streifen('flaeche', 'flaeche', fein ? -RAND_GESICHT * 0.5 : -RAND_GESICHT, 'zart')
      : '') +
    mitKopf('kante', 'zart', 'saumRoh') +
    // Schwarze Linien bleiben vor dem Lichtrand stehen
    `<feColorMatrix in="SourceGraphic" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 4 8 2 0 -1.3" result="hell"/>` +
    `<feComposite in="saumRoh" in2="hell" operator="in" result="saum"/>` +
    `<feFlood flood-color="${farbe}" flood-opacity="${RAND_DECKUNG}" result="schein"/>` +
    // In der Großaufnahme hellt das Licht Haut und Haar im eigenen Ton auf, statt sie mit einem Streifen zu überdecken
    (kopf && fein
      ? '<feComposite in="schein" in2="SourceGraphic" operator="arithmetic" k1="-0.45" k2="0.45" k3="1" result="warm"/>' +
        mitKopf('schein', 'warm', 'schein2')
      : '<feMerge result="schein2"><feMergeNode in="schein"/></feMerge>') +
    `<feComposite in="schein2" in2="saum" operator="in" result="licht"/>` +
    `<feMerge>${lagen.map((l) => `<feMergeNode in="${l}"/>`).join('')}</feMerge></filter>`
  );
}

/**
 * Beleuchtet ein geladenes Rig (shared/brand/figuren/rigs). Nach jeder neuen Pose erneut aufrufen.
 * Liefert die id der unbeleuchteten Figur, für den Bodenschatten per <use>.
 */
export function beleuchte(svg, licht, id = `licht-${svg.dataset.figur}`, { fein } = {}) {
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
  // Fahrzeuge ohne Leute haben keinen sichtbaren Kopf
  if (!kopf?.getCTM() || !kopf.getBBox().width) {
    huelle.previousElementSibling.innerHTML = lichtfilter(id, licht, { fein });
    huelle.setAttribute('filter', `url(#${id})`);
    return huelle.firstElementChild.id;
  }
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
  huelle.previousElementSibling.innerHTML = lichtfilter(id, licht, { kopf: feld, fein });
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
