import { Autoproll } from '../Autoproll.jsx';
import { Element } from '../Element.jsx';
import { EINHEITEN } from '../Figur.jsx';
import { Muff } from '../Muff.jsx';
import { Termin } from '../Termin.jsx';
import { Umgebung } from '../Umgebung.jsx';
import { Flaeche, Ort } from '../danke-fuers-holz/helfer.jsx';
import { Grasrand, Wiesenblick } from '../klo-vier/kulissen.jsx';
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
import { Fahrtwind, Laut, Sabberspur } from '../musikwettbewerb/requisiten.jsx';
import { Handtuch, Innenraum, Kofferraum, Maar, Stadt, Strasse, StrasseTief } from './kulissen.jsx';
import * as R from './requisiten.jsx';
import { L } from './strich.js';
import { Fahrerplatz } from './ausstattung.jsx';
import { Fahrwesen } from './fahrwesen.jsx';
import { Luftcroissant, Riesentaube } from './unsinn.jsx';

const TAG = 'steiningen_tag';
const P = ({ basis = 420, ...mehr }) => <F licht={TAG} basis={basis} {...mehr} />;
const Klein = ({ bild, tag = true, ...ort }) => (
  <Muff bild={`${tag ? 'tag/' : ''}${bild}`} {...ort} />
);
const Breit = ({ bild, tag = true, ...ort }) => (
  <Muff figur="breider-muff" bild={`${tag ? 'tag/' : ''}${bild}`} {...ort} />
);
const seite = (werte, gesicht = {}) => ({ ...werte, gesicht });
const FUNKT = {
  oberarm_rechts: 16,
  kurz_oberarm_rechts: 0.86,
  unterarm_rechts: -146,
  hand_form_rechts: 'faust',
};
const BRETT = (mass) => ({
  hand: 'hand_links',
  inhalt: <Klemmbrett mass={mass} y={26 * mass} dreh={8} />,
});
const HAELT_BRETT = { oberarm_links: 24, unterarm_links: -72, hand_form_links: 'faust' };

/* ---------- 1. Einmal Eifel ---------- */

const Abreise = () => (
  <Stadt>
    <R.BusSeite ziel="Paris" x={560} y={1010} mass={0.92} offen>
      <P n="buerger-6" x={860} y={-172} basis={400} pose={{ gesicht: STAUNEN }} />
      <P n="buerger-1" x={1060} y={-172} basis={400} pose={{ gesicht: STAUNEN }} />
    </R.BusSeite>
    <R.Schild ort="Paris" x={420} y={900} mass={0.95} dreh={9} brille />
    <R.Koffer x={320} y={906} mass={1.05} />
    <P n="crew-1" blick="rechts" x={150} y={900} basis={400} pose={seite({ kopf: -4 }, STAUNEN)} />
  </Stadt>
);
const Einstieg = () => (
  <Blick x={690} y={650} hoehe={560}>
    <Stadt>
      <R.BusSeite ziel="Paris" x={620} y={1010} mass={1.05} offen rede hand="hoch" />
      <R.Schild ort="Paris" x={520} y={925} mass={1.1} dreh={7} brille />
      <R.Koffer x={396} y={930} mass={1.15} farbe="#a5472f" />
    </Stadt>
  </Blick>
);
const Leerstelle = () => (
  <Blick x={960} y={690} hoehe={620}>
    <Stadt blume={770}>
      <R.Loch x={960} y={872} mass={1.3} />
      <P
        n="buerger-3"
        blick="rechts"
        x={700}
        y={885}
        basis={450}
        pose={seite({ kopf: 12 }, { ...STAUNEN, blick_y: 0.8 })}
      />
      <P
        n="buerger-6"
        blick="links"
        x={1190}
        y={880}
        basis={450}
        pose={seite({ kopf: 12 }, STAUNEN)}
      />
      <P n="crew-2" blick="links" x={1350} y={890} basis={440} pose={seite({ kopf: 8 }, MIES)} />
      <R.Zettel zeilen={['Bin in', 'Steiningen.', 'Paris']} x={955} y={762} mass={0.92} dreh={-4} />
    </Stadt>
  </Blick>
);
const AmMaar = () => (
  <Maar>
    <Handtuch x={560} y={965} farbe="#8300E9" b={360} />
    <Handtuch x={1420} y={985} farbe="#2f7d6d" b={360} />
    <R.Schild ort="Tokio" x={330} y={930} mass={0.92} dreh={-7} brille />
    <R.Schild ort="Paris" x={700} y={952} mass={0.95} dreh={-68} brille />
    <R.Schild x={905} y={925} mass={1} dreh={3} brille />
    <R.Schild ort="New York" x={1110} y={925} mass={0.92} dreh={-4} brille />
    <R.Schild ort="Lagos" x={1300} y={990} mass={0.95} dreh={64} brille />
    <R.Koffer x={1190} y={975} mass={0.8} />
    <R.Koffer x={420} y={985} mass={0.8} farbe="#2c5f94" />
    <Element name="bierkrug" zeit="tag" x={820} y={990} mass={0.9} />
    <Element name="bierkrug" zeit="tag" x={1010} y={985} mass={0.9} />
  </Maar>
);

/* ---------- 2. Wo eine Haltestelle ist ---------- */

const Horizont = () => (
  <StrasseTief>
    <Flaeche>
      <Luftcroissant x={1290} y={130} mass={0.46} dreh={5} />
    </Flaeche>
    <R.BusVorn ziel="Oslo" x={962} y={545} mass={0.1} />
    <R.BusVorn ziel="Lima" x={925} y={585} mass={0.16} />
    <R.BusVorn ziel="Lagos" x={1015} y={640} mass={0.25} />
    <R.BusVorn ziel="New York" x={855} y={720} mass={0.38} />
    <R.BusVorn ziel="Tokio" x={1110} y={840} mass={0.56} />
    <R.BusVorn ziel="Paris" x={690} y={1040} mass={0.86} />
    <P
      n="buergermeister"
      x={1560}
      y={985}
      basis={560}
      pose={tut(GESTE.zeigen('rechts'), { ...NEUGIER, auf: 0.3 }, -0.8, -4)}
    />
    <P n="lehrer" blick="links" x={1760} y={1005} basis={560} pose={seite({ kopf: 2 }, NEUGIER)} />
  </StrasseTief>
);
const Einweisen = () => (
  <Blick x={960} y={610} hoehe={760}>
    <Strasse>
      <R.BusVorn ziel="Tokio" x={560} y={905} mass={0.8} licht />
      <R.BusVorn ziel="New York" x={1440} y={900} mass={0.8} blinkt="links" />
      <P
        n="feuerwehrfrau"
        x={990}
        y={945}
        basis={540}
        pose={tut(
          { ...GESTE.hoch('rechts'), ...GESTE.zeigen('links') },
          { ...NEUGIER, winkel: 0.3 },
          0.7,
          3,
        )}
      />
    </Strasse>
  </Blick>
);
const Durchsage = () => (
  <Blick x={990} y={560} hoehe={560}>
    <Wiesenblick>
      <R.BusVorn ziel="Lagos" x={620} y={840} mass={0.62} />
      <R.BusVorn ziel="Oslo" x={1370} y={850} mass={0.62} />
      <P
        n="oma"
        x={985}
        y={1010}
        basis={760}
        pose={tut({ ...HAELT_BRETT, ...FUNKT }, { braue: 0.5, winkel: 0.4, auf: 0.35 }, 0.5, 4)}
        haelt={[BRETT(0.95), { hand: 'hand_rechts', inhalt: <R.Funkgeraet mass={0.9} /> }]}
      />
    </Wiesenblick>
  </Blick>
);
const Crew = () => (
  <Blick x={940} y={690} hoehe={620}>
    <Strasse>
      <R.BusSeite ziel="Lima" x={330} y={930} mass={0.82} offen>
        <P n="buerger-4" x={870} y={-172} pose={{ gesicht: FREUDE }} />
        <P n="buerger-6" x={1050} y={-172} pose={{ gesicht: NEUGIER }} />
      </R.BusSeite>
      <P
        n="crew-3"
        blick="rechts"
        x={720}
        y={985}
        basis={530}
        pose={seite({ oberarm_fern: 50, unterarm_fern: 70 }, { ...FREUDE, auf: 0.4 })}
      />
      <P
        n="kind-1"
        blick="links"
        x={1000}
        y={990}
        basis={530}
        pose={seite({ kopf: -4 }, STAUNEN)}
      />
      <P n="crew-1" blick="links" x={1190} y={985} basis={530} pose={seite({}, NEUGIER)} />
    </Strasse>
  </Blick>
);

/* ---------- 3. Kein Schild, kein Halt ---------- */

const NACHT = 'steiningen_nacht';
const Gestalten = ['Tokio', 'Paris', null, 'New York', 'Lagos'];
const Plan = () => (
  <Blick x={900} y={740} hoehe={640}>
    <Wiesenblick zeit="nacht">
      {Gestalten.map((ort, i) => (
        <R.Schild
          key={i}
          ort={ort ?? undefined}
          zeit="nacht"
          x={960 + i * 135}
          y={760 + (i % 2) * 16}
          mass={0.62}
          dreh={[-6, 4, 0, 5, -3][i]}
          brille
        />
      ))}
      <Klein tag={false} bild="meckert_halb_rechts" x={560} y={990} mass={0.62} />
      <Breit tag={false} bild="ratlos_halb_links" x={1010} y={1010} mass={0.66} />
      <Grasrand zeit="nacht" y={1075} />
    </Wiesenblick>
  </Blick>
);
const Blankes = () => (
  <Blick x={960} y={760} hoehe={500}>
    <Wiesenblick zeit="nacht">
      <R.Schild ort="Paris" zeit="nacht" x={1500} y={905} mass={0.8} dreh={-84} brille />
      <Klein tag={false} bild="ertappt_halb_rechts" x={700} y={935} mass={0.8} />
      <Breit tag={false} bild="gelangweilt_halb_links" x={1220} y={950} mass={0.78} />
      <R.Schild zeit="nacht" x={1330} y={748} mass={0.7} dreh={-81} brille />
    </Wiesenblick>
  </Blick>
);
/** Limousine von hinten mit offenem Kofferraum; children sitzen darin (Maße der Zeichnung, Mitte 0) */
const Heck = ({ x, y, hoehe, licht = NACHT, children }) => (
  <>
    <Autoproll
      name="limousine"
      ansicht="ruecken"
      x={x}
      y={y}
      hoehe={hoehe}
      licht={licht}
      besetzung="leer"
    />
    <Ort x={x} y={y - (700 * hoehe) / EINHEITEN} mass={hoehe / EINHEITEN}>
      <Flaeche>
        <R.KofferraumHinten />
      </Flaeche>
      {children}
      <Flaeche>
        <R.KofferraumKante />
      </Flaeche>
    </Ort>
  </>
);
const Versteck = () => (
  <Blick x={930} y={690} hoehe={700}>
    <Strasse zeit="nacht">
      <Heck x={1130} y={960} hoehe={1120}>
        <R.Schild ort="Tokio" zeit="nacht" x={-150} y={500} mass={0.7} dreh={-24} brille />
        <R.Schild ort="New York" zeit="nacht" x={130} y={500} mass={0.72} dreh={20} brille />
        <R.Schild zeit="nacht" x={40} y={510} mass={0.75} dreh={4} brille />
        <Klein tag={false} bild="meckert_halb_links" x={-60} y={515} mass={0.5} />
      </Heck>
      <Sabberspur x1={60} x2={420} y={992} />
      <Breit tag={false} bild="ratlos_halb_rechts" x={560} y={1000} mass={0.62} />
    </Strasse>
  </Blick>
);

/* ---------- 4. Seit Dienstag ---------- */

const Band = () => (
  <Innenraum>
    <P
      n="schlagzeuger"
      blick="rechts"
      x={440}
      y={985}
      basis={680}
      pose={seite({ oberarm_fern: 20, unterarm_fern: 80 }, MIES)}
    />
    <P
      n="saengerin"
      blick="rechts"
      x={1180}
      y={1000}
      basis={680}
      pose={seite({ oberarm_fern: 40, unterarm_fern: 78, kopf: -3 }, { ...NEUGIER, auf: 0.35 })}
    />
    <P n="gitarrist" blick="rechts" x={820} y={985} basis={680} pose={seite({}, STAUNEN)} />
    <Flaeche>
      <Fahrwesen farbe={R.FELL.Paris} ansicht="rechts" rede x={1580} y={925} mass={1.4} />
    </Flaeche>
    <Fahrerplatz x={1580} />
  </Innenraum>
);
const Gewaechshaus = () => (
  <Innenraum>
    <R.Wahlzettel zeilen={['Fenster', 'auf!']} x={290} y={640} mass={1.15} dreh={-4} />
    <R.Wahlzettel
      zeilen={['Fenster', 'zu!']}
      x={1650}
      y={645}
      mass={1.15}
      dreh={4}
      farbe="#8300E9"
      schrift="#fff"
    />
    <P
      n="buerger-4"
      blick="rechts"
      x={520}
      y={985}
      basis={680}
      pose={seite(
        { oberarm_fern: 60, unterarm_fern: 40, hand_form_fern: 'zeigen' },
        { ...MIES, auf: 0.4 },
      )}
    />
    <P
      n="buerger-6"
      blick="links"
      x={1360}
      y={985}
      basis={680}
      pose={seite(
        { oberarm_fern: 60, unterarm_fern: 40, hand_form_fern: 'zeigen' },
        { ...MIES, auf: 0.4 },
      )}
    />
    <R.Tomaten x={760} y={1010} mass={1.35} />
    <R.Tomaten x={950} y={1040} mass={1.55} />
    <R.Tomaten x={1130} y={1010} mass={1.3} />
    <R.Tomaten x={90} y={1060} mass={1.3} />
    <R.Tomaten x={1840} y={1060} mass={1.3} />
  </Innenraum>
);

/* ---------- 5. Das Rennen ---------- */

const Verfolgung = () => (
  <Strasse>
    <R.BusSeite ziel="Tokio" x={1570} y={905} mass={0.56} />
    <R.BusSeite ziel="Paris" x={800} y={935} mass={0.64}>
      <P n="saengerin" blick="links" x={300} y={-100} pose={seite({}, STAUNEN)} />
      <P n="gitarrist" blick="links" x={500} y={-100} pose={seite({}, STAUNEN)} />
      <P n="buerger-4" blick="links" x={860} y={-172} />
      <P n="buerger-6" blick="links" x={1050} y={-172} />
    </R.BusSeite>
    <Flaeche>
      <Riesentaube x={1330} y={568} mass={0.62} />
    </Flaeche>
    <Fahrtwind x={770} y={930} mass={0.42} />
    <Autoproll name="limousine" x={390} y={962} hoehe={480} licht={TAG} />
  </Strasse>
);
const Vorne = () => (
  <Blick x={960} y={600} hoehe={620}>
    <StrasseTief>
      <R.BusVorn ziel="Tokio" x={520} y={760} mass={0.62} licht />
      <R.BusVorn ziel="Lagos" x={1410} y={765} mass={0.62} licht />
      <R.BusVorn ziel="Paris" x={960} y={820} mass={0.8} licht />
      <Autoproll
        name="limousine"
        ansicht="front"
        x={960}
        y={960}
        hoehe={1050}
        licht={TAG}
        strecke={300}
        stimmung="staunt"
      />
    </StrasseTief>
  </Blick>
);
const Blinken = () => (
  <StrasseTief>
    <R.BusVorn ziel="Oslo" x={960} y={560} mass={0.17} licht blinkt="rechts" />
    <R.BusVorn ziel="Lima" x={860} y={640} mass={0.3} licht blinkt="rechts" />
    <R.BusVorn ziel="Lagos" x={1090} y={700} mass={0.4} licht blinkt="rechts" />
    <R.BusVorn ziel="New York" x={620} y={850} mass={0.62} licht blinkt="rechts" />
    <R.BusVorn ziel="Tokio" x={1400} y={930} mass={0.78} licht blinkt="rechts" />
    <R.BusVorn ziel="Paris" x={920} y={1050} mass={0.95} licht blinkt="rechts" />
  </StrasseTief>
);
const ImKofferraum = ({ klein = 'meckert_halb_rechts', breit = 'ratlos_halb_links', spalt }) => (
  <Kofferraum spalt={spalt}>
    <R.Schild ort="Tokio" zeit="nacht" x={330} y={980} mass={1.5} dreh={-16} brille />
    <R.Schild ort="New York" zeit="nacht" x={1700} y={980} mass={1.45} dreh={12} brille />
    <R.Schild zeit="nacht" x={1010} y={920} mass={1.45} dreh={-5} brille />
    <Klein tag={false} bild={klein} x={660} y={1000} mass={1.15} />
    <Breit tag={false} bild={breit} x={1360} y={1020} mass={1.05} />
  </Kofferraum>
);
const NichtsSehen = () => <ImKofferraum />;
const DritteRunde = () => (
  <Strasse>
    <Flaeche>
      <Luftcroissant x={1120} y={120} mass={0.46} dreh={-4} />
    </Flaeche>
    <Autoproll name="limousine" x={300} y={880} hoehe={400} licht={TAG} />
    <R.BusSeite ziel="Paris" x={600} y={878} mass={0.6}>
      <P n="saengerin" x={290} y={-100} pose={{ gesicht: STAUNEN }} />
      <P n="bassistin" x={490} y={-100} pose={{ gesicht: STAUNEN }} />
    </R.BusSeite>
    <R.BusSeite ziel="Tokio" x={1340} y={876} mass={0.6} />
    <P
      n="oma"
      blick="rechts"
      x={760}
      y={1062}
      basis={520}
      pose={seite({ kopf: -4 }, { ...NEUGIER, winkel: 0.1 })}
    />
    <P
      n="buergermeister"
      blick="links"
      x={1090}
      y={1062}
      basis={520}
      pose={seite({ oberarm_fern: 50, unterarm_fern: 60 }, STAUNEN)}
    />
  </Strasse>
);

/* ---------- 6. Fünf vor acht ---------- */

const LeereBuehne = () => (
  <Umgebung name="buehne_tag">
    {[
      ['kind-2', 380, 1020],
      ['handwerkerin', 560, 1050],
      ['crew-2', 760, 1030],
      ['baecker', 950, 1055],
      ['kind-1', 1120, 1025],
      ['buerger-3', 1290, 1050],
      ['festivalfigur', 1490, 1040],
    ].map(([n, x, y], i) => (
      <F
        key={n}
        n={n}
        blick="hinten"
        licht="buehne_tag"
        x={x}
        y={y}
        basis={400}
        pose={[GESTE.arme_zu, GESTE.frei, GESTE.huefte('rechts')][i % 3]}
      />
    ))}
  </Umgebung>
);
const Vorbei = () => (
  <Innenraum buehne>
    <P
      n="bassistin"
      blick="rechts"
      x={560}
      y={1010}
      basis={700}
      pose={seite({ kopf: -2 }, { ...MIES, auf: 0.25 })}
    />
    <P
      n="saengerin"
      blick="links"
      x={1400}
      y={1010}
      basis={700}
      pose={seite({ kopf: 3 }, { ...STAUNEN, auf: 0.15 })}
    />
  </Innenraum>
);
const Schneller = () => <ImKofferraum klein="laut_a" breit="gaehnt_halb_links" spalt={26} />;
const Gesagt = () => (
  <Blick x={905} y={640} hoehe={420}>
    <Strasse>
      <Autoproll name="limousine" x={960} y={970} hoehe={1000} licht={TAG} />
    </Strasse>
  </Blick>
);

/* ---------- 7. Alle aussteigen ---------- */

const Halt = () => (
  <Strasse>
    <Flaeche>
      <Luftcroissant x={760} y={118} mass={0.46} dreh={4} />
    </Flaeche>
    <R.BusSeite ziel="Tokio" x={1330} y={890} mass={0.7} offen>
      <P n="buerger-1" x={860} y={-172} pose={{ gesicht: FREUDE }} />
    </R.BusSeite>
    <R.BusSeite ziel="Paris" x={560} y={920} mass={0.8} offen fahrer="vorn" rede hand="hoch">
      <P n="buerger-4" x={860} y={-172} pose={{ gesicht: FREUDE }} />
    </R.BusSeite>
    <Autoproll name="limousine" x={250} y={925} hoehe={440} licht={TAG} stimmung="staunt" />
    <P n="saengerin" blick="links" x={760} y={1020} basis={440} pose="gehen" />
    <P n="gitarrist" blick="links" x={930} y={1025} basis={440} pose="gehen" />
    <P n="buerger-6" x={1130} y={1020} basis={440} pose={tut(GESTE.gruss('rechts'), FREUDE)} />
    <R.Tomaten x={1230} y={1035} mass={0.62} />
    <P
      n="sparkassenleitung"
      x={1420}
      y={1015}
      basis={440}
      pose={tut(GESTE.spaehen, NEUGIER, 0.4)}
    />
    <P n="bassistin" blick="links" x={600} y={1030} basis={440} pose="gehen" />
  </Strasse>
);
const Aufgeklappt = () => (
  <Blick x={1010} y={640} hoehe={720}>
    <Strasse>
      <Heck x={820} y={985} hoehe={1200} licht={TAG}>
        <R.Schild ort="Tokio" x={-160} y={500} mass={0.7} dreh={-26} brille />
        <R.Schild ort="New York" x={170} y={500} mass={0.7} dreh={24} brille />
        <R.Schild x={-20} y={505} mass={0.72} dreh={-3} brille />
        <Breit bild="ratlos_halb_rechts" x={95} y={520} mass={0.42} />
        <Klein bild="ertappt_halb_rechts" x={-120} y={520} mass={0.46} />
      </Heck>
      <P
        n="oma"
        blick="links"
        x={1420}
        y={1010}
        basis={720}
        pose={seite(
          { oberarm_fern: 66, unterarm_fern: 30, hand_form_fern: 'zeigen', kopf: 4 },
          { braue: 0.2, lid: 0.25, winkel: 0.4, auf: 0.25 },
        )}
      />
    </Strasse>
  </Blick>
);
const Konzert = () => (
  <>
    <Umgebung name="buehne_nacht" bewegt band />
    {[
      ['Tokio', 300, 1050, -5],
      ['Paris', 520, 1070, 6],
      [null, 1010, 1060, -3],
      ['New York', 1420, 1065, 5],
      ['Lagos', 1640, 1050, -6],
    ].map(([ort, x, y, dreh]) => (
      <R.Schild key={x} ort={ort ?? undefined} x={x} y={y} mass={0.66} dreh={dreh} brille />
    ))}
    {[
      ['oma', 180, 1070, GESTE.jubel],
      ['kind-1', 410, 1075, GESTE.jubel],
      ['buerger-6', 660, 1070, GESTE.klatschen],
      ['buerger-2', 850, 1075, GESTE.hoch('links')],
      ['feuerwehrfrau', 1180, 1072, GESTE.hoch('rechts')],
      ['crew-3', 1310, 1075, GESTE.jubel],
      ['buergermeister', 1530, 1075, GESTE.klatschen],
      ['buerger-4', 1770, 1070, GESTE.jubel],
    ].map(([n, x, y, pose]) => (
      <F key={n} n={n} blick="hinten" licht="buehne_nacht" x={x} y={y} basis={330} pose={pose} />
    ))}
    <Ort mass={0.9}>
      <Termin zeilen={['27. bis 29.', 'August 2027']} ab={-6} />
    </Ort>
  </>
);

/* ---------- 8. Umsteigen ---------- */

const Plan2 = () => (
  <Wiesenblick>
    <R.Netzplan x={960} y={545} mass={1.22} dreh={-1} />
  </Wiesenblick>
);
const Umsteigen = () => (
  <Blick x={960} y={630} hoehe={760}>
    <Wiesenblick>
      <R.Netzplan x={980} y={560} mass={0.5} dreh={1} />
      <Flaeche>
        <path
          d="M670 740L666 990M1294 746L1300 992"
          stroke={L}
          strokeWidth={20}
          strokeLinecap="round"
        />
        <path
          d="M670 740L666 990M1294 746L1300 992"
          stroke="#7a5a38"
          strokeWidth={11}
          strokeLinecap="round"
        />
      </Flaeche>
      <P
        n="buerger-3"
        blick="rechts"
        x={510}
        y={1000}
        basis={580}
        pose={seite({ kopf: -2 }, { ...NEUGIER, auf: 0.3 })}
      />
      <R.Koffer x={375} y={1005} mass={1.2} farbe="#2c5f94" />
      <P
        n="oma"
        blick="links"
        x={1495}
        y={1000}
        basis={620}
        pose={seite(
          { oberarm_fern: 54, unterarm_fern: 30, hand_form_fern: 'zeigen' },
          { braue: 0.3, winkel: 0.6, auf: 0.3 },
        )}
      />
    </Wiesenblick>
  </Blick>
);

/* ---------- Reihenfolge ---------- */

const KM = 'Kleiner Muff';
const BM = 'De breide Muff';
const ER = 'Fahrer';
const SIE = 'Beifahrerin';
export const SZENEN = [
  {
    titel: '1. Einmal Eifel',
    bilder: [
      [
        'Totale',
        Abreise,
        'Paris am Morgen. Eine Haltestelle steht mit Koffer an der Bordsteinkante. Der Bus hält, wie immer. Am Steuer sitzt ein Fabelwesen, wie immer.',
      ],
      [
        'Halbnah',
        Einstieg,
        'Sie steigt ein.',
        [['Busfahrer', 'Moment. Sie sind doch die Haltestelle.']],
      ],
      [
        'Halbnah',
        Leerstelle,
        'Zurück bleibt ein Loch im Gehweg. Den Kraken in der Fassade beachtet niemand.',
        [['Crew', 'Haltestelle hat uns einfach geghostet.']],
      ],
      [
        'Totale',
        AmMaar,
        'Am Maar bei Steiningen: Paris, Tokio, New York und Lagos machen Urlaub. Eingeladen hat die Steininger Haltestelle.',
      ],
    ],
  },
  {
    titel: '2. Wo eine Haltestelle ist',
    bilder: [
      [
        'Totale, Tiefe',
        Horizont,
        'Über den Hügel kommen alle Busse der Welt.',
        [
          [
            'Bürgermeister',
            'Ein Bus hält nur, wo eine Haltestelle steht. Da beißt die Maus keinen Faden ab.',
          ],
        ],
      ],
      [
        'Halbtotale',
        Einweisen,
        'Niemand staunt, alle können das. Die Feuerwehrfrau winkt Tokio nach links und New York nach rechts.',
      ],
      [
        'Halbnah',
        Durchsage,
        'Die Oma macht die Durchsagen. Alle Welt versteht sie.',
        [['Oma', 'Oslo auf die Zwei. Lagos dreht noch eine Runde.']],
      ],
      [
        'Halbnah',
        Crew,
        'Die Crew bewertet die Lage.',
        [
          ['Crew', 'Steiningen ist lowkey der Hauptbahnhof vom Planeten.'],
          ['Kind', 'Wir haben gar keinen Bahnhof.'],
          ['Crew', 'Deshalb ja lowkey.'],
        ],
      ],
    ],
  },
  {
    titel: '3. Kein Schild, kein Halt',
    bilder: [
      [
        'Nacht, Bodenhöhe',
        Plan,
        'Montagnacht. Die Muffs liegen im Gras. Ihnen ist das alles zu viel Besuch.',
        [
          [KM, 'Kein Schild, kein Halt.'],
          [BM, 'Un wenn doch einer hält?'],
          [KM, 'Woran denn?'],
        ],
      ],
      [
        'Nah',
        Blankes,
        'Sie schleppen die Urlauberinnen weg.',
        [
          [BM, 'An uns.'],
          [KM, 'Blödsinn.'],
        ],
      ],
      [
        'Von hinten',
        Versteck,
        'Der Kofferraum der Limousine steht offen.',
        [
          [KM, 'Hier findet uns keiner.'],
          [BM, 'Ich find uns auch nich.'],
        ],
      ],
    ],
  },
  {
    titel: '4. Das Rennen',
    bilder: [
      [
        'Von der Seite',
        Verfolgung,
        'Dienstag früh. Die Autoprolls fahren ahnungslos los. Die Schilder fahren mit, also fahren alle Busse hinterher.',
      ],
      [
        'Von vorn',
        Vorne,
        'Blick in den Rückspiegel.',
        [
          [SIE, 'Digga, der hängt an uns.'],
          [ER, 'Welcher?'],
          [SIE, 'Alle.'],
        ],
      ],
      [
        'Gegenschuss',
        Blinken,
        'Der Fahrer blinkt. Alle Busse der Welt blinken auch.',
        [
          [ER, 'Die wollen ein Rennen.'],
          [SIE, 'Dann kriegen die ein Rennen.'],
          [ER, 'Ich schwöre.'],
        ],
      ],
      [
        'Im Kofferraum',
        NichtsSehen,
        'Es rumpelt.',
        [
          [KM, 'Ich seh das Problem nich.'],
          [BM, 'Ich seh gar nix.'],
          [KM, 'Eben.'],
        ],
      ],
    ],
  },
  {
    titel: '5. Freitag',
    bilder: [
      [
        'Halbtotale',
        DritteRunde,
        'Keiner gibt nach. Die Kolonne kreist seit drei Tagen.',
        [
          ['Bürgermeister', 'War das Paris?'],
          ['Oma', 'Das war Paris. Runde vierhundertzwölf.'],
          ['Bürgermeister', 'Junge, Junge, Junge.'],
        ],
      ],
      [
        'Im Bus',
        Band,
        'Die Band wollte am Dienstag nur zur Probe. Ohne Haltestelle darf der Bus nicht halten.',
        [
          ['Sängerin', 'Wir spielen heute um acht. Da vorne, auf der Bühne.'],
          ['Busfahrer', 'Steht da ein Schild?'],
          ['Sängerin', 'Ein sehr großes.'],
          ['Busfahrer', 'Mit H?'],
        ],
      ],
      [
        'Im Bus',
        Gewaechshaus,
        'Weiter hinten hat sich eine Gesellschaft gebildet: Tomaten im Gang, zwei Parteien, Stichwahl.',
        [
          ['Partei eins', 'Fenster auf!'],
          ['Partei zwei', 'Fenster zu!'],
        ],
      ],
    ],
  },
  {
    titel: '6. Fünf vor acht',
    bilder: [
      [
        'Von hinten',
        LeereBuehne,
        'Das Festival ist bereit, die Bühne ist leer.',
        [['Crew', 'Der Vibe ist da, aber die Band ist offline.']],
      ],
      [
        'Im Bus',
        Vorbei,
        'Draußen zieht die Bühne vorbei, mit einem sehr großen Schild. Ohne H.',
        [
          ['Bassistin', 'Das war unsere Bühne.'],
          ['Sängerin', 'Die war schön.'],
        ],
      ],
      [
        'Im Kofferraum',
        Schneller,
        'Dem kleinen Muff geht es nicht weit genug weg.',
        [[KM, 'Schneller!']],
      ],
      [
        'Nah, Stille',
        Gesagt,
        'Musik weg. Der Fahrer nimmt den Fuß vom Gas.',
        [
          [ER, 'Hast du was gesagt?'],
          [SIE, 'Nee, du?'],
          [ER, 'Bruder, das Auto spricht.'],
        ],
      ],
    ],
  },
  {
    titel: '7. Alle aussteigen',
    bilder: [
      [
        'Totale',
        Halt,
        'Er hält an, genau vor dem Festival. Alle Busse halten, alle Türen gehen auf.',
        [['Busfahrer', 'Steiningen. Bitte alle aussteigen.']],
      ],
      [
        'Halbnah',
        Aufgeklappt,
        'Die Oma öffnet den Kofferraum.',
        [
          [BM, 'Ich hab gesagt: an uns.'],
          ['Oma', 'Jeff dich.'],
        ],
      ],
      ['Totale', Konzert, 'Acht Uhr. Die Band spielt, die Haltestellen tanzen mit. Der Termin.'],
    ],
  },
  {
    titel: '8. Umsteigen',
    bilder: [
      [
        'Nah',
        Plan2,
        'Am nächsten Morgen hängt ein Netzplan. Alle Linien der Welt führen durch einen Punkt.',
      ],
      [
        'Halbtotale',
        Umsteigen,
        'Eine Besucherin mit Koffer.',
        [
          ['Besucherin', 'Von Paris nach New York?'],
          ['Oma', 'Da müssen Sie in Steiningen umsteigen.'],
        ],
      ],
    ],
  },
];
export const BILDER = SZENEN.flatMap(({ bilder }) => bilder.map(([, Bild]) => Bild));
