// Bewegungen: verändern eine aufgelöste Pose abhängig von der Zeit t (Sekunden).
const welle = (t, dauer, versatz = 0) => Math.sin((t / dauer + versatz) * 2 * Math.PI);
const plus = (w, k, v) => {
  w[k] = (w[k] ?? 0) + v;
};
/** Knie federn: die Füße bleiben am Boden. */
const federn = (p, tiefe) => {
  for (const s of ['l', 'r']) {
    const b = p.beine[s];
    const vz = b.u > 0 ? -1 : 1;
    plus(b, 'o', vz * tiefe);
    plus(b, 'u', -2 * vz * tiefe);
  }
};
const seite = (p) => p.ansicht === 'links' || p.ansicht === 'rechts';

export const BEWEGUNGEN = {
  wippen: {
    titel: 'Wippen',
    passt: () => true,
    los(p, t) {
      p.kopf += 3.5 * welle(t, 1.2);
      p.rumpf += 1.6 * welle(t, 2.4);
      federn(p, 2.6 + 2.6 * welle(t, 0.6));
    },
  },
  headbangen: {
    titel: 'Headbangen',
    passt: () => true,
    los(p, t) {
      const s = welle(t, 0.7);
      p.kopf += seite(p) ? 11 + 15 * s : 13 * welle(t, 1.4);
      p.rumpf += seite(p) ? 4 + 4 * s : 4 * welle(t, 1.4, -0.06);
      federn(p, 4 + 3 * welle(t, 0.7, 0.1));
    },
  },
  winken: {
    titel: 'Arme bewegen',
    passt: () => true,
    los(p, t) {
      for (const [s, v] of [
        ['l', 0],
        ['r', 0.5],
      ]) {
        const w = p.arme[s];
        if (w.finger || w.ziel === 'mund') continue;
        const hoch = Math.abs(w.o) > 55 || Math.abs(w.o + w.u) > 95;
        plus(w, 'o', (hoch ? 6 : 2) * welle(t, 1, v));
        plus(w, 'u', (hoch ? 13 : 3) * welle(t, 1, v - 0.08));
      }
      p.kopf += 3 * welle(t, 2);
    },
  },
  spielen: {
    titel: 'Spielen',
    passt: (p) => Boolean(p.instrument),
    /** Läuft vor dem Auflösen, weil die Hände dem Instrument folgen. */
    vorher(p, t) {
      p.schlag = (p.schlag ?? 0) + 0.5 + 0.5 * welle(t, 0.4);
      p.griff = (p.griff ?? 0) * 0.6 + [0, 0.35, 0.15, 0.55][Math.floor(t / 0.8) % 4];
    },
    los(p, t) {
      if (p.instrument === 'schlagzeug') {
        plus(p.arme.l, 'u', -34 * Math.max(0, welle(t, 0.8)));
        plus(p.arme.r, 'u', 20 * Math.max(0, welle(t, 0.8, 0.5)));
        plus(p.arme.r, 'o', 8 * Math.max(0, welle(t, 0.8, 0.5)));
      } else federn(p, 2.2 + 2.2 * welle(t, 0.8));
      p.kopf += 5 * welle(t, 0.8);
    },
  },
  gehen: {
    titel: 'Gehen',
    passt: seite,
    los(p, t) {
      const schritt = (v) => {
        const a = welle(t, 1.1, v);
        const b = Math.max(0, welle(t, 1.1, v + 0.25));
        return { o: 24 * a + 9 * b, u: -8 - 46 * b, f: -10 * Math.max(0, -a) };
      };
      p.beine.l = schritt(0);
      p.beine.r = schritt(0.5);
      Object.assign(p.arme.l, { o: -24 * welle(t, 1.1), u: 24, h: 0 });
      Object.assign(p.arme.r, { o: 24 * welle(t, 1.1), u: 24, h: 0 });
      p.kopf += 1.5 * welle(t, 0.55);
    },
  },
};

/** Pose zum Zeitpunkt t. `aufloesen` kommt aus figur-rig.js. */
export function bewegen(rig, pose, name, t, aufloesen) {
  const b = BEWEGUNGEN[name];
  const p = structuredClone(pose);
  if (!b || !b.passt(p)) return p;
  b.vorher?.(p, t);
  const q = aufloesen(rig, p);
  b.los(q, t);
  for (const s of ['l', 'r']) delete q.arme[s].ziel;
  return q;
}
