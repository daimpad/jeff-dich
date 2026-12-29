/**
 * Eigene Bewegungen am Mikrofon und am Schlagzeug, aus der Zeit in Sekunden gerechnet.
 *
 *   setzePoseFrontal(svg, singen('saengerin', sekunde));
 *   setzePose(svg, trommeln('schlagzeuger', sekunde, { von: 'links' }));
 *
 * von nur im Profil angeben: 'links' zeigt die linke Seite der Figur, 'rechts' die rechte (Bild spiegeln).
 * Beide laufen im Tempo von spielen() und wiederholen sich nach vier Takten.
 */
import { gesichtBei } from './mimik.js';

const TEMPO = 116;
const TAKTE = 4;
const LAENGE = TAKTE * 4;
const weich = (x) => {
  const k = Math.min(1, Math.max(0, x));
  return k * k * (3 - 2 * k);
};
const misch = (a, b, t) => a + (b - a) * t;
const rest = (x, m) => ((x % m) + m) % m;

// ---------------------------------------------------------------- Singen

/** Gesungene Laute: Beginn und Dauer in Schlägen, Laut, Kraft (über 1: das Mikrofon geht weiter weg). */
const MELODIE = [
  [0, 0.9, 'a', 0.9],
  [1, 0.4, 'l', 0.7],
  [1.5, 0.45, 'e', 0.8],
  [2, 1.5, 'o', 1],
  [4, 0.45, 'm', 0.7],
  [4.5, 0.45, 'a', 0.9],
  [5, 0.8, 'i', 0.9],
  [6, 1.4, 'a', 1],
  [8, 0.9, 'e', 0.9],
  [9, 0.45, 'l', 0.7],
  [9.5, 0.45, 'a', 0.9],
  [10, 1.4, 'u', 1],
  [11.5, 0.45, 'e', 0.8],
  [12, 3, 'a', 1.6],
];

/** Freier Arm je Takt: hängt locker, öffnet sich zur Seite, hängt locker, geht beim langen Ton hoch. */
const ARM_VORN = [
  { oberarm: 12, unterarm: -8, hand: 0 },
  { oberarm: 34, unterarm: 74, hand: 8 },
  { oberarm: 16, unterarm: -14, hand: 0 },
  { oberarm: 116, unterarm: 34, hand: 4 },
];
const ARM_SEITE = [
  { oberarm: -8, unterarm: 26, hand: 0 },
  { oberarm: 34, unterarm: 50, hand: -8 },
  { oberarm: -4, unterarm: 32, hand: 0 },
  { oberarm: 124, unterarm: 22, hand: 0 },
];

/** Haltung und Gesicht beim Singen. Mit gesicht: false bleibt das Gesicht der Pose überlassen. */
export function singen(figur, t, { von, gesicht = true } = {}) {
  const schlaege = (t * TEMPO) / 60;
  const p = schlaege * 2 * Math.PI;
  const b = rest(schlaege, LAENGE);
  const dauer = 60 / TEMPO;
  const beginn = t - b * dauer;
  // Laute des laufenden und der benachbarten Durchgänge, damit der Übergang weich bleibt
  const spur = [-1, 0, 1].flatMap((n) =>
    MELODIE.map(([an, lang, laut]) => ({
      laut,
      von: beginn + (n * LAENGE + an) * dauer,
      bis: beginn + (n * LAENGE + an + lang) * dauer,
    })),
  );
  // Kraft des Tons: steigt schnell an und klingt aus
  const druck = Math.max(
    0,
    ...MELODIE.map(
      ([an, lang, , kraft]) => kraft * weich((b - an) / 0.35) * weich((an + lang + 0.25 - b) / 0.5),
    ),
  );
  const voll = Math.max(0, druck - 1) / 0.6;
  const arme = von ? ARM_SEITE : ARM_VORN;
  const takt = Math.floor(b / 4);
  const wechsel = weich((b - takt * 4 - 3.1) / 1.1);
  const gleich = weich((b - takt * 4 + 0.9) / 1.1);
  const [vorher, hier, danach] = [arme[rest(takt - 1, 4)], arme[takt], arme[rest(takt + 1, 4)]];
  const seite = von ? (von === 'links' ? 'nah' : 'fern') : 'links';
  const federn = (1 - Math.cos(p)) / 2;
  const pose = {};
  for (const teil of ['oberarm', 'unterarm', 'hand']) {
    const jetzt = misch(misch(vorher[teil], hier[teil], gleich), danach[teil], wechsel);
    const schwung = { oberarm: 3, unterarm: 5, hand: 4 }[teil];
    pose[`${teil}_${seite}`] = jetzt + schwung * Math.sin(p / 2 + (teil === 'oberarm' ? 0 : 0.8));
  }
  // Beim langen Ton schließt sich die erhobene Hand zur Faust
  const faust = b > 11.9 && b < 15.6;
  const beine = von
    ? { oberschenkel_nah: 7, oberschenkel_fern: -8, unterschenkel_fern: 5, y: 2 + 3 * federn }
    : {
        oberschenkel_links: 8,
        oberschenkel_rechts: 6,
        fuss_links: -3,
        fuss_rechts: -2,
        y: 5 + 3 * federn,
      };
  return {
    ...pose,
    ...beine,
    kopf: von ? 3 * federn + 7 * voll : 2.5 * Math.sin(p / 4) + 3 * voll,
    oberkoerper: von ? -2 + 1.5 * Math.sin(p / 4) + 5 * voll : 1.8 * Math.sin(p / 4),
    ...(faust && { hand: 'faust', hand_form_links: 'faust' }),
    ...(gesicht && {
      gesicht: singendesGesicht(figur, t, spur, druck, voll),
    }),
    spiel: { links: false, abstand: 0.12 * druck + 0.5 * voll, kipp: 3 * Math.sin(p / 4), von },
  };
}

function singendesGesicht(figur, t, spur, druck, voll) {
  const g = gesichtBei(figur, t, {
    spur,
    grund: { braue: 0.25 * druck + 0.35 * voll, lid: 0.12 * druck + 0.92 * voll },
  });
  // Gesungen wird weiter offen als gesprochen
  g.auf = (g.auf ?? 0) * (1.25 + 0.45 * voll);
  g.ober = (g.ober ?? 0) * 1.3;
  return g;
}

// ---------------------------------------------------------------- Trommeln

/** Schläge je Hand: [Zeit in Schlägen, Ziel]. Drei Takte Grundschlag, im vierten ein Wirbel über die Trommeln. */
const RECHTS = [
  [0, 'crash'],
  ...Array.from({ length: 26 }, (_, i) => [0.5 + i / 2, 'ride']),
  [14, 'snare'],
  [14.5, 'tom'],
  [15, 'stand'],
];
const LINKS = [
  [1, 'snare'],
  [3, 'snare'],
  [5, 'snare'],
  [7, 'snare'],
  [7.5, 'snare'],
  [9, 'snare'],
  [11, 'snare'],
  [13, 'snare'],
  [14.25, 'snare'],
  [14.75, 'tom'],
  [15.25, 'tom'],
  [15.75, 'snare'],
];
const FUSS = [0, 2, 2.5, 4, 6, 6.5, 8, 10, 10.5, 12, 14, 15];

/** Lage der Stockspitze zwischen zwei Schlägen. */
function handBei(schlaege, b, ruhe) {
  let i = schlaege.findLastIndex(([an]) => an <= b);
  const vor = i < 0;
  if (vor) i = schlaege.length - 1;
  const [an, von] = schlaege[i];
  const [ab, nach] = schlaege[(i + 1) % schlaege.length];
  const frei = rest(ab - an, LAENGE) || LAENGE;
  const u = (b - an + (vor ? LAENGE : 0)) / frei;
  const weg = von === nach ? 0 : weich((u - 0.12) / 0.68);
  const gipfel = Math.min(96, 24 + 58 * frei);
  // Kurze Abstände: ein Bogen. Lange: der Stock prallt zurück, ruht und holt spät aus.
  const hoch =
    frei <= 1
      ? gipfel * Math.sin(Math.PI * u ** 1.25) ** 0.85
      : ruhe * weich(u / 0.14) * (1 - weich((u - 0.5) / 0.3)) +
        gipfel * weich((u - 0.5) / 0.3) * (1 - weich((u - 0.8) / 0.2));
  return { von, nach, weg, hoch: Math.max(0, hoch) };
}

/** Ausschlag eines Beckens nach dem letzten Treffer. */
function schwingen(name, b, weite) {
  const treffer = RECHTS.filter(([, ziel]) => ziel === name).map(([an]) => rest(b - an, LAENGE));
  const seit = Math.min(...treffer) * (60 / TEMPO);
  return weite * Math.exp(-seit * 1.7) * Math.sin(seit * 15);
}

/** Haltung und Gesicht am Schlagzeug, sitzend. Mit gesicht: false bleibt das Gesicht der Pose überlassen. */
export function trommeln(figur, t, { von, gesicht = true } = {}) {
  const schlaege = (t * TEMPO) / 60;
  const b = rest(schlaege, LAENGE);
  const p = schlaege * 2 * Math.PI;
  const federn = (1 - Math.cos(p)) / 2;
  const wirbel = weich((b - 13.6) / 0.5) * weich((16 - b) / 0.4);
  // Rechter Fuß tritt die Basstrommel, linker Fuß schließt die Hi-Hat auf 2 und 4
  const tritt = Math.max(
    ...FUSS.flatMap((an) => [an, an + LAENGE]).map((an) => {
      const d = b - an;
      return d < 0 ? weich(1 + d / 0.3) * 0.999 * (d > -0.12 ? -d / 0.12 : 1) : 0;
    }),
    0,
  );
  const offen = Math.max(0, Math.cos(b * Math.PI)) ** 0.8;
  const sitz = von
    ? beineSeite(von, tritt, offen)
    : {
        y: 128,
        oberschenkel_links: 26,
        unterschenkel_links: -24,
        kurz_oberschenkel_links: 0.44 - 0.03 * offen,
        oberschenkel_rechts: 24,
        unterschenkel_rechts: -22,
        kurz_oberschenkel_rechts: 0.44 - 0.06 * tritt,
        // Von hinten liegen die Knie weiter weg und damit höher im Bild, der Sitz verdeckt die Oberschenkel
        hinten: {
          kurz_oberschenkel_links: 0.24 - 0.02 * offen,
          kurz_oberschenkel_rechts: 0.24 - 0.04 * tritt,
          oberschenkel_links: 32,
          oberschenkel_rechts: 32,
          unterschenkel_links: -28,
          unterschenkel_rechts: -28,
        },
      };
  return {
    ...sitz,
    kopf: von ? -2 - 6 * federn : 3 * Math.sin(p / 4) - 4 * wirbel,
    ...(!von && { kopf_y: 5 * federn }),
    oberkoerper: von
      ? -11 - 1.5 * federn - 2 * wirbel
      : 1.2 * Math.sin(p / 4) - 2.5 * wirbel * Math.sin((b - 13.6) * 1.2),
    ...(gesicht && {
      gesicht: gesichtBei(figur, t, {
        blick: [0.35 * Math.sin(p / 16) - 0.3 * wirbel, 0.25 + 0.25 * wirbel],
        // Bei jedem zweiten Schlag beißt er kurz zu, im Wirbel zieht er die Mundwinkel hoch
        grund: {
          winkel: 0.25 + 0.45 * wirbel,
          breit: 0.25 * wirbel,
          auf: 0.16 * wirbel + 0.1 * Math.max(0, Math.cos(p / 2 + Math.PI)) ** 4,
          zaehne: 1,
          braue: -0.15 + 0.5 * wirbel,
        },
      }),
    }),
    spiel: {
      rechts: handBei(RECHTS, b, 34),
      links: handBei(LINKS, b, 30),
      becken: { crash: schwingen('crash', b, 9), ride: schwingen('ride', b, 1.6) },
      hihat: offen,
      von,
    },
  };
}

function beineSeite(von, tritt, offen) {
  // Im Profil ist der rechte Fuß fern, wenn man die linke Seite sieht
  const [rechts, links] = von === 'links' ? ['fern', 'nah'] : ['nah', 'fern'];
  const bein = (seite, heben) => ({
    [`oberschenkel_${seite}`]: 76 + 4 * heben,
    [`unterschenkel_${seite}`]: 70 + 6 * heben,
    [`fuss_${seite}`]: -8 * heben,
  });
  return { y: 150, ...bein(rechts, tritt), ...bein(links, 0.6 * offen) };
}
