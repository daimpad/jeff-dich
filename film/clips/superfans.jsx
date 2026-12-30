import { AbsoluteFill } from 'remotion';
import { hoeheVon } from '../../shared/brand/figuren/rigs/groessen.js';
import { Figur } from '../src/Figur.jsx';
import { Menge } from '../src/Menge.jsx';
import { Umgebung } from '../src/Umgebung.jsx';
import { Untertitel } from '../src/Untertitel.jsx';
import { useSekunde } from '../src/format.js';

export const dauer = 6;
/* Übersicht der beiden Superfans: Ansichten, Gesichter, neben der Band und drei Szenen mit Beispielsätzen */
const HELL = '#EADFC6';
const Stand = ({ basis = 900, name, ...rest }) => (
  <Figur name={name} hoehe={hoeheVon(name, basis)} {...rest} />
);
const Blatt = () => (
  <>
    {[
      ['punkfan', 200],
      ['corefan', 1140],
    ].flatMap(([name, x]) => [
      <Stand key={`${name}v`} name={name} ansicht="vorn" x={x} y={1010} />,
      <Stand key={`${name}s`} name={name} x={x + 320} y={1010} />,
      <Stand key={`${name}h`} name={name} ansicht="hinten" x={x + 610} y={1010} />,
    ])}
  </>
);
const MIENEN = {
  punkfan: [
    { blick_y: -0.7, braue: 1, lid: -0.25, auf: 0.55, breit: -0.2 },
    { auf: 0.8, breit: 0.5, winkel: 0.9, zaehne: 1, braue: 0.6 },
    { blick_x: 0.9, braue_links: 0.9, braue_rechts: -0.4, winkel: -0.4, lid: 0.15 },
    { lid: 1, braue: 0.7, winkel: 0.8, breit: 0.4 },
  ],
  corefan: [
    { blick_y: -0.8, braue: 0.9, winkel: 0.8, breit: 0.3 },
    { auf: 0.9, ober: 0.4, zaehne: 1, zorn: 0.7, braue: -0.4, breit: 0.4 },
    { blick_x: -0.9, lid: 0.35, winkel: -0.5, braue: 0.4 },
    { lid: 1, braue: 0.9, auf: 0.35, winkel: 0.6 },
  ],
};
const Gesichter = () =>
  Object.entries(MIENEN).flatMap(([name, mienen], r) =>
    mienen.map((gesicht, i) => (
      <div
        key={name + i}
        style={{
          position: 'absolute',
          left: i * 480 + 8,
          top: r * 540 + 8,
          width: 464,
          height: 524,
          overflow: 'hidden',
          background: r ? '#E9B628' : HELL,
        }}
      >
        <Figur
          name={name}
          ansicht="vorn"
          frei
          x={232}
          y={r ? 1530 : 1650}
          hoehe={r ? 2060 : 1850}
          pose={{ kopf: [0, 5, -6, 4][i], gesicht }}
        />
      </div>
    )),
  );
const BAND = [
  ['gitarrist', 230],
  ['punkfan', 560],
  ['saengerin', 860],
  ['corefan', 1140],
  ['bassistin', 1430],
  ['schlagzeuger', 1700],
];
const Reihe = () =>
  BAND.map(([name, x]) => <Stand key={name} name={name} ansicht="vorn" x={x} y={1000} />);
const satz = (text) => <Untertitel zeilen={[{ von: 0, bis: 99, text }]} />;
const Kneipe = () => (
  <>
    <Umgebung name="raeume/kneipe_nacht" />
    <Stand
      name="corefan"
      nach="rechts"
      basis={1000}
      x={690}
      y={1230}
      licht="kneipe_nacht"
      pose={{ oberarm_nah: 34, unterarm_nah: 96, gesicht: { blick_y: -0.6, braue: 0.8 } }}
    />
    <Stand
      name="punkfan"
      basis={1000}
      x={1230}
      y={1230}
      licht="kneipe_nacht"
      pose={{
        oberarm_nah: 50,
        unterarm_nah: 58,
        gesicht: { auf: 0.6, braue: 0.8, winkel: 0.4 },
      }}
    />
    {satz('Drei Akkord, meh braucht koi Mensch. Welche, woiß i grad au net.')}
  </>
);
/* Blick von der Bühne: Die beiden stehen ganz vorn */
const Halle = () => (
  <>
    <AbsoluteFill style={{ background: '#17121f' }} />
    <div
      style={{
        position: 'absolute',
        top: -1090,
        left: -290,
        transform: 'scale(1.3)',
        transformOrigin: '0 0',
      }}
    >
      <Menge
        reihen={[0, 1, 2, 3, 4, 5, 6, 7]}
        ansicht="vorn"
        gesicht={{ braue: 0.4, auf: 0.4, winkel: 0.6 }}
      />
    </div>
    <Stand
      name="corefan"
      ansicht="vorn"
      basis={1500}
      x={620}
      y={1390}
      licht="buehne_nacht"
      pose={{
        oberarm_links: 118,
        unterarm_links: 40,
        hand_form_links: 'rock',
        oberarm_rechts: 128,
        unterarm_rechts: 30,
        hand_form_rechts: 'rock',
        kopf: 6,
        gesicht: { lid: 0.9, braue: 0.9, auf: 0.4, winkel: 0.5 },
      }}
    />
    <Stand
      name="punkfan"
      ansicht="vorn"
      basis={1500}
      x={1330}
      y={1500}
      licht="buehne_nacht"
      pose={{
        oberarm_links: 126,
        unterarm_links: 30,
        oberarm_rechts: 120,
        unterarm_rechts: 36,
        hand_form: 'faust',
        kopf: -5,
        gesicht: { auf: 0.9, zaehne: 1, braue: 0.9, winkel: 0.6, blick_y: -0.5 },
      }}
    />
    {satz('Der Breakdown hat mich komplett zerstört.')}
  </>
);
const Haltestelle = () => (
  <>
    <Umgebung name="raeume/bushaltestelle_tag" />
    <Stand
      name="punkfan"
      ansicht="vorn"
      basis={760}
      x={760}
      y={1010}
      licht="bushaltestelle_tag"
      pose={{
        oberarm_rechts: 82,
        unterarm_rechts: 60,
        hand_form_rechts: 'zeigen',
        gesicht: { blick_x: 0.7, braue: 0.9, auf: 0.5 },
      }}
    />
    <Stand
      name="corefan"
      ansicht="hinten"
      basis={760}
      x={1140}
      y={1030}
      licht="bushaltestelle_tag"
    />
    {satz('Früher war Punk no Punk. Also i war do no net gebora.')}
  </>
);
const SEITEN = [Blatt, Gesichter, Reihe, Kneipe, Halle, Haltestelle];
export function Clip() {
  const Seite = SEITEN[Math.min(SEITEN.length - 1, Math.floor(useSekunde()))];
  return (
    <AbsoluteFill style={{ background: HELL }}>
      <Seite />
    </AbsoluteFill>
  );
}
