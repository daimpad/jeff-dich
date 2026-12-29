/**
 * Pfauenrad der `pfauenfigur`: rad 0 = geschlossen, hängt als Schleppe herab, 1 = aufgeschlagen.
 * Jede Feder trägt in data-rad den Winkel offen sowie Winkel und Größe geschlossen, siehe tools/figuren/rig/truppe.py.
 */
const misch = (a, b, t) => a + (b - a) * t;
const zahlen = (text) => text.split(',').map(Number);

export function setzeRad(svg, rad = 0) {
  const t = Math.min(1, Math.max(0, rad));
  for (const faecher of svg.querySelectorAll('[data-radneige]')) {
    const [zu, offen, x, y, schmal] = zahlen(faecher.dataset.radneige);
    faecher.setAttribute(
      'transform',
      `translate(${x} ${y}) rotate(${misch(zu, offen, t).toFixed(2)}) scale(${schmal} 1)`,
    );
  }
  for (const feder of svg.querySelectorAll('[data-rad]')) {
    const [offen, zu, mass] = zahlen(feder.dataset.rad);
    feder.setAttribute(
      'transform',
      `rotate(${misch(zu, offen, t).toFixed(2)}) scale(${misch(mass, 1, t).toFixed(3)})`,
    );
  }
}
