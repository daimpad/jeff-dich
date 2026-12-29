import { Autoproll } from '../Autoproll.jsx';
import { Element } from '../Element.jsx';
import { Termin } from '../Termin.jsx';
import { Umgebung } from '../Umgebung.jsx';
import { Klemmbrett } from '../klo-vier/requisiten.jsx';
import {
  BETRETEN,
  Blick,
  F,
  FREUDE,
  GESTE,
  MIES,
  NEUGIER,
  STAUNEN,
  tut,
} from '../musikwettbewerb/bilder.jsx';
import { Laut } from '../musikwettbewerb/requisiten.jsx';
import { KRATER, Vulkanwiese } from './kulissen.jsx';
import * as R from './requisiten.jsx';

const LICHT = 'vulkaneifel_nacht';
const SAAL = 'dorfgemeinschaftshaus_nacht';
const P = ({ basis = 420, ...mehr }) => <F licht={LICHT} basis={basis} {...mehr} />;
const seite = (werte, gesicht = {}) => ({ ...werte, gesicht });
/* Von der Seite: reden mit offener Hand, zeigen, Hände unten */
const REDET = { oberarm_fern: 38, unterarm_fern: 62 };
const ZEIGT = { oberarm_fern: 78, unterarm_fern: 14, hand_form_fern: 'zeigen' };
const SPRICHT = { ...NEUGIER, auf: 0.35 };
const BASS = { spiel: { griff: 0.4, schlag: 0.2 } };
const BASS_SEITE = { spiel: { von: 'links', griff: 0.4, schlag: 0.3 } };
const TROCKEN = { braue: 0.2, lid: 0.25, auf: 0.25 };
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
const ProbeTotale = () => <Probe zustand="schlaf" />;
const TieferTon = () => (
  <Blick x={1590} y={690} hoehe={430}>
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

const OmaKommt = () => (
  <Blick x={1110} y={680} hoehe={520}>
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
      <P n="oma" blick="rechts" x={940} y={950} basis={490} pose={seite(REDET, TROCKEN)} />
    </Vulkanwiese>
  </Blick>
);
const Fels = () => (
  <Blick x={1010} y={680} hoehe={720}>
    <Vulkanwiese>
      <R.Felsbild x={1130} y={920} mass={1.02} />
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
const Stuhl = () => (
  <Blick x={930} y={680} hoehe={680}>
    <Vulkanwiese zustand="glut">
      <R.Lavatropfen x={745} y={500} mass={0.6} dreh={-32} />
      <R.Gartenstuhl x={860} y={960} mass={0.95} dreh={-3} />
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

/* ---------- 3. Fertig bis acht ---------- */

const Saal = ({ children }) => (
  <Umgebung name={`raeume/${SAAL}`} bewegt ohne="stuhlstapel kuchentafel">
    {children}
  </Umgebung>
);
const S = (mehr) => <P licht={SAAL} basis={430} {...mehr} />;
const Sitzung = () => (
  <Saal>
    <S n="lehrer" blick="rechts" x={470} y={860} pose={seite({}, NEUGIER)} />
    <S n="buergermeister" blick="rechts" x={700} y={900} pose={seite(REDET, SPRICHT)} />
    <S n="feuerwehrfrau" x={940} y={850} pose={tut(GESTE.arme_zu, NEUGIER, 0.6)} />
    <S n="oma" blick="links" x={1130} y={905} pose={seite({}, TROCKEN)} />
    <S n="tierforscherin" blick="links" x={1370} y={890} pose={seite(ZEIGT, SPRICHT)} />
    <S n="handwerkerin" blick="links" x={1580} y={900} pose={seite({}, FREUDE)} />
  </Saal>
);
const Plan = () => (
  <Saal>
    <R.Bauplan x={960} y={520} mass={1.95} dreh={-2} />
  </Saal>
);
const Bau = () => (
  <Saal>
    <S n="lehrer" x={690} y={800} basis={400} pose={tut(GESTE.arme_zu, NEUGIER, 0.7)} />
    <R.Gerd x={1010} y={925} mass={2.1} bau={1} ruessel="ab" />
    <R.Schlauchhaufen x={560} y={985} mass={1.7} />
    <S
      n="handwerkerin"
      blick="links"
      x={1400}
      y={950}
      basis={450}
      pose={seite({ oberarm_fern: 96, unterarm_fern: 20 }, NEUGIER)}
    />
    <S n="tierforscherin" blick="rechts" x={420} y={940} basis={450} pose={seite(ZEIGT, SPRICHT)} />
  </Saal>
);
const Anschluss = () => (
  <Blick x={1220} y={690} hoehe={680}>
    <Vulkanwiese>
      <R.Gerd x={1010} y={950} mass={2.1} />
      <R.Kabel d="M1270 760C1330 800 1310 960 1400 968C1480 975 1500 900 1492 820" />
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
    <R.Kabel d="M1330 790C1400 830 1380 930 1480 936C1560 940 1640 900 1690 830" />
    <R.Gerd x={1130} y={930} mass={1.75} ruessel={ruessel} />
    {kinder && <Kinder />}
    <P n="oma" blick="links" x={1500} y={925} pose={seite({}, TROCKEN)} />
    <P n="bassistin" blick="links" x={1720} y={940} pose={{ ...BASS_SEITE, gesicht: NEUGIER }} />
    {laut && <Laut text="grrrmmm" x={KRATER.x + 120} y={KRATER.y + 40} groesse={84} dreh={-5} />}
    {children}
  </Vulkanwiese>
);
const Kinder = () => (
  <>
    <R.Kind art="hund" x={620} y={960} mass={0.36} />
    <R.Kind art="katze" x={410} y={985} mass={0.48} />
    <R.Kind art="maeher" x={230} y={950} mass={1.15} />
  </>
);
const Begruessung = () => <Wiedersehen />;
const Verheiratet = () => (
  <Blick x={1320} y={700} hoehe={400}>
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
const Familie = () => (
  <Blick x={950} y={690} hoehe={780}>
    <Vulkanwiese>
      <R.Kind art="hund" x={560} y={975} mass={0.55} />
      <R.Kind art="katze" x={880} y={990} mass={0.72} />
      <R.Kind art="maeher" x={1160} y={985} mass={1.75} />
      <P n="crew-3" blick="links" x={1370} y={960} basis={480} pose={seite(REDET, SPRICHT)} />
      <P n="kind-1" blick="links" x={1530} y={965} basis={480} pose={seite({}, FREUDE)} />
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
const Auftritt = () => (
  <Vulkanwiese>
    <P n="pfauenfigur" blick="rechts" x={400} y={900} pose={seite({}, MIES)} />
    <P n="spiegelfigur" blick="links" x={850} y={900} pose={seite({}, MIES)} />
    {/* Er wirft sich vor dem Vulkan in Pose: Von hinten sieht man, dass er hohl ist */}
    <P n="sickelzahn" blick="hinten" x={620} y={960} basis={480} pose={POSE} />
    <R.Gerd x={1290} y={930} mass={1.6} />
    <P n="oma" blick="links" x={1610} y={930} pose={seite({}, TROCKEN)} />
    <Laut text="grrrm?" x={KRATER.x + 120} y={KRATER.y + 40} groesse={84} dreh={-5} />
  </Vulkanwiese>
);
const Geschirr = () => (
  <Blick x={1010} y={670} hoehe={480}>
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
const Euter = () => (
  <Blick x={930} y={680} hoehe={690}>
    <Vulkanwiese>
      <R.Gerd x={1010} y={950} mass={2.1} ruessel="hoch" />
      <P
        n="sickelzahn"
        blick="links"
        x={1330}
        y={985}
        basis={500}
        pose={seite({ ...ZEIGT, oberarm_fern: 26 }, { ...STAUNEN, auf: 0.5, zorn: 0.6 })}
      />
      <P
        n="buergermeister"
        blick="rechts"
        x={480}
        y={1000}
        basis={500}
        pose={seite({ kopf: -3 }, TROCKEN)}
      />
    </Vulkanwiese>
  </Blick>
);
const Vorbeifahrt = () => (
  <Vulkanwiese zustand="wach" strasse>
    <R.Gerd x={1330} y={770} mass={1.1} />
    <P n="oma" blick="links" x={1530} y={775} basis={290} pose={seite({}, STAUNEN)} />
    <P
      n="bassistin"
      blick="links"
      x={1670}
      y={780}
      basis={290}
      pose={{ ...BASS_SEITE, gesicht: STAUNEN }}
    />
    <Autoproll name="limousine" x={640} y={965} hoehe={520} licht={LICHT} />
    <Laut text="bumm bumm" x={820} y={690} groesse={62} dreh={-6} />
  </Vulkanwiese>
);
const Entschuldigung = () => (
  <Blick x={1130} y={680} hoehe={640}>
    <Vulkanwiese zustand="glut">
      <R.Lavatropfen x={800} y={520} mass={0.5} dreh={-32} />
      <P
        n="oma"
        blick="rechts"
        x={1090}
        y={985}
        basis={520}
        pose={seite(REDET, { ...SPRICHT, zorn: 0.4 })}
      />
      <P
        n="bassistin"
        blick="links"
        x={1420}
        y={985}
        basis={520}
        pose={{ ...BASS_SEITE, gesicht: { ...BETRETEN, lid: -0.2 } }}
      />
      <Laut text="dumm dumm dumm" x={1130} y={440} groesse={42} dreh={-4} />
    </Vulkanwiese>
  </Blick>
);

/* ---------- 6. Ein Fisch, seit der Eiszeit ---------- */

const BASSGRIFF = {
  oberarm_links: 40,
  unterarm_links: 100,
  hand_form_links: 'faust',
  oberarm_rechts: 26,
  unterarm_rechts: -70,
};
const Entreissen = () => (
  <Blick x={1240} y={690} hoehe={620}>
    <Vulkanwiese zustand="glut" maar>
      <P n="oma" blick="rechts" x={880} y={960} basis={490} pose={seite({}, STAUNEN)} />
      <P
        n="sickelzahn"
        x={1180}
        y={970}
        basis={500}
        pose={{ ...BASSGRIFF, gesicht: { strahlen: 1, auf: 0.4, zorn: 0.5, blick_x: -0.6 } }}
      />
      <R.Beute x={1180} y={970} hoehe={500} />
      <P
        n="bassistin"
        blick="links"
        x={1480}
        y={970}
        basis={490}
        pose={seite({ oberarm_fern: 86, unterarm_fern: 20 }, { ...STAUNEN, auf: 0.5 })}
      />
    </Vulkanwiese>
  </Blick>
);
const EinTon = () => (
  <Blick x={1180} y={640} hoehe={360}>
    <Vulkanwiese zustand="glut" maar>
      <P n="oma" blick="rechts" x={960} y={960} basis={520} pose={seite({}, TROCKEN)} />
      <P
        n="sickelzahn"
        x={1250}
        y={970}
        basis={520}
        pose={{ ...BASSGRIFF, gesicht: { strahlen: 1, auf: 0.1, braue: 1, blick_x: -1 } }}
      />
      <R.Beute x={1250} y={970} hoehe={520} />
      <Laut text="plimm" x={1330} y={590} groesse={36} dreh={-6} />
    </Vulkanwiese>
  </Blick>
);
const Maar = ({ children }) => (
  <Vulkanwiese maar>
    <Element name="ungeheuer" x={1600} y={740} mass={0.98} spiegeln />
    {children}
  </Vulkanwiese>
);
const Forderung = () => (
  <Maar>
    <P
      n="sickelzahn"
      x={1010}
      y={960}
      basis={440}
      pose={{ ...BASSGRIFF, gesicht: { strahlen: 1, auf: 0.1, braue: 1, blick_x: 1 } }}
    />
    <R.Beute x={1010} y={960} hoehe={440} />
    <P
      n="sparkassenleitung"
      blick="vorn"
      x={760}
      y={950}
      basis={440}
      pose={tut(HAELT_BRETT, SPRICHT, 0.9)}
      haelt={BRETT(0.72)}
    />
    <R.Gerd x={420} y={930} mass={1.4} />
  </Maar>
);
const Staebchen = () => (
  <Blick x={1290} y={600} hoehe={730}>
    <Maar>
      <P
        n="wirtin"
        x={1010}
        y={920}
        basis={470}
        pose={tut(GESTE.hoch('links'), FREUDE, 0.8)}
        haelt={{ hand: 'hand_links', inhalt: <R.Fischstaebchen mass={0.7} /> }}
      />
      <P
        n="sickelzahn"
        blick="rechts"
        x={810}
        y={930}
        basis={470}
        pose={seite(REDET, { strahlen: 1, auf: 0.4, braue: 0.8 })}
      />
    </Maar>
  </Blick>
);

/* ---------- 7. Alt geworden ---------- */

const Abgefallen = () => (
  <Blick x={1210} y={690} hoehe={760}>
    <Wiedersehen ruessel="ab" laut={false}>
      <R.Schlauchhaufen x={800} y={950} mass={1.5} />
    </Wiedersehen>
  </Blick>
);
const Blicke = () => (
  <Blick x={1130} y={680} hoehe={480}>
    <Vulkanwiese zustand="glut">
      {[
        ['buergermeister', 790, 960, 0],
        ['handwerkerin', 960, 960, 0.3],
        ['bassistin', 1130, 965, 0],
        ['saengerin', 1300, 960, 0.2],
        ['schlagzeuger', 1470, 940, 0],
      ].map(([n, x, y, kopf]) => (
        <P
          key={n}
          n={n}
          x={x}
          y={y}
          basis={n === 'schlagzeuger' ? 420 : 470}
          pose={tut({}, { ...STAUNEN, auf: 0.1 }, -1, kopf * 10)}
        />
      ))}
    </Vulkanwiese>
  </Blick>
);
const Stille = () => (
  <Blick x={600} y={300} hoehe={600}>
    <Vulkanwiese zustand="glut" />
  </Blick>
);
const Uebersetzung = () => (
  <Blick x={1180} y={600} hoehe={330}>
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
  <Vulkanwiese>
    <R.Kabel d="M1220 790C1300 830 1290 930 1400 936C1500 940 1600 900 1690 850" />
    <R.Gerd x={1020} y={930} mass={1.75} ruessel="ab" />
    <R.Schlauchhaufen x={690} y={975} mass={1.2} />
    <P n="oma" blick="rechts" x={1420} y={930} pose={seite(REDET, TROCKEN)} />
    <P n="bassistin" blick="links" x={1700} y={940} pose={{ ...BASS_SEITE, gesicht: SPRICHT }} />
  </Vulkanwiese>
);
const Ende = () => (
  <>
    <Vulkanwiese>
      <Kinder />
      <R.Gerd x={1040} y={930} mass={1.75} ruessel="hoch" />
      <P n="feuerwehrfrau" x={1420} y={920} pose={tut(GESTE.winken('links'), FREUDE, -0.8)} />
      <P n="handwerkerin" x={1580} y={940} pose={tut(GESTE.hoch('rechts'), FREUDE, -0.8)} />
      <P n="lehrer" x={1750} y={920} pose={tut(GESTE.gruss('links'), NEUGIER, -0.8)} />
    </Vulkanwiese>
    <Termin zeilen={['27. bis 29.', 'August 2027']} ab={0} />
  </>
);

export const SZENEN = [
  {
    titel: '1. Ein tiefer Ton',
    bilder: [
      [
        'Totale',
        ProbeTotale,
        'Die Band probt auf der Wiese. Hinter ihr schläft der Vulkan, seit der Eiszeit. Bäume wachsen auf ihm.',
      ],
      ['Nah', TieferTon, 'Die Bassistin spielt ihren tiefsten Ton.'],
      [
        'Totale',
        Antwort,
        'Von hinten antwortet ein noch tieferer. Der Krater glimmt.',
        [
          ['Sängerin', 'Wer war das?'],
          ['Schlagzeuger', 'Ich nicht. Ich bin Takt.'],
        ],
      ],
    ],
  },
  {
    titel: '2. Drei Semester Vulkanisch',
    bilder: [
      [
        'Halbnah',
        OmaKommt,
        'Oma kommt dazu, sie versteht jedes Wort.',
        [
          ['Oma', 'Er fragt, wo der Gerd ist.'],
          ['Sängerin', 'Sie verstehen den?'],
          ['Oma', 'Abendkurs. Drei Semester.'],
        ],
      ],
      [
        'Halbtotale',
        Fels,
        'Oma wischt Moos von einem Felsen. Darunter ein uraltes Bild: der Vulkan und ein Mammut.',
        [
          ['Oma', 'Das ist der Gerd. Sein bester Freund.'],
          ['Gitarrist', 'Und wo ist der jetzt?'],
          ['Oma', 'Ausgestorben.'],
        ],
      ],
      [
        'Nah',
        Stuhl,
        'Ein einzelner Lavatropfen läuft herunter und brennt sich durch einen Gartenstuhl.',
        [
          ['Oma', 'Das sagt ihm keiner. Wenn er weint, läuft er über.'],
          ['Gitarrist', 'Hat er schon mal geweint?'],
          ['Oma', 'Einmal. Wegen einem Regenwurm. Daher das Maar.'],
        ],
      ],
    ],
  },
  {
    titel: '3. Fertig bis acht',
    bilder: [
      [
        'Halbtotale',
        Sitzung,
        'Krisensitzung im Bürgerhaus. Niemand ist aufgeregt, alle können etwas.',
        [
          ['Bürgermeister', 'Kommt Zeit, kommt Rat.'],
          ['Oma', 'Um acht. Dann will er den Gerd sehen.'],
          ['Tierforscherin', 'Dann brauchen wir bis acht ein Mammut.'],
        ],
      ],
      ['Sehr nah', Plan, 'Der Bauplan: Kuh, Kinoteppich, Staubsaugerschlauch.'],
      [
        'Schneller Schnitt',
        Bau,
        'Alle bauen. Die Kuh nimmt die Rolle sehr ernst.',
        [
          ['Tierforscherin', 'Mehr Eiszeit!'],
          ['Handwerkerin', 'Mehr Eiszeit hab ich nicht da.'],
        ],
      ],
      [
        'Halbnah',
        Anschluss,
        'Oma legt ein Kabel vom Bass zum Gerd. Ab jetzt ist der Bass seine Stimme.',
        [
          ['Bassistin', 'Und was sag ich?'],
          ['Oma', 'Egal. Hauptsache tief.'],
        ],
      ],
    ],
  },
  {
    titel: '4. Alte Zeiten',
    bilder: [
      [
        'Totale',
        Begruessung,
        'Das Wiedersehen. Ein Ton vom Bass, der Rüssel hebt sich, der Vulkan grollt.',
        [['Oma', 'Er sagt: Gerd! Du hast dich gar nicht verändert.']],
      ],
      [
        'Nah, Schuss und Gegenschuss',
        Verheiratet,
        'Die Bassistin spielt weiter, ohne zu wissen, was sie da sagt.',
        [
          ['Oma', 'Du bist jetzt verheiratet.'],
          ['Bassistin', 'Mit wem?'],
          ['Oma', 'Drei Kinder.'],
        ],
      ],
      [
        'Schwenk',
        Familie,
        'Die drei Kinder, in Teppichresten: Hund, Katze, Rasenmäher.',
        [['Crew', 'Family Goals. Aber highkey ausgestorben.']],
      ],
    ],
  },
  {
    titel: '5. Warum fragt er nicht nach mir?',
    bilder: [
      [
        'Totale',
        Auftritt,
        'Sickelzahn und seine Truppe drängen sich vor. Er wirft sich vor dem Vulkan in Pose, von hinten ist er hohl.',
        [['Sickelzahn', 'Ich bin da! Du darfst jetzt staunen.']],
      ],
      [
        'Nah, Gegenschuss',
        Geschirr,
        'Der Vulkan grollt eine Frage.',
        [
          ['Sickelzahn', 'Er fragt nach mir, richtig?'],
          ['Oma', 'Er fragt, wem das Geschirr gehört.'],
        ],
      ],
      [
        'Halbnah',
        Euter,
        'Er will den Schwindel verraten.',
        [
          ['Sickelzahn', 'Das ist eine Kuh!'],
          ['Bürgermeister', 'Das ist der Gerd.'],
          ['Sickelzahn', 'Der Gerd hat ein Euter!'],
          ['Bürgermeister', 'Reden ist Silber, Schweigen ist Gold.'],
        ],
      ],
      [
        'Seitlich',
        Vorbeifahrt,
        'Mitten in die Stille fahren die Autoprolls, mit wummerndem Autobass.',
        [
          ['Fahrer', 'Digga, was geht?'],
          ['Bassistin', 'Was hat der Bass gesagt?'],
          ['Oma', 'Das übersetze ich nicht.'],
        ],
      ],
      [
        'Halbnah',
        Entschuldigung,
        'Der Vulkan glüht. Die Bassistin spielt um ihr Leben.',
        [['Oma', 'Du entschuldigst dich. Weiter. Weiter. Reicht.']],
      ],
    ],
  },
  {
    titel: '6. Ein Fisch, seit der Eiszeit',
    bilder: [
      [
        'Halbnah',
        Entreissen,
        'Der Vulkan versteht nur Bass. Also nimmt Sickelzahn ihr den Bass weg.',
        [['Sickelzahn', 'Dann sage ich ihm eben selbst, wer hier wichtig ist!']],
      ],
      [
        'Sehr nah, Stille',
        EinTon,
        'Ein Ton. Alle halten die Luft an.',
        [
          ['Oma', 'Jetzt hast du Gerds Schulden übernommen.'],
          ['Sickelzahn', 'Welche Schulden?'],
        ],
      ],
      [
        'Totale',
        Forderung,
        'Hinter ihm taucht das Ungeheuer aus dem Maar auf.',
        [
          ['Ungeheuer', 'Ein Fisch.'],
          ['Sparkassenleitung', 'Mit Zinsen seit der Eiszeit: alle Fische.'],
        ],
      ],
      [
        'Halbnah',
        Staebchen,
        'Die Wirtin bietet ein Fischstäbchen an. Das Ungeheuer überlegt lange.',
        [
          ['Ungeheuer', 'Stimmt so.'],
          ['Sickelzahn', 'Und was wird aus mir?'],
          ['Ungeheuer', 'Danke, Geschirr hab ich.'],
        ],
      ],
    ],
  },
  {
    titel: '7. Alt geworden',
    bilder: [
      ['Halbnah', Abgefallen, 'Der Vulkan will Gerd noch einmal ansehen. Da fällt der Rüssel ab.'],
      ['Nah', Blicke, 'Keiner atmet. Auch die Musik hört auf.'],
      ['Von unten', Stille, 'Der Vulkan. Lange nichts. Dann ein leises Grollen.'],
      [
        'Sehr nah',
        Uebersetzung,
        'Oma lässt sich Zeit.',
        [
          ['Oma', 'Er sagt, der Gerd ist alt geworden.'],
          ['Oma', 'Ob er morgen wiederkommt.'],
        ],
      ],
      [
        'Halbtotale',
        Schluss,
        'Alle atmen aus.',
        [
          ['Bassistin', 'Morgen hab ich Probe.'],
          ['Oma', 'Ich weiß. Hast du ihm eben erzählt.'],
        ],
      ],
      ['Totale', Ende, 'Der nächste Abend. Der Gerd ist wieder da, die Familie auch. Der Termin.'],
    ],
  },
];

export const BILDER = SZENEN.flatMap(({ bilder }) => bilder.map(([, Bild]) => Bild));
