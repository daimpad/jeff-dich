import { random } from 'remotion';
import { gesichtBei, kopfBeimSprechen } from '../../../shared/brand/figuren/rigs/mimik.js';
import { gehen } from '../../../shared/brand/figuren/rigs/steuerung.js';
import { klemme, stufe } from '../danke-fuers-holz/helfer.jsx';
import { Muff } from '../Muff.jsx';
import { useLage } from '../weltstadt/lage.jsx';

/* Bewegung der Geschichte „Gerd“. Im Storyboard (film: false) bleibt alles, wie es gezeichnet ist. */

const phase = (n) => random(`gerd-phase-${n}`) * 6;
const verschoben = (laute, um) => laute.map((l) => ({ ...l, von: l.von + um, bis: l.bis + um }));
const ARM = /^(ober|unter)arm_/;

/** Sekunden seit dem letzten Zeitpunkt der Liste und dessen Nummer */
export const seitLetztem = (zeiten = [], t) => {
  const i = zeiten.findLastIndex((z) => z <= t);
  return i < 0 ? { i, seit: Infinity } : { i, seit: t - zeiten[i] };
};

/** Greifhand wandert von Ton zu Ton, die Schlaghand schlägt an und federt zurück */
const gezupft = ({ t, toene }, spiel) => {
  const { i, seit } = seitLetztem(toene, t);
  if (i < 0) return spiel;
  const lage = (k) => klemme((spiel.griff ?? 0.4) + (random(`griff-${k}`) - 0.5) * 0.6, 0.05, 1);
  const griff = lage(i - 1) + (lage(i) - lage(i - 1)) * stufe(seit, 0, 0.09);
  const schlag = (i % 2 ? -1 : 1) * 0.9 * Math.exp(-seit / 0.14);
  return { ...spiel, griff, schlag: klemme(0.1 + schlag, -1, 1) };
};

/** Atmet, blinzelt, schaut umher, bewegt die Lippen zum eigenen Satz und unterstreicht ihn mit den Armen */
export const lebendig = (lage, n, blick, pose = {}) => {
  const { film, t, spur, eifer = 0, toene } = lage;
  if (!film || eifer < 0) return pose;
  const w = phase(n);
  const laute = spur(n);
  const redet = laute.length
    ? stufe(t, laute[0].von - 0.2, laute[0].von) -
      stufe(t, laute.at(-1).bis, laute.at(-1).bis + 0.4)
    : 0;
  const haltung = { ...pose };
  Object.keys(pose).forEach((k, i) => {
    if (!ARM.test(k) || typeof pose[k] !== 'number') return;
    haltung[k] +=
      1.2 * Math.sin(t * 1.1 + w + i) +
      3.5 * redet * Math.sin(t * 4.3 + w + i * 1.7) +
      9 * eifer * Math.sin(t * 6.1 + w * 3 + i * 0.6);
  });
  if (pose.spiel) haltung.spiel = gezupft(lage, pose.spiel);
  const { seit } = seitLetztem(pose.spiel || n === 'schlagzeuger' ? toene : [], t);
  haltung.kopf =
    (pose.kopf ?? 0) +
    1.1 * Math.sin(t * 1.3 + w) +
    3 * eifer * Math.sin(t * 5.3 + w) +
    3.5 * Math.exp(-seit / 0.12) +
    kopfBeimSprechen(n, t, laute);
  if (blick === 'hinten') return haltung;
  const grund = { ...pose.gesicht };
  if (laute.length) Object.assign(grund, { auf: 0, rund: 0 });
  // Offene Münder ohne Satz: Im Durcheinander reden alle, sonst bleiben sie zu
  else if (eifer > 0.3 && grund.auf) grund.auf *= 0.6 + 0.4 * Math.sin(t * 8 + w * 5);
  else if (grund.auf && !grund.rund && !grund.zaehne) grund.auf *= 0.15;
  haltung.gesicht = gesichtBei(n, t + w, { grund, spur: verschoben(laute, w) });
  return haltung;
};

/** Versatz [x, y] der ganzen Figur: Freudensprung */
export const sprung = ({ film, t, huepft }, n) =>
  film && huepft ? [0, -26 * Math.abs(Math.sin(t * 5.4 + phase(n)))] : [0, 0];

/** Kommt gelaufen: läuft die ersten `dauer` Sekunden aus der Entfernung `von` an ihren Platz */
export const gelaufen = ({ film, t }, kommt, pose) => {
  if (!film || !kommt || t >= kommt.dauer) return { x: 0, pose };
  const u = 1 - t / kommt.dauer;
  return { x: kommt.von * u, pose: { ...gehen(t / 0.62), gesicht: pose?.gesicht } };
};

/** Muff: atmet, öffnet zum Sprechen den Mund und schließt ihn sonst */
export const Fussel = ({ figur = 'muff', bild, quetsch = 1, ...ort }) => {
  const { film, t, laut, saetze } = useLage();
  if (!film) return <Muff figur={figur} bild={bild} quetsch={quetsch} {...ort} />;
  const auf = laut(figur) ?? 0;
  const seite = bild.match(/(halb_|seite_)?(links|rechts|vorn)$/)?.[0] ?? 'vorn';
  const spricht = saetze.some((s) => s[1] === figur);
  let zeigt = bild;
  if (auf > 0.3) zeigt = `meckert_${seite}`;
  else if (spricht) zeigt = bild.replace('meckert', 'beleidigt');
  return (
    <Muff
      figur={figur}
      bild={zeigt}
      quetsch={quetsch * (1 + 0.014 * Math.sin(t * 2.2 + figur.length) + 0.05 * auf)}
      {...ort}
    />
  );
};

/** Geräuschwort: springt zu jeder seiner Zeiten auf, zittert kurz nach und bleibt bis zum Schnitt stehen */
export const Aufspringen = ({ name, x, y, children }) => {
  const { film, t, worte = {} } = useLage();
  if (!film) return children;
  const zeiten = worte[name] ?? [0.1];
  const { i, seit } = seitLetztem(zeiten, t);
  if (i < 0) return null;
  const stoss = Math.exp(-seit * 9) * Math.cos(seit * 24);
  const mass = i ? 1 + 0.22 * stoss : 1 - stoss;
  return (
    <div
      style={{
        position: 'absolute',
        transformOrigin: `${x}px ${y}px`,
        transform: `scale(${Math.max(0, mass) + 0.012 * Math.sin(t * 6)}) rotate(${1.4 * Math.sin(t * 9)}deg)`,
      }}
    >
      {children}
    </div>
  );
};

/** Stärke des Grollens zur Zeit t */
export const grollt = ({ film, t, grollen = [] }) =>
  film
    ? grollen.reduce(
        (s, [von, bis, k]) =>
          Math.max(s, k * stufe(t, von, von + 0.15) * (1 - stufe(t, bis - 0.3, bis))),
        0,
      )
    : 0;
