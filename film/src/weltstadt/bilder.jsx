import { random } from 'remotion';
import { gesichtBei, kopfBeimSprechen } from '../../../shared/brand/figuren/rigs/mimik.js';
import { gehen, poseFuer } from '../../../shared/brand/figuren/rigs/steuerung.js';
import { poseFuerFrontal } from '../../../shared/brand/figuren/rigs/steuerung-frontal.js';
import { Autoproll } from '../Autoproll.jsx';
import { Element } from '../Element.jsx';
import { EINHEITEN } from '../Figur.jsx';
import { Kamera } from '../Kamera.jsx';
import { FLUSEN_BREIT, Muff, Zerstieben } from '../Muff.jsx';
import { huschen, kriechen } from '../muffgang.js';
import { Menge } from '../Menge.jsx';
import { Terminbild } from '../Terminbild.jsx';
import { Umgebung } from '../Umgebung.jsx';
import { Fundstueck } from '../fundstuecke.jsx';
import { Flaeche, Ort, klemme, stufe } from '../danke-fuers-holz/helfer.jsx';
import { Grasrand, Wiesenblick } from '../klo-vier/kulissen.jsx';
import { Klemmbrett } from '../klo-vier/requisiten.jsx';
import { F, FREUDE, GESTE, MIES, NEUGIER, STAUNEN, tut } from '../musikwettbewerb/bilder.jsx';
import { Fahrtwind, Sabberspur } from '../musikwettbewerb/requisiten.jsx';
import {
  Handtuch,
  Innenraum,
  Kofferraum,
  Maar,
  Schwebt,
  Stadt,
  Strasse,
  StrasseTief,
} from './kulissen.jsx';
import { Kreis, Rundentafel } from './kreis.jsx';
import { useLage } from './lage.jsx';
import * as R from './requisiten.jsx';
import { L } from './strich.js';
import { Fahrerplatz } from './ausstattung.jsx';
import { bandshirt } from './bandshirt.js';
import { Fahrwesen } from './fahrwesen.jsx';
import { Riesentaube } from './unsinn.jsx';

const TAG = 'steiningen_tag';
const NACHT = 'steiningen_nacht';
const KM = 'De biese Muff';
const BM = 'De breide Muff';
const ER = 'Fahrer';
const SIE = 'Beifahrerin';
const phase = (n) => random(`phase-${n}`) * 6;

/** Im Film lebt jede Figur: Lidschläge, Blicke, kleine Kopfbewegung, Mund zur Stimme von wer. */
const lebt = ({ film, t, spur }, n, blick, pose, wer) => {
  if (!film) return pose;
  const seitlich = blick === 'links' || blick === 'rechts';
  const haltung =
    pose === 'gehen'
      ? gehen(t / 1.25 + phase(n))
      : typeof pose === 'string'
        ? (seitlich ? poseFuer : poseFuerFrontal)(n, pose)
        : (pose ?? {});
  const laute = wer ? spur(wer) : [];
  const kopf =
    (haltung.kopf ?? 0) + 1.1 * Math.sin(t * 1.3 + phase(n)) + kopfBeimSprechen(n, t, laute);
  if (blick === 'hinten') return { ...haltung, kopf };
  const grund = { ...haltung.gesicht, ...(wer && { auf: 0 }) };
  return {
    ...haltung,
    kopf,
    gesicht: gesichtBei(n, t + phase(n), { grund, spur: verschoben(laute, phase(n)) }),
  };
};
const verschoben = (laute, um) => laute.map((l) => ({ ...l, von: l.von + um, bis: l.bis + um }));
const P = ({ n, basis = 420, blick = 'vorn', licht = TAG, pose, wer, ...mehr }) => (
  <F {...{ n, basis, blick, licht }} pose={lebt(useLage(), n, blick, pose, wer)} {...mehr} />
);

/** Muff im Film: atmet, öffnet zum Sprechen den Mund und schließt ihn sonst */
const MitMuff = ({ figur, wer, bild, tag = true, quetsch = 1, ...ort }) => {
  const { film, t, laut } = useLage();
  const auf = laut(wer) ?? 0;
  const seite = bild.match(/halb_(links|rechts)$/)?.[0];
  let zeigt = bild;
  if (film && auf > 0.3) zeigt = seite ? `meckert_${seite}` : bild;
  else if (film)
    zeigt = bild
      .replace('meckert', 'beleidigt')
      .replace(/laut_a|gaehnt/, (b) => (b === 'laut_a' ? 'mund_zu' : 'gelangweilt'));
  return (
    <Muff
      figur={figur}
      bild={`${tag ? 'tag/' : ''}${zeigt}`}
      quetsch={quetsch * (film ? 1 + 0.012 * Math.sin(t * 2.2 + figur.length) + 0.05 * auf : 1)}
      {...ort}
    />
  );
};
/** Sinnlose Dinge auf leerem Boden, je Stück [Name, x, y, Maß, Drehung] */
const Funde = ({ hell = 0.8, liste }) =>
  liste.map(([name, x, y, mass, dreh]) => (
    <Fundstueck key={name} name={name} x={x} y={y} mass={mass} dreh={dreh} hell={hell} />
  ));
const Klein = (props) => <MitMuff figur="muff" wer={KM} {...props} />;
const Breit = (props) => <MitMuff figur="breider-muff" wer={BM} {...props} />;

/** Beim Sprechen ist die Kaugummiblase klein, bis zum nächsten eigenen Satz wächst sie und platzt */
const kaugummi = (saetze, t) => {
  const eigene = saetze.filter(([, wer]) => wer === SIE);
  const vorher = eigene.findLast(([, , , von]) => t >= von - 0.05);
  if (!vorher) return undefined;
  const naechster = eigene.find(([, , , von]) => von - 0.05 > t);
  const seit = t - vorher[4];
  if (!naechster || seit < 0) return 0.12;
  return naechster[3] - t < 0.17 ? 1.2 : Math.min(1.05, 0.12 + 1.3 * seit);
};
const Limo = (props) => {
  const { film, t, saetze, laut } = useLage();
  return (
    <Autoproll
      name="limousine"
      licht={TAG}
      reden={film ? { fahrer: laut(ER), mitfahrer: laut(SIE) } : undefined}
      kaugummi={kaugummi(saetze, t)}
      {...props}
    />
  );
};
/** Limousine von der Seite, aus dem Kofferraum ragen die gestohlenen Schilder: Ihnen fahren alle Busse hinterher. */
const LimoMitSchildern = ({ x, y, hoehe, ...mehr }) => {
  const mass = hoehe / 800;
  const ort = { y: y - hoehe * 0.2, wiegt: 3, takt: 9, brille: true };
  return (
    <>
      <Schild {...ort} ort="Tokio" x={x + hoehe * 0.5} mass={mass * 0.8} dreh={9} />
      <Schild {...ort} x={x + hoehe * 0.56} mass={mass} dreh={24} />
      <Limo x={x} y={y} hoehe={hoehe} {...mehr} />
    </>
  );
};
/** Bus von der Seite; weg: zurückgelegte Strecke nach links, ohne weg steht er. Motor und Straße rütteln leicht. */
const Bus = ({ x, y, weg, ...mehr }) => {
  const { film, t } = useLage();
  const w = phase(mehr.ziel);
  const ruettelt = film ? (weg === undefined ? 0.5 : 2) * Math.sin(t * 11 + w) : 0;
  return (
    <R.BusSeite
      x={x - (weg ?? 0)}
      y={y + ruettelt}
      dreh={film && weg !== undefined ? 0.22 * Math.sin(t * 5 + w) : 0}
      lauf={-(weg ?? 0)}
      {...mehr}
    />
  );
};
/** Bus von vorn; nah: Faktor, um den er aus dem Fluchtpunkt 960/500 näher gekommen ist */
const BusFront = ({ x, y, mass, nah = 1, still, ...mehr }) => {
  const { film, t } = useLage();
  const ruettelt = film && !still ? 5 * mass * Math.sin(t * 10 + phase(mehr.ziel)) : 0;
  return (
    <R.BusVorn
      x={960 + (x - 960) * nah}
      y={500 + (y - 500) * nah + ruettelt}
      mass={mass * nah}
      {...mehr}
    />
  );
};
/** Haltestelle, die sich wiegt */
const Schild = ({ dreh = 0, wiegt = 2, takt = 1.6, ...mehr }) => {
  const { film, t } = useLage();
  const w = phase(mehr.x + (mehr.ort ?? ''));
  return <R.Schild dreh={dreh + (film ? wiegt * Math.sin(t * takt + w) : 0)} {...mehr} />;
};
/** Ausschnitt; im Film fährt die Kamera währenddessen langsam auf bis zu (ohne Angabe etwas näher heran) */
const Blick = ({ x = 960, y = 540, hoehe = 1080, bis, children }) => {
  const { film, dauer } = useLage();
  const fahrt = [{ sek: 0, x, y, hoehe }];
  if (film) fahrt.push({ sek: dauer, x, y, hoehe: hoehe * 0.93, gleichmaessig: true, ...bis });
  return (
    <Kamera hoch={fahrt} quer={fahrt}>
      {children}
    </Kamera>
  );
};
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

const Abreise = () => {
  const { film, t } = useLage();
  const weg = film ? 1500 * ((1 - stufe(t, -2.2, 2.3)) * 2) : 0;
  const da = !film || t > 2.7;
  return (
    <Stadt>
      <Bus ziel="Paris" x={560} y={1010} mass={0.92} weg={-weg} offen={da}>
        <P n="buerger-6" x={860} y={-172} basis={400} pose={{ gesicht: STAUNEN }} />
        <P n="buerger-1" x={1060} y={-172} basis={400} pose={{ gesicht: STAUNEN }} />
      </Bus>
      <Schild ort="Paris" f x={420} y={900} mass={0.95} dreh={9} brille />
      <R.Koffer x={320} y={906} mass={1.05} />
      <P
        n="crew-1"
        blick="rechts"
        x={150}
        y={900}
        basis={400}
        pose={seite({ kopf: -4 }, STAUNEN)}
      />
    </Stadt>
  );
};
const Einstieg = () => {
  const { film, t, laut, ende } = useLage();
  // Nach dem Satz hüpft sie samt Koffer ein Stück näher an die Tür
  const u = film ? klemme((t - ende - 0.15) / 0.5) : 0;
  const hopp = Math.sin(Math.PI * u) * 34;
  return (
    <Blick x={690} y={650} hoehe={560}>
      <Stadt>
        <Bus
          ziel="Paris"
          x={620}
          y={1010}
          mass={1.05}
          offen
          rede={laut('Busfahrer') ?? true}
          hand="hoch"
        />
        <Schild ort="Paris" f x={520 + 40 * u} y={925 - hopp} mass={1.1} dreh={7 + 5 * u} brille />
        <R.Koffer x={396 + 46 * u} y={930 - hopp * 0.6} mass={1.15} farbe="#a5472f" />
      </Stadt>
    </Blick>
  );
};
const Leerstelle = () => {
  const { film, t } = useLage();
  return (
    <Blick x={960} y={690} hoehe={620}>
      <Stadt blume={770}>
        <R.Loch x={960} y={872} mass={1.3} />
        <P
          n="buerger-3"
          kleide={bandshirt}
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
        <P
          n="crew-2"
          wer="Crew"
          blick="links"
          x={1350}
          y={890}
          basis={440}
          pose={seite({ kopf: 8 }, MIES)}
        />
        <R.Zettel
          zeilen={['Bin in', 'Steiningen.', 'Paris']}
          x={955}
          y={762}
          mass={0.92}
          dreh={-4 + (film ? 1.4 * Math.sin(t * 4) : 0)}
        />
      </Stadt>
    </Blick>
  );
};
const AmMaar = () => {
  const { film, t } = useLage();
  // Kaum in der Eifel, fällt dem Schild ein f ab. Danach lehnt es sich zurück aufs Handtuch
  const los = film ? t - 1.05 : 9;
  const fall = klemme(los / 0.95);
  const lehnt = film ? stufe(t, 2.95, 3.6) : 1;
  const zittert = los < 0 && los > -0.45 ? 1.2 * Math.sin(los * 60) : 0;
  return (
    <Blick bis={{ y: 640, hoehe: 860 }}>
      <Maar>
        <Handtuch x={560} y={965} farbe="#8300E9" b={360} />
        <Handtuch x={1420} y={985} farbe="#2f7d6d" b={360} />
        <Schild ort="Tokio" x={330} y={930} mass={0.92} dreh={-7} brille />
        <Schild
          ort="Paris"
          f={los < 0}
          zu={klemme((los - 0.35) / 0.25)}
          x={700}
          y={952}
          mass={0.95}
          dreh={-12 - 56 * lehnt + zittert}
          wiegt={lehnt}
          brille
        />
        <Schild x={905} y={925} mass={1} dreh={3} brille />
        <Schild ort="New York" x={1110} y={925} mass={0.92} dreh={-4} brille />
        <Schild ort="Lagos" x={1300} y={990} mass={0.95} dreh={64} wiegt={1} brille />
        <R.Koffer x={1190} y={975} mass={0.8} />
        <R.Koffer x={420} y={985} mass={0.8} farbe="#2c5f94" />
        <Element name="bierkrug" zeit="tag" x={820} y={990} mass={0.9} />
        <Element name="bierkrug" zeit="tag" x={1010} y={985} mass={0.9} />
        {los >= 0 && (
          <Flaeche>
            <R.LosesF
              x={662 - 40 * fall}
              y={627 + 346 * fall ** 2 - 26 * Math.sin(Math.PI * klemme((los - 0.95) / 0.3))}
              mass={0.95}
              dreh={-12 - 95 * fall}
            />
          </Flaeche>
        )}
      </Maar>
    </Blick>
  );
};

/* ---------- 2. Wo eine Haltestelle ist ---------- */

const Horizont = () => {
  const { m } = useLage();
  const nah = Math.exp(0.11 * m);
  return (
    <StrasseTief>
      <Funde
        liste={[
          ['fischgraete', 300, 890, 0.42, -8],
          ['ente', 150, 730, 0.24],
        ]}
      />
      <Flaeche>
        <Schwebt x={1290} y={130} mass={0.46} dreh={5} />
      </Flaeche>
      <BusFront nah={nah} ziel="Oslo" x={962} y={545} mass={0.1} />
      <BusFront nah={nah} ziel="Lima" x={925} y={585} mass={0.16} />
      <BusFront nah={nah} ziel="Lagos" x={1015} y={640} mass={0.25} />
      <BusFront nah={nah} ziel="New York" x={855} y={720} mass={0.38} />
      <BusFront nah={nah} ziel="Tokio" x={1110} y={840} mass={0.56} />
      <BusFront nah={nah} ziel="Paris" x={690} y={1040} mass={0.86} />
      <P
        n="buergermeister"
        wer="Bürgermeister"
        blick="rechts"
        x={1500}
        y={985}
        basis={560}
        pose={seite({ kopf: -3, oberarm_fern: 46, unterarm_fern: 66 }, { ...NEUGIER, auf: 0.3 })}
      />
      <P
        n="lehrer"
        blick="links"
        x={1790}
        y={1005}
        basis={560}
        pose={seite({ kopf: 2 }, NEUGIER)}
      />
    </StrasseTief>
  );
};
const Durchsage = () => {
  const { m } = useLage();
  return (
    <Blick x={990} y={560} hoehe={560}>
      <Wiesenblick>
        <BusFront still ziel="Lagos" x={620 - 9 * m} y={840 + 5 * m} mass={0.62 + 0.014 * m} />
        <BusFront still ziel="Oslo" x={1370 + 9 * m} y={850 + 5 * m} mass={0.62 + 0.014 * m} />
        <P
          n="oma"
          wer="Oma"
          x={985}
          y={1010}
          basis={760}
          pose={tut({ ...HAELT_BRETT, ...FUNKT }, { braue: 0.5, winkel: 0.4, auf: 0.35 }, 0.5, 4)}
          haelt={[BRETT(0.95), { hand: 'hand_rechts', inhalt: <R.Funkgeraet mass={0.9} /> }]}
        />
      </Wiesenblick>
    </Blick>
  );
};
const Crew = () => {
  const { film, t } = useLage();
  return (
    <Blick x={940} y={690} hoehe={620}>
      <Strasse>
        <Bus ziel="Lima" x={330} y={930} mass={0.82} offen>
          <P n="buerger-4" x={870} y={-172} pose={{ gesicht: FREUDE }} />
          <P n="buerger-6" x={1050} y={-172} pose={{ gesicht: NEUGIER }} />
        </Bus>
        <P
          n="crew-3"
          wer="Crew"
          blick="rechts"
          x={720}
          y={985}
          basis={530}
          pose={seite(
            { oberarm_fern: 50 + (film ? 7 * Math.sin(t * 2.4) : 0), unterarm_fern: 70 },
            { ...FREUDE, auf: 0.4 },
          )}
        />
        <P
          n="kind-1"
          wer="Kind"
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
};

/* ---------- 3. Kein Schild, kein Halt ---------- */

const Gestalten = ['Tokio', 'Paris', null, 'New York', 'Lagos'];
const Plan = () => (
  <Blick x={900} y={740} hoehe={640}>
    <Wiesenblick zeit="nacht">
      <Funde
        hell={0.5}
        liste={[
          ['gummihuhn', 520, 735, 0.28, -8],
          ['kassette', 800, 800, 0.26, 10],
        ]}
      />
      {Gestalten.map((ort, i) => (
        <Schild
          key={i}
          ort={ort ?? undefined}
          zeit="nacht"
          x={960 + i * 135}
          y={760 + (i % 2) * 16}
          mass={0.62}
          dreh={[-6, 4, 0, 5, -3][i]}
          wiegt={1.2}
          brille
        />
      ))}
      <Klein tag={false} bild="meckert_halb_rechts" x={560} y={990} mass={0.62} />
      <Breit tag={false} bild="ratlos_halb_links" x={1010} y={1010} mass={0.66} />
      <Grasrand zeit="nacht" y={1075} />
    </Wiesenblick>
  </Blick>
);
const Blankes = () => {
  const { film, t } = useLage();
  // Beide schieben sich nach rechts, die Schilder schleifen mit
  const breit = film ? kriechen(t, 0.78) : { x: 0, quetsch: 1 };
  const klein = film ? huschen(t, 0.8, { rucke: 1, pause: 1.6 }) : { x: 0, quetsch: 1 };
  const [b, k] = film ? [breit.x - 90, klein.x - 90] : [0, 0];
  const neigung = film ? 2 * Math.sin(t * 2.6) : 0;
  return (
    <Blick x={960} y={760} hoehe={500} bis={{ hoehe: 480 }}>
      <Wiesenblick zeit="nacht">
        <R.Schild
          ort="Paris"
          zeit="nacht"
          x={1500 + b}
          y={905}
          mass={0.8}
          dreh={-84 + neigung}
          brille
        />
        <Klein
          tag={false}
          bild="ertappt_halb_rechts"
          x={700 + k}
          y={935}
          mass={0.8}
          quetsch={klein.quetsch}
        />
        <Breit
          tag={false}
          bild="gelangweilt_halb_links"
          x={1220 + b}
          y={950}
          mass={0.78}
          quetsch={breit.quetsch}
        />
        <R.Schild zeit="nacht" x={1330 + b} y={748} mass={0.7} dreh={-81 - neigung} brille />
      </Wiesenblick>
    </Blick>
  );
};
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
const Versteck = () => {
  const { film, t } = useLage();
  const { x, quetsch } = film ? kriechen(t, 0.62) : { x: 0, quetsch: 1 };
  const weg = film ? x - 90 : 0;
  return (
    <Blick x={930} y={690} hoehe={700}>
      <Strasse zeit="nacht">
        <Heck x={1130} y={960} hoehe={1120}>
          <Schild
            ort="Tokio"
            zeit="nacht"
            x={-150}
            y={500}
            mass={0.7}
            dreh={-24}
            wiegt={0.8}
            brille
          />
          <Schild
            ort="New York"
            zeit="nacht"
            x={130}
            y={500}
            mass={0.72}
            dreh={20}
            wiegt={0.8}
            brille
          />
          <Schild zeit="nacht" x={40} y={510} mass={0.75} dreh={4} wiegt={0.8} brille />
          <Klein tag={false} bild="meckert_halb_links" x={-60} y={515} mass={0.5} />
        </Heck>
        <Sabberspur x1={60} x2={420 + weg} y={992} />
        <Breit
          tag={false}
          bild="ratlos_halb_rechts"
          x={560 + weg}
          y={1000}
          mass={0.62}
          quetsch={quetsch}
        />
      </Strasse>
    </Blick>
  );
};

/* ---------- 4. Das Rennen ---------- */

const Verfolgung = () => {
  const { t, m, laut } = useLage();
  const weg = 520 * m;
  return (
    <Strasse>
      <Funde
        liste={[
          ['klopapier', 300, 700, 0.22],
          ['ente', 520, 1058, 0.4],
          ['badelatschen', 1560, 1045, 0.4, 10],
        ]}
      />
      <Bus weg={weg} ziel="Lagos" x={2290} y={905} mass={0.56} />
      <Bus weg={weg} ziel="Tokio" x={1570} y={905} mass={0.56} />
      <Bus weg={weg} ziel="Paris" x={800} y={935} mass={0.64} rede={laut('Busfahrer') ?? true}>
        <P n="saengerin" blick="links" x={300} y={-100} pose={seite({}, STAUNEN)} />
        <P n="gitarrist" blick="links" x={500} y={-100} pose={seite({}, STAUNEN)} />
        <P n="buerger-4" blick="links" x={860} y={-172} />
        <P n="buerger-6" blick="links" x={1050} y={-172} />
      </Bus>
      <Flaeche>
        <Riesentaube x={1330 - weg} y={568 + 2 * Math.sin(t * 11)} mass={0.62} />
      </Flaeche>
      <Fahrtwind x={770 - weg} y={930} mass={0.42} />
      <LimoMitSchildern x={390 - weg} y={962} hoehe={480} />
    </Strasse>
  );
};
const Vorne = () => {
  const { t } = useLage();
  return (
    <Blick x={960} y={600} hoehe={620} bis={{ y: 570, hoehe: 540 }}>
      <StrasseTief lauf={t * 4}>
        <BusFront ziel="Tokio" x={520} y={760} mass={0.62} licht />
        <BusFront ziel="Lagos" x={1410} y={765} mass={0.62} licht />
        <BusFront ziel="Paris" x={960} y={820} mass={0.8} licht />
        <Limo
          ansicht="front"
          x={960}
          y={960}
          hoehe={1050}
          strecke={300 + t * 900}
          stimmung="staunt"
        />
      </StrasseTief>
    </Blick>
  );
};
const Blinken = () => {
  const { film, t } = useLage();
  // Erst blinkt niemand, dann alle im selben Takt
  const blinkt = !film || (t > 0.7 && (t - 0.7) % 0.8 < 0.45) ? 'rechts' : undefined;
  return (
    <Blick bis={{ y: 600, hoehe: 960 }}>
      <StrasseTief lauf={t * 4}>
        <BusFront ziel="Oslo" x={960} y={560} mass={0.17} licht blinkt={blinkt} />
        <BusFront ziel="Lima" x={860} y={640} mass={0.3} licht blinkt={blinkt} />
        <BusFront ziel="Lagos" x={1090} y={700} mass={0.4} licht blinkt={blinkt} />
        <BusFront ziel="New York" x={620} y={850} mass={0.62} licht blinkt={blinkt} />
        <BusFront ziel="Tokio" x={1400} y={930} mass={0.78} licht blinkt={blinkt} />
        <BusFront ziel="Paris" x={920} y={1050} mass={0.95} licht blinkt={blinkt} />
      </StrasseTief>
    </Blick>
  );
};
const ImKofferraum = ({
  klein = 'meckert_halb_rechts',
  breit = 'ratlos_halb_links',
  spalt,
  wucht = 1,
}) => {
  const { film, t } = useLage();
  const stoss = (n, w) => (film ? wucht * w * Math.sin(t * n) * Math.sin(t * 1.7 + n) : 0);
  const huepf = (n) => (film ? -wucht * 16 * Math.max(0, Math.sin(t * 7.3 + n)) ** 4 : 0);
  return (
    <Ort x={stoss(13, 7)} y={stoss(17, 8)}>
      <Kofferraum spalt={spalt}>
        <Schild ort="Tokio" zeit="nacht" x={330} y={980} mass={1.5} dreh={-16} takt={6} brille />
        <Schild
          ort="New York"
          zeit="nacht"
          x={1700}
          y={980}
          mass={1.45}
          dreh={12}
          takt={6.6}
          brille
        />
        <Schild zeit="nacht" x={1010} y={920} mass={1.45} dreh={-5} takt={7} brille />
        <Klein tag={false} bild={klein} x={660} y={1000 + huepf(0)} mass={1.15} />
        <Breit tag={false} bild={breit} x={1360} y={1020 + huepf(1.4) * 0.5} mass={1.05} />
      </Kofferraum>
    </Ort>
  );
};
const NichtsSehen = () => (
  <Blick hoehe={1040} bis={{ y: 580, hoehe: 940 }}>
    <ImKofferraum />
  </Blick>
);

/* ---------- 5. Freitag ---------- */

const Nordschleife = () => {
  const { m } = useLage();
  // Die Kamera fährt neben der Limousine her, der Pariser Bus klebt an ihr
  const weg = 130 * m;
  const x = 960 - weg;
  return (
    <Blick x={x + 45} y={675} hoehe={650}>
      <Strasse>
        <Bus weg={weg} ziel="Paris" x={1330} y={945} mass={0.8} />
        {/* Die Kaugummiblase platzt kurz vor „Rundenzeit?“ */}
        <LimoMitSchildern x={x} y={970} hoehe={760} versatz={0.7} />
      </Strasse>
    </Blick>
  );
};
const Striche = () => {
  const { film, t } = useLage();
  // Erst schaut er dem Bus nach, dann zieht er den Strich
  const neu = film ? klemme((t - 0.7) / 0.35) : 1;
  return (
    <Blick x={960} y={600} hoehe={860}>
      <Strasse>
        <Bus weg={420 * useLage().m} ziel="Lima" x={330} y={880} mass={0.62} />
        <Rundentafel x={1180} y={1010} mass={0.92} neu={neu} />
        <P
          n="buergermeister"
          wer="Bürgermeister"
          blick="rechts"
          x={730}
          y={1020}
          basis={640}
          pose={seite(
            { oberarm_fern: 72 + 10 * neu, unterarm_fern: 34, hand_form_fern: 'faust', kopf: -2 },
            { ...MIES, auf: 0.25 },
          )}
        />
        <P
          n="oma"
          blick="links"
          x={1640}
          y={1020}
          basis={600}
          pose={seite({ kopf: 2 }, { ...NEUGIER, winkel: 0.1 })}
        />
      </Strasse>
    </Blick>
  );
};

const FalscherBus = () => {
  const { film, t, m } = useLage();
  const weg = 150 * m;
  return (
    <Strasse>
      <Funde
        liste={[
          ['badelatschen', 330, 1048, 0.4, -12],
          ['tampon', 1560, 1045, 0.36, 9],
        ]}
      />
      <Flaeche>
        <Schwebt x={1120} y={120} mass={0.46} dreh={-4} />
      </Flaeche>
      <Bus weg={weg} ziel="Lima" x={440} y={878} mass={0.6}>
        <P n="buerger-4" x={290} y={-100} pose={{ gesicht: FREUDE }} />
        <P n="buerger-6" x={490} y={-100} pose={{ gesicht: FREUDE }} />
      </Bus>
      <Bus weg={weg} ziel="Tokio" x={1180} y={876} mass={0.6} />
      <Bus weg={weg} ziel="Lagos" x={1920} y={877} mass={0.6} />
      <P
        n="oma"
        wer="Oma"
        blick="rechts"
        x={760}
        y={1062}
        basis={520}
        pose={seite({ kopf: -4 }, { ...NEUGIER, winkel: 0.1 })}
      />
      <P
        n="buergermeister"
        wer="Bürgermeister"
        blick="links"
        x={1110}
        y={1062}
        basis={520}
        pose={seite(
          { oberarm_fern: 50 + (film ? 6 * Math.sin(t * 2) : 0), unterarm_fern: 60 },
          STAUNEN,
        )}
      />
    </Strasse>
  );
};
const Band = () => {
  const { film, t, laut } = useLage();
  return (
    <Blick bis={{ x: 1150, y: 600, hoehe: 900 }}>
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
          wer="Sängerin"
          blick="rechts"
          x={1180}
          y={1000}
          basis={680}
          pose={seite(
            {
              oberarm_fern: 40 + (film ? 8 * Math.sin(t * 2.2) : 0),
              unterarm_fern: 78,
              kopf: -3,
            },
            { ...NEUGIER, auf: 0.35 },
          )}
        />
        <P n="gitarrist" blick="rechts" x={820} y={985} basis={680} pose={seite({}, STAUNEN)} />
        <Flaeche>
          <Fahrwesen
            farbe={R.FELL.Paris}
            ansicht="rechts"
            rede={laut('Busfahrer') ?? true}
            x={1580}
            y={925}
            mass={1.4}
          />
        </Flaeche>
        <Fahrerplatz x={1580} t={t} />
      </Innenraum>
    </Blick>
  );
};

/* ---------- 6. Fünf vor acht ---------- */

const LeereBuehne = () => (
  <Blick bis={{ y: 620, hoehe: 900 }}>
    <Umgebung name="buehne_tag">
      <Menge ruhig licht="buehne_tag" reihen={[0, 1, 2]} />
      {[
        ['kind-2', 380, 1235],
        ['handwerkerin', 560, 1265],
        ['crew-2', 760, 1245],
        ['baecker', 950, 1270],
        ['kind-1', 1120, 1240],
        ['buerger-3', 1290, 1265],
        ['festivalfigur', 1490, 1255],
      ].map(([n, x, y], i) => (
        <P
          key={n}
          n={n}
          wer={n === 'crew-2' ? 'Crew' : undefined}
          kleide={n === 'buerger-3' ? bandshirt : undefined}
          blick="hinten"
          licht="buehne_tag"
          x={x}
          y={y}
          basis={400}
          pose={[GESTE.arme_zu, GESTE.frei, GESTE.huefte('rechts')][i % 3]}
        />
      ))}
      <Menge ruhig licht="buehne_tag" reihen={[3, 4, 5]} />
    </Umgebung>
  </Blick>
);
const Vorbei = () => (
  <Innenraum buehne>
    <Funde
      hell={0.9}
      liste={[
        ['kassette', 990, 1000, 0.42, -7],
        ['klopapier', 300, 985, 0.38],
      ]}
    />
    <P
      n="bassistin"
      wer="Bassistin"
      blick="rechts"
      x={560}
      y={1010}
      basis={700}
      pose={seite({ kopf: -2 }, { ...MIES, auf: 0.25 })}
    />
    <P
      n="saengerin"
      wer="Sängerin"
      blick="links"
      x={1400}
      y={1010}
      basis={700}
      pose={seite({ kopf: 3 }, { ...STAUNEN, auf: 0.15 })}
    />
  </Innenraum>
);
const Schneller = () => (
  <Blick x={760} y={760} hoehe={700} bis={{ x: 775, y: 735, hoehe: 610 }}>
    <ImKofferraum klein="laut_a" breit="gaehnt_halb_links" spalt={26} wucht={2} />
  </Blick>
);
const Gesagt = () => {
  const { film, t } = useLage();
  // Der Wagen rollt aus, die Kamera rollt mit; danach steht alles
  const rest = film ? 560 * (1 - klemme(t / 2.1)) ** 2 : 0;
  return (
    <Blick x={905 + rest} y={640} hoehe={420} bis={{ x: 905 + rest, hoehe: 380 }}>
      <Strasse>
        <Limo x={960 + rest} y={970} hoehe={1000} versatz={film ? 3.9 - t : 0} />
      </Strasse>
    </Blick>
  );
};

/* ---------- 7. Alle aussteigen ---------- */

const Stillstand = () => {
  const { film, t } = useLage();
  // Vom Ruck ist die Klappe aufgesprungen, die Schilder pendeln aus
  const pendel = film ? 9 * Math.exp(-2.2 * t) * Math.sin(t * 9) : 0;
  return (
    <Blick x={960} y={640} hoehe={720}>
      <Strasse>
        <Heck x={960} y={985} hoehe={1200} licht={TAG}>
          <R.Schild ort="Tokio" x={-165} y={500} mass={0.7} dreh={-22 + pendel} brille />
          <R.Schild ort="New York" x={175} y={500} mass={0.7} dreh={20 + pendel} brille />
          <R.Schild x={10} y={505} mass={0.92} dreh={pendel * 0.6} brille />
          <Breit bild="ertappt_halb_rechts" x={110} y={520} mass={0.4} />
          <Klein bild="ertappt_halb_links" x={-125} y={520} mass={0.44} />
        </Heck>
      </Strasse>
    </Blick>
  );
};
const Bremsen = () => {
  const { film, t, laut } = useLage();
  const nah = film ? 1 + 0.07 * Math.min(1, t / 1.1) : 1.07;
  return (
    <Blick x={960} y={600} hoehe={860}>
      <StrasseTief>
        <BusFront still={t > 1.1} nah={nah} ziel="Oslo" x={960} y={560} mass={0.17} licht />
        <BusFront still={t > 1.1} nah={nah} ziel="Lima" x={860} y={640} mass={0.3} licht />
        <BusFront still={t > 1.1} nah={nah} ziel="Lagos" x={1090} y={700} mass={0.4} licht />
        <BusFront still={t > 1.1} nah={nah} ziel="New York" x={600} y={840} mass={0.62} licht />
        <BusFront still={t > 1.1} nah={nah} ziel="Tokio" x={1370} y={900} mass={0.74} licht />
        <BusFront
          still={t > 1.1}
          nah={nah}
          ziel="Paris"
          x={950}
          y={1000}
          mass={0.95}
          licht
          rede={laut('Busfahrer') ?? true}
        />
      </StrasseTief>
    </Blick>
  );
};

const Halt = () => {
  const { m, laut } = useLage();
  const geht = (x) => x - 210 * m;
  return (
    <Strasse>
      <Flaeche>
        <Schwebt x={760} y={118} mass={0.46} dreh={4} />
      </Flaeche>
      <Bus ziel="Tokio" x={1330} y={890} mass={0.7} offen>
        <P n="buerger-1" x={860} y={-172} pose={{ gesicht: FREUDE }} />
      </Bus>
      <Bus
        ziel="Paris"
        x={560}
        y={920}
        mass={0.8}
        offen
        fahrer="vorn"
        rede={laut('Busfahrer') ?? true}
        hand="hoch"
      >
        <P n="buerger-4" x={860} y={-172} pose={{ gesicht: FREUDE }} />
      </Bus>
      <LimoMitSchildern x={250} y={925} hoehe={440} stimmung="staunt" reden={undefined} />
      <P n="saengerin" blick="links" x={geht(760)} y={1020} basis={440} pose="gehen" />
      <P n="gitarrist" blick="links" x={geht(930)} y={1025} basis={440} pose="gehen" />
      <P n="buerger-6" x={1130} y={1020} basis={440} pose={tut(GESTE.gruss('rechts'), FREUDE)} />
      <R.Tomaten x={1230} y={1035} mass={0.62} />
      <P
        n="sparkassenleitung"
        x={1420}
        y={1015}
        basis={440}
        pose={tut(GESTE.spaehen, NEUGIER, 0.4)}
      />
      <P n="bassistin" blick="links" x={geht(600)} y={1030} basis={440} pose="gehen" />
    </Strasse>
  );
};
/** De breide Muff, das H-Schild steckt ihm im Fell */
const MitSchild = ({ x, y, mass, dreh = 9, ...muff }) => (
  <>
    <Schild x={x + 60 * mass} y={y - 150 * mass} mass={mass * 1.05} dreh={dreh} wiegt={1.5} />
    <Breit x={x} y={y} mass={mass} {...muff} />
  </>
);
const Aufgeklappt = () => {
  const { film, t, ende } = useLage();
  // Nach „Jeff dich.“ purzeln beide heraus und machen sich davon, das H bleibt im Fell hängen
  const flucht = film ? t - ende - 0.25 : -1;
  const weg = Math.max(0, flucht) * 170;
  const hops = Math.abs(Math.sin(flucht * 7)) * 26;
  return (
    <Blick x={870} y={640} hoehe={800}>
      <Strasse>
        <Heck x={900} y={985} hoehe={1150} licht={TAG}>
          <Schild ort="Tokio" x={-160} y={500} mass={0.7} dreh={-26} wiegt={1} brille />
          <Schild ort="New York" x={170} y={500} mass={0.7} dreh={24} wiegt={1} brille />
          {flucht < 0 && (
            <>
              <Schild x={-20} y={505} mass={0.72} dreh={-3} wiegt={1} brille />
              <Breit bild="ratlos_halb_rechts" x={95} y={520} mass={0.42} />
              <Klein bild="ertappt_halb_rechts" x={-120} y={520} mass={0.46} />
            </>
          )}
        </Heck>
        {flucht >= 0 && (
          <>
            <Klein bild="ertappt_halb_links" x={520 - weg * 1.3} y={1010 - hops} mass={0.5} />
            <MitSchild
              bild="ertappt_halb_links"
              x={860 - weg}
              y={1035 - hops * 0.4}
              mass={0.5}
              dreh={14}
            />
          </>
        )}
        <P
          n="oma"
          wer="Oma"
          blick="links"
          x={1440}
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
};
/** Haltestellen und Dorf mitten in der Menge; termin: Logo, Datum und Ort springen nach vorn */
const Buehnenbild = ({ termin }) => {
  const { film, t } = useLage();
  const huepf = (n, h) => (film ? h * Math.abs(Math.sin(t * Math.PI * 2 + n)) : 0);
  return (
    <Terminbild ab={!termin ? 99 : film ? 0.7 : -6}>
      {[
        ['Tokio', 300, 1050, -5],
        ['Paris', 520, 1070, 6],
        ['New York', 1420, 1065, 5],
        ['Lagos', 1640, 1050, -6],
        ...(termin ? [[null, 960, 1060, 4]] : []),
      ].map(([ort, x, y, dreh], i) => (
        <Schild
          key={x}
          ort={ort ?? undefined}
          x={x}
          y={y - huepf(i * 0.4, 16)}
          mass={0.66}
          dreh={dreh}
          wiegt={9}
          takt={Math.PI * 2}
          brille
        />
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
      ].map(([n, x, y, pose], i) => (
        <P
          key={n}
          n={n}
          blick="hinten"
          licht="buehne_nacht"
          x={x}
          y={y - huepf(i * 0.35, 12)}
          basis={330}
          pose={pose}
        />
      ))}
    </Terminbild>
  );
};
const Konzert = () => <Buehnenbild />;
const Termin = () => <Buehnenbild termin />;

/* ---------- 8. Umsteigen ---------- */

const Plan2 = () => (
  <Blick bis={{ x: 965, y: 545, hoehe: 960 }}>
    <Wiesenblick>
      <R.Netzplan x={960} y={545} mass={1.22} dreh={-1} />
    </Wiesenblick>
  </Blick>
);
const Umsteigen = () => {
  const { film, t } = useLage();
  // Erst liest sie den Plan, dann wendet sie sich der Oma zu
  const liest = !film || t < 1.3;
  return (
    <Blick x={960} y={630} hoehe={760} bis={{ hoehe: 725 }}>
      <Wiesenblick>
        <Funde
          liste={[
            ['gummihuhn', 860, 880, 0.42, -6],
            ['tampon', 1150, 940, 0.3, 14],
          ]}
        />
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
          key={liest}
          n="buerger-3"
          wer="Besucherin"
          kleide={bandshirt}
          blick={liest ? 'hinten' : 'rechts'}
          x={510}
          y={1000}
          basis={580}
          pose={liest ? { kopf: 3 } : seite({ kopf: -2 }, NEUGIER)}
        />
        <R.Koffer x={350} y={1005} mass={1.2} farbe="#2c5f94" />
        <P
          n="oma"
          wer="Oma"
          blick="links"
          x={1495}
          y={1000}
          basis={620}
          pose={seite(
            {
              oberarm_fern: 54 + (film ? 4 * Math.sin(t * 2.2) : 0),
              unterarm_fern: 30,
              hand_form_fern: 'zeigen',
            },
            { braue: 0.3, winkel: 0.6, auf: 0.3 },
          )}
        />
      </Wiesenblick>
    </Blick>
  );
};

/* ---------- 9. An uns ---------- */

/** Am Straßenrand; busse: alle stehen da, Türen offen */
const Draussen = ({ busse, children }) => (
  <Strasse>
    <Funde
      liste={[
        ['fischgraete', 430, 735, 0.26, 7],
        ['ente', 1480, 735, 0.24],
      ]}
    />
    {busse && (
      <>
        <Bus ziel="Lagos" x={1560} y={885} mass={0.62} offen />
        <Bus ziel="Tokio" x={800} y={888} mass={0.62} offen>
          <P n="buerger-1" x={870} y={-172} pose={{ gesicht: FREUDE }} />
        </Bus>
        <Bus ziel="Paris" x={40} y={892} mass={0.62} offen>
          <P n="buerger-2" x={870} y={-172} pose={{ gesicht: FREUDE }} />
        </Bus>
      </>
    )}
    {children}
  </Strasse>
);
const Ruhe = () => (
  <Blick x={960} y={690} hoehe={760}>
    <Draussen>
      <Klein bild="meckert_halb_rechts" x={690} y={1040} mass={0.72} />
      <MitSchild bild="gelangweilt_halb_links" x={1190} y={1050} mass={0.7} />
    </Draussen>
  </Blick>
);
const AlleHalten = () => {
  const { m } = useLage();
  const geht = (x, s) => x + s * 80 * m;
  return (
    <Draussen busse>
      <P n="crew-3" blick="rechts" x={geht(250, 1)} y={985} basis={400} pose="gehen" />
      <P n="kind-2" x={450} y={990} basis={400} pose={tut(GESTE.winken('rechts'), FREUDE)} />
      <P n="buerger-5" blick="rechts" x={geht(610, 1)} y={985} basis={400} pose="gehen" />
      <P n="buerger-6" blick="links" x={geht(1330, -1)} y={985} basis={400} pose="gehen" />
      <R.Koffer x={1440} y={992} mass={0.7} />
      <P n="festivalfigur" x={1530} y={985} basis={400} pose={tut(GESTE.jubel, FREUDE)} />
      <P n="buerger-4" blick="links" x={geht(1730, -1)} y={985} basis={400} pose="gehen" />
      <Klein bild="meckert_halb_rechts" x={820} y={1066} mass={0.5} />
      <MitSchild bild="ratlos_halb_links" x={1120} y={1070} mass={0.5} />
    </Draussen>
  );
};
const AnUns = () => {
  const { film, t, ende } = useLage();
  // De biese Muff bebt immer stärker, bis es ihn zerreißt; den breiden pustet der Bus davon
  const wut = film ? klemme((t - ende) / 1.1) : 0;
  const puff = film ? t - ende - 1.2 : -1;
  const pust = film ? t - ende - 3.4 : -1;
  const beben = 9 * wut * Math.sin(t * 46);
  return (
    <Blick x={960} y={690} hoehe={760}>
      <Draussen busse>
        {puff < 0 &&
          (wut ? (
            <Muff bild="tag/meckert_vorn" x={690 + beben} y={1040} mass={0.72 * (1 + 0.16 * wut)} />
          ) : (
            <Klein bild="ertappt_halb_rechts" x={690} y={1040} mass={0.72} />
          ))}
        <Zerstieben x={690} y={980} mass={0.95} alter={puff} dauer={1.5} richtung={[-260, -620]} />
        {pust < 0 && (
          <MitSchild
            bild={puff < 0.3 ? 'selbstzufrieden_halb_links' : 'ertappt_halb_links'}
            x={1190}
            y={1050}
            mass={0.7}
          />
        )}
        {pust >= 0 && <Schild x={1232} y={1045} mass={0.735} dreh={9 * Math.exp(-pust)} />}
        <Zerstieben
          x={1190}
          y={960}
          mass={1.15}
          alter={pust}
          dauer={1.6}
          richtung={[900, -420]}
          farben={FLUSEN_BREIT}
        />
      </Draussen>
    </Blick>
  );
};
const NaechsterHalt = () => (
  <Blick x={960} y={640} hoehe={860} bis={{ hoehe: 920 }}>
    <Strasse>
      <Funde
        liste={[
          ['code-zettel', 1400, 1035, 0.42, -8],
          ['kassette', 380, 725, 0.24, 6],
        ]}
      />
      <Schild x={1010} y={1040} mass={0.95} dreh={2} wiegt={1} />
      <P
        n="lehrer"
        blick="rechts"
        x={760}
        y={1045}
        basis={600}
        pose={seite({ kopf: -5 }, NEUGIER)}
      />
      <R.Koffer x={630} y={1050} mass={1.1} farbe="#2c5f94" />
    </Strasse>
  </Blick>
);

/* ---------- Reihenfolge ---------- */

export const SZENEN = [
  {
    titel: '1. Einmal Eifel',
    bilder: [
      [
        'Totale',
        Abreise,
        'Paris am Morgen. Die Haltestelle „Tour Eiffel“ steht mit Koffer an der Bordsteinkante. Der Bus hält, wie immer. Am Steuer sitzt ein Fabelwesen, wie immer.',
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
        'Am Maar bei Steiningen: Paris, Tokio, New York und Lagos machen Urlaub, mitten unter ihnen die Steininger Haltestelle. Von „Tour Eiffel“ fällt ein f ab. Jetzt heißt sie „Tour Eifel“.',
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
        'Halbnah',
        Durchsage,
        'Die Oma macht die Durchsagen. Alle Welt versteht sie.',
        [
          ['Oma', 'Oslo auf die Zwei. Lagos dreht noch eine Runde.'],
          ['Oma', 'Der aus Daun kommt nur auf Anruf.'],
        ],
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
        'Montagnacht. Die Muffs liegen im Gras und wollen, dass alle wieder wegfahren.',
        [
          [KM, 'Viel zu viel Besuch.'],
          [KM, 'Kein Schild, kein Halt.'],
          [BM, 'Un wenn doch einer hält?'],
          [KM, 'Woran denn, du Flusensieb?'],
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
          [BM, 'Ich find uns auch net.'],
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
        'Dienstag früh. Die Autoprolls fahren ahnungslos los. Aus dem Kofferraum ragen die Schilder, also fahren alle Busse hinterher.',
        [['Busfahrer', 'Da fährt die Haltestelle!']],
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
          [ER, 'Die blinken. Die wollen ein Rennen.'],
          [SIE, 'Dann kriegen die ein Rennen.'],
        ],
      ],
      [
        'Im Kofferraum',
        NichtsSehen,
        'Es rumpelt.',
        [
          [KM, 'Ich seh das Problem net, Gurkenmatratze.'],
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
        'Von oben',
        Kreis,
        'Steiningen von oben. Die Kolonne ist ein geschlossener Ring: Vor der Limousine fährt schon wieder der letzte Bus. Wer hier wen verfolgt, weiß niemand mehr.',
      ],
      [
        'Halbnah',
        Nordschleife,
        'Die Autoprolls drehen seit drei Tagen ihre Runden und halten es immer noch für ein Rennen.',
        [
          ['Fahrer', 'Bruder. Nordschleife.'],
          ['Beifahrerin', 'Rundenzeit?'],
          ['Fahrer', 'Seit Dienstag.'],
        ],
      ],
      ['Halbnah', Striche, 'Der Bürgermeister führt Buch.', [['Bürgermeister', 'Vierhundertelf.']]],
      [
        'Halbtotale',
        FalscherBus,
        'Der Strich galt dem falschen Bus. Die Oma sieht es sofort.',
        [
          ['Bürgermeister', 'War das Paris?'],
          ['Oma', 'Das war Lima.'],
          ['Bürgermeister', 'Dann fang ich noch mal an.'],
        ],
      ],
      [
        'Im Bus',
        Band,
        'Die Band wollte am Dienstag nur zur Probe. Ohne Haltestelle darf der Bus nicht halten.',
        [
          ['Sängerin', 'Wir wollten Dienstag nur zur Probe.'],
          ['Sängerin', 'Wir spielen heute um acht. Da vorne, auf der Bühne.'],
          ['Busfahrer', 'Steht da ein Schild?'],
          ['Sängerin', 'Ein sehr großes.'],
          ['Busfahrer', 'Mit H?'],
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
        'Das Festival ist bereit, der Platz ist voll, die Bühne ist leer.',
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
        'De biese Muff will die Schilder noch weiter wegbringen.',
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
        'Von hinten',
        Stillstand,
        'Die Limousine steht, genau vor dem Festival. Vom Ruck springt die Klappe auf. Zum ersten Mal seit Dienstag stehen die Schilder still.',
      ],
      [
        'Von vorn',
        Bremsen,
        'Ein Schild, das steht, ist eine Haltestelle. Alle Busse bremsen.',
        [['Busfahrer', 'Die Haltestelle steht!']],
      ],
      [
        'Totale',
        Halt,
        'Endlich dürfen sie halten. Alle Türen gehen auf, die Band ist frei.',
        [['Busfahrer', 'Steiningen. Bitte alle aussteigen.']],
      ],
      [
        'Halbnah',
        Aufgeklappt,
        'Die Oma findet die Diebe. Beide purzeln heraus und machen sich davon. Dass dem breiden Muff das H im Fell steckt, merkt keiner.',
        [['Oma', 'Jeff dich.']],
      ],
      [
        'Totale',
        Konzert,
        'Acht Uhr. Die Band spielt, die Haltestellen tanzen mitten in der Menge.',
      ],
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
  {
    titel: '9. An uns',
    bilder: [
      [
        'Totale',
        Ruhe,
        'Am Samstag am Straßenrand. Weit und breit kein Mensch.',
        [[KM, 'Endlich. Keiner da.']],
      ],
      [
        'Totale',
        AlleHalten,
        'Ein Bus hält. Dann noch einer. Dann alle. Lauter gut gelaunte Leute steigen aus.',
        [[KM, 'Wieso halten die hier, du Pfützenknödel?']],
      ],
      [
        'Halbnah',
        AnUns,
        'De biese Muff bebt vor Wut und verpufft. De breide schaut ihm nach. Dann schließt der Bus die Türen, und der Luftstoß pustet auch ihn weg.',
        [[BM, 'An uns. Hab ich doch gesagt.']],
      ],
      ['Totale', NaechsterHalt, 'Übrig bleibt eine Haltestelle. Es steht schon jemand an.'],
    ],
  },
  {
    titel: '10. Der Termin',
    bilder: [
      [
        'Totale',
        Termin,
        'Noch einmal das Konzert. Jetzt tanzt auch die Steininger Haltestelle mit. Logo, Datum und Ort.',
      ],
    ],
  },
];
export const BILDER = SZENEN.flatMap(({ bilder }) => bilder.map(([, Bild]) => Bild));
