/**
 * Mikrofon und Schlagzeug: Hände erreichen Ziele im Raum.
 *
 *   setzePoseFrontal(svg, singen('saengerin', sekunde));
 *   setzePose(svg, trommeln('schlagzeuger', sekunde, { von: 'rechts' }));
 *
 * Achsen: x zur linken Seite der Figur, y nach unten, z nach vorn. Dieselbe Bewegung gilt für alle vier Ansichten, jede Ansicht
 * rechnet daraus ihr eigenes Bild. von = 'links' oder 'rechts' wählt wie bei der Gitarre die Seite im Profil.
 *
 * spiel am Mikrofon: { abstand: 0 (am Mund) bis 1 (Arm weit weg), kipp: Neigung in Grad, links: false }
 * spiel am Schlagzeug: je Hand { von: 'snare', nach: 'tom', weg: 0…1, hoch: Höhe der Stockspitze über dem Fell },
 *   becken: { crash: Grad, … } zum Nachschwingen, hihat: Öffnung 0…1
 * Maße und Ziele stehen im SVG (data-spiel, gebaut mit tools/figuren/rig/schlagzeug.py).
 */
import { GRAD, abstand, dreh, legeArm, winkel } from './arme.js';

const klemme = (x, a, b) => Math.min(b, Math.max(a, x));
const plus = (a, b, k = 1) => a.map((v, i) => v + b[i] * k);
const minus = (a, b) => plus(a, b, -1);
const laenge = (a) => Math.hypot(...a);
const norm = (a) => a.map((v) => v / laenge(a));
const misch = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

/** Ellbogen im Raum: beide Glieder behalten ihre Länge, der Ellbogen weicht in Richtung pol aus. */
function ellbogenIn(schulter, ziel, ober, unter, pol) {
  const d = laenge(minus(ziel, schulter));
  const k = Math.max(1, d / (ober + unter) + 0.002);
  const u = norm(minus(ziel, schulter));
  const l = ((ober * k) ** 2 - (unter * k) ** 2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, (ober * k) ** 2 - l * l));
  const quer = pol.reduce((s, v, i) => s + v * u[i], 0);
  return plus(plus(schulter, u, l), norm(plus(pol, u, -quer)), h);
}

/** Punkt mit Oberkörper (und Kopf) mitdrehen, so wie es die Pose mit der Zeichnung tut. */
function mitbewegt(svg, pose, punkt, teile, faktor) {
  let p = punkt;
  for (const teil of teile) {
    const g = svg.querySelector(`[data-teil="${teil}"]`);
    const m = [Number(g.dataset.px), Number(g.dataset.py)];
    p = plus(dreh(minus(p, m), (pose[teil] ?? 0) * faktor), m);
    if (teil === 'kopf') p = [p[0], p[1] + (pose.kopf_y ?? 0)];
  }
  return p;
}

/** Stock von der Faust zur Spitze: Schaft, schlanker Hals und Tropfen, ab = Beginn vor der Faust. */
function stockForm(hinten, spitze, voll, ab = 0) {
  const l = abstand(hinten, spitze);
  const [ux, uy] = l > 0.5 ? [(spitze[0] - hinten[0]) / l, (spitze[1] - hinten[1]) / l] : [0, 1];
  const k = klemme(l / voll, 0.12, 1);
  const b = [
    [ab, 4.3],
    [l - 19 * k, 3.4],
    [l - 12 * k, 4.8],
    [l - 4 * k, 4.4],
    [l, 1.6],
  ];
  return `M${[...b, ...b.map(([a, n]) => [a, -n]).reverse()]
    .map(
      ([a, n]) =>
        `${(hinten[0] + ux * a - uy * n).toFixed(1)} ${(hinten[1] + uy * a + ux * n).toFixed(1)}`,
    )
    .join('L')}Z`;
}

/** Legt Arme, Hände und Stöcke; wird von setzeSpiel aufgerufen. */
export function legeRaum(svg, mass, arme, spiel, pose) {
  const profil = mass.ansicht === 'links' || mass.ansicht === 'rechts';
  const hinten = mass.ansicht === 'hinten';
  const e = mass.neigung ?? 0;
  const tief = mass.tief ?? 0;
  // Bild eines Punktes, bei Vorder- und Rückansicht im gespiegelten Maß der jeweiligen Seite
  const bild = (seite, [x, y, z]) => {
    if (profil) return [mass.mitte - z, y - tief + (mass.ansicht === 'links' ? e : -e) * x];
    return [seite === 'links' ? x : -x, y - tief + (hinten ? -e : e) * z];
  };
  const faktor = profil || hinten ? -1 : 1;
  const mitte = (p, teile) => mitbewegt(svg, pose, p, teile, profil ? 1 : faktor);
  for (const [seite, gruppen] of Object.entries(arme)) {
    if (!gruppen.length || spiel[seite] === false) continue;
    const s = seite === 'links' ? 1 : -1;
    const [S, E, H] = JSON.parse(gruppen[0].dataset.punkte);
    const [ober, unter] = [abstand(S, E), abstand(E, H)];
    // Schulter im Bild und im Raum
    const seitlich = profil ? 1 : hinten ? -s : s;
    const [bx, by] = mitte([mass.schulter[0] * seitlich, mass.schulter[1]], ['oberkoerper']);
    const imBild = [bx * seitlich, by];
    const schulter = profil
      ? [s * mass.x, by + tief, mass.mitte - bx]
      : [s * imBild[0], by + tief, mass.z];
    const arm =
      mass.name === 'mikro'
        ? amMikrofon({ mass, spiel, s, seitlich, profil, mitte, schulter, ober, unter })
        : amSchlagzeug({ mass, hand: spiel[seite] ?? {}, s, schulter, ober, unter, seite, bild });
    const { ellbogen, handgelenk, handwinkel, stock } = arm;
    legeArm(gruppen, bild(seite, ellbogen), handgelenk, handwinkel, imBild);
    if (!stock) continue;
    const voll = mass.stock[0] + mass.stock[1];
    for (const g of gruppen)
      for (const p of g.querySelectorAll('[data-stock]'))
        p.setAttribute('d', stockForm(...stock, voll));
    for (const p of svg.querySelectorAll(`[data-stockspitze="${seite}"] [data-stock]`)) {
      const lang = abstand(...stock);
      p.setAttribute('d', stockForm(...stock, voll, lang * 0.38));
    }
  }
  // Über den Becken liegt der Stock sichtbar auf, bei den Trommeln verdeckt ihn der vordere Rand
  for (const g of svg.querySelectorAll('[data-stockspitze]')) {
    const { von, nach = von, weg = 0 } = spiel[g.dataset.stockspitze] ?? {};
    const passt = !profil || g.dataset.von === mass.ansicht;
    if (!passt || !/crash|ride|hihat/.test(weg > 0.5 ? nach : von))
      g.setAttribute('display', 'none');
  }
  for (const g of svg.querySelectorAll('[data-becken]')) {
    const { becken, px, py } = g.dataset;
    const auf = becken === 'hihat' ? -7 * (spiel.hihat ?? 0) : 0;
    g.setAttribute(
      'transform',
      `translate(0 ${auf.toFixed(2)}) rotate(${(spiel.becken?.[becken] ?? 0).toFixed(2)} ${px} ${py})`,
    );
  }
}

/** Die Hand führt das Mikrofon vor den Mund; der Kopf des Mikrofons folgt den Lippen. */
function amMikrofon({ mass, spiel, s, seitlich, profil, mitte, schulter, ober, unter }) {
  const { abstand: weg = 0, kipp = 0 } = spiel;
  const [mx, my, m3] = mass.mund;
  const lippen = mitte(profil ? [mx, my] : [mx * seitlich * s, my], ['kopf', 'oberkoerper']);
  const w = mass.winkel + kipp + (profil ? 14 : -10) * weg;
  // Kopf des Mikrofons vor den Lippen, im Bild der Seite
  const ziel = [
    (profil ? lippen[0] : lippen[0] * seitlich) + mass.kopf[0] - (profil ? 52 : -34) * weg,
    lippen[1] + mass.kopf[1] + (profil ? 26 : 48) * weg,
  ];
  const handgelenk = minus(ziel, dreh([-59 * mass.faust, 54.5 * mass.faust], w));
  const raum = profil
    ? [s * m3, handgelenk[1], mass.mitte - handgelenk[0]]
    : [s * handgelenk[0], handgelenk[1], m3];
  const ellbogen = ellbogenIn(
    schulter,
    raum,
    ober,
    unter,
    mass.pol.map((v, i) => (i ? v : s * v)),
  );
  return { ellbogen, handgelenk, handwinkel: w };
}

/** Die Stockspitze trifft das Ziel, die Faust liegt um die Stocklänge zum Körper hin versetzt. */
function amSchlagzeug({ mass, hand, s, schulter, ober, unter, seite, bild }) {
  const { von = 'snare', nach = von, weg = 0, hoch = 40 } = hand;
  const [vorn, hinten] = mass.stock;
  const fell = misch(mass.ziele[von], mass.ziele[nach], weg);
  // Beide Hände treffen dieselbe Trommel nebeneinander
  fell[0] += s * 11;
  const quer = norm([fell[0] - schulter[0] * 0.95, fell[2] - schulter[2] + 30]);
  const greif = [
    fell[0] - quer[0] * vorn * 0.98,
    fell[1] - 17 - 0.5 * hoch,
    fell[2] - quer[1] * vorn * 0.98,
  ];
  const griffweite = 52 * mass.faust;
  // Reicht der Arm nicht, rückt die Faust heran
  const d = laenge(minus(greif, schulter));
  const reicht = (ober + unter + griffweite) * 0.985;
  const faust = d > reicht ? misch(schulter, greif, reicht / d) : greif;
  const steil = klemme((faust[1] - (fell[1] - hoch)) / vorn, -0.95, 0.95);
  const eben = Math.sqrt(1 - steil * steil);
  const richtung = [quer[0] * eben, -steil, quer[1] * eben];
  const spitze = hoch < 1 ? fell : plus(faust, richtung, vorn);
  const ellbogen = ellbogenIn(schulter, faust, ober, unter + griffweite, [s * 0.62, 1, -0.55]);
  const [E2, F2, T2] = [ellbogen, faust, spitze].map((p) => bild(seite, p));
  const B2 = bild(seite, plus(faust, richtung, -hinten));
  // Die Faust folgt dem Unterarm und dreht sich so weit zum Stock, wie das Handgelenk es zulässt
  // Zeigt der Unterarm auf den Betrachter, dreht die Hand über innen statt umzuschlagen
  const nachInnen = 42 * (1 - klemme(abstand(E2, F2) / 105, 0, 1));
  const amArm = winkel(E2, [F2[0] - nachInnen, F2[1]]) - 90;
  const amStock = winkel(F2, T2) - 180 + 40;
  // Über den Sinus bleibt die Drehung stetig, auch wenn der Stock auf den Betrachter zeigt
  const deutlich = klemme(abstand(F2, T2) / 70, 0, 1);
  const handwinkel = amArm + 44 * deutlich * Math.sin((amStock - amArm) / GRAD);
  const handgelenk = minus(F2, dreh([0, 54 * mass.faust], handwinkel));
  return { ellbogen, handgelenk, handwinkel, stock: [B2, T2] };
}
