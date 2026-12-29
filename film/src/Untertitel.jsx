import { useFormat, useSekunde } from './format.js';
import { FARBE } from './schrift.js';

/**
 * Untertitel im Bild, weil Clips in sozialen Medien oft ohne Ton laufen.
 * zeilen: [{ von, bis, text }] in Sekunden. Im Hochformat stehen sie oben: unten liegen
 * die Bedienelemente der Apps, in der Mitte die Figuren.
 * oben setzt sie auch im Querformat nach oben, wenn unten die Füße zu sehen sein sollen.
 * hochAb: Abstand von oben im Hochformat, falls dort etwas anderes steht, etwa der Termin.
 */
export function Untertitel({ zeilen, oben = false, hochAb = 280 }) {
  const t = useSekunde();
  const hoch = useFormat() === 'hoch';
  const zeile = zeilen.find((z) => t >= z.von && t < z.bis);
  if (!zeile) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: hoch ? 120 : 260,
        right: hoch ? 120 : 260,
        ...(hoch ? { top: hochAb } : oben ? { top: 60 } : { bottom: 40 }),
        textAlign: 'center',
        textWrap: 'balance',
        fontFamily: 'Alata',
        fontSize: hoch ? 64 : 54,
        lineHeight: 1.45,
      }}
    >
      <span
        style={{
          background: FARBE.gruen,
          color: '#fff',
          padding: '0.1em 0.4em',
          boxDecorationBreak: 'clone',
          WebkitBoxDecorationBreak: 'clone',
        }}
      >
        {zeile.text}
      </span>
    </div>
  );
}
