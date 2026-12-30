import { AbsoluteFill } from 'remotion';
import { BILDER } from '../src/musikwettbewerb/bilder.jsx';
import { Umgebung } from '../src/Umgebung.jsx';
import { useSekunde } from '../src/format.js';
import { Fundstueck } from '../src/fundstuecke.jsx';

export const dauer = 5;
/* Übersicht der Fundstücke und Beispiele für ihre Dosis in vier Szenen */
const NAMEN = [
  ['fischgraete', 'Fischgräte'],
  ['ente', 'Badewannenente'],
  ['code-zettel', 'Ein Stück Code'],
  ['tampon', 'Tampon'],
  ['klopapier', 'Klopapierrolle'],
  ['kassette', 'Kassette mit Bandsalat'],
  ['badelatschen', 'Einzelner Badelatschen'],
  ['gummihuhn', 'Gummihuhn'],
];
const VERSATZ = { tampon: -45, klopapier: 40, kassette: -10 };
const Blatt = () =>
  NAMEN.map(([n, t], i) => {
    const [x, y] = [240 + (i % 4) * 480, 250 + Math.floor(i / 4) * 530];
    return (
      <div key={n}>
        <div
          style={{
            position: 'absolute',
            left: x - 225,
            top: y - 225,
            width: 450,
            height: 500,
            background: '#33261b',
          }}
        />
        <Fundstueck
          name={n}
          x={x + (VERSATZ[n] ?? 0)}
          y={n === 'ente' ? y + 100 : y}
          mass={n === 'ente' ? 1.6 : 1.25}
        />
        <div
          style={{
            position: 'absolute',
            left: x - 225,
            top: y + 205,
            width: 450,
            textAlign: 'center',
            font: '32px Alata',
            color: '#E9B628',
          }}
        >
          {t}
        </div>
      </div>
    );
  });
/* Vier Szenen mit größeren leeren Flächen, je zwei bis drei Stücke */
const SEITEN = [
  Blatt,
  BILDER[13],
  BILDER[54],
  () => (
    <>
      <Umgebung name="landschaften/steiningen_tag" />
      <Fundstueck name="badelatschen" x={690} y={985} mass={0.4} dreh={12} hell={0.85} />
      <Fundstueck name="ente" x={1395} y={862} mass={0.32} hell={0.85} />
    </>
  ),
  () => (
    <>
      <Umgebung name="landschaften/steinbruch_nacht" />
      <Fundstueck name="code-zettel" x={1130} y={985} mass={0.5} dreh={-7} hell={0.62} />
      <Fundstueck name="fischgraete" x={690} y={935} mass={0.42} dreh={10} hell={0.62} />
      <Fundstueck name="klopapier" x={1330} y={905} mass={0.34} hell={0.62} spiegeln />
    </>
  ),
];
export function Clip() {
  const Seite = SEITEN[Math.min(SEITEN.length - 1, Math.floor(useSekunde()))];
  return (
    <AbsoluteFill style={{ background: '#0b1a16' }}>
      <Seite />
    </AbsoluteFill>
  );
}
