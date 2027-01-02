import { createContext, useContext, useId } from 'react';
import { random } from 'remotion';
import {
  poseFuerFrontal,
  nickenFrontal,
} from '../../../shared/brand/figuren/rigs/steuerung-frontal.js';
import { gehen, poseFuer, rollen } from '../../../shared/brand/figuren/rigs/steuerung.js';
import { hoeheVon } from '../../../shared/brand/figuren/rigs/groessen.js';
import { mundBei } from '../../../shared/brand/figuren/rigs/mimik.js';
import { lichtFuer, lichtfilter, schattenlage } from '../../../shared/brand/figuren/szenenlicht.js';
import { Element } from '../Element.jsx';
import { EINHEITEN, Figur } from '../Figur.jsx';
import { Kamera } from '../Kamera.jsx';
import { useFormat } from '../format.js';
import { Fundstueck } from '../fundstuecke.jsx';
import { LEUTE } from '../Menge.jsx';
import { FLUSEN_BREIT, Zerstieben } from '../Muff.jsx';
import { Umgebung } from '../Umgebung.jsx';
import { Terminbild } from '../Terminbild.jsx';
import { Menge, Wurf } from '../klo-vier/papier.jsx';
import { Spiel } from '../klo-vier/spiel.jsx';
import { Ort } from '../danke-fuers-holz/helfer.jsx';
import { PapierF } from './aus-papier.jsx';
import { Butterbrot } from './brot.jsx';
import { Gegenblick, Hinterbuehne, Seitblick } from './kulissen.jsx';
import { Laecheln } from './laecheln.jsx';
import { FEIN, OHNE_HAENDE } from './nah.js';
import { Muff, feder, klemme, lebendig, useFilm, weich, zug } from './film.jsx';
import { elfeProfil } from './elfe-profil.js';
import * as R from './requisiten.jsx';
import { VertragAmBoden, VertragVonDerBuehne } from './papier.jsx';
import { Tourplakat } from './tourplakat.jsx';
import { Festivalplakat, Haltestelle } from './wartehaus.jsx';
import { PflanzeHinten, PflanzeVorn } from './pflanze.jsx';
import { Maiskolben, Preisliste, Sojaschwein } from './zweiter-preis.jsx';

const SAAL = 'dorfgemeinschaftshaus_nacht';
const KNEIPE = 'kneipe_nacht';
const HALTESTELLE = 'bushaltestelle_nacht';
const GRILLHUETTE = 'grillhuette_nacht';

/** Ab dieser sichtbaren Höhe gilt ein Bild als Großaufnahme, die Band bekommt dann die Feinzeichnung. */
const NAH = 340;
const Grossaufnahme = createContext(false);

/**
 * Ausschnitt im Film: Schnitte innerhalb der Einstellung aus schnitte.js, [ab, x, y, Höhe, Endhöhe, End-x, End-y];
 * ohne x, y, Höhe gilt der Ausschnitt des Storyboards. Jeder Schnitt fährt ruhig näher heran.
 */
function ausschnitt({ t, dauer, schnitte }, hochkant, bild) {
  const liste = schnitte?.[hochkant ? 'hoch' : 'quer'] ?? [[0]];
  if (schnitte?.fest) return { ...schnitte.fest, weit: schnitte.fest.hoehe };
  const i = Math.max(
    0,
    liste.findLastIndex(([ab]) => t >= ab),
  );
  const [ab, x = bild.x, y = bild.y, h = bild.hoehe, nach = h * 0.94, x2 = x, y2 = y] = liste[i];
  const lang = (liste[i + 1]?.[0] ?? dauer) - ab;
  // Weite Fahrten bremsen am Ende, das leise Heranrücken läuft gleichmäßig durch
  const u = klemme((t - ab) / lang);
  const w = Math.abs(nach / h - 1) > 0.15 ? weich(u) : u;
  const hoehe = h * (nach / h) ** w;
  return { x: x + (x2 - x) * w, y: y + (y2 - y) * w, hoehe, weit: Math.max(h, nach) };
}
/**
 * Einstellung: Bildmitte und sichtbare Höhe im Querformat. hoch: [x, y, Höhe] im Hochformat, oder als Objekt nur die
 * abweichenden Werte. Bei [x, y, Höhe] richtet sich auch die Feinzeichnung nach dem Hochformat.
 * fahrt: Wegpunkte einer Kamerafahrt statt des festen Ausschnitts, siehe Kamera.jsx.
 */
export const Blick = ({ x, y, hoehe, hoch, fahrt = [], children }) => {
  const hochkant = useFormat() === 'hoch';
  const film = useFilm();
  const eigen = Array.isArray(hoch);
  const ziel = eigen ? { x: hoch[0], y: hoch[1], hoehe: hoch[2] } : { x, y, hoehe, ...hoch };
  if (film.film) {
    const jetzt = ausschnitt(film, hochkant, hochkant ? ziel : { x, y, hoehe });
    return (
      <Kamera hoch={[{ sek: 0, ...jetzt }]} quer={[{ sek: 0, ...jetzt }]}>
        <Grossaufnahme.Provider value={(jetzt.weit * (hochkant ? 1080 : 1920)) / 1920 <= NAH}>
          {children}
        </Grossaufnahme.Provider>
      </Kamera>
    );
  }
  const nah = eigen && hochkant ? (ziel.hoehe * 1080) / 1920 <= NAH : hoehe <= NAH;
  return (
    <Kamera
      hoch={fahrt.length ? fahrt : [{ sek: 0, ...ziel }]}
      quer={fahrt.length ? fahrt : [{ sek: 0, x, y, hoehe }]}
    >
      <Grossaufnahme.Provider value={nah}>{children}</Grossaufnahme.Provider>
    </Kamera>
  );
};
/** Im Hochformat rückt der Inhalt um x, y, damit alle ins schmale Bild passen; mass: verkleinert um den Punkt `um`, fort: nicht im Bild. */
const Hoch = ({ x = 0, y = 0, mass = 1, um = [985, 644], fort, children }) =>
  useFormat() !== 'hoch' ? (
    children
  ) : fort ? null : (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: 1920,
        height: 1080,
        transformOrigin: `${um[0]}px ${um[1]}px`,
        transform: `translate(${x}px, ${y}px) scale(${mass})`,
      }}
    >
      {children}
    </div>
  );
/** Der Saal; children stehen hinter Stühlen und Kuchentafel. leer: ohne beides, für Bilder im vorderen Saal. */
export const Saal = ({ leer, children }) => (
  <Umgebung
    name={`raeume/${SAAL}`}
    bewegt
    ohne={`schwarzes-brett${leer ? ' stuhlstapel kuchentafel' : ''}`}
  >
    <Festivalplakat x={1424} y={506} mass={0.98} dreh={-2} hell={0.8} />
    {children}
  </Umgebung>
);
export const Dunkel = ({ deckung = 0.62 }) => (
  <div style={{ position: 'absolute', inset: 0, background: '#05090c', opacity: deckung }} />
);

/** Figur; blick: vorn, hinten, links oder rechts (von der Seite). ohneHaende: Die Hände kommen mit dem Requisit. */
export const F = ({
  n,
  x,
  y,
  basis = 330,
  pose,
  blick = 'vorn',
  licht = SAAL,
  ohneHaende,
  publikum,
  laune,
  ...mehr
}) => {
  const nah = useContext(Grossaufnahme);
  const film = useFilm();
  const seite = blick === 'links' || blick === 'rechts';
  const haltung =
    typeof pose === 'string' ? (seite ? poseFuer(n, pose) : poseFuerFrontal(n, pose)) : pose;
  if (film.papier)
    return (
      <PapierF
        {...{ n, x, y, blick, haltung, film, publikum, laune, ...mehr }}
        haende={!ohneHaende}
        hoehe={hoeheVon(n, basis)}
      />
    );
  return (
    <Figur
      name={n}
      ansicht={seite ? 'seite' : blick}
      nach={seite ? blick : undefined}
      x={x}
      y={y}
      hoehe={hoeheVon(n, basis)}
      pose={lebendig(n, haltung, film, { seite, publikum, ...(laune && { laune }) })}
      licht={licht}
      fein={nah}
      kleide={(ohneHaende ? OHNE_HAENDE : FEIN)[nah && blick === 'vorn' ? n : 'weit']}
      {...mehr}
    />
  );
};
/** Kuh im selben Licht wie die Figuren daneben: feiner Strich, Tagfarben, Lichtrand und Schlagschatten. */
const Kuh = ({ x, y, mass = 0.98, licht = SAAL }) => {
  const { t, takt, papier } = useFilm();
  // Sie wippt gemächlich mit, die Hufe bleiben stehen
  const wippt = takt ? 0.018 * Math.abs(Math.sin((t * Math.PI) / takt)) : 0.006 * Math.sin(t * 1.8);
  const id = `kuh${useId().replace(/\W/g, '')}`;
  if (papier)
    return (
      <Wurf zoom={papier.zoom} kante>
        <Element name="kuh-fein" zeit="tag" x={x} y={y} mass={mass} />
      </Wurf>
    );
  // Der Lichtfilter rechnet in den Einheiten der Figuren
  const q = (mass / 0.98) * (330 / EINHEITEN);
  const [links, oben, breite, hoehe] = [-175, -240, 345, 250].map((v) => (v * mass) / q);
  const strahl = lichtFuer(licht, x, y - 130 * mass);
  const kuh = <Element name="kuh-fein" zeit="tag" x={-links} y={-oben} mass={mass / q} />;
  const kasten = { position: 'absolute', left: links, top: oben, width: breite, height: hoehe };
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transformOrigin: '0 0',
        transform: `scale(${q})`,
      }}
    >
      <svg width={0} height={0} style={{ position: 'absolute' }}>
        <defs dangerouslySetInnerHTML={{ __html: lichtfilter(id, strahl) }} />
      </svg>
      <div
        style={{
          position: 'absolute',
          transformOrigin: '0 0',
          transform: schattenlage(strahl.richtung, 0).replaceAll(' ', ','),
          filter: 'brightness(0)',
          opacity: 0.46,
        }}
      >
        <div style={kasten}>{kuh}</div>
      </div>
      <div
        style={{
          ...kasten,
          filter: `url(#${id})`,
          transformOrigin: `50% ${(100 * -oben) / hoehe}%`,
          transform: wippt ? `scale(1, ${1 + wippt})` : undefined,
        }}
      >
        {kuh}
      </div>
    </div>
  );
};
/** Auf der Bühne im Seitblick: Größe nach der Tiefe des Standpunkts */
const aufDerBuehne = (y) => (430 * (y - 381)) / 371;
/** Leute im Saal: [Figur, x, y, Pose, Blickrichtung, was sie halten]; wer weiter vorn steht, ist größer und liegt vorn. */
export const Leute = ({
  liste,
  basis = 330,
  bezug = 830,
  tiefe = 0.7,
  blick = 'hinten',
  licht,
  haelt,
}) => {
  const { film } = useFilm();
  return [...liste]
    .sort((a, b) => a[2] - b[2])
    .map(([n, x, y, pose, wohin = blick, ding], i) => {
      const seite = wohin === 'links' || wohin === 'rechts';
      const haltung =
        typeof pose === 'string' ? (seite ? poseFuer(n, pose) : poseFuerFrontal(n, pose)) : pose;
      return (
        <F
          key={`${n}-${x}`}
          n={n}
          x={x}
          y={y}
          blick={wohin}
          licht={licht ?? SAAL}
          basis={basis * (1 + ((y - bezug) / bezug) * tiefe * 2)}
          pose={seite || film ? haltung : nickenFrontal((i % 3) / 3, haltung)}
          publikum
          haelt={seite ? undefined : (ding ?? haelt?.(n, i))}
        />
      );
    });
};

/** Leute an der langen Bühnenseite im Seitblick: von hinten, Blick hinauf zur Bühne */
const Bruestung = ({ liste }) => <Leute basis={430} bezug={900} blick="hinten" liste={liste} />;

/** Verdutzt: Brauen hoch, Augen auf, kleiner runder Mund */
export const STAUNEN = { braue: 1, lid: -0.28, auf: 0.28, rund: 0.7 };
const staunt = (mehr = {}) => ({ gesicht: STAUNEN, ...mehr });
/** Hand am Kinn */
const GRUEBELT = {
  oberarm_rechts: 14,
  kurz_oberarm_rechts: 0.86,
  unterarm_rechts: -150,
  hand_form_rechts: 'faust',
  kopf: 7,
  gesicht: { ...STAUNEN, auf: 0, blick_x: -0.5 },
};

/* Gesten für das Publikum von vorn und von hinten, damit niemand dasselbe tut wie die Person daneben. */
const beide = (werte) =>
  Object.fromEntries(
    Object.entries(werte).flatMap(([k, v]) => [
      [`${k}_links`, v],
      [`${k}_rechts`, v],
    ]),
  );
const auf = (seite, werte) =>
  Object.fromEntries(Object.entries(werte).map(([k, v]) => [`${k}_${seite}`, v]));
export const GESTE = {
  klatschen: beide({ oberarm: 14, unterarm: -122, kurz_oberarm: 0.82 }),
  arme_zu: { ...beide({ oberarm: 12, unterarm: -92 }), hand_form: 'faust' },
  spaehen: auf('rechts', { oberarm: 100, unterarm: 128 }),
  hand_am_mund: auf('rechts', { oberarm: 12, kurz_oberarm: 0.86, unterarm: -152 }),
  haende_am_mund: beide({ oberarm: 12, kurz_oberarm: 0.8, unterarm: -155 }),
  ohren_zu: beide({ oberarm: 78, unterarm: 132, kurz_oberarm: 0.95 }),
  zeigen: (seite) => auf(seite, { oberarm: 64, unterarm: 40, hand_form: 'zeigen' }),
  gruss: (seite) => auf(seite, { oberarm: 28, unterarm: 118 }),
  winken: (seite) => auf(seite, { oberarm: 92, unterarm: 66 }),
  hoch: (seite) => auf(seite, { oberarm: 128, unterarm: 22 }),
  jubel: beide({ oberarm: 128, unterarm: 24 }),
  huefte: (seite) => auf(seite, { oberarm: 42, unterarm: -96, hand: -14, hand_form: 'faust' }),
  krug: (seite) => auf(seite, { oberarm: 24, unterarm: 100, hand_form: 'faust' }),
  daumen: {
    ...auf('rechts', { oberarm: 30, unterarm: 60, hand_form: 'daumen' }),
    flaeche_rechts: 'b',
  },
  augen_zu: beide({ oberarm: 66, unterarm: 146, kurz_oberarm: 0.8 }),
  frei: {},
};
/* Mienen: gespannt und zugewandt, ohne dass alle gleich schauen */
export const NEUGIER = { braue: 0.5, lid: -0.12, winkel: 0.6 };
export const FREUDE = { braue: 0.4, winkel: 0.9, auf: 0.5, zaehne: 0.8 };
export const MIES = { braue: -0.3, zorn: 0.5, lid: 0.28, winkel: -0.9 };
export const BETRETEN = { braue: 0.3, lid: 0.3, blick_y: 0.9, winkel: -0.5 };
/** Haltung aus Geste, Miene, Blick zur Seite (-1 bis 1, im Bild) und Kopfneigung */
export const tut = (geste, miene, blick_x = 0, kopf = 0, mehr) => ({
  ...geste,
  kopf,
  gesicht: { ...miene, blick_x, ...mehr },
});
const KRUG = (hand = 'hand_rechts', mass = 0.62) => ({
  hand,
  inhalt: <Element name="bierkrug" x={-4} y={22} mass={mass} />,
});
const HERZCHEN = (farbe = '#E42441', hand = 'hand_rechts', mass = 0.75) => ({
  hand,
  inhalt: <R.Pappherz y={-104 * mass} mass={mass} farbe={farbe} />,
});
const wiegt = (seite, kopf) => ({ ...GESTE.hoch(seite), [`hand_form_${seite}`]: 'faust', kopf });
const FEUER = (farbe, hand = 'hand_rechts') => ({
  hand,
  inhalt: <R.Feuerzeug mass={0.5} y={-6} farbe={farbe} />,
});

/* ---------- Dichtes Publikum im Saal ---------- */

/** Haltungen je Stimmung, dazu die passende Miene für Bilder von vorn */
const STIMMUNG = {
  jubel: {
    miene: FREUDE,
    gesten: [
      ...[GESTE.jubel, GESTE.hoch('rechts'), GESTE.klatschen, GESTE.hoch('links'), GESTE.frei],
      ...[GESTE.jubel, GESTE.winken('rechts'), GESTE.klatschen, GESTE.huefte('links')],
    ],
  },
  neugier: {
    miene: NEUGIER,
    gesten: [
      ...[GESTE.frei, GESTE.klatschen, GESTE.huefte('rechts'), GESTE.frei, GESTE.winken('links')],
      ...[GESTE.arme_zu, GESTE.hoch('rechts'), GESTE.frei],
    ],
  },
  staunen: {
    miene: STAUNEN,
    gesten: [
      ...[GESTE.frei, GESTE.arme_zu, GESTE.frei, GESTE.huefte('links'), GESTE.spaehen],
      ...[GESTE.frei, GESTE.hand_am_mund, GESTE.huefte('rechts')],
    ],
  },
  mies: {
    miene: MIES,
    gesten: [
      ...[GESTE.frei, GESTE.arme_zu, GESTE.huefte('links'), GESTE.frei, GESTE.arme_zu],
      ...[GESTE.ohren_zu, GESTE.frei, GESTE.huefte('rechts')],
    ],
  },
};
const DUDUS = ['tuerkisfigur', 'pinkfigur', 'dreadfigur', 'baerenfigur'];
const GAESTE = LEUTE.filter((n) => !DUDUS.includes(n));
/** Von der Bühne zur Kamera: Standlinie und Abstand. Vorn an der Bühne stehen nur Kleinere, sie verdecken die Band nicht. */
const REIHEN = [
  [845, 60],
  [880, 64],
  [920, 70],
  [965, 76],
  [1015, 84],
  [1070, 92],
];
const FEUERFARBEN = ['#8300E9', '#E42441', '#1f6f63', '#3563b0', '#E9B628', '#c9c2ae'];
/** Die beiden Superfans stehen immer vorn an der Bühne. Haltung je Stimmung, von vorn und von hinten verwendbar. */
const ROCK = { hand_form: 'rock' };
const SUPERFANS = {
  neugier: {
    punkfan: tut({ ...GESTE.jubel, hand_form: 'faust' }, FREUDE, 0.4, 5),
    corefan: tut({ ...GESTE.hoch('rechts'), ...ROCK }, { ...FREUDE, zaehne: 0 }, 0.3, -6),
  },
  jubel: {
    punkfan: tut({ ...GESTE.jubel, hand_form: 'faust' }, { ...FREUDE, auf: 0.9 }, 0.2, -6),
    corefan: tut({ ...GESTE.jubel, ...ROCK }, { ...FREUDE, lid: 1, braue: 0.8 }, 0, 7),
  },
  staunen: {
    punkfan: tut(GESTE.hand_am_mund, { ...STAUNEN, blick_y: -0.5 }, 0.5, 8),
    corefan: tut(GESTE.huefte('rechts'), { ...STAUNEN, auf: 0.12, winkel: 0.4 }, 0.5, -7),
  },
  mies: {
    punkfan: tut(GESTE.frei, BETRETEN, 0, 7),
    corefan: tut(GESTE.huefte('rechts'), MIES, 0.4, -5),
  },
};
/** Vorn an der Bühne, von hinten gesehen: er bei x, sie rechts daneben */
const fansVorn = (x, stimmung) => [
  ['punkfan', x, 852, SUPERFANS[stimmung].punkfan],
  ['corefan', x + 94, 902, SUPERFANS[stimmung].corefan],
];
/**
 * Liste für `Leute`: `dazu` steht fest, der Rest des Saals füllt sich dicht auf. Gleiche Figuren halten Abstand.
 * frei: [von, bis, ab Standlinie] bleibt offen. fans: Stelle der Superfans, hinter ihnen bleibt der Blick frei.
 * lichter: Jede zweite erwachsene Person hält ein Feuerzeug.
 */
export const dicht = (
  name,
  stimmung,
  {
    dazu = [],
    frei = [],
    von = 400,
    bis = 1520,
    reihen = REIHEN,
    blick,
    posen,
    klein = 2,
    lichter,
    fans,
  } = {},
) => {
  const fest = fans
    ? [
        ...dazu.filter(([, x, y]) => x < fans - 55 || x > fans + 150 || y < 830 || y > 985),
        ...fansVorn(fans, stimmung),
      ]
    : dazu;
  const luecken = fans
    ? [...frei, [fans - 45, fans + 140, 860, 945], [fans + 45, fans + 150, 940, 990]]
    : frei;
  const alle = [...fest];
  reihen.forEach(([y, abstand], r) => {
    for (let i = 0; von + i * abstand <= bis; i += 1) {
      const z = (n) => random(`${name}-${r}-${i}-${n}`);
      const x = von + (i + (r % 2) / 2) * abstand + (z('x') - 0.5) * abstand * 0.35;
      const steht = y + (z('y') - 0.5) * 14;
      const belegt = fest.some(
        ([, a, b]) => Math.abs(a - x) < abstand * 0.62 && Math.abs(b - y) < 24,
      );
      const offen = luecken.some(
        ([a, b, ab = 0, unter = 2000]) => x > a && x < b && y >= ab && y < unter,
      );
      if (belegt || offen) continue;
      const fern = (n) =>
        Math.min(
          900,
          ...alle.filter((e) => e[0] === n).map((e) => Math.hypot(e[1] - x, (e[2] - y) * 2)),
        ) +
        90 * z(n);
      const hoch = [0.87, 0.97, 9][r < klein ? 0 : r < klein + 2 ? 1 : 2];
      const wer = GAESTE.filter((n) => hoeheVon(n, 1) < hoch).reduce((a, b) =>
        fern(b) > fern(a) ? b : a,
      );
      const { miene, gesten } = STIMMUNG[stimmung];
      const seite = z('seite') < 0.5 ? 'links' : 'rechts';
      const licht = lichter && !wer.startsWith('kind') && z('licht') < 0.5;
      const neigung = Math.round((z('kopf') - 0.5) * 16);
      const haltung = posen
        ? posen[Math.floor(z('pose') * posen.length)]
        : licht
          ? wiegt(seite, neigung)
          : tut(gesten[Math.floor(z('pose') * gesten.length)], miene, 0, neigung);
      alle.push([
        ...[wer, x, steht, haltung, blick],
        licht ? FEUER(FEUERFARBEN[Math.floor(z('farbe') * 6)], `hand_${seite}`) : undefined,
      ]);
    }
  });
  return alle;
};
/** Das Dorf im Saal, von der Bühne aus: feste Plätze für alle Gegenschüsse. */
const PLATZ = {
  buergermeister: [652, 890],
  lehrer: [590, 796],
  foersterin: [716, 802],
  'buerger-5': [846, 796],
  festivalfigur: [985, 800],
  baecker: [1120, 802],
  feuerwehrfrau: [1240, 798],
  bauer: [1360, 802],
  'buerger-1': [1482, 798],
  wirtin: [392, 880],
  tollenfigur: [524, 884],
  handwerkerin: [452, 800],
  blondfigur: [408, 990],
  lederfigur: [1052, 884],
  altenpfleger: [1106, 990],
  'buerger-3': [1304, 884],
  'buerger-2': [1420, 890],
  brillenfigur: [470, 985],
  'crew-4': [560, 985],
  'kind-2': [752, 1092],
  elfe: [930, 1000],
  oma: [1180, 890],
  'kind-1': [1232, 1072],
  fotofigur: [1350, 990],
  'crew-2': [1500, 984],
};
/** Dazwischen, dahinter und davor: Damit ist der Saal voll. */
const GEDRAENGE = {
  sparkassenleitung: [520, 756],
  'crew-1': [653, 752],
  steinbrucharbeiter: [781, 758],
  feuerwehrmann: [905, 750],
  'crew-3': [1052, 756],
  'buerger-4': [1180, 752],
  sanitaeterin: [1300, 758],
  rapfigur: [1421, 752],
  'crew-5': [410, 1070],
  direktorin: [1128, 1078],
  baeuerin: [1338, 1086],
  tierforscherin: [1452, 1074],
};
/** Selig, mit geschlossenen Augen */
const SELIG = { lid: 1, braue: 0.8, winkel: 0.9 };
/** Hält ein Feuerzeug hoch und wiegt sich; alle neigen sich zur selben Seite. */
const leuchtet = (i, miene = i % 3 ? SELIG : { ...FREUDE, auf: 0.25 }) => {
  const seite = i % 2 ? 'links' : 'rechts';
  return [
    { ...wiegt(seite, 6 + (i % 3) * 2), gesicht: miene },
    undefined,
    FEUER(FEUERFARBEN[i % 6], `hand_${seite}`),
  ];
};
/** tun: je Person [Haltung, Blickrichtung, was sie hält]; wer fehlt, ist nicht im Bild. lichter: auch hinten Feuerzeuge. */
const Dorf = ({ tun, stimmung, lichter }) => (
  <Leute
    blick="vorn"
    basis={500}
    bezug={900}
    tiefe={0.5}
    liste={[
      ...Object.entries(tun).map(([n, [pose, wohin, ding]]) => [n, ...PLATZ[n], pose, wohin, ding]),
      ...Object.entries(GEDRAENGE).map(([n, ort], i) => {
        if (lichter) return [n, ...ort, ...leuchtet(i)];
        const { miene, gesten } = STIMMUNG[stimmung];
        const mitte = (960 - ort[0]) / 900;
        return [n, ...ort, tut(gesten[(i * 3 + 1) % gesten.length], miene, mitte, i % 2 ? 6 : -5)];
      }),
      ['punkfan', 806, 992, ...(lichter ? leuchtet(0) : [SUPERFANS[stimmung].punkfan])],
      ['corefan', 668, 1062, ...(lichter ? leuchtet(1) : [SUPERFANS[stimmung].corefan])],
    ]}
  />
);

/* ---------- 1. Der Vertrag ---------- */

const LIEST = {
  oberarm_rechts: 34,
  unterarm_rechts: 158,
  oberarm_links: 34,
  unterarm_links: 158,
  hand_form: 'faust',
  kopf: 3,
  gesicht: { blick_y: 0.9, lid: 0.15, braue: 0.4 },
};
/** Bassistin mit dem Vertrag in beiden Händen; das Blatt hängt bis auf den Boden und läuft dort weiter. */
const Lesende = ({ x, y, basis }) => {
  const m = basis / 520;
  const griff = (seite, hinten) => ({
    hand: seite === 1 ? 'hand_rechts' : 'hand_links',
    inhalt: (
      <R.Griff x={8 * seite * m} y={(seite === 1 ? -5 : -8) * m} {...{ seite, hinten }} mass={m} />
    ),
  });
  return (
    <F
      n="bassistin"
      licht={KNEIPE}
      x={x}
      y={y}
      basis={basis}
      pose={LIEST}
      ohneHaende
      haelt={[
        griff(1, true),
        griff(-1, true),
        {
          hand: 'hand_rechts',
          inhalt: (
            <R.Haengebahn x={57 * m} y={-6 * m} breite={118} laenge={320} mass={m} offen ecke={5} />
          ),
        },
        griff(1),
        griff(-1),
      ]}
    />
  );
};
const VertragSzene = () => (
  <Umgebung name={`raeume/${KNEIPE}`} bewegt>
    <Hoch x={75}>
      <F
        n="schlagzeuger"
        blick="rechts"
        licht={KNEIPE}
        x={690}
        y={950}
        basis={520}
        pose={{
          oberarm_fern: 42,
          unterarm_fern: 74,
          oberarm_nah: 14,
          unterarm_nah: 82,
          gesicht: { braue: 0.9, auf: 0.25 },
        }}
      />
    </Hoch>
    <Lesende x={1000} y={945} basis={520} />
    <VertragAmBoden x={953} y={976} />
    <Hoch x={-100}>
      <F
        n="gitarrist"
        blick="links"
        licht={KNEIPE}
        x={1310}
        y={962}
        basis={520}
        pose={{ oberarm_fern: 58, unterarm_fern: 84, hand_form_fern: 'faust', kopf: -6 }}
      />
    </Hoch>
    <Hoch x={22}>
      <F
        n="saengerin"
        blick="hinten"
        licht={KNEIPE}
        x={838}
        y={1062}
        basis={560}
        pose={{ ...poseFuerFrontal('saengerin', 'huefte'), kopf: -8 }}
      />
    </Hoch>
  </Umgebung>
);
const VertragTotale = () => (
  <Blick x={1080} y={690} hoehe={760} hoch={[1000, 540, 1080]}>
    <VertragSzene />
  </Blick>
);
const VertragNah = () => (
  <Blick x={1000} y={610} hoehe={300} hoch={[1012, 620, 450]}>
    <VertragSzene />
  </Blick>
);
const FusselSzene = () => (
  <Umgebung name={`raeume/${KNEIPE}`}>
    <F
      n="gitarrist"
      licht={KNEIPE}
      x={1130}
      y={962}
      basis={560}
      pose={{
        oberarm_rechts: 48,
        unterarm_rechts: 122,
        hand_form_rechts: 'faust',
        kopf: 8,
        gesicht: { blick_x: -1, braue: 0.7, zorn: 0.3 },
      }}
      haelt={{ hand: 'hand_rechts', inhalt: <R.Fussel x={-3} y={-24} mass={1.15} /> }}
    />
  </Umgebung>
);
const VertragFussel = () => (
  <Blick x={1080} y={540} hoehe={330} hoch={[1105, 580, 590]}>
    <FusselSzene />
  </Blick>
);

/** Reihum: Jeder zeigt auf den Nächsten. */
const VertragReihum = () => (
  <Blick x={1010} y={565} hoehe={330} hoch={[1000, 590, 720]}>
    <Umgebung name={`raeume/${KNEIPE}`}>
      <F
        n="schlagzeuger"
        blick="rechts"
        licht={KNEIPE}
        x={860}
        y={962}
        basis={560}
        pose={{
          oberarm_fern: 76,
          unterarm_fern: 8,
          hand_form_fern: 'zeigen',
          kopf: -4,
          gesicht: { braue: 0.8, auf: 0.35, winkel: -0.3 },
        }}
      />
      <Hoch x={-60}>
        <F
          n="saengerin"
          blick="links"
          licht={KNEIPE}
          x={1185}
          y={962}
          basis={560}
          pose={{
            oberarm_nah: 20,
            unterarm_nah: 112,
            oberarm_fern: 24,
            unterarm_fern: 104,
            kopf: 3,
            gesicht: { braue: -0.3, lid: 0.35, winkel: -0.3 },
          }}
        />
      </Hoch>
    </Umgebung>
  </Blick>
);
const VertragKleingedrucktes = () => (
  <Blick x={990} y={609} hoehe={132} hoch={[1000, 625, 250]}>
    <VertragSzene />
  </Blick>
);
const FusselNah = () => (
  <Blick x={1000} y={520} hoehe={120} hoch={[1000, 520, 192]}>
    <FusselSzene />
  </Blick>
);

/* ---------- 2. Der Brief ---------- */

const Bildnis = ({ x, y, mass = 1 }) => {
  const { film, t } = useFilm();
  // Auf, zu, wieder auf: aufrecht 1, flach auf der Theke 0
  const auf = film ? Math.max(1 - weich((t - 1.7) / 0.14), weich((t - 3.1) / 0.18)) : 1;
  if (auf < 0.08)
    return (
      <R.Teil x={x} y={y + 100 * mass} mass={mass}>
        <path d="M-74 -4L70 -10L78 4L-68 10Z" fill="#f7f1dc" stroke="#0b1113" strokeWidth={4} />
        <path d="M-68 10L78 4L77 9L-67 15Z" fill="#cfc4a2" stroke="#0b1113" strokeWidth={3} />
      </R.Teil>
    );
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        transformOrigin: `${x}px ${y + 108 * mass}px`,
        transform: auf < 1 ? `scale(1, ${auf})` : undefined,
      }}
    >
      <R.Strahlebrief x={x} y={y} mass={mass} />
      <div
        style={{
          position: 'absolute',
          left: x - 62 * (mass / 0.86),
          top: y - 84 * (mass / 0.86),
          width: 124,
          height: 100,
          overflow: 'hidden',
          transformOrigin: '0 0',
          transform: `scale(${mass / 0.86})`,
        }}
      >
        <Figur
          name="sickelzahn"
          ansicht="vorn"
          x={62}
          y={352}
          hoehe={440}
          pose={{ gesicht: { strahlen: 1, winkel: 1 } }}
          frei
        />
      </div>
    </div>
  );
};
/** Die Köpfe zusammengesteckt: der Plan. */
const PlanSzene = () => (
  <Umgebung name={`raeume/${KNEIPE}`}>
    <F
      n="bassistin"
      licht={KNEIPE}
      x={985}
      y={948}
      basis={540}
      pose={{ ...GESTE.arme_zu, kopf: 4, gesicht: { blick_x: 0.8, winkel: 0.7, lid: 0.2 } }}
    />
    <Hoch x={45}>
      <F
        n="saengerin"
        blick="rechts"
        licht={KNEIPE}
        x={800}
        y={966}
        basis={560}
        pose={{
          oberarm_fern: 40,
          unterarm_fern: 84,
          hand_form_fern: 'zeigen',
          kopf: 6,
          gesicht: { braue: -0.2, auf: 0.35, winkel: 0.6 },
        }}
      />
    </Hoch>
    <Hoch x={-70}>
      <F
        n="schlagzeuger"
        blick="links"
        licht={KNEIPE}
        x={1190}
        y={966}
        basis={560}
        pose={{
          oberarm_nah: 14,
          unterarm_nah: 118,
          kopf: 6,
          gesicht: { braue: 0.9, auf: 0.2, winkel: -0.2 },
        }}
      />
    </Hoch>
  </Umgebung>
);
const BriefPlan = () => (
  <Blick x={995} y={560} hoehe={340} hoch={[990, 580, 850]}>
    <PlanSzene />
  </Blick>
);
/** Im Vertrag, an der Stelle mit den Preisen */
const BriefPreise = () => (
  <Blick x={1000} y={762} hoehe={150} hoch={[1000, 800, 380]}>
    <Umgebung name={`raeume/${KNEIPE}`}>
      <R.Griff x={926} y={703} seite={-1} hinten />
      <R.Griff x={1074} y={698} hinten />
      <Preisliste x={1000} y={700} />
      <R.Griff x={926} y={703} seite={-1} />
      <R.Griff x={1074} y={698} />
    </Umgebung>
  </Blick>
);
const BriefHunger = () => (
  <Blick x={1010} y={500} hoehe={190} hoch={[1010, 520, 430]}>
    <Umgebung name={`raeume/${KNEIPE}`}>
      <F
        n="schlagzeuger"
        licht={KNEIPE}
        x={960}
        y={962}
        basis={560}
        pose={{
          kopf: -5,
          gesicht: { braue: 0.9, auf: 0.4, winkel: 0.9, zaehne: 0.8, blick_x: 0.7 },
        }}
      />
      <Hoch x={-60}>
        <F
          n="saengerin"
          blick="links"
          licht={KNEIPE}
          x={1140}
          y={950}
          basis={560}
          pose={{ gesicht: { braue: 0.3, winkel: 0.5, lid: 0.2 } }}
        />
      </Hoch>
    </Umgebung>
  </Blick>
);
const BriefBeerdigung = () => (
  <Blick x={1050} y={500} hoehe={150} hoch={[1050, 500, 240]}>
    <Umgebung name={`raeume/${KNEIPE}`}>
      <F
        n="gitarrist"
        licht={KNEIPE}
        x={1040}
        y={962}
        basis={560}
        pose={{
          ...GESTE.arme_zu,
          kopf: 5,
          gesicht: { blick_x: -1, braue: 0.5, lid: 0.25, auf: 0.3, winkel: -0.3 },
        }}
      />
    </Umgebung>
  </Blick>
);
/** Der Kleine lugt hinter der Theke hervor; die Thekenkante schneidet ihn unten ab. */
const Lauscher = ({ x, bild = 'selbstzufrieden_halb_rechts' }) => {
  const { film, t, dauer, redet } = useFilm();
  const tief =
    film && redet('muff') ? 86 * (1 - feder(t - 0.2, 8, 9) + weich((t - dauer + 0.45) / 0.3)) : 0;
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: 1920,
        height: 572,
        overflow: 'hidden',
      }}
    >
      <Muff bild={bild} x={x} y={626 + tief} mass={0.46} />
      {/* Der Krug der Kneipe noch einmal, damit er vor dem Muff und seinen Haaren steht */}
      <Element name="bierkrug" x={648} y={568} mass={1.08} />
    </div>
  );
};
const BriefSzene = () => (
  <Umgebung name={`raeume/${KNEIPE}`}>
    <Hoch x={110}>
      <Lauscher x={740} />
    </Hoch>
    <Fundstueck name="fischgraete" x={440} y={1000} mass={0.4} dreh={-9} hell={0.6} />
    <Fundstueck name="kassette" x={1490} y={1006} mass={0.34} dreh={8} hell={0.55} />
    <Bildnis x={960} y={504} mass={0.62} />
    <Muff figur="breider-muff" bild="eingenickt_vorn" x={960} y={968} mass={0.5} quetsch={0.62} />
    <Hoch x={145}>
      <F
        n="saengerin"
        blick="rechts"
        licht={KNEIPE}
        x={560}
        y={925}
        basis={520}
        pose={{ oberarm_fern: 40, unterarm_fern: 60, gesicht: { auf: 0.3 } }}
      />
    </Hoch>
    <Hoch x={65}>
      <F
        n="bassistin"
        blick="rechts"
        licht={KNEIPE}
        x={735}
        y={945}
        basis={520}
        pose={{ oberarm_nah: -14, oberarm_fern: 88, unterarm_fern: 78 }}
      />
    </Hoch>
    <Hoch x={-50}>
      <F
        n="schlagzeuger"
        blick="links"
        licht={KNEIPE}
        x={1200}
        y={945}
        basis={520}
        pose={{ oberarm_fern: 96, unterarm_fern: 74, kopf: 6 }}
      />
    </Hoch>
    <Hoch x={-165}>
      <F n="gitarrist" blick="links" licht={KNEIPE} x={1400} y={925} basis={520} pose="stehen" />
    </Hoch>
  </Umgebung>
);
const BriefTotale = () => (
  <Blick x={970} y={670} hoehe={740} hoch={[970, 540, 1080]}>
    <BriefSzene />
  </Blick>
);
const BriefBrille = () => {
  const { film, t } = useFilm();
  // Die Brille rutscht ihm von der Stirn auf die Nase
  const brille = film ? 1 - feder(t - 0.55, 10, 16) : 0;
  return (
    <Blick x={960} y={530} hoehe={330} hoch={[960, 560, 560]}>
      <Umgebung name={`raeume/${KNEIPE}`}>
        <R.Teil x={720} y={760}>
          {[-14, 8, 30, 52, 74].map((w, i) => (
            <path
              key={w}
              transform={`rotate(${w + (film ? 1.6 * Math.sin(t * 2.6 + i) : 0)})`}
              d={`M-6 -40L6 -40L${i % 2 ? 62 : 86} -960L${i % 2 ? -62 : -86} -960Z`}
              fill={i % 2 ? '#E9B628' : '#F3D683'}
            />
          ))}
        </R.Teil>
        <F
          n="schlagzeuger"
          licht={KNEIPE}
          x={960}
          y={975}
          basis={560}
          pose={{
            oberarm_rechts: 20,
            unterarm_rechts: 20,
            oberarm_links: 46,
            unterarm_links: 124,
            gesicht: { auf: 0.2, winkel: -0.4 },
          }}
          traegt={
            <g transform={brille ? `translate(0 ${-118 * brille})` : undefined}>
              <R.Sonnenbrille figur="schlagzeuger" />
            </g>
          }
        />
      </Umgebung>
    </Blick>
  );
};
const BriefLauscher = () => (
  <Blick x={745} y={520} hoehe={230} hoch={[725, 480, 400]}>
    <Umgebung name={`raeume/${KNEIPE}`}>
      <Lauscher x={748} bild="selbstzufrieden_vorn" />
    </Umgebung>
  </Blick>
);

/* ---------- 3. Die Plakate ---------- */

const KlebenSzene = ({ schiebt }) => {
  const { film, t } = useFilm();
  // In zwei Schüben über den Boden gebürstet, die Spur wächst mit
  const zurueck = film && schiebt ? 70 - zug(t, 0.1, 0.8, 0, 34) - zug(t, 2.7, 3.4, 0, 36) : 0;
  return (
    <Haltestelle>
      <Hoch x={60}>
        <R.Kleister x={560} y={770} breite={360} hoehe={84} />
        <R.Plakat art={0} x={502} y={690} mass={0.72} dreh={-5} />
        <R.Plakat art={2} x={612} y={782} mass={0.85} dreh={5} />
        <R.Plakat art={1} x={724} y={668} mass={0.9} dreh={-4} />
      </Hoch>
      <Hoch x={-130} y={-75}>
        {' '}
        <Kuh x={1240} y={985} licht={HALTESTELLE} />
        <R.Plakat art={3} x={1276} y={862} mass={0.52} dreh={6} />
      </Hoch>{' '}
      <R.Sabberspur x1={560} x2={930 - zurueck} y={972} dicke={11} />
      <Muff
        figur="breider-muff"
        bild="eingenickt_seite_rechts"
        x={890 - zurueck}
        y={972}
        mass={0.62}
      />
      <Hoch x={105}>
        <Muff bild="meckert_seite_rechts" x={600 - zurueck} y={1000} mass={0.6} />
      </Hoch>
    </Haltestelle>
  );
};
const KlebenNah = () => (
  <Blick x={880} y={880} hoehe={290} hoch={[885, 800, 620]}>
    <KlebenSzene schiebt />
  </Blick>
);
const KlebenTotale = () => (
  <Blick x={880} y={760} hoehe={640} hoch={[905, 540, 1080]}>
    <KlebenSzene />
  </Blick>
);

/** Am Morgen ist die ganze Haltestelle bunt. */
const KlebenMorgen = () => (
  <Blick x={960} y={560} hoehe={1000} hoch={[930, 540, 1080]}>
    <Haltestelle zeit="tag">
      <Hoch x={340}>
        <Fundstueck name="klopapier" x={377} y={997} mass={0.39} hell={0.86} />
      </Hoch>
      <Fundstueck name="fischgraete" x={867} y={1023} mass={0.41} dreh={-9} hell={0.86} />
      <Fundstueck name="ente" x={1636} y={930} mass={0.34} hell={0.86} />
      <Hoch x={85}>
        <R.Plakat art={0} x={502} y={690} mass={0.72} dreh={-5} />
        <R.Plakat art={2} x={612} y={782} mass={0.85} dreh={5} />
        <R.Plakat art={1} x={724} y={668} mass={0.9} dreh={-4} />
      </Hoch>
      <Hoch x={95}>
        <R.Plakat art={3} x={860} y={760} mass={0.9} dreh={3} />
      </Hoch>
      <R.Plakat art={1} x={1552} y={640} mass={0.6} dreh={4} />
      <R.Plakat art={2} x={455} y={835} mass={0.6} dreh={-7} />
      <R.Plakat art={0} x={150} y={742} mass={0.5} dreh={5} />
      <R.Plakat art={1} x={1130} y={330} mass={0.62} dreh={-6} />
      <R.Plakat art={0} x={1385} y={560} mass={0.7} dreh={5} />
      <Hoch x={-110}>
        <Kuh x={1240} y={985} licht="bushaltestelle_tag" />
        <R.Plakat art={3} x={1276} y={862} mass={0.52} dreh={6} />
      </Hoch>
    </Haltestelle>
  </Blick>
);

/* ---------- 4. Die Verkleidung ---------- */

const Verkleidete = ({ b = 300, y = 628 }) => (
  <>
    <PflanzeHinten x={690} y={y + 8} mass={0.72} />
    <F
      laune="starr"
      n="bassistin"
      x={690}
      y={y}
      basis={b}
      pose={{ oberarm_links: 24, unterarm_links: 112, oberarm_rechts: 24, unterarm_rechts: 112 }}
    />
    <PflanzeVorn x={690} y={y + 8} mass={0.72} />
    <F
      laune="starr"
      n="schlagzeuger"
      x={798}
      y={y}
      basis={b}
      pose={{}}
      traegt={<R.Lampenschirm />}
    />
    <F
      laune="starr"
      n="saengerin"
      x={884}
      y={y + 6}
      basis={b}
      pose="stehen"
      traegt={
        <>
          <R.Schnurrbart />
          <R.Hut />
        </>
      }
    />
    <F
      laune="starr"
      n="gitarrist"
      x={975}
      y={y}
      basis={b}
      pose="huefte"
      traegt={<R.Sonnenbrille figur="gitarrist" />}
    />
    <F laune="starr" n="pinkfigur" x={1062} y={y - 7} basis={b} pose="stehen" />
    <Element name="bassdrum" x={1062} y={y + 14} mass={1} />
    <F
      laune="starr"
      n="baerenfigur"
      x={1215}
      y={y - 4}
      basis={b}
      pose={{ oberarm_links: 58, unterarm_links: 40, oberarm_rechts: 58, unterarm_rechts: 40 }}
      haelt={{ hand: 'hand_rechts', inhalt: <R.Jacke mass={0.5} y={8} /> }}
    />
    <F laune="starr" n="dreadfigur" x={1302} y={y + 6} basis={b} pose={{}} />
    <R.Besen x={1302} y={y + 14} mass={0.8} />
    <F laune="starr" n="tuerkisfigur" x={1135} y={y + 14} basis={b} pose="huefte" />
  </>
);
/** Mit den Augen und dem Kopf nach rechts, zur anderen Band */
const HIN = (mehr) => ({ kopf: -4, gesicht: { blick_x: 1, braue: 0.4, winkel: 0.4, ...mehr } });
/** Hinter dem Vorhang stehen sich beide Bands verkleidet gegenüber. */
const KICHERN = {
  still: true,
  oberarm_rechts: 20,
  kurz_oberarm_rechts: 0.6,
  unterarm_rechts: -163,
  kurz_unterarm_rechts: 0.92,
  oberarm_links: 24,
  unterarm_links: 112,
  kopf: -9,
  gesicht: { lid: 0.86, unterlid: 0.8, braue: 0.8, winkel: 1, auf: 0.22, zaehne: 0.7 },
};
const StreitSzene = ({ kichern }) => {
  const b = 520;
  return (
    <>
      <Hinterbuehne spalt={1000} />
      <Fundstueck name="badelatschen" x={735} y={985} mass={0.36} dreh={14} hell={0.6} />
      <Fundstueck name="tampon" x={1200} y={1000} mass={0.28} dreh={12} hell={0.7} />
      <Hoch x={225} y={50}>
        <PflanzeHinten x={520} y={930} mass={1.25} />
      </Hoch>
      <Hoch x={65} y={-25} fort={kichern}>
        <F
          n="gitarrist"
          x={655}
          y={892}
          basis={b}
          pose={{ ...GESTE.arme_zu, ...HIN({ winkel: 0.1 }) }}
          traegt={<R.Sonnenbrille figur="gitarrist" />}
        />
        <F n="schlagzeuger" x={775} y={915} basis={b} pose={HIN({})} traegt={<R.Lampenschirm />} />
      </Hoch>
      <Hoch x={225} y={50}>
        <F
          n="bassistin"
          x={520}
          y={915}
          basis={b}
          pose={
            kichern
              ? KICHERN
              : {
                  oberarm_links: 24,
                  unterarm_links: 112,
                  oberarm_rechts: 24,
                  unterarm_rechts: 112,
                  ...HIN({}),
                }
          }
        />
        <PflanzeVorn x={520} y={930} mass={1.25} />
      </Hoch>

      <Hoch x={-140}>
        <F
          n="dreadfigur"
          x={1405}
          y={900}
          basis={b}
          pose={{ gesicht: { blick_x: -1, lid: 0.2 } }}
        />
        <R.Besen x={1405} y={918} mass={1.4} />
      </Hoch>
      <Hoch x={-95}>
        <F
          n="baerenfigur"
          x={1255}
          y={895}
          basis={b}
          pose={{
            oberarm_links: 58,
            unterarm_links: 40,
            oberarm_rechts: 58,
            unterarm_rechts: 40,
            kopf: 5,
            gesicht: { blick_x: -0.9, braue: 0.6, auf: 0.2 },
          }}
          haelt={[
            {
              hand: 'hand_rechts',
              inhalt: <R.Jacke mass={0.86} y={14} farbe="#b98a2f" schatten="#7d5a1b" />,
            },
            {
              hand: 'hand_links',
              inhalt: <R.Jacke mass={0.86} y={14} farbe="#1f4a3c" schatten="#12302a" />,
            },
          ]}
        />
      </Hoch>
      <Hoch x={30} y={40}>
        <F
          n="saengerin"
          x={905}
          y={935}
          basis={b}
          pose={{ ...GESTE.gruss('links'), ...HIN({ auf: 0.35, winkel: 0.7 }) }}
          traegt={
            <>
              <R.Schnurrbart />
              <R.Hut />
            </>
          }
        />
      </Hoch>
      <Hoch y={40}>
        <F
          n="tuerkisfigur"
          blick="links"
          x={1095}
          y={938}
          basis={b}
          pose={{
            oberarm_fern: 48,
            unterarm_fern: 74,
            oberarm_nah: 12,
            unterarm_nah: 70,
            gesicht: { braue: 0.7, auf: 0.4 },
          }}
        />
      </Hoch>
      <Hoch x={-365} y={60}>
        <F n="pinkfigur" x={1590} y={897} basis={b} pose={{}} />
        <Element name="bassdrum" x={1590} y={960} mass={1.9} />
      </Hoch>
    </>
  );
};
const StreitTotale = () => (
  <Blick x={1070} y={640} hoehe={790} hoch={[1000, 540, 1080]}>
    <StreitSzene />
  </Blick>
);
const StreitNah = () => (
  <Blick x={1020} y={560} hoehe={300} hoch={[1010, 600, 560]}>
    <StreitSzene />
  </Blick>
);
const StreitTrommel = () => (
  <Blick x={1570} y={765} hoehe={430} hoch={[1235, 790, 560]}>
    <StreitSzene />
  </Blick>
);

const StreitGitarrist = () => (
  <Blick x={668} y={468} hoehe={165} hoch={[727, 435, 260]}>
    <StreitSzene />
  </Blick>
);
const StreitLampe = () => (
  <Blick x={775} y={452} hoehe={175} hoch={[840, 430, 250]}>
    <StreitSzene />
  </Blick>
);
const StreitPflanze = () => (
  <Blick x={470} y={575} hoehe={190} hoch={[720, 640, 330]}>
    <StreitSzene kichern />
  </Blick>
);
const StreitBaer = () => (
  <Blick x={1250} y={480} hoehe={200} hoch={[1160, 500, 330]}>
    <StreitSzene />
  </Blick>
);

/** Der Bühnenvorhang geht nach beiden Seiten auf; nur im Film, im Storyboard ist er offen. */
const Vorhang = () => {
  const { film, t } = useFilm();
  const auf = film ? weich((t - 0.35) / 0.95) : 1;
  if (auf >= 1) return null;
  const [links, rechts, oben, unten] = [618, 1352, 330, 654];
  const breit = ((rechts - links) / 2) * (1 - auf);
  const falten = 9;
  return (
    <svg
      width={1920}
      height={1080}
      style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}
    >
      {[1, -1].map((s) => (
        <g
          key={s}
          transform={s === 1 ? `translate(${links} 0)` : `translate(${rechts} 0) scale(-1 1)`}
        >
          <path
            d={`M0 ${oben}L${breit} ${oben}Q${breit - 6} ${(oben + unten) / 2} ${breit} ${unten}L0 ${unten}Z`}
            fill="#4a1620"
            stroke="#0b1113"
            strokeWidth={4}
          />
          {Array.from({ length: falten }, (_, i) => ((i + 0.5) / falten) * breit).map((x, i) => (
            <path
              key={i}
              d={`M${x} ${oben}Q${x + 3} ${(oben + unten) / 2} ${x - 1} ${unten}L${x + breit / falten / 2} ${unten}Q${x + breit / falten / 2 + 3} ${(oben + unten) / 2} ${x + breit / falten / 2} ${oben}Z`}
              fill={i % 2 ? '#35101a' : '#3d121c'}
            />
          ))}
        </g>
      ))}
    </svg>
  );
};
const VerkleidungTotale = () => (
  <Blick x={960} y={600} hoehe={620} hoch={[990, 540, 1080]}>
    <Saal leer>
      <Hoch mass={0.85}>
        <Verkleidete />
      </Hoch>
      <Vorhang />
      <Leute
        liste={dicht('verkleidung', 'neugier', {
          fans: 1400,
          dazu: [
            ['blondfigur', 455, 800, 'zeigen', 'rechts'],
            ['buerger-3', 545, 838, tut(GESTE.klatschen, NEUGIER)],
            ['tollenfigur', 640, 880, tut(GESTE.hoch('rechts'), FREUDE), 'hinten', HERZCHEN()],
            ['kind-2', 742, 905, tut(GESTE.zeigen('links'), FREUDE)],
            ['brillenfigur', 835, 862, tut(GESTE.jubel, FREUDE)],
            ['elfe', 960, 908, { oberarm_rechts: 84, unterarm_rechts: 36 }],
            ['oma', 1075, 868, tut(GESTE.huefte('links'), FREUDE, 0, 6)],
            ['buergermeister', 1185, 896, tut(GESTE.klatschen, NEUGIER, 0, -6)],
            [
              'buerger-2',
              1310,
              862,
              tut(GESTE.hoch('links'), FREUDE, 0, 4),
              'hinten',
              HERZCHEN('#8300E9', 'hand_links'),
            ],
            [
              'foersterin',
              1405,
              832,
              tut(GESTE.krug('rechts'), FREUDE),
              'hinten',
              KRUG('hand_rechts', 0.45),
            ],
            ['crew-2', 1490, 795, 'daumen', 'links'],
          ],
          frei: [[890, 1035, 912]],
        })}
      />
    </Saal>
  </Blick>
);
const VerkleidungFreunde = () => (
  <Blick x={955} y={655} hoehe={640} hoch={[955, 540, 1080]}>
    <Gegenblick />
    <Dorf
      stimmung="neugier"
      tun={{
        buergermeister: [tut(GESTE.klatschen, NEUGIER, 0.8, -4)],
        lehrer: [tut(GESTE.hand_am_mund, NEUGIER, 0.4, 6, { rund: 0.5, auf: 0.2 })],
        foersterin: [tut(GESTE.krug('rechts'), FREUDE, -0.7, 5), undefined, KRUG()],
        'buerger-5': [tut(GESTE.hoch('links'), FREUDE, 0.2, -5)],
        festivalfigur: [tut(GESTE.frei, NEUGIER, -0.9, -8)],
        baecker: [tut(GESTE.spaehen, NEUGIER, 0, 4)],
        feuerwehrfrau: [tut(GESTE.zeigen('rechts'), FREUDE, -0.8, 6)],
        bauer: [tut(GESTE.arme_zu, NEUGIER, -0.6, -4)],
        'buerger-1': [tut(GESTE.gruss('links'), FREUDE, -0.4, 5)],
        wirtin: [tut(GESTE.huefte('links'), NEUGIER, 0.9, -6)],
        tollenfigur: [tut(GESTE.hoch('rechts'), FREUDE, 0.4, 3), undefined, HERZCHEN()],
        handwerkerin: [tut(GESTE.arme_zu, FREUDE, 0.7, 7)],
        blondfigur: [
          { gesicht: FREUDE, oberarm_fern: 82, unterarm_fern: 6, hand_form_fern: 'zeigen' },
          'rechts',
        ],
        lederfigur: [tut(GESTE.daumen, FREUDE, -0.5, 4)],
        altenpfleger: [tut(GESTE.winken('links'), FREUDE, 0, -4)],
        'buerger-3': [tut(GESTE.haende_am_mund, NEUGIER, -0.7, 5, { rund: 0.6, auf: 0.3 })],
        'buerger-2': [
          tut(GESTE.hoch('links'), FREUDE, -0.5, -5),
          undefined,
          HERZCHEN('#8300E9', 'hand_links'),
        ],
        brillenfigur: [tut(GESTE.jubel, FREUDE, 0.5, 5)],
        'crew-4': [tut(GESTE.huefte('rechts'), NEUGIER, -0.9, -6)],
        'kind-2': [tut(GESTE.zeigen('links'), FREUDE, 0.9, -6)],
        elfe: [{ oberarm_rechts: 84, unterarm_rechts: 36, mimik: 'lachen' }],
        oma: [tut(GESTE.klatschen, FREUDE, -0.4, 5)],
        'kind-1': [
          tut(GESTE.jubel, FREUDE, -0.3, -6),
          undefined,
          HERZCHEN('#E42441', 'hand_links', 0.6),
        ],
        fotofigur: [tut(GESTE.gruss('rechts'), NEUGIER, -0.8, 6)],
        'crew-2': [
          { gesicht: NEUGIER, oberarm_fern: 34, unterarm_fern: 58, hand_form_fern: 'daumen' },
          'links',
        ],
      }}
    />
    <Element name="dorfhund" x={812} y={985} mass={0.36} />
  </Blick>
);
const VerkleidungLampe = () => (
  <Blick x={815} y={425} hoehe={190} hoch={[815, 440, 300]}>
    <Saal leer>
      <Verkleidete />
    </Saal>
  </Blick>
);

/* ---------- 5. Sickelzahns Auftritt ---------- */

const AuftrittSzene = ({ gaehnt = true, spricht, gross }) => {
  const { film, t } = useFilm();
  // Das Mikrofon pfeift nach „um mich“; der Scheinwerfer reißt das Maul auf und klappt es wieder zu
  const pfeift = film ? t > 1.88 && t < 2.72 : true;
  const maul = !film || !gross || (t > 0.55 && t < 2.15);
  const muede = film && gross ? 0.75 - zug(t, 0.2, 0.6, 0, 0.4) + zug(t, 1.5, 2.2, 0, 0.62) : null;
  return (
    <Saal leer>
      <F
        n="pfauenfigur"
        x={955}
        y={606}
        basis={370}
        pose={{ ...poseFuerFrontal('pfauenfigur', 'jubel'), rad: 1 }}
      />
      <R.Kegel von={[690, 372]} linse={[26, -33]} nach={[945, 622]} breite={205} deckung={0.34} />
      <F n="spiegelfigur" x={1120} y={640} pose="spiegel" />
      <F
        n="sickelzahn"
        laune="starr"
        x={925}
        y={650}
        pose={{
          oberarm_links: 40,
          unterarm_links: 40,
          oberarm_rechts: 30,
          unterarm_rechts: -70,
          kopf: 5,
          gesicht: spricht
            ? { strahlen: 1, auf: 0.3, winkel: 0.5, blick_x: -0.8, blick_y: 0.5, braue: 0.7 }
            : { strahlen: 1, auf: 0.25, winkel: 0.6 },
        }}
      />
      <R.LeereGitarre x={927} y={545} mass={0.55} dreh={62} />
      <R.Mikrostaender x={884} y={664} hoehe={500} neige={58} mass={0.42} />
      {spricht && pfeift && (
        <R.Rueckkopplung x={908} y={449} mass={film ? 0.29 + 0.035 * Math.sin(t * 41) : 0.3} />
      )}
      <R.Scheinwerferwesen
        x={570}
        y={850}
        kopf={[60, -500]}
        blick={
          38 +
          (film
            ? 2.2 * Math.sin(t * 1.3) -
              (gross ? zug(t, 0.3, 0.9, 0, 9) - zug(t, 1.7, 2.4, 0, 12) : 0)
            : 0)
        }
        lid={muede ?? (gaehnt ? 0.75 : 0.5)}
        gaehnt={gaehnt && maul}
      />
    </Saal>
  );
};
const AuftrittNah = () => (
  <Blick x={920} y={418} hoehe={136} hoch={[918, 440, 260]}>
    <AuftrittSzene spricht />
  </Blick>
);
/** Nach dem Pfeifen: betretenes Schweigen, Verwunderung, miese Laune. Niemand hebt den Arm. */
const AuftrittSchweigen = () => (
  <Blick x={955} y={600} hoehe={530} hoch={[955, 600, 848]}>
    <Gegenblick />
    <Dorf
      stimmung="mies"
      tun={{
        buergermeister: [tut(GESTE.frei, BETRETEN, 0.3, 5)],
        lehrer: [GRUEBELT],
        foersterin: [tut(GESTE.krug('rechts'), MIES, 0.7, -4), undefined, KRUG()],
        'buerger-5': [tut(GESTE.ohren_zu, MIES, 0, 4, { lid: 0.6 })],
        festivalfigur: [tut(GESTE.arme_zu, MIES, -0.6, -5)],
        baecker: [tut(GESTE.frei, STAUNEN, 0.9, 6)],
        feuerwehrfrau: [tut(GESTE.huefte('links'), MIES, -0.9, 5)],
        bauer: [tut(GESTE.arme_zu, MIES, 0, -6)],
        'buerger-1': [tut(GESTE.hand_am_mund, BETRETEN, -0.4, 6)],
        wirtin: [tut(GESTE.huefte('rechts'), MIES, 0.5, -5)],
        tollenfigur: [tut(GESTE.augen_zu, MIES, 0.4, -6)],
        handwerkerin: [tut(GESTE.arme_zu, MIES, 0.8, 5)],
        blondfigur: [{ gesicht: { ...STAUNEN, winkel: -0.4 } }, 'rechts'],
        lederfigur: [tut(GESTE.frei, MIES, 0.6, -7)],
        altenpfleger: [tut(GESTE.frei, STAUNEN, -0.8, 7)],
        'buerger-3': [tut(GESTE.hand_am_mund, BETRETEN, 0.6, -5)],
        'buerger-2': [tut(GESTE.arme_zu, MIES, -0.8, 5)],
        brillenfigur: [tut(GESTE.ohren_zu, STAUNEN, 0, 5)],
        'crew-4': [tut(GESTE.arme_zu, MIES, 0.8, -7, { blick_y: -0.8 })],
        'kind-2': [tut(GESTE.frei, STAUNEN, -0.8, 8)],
        elfe: [{ kopf: 5, gesicht: MIES }],
        oma: [tut(GESTE.huefte('links'), MIES, -0.3, 5)],
        'kind-1': [tut(GESTE.ohren_zu, MIES, 0, -5, { lid: 0.8 })],
        fotofigur: [tut(GESTE.frei, BETRETEN, 0.4, -6)],
        'crew-2': [{ gesicht: MIES }, 'links'],
      }}
    />
    <Element name="dorfhund" x={812} y={985} mass={0.36} />
  </Blick>
);
const AuftrittTotale = () => (
  <Blick x={940} y={530} hoehe={680} hoch={[890, 540, 1080]}>
    <AuftrittSzene />
    <Leute liste={dicht('auftritt', 'mies', { von: 320, bis: 1580, fans: 1330 })} />
  </Blick>
);
const AuftrittGaehnt = () => (
  <Blick x={640} y={370} hoehe={270} hoch={[640, 370, 432]}>
    <AuftrittSzene gross />
  </Blick>
);

/** Er begrüßt sein Spiegelbild statt des Publikums. */
const AuftrittSpiegel = () => (
  <Blick x={985} y={425} hoehe={200} hoch={[985, 460, 480]}>
    <Saal leer>
      <Hoch x={35}>
        <F
          n="sickelzahn"
          blick="rechts"
          x={890}
          y={650}
          basis={370}
          pose={{
            oberarm_fern: 54,
            unterarm_fern: 84,
            oberarm_nah: 12,
            unterarm_nah: 104,
            kopf: 4,
            gesicht: { strahlen: 1, auf: 0.35, braue: 0.6, winkel: 0.7 },
          }}
        />
      </Hoch>
      <Hoch x={-35}>
        <F n="spiegelfigur" blick="links" x={1085} y={650} basis={370} pose="spiegel" />
      </Hoch>
    </Saal>
  </Blick>
);
const AuftrittPfau = () => (
  <Blick x={960} y={380} hoehe={170} hoch={[960, 380, 272]}>
    <Saal leer>
      <F
        n="pfauenfigur"
        x={960}
        y={640}
        basis={400}
        pose={{
          ...GESTE.haende_am_mund,
          rad: 1,
          kopf: 8,
          gesicht: { braue: 1, lid: 0.35, auf: 0.4, winkel: 0.5 },
        }}
      />
      {/* Freudentränen */}
      {[
        [953, 376, 0.62],
        [951, 384, 0.45],
        [973, 378, 0.58],
      ].map(([x, y, m]) => (
        <R.Teil key={y} x={x} y={y} mass={m}>
          <path
            d="M0 -8C4 -2 5 1 5 4A5 5 0 0 1 -5 4C-5 1 -4 -2 0 -8Z"
            fill="#cfeef5"
            stroke="#0b1113"
            strokeWidth={1.4}
          />
        </R.Teil>
      ))}
    </Saal>
  </Blick>
);
/** Er spricht, ohne das Lächeln loszulassen: Nur der Kiefer geht mit. */
const Laechelt = () => {
  const { film, uhr, spur } = useFilm();
  if (!film) return <Laecheln />;
  const auf = mundBei(spur('sickelzahn'), uhr).auf ?? 0;
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        transformOrigin: '960px 380px',
        transform: `scale(${1 - 0.012 * auf}, ${1 + 0.075 * auf})`,
      }}
    >
      <Laecheln />
    </div>
  );
};
/** Nur sein Lächeln */
const AuftrittLaecheln = () => (
  <Blick x={960} y={540} hoehe={1080} hoch={[960, 540, 1080]}>
    <Laechelt />
  </Blick>
);

/* ---------- Runde eins ---------- */

/** Noten, die im Film über den Köpfen tanzen */
const Noten = ({ x, y, ...mehr }) => {
  const { t } = useFilm();
  const w = t * (4 + (x % 7) * 0.3) + x;
  return (
    <R.Noten
      {...mehr}
      x={x + (t && 9 * Math.sin(w * 0.7))}
      y={y + (t && 11 * Math.sin(w))}
      dreh={t && 7 * Math.sin(w * 0.9)}
    />
  );
};
/** Noch verkleidet: Jede Person spielt ein anderes Lied. */
const RundeEinsBuehne = ({ hofft, rutscht: verrutscht }) => {
  const { film, t } = useFilm();
  // Der Schirm hält noch einen Moment, dann kippt er
  const kippt = !verrutscht ? 0 : film ? feder(t - 0.7, 7, 13) : 1;
  const rutscht = kippt > 0.3;
  const miene = hofft ? { braue: 0.8, winkel: 0.4, lid: -0.1 } : { lid: 0.2 };
  return (
    <>
      <F
        n="schlagzeuger"
        x={985}
        y={606}
        pose={{
          ...poseFuerFrontal('schlagzeuger', 'sticks'),
          mimik: undefined,
          ...(rutscht && { kopf: -7 }),
          gesicht: rutscht
            ? { ...STAUNEN, blick_x: 0.8, blick_y: 0.4 }
            : { winkel: hofft ? 0.9 : 0 },
        }}
        traegt={
          <g
            transform={
              kippt
                ? `translate(${52 * kippt} ${-62 * kippt}) rotate(${30 * kippt} 0 80)`
                : undefined
            }
          >
            <R.Lampenschirm />
          </g>
        }
      />
      <R.Becken x={868} y={628} mass={0.62} />
      <R.Becken x={1102} y={628} mass={0.62} neige={-8} />
      <R.Standtrommel x={900} y={640} mass={0.8} />
      <R.Standtrommel x={1070} y={640} mass={0.8} />
      <Element name="bassdrum" x={985} y={644} mass={0.72} />
      <F
        n="gitarrist"
        x={1210}
        y={632}
        pose={{
          spiel: { griff: 0.4, schlag: hofft ? 0 : -1 },
          kopf: hofft ? 4 : -4,
          gesicht: { ...miene, blick_x: -0.9 },
        }}
        traegt={<R.Sonnenbrille figur="gitarrist" />}
      />
      <PflanzeHinten x={700} y={640} mass={0.78} />
      <F
        n="bassistin"
        x={700}
        y={626}
        pose={{ spiel: { griff: 0.4, schlag: 0.2 }, gesicht: { ...miene, blick_x: 0.9 } }}
      />
      <PflanzeVorn x={700} y={640} mass={0.78} />
      <F
        n="saengerin"
        x={808}
        y={648}
        pose={
          hofft
            ? {
                ...GESTE.haende_am_mund,
                kopf: -5,
                gesicht: { ...miene, blick_x: 0.8, blick_y: 0.2 },
              }
            : 'singen'
        }
        traegt={
          <>
            <R.Schnurrbart />
            <R.Hut />
          </>
        }
      />
    </>
  );
};
const RundeEinsTotale = () => (
  <Blick x={960} y={580} hoehe={600} hoch={[985, 540, 1080]}>
    <Saal leer>
      <Hoch mass={0.9}>
        <RundeEinsBuehne />
        <Noten x={650} y={375} mass={0.5} farbe="#41b9ae" />
        <Noten x={800} y={330} mass={0.75} />
        <Noten x={1005} y={325} mass={0.4} farbe="#f2ead2" />
        <Noten x={1290} y={345} mass={0.65} farbe="#E42441" />
      </Hoch>
      <Leute
        liste={dicht('runde-eins', 'staunen', {
          fans: 1330,
          dazu: [
            ['sparkassenleitung', 480, 790, staunt(), 'rechts'],
            ['bauer', 580, 845, { kopf: 6 }],
            ['wirtin', 700, 885, tut(GESTE.huefte('links'), STAUNEN, 0, -7)],
            ['tollenfigur', 820, 850, { kopf: 8 }],
            ['kind-2', 900, 900, { kopf: -9 }],
            ['brillenfigur', 1010, 868, { kopf: 7 }],
            ['oma', 1130, 890, tut(GESTE.arme_zu, STAUNEN, 0, 6)],
            ['feuerwehrmann', 1240, 850, tut(GESTE.huefte('rechts'), STAUNEN, 0, -6)],
            ['fotofigur', 1350, 885, { kopf: 9 }],
            ['lehrer', 1460, 795, GRUEBELT, 'links'],
          ],
        })}
      />
    </Saal>
  </Blick>
);
const RundeEinsHoffnung = () => (
  <Blick x={905} y={440} hoehe={318} hoch={[890, 440, 560]}>
    <Saal leer>
      <RundeEinsBuehne hofft />
    </Saal>
  </Blick>
);
/** Der Schirm verrutscht: Darunter ist kein Stehlampenfuß, sondern der Schlagzeuger. */
const RundeEinsSchirm = () => (
  <Blick x={1000} y={330} hoehe={170} hoch={[1000, 330, 272]}>
    <Saal leer>
      <RundeEinsBuehne hofft rutscht />
    </Saal>
  </Blick>
);
const RundeEinsJubel = () => (
  <Blick x={955} y={640} hoehe={620} hoch={[955, 540, 1080]}>
    <Gegenblick />
    <Dorf
      stimmung="jubel"
      tun={{
        buergermeister: [tut(GESTE.jubel, FREUDE, 0.4, 5)],
        lehrer: [tut(GESTE.klatschen, FREUDE, 0.3, -6)],
        foersterin: [tut(GESTE.hoch('rechts'), FREUDE, 0, 6)],
        'buerger-5': [tut(GESTE.jubel, FREUDE, -0.3, -6)],
        festivalfigur: [tut(GESTE.hoch('links'), FREUDE, 0, 6)],
        baecker: [tut(GESTE.klatschen, FREUDE, -0.5, 6)],
        feuerwehrfrau: [tut(GESTE.hoch('rechts'), FREUDE, -0.3, -5)],
        bauer: [tut(GESTE.krug('links'), FREUDE, 0, 6), undefined, KRUG('hand_links')],
        'buerger-1': [tut(GESTE.jubel, FREUDE, -0.4, -5)],
        wirtin: [tut(GESTE.klatschen, FREUDE, 0.6, 5)],
        tollenfigur: [tut(GESTE.jubel, FREUDE, 0.3, -8)],
        handwerkerin: [tut(GESTE.daumen, FREUDE, 0.5, 6)],
        blondfigur: ['faust', 'rechts'],
        lederfigur: [tut(GESTE.klatschen, FREUDE, 0.4, -6)],
        altenpfleger: [tut(GESTE.jubel, FREUDE, 0, 7)],
        'buerger-3': [tut(GESTE.hoch('links'), FREUDE, -0.4, -6)],
        'buerger-2': [tut(GESTE.klatschen, FREUDE, -0.6, 6)],
        brillenfigur: [tut(GESTE.jubel, FREUDE, 0.5, -6)],
        'crew-4': [tut(GESTE.huefte('links'), FREUDE, 0.6, 8)],
        'kind-2': ['sprung', 'rechts'],
        elfe: [{ ...poseFuerFrontal('elfe', 'jubel') }],
        oma: [tut(GESTE.hoch('rechts'), FREUDE, -0.3, 6)],
        'kind-1': [tut(GESTE.jubel, FREUDE, 0, 8)],
        fotofigur: [tut(GESTE.klatschen, FREUDE, -0.5, -7)],
        'crew-2': ['faust', 'links'],
      }}
    />
  </Blick>
);

/* ---------- Runde zwei ---------- */

const VertragsSaengerin = () => {
  const { film, t } = useFilm();
  const b = 330;
  const m = b / 520;
  return (
    <F
      n="tuerkisfigur"
      x={735}
      y={644}
      basis={b}
      pose={{
        ...poseFuerFrontal('tuerkisfigur', 'singen'),
        mimik: undefined,
        oberarm_links: 40,
        unterarm_links: 118,
        hand_form_links: 'faust',
        kopf: 7,
        gesicht: { lid: 0.75, braue: 0.9, auf: 0.6, rund: 0.5 },
      }}
      haelt={{
        hand: 'hand_links',
        inhalt: (
          <R.Haengebahn x={0} y={-10 * m} breite={96} laenge={296} mass={m} offen lauf={t * 1.6} />
        ),
        ...(film && { fuss: [0, 286 * m], nach: [786.5, 640] }),
      }}
    />
  );
};
/** Gitarrist der Dudus mit der Faust am Kellenstiel */
const Kellner = ({ a = 0, teil }) => (
  <F
    n="dreadfigur"
    x={1225}
    y={632}
    pose={{
      oberarm_rechts: 30 + 4 * a,
      unterarm_rechts: -58 + 9 * a,
      oberarm_links: 50,
      unterarm_links: 70,
      hand_form: 'faust',
      kopf: -7,
      gesicht: { lid: 0.55, winkel: 0.8 },
    }}
    frei={!!teil}
    nurHand={teil && { hand: 'hand_rechts', radius: teil === 'faust' ? 12.5 : 0 }}
    haelt={
      teil === 'kelle'
        ? {
            hand: 'hand_rechts',
            inhalt: <R.Suppenkelle x={2} y={1} mass={0.5} dreh={-7 - 14 * a} />,
          }
        : undefined
    }
  />
);
/** Kelle über einen Doppelschlag, u von 0 bis 1: Treffer mit Rückprall, dann Ausholen; 1 ganz oben, -1 im Treffer */
const kelle = (u, lang) => {
  if (u < 0.55) return -Math.exp(-9 * u * lang) * Math.cos(16 * u * lang);
  const v = (u - 0.55) / 0.45;
  return v < 0.72 ? weich(v / 0.72) : 1 - 2 * weich((v - 0.72) / 0.28);
};
/** Die Gitarre hängt vor der Figur, Kelle und Faust liegen davor. */
const Kellenspiel = () => {
  const { t, takt } = useFilm();
  const a = takt ? kelle((t / takt / 2) % 1, takt * 2) : 0;
  return (
    <>
      <Kellner a={a} />
      <Gitarre x={1350} y={382} dreh={42} mass={0.52} />
      <Kellner a={a} teil="kelle" />
      <Kellner a={a} teil="faust" />
    </>
  );
};
const RundeZweiBuehne = () => {
  const { film, t } = useFilm();
  return (
    <>
      <VertragVonDerBuehne x={756} y={640} lauf={t * 1.6} {...(film && { ende: 1085 })} />
      <F
        n="baerenfigur"
        x={985}
        y={606}
        pose={{
          ...poseFuerFrontal('baerenfigur', 'sticks'),
          mimik: undefined,
          kopf: 8,
          gesicht: { lid: 0.7 },
        }}
      />
      <R.Becken x={868} y={628} mass={0.62} />
      <R.Becken x={1102} y={628} mass={0.62} neige={-8} />
      <R.Standtrommel x={900} y={640} mass={0.8} />
      <R.Standtrommel x={1070} y={640} mass={0.8} />
      <Element name="bassdrum" x={985} y={644} mass={0.72} />
      {film ? (
        <Kellenspiel />
      ) : (
        <>
          <Kellner />
          <Gitarre x={1350} y={382} dreh={42} mass={0.52} />
          <R.Suppenkelle x={1184} y={499} mass={0.5} dreh={-5} />
          {/* Die Faust noch einmal, damit sie den Stiel umschließt */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: 1920,
              height: 1080,
              clipPath: 'polygon(1171px 484px, 1193.6px 484px, 1193.6px 511px, 1171px 511px)',
            }}
          >
            <Kellner />
          </div>
        </>
      )}
      <VertragsSaengerin />
      <F
        n="pinkfigur"
        x={835}
        y={654}
        pose={{
          ...poseFuerFrontal('pinkfigur', 'singen'),
          mimik: undefined,
          kopf: -7,
          gesicht: { lid: 0.8, auf: 0.35, rund: 0.7 },
        }}
      />
    </>
  );
};
const RundeZweiTotale = () => (
  <Blick x={960} y={580} hoehe={600} hoch={[985, 540, 1080]}>
    <Saal leer>
      <Dunkel deckung={0.28} />
      <Hoch mass={0.9}>
        <RundeZweiBuehne />
      </Hoch>
      <Leute
        liste={dicht('runde-zwei', 'neugier', {
          fans: 1330,
          dazu: [
            ['baeuerin', 480, 795, { gesicht: FREUDE }, 'rechts'],
            ['handwerkerin', 560, 850, wiegt('rechts', 7), 'hinten', FEUER('#8300E9')],
            ['tollenfigur', 662, 888, wiegt('links', 8), 'hinten', FEUER('#E42441', 'hand_links')],
            ['oma', 868, 860, wiegt('rechts', 7), 'hinten', FEUER('#1f6f63')],
            ['brillenfigur', 1095, 862, wiegt('rechts', 8), 'hinten', FEUER('#3563b0')],
            [
              'festivalfigur',
              1205,
              890,
              wiegt('links', 7),
              'hinten',
              FEUER('#E9B628', 'hand_links'),
            ],
            ['buergermeister', 1330, 858, wiegt('rechts', 6), 'hinten', FEUER('#c9c2ae')],
            ['buerger-3', 1440, 800, { gesicht: FREUDE }, 'links'],
          ],
          frei: [[665, 855]],
          lichter: true,
        })}
      />
    </Saal>
  </Blick>
);
const RundeZweiKelle = () => (
  <Blick x={1235} y={490} hoehe={150} hoch={[1240, 470, 330]}>
    <Saal leer>
      <RundeZweiBuehne />
    </Saal>
  </Blick>
);
/** Am Spalt im Vorhang, einander zugewandt */
const RundeZweiSpalt = () => (
  <Blick x={980} y={610} hoehe={430} hoch={[980, 640, 640]}>
    <Hinterbuehne spalt={980} breite={70} />
    <Hoch x={70}>
      <F
        n="gitarrist"
        blick="rechts"
        x={800}
        y={935}
        basis={520}
        pose={{
          oberarm_nah: 20,
          unterarm_nah: 96,
          oberarm_fern: 18,
          unterarm_fern: 92,
          gesicht: { lid: 0.3, winkel: -0.2, braue: 0.4 },
        }}
      />
    </Hoch>
    <Hoch x={-55}>
      <F
        n="saengerin"
        x={1150}
        y={940}
        basis={520}
        pose={{
          ...GESTE.zeigen('rechts'),
          kopf: 7,
          gesicht: { blick_x: -1, braue: 1, auf: 0.55, lid: -0.2 },
        }}
        traegt={
          <>
            <R.Schnurrbart />
            <R.Hut />
          </>
        }
      />
    </Hoch>
  </Blick>
);

/* ---------- Die Zugabe ---------- */

const beisst = (n, auf = 0.45) => ({
  ...poseFuerFrontal(n, 'singen'),
  mimik: undefined,
  instrument: undefined,
  hand_form_rechts: 'faust',
  oberarm_links: 40,
  unterarm_links: -90,
  hand_form_links: 'faust',
  gesicht: { auf, rund: 0.2, lid: 0.35 },
});
const HAND_TUERKIS = { haut: '#41b9ae', dunkel: '#2f8a86', licht: '#7dd6cb', nagel: '#a5e2d8' };
const HAND_GELB = { haut: '#e6b03a', dunkel: '#b98520', licht: '#f6d06e', nagel: '#f8dfa0' };
const Stulle = (mass, farben, dreh = -10) => ({
  hand: 'hand_rechts',
  inhalt: <Butterbrot x={12 * mass} y={-34 * mass} mass={mass} dreh={dreh} farben={farben} />,
});
/** Gitarre der Dudus: die Bandgitarre aus der Bibliothek, ohne ihr Aufhängeband */
export const Gitarre = ({ x, y, dreh, mass }) => (
  <Ort x={x} y={y} dreh={dreh}>
    <div
      style={{
        clipPath: `inset(${56 * mass}px -400px -900px -400px)`,
        width: 1,
        height: 400 * mass,
      }}
    >
      <Element name="gitarre-v" x={0} y={0} mass={mass} />
    </div>
  </Ort>
);
/** fluestert: Die Pinke beugt sich zur Türkisen hinüber, die weiterkaut. */
const Dudus = ({ fluestert }) => (
  <>
    <F
      n="baerenfigur"
      x={985}
      y={606}
      basis={330}
      pose={{
        ...poseFuerFrontal('baerenfigur', 'sticks'),
        mimik: undefined,
        gesicht: { lid: 0.3 },
      }}
    />
    <R.Becken x={868} y={628} mass={0.62} />
    <R.Becken x={1102} y={628} mass={0.62} neige={-8} />
    <R.Standtrommel x={900} y={640} mass={0.8} />
    <R.Standtrommel x={1070} y={640} mass={0.8} />
    <Element name="bassdrum" x={985} y={644} mass={0.72} />
    <F
      n="dreadfigur"
      x={1225}
      y={632}
      basis={330}
      pose={{
        oberarm_rechts: 26,
        unterarm_rechts: -70,
        oberarm_links: 50,
        unterarm_links: 70,
        hand_form: 'faust',
        kopf: 5,
        gesicht: { lid: 0.3, winkel: 0.4 },
      }}
    />
    <Gitarre x={1350} y={382} dreh={42} mass={0.52} />
    <F
      n="tuerkisfigur"
      x={710}
      y={644}
      basis={330}
      pose={
        fluestert
          ? {
              ...beisst('tuerkisfigur', 0.05),
              kopf: 6,
              gesicht: { auf: 0.05, blick_x: 0.9, braue: 0.5, winkel: 0.3 },
            }
          : beisst('tuerkisfigur')
      }
      haelt={Stulle(0.23, HAND_TUERKIS)}
    />
    <R.Mikrostaender
      x={fluestert ? 655 : 745}
      y={656}
      hoehe={432}
      mass={0.45}
      neige={fluestert ? 20 : -20}
    />
    {fluestert ? (
      <F
        n="pinkfigur"
        blick="links"
        x={786}
        y={630}
        basis={330}
        pose={{
          oberkoerper: -6,
          oberarm_nah: 40,
          unterarm_nah: 118,
          gesicht: { braue: 0.6, auf: 0.25, lid: 0.2 },
        }}
      />
    ) : (
      <F
        n="pinkfigur"
        x={820}
        y={654}
        basis={330}
        pose={beisst('pinkfigur', 0.3)}
        haelt={Stulle(0.21, HAND_GELB, 4)}
      />
    )}
    <R.Mikrostaender x={855} y={664} hoehe={350} mass={0.45} neige={-20} />
  </>
);
const ZugabeTotale = () => (
  <Blick x={960} y={580} hoehe={600} hoch={[985, 540, 1080]}>
    <Saal leer>
      <Hoch mass={0.9}>
        <Dudus />
      </Hoch>
      <Leute
        liste={dicht('zugabe', 'staunen', {
          fans: 1330,
          dazu: [
            ['buerger-3', 470, 790, staunt(), 'rechts'],
            ['kind-1', 560, 815, staunt(), 'rechts'],
            ['lehrer', 640, 860, tut(GESTE.huefte('rechts'), STAUNEN, 0, 7)],
            ['crew-3', 780, 900, { kopf: -7 }],
            ['brillenfigur', 905, 865, { kopf: 10 }],
            ['baecker', 1020, 895, tut(GESTE.arme_zu, STAUNEN, 0, 6)],
            ['foersterin', 1150, 865, tut(GESTE.huefte('links'), STAUNEN, 0, -9)],
            ['tollenfigur', 1275, 895, { kopf: 8, oberarm_links: 104, unterarm_links: 132 }],
            ['wirtin', 1385, 820, staunt(), 'links'],
            ['buerger-5', 1475, 790, staunt(), 'links'],
          ],
        })}
      />
    </Saal>
  </Blick>
);
const ZugabeNah = () => (
  <Blick x={768} y={455} hoehe={150} hoch={[775, 480, 330]}>
    <Saal leer>
      <Dudus />
    </Saal>
  </Blick>
);
const ZugabeFluestern = () => (
  <Blick x={745} y={440} hoehe={140} hoch={[750, 455, 250]}>
    <Saal leer>
      <Dudus fluestert />
    </Saal>
  </Blick>
);
const ZugabeVerdutzt = () => (
  <Blick x={955} y={600} hoehe={530} hoch={[955, 600, 848]}>
    <Gegenblick />
    <Dorf
      stimmung="staunen"
      tun={{
        buergermeister: [staunt({ kopf: 6 })],
        lehrer: [GRUEBELT],
        foersterin: [tut(GESTE.krug('rechts'), STAUNEN, 0.6, -6), undefined, KRUG()],
        'buerger-5': [tut(GESTE.frei, STAUNEN, -0.8, 7)],
        festivalfigur: [tut(GESTE.huefte('links'), STAUNEN, 0.2, -8)],
        baecker: [tut(GESTE.hand_am_mund, STAUNEN, 0, 5)],
        feuerwehrfrau: [tut(GESTE.arme_zu, STAUNEN, -0.5, -5)],
        bauer: [tut(GESTE.spaehen, STAUNEN, 0, 5)],
        'buerger-1': [tut(GESTE.frei, STAUNEN, -0.8, -6)],
        wirtin: [tut(GESTE.arme_zu, STAUNEN, 0.7, 7)],
        tollenfigur: [tut(GESTE.frei, STAUNEN, 0.9, -7)],
        handwerkerin: [{ gesicht: STAUNEN }, 'links'],
        blondfigur: [tut(GESTE.huefte('rechts'), STAUNEN, 0.4, 6)],
        lederfigur: [{ ...GRUEBELT, kopf: -5 }],
        altenpfleger: [tut(GESTE.arme_zu, STAUNEN, 0.8, 5)],
        'buerger-3': [tut(GESTE.haende_am_mund, STAUNEN, 0, -5)],
        'buerger-2': [{ gesicht: STAUNEN }, 'links'],
        brillenfigur: [staunt({ kopf: 9 })],
        'crew-4': [tut(GESTE.huefte('links'), STAUNEN, 0.6, -8)],
        'kind-2': [tut(GESTE.zeigen('links'), STAUNEN, 0.4, 6)],
        elfe: [{ kopf: -6, gesicht: STAUNEN }],
        oma: [tut(GESTE.spaehen, STAUNEN, 0, 9)],
        'kind-1': [tut(GESTE.hand_am_mund, STAUNEN, -0.4, -6)],
        fotofigur: [GRUEBELT],
        'crew-2': [tut(GESTE.arme_zu, STAUNEN, -0.7, 6)],
      }}
    />
    <Element name="dorfhund" x={812} y={985} mass={0.36} />
    <Hoch x={190} y={130}>
      <F n="tuerkisfigur" blick="hinten" x={560} y={1090} basis={640} pose={{ kopf: 5 }} />
    </Hoch>
    <Hoch x={-210} y={130}>
      <F n="pinkfigur" blick="hinten" x={1372} y={1095} basis={640} pose={{ kopf: -5 }} />
    </Hoch>
  </Blick>
);
const SEITLICH = ['faust', 'winken', 'rock', 'daumen', 'zeigen', 'faust', 'sprung'];
/** Danach: derselbe Saal von der Seite, jetzt jubelt er. */
const ZugabeJubel = () => (
  <Blick x={1170} y={620} hoehe={760} hoch={[1140, 540, 1080]}>
    <Seitblick />
    <F
      n="dreadfigur"
      blick="links"
      x={1330}
      y={655}
      basis={aufDerBuehne(655)}
      pose={{ oberarm_nah: 20, unterarm_nah: 100, gesicht: STAUNEN }}
    />
    <F
      n="baerenfigur"
      blick="links"
      x={1665}
      y={695}
      basis={aufDerBuehne(695)}
      pose={{ ...poseFuer('baerenfigur', 'sticks'), kiefer: 0, gesicht: STAUNEN }}
    />
    <R.Becken x={1600} y={700} mass={0.8} neige={-8} />
    <R.BassdrumSeite x={1555} y={712} mass={0.85} />
    <R.Standtrommel x={1612} y={722} mass={0.95} />
    <F
      n="pinkfigur"
      blick="links"
      x={1420}
      y={742}
      basis={aufDerBuehne(742)}
      pose={{ oberarm_nah: 30, unterarm_nah: 60, gesicht: STAUNEN }}
    />
    <F
      n="tuerkisfigur"
      blick="links"
      x={1255}
      y={757}
      basis={aufDerBuehne(757)}
      pose={{ oberarm_nah: -10, unterarm_nah: 20, gesicht: STAUNEN }}
    />
    <Leute
      basis={430}
      bezug={900}
      blick="rechts"
      liste={dicht('seite', 'jubel', {
        dazu: [
          ['lederfigur', 1010, 880, 'faust'],
          ['fotofigur', 865, 862, 'winken'],
          ['bauer', 930, 790, 'daumen'],
          ['wuschelfigur', 710, 880, 'rock'],
          ['wirtin', 560, 862, 'faust'],
          ['buerger-5', 430, 870, 'winken'],
          ['oma', 880, 925, 'faust'],
          ['punkfan', 1010, 915, 'faust'],
          [
            'corefan',
            1095,
            972,
            {
              ...{ kopf: -6, oberarm_nah: 118, unterarm_nah: 24, hand_form_nah: 'rock' },
              gesicht: { braue: 0.9, auf: 0.6, winkel: 0.7, blick_y: -0.4 },
            },
          ],
          ['brillenfigur', 945, 975, 'sprung'],
          [
            'festivalfigur',
            780,
            985,
            { gesicht: { auf: 0.8, winkel: 1 }, oberarm_nah: 20, unterarm_nah: 70 },
          ],
          ['kind-1', 640, 975, 'sprung'],
          ['tollenfigur', 500, 985, 'faust'],
        ],
        von: 420,
        bis: 1080,
        blick: 'rechts',
        klein: 0,
        posen: SEITLICH,
        frei: [
          [860, 2000, 0, 850],
          [960, 2000, 0, 900],
        ],
        reihen: [
          [790, 64],
          [830, 68],
          [875, 72],
          [925, 78],
          [980, 84],
        ],
      })}
    />
    <Bruestung
      liste={dicht('kante', 'jubel', {
        dazu: [
          ['kind-2', 1215, 985, tut(GESTE.jubel, FREUDE, 0, 6)],
          ['buerger-2', 1325, 1060, tut(GESTE.huefte('rechts'), FREUDE, 0, 6)],
          ['crew-2', 1500, 1035, tut(GESTE.klatschen, FREUDE, 0, -6)],
          ['baecker', 1615, 985, tut(GESTE.jubel, FREUDE, 0, 5)],
          ['buerger-1', 1765, 1050, 'faust', 'links'],
        ],
        von: 1150,
        bis: 1860,
        klein: 1,
        reihen: [
          [985, 78],
          [1050, 86],
        ],
      })}
    />
  </Blick>
);

/* ---------- 8. Am Rand ---------- */

const RandSzene = ({ breit = 'ratlos_halb_links', klein = 'ertappt_halb_rechts' }) => (
  <Saal>
    <Fundstueck name="gummihuhn" x={965} y={936} mass={0.44} dreh={-7} hell={0.6} />
    <Fundstueck name="fischgraete" x={1500} y={948} mass={0.34} dreh={10} hell={0.6} />
    <R.Plakat art={2} x={1425} y={548} mass={1.55} dreh={-3} />
    <Muff figur="breider-muff" bild={breit} x={1410} y={862} mass={0.56} />
    <Hoch x={90}>
      <Muff bild={klein} x={1100} y={880} mass={0.6} />
    </Hoch>
  </Saal>
);
const RandTotale = () => (
  <Blick x={1330} y={690} hoehe={560} hoch={[1345, 610, 940]}>
    <RandSzene />
  </Blick>
);
const RandNah = () => (
  <Blick x={1360} y={775} hoehe={230} hoch={[1400, 760, 520]}>
    <RandSzene breit="stimmt_zu_halb_links" />
  </Blick>
);

/* ---------- Runde drei ---------- */

/** Beide Bands zugleich; jede zeigt auf die andere. */
const RundeDreiBuehne = () => (
  <>
    <F
      n="schlagzeuger"
      x={800}
      y={600}
      pose={{ ...poseFuerFrontal('schlagzeuger', 'sticks'), kopf: -5 }}
    />
    <F
      n="baerenfigur"
      x={1120}
      y={600}
      pose={{ ...poseFuerFrontal('baerenfigur', 'sticks'), kopf: 5 }}
    />
    <R.Becken x={900} y={626} mass={0.6} />
    <R.Becken x={1030} y={626} mass={0.6} neige={-8} />
    <Element name="bassdrum" x={965} y={628} mass={0.66} />
    <R.Standtrommel x={862} y={632} mass={0.72} />
    <R.Standtrommel x={1066} y={632} mass={0.72} />
    <F
      n="gitarrist"
      x={692}
      y={632}
      pose={{ spiel: { griff: 0.4, schlag: -1 }, gesicht: { blick_x: 0.9, braue: 0.5 } }}
    />
    <F
      n="dreadfigur"
      x={1238}
      y={632}
      pose={{
        oberarm_rechts: 26,
        unterarm_rechts: -70,
        oberarm_links: 50,
        unterarm_links: 70,
        hand_form: 'faust',
        gesicht: { lid: 0.3, blick_x: -0.9 },
      }}
    />
    <Gitarre x={1363} y={382} dreh={42} mass={0.52} />
    <F
      n="bassistin"
      x={778}
      y={646}
      pose={{ spiel: { griff: 0.4, schlag: 0.2 }, gesicht: { blick_x: 0.9 } }}
    />
    <F n="saengerin" blick="rechts" x={888} y={652} pose="singen" />
    <F n="tuerkisfigur" blick="links" x={1038} y={652} pose="singen" />
    <F
      n="pinkfigur"
      x={1128}
      y={650}
      pose={{
        ...GESTE.zeigen('rechts'),
        kopf: 6,
        gesicht: { blick_x: -0.9, auf: 0.4, braue: 0.6 },
      }}
    />
  </>
);
/** Die Kuh trottet von rechts vor die Bühne und muht erst, wenn sie steht. */
const Kuhauftritt = () => {
  const { film, t } = useFilm();
  const fort = film ? 640 * (1 - weich(t / 2.9)) : 0;
  const tritt = film && t < 2.9 ? 5 * Math.abs(Math.sin(t * 7)) : 0;
  return (
    <>
      <Kuh x={975 + fort} y={835 - tritt} mass={0.95} />
      {(!film || t > 3.3) && (
        <Hoch x={28} y={-22}>
          <R.Laut text="Muuuh" x={690} y={690} groesse={44} />
        </Hoch>
      )}
    </>
  );
};
const RundeDreiTotale = () => (
  <Blick x={960} y={590} hoehe={640} hoch={[975, 540, 1080]}>
    <Saal leer>
      <Hoch mass={0.9} um={[965, 644]}>
        <RundeDreiBuehne />
        <Noten x={740} y={330} mass={0.6} />
        <Noten x={1180} y={330} mass={0.6} farbe="#E42441" />
      </Hoch>
      <Kuhauftritt />
      <Leute
        liste={dicht('runde-drei', 'jubel', {
          fans: 1330,
          dazu: [
            ['buerger-1', 455, 795, 'faust', 'rechts'],
            ['wirtin', 540, 850, tut(GESTE.klatschen, FREUDE, 0, 5)],
            ['tollenfigur', 640, 890, tut(GESTE.hoch('links'), FREUDE, 0, -6)],
            ['kind-1', 745, 905, tut(GESTE.zeigen('rechts'), FREUDE, 0, 8)],
            ['fotofigur', 1215, 890, tut(GESTE.jubel, FREUDE, 0, 6)],
            ['festivalfigur', 1330, 862, 'faust'],
            ['bauer', 1430, 890, tut(GESTE.huefte('links'), FREUDE, 0, -6)],
            ['foersterin', 1500, 795, 'daumen', 'links'],
          ],
          frei: [[665, 1200, 0, 1050]],
        })}
      />
    </Saal>
  </Blick>
);
/** Zweimal im Refrain, wie im Ton */
const Muht = () => {
  const { film, t } = useFilm();
  if (film && !(t > 0.35 && t < 1.75) && !(t > 2.2 && t < 3.6)) return null;
  return <R.Laut text="Muuuuh" x={672} y={690 + (film && 4 * Math.sin(t * 9))} groesse={34} />;
};
const RundeDreiKuh = () => (
  <Blick x={900} y={690} hoehe={270} hoch={[935, 650, 720]}>
    <Saal leer>
      <RundeDreiBuehne />
      <Kuh x={975} y={835} mass={0.95} />
      <Hoch x={80} y={-16}>
        <Muht />
        <Noten x={690} y={735} mass={0.42} farbe="#f2ead2" />
      </Hoch>
    </Saal>
  </Blick>
);
const RundeDreiSatz = () => (
  <Blick x={969} y={425} hoehe={120} hoch={[975, 490, 370]}>
    <Saal leer>
      <Hoch x={20}>
        <F
          n="saengerin"
          blick="rechts"
          x={890}
          y={650}
          pose={{
            oberarm_fern: 82,
            unterarm_fern: 6,
            hand_form_fern: 'zeigen',
            gesicht: { braue: -0.6, zorn: 0.8, auf: 0.4 },
          }}
        />
      </Hoch>
      <Hoch x={-10}>
        <F
          n="tuerkisfigur"
          blick="links"
          x={1050}
          y={650}
          pose={{
            oberarm_nah: 24,
            unterarm_nah: 120,
            oberarm_fern: 20,
            unterarm_fern: 116,
            gesicht: { braue: 1, auf: 0.35, winkel: 0.4, lid: -0.15 },
          }}
        />
      </Hoch>
    </Saal>
  </Blick>
);

/** Der letzte Versuch, den Saal zu leeren */
const BassSolo = ({ mist }) => (
  <Saal leer>
    {!mist && (
      <>
        <Hoch x={-45}>
          <F
            n="schlagzeuger"
            x={1085}
            y={606}
            pose={{ ...GESTE.arme_zu, kopf: 4, gesicht: { ...FREUDE, auf: 0, blick_x: -0.9 } }}
          />
        </Hoch>
        <Hoch x={45}>
          <F
            n="gitarrist"
            x={742}
            y={622}
            pose={{ ...GESTE.arme_zu, kopf: -4, gesicht: { winkel: 0.5, blick_x: 0.9, lid: 0.2 } }}
          />
        </Hoch>
      </>
    )}
    <R.Kegel von={[930, 120]} linse={[24, 0]} nach={[912, 650]} breite={120} deckung={0.3} />
    <F
      n="bassistin"
      x={912}
      y={652}
      pose={{
        spiel: { griff: mist ? 0.1 : 0.85, schlag: mist ? 0 : -0.6 },
        kopf: mist ? 7 : -5,
        gesicht: mist
          ? { braue: 0.5, lid: 0.35, winkel: -1, auf: 0.15, blick_y: 0.7 }
          : { braue: 0.4, winkel: 0.9, blick_x: -0.6 },
      }}
    />
  </Saal>
);
const RundeDreiSolo = () => (
  <Blick x={912} y={462} hoehe={410} hoch={[912, 440, 700]}>
    <BassSolo />
  </Blick>
);
/** Alle halten ein Feuerzeug hoch, niemand geht. */
const RundeDreiLichter = () => (
  <Blick x={955} y={640} hoehe={620} hoch={[955, 640, 992]}>
    <Gegenblick />
    <Dorf
      stimmung="jubel"
      lichter
      tun={{
        ...Object.fromEntries(Object.keys(PLATZ).map((n, i) => [n, leuchtet(i)])),
        'kind-1': [tut(GESTE.winken('rechts'), SELIG, 0, 8)],
        'kind-2': [tut(GESTE.hoch('links'), SELIG, 0, 7)],
        elfe: leuchtet(8, { lid: 0.4, winkel: 0.5, braue: 0.4 }),
      }}
    />
  </Blick>
);
const RundeDreiMist = () => (
  <Blick x={912} y={470} hoehe={180} hoch={[912, 470, 288]}>
    <BassSolo mist />
    <Leute
      basis={490}
      liste={dicht('bass-solo', 'jubel', { lichter: true, von: 620, bis: 1210 })}
    />
  </Blick>
);

/* ---------- 9. Der Preis ---------- */

const Pokalkuh = ({ x, y, mass = 0.98 }) => {
  const { film, t } = useFilm();
  return (
    <>
      {/* Der Pokal ersetzt die eigene Glocke der Kuh und hängt an derselben Stelle des Halsbands */}
      <style>{'.pokalkuh .glocke { display: none; }'}</style>
      <div className="pokalkuh">
        <Kuh x={x} y={y} mass={mass} />
      </div>
      <R.Pokalglocke
        x={x - 75 * mass}
        y={y - 101 * mass}
        mass={0.29 * mass}
        pendel={film ? 13 * Math.sin(t * 3.4) : 5}
      />
    </>
  );
};
const PreisBuehne = ({ nah }) => (
  <>
    <R.Kegel von={[668, 330]} linse={[26, -33]} nach={[960, 624]} breite={200} deckung={0.36} />
    {!nah && <F n="gitarrist" x={730} y={622} pose="jubel" />}
    <F n="tuerkisfigur" x={805} y={634} pose="tanzen" />
    <F n="schlagzeuger" x={1140} y={620} pose="jubel" />
    <F n="saengerin" x={1215} y={634} pose="tanzen" />
    <F n="pinkfigur" x={1070} y={640} pose="stehen" />
    <Pokalkuh x={960} y={644} />
  </>
);
const PreisKuh = () => (
  <Blick x={905} y={530} hoehe={250} hoch={[950, 500, 620]}>
    <Saal leer>
      <PreisBuehne nah />
    </Saal>
  </Blick>
);
/** Sickelzahn im gedrehten Ort, ohne Licht und Schatten */
const Liegend = ({ blick = 'vorn', basis, pose, ...lage }) => {
  const film = useFilm();
  if (film.papier) return <F n="sickelzahn" x={0} y={0} {...{ blick, basis, pose }} />;
  const seite = blick !== 'vorn';
  return (
    <Figur
      name="sickelzahn"
      ansicht={seite ? 'seite' : 'vorn'}
      nach={seite ? blick : undefined}
      x={0}
      y={0}
      hoehe={hoeheVon('sickelzahn', basis)}
      pose={lebendig('sickelzahn', pose, film, { seite, ...lage })}
      frei
    />
  );
};
/** Er springt von der Bühne, dreht sich in der Luft und fällt durch die Lücke, die alle gelassen haben. */
const Sprung = () => {
  const film = useFilm();
  const { t } = film;
  const u = film.film ? weich((t - 0.25) / 1.45) : 1;
  const faellt = film.film ? klemme((t - 1.7) / 0.22) ** 2 : 0;
  const x = 905 + 105 * u;
  const y = 636 + 164 * u - (film.film ? 210 * Math.sin(Math.PI * u) : 0) + 128 * faellt;
  return (
    <>
      <Hoch x={-5}>
        <R.Bodenschatten x={1200} y={955} breite={190 * (0.35 + 0.65 * u)} />
      </Hoch>
      <Hoch x={-62}>
        <Ort x={x} y={y} dreh={97 * u}>
          <Liegend
            basis={390}
            pose={{
              oberarm_links: 100,
              unterarm_links: 128,
              oberarm_rechts: 104,
              unterarm_rechts: 14,
              oberschenkel_links: 26,
              unterschenkel_links: -30,
              gesicht: { lid: 1, braue: 0.8, auf: 0.35, rund: 0.6 },
            }}
          />
        </Ort>
      </Hoch>
      {faellt >= 1 && (
        <Hoch x={-5}>
          <R.Staub x={1200} y={955} mass={1.25 * feder(t - 1.92, 12, 5)} />
        </Hoch>
      )}
    </>
  );
};
/** Alle sehen zur Bühne, niemand hält ihn mehr. */
const PreisFall = () => (
  <Blick x={1010} y={640} hoehe={740} hoch={[1000, 540, 1080]}>
    <Saal leer>
      <Hoch mass={0.9}>
        <PreisBuehne />
      </Hoch>
      <Leute
        liste={dicht('preis', 'jubel', {
          fans: 1440,
          dazu: [
            ['pfauenfigur', 620, 850, tut(GESTE.klatschen, FREUDE, 0, 5)],
            ['spiegelfigur', 735, 872, 'winken'],
            ['brillenfigur', 840, 846, tut(GESTE.jubel, FREUDE, 0, 6)],
            ['tollenfigur', 950, 868, tut(GESTE.hoch('rechts'), FREUDE, 0, 5)],
            ['oma', 1055, 846, tut(GESTE.klatschen, FREUDE, 0, -5)],
            ['altenpfleger', 1330, 846, tut(GESTE.hoch('links'), FREUDE, 0, -4)],
            ['festivalfigur', 1440, 880, 'faust'],
            ['kind-2', 1540, 860, tut(GESTE.jubel, FREUDE, 0, 6)],
          ],
          frei: [[955, 1380, 870]],
          von: 330,
          bis: 1690,
        })}
      />
      <Sprung />
    </Saal>
  </Blick>
);
/** Er liegt da, winkt und strahlt, als läge ihm der Saal zu Füßen. `merkt`: Das Lächeln bleibt stehen, die Augen wissen es besser. */
const PlumpsSzene = ({ merkt }) => {
  const film = useFilm();
  const { t } = film;
  const winkt = film.film
    ? 15 * Math.sin(t * (merkt ? 2.2 : 6.4)) * (merkt ? 1 - weich((t - 0.6) / 0.8) : 1)
    : 0;
  return (
    <Saal leer>
      <Leute
        basis={430}
        liste={dicht('plumps', 'jubel', {
          dazu: [
            ['brillenfigur', 750, 836, tut(GESTE.jubel, FREUDE)],
            ['oma', 880, 826, tut(GESTE.klatschen, FREUDE)],
            ['tollenfigur', 1010, 836, tut(GESTE.zeigen('rechts'), FREUDE)],
            ['altenpfleger', 1140, 828, tut(GESTE.hoch('links'), FREUDE)],
            ['festivalfigur', 1280, 836, 'faust'],
          ],
          von: 640,
          bis: 1420,
          klein: 0,
          reihen: [
            [790, 58],
            [815, 60],
            [836, 66],
          ],
        })}
      />
      <Fundstueck name="badelatschen" x={735} y={1036} mass={0.26} dreh={-18} hell={0.65} />
      <Fundstueck name="klopapier" x={1290} y={1030} mass={0.25} hell={0.65} />
      <R.Bodenschatten x={1010} y={1002} breite={270} />
      <R.Staub x={1010} y={1008} mass={film.film && !merkt ? 1.2 + 0.5 * feder(t, 6, 4) : 1.7} />
      <Ort x={790} y={962} dreh={90}>
        <Liegend
          blick="links"
          laune="starr"
          basis={440}
          pose={{
            kopf: -8,
            oberarm_nah: 84,
            unterarm_nah: 10,
            oberarm_fern: 122,
            unterarm_fern: 78 + winkt,
            hand: 'offen',
            oberschenkel_nah: 62,
            unterschenkel_nah: 108,
            // Aus Papier behält er hier die gezeichnete Miene
            still: merkt,
            gesicht: merkt
              ? {
                  braue: 1,
                  zorn: -0.6,
                  lid: 0.15,
                  blick_x: film.film ? -zug(t, 0.3, 0.5, 0, 1) : -1,
                  auf: 0.12,
                  zaehne: 1,
                  winkel: 0.35,
                }
              : { braue: 0.7, lid: 0.1, blick_y: -0.6, auf: 0.45, zaehne: 1, winkel: 1 },
          }}
        />
      </Ort>
    </Saal>
  );
};
const PreisPlumps = () => (
  <Blick x={1010} y={865} hoehe={400} hoch={[1010, 865, 660]}>
    <PlumpsSzene />
  </Blick>
);

const PreisAuge = () => (
  <Blick x={1105} y={945} hoehe={110} hoch={[1118, 930, 220]}>
    <PlumpsSzene merkt />
  </Blick>
);
/** Beide Bands stecken die Köpfe zusammen. */
const PreisBande = () => (
  <Blick x={960} y={420} hoehe={290} hoch={[965, 440, 640]}>
    <Saal leer>
      <Hoch x={-25}>
        <F n="tuerkisfigur" x={1060} y={630} pose={tut(GESTE.arme_zu, NEUGIER, -0.8, 4)} />
      </Hoch>
      <Hoch x={30}>
        <F n="gitarrist" x={850} y={622} pose={tut(GESTE.frei, NEUGIER, 0.9, -4, { auf: 0.35 })} />
      </Hoch>
      <Hoch x={10}>
        <F n="bassistin" x={955} y={634} pose={tut(GESTE.huefte('links'), FREUDE, 0.5, 5)} />
      </Hoch>
      <Hoch x={50}>
        <F
          n="saengerin"
          blick="rechts"
          x={770}
          y={654}
          pose={{ oberarm_fern: 40, unterarm_fern: 70, gesicht: { braue: 0.6, auf: 0.4 } }}
        />
      </Hoch>
      <Hoch x={-55}>
        <F
          n="schlagzeuger"
          blick="links"
          x={1165}
          y={654}
          pose={{
            oberarm_nah: 16,
            unterarm_nah: 108,
            kopf: 4,
            gesicht: { braue: 0.3, winkel: 1, lid: 0.2 },
          }}
        />
      </Hoch>
    </Saal>
  </Blick>
);

/* ---------- 10. Licht aus ---------- */

/** Feierlich: Der Mond steht genau hinter seinem Kopf, Licht fällt von oben. */
const EchoNah = () => (
  <Blick x={1040} y={420} hoehe={220} hoch={[1040, 420, 352]}>
    <Saal leer>
      <Dunkel deckung={0.45} />
      <R.Gnadenlicht x={1040} y={656} />
      <F
        n="sickelzahn"
        x={1040}
        y={664}
        basis={350}
        licht={undefined}
        pose={{
          oberarm_links: 34,
          unterarm_links: 28,
          oberarm_rechts: 34,
          unterarm_rechts: 28,
          kopf: 8,
          gesicht: { strahlen: 1, lid: 0.3, blick_y: -1, braue: 0.8, winkel: 0.5 },
        }}
      />
    </Saal>
  </Blick>
);
/** Hand auf der Schulter der Person davor */
const polonaise = (t) => ({
  ...gehen(t),
  oberarm_fern: 74,
  unterarm_fern: 8,
  oberarm_nah: 66,
  unterarm_nah: 12,
  gesicht: FREUDE,
});
/** Er steht noch da, wenn längst alle fort sind: von hinten, hohl. */
const Wartend = () => (
  <F
    n="sickelzahn"
    blick="hinten"
    x={1040}
    y={652}
    basis={350}
    licht={undefined}
    pose={{ oberarm_links: 70, unterarm_links: 40, oberarm_rechts: 70, unterarm_rechts: 40 }}
  />
);
/** Die Totale zeigt, was ist: Alle ziehen zur Tür hinaus, nur die Veranstalter und die Muffs bleiben. */
/** Was nach der Feier im leeren Saal liegen bleibt, in beiden letzten Szenen an derselben Stelle */
const Bodenfunde = () => (
  <>
    <Fundstueck name="gummihuhn" x={985} y={944} mass={0.44} dreh={-7} hell={0.5} />
    <Fundstueck name="kassette" x={645} y={922} mass={0.27} dreh={8} hell={0.5} />
    <Fundstueck name="tampon" x={782} y={955} mass={0.23} dreh={12} hell={0.6} />
  </>
);
const EchoSzene = ({ zieht }) => {
  const { film, t } = useFilm();
  // Die drei tanzen hinter dem Scheinwerfer her zur Tür; im Detail danach zieht er seinen Stecker nach
  const [weit, gang] = film ? [185 * t - 960, t * 0.62] : [0, 0];
  const los = zieht && film ? 340 * weich((t - 0.45) / 1.5) : 0;
  const hopst = los && los < 339 ? 5 * Math.abs(Math.sin(t * 9)) : 0;
  return (
    <Saal leer>
      <Dunkel deckung={0.55} />
      <R.Plakat art={2} x={1425} y={548} mass={1.55} dreh={-3} />
      <Wartend />
      <Bodenfunde />
      {[
        [1150, 440, 52, '#f2ead2'],
        [1244, 398, 40, '#aaa493'],
        [1322, 364, 30, '#716f65'],
      ]
        .filter((_, i) => !film || zieht || t > 0.9 + 1.05 * i)
        .map(([x, y, g, o]) => (
          <R.Teil key={x} x={x} y={y}>
            <text fontFamily="Alata" fontSize={g} fill={o}>
              … bar
            </text>
          </R.Teil>
        ))}
      <Hoch x={215}>
        <F n="spiegelfigur" x={760} y={860} basis={390} pose="spiegel" />
        <F
          n="pfauenfigur"
          blick="rechts"
          x={650}
          y={866}
          basis={390}
          pose={{ oberarm_fern: 30, unterarm_fern: 110, gesicht: { braue: 0.6, winkel: 0.6 } }}
        />
      </Hoch>
      <Hoch x={-150}>
        <Muff figur="breider-muff" bild="ratlos_halb_links" x={1380} y={862} mass={0.5} />
      </Hoch>
      <Hoch x={-90}>
        <Muff bild="beleidigt_halb_links" x={1150} y={880} mass={0.52} />
      </Hoch>
      <Hoch x={-270}>
        <F
          n="handwerkerin"
          blick="rechts"
          x={1850 + weit}
          y={900}
          basis={430}
          pose={polonaise(0.1 + gang)}
        />
        <F
          n="baerenfigur"
          blick="rechts"
          x={1735 + weit}
          y={910}
          basis={430}
          pose={polonaise(0.55 + gang)}
        />
        <F
          n="oma"
          blick="rechts"
          x={1625 + weit}
          y={920}
          basis={430}
          pose={polonaise(0.2 + gang)}
        />
      </Hoch>

      <R.Scheinwerferwesen
        x={1500 + los}
        y={960 - hopst}
        mass={0.8}
        kopf={[40, -400]}
        blick={8}
        lid={0.2}
        stecker="M-20 -20C-160 30 -230 -30 -330 16"
      />
      <R.Stecker x={1218 + los} y={974 - hopst * 0.6} dreh={172} mass={0.8} />
    </Saal>
  );
};
const EchoTotale = () => (
  <Blick x={1180} y={590} hoehe={800} hoch={[1160, 540, 1080]}>
    <EchoSzene />
  </Blick>
);
const EchoStecker = () => (
  <Blick x={1300} y={935} hoehe={170} hoch={[1240, 930, 300]}>
    <EchoSzene zieht />
  </Blick>
);
/** An der Rückwand, neben der Tür, hängt schon das nächste Plakat. */
const EchoPlakat = () => (
  <Blick x={1270} y={440} hoehe={300} hoch={[1270, 440, 480]}>
    <Gegenblick />
    <Dunkel deckung={0.34} />
    <Tourplakat x={1270} y={438} mass={0.74} dreh={-2} />
  </Blick>
);
/** Der letzte Schlag, Sekunde in seiner Einstellung (13d) */
const SCHLAG = 0.7;
/** Schallstriche rund um das Fell, kurz nach dem Schlag */
const Schall = ({ x, y }) => {
  const { film, t } = useFilm();
  if (film && (t < SCHLAG || t > SCHLAG + 0.75)) return null;
  return (
    <R.Teil x={x} y={y} mass={film ? 0.85 + 0.5 * (t - SCHLAG) : 1}>
      <path
        d={Array.from({ length: 14 }, (_, i) => {
          const w = Math.PI * (1.08 + (i / 13) * 0.84);
          const [a, b] = [92, i % 2 ? 112 : 126];
          return `M${(Math.cos(w) * a).toFixed(1)} ${(Math.sin(w) * a).toFixed(1)}L${(Math.cos(w) * b).toFixed(1)} ${(Math.sin(w) * b).toFixed(1)}`;
        }).join('')}
        stroke="#f3d27a"
        strokeWidth={4}
        strokeLinecap="round"
      />
    </R.Teil>
  );
};
/** Der zweite Preis auf dem Rost, dazu Mais: Hier liegt kein Fleisch. */
const Grillgut = () => (
  <>
    <Sojaschwein x={966} y={672} mass={0.8} fahne />
    <Maiskolben x={874} y={660} mass={0.62} dreh={-8} />
    <Maiskolben x={936} y={673} mass={0.62} dreh={5} />
    <Maiskolben x={999} y={668} mass={0.62} dreh={-6} />
    <Maiskolben x={1053} y={664} mass={0.62} dreh={8} />
  </>
);
/** Draußen feiern alle zusammen, beide Bands mitten im Dorf. */
const Grillhuette = ({ schlag }) => (
  <Umgebung name={`raeume/${GRILLHUETTE}`} bewegt>
    <Grillgut />
    <Leute
      blick="vorn"
      licht={GRILLHUETTE}
      basis={350}
      bezug={930}
      tiefe={0.6}
      liste={[
        ['crew-2', 455, 836, tut(GESTE.jubel, FREUDE, 0.5, 5)],
        ['buerger-5', 565, 832, tut(GESTE.klatschen, FREUDE, 0.4, -5)],
        ['lederfigur', 665, 838, tut(GESTE.hoch('links'), FREUDE, 0.2, 6)],
        ['buergermeister', 765, 830, tut(GESTE.jubel, FREUDE, 0, -6)],
        ['baecker', 862, 834, tut(GESTE.klatschen, FREUDE, 0.3, 5)],
        ['handwerkerin', 1062, 832, tut(GESTE.hoch('rechts'), FREUDE, -0.3, -5)],
        ['feuerwehrfrau', 1165, 836, tut(GESTE.klatschen, FREUDE, -0.4, 6)],
        ['bauer', 1250, 830, tut(GESTE.krug('rechts'), FREUDE, 0, -4), 'vorn', KRUG()],
        ['buerger-1', 1335, 836, tut(GESTE.jubel, FREUDE, -0.5, 5)],
        ['blondfigur', 1425, 832, tut(GESTE.winken('links'), FREUDE, -0.5, -6)],
        ['crew-1', 1540, 836, tut(GESTE.klatschen, FREUDE, -0.6, 4)],
      ]}
    />
    <Kuh x={1390} y={852} mass={0.8} licht={GRILLHUETTE} />
    <Leute
      blick="vorn"
      licht={GRILLHUETTE}
      basis={350}
      bezug={930}
      tiefe={0.6}
      liste={[
        ['gitarrist', 500, 872, { spiel: { griff: 0.4, schlag: -1 }, gesicht: FREUDE }],
        ['dreadfigur', 720, 868, tut(GESTE.klatschen, FREUDE, -0.7, -6)],
        [
          'foersterin',
          820,
          862,
          tut(GESTE.krug('links'), FREUDE, -0.6, 5),
          'vorn',
          KRUG('hand_links', 0.5),
        ],
        ['baerenfigur', 1110, 866, 'tanzen'],
        ['lehrer', 1490, 868, tut(GESTE.hoch('rechts'), FREUDE, -0.6, 6)],
        ['festivalfigur', 1590, 905, tut(GESTE.hoch('rechts'), FREUDE, -0.6, 5)],
        [
          'schlagzeuger',
          620,
          936,
          { ...poseFuerFrontal('schlagzeuger', 'sticks'), mimik: undefined, gesicht: FREUDE },
        ],
        ['tuerkisfigur', 760, 940, 'tanzen'],
        ['oma', 1050, 925, tut(GESTE.huefte('links'), FREUDE, 0.8, -6)],
        ['wirtin', 1420, 945, 'winken', 'links'],
        ['tollenfigur', 440, 1000, 'sprung', 'rechts'],
        ['bassistin', 860, 995, tut(GESTE.jubel, FREUDE, -0.5, -7)],
        ['pinkfigur', 965, 1012, 'sprung', 'links'],
        ['saengerin', 1180, 1000, 'singen'],
        ['brillenfigur', 1510, 1012, tut(GESTE.zeigen('links'), FREUDE, -0.8, 6)],
        ['buerger-4', 690, 902, tut(GESTE.hoch('rechts'), FREUDE, 0.3, 6)],
        ['baeuerin', 535, 985, tut(GESTE.klatschen, FREUDE, 0.4, -5)],
        ['crew-4', 1130, 945, tut(GESTE.hoch('links'), FREUDE, -0.4, 5)],
        ['crew-3', 1250, 905, tut(GESTE.klatschen, FREUDE, -0.5, -6)],
        ['buerger-3', 1290, 965, tut(GESTE.jubel, FREUDE, -0.5, 6)],
        ['altenpfleger', 1610, 1030, tut(GESTE.hoch('links'), FREUDE, -0.7, -5)],
        ['direktorin', 1700, 1040, tut(GESTE.klatschen, FREUDE, -0.8, 5)],
        ['corefan', 1290, 1034, tut({ ...GESTE.jubel, ...ROCK }, { ...FREUDE, lid: 1 }, 0, 7)],
        [
          'punkfan',
          1395,
          1022,
          tut({ ...GESTE.hoch('links'), hand_form: 'faust' }, FREUDE, -0.4, 6),
        ],
        ['kind-1', 750, 1030, 'sprung', 'links'],
        ['kind-2', 1070, 1025, tut(GESTE.jubel, FREUDE, 0.5, 7)],
      ]}
    />
    <Element name="bassdrum" x={620} y={985} mass={0.8} />
    {schlag && <Schall x={620} y={925} />}
    <Element name="dorfhund" x={965} y={1062} mass={0.3} />
    <R.Scheinwerferwesen x={335} y={1000} mass={0.75} kopf={[50, -430]} blick={12} lid={0.1} />
  </Umgebung>
);
const EchoDraussen = () => (
  <Blick x={960} y={650} hoehe={800} hoch={[960, 650, 1080]}>
    <Grillhuette />
  </Blick>
);

/** Am Rost: Beide Bands teilen sich den zweiten Preis. */
const EchoRost = () => (
  <Blick x={960} y={632} hoehe={350} hoch={[960, 600, 880]}>
    <Umgebung name={`raeume/${GRILLHUETTE}`} bewegt>
      <Grillgut />
      <Hoch x={55}>
        <F
          n="gitarrist"
          blick="rechts"
          licht={GRILLHUETTE}
          x={695}
          y={885}
          basis={400}
          pose={{ gesicht: { braue: 0.4, winkel: 0.7 } }}
        />
      </Hoch>
      <Hoch x={-45}>
        <F
          n="baerenfigur"
          blick="links"
          licht={GRILLHUETTE}
          x={1210}
          y={885}
          basis={400}
          pose={{
            oberarm_nah: 30,
            unterarm_nah: 90,
            gesicht: { braue: 0.6, auf: 0.3, winkel: 0.8 },
          }}
        />
      </Hoch>
      <Hoch x={35}>
        <F
          n="schlagzeuger"
          blick="rechts"
          licht={GRILLHUETTE}
          x={765}
          y={905}
          basis={400}
          pose={{
            oberarm_fern: 62,
            unterarm_fern: 30,
            hand_form_fern: 'zeigen',
            gesicht: { braue: 0.7, auf: 0.4, winkel: 0.9 },
          }}
        />
      </Hoch>
      <Hoch x={-25}>
        <F
          n="tuerkisfigur"
          blick="links"
          licht={GRILLHUETTE}
          x={1135}
          y={905}
          basis={400}
          pose={{
            oberarm_nah: 20,
            unterarm_nah: 112,
            oberarm_fern: 24,
            unterarm_fern: 104,
            gesicht: { braue: 0.6, auf: 0.3, winkel: 0.8 },
          }}
        />
      </Hoch>
    </Umgebung>
  </Blick>
);

/* ---------- 11. Der letzte Schlag ---------- */

/** Ihr gelangweilter Blick bleibt auch aus Papier, wie er gezeichnet ist */
const ElfeVorn = () => (
  <Hoch x={50}>
    <F
      n="elfe"
      x={850}
      y={905}
      basis={420}
      pose={{
        kopf: -6,
        still: true,
        gesicht: {
          lid: 0.48,
          braue_links: 0.9,
          blick_x: 0.8,
          blick_y: 0.4,
          winkel: 0.5,
          auf: 0.14,
        },
      }}
    />
  </Hoch>
);
/** Die Elfe im Film: rollt herein und dreht sich nach vorn, zum Schluss fährt sie mit Schwung hinaus. */
const Elfenfahrt = ({ weg }) => {
  const { t, redet, papier } = useFilm();
  const naht = !weg && !redet('elfe') && t < 1.75;
  const ab = 1.05;
  const u = weg ? Math.max(0, t - ab) ** 1.7 * 0.92 : 0;
  if (naht || u > 0) {
    // Strecke in Bildpunkten, daraus drehen sich die Räder
    const weit = naht ? -620 * (1 - weich(t / 1.75) * 0.5 - 0.5 * klemme(t / 1.75)) : 790 * u;
    const gross = 420 + 140 * u;
    const hoehe = hoeheVon('elfe', gross);
    const [x, y] = [850 + weit, 905 + 87 * u];
    const fahrt = (weit + 620) / (((131 * hoehe) / EINHEITEN) * (Math.PI / 2));
    const pose = {
      ...rollen(fahrt, true),
      oberkoerper: 8 * Math.min(1, u * 2),
      gesicht: { braue: 0.4, winkel: 0.7, auf: 0.06 },
    };
    return (
      <Hoch x={50 - 250 * Math.min(1, u)}>
        {u > 0.3 && (
          <>
            <R.Fahrtwind x={x - 210} y={y} mass={Math.min(1, u)} />
            <R.Staub x={x - 140} y={y - 2} mass={1.1 * Math.min(1, u)} />
          </>
        )}
        <Ort x={x} y={y} dreh={weg ? -9 * Math.min(1, u * 2) : 0}>
          {papier ? (
            <F n="elfe" blick="rechts" x={0} y={0} basis={gross} pose={{ ...pose, still: true }} />
          ) : (
            <Figur
              name="elfe"
              ansicht="seite"
              nach="rechts"
              x={0}
              y={0}
              hoehe={hoehe}
              pose={pose}
              licht={SAAL}
              kleide={elfeProfil}
            />
          )}
        </Ort>
      </Hoch>
    );
  }
  return <ElfeVorn />;
};
/** Aus Papier sind die Flocken kleiner und ohne Umriss, siehe Schere */
const Staubwolke = (props) => {
  const wolke = <Zerstieben {...props} />;
  return useFilm().papier ? <div data-wolke="">{wolke}</div> : wolke;
};
const SchlussSzene = ({ weg: verpufft }) => {
  const { film, t } = useFilm();
  // Der Schlag kommt an, dann zerreißt es beide
  const weg = verpufft && (!film || t > 0.3);
  const alter = film ? t - 0.3 : null;
  return (
    <Saal leer>
      <Dunkel />
      <Wartend />
      <Bodenfunde />
      <Hoch x={-95}>
        <R.Plakat art={2} x={1425} y={548} mass={1.55} dreh={-3} />
      </Hoch>
      {weg ? (
        <>
          <Staubwolke
            x={1262}
            y={905}
            mass={0.72}
            alter={alter ?? 0.42}
            richtung={[60, -90]}
            farben={FLUSEN_BREIT}
          />
          <Staubwolke x={985} y={905} mass={0.5} alter={alter ?? 0.46} richtung={[90, -90]} />
        </>
      ) : (
        <>
          <Hoch x={-140}>
            <Muff
              figur="breider-muff"
              bild={verpufft ? 'panik_halb_links' : 'ertappt_halb_links'}
              x={1410}
              y={862}
              mass={0.56}
            />
          </Hoch>
          <Hoch x={-55}>
            <Muff bild="beleidigt_halb_links" x={1130} y={880} mass={0.58} />
          </Hoch>
        </>
      )}
      {film ? (
        <Elfenfahrt weg={verpufft} />
      ) : weg ? (
        <>
          <Hoch x={-200}>
            <R.Fahrtwind x={1430} y={992} mass={1} />
            <R.Staub x={1500} y={990} mass={1.1} />
            <Ort x={1640} y={992} dreh={-9}>
              <Figur
                name="elfe"
                ansicht="seite"
                nach="rechts"
                x={0}
                y={0}
                hoehe={hoeheVon('elfe', 560)}
                pose={{
                  ...rollen(0.4, true),
                  oberkoerper: 8,
                  gesicht: { braue: 0.4, winkel: 0.7, auf: 0.06 },
                }}
                licht={SAAL}
                kleide={elfeProfil}
              />
            </Ort>
          </Hoch>
        </>
      ) : (
        <ElfeVorn />
      )}
    </Saal>
  );
};
const SchlussElfe = () => (
  <Blick x={1130} y={665} hoehe={620} hoch={[1110, 540, 1080]}>
    <SchlussSzene />
  </Blick>
);
const SchlussGesicht = () => (
  <Blick x={872} y={685} hoehe={130} hoch={[920, 690, 220]}>
    <SchlussSzene />
  </Blick>
);
const SchlussTrommel = () => (
  <Blick x={640} y={820} hoehe={430} hoch={[640, 820, 688]}>
    <Grillhuette schlag />
  </Blick>
);
const SchlussWeg = () => (
  <Blick x={1322} y={690} hoehe={670} hoch={[1190, 540, 1080]}>
    <SchlussSzene weg />
  </Blick>
);

/** Der Plan ist aufgegangen und deshalb gescheitert: Draußen feiern alle. */
const SchlussAerger = () => (
  <Blick x={1255} y={760} hoehe={275} hoch={[1325, 740, 720]}>
    <Saal leer>
      <Dunkel />
      <R.Plakat art={2} x={1425} y={548} mass={1.55} dreh={-3} />
      <Muff figur="breider-muff" bild="selbstzufrieden_halb_links" x={1410} y={862} mass={0.56} />
      <Hoch x={90}>
        <Muff bild="meckert_halb_rechts" x={1090} y={880} mass={0.6} />
      </Hoch>
    </Saal>
  </Blick>
);
/** Was übrig bleibt: zwei Flusen, auf die gerade ihr eigenes Plakat fällt. */
const SchlussRest = () => {
  const { film, t } = useFilm();
  const ab = 5.0;
  const u = klemme((t - ab) / 0.34) ** 2;
  // Unter dem Plakat rumort es noch einmal
  const ruckt = t > ab + 0.55 ? 1.6 * Math.sin((t - ab) * 26) * Math.exp(-(t - ab - 0.55) * 4) : 0;
  const flusen = (
    <>
      <Muff
        figur="breider-muff"
        bild="ratlos_halb_links"
        x={film ? 1462 : 1470}
        y={874}
        mass={0.115}
      />
      <Muff bild="meckert_halb_rechts" x={film ? 1343 : 1335} y={878} mass={0.14} />
    </>
  );
  return (
    <Blick x={1400} y={738} hoehe={330} hoch={[1400, 738, 528]}>
      <Saal leer>
        <Dunkel />
        {film && flusen}
        {film ? (
          <R.Plakat
            art={2}
            x={1425 - 12 * u}
            y={548 + 262 * u}
            mass={1.66}
            dreh={-3 + 13 * u + ruckt}
          />
        ) : (
          <R.Plakat art={2} x={1405} y={712} mass={1.4} dreh={13} />
        )}
        {!film && flusen}
      </Saal>
    </Blick>
  );
};

/** Gemeinsames Schlussbild aller Clips, als Standbild mit fertig gelandetem Logo. */
const SchlussTermin = () => {
  const { film, papier } = useFilm();
  if (papier)
    return (
      <Spiel.Provider value={{ papier }}>
        <Terminbild Menge={Menge} />
      </Spiel.Provider>
    );
  return film ? <Terminbild /> : <Terminbild ab={-6} />;
};

/** Szenen mit ihren Einstellungen: [Kamera, Bild, was geschieht, Sätze], jeder Satz als [wer, was, wie gesprochen]. */
export const SZENEN = [
  {
    titel: 'Der Vertrag',
    bilder: [
      [
        'Totale',
        VertragTotale,
        'Die Band steht im Kreis. Der Vertrag läuft über den Boden zur Tür hinaus.',
        [
          [
            'Bassistin',
            'So ein Scheiß. Irgendwer hat uns bei dem Musikwettbewerb vom Sickelzahn angemeldet.',
            'genervt',
          ],
        ],
      ],
      [
        'Halbnah, im Profil',
        VertragReihum,
        'Jeder zeigt auf den Nächsten.',
        [
          ['Schlagzeuger', 'Ich war’s nicht.', 'zu schnell'],
          ['Sängerin', 'Hat keiner gefragt.', 'trocken'],
          ['Schlagzeuger', 'Eben.', 'zufrieden'],
        ],
      ],
      [
        'Halbnah',
        VertragNah,
        'Die Bassistin liest das Kleingedruckte.',
        [
          [
            'Bassistin',
            'Absage: Vertragsstrafe. Krankheit: Vertragsstrafe. Ableben: gilt als Zugabe.',
            'liest vor, wird langsamer',
          ],
        ],
      ],
      [
        'Großaufnahme',
        VertragKleingedrucktes,
        'Ihre Augen wandern eine Zeile tiefer.',
        [['Bassistin', 'Umbenennung der Band: netter Versuch.', 'anerkennend']],
      ],
      [
        'Gegenschuss, nah',
        VertragFussel,
        'Unterschrieben hat ein Wollfussel.',
        [['Gitarrist', 'Ist das eine Unterschrift?', 'ratlos']],
      ],
      [
        'Detail',
        FusselNah,
        'Der Wollfussel, sehr nah.',
        [['Bassistin, im Off', 'Sieht amtlich aus.', 'trocken']],
      ],
    ],
  },
  {
    titel: 'Der Brief',
    bilder: [
      [
        'Totale',
        BriefTotale,
        'Dem Vertrag liegt ein Bild von Sickelzahn bei. Aufgeklappt: Licht und Chor. Zugeklappt: Ruhe. Am Boden liegt ein Teppich, der atmet.',
      ],
      ['Nah', BriefBrille, 'Zu hell. Der Schlagzeuger hat vorgesorgt.'],
      [
        'Großaufnahme',
        BriefBeerdigung,
        'Der Gitarrist kennt den Veranstalter.',
        [
          [
            'Gitarrist',
            'Sickelzahn? Der hat auf einer Beerdigung Autogramme gegeben.',
            'fassungslos, leise',
          ],
        ],
      ],
      [
        'Halbnah, im Profil',
        BriefPlan,
        'Köpfe zusammen: Der Plan.',
        [
          [
            'Bassistin',
            'Hier steht: Wer gewinnt, geht mit ihm auf Tournee.',
            'liest vor, entsetzt',
          ],
          ['Sängerin', 'Dann verlieren wir einfach.', 'beiläufig'],
          ['Schlagzeuger', 'Können wir das?', 'ernsthaft besorgt'],
          ['Bassistin', 'Wir haben nie was anderes geübt.', 'stolz'],
          ['Schlagzeuger', 'Und der zweite Preis?', 'neugierig'],
        ],
      ],
      [
        'Detail',
        BriefPreise,
        'Im Vertrag, an der Stelle mit den Preisen. Unten steht noch etwas, sehr klein.',
        [['Bassistin, im Off', 'Ein halbes Schwein.', 'liest vor, sachlich']],
      ],
      [
        'Großaufnahme',
        BriefHunger,
        'Der Schlagzeuger liest das Kleingedruckte.',
        [
          ['Schlagzeuger', 'Aus Soja? Wir werden Zweiter.', 'erst misstrauisch, dann entschlossen'],
          ['Sängerin', 'Und keiner erfährt davon.', 'verschwörerisch'],
        ],
      ],
      [
        'Nah, hinter der Theke',
        BriefLauscher,
        'De biese Muff lauscht zwischen den Bierkrügen.',
        [['De biese Muff', 'Keiner? Alle!', 'gehässig, für sich']],
      ],
    ],
  },
  {
    titel: 'Die Plakate',
    bilder: [
      [
        'Nah',
        KlebenNah,
        'De breide Muff ist die Kleisterbürste, sein Sabber der Kleister.',
        [['De breide Muff', 'Watt steht’n da?', 'langsam, müde']],
      ],
      [
        'Zoom heraus, Halbtotale',
        KlebenTotale,
        'Die Kuh hält still.',
        [
          ['De biese Muff', 'Egal, du Kleistersack. Hauptsache groß.', 'gehetzt'],
          [
            'De biese Muff',
            'Wir sorgen dafür, dass es für alle richtig cringe wird. Die werden sich zu Boden schämen.',
            'triumphierend',
          ],
        ],
      ],
      ['Totale, in der Dämmerung', KlebenMorgen, 'Alles ist bunt und sieht besser aus als vorher.'],
    ],
  },
  {
    titel: 'Die Verkleidung',
    bilder: [
      [
        'Totale, hinter dem Vorhang',
        StreitTotale,
        'Topfpflanze, Stehlampe, Garderobe, Besen. Beide Bands sind verkleidet und sehr höflich.',
      ],
      [
        'Großaufnahme',
        StreitLampe,
        'Der Schlagzeuger unter dem Lampenschirm.',
        [['Schlagzeuger', 'Ich sehe nichts. Könnte ein gutes Konzert werden.', 'ganz trocken']],
      ],
      [
        'Nah',
        StreitPflanze,
        'Die Bassistin im Blumentopf, ganz in Grün. Sie kichert.',
        [['Bassistin', 'Ich darf nur nicht rot werden. Sonst erkennt man mich.', 'kichert']],
      ],
      [
        'Halbnah',
        StreitNah,
        'Aus der Höflichkeit wird ein Streit.',
        [
          ['Sängerin', 'Ach, die Dudus! Ihr seid bestimmt viel besser.', 'sehr höflich'],
          ['Türkise Frau', 'Nee, ihr!', 'noch höflicher'],
        ],
      ],
      [
        'Großaufnahme',
        StreitGitarrist,
        'Er trägt nur eine Sonnenbrille und hält das für ausreichend.',
        [['Gitarrist', 'Wir haben nicht geübt.', 'ganz lässig']],
      ],
      [
        'Gegenschuss, groß',
        StreitBaer,
        'Der Garderobenständer legt nach.',
        [['Bärenohren', 'Wir kennen uns erst seit heute.', 'wie eine Ausrede']],
      ],
      [
        'Nah',
        StreitTrommel,
        'Hinter der Bassdrum. Man sieht nur ihre Stirn.',
        [['Pinke Haare', 'Ich bin gar nicht da.', 'dumpf, hinter der Trommel']],
      ],
      ['Totale', VerkleidungTotale, 'Der Vorhang geht auf. Alle stellen sich tot.'],
      [
        'Gegenschuss, Totale',
        VerkleidungFreunde,
        'Die Plakate haben gewirkt: Alle Freunde sind da.',
        [
          [
            'Elfe',
            'Hallo! Wir kommen wegen der Plakate. Schöne Stehlampe!',
            'freundlich, sehr trocken',
          ],
        ],
      ],
      ['Halbnah', VerkleidungLampe, 'Die Stehlampe schweigt.'],
    ],
  },
  {
    titel: 'Sickelzahns Auftritt',
    bilder: [
      [
        'Halbnah, im Profil',
        AuftrittSpiegel,
        'Er begrüßt sein Spiegelbild statt des Publikums.',
        [
          [
            'Sickelzahn, zum Spiegel',
            'Ihr seht fantastisch aus.',
            'übertrieben schmeichelnd, wirkt abstoßend',
          ],
        ],
      ],
      [
        'Nah',
        AuftrittNah,
        'Er spricht von sich. Das Mikrofon pfeift.',
        [
          [
            'Sickelzahn',
            'Heute Abend geht es um mich. Ich meine, um Musik.',
            'übertrieben schmeichelnd, verspricht sich',
          ],
        ],
      ],
      [
        'Gegenschuss, Halbtotale',
        AuftrittSchweigen,
        'Betretenes Schweigen. Wer von sich spricht, macht hier miese Laune.',
      ],
      ['Zoom heraus, Totale', AuftrittTotale, 'Eine Gitarre ohne Saiten. Man hört nichts.'],
      [
        'Großaufnahme',
        AuftrittPfau,
        'Der Pfauenmensch weint vor Rührung.',
        [['Pfauenmensch', 'Zugabe!', 'schluchzt']],
      ],
      [
        'Detail',
        AuftrittLaecheln,
        'Nur noch das Lächeln.',
        [
          [
            'Sickelzahn',
            'Ihr entscheidet, wer besser ist. Nach mir.',
            'zuckersüß, zu nah am Mikrofon',
          ],
        ],
      ],
      ['Gegenschuss, nah', AuftrittGaehnt, 'Der Scheinwerfer gähnt.'],
    ],
  },
  {
    titel: 'Runde eins',
    bilder: [
      ['Totale', RundeEinsTotale, 'Alle vier spielen verschiedene Lieder.'],
      ['Halbnah', RundeEinsHoffnung, 'Stille im Saal. Die Band schöpft Hoffnung.'],
      ['Großaufnahme', RundeEinsSchirm, 'Der Lampenschirm verrutscht. Alle sehen es.'],
      [
        'Gegenschuss, Halbtotale',
        RundeEinsJubel,
        'Dann bricht Jubel los.',
        [
          ['Kind', 'Die Stehlampe kann Schlagzeug!', 'begeistert'],
          ['Elfe', 'Und schön ist sie auch.', 'trocken'],
          ['Schlagzeuger, im Off', 'Mist, das war zu gut.', 'ehrlich enttäuscht'],
        ],
      ],
    ],
  },
  {
    titel: 'Runde zwei',
    bilder: [
      [
        'Totale',
        RundeZweiTotale,
        'Die türkise Frau singt das Kleingedruckte als Schnulze. Feuerzeuge gehen an.',
        [['Türkise Frau, singt', 'Bei Nichterscheinen fällt eine Strafe an …', 'schmachtend']],
      ],
      [
        'Detail, dann Zoom heraus',
        RundeZweiKelle,
        'Die Gitarre wird mit einer Suppenkelle gespielt.',
        [
          [
            'Punk-Superfan, im Off',
            'Drei Akkord, meh braucht koi Mensch. Welche, woiß i grad au net.',
            'fachkundig, dann ehrlich',
          ],
        ],
      ],
      [
        'Halbnah, hinter dem Vorhang',
        RundeZweiSpalt,
        'Die Jeffi-Band sieht durch den Spalt zu.',
        [
          ['Sängerin', 'Die sind ja noch schlechter als wir!', 'neidisch'],
          [
            'Türkise Frau, singt im Off',
            '… zuzüglich Mehrwertsteuer.',
            'schmachtend, letzter Ton zu lang',
          ],
          ['Gitarrist', 'Fuck. Um sich so zu blamieren, muss man richtig gut sein.', 'ehrfürchtig'],
          ['Sängerin', 'Die wollen auch verlieren. Profis.', 'andächtig'],
        ],
      ],
    ],
  },
  {
    titel: 'Die Zugabe',
    bilder: [
      [
        'Totale',
        ZugabeTotale,
        'Auch die Schnulze gefällt allen. Die Dudus legen nach: Die beiden Stimmen essen Butterbrote.',
      ],
      ['Nah', ZugabeNah, 'Direkt ins Mikrofon. Man hört nur das Kauen.'],
      ['Über die Schulter der Band', ZugabeVerdutzt, 'Der Saal wundert sich. Lange Stille.'],
      [
        'Nah, im Profil',
        ZugabeFluestern,
        'In die Stille hinein flüstert sie ihrer Kollegin den Plan ins Ohr.',
        [
          [
            'Pinke Haare',
            'Butterbrot essen. Ist wahrscheinlich die niceste Aktion, die man hier bringen kann. Damit werden wir auf jeden Fall Letzte.',
            'geflüstert, siegessicher',
          ],
        ],
      ],
      [
        'Halbtotale, von der Seite',
        ZugabeJubel,
        'Dann bricht der Jubel los. Die Dudus sind entsetzt.',
        [
          [
            'Metalcore-Superfan',
            'Das ist so brutal ehrlich. Was ist das für ein Instrument?',
            'ergriffen',
          ],
        ],
      ],
    ],
  },
  {
    titel: 'Am Rand',
    bilder: [
      [
        'Halbtotale',
        RandTotale,
        'De breide Muff liest seit Runde eins an einem Plakat.',
        [
          ['De breide Muff', 'Du. Da steht, wir sind blöd.', 'langsam, neugierig'],
          ['De biese Muff', 'Wer hat das aufgehängt?!', 'wütend'],
        ],
      ],
      ['Zoom hinein, nah', RandNah, 'Pause.', [['De breide Muff', 'Du.', 'sachlich']]],
    ],
  },
  {
    titel: 'Runde drei',
    bilder: [
      [
        'Totale',
        RundeDreiTotale,
        'Jede Band will die andere gut aussehen lassen. Die Kuh kommt herein.',
        [
          [
            'Sickelzahn, im Off',
            'Gleichstand! Dann eben beide gleichzeitig. Das spart Zeit für mich.',
            'gereizt, zuckersüß',
          ],
        ],
      ],
      ['Nah', RundeDreiKuh, 'Sie muht den Refrain. Aus Versehen passt alles zusammen.'],
      [
        'Nah, im Profil',
        RundeDreiSatz,
        'Beide sind erschrocken.',
        [
          ['Türkise Frau', 'Das klang fast schön!', 'vorwurfsvoll'],
          ['Sängerin', 'Nimm das zurück!', 'beleidigt'],
        ],
      ],
      [
        'Halbtotale',
        RundeDreiSolo,
        'Der letzte Versuch, den Saal zu leeren.',
        [['Bassistin', 'Ich mach ein Bass-Solo. Da geht jeder.', 'siegessicher']],
      ],
      [
        'Gegenschuss, Halbtotale',
        RundeDreiLichter,
        'Niemand geht. Der ganze Saal hält Feuerzeuge hoch und wiegt sich.',
      ],
      [
        'Nah, über die Feuerzeuge hinweg',
        RundeDreiMist,
        'Sie spielt noch einen Ton. Er wird bejubelt.',
        [['Bassistin', 'Mist.', 'leise, geschlagen']],
      ],
    ],
  },
  {
    titel: 'Der Preis',
    bilder: [
      [
        'Halbnah',
        PreisKuh,
        'Die Kuh trägt den Pokal als Glocke.',
        [
          [
            'Sickelzahn, im Off',
            'Kommen wir zur Preisverleihung! Und gewonnen hat … Wieso trägt die Kuh meinen Pokal?',
            'ölig, dann schrill',
          ],
        ],
      ],
      [
        'Totale',
        PreisFall,
        'Sickelzahn springt von der Bühne in die Menge. In diesem Moment schauen alle zur Kuh.',
        [['Sickelzahn', 'Fangt mich auf!', 'im Sprung, siegessicher']],
      ],
      [
        'Halbnah, am Boden',
        PreisPlumps,
        'Er strahlt und winkt, als würde er gefeiert. Alle stehen mit dem Rücken zu ihm.',
        [
          [
            'Sickelzahn',
            'Danke! Danke! Bitte nicht alle auf einmal.',
            'tut gerührt, es klatscht niemand',
          ],
        ],
      ],
      [
        'Detail',
        PreisAuge,
        'Das Lächeln bleibt stehen, der Blick geht zur Seite. Er weiß, dass niemand Lust auf ihn hat.',
        [['Sickelzahn, leise', 'Einer reicht auch.', 'kleinlaut']],
      ],
      [
        'Halbnah',
        PreisBande,
        'Beide Bands stecken die Köpfe zusammen.',
        [
          ['Sängerin', 'Haben wir verloren?', 'hoffnungsvoll'],
          ['Türkise Frau', 'Keine Ahnung. Den Pokal hat die Kuh.', 'glücklich'],
          ['Schlagzeuger', 'Das ist vollkommen egal.', 'gelassen'],
          ['Gitarrist', 'Dann muss die Kuh mit ihm auf Tournee.', 'ganz lässig'],
          ['Bassistin', 'Abflug jetzt.', 'im Gehen'],
        ],
      ],
    ],
  },
  {
    titel: 'Licht aus',
    bilder: [
      [
        'Halbnah',
        EchoNah,
        'Mondlicht, ein Chor wie im Marienlied. Er wartet auf den Applaus.',
        [['Sickelzahn', 'Ich war wunderbar.', 'andächtig, zu sich selbst']],
      ],
      [
        'Zoom heraus, Totale von hinten',
        EchoTotale,
        'Der Chor bricht mitten im Ton ab. Er ist hohl. Alle ziehen zur Tür hinaus.',
        [['Echo', '…bar. …bar. …bar.', 'wird leiser']],
      ],
      [
        'Detail',
        EchoPlakat,
        'An der Rückwand hängt schon das Plakat der Tournee: die Kuh groß, Sickelzahn klein. Niemand sagt etwas dazu.',
      ],
      ['Detail', EchoStecker, 'Der Scheinwerfer nimmt seinen Stecker mit.'],
      [
        'Totale, draußen',
        EchoDraussen,
        'Beide Bands und das Dorf feiern zusammen. Drinnen bleiben nur die Veranstalter und die Muffs.',
      ],
      [
        'Nah',
        EchoRost,
        'Auf dem Rost liegt der zweite Preis: vorn ein Schwein, hinten Tofu. Beide Bands teilen ihn sich.',
      ],
    ],
  },
  {
    titel: 'Der letzte Schlag',
    bilder: [
      [
        'Nah',
        SchlussAerger,
        'Die Muffs kleben am eigenen Plakat. Draußen feiern alle, und de biese Muff tobt.',
        [
          ['De biese Muff', 'Das sollte schiefgehen, du Fransenfladen!', 'tobt'],
          ['De breide Muff', 'Ist es doch.', 'ruhig'],
          ['De biese Muff', 'Aber net so schön!', 'heult fast'],
        ],
      ],
      [
        'Halbtotale',
        SchlussElfe,
        'Die Elfe kommt noch einmal herein. Hinten steht Sickelzahn und wartet immer noch.',
      ],
      [
        'Großaufnahme',
        SchlussGesicht,
        'Gelangweilt, belustigt und klar.',
        [['Elfe', 'Jeff dich.', 'gelangweilt, belustigt, klar']],
      ],
      [
        'Halbtotale, draußen',
        SchlussTrommel,
        'An der Grillhütte: ein Schlag auf die Bassdrum, bis in den Saal zu hören.',
      ],
      ['Halbtotale', SchlussWeg, 'Beide Muffs verpuffen, die Elfe fährt mit Schwung hinaus.'],
      [
        'Detail, am Boden',
        SchlussRest,
        'Übrig bleiben zwei Flusen, die sich ärgern. Ihr eigenes Plakat fällt herunter und deckt sie zu.',
        [
          ['De breide Muff, winzig', 'Nächstes Jahr wieder?', 'harmlos'],
          ['De biese Muff, winzig', 'Halt die Klappe, du Sofaritze.', 'gepresst, winzige Stimme'],
        ],
      ],
      [
        'Totale, Schlussbild',
        SchlussTermin,
        'Bühne, Band und Publikum, davor Logo, Datum und Ort. Danach Abspann.',
      ],
    ],
  },
];
export const BILDER = SZENEN.flatMap((s) => s.bilder.map(([, Bild]) => Bild));
