import { random } from 'remotion';
import { Element } from '../Element.jsx';
import { Umgebung } from '../Umgebung.jsx';
import { useFormat } from '../format.js';
import { Flaeche } from '../danke-fuers-holz/helfer.jsx';
import { Gegenblick, Seitblick } from '../musikwettbewerb/kulissen.jsx';
import { Teil } from '../musikwettbewerb/requisiten.jsx';
import { Lampenkette } from '../steckdose/requisiten.jsx';
import { L, duenn, strich, ton } from '../weltstadt/strich.js';
import { Regung } from './gemeinsam.jsx';
import * as R from './requisiten.jsx';

/* Orte der Geschichte „Die große Integration“: Haustür außen und innen, Saal, Wiese vor dem Haus, Blick von oben */

const zug = { fill: 'none', ...strich };
const z = (n) => random(`gik-${n}`);
const NACHT = { filter: 'brightness(0.5) saturate(0.85) hue-rotate(28deg)' };

/** Banner über dem Eingang, Mitte 0/0 */
export const Banner = (ort) => (
  <Teil {...ort}>
    <path
      d="M-420 -76L-520 -110M420 -80L520 -118M-418 66L-520 92M422 62L520 84"
      {...zug}
      strokeWidth={6}
    />
    <path d="M-420 -80Q0 -54 420 -84L424 66Q0 92 -420 70Z" fill="#8300E9" {...strich} />
    <path d="M-420 40Q0 66 423 36L424 66Q0 92 -420 70Z" fill="#43087a" />
    <g fontFamily="Alata" textAnchor="middle" fill="#ffffff">
      <text y={0} fontSize={64} letterSpacing={2}>
        DIE GROSSE INTEGRATION
      </text>
      <text y={52} fontSize={38} fill="#E9B628">
        Alle müssen kommen
      </text>
    </g>
  </Teil>
);

// Im Hochformat schmaler, damit der Titel ganz im Bild steht
const Hausbanner = () => {
  const hoch = useFormat() === 'hoch';
  return <Banner x={1250} y={hoch ? 150 : 118} mass={hoch ? 0.6 : 0.86} dreh={-1} />;
};

const TUER = { l: 1062, r: 1438, o: 262, u: 862 };
const Fluegel = ({ x, b, o = TUER.o, u = TUER.u, licht }) => (
  <g>
    <path d={`M${x} ${o}H${x + b}V${u}H${x}Z`} fill="#8c2f2a" {...strich} />
    <path d={`M${x + b - 26} ${o + 4}H${x + b - 3}V${u - 4}H${x + b - 26}Z`} fill="#5e1c1b" />
    <path
      d={`M${x + 34} ${o + 40}H${x + b - 34}V${o + 176}H${x + 34}Z`}
      fill={licht ? '#d98a2b' : '#2d3d44'}
      {...strich}
    />
    <path
      d={`M${x + b / 2} ${o + 40}V${o + 176}M${x + 34} ${o + 108}H${x + b - 34}`}
      {...strich}
      strokeWidth={9}
    />
    <path
      d={`M${x + 34} ${o + 410}H${x + b - 34}V${u - 40}H${x + 34}Z`}
      fill="#6f2421"
      {...duenn}
    />
  </g>
);
/**
 * Bürgerhaus von vorn: links das Fenster, rechts die Tür. griff: da, weg oder neu; offen: Tür nach innen auf.
 * ruettelt: wie(t) für den Griff (siehe Regung); fenster: zu, kipp oder offen; drinnen: was im offenen Fenster zu sehen ist
 */
export const Haus = ({
  nacht,
  griff = 'da',
  offen,
  licht = nacht,
  banner,
  fenster = 'zu',
  drinnen,
  ginster = true,
  kette,
  schild = true,
  children,
  imFenster,
  ruettelt,
}) => (
  <>
    <Flaeche style={nacht ? NACHT : undefined}>
      <path d="M-700 -700H2700V900H-700Z" fill="#d9cba0" />
      <path d="M-700 -700H2700V-240L-700 -210Z" fill="#2f363c" {...strich} />
      <path d="M-700 -230L2700 -262V-216L-700 -186Z" fill="#6b4424" {...strich} />
      {Array.from({ length: 24 }, (_, i) => {
        const [x, y] = [-660 + z(`px${i}`) * 3300, -150 + z(`py${i}`) * 780];
        return <path key={i} d={`M${x} ${y}q26 -7 50 2`} {...zug} stroke="#b8a877" />;
      })}
      <path d="M-700 700H2700V900H-700Z" fill="#6f6a5c" {...strich} />
      {Array.from({ length: 42 }, (_, i) => {
        const [r, k] = [i % 3, Math.floor(i / 3)];
        const [x, y] = [-680 + k * 240 + r * 90, 712 + r * 52];
        const b = 150 + z(`stb${i}`) * 60;
        return (
          <path
            key={i}
            d={`M${x} ${y + 6}Q${x + b / 2} ${y - 8} ${x + b} ${y + 4}L${x + b - 6} ${y + 40}Q${x + b / 2} ${y + 48} ${x + 4} ${y + 42}Z`}
            fill={['#857f6d', '#777160', '#928b76'][i % 3]}
            {...duenn}
          />
        );
      })}
      <path d="M-700 866H2700V1800H-700Z" fill="#4f7a3a" {...strich} />
      <path d="M-700 1000Q300 960 1000 1010T2700 990V1800H-700Z" fill="#3f6630" />
      <path d="M960 866H1540L1720 1240V1800H760V1240Z" fill="#8f8a78" {...strich} />
      {[930, 1010, 1110, 1240].map((y, i) => (
        <path
          key={y}
          d={`M${940 - i * 46} ${y}Q1250 ${y - 14} ${1566 + i * 46} ${y}`}
          {...zug}
          stroke="#5d594c"
        />
      ))}
      <path d="M1010 850H1490L1516 896H984Z" fill="#a9a184" {...strich} />
      <path d="M984 896H1516V920H984Z" fill="#6f6a5c" {...strich} />
      {Array.from({ length: 44 }, (_, i) => {
        const x = -680 + z(`gx${i}`) * 3300;
        const y = 910 + z(`gy${i}`) * 420;
        if (x > 700 && x < 1760) return null;
        return (
          <path
            key={i}
            d={`M${x} ${y}l5 -22l5 20l8 -26l5 28Z`}
            fill={i % 2 ? '#6d9a48' : '#2f5226'}
          />
        );
      })}
      {/* Türrahmen */}
      <path d="M1026 226H1474V862H1026Z" fill="#5a3a22" {...strich} />
    </Flaeche>
    <Flaeche style={nacht ? { filter: 'brightness(0.72) saturate(0.95)' } : undefined}>
      {offen ? (
        <>
          <path d="M1062 262H1438V862H1062Z" fill="#17352e" {...strich} />
          <path d="M1062 700H1438V862H1062Z" fill="#33261b" {...strich} />
          <path d="M1150 330H1240V470H1150ZM1270 330H1360V470H1270Z" fill="#d98a2b" {...duenn} />
          <path
            d="M1062 262L1118 304V806L1062 862ZM1438 262L1382 304V806L1438 862Z"
            fill="#6f2421"
            {...strich}
          />
        </>
      ) : (
        <>
          <Fluegel x={TUER.l} b={188} licht={licht} />
          <Fluegel x={1250} b={188} licht={licht} />
        </>
      )}
      <path d="M168 316H632V652H168Z" fill="#8a4a2c" {...strich} />
      <path d="M196 344H604V626H196Z" fill={licht || drinnen ? '#d98a2b' : '#2d3d44'} {...strich} />
      {fenster !== 'offen' && (
        <>
          <path d="M392 344H410V626H392Z" fill="#8a4a2c" {...duenn} />
          <path
            d="M214 440L288 360M232 480L262 446M430 430L500 360"
            {...zug}
            stroke="#e2f2ea"
            strokeWidth={7}
          />
        </>
      )}
      {fenster === 'offen' && (
        <>
          <path d="M196 344H604V626H196Z" fill="#17352e" {...strich} />
          <path d="M196 344L112 320V664L196 626Z" fill="#8a4a2c" {...strich} />
          <path d="M184 360L128 346V638L184 612Z" fill="#a9cfd6" {...duenn} />
          <path d="M604 344L688 320V664L604 626Z" fill="#8a4a2c" {...strich} />
          <path d="M616 360L672 346V638L616 612Z" fill="#a9cfd6" {...duenn} />
        </>
      )}
    </Flaeche>
    {drinnen && (
      <div
        style={{
          position: 'absolute',
          left: 198,
          top: 346,
          width: 404,
          height: 280,
          overflow: 'hidden',
        }}
      >
        <div style={{ position: 'absolute', left: -198, top: -346 }}>{drinnen}</div>
      </div>
    )}
    <Flaeche style={nacht ? { filter: 'brightness(0.6)' } : undefined}>
      <path d="M144 648L656 646L668 684L132 688Z" fill="#a9a184" {...strich} />
    </Flaeche>
    {schild && !offen && <R.Tuerschild text="ZIEHEN" x={1344} y={494} mass={0.86} dreh={-2} />}
    {!offen && (griff === 'weg' || ruettelt) && <R.Loecher x={1284} y={596} mass={0.62} />}
    {!offen && griff !== 'weg' && (
      <Regung um={[1282, 596]} wie={ruettelt}>
        <R.Griff x={1282} y={596} mass={0.62} />
      </Regung>
    )}
    {!offen && griff === 'neu' && (
      <Teil x={1282} y={596}>
        <path
          d="M-6 -84l4 -12l4 12l12 4l-12 4l-4 12l-4 -12l-12 -4Z"
          fill="#fff0b8"
          {...duenn}
          strokeWidth={2}
          transform="translate(34 40)"
        />
      </Teil>
    )}
    {banner && <Hausbanner />}
    {kette && (
      <Lampenkette von={[-80, 120]} ueber={[960, 330]} bis={[2000, 90]} zahl={17} mass={1.1} />
    )}
    {imFenster}
    {ginster && (
      <>
        <Element name="ginster" zeit={nacht ? 'nacht' : 'tag'} x={250} y={950} mass={1.25} />
        <Element
          name="ginster"
          zeit={nacht ? 'nacht' : 'tag'}
          x={540}
          y={966}
          mass={1.4}
          spiegeln
        />
      </>
    )}
    {children}
  </>
);

/** Tür von innen. tuer: zu, offen; griff innen ist da. deko: Fenster rechts offen */
export const Innen = ({ offen, fenster, banner = true, children, imFenster }) => (
  <>
    <Gegenblick />
    <Flaeche>
      {offen && (
        <>
          <path d="M812 226H1108V636H812Z" fill="#101a34" {...strich} />
          <path d="M812 520Q900 490 980 512T1108 500V636H812Z" fill="#12302c" />
          <path d="M850 512l40 -44l42 44v40h-82Z" fill="#cfc8b0" {...duenn} />
          <path d="M930 520v-78l12 -34l12 34v78Z" fill="#2f363c" {...duenn} />
          <circle cx={1050} cy={290} r={24} fill="#d9cf9a" />
          <path
            d="M812 226L700 190L696 690L812 636ZM1108 226L1220 190L1224 690L1108 636Z"
            fill="#5d432a"
            {...strich}
          />
          <path
            d="M784 270L728 254L727 410L784 410ZM1136 270L1192 254L1193 410L1136 410Z"
            fill="#d98a2b"
            {...duenn}
          />
        </>
      )}
      {fenster && (
        <>
          <path d="M1468 178H1682V462H1468Z" fill="#4a3422" {...strich} />
          <path d="M1480 190H1670V450H1480Z" fill="#101a34" {...strich} />
          <path d="M1480 372Q1560 340 1670 366V450H1480Z" fill="#12291f" />
          <path
            d="M1480 190L1424 160V490L1480 450ZM1670 190L1726 160V490L1670 450Z"
            fill="#4a3422"
            {...strich}
          />
          <path
            d="M1470 208L1436 190V460L1470 436ZM1680 208L1714 190V460L1680 436Z"
            fill="#a9cfd6"
            {...duenn}
          />
        </>
      )}
      <path d="M1450 462H1700V480H1450Z" fill="#6b4424" {...strich} />
    </Flaeche>
    {!offen && (
      <>
        <R.Tuerschild text="DRÜCKEN" x={1036} y={446} mass={0.56} dreh={1} />
        <R.Griff x={984} y={520} mass={0.36} />
      </>
    )}
    {banner && (
      <Teil x={1302} y={300} dreh={-2} mass={0.84}>
        <path d="M-168 -44L164 -50L170 46L-164 52Z" fill="#8300E9" {...strich} />
        <text y={14} fontFamily="Alata" fontSize={42} textAnchor="middle" fill="#ffffff">
          Fest der Kulturen
        </text>
      </Teil>
    )}
    {imFenster}
    {children}
  </>
);

const LEER = 'schwarzes-brett stuhlstapel kuchentafel spiegelplektrum logo';
export const Saal = ({ children, kette = true }) => (
  <Umgebung name="raeume/dorfgemeinschaftshaus_nacht" bewegt ohne={LEER}>
    {kette && (
      <Lampenkette von={[330, 330]} ueber={[960, 470]} bis={[1590, 320]} zahl={13} mass={0.9} />
    )}
    {children}
  </Umgebung>
);
/** Wand mit Fenstern, davor der Heizkörper: der letzte freie Tisch und die Ecke der Kids. kipp: Fenster gekippt */
export const Ecke = ({ heizung = true, kipp, children }) => (
  <>
    <Seitblick kante={1500} />
    {heizung && <R.Heizkoerper x={410} y={648} mass={0.95} />}
    {kipp && (
      <Flaeche>
        <path d="M112 192L338 190L350 458L100 460Z" fill="#101d26" {...strich} />
        <path d="M100 176L350 172L334 456L118 458Z" fill="#4a3422" {...strich} />
        <path d="M124 200L326 196L314 434L136 436Z" fill="#1d3440" {...duenn} />
        <path d="M224 198V435M130 300L320 298" {...zug} strokeWidth={12} />
      </Flaeche>
    )}
    {children}
  </>
);

const FARBEN = ['#2f6f63', '#8300E9', '#a5713c', '#2c5f94', '#E9B628', '#8c1f30', '#59676a'];
/** Das Buffet: lange Tafel mit siebzehn Schüsseln; mehr: achtzehnte Schüssel vorn */
export const Buffet = ({
  x = 960,
  y = 960,
  mass = 1,
  hub,
  schilder = true,
  topf = true,
  offen,
  leer,
  kuhle,
}) => {
  const platz = (i) => (i < 9 ? [-560 + i * 118, -236] : [-500 + (i - 9) * 118, -196]);
  return (
    <R.Tafel {...{ x, y, mass, hub }} b={1400} h={190} t={70}>
      {!leer &&
        Array.from({ length: 17 }, (_, i) => {
          const [a, b] = platz(i);
          return (
            <R.Schuessel
              key={i}
              x={a}
              y={b}
              mass={i < 9 ? 0.52 : 0.58}
              name={`b${i}`}
              mayo={i !== 11}
              kuhle={kuhle && i === 12}
              farbe={FARBEN[(i * 3) % 7]}
            />
          );
        })}
      {topf && !leer && <R.Topf x={560} y={-200} mass={0.66} offen={offen} />}
      {schilder && !leer && (
        <>
          <R.Aufsteller text="Fern" x={-430} y={-172} mass={0.62} dreh={-3} />
          <R.Aufsteller text="Sehr fern" x={-76} y={-170} mass={0.62} dreh={2} />
          <R.Aufsteller text="Scharf" x={330} y={-172} mass={0.62} dreh={-2} />
        </>
      )}
    </R.Tafel>
  );
};

/** Wiese vor dem Bürgerhaus mit Blick auf Kirche und Dorf. Leute sitzen auf der Bank bei y */
export const Wiese = ({ children, bank = true, y = 960, kette = true, b = 1560 }) => (
  <>
    <Umgebung name="landschaften/steiningen_nacht" />
    <Flaeche>
      <path
        d="M-20 770Q420 726 960 752T1940 744V1100H-20Z"
        fill="#1c3a28"
        {...strich}
        strokeWidth={4}
      />
      <path d="M-20 900Q500 860 1100 896T1940 880V1100H-20Z" fill="#16301f" />
      {Array.from({ length: 40 }, (_, i) => {
        const [x, u] = [z(`wx${i}`) * 1920, 800 + z(`wy${i}`) * 270];
        return (
          <path
            key={i}
            d={`M${x} ${u}l5 -20l5 18l8 -24l5 26Z`}
            fill={i % 2 ? '#3c6a45' : '#0f2417'}
          />
        );
      })}
    </Flaeche>
    {kette && (
      <>
        <Teil x={70} y={800}>
          <path d="M-9 0L-7 -560L8 -560L10 0Z" fill="#6b4424" {...strich} />
        </Teil>
        <Teil x={1850} y={800}>
          <path d="M-9 0L-7 -580L8 -580L10 0Z" fill="#6b4424" {...strich} />
        </Teil>
        <Lampenkette von={[70, 250]} ueber={[960, 480]} bis={[1850, 230]} zahl={17} mass={1.15} />
      </>
    )}
    {bank && <R.Bank x={960} y={y} b={b} />}
    {children}
  </>
);

/* ---------- Blick von oben ---------- */

const VonOben = ({ x, y, dreh, haar, kleid, haut, art }) => (
  <g transform={`translate(${x} ${y}) rotate(${dreh})`}>
    <path
      d="M-74 14Q-70 -34 0 -36Q70 -34 74 14Q60 40 0 40Q-60 40 -74 14Z"
      fill="#0c1210"
      transform="translate(12 18)"
    />
    <path d="M-52 26L-50 66L-32 66L-30 26ZM52 26L50 66L32 66L30 26Z" fill={kleid} {...strich} />
    <path d="M-52 62Q-41 84 -31 62ZM52 62Q41 84 31 62Z" fill={haut} {...duenn} />
    <path
      d="M-74 10Q-70 -32 0 -34Q70 -32 74 10Q58 34 0 34Q-58 34 -74 10Z"
      fill={kleid}
      {...strich}
    />
    <path d="M30 -30Q70 -24 74 10Q62 26 34 32Q50 0 30 -30Z" fill={ton(kleid, L, 0.38)} />
    <path d="M-12 24Q0 44 12 24Z" fill={haut} {...duenn} />
    {art === 'iro' ? (
      <>
        <ellipse rx={33} ry={36} fill={haut} {...strich} />
        <path d="M-9 -58L0 -46L8 -60L10 -30L12 20L0 34L-11 20L-10 -30Z" fill={haar} {...strich} />
      </>
    ) : art === 'hut' ? (
      <>
        <ellipse rx={62} ry={58} fill={haar} {...strich} />
        <ellipse rx={33} ry={31} fill={ton(haar, L, 0.25)} {...strich} />
      </>
    ) : (
      <>
        <path
          d="M-36 4Q-42 -40 0 -42Q42 -40 36 4Q30 36 0 34Q-30 36 -36 4Z"
          fill={haar}
          {...strich}
        />
        <path
          d="M0 -38Q-6 -8 -20 24M0 -38Q8 -8 20 24M0 -38Q-22 -20 -30 8"
          {...zug}
          strokeWidth={3}
        />
        {art === 'dutt' && <circle cy={-14} r={18} fill={haar} {...strich} />}
      </>
    )}
  </g>
);
const RAND = [
  [240, 170, 135, '#EBCB6A', '#7FB0C4', '#EFB195'],
  [420, 110, 170, '#F0D47C', '#D9622B', '#F2BBA2'],
  [980, 96, 180, '#E42441', '#23282d', '#e6b08f', 'iro'],
  [1120, 104, 188, '#8300E9', '#36444a', '#e6b08f', 'iro'],
  [1690, 180, 225, '#7A3B22', '#1F6F66', '#DDA684', 'dutt'],
  [1800, 470, 270, '#DDE0DE', '#5B3B2A', '#D9A27C'],
  [1790, 640, 272, '#6A3520', '#E9B628', '#DDA684'],
  [1660, 930, 318, '#23282d', '#8c1f30', '#8a5a38'],
  [1330, 980, 356, '#1d1512', '#2c5f94', '#8a5a38'],
  [880, 990, 2, '#6b4a30', '#a87a17', '#d9a27c'],
  [560, 984, 12, '#8a7550', '#bda878', '#cdb489', 'hut'],
  [240, 900, 42, '#a5471f', '#4b2a6b', '#e6b08f'],
  [120, 640, 88, '#2f363c', '#E42441', '#c98f6c'],
  [110, 420, 94, '#c9cfca', '#59676a', '#e6b08f'],
];
/** Totale von oben: alle am Rand, in der Mitte vierzig leere Stühle */
export const Oben = () => (
  <Flaeche>
    <path d="M-900 -900H2800V2000H-900Z" fill="#33261b" />
    {Array.from({ length: 40 }, (_, i) => (
      <path key={i} d={`M-900 ${-900 + i * 74}H2800`} stroke={L} strokeWidth={i % 3 ? 3 : 5} />
    ))}
    {Array.from({ length: 60 }, (_, i) => {
      const [x, r] = [-880 + z(`dx${i}`) * 3600, Math.floor(z(`dr${i}`) * 39)];
      return <path key={i} d={`M${x} ${-900 + r * 74}v74`} stroke={L} strokeWidth={3} />;
    })}
    {Array.from({ length: 40 }, (_, i) => {
      const [x, y] = [520 + (i % 8) * 126, 270 + Math.floor(i / 8) * 128];
      return (
        <g key={i} transform={`translate(${x} ${y}) rotate(${(z(`sr${i}`) - 0.5) * 50})`}>
          <path d="M-34 -30H34V40H-34Z" fill="#0c1210" transform="translate(10 14)" />
          <path
            d="M-33 -26Q0 -32 33 -26L31 36Q0 42 -31 36Z"
            fill={i % 3 ? '#1f6f66' : '#8c1f30'}
            {...strich}
          />
          <path
            d="M-36 -40Q0 -48 36 -40L35 -24Q0 -32 -35 -24Z"
            fill={i % 3 ? '#12443f' : '#54121d'}
            {...strich}
          />
        </g>
      );
    })}
    {RAND.map(([x, y, dreh, haar, kleid, haut, art]) => (
      <VonOben key={`${x}${y}`} {...{ x, y, dreh, haar, kleid, haut, art }} />
    ))}
  </Flaeche>
);

/* ---------- Das Traumbild des Lehrers ---------- */

export const Traum = ({ children }) => (
  <>
    <Flaeche>
      <path d="M-900 -900H2800V700H-900Z" fill="#d9622b" />
      <path d="M-900 -900H2800V120Q960 40 -900 140Z" fill="#8c2f5a" />
      <path d="M-900 140Q960 40 2800 120V330Q960 250 -900 340Z" fill="#c24a3a" />
      <circle cx={1020} cy={470} r={250} fill="#E9B628" {...strich} />
      <circle cx={1020} cy={470} r={176} fill="#fff0b8" />
      <path d="M-900 620Q200 600 960 616T2800 610V2000H-900Z" fill="#1f6f8a" {...strich} />
      <path
        d="M800 640H1250M860 674H1190M910 706H1140"
        {...zug}
        stroke="#E9B628"
        strokeWidth={13}
      />
      {/* Eisscholle */}
      <path
        d="M1290 690L1420 610L1500 520L1590 600L1730 640L1850 720L1700 790L1400 780Z"
        fill="#e2f2ea"
        {...strich}
      />
      <path d="M1500 520L1590 600L1730 640L1850 720L1700 790L1600 720L1540 640Z" fill="#8fbcc8" />
      <path
        d="M1290 690L1400 780L1700 790L1850 720L1830 770L1690 840L1410 826Z"
        fill="#5f979b"
        {...strich}
      />
      {/* Strand und Palme */}
      <path
        d="M-900 860Q100 760 700 820T1900 980L2800 1040V2000H-900Z"
        fill="#edd09a"
        {...strich}
      />
      <path d="M-900 1010Q300 940 1100 1010T2800 1100V2000H-900Z" fill="#d3ac68" />
      <path d="M330 900Q300 560 420 300L470 316Q390 580 430 900Z" fill="#8a5a32" {...strich} />
      <path d="M392 900Q372 600 448 310L470 316Q390 580 430 900Z" fill="#5a3a1c" />
      {[-168, -128, -78, -28, 12, 44].map((w, i) => (
        <path
          key={w}
          d="M0 0Q110 -76 270 -10Q210 -4 196 22Q160 4 140 32Q110 8 84 30Q50 6 0 0Z"
          fill={i % 2 ? '#2f7a3e' : '#1d5530'}
          {...strich}
          transform={`translate(446 306) rotate(${w}) ${Math.abs(w) > 90 ? 'scale(1 -1)' : ''}`}
        />
      ))}
      <circle cx={430} cy={330} r={24} fill="#6b3f1c" {...strich} />
      <circle cx={476} cy={338} r={22} fill="#8a5a32" {...strich} />
    </Flaeche>
    {children}
  </>
);
/** Ausgebreitetes Handtuch am Boden, Mitte 0/0 */
export const Frottee = (ort) => (
  <Teil {...ort}>
    <path d="M-230 -46L190 -62L250 44L-210 66Z" fill="#E42441" {...strich} />
    <path d="M-222 -8L212 -26L224 -4L-218 18Z" fill="#f7f1df" />
    <path d="M-214 40L240 20L250 44L-210 66Z" fill="#8c1f30" />
    <text
      y={-20}
      fontFamily="Alata"
      fontSize={34}
      textAnchor="middle"
      fill="#ffffff"
      transform="skewX(-14) rotate(-2)"
    >
      MEINS SEIT 6 UHR
    </text>
  </Teil>
);
