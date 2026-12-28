/**
 * Steuerung der 2D-Rigs im Profil (Blickrichtung links).
 *
 *   import { setzePose, poseFuer, gehen } from './steuerung.js';
 *   setzePose(svg, poseFuer('saengerin', 'singen'));
 *   setzePose(svg, { oberarm_nah: 90 });
 *
 * Winkel in Grad, 0 = Ruhelage. Arme und Beine: positiv = nach vorn. Knie und Ellbogen: positiv = beugen.
 * Kiefer: positiv = öffnen. Kopf und Oberkörper: positiv = nach hinten.
 */
export const GELENKE = {
  kopf: ['Kopf', -20, 20],
  braue: ['Braue', -10, 14],
  kiefer: ['Mund öffnen', 0, 12],
  oberkoerper: ['Oberkörper', -14, 10],
  oberarm_nah: ['Schulter vorn', -60, 170],
  unterarm_nah: ['Ellbogen vorn', 0, 125],
  hand_nah: ['Handgelenk vorn', -35, 35],
  oberarm_fern: ['Schulter hinten', -60, 170],
  unterarm_fern: ['Ellbogen hinten', 0, 125],
  hand_fern: ['Handgelenk hinten', -35, 35],
  oberschenkel_nah: ['Hüfte vorn', -40, 95],
  unterschenkel_nah: ['Knie vorn', 0, 110],
  fuss_nah: ['Fuß vorn', -20, 20],
  oberschenkel_fern: ['Hüfte hinten', -40, 95],
  unterschenkel_fern: ['Knie hinten', 0, 110],
  fuss_fern: ['Fuß hinten', -20, 20],
};

export const POSEN = {
  stehen: {},
  schritt: {
    oberarm_nah: -26,
    unterarm_nah: 18,
    oberarm_fern: 28,
    unterarm_fern: 30,
    oberschenkel_nah: 24,
    unterschenkel_nah: 6,
    fuss_nah: 6,
    oberschenkel_fern: -22,
    unterschenkel_fern: 18,
    fuss_fern: -12,
    y: 26,
  },
  singen: {
    kopf: 8,
    braue: 8,
    kiefer: 11,
    oberkoerper: 3,
    oberarm_nah: 57,
    unterarm_nah: 82,
    oberarm_fern: -24,
    unterarm_fern: 30,
    oberschenkel_nah: 9,
    oberschenkel_fern: -10,
    unterschenkel_fern: 6,
    y: 3,
    hand: 'faust',
    instrument: 'mikro',
  },
  sticks: {
    kopf: 4,
    kiefer: 6,
    oberarm_nah: 50,
    unterarm_nah: 52,
    hand_nah: -10,
    oberarm_fern: 100,
    unterarm_fern: 42,
    hand_fern: -10,
    oberschenkel_nah: 8,
    oberschenkel_fern: -9,
    y: 3,
    hand: 'faust',
    instrument: 'stick',
  },
  faust: {
    kopf: 6,
    braue: -6,
    kiefer: 10,
    oberarm_nah: -22,
    unterarm_nah: 46,
    oberarm_fern: 128,
    unterarm_fern: 16,
    oberschenkel_nah: 10,
    oberschenkel_fern: -12,
    unterschenkel_fern: 8,
    y: 5,
    hand: 'faust',
  },
  sprung: {
    kopf: 6,
    braue: 8,
    kiefer: 11,
    oberkoerper: -3,
    oberarm_nah: -38,
    unterarm_nah: 70,
    oberarm_fern: 126,
    unterarm_fern: 18,
    oberschenkel_nah: 62,
    unterschenkel_nah: 92,
    fuss_nah: -10,
    oberschenkel_fern: -8,
    unterschenkel_fern: 72,
    fuss_fern: -14,
    y: -60,
    hand: 'faust',
  },
  sitzen: {
    kopf: 2,
    oberarm_nah: 34,
    unterarm_nah: 52,
    oberarm_fern: 42,
    unterarm_fern: 50,
    oberschenkel_nah: 86,
    unterschenkel_nah: 84,
    oberschenkel_fern: 82,
    unterschenkel_fern: 78,
    y: 150,
  },
};

/** Breite Schultern, kurze Reichweite: Mikrofon weiter vom Mund, erhobene Faust weiter vor dem Gesicht. */
const FAUST_FREI = { oberarm_fern: 116, unterarm_fern: 4 };
const JE_FIGUR = {
  gitarrist: {
    singen: { oberarm_nah: 67, unterarm_nah: 54, hand_nah: 14 },
    faust: FAUST_FREI,
    sprung: FAUST_FREI,
  },
  schlagzeuger: {
    singen: { oberarm_nah: 71, unterarm_nah: 53, hand_nah: 12 },
    faust: FAUST_FREI,
    sprung: FAUST_FREI,
  },
};

/** Gespeicherte Pose, passend zur Figur. */
export const poseFuer = (figur, name) => ({ ...POSEN[name], ...JE_FIGUR[figur]?.[name] });

const GEGENLAEUFIG = /^(kiefer|braue|unterschenkel_)/;

/** Mundhöhle als geschlossene Form zwischen Oberlippe (fest) und Unterlippe (dreht mit dem Kiefer). */
function oeffneMund(svg, winkel) {
  const mund = svg.querySelector('[data-mund]');
  const kiefer = svg.querySelector('[data-teil="kiefer"]');
  if (!mund || !kiefer) return;
  const lies = (text) => text.split(' ').map((p) => p.split(',').map(Number));
  const text = (p) => p.map((v) => v.toFixed(1)).join(' ');
  const linie = (punkte) => punkte.map(text).join('L');
  const [hoehle, zaehne] = mund.children;
  const oben = lies(mund.dataset.oben);
  zaehne.setAttribute('d', '');
  if (winkel < 1) {
    hoehle.setAttribute('fill', 'none');
    hoehle.setAttribute('d', `M${linie(oben)}`);
    return;
  }
  const [px, py] = [Number(kiefer.dataset.px), Number(kiefer.dataset.py)];
  const a = (-winkel * Math.PI) / 180;
  const [c, s] = [Math.cos(a), Math.sin(a)];
  const unten = lies(mund.dataset.unten).map(([x, y]) => [
    px + (x - px) * c - (y - py) * s,
    py + (x - px) * s + (y - py) * c,
  ]);
  const n = oben.length - 1;
  const weite = Math.hypot(oben[0][0] - unten[0][0], oben[0][1] - unten[0][1]);
  const bogen = (p, q, dx) => `Q${text([(p[0] + q[0]) / 2 + dx, (p[1] + q[1]) / 2])} ${text(q)}`;
  hoehle.setAttribute('fill', mund.dataset.farbe);
  hoehle.setAttribute(
    'd',
    `M${linie(oben)}${bogen(oben[n], unten[n], weite * 0.35)}L${linie(unten.slice(0, n).reverse())}${bogen(unten[0], oben[0], weite * 0.55)}Z`,
  );
  if (mund.dataset.zaehne !== '1' || weite < 4) return;
  const hoehe = Math.min(3.4, weite * 0.3);
  const kante = oben.slice(Math.round(n * 0.4), Math.round(n * 0.85) + 1);
  const versetzt = (dy) => kante.map(([x, y]) => [x, y + dy]);
  zaehne.setAttribute('d', `M${linie(versetzt(1))}L${linie(versetzt(1 + hoehe).reverse())}Z`);
}

/** Schwingt das vordere Bein nach hinten, endet die Beckenlinie dort, wo der Umriss des Oberschenkels sie schneidet. */
function kuerzeBeckenlinie(svg, winkel) {
  const linie = svg.querySelector('[data-beckenlinie]');
  if (!linie) return;
  linie.removeAttribute('stroke-dasharray');
  if (winkel >= 0) return;
  const laenge = linie.getTotalLength();
  // 4 Einheiten Zugabe, damit sich beide Linien sicher überdecken
  const weg = Number(linie.dataset.beckenlinie) * Math.tan((-winkel * Math.PI) / 360) - 4;
  if (weg <= 0) return;
  linie.setAttribute(
    'stroke-dasharray',
    `${Math.max(laenge * 0.2, laenge - weg).toFixed(1)} ${Math.ceil(laenge) + 9}`,
  );
}

/** Pose auf ein geladenes Rig-SVG anwenden; nicht genannte Gelenke gehen in die Ruhelage. */
export function setzePose(svg, pose = {}) {
  for (const g of svg.querySelectorAll('[data-teil]')) {
    const { teil, px, py } = g.dataset;
    const winkel = (pose[teil] ?? 0) * (GEGENLAEUFIG.test(teil) ? -1 : 1);
    const lage = teil === 'figur' ? `translate(${pose.x ?? 0} ${pose.y ?? 0}) ` : '';
    g.setAttribute('transform', `${lage}rotate(${winkel} ${px} ${py})`);
  }
  oeffneMund(svg, pose.kiefer ?? 0);
  kuerzeBeckenlinie(svg, pose.oberschenkel_nah ?? 0);
  const zeige = (auswahl, an) => {
    for (const e of svg.querySelectorAll(auswahl)) {
      if (an) e.removeAttribute('display');
      else e.setAttribute('display', 'none');
    }
  };
  const instrument = pose.instrument ?? 'ohne';
  const faust = pose.hand === 'faust' || instrument !== 'ohne';
  zeige('[data-variante="offen"]', !faust);
  zeige('[data-variante="faust"]', faust);
  zeige('[data-variante="auge_offen"]', pose.auge !== 'zu');
  zeige('[data-variante="auge_zu"]', pose.auge === 'zu');
  zeige('[data-instrument]', false);
  // Mikrofon nur in der vorderen Hand, Sticks in beiden
  if (instrument === 'mikro') zeige('[data-teil="hand_nah"] [data-instrument="mikro"]', true);
  if (instrument === 'stick') zeige('[data-instrument="stick"]', true);
}

/** Gangzyklus, t von 0 bis 1 (endlos wiederholbar). */
export function gehen(t) {
  const p = t * 2 * Math.PI;
  const bein = (q) => ({
    huefte: 24 * Math.sin(q),
    knie: 5 + 46 * Math.max(0, Math.cos(q)) ** 1.3,
    fuss: 9 * Math.sin(q),
  });
  const nah = bein(p);
  const fern = bein(p + Math.PI);
  return {
    kopf: 1.5 * Math.cos(2 * p),
    oberkoerper: -2,
    oberarm_nah: -26 * Math.sin(p),
    unterarm_nah: 24 - 10 * Math.sin(p),
    oberarm_fern: 26 * Math.sin(p),
    unterarm_fern: 24 + 10 * Math.sin(p),
    oberschenkel_nah: nah.huefte,
    unterschenkel_nah: nah.knie,
    fuss_nah: nah.fuss,
    oberschenkel_fern: fern.huefte,
    unterschenkel_fern: fern.knie,
    fuss_fern: fern.fuss,
    y: 20 * Math.sin(p) ** 2,
  };
}

/** Kopfnicken im Takt über einer beliebigen Pose, t von 0 bis 1. */
export function nicken(t, pose = {}) {
  const s = (1 - Math.cos(t * 2 * Math.PI)) / 2;
  return {
    ...pose,
    kopf: (pose.kopf ?? 0) - 12 * s,
    oberkoerper: (pose.oberkoerper ?? 0) - 3 * s,
    oberarm_nah: (pose.oberarm_nah ?? 0) + 5 * s,
    unterarm_nah: (pose.unterarm_nah ?? 0) + 6 * s,
  };
}
