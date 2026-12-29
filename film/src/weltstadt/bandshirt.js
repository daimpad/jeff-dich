/*
 * Bandshirt der Besucherin: schwarz, kurze Ärmel, Lederband am Handgelenk, Aufdruck einer erfundenen Death-Metal-Band.
 * Das Logo wuchert nur in weichen Wurzeln und Tropfen, keine Blitze, keine Runen, keine Zeichen.
 */
const BAND = 'Basaltgekröse';

/** Sich verzweigende, spitz auslaufende Wurzel; w: Richtung in Grad */
const wurzel = (x, y, w, lang, dick, krumm) => {
  const r = (g) => (g * Math.PI) / 180;
  const [mx, my] = [x + Math.cos(r(w)) * lang * 0.55, y + Math.sin(r(w)) * lang * 0.55];
  const [ex, ey] = [x + Math.cos(r(w + krumm)) * lang, y + Math.sin(r(w + krumm)) * lang];
  const [nx, ny] = [-Math.sin(r(w)) * dick, Math.cos(r(w)) * dick];
  const f = (v) => v.toFixed(1);
  const ast = `M${f(x - nx)} ${f(y - ny)}Q${f(mx - nx * 0.7)} ${f(my - ny * 0.7)} ${f(ex)} ${f(ey)}Q${f(mx + nx * 0.7)} ${f(my + ny * 0.7)} ${f(x + nx)} ${f(y + ny)}Z`;
  return lang < 14
    ? ast
    : ast +
        wurzel(mx, my, w - 38, lang * 0.5, dick * 0.55, -krumm) +
        wurzel(mx, my, w + 34, lang * 0.42, dick * 0.5, krumm);
};
const HALB = [
  wurzel(56, -8, -24, 44, 4.5, -26),
  wurzel(60, 4, 6, 46, 5, 24),
  wurzel(50, 14, 48, 40, 4, 22),
  wurzel(34, -16, -66, 34, 4, 22),
  wurzel(30, 16, 82, 44, 4, -14),
  wurzel(12, -18, -82, 24, 3.4, 18),
  wurzel(9, 16, 86, 30, 3.2, 12),
].join('');

/** Aufdruck, Mitte 0/0, etwa 200 breit */
const aufdruck = `<g fill="#e9e2cc"><path d="${HALB}"/><path transform="scale(-1 1)" d="${HALB}"/>
<text y="13" text-anchor="middle" font-family="Blaka" font-size="40" textLength="134" lengthAdjust="spacingAndGlyphs" stroke="#e9e2cc" stroke-width="2.6" stroke-linejoin="round">${BAND}</text>
<path fill="#1d1b21" d="M-44 2q3 6 0 12q-3 -6 0 -12ZM-18 -9q3 5 0 11q-3 -6 0 -11ZM7 3q3 6 0 12q-3 -6 0 -12ZM31 -8q3 6 0 12q-3 -6 0 -12ZM51 4q3 5 0 9q-3 -5 0 -9Z"/></g>`;

const SCHWARZ = { top: '#25232a', top_s: '#15141a' };
const HAUT = { top: '#D3A077', top_s: '#A07A5A' };
const LEDER = { top: '#3a2a20', top_s: '#241a14' };
const faerbe = (markup, toene) =>
  markup.replace(
    /data-farbe="(top(?:_s)?)" fill="[^"]*"/g,
    (_, ton) => `data-farbe="haut" fill="${toene[ton]}"`,
  );

/** Zieht der Figur buerger-3 das Bandshirt an; nimmt und liefert das SVG als Text */
export function bandshirt(svg) {
  const hinten =
    svg.includes('data-ansicht="ruecken"') || /_ruecken|data-teil="unterarm_links"/.test(svg);
  // Unterarme zuerst: Haut, die Bündchen werden zum Lederband
  let neu = svg.replace(/<path data-farbe="top(_s)?" [^>]*>/g, (pfad) => {
    const start = pfad.match(/ d="M([\d.-]+) ([\d.]+)/);
    const y = Number(start[2]);
    if (y > 540) return faerbe(pfad, LEDER);
    return y > 466 ? faerbe(pfad, HAUT) : pfad;
  });
  neu = faerbe(neu, SCHWARZ);
  const druck = hinten
    ? `<g transform="translate(0 438) scale(1 1.4)">${aufdruck}</g>`
    : `<g transform="translate(108 424) skewY(-4) scale(-.36 .86)">${aufdruck}</g>`;
  const stelle = neu.lastIndexOf('<g data-teil="kopf"');
  return neu.slice(0, stelle) + druck + neu.slice(stelle);
}
