import { memo, useMemo } from 'react';
import { random } from 'remotion';
import { poseFuer } from '../../../shared/brand/figuren/rigs/steuerung.js';
import { poseFuerFrontal } from '../../../shared/brand/figuren/rigs/steuerung-frontal.js';
import { Element } from '../Element.jsx';
import { Umgebung } from '../Umgebung.jsx';
import { useFormat } from '../format.js';
import { Flaeche, Ort } from '../danke-fuers-holz/helfer.jsx';
import { F, Leute, dicht } from '../musikwettbewerb/bilder.jsx';
import { Gegenblick } from '../musikwettbewerb/kulissen.jsx';
import { Teil } from '../musikwettbewerb/requisiten.jsx';
import { L, duenn, strich } from '../weltstadt/strich.js';
import { Bewegt, N } from './gemeinsam.jsx';
import { mitWeg, phase, useRegie } from './leben.jsx';
import { useLage } from '../weltstadt/lage.jsx';
import { Brett, Fernseher, Roboter, Sofaband, Wal } from './bands.jsx';

/* Der Saal als Castingshow: Vorhänge, Kran, Kugel, Jurytisch; dazu das Fenster von außen */

const kante = { ...strich, strokeWidth: 3.4 };
const zug = { fill: 'none', ...strich };
const z = (n) => random(`casting-${n}`);
const GOLD = ['#E9B628', '#a87a17', '#f3d777'];
const MATT = ['#b98d1c', '#7a5a14', '#E9B628'];
const LILA = ['#7304cc', '#43087a', '#a95cf0'];

/** Glitzervorhang aus Streifen, unten ungleich lang */
export const Glitzer = memo(function Glitzer({
  von,
  bis,
  oben,
  unten,
  farben = MATT,
  schritt = 22,
  name = 'g',
}) {
  const zahl = Math.round((bis - von) / schritt);
  return (
    <Flaeche>
      {Array.from({ length: zahl }, (_, i) => {
        const x = von + i * schritt;
        const u = unten - z(`${name}${i}`) * 34;
        return (
          <path
            key={i}
            d={`M${x} ${oben}H${x + schritt}L${x + schritt - 2} ${u}L${x + schritt / 2} ${u + 12}L${x + 1} ${u - 3}Z`}
            fill={farben[i % 2]}
            {...duenn}
            strokeWidth={2.4}
          />
        );
      })}
      {Array.from({ length: Math.round((zahl * (unten - oben)) / 90) }, (_, i) => {
        const [x, y] = [
          von + z(`${name}x${i}`) * (bis - von),
          oben + z(`${name}y${i}`) * (unten - oben - 40),
        ];
        return (
          <path
            key={i}
            d={`M${x} ${y - 9}L${x + 3} ${y - 3}L${x + 9} ${y}L${x + 3} ${y + 3}L${x} ${y + 9}L${x - 3} ${y + 3}L${x - 9} ${y}L${x - 3} ${y - 3}Z`}
            fill={farben[2]}
          />
        );
      })}
      <path
        d={`M${von - 8} ${oben - 8}H${bis + 8}V${oben + 8}H${von - 8}Z`}
        fill="#6b4424"
        {...kante}
      />
    </Flaeche>
  );
});
const Birnen = ({ punkte }) =>
  punkte.map(([x, y], i) => (
    <circle
      key={i}
      cx={x}
      cy={y}
      r={7.5}
      fill={i % 2 ? '#fff0b8' : '#E9B628'}
      {...duenn}
      strokeWidth={2.4}
    />
  ));
const Schriftzug = ({ breit = 560, ...ort }) => (
  <Teil {...ort}>
    <path
      d={`M${-breit / 2} -46L${breit / 2} -52L${breit / 2 + 8} 44L${-breit / 2 - 6} 48Z`}
      fill="#E42441"
      {...strich}
    />
    <path
      d={`M${-breit / 2 - 4} 28L${breit / 2 + 6} 24L${breit / 2 + 8} 44L${-breit / 2 - 6} 48Z`}
      fill="#8c1f30"
    />
    <text
      y={24}
      textAnchor="middle"
      fontFamily="Alata"
      fontSize={64}
      letterSpacing={9}
      fill="#f2ead2"
      stroke={L}
      strokeWidth={8}
      paintOrder="stroke"
    >
      BANDCASTING
    </text>
    <Birnen
      punkte={Array.from({ length: 13 }, (_, i) => [
        -breit / 2 + 14 + (i * (breit - 28)) / 12,
        i % 2 ? -46 : 42,
      ])}
    />
  </Teil>
);

/* ---------- Kran ---------- */

/** Schild am Kran. zahl: Kreidestriche */
export const Schild = ({ zahl: striche = 0, gross, ...lage }) => {
  const r = useRegie('schild');
  const zahl = r.zahl ?? striche;
  return (
    <Teil {...mitWeg(lage, r)}>
      <path
        d="M-166 -84L-60 -92L158 -86L168 -10L160 88L20 82L-160 90L-170 6Z"
        fill="#a5713c"
        {...strich}
      />
      <path d="M-168 44Q0 34 166 42L160 88L20 82L-160 90Z" fill="#7d5029" />
      <path
        d="M-150 -62Q-90 -70 -40 -64M60 -72Q110 -76 146 -70M-152 18Q-100 12 -70 20"
        {...zug}
        stroke="#7d5029"
        strokeWidth={4}
      />
      {[
        [-146, -68],
        [142, -66],
        [-144, 70],
        [142, 68],
      ].map(([x, y]) => (
        <circle key={x + y} cx={x} cy={y} r={6} fill="#aab3b1" {...duenn} />
      ))}
      <g fontFamily="Alata" fill="#0b1113" textAnchor="middle">
        <text y={-34} fontSize={47} transform="rotate(-2)">
          Höchstens
        </text>
        <text y={20} fontSize={60} transform="rotate(-1)">
          4 Bands
        </text>
      </g>
      <g fill="none" stroke="#f7f1df" strokeWidth={gross ? 8 : 10} strokeLinecap="round">
        {Array.from({ length: zahl }, (_, i) => (
          <path key={i} d={`M${-60 + i * 38} 76Q${-64 + i * 38} 56 ${-52 + i * 38} 36`} />
        ))}
      </g>
    </Teil>
  );
};
const Gitter = ({ x, oben, unten, b = 92, riss }) => {
  const holz = (d, i) => (
    <g key={i}>
      <path d={d} {...zug} strokeWidth={19} />
      <path d={d} {...zug} strokeWidth={11} stroke="#a5471f" />
    </g>
  );
  const h = 74;
  const felder = Math.round((unten - oben) / h);
  return (
    <g>
      {Array.from({ length: felder }, (_, i) =>
        holz(
          `M${x + (i % 2 ? -b / 2 : b / 2)} ${oben + i * h}L${x + (i % 2 ? b / 2 : -b / 2)} ${oben + (i + 1) * h}`,
          i,
        ),
      )}
      {holz(`M${x - b / 2} ${oben}V${unten}`, 'l')}
      {holz(`M${x + b / 2} ${oben}V${unten}`, 'r')}
      {riss && (
        <path
          d={`M${x + b / 2 - 16} ${unten - 96}l12 9l-8 9l16 10l-10 8l14 9`}
          {...zug}
          strokeWidth={6}
        />
      )}
    </g>
  );
};
/** Alter Kran durch die Dachluke. haken: Höhe der Greiferspitze; greift: 0 offen, 1 zu */
export const Kran = ({
  x = 960,
  unten = 236,
  haken: h = 400,
  zahl: striche,
  schild = true,
  greift: g = 0,
  riss: risse,
  luke = true,
  seilX: sx = 0,
}) => {
  const { film, t } = useLage();
  const r = useRegie('kran');
  const haken = h + (r.haken ?? 0);
  const seilX = sx + (r.seilX ?? (film ? 7 * Math.sin(t * 1.5) : 0));
  const { greift = g, riss = risse, zahl = striche } = r;
  return (
    <>
      <Flaeche>
        {luke && (
          <>
            <path
              d={`M${x - 170} -20L${x + 170} -20L${x + 200} 78L${x - 200} 78Z`}
              fill="#6b4424"
              {...strich}
            />
            <path
              d={`M${x - 150} -20L${x + 150} -20L${x + 172} 60L${x - 172} 60Z`}
              fill="#101a34"
              {...kante}
            />
            {[
              [-120, 20],
              [-90, 44],
              [84, 14],
              [122, 40],
              [100, 52],
            ].map(([a, b]) => (
              <circle key={a} cx={x + a} cy={b} r={3} fill="#f2ead2" />
            ))}
          </>
        )}
        <Gitter x={x} oben={-60} unten={unten} riss={riss} />
        <path d={`M${x} ${unten + 6}L${x + seilX} ${haken - 96}`} {...zug} strokeWidth={9} />
        <path
          d={`M${x} ${unten + 6}L${x + seilX} ${haken - 96}`}
          {...zug}
          strokeWidth={3.4}
          stroke="#c9cfca"
        />
        <circle cx={x} cy={unten} r={36} fill="#59676a" {...strich} />
        <circle cx={x} cy={unten} r={13} fill="#E9B628" {...kante} />
        <g transform={`translate(${x + seilX} ${haken - 100})`}>
          <path d="M-34 -14L34 -16L42 16L-42 18Z" fill="#E9B628" {...strich} />
          <path d="M10 -15L34 -16L42 16L12 17Z" fill="#a87a17" />
          {[-1, 0, 1].map((s) => (
            <g key={s} transform={`translate(${s * 28} 16) rotate(${-s * (greift ? -4 : 22)})`}>
              <path d={`M0 0Q${s * 26} 40 ${s * 6} 86`} {...zug} strokeWidth={18} />
              <path
                d={`M0 0Q${s * 26} 40 ${s * 6} 86`}
                {...zug}
                strokeWidth={10}
                stroke="#aab3b1"
              />
            </g>
          ))}
        </g>
      </Flaeche>
      {schild && <Schild x={x + 8} y={150} mass={0.92} zahl={zahl} />}
    </>
  );
};

/* ---------- Kugel ---------- */

const GLAS = '#24544c';
/** Durchsichtige Kugel, Mitte 0/0, Radius 250, oben offen. children: Inhalt, Maße der Kugel */
export const Kugel = ({ children, fuss = true, riss: risse, ...lage }) => {
  const r = useRegie('kugel');
  const { riss = risse } = r;
  if (r.fort) return null;
  return (
    <Ort {...mitWeg(lage, r)}>
      <Teil>
        {fuss && (
          <>
            <path d="M-210 288Q0 268 230 288Q190 306 0 308Q-190 306 -210 288Z" fill="#12180f" />
            <path d="M-150 206L150 206L182 286L-182 288Z" fill="#6b4424" {...strich} />
            <path d="M-170 262L172 260L182 286L-182 288Z" fill="#45290f" />
          </>
        )}
        <circle r={250} fill={GLAS} />
      </Teil>
      <div
        style={{
          position: 'absolute',
          left: -250,
          top: -250,
          width: 500,
          height: 500,
          borderRadius: '50%',
          overflow: 'hidden',
        }}
      >
        <div style={{ position: 'absolute', left: 250, top: 250 }}>{children}</div>
      </div>
      <Teil>
        <path
          d="M-112 -223Q-240 -160 -250 0Q-246 236 0 250Q246 236 250 0Q240 -160 112 -223"
          {...zug}
          strokeWidth={17}
        />
        <path
          d="M-112 -223Q-240 -160 -250 0Q-246 236 0 250Q246 236 250 0Q240 -160 112 -223"
          {...zug}
          strokeWidth={8}
          stroke="#a9d3c6"
        />
        <path
          d="M-124 -240Q0 -262 124 -240Q132 -224 118 -212Q0 -232 -118 -212Q-132 -224 -124 -240Z"
          fill="#a9d3c6"
          {...strich}
        />
        <path
          d="M-214 -44Q-202 -120 -150 -166M-218 -12L-216 -2"
          {...zug}
          stroke="#e2f2ea"
          strokeWidth={13}
        />
        <path d="M206 78Q186 140 138 178" {...zug} stroke="#e2f2ea" strokeWidth={9} />
        {riss && (
          <path
            d="M150 -196L120 -150L150 -120L104 -76L128 -40M120 -150L84 -146M104 -76L70 -84"
            {...zug}
            stroke="#f2ead2"
            strokeWidth={6}
          />
        )}
      </Teil>
    </Ort>
  );
};
/** Was schon in der Kugel liegt: 1 Wal, 2 Fernseher, 3 Sofa, 4 Brett und Roboter */
/** Was zuletzt hineinkam (zahl), bewegt im Film die Regie „neu“ */
export const Inhalt = ({ zahl, mund = 0.2, muffs }) => {
  const neu = (nummer, teil) =>
    nummer === zahl && !muffs ? <Bewegt regie="neu">{teil}</Bewegt> : zahl >= nummer && teil;
  return (
    <>
      {neu(4, <Brett x={-22} y={118} mass={0.46} dreh={-66} fuesse={false} streicht={0} />)}
      {neu(1, <Wal x={-8} y={236} mass={0.46} mund={mund} wach={0.4} band={zahl < 2} />)}
      {neu(2, <Fernseher x={-84} y={62} mass={0.38} dreh={-7} ohneWagen art="liegt" />)}
      {neu(3, <Sofaband x={104} y={82} mass={0.44} dreh={14} tapete={false} />)}
      {neu(4, <Roboter x={-8} y={-128} mass={0.46} />)}
      {muffs}
    </>
  );
};

/* ---------- Jurytisch ---------- */

const JURY = ['buergermeister', 'sickelzahn', 'pfauenfigur', 'spiegelfigur'];
/** Turm von unten nach oben; oben: Tischplatte, darunter Stoffbahnen */
export const Tischturm = ({ x = 1560, oben = -100, unten = 840, b = 300 }) => {
  const [l, r] = [x - b / 2, x + b / 2];
  return (
    <Flaeche>
      <path
        d={`M${l - 40} ${unten + 8}Q${x} ${unten - 10} ${r + 50} ${unten + 8}Q${x} ${unten + 28} ${l - 40} ${unten + 8}Z`}
        fill="#12180f"
      />
      <path
        d={`M${l} ${oben}H${r}L${r + 12} ${unten}L${l - 12} ${unten}Z`}
        fill={LILA[0]}
        {...strich}
      />
      {[0, 1, 2].map((i) => {
        const a = l + (b / 6) * (i * 2 + 1);
        return (
          <path
            key={i}
            d={`M${a} ${oben}H${a + b / 6}L${a + b / 6 + 4} ${unten}H${a + 2}Z`}
            fill={LILA[1]}
          />
        );
      })}
      <path
        d={`M${l - 12} ${unten - 44}Q${x} ${unten - 20} ${r + 12} ${unten - 44}V${unten}H${l - 12}Z`}
        fill={GOLD[1]}
        {...kante}
      />
      {Array.from({ length: Math.floor((unten - oben) / 170) }, (_, i) => (
        <g key={i} transform={`translate(${x} ${unten - 130 - i * 170})`}>
          <path
            d="M0 -34L10 -11L34 -9L15 7L22 31L0 18L-22 31L-15 7L-34 -9L-10 -11Z"
            fill={GOLD[0]}
            {...kante}
          />
        </g>
      ))}
      <path d={`M${l - 6} ${oben}V${unten}M${r + 6} ${oben}V${unten}`} stroke={L} strokeWidth={3} />
      <Birnen
        punkte={Array.from({ length: Math.floor((unten - oben) / 62) }, (_, i) => [
          i % 2 ? l + 4 : r - 4,
          unten - 60 - i * 62,
        ])}
      />
    </Flaeche>
  );
};
/** Ganz oben am Tisch. tun: je Mitglied [Pose, haelt]; wer: nur diese zeigen */
export const JURYPLATZ = {
  buergermeister: 390,
  sickelzahn: 770,
  pfauenfigur: 1150,
  spiegelfigur: 1530,
};
export const Oben = ({ tun = {}, davor, kleide = {}, eule = true, traegt = {} }) => (
  <>
    <Flaeche>
      <path d="M-400 -900H2400V2000H-400Z" fill="#0f2b27" />
      <path d="M-400 -900H2400V150L960 -60L-400 150Z" fill="#141c2c" />
      <path d="M-400 150L960 -60L2400 150V200L960 -8L-400 200Z" fill="#6b4424" {...strich} />
      <path d="M-400 182L960 -26L2400 182V200L960 -8L-400 200Z" fill="#45290f" />
      {[130, 960, 1790].map((a) => (
        <g key={a}>
          <path
            d={`M${a - 22} ${-60 + Math.abs(a - 960) * 0.14}L${a + 22} ${-60 + Math.abs(a - 960) * 0.14}L${a + 20} 900H${a - 20}Z`}
            fill="#4a3422"
            {...strich}
          />
        </g>
      ))}
    </Flaeche>
    <Glitzer von={180} bis={910} oben={250} unten={860} name="o1" schritt={30} />
    <Glitzer von={1010} bis={1740} oben={250} unten={860} name="o2" schritt={30} />
    {eule && <Element name="steinkauz" zeit="nacht" x={1330} y={96} mass={1.5} />}
    {JURY.map((n) => {
      const [pose, haelt] = tun[n] ?? [{}];
      return (
        <N
          key={n}
          n={n}
          x={JURYPLATZ[n]}
          y={n === 'buergermeister' ? 1120 : 1180}
          basis={860}
          frei
          pose={pose}
          haelt={haelt}
          kleide={kleide[n]}
          traegt={traegt[n]}
        />
      );
    })}
    <Flaeche>
      <path d="M150 772L1770 764L1800 812L120 818Z" fill="#8d673e" {...strich} />
      <path d="M120 818L1800 812L1798 838L122 842Z" fill="#45290f" {...kante} />
      <path d="M140 842L1780 838L1790 2000L130 2000Z" fill={LILA[0]} {...strich} />
      {Array.from({ length: 7 }, (_, i) => (
        <path
          key={i}
          d={`M${240 + i * 225} 842H${350 + i * 225}V2000H${240 + i * 225}Z`}
          fill={LILA[1]}
        />
      ))}
      <path
        d="M140 842Q290 910 440 842Q590 910 740 842Q890 910 1040 842Q1190 910 1340 842Q1490 910 1640 842Q1710 890 1782 840Z"
        fill={GOLD[0]}
        {...strich}
      />
      <Birnen punkte={Array.from({ length: 23 }, (_, i) => [170 + i * 71, 829])} />
    </Flaeche>
    {davor}
  </>
);
/** Der ganze Turm von unten gesehen: läuft oben spitz zu, die Jury ist kaum zu erkennen. in die Szene 1920 × 1080 eingepasst */
export const TurmBlick = ({ kette }) => (
  <Ort x={518} y={498} mass={0.46}>
    <Flaeche>
      <path d="M-1200 -1100H3100V1300H-1200Z" fill="#0f2b27" />
      <path d="M-1200 -1100H3100V-740L960 -1000L-1200 -740Z" fill="#141c2c" />
      <path d="M-1200 -200L820 -1000M3100 -200L1100 -1000" {...zug} strokeWidth={60} />
      <path
        d="M-1200 -200L820 -1000M3100 -200L1100 -1000"
        {...zug}
        strokeWidth={48}
        stroke="#4a3422"
      />
    </Flaeche>
    {[-1140, -560, 1500, 2080].map((x) => (
      <Glitzer key={x} von={x} bis={x + 480} oben={-420} unten={1280} name={`t${x}`} schritt={34} />
    ))}
    <Glitzer von={30} bis={620} oben={-420} unten={1280} name="t3" schritt={34} farben={LILA} />
    <Glitzer von={1310} bis={1480} oben={-420} unten={1280} name="t4" schritt={34} farben={LILA} />
    {JURY.map((n, i) => (
      <F key={n} n={n} x={888 + i * 48} y={-742} basis={92} frei />
    ))}
    <Flaeche>
      <path d="M840 -778L1082 -778L1092 -760L830 -760Z" fill="#8d673e" {...kante} />
      <path
        d="M846 -760L1076 -760L1330 1300L590 1300Z"
        fill={LILA[0]}
        {...strich}
        strokeWidth={7}
      />
      {[0, 1, 2].map((i) => {
        const [o, u] = [846 + 38 * (i * 2 + 1), 590 + 123 * (i * 2 + 1)];
        return <path key={i} d={`M${o} -760H${o + 38}L${u + 123} 1300H${u}Z`} fill={LILA[1]} />;
      })}
      {Array.from({ length: 9 }, (_, i) => {
        const u = (i / 9) ** 0.62;
        return (
          <g key={i} transform={`translate(961 ${-690 + u * 1700}) scale(${0.45 + u * 1.7})`}>
            <path
              d="M0 -34L10 -11L34 -9L15 7L22 31L0 18L-22 31L-15 7L-34 -9L-10 -11Z"
              fill={GOLD[0]}
              {...kante}
            />
          </g>
        );
      })}
      {kette}
    </Flaeche>
  </Ort>
);

/* ---------- Der Saal ---------- */

export const BESETZUNG = [
  'oma',
  'baeuerin',
  'bauer',
  'altenpfleger',
  'handwerkerin',
  'lehrer',
  'crew-3',
  'crew-1',
  'buergermeister',
  'tollenfigur',
  'lederfigur',
  'blondfigur',
  'brillenfigur',
  'buerger-2',
  'rotfigur',
  'bartfigur',
  'wuschelfigur',
];
const ERSATZ = [
  'foersterin',
  'baecker',
  'feuerwehrfrau',
  'buerger-1',
  'wirtin',
  'crew-4',
  'buerger-5',
  'buerger-3',
  'buerger-4',
  'crew-5',
  'sanitaeterin',
  'direktorin',
  'buerger-6',
  'crew-2',
  'feuerwehrmann',
  'sparkassenleitung',
  'steinbrucharbeiter',
  'tierforscherin',
  'rapfigur',
  'fotofigur',
];
/** Tauscht alle, die in der Geschichte mitspielen, gegen die am weitesten entfernte andere Person */
const ohneBesetzung = (liste, dazu) => {
  const fertig = [];
  liste.forEach(([n, x, y, ...rest]) => {
    let wer = n;
    if (BESETZUNG.includes(n) && !dazu.some((d) => d[0] === n)) {
      const fern = (k) =>
        Math.min(
          ...[...fertig, ...liste]
            .filter((e) => e[0] === k)
            .map((e) => Math.hypot(e[1] - x, (e[2] - y) * 2)),
          2000,
        );
      wer = ERSATZ.reduce((p, k) => (fern(k) > fern(p) ? k : p));
    }
    fertig.push([wer, x, y, ...rest]);
  });
  return fertig;
};
const VORNREIHEN = [
  [925, 72],
  [975, 78],
  [1030, 86],
  [1085, 94],
];
/** Dichtes Publikum ohne die Leute, die in der Geschichte mitspielen. karte: ändert jeden Platz */
export const Volk = (props) => {
  const { film } = useLage();
  return film ? <VolkLebt {...props} /> : <Leute {...leute(props)} />;
};
const leute = ({
  name,
  stimmung = 'neugier',
  licht,
  von = 330,
  bis = 1590,
  reihen = VORNREIHEN,
  karte = (e) => e,
  dazu = [],
  blick,
  ...mehr
}) => ({
  liste: ohneBesetzung(
    dicht(name, stimmung, { von, bis, reihen, dazu, blick, klein: 0, ...mehr }),
    dazu,
  ).map(karte),
  blick,
  licht,
});
/**
 * Publikum im Film. Jeder Gast rechnet seine Haltung nur einige Male je Sekunde neu, und alle zu verschiedenen Zeiten:
 * Das sieht nach vielen einzelnen Menschen aus und rechnet schnell. Regie: volk(t) mit wippt, nickt, klatscht, arme.
 */
const Gast = memo(function Gast({ gast: [n, x, y, pose, blick], basis, licht, t, art }) {
  const seite = blick === 'links' || blick === 'rechts';
  const p = phase(`${n}${Math.round(x)}`);
  const h =
    typeof pose === 'string' ? (seite ? poseFuer(n, pose) : poseFuerFrontal(n, pose)) : { ...pose };
  const neu = { ...h, kopf: (h.kopf ?? 0) + 2.4 * Math.sin(t * 1.4 + p) };
  if (art.wippt) {
    const s = Math.sin(t * art.wippt * Math.PI + (p > 3 ? 0.4 : 0));
    neu.kopf += 5 * s;
    if (!seite) neu.y = (h.y ?? 0) + 9 * s * s;
  }
  if (art.nickt && !seite)
    neu.kopf_y = 11 * Math.max(0, Math.sin(t * art.nickt * Math.PI + p * 0.35));
  for (const s of seite ? ['nah', 'fern'] : ['links', 'rechts']) {
    const [o, u] = [`oberarm_${s}`, `unterarm_${s}`];
    if ((h[o] ?? 0) > 80) {
      neu[o] = h[o] + 9 * Math.sin(t * (art.wippt ? art.wippt * Math.PI : 3.2) + p);
      neu[u] = (h[u] ?? 0) + 8 * Math.sin(t * 3.7 + p + 1);
    } else if (art.klatscht && h[u] < -100) neu[u] = h[u] + 13 * Math.sin(t * 17 + p);
    if (art.arme != null && h[o] > 80) {
      neu[o] *= art.arme;
      neu[u] *= art.arme;
    }
    if (art.hebt && !seite && s === (p > 3 ? 'links' : 'rechts')) {
      const v = Math.min(1, Math.max(0, (t - art.hebt[0] - p * 0.09) / 0.35));
      const zu = Math.min(1, Math.max(0, (art.hebt[1] + p * 0.09 - t) / 0.35));
      const w = Math.min(v, zu);
      neu[o] = (h[o] ?? 0) * (1 - w) + 128 * w;
      neu[u] = (h[u] ?? 0) * (1 - w) + 22 * w;
    }
  }
  if (blick !== 'hinten') {
    const zwinkert = (t + p * 1.3) % 3.7 < 0.18;
    neu.gesicht = { ...h.gesicht, ...(zwinkert && { lid: 1 }) };
    if (h.gesicht?.auf > 0.4) neu.gesicht.auf = h.gesicht.auf * (0.75 + 0.25 * Math.sin(t * 7 + p));
  }
  return <F {...{ n, x, y, blick, licht, basis }} pose={neu} />;
});
const RUHE = {};
const VolkLebt = (props) => {
  const { t } = useLage();
  const hoch = useFormat();
  const { name } = props;
  // Der Name steht für den ganzen Trupp: Innerhalb einer Einstellung ändert er sich nicht
  const {
    liste,
    blick = 'hinten',
    licht = 'dorfgemeinschaftshaus_nacht',
  } = useMemo(() => leute(props), [name, hoch]);
  const { je = 5, x = 0, y = 0, ...r } = useRegie('volk');
  const gaeste = useMemo(
    () =>
      [...liste].sort((a, b) => a[2] - b[2]).map((g) => [g[0], g[1], g[2], g[3], g[4] ?? blick]),
    [liste, blick],
  );
  const art = Object.keys(r).length ? r : RUHE;
  const schluessel = JSON.stringify(art);
  const fest = useMemo(() => JSON.parse(schluessel), [schluessel]);
  return (
    <div style={{ position: 'absolute', left: x, top: y }}>
      {gaeste.map((g, i) => (
        <Gast
          key={`${g[0]}-${g[1]}`}
          gast={g}
          licht={licht}
          art={fest}
          basis={330 * (1 + ((g[2] - 830) / 830) * 0.7 * 2)}
          t={Math.max(0, (Math.floor(t * je + (i % 5) / 5) - (i % 5) / 5) / je)}
        />
      ))}
    </div>
  );
};
/** Blick zur Bühne. kugel: Inhalt 0 bis 5 oder false; tisch: Jurytisch rechts */
export const Showsaal = ({
  kran = {},
  kugel = 0,
  kugelmass = 0.86,
  muffs,
  tisch = true,
  children,
  wild,
}) => (
  <Umgebung
    name="raeume/dorfgemeinschaftshaus_nacht"
    bewegt
    ohne="schwarzes-brett stuhlstapel kuchentafel spiegelplektrum logo"
  >
    <Glitzer von={20} bis={300} oben={300} unten={770} name="s1" />
    <Glitzer von={380} bis={610} oben={300} unten={750} farben={LILA} name="s2" />
    <Glitzer von={1300} bis={1880} oben={300} unten={790} name="s3" />
    <Schriftzug x={478} y={262} mass={0.86} dreh={-3} />
    {tisch && <Tischturm />}
    {kugel !== false && (
      <Kugel x={960} y={590} mass={kugelmass}>
        {wild ?? <Inhalt zahl={kugel} muffs={muffs} />}
      </Kugel>
    )}
    {kran && <Kran haken={372} {...kran} />}
    {children}
  </Umgebung>
);
/** Blick zurück in den Saal. tuer: offen */
export const Showgegen = ({ tuer, children, deko = true }) => (
  <>
    <Gegenblick />
    {deko && (
      <>
        <Glitzer von={-20} bis={620} oben={130} unten={690} name="g1" schritt={26} />
        <Glitzer von={1290} bis={1940} oben={130} unten={690} name="g2" schritt={26} />
        <Glitzer von={630} bis={780} oben={150} unten={680} name="g3" farben={LILA} />
        <Glitzer von={1142} bis={1286} oben={150} unten={680} name="g4" farben={LILA} />
        <Schriftzug x={960} y={150} mass={0.92} />
      </>
    )}
    {tuer && (
      <Flaeche>
        <path d="M812 226H1108V636H812Z" fill="#101a34" {...strich} />
        <path d="M812 520Q900 490 980 512T1108 500V636H812Z" fill="#12302c" />
        <circle cx={1050} cy={290} r={24} fill="#d9cf9a" />
        <path
          d="M812 226L716 196L712 676L812 636ZM1108 226L1204 196L1208 676L1108 636Z"
          fill="#5d432a"
          {...strich}
        />
        <path
          d="M790 270L736 258L735 400L790 404ZM1130 270L1184 258L1185 400L1130 404Z"
          fill="#d98a2b"
          {...kante}
        />
      </Flaeche>
    )}
    {children}
  </>
);
/* ---------- Das Fenster von außen ---------- */

/** Hauswand am Tag, Fenster x 560 bis 1360, y 190 bis 690. drinnen: was hinter der Scheibe zu sehen ist; spalt: unten offen */
const NACHTWAND = { filter: 'brightness(0.42) saturate(0.85) hue-rotate(28deg)' };
export const Aussenwand = ({ drinnen, nacht, children }) => (
  <>
    <Flaeche style={nacht ? NACHTWAND : undefined}>
      <path d="M-600 -600H2600V860H-600Z" fill="#d9cba0" />
      <path d="M-600 640H2600V860H-600Z" fill="#6f6a5c" {...strich} />
      {Array.from({ length: 40 }, (_, i) => {
        const [r, k] = [i % 3, Math.floor(i / 3)];
        const [x, y] = [-560 + k * 240 + r * 90, 660 + r * 64];
        const b = 150 + z(`stb${i}`) * 60;
        return (
          <path
            key={i}
            d={`M${x} ${y + 6}Q${x + b / 2} ${y - 8} ${x + b} ${y + 4}L${x + b - 6} ${y + 50}Q${x + b / 2} ${y + 58} ${x + 4} ${y + 52}Z`}
            fill={['#857f6d', '#777160', '#928b76'][i % 3]}
            {...kante}
          />
        );
      })}
      {Array.from({ length: 26 }, (_, i) => {
        const [x, y] = [-560 + z(`px${i}`) * 3100, -500 + z(`py${i}`) * 1080];
        return (
          <path key={i} d={`M${x} ${y}q26 -7 50 2`} {...zug} stroke="#b8a877" strokeWidth={6} />
        );
      })}
      <path d="M-600 -600H2600V-560L-600 -540Z" fill="#6b4424" />
      <path d="M-600 860H2600V1700H-600Z" fill="#4f7a3a" {...strich} />
      <path d="M-600 960Q300 930 1000 970T2600 950V1700H-600Z" fill="#3f6630" />
      {Array.from({ length: 50 }, (_, i) => {
        const [x, y] = [-580 + z(`gx${i}`) * 3100, 880 + z(`gy${i}`) * 420];
        return (
          <path
            key={i}
            d={`M${x} ${y}l5 -22l5 20l8 -26l5 28Z`}
            fill={i % 2 ? '#6d9a48' : '#2f5226'}
          />
        );
      })}
    </Flaeche>
    <div
      style={{
        position: 'absolute',
        left: 570,
        top: 200,
        width: 780,
        height: 480,
        overflow: 'hidden',
        background: '#2a2118',
      }}
    >
      <div style={{ position: 'absolute', left: -570, top: -200 }}>{drinnen}</div>
    </div>
    <Flaeche style={nacht ? NACHTWAND : undefined}>
      <path
        fillRule="evenodd"
        d="M520 150L1398 146L1402 716L518 720ZM572 204L570 676L1350 674L1348 202Z"
        fill="#8a4a2c"
        {...strich}
      />
      <path d="M944 204H974V674H944Z" fill="#8a4a2c" {...kante} />
      <path d="M960 204H974V674H960Z" fill="#5f2f1a" />
      <path d="M486 712L1436 706L1448 752L476 758Z" fill="#a9a184" {...strich} />
      <path d="M480 740L1444 734L1448 752L476 758Z" fill="#7d7659" />
      <path
        d="M600 330L700 220M620 380L670 326M1010 300L1090 214"
        {...zug}
        stroke="#e2f2ea"
        strokeWidth={9}
      />
    </Flaeche>
    {children}
  </>
);

/* ---------- Maar ---------- */

export const Maar = () => (
  <>
    <Umgebung name="landschaften/maar_nacht" />
    <Bewegt regie="ungeheuer">
      <Element name="ungeheuer" x={900} y={800} mass={1.9} />
    </Bewegt>
    {[1130, 1200, 1275, 1350].map((x, i) => (
      <Element key={x} name="schilf" x={x} y={870 + (i % 2) * 12} mass={2.2} />
    ))}
    <Teil x={1236} y={700} dreh={-5}>
      <path d="M-50 -120Q-20 -180 10 -190Q50 -170 60 -120" {...zug} strokeWidth={7} />
      <path d="M-150 -112L148 -120L154 -10L-146 -2Z" fill="#a5713c" {...strich} />
      <path d="M-148 -30L153 -38L154 -10L-146 -2Z" fill="#7d5029" />
      <text y={-38} textAnchor="middle" fontFamily="Alata" fontSize={70} fill="#0b1113">
        Besetzt
      </text>
    </Teil>
  </>
);

/* ---------- Vor dem Bürgerhaus, nachts ---------- */

export const Hofnacht = ({ children }) => (
  <>
    <Umgebung name="landschaften/steiningen_nacht" />
    <Element name="buergerhaus" x={360} y={800} mass={1.6} />
    {children}
  </>
);
