import {
  poseFuerFrontal,
  nickenFrontal,
} from '../../../shared/brand/figuren/rigs/steuerung-frontal.js';
import { poseFuer } from '../../../shared/brand/figuren/rigs/steuerung.js';
import { hoeheVon } from '../../../shared/brand/figuren/rigs/groessen.js';
import { Element } from '../Element.jsx';
import { Figur } from '../Figur.jsx';
import { Kamera } from '../Kamera.jsx';
import { FLUSEN_BREIT, Muff, Zerstieben } from '../Muff.jsx';
import { Umgebung } from '../Umgebung.jsx';
import { Ort } from '../danke-fuers-holz/helfer.jsx';
import { Gegenblick, Seitblick } from './kulissen.jsx';
import * as R from './requisiten.jsx';

const SAAL = 'dorfgemeinschaftshaus_nacht';
const KNEIPE = 'kneipe_nacht';
const HALTESTELLE = 'bushaltestelle_nacht';

/** Einstellung: Bildmitte und sichtbare Höhe, für beide Formate gleich (Storyboard). */
const Blick = ({ x, y, hoehe, children }) => (
  <Kamera hoch={[{ sek: 0, x, y, hoehe }]} quer={[{ sek: 0, x, y, hoehe }]}>
    {children}
  </Kamera>
);
/** Der Saal; children stehen hinter Stühlen und Kuchentafel. leer: ohne beides, für Bilder im vorderen Saal. */
const Saal = ({ leer, children }) => (
  <Umgebung name={`raeume/${SAAL}`} bewegt ohne={leer ? 'stuhlstapel kuchentafel' : ''}>
    {children}
  </Umgebung>
);
const Dunkel = ({ deckung = 0.62 }) => (
  <div style={{ position: 'absolute', inset: 0, background: '#05090c', opacity: deckung }} />
);

/** Figur; blick: vorn, hinten, links oder rechts (von der Seite) */
const F = ({ n, x, y, basis = 330, pose, blick = 'vorn', licht = SAAL, ...mehr }) => {
  const seite = blick === 'links' || blick === 'rechts';
  const haltung =
    typeof pose === 'string' ? (seite ? poseFuer(n, pose) : poseFuerFrontal(n, pose)) : pose;
  return (
    <Figur
      name={n}
      ansicht={seite ? 'seite' : blick}
      nach={seite ? blick : undefined}
      x={x}
      y={y}
      hoehe={hoeheVon(n, basis)}
      pose={haltung}
      licht={licht}
      {...mehr}
    />
  );
};
/** Leute im Saal: [Figur, x, y, Pose, Blickrichtung]; wer weiter vorn steht, ist größer und liegt vorn. */
const Leute = ({ liste, basis = 330, bezug = 830, tiefe = 0.7, blick = 'hinten', haelt }) =>
  [...liste]
    .sort((a, b) => a[2] - b[2])
    .map(([n, x, y, pose, wohin = blick], i) => {
      const seite = wohin === 'links' || wohin === 'rechts';
      const haltung =
        typeof pose === 'string' ? (seite ? poseFuer(n, pose) : poseFuerFrontal(n, pose)) : pose;
      return (
        <F
          key={n}
          n={n}
          x={x}
          y={y}
          blick={wohin}
          basis={basis * (1 + ((y - bezug) / bezug) * tiefe * 2)}
          pose={seite ? haltung : nickenFrontal((i % 3) / 3, haltung)}
          haelt={seite ? undefined : haelt?.(n, i)}
        />
      );
    });

/** Verdutzt: Brauen hoch, Augen auf, kleiner runder Mund */
const STAUNEN = { braue: 1, lid: -0.28, auf: 0.28, rund: 0.7 };
const staunt = (mehr = {}) => ({ gesicht: STAUNEN, ...mehr });
/** Hand am Kinn */
const GRUEBELT = {
  oberarm_rechts: 14,
  kurz_oberarm_rechts: 0.86,
  unterarm_rechts: -150,
  hand_form_rechts: 'faust',
  kopf: 7,
  gesicht: { ...STAUNEN, auf: 0, blick_x: -0.5 },
};

/* ---------- 1. Der Vertrag ---------- */

const LIEST = {
  oberarm_rechts: 34,
  unterarm_rechts: 158,
  oberarm_links: 34,
  unterarm_links: 158,
  hand_form: 'faust',
  kopf: 3,
  gesicht: { blick_y: 0.9, lid: 0.15, braue: 0.4 },
};
/** Bassistin mit dem Vertrag in beiden Händen; das Blatt hängt bis auf den Boden und läuft dort weiter. */
const Lesende = ({ x, y, basis }) => {
  const m = basis / 520;
  return (
    <F
      n="bassistin"
      licht={KNEIPE}
      x={x}
      y={y}
      basis={basis}
      pose={LIEST}
      haelt={[
        {
          hand: 'hand_rechts',
          inhalt: <R.Haengebahn x={57 * m} y={-6 * m} breite={118} laenge={330} mass={m} />,
        },
        {
          hand: 'hand_rechts',
          inhalt: <R.Daumen x={-2 * m} y={6 * m} mass={m * 0.9} farbe="#6DBB44" />,
        },
        {
          hand: 'hand_links',
          inhalt: <R.Daumen x={2 * m} y={6 * m} seite={-1} mass={m * 0.9} farbe="#6DBB44" />,
        },
      ]}
    />
  );
};
const VertragSzene = () => (
  <Umgebung name={`raeume/${KNEIPE}`}>
    <R.Papierbahn
      pfad="M1000 948C1090 985 1190 900 1300 946S1500 1030 1610 965S1780 960 1960 990"
      breite={70}
    />
    <F
      n="schlagzeuger"
      blick="rechts"
      licht={KNEIPE}
      x={690}
      y={950}
      basis={520}
      pose={{
        oberarm_fern: 42,
        unterarm_fern: 74,
        oberarm_nah: 14,
        unterarm_nah: 82,
        gesicht: { braue: 0.9, auf: 0.25 },
      }}
    />
    <Lesende x={1000} y={945} basis={520} />
    <F
      n="gitarrist"
      blick="links"
      licht={KNEIPE}
      x={1310}
      y={962}
      basis={520}
      pose={{ oberarm_fern: 58, unterarm_fern: 84, hand_form_fern: 'faust', kopf: -6 }}
    />
    <F
      n="saengerin"
      blick="hinten"
      licht={KNEIPE}
      x={838}
      y={1062}
      basis={560}
      pose={{ ...poseFuerFrontal('saengerin', 'huefte'), kopf: -8 }}
    />
  </Umgebung>
);
const VertragTotale = () => (
  <Blick x={1080} y={690} hoehe={760}>
    <VertragSzene />
  </Blick>
);
const VertragNah = () => (
  <Blick x={1000} y={610} hoehe={300}>
    <VertragSzene />
  </Blick>
);
const VertragFussel = () => (
  <Blick x={1080} y={540} hoehe={330}>
    <Umgebung name={`raeume/${KNEIPE}`}>
      <F
        n="gitarrist"
        licht={KNEIPE}
        x={1130}
        y={962}
        basis={560}
        pose={{
          oberarm_rechts: 48,
          unterarm_rechts: 122,
          hand_form_rechts: 'faust',
          kopf: 8,
          gesicht: { blick_x: -1, braue: 0.7, zorn: 0.3 },
        }}
        haelt={{ hand: 'hand_rechts', inhalt: <R.Fussel y={-30} mass={1.25} /> }}
      />
    </Umgebung>
  </Blick>
);

/* ---------- 2. Der Brief ---------- */

const Bildnis = ({ x, y, mass = 1 }) => (
  <>
    <R.Strahlebrief x={x} y={y} mass={mass} />
    <div
      style={{
        position: 'absolute',
        left: x - 62 * (mass / 0.86),
        top: y - 84 * (mass / 0.86),
        width: 124,
        height: 100,
        overflow: 'hidden',
        transformOrigin: '0 0',
        transform: `scale(${mass / 0.86})`,
      }}
    >
      <Figur name="sickelzahn" ansicht="vorn" x={62} y={352} hoehe={440} pose={{}} frei />
    </div>
  </>
);
/** Der Kleine lugt hinter der Theke hervor; die Thekenkante schneidet ihn unten ab. */
const Lauscher = ({ x, bild = 'selbstzufrieden_halb_rechts' }) => (
  <div
    style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 568, overflow: 'hidden' }}
  >
    <Muff bild={bild} x={x} y={626} mass={0.46} />
  </div>
);
const BriefSzene = () => (
  <Umgebung name={`raeume/${KNEIPE}`}>
    <Lauscher x={740} />
    <Bildnis x={960} y={504} mass={0.62} />
    <Muff figur="breider-muff" bild="eingenickt_vorn" x={960} y={968} mass={0.5} quetsch={0.62} />
    <F
      n="saengerin"
      blick="rechts"
      licht={KNEIPE}
      x={560}
      y={925}
      basis={520}
      pose={{ oberarm_fern: 40, unterarm_fern: 60, gesicht: { auf: 0.3 } }}
    />
    <F
      n="bassistin"
      blick="rechts"
      licht={KNEIPE}
      x={735}
      y={945}
      basis={520}
      pose={{ oberarm_nah: -14, oberarm_fern: 88, unterarm_fern: 78 }}
    />
    <F
      n="schlagzeuger"
      blick="links"
      licht={KNEIPE}
      x={1200}
      y={945}
      basis={520}
      pose={{ oberarm_fern: 96, unterarm_fern: 74, kopf: 6 }}
    />
    <F n="gitarrist" blick="links" licht={KNEIPE} x={1400} y={925} basis={520} pose="stehen" />
  </Umgebung>
);
const BriefTotale = () => (
  <Blick x={970} y={670} hoehe={740}>
    <BriefSzene />
  </Blick>
);
const BriefBrille = () => (
  <Blick x={960} y={530} hoehe={330}>
    <Umgebung name={`raeume/${KNEIPE}`}>
      <F
        n="schlagzeuger"
        licht={KNEIPE}
        x={960}
        y={975}
        basis={560}
        pose={{
          oberarm_rechts: 20,
          unterarm_rechts: 20,
          oberarm_links: 46,
          unterarm_links: 124,
          gesicht: { auf: 0.2, winkel: -0.4 },
        }}
        traegt={<R.Sonnenbrille figur="schlagzeuger" />}
      />
    </Umgebung>
    <R.Teil x={720} y={760}>
      {[8, 30, 52, 74].map((w, i) => (
        <path
          key={w}
          transform={`rotate(${w})`}
          d={`M-6 -40L6 -40L${i % 2 ? 40 : 56} -620L${i % 2 ? -40 : -56} -620Z`}
          fill="#FFE9A8"
          opacity={0.2}
        />
      ))}
    </R.Teil>
  </Blick>
);
const BriefLauscher = () => (
  <Blick x={745} y={520} hoehe={230}>
    <Umgebung name={`raeume/${KNEIPE}`}>
      <Lauscher x={748} bild="selbstzufrieden_vorn" />
    </Umgebung>
  </Blick>
);

/* ---------- 3. Die Plakate ---------- */

const KlebenSzene = () => (
  <Umgebung name={`raeume/${HALTESTELLE}`}>
    <R.Kleister x={560} y={770} breite={360} hoehe={84} />
    <R.Plakat art={0} x={502} y={690} mass={0.72} dreh={-5} />
    <R.Plakat art={2} x={612} y={782} mass={0.85} dreh={5} />
    <R.Plakat art={1} x={724} y={668} mass={0.9} dreh={-4} />
    <R.Sabberspur x1={560} x2={930} y={972} dicke={11} />
    <Muff figur="breider-muff" bild="eingenickt_seite_rechts" x={890} y={972} mass={0.62} />
    <Muff bild="meckert_seite_rechts" x={600} y={1000} mass={0.6} />
    <Element name="kuh" x={1240} y={985} mass={0.98} />
    <R.Plakat art={3} x={1276} y={862} mass={0.52} dreh={6} />
  </Umgebung>
);
const KlebenNah = () => (
  <Blick x={880} y={880} hoehe={290}>
    <KlebenSzene />
  </Blick>
);
const KlebenTotale = () => (
  <Blick x={880} y={760} hoehe={640}>
    <KlebenSzene />
  </Blick>
);

/* ---------- 4. Die Verkleidung ---------- */

const Verkleidete = ({ b = 300, y = 628 }) => (
  <>
    <R.Blaetter x={690} y={545} winkel={[-75, -45, 75, 45, -15, 15]} laenge={135} />
    <F
      n="bassistin"
      x={690}
      y={y}
      basis={b}
      pose={{ oberarm_links: 24, unterarm_links: 112, oberarm_rechts: 24, unterarm_rechts: 112 }}
    />
    <R.Topf x={690} y={y + 8} mass={0.72} />
    <F n="schlagzeuger" x={800} y={y} basis={b} pose={{}} />
    <R.Lampenschirm x={800} y={378} mass={0.6} />
    <F n="saengerin" x={880} y={y + 6} basis={b} pose="stehen" />
    <R.Hut x={880} y={394} mass={0.52} />
    <R.Schnurrbart x={879} y={425} mass={0.36} />
    <F
      n="gitarrist"
      x={975}
      y={y}
      basis={b}
      pose="huefte"
      traegt={<R.Sonnenbrille figur="gitarrist" />}
    />
    <F n="pinkfigur" x={1062} y={y - 20} basis={b} pose="stehen" />
    <Element name="bassdrum" x={1062} y={y + 14} mass={0.72} />
    <F
      n="baerenfigur"
      x={1215}
      y={y - 4}
      basis={b}
      pose={{ oberarm_links: 58, unterarm_links: 40, oberarm_rechts: 58, unterarm_rechts: 40 }}
      haelt={{ hand: 'hand_rechts', inhalt: <R.Jacke mass={0.5} y={8} /> }}
    />
    <F n="dreadfigur" x={1302} y={y + 6} basis={b} pose={{}} />
    <R.Besen x={1302} y={y + 14} mass={0.8} />
    <F n="tuerkisfigur" x={1135} y={y + 14} basis={b} pose="huefte" />
  </>
);
const HERZ = (n, i) =>
  i % 3 === 0 && n !== 'elfe'
    ? {
        hand: 'hand_rechts',
        inhalt: <R.Pappherz y={-78} mass={0.75} farbe={i % 2 ? '#8300E9' : '#E42441'} />,
      }
    : undefined;
const VerkleidungTotale = () => (
  <Blick x={960} y={600} hoehe={620}>
    <Saal leer>
      <Verkleidete />
      <Leute
        haelt={HERZ}
        liste={[
          ['blondfigur', 470, 800, 'winken', 'rechts'],
          ['bartfigur', 590, 850, 'winken'],
          ['tollenfigur', 720, 890, 'jubel'],
          ['brillenfigur', 845, 860, 'winken'],
          ['elfe', 975, 905, { oberarm_rechts: 84, unterarm_rechts: 36 }],
          ['fotofigur', 1090, 850, 'winken'],
          ['wuschelfigur', 1215, 895, 'jubel'],
          ['festivalfigur', 1345, 860, 'winken'],
          ['buerger-3', 1470, 800, 'winken', 'links'],
        ]}
      />
    </Saal>
  </Blick>
);
const VerkleidungFreunde = () => (
  <Blick x={960} y={650} hoehe={600}>
    <Gegenblick />
    <Leute
      blick="vorn"
      basis={500}
      bezug={900}
      haelt={(n) => HERZ(n, ['tollenfigur', 'buerger-2', 'blondfigur'].includes(n) ? 0 : 1)}
      liste={[
        ['festivalfigur', 500, 860, 'winken'],
        ['tollenfigur', 700, 880, 'jubel'],
        ['blondfigur', 860, 850, 'winken'],
        ['lederfigur', 1030, 850, 'jubel'],
        ['fotofigur', 1200, 880, 'winken'],
        ['buerger-2', 1370, 855, 'jubel'],
        ['brillenfigur', 620, 975, 'jubel'],
        ['oma', 1300, 985, 'winken'],
        ['elfe', 955, 1000, { oberarm_rechts: 84, unterarm_rechts: 36, mimik: 'lachen' }],
      ]}
    />
  </Blick>
);
const VerkleidungLampe = () => (
  <Blick x={815} y={425} hoehe={190}>
    <Saal leer>
      <Verkleidete />
    </Saal>
  </Blick>
);

/* ---------- 5. Sickelzahns Auftritt ---------- */

const AuftrittSzene = ({ gaehnt = true }) => (
  <Saal leer>
    <F
      n="pfauenfigur"
      x={955}
      y={606}
      basis={370}
      pose={{ ...poseFuerFrontal('pfauenfigur', 'jubel'), rad: 1 }}
    />
    <R.Kegel von={[672, 330]} nach={[930, 648]} breite={120} />
    <F n="spiegelfigur" x={1120} y={640} pose="spiegel" />
    <F
      n="sickelzahn"
      x={925}
      y={650}
      pose={{
        oberarm_links: 40,
        unterarm_links: 40,
        oberarm_rechts: 30,
        unterarm_rechts: -70,
        kopf: 5,
        gesicht: { strahlen: 1, auf: 0.25, winkel: 0.6 },
      }}
    />
    <R.LeereGitarre x={927} y={545} mass={0.55} dreh={62} />
    <R.Scheinwerferwesen
      x={570}
      y={850}
      kopf={[60, -500]}
      blick={38}
      lid={gaehnt ? 0.75 : 0.5}
      gaehnt={gaehnt}
    />
  </Saal>
);
const AuftrittNah = () => (
  <Blick x={930} y={418} hoehe={136}>
    <AuftrittSzene />
  </Blick>
);
const AuftrittTotale = () => (
  <Blick x={940} y={530} hoehe={680}>
    <AuftrittSzene />
  </Blick>
);
const AuftrittGaehnt = () => (
  <Blick x={640} y={370} hoehe={270}>
    <AuftrittSzene />
  </Blick>
);

/* ---------- 6. Runde drei ---------- */

const Stuhl = ({ x, y, dreh, mass = 0.7 }) => (
  <Ort x={x} y={y} dreh={dreh}>
    <Element name="stuhl" x={0} y={68 * mass} mass={mass} />
  </Ort>
);
const StuhlFrontal = () => (
  <Blick x={960} y={590} hoehe={600}>
    <Saal leer>
      <F n="saengerin" x={760} y={626} pose="singen" />
      <F n="gitarrist" x={1150} y={622} pose={{ spiel: { griff: 0.4, schlag: -1 } }} />
      <F n="bassistin" x={1245} y={632} pose={{ spiel: { griff: 0.4, schlag: 0.2 } }} />
      <F
        n="schlagzeuger"
        x={955}
        y={632}
        pose={{ ...poseFuerFrontal('schlagzeuger', 'sticks'), mimik: 'schreien' }}
      />
      <Stuhl x={835} y={560} dreh={-38} />
      <Stuhl x={905} y={600} dreh={14} />
      <Stuhl x={990} y={575} dreh={-70} />
      <Stuhl x={1062} y={540} dreh={48} />
      <Stuhl x={870} y={420} dreh={70} mass={0.62} />
      <R.Noten x={700} y={350} mass={0.6} />
      <R.Noten x={1090} y={330} mass={0.6} farbe="#E42441" />
      <Leute
        liste={[
          ['buerger-1', 500, 790, 'faust', 'rechts'],
          ['bartfigur', 610, 850, 'jubel'],
          ['tollenfigur', 735, 885, 'rock'],
          ['brillenfigur', 850, 850, 'jubel'],
          ['fotofigur', 960, 890, 'faust'],
          ['wuschelfigur', 1085, 850, 'jubel'],
          ['rapfigur', 1205, 885, 'rock'],
          ['lederfigur', 1325, 850, 'jubel'],
          ['buerger-4', 1440, 790, 'faust', 'links'],
        ]}
      />
    </Saal>
  </Blick>
);
/** Von der Seite: links das Publikum an der Bühnenkante, rechts die Band. */
const StuhlSeite = () => (
  <Blick x={1150} y={620} hoehe={740}>
    <Seitblick />
    <F
      n="gitarrist"
      blick="links"
      x={1720}
      y={748}
      basis={430}
      pose={{ spiel: { von: 'links', griff: 0.4, schlag: -1 } }}
    />
    <F n="schlagzeuger" blick="links" x={1560} y={752} basis={430} pose="sticks" />
    <Stuhl x={1440} y={480} dreh={-38} mass={0.95} />
    <Stuhl x={1500} y={690} dreh={64} mass={0.95} />
    <Stuhl x={1650} y={690} dreh={-24} mass={0.95} />
    <Stuhl x={1380} y={610} dreh={112} mass={0.95} />
    <F n="saengerin" blick="links" x={1360} y={764} basis={430} pose="singen" />
    <Leute
      basis={430}
      bezug={900}
      blick="rechts"
      liste={[
        ['lederfigur', 1010, 880, 'faust'],
        ['fotofigur', 860, 860, 'rock'],
        ['wuschelfigur', 700, 880, 'winken'],
        ['buerger-2', 540, 865, 'faust'],
        ['tollenfigur', 1075, 965, 'winken'],
        ['brillenfigur', 930, 975, 'faust'],
        ['festivalfigur', 770, 985, 'rock'],
        ['buerger-6', 610, 970, 'winken'],
      ]}
    />
  </Blick>
);
const StuhlNah = () => (
  <Blick x={955} y={405} hoehe={200}>
    <Saal leer>
      <F
        n="schlagzeuger"
        x={955}
        y={632}
        pose={{
          ...poseFuerFrontal('schlagzeuger', 'sticks'),
          mimik: undefined,
          oberarm_links: 30,
          unterarm_links: 20,
          kopf: -4,
          gesicht: { braue_links: 1, braue: 0.3, blick_x: -0.6, auf: 0.22, winkel: -0.8 },
        }}
      />
      <Stuhl x={868} y={470} dreh={98} mass={0.62} />
    </Saal>
  </Blick>
);

/* ---------- 7. Runde vier ---------- */

const beisst = (n, auf = 0.45) => ({
  ...poseFuerFrontal(n, 'singen'),
  mimik: undefined,
  instrument: undefined,
  hand_form_rechts: 'faust',
  oberarm_links: 40,
  unterarm_links: -90,
  hand_form_links: 'faust',
  gesicht: { auf, rund: 0.2, lid: 0.35 },
});
const Stulle = (mass, dreh = -10) => ({
  hand: 'hand_rechts',
  inhalt: <R.Butterbrot x={-26 * mass} y={14 * mass} mass={mass} dreh={dreh} />,
});
/** Gitarre der Dudus: die Bandgitarre aus der Bibliothek, ohne ihr Aufhängeband */
const Gitarre = ({ x, y, dreh, mass }) => (
  <Ort x={x} y={y} dreh={dreh}>
    <div
      style={{
        clipPath: `inset(${56 * mass}px -400px -900px -400px)`,
        width: 1,
        height: 400 * mass,
      }}
    >
      <Element name="gitarre-v" x={0} y={0} mass={mass} />
    </div>
  </Ort>
);
const Dudus = () => (
  <>
    <F
      n="baerenfigur"
      x={985}
      y={606}
      basis={330}
      pose={{
        ...poseFuerFrontal('baerenfigur', 'sticks'),
        mimik: undefined,
        gesicht: { lid: 0.3 },
      }}
    />
    <R.Becken x={868} y={628} mass={0.62} />
    <R.Becken x={1102} y={628} mass={0.62} neige={-8} />
    <R.Standtrommel x={900} y={640} mass={0.8} />
    <R.Standtrommel x={1070} y={640} mass={0.8} />
    <Element name="bassdrum" x={985} y={644} mass={0.72} />
    <F
      n="dreadfigur"
      x={1225}
      y={632}
      basis={330}
      pose={{
        oberarm_rechts: 26,
        unterarm_rechts: -70,
        oberarm_links: 50,
        unterarm_links: 70,
        hand_form: 'faust',
        kopf: 5,
        gesicht: { lid: 0.3, winkel: 0.4 },
      }}
    />
    <Gitarre x={1330} y={405} dreh={42} mass={0.52} />
    <F
      n="tuerkisfigur"
      x={710}
      y={644}
      basis={330}
      pose={beisst('tuerkisfigur')}
      haelt={Stulle(0.36)}
    />
    <R.Mikrostaender x={748} y={654} hoehe={212} mass={0.9} neige={-10} />
    <F
      n="pinkfigur"
      x={820}
      y={654}
      basis={330}
      pose={beisst('pinkfigur', 0.3)}
      haelt={Stulle(0.31, 4)}
    />
    <R.Mikrostaender x={864} y={662} hoehe={176} mass={0.9} neige={-10} />
  </>
);
const RundeVierTotale = () => (
  <Blick x={960} y={580} hoehe={600}>
    <Saal leer>
      <Dudus />
      <Leute
        liste={[
          ['buerger-3', 470, 790, staunt(), 'rechts'],
          ['kind-1', 560, 815, staunt(), 'rechts'],
          ['bartfigur', 640, 860, { kopf: 7 }],
          ['festivalfigur', 780, 900, { kopf: -7 }],
          ['brillenfigur', 905, 865, { kopf: 10 }],
          ['rapfigur', 1020, 895, { kopf: 6 }],
          ['wuschelfigur', 1150, 865, { kopf: -9 }],
          ['tollenfigur', 1275, 895, { kopf: 8, oberarm_links: 104, unterarm_links: 132 }],
          ['wirtin', 1385, 820, staunt(), 'links'],
          ['buerger-5', 1475, 790, staunt(), 'links'],
        ]}
      />
    </Saal>
  </Blick>
);
const RundeVierNah = () => (
  <Blick x={748} y={440} hoehe={150}>
    <Saal leer>
      <Dudus />
    </Saal>
  </Blick>
);
const RundeVierVerdutzt = () => (
  <Blick x={960} y={560} hoehe={470}>
    <Gegenblick />
    <Leute
      blick="vorn"
      basis={620}
      bezug={1000}
      liste={[
        ['buerger-5', 560, 930, staunt({ kopf: 6 })],
        ['lehrer', 760, 930, GRUEBELT],
        ['festivalfigur', 975, 935, staunt({ kopf: -8 })],
        ['lederfigur', 1190, 930, { ...GRUEBELT, kopf: -5 }],
        ['wirtin', 1370, 930, staunt({ kopf: 7 })],
        ['brillenfigur', 650, 1050, staunt({ kopf: 9 })],
        ['tollenfigur', 860, 1060, staunt({ kopf: -7 })],
        ['oma', 1070, 1060, staunt({ kopf: 9 })],
        ['fotofigur', 1280, 1055, GRUEBELT],
      ]}
    />
  </Blick>
);
/** Danach: derselbe Saal von der Seite, jetzt jubelt er. */
const RundeVierJubel = () => (
  <Blick x={985} y={680} hoehe={640}>
    <Seitblick />
    <F
      n="pinkfigur"
      blick="links"
      x={1500}
      y={752}
      basis={430}
      pose={{ oberarm_nah: 30, unterarm_nah: 60, gesicht: STAUNEN }}
    />
    <F
      n="tuerkisfigur"
      blick="links"
      x={1375}
      y={764}
      basis={430}
      pose={{ oberarm_nah: -10, unterarm_nah: 20, gesicht: STAUNEN }}
    />
    <Leute
      basis={430}
      bezug={900}
      blick="rechts"
      liste={[
        ['lederfigur', 1010, 880, 'faust'],
        ['fotofigur', 865, 862, 'winken'],
        ['wuschelfigur', 710, 880, 'rock'],
        ['wirtin', 560, 862, 'faust'],
        ['buerger-5', 430, 870, 'winken'],
        ['oma', 1080, 965, 'faust'],
        ['brillenfigur', 945, 975, 'sprung'],
        [
          'festivalfigur',
          780,
          985,
          { gesicht: { auf: 0.8, winkel: 1 }, oberarm_nah: 20, unterarm_nah: 70 },
        ],
        ['kind-1', 640, 975, 'sprung'],
        ['tollenfigur', 500, 985, 'faust'],
      ]}
    />
  </Blick>
);

/* ---------- 8. Am Rand ---------- */

const RandSzene = ({ breit = 'ratlos_halb_links', klein = 'ertappt_halb_rechts' }) => (
  <Saal>
    <R.Plakat art={2} x={1425} y={548} mass={1.55} dreh={-3} />
    <Muff figur="breider-muff" bild={breit} x={1410} y={862} mass={0.56} />
    <Muff bild={klein} x={1100} y={880} mass={0.6} />
  </Saal>
);
const RandTotale = () => (
  <Blick x={1330} y={690} hoehe={560}>
    <RandSzene />
  </Blick>
);
const RandNah = () => (
  <Blick x={1360} y={775} hoehe={230}>
    <RandSzene breit="stimmt_zu_halb_links" />
  </Blick>
);

/* ---------- 9. Der Preis ---------- */

const Kuh = ({ x, y, mass = 0.98 }) => (
  <>
    <Element name="kuh" x={x} y={y} mass={mass} />
    <R.Pokalglocke x={x - 77 * mass} y={y - 100 * mass} mass={0.31 * mass} pendel={7} />
  </>
);
const PreisBuehne = ({ nah }) => (
  <>
    <R.Kegel von={[668, 330]} nach={[960, 640]} breite={170} deckung={0.36} />
    {!nah && <F n="gitarrist" x={730} y={622} pose="jubel" />}
    <F n="tuerkisfigur" x={805} y={634} pose="tanzen" />
    <F n="schlagzeuger" x={1140} y={620} pose="jubel" />
    <F n="saengerin" x={1215} y={634} pose="tanzen" />
    <F n="pinkfigur" x={1070} y={640} pose="stehen" />
    <Kuh x={960} y={644} />
  </>
);
const PreisKuh = () => (
  <Blick x={905} y={530} hoehe={250}>
    <Saal leer>
      <PreisBuehne nah />
    </Saal>
  </Blick>
);
/** Alle sehen zur Bühne, niemand hält ihn mehr. */
const PreisFall = () => (
  <Blick x={1010} y={640} hoehe={740}>
    <Saal leer>
      <PreisBuehne />
      <Leute
        liste={[
          ['pfauenfigur', 640, 850, 'winken'],
          ['spiegelfigur', 760, 870, 'jubel'],
          ['brillenfigur', 880, 850, 'jubel'],
          ['bartfigur', 1330, 850, 'jubel'],
          ['festivalfigur', 1450, 880, 'faust'],
          ['tollenfigur', 1000, 865, 'winken'],
        ]}
      />
      <R.Bodenschatten x={1200} y={955} breite={190} />
      <Ort x={1010} y={800} dreh={97}>
        <Figur
          name="sickelzahn"
          ansicht="vorn"
          x={0}
          y={0}
          hoehe={hoeheVon('sickelzahn', 390)}
          pose={{
            oberarm_links: 128,
            unterarm_links: 20,
            oberarm_rechts: 118,
            unterarm_rechts: 24,
            oberschenkel_links: 26,
            unterschenkel_links: -30,
            gesicht: STAUNEN,
          }}
          frei
        />
      </Ort>
    </Saal>
  </Blick>
);
const PreisPlumps = () => (
  <Blick x={1010} y={880} hoehe={370}>
    <Saal leer>
      <Leute
        basis={430}
        liste={[
          ['brillenfigur', 780, 850, 'jubel'],
          ['tollenfigur', 930, 840, 'winken'],
          ['bartfigur', 1090, 842, 'jubel'],
          ['festivalfigur', 1250, 850, 'faust'],
        ]}
      />
      <R.Staub x={1010} y={1000} mass={2.1} />
      <Ort x={800} y={968} dreh={90}>
        <Figur
          name="sickelzahn"
          ansicht="vorn"
          x={0}
          y={0}
          hoehe={hoeheVon('sickelzahn', 440)}
          pose={{
            oberarm_links: 60,
            unterarm_links: 40,
            oberarm_rechts: 6,
            unterarm_rechts: 4,
            gesicht: { braue: 0.6, blick_x: -0.8, winkel: -0.7, auf: 0.1 },
          }}
          frei
        />
      </Ort>
    </Saal>
  </Blick>
);

/* ---------- 10. Licht aus ---------- */

const EchoNah = () => (
  <Blick x={962} y={400} hoehe={200}>
    <Saal leer>
      <Dunkel />
      <F
        n="sickelzahn"
        x={960}
        y={642}
        basis={350}
        licht={undefined}
        pose={{
          oberarm_links: 60,
          unterarm_links: 40,
          oberarm_rechts: 60,
          unterarm_rechts: 40,
          gesicht: { strahlen: 1, lid: 0.8, winkel: 0.6 },
        }}
      />
      <Dunkel deckung={0.14} />
    </Saal>
  </Blick>
);
const EchoTotale = () => (
  <Blick x={1080} y={570} hoehe={780}>
    <Saal leer>
      <Dunkel />
      <F
        n="sickelzahn"
        blick="hinten"
        x={960}
        y={642}
        basis={350}
        licht={undefined}
        pose={{ oberarm_links: 70, unterarm_links: 40, oberarm_rechts: 70, unterarm_rechts: 40 }}
      />
      {[
        [1075, 440, 58, 1],
        [1180, 395, 44, 0.75],
        [1268, 360, 32, 0.5],
      ].map(([x, y, g, o]) => (
        <R.Teil key={x} x={x} y={y}>
          <text fontFamily="Alata" fontSize={g} fill="#f2ead2" opacity={o}>
            … bar
          </text>
        </R.Teil>
      ))}
      <R.Scheinwerferwesen
        x={1560}
        y={900}
        kopf={[70, -330]}
        blick={196}
        lid={0.35}
        stecker="M-20 -20C-160 30 -230 -30 -330 16"
      />
      <R.Stecker x={1208} y={918} dreh={172} mass={0.9} />
    </Saal>
  </Blick>
);

/* ---------- 11. Der letzte Schlag ---------- */

const SchlussSzene = ({ weg }) => (
  <Saal leer>
    <Dunkel />
    <R.Plakat art={2} x={1425} y={548} mass={1.55} dreh={-3} />
    {weg ? (
      <>
        <Zerstieben
          x={1410}
          y={862}
          mass={1.25}
          alter={0.46}
          richtung={[420, -150]}
          farben={FLUSEN_BREIT}
        />
        <Zerstieben x={1130} y={880} mass={0.62} alter={0.5} richtung={[420, -170]} />
      </>
    ) : (
      <>
        <Muff figur="breider-muff" bild="ertappt_halb_links" x={1410} y={862} mass={0.56} />
        <Muff bild="beleidigt_halb_links" x={1130} y={880} mass={0.58} />
      </>
    )}
    <F n="elfe" x={850} y={905} basis={420} pose="stehen" />
  </Saal>
);
const SchlussElfe = () => (
  <Blick x={1130} y={690} hoehe={560}>
    <SchlussSzene />
  </Blick>
);
const SchlussTrommel = () => (
  <Blick x={960} y={560} hoehe={240}>
    <Saal leer>
      <Dunkel deckung={0.5} />
      <R.Kegel von={[960, 200]} nach={[960, 640]} breite={150} deckung={0.22} />
      <Element name="bassdrum" x={960} y={640} mass={0.95} />
    </Saal>
  </Blick>
);
const SchlussWeg = () => (
  <Blick x={1200} y={680} hoehe={600}>
    <SchlussSzene weg />
  </Blick>
);

/** Szenen mit ihren Einstellungen: [Kamera, Bild, was geschieht, Sätze]. */
export const SZENEN = [
  {
    titel: 'Der Vertrag',
    bilder: [
      [
        'Totale',
        VertragTotale,
        'Die Band steht im Kreis. Der Vertrag läuft über den Boden zur Tür hinaus.',
      ],
      [
        'Nah',
        VertragNah,
        'Die Bassistin liest das Kleingedruckte.',
        [['Bassistin', 'Sieht amtlich aus.']],
      ],
      [
        'Gegenschuss',
        VertragFussel,
        'Unterschrieben hat ein Wollfussel.',
        [['Gitarrist', 'Ist das eine Unterschrift?']],
      ],
    ],
  },
  {
    titel: 'Der Brief',
    bilder: [
      [
        'Totale',
        BriefTotale,
        'Brief auf: Licht und Chor. Am Boden liegt ein Teppich, der atmet.',
        [['Sängerin', 'Und keiner erfährt davon.']],
      ],
      ['Nah', BriefBrille, 'Zu hell. Der Schlagzeuger hat vorgesorgt.'],
      [
        'Hinter der Theke',
        BriefLauscher,
        'Der Kleine lauscht zwischen den Bierkrügen.',
        [['Kleiner Muff', 'Keiner? Alle!']],
      ],
    ],
  },
  {
    titel: 'Die Plakate',
    bilder: [
      [
        'Nah',
        KlebenNah,
        'De breide Muff ist die Kleisterbürste, sein Sabber der Kleister.',
        [['Breider Muff', 'Watt steht’n da?']],
      ],
      [
        'Zoom heraus',
        KlebenTotale,
        'Die Kuh hält still.',
        [['Kleiner Muff', 'Egal. Hauptsache groß.']],
      ],
    ],
  },
  {
    titel: 'Die Verkleidung',
    bilder: [
      ['Totale', VerkleidungTotale, 'Topfpflanze, Stehlampe, Besen. Der Vorhang geht auf.'],
      [
        'Gegenschuss',
        VerkleidungFreunde,
        'Alle Freunde sind da.',
        [['Elfe', 'Hallo! Schöne Stehlampe!']],
      ],
      ['Nah', VerkleidungLampe, 'Die Stehlampe schweigt.'],
    ],
  },
  {
    titel: 'Sickelzahns Auftritt',
    bilder: [
      [
        'Nah',
        AuftrittNah,
        'Er lächelt, bevor er spricht.',
        [['Sickelzahn', 'Heute Abend geht es um mich. Ich meine, um Musik.']],
      ],
      ['Zoom heraus', AuftrittTotale, 'Eine Gitarre ohne Saiten. Man hört nichts.'],
      ['Gegenschuss', AuftrittGaehnt, 'Der Scheinwerfer gähnt.'],
    ],
  },
  {
    titel: 'Runde drei',
    bilder: [
      ['Von vorn', StuhlFrontal, 'Der Stuhlstapel bricht zusammen, genau im Takt.'],
      ['Von der Seite', StuhlSeite, 'Das Publikum steht direkt an der Bühnenkante.'],
      [
        'Nah',
        StuhlNah,
        'Der letzte Stuhl fällt nach.',
        [['Schlagzeuger', 'Mist, das war zu gut.']],
      ],
    ],
  },
  {
    titel: 'Runde vier',
    bilder: [
      [
        'Totale',
        RundeVierTotale,
        'Schlagzeug, Gitarre, zwei Stimmen. Die Stimmen essen Butterbrote.',
      ],
      ['Nah', RundeVierNah, 'Direkt ins Mikrofon.'],
      ['Gegenschuss', RundeVierVerdutzt, 'Der Saal wundert sich. Lange.'],
      ['Von der Seite', RundeVierJubel, 'Dann findet er es großartig. Die Dudus sind entsetzt.'],
    ],
  },
  {
    titel: 'Am Rand',
    bilder: [
      [
        'Halbtotale',
        RandTotale,
        'De breide Muff liest seit Runde eins an einem Plakat.',
        [
          ['Breider Muff', 'Du. Da steht, wir sind blöd.'],
          ['Kleiner Muff', 'Wer hat das aufgehängt?!'],
        ],
      ],
      ['Zoom hinein', RandNah, 'Pause.', [['Breider Muff', 'Du.']]],
    ],
  },
  {
    titel: 'Der Preis',
    bilder: [
      ['Nah', PreisKuh, 'Die Kuh trägt den Pokal als Glocke.'],
      [
        'Totale',
        PreisFall,
        'Eben trugen sie Sickelzahn noch auf Händen. Dann schauen alle zur Kuh.',
        [
          ['Sängerin', 'Haben wir verloren?'],
          ['Türkise Frau', 'Keine Ahnung.'],
        ],
      ],
      ['Am Boden', PreisPlumps, 'Niemand dreht sich um.'],
    ],
  },
  {
    titel: 'Licht aus',
    bilder: [
      ['Nah', EchoNah, 'Er wartet auf den Applaus.', [['Sickelzahn', 'Ich war wunderbar.']]],
      [
        'Zoom heraus, von hinten',
        EchoTotale,
        'Er ist hohl. Der Scheinwerfer zieht seinen Stecker und geht.',
        [['Echo', '…bar. …bar. …bar.']],
      ],
    ],
  },
  {
    titel: 'Der letzte Schlag',
    bilder: [
      ['Halbtotale', SchlussElfe, 'Die Muffs kleben am eigenen Plakat.', [['Elfe', 'Jeff dich.']]],
      ['Nah', SchlussTrommel, 'Ein Schlag der Bassdrum.'],
      ['Halbtotale', SchlussWeg, 'Die Muffs zerstieben. Abspann.'],
    ],
  },
];
export const BILDER = SZENEN.flatMap((s) => s.bilder.map(([, Bild]) => Bild));
