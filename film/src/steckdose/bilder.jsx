import { Element } from '../Element.jsx';
import { Termin } from '../Termin.jsx';
import { Flaeche, Ort } from '../danke-fuers-holz/helfer.jsx';
import { Ente, Klemmbrett } from '../klo-vier/requisiten.jsx';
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
import { Stadt } from '../weltstadt/kulissen.jsx';
import {
  Abfluss,
  Glocke,
  Glockenstube,
  Kabelsalat,
  Kirchplatz,
  LeeresMaar,
  Leuchtturm,
  Saal,
} from './kulissen.jsx';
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
const GEHT = {
  oberschenkel_nah: 16,
  unterschenkel_nah: 6,
  oberschenkel_fern: -14,
  unterschenkel_fern: 14,
  oberarm_nah: -14,
  oberarm_fern: 18,
};

/** Der Tisch mit der Steckdose, davor und dahinter laufen die Kabel in die Welt */
const Tisch = (leiste) => (
  <>
    <Kabelsalat />
    <R.Tisch x={960} y={930} />
    <R.Leiste x={960} y={672} hinten={10} {...leiste} />
  </>
);
const Spiegelbild = ({ pose, basis = 800, y = 380 }) => (
  <F
    n="sickelzahn"
    licht={S}
    frei
    x={0}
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

/* ---------- 1. Die Steckdose der Welt ---------- */

const Saalbild = () => (
  <Saal>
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
const GenauAlles = () => (
  <Blick x={940} y={500} hoehe={470}>
    <Saal>
      <P
        n="oma"
        x={1120}
        y={900}
        basis={760}
        pose={tut(HAELT, REDET, -0.8, 4)}
        haelt={[BRETT(1)]}
      />
      <P
        n="gitarrist"
        blick="rechts"
        x={760}
        y={960}
        basis={700}
        pose={seite({}, { ...NEUGIER, auf: 0.2 })}
      />
      <R.Tisch x={960} y={980} />
      <R.Leiste x={960} y={722} hinten={10} />
    </Saal>
  </Blick>
);

/* ---------- 2. Der Spiegel ---------- */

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

const Zieht = () => (
  <Blick x={820} y={580} hoehe={400}>
    <Saal>
      <Tisch hoch={{ 3: 64 }} />
    </Saal>
  </Blick>
);
const Bim = () => (
  <Glockenstube>
    <Glocke x={900} y={290} dreh={26} kloeppel={-9} mass={1.15} />
    <R.Ruf text="Bim" x={1300} y={640} groesse={210} />
  </Glockenstube>
);
const Lauschen = () => (
  <Blick x={1000} y={650} hoehe={860}>
    <Kirchplatz>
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
const BamFehlt = () => (
  <Blick x={960} y={450} hoehe={420}>
    <Saal>
      <P
        n="oma"
        x={960}
        y={960}
        basis={860}
        pose={tut(HAELT, { ...REDET, blick_y: 0.8 }, 0.5, 6)}
        haelt={[BRETT(1.2)]}
      />
    </Saal>
  </Blick>
);

/* ---------- 4. Das Maar läuft ab ---------- */

const Leergelaufen = () => (
  <LeeresMaar>
    <Element name="ungeheuer" zeit="nacht" x={820} y={850} mass={1.15} />
    <R.Duschhaube x={903} y={462} mass={0.8} dreh={-6} />
    <Abfluss x={620} y={960} mass={0.9} />
    <Ente x={1330} y={985} mass={2} />
  </LeeresMaar>
);
const Frech = () => (
  <Blick x={960} y={420} hoehe={540}>
    <LeeresMaar>
      <Element name="ungeheuer" zeit="nacht" x={820} y={850} mass={1.6} />
      <R.Duschhaube x={935} y={306} mass={1.1} dreh={-6} />
    </LeeresMaar>
  </Blick>
);

/* ---------- 5. Wettziehen ---------- */

const Wettziehen = () => (
  <Saal>
    <P
      n="oma"
      x={960}
      y={890}
      basis={690}
      pose={tut(HAELT, { ...TROCKEN, lid: 0.35 })}
      haelt={[BRETT(0.8)]}
    />
    <Tisch hoch={{ 0: 26, 11: 26 }} ohne={[3, 6]} />
    <Schminkplatz x={1740} />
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
const WarIchDrauf = () => (
  <Blick x={960} y={430} hoehe={430}>
    <Saal>
      <P
        n="gitarrist"
        blick="rechts"
        x={730}
        y={985}
        basis={780}
        pose={seite({}, { ...STAUNEN, auf: 0.3 })}
      />
      <P
        n="sickelzahn"
        blick="links"
        x={1180}
        y={985}
        basis={780}
        pose={seite({ kopf: -4, oberarm_fern: 40, unterarm_fern: 96 }, { ...STRAHLT, lid: 0.3 })}
      />
    </Saal>
  </Blick>
);
const Dienstag = () => (
  <Blick x={1390} y={650} hoehe={640}>
    <Saal>
      <R.Kalender weg="Dienstag" x={1418} y={500} mass={0.68} dreh={-1} />
      <P
        n="bassistin"
        blick="rechts"
        x={1090}
        y={960}
        basis={600}
        pose={seite({ oberarm_fern: 40, unterarm_fern: 50 }, { ...STAUNEN, winkel: -0.6 })}
      />
      <Element name="kuchen" zeit="nacht" x={1207} y={686} mass={0.95} />
      <P n="oma" blick="links" x={1690} y={960} basis={600} pose={seite({}, REDET)} />
    </Saal>
  </Blick>
);

/* ---------- 6. Der Schlagzeuger geht aus ---------- */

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

const TAUSCH = [7, 4, 10, 1, 8, 11, 0, 9, 2, 5, 3, 6];
const Welcher = () => (
  <Blick x={960} y={560} hoehe={600}>
    <Saal>
      <P
        n="gitarrist"
        blick="rechts"
        x={560}
        y={985}
        basis={680}
        pose={seite(greift({ kopf: 8 }), { ...NEUGIER, blick_y: 0.6 })}
      />
      <P
        n="saengerin"
        blick="links"
        x={1370}
        y={985}
        basis={680}
        pose={seite(greift({ kopf: 8 }), { ...MIES, blick_y: 0.6 })}
      />
      <Tisch tausch={TAUSCH} />
    </Saal>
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
const Ebbe = () => (
  <LeeresMaar ebbe>
    <Leuchtturm x={1560} y={790} mass={1.25} />
    <Ente x={1330} y={960} mass={2} />
    {[
      ['kind-2', 1000, 975],
      ['crew-3', 740, 995],
      ['crew-1', 470, 985],
    ].map(([n, x, y], i) => (
      <F
        key={n}
        n={n}
        blick="rechts"
        licht="maar_nacht"
        x={x}
        y={y}
        basis={500}
        pose={i ? { ...GEHT, gesicht: FREUDE } : seite(ZEIGT, STAUNEN)}
      />
    ))}
  </LeeresMaar>
);
const Navi = () => (
  <Blick x={940} y={450} hoehe={540}>
    <Saal>
      <P
        n="gitarrist"
        blick="rechts"
        x={660}
        y={985}
        basis={740}
        pose={seite({}, { ...NEUGIER, auf: 0.25 })}
      />
      <P
        n="schlagzeuger"
        x={1080}
        y={985}
        basis={740}
        pose={tut(GESTE.zeigen('links'), { braue: 0.6, auf: 0.35, breit: 0.3 })}
      />
    </Saal>
  </Blick>
);
const SoGut = () => (
  <Blick x={960} y={520} hoehe={900}>
    <Saal>
      <R.Spiegel x={1060} y={800} b={620} h={640} fuss={220}>
        <Element name="ungeheuer" zeit="nacht" x={-120} y={20} mass={1.35} />
        <R.Duschhaube x={-22} y={-436} mass={0.93} dreh={-6} />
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

const Reicht = () => (
  <Blick x={960} y={530} hoehe={640}>
    <Saal>
      <P
        n="sickelzahn"
        blick="links"
        x={1450}
        y={985}
        basis={700}
        pose={seite({ oberarm_fern: 74, unterarm_fern: 40 }, { ...STAUNEN, auf: 0.5 })}
      />
      <Tisch hoch={{ 0: 34 }} />
      <P
        n="saengerin"
        blick="rechts"
        x={500}
        y={985}
        basis={700}
        pose={seite(greift(), { zorn: 0.9, braue: -0.4, auf: 0.4, zaehne: 1 })}
      />
    </Saal>
  </Blick>
);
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
const VOLK = Array.from({ length: 32 }, (_, i) => {
  const reihe = Math.floor(i / 9);
  return {
    x: 110 + (i % 9) * 205 + ((i * 47) % 60) + (reihe === 3 ? 410 : 0),
    y: 610 + reihe * 125 + ((i * 47) % 50),
    mass: 0.55 + reihe * 0.16,
    farbe: ['#8f7a2c', '#3f8f3a', '#2f9d9d', '#8300E9', '#7a4d28'][i % 5],
  };
});
const Bam = () => (
  <Nacht>
    <R.Ruf text="Bam!" x={960} y={440} groesse={360} dreh={-3} />
    {VOLK.map((a) => (
      <R.Augenpaar key={`${a.x}-${a.y}`} {...a} blick={[(960 - a.x) / 960, -1]} />
    ))}
  </Nacht>
);
const Schluss = () => (
  <Nacht>
    {VOLK.map((a, i) => (
      <R.Augenpaar key={`${a.x}-${a.y}`} {...a} froh={i % 3 > 0} blick={[0, -0.6]} />
    ))}
    <Ort x={330} mass={1.15}>
      <Termin zeilen={['27. bis 29.', 'August 2027']} ab={-6} />
    </Ort>
  </Nacht>
);

/* ---------- Reihenfolge ---------- */

/** Je Bild: Einstellung, Zeichnung, was geschieht, wer was sagt. Omas Sätze stehen noch auf Hochdeutsch. */
export const SZENEN = [
  {
    titel: '1. Genau alles',
    bilder: [
      [
        'Totale',
        Saalbild,
        'Bürgerhaus Steiningen, abends. Auf dem Tisch liegt die Steckdose der Welt. Die Oma leitet sie und führt Protokoll. Die Band braucht Strom für den Verstärker.',
      ],
      ['Nah', Alles, 'Zwölf Plätze, alle belegt, nichts beschriftet.'],
      [
        'Schuss, Gegenschuss',
        GenauAlles,
        'Die Oma sieht nicht einmal auf.',
        [
          ['Gitarrist', 'Was hängt da alles dran?'],
          ['Oma', 'Alles.'],
          ['Gitarrist', 'Und was genau?'],
          ['Oma', 'Genau alles.'],
        ],
      ],
    ],
  },
  {
    titel: '2. Der Spiegel',
    bilder: [
      [
        'Von hinten',
        Links,
        'Einen Platz belegt Sickelzahns Spiegel mit 400 Lampen. Er will noch einen zweiten.',
        [['Sickelzahn', 'Links bin ich fertig. Rechts bin ich noch gar nicht angekommen.']],
      ],
      [
        'Halbnah',
        Lebenswichtig,
        'Die Sängerin will genau diesen Platz.',
        [
          ['Sängerin', 'Zieh den Spiegel raus.'],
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
      ['Nah', Zieht, 'Also ziehen sie auf Verdacht. Erster Stecker.'],
      ['Im Turm', Bim, 'St. Mauritius: Die Glocke bleibt mitten im Schlag stehen. Stille.'],
      ['Totale', Lauschen, 'Das ganze Dorf hält inne und wartet auf das Bam.'],
      ['Nah', BamFehlt, 'Protokoll.', [['Oma', 'Bam fehlt.']]],
    ],
  },
  {
    titel: '4. Das Maar',
    bilder: [
      ['Totale', Leergelaufen, 'Zweiter Stecker. Das Maar läuft gurgelnd ab.'],
      [
        'Nah',
        Frech,
        'Das Ungeheuer war gerade beim Baden.',
        [['Ungeheuer', 'Kann man hier nicht mal anklopfen?']],
      ],
    ],
  },
  {
    titel: '5. Wettziehen',
    bilder: [
      ['Totale', Wettziehen, 'Sickelzahn zieht mit. Es wird ein Wettbewerb.'],
      ['Totale', ParisAus, 'Paris geht aus.'],
      [
        'Schuss, Gegenschuss',
        WarIchDrauf,
        'Kurzes Innehalten.',
        [
          ['Gitarrist', 'War das wichtig?'],
          ['Sickelzahn', 'War ich drauf?'],
        ],
      ],
      [
        'Halbnah',
        Dienstag,
        'Nächster Stecker. Im Kalender fehlt ein Tag.',
        [
          ['Oma', 'Das war der Dienstag.'],
          ['Bassistin', 'Ich hab Dienstag Geburtstag.'],
          ['Oma', 'Jetzt nicht mehr.'],
          ['Bassistin', 'Muss ja.'],
        ],
      ],
    ],
  },
  {
    titel: '6. Ruhe',
    bilder: [
      [
        'Halbtotale',
        Aus,
        'Der Schlagzeuger geht aus, mitten im Satz.',
        [
          ['Schlagzeuger', 'Leute, ich glaub, das ist mei…'],
          ['Gitarrist', 'Schnell, wieder rein!'],
          ['Bassistin', 'Gleich.'],
        ],
      ],
    ],
  },
  {
    titel: '7. Alles zurück, nur falsch',
    bilder: [
      [
        'Halbnah',
        Welcher,
        'Sie stecken alles wieder ein.',
        [['Gitarrist', 'Welcher war welcher?']],
      ],
      ['Totale', TurmLaeutet, 'In Paris läutet der Eiffelturm.'],
      ['Totale', KircheHupt, 'In Steiningen hupt die Kirche wie der Pariser Feierabendverkehr.'],
      [
        'Totale',
        Ebbe,
        'Im Maar ist Ebbe, mit Leuchtturm und Wattwanderung.',
        [['Crew', 'Weird. Das Meer ist gerade away from keyboard.']],
      ],
      [
        'Halbnah',
        Navi,
        'Der Schlagzeuger ist wieder an.',
        [
          ['Schlagzeuger', 'Bitte wenden.'],
          ['Gitarrist', 'Immerhin redet er wieder.'],
        ],
      ],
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
      ['Halbnah', Reicht, 'Der Sängerin reicht es. Sie zieht Sickelzahns Stecker. Glaubt sie.'],
      [
        'Finsternis',
        Finster,
        'Alles weg. Nur Augenpaare.',
        [
          ['Sickelzahn', 'Das war nicht meiner.'],
          ['Sängerin', 'Was war es dann?'],
          ['Oma', 'Der Rest.'],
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
        'Ein Platz ist frei. Der Verstärker brummt, sein Lämpchen leuchtet. Die Band spielt.',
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
      [
        'Totale',
        Bam,
        'Lange Stille. Dann, sehr laut, das Bam. Das ganze Dorf hat gewartet.',
        [['Dorf', 'Ah.']],
      ],
      ['Totale', Schluss, 'Der Termin.'],
    ],
  },
];
export const BILDER = SZENEN.flatMap(({ bilder }) => bilder.map(([, Bild]) => Bild));
