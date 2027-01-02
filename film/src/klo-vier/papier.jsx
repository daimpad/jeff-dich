import { useContext, useLayoutEffect, useRef } from 'react';
import { useCurrentFrame } from 'remotion';
import { hoeheVon } from '../../../shared/brand/figuren/rigs/groessen.js';
import { hatGrosseAugen, lautspur } from '../../../shared/brand/figuren/rigs/mimik.js';
import { Figur } from '../Figur.jsx';
import { Menge as Dicht } from '../Menge.jsx';
import { ausPapier, papierspiel } from '../scherenschnitt.jsx';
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

const ARM = /^(?:kurz_)?(?:oberarm|unterarm|hand_form|hand)_(links|rechts|nah|fern)$/;
/** Ohne Angabe in der Schnittfolge folgt die Stimmung aus der Miene im Bild, die Arme bleiben dort, wo sie sind */
const ausMiene = ({ gesicht: g = {}, ...pose }) => {
  const oben = Math.max(pose.oberarm_rechts ?? 0, pose.oberarm_links ?? 0) > 100;
  const stimmung =
    g.winkel >= 0.9 ? (oben ? 'begeistert' : 'freude') : g.rund >= 0.7 ? 'staunen' : 'neutral';
  return { stimmung, frei: [] };
};
/**
 * Stimmung einer Figur aus der Schnittfolge: Name, Folge [[Sekunde der Einstellung, Name], …] oder { stimmung, frei }.
 * Frei ist ohne Angabe jeder Arm, der nichts in der Hand hält.
 */
const regie = (angabe, pose, haelt, ab) => {
  if (!angabe) return ausMiene(pose);
  const { stimmung, frei } =
    typeof angabe === 'string' || Array.isArray(angabe) ? { stimmung: angabe } : angabe;
  const voll = [haelt ?? []].flat().map((h) => h.hand.replace('hand_', ''));
  return {
    stimmung:
      typeof stimmung === 'string' ? stimmung : stimmung.map(([sek, name]) => [ab + sek, name]),
    frei: frei ?? ['links', 'rechts', 'nah', 'fern'].filter((a) => !voll.includes(a)),
  };
};

/**
 * Figur aus Papier mit übertriebener Mimik und Gestik (rigs/stimmung.js). Die Stimmung steht in der Schnittfolge.
 * Aus dem Bild bleiben Beine, Blickrichtung und alle Arme, denen die Stimmung nichts zu tun gibt.
 */
export const AusPapier = ({ n, blick = 'vorn', basis, pose = {}, papier, wer, haelt, ...mehr }) => {
  const { t, ab, saetze, zoom, spiel = {} } = papier;
  const seite = blick === 'links' || blick === 'rechts';
  const ansicht = seite ? 'seite' : blick;
  const { blick_x, blick_y } = pose.gesicht ?? {};
  const beine = { ...pose, gesicht: {} };
  const arme = {};
  for (const teil in pose)
    if (ARM.test(teil)) {
      arme[teil] = pose[teil];
      delete beine[teil];
    } else if (teil === 'hand' || teil === 'hand_form') {
      // Gilt für beide Hände, soll aber die Gesten der freien Arme nicht festhalten
      for (const a of seite ? ['nah', 'fern'] : ['links', 'rechts'])
        arme[`hand_form_${a}`] ??= pose[teil];
      delete beine[teil];
    }
  // Beim Sprechen wandern große Augen hektisch, sonst schaut die Figur dorthin, wo es im Bild steht
  const redet = saetze.some(([w, , von, bis]) => w === (wer ?? n) && t >= von && t < bis);
  if (!redet || !hatGrosseAugen(n)) {
    if (blick_x !== undefined) beine.gesicht.blick_x = blick_x;
    if (blick_y !== undefined) beine.gesicht.blick_y = blick_y;
  }
  const haltung = papierspiel(n, {
    ...{ wer, t, saetze, ansicht, pose: beine, weit: seite ? 3.7 : 2.2 },
    ...regie(spiel[n], pose, haelt, ab),
  });
  for (const teil in arme)
    if (haltung[`oberarm_${teil.match(ARM)[1]}`] === undefined) beine[teil] = arme[teil];
  Object.assign(haltung, { ...beine, gesicht: haltung.gesicht });
  if (haltung.gesicht && (t * 0.31 + zahl(n)) % 1 < 0.045) haltung.gesicht.lid = 1;
  return (
    <Wurf zoom={zoom} kante>
      <Figur
        name={n}
        ansicht={ansicht}
        nach={seite ? blick : undefined}
        hoehe={hoeheVon(n, basis)}
        pose={haltung}
        frei
        kleide={kleide}
        haelt={haelt}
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
