import { useFormat, useSekunde } from './format.js';
import { Comicschrift } from './abspann/Comicschrift.jsx';
import { feder } from './riss.js';
import { FARBE } from './schrift.js';

const PLATZ = {
  hoch: {
    stil: { left: 0, right: 0, top: 216, textAlign: 'center' },
    groesse: 152,
    mitte: '50% 50%',
  },
  quer: { stil: { left: 90, top: 96, textAlign: 'center' }, groesse: 138, mitte: '30% 50%' },
};
// Dunkler Rand rundum, damit sich die Schrift von jedem Hintergrund abhebt
const RAND = Array.from({ length: 16 }, (_, i) => {
  const w = (i / 16) * Math.PI * 2;
  return `${(Math.cos(w) * 0.035).toFixed(3)}em ${(Math.sin(w) * 0.035).toFixed(3)}em 0 #0b1113`;
}).join(',');

/**
 * Nur das Datum, ohne Logo. Am Ende eines Clips steht stattdessen das Terminbild (Terminbild.jsx).
 * Schrift wie die Namen im Abspann: Blaka in Gold mit lila Versatz, schwankt, zittert und
 * pocht im Takt. zeilen: Text je Zeile, ab: Beginn in Sekunden, schlag: Sekunden je Schlag.
 */
export function Termin({ zeilen, ab, schlag = 0.5 }) {
  const t = useSekunde();
  const { stil, groesse, mitte } = PLATZ[useFormat()];
  if (t < ab) return null;
  const s = t - ab;
  const puls = 0.035 * Math.exp(-((t % schlag) / schlag) * 5);
  return (
    <div
      style={{
        position: 'absolute',
        ...stil,
        transformOrigin: mitte,
        transform: `translate(${7 * Math.sin(s * 1.9)}px, ${6 * Math.sin(s * 2.6)}px) rotate(${-3 + 1.1 * Math.sin(s * 2.3)}deg) scale(${(1 + puls) * feder(s, 13, 26)})`,
      }}
    >
      {zeilen.map((text, i) => (
        <Comicschrift
          key={text}
          text={text}
          ab={ab + i * 0.16}
          takt={0.012}
          unruhe={1.15}
          versatz={[11, 10]}
          schatten={FARBE.lila}
          style={{
            fontFamily: 'Blaka',
            fontSize: groesse,
            lineHeight: 0.92,
            whiteSpace: 'nowrap',
            color: FARBE.gold,
            textShadow: RAND,
          }}
        />
      ))}
    </div>
  );
}
