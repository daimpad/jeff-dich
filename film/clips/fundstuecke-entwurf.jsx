import { AbsoluteFill } from 'remotion';
import { BILDER } from '../src/musikwettbewerb/bilder.jsx';
import { Umgebung } from '../src/Umgebung.jsx';
import { useSekunde } from '../src/format.js';
import * as S from '../src/fundstuecke.jsx';

export const dauer = 5;
const NAMEN = [
  ['Fischgraete', 'Fischgräte'],
  ['Badeente', 'Badewannenente'],
  ['Code', 'Ein Stück Code'],
  ['Tampon', 'Tampon'],
  ['Klopapier', 'Klopapierrolle'],
  ['Kassette', 'Kassette mit Bandsalat'],
  ['Latschen', 'Einzelner Badelatschen'],
  ['Gummihuhn', 'Gummihuhn'],
];
const VERSATZ = { Tampon: -45, Klopapier: 40, Kassette: -10 };
const Blatt = () =>
  NAMEN.map(([n, t], i) => {
    const Ding = S[n];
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
        <Ding
          x={x + (VERSATZ[n] ?? 0)}
          y={n === 'Badeente' ? y + 100 : y}
          mass={n === 'Badeente' ? 1.6 : 1.25}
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
const [Haltestelle, Saal] = [BILDER[13], BILDER[54]];
const SEITEN = [
  Blatt,
  () => (
    <>
      <Haltestelle />
      <S.Klopapier x={330} y={1012} mass={0.42} hell={0.86} />
      <S.Fischgraete x={860} y={1040} mass={0.44} dreh={-9} hell={0.86} />
      <S.Badeente x={1690} y={940} mass={0.36} hell={0.86} />
    </>
  ),
  () => (
    <>
      <Saal />
      <S.Gummihuhn x={640} y={985} mass={0.62} dreh={-7} hell={0.5} />
      <S.Kassette x={215} y={985} mass={0.36} dreh={8} hell={0.5} />
      <S.Tampon x={520} y={915} mass={0.3} dreh={12} hell={0.6} />
    </>
  ),
  () => (
    <>
      <Umgebung name="landschaften/steiningen_tag" />
      <S.Latschen x={690} y={985} mass={0.4} dreh={12} hell={0.85} />
      <S.Badeente x={1395} y={862} mass={0.32} hell={0.85} />
    </>
  ),
  () => (
    <>
      <Umgebung name="landschaften/steinbruch_nacht" />
      <S.Code x={1130} y={985} mass={0.5} dreh={-7} hell={0.62} />
      <S.Fischgraete x={690} y={935} mass={0.42} dreh={10} hell={0.62} />
      <S.Klopapier x={1330} y={905} mass={0.34} hell={0.62} spiegeln />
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
