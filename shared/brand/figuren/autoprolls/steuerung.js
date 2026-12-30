/**
 * Bewegung der Autoprolls, des Mofa-Fahrers und der Zweier-Gang, allein aus der Zeit gerechnet: Alles wiederholt sich nach 6 Sekunden.
 *
 *   import { setzeAutoproll } from './steuerung.js';
 *   setzeAutoproll(svg, sekunde, { strecke });   // bei jedem Bild
 *
 * strecke: zurückgelegter Weg in Einheiten der Zeichnung, dreht die Räder. Ohne Angabe steht das Fahrzeug.
 * Varianten: farbe (Name aus FARBEN), besetzung ('voll', 'fahrer', 'leer'), lichter (true), stimmung (Name aus STIMMUNGEN).
 * reden: { fahrer, mitfahrer } mit Mundöffnung 0 bis 1, geht der Stimmung vor.
 * kaugummi: Größe der Kaugummiblase (Limousine), sonst wächst und platzt sie von selbst.
 * Dateien: <name>.svg Seite, <name>_front.svg, <name>_ruecken.svg.
 * Zeichnung: tools/figuren/rig/autoprolls.py und autoprolls_ansichten.py. Die Fahrzeuge fahren nach links, Standlinie 700.
 */
export const STANDLINIE = 700;

/** Mitte zwischen den Achsen, Radhalbmesser, halbe Breite des Bodenschattens. */
export const MASSE = {
  kompaktwagen: { mitte: 770, rad: 104, breite: 720 },
  limousine: { mitte: 825, rad: 102, breite: 720 },
  mofafahrer: { mitte: 435, rad: 78, breite: 300 },
  rollerriese: { mitte: 400, rad: 62, breite: 130 },
  rollerwinzling: { mitte: 400, rad: 96, breite: 150 },
};
/** Von vorn und hinten: Mitte bei 400, halbe Breite des Bodenschattens. */
export const BREITE_VORN = {
  kompaktwagen: 350,
  limousine: 365,
  mofafahrer: 110,
  rollerriese: 150,
  rollerwinzling: 200,
};
export const DAUER = 6;

/** Farben je Fahrzeug, die erste ist die Zeichnung selbst. Schatten und Lichtkanten folgen von allein. */
export const FARBEN = {
  kompaktwagen: {
    lila: {},
    rot: { lack: '#B3202F' },
    gold: { lack: '#D9A21F' },
    weiss: { lack: '#D8D6CC' },
  },
  limousine: {
    petrol: {},
    weinrot: { lack: '#7A1F2E' },
    creme: { lack: '#CDBB8A' },
    dunkelblau: { lack: '#27406E' },
  },
  mofafahrer: { creme: {}, rot: { lack: '#A8323A' }, petrol: { lack: '#2F7F7A' } },
  rollerriese: { rot: {}, lila: { shirt: '#8300E9' }, petrol: { shirt: '#1F6A66' } },
  rollerwinzling: {
    gold: {},
    rot: { jacke: '#C22A3B', schuh: '#E9B628' },
    petrol: { jacke: '#2F8480' },
  },
};
/** Alle Gesichter gleich gestellt. Döst nur im Stand verwenden. */
export const STIMMUNGEN = { lacht: 'lachen', staunt: 'offen', doest: 'zu' };

const heller = (farbe, k) =>
  `#${[1, 3, 5]
    .map((i) => parseInt(farbe.slice(i, i + 2), 16))
    .map((v) => Math.round(k <= 1 ? v * k : 255 - (255 - v) * (2 - k)))
    .map((v) => v.toString(16).padStart(2, '0'))
    .join('')}`;

const welle = (t, versatz = 0) => Math.sin(2 * Math.PI * (t - versatz));
const rest = (t, n) => ((t % n) + n) % n;
/** Kurzer Schlag am Anfang jeder Sekunde, wie der Bass. */
const schlag = (t) => {
  const u = rest(t, 1);
  return (1 - u) ** 3 * Math.min(1, u * 12);
};
/** 1 zwischen von und bis, an den Rändern weich. */
const zwischen = (t, von, bis, weich = 0.2) =>
  Math.min(1, Math.max(0, (t - von) / weich)) * Math.min(1, Math.max(0, (bis - t) / weich));

function werkzeug(svg) {
  const teile = (name) => svg.querySelectorAll(`[data-teil="${name}"]`);
  return {
    hinten: svg.dataset.ansicht === 'ruecken',
    teil(name, { dreh = 0, x = 0, y = 0, mass = 1 }) {
      for (const g of teile(name)) {
        const [px, py] = [Number(g.dataset.px), Number(g.dataset.py)];
        g.setAttribute(
          'transform',
          `translate(${px + x} ${py + y}) rotate(${dreh}) scale(${mass}) translate(${-px} ${-py})`,
        );
      }
    },
    /** Geschminkte Lippen (Mitfahrerin der Limousine) öffnen sich beim Sprechen. */
    lippen(person, auf) {
      const offen = auf > 0.3;
      for (const [name, an] of [
        [`${person}-lippen`, !offen],
        [`${person}-lippen-offen`, offen],
      ])
        for (const g of teile(name)) {
          if (an) g.removeAttribute('display');
          else g.setAttribute('display', 'none');
        }
      this.teil(`${person}-lippen-offen`, { mass: 0.75 + 0.4 * auf });
    },
    /** Kippt um das Rad auf der Seite, zu der sich das Teil neigt; spur: halber Abstand der Räder. */
    kippe(name, dreh, spur) {
      const x = 400 + Math.sign(dreh) * spur;
      for (const g of teile(name)) g.setAttribute('transform', `rotate(${dreh} ${x} 698)`);
    },
    /** Bringt den Drehpunkt eines Teils an einen Ort der Zeichnung. */
    nach(name, { ort, mass, deckung }) {
      for (const g of teile(name)) {
        const [px, py] = [Number(g.dataset.px), Number(g.dataset.py)];
        g.setAttribute('transform', `translate(${ort}) scale(${mass}) translate(${-px} ${-py})`);
        g.setAttribute('opacity', deckung);
      }
    },
    zustand(name, welcher) {
      for (const g of teile(name))
        for (const z of g.children) {
          if (z.dataset.zustand === welcher) z.removeAttribute('display');
          else z.setAttribute('display', 'none');
        }
    },
  };
}

/** Blinzeln alle drei Sekunden, je Person versetzt; blick von -1 (links) bis 1 (rechts). */
function gesicht({ teil, zustand }, name, t, { versatz, blick, mund }) {
  zustand(`${name}-augen`, rest(t + versatz, 3) < 0.13 ? 'zu' : 'offen');
  teil(`${name}-blick`, { x: 5.5 * blick });
  for (const i of [1, 2]) teil(`${name}-braue-${i}`, { y: -4 * Math.abs(blick) });
  if (mund) zustand(`${name}-mund`, mund);
}

const ABLAUF = {
  kompaktwagen(w, t) {
    const blick = zwischen(t, 3, 4.8);
    const biss = t > 1 && t < 2 ? Math.sin(Math.PI * (t - 1)) : 0;
    const kaut = t > 2 && t < 4 && welle(2 * t) > 0.4;
    w.teil('membran', { mass: 1 + 0.14 * schlag(t) });
    w.teil('antenne', { dreh: 2.5 * welle(2 * t) * (0.4 + schlag(t)) });
    w.teil('fahrer-kopf', { dreh: 3.5 * welle(t), y: 3 * schlag(t) });
    w.teil('mitfahrer-kopf', { dreh: -2.6 * welle(t, 0.12), y: 3 * schlag(t - 0.1) });
    w.teil('mitfahrer-imbiss', { dreh: 5 * biss, x: 34 * biss, y: -4 * biss });
    gesicht(w, 'fahrer', t, {
      versatz: 1.2,
      blick,
      mund: t > 1.5 && t < 4.8 ? 'lachen' : 'zu',
    });
    gesicht(w, 'mitfahrer', t, {
      versatz: 0.3,
      blick: -blick,
      mund: (t > 1.2 && t < 1.65) || kaut ? 'offen' : t > 4.6 && t < 5.8 ? 'lachen' : 'zu',
    });
  },
  limousine(w, t) {
    const blick = zwischen(t, 3, 4.8);
    // Die Kaugummiblase wächst, platzt und beginnt klein von vorn
    const blase = t < 3.6 ? 0.12 + (0.95 * t) / 3.6 : t < 3.75 ? 1.35 : 0.12;
    w.teil('antenne', { dreh: 2 * welle(2 * t) * (0.4 + schlag(t)) });
    w.teil('fuchsschwanz', { dreh: 7 * welle(t, 0.13) });
    w.teil('fahrer-kopf', { dreh: 2.6 * welle(t / 2), y: 2 * schlag(t) });
    w.teil('fahrer-zahnstocher', { dreh: 9 * welle(t / 2) });
    w.teil('fahrer-schnauzer', { dreh: 2 * welle(t / 2) });
    w.teil('mitfahrer-kopf', { dreh: -2.4 * welle(t, 0.12), y: 2 * schlag(t - 0.1) });
    w.teil('mitfahrer-zopf', { dreh: 4 * welle(t, 0.16) });
    w.teil('mitfahrer-creole', { dreh: -9 * welle(t, 0.1) });
    w.teil('mitfahrer-kaugummi', { mass: blase });
    w.teil('wackeldackel', { dreh: 9 * welle(1.5 * t) });
    gesicht(w, 'fahrer', t, { versatz: 0.7, blick: -blick });
    gesicht(w, 'mitfahrer', t, { versatz: 1.9, blick });
  },
  mofafahrer(w, t) {
    w.teil('fahrer', { dreh: 0.8 * welle(t) });
    w.teil('huhn', { y: -3 * schlag(t - 0.15) });
    // Hühner nicken ruckartig
    w.teil('huhn-kopf', { x: -9 * zwischen(rest(t, 1), 0.1, 0.5, 0.1), dreh: 3 * welle(t) });
    for (const i of [1, 2, 3]) {
      // Der Qualm wächst aus dem Endrohr, zieht nach hinten und löst sich auf
      const u = rest(t * 1.5 + i / 3, 1);
      w.nach(`qualm-${i}`, {
        ort: w.hinten ? [340 - 60 * u, 636 - 70 * u] : [758 + 130 * u, 634 - 60 * u ** 1.5],
        mass: 0.3 + 0.8 * u,
        deckung: Math.min(1, 3 * (1 - u)),
      });
    }
    w.teil('fahrer-kopf', { dreh: 3 * welle(t, 0.08), y: 2 * schlag(t) });
    // Der Helm ist zu groß und schlackert dem Kopf hinterher
    w.teil('fahrer-helm', { dreh: 4 * welle(t, 0.3), y: 4 * schlag(t - 0.12) });
    gesicht(w, 'fahrer', t, {
      versatz: 0.9,
      blick: -zwischen(t, 1, 2.4) + zwischen(t, 3.6, 5),
      mund: t > 0.6 && t < 4.4 ? 'lachen' : 'zu',
    });
  },
  rollerriese(w, t) {
    w.teil('fahrer', { dreh: 1.6 * welle(t, 0.1), y: 5 * schlag(t) });
    w.teil('fahrer-kopf', { dreh: -4 * welle(t, 0.18), y: 4 * schlag(t - 0.1) });
    w.teil('fahrer-helm', { dreh: 5 * welle(2 * t), y: -5 * schlag(t - 0.2) });
    gesicht(w, 'fahrer', t, {
      versatz: 0.4,
      blick: zwischen(t, 1, 2.6) - zwischen(t, 3.4, 5),
      mund: t > 1.2 && t < 2.6 ? 'offen' : t > 3.2 && t < 5.4 ? 'lachen' : 'zu',
    });
  },
  rollerwinzling(w, t) {
    // Sie hängt am Lenker und flattert hinterher wie eine Fahne
    w.teil('fahrer', { dreh: 5 * welle(t) + 2.5 * welle(3 * t) });
    w.teil('fahrer-kopf', { dreh: -4 * welle(t, 0.1) });
    w.teil('bein-1', { dreh: 11 * welle(2 * t) });
    w.teil('bein-2', { dreh: -11 * welle(2 * t, 0.1) });
    w.teil('schal', { dreh: 7 * welle(3 * t) });
    w.teil('haare', { dreh: 5 * welle(3 * t, 0.2) });
    w.teil('ohr-hinten', { dreh: 6 * welle(4 * t) });
    gesicht(w, 'fahrer', t, {
      versatz: 1.7,
      blick: -zwischen(t, 0.8, 2) + zwischen(t, 3, 4.6),
      mund: rest(t, 3) < 2.2 ? 'lachen' : 'offen',
    });
  },
};

/** Farbe, Besetzung und Licht. Schreibt nur, wenn sich etwas geändert hat. */
function statte(svg, name, { farbe, besetzung, lichter }) {
  const wahl = [farbe, besetzung, lichter].join();
  if (svg.dataset.wahl === wahl) return;
  svg.dataset.wahl = wahl;
  const toene = Object.values(FARBEN[name])
    .flatMap(Object.keys)
    .map((k) => [k, FARBEN[name][farbe]?.[k]]);
  for (const [k, wert] of toene)
    for (const [endung, mass] of [
      ['', 1],
      ['_s', 0.72],
      ['_h', 1.2],
      ['_g', 1.75],
      ['_d', 0.5],
    ])
      for (const el of svg.querySelectorAll(`[data-farbe="${k}${endung}"]`))
        for (const art of ['fill', 'stroke']) {
          // Konturen behalten ihre Linienfarbe, nur farbige Linien ohne Füllung wechseln mit
          if (art === 'stroke' && el.getAttribute('fill') !== 'none') continue;
          if (art === 'fill' && el.getAttribute('fill') === 'none') continue;
          el.dataset.grund ??= el.getAttribute(art);
          el.setAttribute(art, wert ? heller(wert, mass) : el.dataset.grund);
        }
  const da = {
    fahrer: besetzung !== 'leer',
    mitfahrer: besetzung === 'voll',
    leer: besetzung === 'leer',
  };
  const zeige = (el, an) =>
    an ? el.removeAttribute('display') : el.setAttribute('display', 'none');
  for (const el of svg.querySelectorAll('[data-wer]')) zeige(el, da[el.dataset.wer]);
  for (const el of svg.querySelectorAll('[data-teil="lichter"]')) zeige(el, lichter);
}

/** Setzt ein Fahrzeug samt Insassen auf den Zeitpunkt sekunde. */
export function setzeAutoproll(
  svg,
  sekunde,
  { strecke = 0, farbe, besetzung = 'voll', lichter = false, stimmung, reden, kaugummi } = {},
) {
  const w = werkzeug(svg);
  const { figur: name, ansicht } = svg.dataset;
  statte(svg, name, { farbe, besetzung, lichter });
  const t = rest(sekunde, DAUER);
  // Autos wippen im Bass, das Mofa rüttelt, die Stehroller eiern wild
  const [neigung, huepfer] = name.startsWith('roller')
    ? [5 * welle(t) + 2.5 * welle(2 * t, 0.2), 3 * Math.abs(welle(2 * t))]
    : name === 'mofafahrer'
      ? [0.35 * welle(t), 2 * Math.abs(welle(4 * t))]
      : [0.25 * welle(t), 5 * schlag(t)];
  const an = besetzung !== 'leer';
  if (name.startsWith('roller') && ansicht)
    // Von vorn und hinten kippt der ganze Roller, mal auf das eine, mal auf das andere Rad
    w.kippe('aufbau', an ? neigung : 0, name === 'rollerriese' ? 93 : 144);
  else w.teil('aufbau', { dreh: an ? neigung : 0, y: an ? -huepfer : 0 });
  w.teil('auspuff', { y: an ? -huepfer + 1.2 * welle(8 * t) : 0 });
  const dreh = -((strecke / MASSE[name].rad) * 180) / Math.PI;
  for (const rad of ['rad-vorn', 'rad-hinten']) w.teil(rad, { dreh });
  // Von vorn und hinten läuft das Profil der Reifen
  w.teil('profil', { y: rest(ansicht === 'ruecken' ? -strecke : strecke, 22) });
  w.teil('wuerfel', { dreh: 9 * welle(t, 0.1) });
  ABLAUF[name](w, t);
  if (kaugummi !== undefined) w.teil('mitfahrer-kaugummi', { mass: kaugummi });
  if (stimmung)
    for (const person of ['fahrer', 'mitfahrer']) {
      w.zustand(`${person}-mund`, STIMMUNGEN[stimmung]);
      if (stimmung === 'doest') w.zustand(`${person}-augen`, 'zu');
    }
  for (const [person, auf] of Object.entries(reden ?? {})) {
    w.zustand(`${person}-mund`, auf > 0.3 ? 'offen' : 'zu');
    w.lippen(person, auf);
  }
}
