import { useVideoConfig } from 'remotion';
import { Terminbild } from '../Terminbild.jsx';
import { Umgebung } from '../Umgebung.jsx';
import { FLUSEN_BREIT, Zerstieben } from '../Muff.jsx';
import { Klemmbrett } from '../klo-vier/requisiten.jsx';
import {
  BETRETEN,
  FREUDE,
  GESTE,
  MIES,
  NEUGIER,
  STAUNEN,
  tut,
} from '../musikwettbewerb/bilder.jsx';
import { Flaeche, feder, stufe } from '../danke-fuers-holz/helfer.jsx';
import { useFormat } from '../format.js';
import { Blick as Ausschnitt } from '../musikwettbewerb/bilder.jsx';
import { useLage } from '../weltstadt/lage.jsx';
import { Gestein, KRATER, Risse, Schlund, Traene, Vulkanwiese } from './kulissen.jsx';
import {
  Autoproll,
  Bauplan,
  Beute,
  Blick,
  Element,
  Fischstaebchen,
  Fundstueck,
  Gerd,
  Kabel,
  Kind,
  Laut,
  Muff,
  Person,
  Schlauchhaufen,
  imHochformat,
} from './hochformat.jsx';
import { grollt } from './leben.jsx';
import * as R from './requisiten.jsx';
import { DAUER } from './zeiten.js';

const LICHT = 'vulkaneifel_nacht';
const SAAL = 'dorfgemeinschaftshaus_nacht';
const P = ({ basis = 420, ...mehr }) => <Person licht={LICHT} basis={basis} {...mehr} />;
const seite = (werte, gesicht = {}) => ({ ...werte, gesicht });
/* Von der Seite: reden mit offener Hand, zeigen, Hände unten */
const REDET = { oberarm_fern: 38, unterarm_fern: 62 };
const ZEIGT = { oberarm_fern: 78, unterarm_fern: 14, hand_form_fern: 'zeigen' };
const SPRICHT = { ...NEUGIER, auf: 0.35 };
const BASS = { spiel: { griff: 0.4, schlag: 0.2 } };
const BASS_SEITE = { spiel: { von: 'links', griff: 0.4, schlag: 0.3 } };
const TROCKEN = { braue: 0.2, lid: 0.25, auf: 0.25 };
const ANGST = {
  strahlen: 0,
  braue: 1,
  zorn: -0.9,
  lid: -0.4,
  auf: 0.4,
  zaehne: 0.9,
  winkel: -0.9,
};
const AUFGEREGT = { braue: 1, zorn: -0.4, lid: -0.35, auf: 0.7, zaehne: 0.6, winkel: -0.4 };
/* Krisensitzung: Sorge mit gerundetem Mund, Ärger mit gesenkten Brauen, beide mit hängenden Mundwinkeln */
const BESORGT = { braue: 1, zorn: -1, lid: -0.45, auf: 0.7, rund: 0.7, winkel: -2 };
const AUFGEBRACHT = { braue: -0.2, zorn: 1, lid: -0.2, auf: 0.8, zaehne: 0.9, winkel: -2.2 };
const BRETT = (mass) => ({
  hand: 'hand_links',
  inhalt: <Klemmbrett mass={mass} y={26 * mass} dreh={8} />,
});
const HAELT_BRETT = { oberarm_links: 24, unterarm_links: -72, hand_form_links: 'faust' };

/* ---------- 1. Ein tiefer Ton ---------- */

const Probe = ({ zustand, laut, gesicht = FREUDE }) => (
  <Vulkanwiese zustand={zustand}>
    <Element name="boxenturm" x={1720} y={800} mass={0.9} />
    <P n="schlagzeuger" x={1480} y={800} pose={{ gesicht }} />
    <Element name="bassdrum" x={1480} y={815} mass={1.25} />
    <P
      n="gitarrist"
      x={1240}
      y={860}
      pose={{ spiel: { griff: 0.4, schlag: -1 }, gesicht: { ...gesicht, blick_x: -0.6 } }}
    />
    <P n="saengerin" x={1010} y={890} pose={tut({}, gesicht, -0.6)} />
    <P n="bassistin" x={1700} y={910} pose={{ ...BASS, gesicht: { ...gesicht, blick_x: -0.8 } }} />
    {laut}
  </Vulkanwiese>
);
/* Die beiden Muffs dösen schon hier auf dem Deckel, damit sie am Ende nicht aus dem Nichts kommen */
const ProbeTotale = () => (
  <Probe
    zustand="schlaf"
    laut={
      <>
        <Muff figur="breider-muff" bild="eingenickt_vorn" x={526} y={96} mass={0.2} />
        <Muff bild="gelangweilt_vorn" x={622} y={94} mass={0.2} />
      </>
    }
  />
);
const TieferTon = ({ x = 1590, y = 690, hoehe = 430 }) => (
  <Blick x={x} y={y} hoehe={hoehe}>
    <Vulkanwiese zustand="schlaf">
      <Element name="boxenturm" x={1790} y={870} mass={1.2} />
      <P
        n="bassistin"
        x={1560}
        y={1010}
        basis={560}
        pose={{ ...BASS, kopf: 5, gesicht: { lid: 0.8, winkel: 0.4, braue: 0.4 } }}
      />
      <Laut text="dumm" x={1650} y={600} groesse={56} dreh={-8} />
    </Vulkanwiese>
  </Blick>
);
const Antwort = () => (
  <Probe
    zustand="wach"
    gesicht={STAUNEN}
    laut={<Laut text="grrrmmm" x={KRATER.x + 120} y={KRATER.y + 40} groesse={92} dreh={-5} />}
  />
);

/* ---------- 2. Drei Semester Vulkanisch ---------- */

const OmaKommt = ({ x = 1110, y = 680, hoehe = 520, ruhig }) => (
  <Blick x={x} y={y} hoehe={hoehe}>
    <Vulkanwiese>
      <P n="gitarrist" blick="links" x={1420} y={925} basis={490} pose={seite({}, STAUNEN)} />
      <P
        n="saengerin"
        blick="links"
        x={1200}
        y={945}
        basis={490}
        pose={seite(REDET, { ...STAUNEN, auf: 0.4 })}
      />
      <P
        n="oma"
        blick="rechts"
        x={940}
        y={950}
        basis={490}
        kommt={ruhig ? undefined : { von: -430, dauer: 0.75 }}
        pose={
          ruhig
            ? seite(REDET, TROCKEN)
            : seite(
                {
                  oberarm_fern: 96,
                  unterarm_fern: 34,
                  oberarm_nah: 58,
                  unterarm_nah: 74,
                  kopf: 7,
                },
                AUFGEREGT,
              )
        }
      />
    </Vulkanwiese>
  </Blick>
);
/* Schuss auf beide: Der Schlagzeuger zweifelt, Oma nimmt ihn beim Wort */
const WieDeathMetal = () => (
  <Blick x={1040} y={655} hoehe={300}>
    <Vulkanwiese>
      <P
        n="schlagzeuger"
        blick="rechts"
        x={910}
        y={1010}
        basis={560}
        pose={seite({ ...REDET, kopf: -4 }, { ...SPRICHT, braue: 0.8 })}
      />
      <P n="oma" blick="links" x={1160} y={1020} basis={560} pose={seite({}, TROCKEN)} />
    </Vulkanwiese>
  </Blick>
);
const Fels = ({ x = 1010, y = 680, hoehe = 720 }) => (
  <Blick x={x} y={y} hoehe={hoehe}>
    <Vulkanwiese>
      <Element name="felsbild" x={1130} y={920} mass={1.02} />
      <P
        n="oma"
        blick="rechts"
        x={600}
        y={985}
        basis={520}
        pose={seite({ oberarm_fern: 84, unterarm_fern: 10, kopf: -4 }, SPRICHT)}
      />
    </Vulkanwiese>
  </Blick>
);
/** Weg der Träne hangabwärts, Versatz zur gezeichneten Lage */
const rinnt = ({ film, t, dauer }, von, bis) => {
  const weg = film ? von + (bis - von) * stufe(t, 0, dauer) : 0;
  return { dx: 0.5 * weg, dy: 0.87 * weg };
};
const Stuhl = ({ x = 930, y = 680, hoehe = 680 }) => (
  <Blick x={x} y={y} hoehe={hoehe}>
    <Vulkanwiese zustand="glut">
      <Traene x={745} y={500} mass={0.62} dreh={-30} />
      <Element name="gartenstuhl-loch" x={860} y={960} mass={0.95} />
      <P
        n="gitarrist"
        blick="links"
        x={1190}
        y={985}
        basis={560}
        pose={seite({ kopf: 8 }, STAUNEN)}
      />
    </Vulkanwiese>
  </Blick>
);

/* Dieselbe Wirtin zweimal: erst mit Flasche, dann nur die Hand, die sich um den Flaschenhals schließt */
const WIRTIN = {
  n: 'wirtin',
  x: 1080,
  y: 1010,
  basis: 540,
  pose: tut(
    { ...GESTE.hoch('rechts'), hand_form_rechts: 'faust' },
    { ...SPRICHT, braue: 0.9 },
    -0.8,
    -5,
  ),
};
const Sodbrennen = () => (
  <Blick x={955} y={640} hoehe={350}>
    <Vulkanwiese zustand="glut">
      <P {...WIRTIN} haelt={{ hand: 'hand_rechts', inhalt: <R.Sprudel mass={0.6} y={6} /> }} />
      <P {...WIRTIN} frei nurHand={{ hand: 'hand_rechts', radius: 17 }} />
      <P n="oma" blick="rechts" x={820} y={1020} basis={540} pose={seite({}, TROCKEN)} />
    </Vulkanwiese>
  </Blick>
);

/* ---------- 3. Fertig bis acht ---------- */

const Saal = ({ children }) => (
  <Umgebung name={`raeume/${SAAL}`} bewegt ohne="stuhlstapel kuchentafel">
    {children}
  </Umgebung>
);
const S = (mehr) => <P licht={SAAL} basis={430} {...mehr} />;
/* Krisensitzung: alle aufgeregt, alle reden und fuchteln durcheinander */
const Sitzung = () => (
  <Saal>
    <S n="wirtin" x={872} y={790} basis={400} pose={tut(GESTE.haende_am_mund, BESORGT, 0.8, 6)} />
    <S
      n="sparkassenleitung"
      x={1240}
      y={790}
      basis={400}
      pose={tut(GESTE.hoch('links'), AUFGEBRACHT, -0.8, -6)}
    />
    <S n="lehrer" x={470} y={870} pose={tut(GESTE.ohren_zu, BESORGT, 0.8, 7)} />
    <S
      n="buergermeister"
      blick="rechts"
      x={700}
      y={910}
      pose={seite(
        { oberarm_fern: 88, unterarm_fern: 48, kopf: -6 },
        { ...BESORGT, auf: 0.45, rund: 1, winkel: -5 },
      )}
    />
    <S n="feuerwehrfrau" x={985} y={860} pose={tut(GESTE.jubel, AUFGEBRACHT, 0.6, -5)} />
    <S
      n="oma"
      blick="links"
      x={1150}
      y={925}
      pose={seite({ oberarm_fern: 112, unterarm_fern: 26, hand_form_fern: 'zeigen' }, AUFGEBRACHT)}
    />
    <S
      n="tierforscherin"
      blick="links"
      x={1400}
      y={900}
      pose={seite({ ...ZEIGT, kopf: 6 }, AUFGEBRACHT)}
    />
    <S n="handwerkerin" x={1610} y={910} pose={tut(GESTE.winken('rechts'), BESORGT, -0.9, -7)} />
    <Laut text="aber! wie? jetzt?" x={760} y={400} groesse={54} dreh={-4} />
  </Saal>
);
/* Der Plan klatscht auf den Tisch */
const Plan = () => {
  const { film, t } = useLage();
  const fern = film ? 1 - stufe(t, 0, 0.18) : 0;
  return (
    <Saal>
      <div
        style={{
          position: 'absolute',
          width: 1920,
          height: 1080,
          transform: fern ? `scale(${1 + 0.7 * fern}) rotate(${-9 * fern}deg)` : undefined,
        }}
      >
        <Bauplan x={960} y={520} mass={1.95} dreh={-2} />
      </div>
    </Saal>
  );
};
/* Nach „Passt, wackelt und hat Luft“ wackelt er wirklich */
const Bau = () => {
  const { film, t, ende } = useLage();
  const seit = film ? t - ende - 0.1 : -1;
  const wackelt = seit > 0 ? 9 * Math.exp(-seit * 3) * Math.sin(seit * 26) : 0;
  return (
    <Saal>
      <S n="lehrer" x={690} y={800} basis={400} pose={tut(GESTE.arme_zu, NEUGIER, 0.7)} />
      <Gerd x={1010} y={925} weg={[wackelt, 0]} mass={2.1} bau={1} ruessel="ab" />
      <Schlauchhaufen x={560} y={985} mass={1.7} />
      <S
        n="handwerkerin"
        blick="links"
        x={1400}
        y={950}
        basis={450}
        pose={seite({ oberarm_fern: 96, unterarm_fern: 20 }, NEUGIER)}
      />
      <S
        n="tierforscherin"
        blick="rechts"
        x={420}
        y={940}
        basis={450}
        pose={seite(ZEIGT, SPRICHT)}
      />
    </Saal>
  );
};
const Anschluss = ({ x = 1220, y = 690, hoehe = 680 }) => (
  <Blick x={x} y={y} hoehe={hoehe}>
    <Vulkanwiese>
      <Gerd x={1010} y={950} mass={2.1} />
      <Kabel d="M1270 760C1330 800 1310 960 1400 968C1480 975 1500 900 1492 820" />
      <P n="oma" blick="rechts" x={1390} y={985} basis={500} pose={seite(REDET, TROCKEN)} />
      <P
        n="bassistin"
        blick="links"
        x={1660}
        y={985}
        basis={500}
        pose={{ ...BASS_SEITE, gesicht: { ...STAUNEN, auf: 0.4 } }}
      />
    </Vulkanwiese>
  </Blick>
);

/* ---------- 4. Alte Zeiten ---------- */

const Wiedersehen = ({ zustand, ruessel = 'hoch', laut = true, kinder, children }) => (
  <Vulkanwiese zustand={zustand}>
    <Kabel d="M1330 790C1400 830 1380 930 1480 936C1560 940 1640 900 1690 830" />
    <Gerd x={1130} y={930} mass={1.75} ruessel={ruessel} />
    {kinder && <Kinder />}
    <P n="oma" blick="links" x={1500} y={925} pose={seite({}, TROCKEN)} />
    <P n="bassistin" blick="links" x={1720} y={940} pose={{ ...BASS_SEITE, gesicht: NEUGIER }} />
    {laut && <Laut text="grrrmmm" x={KRATER.x + 120} y={KRATER.y + 40} groesse={84} dreh={-5} />}
    {children}
  </Vulkanwiese>
);
const Kinder = () => (
  <>
    <Kind art="hund" x={620} y={960} mass={0.36} />
    <Kind art="katze" x={410} y={985} mass={0.48} />
    <Kind art="maeher" x={230} y={950} mass={1.15} />
  </>
);
const Begruessung = () => <Wiedersehen />;
/* Der Rüssel hebt sich mit dem ersten Ton */
const RuesselHoch = () => {
  const { film, t } = useLage();
  return <Wiedersehen ruessel={film ? stufe(t, 0.6, 1.5) : 'hoch'} laut={!film} />;
};
const Verheiratet = ({ x = 1320, y = 700, hoehe = 400 }) => (
  <Blick x={x} y={y} hoehe={hoehe}>
    <Vulkanwiese>
      <P n="oma" blick="rechts" x={1200} y={1060} basis={600} pose={seite({}, TROCKEN)} />
      <P
        n="bassistin"
        blick="links"
        x={1440}
        y={1070}
        basis={600}
        pose={{ ...BASS_SEITE, gesicht: { ...STAUNEN, auf: 0.45 } }}
      />
    </Vulkanwiese>
  </Blick>
);
const VOM_HUND = [
  [0, -400, 60, 0.6],
  [1.1, 0, 0, 1],
  [6.8, 0, 0, 0.95],
];
const Familie = ({ x = 950, y = 690, hoehe = 780, fahrt = VOM_HUND, children }) => (
  <Blick x={x} y={y} hoehe={hoehe} fahrt={fahrt}>
    <Vulkanwiese>
      <Kind art="hund" x={560} y={975} mass={0.55} />
      <Kind art="katze" x={880} y={990} mass={0.72} />
      <Kind art="maeher" x={1160} y={985} mass={1.75} />
      <P n="crew-3" blick="links" x={1370} y={960} basis={480} pose={seite(REDET, SPRICHT)} />
      <P n="kind-1" blick="links" x={1530} y={965} basis={480} pose={seite({}, FREUDE)} />
      {children}
    </Vulkanwiese>
  </Blick>
);

/* ---------- 5. Warum fragt er nicht nach mir? ---------- */

const POSE = {
  oberarm_links: 70,
  unterarm_links: 60,
  oberarm_rechts: 42,
  unterarm_rechts: -96,
  hand_form_rechts: 'faust',
  kopf: 5,
};
/** Er erscheint aus dem Nichts wie eine Heiligenfigur: fester Strahlenkranz, Wölkchen unter den Füßen */
const Erscheinung = () => {
  const { film, t } = useLage();
  const da = film ? feder((t - 0.3) * 0.7) : 1;
  return (
    <Blick x={960} y={600} hoehe={700}>
      <Vulkanwiese>
        <div
          style={{
            position: 'absolute',
            width: 1920,
            height: 1080,
            transformOrigin: '960px 610px',
            transform: film ? `translateY(${5 * Math.sin(t * 1.8)}px) scale(${da})` : undefined,
          }}
        >
          <Flaeche>
            <g
              transform={`translate(960 610) rotate(${film ? 5 * t : 0})`}
              stroke="#0b1113"
              strokeWidth={5}
              strokeLinejoin="round"
            >
              {Array.from({ length: 22 }, (_, i) => {
                const w = (i / 22) * Math.PI * 2 + 0.04 * Math.sin(i * 5);
                const lang = (i % 2 ? 300 : 385) + 16 * Math.sin(i * 7);
                const an = (d, l) => `${Math.cos(w + d) * l * 0.82} ${Math.sin(w + d) * l}`;
                return (
                  <path
                    key={i}
                    d={`M${an(-0.11, 190)}L${an(0.015, lang)}L${an(0.11, 190)}Z`}
                    fill={i % 2 ? '#F6CF73' : '#E9B628'}
                  />
                );
              })}
              <path
                d="M-6 -262C96 -266 172 -148 170 -6C172 142 92 258 2 262C-98 260 -172 138 -170 -2C-170 -146 -98 -260 -6 -262Z"
                fill="#243f86"
              />
              <path
                d="M-4 -238C80 -240 148 -134 148 -4C148 128 82 236 2 238C-84 236 -150 126 -148 -4C-148 -134 -82 -238 -4 -238Z"
                fill="none"
                stroke="#E9B628"
                strokeWidth={6}
              />
            </g>
          </Flaeche>
          <P
            n="sickelzahn"
            x={960}
            y={850}
            basis={490}
            pose={{
              oberarm_links: 22,
              unterarm_links: 104,
              oberarm_rechts: 22,
              unterarm_rechts: 104,
              kopf: 7,
              gesicht: { strahlen: 1, lid: 0.25, blick_y: -1, braue: 0.8, winkel: 0.5 },
            }}
          />
          <Flaeche>
            <path
              d="M806 872C784 868 780 840 804 834C808 812 842 808 854 824C872 806 904 812 910 830C930 814 962 818 970 834C988 816 1022 818 1030 834C1052 818 1084 826 1086 846C1112 846 1118 872 1096 880C1070 892 1040 882 1020 888C980 898 950 884 926 890C888 896 850 886 806 872Z"
              fill="#d8dfe3"
              stroke="#0b1113"
              strokeWidth={5}
              strokeLinejoin="round"
            />
            <path
              d="M830 866Q850 852 872 862M930 872Q956 856 982 868M1030 866Q1050 854 1070 862"
              fill="none"
              stroke="#8b99a3"
              strokeWidth={4}
              strokeLinecap="round"
            />
          </Flaeche>
        </div>
        <Laut text="aaaah" x={1240} y={420} groesse={74} dreh={-8} />
      </Vulkanwiese>
    </Blick>
  );
};
const Auftritt = ({ children }) => (
  <Vulkanwiese>
    <P n="pfauenfigur" blick="rechts" x={400} y={900} pose={seite({}, MIES)} />
    <P n="spiegelfigur" blick="links" x={850} y={900} pose={seite({}, MIES)} />
    {/* Er wirft sich vor dem Vulkan in Pose: Von hinten sieht man, dass er hohl ist */}
    <P n="sickelzahn" blick="hinten" x={620} y={960} basis={480} pose={POSE} />
    <Gerd x={1290} y={930} mass={1.6} />
    <P n="oma" blick="links" x={1610} y={930} pose={seite({}, TROCKEN)} />
    {children ?? <Laut text="grrrm?" x={KRATER.x + 120} y={KRATER.y + 40} groesse={84} dreh={-5} />}
  </Vulkanwiese>
);
/* Quer über die Wiese, zwischen Kamera und Sickelzahn hindurch */
const Hineingeplatzt = () => {
  const { film, t, nummer } = useLage();
  const faehrt = film && nummer === 41 ? 1750 * (1 - stufe(t, -0.9, 1.5)) : 0;
  const ruettelt = film ? 1.6 * Math.sin(t * 38) : 0;
  return (
    <Auftritt>
      <Autoproll
        name="limousine"
        x={760}
        y={1075}
        weg={[faehrt, ruettelt]}
        hoehe={640}
        licht={LICHT}
      />
      <Laut text="bumm bumm bumm" x={1130} y={1010} groesse={60} dreh={-6} />
    </Auftritt>
  );
};
const Geschirr = ({ x = 1010, y = 650, hoehe = 340 }) => (
  <Blick x={x} y={y} hoehe={hoehe}>
    <Vulkanwiese>
      <P
        n="sickelzahn"
        blick="rechts"
        x={870}
        y={985}
        basis={540}
        pose={seite(REDET, { strahlen: 1, auf: 0.35, braue: 0.9, lid: -0.2 })}
      />
      <P n="oma" blick="links" x={1160} y={990} basis={540} pose={seite({}, TROCKEN)} />
    </Vulkanwiese>
  </Blick>
);
/* Der Bürgermeister in Panik: erst wehrt er mit beiden Händen ab, dann winkt er und will Ruhe */
const PANIK = { braue: 1, zorn: -1, lid: -0.6, auf: 0.8, zaehne: 0.9, winkel: -1.8 };
const ABWEHR = tut(
  { oberarm_links: 62, unterarm_links: 74, oberarm_rechts: 62, unterarm_rechts: 74 },
  PANIK,
  0.9,
  4,
);
const SCHWEIGEN = tut(
  { ...GESTE.hand_am_mund, oberarm_links: 96, unterarm_links: 58, hand_form_rechts: 'zeigen' },
  { ...PANIK, auf: 0.55, rund: 0.6 },
  0.9,
  -6,
);
const Euter = ({ x = 930, y = 680, hoehe = 690, schweigt }) => (
  <Blick x={x} y={y} hoehe={hoehe}>
    <Vulkanwiese>
      <Gerd x={1010} y={950} mass={2.1} ruessel="hoch" />
      <P
        n="sickelzahn"
        blick="links"
        x={1330}
        y={985}
        basis={500}
        pose={seite({ ...ZEIGT, oberarm_fern: 26 }, { ...STAUNEN, auf: 0.5, zorn: 0.6 })}
      />
      <P n="buergermeister" x={500} y={1000} basis={500} pose={schweigt ? SCHWEIGEN : ABWEHR} />
    </Vulkanwiese>
  </Blick>
);
const SchnelleFinger = () => (
  <Blick x={1362} y={752} hoehe={105}>
    <Vulkanwiese>
      <P n="bassistin" blick="links" x={1420} y={985} basis={520} pose={BASS_SEITE} />
    </Vulkanwiese>
  </Blick>
);

/* Die Handwerkerin baut jede Zusage über den Bass nach, nur diese nicht */
const KannFliegen = () => (
  <Blick x={975} y={680} hoehe={250}>
    <Vulkanwiese>
      <Gerd x={900} y={960} mass={1.9} />
      <P
        n="handwerkerin"
        x={1010}
        y={985}
        basis={520}
        pose={tut(GESTE.arme_zu, { braue: -0.3, lid: 0.45, winkel: -0.8, auf: 0.1 }, 0.9)}
      />
    </Vulkanwiese>
  </Blick>
);

/** Ein Ton als Welle: ein Band, das vom Bass weg breiter wird und stärker ausschlägt; zeit lässt sie wandern */
const welle = ({ von: [x1, y1], bis: [x2, y2], bogen = 2.6, zeit = 0 }) => {
  const lang = Math.hypot(x2 - x1, y2 - y1);
  const [ex, ey] = [(x2 - x1) / lang, (y2 - y1) / lang];
  const kante = (seite) =>
    Array.from({ length: 49 }, (_, i) => {
      const t = i / 48;
      const aus =
        Math.sin(t * bogen * Math.PI * 2 - zeit * 11) * (6 + 34 * t) + 3 * Math.sin(t * 17 + x1);
      const quer = aus + seite * (4 + 19 * t);
      return `${(x1 + ex * lang * t - ey * quer).toFixed(1)} ${(y1 + ey * lang * t + ex * quer).toFixed(1)}`;
    });
  return `M${[...kante(-1), ...kante(1).reverse()].join('L')}Z`;
};
/* Abgefahrene Riffs: schräge Kamera vor dem Berg, die Töne schlagen als Wellen aus dem Bass */
const Riffs = () => {
  const { film, t } = useLage();
  const kippt = film ? -7 + 2.4 * Math.sin(t * 5.2) : -7;
  const waechst = film ? feder(t * 0.8) : 1;
  return (
    <div style={{ position: 'absolute', inset: 0, transform: `rotate(${kippt}deg) scale(1.2)` }}>
      <Blick x={715} y={690} hoehe={440}>
        <Vulkanwiese>
          <Flaeche>
            <g transform="translate(140 262) scale(0.8)">
              {[
                { von: [650, 650], bis: [262, 410], farbe: '#D8431A' },
                { von: [770, 566], bis: [1160, 290], farbe: '#F6CF73' },
                { von: [630, 716], bis: [214, 700], farbe: '#F6CF73' },
                { von: [790, 660], bis: [1240, 590], farbe: '#D8431A' },
              ].map(({ farbe, ...lauf }) => (
                <path
                  key={lauf.von}
                  d={welle({
                    von: lauf.von,
                    bis: lauf.von.map((v, i) => v + (lauf.bis[i] - v) * Math.max(0.05, waechst)),
                    zeit: film ? t : 0,
                  })}
                  fill={farbe}
                  stroke="#07100c"
                  strokeWidth={5}
                  strokeLinejoin="round"
                />
              ))}
            </g>
          </Flaeche>
          <P
            n="bassistin"
            x={705}
            y={1010}
            basis={640}
            pose={{
              spiel: { griff: 0.95, schlag: -1 },
              kopf: -14 + (film ? 11 * Math.sin((t * Math.PI * 2) / 0.6) : 0),
              gesicht: { braue: -0.2, zorn: 0.9, lid: 0.6, auf: 0.9, zaehne: 1, winkel: 0.6 },
            }}
          />
          <Laut text="dugga" x={420} y={600} groesse={50} dreh={-14} />
          <Laut text="djent" x={835} y={815} groesse={44} dreh={4} />
          <Laut name="dugga2" text="dugga" x={440} y={815} groesse={38} dreh={8} />
        </Vulkanwiese>
      </Blick>
    </div>
  );
};

/* ---------- 6. Ein Fisch, seit der Eiszeit ---------- */

const BASSGRIFF = {
  oberarm_links: 40,
  unterarm_links: 100,
  hand_form_links: 'faust',
  oberarm_rechts: 26,
  unterarm_rechts: -70,
};
const Entreissen = ({ x = 1240, y = 690, hoehe = 620 }) => (
  <Blick x={x} y={y} hoehe={hoehe}>
    <Vulkanwiese zustand="glut" maar>
      <P n="oma" blick="rechts" x={880} y={960} basis={490} pose={seite({}, STAUNEN)} />
      <P
        n="sickelzahn"
        x={1180}
        y={970}
        basis={500}
        pose={{ ...BASSGRIFF, gesicht: { strahlen: 1, auf: 0.4, zorn: 0.5, blick_x: -0.6 } }}
      />
      <Beute x={1180} y={970} hoehe={500} />
      <P
        n="bassistin"
        blick="links"
        x={1480}
        y={970}
        basis={490}
        pose={seite({ oberarm_fern: 86, unterarm_fern: 20 }, { ...STAUNEN, auf: 0.5 })}
      />
      <Laut text="hum ta ta" x={1215} y={625} groesse={36} dreh={-3} />
    </Vulkanwiese>
  </Blick>
);
const EinTon = ({ x = 1180, y = 640, hoehe = 360 }) => (
  <Blick x={x} y={y} hoehe={hoehe}>
    <Vulkanwiese zustand="glut" maar>
      <P n="oma" blick="rechts" x={960} y={960} basis={520} pose={seite({}, TROCKEN)} />
      <P
        n="sickelzahn"
        x={1250}
        y={970}
        basis={520}
        pose={{ ...BASSGRIFF, gesicht: { strahlen: 1, auf: 0.1, braue: 1, blick_x: -1 } }}
      />
      <Beute x={1250} y={970} hoehe={520} />
      <Laut text="plimm" x={1330} y={590} groesse={36} dreh={-6} />
    </Vulkanwiese>
  </Blick>
);
/** Das Ungeheuer im Film: taucht auf (52), rückt näher (53, 56), holt sich das Fischstäbchen und taucht ab (59) */
const HAPPS = 0.42;
const WASSER = 'polygon(0 -200px, 1920px -200px, 1920px 772px, 0 772px)';
/** Einstellung 59: Es holt das Stäbchen, hält damit kurz inne und taucht dann ab */
const greift = ({ t, dauer, saetze }) => {
  const beisst = saetze[0][4] + 0.05;
  const hin = stufe(t, beisst, beisst + HAPPS);
  const zurueck = stufe(t, beisst + HAPPS + 0.05, beisst + 1);
  const weg = stufe(t, saetze[1][4] + 0.05, dauer + 0.3);
  return {
    hat: t > beisst + HAPPS,
    dx: -300 * hin + 160 * zurueck,
    dy: 58 * (hin - zurueck) + 420 * weg,
  };
};
const Ungeheuer = () => {
  const { film, t, dauer, nummer, laut, saetze } = useLage();
  let [dx, dy] = [0, 0];
  if (film) {
    dy = 6 * Math.sin(t * 1.3) - 12 * laut('ungeheuer');
    if (nummer === 52) dy += 210 * (1 - stufe(t, 0.1, 0.9));
    if (nummer === 53) dx = -34 * stufe(t, 0, 0.4);
    if (nummer === 56) dx = -60 * stufe(t, 1.2, 2.6);
    if (nummer === 59) {
      const griff = greift({ t, dauer, saetze });
      dx = griff.dx;
      dy += griff.dy;
    }
  }
  return (
    <div
      style={{
        position: 'absolute',
        width: 1920,
        height: 1080,
        clipPath: film ? WASSER : undefined,
      }}
    >
      <Element name="ungeheuer" x={1720} y={740} weg={[dx, dy]} mass={0.98} spiegeln />
    </div>
  );
};
const Maar = ({ children }) => (
  <Vulkanwiese maar>
    <Ungeheuer />
    {children}
  </Vulkanwiese>
);
/** Alle lehnen sich vor dem Ungeheuer zurück, weg vom Wasser */
const Erschrocken = () => {
  const { film, t, nummer } = useLage();
  const zurueck = film && nummer === 53 ? stufe(t, 0.1, 0.42) : 1;
  return [
    ['wirtin', 545, 860, 370, GESTE.haende_am_mund, -9],
    ['schlagzeuger', 870, 845, 345, GESTE.arme_zu, -8],
    ['handwerkerin', 740, 850, 365, GESTE.hand_am_mund, -10],
    ['saengerin', 500, 965, 430, GESTE.haende_am_mund, -10],
    ['buergermeister', 640, 930, 420, GESTE.haende_am_mund, -8],
    ['bassistin', 885, 930, 420, GESTE.hand_am_mund, -11],
  ].map(([n, x, y, basis, geste, dreh]) => (
    <P
      key={n}
      n={n}
      x={x}
      y={y}
      weg={[46 * (1 - zurueck), 0]}
      basis={basis}
      neigung={dreh * zurueck}
      pose={tut(geste, BESORGT, 1, -4)}
    />
  ));
};
/** Vor Angst schlottert er, der Bass mit ihm */
const useSchlottern = () => {
  const { film, t } = useLage();
  return film ? [2.4 * Math.sin(t * 52), 1.1 * Math.sin(t * 67)] : [0, 0];
};
const Forderung = () => {
  const schlottert = useSchlottern();
  return (
    <Maar>
      <Erschrocken />
      <P
        n="sickelzahn"
        x={1010}
        y={960}
        weg={schlottert}
        basis={440}
        pose={{ ...BASSGRIFF, kopf: -7, gesicht: { ...ANGST, blick_x: 1 } }}
      />
      <Beute x={1010} y={960} weg={schlottert} hoehe={440} />
      <P
        n="sparkassenleitung"
        blick="vorn"
        x={760}
        y={950}
        basis={440}
        pose={tut(HAELT_BRETT, SPRICHT, 0.9)}
        haelt={BRETT(0.72)}
      />
      <Gerd x={290} y={930} mass={1.2} />
    </Maar>
  );
};
/** Eben wollte er noch der Gerd sein */
const NichtGerd = ({ x = 1400, y = 610, hoehe = 480 }) => (
  <Blick x={x} y={y} hoehe={hoehe}>
    <Maar>
      <P
        n="sickelzahn"
        x={1330}
        y={950}
        basis={470}
        pose={tut(ABWEHR, { ...ANGST, auf: 0.7 }, 1, -8)}
      />
    </Maar>
  </Blick>
);
/** Das Ungeheuer hat ihn an der Hand, er baumelt über dem Wasser; das Maul liegt vor der Hand */
const Biss = ({ x = 1600, y = 600, hoehe = 480 }) => {
  const { film, t } = useLage();
  const baumelt = film ? Math.sin(t * 2.6) : 0;
  return (
    <Blick x={x} y={y} hoehe={hoehe}>
      <Maar>
        <P
          n="sickelzahn"
          x={1475}
          y={802}
          weg={[-7 * baumelt, film ? 6 * Math.sin(t * 1.3) : 0]}
          neigung={film ? 1.6 * baumelt : undefined}
          basis={470}
          schatten={false}
          pose={tut(ABWEHR, { ...ANGST, auf: 0.8 }, 1, 8)}
        />
        <div
          style={{
            position: 'absolute',
            width: 1920,
            height: 1080,
            clipPath: 'polygon(1600px 300px, 1920px 300px, 1920px 600px, 1600px 545px)',
          }}
        >
          <Ungeheuer />
        </div>
        <Laut text="klirr" x={1400} y={440} groesse={54} dreh={-10} />
      </Maar>
    </Blick>
  );
};
/** Er ist der Teller: Das Fischstäbchen kommt an der Gabel und bleibt auf seiner Tolle liegen */
const Angerichtet = ({ x = 1370, y = 640, hoehe = 500, serviert = true }) => {
  const { film, t, dauer, saetze } = useLage();
  // Die Gabel hebt sich ins Bild; danach landet das Stäbchen, bis das Ungeheuer es holt
  const hebt = film && !serviert ? 250 * (1 - stufe(t, 0.1, 0.7)) : 0;
  const faellt = film && serviert ? -70 * (1 - stufe(t, 0, 0.2)) : 0;
  const griff = film && serviert ? greift({ t, dauer, saetze }) : {};
  // Danach steckt es im Maul und geht mit unter
  const mit = griff.hat ? [griff.dx + 300, griff.dy - 58] : [0, faellt];
  return (
    <Blick x={x} y={y} hoehe={hoehe}>
      <Maar>
        <P
          n="wirtin"
          x={serviert ? 1090 : 990}
          y={940}
          weg={[0, hebt]}
          basis={470}
          pose={tut(serviert ? GESTE.zeigen('links') : GESTE.hoch('links'), FREUDE, 0.8)}
          haelt={
            serviert ? undefined : { hand: 'hand_links', inhalt: <R.Fischstaebchen mass={0.7} /> }
          }
        />
        <P
          n="sickelzahn"
          x={1300}
          y={950}
          basis={470}
          pose={tut({}, { braue: -0.4, lid: 0.3, winkel: -2 }, 1, 0)}
        />
        {serviert && (
          <div
            style={{
              position: 'absolute',
              width: 1920,
              height: 1080,
              clipPath: griff.hat ? WASSER : undefined,
            }}
          >
            <Fischstaebchen gabel={false} x={1303} y={650} weg={mit} mass={0.75} dreh={-4} />
          </div>
        )}
      </Maar>
    </Blick>
  );
};

/* ---------- 7. Alt geworden ---------- */

const Abgefallen = ({ x = 1210, y = 690, hoehe = 760 }) => {
  const { film, t, nummer } = useLage();
  // Im Detail fällt er gerade erst ins Bild und springt noch einmal
  const hoch =
    !film || nummer !== 60
      ? 0
      : t < 0.45
        ? 300 * (1 - (t / 0.45) ** 2)
        : 30 * Math.exp(-(t - 0.45) * 5) * Math.abs(Math.sin((t - 0.45) * 12));
  return (
    <Blick x={x} y={y} hoehe={hoehe}>
      <Wiedersehen ruessel="ab" laut={false}>
        <Schlauchhaufen x={800} y={950} weg={[0, -hoch]} mass={1.5} />
      </Wiedersehen>
    </Blick>
  );
};
const Blicke = ({ x = 1130, y = 680, hoehe = 480 }) => (
  <Blick x={x} y={y} hoehe={hoehe}>
    <Vulkanwiese zustand="glut">
      {[
        ['buergermeister', 850, 960, 6, GESTE.haende_am_mund, 0.5],
        ['handwerkerin', 990, 960, -5, GESTE.arme_zu, -0.4],
        ['bassistin', 1140, 965, 4, GESTE.hand_am_mund, -0.8],
        ['saengerin', 1285, 960, -6, GESTE.augen_zu, -0.8],
        ['schlagzeuger', 1440, 940, 0, GESTE.arme_zu, -1],
      ].map(([n, x, y, kopf, geste, blick]) => (
        <P
          key={n}
          n={n}
          x={x}
          y={y}
          basis={n === 'schlagzeuger' ? 420 : 470}
          pose={tut(geste, { ...ANGST, lid: -0.5 }, blick, kopf)}
        />
      ))}
    </Vulkanwiese>
  </Blick>
);
const Stille = ({ x = 600, y = 300, hoehe = 600 }) => (
  <Blick x={x} y={y} hoehe={hoehe}>
    <Vulkanwiese zustand="glut" />
  </Blick>
);
const Uebersetzung = ({ x = 1180, y = 600, hoehe = 330 }) => (
  <Blick x={x} y={y} hoehe={hoehe}>
    <Vulkanwiese>
      <P
        n="oma"
        x={1190}
        y={1010}
        basis={620}
        pose={tut({}, { braue: 0.6, lid: 0.15, winkel: 0.5, auf: 0.3 }, -0.6, 4)}
      />
    </Vulkanwiese>
  </Blick>
);
const Schluss = () => (
  <Blick x={1560} y={705} hoehe={320}>
    <Vulkanwiese>
      <Kabel d="M1220 790C1300 830 1290 930 1400 936C1500 940 1600 900 1690 850" />
      <Gerd x={1020} y={930} mass={1.75} ruessel="ab" />
      <Schlauchhaufen x={690} y={975} mass={1.2} />
      <P n="oma" blick="rechts" x={1420} y={930} pose={seite(REDET, TROCKEN)} />
      <P n="bassistin" blick="links" x={1700} y={940} pose={{ ...BASS_SEITE, gesicht: SPRICHT }} />
    </Vulkanwiese>
  </Blick>
);
/** Er verstummt: Glut aus, Deckel drauf, er schläft */
const Eingeschlafen = () => {
  const { film, t } = useLage();
  const schlaeft = film ? stufe(t, 0.3, 1.3) : 1;
  return (
    <Blick x={640} y={330} hoehe={620}>
      {schlaeft < 1 && <Vulkanwiese />}
      <div style={{ position: 'absolute', inset: 0, opacity: schlaeft }}>
        <Vulkanwiese zustand="schlaf">
          <Laut text="chrrr" x={KRATER.x + 95} y={KRATER.y + 10} groesse={60} dreh={-12} />
        </Vulkanwiese>
      </div>
    </Blick>
  );
};
const Jubel = () => (
  <Vulkanwiese zustand="schlaf">
    <Kinder />
    <P n="lehrer" x={1230} y={850} pose={tut(GESTE.jubel, FREUDE, -0.4, 5)} />
    <P n="wirtin" x={1390} y={845} pose={tut(GESTE.hoch('links'), FREUDE, 0.6, -5)} />
    <P n="buergermeister" x={1560} y={850} pose={tut(GESTE.jubel, FREUDE, -0.6, -4)} />
    <P n="gitarrist" x={1770} y={860} pose={tut(GESTE.hoch('rechts'), FREUDE, -0.8, 4)} />
    <Gerd x={1010} y={930} mass={1.6} ruessel="ab" />
    <P n="feuerwehrfrau" x={1330} y={955} pose={tut(GESTE.winken('links'), FREUDE, -0.8, -6)} />
    <P n="saengerin" x={1480} y={985} pose={tut(GESTE.klatschen, FREUDE, 0.4, 6)} />
    <P n="oma" x={1640} y={970} pose={tut(GESTE.huefte('links'), FREUDE, -0.5, 4)} />
    <P n="handwerkerin" x={1800} y={985} pose={tut(GESTE.hoch('rechts'), FREUDE, -0.8, -5)} />
  </Vulkanwiese>
);

/* ---------- 8. Oben am Krater ---------- */

/** Der Kraterrand aus der Nähe; was in `darin` steht, verschwindet hinter dem vorderen Rand */
const Rand = ({ x = KRATER.x, y = 90, hoehe = 250, darin, children }) => (
  <Blick x={x} y={y} hoehe={hoehe}>
    <Vulkanwiese zustand={darin ? 'wach' : 'schlaf'} rauch={false}>
      <Gestein warm={!!darin} />
      {darin && <Schlund />}
      {children}
      {darin && (
        <div
          style={{
            position: 'absolute',
            width: 1920,
            height: 1080,
            clipPath:
              'polygon(0 -300px, 1920px -300px, 1920px 98px, 632px 98px, 600px 107px, 560px 110px, 520px 107px, 488px 98px, 0 98px)',
          }}
        >
          {darin}
        </div>
      )}
    </Vulkanwiese>
  </Blick>
);
const Oben = (ausschnitt) => (
  <Rand {...ausschnitt}>
    <Muff figur="breider-muff" bild="ratlos_halb_rechts" x={522} y={94} mass={0.17} />
    <Muff bild="meckert_halb_links" x={616} y={94} mass={0.18} />
  </Rand>
);
/** Aufstampfen: Höhe 0 bis 1 über dem Deckel, ein Sprung dauert `takt` Sekunden */
export const TAKT = { muff: 0.48, 'breider-muff': 0.64 };
const Stampfen = () => {
  const { film, t, dauer, saetze } = useLage();
  if (!film)
    return (
      <Gestampft
        breit={{ y: 100, quetsch: 0.72, dreh: -9 }}
        klein={{ y: 44, quetsch: 1.2, dreh: 14 }}
      />
    );
  const wut = 0.45 + 0.55 * (t / dauer);
  const hub = (figur) => Math.abs(Math.sin((Math.PI * t) / TAKT[figur]));
  // De breide Muff bleibt stehen, sobald er merkt, dass es wackelt
  const [, , , von, bis] = saetze[0];
  const steht = stufe(t, von - 0.15, von) - stufe(t, bis + 0.1, bis + 0.3);
  const [k, b] = [hub('muff'), hub('breider-muff') * (1 - steht)];
  const bebt = 1.2 * Math.sin(t * 50) * stufe(t, von - 0.4, von);
  return (
    <Gestampft
      anteil={stufe(t, 0.5, dauer - 0.4)}
      breit={{ y: 100 + bebt - 26 * wut * b, quetsch: 0.8 + 0.25 * b, dreh: -9 * b }}
      klein={{ y: 100 + bebt - 50 * wut * k, quetsch: 0.75 + 0.45 * k, dreh: 14 * k }}
    />
  );
};
const Gestampft = ({ breit, klein, anteil }) => (
  <Rand>
    <Risse anteil={anteil} />
    <Muff figur="breider-muff" bild="meckert_vorn" x={524} mass={0.17} {...breit} />
    <Muff bild="meckert_vorn" x={616} mass={0.18} {...klein} />
  </Rand>
);
/* Der Kleine stürzt sofort hinunter, der Breite steckt fest, sagt seinen Satz und sackt dann weg */
const Fallen = () => {
  const { film, t, ende } = useLage();
  const stuerzt = film ? -40 + 190 * Math.min(1, t / 0.7) ** 2 : 0;
  const sackt = film ? -34 + 4 * Math.sin(t * 9) + 150 * stufe(t, ende, ende + 0.55) : 0;
  return (
    <Rand
      darin={
        <>
          <Muff
            figur="breider-muff"
            bild="ertappt_vorn"
            x={540}
            y={126}
            weg={[0, sackt]}
            mass={0.15}
            dreh={film ? 8 + 5 * Math.sin(t * 5) : 24}
          />
          <Muff
            bild="ertappt_vorn"
            x={596}
            y={40}
            weg={[0, stuerzt]}
            mass={0.18}
            dreh={film ? -20 - 220 * t : -150}
          />
        </>
      }
    />
  );
};
/* Er würgt wie eine Katze: Der ganze Berg reckt sich und kippt nach vorn */
const Wuergen = () => {
  const lage = useLage();
  const k = lage.film ? grollt(lage) / 1.6 : 1;
  return (
    <Blick x={690} y={320} hoehe={640}>
      <Vulkanwiese
        zustand="glut"
        rauch={false}
        haltung={`skewX(${-9 * k}deg) scale(${1 - 0.05 * k}, ${1 + 0.04 * k})`}
      >
        <Laut text="hhk" x={800} y={262} groesse={44} dreh={-8} />
        <Laut name="hhk2" text="hhk" x={850} y={190} groesse={58} dreh={-4} />
        <Laut text="hhhrrrk" x={800} y={112} groesse={72} dreh={-5} />
      </Vulkanwiese>
    </Blick>
  );
};
/* Beide Muffs, nass zum Knäuel gerollt. Sie fliegen auf die Kamera zu, deshalb sind sie größer als der Krater */
const Ausgespuckt = () => {
  const { film, t } = useLage();
  const hoch = useFormat() === 'hoch';
  const u = film ? stufe(t, 0.03, 0.42) : 1;
  /** Aus dem Krater an den gezeichneten Ort, danach treibt er langsam weiter */
  const flug = (x, y, k) => {
    const [vx, vy] = [KRATER.x - x, KRATER.y - y];
    const weiter = -0.3 * Math.max(0, t - 0.42);
    return [((1 - u + weiter) * vx) / k, ((1 - u + weiter) * vy) / k];
  };
  const dreht = film ? 45 * t : 0;
  return (
    <Rand x={575} y={140} hoehe={280} darin={<></>}>
      <R.Schleim x={568} y={98} mass={0.5 * (0.3 + 0.7 * u)} />
      <Muff
        figur="breider-muff"
        bild="ertappt_vorn"
        x={462}
        y={192}
        weg={film ? (hoch ? flug(552, 335, 1) : flug(462, 192, 1)) : undefined}
        mass={0.24 * (0.3 + 0.7 * u)}
        quetsch={1.85}
        dreh={-32 - dreht}
      />
      <Muff
        bild="ertappt_vorn"
        x={700}
        y={126}
        weg={film ? (hoch ? flug(634, 96, 0.8) : flug(700, 126, 1)) : undefined}
        mass={0.27 * (0.3 + 0.7 * u)}
        quetsch={1.25}
        dreh={38 + dreht}
      />
      <Laut text="ptuh!" x={600} y={222} groesse={42} dreh={-8} />
    </Rand>
  );
};
/* Einen Augenblick hängen sie noch in der Luft, dann bleibt nur Staub */
const PAFF = 0.55;
const Aus = () => {
  const { film, t, nummer } = useLage();
  const alter = !film ? 0.42 : nummer === 78 ? 9 : t - PAFF;
  const weit = useFormat() === 'hoch' ? 112 : 140;
  const steigt = film ? [0, -34 * stufe(t, 0, PAFF)] : undefined;
  return (
    <Blick x={640} y={262} hoehe={600}>
      <Vulkanwiese zustand="schlaf">
        {alter < 0 && (
          <>
            <Muff
              figur="breider-muff"
              bild="ertappt_vorn"
              x={KRATER.x - weit}
              y={KRATER.y + 100}
              weg={steigt}
              mass={0.24}
              dreh={-60 - 90 * t}
            />
            <Muff
              bild="ertappt_vorn"
              x={KRATER.x + weit}
              y={KRATER.y + 100}
              weg={steigt}
              mass={0.24}
              dreh={60 + 90 * t}
            />
          </>
        )}
        <Zerstieben
          x={KRATER.x - (film ? weit : 30)}
          y={KRATER.y + (film ? 66 : 20)}
          mass={0.5}
          alter={alter}
          richtung={[-260, film ? -40 : -110]}
          farben={FLUSEN_BREIT}
        />
        <Zerstieben
          x={KRATER.x + (film ? weit : 40)}
          y={KRATER.y + (film ? 66 : 20)}
          mass={0.36}
          alter={alter}
          richtung={[film ? 260 : 460, film ? -50 : -130]}
        />
      </Vulkanwiese>
    </Blick>
  );
};

/** Gemeinsames Schlussbild aller Clips, im Storyboard mit fertig eingeflogener Schrift */
const Schlussbild = () => <Terminbild ab={useLage().film ? 0.3 : -6} />;

/* ---------- Ausschnitte: Gesichter, Hände und Dinge aus den Szenen oben ---------- */

/** Anderer Ausschnitt einer Szene; x, y = Bildmitte, hoehe = sichtbare Höhe in Einheiten der Szene */
const nah = (Szene, x, y, hoehe) => {
  const Bild = () => <Szene x={x} y={y} hoehe={hoehe} />;
  return Bild;
};
/** Dasselbe für Szenen, die sonst in der Totale stehen */
const hinein = (Szene, x, y, hoehe) => {
  const Bild = () => (
    <Blick x={x} y={y} hoehe={hoehe}>
      <Szene />
    </Blick>
  );
  return Bild;
};

const Finger = nah(TieferTon, 1600, 755, 170);
const Lautsprecher = nah(TieferTon, 1890, 700, 210);
const WerWarDas = hinein(Antwort, 1014, 602, 95);
const BinTakt = hinein(Antwort, 1480, 520, 210);
/* Kleiner Schwenk: von der Band hinüber zum Krater, der gerade aufwacht */
/* Kamerafahrt vom Vulkan durch den Ort bis an das Bürgerhaus, ein Weg in drei Ausschnitten */
/** Im Film ist es eine einzige Fahrt über alle drei Einstellungen: Der Ausschnitt schrumpft auf das Bürgerhaus zu */
const useFahrt = () => {
  const { film, t, nummer } = useLage();
  const hoch = useFormat() === 'hoch';
  if (!film) return undefined;
  const ab = DAUER.slice(15, nummer - 1).reduce((s, d) => s + d, 0);
  const u = stufe(ab + t, 0, DAUER[15] + DAUER[16] + DAUER[17]);
  const [x, y, weit] = hoch ? [730, 420, 840] : [800, 400, 760];
  const [zx, zy, eng] = [hoch ? 1552 : 1545, 493, hoch ? 74 : 52];
  const hoehe = weit * (eng / weit) ** u;
  const rest = (hoehe - eng) / (weit - eng);
  return [{ sek: 0, x: zx + (x - zx) * rest, y: zy + (y - zy) * rest, hoehe }];
};
const Fahrt = (ort) => {
  const fahrt = useFahrt();
  return fahrt ? (
    <Ausschnitt {...fahrt[0]} fahrt={fahrt}>
      <Vulkanwiese />
    </Ausschnitt>
  ) : (
    <Blick {...ort}>
      <Vulkanwiese />
    </Blick>
  );
};
const FahrtAb = () => <Fahrt x={800} y={400} hoehe={760} />;
const FahrtOrt = () => <Fahrt x={1230} y={470} hoehe={250} />;
const FahrtHaus = () => <Fahrt x={1545} y={484} hoehe={84} />;
const HINUEBER = [
  [0, 430, 170, 1.2],
  [0.55, 0, 0, 1],
  [3.8, 0, 0, 0.95],
];
/** Hoher, langsamer Bogen vom Deckel bis zum gezeichneten Ort `nach` und weiter: Versatz [x, y] zur Zeit t */
const bogen = ([x, y], t, mass) => {
  const [ab, lang, steil] = [0.45, 2.5, 150];
  const s = Math.max(0, t - ab);
  const [x0, y0] = [x < KRATER.x ? 526 : 622, 95];
  const g = (2 * (y - y0 + steil * lang)) / lang ** 2;
  return [(x0 + ((x - x0) * s) / lang - x) / mass, (y0 - steil * s + (g * s * s) / 2 - y) / mass];
};
const Schwenkziel = () => {
  const { film, t } = useLage();
  const hoch = useFormat() === 'hoch';
  const dreht = film ? stufe(t, 0.45, 2.9) : 1;
  return (
    <Blick x={640} y={280} hoehe={520} fahrt={HINUEBER}>
      <Antwort />
      <Muff
        figur="breider-muff"
        bild="ertappt_vorn"
        x={352}
        y={262}
        weg={film ? (hoch ? bogen([478, 270], t, 0.85) : bogen([352, 262], t, 1)) : undefined}
        mass={0.24}
        dreh={-38 * dreht}
      />
      <Muff
        bild="meckert_vorn"
        x={775}
        y={285}
        weg={film ? bogen(hoch ? [672, 320] : [775, 285], t, 1) : undefined}
        mass={0.24}
        dreh={32 * dreht}
      />
    </Blick>
  );
};
const Abendkurs = () => <OmaKommt x={960} y={628} hoehe={115} ruhig />;
const Mammutauge = nah(Fels, 1250, 700, 250);
const Tropfen = () => {
  const { dx, dy } = rinnt(useLage(), -75, 40);
  return (
    <Blick x={735} y={470} hoehe={190}>
      <Vulkanwiese>
        <Traene x={738 + dx} y={486 + dy} mass={0.95} dreh={-30} />
      </Vulkanwiese>
    </Blick>
  );
};
const Loch = nah(Stuhl, 870, 850, 300);
const EbenEins = hinein(Sitzung, 1390, 630, 135);
const WenBauen = hinein(Sitzung, 480, 590, 150);
const Warum = hinein(Sitzung, 985, 600, 170);
const Kuhgesicht = hinein(Bau, 790, 640, 260);
const Stiefel = nah(Anschluss, 1400, 930, 210);
const HauptsacheTief = nah(Anschluss, 1530, 640, 360);
const Ruessel = hinein(RuesselHoch, 790, 680, 330);
const OmaProfil = nah(Verheiratet, 1205, 655, 140);
const MitWem = nah(Verheiratet, 1430, 695, 140);
const Hund = () => (
  <Familie x={480} y={800} hoehe={350} fahrt={null}>
    <Laut text="miau!" x={300} y={715} groesse={46} dreh={-10} />
  </Familie>
);
const Laecheln = () => (
  <Blick x={965} y={672} hoehe={95}>
    <Vulkanwiese>
      <P
        n="sickelzahn"
        x={960}
        y={1040}
        basis={560}
        pose={{ kopf: 5, gesicht: { strahlen: 1, auf: 0.3, braue: 0.9, blick_x: 0.5 } }}
      />
    </Vulkanwiese>
  </Blick>
);
const Spruch = hinein(Hineingeplatzt, 820, 895, 290);
const OmaGeschirr = nah(Geschirr, 1195, 632, 115);
const EuterNah = nah(Euter, 1210, 820, 290);
const DasIstGerd = nah(Euter, 640, 740, 440);
const Schweigen = () => <Euter x={545} y={738} hoehe={215} schweigt />;
const Zugriff = nah(Entreissen, 1200, 750, 230);
const WelcheSchulden = nah(EinTon, 1246, 603, 105);
const Ungeheuerauge = hinein(Forderung, 1650, 490, 240);
const Angst = hinein(Forderung, 1012, 648, 128);
const Rechnung = hinein(Forderung, 775, 755, 210);
const Gabel = () => <Angerichtet x={1080} y={520} hoehe={230} serviert={false} />;
const AmBoden = nah(Abgefallen, 800, 910, 230);
const DreiGesichter = nah(Blicke, 1145, 690, 410);
const OmaAugen = nah(Uebersetzung, 1190, 610, 72);
/* Reißschwenk vom Jubel hinauf zum Krater: alles verwischt in der Richtung des Schwenks */
const Reissschwenk = () => {
  const { film, t, dauer } = useLage();
  const hoch = useFormat() === 'hoch';
  const [von, bis] = hoch
    ? [
        [0, 760, 280, 0.5],
        [dauer, -150, -220, 0.6],
      ]
    : [
        [0, 580, 260, 0.54],
        [dauer, -290, -230, 0.7],
      ];
  const wisch = film ? 4 + 66 * Math.sin(Math.PI * stufe(t, 0, dauer)) : 70;
  return (
    <>
      <Flaeche>
        <filter id="wisch" x="-20%" y="-5%" width="140%" height="110%">
          <feGaussianBlur stdDeviation={`${wisch} 3`} />
        </filter>
      </Flaeche>
      <div style={{ position: 'absolute', inset: 0, filter: 'url(#wisch)' }}>
        <Blick x={900} y={430} hoehe={560} fahrt={[von, bis]}>
          <Jubel />
        </Blick>
      </div>
    </>
  );
};
/* Schwenk vom Vulkan nach rechts zur Festivalbühne: beide Bilder auf einem Streifen nebeneinander */
const SchwenkFestival = () => {
  const { width, height } = useVideoConfig();
  const { film, t, dauer } = useLage();
  const u = film ? stufe(t, 0, dauer) : 0.552;
  const strecke = film ? width - 10 : width;
  const wisch = film ? 30 * Math.sin(Math.PI * u) : 16;
  return (
    <>
      <Flaeche>
        <filter id="schwenk" x="-5%" y="0" width="110%" height="100%">
          <feGaussianBlur stdDeviation={`${wisch} 0`} />
        </filter>
      </Flaeche>
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
        <div
          style={{
            position: 'absolute',
            width: 2 * width,
            height,
            translate: `${-u * strecke}px 0`,
            filter: 'url(#schwenk)',
          }}
        >
          <div style={{ position: 'absolute', width, height, overflow: 'hidden' }}>
            <Aus />
          </div>
          <div style={{ position: 'absolute', left: width - 10, width, height }}>
            <Terminbild ab={99} />
          </div>
        </div>
      </div>
    </>
  );
};
const JubelNah = hinein(Jubel, 1480, 690, 300);
const MuffWut = nah(Oben, 612, 66, 90);

/* ---------- Fundstücke: nur in den Totalen mit leerem Boden, die Ausschnitte bleiben frei ---------- */

const mitFund = (Szene, stuecke, hell = 0.62) => {
  const Bild = () => (
    <>
      <Szene />
      {stuecke.map((s) => (
        <Fundstueck key={s.name} hell={hell} {...s} />
      ))}
    </>
  );
  return Bild;
};
/* Auf der Wiese liegen von Bild zu Bild dieselben Dinge an derselben Stelle */
const ROLLE = { name: 'klopapier', x: 260, y: 985, mass: 0.42 };
const ENTE = { name: 'ente', x: 730, y: 790, mass: 0.34 };
const GRAETE = { name: 'fischgraete', x: 830, y: 1030, mass: 0.42, dreh: -9 };
const WIESE = [ROLLE, ENTE, GRAETE];
const ProbeWiese = mitFund(ProbeTotale, WIESE);
const AntwortWiese = mitFund(Antwort, WIESE);
const DIELEN = [
  { name: 'gummihuhn', x: 860, y: 1015, mass: 0.5, dreh: -7 },
  { name: 'kassette', x: 1330, y: 1015, mass: 0.34, dreh: 8 },
];
const SitzungSaal = mitFund(Sitzung, DIELEN, 0.5);
const BauSaal = mitFund(Bau, DIELEN, 0.5);
const BegruessungWiese = mitFund(Begruessung, WIESE);
const AuftrittWiese = mitFund(Auftritt, WIESE);
const HineingeplatztWiese = mitFund(Hineingeplatzt, [ROLLE]);
/* Am Maar liegt, was vom letzten Fisch übrig ist */
const ForderungMaar = mitFund(Forderung, [
  { ...GRAETE, x: 1330, y: 1000 },
  { name: 'badelatschen', x: 560, y: 1015, mass: 0.36, dreh: 12 },
]);
const JubelWiese = mitFund(Jubel, [
  { ...ROLLE, y: 1050 },
  { ...ENTE, x: 480, y: 740, mass: 0.3 },
]);

/* ---------- Hochformat: Ausschnitt und Aufstellung je Einstellung, siehe hochformat.jsx ---------- */

const GANZ = { ganz: true, blick: [560, 540, 1080] };
const HALLE = { ganz: true, blick: [960, 540, 1080] };
const FUND = { klopapier: [310, 1046], ente: [640, 700, 0.9], fischgraete: [470, 1056] };
const BAND = {
  boxenturm: [775, 740, 0.95],
  schlagzeuger: [440, 770],
  bassdrum: [440, 785],
  gitarrist: [350, 960],
  saengerin: [560, 1010],
  bassistin: [735, 960],
};
const GRUSS = {
  gerd: [560, 880, 0.72],
  oma: [660, 1040],
  bassistin: [795, 1045],
  schlauch: [390, 1010, 0.7],
};
const GRUSS_KABEL = 'M690 800C740 830 700 900 760 930C800 940 820 900 800 870';
const HOCH = new Map([
  [ProbeWiese, { ...GANZ, orte: { ...BAND, ...FUND } }],
  [AntwortWiese, { ...GANZ, orte: { ...BAND, ...FUND, grrrmmm: [622, 190, 0.46] } }],
  [
    Schwenkziel,
    {
      blick: [560, 290, 620],
      orte: {
        'breider-muff': [478, 270, 0.85],
        muff: [672, 320],
        grrrmmm: [594, 170, 0.26],
      },
    },
  ],
  [
    OmaKommt,
    {
      blick: [1085, 690, 640],
      orte: { oma: [985, 950], saengerin: [1165, 950], gitarrist: [1262, 900, 0.95] },
    },
  ],
  [BinTakt, { blick: [1480, 497, 230] }],
  [Abendkurs, { blick: [950, 628, 150] }],
  [
    WieDeathMetal,
    { blick: [1035, 650, 480], orte: { schlagzeuger: [958, 1010], oma: [1116, 1020] } },
  ],
  [Fels, { blick: [1130, 540, 1080], orte: { felsbild: [1130, 880, 0.82], oma: [950, 1050] } }],
  [Sodbrennen, { blick: [985, 680, 560], orte: { oma: [880, 1020] } }],
  [FahrtAb, { blick: [730, 420, 840] }],
  [FahrtHaus, { blick: [1552, 484, 104] }],
  [
    SitzungSaal,
    {
      ...HALLE,
      orte: {
        wirtin: [880, 780],
        sparkassenleitung: [1040, 780],
        lehrer: [730, 790],
        buergermeister: [735, 930],
        feuerwehrfrau: [900, 920],
        oma: [1070, 960],
        tierforscherin: [1200, 930],
        handwerkerin: [860, 1050],
        'aber! wie? jetzt?': [700, 128, 0.85],
        gummihuhn: [1120, 1046],
        kassette: [700, 1040],
      },
    },
  ],
  [EbenEins, { blick: [1402, 632, 170] }],
  [Plan, HALLE],
  [
    BauSaal,
    {
      ...HALLE,
      orte: {
        lehrer: [780, 800],
        gerd: [980, 900, 0.62],
        schlauch: [960, 1040, 0.7],
        handwerkerin: [1170, 1020],
        tierforscherin: [745, 1030],
        gummihuhn: [1060, 1056],
        kassette: [860, 1056],
      },
    },
  ],
  [HauptsacheTief, { blick: [1525, 690, 500], orte: { oma: [1445, 985], bassistin: [1605, 985] } }],
  [Ruessel, { blick: [880, 700, 640] }],
  [
    BegruessungWiese,
    { ...GANZ, kabel: GRUSS_KABEL, orte: { ...GRUSS, ...FUND, grrrmmm: [622, 118, 0.46] } },
  ],
  [
    Riffs,
    {
      blick: [712, 690, 760],
      orte: { dugga: [580, 500], djent: [728, 890, 0.8], dugga2: [540, 905] },
    },
  ],
  [Verheiratet, { blick: [1330, 720, 520], orte: { oma: [1255, 1060], bassistin: [1410, 1070] } }],
  [Hund, { blick: [470, 800, 440], orte: { 'miau!': [375, 670, 0.8] } }],
  [
    Familie,
    {
      blick: [950, 640, 880],
      orte: {
        hund: [840, 780, 0.8],
        katze: [850, 920, 0.8],
        maeher: [860, 1050, 0.75],
        'crew-3': [1030, 960],
        'kind-1': [1140, 1000],
      },
    },
  ],
  [Erscheinung, { blick: [960, 600, 860], orte: { aaaah: [1010, 270, 0.75] } }],
  [
    AuftrittWiese,
    {
      ...GANZ,
      orte: {
        ...FUND,
        klopapier: null,
        pfauenfigur: [340, 850],
        spiegelfigur: [735, 840],
        sickelzahn: [570, 880],
        gerd: [470, 1040, 0.55],
        oma: [780, 1055],
        'grrrm?': [625, 190, 0.55],
      },
    },
  ],
  [
    HineingeplatztWiese,
    {
      ...GANZ,
      orte: {
        pfauenfigur: [330, 830],
        spiegelfigur: [790, 830],
        sickelzahn: [600, 1025, 0.72],
        gerd: null,
        oma: null,
        limousine: [570, 1060, 0.85],
        klopapier: [310, 1050],
        'bumm bumm bumm': [400, 665, 0.5],
      },
    },
  ],
  [Spruch, { blick: [800, 880, 420] }],
  [Laecheln, { blick: [963, 658, 105] }],
  [Rechnung, { blick: [775, 728, 330] }],
  [Geschirr, { blick: [1010, 680, 480], orte: { sickelzahn: [930, 985], oma: [1095, 990] } }],
  [OmaGeschirr, { blick: [1170, 632, 150] }],
  [DasIstGerd, { blick: [740, 700, 760], orte: { buergermeister: [640, 1000] } }],
  [Schweigen, { blick: [520, 745, 270] }],
  [
    Entreissen,
    {
      blick: [1230, 690, 660],
      orte: {
        oma: [1080, 900, 0.95],
        sickelzahn: [1185, 970],
        bassistin: [1370, 975],
        'hum ta ta': [1110, 420],
      },
    },
  ],
  [
    EinTon,
    {
      blick: [1175, 680, 500],
      orte: { oma: [1085, 960], sickelzahn: [1250, 970], plimm: [1085, 492] },
    },
  ],
  [Ungeheuerauge, { blick: [1662, 490, 310] }],
  [
    ForderungMaar,
    {
      ganz: true,
      blick: [1480, 540, 1080],
      orte: {
        ungeheuer: [1590, 740, 0.92],
        wirtin: [1230, 900, 0.9],
        schlagzeuger: [1400, 900, 0.9],
        handwerkerin: [1315, 910, 0.9],
        saengerin: [1220, 1000, 0.9],
        buergermeister: [1325, 1040, 0.9],
        bassistin: [1430, 1010, 0.9],
        sickelzahn: [1640, 1030, 0.95],
        sparkassenleitung: [1530, 1050, 0.95],
        gerd: null,
        fischgraete: [1720, 1060],
        badelatschen: null,
      },
    },
  ],
  [NichtGerd, { blick: [1515, 620, 760], orte: { sickelzahn: [1420, 960] } }],
  [Biss, { blick: [1590, 610, 720], orte: { klirr: [1412, 350] } }],
  [Angerichtet, { blick: [1280, 690, 870] }],
  [AmBoden, { blick: [800, 900, 330] }],
  [Abgefallen, { blick: [560, 540, 1080], kabel: GRUSS_KABEL, orte: GRUSS }],
  [
    DreiGesichter,
    {
      blick: [1140, 700, 600],
      orte: {
        buergermeister: null,
        schlagzeuger: null,
        handwerkerin: [1040, 960],
        bassistin: [1142, 985],
        saengerin: [1244, 960],
      },
    },
  ],
  [Uebersetzung, { blick: [1190, 660, 480] }],
  [Schluss, { blick: [1560, 700, 500], orte: { oma: [1478, 930], bassistin: [1645, 940] } }],
  [Eingeschlafen, { blick: [590, 350, 700], orte: { chrrr: [640, 100, 0.65] } }],
  [
    JubelWiese,
    {
      ...GANZ,
      orte: {
        hund: null,
        katze: null,
        maeher: null,
        lehrer: [330, 800],
        wirtin: [480, 790],
        buergermeister: [640, 800],
        gitarrist: [790, 810],
        gerd: [580, 910, 0.6],
        feuerwehrfrau: [330, 1010],
        saengerin: [480, 1050],
        oma: [640, 1040],
        handwerkerin: [790, 1050],
        klopapier: null,
        ente: null,
      },
    },
  ],
  [JubelNah, { blick: [1480, 710, 380] }],
  [Reissschwenk, { blick: [720, 430, 760] }],
  [MuffWut, { blick: [604, 70, 130] }],
  [Oben, { blick: [568, 200, 430] }],
  [Stampfen, { blick: [568, 200, 430] }],
  [Fallen, { blick: [568, 200, 430] }],
  [
    Wuergen,
    {
      blick: [600, 370, 740],
      orte: { hhk: [735, 300, 0.7], hhk2: [700, 195, 0.7], hhhrrrk: [645, 88, 0.42] },
    },
  ],
  [
    Ausgespuckt,
    {
      blick: [575, 230, 460],
      orte: { 'breider-muff': [552, 335], muff: [634, 96, 0.8], 'ptuh!': [595, 390, 0.75] },
    },
  ],
  [Aus, { blick: [570, 330, 660] }],
]);

export const SZENEN = [
  {
    titel: '1. Ein tiefer Ton',
    bilder: [
      [
        'Totale',
        ProbeWiese,
        'Die Band probt auf der Wiese. Hinter ihr schläft der Vulkan, seit der Eiszeit. Oben auf dem Deckel dösen zwei Muffs.',
        [['Gitarrist', 'Heute Bandprobe im Freien.']],
      ],
      ['Detail', Finger, 'Finger auf der dicksten Saite.'],
      ['Nah', Lautsprecher, 'Der Verstärker gibt alles.'],
      ['Totale', AntwortWiese, 'Von hinten antwortet ein noch tieferer Ton. Der Krater glimmt.'],
      [
        'Kleiner Schwenk',
        Schwenkziel,
        'Die Kamera schwenkt von der Band hinüber zum Vulkan. Von dort kommt der Ton. Die Muffs fliegen in hohem Bogen vom Deckel.',
        [['De biese Muff', 'Kann man hier net mal in Ruhe schlafen?']],
      ],
      ['Ganz nah', WerWarDas, 'Nur ihr Gesicht.', [['Sängerin', 'Wer war das?']]],
      [
        'Nah',
        BinTakt,
        'Er sitzt hinter der Trommel fest.',
        [['Schlagzeuger', 'Ich nicht. Ich bin im Takt.']],
      ],
    ],
  },
  {
    titel: '2. Drei Semester Vulkanisch',
    bilder: [
      [
        'Halbnah',
        OmaKommt,
        'Oma kommt aufgeregt dazu, sie versteht jedes Wort.',
        [
          ['Oma', 'Er hat den Bass gehört. Er fragt, wo der Gerd ist.'],
          ['Sängerin', 'Du verstehst den?'],
        ],
      ],
      [
        'Ganz nah',
        Abendkurs,
        'Auf die Frage wird Oma ganz ruhig, ohne eine Miene zu verziehen.',
        [['Oma', 'Abendkurs. Drei Semester. Die Seminarleiterin war ein heißer Feger.']],
      ],
      [
        'Halbnah, beide',
        WieDeathMetal,
        'Der Schlagzeuger zweifelt. Oma bleibt sachlich.',
        [
          ['Schlagzeuger', 'Für mich klingt der wie jeder Death-Metal-Sänger.'],
          ['Oma', 'Die versteh ich auch. Die singen meistens vom Wetter.'],
        ],
      ],
      [
        'Detail',
        Mammutauge,
        'Unter dem Moos: ein uraltes Auge. Omas Stimme liegt schon darüber.',
        [['Oma', 'Der Vulkan ist schwer am Sicken.']],
      ],
      [
        'Halbtotale',
        Fels,
        'Zurück. Ein Felsbild, der Vulkan und ein Mammut.',
        [
          ['Oma', 'Das ist der Gerd. Sein bester Freund.'],
          ['Gitarrist', 'Und wo ist der jetzt?'],
          ['Oma', 'Ausgestorben.'],
        ],
      ],
      ['Detail', Tropfen, 'Eine einzelne Träne aus Lava läuft den Hang herunter.'],
      [
        'Detail',
        Loch,
        'Sie brennt sich durch einen Gartenstuhl.',
        [['Oma', 'Das sagt ihm keiner. Wenn er weint, läuft er über.']],
      ],
      [
        'Halbnah',
        Sodbrennen,
        'Die Wirtin will helfen und hält eine Flasche hoch.',
        [
          ['Oma', 'Er hat Sodbrennen. Seit der Eiszeit.'],
          ['Wirtin', 'Sprudel?'],
          ['Oma', 'Den macht er selber.'],
        ],
      ],
    ],
  },
  {
    titel: '3. Fertig bis acht',
    bilder: [
      ['Totale, Kamerafahrt', FahrtAb, 'Die Kamera löst sich vom Vulkan und fährt auf den Ort zu.'],
      ['Halbtotale, Kamerafahrt', FahrtOrt, 'Dieselbe Fahrt, dicht über die Dächer.'],
      [
        'Nah, Kamerafahrt',
        FahrtHaus,
        'Vor dem Bürgerhaus wird sie langsam. Drinnen ist Licht, man hört Stimmen, dann geht es durch die Tür.',
      ],
      [
        'Totale',
        SitzungSaal,
        'Krisensitzung im Bürgerhaus. Alle sind aufgeregt und reden durcheinander.',
        [['Oma', 'Um acht will er den Gerd sehen. Sonst weint er.']],
      ],
      [
        'Ganz nah',
        EbenEins,
        'Die Tierforscherin hat die Lösung.',
        [['Tierforscherin', 'Bis acht kommt kein Mammut mehr. Dann bauen wir eben eins.']],
      ],
      [
        'Ganz nah',
        WenBauen,
        'Der Lehrer nimmt die Hände nicht von den Ohren. Die Handwerkerin antwortet von der Seite.',
        [
          ['Lehrer', 'Wen wollen wir bauen?'],
          ['Handwerkerin', 'Ja, wir bauen Gerd. Gerd, das Mammut.'],
        ],
      ],
      [
        'Nah',
        Warum,
        'Die Feuerwehrfrau reißt die Arme hoch. Kurze Stille, niemand antwortet ihr.',
        [['Feuerwehrfrau', 'Warum zum Teufel ein Mammut?']],
      ],
      [
        'Detail',
        Plan,
        'Statt einer Antwort kommt der Bauplan auf den Tisch.',
        [
          ['Handwerkerin', 'Kuh, Kinoteppich, Staubsaugerschlauch.'],
          ['Wirtin', 'Ganz großes Kino.'],
        ],
      ],
      ['Nah', Kuhgesicht, 'Die Kuh nimmt die Rolle sehr ernst.'],
      [
        'Halbtotale',
        BauSaal,
        'Alle bauen.',
        [
          ['Tierforscherin', 'Mehr Eiszeit!'],
          ['Handwerkerin', 'Mehr Eiszeit hamwa net. Passt, wackelt und hat Luft.'],
        ],
      ],
      ['Detail, am Boden', Stiefel, 'Omas Stiefel. Sie legt ein Kabel vom Bass zum Gerd.'],
      [
        'Halbnah',
        HauptsacheTief,
        'Ab jetzt ist der Bass seine Stimme.',
        [
          ['Bassistin', 'Warum denn der Bass?'],
          ['Oma', 'Tief wie ein Mammut. Er meint, das ist der Gerd.'],
          ['Bassistin', 'Und was soll ich spielen?'],
          ['Oma', 'Egal, spiel irgendwas von Mastodon oder noch besser Meshuggah.'],
        ],
      ],
    ],
  },
  {
    titel: '4. Alte Zeiten',
    bilder: [
      [
        'Detail',
        Ruessel,
        'Ein Ton vom Bass. Der Rüssel hebt sich. Die Kuh glotzt verwirrt und weiß nicht, wie ihr geschieht.',
      ],
      [
        'Totale',
        BegruessungWiese,
        'Das Wiedersehen. Der Vulkan grollt.',
        [
          ['Oma', 'Er sagt: Gerd! Du hast dich gar nicht verändert.'],
          ['Oma', 'Und du hast noch Schulden beim Ungeheuer im Maar. Einen Fisch.'],
        ],
      ],
      [
        'Halbnah, schräge Kamera',
        Riffs,
        'Sie spielt abgefahrene Bassriffs, die Töne schlagen hohe Wellen.',
      ],
      [
        'Nah',
        OmaProfil,
        'Die Bassistin hält den letzten Ton, Oma hört hin.',
        [['Oma', 'Jetzt hast du ihm gesagt, du bist verheiratet.']],
      ],
      [
        'Ganz nah, Gegenschuss',
        MitWem,
        'Sie hört kurz auf zu spielen.',
        [['Bassistin', 'Mit wem?']],
      ],
      [
        'Halbnah, beide',
        Verheiratet,
        'Sie spielt kurz weiter, Oma übersetzt wieder.',
        [['Oma', 'Drei Kinder.']],
      ],
      [
        'Detail',
        SchnelleFinger,
        'Vor Schreck werden die Finger immer schneller. Oma übersetzt einfach weiter.',
        [['Oma', 'Jetzt hast du gesagt, du kannst fliegen.']],
      ],
      [
        'Halbnah',
        KannFliegen,
        'Schnitt auf die Handwerkerin, die hier jede Zusage nachbauen muss. Die Musik bricht ab.',
        [['Handwerkerin', 'Nein.']],
      ],
      [
        'Nah',
        Hund,
        'Und da kommen sie schon. Kind eins: der Hund, mit Rüssel. Er maunzt auf.',
        [['Hund', 'Miau!']],
      ],
      [
        'Schwenk, Halbtotale',
        Familie,
        'Dazu die Katze und der Rasenmäher.',
        [
          ['Handwerkerin', 'Schneller ging’s net.'],
          ['Crew', 'Family Goals. Aber highkey ausgestorben.'],
        ],
      ],
    ],
  },
  {
    titel: '5. Warum fragt er nicht nach mir?',
    bilder: [
      [
        'Halbtotale, plötzlich',
        Erscheinung,
        'Aus dem Nichts erscheint Sickelzahn, mit Strahlenkranz und Chor wie eine Heiligenfigur.',
      ],
      [
        'Detail',
        Laecheln,
        'Ein Lächeln, frisch poliert.',
        [['Sickelzahn', 'Ich bin da! Du darfst jetzt staunen.']],
      ],
      [
        'Totale',
        AuftrittWiese,
        'Sickelzahn wirft sich vor dem Vulkan in Pose. Von hinten ist er hohl.',
      ],
      [
        'Totale',
        HineingeplatztWiese,
        'Ganz unverhofft fahren die Autoprolls quer durch seinen Auftritt. Von ihm bleibt nur die Frisur.',
      ],
      [
        'Nah',
        Spruch,
        'Sie sehen nicht ihn an, sondern den Gerd.',
        [
          ['Fahrer', 'Alter! Tiefergelegtes Mammut!'],
          ['Beifahrerin', 'Was schluckt der auf hundert?'],
        ],
      ],
      [
        'Halbnah',
        Geschirr,
        'Der Vulkan grollt eine Frage.',
        [['Sickelzahn', 'Er fragt nach mir, richtig?']],
      ],
      [
        'Ganz nah',
        OmaGeschirr,
        'Oma hört genau hin. Pause vor dem zweiten Satz.',
        [
          ['Oma', 'Er fragt, warum ein Hohlraum heute Fliege trägt.'],
          ['Oma', 'Und wem das Geschirr gehört.'],
        ],
      ],
      [
        'Halbnah',
        DasIstGerd,
        'Sickelzahn will den Schwindel verraten. Der Bürgermeister bekommt Panik und fuchtelt vor der Kuh herum.',
        [
          ['Sickelzahn', 'Das ist eine Kuh!'],
          ['Bürgermeister', 'Das ist der Gerd.'],
        ],
      ],
      [
        'Detail',
        EuterNah,
        'Sein Finger zeigt es allen.',
        [['Sickelzahn', 'Der Gerd hat ein Euter!']],
      ],
      [
        'Ganz nah',
        Schweigen,
        'Der Bürgermeister, völlig aufgelöst. Er will, dass Sickelzahn den Mund hält.',
        [['Bürgermeister', 'Reden ist Silber, Schweigen ist Gold!']],
      ],
    ],
  },
  {
    titel: '6. Ein Fisch, seit der Eiszeit',
    bilder: [
      [
        'Detail',
        Zugriff,
        'Der Bürgermeister fuchtelt noch, da packen Porzellanfinger den Bass.',
        [
          [
            'Sickelzahn',
            'Wenn man nicht alles selber macht! Dann sage ich ihm eben selbst, wer hier wichtig ist!',
          ],
        ],
      ],
      [
        'Halbtotale',
        Entreissen,
        'Er spielt tröge, altmodische Töne, wie eine müde Tanzkapelle. Die Bassistin will ihren Bass zurück.',
        [['Bassistin', 'Gib her! Wer den Bass hat, ist für den Vulkan der Gerd!']],
      ],
      [
        'Halbnah, Stille',
        EinTon,
        'Noch ein Ton, ganz allein. Alle halten die Luft an.',
        [['Oma', 'Jetzt hast du gesagt: Ich bin der Gerd und zahle meine Schulden.']],
      ],
      [
        'Ganz nah',
        WelcheSchulden,
        'Das Lächeln bleibt stehen, der Rest nicht.',
        [['Sickelzahn', 'Welche Schulden?']],
      ],
      [
        'Detail',
        Ungeheuerauge,
        'Hinter ihm geht ein Auge auf.',
        [['Ungeheuer', 'Gerd! Du hast dir einen Fisch geliehen. Jetzt ist Payback-Time.']],
      ],
      [
        'Totale',
        ForderungMaar,
        'Das Ungeheuer aus dem Maar. Alle weichen erschrocken zurück: die Band, das Dorf und Sickelzahn.',
      ],
      ['Ganz nah', Angst, 'Er hat Angst, und der Bass zittert mit.'],
      [
        'Nah',
        Rechnung,
        'Eine tritt vor und stellt sich ganz kurz vor.',
        [
          [
            'Sparkassenleitung',
            'Guten Abend, ich leite hier die Sparkasse. Ich hab das mal gerechnet: ein Fisch, geliehen in der Eiszeit. Mit Zinsen sind das alle Fische.',
          ],
        ],
      ],
      [
        'Halbnah',
        NichtGerd,
        'Alle Fische hat hier keiner. Sickelzahn drückt der Bassistin hastig den Bass in die Hand, der Kopf kommt näher.',
        [
          ['Ungeheuer', 'Butter bei die Fische! Dann fress ich eben den Gerd.'],
          ['Sickelzahn', 'Ich bin gar nicht der Gerd!'],
        ],
      ],
      [
        'Halbtotale',
        Biss,
        'Es beißt zu. Es klirrt.',
        [
          ['Ungeheuer', 'Das ist ja Geschirr.'],
          ['Bürgermeister', 'Scherben bringen Glück.'],
        ],
      ],
      ['Detail', Gabel, 'Da kommt ein Fischstäbchen ins Bild.'],
      [
        'Halbnah',
        Angerichtet,
        'Die Wirtin legt es ihm auf den Kopf. Jetzt ist er der Teller. Das Ungeheuer bedient sich und taucht zufrieden ab.',
        [
          ['Wirtin', 'Dann ist ja angerichtet.'],
          ['Ungeheuer', 'Stimmt so.'],
        ],
      ],
    ],
  },
  {
    titel: '7. Alt geworden',
    bilder: [
      ['Detail, am Boden', AmBoden, 'Etwas fällt ins Gras. Es ist der Rüssel.'],
      ['Halbtotale', Abgefallen, 'Der Gerd, ohne Rüssel. Der Vulkan sieht genau hin.'],
      [
        'Halbnah',
        DreiGesichter,
        'Alle sind starr vor Schreck. Keiner atmet. Auch die Musik hört auf.',
      ],
      ['Von unten', Stille, 'Der Vulkan. Lange nichts. Dann ein leises Grollen.'],
      [
        'Ganz nah',
        OmaAugen,
        'Omas Augen.',
        [['Oma', 'Er sagt, der Gerd ist alt geworden. So alt, dass sogar sein Rüssel abfällt.']],
      ],
      [
        'Nah',
        Uebersetzung,
        'Sie lässt sich Zeit.',
        [['Oma', 'Und ob er morgen wiederkommt. Auch ohne Rüssel.']],
      ],
      [
        'Halbnah',
        Schluss,
        'Alle atmen aus. Vor Erleichterung zupft die Bassistin eine Saite.',
        [
          ['Bassistin', 'Morgen hab ich Probe.'],
          ['Oma', 'Ich weiß. Hast du ihm eben erzählt.'],
        ],
      ],
      [
        'Halbtotale',
        Eingeschlafen,
        'Der Vulkan verstummt. Die Glut erlischt, der Deckel liegt wieder auf dem Krater. Man hört nur noch sein Schnarchen.',
      ],
      [
        'Totale',
        JubelWiese,
        'Dann freuen sich alle, laut und durcheinander.',
        [['Bürgermeister', 'Man muss die Feste feiern, wie sie fallen.']],
      ],
      ['Nah, mittendrin', JubelNah, 'Nur ganz kurz: Arme, Haare, offene Münder.'],
      ['Reißschwenk', Reissschwenk, 'Mitten im Jubel reißt die Kamera herum, hinauf zum Vulkan.'],
    ],
  },
  {
    titel: '8. Oben am Krater',
    bilder: [
      [
        'Ganz nah, plötzlich',
        MuffWut,
        'Die Muffs liegen wieder auf ihrem Deckel. Einer freut sich nicht.',
        [['De biese Muff', 'Die freuen sich. Ohne uns!']],
      ],
      [
        'Halbtotale',
        Oben,
        'Die beiden Muffs, ganz oben auf dem Deckel aus Stein.',
        [
          ['De breide Muff', 'Freuen wir uns mit?'],
          ['De biese Muff', 'Stampfen, du Sockenlurch!'],
        ],
      ],
      [
        'Halbtotale',
        Stampfen,
        'Sie stampfen vor Wut auf und ab, immer höher. Der Deckel bekommt Risse.',
        [
          ['De breide Muff', 'Du. Dat wackelt.'],
          ['De biese Muff', 'Dat muss so.'],
        ],
      ],
      [
        'Halbtotale',
        Fallen,
        'Der Deckel bricht. Sie verlieren das Gleichgewicht und fallen in den Vulkan.',
        [['De breide Muff', 'Da kannste nix machen.']],
      ],
      ['Halbtotale', Wuergen, 'Stille. Dann würgt der Vulkan wie eine Katze.'],
      ['Halbnah', Ausgespuckt, 'Er spuckt zwei nasse Fusselknäuel aus. Es sind die Muffs.'],
      [
        'Halbtotale',
        Aus,
        'Paff. Erst jetzt verpuffen sie, zwei Staubwolken. Der Vulkan schläft weiter. Aus.',
      ],
      ['Schwenk', SchwenkFestival, 'Die Kamera schwenkt vom Vulkan hinüber zur Festivalbühne.'],
      [
        'Totale, Schlussbild',
        Schlussbild,
        'Das gemeinsame Schlussbild aller Clips: Logo, Datum und Ort vor der Bühne.',
      ],
    ],
  },
];

export const BILDER = SZENEN.flatMap(({ bilder }) =>
  bilder.map(([, Bild]) => imHochformat(Bild, HOCH.get(Bild))),
);
