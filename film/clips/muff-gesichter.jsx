import { AbsoluteFill } from 'remotion';
import { MuffLebendig } from '../src/abspann/MuffLebendig.jsx';
import { useFormat, useSekunde } from '../src/format.js';
import { Kamera } from '../src/Kamera.jsx';
import { Umgebung } from '../src/Umgebung.jsx';

// Bewegungsprobe, kein Clip zum Veröffentlichen: beide Muffs mit Augen, Mund, Sabber und Socke in Bewegung.
export const dauer = 8;
const AB = [
  [0, 'gelangweilt'],
  [1.6, 'ratlos'],
  [2.8, 'meckert'],
  [4.4, 'panik'],
  [6.2, 'gaehnt'],
];
const BREIT = AB.map(([, a]) => `${a}_vorn`);
const KLEIN = ['gelangweilt_vorn', 'meckert_vorn', 'ertappt_vorn'];

export function Clip() {
  const t = useSekunde();
  const hoch = useFormat() === 'hoch';
  const [, miene] = AB.findLast(([ab]) => t >= ab);
  const redet = miene === 'meckert';
  const lid = t % 1.9 > 1.78 ? 0.12 : 1;
  const sicht = [{ sek: 0, x: 960, y: 790, hoehe: hoch ? 1450 : 560 }];
  return (
    <AbsoluteFill style={{ background: '#0b1113' }}>
      <Kamera hoch={sicht} quer={sicht}>
        <Umgebung name="raeume/bushaltestelle_nacht" bewegt />
        <MuffLebendig
          figur="breider-muff"
          ausdruck={`${miene}_vorn`}
          ausdruecke={BREIT}
          x={hoch ? 1080 : 1110}
          y={940}
          mass={hoch ? 0.66 : 0.8}
          blick={[miene === 'panik' ? 0 : 6 * Math.sin(t * 1.3), 0]}
          lid={miene === 'gaehnt' ? 1 : lid}
          mund={redet ? 0.65 + 0.35 * Math.abs(Math.sin(t * 9)) : 1}
          sabber={1 + 0.22 * Math.sin(t * 2.1)}
          socke={5 * Math.sin(t * 2.6)}
        />
        <MuffLebendig
          ausdruck={KLEIN[redet ? 0 : miene === 'panik' ? 2 : t > 0.6 && t < 2.8 ? 1 : 0]}
          ausdruecke={KLEIN}
          x={hoch ? 700 : 640}
          y={1000}
          mass={hoch ? 0.6 : 0.72}
          blick={[redet ? 6 : 0, 0]}
          lid={(t + 0.8) % 2.3 > 2.18 ? 0.12 : 1}
          mund={t > 0.6 && t < 2.8 ? 0.55 + 0.45 * Math.abs(Math.sin(t * 11)) : 1}
        />
      </Kamera>
    </AbsoluteFill>
  );
}
