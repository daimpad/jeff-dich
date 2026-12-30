import { random } from 'remotion';
import { Element } from '../Element.jsx';
import { FLUSEN_BREIT, Muff, Zerstieben } from '../Muff.jsx';
import { Fundstueck } from '../fundstuecke.jsx';
import { Terminbild } from '../Terminbild.jsx';
import { Flaeche, Ort } from '../danke-fuers-holz/helfer.jsx';
import { Klemmbrett } from '../klo-vier/requisiten.jsx';
import {
  Blick,
  F,
  FREUDE,
  GESTE,
  MIES,
  NEUGIER,
  STAUNEN,
  tut,
} from '../musikwettbewerb/bilder.jsx';
import { Noten } from '../musikwettbewerb/requisiten.jsx';
import { hoeheVon } from '../../../shared/brand/figuren/rigs/groessen.js';
import { Stadt } from '../weltstadt/kulissen.jsx';
import { ding } from '../bandcasting/gemeinsam.jsx';
import { HandyInHand, HandyRuecken, Maibaum, Tonne } from './eifel.jsx';
import { Abfluss, Duschhaube, Ente, Glocke } from './feinsachen.jsx';
import { Dahinter, Glockenstube, Kabelsalat, Kirchplatz, LeeresMaar, Saal } from './kulissen.jsx';
import * as R from './requisiten.jsx';

const S = 'dorfgemeinschaftshaus_nacht';
const DORF = 'steiningen_nacht';
const P = ({ basis = 620, ...mehr }) => <F licht={S} basis={basis} {...mehr} />;
const seite = (werte, gesicht = {}) => ({ ...werte, gesicht });
const TROCKEN = { braue: 0.4, lid: 0.2, winkel: 0.3 };
const REDET = { ...TROCKEN, auf: 0.3 };
const STRAHLT = { braue: 0.5, winkel: 0.8, strahlen: 1, auf: 0.35 };
const BRETT = (mass) => ({
  hand: 'hand_links',
  inhalt: <Klemmbrett mass={mass} y={20 * mass} dreh={6} />,
});
const HAELT = { oberarm_links: 24, unterarm_links: -72, hand_form_links: 'faust' };
const ZEIGT = { oberarm_fern: 64, unterarm_fern: 16, hand_form_fern: 'zeigen' };
const greift = (mehr = {}) => ({
  oberarm_fern: 56,
  unterarm_fern: 26,
  hand_form_fern: 'faust',
  ...mehr,
});

/** Der Tisch mit der Steckdose, davor und dahinter laufen die Kabel in die Welt */
const Tisch = (leiste) => (
  <>
    <Kabelsalat />
    <R.Tisch x={960} y={930} />
    <R.Leiste x={960} y={672} hinten={10} {...leiste} />
  </>
);
const Spiegelbild = ({ pose, basis = 800, x = 0, y = 380 }) => (
  <F
    n="sickelzahn"
    licht={S}
    frei
    x={x}
    y={y}
    basis={basis}
    pose={pose ?? tut({}, STRAHLT, 0.3, -6)}
  />
);
const Schminkplatz = ({ x = 1560, y = 760, mass = 0.72 }) => (
  <R.Spiegel x={x} y={y} b={330} h={470} mass={mass} fuss={150}>
    <Spiegelbild />
  </R.Spiegel>
);

/* Im Dunkeln: nur Augenpaare, Größe und Farbe je Figur */
const AUGEN = {
  saengerin: { farbe: '#3f8f3a', weit: 56 },
  gitarrist: { farbe: '#E9B628', weit: 66 },
  bassistin: { farbe: '#2f9d9d', weit: 54 },
  schlagzeuger: { farbe: '#E42441', weit: 66 },
  oma: { farbe: '#8300E9', weit: 58 },
  sickelzahn: { farbe: '#2b56c4', weit: 62 },
};
const Auge = ({ n, ...mehr }) => <R.Augenpaar {...AUGEN[n]} {...mehr} />;
const Nacht = ({ children }) => (
  <div style={{ position: 'absolute', inset: 0, background: '#04070a' }}>{children}</div>
);

/** Eine Figur so groß, dass nur ein Ausschnitt ins Bild passt; x/y: Mitte des Kopfes */
const Kopf = ({ n, x = 960, y = 470, gross = 1500, sitz = 0.73, ...mehr }) => (
  <P n={n} x={x} y={y + sitz * hoeheVon(n, gross)} basis={gross} {...mehr} />
);
/** Nahaufnahme im Bürgerhaus */
const Gross = ({ davor, x = 960, y = 470, hoehe = 440, mitte = x, ...figur }) => (
  <Blick x={mitte} y={y} hoehe={hoehe}>
    <Saal>
      <Kopf x={x} y={y} {...figur} />
      {davor}
    </Saal>
  </Blick>
);
/** Nur die Hand am Stecker */
const Handgriff = ({ n, x, y, blick = 'rechts', mitte = 960, leiste, hoehe = 420, children }) => (
  <Blick x={mitte} y={590} hoehe={hoehe}>
    <Saal>
      <R.Tisch x={960} y={960} mass={1.2} />
      <R.Leiste x={960} y={690} mass={1.5} hinten={10} {...leiste} />
      <P n={n} blick={blick} x={x} y={y} basis={1250} pose={seite(greift(), MIES)} />
      {children}
    </Saal>
  </Blick>
);

/* ---------- 1. Die Steckdose der Welt ---------- */

const Saalbild = () => (
  <Saal>
    <Fundstueck name="code-zettel" x={690} y={1000} mass={0.36} dreh={-8} hell={0.6} />
    <Fundstueck name="gummihuhn" x={1240} y={1020} mass={0.42} dreh={-6} hell={0.6} />
    <P n="oma" x={960} y={890} basis={690} pose={tut(HAELT, TROCKEN, -0.5)} haelt={[BRETT(0.8)]} />
    <Tisch />
    <Schminkplatz />
    <P n="sickelzahn" blick="hinten" x={1560} y={985} basis={600} pose={GESTE.huefte('rechts')} />
    <P n="bassistin" blick="rechts" x={250} y={960} pose={seite({}, STAUNEN)} />
    <P n="gitarrist" blick="rechts" x={430} y={985} pose={seite({}, NEUGIER)} />
    <Element name="boxenturm" zeit="nacht" x={110} y={1010} mass={1.35} />
  </Saal>
);
const Alles = () => (
  <Blick x={960} y={570} hoehe={420}>
    <Saal>
      <Tisch />
      <R.Stecker
        x={950}
        y={500}
        dreh={9}
        farbe="#E9B628"
        mass={1.15}
        kabel="Q-10 -90 60 -170T70 -400"
      />
    </Saal>
  </Blick>
);

/* ---------- 2. Der Spiegel ---------- */

const WasHaengt = () => (
  <Gross
    n="gitarrist"
    blick="rechts"
    x={560}
    mitte={640}
    hoehe={480}
    pose={seite({ kopf: 8 }, { ...NEUGIER, auf: 0.3, blick_y: 0.6 })}
  />
);
const Brett = () => (
  <Blick x={960} y={560} hoehe={420}>
    <Saal>
      <Klemmbrett x={960} y={560} mass={3.4} dreh={-5} />
    </Saal>
  </Blick>
);
const OmasAugen = () => (
  <Gross
    n="oma"
    hoehe={330}
    pose={tut({}, { ...TROCKEN, lid: 0.35 }, -0.8, 3)}
    davor={<Klemmbrett x={960} y={895} mass={4} dreh={-3} />}
  />
);

const Links = () => (
  <Blick x={960} y={520} hoehe={900}>
    <Saal>
      <R.Spiegel x={1040} y={800} b={620} h={640} fuss={220}>
        <Spiegelbild basis={1500} y={690} pose={tut(GESTE.hand_am_mund, STRAHLT, 0.5, -9)} />
      </R.Spiegel>
      <P n="sickelzahn" blick="hinten" x={480} y={1260} basis={1080} pose={GESTE.huefte('links')} />
    </Saal>
  </Blick>
);
const Lebenswichtig = () => (
  <Blick x={980} y={470} hoehe={560}>
    <Saal>
      <Schminkplatz x={1590} y={760} mass={0.95} />
      <P
        n="saengerin"
        blick="rechts"
        x={800}
        y={985}
        basis={760}
        pose={seite(ZEIGT, { ...MIES, auf: 0.35 })}
      />
      <P
        n="sickelzahn"
        blick="links"
        x={1210}
        y={985}
        basis={740}
        pose={seite({ kopf: -6, oberarm_fern: 40, unterarm_fern: 96 }, { ...STRAHLT, lid: 0.35 })}
      />
    </Saal>
  </Blick>
);

/* ---------- 3. Bim ---------- */

const Lampen = () => (
  <Blick x={1180} y={360} hoehe={440}>
    <Saal>
      <R.Spiegel x={1040} y={900} b={620} h={740} fuss={220}>
        <Spiegelbild basis={2100} x={335} y={990} pose={tut({}, STRAHLT, 0.7, -5)} />
      </R.Spiegel>
    </Saal>
  </Blick>
);
const Raus = () => (
  <Gross
    n="saengerin"
    blick="rechts"
    x={760}
    mitte={810}
    hoehe={380}
    pose={seite({}, { ...MIES, auf: 0.4 })}
  />
);

const Bim = () => (
  <Glockenstube>
    <Glocke x={900} y={290} dreh={26} kloeppel={-9} mass={1.15} />
    <R.Ruf text="Bim" x={1300} y={640} groesse={210} />
  </Glockenstube>
);
const Zieht = () => <Handgriff n="saengerin" x={465} y={1240} leiste={{ hoch: { 3: 40 } }} />;
/* Liegt auf dem Kirchplatz, in jeder Einstellung an derselben Stelle */
const PLATZFUNDE = (
  <>
    <Fundstueck name="klopapier" x={932} y={905} mass={0.34} hell={0.62} />
    <Fundstueck name="kassette" x={1322} y={930} mass={0.3} dreh={8} hell={0.62} />
  </>
);
const Lauschen = () => (
  <Blick x={1000} y={650} hoehe={860}>
    <Kirchplatz>
      {PLATZFUNDE}
      {[
        ['baecker', 340, 985, GESTE.hoch('rechts'), 0.6, 5],
        ['feuerwehrfrau', 580, 1000, GESTE.hand_am_mund, 0.4, 4],
        ['buergermeister', 830, 980, GESTE.spaehen, 0.2, 2],
        ['kind-1', 1030, 1020, GESTE.zeigen('rechts'), 0, 0],
        ['handwerkerin', 1240, 985, GESTE.huefte('links'), -0.3, -3],
        ['buerger-3', 1470, 1000, GESTE.gruss('links'), -0.7, -6],
      ].map(([n, x, y, geste, blick, kopf]) => (
        <F
          key={n}
          n={n}
          licht={DORF}
          x={x}
          y={y}
          basis={500}
          pose={tut(geste, { ...STAUNEN, blick_y: -0.9, auf: 0.1 }, blick, kopf)}
        />
      ))}
      <Element name="dorfhund" zeit="nacht" x={1640} y={1030} mass={0.42} spiegeln />
    </Kirchplatz>
  </Blick>
);

/* ---------- 4. Das Maar läuft ab ---------- */

const BamFehlt = () => (
  <Gross n="oma" hoehe={360} pose={tut({}, { ...REDET, blick_y: 0.8 }, 0.5, 6)} />
);
const KeinBam = () => (
  <Blick x={1040} y={525} hoehe={270}>
    <Saal>
      <Kopf n="oma" pose={tut({}, { ...REDET, lid: 0.4, blick_x: 0.8 }, 0.7, -4)} />
    </Saal>
  </Blick>
);
const Gurgelt = () => (
  <Blick x={775} y={915} hoehe={400}>
    <LeeresMaar>
      <Abfluss x={620} y={960} mass={0.9} />
      <Ente x={940} y={1010} mass={2.4} />
    </LeeresMaar>
  </Blick>
);

const Leergelaufen = () => (
  <LeeresMaar>
    <Fundstueck name="fischgraete" x={205} y={1020} mass={0.42} dreh={-9} hell={0.65} />
    <Fundstueck name="badelatschen" x={1650} y={1000} mass={0.42} dreh={12} hell={0.65} />
    <Maibaum x={225} y={790} mass={0.36} dreh={-3} />
    <Element name="ungeheuer" zeit="nacht" x={820} y={850} mass={1.15} />
    <Duschhaube x={903} y={462} mass={0.8} dreh={-6} />
    <Abfluss x={620} y={960} mass={0.9} />
    <Ente x={1330} y={985} mass={2} />
  </LeeresMaar>
);
const Frech = () => (
  <Blick x={1010} y={350} hoehe={330}>
    <LeeresMaar>
      <Element name="ungeheuer" zeit="nacht" x={820} y={850} mass={1.6} />
      <Duschhaube x={935} y={306} mass={1.1} dreh={-6} />
    </LeeresMaar>
  </Blick>
);

const AmGrund = () => (
  <Blick x={820} y={800} hoehe={540}>
    <LeeresMaar>
      <Maibaum x={650} y={820} mass={0.9} dreh={-3} />
      <Fundstueck name="fischgraete" x={1130} y={985} mass={0.5} dreh={-9} hell={0.65} />
    </LeeresMaar>
  </Blick>
);

/* ---------- 5. Wettziehen ---------- */

const Wettziehen = () => (
  <Blick x={960} y={560} hoehe={640}>
    <Saal>
      <P
        n="oma"
        x={960}
        y={890}
        basis={690}
        pose={tut(HAELT, { ...TROCKEN, lid: 0.35 })}
        haelt={[BRETT(0.8)]}
      />
      <Tisch hoch={{ 0: 26, 11: 26 }} ohneKabel={[3, 8]} />
      <Schminkplatz x={1740} />
      <R.Lampenkette von={[810, 574]} ueber={[1120, 330]} bis={[1560, 480]} zahl={13} mass={0.6} />
      <R.Lampenkette von={[1110, 574]} ueber={[1300, 420]} bis={[1580, 560]} zahl={8} mass={0.6} />
      <P
        n="saengerin"
        blick="rechts"
        x={480}
        y={985}
        pose={seite(greift({ unterarm_fern: 44 }), { ...MIES, auf: 0.3 })}
      />
      <P
        n="sickelzahn"
        blick="links"
        x={1450}
        y={985}
        pose={seite(greift({ unterarm_fern: 44 }), STRAHLT)}
      />
      <P n="gitarrist" blick="rechts" x={240} y={960} pose={seite({}, STAUNEN)} />
    </Saal>
  </Blick>
);
const War = () => (
  <Handgriff
    n="sickelzahn"
    blick="links"
    x={955}
    y={1205}
    mitte={830}
    hoehe={380}
    leiste={{ hoch: { 3: 40 }, ohneKabel: [3] }}
  >
    <R.Lampenkette von={[735, 474]} ueber={[640, 300]} bis={[330, 520]} mass={1.1} zahl={7} />
  </Handgriff>
);
const ZiehtAuch = () => (
  <Handgriff
    n="sickelzahn"
    blick="links"
    x={1405}
    y={1205}
    leiste={{ hoch: { 8: 40 }, ohneKabel: [3, 8] }}
  >
    <R.Lampenkette von={[735, 534]} ueber={[640, 340]} bis={[420, 470]} mass={1.1} zahl={5} />
    <R.Lampenkette von={[1185, 474]} ueber={[1060, 330]} bis={[830, 440]} mass={1.1} zahl={7} />
  </Handgriff>
);
/* Krake, Blume und Schnecke in Paris: nur ihre Augen leuchten noch */
const PARISER_AUGEN = [
  [468, 447, 0.72],
  [826, 318, 0.78],
  [1349, 226, 0.82],
];
const ParisAus = () => (
  <>
    <div style={{ position: 'absolute', inset: 0, filter: 'brightness(0.33) saturate(0.55)' }}>
      <Stadt />
    </div>
    {PARISER_AUGEN.map(([x, y, mass]) => (
      <R.Augenpaar key={x} x={x} y={y} mass={mass} blick={[0, 0.3]} />
    ))}
  </>
);

/* ---------- 6. Der Schlagzeuger geht aus ---------- */

const Wichtig = () => (
  <Gross
    n="gitarrist"
    blick="rechts"
    x={520}
    mitte={560}
    hoehe={320}
    pose={seite({}, { ...STAUNEN, auf: 0.3 })}
  />
);
const WarIchDrauf = () => (
  <Gross
    n="sickelzahn"
    blick="links"
    x={1420}
    mitte={1350}
    hoehe={480}
    pose={seite({ kopf: -4, oberarm_fern: 40, unterarm_fern: 96 }, { ...STRAHLT, lid: 0.3 })}
  />
);
const KeinNetz = () => (
  <Blick x={700} y={480} hoehe={560}>
    <Saal>
      <HandyInHand x={690} y={480} mass={0.86} dreh={-5} />
    </Saal>
  </Blick>
);
const MerktMan = () => (
  <Blick x={940} y={520} hoehe={560}>
    <Saal>
      <Kopf
        n="gitarrist"
        gross={1150}
        x={960}
        y={450}
        pose={tut(
          {
            oberarm_links: 14,
            unterarm_links: -104,
            kurz_oberarm_links: 0.86,
            hand_form_links: 'faust',
          },
          { ...TROCKEN, auf: 0.2, blick_y: 0.8 },
          0.4,
          5,
        )}
        haelt={[ding('links', HandyRuecken, 1150, 0.95)]}
      />
    </Saal>
  </Blick>
);
/* Von hinten nach vorn: [x, y, Größe, Deckelspalt] */
const TONNEN = [
  [1700, 800, 0.36, 0],
  [1610, 815, 0.42, 0],
  [1510, 832, 0.49, 5],
  [1398, 852, 0.57, 0],
  [1270, 876, 0.67, 0],
  [1118, 905, 0.79, 9],
  [935, 942, 0.95, 0],
  [710, 988, 1.15, 0],
];
const Tonnen = () => (
  <Blick x={1130} y={730} hoehe={640}>
    <Kirchplatz>
      {TONNEN.map(([x, y, mass, offen]) => (
        <Tonne key={x} x={x} y={y} mass={mass} offen={offen} aufkleber="dienstags" />
      ))}
      <Element name="dorfkatze-sitzt" zeit="nacht" x={935} y={712} mass={0.3} />
    </Kirchplatz>
  </Blick>
);
const Dienstag = () => (
  <Blick x={1418} y={470} hoehe={330}>
    <Saal>
      <R.Kalender weg="Dienstag" x={1418} y={500} mass={0.8} dreh={-1} />
    </Saal>
  </Blick>
);
const Geburtstag = () => (
  <Gross
    n="bassistin"
    blick="rechts"
    x={1000}
    y={540}
    mitte={1130}
    hoehe={540}
    pose={seite({ kopf: 8 }, { ...STAUNEN, winkel: -0.6, blick_y: 0.6 })}
    davor={
      <>
        <R.Tisch x={1420} y={1010} b={560} />
        <Element name="kuchen" zeit="nacht" x={1310} y={758} mass={1.7} />
      </>
    }
  />
);
const JetztNicht = () => (
  <Gross
    n="oma"
    blick="links"
    x={1420}
    mitte={1380}
    hoehe={340}
    pose={seite({}, { ...REDET, lid: 0.35 })}
  />
);

const Aus = () => (
  <Blick x={960} y={600} hoehe={800}>
    <Saal>
      <Flaeche>
        <R.Kabel d="M985 960Q1060 1010 1130 965T1215 985" farbe="#E42441" dicke={11} />
      </Flaeche>
      <P
        n="gitarrist"
        blick="rechts"
        x={470}
        y={985}
        basis={700}
        pose={seite({ oberarm_fern: 34, unterarm_fern: 70 }, { ...STAUNEN, auf: 0.5 })}
      />
      <div style={{ filter: 'grayscale(1) brightness(0.8)' }}>
        <P
          n="schlagzeuger"
          x={920}
          y={985}
          basis={700}
          pose={tut(
            { ...GESTE.gruss('rechts'), oberkoerper: 5 },
            { lid: 0.62, auf: 0.6, blick_y: -0.9 },
            0,
            13,
          )}
        />
      </div>
      <R.Stecker x={1275} y={990} dreh={-84} mass={1.3} />
      <P
        n="bassistin"
        blick="links"
        x={1440}
        y={965}
        basis={700}
        pose={seite({ oberarm_fern: 30, unterarm_fern: 100 }, { winkel: 0.8, lid: 0.4 })}
      />
    </Saal>
  </Blick>
);

/* ---------- 7. Alles zurück, nur falsch ---------- */

const Redet = () => (
  <Gross
    n="schlagzeuger"
    hoehe={330}
    pose={tut({}, { braue: 0.7, auf: 0.8, strahlen: 0.5 }, 0.3, 6)}
  />
);
const Gezogen = () => (
  <Blick x={1180} y={960} hoehe={230}>
    <Saal>
      <Flaeche>
        <R.Kabel d="M800 900Q960 1010 1130 965T1215 985" farbe="#E42441" dicke={11} />
      </Flaeche>
      <R.Stecker x={1275} y={990} dreh={-84} mass={1.3} />
    </Saal>
  </Blick>
);
const Gleich = () => (
  <Gross
    n="bassistin"
    blick="links"
    x={1380}
    mitte={1330}
    hoehe={400}
    pose={seite({}, { winkel: 0.8, lid: 0.45, auf: 0.15 })}
  />
);

const TAUSCH = [7, 4, 10, 1, 8, 11, 0, 9, 2, 5, 3, 6];
const Salat = () => (
  <Blick x={960} y={570} hoehe={330}>
    <Saal>
      <Tisch tausch={TAUSCH} />
    </Saal>
  </Blick>
);
const Welcher = () => (
  <Gross
    n="gitarrist"
    hoehe={560}
    pose={tut({}, { ...NEUGIER, auf: 0.25, blick_y: 0.9 }, -0.4, -6)}
    davor={<R.Leiste x={960} y={880} mass={1.4} hinten={10} tausch={TAUSCH} />}
  />
);
const Hupen = () => (
  <Blick x={900} y={250} hoehe={330}>
    <Kirchplatz>
      <R.Hupe x={930} y={250} mass={0.9} />
    </Kirchplatz>
  </Blick>
);
const TurmLaeutet = () => (
  <Blick x={1105} y={330} hoehe={620}>
    <Stadt turm={13} />
    <R.Schwung x={1290} y={130} />
    <R.Schwung x={1040} y={130} seite={-1} />
    <R.Ruf text="Bim" x={1480} y={150} groesse={110} />
  </Blick>
);
const KircheHupt = () => (
  <Blick x={930} y={590} hoehe={860}>
    <Kirchplatz>
      {PLATZFUNDE}
      <R.Hupe x={930} y={250} mass={0.9} />
      <R.Ruf text="Trööt!" x={560} y={290} groesse={130} dreh={-4} />
      {[
        ['baecker', 420, 985, GESTE.ohren_zu, 6],
        ['buergermeister', 700, 975, GESTE.ohren_zu, 4],
        ['kind-1', 1150, 1000, GESTE.jubel, -4],
        ['handwerkerin', 1400, 980, GESTE.ohren_zu, -6],
      ].map(([n, x, y, geste, kopf]) => (
        <F
          key={n}
          n={n}
          licht={DORF}
          x={x}
          y={y}
          basis={500}
          pose={tut(geste, n === 'kind-1' ? FREUDE : { ...MIES, lid: 0.6 }, 0, kopf)}
        />
      ))}
    </Kirchplatz>
  </Blick>
);
const SoGut = () => (
  <Blick x={960} y={520} hoehe={900}>
    <Saal>
      <R.Spiegel x={1060} y={800} b={620} h={640} fuss={220}>
        <Element name="ungeheuer" zeit="nacht" x={-120} y={20} mass={1.35} />
        <Duschhaube x={-22} y={-436} mass={0.93} dreh={-6} />
      </R.Spiegel>
      <P
        n="sickelzahn"
        blick="rechts"
        x={450}
        y={1260}
        basis={1080}
        pose={seite({ oberarm_fern: 24, unterarm_fern: 112 }, { ...STAUNEN, winkel: 0.6 })}
      />
    </Saal>
  </Blick>
);

/* ---------- 8. Der letzte Stecker ---------- */

const Navi = () => (
  <Gross
    n="schlagzeuger"
    gross={1200}
    mitte={1100}
    y={520}
    hoehe={600}
    pose={tut(GESTE.zeigen('links'), { braue: 0.6, auf: 0.35, breit: 0.3 })}
  />
);
const Immerhin = () => (
  <Gross
    n="gitarrist"
    x={620}
    hoehe={340}
    pose={tut({}, { ...TROCKEN, lid: 0.4, auf: 0.2 }, 0.9, -4)}
  />
);

const Reicht = () => (
  <Gross n="saengerin" hoehe={170} pose={tut({}, { zorn: 0.9, braue: -0.4, lid: 0.25 }, 0.7)} />
);
const Letzter = () => (
  <Handgriff n="saengerin" x={1028} y={1230} mitte={1230} leiste={{ hoch: { 9: 40 } }} />
);
const Schwarz = () => <Nacht />;
const Finster = () => (
  <Nacht>
    <Auge n="saengerin" x={420} y={520} blick={[0.8, 0]} />
    <Auge n="gitarrist" x={640} y={330} blick={[0.8, 0.5]} />
    <Auge n="oma" x={980} y={470} lid={0.35} blick={[0, 0.9]} />
    <Auge n="bassistin" x={1230} y={600} blick={[-0.8, -0.3]} />
    <Auge n="sickelzahn" x={1560} y={420} blick={[-0.9, 0]} mass={1.1} />
  </Nacht>
);

/* ---------- 9. Konzert im Dunkeln ---------- */

const Konzert = () => (
  <Nacht>
    <Auge n="saengerin" x={760} y={470} froh mass={1.15} />
    <Auge n="gitarrist" x={420} y={350} lid={0.4} blick={[0.2, 0.9]} />
    <Auge n="bassistin" x={1130} y={530} froh />
    <Auge n="schlagzeuger" x={1430} y={400} blick={[-0.6, 0]} />
    <Noten x={600} y={250} mass={1.1} />
    <Noten x={1290} y={260} mass={0.9} farbe="#8300E9" />
    <R.Laempchen x={210} y={640} mass={1.3} />
  </Nacht>
);
const NichtDa = () => (
  <Nacht>
    <Auge n="sickelzahn" x={1240} y={520} mass={3} blick={[-0.6, -0.5]} />
    <Auge n="saengerin" x={430} y={560} mass={2} blick={[0.9, 0]} lid={0.3} />
  </Nacht>
);
const Montag = () => (
  <Nacht>
    <Auge n="oma" x={1180} y={540} mass={3} lid={0.4} blick={[-0.3, 0.8]} />
    <Auge n="gitarrist" x={420} y={400} mass={1.8} blick={[0.7, 0.4]} />
  </Nacht>
);
/* Das ganze Dorf im Dunkeln, vorn größer */
const VOLK = Array.from({ length: 8 }, (_, reihe) => {
  const abstand = 98 + reihe * 13;
  return Array.from({ length: Math.ceil(1920 / abstand) + 1 }, (_, i) => {
    const z = (was) => random(`volk-${reihe}-${i}-${was}`) - 0.5;
    return {
      x: (i + (reihe % 2) / 2) * abstand + z('x') * abstand * 0.34,
      y: 585 + reihe * 65 + z('y') * 28,
      mass: 0.38 + reihe * 0.065 + z('mass') * 0.08,
      farbe: ['#8f7a2c', '#3f8f3a', '#2f9d9d', '#8300E9', '#7a4d28'][
        Math.floor((z('farbe') + 0.5) * 5)
      ],
    };
  });
}).flat();
const Bam = () => (
  <Nacht>
    <R.Ruf text="Bam!" x={960} y={440} groesse={360} dreh={-3} />
    {VOLK.map((a) => (
      <R.Augenpaar key={`${a.x}-${a.y}`} {...a} blick={[(960 - a.x) / 960, -1]} />
    ))}
  </Nacht>
);
const Schluss = () => <Terminbild ab={-6} />;

/* ---------- Die Muffs hinter der Steckdose ---------- */

const Klein = (ort) => <Muff x={1180} y={890} mass={0.95} {...ort} />;
const Breit = (ort) => <Muff figur="breider-muff" x={700} y={900} mass={0.95} {...ort} />;
const Gebrumm = () => (
  <Dahinter>
    <Breit bild="ratlos_halb_rechts" />
    <Klein bild="meckert_halb_links" x={1270} />
  </Dahinter>
);
const Hoerst = () => (
  <Blick x={1250} y={700} hoehe={520}>
    <Dahinter ohne={2}>
      <Breit bild="stimmt_zu_halb_rechts" x={820} />
      <Klein bild="selbstzufrieden_halb_links" x={1330} />
    </Dahinter>
  </Blick>
);
const Nudeltag = () => (
  <Blick x={760} y={690} hoehe={500}>
    <Dahinter ohne={5}>
      <Klein bild="selbstzufrieden_seite_links" x={1360} />
      <Breit bild="ratlos_vorn" x={730} />
    </Dahinter>
  </Blick>
);
const Verheddert = () => (
  <Blick x={960} y={700} hoehe={700}>
    <Dahinter wirr>
      <Breit bild="ertappt_vorn" x={680} dreh={-7} />
      <Klein bild="meckert_vorn" x={1290} y={860} dreh={12} />
    </Dahinter>
  </Blick>
);
/* Im Dunkeln erkennt man sie an den Augen: eng und schmal der kleine, weit und müde der breide */
const KleinAuge = (ort) => <R.Augenpaar farbe="#a3303a" weit={44} lid={0.32} {...ort} />;
const BreitAuge = (ort) => <R.Augenpaar farbe="#8f8a4e" weit={92} lid={0.5} {...ort} />;
const Geschafft = () => (
  <Nacht>
    <BreitAuge x={620} y={600} mass={2.6} blick={[0.7, 0]} />
    <KleinAuge x={1370} y={690} mass={2.3} blick={[-0.8, -0.2]} />
  </Nacht>
);
const Kommen = () => (
  <Nacht>
    {VOLK.map((a, i) => (
      <R.Augenpaar
        key={`${a.x}-${a.y}`}
        {...a}
        y={(a.y - 585) * 1.6 + 130}
        blick={[i % 2 ? 0.8 : 0.5, 0.2]}
      />
    ))}
    <R.Laempchen x={1730} y={960} mass={1.6} />
  </Nacht>
);
const Toben = () => (
  <Nacht>
    <KleinAuge x={1180} y={500} mass={4.4} lid={0.42} zorn={1} blick={[-0.7, 0]} />
    <BreitAuge x={330} y={760} mass={2} blick={[0.9, -0.4]} />
    <Noten x={620} y={250} mass={1.7} />
  </Nacht>
);
const Ruhe = () => (
  <Nacht>
    <KleinAuge x={1060} y={600} mass={3} froh />
    <BreitAuge x={520} y={560} mass={2.4} lid={0.8} />
  </Nacht>
);
const Verpufft = () => (
  <Nacht>
    <R.Ruf text="Bam!" x={960} y={400} groesse={330} dreh={-3} />
    <Zerstieben
      x={560}
      y={960}
      mass={1.15}
      alter={0.46}
      richtung={[-420, -80]}
      farben={FLUSEN_BREIT}
    />
    <Zerstieben x={1390} y={940} mass={0.85} alter={0.46} richtung={[460, -120]} />
  </Nacht>
);
const BamDa = () => (
  <Nacht>
    <Auge n="oma" x={960} y={520} mass={4.6} lid={0.35} blick={[0, 0.9]} />
  </Nacht>
);

/* ---------- Reihenfolge ---------- */

/** Je Bild: Einstellung, Zeichnung, was geschieht, wer was sagt. Omas Sätze stehen noch auf Hochdeutsch. */
export const SZENEN = [
  {
    titel: '1. Genau alles',
    bilder: [
      [
        'Detail',
        Alles,
        'Zwölf Plätze, alle belegt, nichts beschriftet. Ein dreizehnter Stecker sucht seinen Platz.',
      ],
      [
        'Totale',
        Saalbild,
        'Bürgerhaus Steiningen, abends. Die Oma leitet die Steckdose der Welt.',
        [
          ['Gitarrist', 'Wir brauchen einen Platz. Nur für den Verstärker.'],
          ['Oma', 'Alles voll.'],
        ],
      ],
      [
        'Nah',
        WasHaengt,
        'Der Gitarrist beugt sich darüber.',
        [
          ['Gitarrist', 'Was hängt da alles dran?'],
          ['Oma', 'Alles.'],
        ],
      ],
      ['Detail', Brett, 'Das Protokoll der Oma.', [['Gitarrist', 'Und was genau?']]],
      ['Groß', OmasAugen, 'Sie sieht kaum über das Brett.', [['Oma', 'Genau alles.']]],
      [
        'Halbtotale',
        Gebrumm,
        'Unter dem Tisch, hinter der Steckdose: Zwischen den Kabeln wohnen die Muffs. Sie wollen ihre Ruhe.',
        [
          ['De biese Muff', 'Dieses Gebrumm.'],
          ['De breide Muff', 'Welches?'],
          ['De biese Muff', 'Alles.'],
        ],
      ],
    ],
  },
  {
    titel: '2. Der Spiegel',
    bilder: [
      [
        'Groß, im Spiegel',
        Lampen,
        '400 Lampen und ein halbes Gesicht.',
        [['Sickelzahn', 'Links bin ich fertig.']],
      ],
      [
        'Halbnah, von hinten',
        Links,
        'Der Spiegel belegt einen Platz. Sickelzahn will noch einen zweiten.',
        [['Sickelzahn', 'Rechts bin ich noch gar nicht angekommen.']],
      ],
      [
        'Nah',
        Raus,
        'Die Sängerin will genau diesen Platz.',
        [['Sängerin', 'Zieh den Spiegel raus.']],
      ],
      [
        'Halbnah',
        Lebenswichtig,
        'Er bleibt davor stehen.',
        [
          ['Sickelzahn', 'Der ist lebenswichtig.'],
          ['Sängerin', 'Für wen?'],
          ['Sickelzahn', 'Für alle, die mich ansehen.'],
        ],
      ],
    ],
  },
  {
    titel: '3. Bim',
    bilder: [
      [
        'Detail',
        Zieht,
        'Nichts ist beschriftet, also zieht sie auf Verdacht. Erster Stecker.',
        [
          ['Sängerin', 'Welcher ist deiner?'],
          ['Sickelzahn', 'Der schönste.'],
        ],
      ],
      ['Im Turm', Bim, 'St. Mauritius: Die Glocke bleibt mitten im Schlag stehen. Stille.'],
      ['Totale', Lauschen, 'Das ganze Dorf wartet auf das Bam.'],
      ['Groß', BamFehlt, 'Protokoll.', [['Oma', 'Bam fehlt.']]],
      [
        'Nah',
        Hoerst,
        'Hinter der Steckdose hängt ein Kabel weniger.',
        [
          ['De biese Muff', 'Hörst du das?'],
          ['De breide Muff', 'Nee.'],
          ['De biese Muff', 'Schön, ne?'],
        ],
      ],
      [
        'Detail',
        War,
        'Sofort steckt Sickelzahn seine nächste Lampenkette hinein.',
        [
          ['Sängerin', 'Da ist ein Platz frei!'],
          ['Sickelzahn', 'War.'],
        ],
      ],
    ],
  },
  {
    titel: '4. Das Maar',
    bilder: [
      ['Detail', Gurgelt, 'Zweiter Stecker. Es gurgelt.'],
      ['Totale', Leergelaufen, 'Das Maar ist leer, das Ungeheuer nicht angezogen.'],
      [
        'Groß',
        Frech,
        'Es war gerade beim Baden.',
        [['Ungeheuer', 'Kann man hier nicht mal anklopfen?']],
      ],
      [
        'Halbnah',
        AmGrund,
        'Am Grund liegt noch etwas. Omas Stimme kommt aus dem Bürgerhaus.',
        [['Oma', 'Den suchen die in Mehren seit vierundachtzig.']],
      ],
    ],
  },
  {
    titel: '5. Sie zieht, er steckt',
    bilder: [
      ['Detail', ZiehtAuch, 'Auch diesen Platz nimmt sich Sickelzahn.'],
      [
        'Halbtotale',
        Wettziehen,
        'Es wird ein Wettbewerb. Sie zieht, er steckt Lampen nach.',
        [['Sickelzahn', 'Einer für links. Einer für rechts. Einer für oben.']],
      ],
      ['Totale', ParisAus, 'Paris geht aus.'],
      ['Groß', Wichtig, 'Kurzes Innehalten.', [['Gitarrist', 'War das wichtig?']]],
      ['Nah', WarIchDrauf, 'Gegenschuss.', [['Sickelzahn', 'War ich drauf?']]],
      [
        'Detail',
        KeinNetz,
        'Noch ein Stecker. Der Gitarrist schaut aufs Handy.',
        [['Oma', 'Das war das Handynetz.']],
      ],
      ['Halbnah', MerktMan, 'Gegenschuss.', [['Gitarrist', 'Merkt man gar nicht.']]],
      [
        'Detail',
        Dienstag,
        'Nächster Stecker. Im Kalender fehlt ein Tag.',
        [['Oma', 'Das war der Dienstag.']],
      ],
      [
        'Nah',
        Geburtstag,
        'Der Kuchen war schon fertig.',
        [['Bassistin', 'Ich hab Dienstag Geburtstag.']],
      ],
      [
        'Groß',
        JetztNicht,
        'Gegenschuss.',
        [
          ['Oma', 'Jetzt nicht mehr.'],
          ['Bassistin', 'Auch gut. Dann werd ich nicht älter.'],
        ],
      ],
      [
        'Halbtotale',
        Tonnen,
        'Ohne Worte: Alle Restmülltonnen des Dorfs stehen an der Straße und warten auf den Dienstag.',
      ],
      [
        'Nah',
        Nudeltag,
        'Hinter der Steckdose wird es leer.',
        [
          ['De breide Muff', 'War Dienstag net Nudeltag?'],
          ['De biese Muff', 'Weg damit, du Sabberkissen.'],
        ],
      ],
    ],
  },
  {
    titel: '6. Ruhe',
    bilder: [
      [
        'Groß',
        Redet,
        'Der Schlagzeuger redet.',
        [['Schlagzeuger', 'Leute, ich glaub, das ist mei…']],
      ],
      ['Detail', Gezogen, 'Ein Stecker auf dem Boden.'],
      ['Halbtotale', Aus, 'Der Schlagzeuger ist aus.', [['Gitarrist', 'Schnell, wieder rein!']]],
      ['Groß', Gleich, 'Sie genießt es.', [['Bassistin', 'Gleich.']]],
    ],
  },
  {
    titel: '7. Alles zurück, nur falsch',
    bilder: [
      ['Detail', Salat, 'Sie stecken alles wieder ein.'],
      ['Nah', Welcher, 'Hinter den Kabeln.', [['Gitarrist', 'Welcher war welcher?']]],
      ['Halbtotale', TurmLaeutet, 'In Paris läutet der Eiffelturm.'],
      ['Detail', Hupen, 'Auf St. Mauritius sitzt jetzt etwas anderes.'],
      ['Totale', KircheHupt, 'Die Kirche hupt wie der Pariser Feierabendverkehr.'],
      ['Ganz groß', KeinBam, 'Protokoll.', [['Oma', 'Kein Bam.']]],
      [
        'Halbnah',
        Verheddert,
        'Dahinter brummt es wieder, lauter als vorher. Die Muffs hängen fest.',
        [
          ['De biese Muff', 'Wer hat das wieder angemacht?'],
          ['De breide Muff', 'Ich bin gefesselt.'],
          ['De biese Muff', 'Das ist ein Kabel, du Sockenständer!'],
        ],
      ],
      ['Halbnah', Navi, 'Der Schlagzeuger ist wieder an.', [['Schlagzeuger', 'Bitte wenden.']]],
      ['Groß', Immerhin, 'Gegenschuss.', [['Gitarrist', 'Immerhin redet er wieder.']]],
      [
        'Im Spiegel',
        SoGut,
        'Sickelzahn ist ergriffen.',
        [['Sickelzahn', 'So gut sah ich noch nie aus.']],
      ],
    ],
  },
  {
    titel: '8. Der Rest',
    bilder: [
      [
        'Ganz groß',
        Reicht,
        'Der Sängerin reicht es.',
        [['Sängerin', 'Schluss. Der Spiegel geht jetzt aus.']],
      ],
      ['Detail', Letzter, 'Sie zieht Sickelzahns Stecker. Glaubt sie.'],
      [
        'Schwarz',
        Schwarz,
        'Alles weg. Die Stimmen kommen aus dem Dunkeln, danach eine Sekunde Stille.',
        [
          ['Sickelzahn', 'Das war nicht meiner.'],
          ['Oma', 'Der Rest.'],
        ],
      ],
      ['Finsternis', Finster, 'Erst jetzt gehen die Augen auf.'],

      [
        'Nah',
        Geschafft,
        'Hinter der Steckdose: zwei Paar Augen, hochzufrieden.',
        [
          ['De biese Muff', 'Geschafft. Alles weg.'],
          ['De breide Muff', 'Auch die Nudeln?'],
        ],
      ],
    ],
  },
  {
    titel: '9. Konzert im Dunkeln',
    bilder: [
      [
        'Totale',
        Konzert,
        'Der Verstärker brummt, sein Lämpchen leuchtet. Die Band spielt.',
        [
          ['Gitarrist', 'Jetzt ist ein Platz frei.'],
          ['Sängerin', 'Dann spielen wir.'],
        ],
      ],
      [
        'Totale',
        Kommen,
        'Das ganze Dorf kommt dazu, dicht an dicht. Sonst läuft ja nirgends mehr was.',
      ],
      [
        'Groß',
        Toben,
        'Die Muffs toben. Im Dunkeln sieht es keiner.',
        [
          ['De biese Muff', 'Die spielen einfach weiter!'],
          ['De breide Muff', 'Mach doch die Augen zu.'],
        ],
      ],
      [
        'Nah',
        NichtDa,
        'Mitten im Lied.',
        [
          ['Sickelzahn', 'Sieht man mich noch?'],
          ['Sängerin', 'Nein.'],
          ['Sickelzahn', 'Dann bin ich ja gar nicht da.'],
        ],
      ],
      [
        'Nah',
        Montag,
        'Das Lied ist aus.',
        [
          ['Gitarrist', 'Und der Mond?'],
          ['Oma', 'Kommt Montag wieder.'],
        ],
      ],
      ['Nah', Ruhe, 'Lange Stille.', [['De biese Muff', 'Na endlich. Ruhe.']]],
      [
        'Totale',
        Bam,
        'Da kommt, sehr laut, das Bam. Das ganze Dorf hat darauf gewartet.',
        [['Dorf', 'Ah.']],
      ],
      ['Nah', Verpufft, 'Es pustet die Muffs auseinander. Übrig bleiben zwei Staubwolken.'],
      ['Ganz groß', BamDa, 'Protokoll.', [['Oma', 'Bam ist da.']]],
      ['Totale', Schluss, 'Schlussbild aller Clips: Logo, Datum und Ort des Festivals.'],
    ],
  },
];
export const BILDER = SZENEN.flatMap(({ bilder }) => bilder.map(([, Bild]) => Bild));
