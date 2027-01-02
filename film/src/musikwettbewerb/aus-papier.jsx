import { random } from 'remotion';
import { Figur } from '../Figur.jsx';
import { Wurf } from '../klo-vier/papier.jsx';
import { ausPapier, papiermund, papierspiel } from '../scherenschnitt.jsx';
import { OHNE_HAENDE } from './nah.js';

/*
 * Figuren von „Musikwettbewerb“ im Scherenschnitt: Der Körper steht, Mund, Lid und Brauen springen. Was eine Figur wirklich
 * tut (spielen, trommeln, klatschen, winken), springt in harten Stufen. Zeiten: film.uhr ist die Uhr des Films, film.t die des Bildes.
 */
const fertig = (svg) => ausPapier(svg).replace('<svg ', '<svg data-fertig="" ');
const ohneHaende = (svg) => fertig(OHNE_HAENDE.weit(svg));

/** Hin und her, mit Halt an beiden Enden */
const wedelt = (u) => [0, 1, 1, 0, -1, -1][Math.floor((((u % 1) + 1) % 1) * 6)];
const SINGT = [
  { auf: 0.55, rund: 0.8 },
  { auf: 0.8 },
  { auf: 0.3, rund: 0.9 },
  { auf: 0.6, breit: 0.4 },
  { auf: 0.12 },
];

const KAUT = [
  { auf: 0.3, rund: 0 },
  { auf: 0.04, rund: 0.5 },
  { auf: 0.2, breit: 0.5 },
  { auf: 0.04, breit: -0.3 },
];

/** Gesicht: geschlossener Mund, solange jemand anderes spricht, sonst die gezeichnete Miene */
function miene(n, grund, film, keim, { seite, singt, publikum }) {
  const { uhr, gespraech, wer } = film;
  const g = { ...grund };
  const eigene = gespraech.filter(([w]) => w === wer[n]);
  const nah = eigene.some(([, , von, bis]) => uhr > von - 2 && uhr < bis + 1.5);
  const jetzt = eigene.some(([, , von, bis]) => uhr >= von && uhr < bis);
  if (nah) {
    const weit = (n === 'oma' ? 2.5 : 2.2) * (seite ? 1.7 : 1);
    Object.assign(g, { auf: 0, rund: 0 }, papiermund(wer[n], uhr, gespraech, weit));
  } else if (film.kaut?.includes(n)) Object.assign(g, KAUT[Math.floor(uhr / 0.2) % KAUT.length]);
  else if (singt) Object.assign(g, SINGT[Math.floor(uhr / 0.3 + keim * 5) % SINGT.length]);
  if (jetzt && Math.floor(uhr / 0.7) % 2) g.braue = (g.braue ?? 0) + 0.35;
  // Im Saal bleibt keine Miene lange dieselbe
  if (publikum) {
    const r = random(`miene-${keim}-${Math.floor(uhr / 0.9 + keim * 3)}`);
    g.braue = (g.braue ?? 0) + (r - 0.5) * 0.7;
    if (g.auf) g.auf *= 0.6 + 0.8 * r;
  }
  if ((uhr * 0.31 + keim * 7) % 1 < 0.045) g.lid = 1;
  return g;
}

const MIMIK = {
  lachen: { braue: 0.4, winkel: 0.9, auf: 0.42, zaehne: 0.8 },
  grinsen: { braue: 0.3, winkel: 1, auf: 0.16, zaehne: 0.9 },
  schreien: { braue: 0.5, auf: 0.6, zaehne: 0.6 },
  zwinkern: { winkel: 0.8 },
};
function steht(n, haltung, film, { seite, blick, publikum, x }) {
  const { uhr, takt, laune } = film;
  const keim = random(`${n}-${Math.round(x)}`);
  const p = { ...haltung };
  const arme = seite ? ['nah', 'fern'] : ['links', 'rechts'];
  const schlag = takt ? Math.floor((uhr / takt) * 2 + keim * 4) : 0;
  if (p.spiel && takt)
    p.spiel = { griff: [0.4, 0.62, 0.28, 0.5][(schlag >> 2) % 4], schlag: schlag % 2 ? 1 : -1 };
  else if (p.instrument === 'stick' && takt)
    arme.forEach((s, i) => {
      p[`unterarm_${s}`] += (schlag + i) % 2 ? 14 : -14;
    });
  else if (p.instrument === 'stick' && film.hieb)
    // Ein einziger Schlag: beide Arme hoch, dann fallen die Stöcke auf die Trommel
    for (const s of arme)
      [p[`oberarm_${s}`], p[`unterarm_${s}`]] = film.t < film.hieb ? [118, 40] : [24, -14];
  else if (publikum && laune === 'jubel' && !p.spiel) {
    // Die einen winken schnell, andere träge, manche halten den Arm nur hoch
    const kraft = random(`kraft-${keim}`);
    for (const s of arme) {
      const phase = random(`phase-${keim}-${s}`);
      if (p[`unterarm_${s}`] < -110 && !p.hand_form)
        p[`unterarm_${s}`] += Math.floor(uhr * (4 + 3 * kraft) + keim) % 2 ? 16 : 0;
      else if (p[`oberarm_${s}`] > 70 && kraft > 0.25)
        p[`unterarm_${s}`] += (8 + 18 * kraft) * wedelt(uhr * (0.7 + kraft) + phase);
    }
    p.kopf = (p.kopf ?? 0) + 8 * (random(`kopf-${keim}-${Math.floor(uhr / 1.1 + keim)}`) - 0.5);
  }
  if (p.y < -20) p.y = 0;
  if (blick === 'hinten') return p;
  const singt = (p.mimik === 'singen' || p.instrument === 'mikro') && takt;
  const grund = { ...MIMIK[p.mimik], ...p.gesicht };
  return {
    ...p,
    mimik: undefined,
    gesicht: miene(n, grund, film, keim, { seite, singt, publikum }),
  };
}

/** Was von der gezeichneten Miene bleibt, wenn eine Stimmung sie ersetzt: wohin jemand schaut und Sickelzahns Strahlen */
const BLEIBT = ['blick_x', 'blick_y', 'strahlen'];
/**
 * Haltung mit Stimmung (rigs/stimmung.js): übertriebene Mimik, und die freien Arme spielen mit. Stimmung und freie Arme stehen in
 * schnitt-papier.js. Im Publikum verteilen sich die Stimmungen, und viele Arme bleiben bei ihrer gezeichneten Geste.
 */
function gespielt(n, haltung, film, lage) {
  const { uhr, gespraech, wer, spiel, laune } = film;
  const { seite, blick, publikum, x, haelt } = lage;
  const keim = random(`${n}-${Math.round(x)}`);
  const { gesicht: miene, ...p } = steht(n, haltung, film, lage);
  const saal = publikum && spiel.saal;
  const stimmung =
    spiel.stimmung(n) ??
    (saal ? saal[Math.floor(random(`stimmung-${keim}`) * saal.length)] : 'neutral');
  const redet = gespraech.some(([w, , von, bis]) => w === wer[n] && uhr >= von && uhr < bis);
  const arme = seite ? ['nah', 'fern'] : ['links', 'rechts'];
  const bleibt = publikum && !spiel.stimmung(n);
  let frei = haelt ? [] : (spiel.frei[n] ?? arme);
  if (stimmung === 'neutral' && !redet) frei = [];
  if (p.spiel && !spiel.frei[n]) frei = [];
  if (bleibt && (laune === 'jubel' || p.instrument || random(`arme-${keim}`) > 0.4)) frei = [];
  for (const s of frei)
    for (const teil of [
      'oberarm',
      'kurz_oberarm',
      'unterarm',
      'kurz_unterarm',
      'hand',
      'hand_form',
    ])
      delete p[`${teil}_${s}`];
  if (frei.length) delete p.hand_form;
  if (frei.length && !p.instrument && !p.spiel) delete p.kopf;
  const gesicht = {};
  // Wer spricht, dessen Blick wandert von selbst (stimmung.js)
  for (const k of BLEIBT)
    if (haltung?.gesicht?.[k] !== undefined && !(redet && k.startsWith('blick')))
      gesicht[k] = haltung.gesicht[k];
  if (miene?.lid === 1) gesicht.lid = 1;
  if ((haltung?.mimik === 'singen' || haltung?.instrument === 'mikro') && film.takt)
    for (const k of ['auf', 'rund', 'breit']) gesicht[k] = (miene[k] ?? 0) * (k === 'auf' ? 2 : 1);
  if (!redet && film.kaut?.includes(n))
    for (const k of ['auf', 'rund', 'breit']) gesicht[k] = (miene[k] ?? 0) * (k === 'auf' ? 2 : 1);
  return papierspiel(n, {
    ...{ wer: wer[n], t: uhr, saetze: gespraech, ansicht: seite ? 'seite' : blick },
    ...{ weit: seite ? 3.7 : 2.2, stimmung, frei, pose: { ...p, gesicht } },
  });
}

/** Wie F in bilder.jsx, aus Papier geschnitten. Wer kichert, behält die gezeichnete Haltung. */
export const PapierF = ({ n, blick, haltung, film, publikum, haende, laune, ...figur }) => {
  const seite = blick === 'links' || blick === 'rechts';
  const lage = laune ? { ...film, laune } : film;
  return (
    <Wurf zoom={film.papier.zoom} kante>
      <Figur
        name={n}
        ansicht={seite ? 'seite' : blick}
        nach={seite ? blick : undefined}
        pose={
          typeof haltung === 'function'
            ? haltung
            : (film.spiel && !haltung?.still ? gespielt : steht)(n, haltung, lage, {
                ...{ seite, blick, publikum, x: figur.x, haelt: publikum && figur.haelt },
              })
        }
        kleide={haende ? fertig : ohneHaende}
        frei
        {...figur}
      />
    </Wurf>
  );
};
