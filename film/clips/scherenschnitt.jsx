import { AbsoluteFill, Sequence } from 'remotion';
import { Untertitel } from '../src/Untertitel.jsx';
import { useFormat, useSekunde } from '../src/format.js';
import {
  Blatt,
  PapierFigur,
  Papierfilter,
  eckig,
  lidschlag as lid,
  papier,
  scheibe,
  tanne,
  zufall as z,
} from '../src/scherenschnitt.jsx';

/*
 * Muster für den Scherenschnitt, zehn Sekunden aus „Eine Steckdose“, von Damian am 1.1.2027 als Stil gewählt. Vorerst nur
 * im Querformat gestaltet; im Hochformat steht es als Streifen in der Mitte.
 */
export const dauer = 10;
const SCHNITTE = [0, 2.5, 6.5, 10];
const SAETZE = [
  ['oma', 'Das war der Dienstag.', 2.75, 4.17],
  ['bassistin', 'Ich hab Dienstag Geburtstag.', 4.4, 6.28],
  ['oma', 'Jetzt nicht mehr.', 7.1, 8.1],
];

const Bild = ({ children }) => (
  <svg
    viewBox="0 0 1920 1080"
    style={{ position: 'absolute', inset: 0, width: 1920, height: 1080 }}
  >
    {children}
  </svg>
);
/** Die Bühne im Bürgerhaus: gemalter Wald, Vorhang, Bretter */
const Saal = ({ mond = [1010, 250, 120] }) => (
  <Bild>
    <rect width={1920} height={1080} fill="#2c1420" />
    <Blatt d={scheibe(...mond, 'mond')} fill="#d9cb98" />
    {[
      ['#1f4d41', 760, 520, 210, 0],
      ['#143a31', 850, 470, 190, 90],
      ['#0c2821', 930, 360, 160, 20],
    ].map(([farbe, fuss, hoehe, abstand, versatz], r) => (
      <g key={farbe} style={papier('kulisse')}>
        {Array.from({ length: 13 }, (_, i) => (
          <path
            key={i}
            d={tanne(
              versatz + i * abstand - 100,
              fuss,
              hoehe * z(`h${r}${i}`, 0.72, 1.1),
              `t${r}-${i}`,
            )}
            fill={farbe}
          />
        ))}
      </g>
    ))}
    <Blatt d="M-40 830L500 822L1100 834L1960 824V1120H-40Z" fill="#54402a" />
    <Blatt d="M-40 950L700 942L1960 952V1120H-40Z" fill="#3d2d1d" />
    {[0, 1].map((rechts) => (
      <g key={rechts} transform={rechts ? 'translate(1920 0) scale(-1 1)' : undefined}>
        {[3, 2, 1, 0].map((i) => (
          <Blatt
            key={i}
            d={eckig([
              [-60, -60],
              [90 + i * 62, -60],
              [72 + i * 62 + z(`v${i}`, -10, 10), 420],
              [100 + i * 50, 880 + z(`u${i}`, -20, 20)],
              [-60, 900],
            ])}
            fill={i % 2 ? '#5d1e2c' : '#7a2738'}
          />
        ))}
      </g>
    ))}
  </Bild>
);

/* ---------- Figuren ---------- */
/** x, y: Mitte des Gesichts, mass: Bildpunkte je Einheit der Figur */
const Kopf = ({ n, x, y, mass, miene, t }) => (
  <PapierFigur
    name={n}
    ansicht="vorn"
    x={x}
    y={y + 766 * mass}
    hoehe={1160 * mass}
    t={t}
    saetze={SAETZE}
    pose={{ gesicht: miene }}
  />
);

/* ---------- 1. Der Dienstag fällt aus ---------- */
const TAGE = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag'];
const LOS = 0.7;
const blattform = (n) =>
  eckig([
    [-250, -62 + z(`${n}a`, -5, 5)],
    [20, -66],
    [250, -62 + z(`${n}b`, -5, 5)],
    [254, 62 + z(`${n}c`, -5, 5)],
    [-40, 66],
    [-252, 60 + z(`${n}d`, -5, 5)],
  ]);
const Tag = ({ tag, x, y, dreh = 0, hell }) => (
  <g transform={`translate(${x} ${y}) rotate(${dreh})`} style={papier()}>
    <path d={blattform(tag)} fill={hell ? '#e4d9b9' : '#d3c69f'} />
    <text x={-215} y={24} fontFamily="Alata" fontSize={72} fill="#14231d">
      {tag}
    </text>
  </g>
);
/** Lage des fallenden Blatts: wenige feste Stellungen, wie von Hand weitergelegt */
const FALL = [
  [0, 690, 395, 0],
  [0.12, 696, 412, 5],
  [0.3, 712, 470, 13],
  [0.42, 730, 590, 24],
  [0.54, 752, 740, 17],
  [0.66, 768, 890, 8],
  [0.78, 776, 985, -5],
];
const Kalender = () => {
  const t = useSekunde();
  const seit = t - LOS;
  const raus = seit >= 0;
  const [, bx, by, bd] = FALL.findLast(([s]) => seit - 0.15 >= s) ?? FALL[0];
  const [sx, sy, sd] = !raus ? [1420, 560, 0] : seit < 0.1 ? [1400, 455, -8] : [1330, 395, -24];
  return (
    <Bild>
      <rect width={1920} height={1080} fill="#173f37" />
      <Blatt d="M-40 -40L380 -40L352 1120H-40Z" fill="#12322c" />
      <Blatt d="M1690 -40H1960V1120H1716Z" fill="#12322c" />
      <Blatt d="M-40 985L900 976L1960 988V1120H-40Z" fill="#54402a" />
      <Blatt art="lage" d="M398 62L984 54L992 842L392 848Z" fill="#6a4527" />
      <Blatt art="lage" d="M398 62L984 54L985 166L396 172Z" fill="#8300E9" />
      <text x={692} y={140} textAnchor="middle" fontFamily="Alata" fontSize={72} fill="#fff">
        Diese Woche
      </text>
      <path d="M440 334L942 330L946 456L440 458Z" fill="#0c231e" />
      {TAGE.map(
        (tag, i) =>
          i !== 1 && <Tag key={tag} tag={tag} x={690} y={248 + i * 148} hell={i % 2 === 0} />,
      )}
      {/* Steckdose */}
      <Blatt art="lage" d="M1268 548L1576 540L1584 820L1262 826Z" fill="#e9dfc6" />
      <Blatt art="lage" d={scheibe(1422, 684, 104, 'dose')} fill="#b9ad8c" />
      <path d={scheibe(1388, 684, 15, 'loch1')} fill="#14231d" />
      <path d={scheibe(1458, 684, 15, 'loch2')} fill="#14231d" />
      {/* Kabel vom Dienstag zum Stecker, danach lose */}
      <g style={papier('kulisse')}>
        <path
          d={
            raus
              ? `M${sx} ${sy - 60}L${sx - 20} ${sy - 170}L1180 250L1080 330L1010 300L944 394`
              : 'M1422 560L1420 440L1330 350L1180 330L1080 400L944 394'
          }
          fill="none"
          stroke="#E42441"
          strokeWidth={20}
          strokeLinejoin="bevel"
        />
      </g>
      <g
        transform={`translate(${raus ? sx : 1422} ${raus ? sy : 655}) rotate(${sd})`}
        style={papier()}
      >
        {raus && (
          <path d="M-44 66L-24 66L-26 128L-42 128ZM24 66L44 66L42 128L26 128Z" fill="#b9ad8c" />
        )}
        <path d="M-34 -70L34 -72L46 -40L82 -22L78 70L-80 68L-82 -24L-46 -40Z" fill="#E42441" />
      </g>
      {raus && seit < 0.35 && (
        <text
          x={1500}
          y={330}
          fontFamily="Alata"
          fontSize={130}
          fill="#E9B628"
          transform="rotate(-6 1500 330)"
          style={papier()}
        >
          Plopp!
        </text>
      )}
      <Tag tag="Dienstag" x={bx} y={by} dreh={bd} />
    </Bild>
  );
};

/* ---------- 2. Zu zweit, 3. ganz nah ---------- */
const ZuZweit = () => {
  const t = useSekunde() + SCHNITTE[1];
  const dran = t >= 4.3;
  return (
    <>
      <Saal />
      <Kopf
        n="oma"
        x={600}
        y={500}
        mass={2.75}
        t={t}
        miene={{
          braue: 0.4,
          winkel: 0.3,
          blick_x: dran ? 0.9 : 0,
          lid: Math.max(0.15, lid(t, 4.25)),
        }}
      />
      <Kopf
        n="bassistin"
        x={1330}
        y={500}
        mass={2.75}
        t={t}
        miene={
          dran
            ? { braue: 0.9, lid: lid(t, 6.3) || -0.1, winkel: -0.6, blick_x: -0.9 }
            : { blick_x: -0.9, lid: Math.max(0.1, lid(t, 3.3)), winkel: 0.5 }
        }
      />
    </>
  );
};
const Nah = () => {
  const t = useSekunde() + SCHNITTE[2];
  const weg = t >= 8.9 && t < 9.5;
  return (
    <>
      <Saal mond={[1560, 230, 150]} />
      <Kopf
        n="oma"
        x={960}
        y={490}
        mass={5.2}
        t={t}
        miene={{
          braue: t > 8.1 ? 0.7 : 0.3,
          winkel: 0.3,
          blick_x: weg ? -1 : 0.9,
          lid: Math.max(0.2, lid(t, 8.55, 9.5)),
        }}
      />
    </>
  );
};

export const Clip = () => {
  const hoch = useFormat() === 'hoch';
  return (
    <AbsoluteFill style={{ background: '#0c231e', overflow: 'hidden' }}>
      <Papierfilter />
      {[Kalender, ZuZweit, Nah].map((Einstellung, i) => (
        <Sequence
          key={i}
          layout="none"
          from={SCHNITTE[i] * 30}
          durationInFrames={(SCHNITTE[i + 1] - SCHNITTE[i]) * 30}
        >
          <div
            style={{
              position: 'absolute',
              width: 1920,
              height: 1080,
              ...(hoch && { left: -420, top: 420 }),
            }}
          >
            <Einstellung />
          </div>
        </Sequence>
      ))}
      <Untertitel
        zeilen={SAETZE.map(([, text, von, bis]) => ({ text, von, bis: bis + 0.04 }))}
        hochAb={150}
      />
    </AbsoluteFill>
  );
};
