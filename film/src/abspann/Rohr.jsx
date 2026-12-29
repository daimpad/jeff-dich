import { random } from 'remotion';
import { FARBE } from '../schrift.js';
import { klemme, kreis, mische } from '../riss.js';

const WAND = ['#001a05', '#03380f'];

const pfad = (punkte) => `M${punkte.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L')}Z`;

/** Kreis mit Handstrich: leicht unrund, jede saat anders. */
const ring = (x, y, r, saat) =>
  kreis(x, y, r, 72).map(([px, py], i) => {
    const w = (i / 72) * Math.PI * 2;
    const ab =
      1 +
      0.008 * Math.sin(w * 3 + random(`${saat}a`) * 6) +
      0.004 * Math.sin(w * 5 + random(`${saat}b`) * 6);
    return [x + (px - x) * ab, y + (py - y) * ab];
  });

/**
 * Blick durch ein Rohr. In der Mitte bleibt eine Öffnung mit Radius r frei, durch sie sieht man, was dahinter
 * liegt. fahrt zählt die durchfahrenen Segmente: Wächst sie, laufen die Ringe auf die Öffnung zu.
 */
export function Rohr({ x, y, r, breite, hoehe, fahrt, licht = 0 }) {
  const aussen = Math.hypot(Math.max(x, breite - x), Math.max(y, hoehe - y)) + 60;
  if (r >= aussen) return null;
  const oeffnung = Math.max(r, 0.1);
  const enge = Math.max(r, 34);
  // Ringe im festen Verhältnis: So wirkt die Wand gleichmäßig tief
  const FAKTOR = 1.34;
  const ganz = Math.floor(fahrt);
  const rest = fahrt - ganz;
  const ringe = [];
  for (let k = 0; ; k++) {
    const radius = enge * FAKTOR ** (k - rest);
    if (k > 0 && enge * FAKTOR ** (k - 1 - rest) > aussen) break;
    ringe.push({ radius, nummer: k + ganz });
  }
  const loch = pfad(kreis(x, y, oeffnung, 90));
  return (
    <svg
      width={breite}
      height={hoehe}
      style={{ position: 'absolute', left: 0, top: 0, overflow: 'hidden' }}
    >
      <clipPath id="rohrwand">
        <path clipRule="evenodd" d={`M0 0H${breite}V${hoehe}H0Z${loch}`} />
      </clipPath>
      <g clipPath="url(#rohrwand)">
        <rect width={breite} height={hoehe} fill={WAND[0]} />
        {ringe.toReversed().map(({ radius, nummer }) => {
          const nah = klemme(1 - Math.log(radius / enge) / Math.log(aussen / enge));
          // Licht vom Ende des Rohrs auf der Wand, als fester Ton
          const wand = ton(FARBE.gold, licht * 0.5 * nah ** 3, WAND[((nummer % 2) + 2) % 2]);
          return (
            <g key={nummer}>
              <path
                d={pfad(ring(x, y, radius, nummer))}
                fill={wand}
                stroke="#000"
                strokeWidth={mische(9, 3, nah)}
              />
              <Schnitte
                x={x}
                y={y}
                r={radius}
                faktor={FAKTOR}
                nummer={nummer}
                licht={licht}
                wand={wand}
              />
            </g>
          );
        })}
      </g>
      <path
        d={pfad(ring(x, y, oeffnung + 3, 'rand'))}
        fill="none"
        stroke="#000"
        strokeWidth={r > 1 ? 14 : 0}
      />
      <path
        d={pfad(ring(x, y, oeffnung + 12, 'rand'))}
        fill="none"
        stroke={FARBE.gold}
        strokeWidth={r > 1 ? 6 : 0}
      />
    </svg>
  );
}

/** Deckender Mischton: anteil der Farbe auf dem Grund */
const ton = (farbe, anteil, grund) =>
  `color-mix(in srgb, ${farbe} ${(anteil * 100).toFixed(1)}%, ${grund})`;

/** Schraffur auf einem Segment, wie in den Umgebungen: kurze, spitze Keile, die in die Tiefe zeigen. */
function Schnitte({ x, y, r, faktor, nummer, licht, wand }) {
  const anzahl = 46;
  let hell = '';
  let dunkel = '';
  for (let i = 0; i < anzahl; i++) {
    const z = (n) => random(`rohr-${((nummer % 24) + 24) % 24}-${i}-${n}`);
    const w = ((i + z('w')) / anzahl) * Math.PI * 2;
    const [innen, weit] = [
      r / faktor ** (0.15 + 0.35 * z('a')),
      r / faktor ** (0.55 + 0.4 * z('b')),
    ];
    const dick = 0.004 + 0.01 * z('d');
    const p = (radius, winkel) =>
      `${(x + Math.cos(winkel) * radius).toFixed(1)} ${(y + Math.sin(winkel) * radius).toFixed(1)}`;
    const keil = `M${p(innen, w - dick)}L${p(innen, w + dick)}L${p(weit, w)}Z`;
    if (z('f') > 0.45) dunkel += keil;
    else hell += keil;
  }
  return (
    <>
      <path d={dunkel} fill={ton('#000', 0.6, wand)} />
      <path d={hell} fill={ton(FARBE.gold, 0.22 + 0.4 * licht, wand)} />
    </>
  );
}
