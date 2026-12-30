import { random } from 'remotion';
import { gesichtBei, kopfBeimSprechen } from '../../../shared/brand/figuren/rigs/mimik.js';
import {
  POSEN,
  armeBewegen,
  gehen,
  poseFuer,
} from '../../../shared/brand/figuren/rigs/steuerung.js';
import {
  armeBewegenFrontal,
  gehenFrontal,
  nickenFrontal,
  poseFuerFrontal,
} from '../../../shared/brand/figuren/rigs/steuerung-frontal.js';
import { Muff as StillerMuff } from '../Muff.jsx';
import { klemme, stufe } from '../danke-fuers-holz/helfer.jsx';
import { F as StilleFigur } from '../musikwettbewerb/bilder.jsx';
import { useLage } from '../weltstadt/lage.jsx';

/*
 * Bewegung der Geschichte. Im Storyboard (kein MitLage um das Bild) steht alles wie gezeichnet, im Film kommt jede
 * Bewegung aus der Zeit der Einstellung.
 */

/** Wer spricht mit wessen Mund: Figur im Bild -> Name in zeiten.js */
const SPRICHT = {
  baerenfigur: 'Bärenohren',
  punkfan: 'Superfan',
  wuschelfigur: 'Wuschelfigur',
  gitarrist: 'Gitarrist',
  bassistin: 'Bassistin',
  schlagzeuger: 'Schlagzeuger',
  saengerin: 'Sängerin',
  buergermeister: 'Bürgermeister',
  sparkassenleitung: 'Sparkassenleitung',
  baeuerin: 'Bäuerin',
  bauer: 'Bauer',
  'kind-2': 'Crew-Kind',
  'buerger-4': 'Schwabe bei Klomann',
  altenpfleger: 'Berliner',
  handwerkerin: 'Bayerin',
  kommissar: 'Postbote',
};
const phase = (n) => random(`lit-phase-${n}`) * 6;
const verschoben = (laute, um) => laute.map((l) => ({ ...l, von: l.von + um, bis: l.bis + um }));

/**
 * Zeit der Einstellung mit zwei Hilfen: zug(a, b, von, bis, still) läuft weich von a nach b und steht im Storyboard
 * auf still; ab(sekunde) ist im Storyboard immer wahr.
 */
export function useSpiel() {
  const lage = useLage();
  return {
    ...lage,
    zug: (a, b, von, bis, still = b) => (lage.film ? a + (b - a) * stufe(lage.t, von, bis) : still),
    ab: (sekunde) => !lage.film || lage.t >= sekunde,
    bis: (sekunde) => lage.film && lage.t < sekunde,
  };
}

/** Laufzyklus zur Pose „rennen“, t von 0 bis 1 */
const rennen = (t) => {
  const p = t * 2 * Math.PI;
  const bein = (q) => ({
    huefte: 14 + 44 * Math.sin(q),
    knie: 26 + 52 * Math.max(0, Math.cos(q)),
    fuss: 12 * Math.sin(q),
  });
  const [nah, fern] = [bein(p), bein(p + Math.PI)];
  return {
    ...POSEN.rennen,
    kopf: 5 + 2 * Math.cos(2 * p),
    oberarm_nah: 4 - 48 * Math.sin(p),
    oberarm_fern: 4 + 48 * Math.sin(p),
    oberschenkel_nah: nah.huefte,
    unterschenkel_nah: nah.knie,
    fuss_nah: nah.fuss,
    oberschenkel_fern: fern.huefte,
    unterschenkel_fern: fern.knie,
    fuss_fern: fern.fuss,
    y: -16 - 14 * Math.cos(2 * p),
  };
};
/** Beine im Schritt unter einer festen Haltung der Arme */
const BEINE = /schenkel|fuss|^y$/;
const nurBeine = (pose) =>
  Object.fromEntries(Object.entries(pose).filter(([name]) => BEINE.test(name)));

/** Haltung zur Zeit t: Gang, Arme, Kopf, Gesicht und Mund */
function haltungFuer({ t, spur }, n, blick, pose, { geht, wer, arme }) {
  const seitlich = blick === 'links' || blick === 'rechts';
  const eigen = phase(n);
  const laute = wer ? spur(wer) : [];
  let h =
    typeof pose === 'string' ? (seitlich ? poseFuer : poseFuerFrontal)(n, pose) : (pose ?? {});
  if (seitlich && (pose === 'rennen' || pose === 'sprung')) h = rennen(t / 0.62 + eigen);
  else if (seitlich && geht) h = { ...h, ...nurBeine(gehen(t / 1.15 + eigen)) };
  else if (pose === 'schritt' && seitlich) h = gehen(t / 1.2 + eigen);
  else if (geht) h = { ...gehenFrontal(t / 1.1 + eigen), ...h };
  else if (arme) {
    // Ruhig stehen, beim Sprechen gehen die Hände mit
    const rede = laute.length ? klemme(kopfAnteil(laute, t)) : 0;
    h = (seitlich ? armeBewegen : armeBewegenFrontal)(t / (rede ? 1.5 : 2.6) + eigen, h);
  }
  const kopf = (h.kopf ?? 0) + 1.1 * Math.sin(t * 1.3 + eigen) + kopfBeimSprechen(n, t, laute);
  if (blick === 'hinten') return { ...h, kopf };
  const grund = { ...h.gesicht, ...(laute.length && { auf: 0 }) };
  return {
    ...h,
    kopf,
    gesicht: gesichtBei(n, t + eigen, { grund, spur: verschoben(laute, eigen) }),
  };
}
const kopfAnteil = (laute, t) =>
  Math.min((t - laute[0].von) / 0.3, (laute.at(-1).bis + 0.3 - t) / 0.3);

/**
 * Figur wie im „Musikwettbewerb“, im Film lebendig. lauf: Tempo in Einheiten je Sekunde, in der Mitte der Einstellung steht sie
 * wie im Storyboard; ohne Angabe laufen Rennende und Gehende in Blickrichtung. geht: Beine im Schritt, die Arme bleiben. arme: false hält sie still.
 */
export function F({
  n,
  x,
  blick = 'vorn',
  basis = 330,
  pose,
  lauf,
  geht,
  arme = true,
  wer = SPRICHT[n],
  ...mehr
}) {
  const lage = useLage();
  if (!lage.film) return <StilleFigur {...{ n, x, blick, basis, pose }} {...mehr} />;
  const vor = { links: -1, rechts: 1 }[blick] ?? 0;
  const tempo =
    lauf ??
    ({ rennen: 1.15, sprung: 1.15, schritt: 0.42 }[typeof pose === 'string' ? pose : ''] ?? 0) *
      basis *
      vor;
  return (
    <StilleFigur
      {...{ n, blick, basis }}
      x={x + tempo * lage.m}
      pose={haltungFuer(lage, n, blick, pose, { geht, wer, arme })}
      {...mehr}
    />
  );
}

/** Gedränge: [Figur, x, y, Pose, Blick]. Wer jubelt, hüpft im Takt; ruhig: Alle warten. */
export function Leute({
  liste,
  basis = 330,
  bezug = 830,
  tiefe = 0.7,
  blick = 'hinten',
  licht,
  ruhig,
}) {
  const { film, t } = useLage();
  return [...liste]
    .sort((a, b) => a[2] - b[2])
    .map(([n, x, y, pose, wohin = blick], i) => {
      const seite = wohin === 'links' || wohin === 'rechts';
      const huepft = film && !ruhig && !seite;
      return (
        <F
          key={`${n}-${x}`}
          n={n}
          x={x}
          y={y - (huepft ? 9 * Math.abs(Math.sin((t / 0.5 + (i % 5) * 0.11) * Math.PI)) : 0)}
          blick={wohin}
          licht={licht}
          basis={basis * (1 + ((y - bezug) / bezug) * tiefe * 2)}
          pose={seite || typeof pose === 'string' ? pose : nickenFrontal((i % 3) / 3, pose)}
        />
      );
    });
}

const MUND = {
  muff: ['laut_a', 'mund_zu', 'laut_e', 'mund_i', 'laut_o', 'mund_u'],
  'breider-muff': ['mund_a', 'mund_zu', 'mund_e', 'mund_m', 'mund_o', 'mund_zu'],
};
const NAME = { muff: 'De biese Muff', 'breider-muff': 'De breide Muff' };
/** Muff: atmet, öffnet zum Sprechen den Mund und schließt ihn sonst. zittert: Ausschlag in Einheiten */
export function Muff({ bild, figur = 'muff', quetsch = 1, x, y, zittert = 0, ...ort }) {
  const { film, t, laut, saetze } = useLage();
  if (!film) return <StillerMuff {...{ bild, figur, quetsch, x, y }} {...ort} />;
  const wer = NAME[figur];
  const auf = laut(wer) ?? 0;
  const wohin = bild.match(/(vorn|(halb|seite)_(links|rechts))$/)?.[0];
  const redet = saetze.some(([, w]) => w === wer);
  let zeigt;
  if (auf > 0.28 && bild.endsWith('ertappt_vorn'))
    zeigt = `tag/${['laut_e', 'laut_a'][Math.floor(t * 8) % 2]}`;
  else if (auf > 0.28)
    zeigt = wohin ? `tag/meckert_${wohin}` : `tag/${MUND[figur][Math.floor(t * 8) % 6]}`;
  else {
    zeigt = bild.replace('meckert', 'beleidigt');
    if (redet) zeigt = zeigt.replace(/laut_a|mund_a/, 'mund_zu').replace('gaehnt', 'gelangweilt');
  }
  const atem = 1 + 0.012 * Math.sin(t * 2.2 + figur.length) + 0.05 * auf;
  return (
    <StillerMuff
      bild={zeigt}
      figur={figur}
      quetsch={quetsch * atem}
      x={x + zittert * Math.sin(t * 71)}
      y={y}
      {...ort}
    />
  );
}
