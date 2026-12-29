/* Strich und Farbmischung für alle Zeichnungen der Geschichte „Weltstadt“ */

export const L = '#0b1113';
export const strich = {
  stroke: L,
  strokeWidth: 5,
  strokeLinejoin: 'round',
  strokeLinecap: 'round',
};
export const duenn = { ...strich, strokeWidth: 3 };

/** Farbe zu anteil mit ziel gemischt: fester Ton statt halbdurchsichtiger Fläche */
export const ton = (farbe, ziel, anteil) =>
  `#${[1, 3, 5]
    .map((i) => {
      const [a, b] = [farbe, ziel].map((f) => parseInt(f.slice(i, i + 2), 16));
      return Math.round(a + (b - a) * anteil)
        .toString(16)
        .padStart(2, '0');
    })
    .join('')}`;
