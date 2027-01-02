/**
 * Augen, Brauen und Mund der beweglichen Figuren, für alle Ansichten.
 *
 *   setzePoseFrontal(svg, { gesicht: { blick_x: 0.5, lid: 0.3, auf: 0.4 } });
 *   setzePose(svg, { gesicht: gesichtBei('gitarrist', t, { spur }) });
 *
 * Der gezeichnete Kopf bleibt, wie er ist: Seine Punkte werden in kleinen Zonen weich verschoben (Brauen, Lippen,
 * Kinn). Nur Augenöffnung, Pupille, Lider und Mundinneres liegen als eigene Ebene darüber. Die Maße dazu stehen je
 * Kopf in data-gesicht, siehe tools/figuren/rig/gesicht.py.
 *
 * Werte des Gesichts, 0 = Ruhe:
 *   lid, lid_links, lid_rechts    0 bis 1 geschlossen, bis -0.3 aufgerissen
 *   glotz                         0 bis 1 Glubschaugen: Die Augen quellen rund hervor, die Pupillen werden klein
 *   unterlid                      0 bis 1, zum Beispiel beim Lächeln
 *   blick_x, blick_y              -1 bis 1, im Bild nach rechts und nach unten (Seite: x positiv = nach vorn)
 *   braue, braue_links, …_rechts  -1 bis 1 heben; zorn -1 bis 1 neigt die inneren Enden nach unten
 *   auf, ober                     0 bis 1 Unterlippe mit Kiefer senken, Oberlippe heben
 *   breit, rund, winkel           Mund breiter, gerundet, Mundwinkel hoch
 *   zaehne, zunge                 0 bis 1 sichtbar
 *   strahlen                      0 bis 1, nur Köpfe mit mund.band: Lächeln als weißes Band, das auch beim Sprechen stehen bleibt
 */

const klemme = (v, a, b) => Math.min(b, Math.max(a, v));
const weich = (t) => {
  const k = klemme(t, 0, 1);
  return k * k * (3 - 2 * k);
};
const misch = (a, b, t) => a + (b - a) * t;

/** y auf einer Punktfolge mit steigendem x. */
function hoeheBei(kurve, x) {
  const n = kurve.length - 1;
  if (x <= kurve[0][0]) return kurve[0][1];
  if (x >= kurve[n][0]) return kurve[n][1];
  const i = kurve.findIndex((p) => p[0] >= x);
  const [a, b] = [kurve[i - 1], kurve[i]];
  return misch(a[1], b[1], (x - a[0]) / (b[0] - a[0] || 1));
}

/** Punktfolge gleichmäßig in x abtasten, mit weichem Verlauf (Catmull-Rom). */
function glatt(kurve, je = 4) {
  const o = [];
  const n = kurve.length - 1;
  for (let i = 0; i < n; i++) {
    const p = [kurve[Math.max(i - 1, 0)], kurve[i], kurve[i + 1], kurve[Math.min(i + 2, n)]];
    for (let k = 0; k < je; k++) {
      const t = k / je;
      o.push(
        [0, 1].map(
          (c) =>
            p[1][c] +
            0.5 *
              t *
              (p[2][c] -
                p[0][c] +
                t *
                  (2 * p[0][c] -
                    5 * p[1][c] +
                    4 * p[2][c] -
                    p[3][c] +
                    t * (3 * (p[1][c] - p[2][c]) + p[3][c] - p[0][c]))),
        ),
      );
    }
  }
  return [...o, kurve[n]];
}

/** Gewicht einer Zone: innen 1, am Rand weich auf 0. */
const zone = ([cx, cy], [rx, ry], x, y) =>
  1 - weich((Math.hypot((x - cx) / rx, (y - cy) / ry) - 0.45) / 0.55);

/** Um Glubschaugen herum weichen Lidfalten und Schminke nach außen, sonst lägen sie quer über dem Auge. */
function platzFuerAugen(mass, g) {
  const glotz = klemme(g.glotz ?? 0, 0, 1);
  if (!glotz) return () => [0, 0];
  const umriss = (a) => {
    const [xs, ys] = [0, 1].map((i) => [...a.oben, ...a.unten].map((p) => p[i]));
    const [l, r, o, u] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
    return [(l + r) / 2, (o + u) / 2, (r - l) / 2, (u - o) / 2];
  };
  const augen = Object.values(mass.augen ?? {}).map((a) => [
    umriss(a),
    umriss(glubsch(a, glotz, g.gross)),
  ]);
  return (x, y) => {
    let [dx, dy] = [0, 0];
    for (const [[cx, cy, rx, ry], [, , gx, gy]] of augen) {
      const weg = Math.hypot((x - cx) / gx, (y - cy) / gy);
      const w = 1 - weich((weg - 0.9) / 1.1);
      if (!w) continue;
      dx += 0.5 * w * (gx - rx) * klemme((x - cx) / rx, -1, 1);
      dy += w * (gy - ry) * klemme((y - cy) / ry, -1, 1);
    }
    return [dx, dy];
  };
}

/** Die Band und die Fabelwesen behalten ihre gezeichneten Augen, historische Figuren bleiben behutsam dargestellt. */
const EIGENE_AUGEN = new Set([
  ...['saengerin', 'gitarrist', 'bassistin', 'schlagzeuger'],
  ...['wuschelfigur', 'baerenfigur', 'festivalfigur', 'dreadfigur', 'elfe', 'grossauge'],
  ...['mausefallenkraemer', 'auswanderer', 'auswanderin', 'auswanderkind'],
]);
export const hatGrosseAugen = (figur) => !EIGENE_AUGEN.has(figur);

/** Dümmlicher Normalzustand, je Figur fest: Mund leicht offen oder klein und geschlossen. null: eigenes Gesicht */
export function standardgesicht(figur) {
  if (!hatGrosseAugen(figur)) return null;
  const offen = wuerfel(figur, 77) < 0.5;
  return {
    // doof: Im Profil ist der Mundwinkel lächelnd gezeichnet, dort muss er weiter herunter
    ...{ doof: 1, lid: 0.16, zorn: -0.9, braue: 0.9, braue_links: 0.4 },
    ...(offen ? { auf: 0.6, rund: 0.4, winkel: -1.4 } : { rund: 0.9, breit: -0.9, winkel: -0.8 }),
  };
}

/** Hektischer Blick beim Sprechen: springt von links nach rechts, mal schneller, mal langsamer. */
export function hektischerBlick(figur, t) {
  const n = Math.floor(t / 0.16 + wuerfel(figur, 78) * 9);
  // Ab und zu bleibt der Blick einen Schritt länger stehen
  const m = wuerfel(figur, n + 900) < 0.3 ? n - 1 : n;
  return [(m % 2 ? 1 : -1) * (0.7 + 0.3 * wuerfel(figur, m + 700)), 0];
}

/** Vergrößerte Augen gelten in jeder Stimmung, Glubschaugen kommen obendrauf. */
function mitGrossenAugen(svg, mass, g) {
  if (!g || !hatGrosseAugen(svg.dataset.figur)) return g;
  const lage = Object.values(mass.augen ?? {})
    .map((a) => [a.oben[0][0], a.oben[a.oben.length - 1][0]])
    .sort((a, b) => a[0] - b[0]);
  const gross = lage.length > 1 ? Math.max(1, lage[1][0] - lage[0][1]) : 40;
  return { ...g, gross, glotz: 0.68 + 0.32 * klemme(g.glotz ?? 0, 0, 1) };
}

/** Verschiebung jedes Punktes im Kopf. seite: -1 gehört zur Oberlippe, 1 zur Unterlippe, 0 nach Lage. */
export function verformung(mass, g) {
  const { mund, brauen = {} } = mass;
  const schub = platzFuerAugen(mass, g);
  return (x, y, seite = 0) => {
    let [dx, dy] = schub(x, y);
    for (const [name, b] of Object.entries(brauen)) {
      const w = zone(b.mitte, b.radius, x, y);
      if (!w) continue;
      const heben = (g.braue ?? 0) + (g[`braue_${name}`] ?? 0);
      const neigung = (g.zorn ?? 0) * klemme(((x - b.mitte[0]) / b.radius[0]) * b.innen, -1, 1);
      dy += w * b.hub * (neigung - heben);
    }
    if (!mund) return [dx, dy];
    if (mund.profil) {
      const w = zone(mund.mitte, mund.radius, x, y);
      return [
        dx + w * mund.vor * ((g.breit ?? 0) * 0.5 - (g.rund ?? 0)),
        dy - zone(mund.ecke, mund.eckradius, x, y) * ((g.winkel ?? 0) - 2.6 * (g.doof ?? 0)) * 4,
      ];
    }
    const linie = mund.linie;
    const [x0, x1] = [linie[0][0], linie[linie.length - 1][0]];
    const u = (x - x0) / (x1 - x0);
    const aussen = Math.max(0, x0 - x, x - x1);
    const abstand = y - hoeheBei(linie, x);
    const unten = seite ? seite > 0 : abstand > 0;
    const rund = g.rund ?? 0;
    const k = klemme(u, 0, 1);
    // Öffnung über die Breite: in der Mitte voll, an den Winkeln 0, gerundet enger
    const profil =
      Math.sin(Math.PI * k) ** (0.75 + (mund.flach ? -0.3 : 0.9) * rund) *
      (1 + (g.schief ?? 0) * (2 * k - 1));
    const senken = (g.auf ?? 0) * mund.weite;
    const band = (g.strahlen ?? 0) * (mund.band ?? 0);
    if (unten) {
      const c = weich(abstand / mund.unten);
      const [k0, k1] = mund.kinn;
      const seitlich = x < x0 ? weich((x - k0) / (x0 - k0)) : weich((k1 - x) / (k1 - x1));
      dy += senken * ((1 - c) * profil + c * 0.42 * seitlich) + band * (1 - c) * profil;
    } else {
      // Lippen als Linien wölben sich beim Runden auch nach oben, sonst entsteht ein Dreieck
      const ober = (g.ober ?? 0) + (mund.flach ? 0.8 * rund * klemme(2 * (g.auf ?? 0), 0, 1) : 0);
      dy -= ober * mund.weite * 0.4 * profil * (1 - weich(-abstand / mund.oben));
    }
    const [r0, r1] = mund.rand ?? [14, 14];
    const nah =
      (1 - weich(aussen / (x < x0 ? r0 : r1))) * (1 - weich(Math.abs(abstand) / (mund.nah ?? 16)));
    const breite = (x1 - x0) / 2;
    const enger = mund.enger?.[k < 0.5 ? 0 : 1] ?? 1;
    dx += (2 * k - 1) * breite * nah * (0.12 * (g.breit ?? 0) - 0.24 * rund * enger);
    dy -= (g.winkel ?? 0) * mund.weite * 0.4 * nah * (2 * k - 1) ** 2;
    if (mund.flach && rund) {
      // Geschwungene Mundlinien strecken sich beim Runden, sonst läuft der Mund spitz nach unten zu
      const sehne = misch(linie[0][1], linie[linie.length - 1][1], k);
      const hub = hoeheBei(linie, (x0 + x1) / 2) - (linie[0][1] + linie[linie.length - 1][1]) / 2;
      dy += rund * mund.flach * nah * (sehne + hub - hoeheBei(linie, x));
    }
    return [dx, dy];
  };
}

const zahl = (v) => String(Math.round(v * 100) / 100);
const vieleck = (p) => `M${p.map((q) => `${zahl(q[0])} ${zahl(q[1])}`).join('L')}Z`;
const zug = (p) => `M${p.map((q) => `${zahl(q[0])} ${zahl(q[1])}`).join('L')}`;

/** Pfad einmal zerlegen: feste Textstücke und die Koordinaten dazwischen. */
const ZERLEGT = new WeakMap();
function zerlege(pfad) {
  let z = ZERLEGT.get(pfad);
  if (z) return z;
  const ruhe = pfad.getAttribute('d') ?? '';
  const texte = [];
  const werte = [];
  let ende = 0;
  for (const m of ruhe.matchAll(/-?(?:\d+\.?\d*|\.\d+)/g)) {
    texte.push(ruhe.slice(ende, m.index));
    werte.push(Number(m[0]));
    ende = m.index + m[0].length;
  }
  z = { ruhe, texte, werte, schluss: ruhe.slice(ende) };
  ZERLEGT.set(pfad, z);
  return z;
}

function verformePfad(pfad, feld) {
  const { texte, werte, schluss, ruhe } = zerlege(pfad);
  if (!feld) {
    if (pfad.getAttribute('d') !== ruhe) pfad.setAttribute('d', ruhe);
    return;
  }
  let d = '';
  for (let i = 0; i < werte.length; i += 2) {
    const [x, y] = [werte[i], werte[i + 1]];
    const [dx, dy] = feld(x, y);
    // Ein Minuszeichen kann das Trennzeichen ersetzt haben, deshalb immer mit Leerzeichen
    d += `${texte[i]} ${zahl(x + dx)}${texte[i + 1]} ${zahl(y + dy)}`;
  }
  pfad.setAttribute('d', d + schluss);
}

/** Glubschauge: Die Öffnung wächst aus der gezeichneten Form zum runden Auge, um ihre Mitte. */
function glubsch(auge, k, gross) {
  const [a, b] = [auge.oben[0][0], auge.oben[auge.oben.length - 1][0]];
  const halb = (b - a) / 2;
  const mx = (a + b) / 2;
  const xs = Array.from({ length: 13 }, (_, i) => -Math.cos((Math.PI * i) / 12));
  const hoehen = xs.map((u) => [
    hoeheBei(auge.oben, mx + u * halb),
    hoeheBei(auge.unten, mx + u * halb),
  ]);
  const my = (Math.min(...hoehen.map((h) => h[0])) + Math.max(...hoehen.map((h) => h[1]))) / 2;
  const hoch = (Math.max(...hoehen.map((h) => h[1])) - Math.min(...hoehen.map((h) => h[0]))) / 2;
  // Große runde Augen wachsen weniger als schmale
  const rundlich = hoch > halb * 0.8;
  // Im Standardgesicht stoßen zwei vergrößerte Augen nicht aneinander
  const platz = gross ? halb + gross * 0.42 : Infinity;
  const weit = Math.min(platz, halb * (gross ? (rundlich ? 1.32 : 1.58) : rundlich ? 1.18 : 1.34));
  const rand = (seite) =>
    xs.map((u, i) => [
      mx + u * misch(halb, weit, k),
      misch(hoehen[i][seite], my + (seite ? 1 : -1) * weit * 1.04 * Math.sqrt(1 - u * u), k),
    ]);
  const [oben, unten] = [rand(0), rand(1)];
  const [px, py, prx, pry] = auge.pupille;
  const klein = misch(1, Math.min(1, (weit * 0.3) / Math.max(prx, pry)), k);
  const iris =
    auge.iris &&
    auge.iris.map((r) => r * misch(1, Math.min(1, (weit * 0.5) / Math.max(...auge.iris)), k));
  const mitte = [misch(px, mx + (px - mx) * 0.35, k), misch(py, my, k)];
  return {
    ...auge,
    oben,
    unten,
    iris,
    pupille: [...mitte, prx * klein, pry * klein],
    glanz: auge.glanz && auge.glanz.map((v) => v * klein),
    licht: auge.licht && auge.licht.map((v) => v * klein),
    blick: [0, 1].map((i) => misch(auge.blick[i], Math.sign(auge.blick[i]) * weit * 0.45, k)),
    punkt: false,
    ...(auge.lidlinie && { lidlinie: oben, unterstrich: unten }),
  };
}

/** Ein Auge: Öffnung, Iris und Pupille auf die Öffnung begrenzt, Lider als Haut mit Lidlinie. */
export function augeForm(gezeichnet, name, g, feld) {
  const glotz = klemme(g.glotz ?? 0, 0, 1);
  const auge = glotz ? glubsch(gezeichnet, glotz, g.gross) : gezeichnet;
  const seitlich = g.blick_x ?? 0;
  const tief = g.blick_y ?? 0;
  // Runde Augen mit gezeichnetem Rand (fest) bleiben in ihrem Umriss
  const zu = klemme((g.lid ?? 0) + (g[`lid_${name}`] ?? 0), auge.fest ? 0 : -0.3, 1);
  // Das Oberlid folgt dem Blick nach unten, wie bei echten Augen
  const lid = zu < 0 ? zu : misch(tief > 0 ? tief * 0.3 : tief * 0.1, 1, zu);
  const verschoben = (kurve) =>
    glatt(kurve).map(([x, y]) => {
      const [dx, dy] = auge.fest || glotz ? [0, 0] : feld(x, y);
      return [x + dx, y + dy];
    });
  const oben = verschoben(auge.oben);
  const unten = verschoben(auge.unten);
  const [xa, xb] = [oben[0][0], oben[oben.length - 1][0]];
  const xs = Array.from({ length: 25 }, (_, i) =>
    misch(xa, xb, (1 - Math.cos((Math.PI * i) / 24)) / 2),
  );
  // Im Profil ist der Lidstrich länger als die Öffnung. Er wandert als Ganzes in die Linie des geschlossenen Auges
  const strich =
    auge.lidlinie &&
    [verschoben(auge.lidlinie), verschoben(auge.zu)].reduce((offen, zu) =>
      offen.map(([x, y]) => [x, misch(y, hoeheBei(zu, x), lid)]),
    );
  const geschlossen = auge.zu && verschoben(auge.zu);
  const teile = xs.map((x) => {
    const [o, u] = [hoeheBei(oben, x), hoeheBei(unten, x)];
    const unterlid = u - (u - o) * 0.3 * klemme(g.unterlid ?? 0, 0, 1);
    // zu: eigene Linie des geschlossenen Auges, sonst ein Anteil der Öffnung
    const schluss = auge.zu ? hoeheBei(geschlossen, x) : misch(o, u, auge.schluss ?? 0.8);
    let oberlid = lid < 0 ? o + lid * (u - o) * 0.35 : misch(o, schluss, lid);
    if (strich) oberlid = klemme(hoeheBei(strich, x), o, u);
    return { x, o, u, oberlid, unterlid: misch(unterlid, schluss, weich((lid - 0.55) / 0.45)) };
  });
  const oberkante = teile.map((t) => [t.x, t.oberlid]);
  const unterkante = teile.map((t) => [t.x, Math.max(t.oberlid, t.unterlid)]);
  const rund = (cx, cy, rx, ry, dreh = 0) =>
    vieleck(
      Array.from({ length: 28 }, (_, i) => {
        const w = (i / 28) * 2 * Math.PI;
        const [a, b] = [rx * Math.cos(w), ry * Math.sin(w)];
        const x = klemme(cx + a * Math.cos(dreh) - b * Math.sin(dreh), xa, xb);
        const [o, u] = [hoeheBei(oberkante, x), hoeheBei(unterkante, x)];
        return [x, klemme(cy + a * Math.sin(dreh) + b * Math.cos(dreh), o, Math.max(o, u))];
      }),
    );
  const [px, py, prx, pry] = auge.pupille;
  const cx = px + seitlich * auge.blick[0];
  const cy = py + tief * auge.blick[1];
  const offen = lid < 0.97;
  const [glx, gly, glr] = auge.glanz ?? [0, 0, 0];
  const [randOben, randUnten] = auge.aussen ?? [0, 0];
  let wimpern = oberkante.map(([x, y]) => [x, y - randOben]);
  let unterlinie = unterkante.map(([x, y]) => [x, y + randUnten]);
  if (strich) {
    wimpern = strich;
    const treffen = auge.falte ? 0 : weich((lid - 0.4) / 0.6);
    unterlinie = glatt(auge.unterstrich).map(([x, y]) => [
      x,
      misch(y, hoeheBei(wimpern, x), treffen),
    ]);
  }
  return {
    grund: vieleck([...oben, ...unten.slice().reverse()]),
    weiss: offen ? vieleck([...oberkante, ...unterkante.slice().reverse()]) : '',
    iris: auge.iris && offen ? rund(cx, cy, ...auge.iris) : '',
    licht:
      auge.licht && offen
        ? rund(cx + auge.licht[0], cy + auge.licht[1], auge.licht[2], auge.licht[3])
        : '',
    pupille: offen ? rund(cx, cy, prx, pry) : '',
    glanz:
      glr && offen
        ? rund(cx + glx, cy + gly, glr, glr * (auge.glanzhoch ?? 1), auge.glanzdreh)
        : '',
    lid: lid > 0.01 ? vieleck([...oben, ...oberkante.slice().reverse()]) : '',
    unterlid: vieleck([...unten, ...unterkante.slice().reverse()]),
    // Augen ohne Lidrand (punkt) bekommen die Linie erst beim Schließen
    wimpern: auge.punkt && lid < 0.6 ? '' : zug(wimpern),
    unterlinie: zug(unterlinie),
    zacken: (auge.zacken ?? [])
      .map(([x, l, neigung = 0]) => {
        const y = hoeheBei(oberkante, x);
        // Nach oben gebogene Wimpern klappen beim Schließen mit dem Lid nach unten
        if (l < 0)
          return vieleck([
            [x - 1.7, y + 1],
            [x + neigung, y + l * (1 - 1.7 * klemme(lid, 0, 1))],
            [x + 1.7, y + 1],
          ]);
        return vieleck([
          [x - 1.3, y - 1],
          [x + 0.2, y + l * (1 - 0.6 * klemme(lid, 0, 1))],
          [x + 1.3, y - 1],
        ]);
      })
      .join(''),
  };
}

/** Mundinneres zwischen Ober- und Unterlippe, dazu Zähne und Zunge. */
export function mundForm(mund, g, feld) {
  const linie = mund.linie;
  const [x0, x1] = [linie[0][0], linie[linie.length - 1][0]];
  const rand = mund.strich ?? 0;
  const punkte = Array.from({ length: 31 }, (_, i) => {
    const x = misch(x0, x1, i / 30);
    const y = hoeheBei(linie, x);
    const [ox, oy] = feld(x, y, -1);
    const [ux, uy] = feld(x, y, 1);
    const spalt = Math.max(0, uy - oy - 2 * rand);
    const mitte = y + (oy + uy) / 2;
    return { u: i / 30, x: x + (ox + ux) / 2, o: mitte - spalt / 2, u2: mitte + spalt / 2 };
  });
  const weite = Math.max(...punkte.map((p) => p.u2 - p.o));
  // Lippen als Linien: Rand oben und unten, bei geschlossenem Mund liegen beide aufeinander
  const oberlinie = zug(punkte.map((p) => [p.x, p.o]));
  if (weite < 0.7) return { hoehle: '', zaehne: '', zunge: '', oberlinie, unterlinie: '' };
  const unterlinie = zug(punkte.map((p) => [p.x, p.u2]));
  const innen = punkte.filter((p) => p.u2 - p.o > 0.15);
  const flaeche = (oben, unten) => vieleck([...innen.map(oben), ...innen.map(unten).reverse()]);
  const zahnhoehe = mund.weite * 0.42 * klemme(g.zaehne ?? 0, 0, 1);
  const band = (mund.band ?? 0) * klemme(g.strahlen ?? 0, 0, 1);
  const zunge = mund.weite * 0.5 * klemme(g.zunge ?? 0, 0, 1);
  return {
    oberlinie,
    unterlinie,
    hoehle: flaeche(
      (p) => [p.x, p.o],
      (p) => [p.x, p.u2],
    ),
    zaehne: band
      ? flaeche(
          (p) => [p.x, p.o],
          (p) => [p.x, Math.min(p.u2, p.o + band)],
        )
      : zahnhoehe
        ? flaeche(
            (p) => [p.x, p.o],
            (p) => [
              p.x,
              p.o + Math.min((p.u2 - p.o) * 0.72, zahnhoehe) * weich(Math.min(p.u, 1 - p.u) / 0.24),
            ],
          )
        : '',
    zunge: zunge
      ? flaeche(
          (p) => [
            p.x,
            Math.max(p.o + (p.u2 - p.o) * 0.35, p.u2 - zunge * Math.sin(Math.PI * p.u) ** 2),
          ],
          (p) => [p.x, p.u2],
        )
      : '',
  };
}

const MASSE = new WeakMap();

const massVon = (kopf) => {
  if (!MASSE.has(kopf)) MASSE.set(kopf, JSON.parse(kopf.dataset.gesicht));
  return MASSE.get(kopf);
};

/** Verschiebung für Teile, die eine andere Steuerung zeichnet, zum Beispiel die Mundhöhle im Profil. */
export const verformungFuer = (svg, g) => {
  const kopf = g && svg.querySelector('[data-gesicht]');
  if (!kopf) return null;
  const mass = massVon(kopf);
  return verformung(mass, mitGrossenAugen(svg, mass, g));
};

/** Gesicht auf ein geladenes Rig anwenden. Ohne Werte erscheint wieder die unveränderte Zeichnung. */
export function setzeGesicht(svg, werte) {
  for (const kopf of svg.querySelectorAll('[data-gesicht]')) {
    const mass = massVon(kopf);
    const g = mitGrossenAugen(svg, mass, werte);
    const feld = g && verformung(mass, g);
    for (const p of kopf.querySelectorAll('[data-verformbar] path')) verformePfad(p, feld);
    const zeige = (auswahl, an) => {
      for (const e of kopf.querySelectorAll(auswahl)) {
        if (an) e.removeAttribute('display');
        else e.setAttribute('display', 'none');
      }
    };
    zeige('[data-lebendig]', g);
    zeige('[data-ruhend]', !g);
    const zahn = kopf.querySelector('[data-zahn]');
    if (zahn) {
      const [x, y] = zahn.dataset.zahn.split(',').map(Number);
      const [dx, dy] = g ? feld(x, y, -1) : [0, 0];
      zahn.setAttribute('transform', `translate(${zahl(dx)} ${zahl(dy)})`);
    }
    if (!g) continue;
    for (const [name, auge] of Object.entries(mass.augen)) {
      const form = augeForm(auge, name, g, feld);
      for (const e of kopf.querySelectorAll(`[data-auge="${name}"] [data-form]`))
        e.setAttribute('d', form[e.dataset.form]);
    }
    if (mass.mund && !mass.mund.profil) {
      const form = mundForm(mass.mund, g, feld);
      for (const e of kopf.querySelectorAll('[data-innen]'))
        e.setAttribute('d', form[e.dataset.innen]);
    }
  }
}

// ---------------------------------------------------------------- Sprechen

/** Mundstellungen der Laute, klein gehalten wie bei ruhigem Sprechen. */
export const LAUTE = {
  ruhe: {},
  m: { breit: -0.15, ober: -0.05 },
  f: { auf: 0.14, ober: 0.22, zaehne: 1 },
  s: { auf: 0.2, ober: 0.15, breit: 0.3, zaehne: 0.9 },
  sch: { auf: 0.22, ober: 0.25, rund: 0.6, zaehne: 0.8 },
  i: { auf: 0.24, ober: 0.12, breit: 0.5, zaehne: 0.7 },
  e: { auf: 0.38, ober: 0.12, breit: 0.3, zaehne: 0.6, zunge: 0.3 },
  a: { auf: 0.72, ober: 0.15, zaehne: 0.45, zunge: 0.55 },
  o: { auf: 0.5, ober: 0.12, rund: 0.75 },
  u: { auf: 0.28, ober: 0.1, rund: 1 },
  l: { auf: 0.34, ober: 0.1, breit: 0.1, zaehne: 0.4, zunge: 0.9 },
  k: { auf: 0.3, ober: 0.08, zaehne: 0.4, zunge: 0.2 },
};
// Reihenfolge zählt: lange Schreibweisen zuerst. Zweiter Wert: Dauer im Verhältnis zu einem Konsonanten
const SCHRIFT = [
  ['sch', [['sch', 1.4]]],
  ['ch', [['k', 1]]],
  ['ck', [['k', 1]]],
  ['ph', [['f', 1]]],
  [
    'ei',
    [
      ['a', 1.2],
      ['i', 1],
    ],
  ],
  [
    'ai',
    [
      ['a', 1.2],
      ['i', 1],
    ],
  ],
  [
    'au',
    [
      ['a', 1.2],
      ['u', 1],
    ],
  ],
  [
    'eu',
    [
      ['o', 1.2],
      ['i', 1],
    ],
  ],
  [
    'äu',
    [
      ['o', 1.2],
      ['i', 1],
    ],
  ],
  ['ie', [['i', 1.9]]],
  ['aa', [['a', 2]]],
  ['oo', [['o', 2]]],
  ['ee', [['e', 2]]],
  ['a', [['a', 1.5]]],
  ['ä', [['e', 1.5]]],
  ['e', [['e', 1.2]]],
  ['i', [['i', 1.3]]],
  ['y', [['u', 1.3]]],
  ['j', [['i', 0.8]]],
  ['o', [['o', 1.5]]],
  ['ö', [['o', 1.4]]],
  ['u', [['u', 1.5]]],
  ['ü', [['u', 1.4]]],
  ['m', [['m', 1.1]]],
  ['b', [['m', 0.9]]],
  ['p', [['m', 1]]],
  ['f', [['f', 1]]],
  ['v', [['f', 1]]],
  ['w', [['f', 1]]],
  ['l', [['l', 0.9]]],
  ['n', [['l', 0.8]]],
  ['d', [['l', 0.7]]],
  ['t', [['l', 0.7]]],
  ['s', [['s', 1]]],
  ['ß', [['s', 1.1]]],
  ['z', [['s', 1.1]]],
  ['x', [['s', 1.2]]],
  ['g', [['k', 0.8]]],
  ['k', [['k', 0.8]]],
  ['q', [['k', 0.8]]],
  ['r', [['k', 0.7]]],
];

/**
 * Lautspur aus geschriebenem Text, gleichmäßig auf die Sprechzeit verteilt. Mundart so schreiben, wie sie klingt.
 * Ergebnis: [{ laut, von, bis }], Zeiten in Sekunden. Eine von Hand gesetzte Spur hat dieselbe Form.
 */
export function lautspur(text, von, bis) {
  const folge = [];
  let rest = text.toLowerCase();
  while (rest) {
    const treffer = SCHRIFT.find(([s]) => rest.startsWith(s));
    if (treffer) folge.push(...treffer[1]);
    else if (/^[,.;:!?–]/.test(rest)) folge.push(['ruhe', 2]);
    rest = rest.slice(treffer ? treffer[0].length : 1);
  }
  while (folge.length && folge[folge.length - 1][0] === 'ruhe') folge.pop();
  const summe = folge.reduce((s, f) => s + f[1], 0) || 1;
  let t = von;
  return folge.map(([laut, dauer]) => {
    const a = t;
    t += (dauer / summe) * (bis - von);
    return { laut, von: a, bis: t };
  });
}

/** Mundstellung zur Zeit t: Nachbarlaute gehen ineinander über, Lippenlaute schließen den Mund ganz. */
export function mundBei(spur, t, kinetik = KINETIK_GRUND) {
  const breite = kinetik.traegheit;
  const summe = {};
  let gewicht = 0;
  let schluss = 0;
  for (const { laut, von, bis } of spur) {
    if (t < von - 2 * breite || t > bis + 2 * breite) continue;
    // Der Mund ist dem Ton etwas voraus
    const s = t + 0.03;
    const w = weich((s - von + breite) / (2 * breite)) * weich((bis + breite - s) / (2 * breite));
    gewicht += w;
    if (laut === 'm') schluss = Math.max(schluss, w);
    for (const [k, v] of Object.entries(LAUTE[laut] ?? {})) summe[k] = (summe[k] ?? 0) + w * v;
  }
  const teiler = Math.max(1, gewicht);
  const g = Object.fromEntries(Object.entries(summe).map(([k, v]) => [k, v / teiler]));
  for (const k of ['auf', 'ober', 'breit'])
    if (g[k]) g[k] *= k === 'breit' ? kinetik.breite : kinetik.mund;
  if (g.auf) g.auf *= 1 - schluss * 0.95;
  return g;
}

// ---------------------------------------------------------------- Eigenart je Person

/**
 * pause: mittlerer Abstand der Lidschläge in Sekunden. schlag: Dauer eines Lidschlags. lid: Ruhelage der Lider.
 * blick: wie weit und wie oft der Blick wandert. braue: wie stark die Brauen beim Sprechen mitgehen.
 * mund, breite: Größe der Mundbewegung. traegheit: weiche Übergänge zwischen Lauten, in Sekunden. schief: Mund öffnet auf einer Seite weiter.
 * grund: Ausdruck, der ohne eigene Angabe bestehen bleibt. kopf: Kopfbewegung beim Sprechen in Grad. doppelt: Anteil doppelter Lidschläge.
 */
const KINETIK_GRUND = {
  pause: 3.8,
  schlag: 0.24,
  lid: 0,
  blick: [0.35, 1.9],
  braue: 0.3,
  mund: 1,
  breite: 1,
  traegheit: 0.05,
  schief: 0,
  kopf: 1.2,
  doppelt: 0.12,
};
export const KINETIK = {
  // Wach und direkt: klare Laute, der Blick bleibt lange beim Gegenüber
  saengerin: {
    pause: 3.4,
    schlag: 0.2,
    blick: [0.3, 2.3],
    braue: 0.45,
    mund: 1.05,
    traegheit: 0.042,
    kopf: 1.6,
  },
  // Lauernd: seltene, langsame Lidschläge, spricht aus einem Mundwinkel, Brauen arbeiten kräftig
  gitarrist: {
    pause: 5.4,
    schlag: 0.34,
    lid: 0.06,
    blick: [0.55, 2.6],
    braue: 0.6,
    mund: 0.82,
    breite: 1.2,
    traegheit: 0.06,
    schief: 0.3,
    kopf: 0.9,
    doppelt: 0,
  },
  // Gelassen: halb gesenkte Lider, kleine Mundbewegung, blinzelt gern doppelt
  bassistin: {
    pause: 4.3,
    schlag: 0.3,
    lid: 0.1,
    blick: [0.45, 3.1],
    braue: 0.25,
    mund: 0.8,
    traegheit: 0.065,
    schief: -0.15,
    kopf: 1,
    doppelt: 0.35,
  },
  // Unruhig: kurze Lidschläge, schneller Blick, große Mundbewegung
  schlagzeuger: {
    pause: 2.6,
    schlag: 0.17,
    blick: [0.5, 1.2],
    braue: 0.5,
    mund: 1.2,
    breite: 1.1,
    traegheit: 0.038,
    kopf: 2.2,
  },
  // Offen und zugewandt: ruhiger Blick, klare Laute, warme Brauen
  tuerkisfigur: {
    pause: 3.6,
    schlag: 0.22,
    blick: [0.3, 2.4],
    braue: 0.4,
    mund: 1.05,
    breite: 1.1,
    kopf: 1.4,
  },
  // Verschmitzt: Blick wandert zur Seite, Mund geht auf einer Seite weiter auf
  elfe: {
    pause: 4.1,
    schlag: 0.26,
    lid: 0.05,
    blick: [0.6, 1.8],
    braue: 0.5,
    mund: 0.95,
    breite: 1.15,
    schief: 0.22,
    kopf: 1.8,
  },
  // Staunend: seltene, kurze Lidschläge, der Blick springt weit
  grossauge: {
    pause: 6.2,
    schlag: 0.2,
    blick: [0.65, 1.3],
    braue: 0.2,
    mund: 1.15,
    traegheit: 0.045,
    kopf: 2,
  },
  // Beobachtend: Blick ruht lange, kleine Mundbewegung, kaum Kopf
  fotofigur: {
    pause: 5,
    schlag: 0.24,
    lid: 0.05,
    blick: [0.4, 3.4],
    braue: 0.3,
    mund: 0.8,
    kopf: 0.7,
  },
  // Nachdenklich: blinzelt oft doppelt, Brauen gehen beim Reden mit
  brillenfigur: {
    pause: 3,
    schlag: 0.2,
    blick: [0.5, 1.6],
    braue: 0.6,
    mund: 0.9,
    kopf: 1.3,
    doppelt: 0.4,
  },
  // Fröhlich und schnell: breiter Mund, viel Kopfbewegung
  pinkfigur: {
    pause: 2.9,
    schlag: 0.18,
    blick: [0.4, 1.5],
    braue: 0.55,
    mund: 1.15,
    breite: 1.25,
    traegheit: 0.04,
    kopf: 2.3,
  },
  // Behäbig: langsame Lidschläge, weiche Übergänge, großer Mund
  wuschelfigur: {
    pause: 4.8,
    schlag: 0.38,
    lid: 0.06,
    blick: [0.4, 2.8],
    braue: 0.35,
    mund: 1.2,
    traegheit: 0.07,
    kopf: 1.5,
  },
  // Rhythmisch: knappe, genaue Laute, der Kopf nickt mit
  rapfigur: {
    pause: 3.8,
    schlag: 0.18,
    blick: [0.35, 1.7],
    braue: 0.5,
    mund: 1.1,
    breite: 1.1,
    traegheit: 0.034,
    kopf: 2.5,
  },
  // Lässig: eine Mundseite führt, der Blick kommt von der Seite
  tollenfigur: {
    pause: 4.5,
    schlag: 0.3,
    lid: 0.08,
    blick: [0.55, 2.6],
    braue: 0.45,
    mund: 0.9,
    schief: 0.28,
    kopf: 1.2,
  },
  // Laut und direkt: große Mundbewegung, fester Blick
  rotfigur: {
    pause: 3.3,
    schlag: 0.19,
    blick: [0.22, 2.2],
    braue: 0.65,
    mund: 1.25,
    breite: 1.1,
    traegheit: 0.042,
    kopf: 2,
  },
  // Ruhig und bestimmt: wenig Kopf, Brauen betonen sparsam
  bartfigur: {
    pause: 4.6,
    schlag: 0.28,
    lid: 0.04,
    blick: [0.28, 3],
    braue: 0.3,
    mund: 0.9,
    traegheit: 0.055,
    kopf: 0.8,
  },
  // Gelassen hinter der Brille: gleichmäßig, breites Lächeln beim Reden
  blondfigur: { pause: 4, schlag: 0.25, blick: [0.45, 2.3], braue: 0.4, breite: 1.3, kopf: 1.1 },
  // Aufgeweckt: schneller Blick, Brauen gehen weit hoch
  lederfigur: { pause: 3.1, schlag: 0.19, blick: [0.5, 1.4], braue: 0.7, mund: 1.05, kopf: 1.7 },
  // Zurückhaltend: schwere Lider, kleiner Mund, langsamer Blick
  baerenfigur: {
    pause: 5.2,
    schlag: 0.36,
    lid: 0.1,
    blick: [0.35, 3.3],
    braue: 0.4,
    mund: 0.85,
    traegheit: 0.065,
    schief: -0.1,
    kopf: 0.9,
  },
  // Vergnügt und schelmisch: schiefer Mund, wache Augen
  festivalfigur: {
    pause: 3.5,
    schlag: 0.21,
    blick: [0.5, 1.9],
    braue: 0.5,
    mund: 1.1,
    breite: 1.15,
    schief: 0.25,
    kopf: 1.9,
  },
  // Einstudiert: seltene, sehr kurze Lidschläge, starrer Blick, kaum Lippenbewegung. Das Strahlen bleibt in jeder Lage stehen
  sickelzahn: {
    pause: 7,
    schlag: 0.15,
    blick: [0.12, 4.2],
    braue: 0.2,
    mund: 0.5,
    breite: 0.4,
    traegheit: 0.045,
    kopf: 0.6,
    doppelt: 0,
    grund: { strahlen: 1, winkel: 0.5 },
  },
  // Blasiert: gesenkte Lider, der Blick sucht den nächsten Spiegel, eine Mundseite führt
  pfauenfigur: {
    pause: 4.4,
    schlag: 0.32,
    lid: 0.12,
    blick: [0.7, 2.1],
    braue: 0.6,
    mund: 0.95,
    breite: 1.15,
    schief: 0.26,
    kopf: 2.1,
    grund: { winkel: 0.4 },
  },
  // Einstudiert schön: langsamer Augenaufschlag, sorgfältig geformte Laute, der Blick hält lange
  spiegelfigur: {
    pause: 4.9,
    schlag: 0.36,
    lid: 0.07,
    blick: [0.42, 2.9],
    braue: 0.35,
    mund: 0.9,
    breite: 0.9,
    traegheit: 0.058,
    schief: -0.08,
    kopf: 1.3,
    grund: { winkel: 0.35 },
  },
  // Leutselig: große Laute, viel Kopf, der Blick geht durch die Runde
  buergermeister: {
    pause: 4.2,
    schlag: 0.28,
    lid: 0.04,
    blick: [0.6, 1.6],
    braue: 0.5,
    mund: 1.1,
    breite: 1.15,
    traegheit: 0.05,
    schief: 0.08,
    kopf: 2.2,
    doppelt: 0.1,
    grund: { winkel: 0.35 },
  },
  // Verbindlich: ruhiger Blick, sparsame, genaue Laute
  sparkassenleitung: {
    pause: 4.6,
    schlag: 0.2,
    lid: 0,
    blick: [0.25, 2.8],
    braue: 0.3,
    mund: 0.85,
    breite: 1,
    traegheit: 0.045,
    schief: 0,
    kopf: 0.9,
    doppelt: 0.05,
    grund: { winkel: 0.25 },
  },
  // Früh auf den Beinen: schwere Lider, gemütlicher Mund
  baecker: {
    pause: 3.6,
    schlag: 0.36,
    lid: 0.12,
    blick: [0.35, 2.6],
    braue: 0.3,
    mund: 0.95,
    breite: 1.1,
    traegheit: 0.062,
    schief: 0.06,
    kopf: 1.3,
    doppelt: 0.25,
    grund: { winkel: 0.4 },
  },
  // Zupackend: klarer Blick, eine Braue spricht mit
  handwerkerin: {
    pause: 4,
    schlag: 0.2,
    lid: 0,
    blick: [0.4, 2],
    braue: 0.6,
    mund: 1.05,
    breite: 1,
    traegheit: 0.044,
    schief: 0.14,
    kopf: 1.5,
    doppelt: 0.08,
    grund: { winkel: 0.25 },
  },
  // Lebhaft: Brauen und Kopf erklären mit
  lehrer: {
    pause: 3.1,
    schlag: 0.22,
    lid: 0,
    blick: [0.55, 1.5],
    braue: 0.75,
    mund: 1.05,
    breite: 0.95,
    traegheit: 0.042,
    schief: 0,
    kopf: 2.3,
    doppelt: 0.15,
    grund: { winkel: 0.2 },
  },
  // Zugewandt: langer Blick, weiche Laute
  altenpfleger: {
    pause: 3.7,
    schlag: 0.27,
    lid: 0.03,
    blick: [0.25, 3],
    braue: 0.4,
    mund: 0.9,
    breite: 1,
    traegheit: 0.058,
    schief: 0,
    kopf: 1.5,
    doppelt: 0.12,
    grund: { winkel: 0.4 },
  },
  // Trocken und souverän: schwere Lider, sparsamer Mund, lange gehaltener Blick, dann ein Seitenblick
  oma: {
    pause: 4.2,
    schlag: 0.42,
    lid: 0.14,
    blick: [0.75, 3.2],
    braue: 0.8,
    mund: 0.8,
    breite: 0.95,
    traegheit: 0.075,
    schief: -0.16,
    kopf: 1.1,
    doppelt: 0.2,
    grund: { winkel: 0.25 },
  },
  // Neugierig: weit offene Augen, schneller springender Blick, viel Kopf
  tierforscherin: {
    pause: 2.1,
    schlag: 0.16,
    lid: 0,
    blick: [0.95, 1.1],
    braue: 1.05,
    mund: 1.05,
    breite: 0.9,
    traegheit: 0.034,
    schief: 0.08,
    kopf: 2.8,
    doppelt: 0.35,
    grund: { winkel: 0.45 },
  },
  // Überwältigt: reißt Augen und Brauen auf, der Mund bleibt offen stehen, der Blick springt allem hinterher
  punkfan: {
    pause: 1.7,
    schlag: 0.13,
    lid: 0,
    blick: [0.9, 0.9],
    braue: 1.5,
    mund: 1.3,
    breite: 1.05,
    traegheit: 0.028,
    schief: -0.12,
    kopf: 3.4,
    doppelt: 0.5,
    grund: { winkel: 0.55 },
  },
  // Hingerissen: schwere, lange Lidschläge, Blick nach oben, plötzlich ein sehr breites Lachen
  corefan: {
    pause: 3.4,
    schlag: 0.46,
    lid: 0.1,
    blick: [0.5, 2.6],
    braue: 1.15,
    mund: 1.18,
    breite: 1.2,
    traegheit: 0.07,
    schief: 0.1,
    kopf: 2.6,
    doppelt: 0.15,
    grund: { winkel: 0.6 },
  },
  // Majestätisch: langsame Lider, große Laute, Blick von oben herab
  direktorin: {
    pause: 4.6,
    schlag: 0.4,
    lid: 0.08,
    blick: [0.4, 3.4],
    braue: 0.9,
    mund: 1.25,
    breite: 1.1,
    traegheit: 0.066,
    schief: 0,
    kopf: 1.6,
    doppelt: 0.1,
    grund: { winkel: 0.15 },
  },
  // Herzhaft: weiter Mund, wacher Blick durch den Raum
  wirtin: {
    pause: 3.2,
    schlag: 0.21,
    lid: 0,
    blick: [0.65, 1.4],
    braue: 0.55,
    mund: 1.2,
    breite: 1.15,
    traegheit: 0.044,
    schief: 0.05,
    kopf: 2,
    doppelt: 0.1,
    grund: { winkel: 0.4 },
  },
  // Trocken: ruhiger Blick, ein Mundwinkel lacht
  baeuerin: {
    pause: 4.8,
    schlag: 0.26,
    lid: 0.05,
    blick: [0.35, 2.7],
    braue: 0.35,
    mund: 0.88,
    breite: 1,
    traegheit: 0.055,
    schief: 0.2,
    kopf: 1,
    doppelt: 0.05,
    grund: { winkel: 0.25 },
  },
  // Wortkarg: seltene Lidschläge, kaum Lippenbewegung
  bauer: {
    pause: 5.6,
    schlag: 0.34,
    lid: 0.08,
    blick: [0.45, 3.4],
    braue: 0.25,
    mund: 0.7,
    breite: 1.05,
    traegheit: 0.068,
    schief: -0.1,
    kopf: 0.8,
    doppelt: 0.05,
    grund: { winkel: 0.15 },
  },
  // Aufmerksam: der Blick wandert weit und bleibt dann stehen
  foersterin: {
    pause: 4.4,
    schlag: 0.22,
    lid: 0,
    blick: [0.65, 2.5],
    braue: 0.4,
    mund: 0.95,
    breite: 1,
    traegheit: 0.048,
    schief: 0,
    kopf: 1.2,
    doppelt: 0.08,
    grund: { winkel: 0.3 },
  },
  // Laut gewohnt: kräftige Laute, zusammengekniffene Augen
  steinbrucharbeiter: {
    pause: 4.1,
    schlag: 0.25,
    lid: 0.09,
    blick: [0.35, 2.2],
    braue: 0.5,
    mund: 1.2,
    breite: 1.05,
    traegheit: 0.05,
    schief: 0,
    kopf: 1.7,
    doppelt: 0.08,
    grund: { winkel: 0.2 },
  },
  // Hellwach: der kleine Runde sieht alles, große Laute unter dem Zwirbelbart
  'polizist-1': {
    pause: 3.1,
    schlag: 0.18,
    lid: 0,
    blick: [0.85, 1.6],
    braue: 0.95,
    mund: 1.15,
    breite: 1.1,
    traegheit: 0.04,
    schief: 0.08,
    kopf: 1.9,
    doppelt: 0.1,
    grund: { winkel: 0.25 },
  },
  // Verträumt: der Lange schaut weit weg, blinzelt langsam und doppelt
  'polizist-2': {
    pause: 4.4,
    schlag: 0.36,
    lid: 0.05,
    blick: [0.9, 3.4],
    braue: 0.7,
    mund: 0.85,
    breite: 0.85,
    traegheit: 0.075,
    schief: -0.08,
    kopf: 2.2,
    doppelt: 0.35,
    grund: { winkel: 0.3 },
  },
  // Bestimmt: gerader Blick, klare Laute
  polizistin: {
    pause: 4.3,
    schlag: 0.19,
    lid: 0,
    blick: [0.25, 2.6],
    braue: 0.45,
    mund: 0.98,
    breite: 1,
    traegheit: 0.042,
    schief: -0.06,
    kopf: 1.1,
    doppelt: 0.04,
    grund: { winkel: 0.2 },
  },
  // Hellwach: schnelle Lider, kräftige Laute
  feuerwehrfrau: {
    pause: 3.3,
    schlag: 0.17,
    lid: 0,
    blick: [0.5, 1.7],
    braue: 0.45,
    mund: 1.12,
    breite: 1.05,
    traegheit: 0.04,
    schief: 0,
    kopf: 1.8,
    doppelt: 0.08,
    grund: { winkel: 0.3 },
  },
  // Ruhig und warm: langsamer Blick, der Bart bewegt sich wenig
  feuerwehrmann: {
    pause: 4.5,
    schlag: 0.3,
    lid: 0.05,
    blick: [0.35, 2.8],
    braue: 0.4,
    mund: 0.85,
    breite: 1.1,
    traegheit: 0.06,
    schief: 0.06,
    kopf: 1.2,
    doppelt: 0.12,
    grund: { winkel: 0.35 },
  },
  // Beruhigend: gleichmäßige Lider, weiche Laute
  sanitaeter: {
    pause: 3.9,
    schlag: 0.26,
    lid: 0,
    blick: [0.3, 2.4],
    braue: 0.3,
    mund: 0.9,
    breite: 1,
    traegheit: 0.055,
    schief: 0,
    kopf: 1.1,
    doppelt: 0.06,
    grund: { winkel: 0.3 },
  },
  // Flink: kurze Lidschläge, wendiger Blick
  sanitaeterin: {
    pause: 2.9,
    schlag: 0.17,
    lid: 0,
    blick: [0.55, 1.3],
    braue: 0.5,
    mund: 1,
    breite: 0.95,
    traegheit: 0.038,
    schief: 0.05,
    kopf: 1.7,
    doppelt: 0.15,
    grund: { winkel: 0.3 },
  },
  // Unbekümmert: gleichmäßig und offen
  'buerger-1': {
    pause: 3.8,
    schlag: 0.24,
    lid: 0,
    blick: [0.4, 2],
    braue: 0.35,
    mund: 1,
    breite: 1,
    traegheit: 0.05,
    schief: 0,
    kopf: 1.3,
    doppelt: 0.1,
    grund: { winkel: 0.3 },
  },
  // Nachdenklich: gesenkte Lider, der Blick schweift ab
  'buerger-2': {
    pause: 4.6,
    schlag: 0.31,
    lid: 0.07,
    blick: [0.65, 2.8],
    braue: 0.3,
    mund: 0.82,
    breite: 0.95,
    traegheit: 0.06,
    schief: 0,
    kopf: 1.1,
    doppelt: 0.12,
    grund: { winkel: 0.15 },
  },
  // Freundlich wach: Brauen heben sich beim Zuhören
  'buerger-3': {
    pause: 3.4,
    schlag: 0.21,
    lid: 0,
    blick: [0.4, 1.8],
    braue: 0.6,
    mund: 1,
    breite: 1,
    traegheit: 0.046,
    schief: 0,
    kopf: 1.5,
    doppelt: 0.12,
    grund: { winkel: 0.35 },
  },
  // Gemächlich: schwere Lider, brummelt
  'buerger-4': {
    pause: 4.9,
    schlag: 0.39,
    lid: 0.13,
    blick: [0.4, 3.2],
    braue: 0.4,
    mund: 0.78,
    breite: 1.05,
    traegheit: 0.072,
    schief: 0.14,
    kopf: 0.9,
    doppelt: 0.2,
    grund: { winkel: 0.15 },
  },
  // Entspannt: langsamer Blick, breites Lächeln
  'buerger-5': {
    pause: 4.2,
    schlag: 0.29,
    lid: 0.05,
    blick: [0.4, 2.6],
    braue: 0.35,
    mund: 0.95,
    breite: 1.15,
    traegheit: 0.056,
    schief: -0.08,
    kopf: 1.4,
    doppelt: 0.1,
    grund: { winkel: 0.4 },
  },
  // Neugierig: hört genau hin, der Kopf geht mit
  'buerger-6': {
    pause: 3.1,
    schlag: 0.24,
    lid: 0,
    blick: [0.55, 1.6],
    braue: 0.6,
    mund: 0.92,
    breite: 0.95,
    traegheit: 0.05,
    schief: 0.06,
    kopf: 2,
    doppelt: 0.15,
    grund: { winkel: 0.3 },
  },
  // Aufgeweckt: große Augen, schnelle Laute
  'kind-1': {
    pause: 2.6,
    schlag: 0.16,
    lid: 0,
    blick: [0.75, 1],
    braue: 0.7,
    mund: 1.15,
    breite: 0.9,
    traegheit: 0.034,
    schief: 0,
    kopf: 2.6,
    doppelt: 0.2,
    grund: { winkel: 0.4 },
  },
  // Schüchtern: der Blick weicht aus, kleine Laute
  'kind-2': {
    pause: 2.9,
    schlag: 0.21,
    lid: 0,
    blick: [0.7, 1.5],
    braue: 0.5,
    mund: 0.8,
    breite: 0.85,
    traegheit: 0.046,
    schief: 0,
    kopf: 1.4,
    doppelt: 0.25,
    grund: { winkel: 0.25 },
  },
  // Gelangweilt: halb geschlossene Lider, kaum Mund
  'crew-1': {
    pause: 5.2,
    schlag: 0.36,
    lid: 0.18,
    blick: [0.5, 3.4],
    braue: 0.2,
    mund: 0.7,
    breite: 1,
    traegheit: 0.066,
    schief: 0.22,
    kopf: 0.7,
    doppelt: 0.05,
    grund: { winkel: 0.05 },
  },
  // Verträumt: hört noch Musik, nickt nach
  'crew-2': {
    pause: 4.8,
    schlag: 0.33,
    lid: 0.14,
    blick: [0.45, 3],
    braue: 0.25,
    mund: 0.75,
    breite: 1,
    traegheit: 0.064,
    schief: -0.1,
    kopf: 2.1,
    doppelt: 0.1,
    grund: { winkel: 0.2 },
  },
  // Vorlaut: schnelle Laute, eine Braue immer oben
  'crew-3': {
    pause: 2.8,
    schlag: 0.17,
    lid: 0.04,
    blick: [0.7, 1.1],
    braue: 0.8,
    mund: 1.2,
    breite: 1.1,
    traegheit: 0.036,
    schief: 0.24,
    kopf: 2.5,
    doppelt: 0.12,
    grund: { winkel: 0.4 },
  },
  // Unbeeindruckt: langer Blick, schiefer Mund
  'crew-4': {
    pause: 5.5,
    schlag: 0.28,
    lid: 0.15,
    blick: [0.3, 3.6],
    braue: 0.55,
    mund: 0.85,
    breite: 1.05,
    traegheit: 0.055,
    schief: -0.28,
    kopf: 0.9,
    doppelt: 0,
    grund: { winkel: 0.1 },
  },
  // Still und wachsam: beobachtet unter der Kapuze hervor
  'crew-5': {
    pause: 4.4,
    schlag: 0.2,
    lid: 0.08,
    blick: [0.7, 2.1],
    braue: 0.35,
    mund: 0.72,
    breite: 0.9,
    traegheit: 0.052,
    schief: 0.1,
    kopf: 0.8,
    doppelt: 0.18,
    grund: { winkel: 0.15 },
  },
  // Bedächtig: seltene, langsame Lidschläge, der Blick wandert weit
  dreadfigur: {
    pause: 5.8,
    schlag: 0.34,
    blick: [0.7, 2.7],
    braue: 0.35,
    mund: 1.05,
    traegheit: 0.06,
    schief: -0.18,
    kopf: 1.6,
  },
  // Kundig und verbindlich: hält den Blick bei der Kundschaft, Brauen und Kopf reden mit
  mausefallenkraemer: {
    pause: 3.4,
    schlag: 0.21,
    blick: [0.3, 2.1],
    braue: 0.6,
    mund: 1.05,
    breite: 1.15,
    kopf: 1.8,
  },
  // Gefasst: ruhiger, weiter Blick, sparsame Laute
  auswanderer: {
    pause: 4.9,
    schlag: 0.27,
    blick: [0.35, 3.1],
    braue: 0.3,
    mund: 0.85,
    traegheit: 0.055,
    kopf: 0.8,
  },
  // Aufmerksam: der Blick geht oft zu den anderen, weiche Laute
  auswanderin: {
    pause: 4.2,
    schlag: 0.24,
    blick: [0.5, 2.3],
    braue: 0.45,
    mund: 0.95,
    breite: 1.05,
    kopf: 1.2,
  },
  // Neugierig: schaut überall hin, spricht schnell und mit dem ganzen Kopf
  auswanderkind: {
    pause: 3.2,
    schlag: 0.18,
    blick: [0.65, 1.2],
    braue: 0.6,
    mund: 1.1,
    traegheit: 0.036,
    kopf: 2.4,
  },
};

/** Zufall mit festem Startwert: gleiche Zeit ergibt immer dasselbe Bild. */
function wuerfel(name, nummer) {
  let h = 2166136261 ^ (nummer * 374761393);
  for (const z of name) h = Math.imul(h ^ z.codePointAt(0), 16777619);
  h = Math.imul(h ^ (h >>> 15), 2246822519);
  h = Math.imul(h ^ (h >>> 13), 3266489917);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

/** Eigenart einer Person. Wer keinen eigenen Eintrag hat, weicht leicht und gleichbleibend vom Mittel ab. */
export function kinetik(figur) {
  if (KINETIK[figur]) return { ...KINETIK_GRUND, ...KINETIK[figur] };
  const etwas = (n, streuung) => 1 + (wuerfel(figur, n) * 2 - 1) * streuung;
  const g = KINETIK_GRUND;
  return {
    ...g,
    pause: g.pause * etwas(1, 0.3),
    schlag: g.schlag * etwas(2, 0.25),
    lid: 0.08 * wuerfel(figur, 3),
    blick: [g.blick[0] * etwas(4, 0.3), g.blick[1] * etwas(5, 0.35)],
    braue: g.braue * etwas(6, 0.5),
    mund: g.mund * etwas(7, 0.18),
    traegheit: g.traegheit * etwas(8, 0.25),
    schief: 0.3 * (wuerfel(figur, 9) - 0.5),
    kopf: g.kopf * etwas(10, 0.4),
  };
}

/** Lidschlag: schnell zu, langsamer wieder auf. */
function lidschlag(figur, t, k) {
  const nummer = Math.floor(t / k.pause);
  let zu = 0;
  for (const n of [nummer - 1, nummer]) {
    const start = (n + 0.15 + 0.6 * wuerfel(figur, n * 3 + 100)) * k.pause;
    const schlaege = wuerfel(figur, n * 3 + 101) < k.doppelt ? [0, k.schlag * 1.25] : [0];
    for (const spaeter of schlaege) {
      const s = (t - start - spaeter) / k.schlag;
      if (s > 0 && s < 1)
        zu = Math.max(zu, s < 0.32 ? weich(s / 0.32) : 1 - weich((s - 0.42) / 0.58));
    }
  }
  return zu;
}

/** Der Blick springt und ruht dann, statt zu gleiten. */
function blickBei(figur, t, k) {
  const [weite, ruhe] = k.blick;
  const ziel = (n) =>
    n % 3 === 0
      ? [0, 0]
      : [
          (wuerfel(figur, n * 2 + 500) * 2 - 1) * weite,
          (wuerfel(figur, n * 2 + 501) - 0.5) * weite * 0.7,
        ];
  const n = Math.floor(t / ruhe);
  const w = weich((t - n * ruhe) / 0.07);
  const [a, b] = [ziel(n - 1), ziel(n)];
  return [misch(a[0], b[0], w), misch(a[1], b[1], w)];
}

/**
 * Lebendiges Gesicht zur Zeit t in Sekunden: Lidschläge, Blicksprünge, dazu Sprechen nach einer Lautspur.
 * blick: fester Blick [x, y] statt wandernder Augen. grund: Ausdruck, auf dem alles aufbaut, zum Beispiel { winkel: 0.4 }.
 */
export function gesichtBei(figur, t, { spur = [], blick, grund: ausdruck = {} } = {}) {
  const k = kinetik(figur);
  const redet = spur.some((l) => t >= l.von && t < l.bis);
  const normal = Object.keys(ausdruck).length ? null : standardgesicht(figur);
  // Beim Sprechen formt allein die Lautspur den Mund
  if (normal && redet) Object.assign(normal, { auf: 0, rund: 0, breit: 0 });
  const grund = { ...k.grund, ...normal, ...ausdruck };
  const mund = mundBei(spur, t, k);
  const zu = lidschlag(figur, t, k);
  const [bx, by] =
    blick ?? (redet && hatGrosseAugen(figur) ? hektischerBlick(figur, t) : blickBei(figur, t, k));
  // Die Brauen folgen der Betonung, also den offenen Vokalen, nur träger als der Mund
  const betont = spur.reduce((s, l) => {
    const m = (l.von + l.bis) / 2;
    return s + (LAUTE[l.laut]?.auf > 0.45 ? Math.max(0, 1 - Math.abs(t - m) / 0.22) : 0);
  }, 0);
  const g = { ...grund };
  for (const [name, wert] of Object.entries(mund)) g[name] = (g[name] ?? 0) + wert;
  g.schief = k.schief;
  g.blick_x = (grund.blick_x ?? 0) + bx;
  g.blick_y = (grund.blick_y ?? 0) + by;
  const ruhe = klemme((grund.lid ?? 0) + k.lid, -0.3, 1);
  g.lid = misch(ruhe, 1, zu);
  g.unterlid = (grund.unterlid ?? 0) + 0.25 * zu;
  g.braue = (grund.braue ?? 0) + k.braue * 0.6 * klemme(betont, 0, 1) - 0.12 * zu;
  return g;
}

/** Kleine Kopfbewegung beim Sprechen in Grad, zur Kopfneigung der Pose addieren. */
export function kopfBeimSprechen(figur, t, spur) {
  if (!spur?.length) return 0;
  const [von, bis] = [spur[0].von, spur[spur.length - 1].bis];
  const an = weich((t - von) / 0.3) * weich((bis + 0.3 - t) / 0.3);
  const k = kinetik(figur);
  return an * k.kopf * (Math.sin(t * 5.1) * 0.6 + Math.sin(t * 8.3 + 1) * 0.4);
}
