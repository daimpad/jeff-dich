import { gehenFrontal } from '../../../shared/brand/figuren/rigs/steuerung-frontal.js';
import { Flaeche } from '../danke-fuers-holz/helfer.jsx';
import { F, FREUDE, GESTE, Leute, NEUGIER, STAUNEN, tut } from '../musikwettbewerb/bilder.jsx';
import { Teil } from '../musikwettbewerb/requisiten.jsx';
import {
  BRETT,
  HAELT_BRETT,
  P,
  Putzer,
  TAG,
  TRAEGT_VOR,
  VOLL,
  lebendig,
  seite,
} from './bilder.jsx';
import { Breit, Klein } from './muffs.jsx';
import { Grasrand, KX, Kloplatz, Wiesenblick } from './kulissen.jsx';
import * as R from './requisiten.jsx';
import { Fahrt, useHoch, useSpiel } from './spiel.jsx';

/* Andere Standpunkte: von innen, über die Schulter, von der Bühne, aus dem Rohr, auf das Klemmbrett */

const L = '#0b1113';
const strich = { stroke: L, strokeWidth: 7, strokeLinejoin: 'round', strokeLinecap: 'round' };
const GANZ = [[0, 960, 540, 1080]];

/** Blick aus einer Kabine: Wände im Vordergrund, dazwischen die offene Tür */
const Tuerrahmen = ({ bad }) => (
  <Flaeche>
    <path
      d="M-20 -20H1940V1100H-20ZM600 96V1012H1320V96Z"
      fillRule="evenodd"
      fill={bad ? '#d8dfe2' : '#2c3934'}
    />
    {bad ? (
      <g stroke="#2f5f9a" strokeWidth={6} fill="none">
        {[0, 1, 2, 3, 4, 5].flatMap((r) =>
          [90, 270, 450, 1470, 1650, 1830].map((x) => {
            const y = 290 + r * 180;
            return (
              <g key={`${r}-${x}`}>
                <path d={`M${x - 90} ${y - 90}h180v180h-180Z`} strokeWidth={4} />
                <path d={`M${x} ${y - 58}L${x + 58} ${y}L${x} ${y + 58}L${x - 58} ${y}Z`} />
                <path
                  d={`M${x - 90} ${y - 36}Q${x - 52} ${y - 52} ${x - 36} ${y - 90}M${x + 90} ${y + 36}Q${x + 52} ${y + 52} ${x + 36} ${y + 90}`}
                />
              </g>
            );
          }),
        )}
        <path d="M-20 196H540M1380 196H1940" stroke="#24508a" strokeWidth={20} />
      </g>
    ) : (
      <g fill="none" stroke="#1d2925" strokeWidth={9}>
        <path d="M120 -20V1100M300 -20V1100M470 -20V1100M1450 -20V1100M1630 -20V1100M1810 -20V1100" />
      </g>
    )}
    {/* Zarge und Schwelle */}
    <path
      d="M540 40H1380V1100H1320V96H600V1100H540Z"
      fill={bad ? '#f3ead2' : '#1f5a52'}
      {...strich}
    />
    <path d="M540 1012H1380V1100H540Z" fill={bad ? '#a8633c' : '#26312d'} {...strich} />
    <path d="M600 96L470 150V1060L600 1012Z" fill="#225850" {...strich} />
  </Flaeche>
);
/** Die Vier von innen: Ein Gast kommt auf uns zu */
export const VonInnen = () => (
  <Fahrt quer={GANZ} hoch={GANZ}>
    <Wiesenblick>
      <P n="buerger-5" x={985} y={1330} basis={1150} pose={gehenFrontal(0.2)} />
    </Wiesenblick>
    <Tuerrahmen />
  </Fahrt>
);
/** Aus dem Bad in Lissabon hinaus auf die Wiese */
export const AusDemBad = () => (
  <Fahrt quer={GANZ} hoch={GANZ}>
    <Wiesenblick>
      <P
        n="oma"
        x={1060}
        y={1180}
        basis={960}
        pose={tut(HAELT_BRETT, { braue: 0.7, winkel: 0.4 }, -0.5, 4)}
        haelt={BRETT(1.55)}
      />
    </Wiesenblick>
    <Tuerrahmen bad />
    <Putzer x={420} y={1750} basis={1650} blick="hinten" pose={{ kopf: 5 }} traegt={undefined} />
  </Fahrt>
);
/** Rücken der Wartenden, dahinter Oma an ihrem Tisch */
export const Schlange = () => (
  <Fahrt quer={GANZ} hoch={GANZ}>
    <Kloplatz offen={{ 4: 'lissabon' }}>
      <P
        n="oma"
        x={960}
        y={890}
        basis={400}
        pose={tut({ ...HAELT_BRETT, ...GESTE.zeigen('rechts') }, { winkel: 0.3 }, 0.2, 3)}
        haelt={BRETT(0.58)}
      />
      <P n="buerger-3" blick="hinten" x={useHoch() ? 750 : 330} y={1640} basis={1350} />
      <P
        n="crew-2"
        blick="hinten"
        x={useHoch() ? 1220 : 1500}
        y={1660}
        basis={1320}
        pose={GESTE.hoch('rechts')}
      />
    </Kloplatz>
  </Fahrt>
);
/** Über Omas Schulter hinunter zu den beiden */
export const UeberOma = () => (
  <Fahrt quer={GANZ} hoch={GANZ}>
    <Wiesenblick>
      <Breit bild="gelangweilt_vorn" x={560} y={900} mass={0.72} />
      <Klein bild="meckert_halb_rechts" x={890} y={965} mass={0.66} />
      <Grasrand y={1090} hoch={1.2} />
      <P
        n="oma"
        blick="hinten"
        x={useHoch() ? 1310 : 1490}
        y={2080}
        basis={2100}
        pose={{ kopf: 4 }}
      />
    </Wiesenblick>
  </Fahrt>
);
/** Von der Bühne aus: vorn die Muffs, dahinter das Publikum */
export const VonDerBuehne = () => {
  const { t } = useSpiel();
  return (
    <Fahrt quer={GANZ} hoch={GANZ}>
      <Wiesenblick>
        <Leute
          liste={lebendig(
            VOLL.map(([n, , , pose, wohin], i) => [
              n,
              110 + i * 155,
              850 + (i % 3) * 34,
              wohin === 'vorn' ? pose : tut(GESTE.jubel, FREUDE, i % 2 ? 0.5 : -0.5, 4),
              'vorn',
            ]),
            t,
          )}
          licht={TAG}
          basis={440}
          bezug={860}
        />
        <Klein bild="beleidigt_vorn" x={800} y={1010} mass={0.6} />
        <Teil x={794} y={835} dreh={-9}>
          <R.Toertchen />
        </Teil>
        <Breit bild="stimmt_zu_vorn" x={1130} y={1016} mass={0.62} />
      </Wiesenblick>
    </Fahrt>
  );
};
/** Aus dem Rohr heraus: rundum Rohrwand, in der Öffnung ein Muff */
const Rohrblick = ({ farbe, dunkel, children }) => (
  <Fahrt quer={GANZ} hoch={GANZ}>
    <Flaeche>
      <rect width={1920} height={1080} fill="#4a3524" />
      <path d="M0 300Q500 220 960 260T1920 240V0H0Z" fill="#140f0d" />
    </Flaeche>
    {children}
    <Flaeche>
      {[
        [470, 440, '#0b1113'],
        [486, 456, farbe],
        [600, 566, dunkel],
        [760, 720, '#1c1412'],
      ].map(([rx, ry, f], i, alle) => {
        const [ax, ay] = alle[i + 1] ?? [2400, 2400];
        return (
          <path
            key={f}
            fillRule="evenodd"
            d={`M${960 - rx} 540a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0ZM${960 - ax} 540a${ax} ${ay} 0 1 0 ${2 * ax} 0a${ax} ${ay} 0 1 0 ${-2 * ax} 0Z`}
            fill={f}
            stroke={L}
            strokeWidth={6}
          />
        );
      })}
      <path d="M700 1016Q820 1060 960 1050T1220 1010L1300 1100H620Z" fill="#7a4a1f" {...strich} />
      <path
        d="M760 1046Q850 1070 940 1068"
        fill="none"
        stroke="#b57a3a"
        strokeWidth={9}
        strokeLinecap="round"
      />
    </Flaeche>
  </Fahrt>
);
export const AusDemRohr = () => (
  <Rohrblick farbe="#c79a2c" dunkel="#7d5f1c">
    <Breit tag={false} bild="gaehnt_vorn" x={1130} y={860} mass={1.25} />
    <Klein tag={false} bild="meckert_vorn" x={800} y={980} mass={1.3} />
  </Rohrblick>
);
/** Omas Liste, bildfüllend */
export const Liste = () => (
  <Fahrt quer={GANZ} hoch={GANZ}>
    <Wiesenblick />
    <Flaeche>
      <g transform={`translate(960 600) rotate(-3) scale(${useHoch() ? 0.56 : 1})`}>
        <path d="M-560 -520L540 -540L570 620L-540 640Z" fill="#7a4d28" {...strich} />
        <path
          d="M-500 -470Q0 -500 480 -486M-510 560Q0 540 520 556"
          fill="none"
          stroke="#5a3719"
          strokeWidth={9}
        />
        <path d="M-460 -430L440 -446L462 640H-446Z" fill="#f1e8cf" {...strich} />
        <path d="M-210 -590L190 -600L214 -420L-218 -412Z" fill="#aab3b1" {...strich} />
        <path d="M-190 -470L200 -480L214 -420L-218 -412Z" fill="#7c8785" {...strich} />
        {[
          ['1', 'Neroth, über Daun'],
          ['2', 'Hochzeit'],
          ['3', 'Flugzeug'],
          ['4', 'Lissabon'],
          ['5', 'besetzt'],
          ['6', 'bitte nicht fragen'],
        ].map(([n, was], i) => (
          <g key={n} transform={`translate(-390 ${-296 + i * 134}) rotate(${i % 2 ? -0.8 : 0.7})`}>
            <text fontFamily="Alata" fontSize={82} fill="#002808">
              {n}
            </text>
            <text x={92} fontFamily="Alata" fontSize={62} fill="#002808">
              {was}
            </text>
            <path d="M-20 34Q300 26 800 32" stroke="#a9a184" strokeWidth={4} fill="none" />
          </g>
        ))}
        <path
          d="M300 116l26 34l66 -84"
          fill="none"
          stroke="#E42441"
          strokeWidth={16}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </Flaeche>
  </Fahrt>
);
/** Die Torte schwebt auf Augenhöhe durchs Bild, dahinter das Kind, das sie trägt */
export const TorteNah = () => (
  <Fahrt quer={GANZ} hoch={GANZ}>
    <Wiesenblick>
      <P n="braut-2" x={1500} y={1500} basis={1300} pose={tut(GESTE.klatschen, FREUDE, -0.8, -4)} />
      <P
        n="kind-2"
        x={860}
        y={1560}
        basis={1500}
        pose={tut(TRAEGT_VOR, { ...STAUNEN, rund: 0.3 }, 0.4, 5)}
      />
      <Teil x={868} y={1330} mass={2.5} dreh={-4}>
        <R.Torte />
      </Teil>
    </Wiesenblick>
  </Fahrt>
);

/** Strichmensch, Standpunkt zwischen den Füßen */
const Mensch = ({ x, y, dreh = 0, mass = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${dreh}) scale(${mass})`}>
    <circle cy={-122} r={24} />
    <path d="M0 -98V-42M-34 -64L0 -84L36 -66M-26 0L0 -42L28 0" />
  </g>
);
const Haeuschen = ({ x, y }) => (
  <path
    transform={`translate(${x} ${y})`}
    d="M-62 0V-176Q0 -204 62 -176V0ZM-40 -4V-150H40V-4M22 -76h6"
  />
);
/** Der Plan in vier Blättern: hinein, Rohre gekreuzt, weg, kein Festival */
const SKIZZE = [
  <g key="rein">
    <Haeuschen x={70} y={90} />
    <Mensch x={-120} y={90} />
    <path d="M-70 -120q50 -50 90 -8M20 -128l-4 -30M20 -128l-32 4" />
  </g>,
  <g key="rohre">
    <Haeuschen x={-90} y={-30} />
    <Haeuschen x={90} y={-30} />
    <path d="M-110 -30C-110 70 70 40 70 150M-70 -30C-70 50 110 50 110 150M110 -30C110 70 -70 40 -70 150M70 -30C70 50 -110 50 -110 150" />
  </g>,
  <g key="weg">
    <Mensch x={40} y={20} dreh={62} />
    <path d="M-170 110q60 -10 110 -62M-150 40q40 -4 70 -30M-90 130q50 -20 80 -60" />
  </g>,
  <g key="aus">
    <path d="M-140 90V-60Q0 -170 140 -60V90ZM-140 -60H140M-90 90V20H90V90" />
    <Mensch x={0} y={18} mass={0.5} />
    <path d="M-170 -150L170 120M170 -150L-170 120" stroke="#E42441" strokeWidth={22} />
  </g>,
];
const TITEL = ['rein', 'Rohre um', 'weg', 'kein Festival'];
/** Aufsicht auf den Boden der Höhle: Klopapier, darauf die Skizze */
export const Plan = () => {
  const hoch = useHoch();
  // Im Hochformat läuft die Bahn von oben nach unten
  const ort = (i) => (hoch ? [960, 165 + i * 250] : [270 + i * 460, 540]);
  const [b, h] = hoch ? [260, 125] : [230, 250];
  return (
    <Fahrt quer={GANZ} hoch={GANZ}>
      <Flaeche>
        <rect width={1920} height={1080} fill="#4a3524" />
        <path
          d="M0 90Q500 30 900 80T1920 40V0H0ZM0 1000Q600 940 1100 1010T1920 980V1080H0Z"
          fill="#3a291c"
        />
        <path
          d="M90 210h60M400 150h40M1500 170h70M1780 230h50M160 900h60M760 930h50M1300 900h70M1700 910h40"
          stroke="#6b4e36"
          strokeWidth={8}
          strokeLinecap="round"
        />
        {SKIZZE.map((bild, i) => {
          const [x, y] = ort(i);
          return (
            <g key={bild.key} transform={`translate(${x} ${y}) rotate(${[-1, 0.8, -0.6, 1][i]})`}>
              <path d={`M${-b} ${-h}H${b}V${h}H${-b}Z`} fill="#fbf7e9" {...strich} />
              <path
                d={hoch ? `M${-b} ${h - 5}H${b}` : `M${b - 5} ${-h}V${h}`}
                stroke="#b8b097"
                strokeWidth={6}
                strokeDasharray="18 14"
              />
              <g
                transform={hoch ? 'translate(-100 14) scale(.56)' : 'translate(0 -30)'}
                fill="none"
                stroke="#002808"
                strokeWidth={13}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {bild}
              </g>
              <text
                x={hoch ? 125 : 0}
                y={hoch ? 14 : 205}
                fontFamily="Alata"
                fontSize={hoch ? 40 : 58}
                textAnchor="middle"
                fill="#002808"
              >
                {TITEL[i]}
              </text>
            </g>
          );
        })}
      </Flaeche>
      {!hoch && <R.Haufen x={1800} y={1040} mass={1.6} />}
    </Fahrt>
  );
};
