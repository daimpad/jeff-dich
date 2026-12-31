import { random } from 'remotion';
import { gesichtBei } from '../../shared/brand/figuren/rigs/mimik.js';
import { poseFuerFrontal } from '../../shared/brand/figuren/rigs/steuerung-frontal.js';

/*
 * Bewegung des Publikums in allen Clips (REGELN.md, Abschnitt 5): Niemand hüpft. Die einen winken mit beiden Armen,
 * andere mit einem, manche gar nicht, jeder mit eigenem Tempo und eigener Kraft. Alle Gesichter leben.
 */
/** Anteil am Publikum, der Reihe nach: beide Arme, nur rechts, nur links; der Rest winkt nicht */
const ARTEN = [
  [0.26, ['links', 'rechts']],
  [0.48, ['rechts']],
  [0.7, ['links']],
  [1, []],
];
const LUST = [
  { braue: 0.4, winkel: 0.9, auf: 0.5, zaehne: 0.8 },
  { braue: 0.7, winkel: 0.5, auf: 0.9, zaehne: 0.5, lid: -0.1 },
  { braue: 0.2, winkel: 0.9, unterlid: 0.5, lid: 0.25 },
  { braue: 0.6, winkel: 0.8, auf: 0.7, zaehne: 0.8, lid: 0.8 },
  { braue: 1, auf: 0.35, rund: 0.7, lid: -0.28 },
  { braue_links: 0.9, winkel: 0.7, auf: 0.15, zaehne: 0.6 },
  { braue: 0.3, winkel: 0.4, auf: 0.55, rund: 0.6 },
];
const WARTET = [
  { braue: 0.3, winkel: 0.3 },
  { braue: 0.5, lid: -0.12, winkel: 0.6 },
  { lid: 0.3, winkel: 0.1 },
  { braue_rechts: 0.8, winkel: 0.4 },
  { braue: 0.6, auf: 0.2, rund: 0.5 },
];
/** Hin und her, an den Enden kurz gehalten, damit das Winken nicht weich schaukelt */
const wedelt = (u) => Math.tanh(2.4 * Math.sin(u * 2 * Math.PI));

/**
 * Haltung einer Person im Publikum zur Sekunde t, von vorn oder von hinten.
 * keim: Name des Platzes, davon hängt ab, wer wie winkt. ruhig: Alle warten noch, niemand winkt.
 * gesicht: Miene der Szene; sie kommt am häufigsten vor, dazwischen wechseln die Gesichter.
 */
export function winkt(name, keim, t, { ansicht = 'hinten', ruhig, gesicht } = {}) {
  const z = (was) => random(`publikum-${keim}-${was}`);
  const arme = ruhig ? [] : ARTEN.find(([bis]) => z('art') < bis)[1];
  const pose = { ...poseFuerFrontal(name, z('stand') < 0.4 ? 'breit' : 'stehen') };
  delete pose.mimik;
  const kraft = 0.25 + 0.75 * z('kraft');
  for (const seite of arme) {
    const s = (was) => z(`${was}-${seite}`);
    const dauer = 1.15 - 0.6 * kraft + 0.25 * s('tempo');
    const w = wedelt(t / dauer + s('phase'));
    // Zwischendurch wird der Arm müde und sinkt ein Stück
    const muede = Math.max(0, Math.tanh(4 * Math.sin(t / (0.7 + s('pause')) + 6 * s('takt')) - 2));
    pose[`oberarm_${seite}`] = 88 + 44 * s('hoch') + 9 * kraft * w - 34 * muede;
    pose[`unterarm_${seite}`] = 38 + 14 * s('knick') + 30 * kraft * w;
    pose[`hand_${seite}`] = 16 * kraft * wedelt(t / dauer + s('phase') - 0.12);
  }
  const takt = 0.9 + 1.3 * z('takt');
  const k = Math.floor(t / takt + z('versatz'));
  pose.kopf = 12 * (random(`publikum-${keim}-kopf-${k}`) - 0.5);
  // Von hinten sieht man kein Gesicht
  if (ansicht === 'hinten') return pose;
  const r = random(`publikum-${keim}-miene-${k}`);
  const mienen = ruhig ? WARTET : LUST;
  const grund = gesicht && r < 0.4 ? gesicht : mienen[Math.floor(((r * 7.3) % 1) * mienen.length)];
  pose.gesicht = gesichtBei(name, t + 9 * z('blick'), { grund });
  return pose;
}
