import { AbsoluteFill, Img, random, staticFile } from 'remotion';
import { Comicschrift } from './abspann/Comicschrift.jsx';
import { useFormat, useSekunde } from './format.js';
import { Menge as Dicht } from './Menge.jsx';
import { feder, mische } from './riss.js';
import { FARBE } from './schrift.js';
import { Umgebung } from './Umgebung.jsx';

/** Angaben zum Festival. Nur hier ändern, alle Clips übernehmen sie. */
const DATUM = ['27. bis 29.', 'August 2027'];
const ORT = 'Steiningen, Vulkaneifel';

const NACHT = '#0b1113';
/** Lage der Wortmarke auf dem Bühnendach, in Einheiten der Szene: Mitte und Breite. */
const DACH = { x: 964, y: 368, breite: 461 };
/** buehne: Größe der Szene und ihre linke obere Ecke im Bild. logo, datum, ort: Mitte und Größe im Bild. */
export const LAGE = {
  quer: {
    buehne: { mass: 1, x: 0, y: 0 },
    logo: { x: 555, y: 226, breite: 690 },
    datum: { x: 1325, oben: 58, groesse: 150 },
    ort: 68,
  },
  hoch: {
    buehne: { mass: 0.9, x: 540 - 960 * 0.9, y: 800 },
    logo: { x: 540, y: 350, breite: 850 },
    datum: { x: 540, oben: 548, groesse: 196 },
    ort: 84,
  },
};
const kreis = (n, r, einheit) =>
  Array.from({ length: n }, (_, i) => {
    const w = (i / n) * Math.PI * 2;
    return `${(Math.cos(w) * r).toFixed(3)}${einheit} ${(Math.sin(w) * r).toFixed(3)}${einheit}`;
  });
// Dunkler Rand rundum, damit sich Logo und Schrift von jedem Hintergrund abheben
const RAND = kreis(16, 0.035, 'em')
  .map((p) => `${p} 0 ${NACHT}`)
  .join(',');

/** Wortmarke in Weiß, der dunkle Rand entsteht aus der grünen Fassung. */
function Logo({ x, y, breite, dreh }) {
  const bild = { position: 'absolute', left: 0, top: 0, width: '100%' };
  return (
    <div
      style={{
        position: 'absolute',
        left: x - breite / 2,
        top: y - (breite * 190.1) / 375.57 / 2,
        width: breite,
        rotate: `${dreh}deg`,
      }}
    >
      {kreis(16, breite * 0.01, 'px').map((translate) => (
        <Img
          key={translate}
          src={staticFile('logos/wortmarke-gruen.svg')}
          style={{ ...bild, translate }}
        />
      ))}
      <Img src={staticFile('logos/wortmarke-weiss.svg')} style={bild} />
    </div>
  );
}

/** Himmel über der Bühne im Hochformat, in den Tönen und Strichen der Szene. */
const Himmel = ({ hoehe }) => (
  <svg width={1080} height={hoehe} style={{ position: 'absolute' }}>
    {Array.from({ length: 60 }, (_, i) => {
      const z = (n) => random(`himmel-${i}-${n}`);
      const [x, y, l] = [z('x') * 1180 - 100, z('y') * hoehe, 60 + 190 * z('l')];
      return (
        <g key={i}>
          <path
            d={`M${x} ${y}q${l / 2} ${-9 + 14 * z('b')} ${l} ${-6 + 12 * z('e')}`}
            fill="none"
            stroke="#1d332e"
            strokeWidth={2}
            strokeLinecap="round"
          />
          <circle cx={z('sx') * 1080} cy={z('sy') * hoehe} r={1 + 1.6 * z('r')} fill="#d8cf9c" />
        </g>
      );
    })}
  </svg>
);

/**
 * Letztes Bild jedes Clips: die Festivalbühne mit Band und Publikum, davor Logo, Datum und Ort.
 * Das Logo springt vom Bühnendach nach vorn, das Datum steht wie die Namen im Abspann in Blaka, Gold mit lila
 * Versatz. Alles schwankt leicht und pocht im Takt.
 *
 *   <Sequence from={…}><Terminbild /></Sequence>
 *
 * ab: Sekunde, in der das Logo springt (für Standbilder negativ), schlag: Sekunden je Schlag, in dem die Schrift pocht.
 * children: Figuren der Geschichte, die mitten in der Menge stehen, in Einheiten der Bühne (1920 × 1080, Standlinie
 * etwa y 1070, Höhe etwa 330). Unten verdecken sie die vorderen Reihen. Im Hochformat ist x 360 bis 1560 zu sehen.
 * Menge: anderes Publikum mit denselben Angaben, etwa aus Papier.
 */
export function Terminbild({ ab = 0.6, schlag = 0.5, Menge = Dicht, children }) {
  const t = useSekunde();
  const format = useFormat();
  const { buehne, logo, datum, ort } = LAGE[format];
  const s = t - ab;
  const sprung = s < 0 ? 0 : feder(s, 13, 22);
  const puls = s < 0 ? 0 : 0.03 * Math.exp(-((t % schlag) / schlag) * 5);
  const dach = {
    x: buehne.x + DACH.x * buehne.mass,
    y: buehne.y + DACH.y * buehne.mass,
    breite: DACH.breite * buehne.mass,
  };
  return (
    <AbsoluteFill style={{ background: NACHT, overflow: 'hidden' }}>
      {format === 'hoch' && <Himmel hoehe={buehne.y + 30} />}
      <div
        style={{
          position: 'absolute',
          width: 1920,
          height: 1080,
          transformOrigin: '0 0',
          transform: `translate(${buehne.x}px, ${buehne.y}px) scale(${buehne.mass})`,
        }}
      >
        <Umgebung name="buehne_nacht" bewegt band ohne="wortmarke gestirn milane" />
        <Menge reihen={[0, 1, 2]} />
        {children}
        <Menge reihen={format === 'hoch' ? [3, 4, 5, 6, 7] : [3, 4, 5]} />
      </div>
      <AbsoluteFill
        style={{
          transformOrigin: format === 'hoch' ? '50% 36%' : '50% 20%',
          transform: `translate(${sprung * 5 * Math.sin(s * 1.9)}px, ${sprung * 5 * Math.sin(s * 2.6)}px) scale(${1 + puls})`,
        }}
      >
        <Logo
          x={mische(dach.x, logo.x, sprung)}
          y={mische(dach.y, logo.y, sprung)}
          breite={mische(dach.breite, logo.breite, sprung)}
          dreh={sprung * (-2 + 1.1 * Math.sin(s * 2.3))}
        />
        {s > 0 && (
          <div
            style={{
              position: 'absolute',
              left: datum.x,
              top: datum.oben,
              translate: '-50% 0',
              rotate: `${-2 + 1.1 * Math.sin(s * 2.1 + 1)}deg`,
              textAlign: 'center',
              whiteSpace: 'nowrap',
              textShadow: RAND,
            }}
          >
            {DATUM.map((text, i) => (
              <Comicschrift
                key={text}
                text={text}
                ab={ab + 0.25 + i * 0.16}
                takt={0.012}
                unruhe={1.15}
                versatz={[11, 10]}
                schatten={FARBE.lila}
                style={{
                  fontFamily: 'Blaka',
                  fontSize: datum.groesse,
                  lineHeight: 0.92,
                  color: FARBE.gold,
                }}
              />
            ))}
            <Comicschrift
              text={ORT}
              ab={ab + 0.6}
              takt={0.012}
              unruhe={0.5}
              style={{
                marginTop: ort * 0.25,
                fontFamily: 'Alata',
                fontSize: ort,
                lineHeight: 1.1,
                color: '#fff',
              }}
            />
          </div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
