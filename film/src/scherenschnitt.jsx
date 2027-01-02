import { random } from 'remotion';
import { LAUTE, lautspur } from '../../shared/brand/figuren/rigs/mimik.js';
import { spiele } from '../../shared/brand/figuren/rigs/stimmung.js';
import { Figur } from './Figur.jsx';

/*
 * Scherenschnitt (REGELN.md, Abschnitte 3 und 5): farbiges Papier in Lagen, jede mit heller Schnittkante und hartem Schlagschatten.
 * Die Kamera steht, Figuren bewegen sich nur mit Anlass: Mimik und Gestik springen mit Stimmung und Sprechen. Beispiel: clips/scherenschnitt.jsx.
 */

/** Kante in Einheiten, Versatz des Schattens, Farbe der Kante */
const LAGEN = {
  // einzelne Blätter am Kopf einer Figur
  fein: [0.9, 1.6, 2.2, '#efe6cf'],
  // Figuren und Dinge im Vordergrund
  lage: [3, 10, 13, '#efe6cf'],
  // Kulisse: gedeckte Kante, damit der Hintergrund ruhig bleibt
  kulisse: [2.5, 9, 11, '#6f8f80'],
};
/** Muss einmal im Clip stehen, sonst wirken die Filter nicht */
export const Papierfilter = () => (
  <svg width={0} height={0} style={{ position: 'absolute' }}>
    <defs>
      {Object.entries(LAGEN).map(([name, [kante, dx, dy, farbe]]) => (
        <filter
          key={name}
          id={`papier-${name}`}
          x="-30%"
          y="-30%"
          width="160%"
          height="160%"
          colorInterpolationFilters="sRGB"
        >
          <feMorphology in="SourceAlpha" operator="dilate" radius={kante} result="breit" />
          <feFlood floodColor={farbe} />
          <feComposite in2="breit" operator="in" result="kante" />
          <feOffset in="breit" dx={dx} dy={dy} result="wurf" />
          <feFlood floodColor="#06110d" />
          <feComposite in2="wurf" operator="in" result="schatten" />
          <feMerge>
            <feMergeNode in="schatten" />
            <feMergeNode in="kante" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      ))}
    </defs>
  </svg>
);
/** Style für ein beliebiges Element (HTML oder SVG), das ein eigenes Blatt Papier sein soll */
export const papier = (art = 'lage') => ({ filter: `url(#papier-${art})` });
/** Legt alles darin als ein Blatt ins Bild, etwa einen Muff oder ein Element der Bibliothek */
export const Lage = ({ art, children }) => (
  <div style={{ position: 'absolute', inset: 0, ...papier(art) }}>{children}</div>
);
/** Eine ausgeschnittene Fläche im SVG; übrige Angaben wie bei path */
export const Blatt = ({ art = 'kulisse', ...pfad }) => (
  <g style={papier(art)}>
    <path {...pfad} />
  </g>
);

/* Formen mit geraden Schnitten statt Bögen; n gibt den festen Zufall vor */
export const zufall = (n, a = 0, b = 1) => a + (b - a) * random(`papier-${n}`);
export const eckig = (punkte) => `M${punkte.map((p) => p.map(Math.round).join(' ')).join('L')}Z`;
export const scheibe = (x, y, r, n) =>
  eckig(
    Array.from({ length: 15 }, (_, i) => {
      const w = (i / 15) * 2 * Math.PI;
      const q = r * zufall(`${n}${i}`, 0.95, 1.03);
      return [x + q * Math.cos(w), y + q * Math.sin(w)];
    }),
  );
export const tanne = (x, fuss, hoehe, n) => {
  const halb = [];
  const stufen = 6;
  for (let i = 1; i <= stufen; i++) {
    const y = fuss - hoehe + (hoehe * i) / stufen;
    const b = hoehe * 0.05 * i + zufall(`${n}b${i}`, 0, 12);
    halb.push([b, y + zufall(`${n}y${i}`, -8, 8)], [b * 0.45, y - hoehe * 0.02]);
  }
  return eckig([
    [x, fuss - hoehe],
    ...halb.map(([b, y]) => [x + b, y]),
    [x, fuss],
    ...halb.reverse().map(([b, y], i) => [x - b * zufall(`${n}l${i}`, 0.85, 1.1), y]),
  ]);
};

/** Farbe dunkler, deckend */
const dunkel = (hex, u = 0.4) =>
  `#${[1, 3, 5]
    .map((i) =>
      Math.round(parseInt(hex.slice(i, i + 2), 16) * u)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`;
const LINIE = '#131211';
const KLEINTEILE = ['weiss', 'iris', 'linie', 'mund', 'zunge', 'lippen', 'lidton', 'karo'];
/**
 * kleide für Figur: Aus der Strichzeichnung wird Papier. Umrisslinien fallen weg, jede umrandete Fläche am Kopf bekommt
 * eine Schnittkante, Falten und Strähnen werden dunkle Schlitze im Ton des Papiers. Gesichtszüge bleiben, wie sie sind.
 */
export const ausPapier = (svg) => {
  const doc = new DOMParser().parseFromString(svg, 'image/svg+xml');
  const haut = doc.querySelector('[data-teil="kopf"] [data-farbe="haut"]')?.getAttribute('fill');
  const schlitz = dunkel(haut ?? '#8a8a8a');
  const ruhend = (e) => !e.closest('[data-lebendig]');
  const flaechen = [...doc.querySelectorAll('[data-farbe]')].filter(
    (e) => ruhend(e) && e.getAttribute('fill') !== 'none',
  );
  const umrandet = new Set(flaechen.filter((e) => e.getAttribute('stroke') === LINIE));
  for (const e of flaechen) {
    const farbe = e.getAttribute('data-farbe');
    if (farbe === 'linien')
      e.setAttribute(
        'fill',
        dunkel(
          e.parentNode.querySelector('[data-farbe="haut"]')?.getAttribute('fill') ?? '#8a8a8a',
          0.25,
        ),
      );
    // Nachgezeichnete Köpfe haben keine Umrandung, ihre Linien liegen in einem eigenen Pfad
    const blatt = umrandet.has(e)
      ? !KLEINTEILE.includes(farbe)
      : ['haut', 'haar'].includes(farbe) && e.getAttribute('d')?.length > 1500;
    if (umrandet.has(e)) e.removeAttribute('stroke');
    if (blatt && e.closest('[data-teil="kopf"]'))
      e.setAttribute('style', 'filter:url(#papier-fein)');
  }
  for (const e of doc.querySelectorAll(`[data-teil="kopf"] [fill="none"][stroke="${LINIE}"]`)) {
    if (!ruhend(e)) continue;
    const davor = e.previousElementSibling;
    const haar = umrandet.has(davor) && davor.getAttribute('data-farbe') === 'haar';
    e.setAttribute('stroke', haar ? dunkel(davor.getAttribute('fill'), 0.58) : schlitz);
  }
  return new XMLSerializer().serializeToString(doc.documentElement);
};

/** So viele Mundformen je Sekunde */
const TAKT = 10;
/**
 * Mundform zur Sekunde t, ohne Übergang, als hätte man ausgeschnittene Münder getauscht. saetze: [[wer, Text, von, bis], …].
 * weit: wie weit der Mund aufgeht; kleine Münder brauchen mehr.
 */
export const papiermund = (wer, t, saetze, weit = 2.2) => {
  const mitte = (Math.floor(t * TAKT + 0.01) + 0.5) / TAKT;
  const laut = saetze
    .filter(([w]) => w === wer)
    .flatMap(([, text, von, bis]) => lautspur(text, von, bis))
    .find((l) => mitte >= l.von && mitte < l.bis)?.laut;
  if (!laut || laut === 'ruhe') return {};
  const { auf = 0, breit = 0, rund = 0, ...form } = LAUTE[laut];
  return { ...form, auf: auf * weit, breit: breit * 1.8, rund };
};
/** Lid zu, je 0,13 s ab den Sekunden in wann, ohne Zwischenstufe */
export const lidschlag = (t, ...wann) => (wann.some((w) => t >= w && t < w + 0.13) ? 1 : 0);

/**
 * Haltung mit übertriebener Mimik und Gestik (rigs/stimmung.js), dazu der Mund nach den Sätzen.
 * wer: Name in saetze. ansicht: seite, vorn, hinten. Übrige Angaben wie bei spiele().
 */
export const papierspiel = (
  name,
  { wer = name, t, saetze = [], weit, ansicht = 'seite', ...mehr },
) => {
  const rede = saetze.filter(([w]) => w === wer).map(([, , von, bis]) => [von, bis]);
  const pose = spiele(name, { t, ansicht, rede, ...mehr });
  if (ansicht === 'hinten') return pose;
  // Zwischen zwei Lauten ist der Mund zu, sonst bliebe er in der Form der Stimmung stehen
  const redet = rede.some(([von, bis]) => t >= von && t < bis);
  const { winkel = 0 } = pose.gesicht;
  const mund = redet && { auf: 0, ober: 0, rund: 0, breit: 0, winkel: winkel * 0.5 };
  return { ...pose, gesicht: { ...pose.gesicht, ...mund, ...papiermund(wer, t, saetze, weit) } };
};

/**
 * Figur aus Papier. Angaben wie bei Figur, dazu t und saetze für Mund und Gesten (siehe papiermund).
 * stimmung: Name aus rigs/stimmung.js oder Folge [[ab Sekunde, Name], …]; ohne Angabe schaut sie neutral.
 * frei: Arme, die sie bewegen darf, etwa ['links'], wenn die rechte Hand etwas hält.
 * Was in pose steht, geht vor. Ohne Anlass bewegt sich nichts.
 */
export const PapierFigur = ({
  name,
  t = 0,
  saetze = [],
  weit = name === 'oma' ? 2.5 : undefined,
  pose,
  stimmung,
  frei,
  ...mehr
}) => (
  <Lage>
    <Figur
      name={name}
      frei
      kleide={ausPapier}
      pose={papierspiel(name, { t, saetze, weit, ansicht: mehr.ansicht, stimmung, frei, pose })}
      {...mehr}
    />
  </Lage>
);
