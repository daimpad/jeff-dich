import { Img, staticFile } from 'remotion';
import katalog from '../../shared/brand/bibliothek/katalog.json';

/**
 * Holz aus der Bibliothek: zaunlatte (auch 2 bis 4), brett, brett_lang, balken, bohle. x/y ist die Mitte des Holzes,
 * dreh dreht darum. mass verändert auch die Linien, streckung nur die Länge (sparsam, etwa 0.7 bis 1.3).
 */
export function Holz({ name, x, y, dreh = 0, mass = 1, streckung = 1, zeit = 'nacht' }) {
  const { box, datei } = katalog.elemente.find((e) => e.id === name);
  const [bx, by, b, h] = box;
  const laengs = b > h ? `${mass * streckung}, ${mass}` : `${mass}, ${mass * streckung}`;
  return (
    <Img
      src={staticFile(datei.replace('{zeit}', zeit))}
      style={{
        position: 'absolute',
        left: x + bx,
        top: y + by,
        width: b,
        height: h,
        maxWidth: 'none',
        transformOrigin: `${-bx}px ${-by}px`,
        transform: `rotate(${dreh}deg) scale(${laengs})`,
      }}
    />
  );
}

// Länge und Breite der liegenden Hölzer
const MASSE = {
  brett: [460, 54],
  brett_lang: [780, 58],
  balken: [600, 30],
  bohle: [600, 34],
};

/** Liegendes Holz mit gewünschter Länge und Dicke, x/y ist die Mitte. dreh 90 stellt es auf. */
export function Brett({ name = 'brett', x, y, lang, dicke = MASSE[name][1], dreh = 0 }) {
  const mass = dicke / MASSE[name][1];
  return (
    <Holz
      name={name}
      x={x}
      y={y}
      dreh={dreh}
      mass={mass}
      streckung={lang / MASSE[name][0] / mass}
    />
  );
}
