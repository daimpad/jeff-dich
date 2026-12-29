import { AbsoluteFill } from 'remotion';
import { Flaeche } from '../src/danke-fuers-holz/helfer.jsx';
import { useFormat, useSekunde } from '../src/format.js';
import { Kamera } from '../src/Kamera.jsx';
import { Muff } from '../src/Muff.jsx';
import { gleiten, huschen, kriechen } from '../src/muffgang.js';
import { Sabberspur } from '../src/musikwettbewerb/requisiten.jsx';
import { Umgebung } from '../src/Umgebung.jsx';

// Bewegungsprobe, kein Clip zum Veröffentlichen: erst kriechen und huschen, dann gleiten wie Gespenster.
const TEIL = 9;
export const dauer = TEIL * 2;
const BREIT = 0.52;
const KLEIN = 0.5;

export function Clip() {
  const t = useSekunde();
  const zweitens = t >= TEIL;
  const u = zweitens ? t - TEIL : t;
  const hoch = useFormat() === 'hoch';
  const breit = zweitens ? gleiten(u, 36) : kriechen(u, BREIT);
  const klein = zweitens ? gleiten(u, 62, 2) : huschen(u, KLEIN, { pause: 1.9 });
  const links = hoch ? 740 : 530;
  const xBreit = links + breit.x;
  const xKlein = links + (hoch ? 60 : 190) + klein.x;
  const umsehen = klein.haelt && klein.ruhe > 0.2 && klein.ruhe < 0.8;
  const blick = [{ sek: 0, x: 850, y: 800, hoehe: hoch ? 1000 : 500 }];
  return (
    <AbsoluteFill style={{ background: '#0b1113' }}>
      <Kamera hoch={blick} quer={blick}>
        <Umgebung name="raeume/bushaltestelle_nacht" bewegt />
        {!zweitens && <Sabberspur x1={links - 160} x2={xBreit} y={926} dicke={9} />}
        <Muff
          figur="breider-muff"
          bild="gelangweilt_seite_rechts"
          x={xBreit}
          y={926}
          mass={BREIT}
          quetsch={breit.quetsch}
        />
        <Muff
          bild={umsehen ? 'meckert_halb_links' : 'meckert_seite_rechts'}
          x={xKlein}
          y={1004}
          mass={KLEIN}
          quetsch={klein.quetsch}
        />
        <Flaeche>
          <text
            x={850}
            y={hoch ? 380 : 608}
            textAnchor="middle"
            fontFamily="Alata"
            fontSize={34}
            fill="#f2ead2"
            stroke="#0b1113"
            strokeWidth={9}
            paintOrder="stroke"
            strokeLinejoin="round"
          >
            {zweitens ? 'B: gleiten wie Gespenster' : 'A: kriechen und huschen'}
          </text>
        </Flaeche>
      </Kamera>
    </AbsoluteFill>
  );
}
