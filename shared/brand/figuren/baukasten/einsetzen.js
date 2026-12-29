// Eine Rig-Figur in eine Seite einsetzen, auf Wunsch mit Bewegung.
import { bewegen } from './bewegung.js';
import { aufloesen, zeichnen } from './figur-rig.js';

let zaehler = 0;

/**
 * Zeichnet die Figur als SVG in `ziel` und gibt eine Aufräumfunktion zurück.
 * Die Bewegung pausiert außerhalb des Sichtfelds und entfällt bei `prefers-reduced-motion`.
 */
export function einsetzen(ziel, rig, pose, { bewegung = '', luft = 20, titel = '' } = {}) {
  const nr = `e${zaehler++}`;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('role', titel ? 'img' : 'presentation');
  if (titel) svg.setAttribute('aria-label', titel);
  svg.style.overflow = 'visible';
  svg.innerHTML = '<defs></defs><g></g>';
  const [teile, figur] = svg.children;
  const da = new Set();
  const malen = (p) => {
    const z = zeichnen(rig, p, { id: `${rig.figur}-${nr}`, nr });
    for (const [id, inhalt] of z.defs) {
      if (da.has(id)) continue;
      da.add(id);
      teile.insertAdjacentHTML('beforeend', `<g id="${id}">${inhalt}</g>`);
    }
    figur.innerHTML = z.koerper;
  };
  ziel.append(svg);
  malen(pose);
  const b = figur.getBBox();
  svg.setAttribute(
    'viewBox',
    [b.x - luft, b.y - luft, b.width + 2 * luft, b.height + 2 * luft].map(Math.round).join(' '),
  );

  let bild = 0;
  let uhr = 0;
  let vorher = 0;
  const lauf = (t) => {
    uhr += vorher ? Math.min(t - vorher, 100) : 0;
    vorher = t;
    malen(bewegen(rig, pose, bewegung, uhr / 1000, aufloesen));
    bild = requestAnimationFrame(lauf);
  };
  const halt = () => {
    cancelAnimationFrame(bild);
    bild = 0;
    vorher = 0;
  };
  let sicht;
  if (bewegung && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    sicht = new IntersectionObserver(([e]) => {
      halt();
      if (e.isIntersecting) bild = requestAnimationFrame(lauf);
    });
    sicht.observe(svg);
  }
  return () => {
    halt();
    sicht?.disconnect();
    svg.remove();
  };
}
