/** Zeichnet die Arme am Instrument (data-spielarm, gebaut mit tools/figuren/rig/instrument.py). */
export const GRAD = 180 / Math.PI;
export const dreh = ([x, y], grad) => {
  const [c, s] = [Math.cos(grad / GRAD), Math.sin(grad / GRAD)];
  return [x * c - y * s, x * s + y * c];
};
export const winkel = (von, nach) => Math.atan2(nach[1] - von[1], nach[0] - von[0]) * GRAD;
export const abstand = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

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
export function beuge(schulter, handgelenk, ober, unter) {
  const d = abstand(schulter, handgelenk);
  const k = Math.max(1, d / (ober + unter) + 0.004);
  const a = (ober * k) ** 2;
  const l = (a - (unter * k) ** 2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, a - l * l));
  const [ux, uy] = [(handgelenk[0] - schulter[0]) / d, (handgelenk[1] - schulter[1]) / d];
  return [schulter[0] + ux * l - uy * h * -1, schulter[1] + uy * l - ux * h];
}
