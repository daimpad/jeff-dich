// Bewegliche Band-Figuren: setzt die Teile einer Figur zu einer Pose zusammen.
//
// Winkel in Grad. 0 = Gliedmaße hängt senkrecht nach unten. Positiv = nach außen (vorn, hinten)
// oder nach vorn (Seitenansicht). `l` ist die linke Bildseite, in der Seitenansicht die nahe Seite.
//   o = Oberarm/Oberschenkel, u = Beugung im Ellbogen/Knie, h = Hand, f = Fuß

const TINTE = '#131211';
const CREME = '#fbf6e9';
const LINIE = 3.2;
const SEITEN = ['l', 'r'];

const rad = (g) => (g * Math.PI) / 180;
const grad = (r) => (r * 180) / Math.PI;
const klemmen = (x, a, b) => Math.max(a, Math.min(b, x));
const kurz = (g) => ((((g + 180) % 360) + 360) % 360) - 180;

/* 2D-Matrizen [a b c d e f] */
const EINS = [1, 0, 0, 1, 0, 0];
const mal = (m, n) => [
  m[0] * n[0] + m[2] * n[1],
  m[1] * n[0] + m[3] * n[1],
  m[0] * n[2] + m[2] * n[3],
  m[1] * n[2] + m[3] * n[3],
  m[0] * n[4] + m[2] * n[5] + m[4],
  m[1] * n[4] + m[3] * n[5] + m[5],
];
const umkehren = ([a, b, c, d, e, f]) => {
  const n = a * d - b * c;
  return [d / n, -b / n, -c / n, a / n, (c * f - d * e) / n, (b * e - a * f) / n];
};
const punkt = (m, [x, y]) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
const schieben = (x, y) => [1, 0, 0, 1, x, y];
const drehen = (g, [x, y] = [0, 0]) => {
  const c = Math.cos(rad(g));
  const s = Math.sin(rad(g));
  return [c, s, -s, c, x - c * x + s * y, y - s * x - c * y];
};
const text = (m) => `matrix(${m.map((v) => +v.toFixed(4)).join(' ')})`;
const winkel = (a, b) => grad(Math.atan2(-(b[0] - a[0]), b[1] - a[1]));
const abstand = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);

export const RUHE = {
  ansicht: 'vorne',
  mimik: 'neutral',
  instrument: null,
  spiegeln: false,
  kopf: 0,
  rumpf: 0,
  hoehe: 0,
  griff: 0,
  schlag: 0,
  arme: { l: { o: 14, u: -6, h: 0, hand: 'locker' }, r: { o: 14, u: -6, h: 0, hand: 'locker' } },
  beine: { l: { o: 7, u: -3, f: 0 }, r: { o: 7, u: -3, f: 0 } },
};

/** Figur und gemeinsame Teile (Mikrofon, Sticks, Schlagzeug) zu einem Rig verbinden. */
export function verbinden(figur, gemeinsam) {
  const instrumente = { ...figur.instrumente };
  for (const [n, t] of Object.entries(gemeinsam.instrumente))
    if (instrumente[n]) instrumente[n] = { ...instrumente[n], ...t };
  return { ...figur, dinge: gemeinsam.dinge, instrumente };
}

/** Rig laden. `basis` ist der Ordner mit den JSON-Dateien. */
export async function laden(figur, basis = new URL('.', import.meta.url).href) {
  const lies = (n) =>
    fetch(`${basis}${n}.json`).then((r) => {
      if (!r.ok) throw new Error(`${n}.json: ${r.status}`);
      return r.json();
    });
  return verbinden(...(await Promise.all([lies(figur), lies('gemeinsam')])));
}

/** Pose mit Vorgaben auffüllen. `beide` gilt für links und rechts. */
export function ergaenzen(pose = {}) {
  const p = structuredClone({ ...RUHE, ...pose });
  for (const t of ['arme', 'beine']) {
    p[t] = {};
    for (const s of SEITEN)
      p[t][s] = { ...RUHE[t][s], ...(pose[t]?.beide ?? {}), ...(pose[t]?.[s] ?? {}) };
  }
  return structuredClone(p);
}

const istSeite = (pose) => pose.ansicht === 'links' || pose.ansicht === 'rechts';
const blick = (rig, pose) => rig.ansichten[istSeite(pose) ? 'seite' : pose.ansicht];

/** Knochenkette mit zwei Gliedern: Matrizen und Gelenkpunkte (vor der Spiegelung). */
function kette(p, start, w, laenge = 1) {
  const m = [];
  const g = [start];
  for (let i = 0; i < 2; i++) {
    const q = winkel(p[i], p[i + 1]);
    // Verkürzung entlang des Knochens, wenn der Arm zum Betrachter zeigt
    const stauchen = laenge === 1 ? EINS : mal(drehen(q), mal([1, 0, 0, laenge, 0, 0], drehen(-q)));
    const t = mal(
      schieben(...g[i]),
      mal(mal(drehen(w[i] - q), stauchen), schieben(-p[i][0], -p[i][1])),
    );
    m.push(t);
    g.push(punkt(t, p[i + 1]));
  }
  return { m, g };
}

/** Winkel für eine Kette mit zwei Gliedern, damit ihr Ende `ziel` erreicht. */
export function beugen(p, start, ziel, seite = 1, laenge = 1) {
  const a = laenge * abstand(p[0], p[1]);
  const b = laenge * abstand(p[1], p[2]);
  const d = klemmen(abstand(start, ziel), Math.abs(a - b) + 1, a + b - 0.5);
  const i = grad(Math.acos(klemmen((a * a + d * d - b * b) / (2 * a * d), -1, 1)));
  const k = grad(Math.acos(klemmen((a * a + b * b - d * d) / (2 * a * b), -1, 1)));
  return { o: winkel(start, ziel) - seite * i, u: seite * (180 - k) };
}

/** Die Schulter wandert beim Heben des Arms nach oben und innen. */
function schulter(j, o, seite) {
  if (seite) return j.arm[0];
  const t = klemmen((Math.abs(o) - 55) / 95, 0, 1);
  const k = j.armr[1] / 29;
  return [j.arm[0][0] + 13 * t * k, j.arm[0][1] - 24 * t * k];
}

/** Seitenansicht: Mikrofon vor den Mund halten. */
function zumMund(rig, pose, j) {
  const k = rig.ansichten.vorne.gelenke.armr[2] / 25;
  for (const s of SEITEN) {
    const w = pose.arme[s];
    if (w.ziel !== 'mund') continue;
    w.dw ??= 180;
    const richtung = w.w ?? 150;
    const spitze = rig.dinge[w.ding]?.spitze ?? [0, 0];
    const q = punkt(mal(drehen(richtung), mal(schieben(0, 52 * k), drehen(w.dw))), spitze);
    const b = beugen(j.arm, j.arm[0], [j.mund[0] - 7 - q[0], j.mund[1] + 5 - q[1]], 1);
    w.o = kurz(b.o);
    w.u = b.u;
    w.h = kurz(richtung - w.o - w.u);
  }
  return pose;
}

/** Ziele (Mund, Hüfte, Instrument) in Winkel umrechnen und die Mimik auflösen. */
export function aufloesen(rig, eingabe) {
  const pose = ergaenzen(eingabe);
  const wunsch = [pose.mimik].flat();
  pose.mimik = wunsch.find((m) => rig.koepfe[m]) ?? 'neutral';
  const j = blick(rig, pose).gelenke;
  if (istSeite(pose)) return zumMund(rig, pose, j);
  const k = j.armr[2] / 25;
  const gurt = rig.instrumente[pose.instrument];
  for (const s of SEITEN) {
    const w = pose.arme[s];
    const spiegeln = ([x, y]) => (s === 'r' ? [2 * j.cx - x, y] : [x, y]);
    let handgelenk;
    let richtung;
    if (w.ziel === 'instrument') {
      const h = gurt?.halten?.[s];
      if (!h || pose.ansicht !== 'vorne') continue;
      const t = s === 'r' ? pose.griff : pose.schlag;
      handgelenk = spiegeln(punkt(gurt.lage.vorne, [h.p[0] + h.weg[0] * t, h.p[1] + h.weg[1] * t]));
      richtung = h.w;
      w.innen = h.innen;
      w.laenge = h.kurz ?? 1;
      w.finger = h.finger;
      if (w.hand === 'locker') w.hand = h.hand;
    } else if (w.ziel === 'mund') {
      const mund = spiegeln(punkt(rig.kopf.lage, rig.kopf.mund));
      richtung = w.w ?? 240;
      w.dw ??= 25;
      const spitze = rig.dinge[w.ding]?.spitze ?? [0, 0];
      const q = punkt(mal(drehen(richtung), mal(schieben(0, 52 * k), drehen(w.dw))), spitze);
      handgelenk = [mund[0] - 6 - q[0], mund[1] + 44 - q[1]];
    } else if (w.ziel === 'huefte') {
      handgelenk = [j.huefte[0] - 6 * k, j.huefte[1] - 34 * k];
      richtung = -28;
    } else continue;
    w.vorn = true;
    const seite = w.innen ? 1 : -1;
    let b = { o: 0 };
    for (let i = 0; i < 4; i++)
      b = beugen(j.arm, schulter(j, kurz(b.o)), handgelenk, seite, w.laenge);
    w.o = kurz(b.o);
    w.u = b.u;
    w.h = kurz(richtung - w.o - w.u);
  }
  return pose;
}

/** Matrizen und Gelenke einer aufgelösten Pose. */
export function rechnen(rig, pose) {
  const seite = istSeite(pose);
  const a = blick(rig, pose);
  const j = a.gelenke;
  const spiegel = [-1, 0, 0, 1, 2 * j.cx, 0];
  const mitte = seite ? j.bein[0] : [j.cx, j.bein[0][1]];
  const R = drehen(pose.rumpf * (seite ? -1 : 1), mitte);
  const e = { seite, a, j, rumpf: R, mitte, arme: {}, beine: {} };
  for (const s of SEITEN) {
    const S = !seite && s === 'r' ? spiegel : EINS;
    const w = pose.arme[s];
    const B = mal(R, S);
    const k = kette(j.arm, schulter(j, w.o, seite), [w.o, w.o + w.u], w.laenge);
    const eigen = w.hand === 'locker' ? winkel(j.arm[1], j.arm[2]) : 0;
    const hand = mal(schieben(...k.g[2]), drehen(w.o + w.u + w.h - eigen));
    e.arme[s] = {
      B,
      m: k.m.map((m) => mal(B, m)),
      hand: mal(B, hand),
      g: k.g.map((q) => punkt(B, q)),
    };
    const v = pose.beine[s];
    const start = punkt(S, punkt(R, punkt(S, j.bein[0])));
    const l = kette(j.bein, start, [v.o, v.o + v.u]);
    const fuss = mal(schieben(...l.g[2]), mal(drehen(v.f), schieben(-j.bein[2][0], -j.bein[2][1])));
    e.beine[s] = { S, m: [...l.m, fuss].map((m) => mal(S, m)), g: l.g.map((q) => punkt(S, q)) };
  }
  const nacken = j.nacken ?? rig.kopf.nacken;
  const K = mal(R, j.nacken ? EINS : rig.kopf.lage);
  e.kopf = mal(K, drehen(pose.kopf * (seite ? -1 : 1), nacken));
  e.nacken = punkt(K, nacken);
  const tief = Math.max(e.beine.l.g[2][1], e.beine.r.g[2][1]) + j.boden - j.bein[2][1];
  e.versatz = j.boden - tief - pose.hoehe;
  const gewendet = (pose.ansicht === 'rechts') !== Boolean(pose.spiegeln);
  e.lage = mal(schieben(0, e.versatz), gewendet ? spiegel : EINS);
  return e;
}

/**
 * Pose zeichnen.
 * Ergebnis: `defs` (Map: ID -> SVG der verwendeten Teile) und `koerper` (verweist per <use> darauf).
 * `id` trennt Figuren, `nr` trennt mehrere Zeichnungen derselben Figur auf einer Seite.
 */
export function zeichnen(rig, eingabe, { id = rig.figur, nr = '' } = {}) {
  const pose = aufloesen(rig, eingabe);
  const e = rechnen(rig, pose);
  const { a, j } = e;
  const T = a.teile;
  const bild = e.seite ? 'seite' : pose.ansicht;
  const defs = new Map();
  const use = (name, svg, m) => {
    defs.set(`${id}-${name}`, svg);
    return `<use href="#${id}-${name}" transform="${text(m)}"/>`;
  };
  const teilUse = (n, m) => use(`${bild}-${n}`, T[n].svg, m);

  const kreise = (n, m, tinte) =>
    (T[n].kreise ?? [])
      .filter(([, , r]) => r > LINIE)
      .map(([x, y, r, farbe]) => {
        const [u, v] = punkt(m, [x, y]);
        const [radius, fuellung] = tinte ? [r, TINTE] : [r - LINIE, farbe];
        return `<circle cx="${u.toFixed(1)}" cy="${v.toFixed(1)}" r="${radius.toFixed(1)}" fill="${fuellung}"/>`;
      })
      .join('');
  const flaeche = (n, m) => kreise(n, m) + teilUse(n, m);
  let naehte = 0;
  /** Teil zeichnen. An der Naht liegt der Nachbar im Gelenkkreis noch einmal darüber. */
  const teil = (n, m, naht) => {
    let s = kreise(n, m, true);
    if (naht) {
      const [nachbar, nm, [x, y], r] = naht;
      const c = `${id}${nr}-naht${naehte++}`;
      s += `<clipPath id="${c}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r + 1.6).toFixed(1)}"/></clipPath>`;
      s += `<g clip-path="url(#${c})">${flaeche(nachbar, nm)}</g>`;
    }
    return s + flaeche(n, m);
  };

  const hand = (s) => {
    const w = pose.arme[s];
    const M = e.arme[s].hand;
    const k = rig.ansichten.vorne.gelenke.armr[2] / 25;
    const ding = rig.dinge[w.ding];
    const D = ding ? mal(M, mal(schieben(0, 52 * k), drehen(w.dw ?? 0))) : null;
    const vorher = ding ? use(`ding-${w.ding}`, ding.svg, D) : '';
    if (w.hand === 'locker' || !rig.haende[w.hand]) {
      const L = mal(M, schieben(-j.arm[2][0], -j.arm[2][1]));
      return vorher + kreise('hand', L, true) + flaeche('hand', L);
    }
    const W = w.wende ? mal(M, [-1, 0, 0, 1, 0, 0]) : M;
    return vorher + use(`hand-${w.hand}`, rig.haende[w.hand].svg, W);
  };
  const ober = (s) => {
    const { o } = pose.arme[s];
    return T.oberarm_rund && (o > 62 || o < 2) ? 'oberarm_rund' : 'oberarm';
  };
  const A = e.arme;
  const unterarm = (s, naht) => hand(s) + teil('unterarm', A[s].m[1], naht);
  const arm = (s) =>
    unterarm(s) + teil(ober(s), A[s].m[0], ['unterarm', A[s].m[1], A[s].g[1], j.armr[1]]);
  const armVorn = (s) => unterarm(s, [ober(s), A[s].m[0], A[s].g[1], j.armr[1]]);
  const bein = (s) => {
    const { m, g } = e.beine[s];
    return (
      teil('fuss', m[2]) +
      teil('wade', m[1], ['fuss', m[2], g[2], j.beinr[2]]) +
      teil('schenkel', m[0], ['wade', m[1], g[1], j.beinr[1]])
    );
  };

  const kopf = j.nacken
    ? teilUse('kopf', e.kopf)
    : use(`kopf-${pose.mimik}`, rig.koepfe[pose.mimik], e.kopf);
  const rumpf = teilUse('rumpf', e.rumpf);
  const schmuck = T.kette && pose.ansicht !== 'rechts' ? teilUse('kette', e.rumpf) : '';
  const gurt = rig.instrumente[pose.instrument];
  const lage = gurt?.lage[bild];
  const instrument = lage
    ? use(
        `instrument-${pose.instrument}`,
        gurt.svg,
        mal(gurt.welt ? schieben(0, -e.versatz) : e.rumpf, lage),
      )
    : '';

  const g = [];
  if (e.seite) {
    g.push(arm('r'), bein('r'), bein('l'), rumpf, schmuck, kopf, arm('l'));
  } else {
    // Greifhand: Arm liegt hinter dem Hals des Instruments, nur die Finger davor
    const greift = SEITEN.filter((s) => pose.arme[s].finger && instrument);
    const vorn = SEITEN.filter((s) => pose.arme[s].vorn && !greift.includes(s));
    g.push(teilUse('schritt', e.rumpf), ...SEITEN.map(bein));
    for (const s of SEITEN)
      g.push(vorn.includes(s) || greift.includes(s) ? teil(ober(s), A[s].m[0]) : arm(s));
    if (pose.ansicht === 'hinten') g.push(instrument, rumpf, schmuck, kopf);
    else g.push(rumpf, schmuck, kopf, ...greift.map(armVorn), instrument);
    for (const s of greift) {
      const { finger } = pose.arme[s];
      g.push(use(`hand-${finger}`, rig.haende[finger].svg, A[s].hand));
    }
    g.push(...vorn.map(armVorn));
  }
  return { defs, koerper: `<g transform="${text(e.lage)}">${g.join('')}</g>`, gelenke: e, pose };
}

/** <use>-Verweise durch die Teile ersetzen, damit jedes Zeichenprogramm die Datei öffnen kann. */
export function einbetten({ defs, koerper }) {
  return koerper.replace(
    /<use href="#([^"]+)" transform="([^"]+)"\/>/g,
    (_, n, t) => `<g transform="${t}">${defs.get(n)}</g>`,
  );
}

/** Heller Rand: dieselbe Zeichnung einfarbig und mit breiter Linie. */
export function rand(svg, breite = 9) {
  const ohneNaht = svg.replace(/<clipPath.*?<\/clipPath>/g, '').replace(/ clip-path="[^"]+"/g, '');
  const hell = ohneNaht
    .replace(/fill="(?!none)[^"]+"/g, `fill="${CREME}"`)
    .replace(/stroke="(?!none)[^"]+"/g, `stroke="${CREME}"`)
    .replace(/stroke-width="([\d.]+)"/g, (_, b) => `stroke-width="${+b + 2 * breite}"`);
  return `<g stroke="${CREME}" stroke-width="${2 * breite}" stroke-linejoin="round">${hell}</g>`;
}

/** Fertiges, eigenständiges SVG. `kasten` = [x, y, Breite, Höhe]. */
export function alsSvg(rig, pose, { kasten = [-260, -160, 980, 1720], hell = false, ...o } = {}) {
  const bild = einbetten(zeichnen(rig, pose, o));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${kasten.join(' ')}">${hell ? rand(bild) : ''}${bild}</svg>`;
}

/**
 * Hand oder Fuß an einen Punkt ziehen (Koordinaten der Zeichnung).
 * Verändert die übergebene, aufgelöste Pose.
 */
export function ziehen(rig, pose, teil, s, ziel) {
  const e = rechnen(rig, pose);
  const { j } = e;
  const w = pose[teil][s];
  const lokal = punkt(umkehren(e.lage), ziel);
  const M = teil === 'arme' ? e.arme[s].B : e.beine[s].S;
  const p = teil === 'arme' ? j.arm : j.bein;
  const q = punkt(umkehren(M), lokal);
  // Von der Seite beugen Ellbogen nur nach vorn und Knie nur nach hinten.
  const gewohnt = teil === 'arme' ? 1 : -1;
  const seite = e.seite || !w.u ? gewohnt : Math.sign(w.u);
  const hand = (w.o + w.u + (w.h ?? 0)) | 0;
  let start = teil === 'arme' ? schulter(j, w.o, e.seite) : null;
  if (!start) start = punkt(umkehren(M), e.beine[s].g[0]);
  let b = w;
  for (let i = 0; i < 3; i++) {
    b = beugen(p, start, q, seite, w.laenge);
    if (teil === 'arme') start = schulter(j, kurz(b.o), e.seite);
  }
  w.o = kurz(b.o);
  w.u = b.u;
  if (teil === 'arme') {
    delete w.ziel;
    delete w.finger;
    if (w.hand === 'ballen') w.hand = 'faust';
    if (Math.abs(kurz(hand - w.o - w.u)) < Math.abs(w.h)) w.h = kurz(hand - w.o - w.u);
  }
  return pose;
}

/** Zwischenstand zweier aufgelöster Posen, t von 0 bis 1. */
export function mischen(a, b, t) {
  const p = structuredClone(b);
  const m = (x, y) => x + kurz(y - x) * t;
  for (const k of ['kopf', 'rumpf']) p[k] = m(a[k], b[k]);
  for (const k of ['hoehe', 'griff', 'schlag']) p[k] = a[k] + (b[k] - a[k]) * t;
  for (const s of SEITEN) {
    for (const k of ['o', 'h']) p.arme[s][k] = m(a.arme[s][k], b.arme[s][k]);
    p.arme[s].u = a.arme[s].u + (b.arme[s].u - a.arme[s].u) * t;
    delete p.arme[s].ziel;
    for (const k of ['o', 'u', 'f'])
      p.beine[s][k] = a.beine[s][k] + (b.beine[s][k] - a.beine[s][k]) * t;
  }
  return p;
}
