import { KANTE, NS, WURF, geschnitten, schwarz } from './schere.js';

/* Ganze Zeichnungen als Papier: macht papierdateien.mjs einmal je Bündel, die Dateien in shared/brand bleiben, wie sie sind */

const teileVon = (d) => (d.match(/[Mm]/g) ?? []).length;
const zf = (n) => {
  const x = Math.sin(n * 127.1 + 3.7) * 43758.5453;
  return x - Math.floor(x);
};
/** Fransen mit der Schere: Zacken rund um die Form */
const fransen = (d, weite, aus, ein) => {
  const m = document.createElementNS(NS, 'path');
  m.setAttribute('d', d);
  const l = m.getTotalLength();
  const n = Math.round(l / weite / 2) * 2;
  const p = Array.from({ length: n }, (_, i) =>
    m.getPointAtLength((l * (i + (zf(i) - 0.5) * 0.5)) / n),
  ).map((q) => [q.x, q.y]);
  const cx = p.reduce((s, q) => s + q[0], 0) / n;
  const cy = p.reduce((s, q) => s + q[1], 0) / n;
  const zacken = p.map(([x, y], i) => {
    const [[ax, ay], [bx, by]] = [p[(i + n - 3) % n], p[(i + 3) % n]];
    const q = Math.hypot(by - ay, ax - bx) || 1;
    let [nx, ny] = [(by - ay) / q, (ax - bx) / q];
    if (nx * (x - cx) + ny * (y - cy) < 0) [nx, ny] = [-nx, -ny];
    const s = i % 2 ? aus * (0.55 + 0.9 * zf(i + 50)) : -ein * zf(i + 90);
    const schief = i % 2 ? (zf(i + 7) - 0.5) * aus * 0.9 : 0;
    return [x + nx * s - ny * schief, y + ny * s + nx * schief];
  });
  return `M${zacken.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L')}Z`;
};

/** Wollmaus: ein Blatt mit Fransen, Schatten als zweites Blatt, Gesicht und Fundsachen bleiben */
function muff(svg) {
  const k = svg.viewBox.baseVal;
  const breit = k.width > 600;
  const [weite, aus, ein] = breit ? [17, 15, 5] : [13, 13, 4];
  let umriss;
  for (const c of svg.querySelectorAll('clipPath path')) {
    const d = c.getAttribute('d');
    if (c.getBBox().width > k.width * 0.4) {
      umriss = fransen(geschnitten(d, 3), weite, aus, ein);
      c.setAttribute('d', umriss);
    } else c.setAttribute('d', geschnitten(d, 1));
  }
  let rand = false;
  for (const e of [...svg.querySelectorAll('path')]) {
    if (e.closest('clipPath')) continue;
    const d = e.getAttribute('d');
    const b = e.getBBox();
    const koerper = e.closest('[data-teil="koerper"]');
    const innen = e.closest('[clip-path]');
    const voll = b.width > k.width * 0.4 && b.height > k.height * 0.45;
    if (schwarz(e.getAttribute('fill')) && voll && !innen) {
      if (rand) e.remove();
      else {
        rand = true;
        e.setAttribute('fill', KANTE);
        e.setAttribute('d', umriss);
        e.setAttribute('stroke', KANTE);
        e.setAttribute('stroke-width', breit ? 9 : 8);
      }
    } else if (koerper && teileVon(d) > 3) e.remove();
    else if (koerper && innen && b.width < k.width * 0.25 && b.height < k.height * 0.3) e.remove();
    else if (koerper && innen && voll)
      e.setAttribute(
        'd',
        e === e.parentNode.firstElementChild
          ? umriss
          : fransen(geschnitten(d, 4), weite * 1.2, aus * 0.8, ein),
      );
    else {
      const gross = Math.max(b.width, b.height) > 150;
      e.setAttribute('d', geschnitten(d, koerper ? (gross ? 4 : 2.2) : 1.1));
    }
  }
}

/** Rauchfahne des Vulkans: ausgeschnittene Scheiben statt Kringel */
const fahne = (rauch, farbe) => {
  rauch.replaceChildren(
    ...Array.from({ length: 7 }, (_, i) => {
      const e = document.createElementNS(NS, 'path');
      const r = 15 + i * 7;
      const punkte = Array.from({ length: 11 }, (__, j) => {
        const w = (j / 11) * 2 * Math.PI;
        const q = r * (0.92 + 0.16 * zf(i * 11 + j));
        return `${(-12 - i * 34 + q * Math.cos(w)).toFixed(1)} ${(-232 - i * 23 + q * 0.85 * Math.sin(w)).toFixed(1)}`;
      });
      e.setAttribute('d', `M${punkte.join('L')}Z`);
      e.setAttribute('fill', farbe);
      e.style.filter = `drop-shadow(4px 5px 0 ${WURF})`;
      return e;
    }),
  );
};
/** Helle Kante rund um eine Gruppe, für Baumkronen aus vielen Blättern */
const SAUM = [
  [1.5, 0],
  [-1.5, 0],
  [0, 1.5],
  [0, -1.5],
]
  .map(([x, y]) => `drop-shadow(${x}px ${y}px 0 #a9b596)`)
  .join(' ');

/** Landschaft oder Element der Bibliothek: Tinte weg, Flächen gerade geschnitten, große Flächen als eigene Lage */
function ding(svg) {
  const k = svg.viewBox.baseVal;
  const land = k.width > 1500;
  const nacht = /nacht/.test(svg.querySelector('title')?.textContent ?? '');
  const q = land ? 1 : Math.max(k.width, k.height) / 300;
  const tol = land ? 2.2 : 1.5 * q;
  const stil = (e, a) => e.closest(`[${a}]`)?.getAttribute(a);
  svg.querySelectorAll('#milane,#wind').forEach((e) => e.remove());
  if (land) svg.querySelectorAll('.rauch').forEach((e) => fahne(e, nacht ? '#31554a' : '#7a6468'));
  for (const e of [...svg.querySelectorAll('path,rect,circle,ellipse')]) {
    if (e.closest('clipPath,mask,defs') || (land && e.closest('.rauch'))) continue;
    const d = e.getAttribute('d');
    const b = e.getBBox();
    const g = Math.max(b.width, b.height);
    const n = d ? teileVon(d) : 1;
    const fuellung = stil(e, 'fill') ?? '#000';
    const strich = stil(e, 'stroke') ?? 'none';
    const voll = fuellung !== 'none';
    // Die Schrift auf dem Ortsschild
    const schrift = land && b.x > 1650 && b.y > 785 && b.y + b.height < 870 && n > 5;
    if (!schrift) {
      if (voll && n > 5 && strich === 'none') {
        e.remove();
        continue;
      }
      const tinte = voll && schwarz(fuellung) && strich === 'none' && land;
      if (tinte && (n > 1 || b.width * b.height > 9000 || (d ?? '').length / Math.max(g, 1) > 6)) {
        e.remove();
        continue;
      }
      if (
        !voll &&
        strich !== 'none' &&
        +(stil(e, 'stroke-width') ?? 1) < 3 * q &&
        g < 60 * q &&
        !e.closest('.wappen-tag,.wappen-nacht')
      ) {
        e.remove();
        continue;
      }
      if (d) e.setAttribute('d', geschnitten(d, Math.min(tol, Math.max(0.3 * q, g * 0.02))));
    }
    if (voll && schwarz(strich)) {
      if (land && g < 130) {
        e.setAttribute('stroke', 'none');
        e.parentNode.style.filter = SAUM;
      } else {
        e.setAttribute('stroke', KANTE);
        e.setAttribute('stroke-width', (land ? 1.6 : 2) * q);
      }
    }
    if (voll && strich === 'none' && !schwarz(fuellung) && land && g > 500) {
      if (e.closest('#himmel,#gestirn')) continue;
      e.setAttribute('stroke', '#7f9a86');
      e.setAttribute('stroke-width', 2);
      e.style.filter = `drop-shadow(0 -5px 0 ${WURF})`;
    }
  }
  if (!land) svg.style.filter = `drop-shadow(3px 4px 0 ${WURF})`;
}

/** Festivalbühne: Tinte und Haarstriche weg, große Teile mit gedeckter Kante; Logo und Lavabilder behalten ihre Zeichnung */
function buehne(svg) {
  svg.querySelectorAll('#milane').forEach((e) => e.remove());
  for (const e of [...svg.querySelectorAll('path,rect,circle,ellipse')]) {
    if (e.closest('clipPath,mask,defs,symbol,#wortmarke,.logo')) continue;
    const d = e.getAttribute('d');
    const b = e.getBBox();
    const g = Math.max(b.width, b.height);
    const stil = (a) => e.closest(`[${a}]`)?.getAttribute(a);
    const fuellung = stil('fill') ?? '#000';
    const strich = stil('stroke') ?? 'none';
    const voll = fuellung !== 'none';
    const n = d ? teileVon(d) : 1;
    if ((voll && n > 6 && strich === 'none') || (!voll && g < 45)) e.remove();
    else {
      if (d) e.setAttribute('d', geschnitten(d, Math.min(2.2, Math.max(0.4, g * 0.02))));
      if (voll && schwarz(strich)) {
        e.setAttribute('stroke', '#7f9a86');
        e.setAttribute('stroke-width', 1.4);
      }
    }
  }
}

/** Die spielende Band auf der Bühne: jede Person ein eigenes Blatt */
function band(svg) {
  for (const wer of ['schlagzeuger', 'gitarrist', 'bassistin', 'saengerin']) {
    const e = svg.querySelector(`#${wer}`);
    if (!e) throw new Error(`${wer} fehlt in der Band`);
    e.style.filter = [
      [6, 0],
      [-6, 0],
      [0, 6],
      [0, -6],
    ]
      .map(([x, y]) => `drop-shadow(${x}px ${y}px 0 ${KANTE})`)
      .concat(`drop-shadow(18px 24px 0 ${WURF})`)
      .join(' ');
  }
}

/** Nachgezeichnetes mit schwarzem Grundblatt (Katze, Tasse): Grundblatt und lange Striche werden zur Schnittkante */
function tinte(svg) {
  const k = svg.viewBox.baseVal;
  const q = Math.max(k.width, k.height) / 300;
  const mass = svg.getScreenCTM().inverse();
  for (const e of [...svg.querySelectorAll('path')]) {
    if (e.closest('clipPath,mask,defs')) continue;
    const m = mass.multiply(e.getScreenCTM());
    const f = Math.hypot(m.a, m.b);
    const b = e.getBBox();
    const g = Math.max(b.width, b.height) * f;
    // Auf weißem Fell braucht die Kante einen dunkleren Papierton
    if (schwarz(e.closest('[fill]')?.getAttribute('fill')) && g > 0.13 * k.width)
      e.setAttribute('fill', '#a2957a');
    e.setAttribute('d', geschnitten(e.getAttribute('d'), Math.max(0.3, g * 0.008) / f));
  }
  svg.style.filter = `drop-shadow(${3 * q}px ${4 * q}px 0 ${WURF})`;
}

export const ARTEN = { muff, ding, buehne, band, tinte };
/** SVG-Text als Papier; data-fertig sagt schneide(), dass hier nichts mehr zu tun ist */
export const alsPapier = (text, art) => {
  const huelle = document.body.appendChild(document.createElement('div'));
  huelle.innerHTML = text;
  const svg = huelle.querySelector('svg');
  ARTEN[art](svg);
  svg.setAttribute('data-fertig', '');
  const neu = new XMLSerializer().serializeToString(svg);
  huelle.remove();
  return neu;
};
