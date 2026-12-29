/**
 * Hände am Instrument: rechnet aus Griff und Anschlag die Haltung beider Arme.
 *
 *   setzePoseFrontal(svg, { spiel: { griff: 0.4, schlag: -1 } });
 *   setzePoseFrontal(svg, spielen('gitarrist', sekunde));
 *
 * Von der Seite: spiel.von = 'links' (Greifhand vorn) oder 'rechts' (Schlaghand vorn). Die Profile blicken nach links; für
 * 'rechts' das Bild spiegeln (scaleX(-1)), dann bleibt die Gitarre rechtshändig.
 *
 * spiel: { griff: 0 (am Korpus) bis 1 (am Sattel), schlag: -1 (über den Saiten) bis 1 (darunter),
 *   zupf: [0…1, 0…1] Zeige- und Mittelfinger der Schlaghand am Bass, hals: Neigung des Halses in Grad (positiv = höher), x, y: Versatz, finger: [0…1] je Finger angehoben,
 *   links: false, rechts: false (Arm bleibt frei) }
 * Die Maße stehen im SVG (data-spiel, gebaut mit tools/figuren/rig/instrument.py).
 */
const GRAD = 180 / Math.PI;
const dreh = ([x, y], grad) => {
  const [c, s] = [Math.cos(grad / GRAD), Math.sin(grad / GRAD)];
  return [x * c - y * s, x * s + y * c];
};
const winkel = (von, nach) => Math.atan2(nach[1] - von[1], nach[0] - von[0]) * GRAD;
const abstand = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

/**
 * Zeichnet einen Arm neu, dessen Ellbogen und Handgelenk an den gegebenen Punkten liegen.
 * Verkürzt sich ein Glied, weil es auf den Betrachter zeigt, bleiben Breite und runde Enden erhalten.
 */
export function legeArm(gruppen, ellbogen, handgelenk, handwinkel, schulter) {
  for (const gruppe of gruppen) {
    const [S, E, H] = JSON.parse(gruppe.dataset.punkte);
    // Hängt der Arm am Körper, setzt seine Innenseite an der Achsel an (Punkte mit !), sonst steht er frei
    const frei = ellbogen[0] > S[0] + 0.32 * abstand(S, E);
    const lagen = { ober: [S, E, schulter ?? S, ellbogen], unter: [E, H, ellbogen, handgelenk] };
    for (const pfad of gruppe.querySelectorAll('[data-glied]')) {
      const [a0, b0, a, b] = lagen[pfad.dataset.glied];
      const [ruhe, jetzt] = [abstand(a0, b0), abstand(a, b)];
      const [ux, uy] = [(b[0] - a[0]) / jetzt, (b[1] - a[1]) / jetzt];
      const stellen = pfad.dataset.p.split(' ').filter((q) => q[0] !== '!' || !frei);
      const punkte = stellen.map((q) => {
        if (q[0] === '!') return q.slice(1).split(',').map(Number);
        const [t, n] = q.split(',').map(Number);
        const l = t < 0 ? t * ruhe : t > 1 ? jetzt + (t - 1) * ruhe : t * jetzt;
        return [a[0] + ux * l - uy * n, a[1] + uy * l + ux * n];
      });
      const d = punkte.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L');
      pfad.setAttribute('d', `M${d}${pfad.hasAttribute('data-zu') ? 'Z' : ''}`);
    }
    for (const g of gruppe.querySelectorAll('[data-am]')) {
      const drehung = winkel(ellbogen, handgelenk) - winkel(E, H);
      g.setAttribute(
        'transform',
        g.dataset.am === 'hand'
          ? `translate(${handgelenk}) rotate(${handwinkel})`
          : `translate(${handgelenk}) rotate(${drehung}) translate(${-H[0]} ${-H[1]})`,
      );
    }
    // Von hinten geht der Unterarm nur dann ohne Linie in den Ellbogen über, wenn der Rumpf nicht dazwischen liegt
    for (const g of gruppe.querySelectorAll('[data-naht-ab]')) {
      const offen = abstand(ellbogen, handgelenk) > 0.6 * abstand(E, H);
      if (offen && ellbogen[0] > g.dataset.nahtAb) g.removeAttribute('display');
      else g.setAttribute('display', 'none');
    }
  }
}

/** Ellbogen im Profil: aus der Länge beider Glieder, nach hinten unten gebeugt. */
function beuge(schulter, handgelenk, ober, unter) {
  const d = abstand(schulter, handgelenk);
  const k = Math.max(1, d / (ober + unter) + 0.004);
  const a = (ober * k) ** 2;
  const l = (a - (unter * k) ** 2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, a - l * l));
  const [ux, uy] = [(handgelenk[0] - schulter[0]) / d, (handgelenk[1] - schulter[1]) / d];
  return [schulter[0] + ux * l - uy * h * -1, schulter[1] + uy * l - ux * h];
}

/** Legt Instrument, Gurt und beide Arme; ohne spiel verschwinden sie, und die gewöhnlichen Arme sind zu sehen. */
export function setzeSpiel(svg, spiel) {
  const vorhanden = [...svg.querySelectorAll('[data-spiel]')];
  if (!vorhanden.length) return;
  const zeige = (e, an) => {
    if (an) e.removeAttribute('display');
    else e.setAttribute('display', 'none');
  };
  // Im Profil gibt es zwei Fassungen: von links (Greifhand vorn) und von rechts (Schlaghand vorn)
  const von = spiel?.von ?? 'links';
  const sichtbar = (e) => Boolean(spiel) && (!e.dataset.von || e.dataset.von === von);
  const waehle = (auswahl) => {
    const alle = [...svg.querySelectorAll(auswahl)];
    for (const e of alle) zeige(e, sichtbar(e));
    return alle.filter(sichtbar);
  };
  const [instrument] = waehle('[data-spiel]');
  const gurte = waehle('[data-gurt]');
  const arme = {};
  for (const seite of ['links', 'rechts']) {
    arme[seite] = waehle(`[data-spielarm="${seite}"]`);
    // links: false oder rechts: false lässt den Arm frei, etwa zum Winken
    const spielt = Boolean(spiel) && spiel[seite] !== false;
    if (!spielt) for (const g of arme[seite]) zeige(g, false);
    const teil = seite === von ? 'nah' : 'fern';
    for (const g of svg.querySelectorAll(
      `[data-teil="oberarm_${seite}"], [data-teil="oberarm_${teil}"]`,
    ))
      zeige(g, !spielt);
  }
  if (!instrument) return;
  const mass = JSON.parse(instrument.dataset.spiel);
  const { griff = 0.55, schlag = 0, hals = 0, x = 0, y = 0, finger = [], zupf = [] } = spiel;
  const ort = [mass.ort[0] + x, mass.ort[1] + y];
  const bild = (p) => [0, 1].map((i) => mass.achsen.reduce((s, a, j) => s + a[i] * (p[j] ?? 0), 0));
  const zuBild = (p) => dreh(bild(p), -hals).map((v, i) => v + ort[i]);
  instrument
    .querySelector('[data-lage]')
    .setAttribute('transform', `translate(${ort}) rotate(${-hals})`);
  const stelle = mass.von + 62 + (mass.bis - mass.von - 94) * griff;
  const profil = Boolean(mass.schulter);
  const griffstelle = instrument.querySelector('[data-griffstelle]');
  const [sx, sy] = profil ? bild([stelle, 0, mass.griff[2]]) : [stelle, 0];
  griffstelle.setAttribute('transform', `translate(${sx.toFixed(2)} ${sy.toFixed(2)})`);
  for (const f of griffstelle.children) {
    const hoch = finger[f.dataset.finger - 1] ?? 0;
    const gehoben = profil
      ? `translate(${(-6 * hoch).toFixed(2)} ${(3 * hoch).toFixed(2)})`
      : `translate(0 ${(8.4 * hoch).toFixed(2)}) scale(1 ${1 - 0.3 * hoch})`;
    f.setAttribute('transform', hoch ? gehoben : '');
  }
  // Schlaghand am Bass: Zeige- (1) und Mittelfinger (2) ziehen durch die Saite
  for (const f of [...arme.rechts].flatMap((g) => [...g.querySelectorAll('[data-zupf]')])) {
    const { zupf: nummer, px, py } = f.dataset;
    f.setAttribute('transform', `rotate(${(20 * (zupf[nummer - 1] ?? 0)).toFixed(1)} ${px} ${py})`);
  }
  for (const gurt of gurte) {
    const { start, zug, knopf } = JSON.parse(gurt.dataset.gurt);
    for (const p of gurt.children) p.setAttribute('d', `M${start}Q${zug} ${zuBild(knopf)}`);
  }
  const links = zuBild([stelle + mass.griff[0], mass.griff[1], mass.griff[2]]);
  const [ax, ay, az] = mass.schlag;
  const rechts = zuBild([ax - 4 * schlag, ay + 20 * schlag, az]);
  const drehung = mass.handwinkel + hals - 9 * schlag;
  if (profil) {
    const [S, E, H] = JSON.parse(arme.links[0].dataset.punkte);
    const lege = (gruppen, ziel, w) => {
      const e = beuge(mass.schulter, ziel, abstand(S, E), abstand(E, H));
      legeArm(gruppen, e, ziel, w, mass.schulter);
    };
    lege(arme.links, links, -hals);
    lege(arme.rechts, rechts, drehung);
    return;
  }
  const [el, er] = mass.ellbogen;
  // Ellbogen der Greifhand: drei Lagen für Griff 0, 0,5 und 1, dazwischen weich
  const g2 = griff * griff;
  const lage = [1 - 3 * griff + 2 * g2, 4 * griff - 4 * g2, 2 * g2 - griff];
  const greifend = [0, 1].map(
    (i) => lage.reduce((s, l, j) => s + l * el[j][i], 0) + 0.4 * [x, y][i],
  );
  const schlagend = er.map((v, i) => v + (rechts[i] - mass.ruhe[i]) * 0.25);
  const spiegel = ([a, b]) => [-a, b];
  legeArm(arme.links, greifend, links, -hals);
  legeArm(arme.rechts, spiegel(schlagend), spiegel(rechts), drehung);
}

/** Spielweise je Person: Schläge je Minute, Weite des Anschlags, Kopf- und Körperbewegung, Griffe je Takt. */
export const SPIELART = {
  gitarrist: {
    tempo: 116,
    weite: 0.8,
    kopf: 3.2,
    koerper: 1.4,
    hals: 2.2,
    griffe: [0.3, 0.3, 0.62, 0.46],
  },
  // Ruhig und tief im Takt: zupft Achtel im Wechsel von Zeige- und Mittelfinger, die Hand bleibt fast liegen
  bassistin: {
    tempo: 116,
    weite: 0.12,
    zupfen: true,
    kopf: 2,
    koerper: 2.2,
    hals: 1.4,
    griffe: [0.42, 0.42, 0.7, 0.2],
  },
};

const weich = (x) => {
  const k = Math.min(1, Math.max(0, x));
  return k * k * (3 - 2 * k);
};

/**
 * Haltung beim Spielen zu einem Zeitpunkt in Sekunden, für alle Ansichten (von: siehe oben).
 * Abschlag auf dem Schlag, Aufschlag dazwischen; die Greifhand wechselt kurz vor dem Taktanfang, dabei heben sich die Finger.
 */
export function spielen(figur, t, { von } = {}) {
  const art = SPIELART[figur] ?? SPIELART.gitarrist;
  const schlaege = (t * art.tempo) / 60;
  const p = schlaege * 2 * Math.PI;
  const takt = Math.floor(schlaege / 4);
  const imTakt = schlaege - takt * 4;
  const griffe = (n) =>
    art.griffe[((n % art.griffe.length) + art.griffe.length) % art.griffe.length];
  const [hier, danach] = [griffe(takt), griffe(takt + 1)];
  const wechsel = weich((imTakt - 3.4) / 0.55);
  const gehoben = hier === danach ? 0 : Math.sin(Math.PI * wechsel);
  // Der erste Schlag im Takt ist der weiteste, jeder vierte Aufschlag fällt fast aus
  const weite = art.weite * [1, 0.82, 0.92, 0.7][Math.floor(imTakt)];
  const federn = (1 - Math.cos(p)) / 2;
  // Ein Finger holt weich aus und zieht dann rasch durch
  const zug = (versatz) => {
    const q = (((schlaege + versatz) % 1) + 1) % 1;
    return q < 0.75
      ? -0.7 * weich(q / 0.75)
      : -0.7 + 1.5 * weich((q - 0.75) / 0.12) - 0.8 * weich((q - 0.88) / 0.12);
  };
  return {
    kopf: art.kopf * (federn - 0.4),
    oberkoerper: art.koerper * Math.sin(p / 4),
    y: 3 * federn,
    spiel: {
      griff: hier + (danach - hier) * wechsel,
      schlag: -weite * Math.cos(p),
      hals: art.hals * Math.sin(p / 4 + 0.6),
      finger: [0, 1, 2, 3].map((i) =>
        Math.max(gehoben, 0.55 * Math.max(0, Math.sin(p / 2 + i * 1.9)) ** 6),
      ),
      ...(art.zupfen && { zupf: [zug(0), zug(0.5)] }),
      ...(von && { von }),
    },
  };
}
