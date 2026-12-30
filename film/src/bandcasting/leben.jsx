import { createContext, useContext } from 'react';
import { random } from 'remotion';
import { gesichtBei, kopfBeimSprechen } from '../../../shared/brand/figuren/rigs/mimik.js';
import { useLage } from '../weltstadt/lage.jsx';
import { REGIE } from './regie.js';

/*
 * Bewegung im Film „Bandcasting“. Im Storyboard steht alles still. Im Film leben alle Figuren von selbst (Lidschlag,
 * Blick, Atem, Lippen); was in einer Einstellung sonst geschieht, steht in regie.js.
 */

export const Nummer = createContext(null);
const LEER = {};
/** Was mit dem Teil in dieser Einstellung geschieht: Werte zur Zeit t oder ein leeres Objekt */
export const useRegie = (name) => {
  const lage = useLage();
  const nummer = useContext(Nummer);
  if (!lage.film) return LEER;
  return REGIE[nummer]?.[name]?.(lage.t, lage) ?? LEER;
};
/** Ort eines Teils mit den Verschiebungen der Regie */
export const mitWeg = ({ x = 0, y = 0, dreh = 0, mass = 1 }, r) => ({
  x: x + (r.x ?? 0),
  y: y + (r.y ?? 0),
  dreh: dreh + (r.dreh ?? 0),
  mass: mass * (r.mass ?? 1),
});

const SPRICHT = {
  kommissar: 'Postbote',
  gitarrist: 'Gitarrist',
  bassistin: 'Bassistin',
  schlagzeuger: 'Schlagzeuger',
  pinkfigur: 'pinkfigur',
  saengerin: 'Sängerin',
  lehrer: 'Lehrer',
  'crew-3': 'Crew-Kid',
  handwerkerin: 'Handwerkerin',
  sickelzahn: 'Sickelzahn',
  pfauenfigur: 'Pfauenmensch',
  spiegelfigur: 'Die Schöne',
  buergermeister: 'Bürgermeister',
  altenpfleger: 'Altenpfleger',
  baeuerin: 'Bäuerin',
  oma: 'Oma',
  brillenfigur: 'Schlagzeuger der Band',
};
export const phase = (n) => random(`phase-${n}`) * 6;
const weich = (v) => {
  const u = Math.min(1, Math.max(0, v));
  return u * u * (3 - 2 * u);
};
const klemme = (v, a, b) => Math.min(b, Math.max(a, v));

/**
 * Haltung zur Zeit t. r: Werte der Regie: pose und gesicht werden darübergelegt, arme (0 bis 1) hebt die Geste,
 * nickt (0 bis 1) senkt den Kopf, wippt verschiebt den Körper nach unten.
 */
export const lebe = (lage, n, blick, pose, r = LEER, wer = SPRICHT[n]) => {
  const { film, t, spur } = lage;
  if (!film) return pose;
  const seite = blick === 'links' || blick === 'rechts';
  const laute = wer ? spur(wer) : [];
  const p = phase(n);
  const h = { ...pose, ...r.pose };
  const redet = laute.length
    ? weich((t - laute[0].von + 0.15) / 0.3) * weich((laute.at(-1).bis + 0.2 - t) / 0.3)
    : 0;
  // Die Geste kommt mit dem ersten Wort, danach begleiten die Hände das Sprechen
  const hub = r.arme ?? (laute.length ? 0.86 + 0.14 * weich((t - laute[0].von + 0.2) / 0.4) : 1);
  for (const s of seite ? ['nah', 'fern'] : ['links', 'rechts']) {
    const [o, u] = [`oberarm_${s}`, `unterarm_${s}`];
    if (h[o] == null && h[u] == null) continue;
    const frei = (h[u] ?? 0) >= 0;
    const w = s === 'links' || s === 'nah' ? 0 : 1.7;
    const mit = frei ? hub : 1;
    const eigen = frei && (h[u] ?? 0) + (h[o] ?? 0) > 60 ? 1 : 0.3;
    h[o] =
      (h[o] ?? 0) * mit +
      Math.sin(t * 1.6 + p + w) * 1.1 +
      redet * eigen * 3.5 * Math.sin(t * 4.1 + p + w);
    h[u] =
      (h[u] ?? 0) * mit +
      Math.sin(t * 1.6 + p + w + 0.5) * 1.4 +
      redet * eigen * 7 * Math.sin(t * 4.7 + p + w + 0.8);
  }
  h.oberkoerper = (h.oberkoerper ?? 0) + 0.5 * Math.sin(t * 1.5 + p);
  h.kopf =
    (h.kopf ?? 0) +
    1.1 * Math.sin(t * 1.3 + p) +
    kopfBeimSprechen(n, t, laute) +
    (seite ? 7 : 0) * (r.nickt ?? 0);
  if (!seite) {
    h.kopf = klemme(h.kopf, -18, 18);
    h.kopf_y = (h.kopf_y ?? 0) + 13 * (r.nickt ?? 0) + 2 * redet * Math.max(0, Math.sin(t * 6 + p));
  }
  if (r.wippt) h.y = (h.y ?? 0) + r.wippt;
  if (blick !== 'hinten') {
    const grund = { ...h.gesicht, ...r.gesicht };
    if (laute.length) Object.assign(grund, { auf: 0, zaehne: 0, rund: 0 });
    h.gesicht = gesichtBei(n, t + p, {
      grund,
      spur: laute.map((l) => ({ ...l, von: l.von + p, bis: l.bis + p })),
    });
  }
  return h;
};
/** Muff im Film: atmet, öffnet zum Sprechen den Mund und schließt ihn sonst */
export const muffLebt = (lage, figur, bild, r) => {
  const { film, t, laut } = lage;
  if (!film) return { bild, quetsch: 1, dreh: 0 };
  const breit = figur === 'breider-muff';
  const auf = laut(breit ? 'De breide Muff' : 'De biese Muff') ?? 0;
  const seite = bild.match(/halb_(links|rechts)$/)?.[0];
  let zeigt = r.bild ?? bild;
  if (auf > 0.28) {
    if (seite) zeigt = `meckert_${seite}`;
    else if (breit) zeigt = auf > 0.6 ? 'mund_a' : auf > 0.42 ? 'mund_o' : 'mund_e';
    else zeigt = 'meckert_vorn';
  } else if (!r.bild) zeigt = zeigt.replace('meckert', 'beleidigt');
  return {
    bild: zeigt,
    quetsch: (1 + 0.014 * Math.sin(t * (breit ? 1.9 : 3.1)) + 0.06 * auf) * (r.quetsch ?? 1),
    dreh: breit ? 0 : auf * 1.6 * Math.sin(t * 11),
  };
};

/* ---------- Kamera ---------- */

const segment = ([x, y, h], [x2, y2, h2], von, bis) => [
  { sek: von, x, y, hoehe: h },
  { sek: bis - 0.001, x: x2, y: y2, hoehe: h2, gleichmaessig: true },
];
/**
 * Fahrt aus dem Ausschnitt des Storyboards. Ohne Angabe rückt die Kamera leicht heran oder ab, im Wechsel.
 * regie: { von, bis, ab, an } als Ausschnitte mit Zeiten oder { schnitte: [[Sekunde, Ausschnitt], …] }.
 */
export const fahrt = (bild, regie, dauer, nummer) => {
  const drift = (b, i) => {
    const [x, y, h] = b;
    const f = (i + nummer) % 3;
    if (f === 0) return [b, [x, y - h * 0.008, h * 0.94]];
    if (f === 1) return [[x, y, h * 0.945], b];
    return [
      [x - h * 0.02, y, h * 0.96],
      [x + h * 0.02, y, h * 0.94],
    ];
  };
  if (regie?.wege) return regie.wege;
  if (regie?.schnitte) {
    const s = [[0, bild], ...regie.schnitte];
    return s.flatMap(([ab, b], i) =>
      segment(...drift(b, i), i ? ab + 0.0005 : 0, s[i + 1]?.[0] ?? dauer),
    );
  }
  return segment(...drift(bild, 0), 0, dauer);
};
