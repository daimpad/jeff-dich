/*
 * Scherenschnitt: macht aus einer Strichzeichnung farbiges Papier. Schwarze Umrisse werden helle Schnittkanten, Kurven werden
 * zu geraden Schnitten, feine Textur fällt weg. Arbeitet am fertigen SVG im Browser.
 */
export const KANTE = '#efe6cf';
export const WURF = '#06110d';

const hell = (farbe) => {
  const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(farbe ?? '');
  if (!m) return farbe === 'black' ? 0 : 1;
  const h = m[1].length === 3 ? [...m[1]].map((z) => z + z).join('') : m[1];
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  return 0.3 * r + 0.59 * g + 0.11 * b;
};
export const schwarz = (farbe) => hell(farbe) < 0.085;

/** Punkte so ausdünnen, dass die Linie höchstens um tol abweicht (Douglas-Peucker) */
const duenne = (p, tol) => {
  if (p.length < 3) return p;
  const [a, b] = [p[0], p.at(-1)];
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  const l = Math.hypot(dx, dy);
  let [weit, wo] = [0, 0];
  for (let i = 1; i < p.length - 1; i++) {
    const [x, y] = [p[i][0] - a[0], p[i][1] - a[1]];
    const d = l < 1e-6 ? Math.hypot(x, y) : Math.abs(x * dy - y * dx) / l;
    if (d > weit) [weit, wo] = [d, i];
  }
  return weit <= tol
    ? [a, b]
    : [...duenne(p.slice(0, wo + 1), tol).slice(0, -1), ...duenne(p.slice(wo), tol)];
};
export const NS = 'http://www.w3.org/2000/svg';
const ZAHL = '(-?(?:\\d+\\.?\\d*|\\.\\d+)(?:e-?\\d+)?)';
const ANFANG = new RegExp(`^m\\s*${ZAHL}[\\s,]*${ZAHL}([^]*)$`);
/** Teilzüge eines Pfads als Punktfolgen; relative Anfänge rechnet der Browser über die Gesamtlänge um */
const zuege = (d) => {
  const mass = document.createElementNS(NS, 'path');
  const teile = d.match(/[Mm][^Mm]*/g) ?? [];
  let davor = '';
  return teile.map((teil) => {
    let start = '';
    if (teil[0] === 'm' && davor) {
      mass.setAttribute('d', davor);
      const e = mass.getPointAtLength(mass.getTotalLength());
      const [, x, y, rest] = teil.match(ANFANG);
      start = `M${e.x + +x} ${e.y + +y}${/^[\s,]*[-\d.]/.test(rest) ? 'l' : ''}${rest}`;
    } else start = teil;
    davor = start;
    mass.setAttribute('d', start);
    const l = mass.getTotalLength();
    return {
      l,
      zu: /z\s*$/i.test(teil),
      punkt: (s) => mass.setAttribute('d', start) ?? mass.getPointAtLength(s),
    };
  });
};
const SCHNITTE = new Map();
/** d mit geraden Schnitten, Abweichung höchstens tol */
export const geschnitten = (d, tol) => {
  const name = `${tol.toFixed(2)}${d}`;
  if (SCHNITTE.has(name)) return SCHNITTE.get(name);
  const neu = zuege(d)
    .map(({ l, zu, punkt }) => {
      if (!l) return '';
      const n = Math.max(2, Math.min(260, Math.ceil(l / Math.max(tol * 0.8, 0.4))));
      const p = Array.from({ length: n + 1 }, (_, i) => punkt((l * i) / n)).map((q) => [q.x, q.y]);
      let k = duenne(p, tol);
      // Geschlossene Formen in zwei Hälften, sonst fällt Anfang gleich Ende zusammen
      if (zu) {
        const h = Math.floor(n / 2);
        k = [...duenne(p.slice(0, h + 1), tol).slice(0, -1), ...duenne(p.slice(h), tol)];
      }
      if (k.length < 2) return '';
      return `M${k.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}${zu ? 'Z' : ''}`;
    })
    .join('');
  SCHNITTE.set(name, neu);
  return neu;
};

const ALT = new WeakMap();
const ORT = ['x', 'y', 'width', 'height', 'd', 'fill', 'stroke', 'stroke-width'];
/**
 * Ein Element zuschneiden. fest: Bildpunkte je Einheit, sonst am Bildschirm gemessen. kante: Farbe der Schnittkante.
 * Was sich seit dem letzten Mal nicht geändert hat, bleibt liegen.
 */
export function schneide(el, { fest, kante = KANTE, wurf = true, tol = 2.6 } = {}) {
  const alt = ALT.get(el);
  if (alt && ORT.every((a) => el.getAttribute(a) === alt.neu[a])) return;
  const roh = Object.fromEntries(
    ORT.map((a) => [a, alt && el.getAttribute(a) === alt.neu[a] ? alt.roh[a] : el.getAttribute(a)]),
  );
  for (const a of ORT)
    if (roh[a] === null) el.removeAttribute(a);
    else el.setAttribute(a, roh[a]);
  el.style.filter = '';
  el.style.display = '';
  const m = el.getScreenCTM();
  const px = fest ?? Math.hypot(m.a, m.b);
  const stil = (a) => el.closest(`[${a}]`)?.getAttribute(a);
  const fuellung = stil('fill') ?? '#000';
  const strich = stil('stroke') ?? 'none';
  const breite = +(stil('stroke-width') ?? 1) * px;
  const voll = fuellung !== 'none';
  const linie = strich !== 'none';
  const b = el.getBBox();
  const [w, h] = [b.width * px, b.height * px];
  const gross = Math.max(w, h);
  const fertig = () => {
    ALT.set(el, { roh, neu: Object.fromEntries(ORT.map((a) => [a, el.getAttribute(a)])) });
  };
  const weg = () => {
    el.style.display = 'none';
    fertig();
  };
  const d = roh.d;
  const teile = d ? (d.match(/[Mm]/g) ?? []).length : 1;
  if (!voll && linie) {
    // Halme, Haarrisse, Glanzlichter: auf Papier gibt es sie nicht
    const paar = el.nextElementSibling;
    const rohr =
      schwarz(strich) &&
      paar?.getAttribute('stroke') &&
      !schwarz(paar.getAttribute('stroke')) &&
      (ALT.get(paar)?.roh.d ?? paar.getAttribute('d')) === d;
    if (rohr) {
      el.setAttribute('stroke', kante);
      const innen = +(ALT.get(paar)?.roh['stroke-width'] ?? paar.getAttribute('stroke-width'));
      el.setAttribute('stroke-width', innen + 5 / px);
      if (wurf) el.style.filter = `drop-shadow(${7 / px}px ${9 / px}px 0 ${WURF})`;
    } else if (breite < 7 && (gross / teile < 70 || breite < 3)) return weg();
    else if (schwarz(strich)) el.setAttribute('stroke-width', Math.min(breite, 6) / px);
  }
  if (voll) {
    if (teile > 5 && gross > 0 && !linie && teile * 14 > gross / 6) return weg();
    if (linie && schwarz(strich)) {
      el.setAttribute('stroke', kante);
      el.setAttribute('stroke-width', Math.min(2.6, breite * 0.7) / px);
      if (wurf && gross > 26) {
        const s = gross > 420 ? 10 : gross > 130 ? 7 : 4;
        el.style.filter = `drop-shadow(${s / px}px ${(s * 1.25) / px}px 0 ${WURF})`;
      }
    }
  }
  if (d && !/NaN/.test(d)) {
    const t = Math.min(tol * 2.4, Math.max(0.5, gross * 0.016));
    el.setAttribute('stroke-linejoin', 'miter');
    el.setAttribute('d', geschnitten(d, Math.max(0.05, t / px)));
  }
  fertig();
}
