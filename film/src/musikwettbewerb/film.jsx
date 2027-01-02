import { createContext, useContext } from 'react';
import {
  gesichtBei,
  kopfBeimSprechen,
  lautspur,
  mundBei,
} from '../../../shared/brand/figuren/rigs/mimik.js';
import { armeBewegen, nicken } from '../../../shared/brand/figuren/rigs/steuerung.js';
import { nickenFrontal } from '../../../shared/brand/figuren/rigs/steuerung-frontal.js';
import { Muff as MuffBild } from '../Muff.jsx';
import { Wurf, muffmund } from '../klo-vier/papier.jsx';

/*
 * Zeit und Gespräch der laufenden Einstellung. Im Storyboard steht alles still (film: false), im Film atmen,
 * blinzeln, sprechen und spielen dieselben Zeichnungen.
 */
const STILL = { film: false, t: 0, dauer: 1, spur: () => [], redet: () => false };
const Kontext = createContext(STILL);
export const useFilm = () => useContext(Kontext);

/** Namen aus dem Zeitplan und die Figuren dazu */
const WER = {
  bassistin: 'Bassistin',
  saengerin: 'Sängerin',
  schlagzeuger: 'Schlagzeuger',
  gitarrist: 'Gitarrist',
  tuerkisfigur: 'Türkise Frau',
  pinkfigur: 'Pinke Haare',
  baerenfigur: 'Bärenohren',
  elfe: 'Elfe',
  'kind-1': 'Kind',
  punkfan: 'Punk-Superfan',
  corefan: 'Metalcore-Superfan',
  sickelzahn: 'Sickelzahn',
  pfauenfigur: 'Pfauenmensch',
  muff: 'De biese Muff',
  'breider-muff': 'De breide Muff',
};

/**
 * mehr: takt, laune, kaut, hieb, wut und schnitte aus schnitte.js. zweier: Totale mit dichtem Publikum, die sich „auf
 * Zweien“ bewegt (15 Bilder je Sekunde), dadurch genügt es, jedes zweite Bild zu rechnen.
 * papier: { zoom } schaltet auf Scherenschnitt um, siehe aus-papier.jsx; die Sätze laufen dann auf uhr, der Uhr des Films.
 */
export function MitFilm({ t: sekunde, dauer, saetze, takt = 0, zweier, uhr, children, ...mehr }) {
  const t = zweier ? Math.floor(sekunde * 15 + 1e-6) / 15 : sekunde;
  const spur = (n) =>
    saetze
      .filter((s) => s[1] === WER[n])
      .flatMap(([, , text, von, bis]) => lautspur(text, von, bis));
  const wert = {
    film: true,
    ...{ t, uhr: uhr ?? t, dauer, saetze, takt, ...mehr, spur, wer: WER },
    gespraech: saetze.map(([, ...satz]) => satz),
    redet: (n) => saetze.some((s) => s[1] === WER[n]),
  };
  return <Kontext.Provider value={wert}>{children}</Kontext.Provider>;
}

export const klemme = (v) => Math.min(1, Math.max(0, v));
export const weich = (v) => klemme(v) ** 2 * (3 - 2 * klemme(v));
/** Von a nach b zwischen den Sekunden von und bis, weich angefahren und gebremst */
export const zug = (t, von, bis, a, b) => a + (b - a) * weich((t - von) / (bis - von));
/** Springt über das Ziel hinaus und schwingt aus, 0 bis 1 */
export const feder = (t, hart = 9, frequenz = 14) =>
  t <= 0 ? 0 : 1 - Math.exp(-hart * t) * Math.cos(frequenz * t);

const eigen = (n) => ([...n].reduce((s, b) => (s * 31 + b.charCodeAt(0)) % 997, 7) % 97) / 97;

const klatscht = (p) => p.unterarm_links < -110 && p.unterarm_rechts < -110 && !p.hand_form;

/** Schlag auf die Trommel: Arm hebt sich, fällt und federt zurück; u von 0 bis 1 über einen Schlag */
const trommelt = (u) => (u < 0.2 ? -1 + u * 5 : Math.sin(((u - 0.2) / 0.8) * Math.PI) * 0.9);

/** Feste Mienen der Posen als bewegliches Gesicht */
const MIMIK = {
  lachen: { braue: 0.4, winkel: 0.9, auf: 0.42, zaehne: 0.8 },
  grinsen: { braue: 0.3, winkel: 1, auf: 0.16, zaehne: 0.9 },
  schreien: { braue: 0.5, auf: 0.6, zaehne: 0.6 },
  zwinkern: { winkel: 0.8 },
};
function gesicht(n, haltung, film) {
  const { t } = film;
  const grund = { ...MIMIK[haltung.mimik], ...haltung.gesicht };
  const spur = film.spur(n);
  const singt = haltung.mimik === 'singen' || haltung.instrument === 'mikro';
  if (film.redet(n)) grund.auf = 0;
  else if (film.kaut?.includes(n))
    Object.assign(grund, { auf: 0.05 + 0.2 * Math.abs(Math.sin(t * 5.2 + eigen(n) * 5)), rund: 0 });
  else if (singt && film.takt)
    Object.assign(grund, {
      auf: 0.18 + 0.45 * Math.abs(Math.sin((t * Math.PI) / film.takt / 2 + eigen(n) * 3)),
      rund: 0.4 + 0.4 * Math.sin(t * 2.1 + eigen(n) * 9),
    });
  else if (grund.auf > 0.3)
    grund.auf *= 0.8 + 0.25 * Math.sin(t * (4 + 2 * eigen(n)) + eigen(n) * 40);
  const g = gesichtBei(n, t, {
    spur,
    blick: 'blick_x' in grund || 'blick_y' in grund ? [0, 0] : undefined,
    grund,
  });
  return { mimik: undefined, gesicht: spur.length ? { ...g, auf: (g.auf ?? 0) * 1.15 } : g };
}

/** Haltung einer Figur im Film. seite: Profilansicht, publikum: steht im Saal und geht mit */
export function lebendig(n, haltung, lage, { seite, publikum, laune: eigene } = {}) {
  const film = eigene ? { ...lage, laune: eigene } : lage;
  if (!film.film || typeof haltung === 'function') return haltung;
  const { t, takt, laune } = film;
  const e = eigen(n);
  const ruhig = laune === 'starr';
  let p = { ...haltung };
  const arme = seite ? ['nah', 'fern'] : ['links', 'rechts'];
  if (p.spiel && takt) {
    // Greifhand rutscht je Takt, die andere schlägt Achtel
    const lagen = [0.4, 0.62, 0.28, 0.5];
    const i = Math.floor(t / (takt * 2) + e * 4);
    const u = weich((t / (takt * 2) + e * 4 - i) * 6);
    p.spiel = {
      griff: lagen[(i + 3) % 4] * (1 - u) + lagen[i % 4] * u,
      schlag: Math.cos((t / takt + e) * 2 * Math.PI),
    };
  } else if (p.instrument === 'stick' && takt) {
    arme.forEach((s, i) => {
      const schlag = trommelt((t / takt + i / 2) % 1);
      p[`oberarm_${s}`] += 7 * schlag;
      p[`unterarm_${s}`] += 15 * schlag;
    });
  } else if (p.instrument === 'stick' && film.hieb) {
    // Ein einziger Schlag: ausholen, fallen lassen, liegen lassen
    const u = weich(t / (film.hieb - 0.16)) * 1.4 - 2.6 * weich((t - film.hieb + 0.16) / 0.16);
    for (const s of arme) p[`unterarm_${s}`] += 16 * u;
  } else if (!p.spiel && !p.instrument) {
    if (!seite && klatscht(p)) {
      const auf = Math.abs(Math.sin(t * (6.2 + 2 * e) + e * 9));
      for (const s of arme) p[`unterarm_${s}`] += 17 * auf;
    } else {
      const stark = laune === 'jubel' && publikum ? 1.5 : ruhig ? 0.3 : 0.7;
      const neu = armeBewegen(
        t * (laune === 'jubel' ? 1.1 + 0.5 * e : 0.28 + 0.1 * e) + e,
        p,
        arme,
      );
      for (const k of arme.flatMap((s) => [`oberarm_${s}`, `unterarm_${s}`]))
        if (k in p) p[k] += (neu[k] - p[k]) * stark;
    }
  }
  if (p.y < -20) p.y *= Math.abs(Math.sin(Math.PI * (t / (takt * 2 || 0.62) + e)));
  else if (takt && !ruhig)
    p = (seite ? nicken : nickenFrontal)((t / takt + (publikum ? e * 0.24 : 0)) % 1, p);
  else if (laune === 'jubel' && publikum) {
    const huepft = Math.abs(Math.sin(t * (4.6 + 2.4 * e) + e * 9));
    p.y = (p.y ?? 0) - 16 * huepft * (e > 0.35 ? 1 : 0.3);
  }
  const spur = film.spur(n);
  p.kopf =
    (p.kopf ?? 0) +
    (ruhig ? 0.3 : 1.3) * Math.sin(t * (1 + 0.5 * e) + e * 20) +
    1.3 * kopfBeimSprechen(n, t, spur);
  return { ...p, ...gesicht(n, haltung, film) };
}

const LAUT = {
  muff: { a: 'laut_a', e: 'laut_e', o: 'laut_o', i: 'mund_i', u: 'mund_u', zu: 'mund_zu' },
  'breider-muff': {
    ...{ a: 'mund_a', e: 'mund_e', o: 'mund_o', i: 'mund_e', u: 'mund_u', zu: 'mund_zu' },
  },
};
const mundbild = (wer, spur, t) => {
  const { auf = 0, rund = 0 } = mundBei(spur, t);
  if (auf < 0.1) return LAUT[wer].zu;
  if (rund > 0.45) return auf > 0.32 ? LAUT[wer].o : LAUT[wer].u;
  return auf > 0.5 ? LAUT[wer].a : auf > 0.26 ? LAUT[wer].e : LAUT[wer].i;
};

/** Mundbild von vorn je Mundform; die halben Ansichten schneidet papierdateien.mjs dazu */
const PAPIER = {
  muff: { weit: 'laut_a', breit: 'mund_i', rund: 'mund_u', klein: 'mund_n' },
  'breider-muff': { weit: 'mund_a', breit: 'mund_e', rund: 'mund_o', klein: 'mund_u' },
};
/** Im Scherenschnitt behält der Muff seine Bewegung, nur der Mund wird ausgetauscht. */
function PapierMuff({ film, bild, figur, quetsch, ...ort }) {
  const { uhr, gespraech, wut, papier } = film;
  const spricht = gespraech.some(
    ([wer, , von, bis]) => wer === WER[figur] && uhr >= von && uhr < bis,
  );
  const klein = figur === 'muff';
  let name = bild;
  if (spricht) {
    const blick = bild.match(/_(vorn|halb_\w+|seite_\w+)$/)?.[1];
    const form = muffmund(WER[figur], { t: uhr, saetze: gespraech });
    if (blick === 'vorn') name = form ? PAPIER[figur][form] : 'mund_zu';
    else name = `meckert-${form ?? 'zu'}_${blick}`;
  }
  const atem = klein ? 0.018 * Math.sin(uhr * 3.1) : 0.028 * Math.sin(uhr * 1.7);
  return (
    <Wurf zoom={papier.zoom}>
      <MuffBild
        {...ort}
        x={ort.x + (wut && klein && spricht ? 2.5 * Math.sin(uhr * 46) : 0)}
        figur={figur}
        bild={name}
        quetsch={quetsch * (1 + atem + (spricht ? 0.03 : 0))}
      />
    </Wurf>
  );
}

/** Ein Muff, der atmet und beim Sprechen den Mund bewegt; im Storyboard steht er wie gezeichnet. */
export function Muff({ bild, figur = 'muff', quetsch = 1, ...ort }) {
  const film = useFilm();
  if (!film.film) return <MuffBild {...{ bild, figur, quetsch, ...ort }} />;
  if (film.papier) return <PapierMuff {...{ film, bild, figur, quetsch, ...ort }} />;
  const { t } = film;
  const spur = film.spur(figur);
  // Zwischen zwei Silben bleibt er zugewandt, nach dem Satz fällt er in seine Haltung zurück
  const spricht = film.saetze.some(
    ([, wer, , von, bis]) => wer === WER[figur] && t > von - 0.08 && t < bis + 0.1,
  );
  const klein = figur === 'muff';
  const atem = klein ? 0.018 * Math.sin(t * 3.1) : 0.028 * Math.sin(t * 1.7);
  const druck = spricht ? (klein ? 0.05 : 0.025) * (mundBei(spur, t).auf ?? 0) : 0;
  return (
    <MuffBild
      {...ort}
      x={ort.x + (film.wut && klein && spricht ? 2.5 * Math.sin(t * 46) : 0)}
      figur={figur}
      bild={spricht ? mundbild(figur, spur, t) : bild}
      quetsch={quetsch * (1 + atem + druck)}
    />
  );
}
