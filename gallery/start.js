/**
 * Übersicht über alles Gezeichnete. Der Inhalt kommt aus bestand.json, das der Build aus den Dateien schreibt:
 * Neue Figuren, Szenen und Gegenstände erscheinen hier ohne eigenen Handgriff.
 */
import '../shared/fonts/page.css';
import './style.css';
import { navigation } from '../shared/brand/navigation.js';

const MARKE = import.meta.env.DEV ? './shared/brand/' : './brand/';
const NEUESTE = 12;

navigation('start', { wurzel: './', marke: MARKE });

const lade = (datei) =>
  fetch(`${MARKE}bibliothek/${datei}`).then((r) => {
    if (!r.ok) throw new Error(`${datei}: ${r.status}`);
    return r.json();
  });
const $ = (id) => document.getElementById(id);
const h = (tag, eigenschaften = {}, ...kinder) => {
  const el = Object.assign(document.createElement(tag), eigenschaften);
  el.append(...kinder.flat().filter(Boolean));
  return el;
};

/** Dateien für das Vorschaubild, mehrere liegen übereinander. */
function dateien({ varianten: [v] }) {
  // Der Rand um die Figur ist Platz für Posen, die Vorschau lässt ihn weg
  if (v.rig) return [`${v.rig}#svgView(viewBox(-265,-15,530,1030))`];
  if (v.fahrzeug) return [v.fahrzeug];
  if (v.lagen) return v.lagen.nacht ?? v.lagen.tag;
  const f = v.fassungen;
  return [f.nacht ?? f.hell ?? f.weiss ?? f.einzeln ?? Object.values(f).find(Boolean)];
}
const FUELLT = 'absolute inset-0 size-full';
const bild = (e) =>
  dateien(e).map((datei) =>
    h('img', {
      src: MARKE + datei,
      alt: '',
      loading: 'lazy',
      decoding: 'async',
      className: `${FUELLT} ${e.art === 'szene' ? 'object-cover' : 'object-contain p-2'}`,
    }),
  );
// Figuren haben dunkle Konturen und stehen auf hellem Grund, Nachtfassungen auf dunklem
const grund = (e) =>
  ['figur', 'fahrzeug'].includes(e.art) ? 'bg-white' : 'bg-white/20 bg-linear-to-b to-white/10';

const ziel = (e) =>
  e.art === 'figur'
    ? `${MARKE}figuren/rigs.html?figur=${e.id}`
    : `${MARKE}bibliothek/#${encodeURIComponent(e.id)}`;

const RAHMEN =
  'group block rounded-lg focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-secondary';
const TITEL = 'mt-2 block leading-snug group-hover:text-secondary group-hover:underline';

function karte(e, zusatz) {
  const breit = e.art === 'szene';
  return h(
    'li',
    { className: breit ? 'col-span-2' : '' },
    h(
      'a',
      { href: ziel(e), className: RAHMEN },
      h(
        'span',
        {
          className: `relative block overflow-hidden rounded-lg ${e.art === 'figur' ? 'h-64' : 'h-44'} ${grund(e)}`,
        },
        bild(e),
      ),
      h('span', { className: TITEL, textContent: e.titel }),
      zusatz && h('span', { className: 'block text-sm text-white/75', textContent: zusatz }),
    ),
  );
}

/** Ganze Gruppe als eine Kachel mit vier Beispielen, sie öffnet die gefilterte Bibliothek. */
const kachel = (id, titel, liste) =>
  h(
    'li',
    { className: 'col-span-2' },
    h(
      'a',
      { href: `${MARKE}bibliothek/?ort=${encodeURIComponent(id)}`, className: RAHMEN },
      h(
        'span',
        { className: 'grid h-44 grid-cols-4 gap-1 overflow-hidden rounded-lg' },
        liste
          .slice(0, 4)
          .map((e) => h('span', { className: `relative block ${grund(e)}` }, bild(e))),
      ),
      h('span', { className: TITEL, textContent: titel }),
      h('span', {
        className: 'block text-sm text-white/75',
        textContent: liste.length === 1 ? '1 Eintrag' : `${liste.length} Einträge`,
      }),
    ),
  );

const raster = (kinder) =>
  h(
    'ul',
    {
      className: 'mt-3 grid grid-cols-[repeat(auto-fill,minmax(140px,1fr))] gap-x-4 gap-y-6',
    },
    kinder,
  );
const abschnitt = (id, titel, ...kinder) =>
  h(
    'section',
    { id, className: 'scroll-mt-4 pt-10' },
    h('h2', { className: 'text-2xl text-secondary', textContent: titel }),
    kinder,
  );
const gruppe = (titel, kinder) => [
  h('h3', { className: 'mt-6 text-lg', textContent: titel }),
  raster(kinder),
];

async function start() {
  const [{ bereiche, gruppen, eintraege }, neu] = await Promise.all([
    lade('bestand.json'),
    lade('neu.json').catch(() => ({})),
  ]);
  const nach = new Map(eintraege.map((e) => [e.id, e]));
  const tag = (zeit) =>
    new Date(zeit).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' });
  // neu.json ist nach Datum sortiert, das Neueste zuerst
  const neueste = Object.entries(neu)
    .filter(([id]) => nach.has(id))
    .slice(0, NEUESTE);

  const abschnitte = [
    neueste.length &&
      abschnitt(
        'zuletzt',
        'Zuletzt dazugekommen',
        raster(neueste.map(([id, zeit]) => karte(nach.get(id), tag(zeit)))),
      ),
    ...Object.entries(bereiche).map(([bereich, titel]) => {
      const reihen = Object.entries(gruppen)
        .filter(([, g]) => g.bereich === bereich)
        .map(([id, g]) => [id, g.titel, eintraege.filter((e) => e.gruppe === id)]);
      // Gegenstände sind zu viele für einzelne Karten, sie stehen je Gruppe in einer Kachel
      const inhalt =
        bereich === 'gegenstaende'
          ? [raster(reihen.map((r) => kachel(...r)))]
          : reihen.flatMap(([, t, liste]) =>
              gruppe(
                t,
                liste.map((e) => karte(e)),
              ),
            );
      return abschnitt(bereich, titel, ...inhalt);
    }),
  ].filter(Boolean);

  $('sprung').replaceChildren(
    ...abschnitte.map((a) =>
      h('a', {
        href: `#${a.id}`,
        textContent: a.firstChild.textContent,
        className: 'text-secondary underline underline-offset-4',
      }),
    ),
  );

  const suche = $('suche');
  const zeige = () => {
    const worte = suche.value.toLowerCase().split(/\s+/).filter(Boolean);
    $('sprung').hidden = worte.length > 0;
    if (!worte.length) return $('inhalt').replaceChildren(...abschnitte);
    const treffer = eintraege.filter((e) => {
      const text = `${e.id} ${e.titel} ${gruppen[e.gruppe].titel}`.toLowerCase();
      return worte.every((w) => text.includes(w));
    });
    $('inhalt').replaceChildren(
      h('p', {
        className: 'mt-8 text-white/80',
        role: 'status',
        textContent: treffer.length
          ? `${treffer.length} von ${eintraege.length} Einträgen`
          : 'Dazu ist noch nichts gezeichnet.',
      }),
      raster(treffer.map((e) => karte(e))),
    );
  };
  suche.addEventListener('input', zeige);
  zeige();
  // Der Abschnitt aus der Adresse ist erst jetzt da
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

start().catch((fehler) => {
  console.error(fehler);
  $('inhalt').textContent = 'Der Bestand lädt nicht. Bitte die Seite neu laden.';
});
