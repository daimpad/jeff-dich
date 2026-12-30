import { createContext, useContext } from 'react';
import {
  gesichtBei,
  kopfBeimSprechen,
  lautspur,
  mundBei,
} from '../../../shared/brand/figuren/rigs/mimik.js';
import { poseFuer } from '../../../shared/brand/figuren/rigs/steuerung.js';
import { poseFuerFrontal } from '../../../shared/brand/figuren/rigs/steuerung-frontal.js';
import { useSekunde } from '../format.js';

/*
 * Ein Bild, zwei Fassungen: Im Storyboard steht es still, im Film läuft dieselbe Zeichnung.
 * Der Film legt { nummer, dauer, saetze: [{ wer, text, von, bis }] } um das Bild, im Storyboard fehlt das.
 */
export const Spiel = createContext(null);

const klemme = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** Von a nach b zwischen den Sekunden von und bis, weich angefahren und gebremst */
export const zug = (t, von, bis, a = 0, b = 1) => {
  const u = klemme((t - von) / (bis - von));
  return a + (b - a) * u * u * (3 - 2 * u);
};
/** Fall mit wachsender Geschwindigkeit: 0 oben, 1 unten, danach kleines Nachfedern */
export const fall = (t, ab, dauer = 0.35) => {
  if (t <= ab) return 0;
  const u = (t - ab) / dauer;
  return u < 1 ? u * u : 1 - Math.abs(Math.sin((u - 1) * 5)) * 0.09 * Math.exp(-(u - 1) * 3);
};

const STILL = { film: false, t: 0, dauer: 1, u: 0, nummer: 0, ab: () => 0, bis: () => 0 };
/** film: läuft das Bild?, t: Sekunde ab dem Schnitt, u: Anteil, ab(i)/bis(i): Anfang und Ende des Satzes i */
export function useSpiel() {
  const spiel = useContext(Spiel);
  const t = useSekunde();
  if (!spiel) return STILL;
  const { dauer, saetze } = spiel;
  return {
    ...spiel,
    film: true,
    t,
    u: klemme(t / dauer),
    ab: (i) => saetze[i]?.von ?? 0,
    bis: (i) => saetze[i]?.bis ?? 0,
  };
}
/** Wert, der im Storyboard feststeht und im Film aus der Zeit kommt */
export const useWert = (bild, film) => {
  const s = useSpiel();
  return s.film ? film(s.t, s) : bild;
};

const zahl = (n) => [...n].reduce((s, z) => (s * 31 + z.charCodeAt(0)) % 997, 7) / 100;
const spurVon = (s, wer) =>
  s.saetze
    .filter((a) => a.wer === wer || (a.wer === 'alle' && wer !== 'muff' && wer !== 'breider-muff'))
    .flatMap((a) => lautspur(a.text, a.von + s.nummer * 7.3, a.bis + s.nummer * 7.3));

const MUNDWERTE = ['auf', 'ober', 'rund', 'breit', 'zaehne', 'zunge'];
/**
 * Haltung lebendig: Atem, Lidschlag, kleine Blicksprünge, Lippen nach dem Satz, Hände, die beim Sprechen mitgehen.
 * Arme vor dem Bauch halten meist etwas, das eigens gezeichnet ist; sie bleiben deshalb ruhig.
 */
export function belebe(n, haltung, blick, s, eigen = 0) {
  if (!s.film || typeof haltung === 'function') return haltung;
  const seite = blick === 'links' || blick === 'rechts';
  const pose =
    typeof haltung === 'string'
      ? (seite ? poseFuer : poseFuerFrontal)(n, haltung)
      : (haltung ?? {});
  const h = zahl(n) + eigen;
  const { t } = s;
  const zeit = t + s.nummer * 7.3;
  const spur = spurVon(s, n);
  const spricht = spur.length && zeit > spur[0].von - 0.1 && zeit < spur.at(-1).bis + 0.15;
  const p = { ...pose };
  p.kopf = (p.kopf ?? 0) + 1.1 * Math.sin(zeit * 1.35 + h) + 1.5 * kopfBeimSprechen(n, zeit, spur);
  if (blick === 'hinten') return p;
  const mund = spricht ? mundBei(spur, zeit).auf : 0;
  for (const ort of ['links', 'rechts', 'nah', 'fern']) {
    const [ober, unter] = [`oberarm_${ort}`, `unterarm_${ort}`];
    if (p[ober] === undefined || p[unter] === undefined) continue;
    if (p[unter] < -50 && p[unter] > -100) continue;
    if (p.ruhig) continue;
    p[ober] += 0.9 * Math.sin(zeit * 1.7 + h);
    if (spricht) p[unter] += 5 * Math.sin(zeit * 4.6 + h) + 3 * Math.sin(zeit * 7.7);
    else p[unter] += 1.2 * Math.sin(zeit * 1.9 + h);
  }
  const grund = { ...pose.gesicht };
  if (s.saetze.some((a) => a.wer === n || a.wer === 'alle')) {
    for (const k of MUNDWERTE) delete grund[k];
    // Ein breites Lachen im Standbild würde die Laute verdecken
    if (spricht) grund.winkel = (grund.winkel ?? 0) * 0.6;
  }
  const sprung = Math.floor(zeit * 0.55 + h);
  const kleiner = (k) => 0.16 * Math.sin(sprung * k + h);
  p.gesicht = gesichtBei(n, zeit, { spur, grund, blick: [kleiner(2.4), 0.6 * kleiner(3.7)] });
  p.gesicht.blick_x = klemme(p.gesicht.blick_x, -1, 1);
  p.gesicht.blick_y = klemme(p.gesicht.blick_y, -1, 1);
  if (spricht) p.gesicht.zaehne = Math.min(p.gesicht.zaehne ?? 0, 0.3 + 0.5 * (mund ?? 0));
  return p;
}

const LIPPEN = {
  muff: {
    vorn: { zu: 'mund_zu', a: 'meckert_vorn', e: 'mund_i', o: 'mund_u' },
    ruf: { zu: 'laut_e', a: 'laut_a', e: 'laut_e', o: 'laut_o' },
    halb: { zu: 'beleidigt', a: 'meckert', e: 'meckert', o: 'und_ich' },
  },
  'breider-muff': {
    vorn: { zu: 'mund_m', a: 'mund_a', e: 'mund_e', o: 'mund_o' },
    halb: { zu: 'gelangweilt', a: 'meckert', e: 'meckert', o: 'meckert' },
  },
};
/** Bild, Stauchung und Neigung eines Muffs: Er atmet und bewegt beim Sprechen den Mund */
export function muffspiel(figur, bild, s) {
  if (!s.film || !bild) return { bild };
  const breit = figur === 'breider-muff';
  const { t } = s;
  const atem = 1 + (breit ? 0.022 : 0.016) * Math.sin(t * (breit ? 1.9 : 3.1) + s.nummer);
  if (bild === 'hinten') return { bild, quetsch: atem };
  const satz = s.saetze.find((a) => a.wer === figur && t >= a.von && t < a.bis);
  const redet = s.saetze.some((a) => a.wer === figur);
  const [, seite] = bild.match(/_(halb_links|halb_rechts|seite_links|seite_rechts)$/) ?? [];
  if (!satz) {
    // Wer im Bild noch zu Wort kommt, hat den Mund bis dahin zu
    const zu = redet && /^(meckert|laut)/.test(bild);
    const still = seite ? `beleidigt_${seite}` : 'beleidigt_vorn';
    return { bild: zu ? still : bild, quetsch: atem };
  }
  // Die Mundbilder wechseln zwölfmal in der Sekunde, wie von Hand gezeichnet
  const takt = Math.floor(t * 12) / 12 + s.nummer * 7.3;
  const g = mundBei(spurVon(s, figur), takt);
  const laut = (g.auf ?? 0) < 0.13 ? 'zu' : (g.rund ?? 0) > 0.35 ? 'o' : g.auf > 0.38 ? 'a' : 'e';
  const lippen = LIPPEN[figur];
  const name = seite
    ? `${lippen.halb[laut]}_${seite}`
    : (satz.text.includes('!') && lippen.ruf ? lippen.ruf : lippen.vorn)[laut];
  return {
    bild: name,
    quetsch: atem * (1 + 0.05 * (g.auf ?? 0)),
    dreh: breit ? 0 : 0.9 * Math.sin(t * 9),
  };
}
