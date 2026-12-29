import { gehen } from '../../../shared/brand/figuren/rigs/steuerung.js';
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
import { Grasrand, KX, Kabine, Kloplatz, Leitung, Wiesenblick } from './kulissen.jsx';
import * as R from './requisiten.jsx';
import { GAST, Fahrt, useHoch, useSpiel } from './spiel.jsx';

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
      <P n={GAST} x={985} y={1330} basis={1150} pose={gehenFrontal(0.2)} />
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
/** Bad in Lissabon: Der Gast sitzt in der Wanne, der Mann mit der Zahnbürste geht an ihm vorbei aufs Klo */
export const BadLissabon = () => {
  const { t } = useSpiel();
  const hoch = useHoch();
  const [kx, mx, wx, wm] = hoch ? [810, 975, 1080, 0.78] : [420, 900, 1400, 1];
  return (
    <Fahrt quer={GANZ} hoch={GANZ}>
      <Flaeche>
        <rect width={1920} height={1080} fill="#f3ead2" />
        <path d="M0 470H1920V880H0Z" fill="#d8dfe2" />
        <g stroke="#2f5f9a" strokeWidth={5} fill="none">
          {Array.from({ length: 48 }, (_, i) => {
            const [x, y] = [(i % 16) * 124 + 40, 536 + Math.floor(i / 16) * 124];
            return (
              <g key={i}>
                <path d={`M${x - 62} ${y - 62}h124v124h-124Z`} strokeWidth={3} />
                <path
                  d={`M${x} ${y - 40}L${x + 40} ${y}L${x} ${y + 40}L${x - 40} ${y}Z`}
                  fill="#7fa9d6"
                />
                <circle cx={x} cy={y} r={11} fill="#E9B628" stroke="none" />
              </g>
            );
          })}
        </g>
        <path d="M0 470H1920" stroke="#24508a" strokeWidth={22} />
        <path d="M0 880H1920V1080H0Z" fill="#a8633c" {...strich} />
        <path
          d="M0 970H1920M300 880L200 1080M760 880L720 1080M1200 880L1240 1080M1640 880L1760 1080"
          stroke="#7c4427"
          strokeWidth={6}
        />
        {/* Fenster: Dächer und Fluss */}
        <g transform={hoch ? 'translate(1090 210) scale(.8)' : 'translate(1130 210)'}>
          <path d="M-190 -170H190V190H-190Z" fill="#f0b36a" {...strich} />
          <circle cx={100} cy={-90} r={36} fill="#fbe3a4" />
          <path d="M-190 10H190V80H-190Z" fill="#7fa7b5" />
          <path
            d="M-190 190V60L-130 10L-70 60V40L0 -14L70 40V70L130 24L190 70V190Z"
            fill="#c65b36"
            {...strich}
          />
          <path d="M-172 92H-90V190H-172ZM-52 78H52V190H-52ZM90 100H172V190H90Z" fill="#f3e7cd" />
          <path d="M-20 120H22V190H-20Z" fill="#E9B628" {...strich} />
          <path
            d="M-190 -170H190V190H-190ZM0 -170V190"
            fill="none"
            stroke="#fbf7e9"
            strokeWidth={20}
          />
          <path d="M-204 -184H204V204H-204Z" fill="none" {...strich} />
        </g>
        <Kabine n="4" x={kx} y={902} mass={hoch ? 1.35 : 1.75} innen="leer" />
      </Flaeche>
      <Putzer
        blick="links"
        traegt={<R.ZahnbuersteSeite />}
        x={mx}
        y={hoch ? 925 : 965}
        basis={hoch ? 520 : 690}
        pose={seite(gehen(0.2 + t * 0.4), FREUDE)}
      />
      <P
        n={GAST}
        x={wx + 40 * wm}
        y={hoch ? 1225 : 1290}
        basis={760 * wm}
        frei
        pose={tut(
          { ...GESTE.winken('links'), oberarm_rechts: 60, unterarm_rechts: 70 },
          { ...STAUNEN, auf: 0.7 },
          -0.9,
          -6,
        )}
      />
      <Flaeche>
        <g transform={`translate(${wx} 1010) scale(${wm})`}>
          <path
            d="M-420 -170H420Q412 -40 330 20H-330Q-412 -40 -420 -170Z"
            fill="#fbf7e9"
            {...strich}
          />
          <path d="M250 -168H420Q412 -40 330 20H200Q260 -60 250 -168Z" fill="#cfc7ae" />
          <path d="M-306 10H306V240H-306Z" fill="#7fa9d6" {...strich} />
          <path
            d="M-300 20L-340 74M300 20L340 74"
            stroke={L}
            strokeWidth={34}
            strokeLinecap="round"
          />
          <path
            d="M-300 20L-340 74M300 20L340 74"
            stroke="#E9B628"
            strokeWidth={20}
            strokeLinecap="round"
          />
          <path
            d="M-420 -168Q-430 -230 -350 -224Q-320 -280 -250 -240Q-190 -290 -130 -236Q-70 -270 -20 -226Q40 -276 100 -232Q170 -284 230 -236Q300 -272 340 -222Q430 -232 420 -168Z"
            fill="#eaf6f6"
            {...strich}
          />
          <path
            d="M-330 -196q30 -24 60 0M-120 -206q34 -26 66 0M110 -200q30 -24 62 0M280 -194q26 -20 52 0"
            fill="none"
            stroke="#9cc3c4"
            strokeWidth={7}
            strokeLinecap="round"
          />
          <path d="M-436 -186H436V-150H-436Z" fill="#fbf7e9" {...strich} />
        </g>
      </Flaeche>
      <R.Ente x={wx - 260 * wm} y={1010 - 196 * wm} mass={1.1 * wm} dreh={-6} />
    </Fahrt>
  );
};
/** Am gelben Rohr hängt ein Haltestellenschild: Es führt in beide Richtungen */
export const Fahrplan = () => {
  const hoch = useHoch();
  return (
    <Fahrt quer={GANZ} hoch={GANZ}>
      <Flaeche>
        <rect width={1920} height={1080} fill="#140f0d" />
        <path d="M0 860Q500 820 960 850T1920 840V1080H0Z" fill="#4a3524" {...strich} />
        <Leitung
          farbe="#c79a2c"
          breite={hoch ? 150 : 190}
          d={
            hoch
              ? 'M700 -40C700 200 1220 160 1220 420V1120'
              : 'M-60 250C300 250 420 180 800 190S1500 260 1980 210'
          }
          muffen={
            hoch
              ? [[1220, 520]]
              : [
                  [330, 236, 84],
                  [1560, 228, 93],
                ]
          }
        />
      </Flaeche>
      <R.Haltestelle x={hoch ? 940 : 960} y={hoch ? 520 : 350} mass={hoch ? 1 : 1.9} dreh={-2} />
      <R.Haufen x={hoch ? 720 : 240} y={1000} mass={hoch ? 1.2 : 2} fliege />
      {!hoch && <R.Ente x={1690} y={985} mass={1.8} />}
    </Fahrt>
  );
};
/** Omas Liste, bildfüllend */
export const Liste = () => {
  // Beim ersten Mal steht nur da, was Oma schon weiß
  const spaeter = useSpiel().mal === 2;
  return (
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
            <g
              key={n}
              transform={`translate(-390 ${-296 + i * 134}) rotate(${i % 2 ? -0.8 : 0.7})`}
            >
              <text fontFamily="Alata" fontSize={82} fill="#002808">
                {n}
              </text>
              <text x={92} fontFamily="Alata" fontSize={62} fill="#002808">
                {spaeter || i > 2 ? was : ''}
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
};
/** Die Torte schwebt auf Augenhöhe durchs Bild, dahinter das Kind, das sie trägt */
export const TorteNah = () => (
  <Fahrt quer={GANZ} hoch={GANZ}>
    <Wiesenblick>
      <P n="braut-2" x={1500} y={1500} basis={1300} pose={tut(GESTE.klatschen, FREUDE, -0.8, -4)} />
      <P
        n="kind-2"
        x={860}
        y={1290}
        basis={1500}
        pose={tut(TRAEGT_VOR, { ...STAUNEN, rund: 0.3 }, 0.4, 5)}
      />
      <Teil x={868} y={1048} mass={1.7} dreh={-3}>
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
/** Aufsicht: Klopapier, darauf die Skizze. mal 1 im Gras, mal 2 im Gras und falsch herum gehalten; sonst in der Höhle */
export const Plan = () => {
  const { mal } = useSpiel();
  const wiese = mal === 1 || mal === 2;
  const hoch = useHoch();
  // Im Hochformat läuft die Bahn von oben nach unten
  const ort = (i) => (hoch ? [960, 165 + i * 250] : [270 + i * 460, 540]);
  const [b, h] = hoch ? [260, 125] : [230, 250];
  return (
    <Fahrt quer={GANZ} hoch={GANZ}>
      <Flaeche>
        <rect width={1920} height={1080} fill={wiese ? '#3a4a24' : '#4a3524'} />
        <path
          d="M0 90Q500 30 900 80T1920 40V0H0ZM0 1000Q600 940 1100 1010T1920 980V1080H0Z"
          fill={wiese ? '#2c3a1b' : '#3a291c'}
        />
        <path
          d="M90 210h60M400 150h40M1500 170h70M1780 230h50M160 900h60M760 930h50M1300 900h70M1700 910h40"
          stroke={wiese ? '#566a35' : '#6b4e36'}
          strokeWidth={8}
          strokeLinecap="round"
        />
        <g transform={mal === 2 ? 'rotate(180 960 540)' : undefined}>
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
        </g>
        {mal === 2 && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {[
              [L, 44],
              ['#E9B628', 28],
            ].map(([farbe, breite]) => (
              <path
                key={farbe}
                d={
                  hoch
                    ? 'M1206 70C1212 300 1212 700 1204 980M1180 940L1204 985L1226 940'
                    : 'M260 190C700 90 1200 90 1650 170M1580 100L1656 172L1570 226'
                }
                stroke={farbe}
                strokeWidth={breite}
              />
            ))}
          </g>
        )}
      </Flaeche>
      {!hoch && !wiese && <R.Haufen x={1800} y={1040} mass={1.6} />}
    </Fahrt>
  );
};
