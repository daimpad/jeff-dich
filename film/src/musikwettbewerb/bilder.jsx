import {
  poseFuerFrontal,
  nickenFrontal,
} from '../../../shared/brand/figuren/rigs/steuerung-frontal.js';
import { hoeheVon } from '../../../shared/brand/figuren/rigs/groessen.js';
import { Element } from '../Element.jsx';
import { Figur } from '../Figur.jsx';
import { Kamera } from '../Kamera.jsx';
import { Muff } from '../Muff.jsx';
import { Umgebung } from '../Umgebung.jsx';
import { Ort } from '../danke-fuers-holz/helfer.jsx';
import * as R from './requisiten.jsx';

const SAAL = 'dorfgemeinschaftshaus_nacht';
const Blick = ({ x, y, hoehe, children }) => (
  <Kamera hoch={[{ sek: 0, x, y, hoehe }]} quer={[{ sek: 0, x, y, hoehe }]}>
    {children}
  </Kamera>
);
const Saal = () => <Umgebung name={`raeume/${SAAL}`} />;

/** Figur von vorn auf der Bühne oder im Saal */
const F = ({ n, x, y, basis = 330, pose, licht = SAAL, ...mehr }) => (
  <Figur
    name={n}
    ansicht="vorn"
    x={x}
    y={y}
    hoehe={hoeheVon(n, basis)}
    pose={typeof pose === 'string' ? poseFuerFrontal(n, pose) : pose}
    licht={licht}
    {...mehr}
  />
);
const Publikum = ({ leute, basis = 430, y = 1075, haelt }) =>
  leute.map(([n, x, pose, dy = 0], i) => (
    <Figur
      key={n}
      name={n}
      ansicht="hinten"
      x={x}
      y={y + dy}
      hoehe={hoeheVon(n, basis)}
      pose={nickenFrontal((i % 3) / 3, typeof pose === 'string' ? poseFuerFrontal(n, pose) : pose)}
      licht={SAAL}
      haelt={haelt?.(n, i)}
    />
  ));

const BROT = (dreh = 0, mass = 0.62, y = 0) => ({
  hand: 'hand_rechts',
  inhalt: <R.Butterbrot y={y} mass={mass} dreh={dreh} />,
});
const essen = (n) => ({
  ...poseFuerFrontal(n, 'singen'),
  mimik: undefined,
  instrument: undefined,
  hand_form_rechts: 'faust',
  oberarm_links: 8,
  unterarm_links: -6,
  gesicht: { auf: 0.35, rund: 0.3 },
});
// Von hinten: Hand mit Brot seitlich am Kopf
const BEISST = {
  oberarm_rechts: 52,
  unterarm_rechts: 112,
  hand_form_rechts: 'faust',
  oberarm_links: 6,
};

/** Die Bassistin liest das Kleingedruckte, der Vertrag rollt zur Tür hinaus. */
function Vertrag() {
  const y = 985;
  const basis = 520;
  const L = 'kneipe_nacht';
  return (
    <Blick x={1060} y={670} hoehe={820}>
      <Umgebung name="raeume/kneipe_nacht" />
      <R.Papierbahn pfad="M1212 640C1236 760 1170 830 1240 930C1300 1010 1420 900 1500 950S1660 1030 1720 980" />
      <R.Papierrolle x={1735} y={972} mass={1.15} dreh={-14} />
      <F
        n="schlagzeuger"
        licht={L}
        x={480}
        y={y}
        basis={basis}
        pose={{
          oberarm_links: 34,
          unterarm_links: 104,
          oberarm_rechts: 34,
          unterarm_rechts: 104,
          mimik: undefined,
          gesicht: { braue: 1, auf: 0.25 },
        }}
      />
      <F n="saengerin" licht={L} x={730} y={y + 8} basis={basis} pose="huefte" />
      <F
        n="gitarrist"
        licht={L}
        x={965}
        y={y}
        basis={basis}
        pose={{ oberarm_rechts: 40, unterarm_rechts: 112, hand_form_rechts: 'faust', kopf: 6 }}
        haelt={{ hand: 'hand_rechts', inhalt: <R.Fussel y={-26} mass={1.1} /> }}
      />
      <F
        n="bassistin"
        licht={L}
        x={1215}
        y={y + 8}
        basis={basis}
        pose={{
          oberarm_rechts: 22,
          unterarm_rechts: -100,
          oberarm_links: 22,
          unterarm_links: -100,
          hand_form: 'faust',
        }}
      />
      <R.Papierbahn pfad="M1213 652C1216 690 1206 720 1214 760" breite={74} />
    </Blick>
  );
}

/** Der Brief blendet, unter der Bank wird gelauscht. */
function Brief() {
  const L = 'kneipe_nacht';
  return (
    <Blick x={960} y={690} hoehe={760}>
      <Umgebung name="raeume/kneipe_nacht" />
      <F
        n="saengerin"
        licht={L}
        x={640}
        y={890}
        basis={500}
        pose={{ oberarm_links: 40, unterarm_links: 118, kopf: 8, mimik: undefined }}
      />
      <F
        n="bassistin"
        licht={L}
        x={830}
        y={890}
        basis={500}
        pose={{ oberarm_rechts: 34, unterarm_rechts: 120, kopf: -6 }}
      />
      <F n="gitarrist" licht={L} x={1290} y={890} basis={500} pose="huefte" />
      <F
        n="schlagzeuger"
        licht={L}
        x={1075}
        y={890}
        basis={500}
        pose={{ oberarm_rechts: 26, unterarm_rechts: -70, oberarm_links: 26, unterarm_links: -70 }}
      />
      <R.Sonnenbrille x={1078} y={482} mass={0.92} />
      <R.Tisch x={960} y={1000} />
      <R.Strahlebrief x={1010} y={745} mass={0.86} />
      <div
        style={{
          position: 'absolute',
          left: 1010 - 62,
          top: 745 - 84,
          width: 124,
          height: 100,
          overflow: 'hidden',
        }}
      >
        <Figur name="sickelzahn" ansicht="vorn" x={62} y={352} hoehe={440} pose={{}} frei />
      </div>
      <Muff figur="breider-muff" bild="eingenickt_vorn" x={1140} y={1034} mass={0.4} />
      <Muff bild="selbstzufrieden_halb_rechts" x={790} y={1034} mass={0.44} />
    </Blick>
  );
}

/** De breide Muff ist die Kleisterbürste. */
function Kleben() {
  return (
    <Blick x={850} y={780} hoehe={600}>
      <Umgebung name="raeume/bushaltestelle_nacht" />
      <R.Kleister x={560} y={760} breite={330} hoehe={84} />
      <R.Plakat art={0} x={502} y={690} mass={0.72} dreh={-5} />
      <R.Plakat art={2} x={612} y={782} mass={0.85} dreh={5} />
      <R.Plakat art={1} x={724} y={668} mass={0.9} dreh={-4} />
      <Muff
        figur="breider-muff"
        bild="eingenickt_seite_rechts"
        x={890}
        y={926}
        mass={0.6}
        dreh={-24}
      />
      <Muff bild="meckert_seite_rechts" x={630} y={985} mass={0.6} dreh={-8} />
      <Element name="kuh" x={1190} y={985} mass={0.98} />
      <R.Plakat art={3} x={1226} y={862} mass={0.52} dreh={6} />
    </Blick>
  );
}

/** Der Vorhang geht auf: beide Bands verkleidet, alle Freunde sind da. */
function Verkleidung() {
  const b = 300;
  const y = 628;
  return (
    <Blick x={960} y={600} hoehe={590}>
      <Saal />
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
      <R.Schnurrbart x={883} y={438} mass={0.36} />
      <F n="gitarrist" x={975} y={y} basis={b} pose="huefte" />
      <R.Sonnenbrille x={984} y={379} mass={0.5} />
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
      <Publikum
        basis={330}
        y={1010}
        leute={[
          ['bartfigur', 560, 'winken'],
          ['tollenfigur', 700, 'jubel'],
          ['brillenfigur', 830, 'winken'],
          ['elfe', 965, { oberarm_rechts: 84, unterarm_rechts: 36 }, -30],
          ['fotofigur', 1100, 'winken'],
          ['wuschelfigur', 1235, 'jubel'],
          ['festivalfigur', 1390, 'winken'],
        ]}
        haelt={(n, i) =>
          i % 2 === 0 && n !== 'elfe'
            ? {
                hand: 'hand_rechts',
                inhalt: <R.Pappherz y={-78} mass={0.75} farbe={i % 4 ? '#8300E9' : '#E42441'} />,
              }
            : undefined
        }
      />
    </Blick>
  );
}

/** Sickelzahns Auftritt mit Truppe und gähnendem Scheinwerfer. */
function Auftritt() {
  return (
    <Blick x={940} y={530} hoehe={640}>
      <Saal />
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
        }}
      />
      <R.LeereGitarre x={927} y={545} mass={0.55} dreh={62} />
      <R.Scheinwerferwesen x={570} y={850} kopf={[60, -500]} blick={38} lid={0.75} gaehnt />
    </Blick>
  );
}

const Stuhl = ({ x, y, dreh, mass = 0.7 }) => (
  <Ort x={x} y={y} dreh={dreh}>
    <Element name="stuhl" x={0} y={68 * mass} mass={mass} />
  </Ort>
);

/** Der Stuhlstapel bricht zusammen, genau im Takt. */
function Stuhlstapel() {
  return (
    <Blick x={960} y={560} hoehe={560}>
      <Saal />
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
      <Stuhl x={905} y={610} dreh={14} />
      <Stuhl x={990} y={585} dreh={-70} />
      <Stuhl x={1062} y={540} dreh={48} />
      <Stuhl x={1050} y={622} dreh={100} />
      <Stuhl x={870} y={420} dreh={70} mass={0.62} />
      <R.Noten x={700} y={350} mass={0.6} />
      <R.Noten x={1090} y={330} mass={0.6} farbe="#E42441" />
      <Publikum
        basis={330}
        y={1000}
        leute={[
          ['bartfigur', 600, 'jubel'],
          ['tollenfigur', 730, 'rock'],
          ['brillenfigur', 850, 'jubel'],
          ['fotofigur', 960, 'faust'],
          ['wuschelfigur', 1090, 'jubel'],
          ['rapfigur', 1220, 'rock'],
          ['lederfigur', 1340, 'jubel'],
        ]}
      />
    </Blick>
  );
}

/** Die Dudus essen Butterbrote ins Mikrofon, der Saal kaut mit. */
function Butterbrote() {
  const dudus = [
    ['pinkfigur', 745],
    ['tuerkisfigur', 885],
    ['dreadfigur', 1035],
    ['baerenfigur', 1185],
  ];
  return (
    <Blick x={960} y={575} hoehe={560}>
      <Saal />
      {dudus.map(([n, x]) => (
        <F
          key={n}
          n={n}
          x={x}
          y={630}
          basis={340}
          pose={essen(n)}
          haelt={BROT(-12, n === 'pinkfigur' ? 0.34 : 0.44, 7)}
        />
      ))}
      {dudus.map(([n, x]) => (
        <R.Mikrostaender key={n} x={x + 40} y={648} hoehe={hoeheVon(n, 340)} mass={0.72} />
      ))}
      <Publikum
        basis={350}
        y={1030}
        haelt={(n, i) => BROT(i * 25, 0.62)}
        leute={[
          ['bartfigur', 560, BEISST],
          ['festivalfigur', 720, BEISST],
          ['rapfigur', 870, BEISST],
          ['brillenfigur', 1000, BEISST],
          ['tollenfigur', 1130, BEISST],
          ['fotofigur', 1260, BEISST],
          ['wuschelfigur', 1410, BEISST],
        ]}
      />
    </Blick>
  );
}

/** „Du. Da steht, wir sind blöd.“ */
function Bloed() {
  return (
    <Blick x={1470} y={640} hoehe={520}>
      <Saal />
      <R.Plakat art={2} x={1450} y={620} mass={1.9} dreh={-3} />
      <Muff figur="breider-muff" bild="ratlos_halb_links" x={1630} y={850} mass={0.6} />
      <Muff bild="ertappt_halb_rechts" x={1310} y={862} mass={0.62} />
    </Blick>
  );
}

/** Die Kuh trägt den Pokal, Sickelzahn wird höflich in die falsche Richtung getragen. */
function Preis() {
  const HOCH = { oberarm_links: 150, unterarm_links: 14, oberarm_rechts: 150, unterarm_rechts: 14 };
  return (
    <Blick x={1000} y={590} hoehe={640}>
      <Saal />
      <R.Kegel von={[668, 330]} nach={[960, 640]} breite={170} deckung={0.36} />
      <F n="gitarrist" x={730} y={622} pose="jubel" />
      <F n="tuerkisfigur" x={805} y={634} pose="tanzen" />
      <F n="schlagzeuger" x={1140} y={620} pose="jubel" />
      <F n="saengerin" x={1215} y={634} pose="tanzen" />
      <F n="pinkfigur" x={1070} y={640} pose="stehen" />
      <Element name="kuh" x={950} y={640} mass={0.98} />
      <R.Pokal glocke x={853} y={515} mass={0.62} />
      <Figur
        name="pfauenfigur"
        ansicht="hinten"
        x={715}
        y={950}
        hoehe={350}
        pose={{ ...poseFuerFrontal('pfauenfigur', 'winken'), kopf: -10 }}
        licht={SAAL}
      />
      <Figur
        name="spiegelfigur"
        ansicht="hinten"
        x={840}
        y={965}
        hoehe={333}
        pose={poseFuerFrontal('spiegelfigur', 'jubel')}
        licht={SAAL}
      />
      <Publikum
        basis={350}
        y={1060}
        leute={[
          ['bartfigur', 1180, HOCH],
          ['festivalfigur', 1330, HOCH],
          ['tollenfigur', 1470, HOCH],
        ]}
      />
      <Ort x={1090} y={786} dreh={86}>
        <Figur
          name="sickelzahn"
          ansicht="vorn"
          x={0}
          y={0}
          hoehe={hoeheVon('sickelzahn', 400)}
          pose={{ oberarm_links: 100, unterarm_links: 40, oberarm_rechts: 30, unterarm_rechts: 80 }}
          frei
        />
      </Ort>
      <R.Scheinwerferwesen x={560} y={850} kopf={[70, -500]} blick={40} lid={0.05} />
    </Blick>
  );
}

/** Allein im Halbdunkel, von hinten hohl. Der Scheinwerfer geht mit den anderen. */
function Echo() {
  return (
    <Blick x={1210} y={570} hoehe={700}>
      <Saal />
      <AbsoluteDunkel />
      <Figur
        name="sickelzahn"
        ansicht="hinten"
        x={960}
        y={642}
        hoehe={hoeheVon('sickelzahn', 350)}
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
        x={1640}
        y={890}
        kopf={[70, -330]}
        blick={196}
        lid={0.35}
        stecker="M-20 -20C-160 30 -230 -30 -330 16"
      />
      <R.Stecker x={1288} y={908} dreh={172} mass={0.9} />
    </Blick>
  );
}
const AbsoluteDunkel = () => (
  <div style={{ position: 'absolute', inset: 0, background: '#05090c', opacity: 0.62 }} />
);

/** Die Elfe geht als Letzte. „Jeff dich.“ */
function JeffDich() {
  return (
    <Blick x={1440} y={690} hoehe={600}>
      <Saal />
      <AbsoluteDunkel />
      <R.Plakat art={2} x={1560} y={655} mass={1.9} dreh={-6} />
      <Muff figur="breider-muff" bild="ertappt_vorn" x={1650} y={905} mass={0.5} dreh={8} />
      <Muff bild="beleidigt_halb_links" x={1440} y={925} mass={0.56} dreh={-10} />
      <F n="elfe" x={1180} y={950} basis={430} pose="stehen" />
    </Blick>
  );
}

export const BILDER = [
  Vertrag,
  Brief,
  Kleben,
  Verkleidung,
  Auftritt,
  Stuhlstapel,
  Butterbrote,
  Bloed,
  Preis,
  Echo,
  JeffDich,
];
