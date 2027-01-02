import { useContext, useLayoutEffect, useRef } from 'react';
import { useCurrentFrame } from 'remotion';
import { hoeheVon } from '../../../shared/brand/figuren/rigs/groessen.js';
import { lautspur } from '../../../shared/brand/figuren/rigs/mimik.js';
import { Figur } from '../Figur.jsx';
import { Menge as Dicht } from '../Menge.jsx';
import { ausPapier, papiermund, papierspiel } from '../scherenschnitt.jsx';
import { F } from '../musikwettbewerb/bilder.jsx';
import { Spiel } from './spiel.jsx';
import { KANTE, WURF, schneide } from './schere.js';

/* „Klo vier“ als Scherenschnitt: dieselben Bilder wie im Film, aus Papier geschnitten */

/** Kante und Schlagschatten in Bildpunkten, gleich stark bei jedem Ausschnitt */
const wurf = (zoom, weit = 7) =>
  `drop-shadow(${weit / zoom}px ${(weit * 1.25) / zoom}px 0 ${WURF})`;
const saum = (zoom) =>
  [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ]
    .map(([x, y]) => `drop-shadow(${(1.5 * x) / zoom}px ${(1.5 * y) / zoom}px 0 ${KANTE})`)
    .join(' ');
export const Wurf = ({ zoom, kante, children }) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      filter: kante ? `${saum(zoom)} ${wurf(zoom)}` : wurf(zoom),
    }}
  >
    {children}
  </div>
);

/** Schneidet nach jedem Bild zu, was React gezeichnet hat. Fertige Dateien und Figuren sind schon aus Papier. */
export const Schere = ({ children }) => {
  const huelle = useRef(null);
  useCurrentFrame();
  useLayoutEffect(() => {
    for (const e of huelle.current.querySelectorAll('path,rect,circle,ellipse'))
      if (e.closest('[data-wolke]') && e.getAttribute('fill') === '#0b1113') e.style.fill = WURF;
      else if (!e.closest('[data-fertig],clipPath,mask,defs,symbol')) schneide(e);
  });
  return (
    <div ref={huelle} style={{ position: 'absolute', inset: 0 }}>
      {children}
    </div>
  );
};

const FORM = { a: 'weit', e: 'breit', i: 'breit', s: 'breit', o: 'rund', u: 'rund', sch: 'rund' };
/** Mundform eines Muffs nach dem Laut: weit, breit, rund, klein oder nichts bei geschlossenem Mund */
export const muffmund = (wer, { t, saetze }) => {
  const laut = saetze
    .filter(([w, , von, bis]) => w === wer && t >= von && t < bis)
    .flatMap(([, text, von, bis]) => lautspur(text, von, bis))
    .find((l) => t >= l.von && t < l.bis)?.laut;
  return !laut || laut === 'ruhe' || laut === 'm' ? undefined : (FORM[laut] ?? 'klein');
};

const kleide = (svg) => ausPapier(svg).replace('<svg ', '<svg data-fertig="" ');
/** Für kleine Figuren ohne eigene Kanten am Kopf */
const weit = (svg) => kleide(svg).replaceAll('filter:url(#papier-fein)', '');
const zahl = (n) => [...n].reduce((s, z) => (s * 31 + z.charCodeAt(0)) % 997, 7) / 100;

/**
 * Figur aus Papier: Der Körper steht, es wechseln Mund, Lid und beim Sprechen die Brauen.
 * Mit pose.stimmung (rigs/stimmung.js, Zeiten auf der Uhr des Films) kommen übertriebene Mimik und Gesten dazu, pose.frei nennt die freien Arme.
 */
export const AusPapier = ({ n, blick = 'vorn', basis, pose = {}, papier, wer, ...mehr }) => {
  const { t, saetze, zoom } = papier;
  const seite = blick === 'links' || blick === 'rechts';
  const { stimmung, frei, ...eigene } = pose;
  const ansicht = seite ? 'seite' : blick;
  const haltung = stimmung
    ? papierspiel(n, {
        wer,
        t,
        saetze,
        ansicht,
        stimmung,
        frei,
        pose: eigene,
        weit: seite ? 3.7 : 2.2,
      })
    : eigene;
  const redet = saetze.some(([w, , von, bis]) => w === wer && t >= von && t < bis);
  const gesicht = { ...haltung.gesicht };
  // Von der Seite ist vom Mund wenig zu sehen, darum geht er dort weiter auf
  const weit = (n === 'oma' ? 2.5 : 2.2) * (seite ? 1.7 : 1);
  if (!stimmung && saetze.some(([w, , von, bis]) => w === wer && t >= von - 2 && t < bis + 2))
    Object.assign(gesicht, { auf: 0, rund: 0 }, papiermund(wer, t, saetze, weit));
  if (redet && Math.floor(t / 0.7) % 2) gesicht.braue = (gesicht.braue ?? 0) + 0.35;
  if ((t * 0.31 + zahl(n)) % 1 < 0.045) gesicht.lid = 1;
  return (
    <Wurf zoom={zoom} kante>
      <Figur
        name={n}
        ansicht={ansicht}
        nach={seite ? blick : undefined}
        hoehe={hoeheVon(n, basis)}
        pose={blick === 'hinten' ? haltung : { ...haltung, gesicht }}
        frei
        kleide={kleide}
        {...mehr}
      />
    </Wurf>
  );
};
/** Figur im gerade laufenden Stil, für Bilder ohne P */
export const Mensch = ({ n, ...mehr }) => {
  const { papier } = useContext(Spiel);
  return papier ? (
    <AusPapier n={n} {...mehr} papier={papier} licht={undefined} />
  ) : (
    <F n={n} {...mehr} />
  );
};

/** Publikum im gerade laufenden Stil. Aus Papier ist jede Reihe zwei Lagen, so hebt sich jede Person von der nächsten ab. */
export const Menge = ({ reihen = [0, 1, 2, 3, 4, 5], ...mehr }) => {
  const { papier } = useContext(Spiel);
  if (!papier) return <Dicht reihen={reihen} {...mehr} />;
  return reihen.flatMap((r) =>
    [0, 1].map((teil) => (
      <Wurf key={`${r}-${teil}`} zoom={papier.zoom * 2} kante>
        <Dicht {...mehr} reihen={[r]} teil={teil} licht={null} kleide={weit} />
      </Wurf>
    )),
  );
};
