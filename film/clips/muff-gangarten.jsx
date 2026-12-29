import { AbsoluteFill } from 'remotion';
import { useFormat, useSekunde } from '../src/format.js';
import { Kamera } from '../src/Kamera.jsx';
import { Muff } from '../src/Muff.jsx';
import { huschen, kriechen } from '../src/muffgang.js';
import { Sabberspur } from '../src/musikwettbewerb/requisiten.jsx';
import { Umgebung } from '../src/Umgebung.jsx';

// Bewegungsprobe, kein Clip zum Veröffentlichen: de breide Muff kriecht, der kleine huscht.
export const dauer = 9;
const BREIT = 0.52;
const KLEIN = 0.5;

export function Clip() {
  const t = useSekunde();
  const hoch = useFormat() === 'hoch';
  const breit = kriechen(t, BREIT);
  const klein = huschen(t, KLEIN, { pause: 1.9 });
  const links = hoch ? 740 : 530;
  const xBreit = links + breit.x;
  const xKlein = links + (hoch ? 60 : 190) + klein.x;
  const umsehen = klein.haelt && klein.ruhe > 0.2 && klein.ruhe < 0.8;
  const blick = [{ sek: 0, x: 850, y: 800, hoehe: hoch ? 1000 : 500 }];
  return (
    <AbsoluteFill style={{ background: '#0b1113' }}>
      <Kamera hoch={blick} quer={blick}>
        <Umgebung name="raeume/bushaltestelle_nacht" bewegt />
        <Sabberspur x1={links - 160} x2={xBreit} y={926} dicke={9} />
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
      </Kamera>
    </AbsoluteFill>
  );
}
