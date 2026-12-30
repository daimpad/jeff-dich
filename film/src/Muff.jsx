import { Img, random, staticFile } from 'remotion';

/** Maße der Zeichenflächen; beide im selben Maßstab, gleiches mass ergibt das richtige Größenverhältnis */
export const FLAECHE = {
  muff: { links: 260, oben: 300, breite: 520, hoehe: 330 },
  'breider-muff': { links: 450, oben: 400, breite: 900, hoehe: 440 },
};

/**
 * Der Muff, eine Wollmaus. bild: Datei aus shared/brand/figuren/<figur>, x/y Standpunkt.
 * figur: 'muff' (der kleine) oder 'breider-muff'.
 * quetsch: 1 = normal, kleiner = flach und breit, größer = hoch und schmal.
 */
export function Muff({ bild, figur = 'muff', x = 0, y = 0, mass = 1, quetsch = 1, dreh = 0 }) {
  const f = FLAECHE[figur];
  return (
    <Img
      src={staticFile(`figuren/${figur}/${bild}.svg`)}
      style={{
        position: 'absolute',
        left: x - f.links * mass,
        top: y - f.oben * mass,
        width: f.breite * mass,
        height: f.hoehe * mass,
        transformOrigin: `50% ${(f.oben / f.hoehe) * 100}%`,
        transform: `rotate(${dreh}deg) scale(${1 / Math.sqrt(quetsch)}, ${quetsch})`,
      }}
    />
  );
}

const LIPPEN = ['u', 'n', 'zu', 'i', 'i', 'i', 'ch', 'ch'];
/** Mundform für „Und ich?“, anteil 0 bis 1 über die Länge des Satzes. */
export const undIch = (anteil) => `mund_${LIPPEN[Math.floor(anteil * LIPPEN.length)] ?? 'zu'}`;

const FLUSEN = ['#a0a29a', '#8b8d86', '#b4b6ae'];
export const FLUSEN_BREIT = ['#8f8a4e', '#767240', '#a39d5e'];

/**
 * Der Muff zerstiebt: aus dem Umriss der Wollmaus wird eine Staubwolke, die davonweht.
 * alter in Sekunden, richtung in Einheiten [x, y], in die der Wind bläst. farben: Fell des breiden Muffs mit FLUSEN_BREIT.
 */
export function Zerstieben({
  x,
  y,
  mass = 1,
  alter,
  dauer = 1.1,
  richtung = [500, -160],
  farben = FLUSEN,
}) {
  if (alter < 0 || alter > dauer) return null;
  const flocken = Array.from({ length: 90 }, (_, i) => {
    const z = (n) => random(`fluse-${i}-${n}`);
    const w = z('w') * Math.PI;
    const r = Math.sqrt(z('r'));
    const spaet = z('s') * 0.12;
    const u = Math.min(1, Math.max(0, (alter - spaet) / (dauer - 0.12)));
    const weg = 1 - (1 - u) ** 2.6;
    const tempo = 0.35 + 0.75 * z('v');
    return {
      x: Math.cos(w) * 190 * r + (richtung[0] * tempo + (z('x') - 0.5) * 420) * weg,
      y:
        -Math.sin(w) * 210 * r -
        20 +
        (richtung[1] * tempo + (z('y') - 0.6) * 330) * weg +
        50 * u * u * z('f'),
      r: (16 + 32 * z('g')) * (1 + 0.5 * weg) * (1 - u ** 1.7),
      ecken: Array.from({ length: 16 }, (__, k) => 0.86 + 0.2 * z(`e${k}`)),
      dreh: z('d') * 6 + weg * (z('q') - 0.5) * 5,
      farbe: farben[Math.floor(z('c') * 3)],
    };
  });
  const form = ({ x: fx, y: fy, r, ecken, dreh }, mehr) =>
    `M${ecken
      .map((e, k) => {
        const a = dreh + (k / ecken.length) * Math.PI * 2;
        const q = r * e + mehr;
        return `${(fx + Math.cos(a) * q).toFixed(1)} ${(fy + Math.sin(a) * q).toFixed(1)}`;
      })
      .join('L')}Z`;
  // Erst alle Umrisse, dann alle Flächen: So bleibt es anfangs ein Körper und reißt dann auf
  return (
    <svg
      width={1}
      height={1}
      style={{
        position: 'absolute',
        left: x,
        top: y,
        overflow: 'visible',
        transformOrigin: '0 0',
        transform: `scale(${mass})`,
      }}
    >
      {flocken.map(
        (f, i) => f.r > 1 && <path key={i} d={form(f, Math.min(5, f.r * 0.35))} fill="#0b1113" />,
      )}
      {flocken.map((f, i) => f.r > 1 && <path key={`f${i}`} d={form(f, 0)} fill={f.farbe} />)}
      {/* Abstehende Haare */}
      {flocken.map(
        (f, i) =>
          f.r > 9 && (
            <path
              key={`h${i}`}
              d={[0, 1, 2]
                .map((k) => {
                  const a = f.dreh + k * 2.1;
                  const [c, s] = [Math.cos(a) * f.r, Math.sin(a) * f.r];
                  return `M${f.x + c * 0.4} ${f.y + s * 0.4}Q${f.x + c - s * 0.3} ${f.y + s + c * 0.3} ${f.x + c * 1.5} ${f.y + s * 1.5}`;
                })
                .join('')}
              fill="none"
              stroke="#d5d6cf"
              strokeWidth={2.5}
              strokeLinecap="round"
            />
          ),
      )}
    </svg>
  );
}
