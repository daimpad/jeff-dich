/** Bestandsseite: Liste, Filter und Einzelansicht. Daten aus bestand.json, Bilder und Downloads aus ausgabe.js. */
import { navigation } from '../navigation.js';
import { baueElement } from './element.js';
import { BEWEGUNGEN } from './bewegungen.js';
import {
  fahrzeug,
  fassungen,
  fertigeDatei,
  pngBlob,
  speichere,
  svgText,
  szeneBewegt,
  szenenEbenen,
} from './ausgabe.js';

navigation('bestand');

const { bereiche, gruppen, eintraege } = await fetch('bestand.json').then((r) => r.json());

const NAMEN = {
  tag: 'Tag',
  nacht: 'Nacht',
  ohne: 'Ohne Szenenlicht',
  weiss: 'Weiß',
  gruen: 'Grün',
  dunkel: 'Dunkle Kontur',
  hell: 'Helle Kontur',
  einzeln: 'Bild',
};
// Welche Fassung zu Tag und Nacht gezeigt wird und auf welchem Grund sie steht
const ZEIGE = {
  tag: ['tag', 'dunkel', 'gruen', 'einzeln', 'nacht'],
  nacht: ['nacht', 'hell', 'weiss', 'einzeln', 'tag'],
};
const GRUND = {
  tag: 'tag',
  nacht: 'nacht',
  gruen: 'hell',
  dunkel: 'hell',
  weiss: 'dunkel',
  hell: 'dunkel',
};
const GROESSEN = { klein: [1000, 1280], mittel: [2000, 1920], gross: [4000, 3840] };

const bereichVon = (e) => gruppen[e.gruppe].bereich;
const tagUndNacht = (e) => {
  const f = fassungen(e.varianten[0]);
  return Boolean(f.tag && f.nacht);
};
// Logos und Vorlagen brauchen weder Tag und Nacht noch Bewegung
const istMarke = (e) => bereichVon(e) === 'marke';
const STAND = {
  '': ['Jeder Stand', () => true],
  bewegt: ['Bewegt sich', (e) => e.bewegt],
  steht: ['Steht still', (e) => !istMarke(e) && !e.bewegt],
  zeiten: ['Tag und Nacht vorhanden', tagUndNacht],
  zeitfehlt: ['Tag oder Nacht fehlt', (e) => !istMarke(e) && !tagUndNacht(e)],
  offen: ['Offene Punkte', (e) => e.offen.length > 0],
  zurueck: ['Zurückgestellt', (e) => e.zurueckgestellt],
};

function ortAusAdresse() {
  const ort = new URLSearchParams(location.search).get('ort') ?? '';
  return ort in gruppen || ort.replace('alle-', '') in bereiche ? ort : '';
}

const stand = {
  zeit: 'nacht',
  // ?ort=tiere zeigt nur diese Gruppe, ?ort=alle-figuren den ganzen Bereich
  ort: ortAusAdresse(),
  stand: '',
  suche: '',
  png: 'mittel',
  laeuft: !matchMedia('(prefers-reduced-motion: reduce)').matches,
};

const $ = (id) => document.getElementById(id);
const h = (tag, eigenschaften = {}, ...kinder) => {
  const el = Object.assign(document.createElement(tag), eigenschaften);
  el.append(...kinder.flat().filter((k) => k !== null && k !== undefined && k !== false));
  return el;
};
const knopf = (textContent, onclick, mehr = {}) =>
  h('button', { type: 'button', textContent, onclick, ...mehr });
const schalter = (text, an, onclick) => {
  const b = knopf(text, onclick);
  b.setAttribute('aria-pressed', an);
  return b;
};
const option = ([value, textContent]) => h('option', { value, textContent });
const auswahl = (name, inhalt, wert, onchange) => {
  const s = h('select', { onchange: () => onchange(s.value) }, inhalt);
  s.value = wert;
  s.setAttribute('aria-label', name);
  return s;
};

/* Bilder */

const gezeigt = (v, zeit = stand.zeit) => ZEIGE[zeit].find((f) => fassungen(v)[f]);
const grund = (fassung) => GRUND[fassung] ?? stand.zeit;

const adressen = new Map();
/** Adresse für ein <img>: die Datei selbst oder ein hier zusammengesetztes Bild. */
function adresse(e, v, fassung) {
  const datei = fertigeDatei(v, fassung);
  if (datei) return Promise.resolve(`../${datei}`);
  const name = `${e.id}|${v.titel}|${fassung}`;
  if (!adressen.has(name))
    adressen.set(
      name,
      svgText(e, v, fassung).then((text) =>
        URL.createObjectURL(new Blob([text], { type: 'image/svg+xml' })),
      ),
    );
  return adressen.get(name);
}
async function bild(e, v, fassung) {
  return h('img', { src: await adresse(e, v, fassung), alt: '', decoding: 'async' });
}

/* Laden */

const kurz = (text) =>
  text
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
const dateiname = (e, v, fassung) =>
  [e.id, e.varianten.length > 1 && kurz(v.titel), fassung !== 'einzeln' && fassung]
    .filter(Boolean)
    .join('_');

/** Knopf, der ein Bild erst beim Klick erzeugt und solange „…“ zeigt. */
function erzeuge(text, titel, tun) {
  const b = knopf(text, async () => {
    b.disabled = true;
    b.textContent = '…';
    try {
      await tun();
      b.textContent = text;
    } catch (fehler) {
      console.error(fehler);
      b.textContent = 'Fehler';
    }
    b.disabled = false;
  });
  b.setAttribute('aria-label', titel);
  return b;
}

/** Zeile „Tag SVG PNG“. In der Einzelansicht ist der Name ein Schalter, der diese Fassung zeigt. */
function ladezeile(e, v, fassung, ansehen) {
  const vorhanden = fassungen(v)[fassung];
  const name =
    ansehen && vorhanden
      ? schalter(NAMEN[fassung], ansehen.fassung === fassung, () => ansehen.zeige(fassung))
      : h('span', { textContent: NAMEN[fassung] });
  name.classList.add('name');
  if (!vorhanden)
    return h(
      'div',
      { className: 'ladezeile' },
      name,
      h('span', { className: 'fehlt', textContent: 'fehlt' }),
    );
  const titel = `${e.titel}, ${v.titel}, ${NAMEN[fassung]}`;
  const ziel = dateiname(e, v, fassung);
  const datei = fertigeDatei(v, fassung);
  const alsSvg = (text) => new Blob([text], { type: 'image/svg+xml' });
  let svg;
  if (datei) {
    svg = h('a', {
      className: 'knopf',
      href: `../${datei}`,
      download: `${ziel}.svg`,
      textContent: 'SVG',
    });
    svg.setAttribute('aria-label', `${titel} als SVG laden`);
  } else
    svg = erzeuge('SVG', `${titel} als SVG laden`, async () =>
      speichere(alsSvg(await svgText(e, v, fassung)), `${ziel}.svg`),
    );
  return h(
    'div',
    { className: 'ladezeile' },
    name,
    svg,
    erzeuge('PNG', `${titel} als PNG laden`, async () => {
      const laenge = GROESSEN[stand.png][e.art === 'szene' ? 1 : 0];
      speichere(await pngBlob(await svgText(e, v, fassung), laenge), `${ziel}.png`);
    }),
    ansehen &&
      e.ebenen &&
      v === e.varianten[0] &&
      erzeuge('SVG, bewegt', `${titel} als bewegtes SVG laden`, async () =>
        speichere(alsSvg(await szeneBewegt(e, fassung)), `${ziel}_bewegt.svg`),
      ),
  );
}
const ladezeilen = (e, v, ansehen) =>
  h(
    'div',
    { className: 'laden' },
    Object.keys(fassungen(v))
      .filter((f) => ansehen || f !== 'ohne')
      .map((f) => ladezeile(e, v, f, ansehen)),
  );

/* Stand */

function angaben(e) {
  if (e.art === 'figur')
    return [
      e.ansichten === 3 ? 'vorn, Seite und hinten' : `${e.ansichten} von 3 Ansichten`,
      'alle Gelenke beweglich',
      e.gesicht && 'Augen und Mund beweglich',
      e.instrument && `mit ${e.instrument}`,
    ].filter(Boolean);
  if (e.art === 'fahrzeug')
    return [
      'vorn, Seite und hinten',
      `${e.varianten.length} Bilder`,
      'Räder, Augen und Mund beweglich',
    ];
  const viele = e.varianten.length > 1 && e.art === 'bild' && `${e.varianten.length} Bilder`;
  if (istMarke(e)) return [viele].filter(Boolean);
  return [
    viele,
    e.bewegt ? 'bewegt sich' : 'steht still',
    e.art === 'gegenstand' && 'eine Ansicht',
    e.art === 'szene' &&
      e.varianten[1]?.titel === 'Nur Hintergrund' &&
      'Vorder- und Hintergrund getrennt',
  ].filter(Boolean);
}
const punkte = (e) => [
  ...(e.zurueckgestellt ? ['Zurückgestellt, erscheint zurzeit in keinem Bild'] : []),
  ...e.offen,
];

/* Karten laden und bewegen sich nur, solange sie zu sehen sind */

const aktiv = new Map();
const beobachter = new IntersectionObserver(
  (sichtungen) => {
    for (const { target, isIntersecting } of sichtungen) {
      const laufend = aktiv.get(target);
      if (!isIntersecting) laufend?.pause();
      else if (aktiv.has(target)) stand.laeuft && laufend?.play();
      else {
        aktiv.set(target, null);
        fuelle(target).catch((fehler) => {
          console.error(fehler);
          target.textContent = 'Bild lädt nicht';
        });
      }
    }
  },
  { rootMargin: '200px' },
);
async function fuelle(ziel) {
  const { e, v, fassung } = ziel;
  if (e.art !== 'gegenstand') return ziel.replaceChildren(await bild(e, v, fassung));
  const el = baueElement(await svgText(e, v, fassung));
  if (!stand.laeuft) el.pause();
  aktiv.set(ziel, el);
  ziel.replaceChildren(el.root);
}

function karte(e) {
  const v = e.varianten[0];
  const fassung = gezeigt(v);
  const flaeche = knopf('', () => zeigeDetail(e), {
    className: `bild ${grund(fassung)}`,
    e,
    v,
    fassung,
  });
  flaeche.setAttribute('aria-label', `${e.titel} ansehen`);
  beobachter.observe(flaeche);
  return h(
    'li',
    { className: 'karte' },
    flaeche,
    h(
      'div',
      { className: 'text' },
      h('h3', { textContent: e.titel }),
      angaben(e).length > 0 && h('p', { className: 'info', textContent: angaben(e).join(', ') }),
      punkte(e).map((p) => h('p', { className: 'info offen', textContent: p })),
      ladezeilen(e, v),
    ),
  );
}

function zeigeListe() {
  beobachter.disconnect();
  aktiv.clear();
  const suche = stand.suche.trim().toLowerCase();
  const passt = STAND[stand.stand][1];
  const treffer = eintraege.filter(
    (e) =>
      (!stand.ort || e.gruppe === stand.ort || bereichVon(e) === stand.ort.replace('alle-', '')) &&
      passt(e) &&
      `${e.id} ${e.titel} ${gruppen[e.gruppe].titel}`.toLowerCase().includes(suche),
  );
  $('treffer').textContent = treffer.length
    ? `${treffer.length} von ${eintraege.length} Einträgen`
    : 'Kein Eintrag passt zu dieser Auswahl.';
  $('liste').replaceChildren(
    ...Object.entries(gruppen).flatMap(([id, { titel, bereich }]) => {
      const karten = treffer.filter((e) => e.gruppe === id).map(karte);
      if (!karten.length) return [];
      const raster = h(
        'ul',
        { className: bereich === 'szenen' ? 'raster breit' : 'raster' },
        karten,
      );
      return [h('section', { id: `gruppe-${id}` }, h('h2', { textContent: titel }), raster)];
    }),
  );
}

/* Überblick und Bedienung */

function setze(neu) {
  Object.assign(stand, neu);
  const adresse = new URL(location.href);
  if (stand.ort) adresse.searchParams.set('ort', stand.ort);
  else adresse.searchParams.delete('ort');
  history.replaceState(null, '', adresse);
  zeigeLeiste();
  zeigeListe();
}
function zeigeUeberblick() {
  const spalten = [
    ['Einträge', ''],
    ['Tag und Nacht', 'zeiten'],
    ['bewegt sich', 'bewegt'],
    ['offene Punkte', 'offen'],
  ];
  const kopfzelle = (textContent) => h('th', { scope: 'col', textContent });
  const springe = (neu) => () => {
    setze({ suche: '', ...neu });
    $('leiste').scrollIntoView();
  };
  $('ueberblick').append(
    h(
      'thead',
      {},
      h(
        'tr',
        {},
        kopfzelle(''),
        spalten.map(([t]) => kopfzelle(t)),
      ),
    ),
    h(
      'tbody',
      {},
      Object.entries(bereiche).map(([id, titel]) => {
        const alle = eintraege.filter((e) => bereichVon(e) === id);
        const ort = `alle-${id}`;
        return h(
          'tr',
          {},
          h('th', { scope: 'row' }, knopf(titel, springe({ ort, stand: '' }))),
          spalten.map(([name, art]) => {
            const zahl = alle.filter(STAND[art][1]).length;
            if (id === 'marke' && art) return h('td', { textContent: '–' });
            const b = zahl ? knopf(zahl, springe({ ort, stand: art })) : '0';
            if (zahl) b.setAttribute('aria-label', `${titel}, ${name}: ${zahl} zeigen`);
            return h('td', {}, b);
          }),
        );
      }),
    ),
  );
}

function zeigeLeiste() {
  const suche = h('input', {
    type: 'search',
    placeholder: 'Suchen',
    value: stand.suche,
    oninput: () => {
      stand.suche = suche.value;
      zeigeListe();
    },
  });
  suche.setAttribute('aria-label', 'Im Bestand suchen');
  const orte = Object.entries(bereiche).map(([id, label]) =>
    h(
      'optgroup',
      { label },
      option([`alle-${id}`, `${label}, alle`]),
      Object.entries(gruppen)
        .filter(([, g]) => g.bereich === id)
        .map(([g, { titel }]) => option([g, titel])),
    ),
  );
  const staende = Object.entries(STAND).map(([id, [titel]]) => option([id, titel]));
  $('filter').replaceChildren(
    suche,
    auswahl('Bereich', [option(['', 'Ganzer Bestand']), ...orte], stand.ort, (ort) =>
      setze({ ort }),
    ),
    auswahl('Stand', staende, stand.stand, (wert) => setze({ stand: wert })),
  );
  $('ansicht').replaceChildren(
    schalter('Tag', stand.zeit === 'tag', () => setze({ zeit: 'tag' })),
    schalter('Nacht', stand.zeit === 'nacht', () => setze({ zeit: 'nacht' })),
    schalter('Bewegung', stand.laeuft, () => {
      stand.laeuft = !stand.laeuft;
      zeigeLeiste();
      for (const el of aktiv.values()) stand.laeuft ? el?.play() : el?.pause();
    }),
    auswahl(
      'Größe der PNG-Bilder',
      Object.entries(GROESSEN).map(([id, [px]]) => option([id, `PNG ${px} px`])),
      stand.png,
      (png) => (stand.png = png),
    ),
  );
}

/* Einzelansicht */

/** Bewegte Szene: Ebenen übereinander, die Bewegung steckt in den Dateien. */
async function szeneInBewegung(e, zeit) {
  const ebenen = await szenenEbenen(e, zeit);
  return h(
    'div',
    { className: 'lagen' },
    ebenen.map(({ datei }) => h('img', { src: `../${datei}`, alt: '' })),
  );
}

function verweise(e) {
  const link = (href, textContent) => h('a', { href, textContent });
  if (e.art === 'figur')
    return [link(`../figuren/rigs.html?figur=${e.id}`, 'Bewegen, Posen und Mimik einstellen')];
  if (e.gruppe === 'motive')
    return [
      link('../figuren/uebersicht.html', 'Alle Motive im Überblick'),
      link('../figuren/rigs.html', 'Eigene Pose stellen und speichern'),
    ];
  if (e.artefakt)
    return [link(`../../artifacts/${e.artefakt}/`, 'Als bewegte Szene für die Webseite')];
  return [];
}

/** Bewegte Teile einzeln anhalten und den Aufruf für Webseite und Film zeigen. */
function einbau(e, wahl, zeige) {
  const teile = h('div', { className: 'zeile' });
  const code = h('pre');
  const aussen = Object.entries(BEWEGUNGEN)
    .filter(([, b]) => b.aussen)
    .map(([id, b]) => option([id, `${id}: ${b.titel}`]));
  const stelle = () => {
    teile.replaceChildren(
      ...e.teile.map((t) =>
        schalter(t, !wahl.ruhig.includes(t), () => {
          wahl.ruhig = wahl.ruhig.includes(t)
            ? wahl.ruhig.filter((x) => x !== t)
            : [...wahl.ruhig, t];
          stelle();
          zeige();
        }),
      ),
    );
    const angabe = Object.entries({ zeit: wahl.fassung, ...optionen(wahl) })
      .map(([k, w]) => `${k}: ${JSON.stringify(w).replaceAll('"', "'")}`)
      .join(', ');
    code.textContent = `await mountElement(container, '${e.id}', { ${angabe} });`;
  };
  stelle();
  return h(
    'details',
    {},
    h('summary', { textContent: 'Bewegung testen und einbauen' }),
    e.teile.length > 0 && h('div', { className: 'zeile' }, 'Bewegte Teile:', teile),
    h(
      'div',
      { className: 'zeile' },
      'Ganzes Element:',
      auswahl('Bewegung', [option(['', 'steht']), ...aussen], wahl.bewegung, (b) => {
        wahl.bewegung = b;
        stelle();
        zeige();
      }),
    ),
    code,
  );
}
const optionen = ({ bewegung, ruhig }) => ({
  ...(bewegung && { bewegung }),
  ...(ruhig.length && { ruhig }),
});

function zeigeDetail(e) {
  const wahl = { v: e.varianten[0], fassung: gezeigt(e.varianten[0]), bewegung: '', ruhig: [] };
  const buehne = h('div', { className: 'gross' });
  const inhalt = h('div', { className: 'angaben' });
  let nummer = 0;
  let laufend;
  $('detail').addEventListener('close', () => laufend?.pause(), { once: true });

  const zeige = async () => {
    const meine = ++nummer;
    const { fassung } = wahl;
    let neu;
    if (e.art === 'gegenstand') {
      const el = baueElement(await svgText(e, wahl.v, fassung), optionen(wahl));
      if (!stand.laeuft) el.pause();
      neu = el.root;
    } else if (e.art === 'fahrzeug') {
      const auto = await fahrzeug(wahl.v, fassung);
      if (meine === nummer) {
        laufend?.pause();
        laufend = auto;
        if (stand.laeuft) auto.play();
      }
      neu = auto.root;
    } else if (e.ebenen && stand.laeuft && wahl.v === e.varianten[0])
      neu = await szeneInBewegung(e, fassung);
    else neu = await bild(e, wahl.v, fassung);
    if (meine !== nummer) return;
    buehne.className = `gross ${e.art === 'szene' ? 'szene dunkel' : grund(fassung)}`;
    buehne.replaceChildren(neu);
  };

  const varianten = h('div');
  const waehle = (v) => () => {
    wahl.v = v;
    if (!fassungen(v)[wahl.fassung]) wahl.fassung = gezeigt(v);
    beschrifte();
    zeige();
  };
  function beschrifte() {
    if (e.varianten.length > 1) {
      const bilder = ['bild', 'fahrzeug'].includes(e.art) && e.varianten.length > 3;
      const position = varianten.scrollLeft;
      varianten.className = bilder ? 'reihe' : 'zeile';
      varianten.replaceChildren(
        ...e.varianten.map((v) => {
          const b = schalter(v.titel, v === wahl.v, waehle(v));
          const { fassung } = wahl;
          if (bilder) {
            const img = h('img', { loading: 'lazy', alt: '', className: grund(fassung) });
            b.prepend(img);
            adresse(e, v, fassung).then((src) => (img.src = src), console.error);
          }
          return b;
        }),
      );
      varianten.scrollLeft = position;
    }
    const links = verweise(e);
    // Tastaturfokus und aufgeklappter Teil überstehen das Neuzeichnen
    const fokus = inhalt.contains(document.activeElement) && document.activeElement.textContent;
    const offen = inhalt.querySelector('details')?.open;
    inhalt.replaceChildren(
      h('h2', { id: 'detail-titel', textContent: e.titel }),
      ...(e.varianten.length > 1 ? [varianten] : []),
      ladezeilen(e, wahl.v, {
        fassung: wahl.fassung,
        zeige: (fassung) => {
          wahl.fassung = fassung;
          beschrifte();
          zeige();
        },
      }),
      h(
        'div',
        {},
        h('p', { textContent: angaben(e).join(', ') }),
        punkte(e).length > 0 &&
          h(
            'ul',
            { className: 'offen' },
            punkte(e).map((p) => h('li', { textContent: p })),
          ),
        h('p', { className: 'info', textContent: `${gruppen[e.gruppe].titel}, Kennung: ${e.id}` }),
      ),
      ...(links.length ? [h('div', { className: 'zeile' }, links)] : []),
      ...(e.art === 'gegenstand' ? [einbau(e, wahl, zeige)] : []),
    );
    if (offen) inhalt.querySelector('details').open = true;
    if (fokus) [...inhalt.querySelectorAll('button')].find((b) => b.textContent === fokus)?.focus();
  }
  beschrifte();
  zeige().catch((fehler) => {
    console.error(fehler);
    buehne.textContent = 'Bild lädt nicht';
  });
  $('detail').replaceChildren(
    knopf('Schließen', () => $('detail').close(), { className: 'schliessen' }),
    buehne,
    inhalt,
  );
  if (!$('detail').open) $('detail').showModal();
  history.replaceState(null, '', `#${e.id}`);
}
$('detail').addEventListener('close', () => {
  $('detail').replaceChildren();
  history.replaceState(null, '', location.pathname + location.search);
});
$('detail').addEventListener('click', (ev) => ev.target === $('detail') && ev.target.close());

/** Verweis auf einen Eintrag, etwa …/bibliothek/#kuh */
function oeffneAdresse() {
  const e = eintraege.find((x) => x.id === decodeURIComponent(location.hash.slice(1)));
  if (e) zeigeDetail(e);
}
addEventListener('hashchange', oeffneAdresse);

new ResizeObserver(([{ contentRect }]) =>
  document.documentElement.style.setProperty('--filterhoehe', `${contentRect.height + 10}px`),
).observe($('filter'));
zeigeUeberblick();
zeigeLeiste();
zeigeListe();
oeffneAdresse();
