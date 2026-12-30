import { hoeheVon } from '../../../shared/brand/figuren/rigs/groessen.js';
import { Element } from '../Element.jsx';
import { Menge } from '../Menge.jsx';
import { FLUSEN_BREIT, Muff, Zerstieben } from '../Muff.jsx';
import { Terminbild } from '../Terminbild.jsx';
import { Umgebung } from '../Umgebung.jsx';
import { Flaeche, Ort } from '../danke-fuers-holz/helfer.jsx';
import { Fundstueck } from '../fundstuecke.jsx';
import { BuehneFern, Grasrand, Wiesenblick } from '../klo-vier/kulissen.jsx';
import {
  BETRETEN,
  Blick,
  dicht,
  F,
  FREUDE,
  GESTE,
  Leute,
  MIES,
  NEUGIER,
  Saal,
  STAUNEN,
  tut,
} from '../musikwettbewerb/bilder.jsx';
import { Gegenblick } from '../musikwettbewerb/kulissen.jsx';
import { Besen } from '../musikwettbewerb/requisiten.jsx';
import * as M from './megair.jsx';
import * as R from './requisiten.jsx';

/* Storyboard „Luftnummer“: je Einstellung ein Standbild. Ablauf und Dialoge stehen im Dokument der Geschichte, die Sätze hier
   gehören zu den Bildern. */

const TAG = 'steiningen_tag';
const NACHT = 'steiningen_nacht';
const L = '#0b1113';
const GANZ = { x: 960, y: 540, hoehe: 1080 };

const Klein = ({ bild, tag, mass = 0.5, ...ort }) => (
  <Muff bild={`${tag ? 'tag/' : ''}${bild}`} mass={mass} {...ort} />
);
const Breit = ({ bild, tag, mass = 0.56, ...ort }) => (
  <Muff figur="breider-muff" bild={`${tag ? 'tag/' : ''}${bild}`} mass={mass} {...ort} />
);
const in_hand = (inhalt, seite = 'rechts') => ({ hand: `hand_${seite}`, inhalt });
const faust = (seite) => ({ [`hand_form_${seite}`]: 'faust' });
/** Besen in der Hand: Griff auf halber Höhe, Borsten am Boden */
const BESEN = (seite = 'rechts', dreh = 8, mass = 0.62, y = 130) =>
  in_hand(<Besen y={y} dreh={dreh} mass={mass} />, seite);
const PEDAL_ARM = in_hand(<R.Pedal x={-50} y={16} mass={0.4} dreh={-6} />, 'rechts');
const haelt_pedal = {
  oberarm_rechts: 16,
  unterarm_rechts: -96,
  hand_form_rechts: 'faust',
};

/* ---------- 1. Bürgerhaus ---------- */

const Versammlung = () => (
  <Blick {...GANZ}>
    <Saal leer>
      <R.Tafel x={1085} y={652} mass={0.72} />
      <F
        n="buergermeister"
        x={850}
        y={672}
        basis={272}
        pose={tut({ ...haelt_pedal, oberarm_links: 60, unterarm_links: 60 }, NEUGIER, 0, 3)}
        haelt={PEDAL_ARM}
      />
      <Leute liste={dicht('luft-1a', 'neugier', { von: 130, bis: 1800 })} />
    </Saal>
  </Blick>
);
const Ernst = () => (
  <Blick x={905} y={640} hoehe={400}>
    <Saal leer>
      <R.Tafel x={1150} y={740} mass={0.82} />
      <F
        n="sparkassenleitung"
        blick="rechts"
        x={650}
        y={860}
        basis={430}
        pose={{ gesicht: { ...STAUNEN, blick_x: 0.4 }, oberarm_nah: 20, unterarm_nah: 96 }}
      />
      <F
        n="buergermeister"
        x={925}
        y={880}
        basis={500}
        pose={tut(
          { ...haelt_pedal, oberarm_links: 40, unterarm_links: 100, hand_form_links: 'zeigen' },
          { braue: 0.7, lid: -0.05, winkel: -0.2, auf: 0.35 },
          -0.8,
          5,
        )}
        haelt={in_hand(<R.Pedal x={-70} y={18} mass={0.5} dreh={-6} />)}
      />
    </Saal>
  </Blick>
);
const OmaImSaal = () => (
  <Blick x={950} y={800} hoehe={560}>
    <Gegenblick />
    <Leute
      blick="vorn"
      basis={470}
      bezug={900}
      liste={dicht('luft-1c', 'staunen', {
        von: 20,
        bis: 1900,
        blick: 'vorn',
        reihen: [
          [800, 74],
          [850, 84],
          [910, 98],
          [985, 116],
        ],
        frei: [[700, 1130, 890]],
        klein: 0,
      }).filter(([n]) => !['oma', 'buergermeister', 'lehrer'].includes(n))}
    />
    <F
      n="oma"
      x={930}
      y={1090}
      basis={620}
      pose={tut(
        {
          oberarm_links: 22,
          unterarm_links: -72,
          oberarm_rechts: 60,
          unterarm_rechts: 74,
          hand_form_rechts: 'zeigen',
        },
        { braue: -0.2, lid: 0.2, auf: 0.4, winkel: 0.3 },
        0.2,
        -4,
      )}
      haelt={in_hand(<R.Strickzeug mass={0.95} y={14} />, 'links')}
    />
  </Blick>
);
const OmaGegenBuergermeister = () => (
  <Blick x={960} y={650} hoehe={400}>
    <Saal leer>
      <Leute
        blick="vorn"
        basis={420}
        liste={[
          ['baecker', 810, 850, tut(GESTE.hand_am_mund, NEUGIER, 0.5, 4)],
          ['direktorin', 965, 846, tut(GESTE.arme_zu, NEUGIER, 0, -4)],
          ['altenpfleger', 1110, 852, tut(GESTE.frei, STAUNEN, -0.5, 5)],
        ]}
      />
      <F
        n="oma"
        blick="rechts"
        x={720}
        y={930}
        basis={560}
        pose={{ oberarm_nah: 34, unterarm_nah: 92, kopf: -4, gesicht: { auf: 0.35, braue: 0.3 } }}
      />
      <F
        n="buergermeister"
        blick="links"
        x={1220}
        y={940}
        basis={560}
        pose={{
          oberarm_nah: 24,
          unterarm_nah: 104,
          oberarm_fern: 34,
          unterarm_fern: 98,
          kopf: 6,
          gesicht: { ...BETRETEN, blick_y: 0.2 },
        }}
        haelt={{ hand: 'hand_nah', inhalt: <R.Pedal x={-60} y={14} mass={0.5} dreh={-8} /> }}
      />
    </Saal>
  </Blick>
);
const Mitschrift = () => (
  <Blick {...GANZ}>
    <Saal leer />
    <Flaeche>
      <path d="M-20 -20H1940V1100H-20Z" fill="#2a1f19" />
      <path d="M-20 610Q600 560 1940 640V1100H-20Z" fill="#3a2a20" stroke={L} strokeWidth={5} />
    </Flaeche>
    <R.Block
      x={900}
      y={520}
      mass={2.05}
      dreh={-5}
      groesse={40}
      zeilen={['3 Töne aus Stoff', 'sind keine gute Musik', '(so heißen die)', 'Ton 3: raus']}
    />
    <Ort x={1310} y={960} dreh={-38}>
      <Flaeche>
        <path
          d="M-16 -330L16 -330L18 40L-18 40Z"
          fill="#E9B628"
          stroke={L}
          strokeWidth={7}
          strokeLinejoin="round"
        />
        <path
          d="M-16 -330L0 -380L16 -330Z"
          fill="#e6c9a0"
          stroke={L}
          strokeWidth={7}
          strokeLinejoin="round"
        />
        <path d="M-5 -364L0 -380L5 -364Z" fill={L} />
      </Flaeche>
    </Ort>
    <Flaeche>
      {/* Hand mit Stift: Faust von oben, drei Finger am Schaft */}
      <g
        transform="translate(1330 860) rotate(-20)"
        stroke={L}
        strokeWidth={7}
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path d="M150 60L620 250L520 480L70 250Z" fill="#a5472f" />
        <path d="M110 30L190 70L110 270L20 220Z" fill="#c4583b" />
        <path
          d="M-120 -40C-90 -110 20 -120 90 -60C170 0 160 130 90 210C40 250 -40 230 -80 170C-130 110 -150 30 -120 -40Z"
          fill="#d9a884"
        />
        <path
          d="M-60 -96C-120 -150 -170 -160 -196 -132C-210 -108 -170 -80 -108 -40Z"
          fill="#d9a884"
        />
        <path
          d="M-116 -30C-176 -56 -214 -50 -220 -20C-220 8 -176 20 -116 26ZM-118 40C-170 34 -196 48 -194 74C-190 98 -150 98 -98 92Z"
          fill="#c8936f"
        />
        <path d="M-20 -40Q20 0 10 60" fill="none" stroke="#a87456" />
      </g>
    </Flaeche>
  </Blick>
);
/** Die Bäuerin prahlt, der Polizist hat mitgezählt */
const Scheune = () => (
  <Blick x={960} y={650} hoehe={440}>
    <Saal leer>
      <Leute
        blick="vorn"
        basis={400}
        liste={[
          ['foersterin', 860, 846, tut(GESTE.arme_zu, NEUGIER, 0.4, 4)],
          ['festivalfigur', 1010, 850, tut(GESTE.frei, STAUNEN, -0.4, -4)],
        ]}
      />
      <F
        n="baeuerin"
        blick="rechts"
        x={720}
        y={930}
        basis={540}
        pose={{
          oberarm_nah: 22,
          unterarm_nah: 112,
          hand_form_nah: 'daumen',
          kopf: -5,
          gesicht: { braue: 0.7, winkel: 0.8, auf: 0.4 },
        }}
      />
      <F
        n="polizist-1"
        blick="links"
        x={1190}
        y={935}
        basis={540}
        pose={{
          oberarm_nah: 34,
          unterarm_nah: 98,
          hand_form_nah: 'zeigen',
          gesicht: { lid: 0.3, braue: 0.3, auf: 0.12 },
        }}
      />
    </Saal>
  </Blick>
);
const RUFER = [
  ['baeuerin', '#1f3a2c', 'My Dying Dackel!'],
  ['polizist-1', '#3a2130', 'Betrayed by Mutti!'],
  ['feuerwehrfrau', '#4a3a1c', 'When Tears Burn Toast!'],
  ['wirtin', '#1d3440', 'Lauwarmes Bier!'],
];
const Rufe = () => (
  <>
    {RUFER.map(([n, grund], i) => (
      <div
        key={n}
        style={{
          position: 'absolute',
          left: i * 480,
          top: 0,
          width: 480,
          height: 1080,
          overflow: 'hidden',
          background: grund,
          borderLeft: i ? `8px solid ${L}` : undefined,
        }}
      >
        <div style={{ position: 'absolute', left: -960 + 240, top: 0, width: 1920, height: 1080 }}>
          <Blick x={960} y={[625, 700, 625, 625][i]} hoehe={270}>
            <F
              n={n}
              x={960 + [-6, 8, 0, 4][i]}
              y={[920, 940, 925, 915][i] + (hoeheVon(n, 1) - 0.9) * 300}
              basis={520}
              pose={tut(
                [GESTE.hoch('rechts'), GESTE.zeigen('links'), GESTE.jubel, GESTE.hoch('links')][i],
                { braue: 0.9, auf: 0.95, rund: 0.1, zaehne: 0.8, lid: i % 2 ? -0.2 : 0.1 },
                [0.3, -0.4, 0.2, -0.3][i],
                [6, -7, 5, -6][i],
              )}
            />
          </Blick>
        </div>
      </div>
    ))}
  </>
);

/* ---------- 2. Die andere Seite des Saals ---------- */

const FLASCHEN = [
  [560, 905, 0.9],
  [640, 930, 1, '#2f5a3a'],
  [760, 965, 1.05],
  [1010, 975, 1.05, '#2f5a3a'],
  [1090, 950, 0.95],
  [1480, 930, 0.95, '#2f5a3a'],
  [1545, 955, 1],
  [1620, 920, 0.9],
];
const Ecke = ({ nah, children }) => (
  <Saal leer>
    {children}
    {FLASCHEN.filter(([x]) => !nah || x < 700 || x > 1500).map(([x, y, mass, farbe]) => (
      <R.Flasche key={x} {...{ x, y, mass, farbe }} />
    ))}
    <R.Flasche x={1330} y={1000} mass={1} liegt dreh={6} />
  </Saal>
);
const MuffsInDerEcke = () => (
  <Blick x={1060} y={680} hoehe={800}>
    <Ecke>
      <Leute
        liste={[
          ['bauer', 560, 760, 'stehen'],
          ['crew-2', 640, 752, 'breit'],
          ['foersterin', 720, 760, tut(GESTE.hoch('links'), NEUGIER)],
          ['buerger-2', 800, 754, 'stehen'],
          ['tollenfigur', 880, 760, tut(GESTE.hoch('rechts'), NEUGIER)],
          ['handwerkerin', 960, 756, 'stehen'],
          ['festivalfigur', 1045, 762, 'stehen'],
          ['blondfigur', 1125, 756, 'breit'],
        ]}
      />
      <Klein bild="beleidigt_halb_rechts" x={890} y={950} mass={0.62} />
      <Breit bild="gelangweilt_halb_rechts" x={1290} y={945} mass={0.68} />
    </Ecke>
  </Blick>
);
const MuffsMeckern = () => (
  <Blick x={1070} y={840} hoehe={400}>
    <Ecke nah>
      <Klein bild="meckert_halb_rechts" x={860} y={985} mass={0.95} />
      <Breit bild="ratlos_halb_links" x={1310} y={995} mass={0.92} />
    </Ecke>
  </Blick>
);

/* ---------- 3. Alle heißt alle ---------- */

const LehrerSteht = () => (
  <Blick x={960} y={560} hoehe={620}>
    <Gegenblick />
    <Leute
      blick="vorn"
      basis={450}
      bezug={900}
      liste={dicht('luft-3a', 'neugier', {
        von: 340,
        bis: 1600,
        blick: 'vorn',
        reihen: [
          [800, 80],
          [860, 92],
          [935, 108],
        ],
        frei: [[820, 1110, 850]],
        klein: 0,
      }).filter(([n]) => n !== 'lehrer')}
    />
    <F
      n="lehrer"
      x={965}
      y={960}
      basis={600}
      pose={tut(
        {
          ...GESTE.hoch('rechts'),
          hand_form_rechts: 'zeigen',
          oberarm_links: 40,
          unterarm_links: -110,
        },
        { braue: 1, auf: 0.7, winkel: 0.6, zaehne: 0.6 },
        0.6,
        -5,
      )}
    />
  </Blick>
);
const FlascheRollt = () => (
  <Blick x={940} y={860} hoehe={300}>
    <Saal leer>
      <Leute
        blick="hinten"
        basis={560}
        bezug={850}
        liste={[
          ['polizist-1', 640, 850, 'stehen'],
          ['oma', 790, 846, 'breit'],
          ['baecker', 930, 852, 'stehen'],
          ['direktorin', 1080, 846, 'stehen'],
          ['bauer', 1230, 852, 'breit'],
        ]}
      />
      <R.Flasche x={900} y={945} mass={0.85} liegt dreh={-8} />
      <Flaeche>
        <path
          d="M1130 950q40 -8 90 -4M1150 970q30 -4 60 -2M1120 930q30 -8 60 -6"
          fill="none"
          stroke="#8a6a48"
          strokeWidth={6}
          strokeLinecap="round"
        />
      </Flaeche>
    </Saal>
  </Blick>
);
const LehrerNah = () => (
  <Blick x={930} y={590} hoehe={310}>
    <Gegenblick />
    <Leute
      blick="vorn"
      basis={420}
      liste={[
        ['bauer', 1150, 830, tut(GESTE.arme_zu, MIES, -0.9, 6)],
        ['baeuerin', 1290, 840, tut(GESTE.huefte('links'), MIES, -0.9, -4)],
      ]}
    />
    <F
      n="lehrer"
      x={930}
      y={960}
      basis={600}
      pose={tut(GESTE.hand_am_mund, { ...BETRETEN, lid: -0.2, auf: 0.15 }, -0.9, 6)}
    />
    <F
      n="oma"
      blick="rechts"
      x={745}
      y={900}
      basis={560}
      pose={{ gesicht: { lid: 0.4, braue: -0.2, auf: 0.25 } }}
    />
  </Blick>
);
const FellGlatt = () => (
  <Blick x={1000} y={830} hoehe={330}>
    <Ecke nah>
      <Breit bild="ertappt_halb_links" x={1330} y={985} mass={0.85} />
      <Klein bild="selbstzufrieden_vorn" x={930} y={990} mass={1.05} />
    </Ecke>
  </Blick>
);
const VertrautMir = () => (
  <Blick {...GANZ}>
    <Gegenblick />
    <Leute
      blick="vorn"
      basis={470}
      bezug={900}
      liste={dicht('luft-3e', 'mies', {
        von: 30,
        bis: 1900,
        blick: 'vorn',
        reihen: [
          [760, 74],
          [800, 82],
          [850, 92],
        ],
        klein: 0,
      })}
    />
    <Breit bild="ratlos_seite_links" x={1330} y={1030} mass={0.78} />
    <Klein bild="selbstzufrieden_halb_links" x={820} y={1035} mass={0.85} />
  </Blick>
);
const Matschsocke = () => (
  <Blick x={990} y={820} hoehe={360}>
    <Ecke nah>
      <Klein bild="meckert_halb_rechts" x={800} y={985} mass={1.05} dreh={5} />
      <Breit bild="ertappt_halb_links" x={1330} y={1000} mass={0.98} />
    </Ecke>
  </Blick>
);

/* ---------- 4. Megair kommt ---------- */

const Kleine = ({ zeit = 'tag', x = 430, y = 760, mass = 0.42, band = false }) => (
  <BuehneFern {...{ x, y, mass, zeit, band }} />
);
const LetzteSchraube = () => (
  <Blick x={1390} y={790} hoehe={440}>
    <Umgebung name="buehne_tag" />
    <F
      n="handwerkerin"
      blick="rechts"
      licht="buehne_tag"
      x={1418}
      y={990}
      basis={470}
      pose={{
        oberarm_nah: 70,
        unterarm_nah: 22,
        oberarm_fern: 40,
        unterarm_fern: 60,
        hand_form_nah: 'faust',
        gesicht: { braue: 0.3, winkel: 0.7 },
      }}
      haelt={{
        hand: 'hand_nah',
        inhalt: (
          <div style={{ transform: 'scaleX(-1)' }}>
            <R.Akkuschrauber mass={0.62} />
          </div>
        ),
      }}
    />
  </Blick>
);
const Kolonne = () => (
  <Blick {...GANZ}>
    <Wiesenblick>
      {/* Weg vom Hügel herunter */}
      <Flaeche>
        <path
          d="M1960 560Q1500 566 1240 640T900 800Q700 900 820 1100L1960 1100L1960 940Q1500 900 1420 800Q1500 700 1960 660Z"
          fill="#6b5a3c"
          stroke={L}
          strokeWidth={4}
        />
      </Flaeche>
      {[
        [1880, 612, 0.11],
        [1760, 618, 0.14],
        [1610, 634, 0.18, 'Nebel'],
        [1430, 668, 0.24, 'Nebel'],
        [1240, 730, 0.33, 'Ersatznebel'],
        [1080, 836, 0.5, 'Applaus'],
      ].map(([x, y, mass, fracht]) => (
        <M.Laster key={x} {...{ x, y, mass, fracht }} />
      ))}
      <M.Laster x={960} y={1050} mass={0.88} fracht="Ego (Überlänge)" />
      <Kleine x={360} y={760} mass={0.36} />
      <Leute
        licht={TAG}
        blick="hinten"
        basis={230}
        bezug={860}
        liste={[
          ['saengerin', 250, 860, 'stehen'],
          ['bassistin', 330, 868, 'breit'],
          ['gitarrist', 420, 862, 'stehen'],
          ['schlagzeuger', 510, 868, 'stehen'],
        ]}
      />
      <Fundstueck name="badelatschen" x={620} y={1000} mass={0.4} hell={0.85} dreh={10} />
      <Fundstueck name="ente" x={150} y={980} mass={0.36} hell={0.85} />
    </Wiesenblick>
  </Blick>
);
const Gleichschritt = () => (
  <Blick {...GANZ}>
    <Wiesenblick>
      <M.Bandbus x={730} y={830} mass={1.42} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <M.Helfer
          key={i}
          x={1030 + i * 160}
          y={890 - i * 4}
          hoehe={390 - i * 6}
          haltung="schritt"
          spiegeln={false}
        />
      ))}
      <M.Helfer x={800} y={985} hoehe={560} haltung="stehen" mund={0.7} seite={-0.6} />
      <F
        n="bassistin"
        blick="rechts"
        licht={TAG}
        x={420}
        y={990}
        basis={560}
        pose={{
          oberarm_nah: 10,
          unterarm_nah: 60,
          hand_form_nah: 'zeigen',
          gesicht: { braue: 0.6, winkel: 0.4, auf: 0.2 },
        }}
      />
      <Fundstueck name="fischgraete" x={1340} y={1020} mass={0.5} hell={0.85} />
    </Wiesenblick>
  </Blick>
);
const NurEinMund = () => (
  <Blick x={960} y={520} hoehe={560}>
    <Wiesenblick />
    <M.HelferKopf x={420} y={690} mass={1.25} mund={0} seite={0.3} />
    <M.HelferKopf x={1500} y={690} mass={1.25} mund={0} seite={-0.3} />
    <M.HelferKopf x={960} y={730} mass={1.75} mund={0.9} />
  </Blick>
);
const Schatten = () => (
  <Blick {...GANZ}>
    <Wiesenblick>
      <M.Megabuehne x={1290} y={850} mass={0.84} />
      {/* Ihr Schatten: deckend dunklere Wiese über Bühne, Gelände und Dorf */}
      <Flaeche>
        <path
          d="M660 852L560 800L-20 742V1048L420 1062L900 1000L1960 1012V860Z"
          fill="#12180f"
          stroke={L}
          strokeWidth={3}
        />
      </Flaeche>
      <div style={{ position: 'absolute', inset: 0, filter: 'brightness(0.5)' }}>
        <Kleine x={330} y={890} mass={0.34} />
      </div>
      {[720, 1000, 1290, 1580, 1840].map((x) => (
        <M.Helfer key={x} x={x} y={890} hoehe={170} haltung="heben" />
      ))}
      <Leute
        licht={NACHT}
        blick="hinten"
        basis={250}
        bezug={1000}
        liste={[
          ['handwerkerin', 330, 1010, 'stehen'],
          ['crew-3', 420, 1016, 'breit'],
          ['kind-2', 500, 1022, 'stehen'],
          ['sparkassenleitung', 590, 1012, 'stehen'],
          ['pinkfigur', 250, 1018, 'stehen'],
        ]}
      />
      <Fundstueck name="klopapier" x={1150} y={1058} mass={0.45} hell={0.8} />
      <Fundstueck name="gummihuhn" x={1680} y={1055} mass={0.45} hell={0.8} dreh={-6} />
    </Wiesenblick>
  </Blick>
);
const Beeindruckt = () => (
  <Blick x={960} y={600} hoehe={520}>
    <Wiesenblick>
      <Kleine x={960} y={760} mass={0.55} />
      <Leute
        licht={TAG}
        blick="vorn"
        basis={500}
        bezug={940}
        liste={[
          ['crew-3', 560, 930, tut(GESTE.spaehen, STAUNEN, 0, 4, { blick_y: -0.8 })],
          ['baerenfigur', 1370, 930, tut(GESTE.haende_am_mund, STAUNEN, 0, -5, { blick_y: -0.8 })],
          [
            'handwerkerin',
            745,
            945,
            tut(
              { oberarm_rechts: 20, unterarm_rechts: -80, ...faust('rechts') },
              { braue: -0.2, lid: 0.25 },
              0,
              0,
              { blick_y: -0.7 },
            ),
            'vorn',
            in_hand(<R.Akkuschrauber mass={0.7} />),
          ],
          [
            'kind-2',
            950,
            955,
            tut(GESTE.zeigen('links'), { braue: 0.8, auf: 0.5, winkel: 0.4 }, 0, 5, {
              blick_y: -0.9,
            }),
          ],
          [
            'sparkassenleitung',
            1165,
            945,
            tut(GESTE.klatschen, { braue: 0.8, lid: 0.35, winkel: 0.8, auf: 0.2 }, 0, -7, {
              blick_y: -0.8,
            }),
          ],
        ]}
      />
    </Wiesenblick>
  </Blick>
);
const Klopfprobe = () => (
  <Blick x={1100} y={690} hoehe={520}>
    <Wiesenblick />
    <Flaeche>
      <path d="M1130 -20H1960V1100H1130Z" fill="#121212" stroke="#000" strokeWidth={8} />
      <path d="M1144 -20V1100" stroke={M.S.kante} strokeWidth={6} />
      <path
        d="M1130 610l-26 -12M1130 640l-34 0M1130 668l-26 14"
        stroke="#e6dcc0"
        strokeWidth={7}
        strokeLinecap="round"
      />
      <path d="M1400 420L1960 414M1400 760L1960 768" stroke="#2e2e2e" strokeWidth={5} />
    </Flaeche>
    <F
      n="handwerkerin"
      blick="rechts"
      licht={TAG}
      x={1012}
      y={960}
      basis={560}
      pose={{
        oberarm_nah: 66,
        unterarm_nah: 30,
        hand_form_nah: 'faust',
        kopf: -8,
        gesicht: { braue: -0.4, lid: 0.25, winkel: -0.4 },
      }}
    />
    <M.Helfer x={1372} y={985} hoehe={560} haltung={{ al: [66, 4], ar: [-8, 0] }} seite={-0.7} />
    <R.Laut text="pock" x={1010} y={560} groesse={64} dreh={-8} farbe="#e6dcc0" />
  </Blick>
);

/* ---------- 5. Backstage ---------- */

const Backstage = ({ nacht, draussen, children }) => (
  <>
    <R.Zelt nacht={nacht}>
      {draussen ?? (
        <>
          <Wiesenblick zeit={nacht ? 'nacht' : 'tag'} />
          <Kleine x={1470} y={720} mass={0.24} zeit={nacht ? 'nacht' : 'tag'} />
        </>
      )}
    </R.Zelt>
    {children}
  </>
);
const Einzug = () => (
  <Blick {...GANZ}>
    <Backstage>
      <R.Sofa x={330} y={850} mass={0.95} />
      <R.Bierkasten x={690} y={865} mass={0.8} />
      <M.Helfer
        x={1070}
        y={890}
        hoehe={430}
        haltung={{ al: [6, 0], ar: [-6, 0], bl: [16, 6], br: [-12, 6] }}
      />
      <M.Helfer
        x={1660}
        y={890}
        hoehe={430}
        haltung={{ al: [6, 0], ar: [-6, 0], bl: [16, 6], br: [-12, 6] }}
      />
      <M.Saenfte x={1365} y={850} mass={0.78} />
      <M.Helfer
        x={980}
        y={975}
        hoehe={480}
        haltung={{ al: [30, -60], ar: [-34, 44], bl: [14, 6], br: [-10, 6] }}
      />
      <M.Helfer
        x={1750}
        y={975}
        hoehe={480}
        haltung={{ al: [34, -44], ar: [-30, 60], bl: [14, 6], br: [-10, 6] }}
      />
      <Leute
        licht={TAG}
        blick="rechts"
        basis={440}
        bezug={960}
        liste={[
          ['schlagzeuger', 190, 930, { gesicht: STAUNEN }],
          ['bassistin', 340, 950, { oberarm_nah: 20, unterarm_nah: 90, gesicht: STAUNEN }],
          ['saengerin', 500, 965, { gesicht: { braue: 0.8 } }],
          [
            'gitarrist',
            660,
            985,
            {
              oberarm_nah: 30,
              unterarm_nah: 110,
              oberarm_fern: 34,
              unterarm_fern: 100,
              kopf: 10,
              gesicht: STAUNEN,
            },
          ],
        ]}
      />
    </Backstage>
  </Blick>
);
const Bretterboden = () => (
  <Flaeche>
    <rect x={-20} y={-20} width={1960} height={1120} fill="#6b5235" />
    {[90, 260, 420, 600, 770, 950].map((b, i) => (
      <path key={b} d={`M-20 ${b}L1940 ${b + (i % 2 ? 8 : -6)}`} stroke="#463522" strokeWidth={8} />
    ))}
    {[
      [300, 90],
      [1240, 90],
      [760, 260],
      [1600, 260],
      [420, 420],
      [1120, 420],
      [240, 600],
      [1420, 600],
      [880, 770],
      [1700, 770],
      [520, 950],
    ].map(([a, b]) => (
      <path key={`${a}${b}`} d={`M${a} ${b}v170`} stroke="#463522" strokeWidth={6} />
    ))}
    {[
      [200, 180],
      [980, 170],
      [1500, 510],
      [640, 690],
      [1250, 860],
      [330, 860],
    ].map(([a, b]) => (
      <path
        key={`${a}m${b}`}
        d={`M${a} ${b}q60 -14 130 4M${a + 20} ${b + 18}q50 -8 90 2`}
        fill="none"
        stroke="#5a4329"
        strokeWidth={6}
        strokeLinecap="round"
      />
    ))}
  </Flaeche>
);
const DreiHuellen = () => (
  <Blick {...GANZ}>
    <Bretterboden />
    <Flaeche>
      <path d="M430 -20H1490L1470 130L450 138Z" fill="#121212" stroke="#000" strokeWidth={8} />
      <path d="M470 116L1450 108" stroke={M.S.kante} strokeWidth={5} />
      <path d="M-20 -20H300L250 150L-20 200Z" fill="#6a2a3a" stroke={L} strokeWidth={6} />
    </Flaeche>
    <M.Huelle x={370} y={590} wer="vince" dreh={-16} mass={1.2} />
    <M.Huelle x={1590} y={590} wer="slim" dreh={20} mass={1.2} hand={false} />
    <M.Huelle x={920} y={640} wer="ricky" dreh={3} mass={1.3} mund={0.35} />
    <Fundstueck name="kassette" x={1790} y={170} mass={0.6} hell={0.9} dreh={14} flach={1} />
  </Blick>
);
const DieHand = () => (
  <Blick {...GANZ}>
    <Bretterboden />
    <M.Hand x={940} y={620} mass={4.4} dreh={-8} flach={0.85} />
    <R.Bierkasten x={330} y={420} mass={2.2} />
    <R.Flasche x={1480} y={330} mass={2} liegt dreh={12} />
  </Blick>
);
const Schrubben = () => (
  <Blick x={890} y={700} hoehe={760}>
    <Backstage>
      <M.Saenfte x={1500} y={800} mass={0.62} offen />
      <R.Sofa x={330} y={820} mass={0.9} />
      <Leute
        licht={TAG}
        blick="vorn"
        basis={430}
        bezug={940}
        liste={[
          [
            'schlagzeuger',
            610,
            850,
            tut(
              {
                oberarm_rechts: 26,
                unterarm_rechts: -40,
                oberarm_links: 20,
                unterarm_links: -70,
                ...faust('rechts'),
                ...faust('links'),
              },
              BETRETEN,
              0.6,
              7,
            ),
            'vorn',
            BESEN('rechts', 16),
          ],
          [
            'gitarrist',
            1230,
            850,
            tut(
              {
                oberarm_links: 26,
                unterarm_links: -40,
                oberarm_rechts: 20,
                unterarm_rechts: -70,
                ...faust('rechts'),
                ...faust('links'),
              },
              BETRETEN,
              -0.6,
              -7,
            ),
            'vorn',
            BESEN('links', -16),
          ],
          [
            'bassistin',
            270,
            940,
            tut({ oberarm_rechts: 30, unterarm_rechts: -30, ...faust('rechts') }, BETRETEN, 0.8, 9),
            'vorn',
            BESEN('rechts', 18, 0.72),
          ],
        ]}
      />
      <M.Huelle x={900} y={930} wer="ricky" dreh={84} flach={0.42} mass={1.15} mund={0.3} />
      <F
        n="saengerin"
        blick="rechts"
        licht={TAG}
        x={430}
        y={1010}
        basis={470}
        pose={{
          rumpf: 20,
          oberarm_nah: 50,
          unterarm_nah: 30,
          oberarm_fern: 40,
          unterarm_fern: 20,
          hand_form_nah: 'faust',
          kopf: 8,
          gesicht: { ...NEUGIER, blick_y: 0.8 },
        }}
        haelt={{ hand: 'hand_nah', inhalt: <Besen x={26} y={92} dreh={-24} mass={0.62} /> }}
      />
    </Backstage>
  </Blick>
);
const DieFalte = () => (
  <Blick {...GANZ}>
    <Bretterboden />
    <M.Huelle x={900} y={1230} wer="ricky" dreh={-14} mass={3.7} mund={0.55} />
  </Blick>
);

/* ---------- 6. Es fehlt an Luft ---------- */

const Panik = () => (
  <Blick {...GANZ}>
    <Backstage>
      <R.Sofa x={350} y={840} mass={1} />
      <M.Helfer x={150} y={880} hoehe={450} haltung="knien" mund={0} seite={0.6} />
      <M.Helfer x={560} y={900} hoehe={450} haltung="knien" mund={0} spiegeln seite={0.6} />
      <M.Kiste x={900} y={890} mass={0.95} text="Nebel" />
      <M.Helfer x={760} y={945} hoehe={460} haltung="suchen" mund={0.6} seite={0.5} />
      <M.Kiste x={1780} y={960} mass={0.95} text="Luft" />
      <M.Helfer x={1610} y={975} hoehe={460} haltung="suchen" mund={0.8} seite={0.5} />
      <M.Helfer x={1370} y={880} hoehe={450} haltung="rennen" mund={1} seite={-0.6} spiegeln />
      <M.Helfer x={1130} y={1000} hoehe={520} haltung="rennen" mund={1} spiegeln seite={0.6} />
    </Backstage>
  </Blick>
);
const LeereKiste = () => (
  <Blick {...GANZ}>
    <Flaeche>
      <rect x={-20} y={-20} width={1960} height={1120} fill="#4c5a3c" />
      <path
        d="M960 -20L700 -20L900 500ZM1300 -20L1940 300L1100 500ZM-20 500L-20 900L800 560Z"
        fill="#3b4730"
      />
    </Flaeche>
    <M.HelferKopf x={960} y={560} mass={1.5} mund={0.9} dreh={0} />
    <Ort x={470} y={520} dreh={52}>
      <M.HelferKopf x={0} y={0} mass={1.4} mund={0.3} />
    </Ort>
    <Ort x={1450} y={520} dreh={-52}>
      <M.HelferKopf x={0} y={0} mass={1.4} mund={0.3} />
    </Ort>
    <Flaeche>
      <path
        fillRule="evenodd"
        d="M-20 -20H1940V1100H-20ZM330 120L1590 104L1620 900L300 916Z"
        fill="#121212"
        stroke="#000"
        strokeWidth={10}
      />
      <path
        d="M330 120L1590 104L1620 900L300 916Z"
        fill="none"
        stroke={M.S.kante}
        strokeWidth={8}
      />
      <path
        d="M-20 -20L330 120M1940 -20L1590 104M-20 1100L300 916M1940 1100L1620 900"
        stroke="#373737"
        strokeWidth={6}
      />
      <path
        d="M60 300L280 330M70 700L262 690M1680 320L1900 280M1700 700L1890 720M700 960L710 1080M1200 950L1210 1080"
        stroke="#2e2e2e"
        strokeWidth={6}
      />
    </Flaeche>
    <R.Laut text="Leer!" x={960} y={985} groesse={120} farbe="#f3f3f3" dreh={-2} />
  </Blick>
);
const MuffsKommen = () => (
  <Blick x={1300} y={700} hoehe={640}>
    <Backstage>
      <Breit tag bild="selbstzufrieden_halb_links" x={1520} y={880} mass={0.74} />
      <Klein tag bild="selbstzufrieden_halb_links" x={1190} y={950} mass={0.72} />
      <F
        n="pinkfigur"
        blick="rechts"
        licht={TAG}
        x={850}
        y={960}
        basis={500}
        pose={{ gesicht: STAUNEN }}
      />
    </Backstage>
  </Blick>
);
const Socken = () => (
  <Blick x={1210} y={800} hoehe={420}>
    <Backstage>
      <Breit tag bild="stimmt_zu_halb_links" x={1370} y={960} mass={1.12} />
      <Klein tag bild="meckert_halb_links" x={970} y={970} mass={0.85} />
    </Backstage>
  </Blick>
);
const BesenBlick = () => (
  <Blick x={820} y={620} hoehe={430}>
    <Backstage>
      <Leute
        licht={TAG}
        blick="vorn"
        basis={540}
        bezug={960}
        liste={[
          ['gitarrist', 560, 950],
          ['saengerin', 745, 970],
          ['bassistin', 925, 965],
          ['schlagzeuger', 1110, 950],
        ].map(([n, x, y], i) => [
          n,
          x,
          y,
          tut(
            { oberarm_rechts: 24, unterarm_rechts: -96, ...faust('rechts') },
            { braue: 1, lid: 0.45, blick_y: 1, winkel: -0.9 },
            [0.4, -0.3, 0.3, -0.4][i],
            [6, -5, 7, -6][i],
          ),
          'vorn',
          BESEN('rechts', 2, 0.8, 232),
        ])}
      />
    </Backstage>
  </Blick>
);
const Leise = () => (
  <Blick x={960} y={620} hoehe={330}>
    <Backstage>
      <M.Helfer x={1270} y={960} hoehe={560} haltung="stehen" seite={-0.8} />
      <F
        n="handwerkerin"
        blick="rechts"
        licht={TAG}
        x={640}
        y={930}
        basis={560}
        pose={{ gesicht: { braue: 0.5 } }}
      />
      <F
        n="pinkfigur"
        licht={TAG}
        x={945}
        y={920}
        basis={620}
        pose={tut(
          { oberarm_rechts: 26, unterarm_rechts: 90, oberarm_links: 26, unterarm_links: 90 },
          { braue: 0.8, auf: 0.25, winkel: 0.1 },
          0.5,
          5,
        )}
      />
    </Backstage>
  </Blick>
);
const Landluft = () => (
  <Blick x={960} y={655} hoehe={650}>
    <Backstage>
      <M.Helfer
        x={1180}
        y={960}
        hoehe={600}
        haltung={{ al: [22, 0], ar: [-22, 0], neig: -14 }}
        mund={0}
        seite={-0.8}
      />
      <F
        n="baeuerin"
        blick="rechts"
        licht={TAG}
        x={720}
        y={960}
        basis={560}
        pose={{
          oberarm_nah: -14,
          unterarm_nah: 96,
          kopf: -4,
          gesicht: { braue: 0.6, winkel: 0.9, auf: 0.15 },
        }}
      />
      <Flaeche>
        <path
          d="M800 800q26 -34 52 -8t50 -14M806 710q30 -34 60 -6t62 -16M820 620q30 -30 58 -4t56 -14"
          fill="none"
          stroke="#8f9a4a"
          strokeWidth={8}
          strokeLinecap="round"
        />
      </Flaeche>
    </Backstage>
  </Blick>
);
/** Drei gleiche Münder in Panik, davor die Bassistin */
const KeineLuft = () => (
  <Blick x={960} y={620} hoehe={620}>
    <Backstage>
      <M.HelferKopf x={1440} y={640} mass={1.2} mund={1} seite={-0.6} dreh={7} />
      <M.HelferKopf x={1210} y={690} mass={1.35} mund={1} seite={-0.6} dreh={-3} />
      <M.HelferKopf x={950} y={760} mass={1.5} mund={1} seite={-0.6} dreh={-9} />
      <F
        n="bassistin"
        blick="rechts"
        licht={TAG}
        x={560}
        y={1150}
        basis={820}
        pose={{ kopf: -5, gesicht: { braue: 0.9, lid: 0.15, auf: 0.25 } }}
      />
    </Backstage>
  </Blick>
);
const Kostprobe = () => (
  <Blick x={960} y={640} hoehe={600}>
    <Backstage>
      <M.Helfer x={1430} y={930} hoehe={560} haltung="halten" mund={0.8} seite={-0.5} />
      <M.Helfer x={1250} y={950} hoehe={580} haltung="stehen" mund={1} seite={-0.4} />
      <M.Helfer
        x={1000}
        y={965}
        hoehe={600}
        haltung={{ al: [48, 160], ar: [-12, 0], neig: 4 }}
        mund={0.4}
        seite={-0.6}
      />
      <F
        n="bassistin"
        blick="rechts"
        licht={TAG}
        x={610}
        y={970}
        basis={560}
        pose={{ oberarm_nah: 14, unterarm_nah: 88, gesicht: { braue: 0.9, lid: 0.15, auf: 0.25 } }}
        haelt={{ hand: 'hand_nah', inhalt: <Besen y={130} dreh={4} mass={0.7} /> }}
      />
      <Flaeche>
        <path
          d="M790 420q30 -26 60 -4t60 -4M770 470q24 -20 46 -2t40 -4"
          fill="none"
          stroke="#e6dcc0"
          strokeWidth={7}
          strokeLinecap="round"
        />
      </Flaeche>
    </Backstage>
  </Blick>
);

/* ---------- 7. Der Tankwagen ---------- */

/** Das Backstage-Zelt von außen, offener Eingang rechts; Nullpunkt unten in der Mitte */
const ZeltAussen = ({ x, y, mass }) => {
  const st = { stroke: L, strokeWidth: 5, strokeLinejoin: 'round', strokeLinecap: 'round' };
  return (
    <Ort {...{ x, y, mass }}>
      <Flaeche>
        <path d="M-330 6L300 0L330 18L-300 28Z" fill="#141a10" />
        <path d="M-300 4L-292 -210L286 -214L292 0Z" fill="#4c5a3c" {...st} />
        <path d="M150 -4L160 -190Q205 -214 250 -190L262 -4Z" fill="#23291c" {...st} />
        <path d="M160 -190Q140 -110 118 -84L132 -78L150 -4Z" fill="#5b6a45" {...st} />
        <path
          d="M-330 -196Q-160 -250 -30 -366Q110 -252 322 -200L290 -176L-300 -172Z"
          fill="#5b6a45"
          {...st}
        />
        <path
          d="M-30 -360Q-60 -260 -90 -178M-30 -360Q30 -260 80 -180"
          fill="none"
          {...st}
          stroke="#3b4730"
          strokeWidth={9}
        />
        <path
          d="M-180 -166L-176 -10M-40 -168L-38 -12M80 -168L84 -14"
          fill="none"
          {...st}
          stroke="#3b4730"
          strokeWidth={8}
        />
        <path d="M-30 -366L-30 -416" {...st} strokeWidth={9} />
        <path
          d="M-28 -414Q10 -424 34 -404Q8 -396 -28 -390Z"
          fill="#E9B628"
          {...st}
          strokeWidth={4}
        />
        <path
          d="M-300 -180L-380 10M288 -182L372 6"
          fill="none"
          {...st}
          stroke="#c79a45"
          strokeWidth={4}
        />
      </Flaeche>
    </Ort>
  );
};
const Rueckwaerts = () => (
  <Blick {...GANZ}>
    <Wiesenblick>
      <Kleine x={1500} y={735} mass={0.34} />
      <ZeltAussen x={235} y={860} mass={0.98} />
      <R.Tankwagen x={1010} y={890} mass={0.96} />
      <Leute
        licht={TAG}
        blick="vorn"
        basis={360}
        bezug={1000}
        liste={[
          ['buergermeister', 1560, 930, tut(GESTE.arme_zu, NEUGIER, -0.8, -5)],
          ['oma', 1650, 940, tut(GESTE.hand_am_mund, NEUGIER, -0.7, 4)],
          ['baecker', 1745, 932, tut(GESTE.huefte('links'), STAUNEN, -0.8, 0)],
          ['pinkfigur', 1600, 1035, 'stehen', 'hinten'],
          ['lehrer', 1710, 1040, 'breit', 'hinten'],
        ]}
      />
      <F
        n="gitarrist"
        blick="rechts"
        licht={TAG}
        x={400}
        y={1000}
        basis={400}
        pose={{
          oberarm_nah: 104,
          unterarm_nah: 12,
          oberarm_fern: 84,
          unterarm_fern: 16,
          gesicht: FREUDE,
        }}
      />
      <Fundstueck name="gummihuhn" x={860} y={1010} mass={0.42} hell={0.85} />
      <Fundstueck name="code-zettel" x={1240} y={1030} mass={0.42} hell={0.85} dreh={-8} />
    </Wiesenblick>
  </Blick>
);
const DannPusteIch = () => (
  <Blick x={960} y={570} hoehe={380}>
    <Wiesenblick />
    <R.Tankwagen x={1010} y={1085} mass={1.7} />
    <F
      n="feuerwehrfrau"
      blick="links"
      licht={TAG}
      x={1180}
      y={960}
      basis={570}
      pose={{
        oberarm_nah: 30,
        unterarm_nah: 104,
        hand_form_nah: 'daumen',
        gesicht: { braue: 0.5, winkel: 0.8, auf: 0.2 },
      }}
    />
    <F
      n="schlagzeuger"
      blick="rechts"
      licht={TAG}
      x={740}
      y={960}
      basis={540}
      pose={{ oberarm_nah: 20, unterarm_nah: 96, gesicht: { braue: 0.9, auf: 0.25 } }}
    />
  </Blick>
);
const Weinprobe = () => (
  <Blick x={960} y={600} hoehe={560}>
    <Backstage>
      <M.HelferKopf x={1090} y={760} mass={1.7} mund={0} seite={-0.8} dreh={-7} />
      <R.Schlauch d="M200 1100Q300 860 520 740T770 640" ende={[770, 640]} dreh={-16} b={56} />
    </Backstage>
  </Blick>
);
/** Die Feuerwehrfrau hält den Schlauch, der Helfer zeigt nur knapp auf die Hülle */
const WoIstDasVentil = () => (
  <Blick x={960} y={715} hoehe={590}>
    <Backstage>
      <M.Helfer
        x={1330}
        y={930}
        hoehe={490}
        haltung={{ ar: [-12, 0], al: [34, -8] }}
        mund={0}
        seite={-0.7}
      />
      <F
        n="saengerin"
        blick="rechts"
        licht={TAG}
        x={620}
        y={930}
        basis={530}
        pose={{ oberarm_nah: 24, unterarm_nah: 88, kopf: 6, gesicht: { braue: 0.8, auf: 0.3 } }}
      />
      <F
        n="feuerwehrfrau"
        blick="rechts"
        licht={TAG}
        x={900}
        y={930}
        basis={530}
        pose={{
          oberarm_nah: 26,
          unterarm_nah: 62,
          hand_form_nah: 'faust',
          kopf: 4,
          gesicht: { braue: 0.7, winkel: -0.3, auf: 0.1 },
        }}
      />
      <R.Schlauch d="M380 1100Q640 1010 800 900T985 706" ende={[985, 706]} dreh={-24} b={34} />
      <M.Huelle x={1130} y={985} wer="ricky" dreh={86} flach={0.4} mass={1.05} />
    </Backstage>
  </Blick>
);
/** Vorn schauen alle woandershin, hinten kniet der Helfer hinter der Hülle */
const AlleSchauenWeg = () => (
  <Blick x={960} y={650} hoehe={720}>
    <Backstage>
      <M.Helfer x={985} y={800} hoehe={400} haltung="knien" />
      <R.Schlauch d="M1960 1000Q1500 960 1240 870T1010 800" b={26} />
      <M.Huelle x={985} y={850} wer="ricky" dreh={86} flach={0.5} mass={0.85} />
      <Leute
        licht={TAG}
        basis={680}
        bezug={1190}
        liste={[
          [
            'saengerin',
            470,
            1190,
            { kopf: -6, gesicht: { braue: 0.9, blick_y: -0.7, rund: 0.6, auf: 0.12 } },
            'links',
          ],
          [
            'schlagzeuger',
            735,
            1220,
            { kopf: -5, gesicht: { braue: 1, blick_x: -0.7, blick_y: -0.9, rund: 0.6, auf: 0.12 } },
            'vorn',
          ],
          [
            'feuerwehrfrau',
            1400,
            1190,
            { kopf: -6, gesicht: { braue: 0.8, blick_y: -0.7, rund: 0.6, auf: 0.12 } },
            'rechts',
          ],
        ]}
      />
    </Backstage>
  </Blick>
);
const EinStiefel = () => (
  <Blick {...GANZ}>
    <Bretterboden />
    {/* Der Schlauch verschwindet unter der Hülle */}
    <R.Schlauch d="M1960 1010Q1640 960 1520 760T1340 400" b={50} />
    <M.Huelle x={1330} y={210} wer="ricky" dreh={22} mass={2.4} />
    {/* Stiefel, der sich aufgerichtet hat */}
    <Stiefel x={560} y={900} mass={2.4} />
    <R.Laut text="Pffff" x={330} y={620} groesse={130} farbe="#f3f3f3" />
  </Blick>
);
/** Praller Stiefel im Großformat, Sohle auf dem Nullpunkt; biss: Delle mit Zahnabdruck an der Spitze */
function Stiefel({ x, y, mass = 1, dreh = 0 }) {
  const st = { stroke: '#000', strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' };
  return (
    <Ort {...{ x, y, mass, dreh }}>
      <Flaeche>
        <path
          d="M-66 -196C-90 -140 -84 -60 -70 -14C-20 2 110 2 160 -14C186 -40 170 -92 118 -98C92 -100 74 -104 66 -120C76 -150 76 -176 62 -198C24 -212 -30 -210 -66 -196Z"
          fill="#121212"
          {...st}
        />
        <path
          d="M-66 -184C-80 -130 -76 -66 -64 -30M100 -86C130 -82 148 -66 150 -44"
          fill="none"
          {...st}
          stroke={M.S.kante}
          strokeWidth={7}
        />
        <path d="M-72 -16C-20 0 110 0 162 -16L158 6L30 8L24 24L-66 22Z" fill={M.S.weiss} {...st} />
        <path d="M-72 -168L66 -172L66 -154L-74 -150Z" fill={M.S.weiss} {...st} />
        <path
          d="M-10 -150L70 -96M20 -156L84 -112M-6 -110L52 -140M10 -86L74 -124"
          fill="none"
          {...st}
          stroke={M.S.weiss}
          strokeWidth={6}
        />
      </Flaeche>
    </Ort>
  );
}
const BesenUebergabe = () => (
  <Blick x={1240} y={590} hoehe={620}>
    <Backstage
      draussen={
        <>
          <Wiesenblick />
          <Kleine x={1470} y={610} mass={0.3} />
          <Leute
            licht={TAG}
            basis={210}
            bezug={740}
            liste={dicht('luft-7e', 'neugier', {
              von: 1240,
              bis: 1700,
              reihen: [
                [640, 32],
                [670, 36],
                [705, 40],
                [745, 44],
                [790, 50],
              ],
              klein: 0,
            })}
          />
        </>
      }
    >
      <F
        n="saengerin"
        blick="links"
        licht={TAG}
        x={1190}
        y={960}
        basis={600}
        pose={{
          oberarm_nah: 58,
          unterarm_nah: 26,
          hand_form_nah: 'faust',
          gesicht: { braue: 0.4, winkel: 0.7, auf: 0.2 },
        }}
        haelt={{ hand: 'hand_nah', inhalt: <Besen y={150} mass={0.95} dreh={-3} /> }}
      />
      <M.Helfer x={860} y={970} hoehe={620} haltung={{ al: [10, 0], ar: [-70, 10] }} seite={0.7} />
    </Backstage>
  </Blick>
);

/* ---------- 8. Zwei Bühnen ---------- */

/** Menge vor der kleinen Bühne: gleiche Bühne wie `BuehneFern`, dicht davor */
const KonzertNacht = ({ x, y, mass, reihen = [0, 1, 2, 3, 4], band = true }) => (
  <>
    <BuehneFern {...{ x, y, mass, band }} zeit="nacht" />
    <Ort x={x - 960 * mass} y={y - 960 * mass} mass={mass}>
      <Menge licht="buehne_nacht" reihen={reihen} />
    </Ort>
  </>
);
const ZweiBuehnen = () => (
  <Blick {...GANZ}>
    <Wiesenblick zeit="nacht">
      <M.Megabuehne x={1390} y={870} mass={0.7} licht />
      <KonzertNacht x={400} y={820} mass={0.4} />
      <Klein bild="hinten" x={1300} y={985} mass={0.2} />
      <Breit bild="hinten" x={1420} y={990} mass={0.22} />
      <Fundstueck name="fischgraete" x={1010} y={1010} mass={0.4} hell={0.5} dreh={-9} />
      <Fundstueck name="klopapier" x={1690} y={1020} mass={0.4} hell={0.5} />
    </Wiesenblick>
  </Blick>
);
const GutePlaetze = () => (
  <Blick x={960} y={720} hoehe={500}>
    <Wiesenblick zeit="nacht">
      <M.Megabuehne x={960} y={860} mass={1.05} licht />
      <Klein bild="selbstzufrieden_seite_rechts" x={760} y={935} mass={0.72} />
      <Breit bild="eingenickt_seite_links" x={1160} y={940} mass={0.72} />
    </Wiesenblick>
  </Blick>
);
const seil = (punkte) => (
  <Flaeche>
    {punkte.map(([a, b, c, d]) => (
      <g key={`${a}${c}`} fill="none" strokeLinecap="round">
        <path
          d={`M${a} ${b}Q${(a + c) / 2 + 14} ${(b + d) / 2} ${c} ${d}`}
          stroke="#000"
          strokeWidth={10}
        />
        <path
          d={`M${a} ${b}Q${(a + c) / 2 + 14} ${(b + d) / 2} ${c} ${d}`}
          stroke="#b9b9b9"
          strokeWidth={4}
        />
      </g>
    ))}
  </Flaeche>
);
const Aufstieg = () => (
  <Blick {...GANZ}>
    <Wiesenblick zeit="nacht">
      {seil([
        [500, 330, 640, 640],
        [960, 360, 960, 640],
        [1420, 330, 1290, 640],
      ])}
      <M.Rocker x={390} y={370} mass={1.02} wer="vince" blick={[-1, -0.4]} dreh={-8} mund={0.4} />
      <M.Rocker x={1540} y={370} mass={1.02} wer="slim" blick={[1, -0.6]} dreh={9} mund={0.4} />
      <M.Rocker x={960} y={395} mass={1.12} wer="ricky" blick={[0.2, -1]} mund={0.9} />
      <M.Megabuehne x={960} y={1200} mass={0.62} licht />
      <R.Nebel y={990} von={250} bis={1680} />
      <Klein bild="hinten" x={880} y={1070} mass={0.24} />
      <Breit bild="hinten" x={1010} y={1070} mass={0.27} />
    </Wiesenblick>
  </Blick>
);
const VonOben = () => (
  <Blick {...GANZ}>
    <Wiesenblick zeit="nacht">
      <Klein bild="selbstzufrieden_vorn" x={900} y={800} mass={0.2} />
      <Breit bild="gaehnt_vorn" x={1030} y={806} mass={0.22} />
      <Fundstueck name="ente" x={1330} y={860} mass={0.3} hell={0.5} />
      <Fundstueck name="kassette" x={560} y={900} mass={0.3} hell={0.5} dreh={9} />
    </Wiesenblick>
    {/* Die Stiefel von Ricky Ventil, von hinten über ihn hinweg gesehen */}
    <Stiefel x={330} y={260} mass={1.7} dreh={12} />
    <Stiefel x={1450} y={240} mass={1.7} dreh={-6} />
  </Blick>
);
const DreiBlicke = () => (
  <>
    <AbendHimmel />
    <M.Rocker
      x={360}
      y={1070}
      mass={2.1}
      wer="vince"
      blick={[-1, 0]}
      mund={0.35}
      dreh={-5}
      arme={[30, -30]}
    />
    <M.Rocker
      x={1580}
      y={1070}
      mass={2.1}
      wer="slim"
      blick={[1, -0.8]}
      mund={0}
      dreh={6}
      arme={[30, -30]}
    />
    <M.Rocker x={960} y={1120} mass={2.4} wer="ricky" blick={[0, -1]} mund={0.8} arme={[30, -30]} />
  </>
);
const AbendHimmel = () => (
  <Blick x={960} y={250} hoehe={480}>
    <Wiesenblick zeit="nacht" />
  </Blick>
);

/* ---------- 9. Der Biss ---------- */

/** Von hinten über die Muffs hinweg: Er hält die Hand ans Ohr */
const NichtHoeren = () => (
  <Blick {...GANZ}>
    <Wiesenblick zeit="nacht">
      {seil([
        [840, 420, 790, 1100],
        [1080, 420, 1130, 1100],
      ])}
      <M.Rocker
        x={960}
        y={400}
        mass={1.2}
        wer="ricky"
        blick={[-1, -0.6]}
        mund={0.9}
        dreh={-5}
        arme={[172, -58]}
      />
      <Klein bild="hinten" x={560} y={1020} mass={0.5} />
      <Breit bild="hinten" x={1430} y={1040} mass={0.62} />
    </Wiesenblick>
  </Blick>
);
const KeineHaende = () => (
  <Blick x={1000} y={790} hoehe={440}>
    <Wiesenblick zeit="nacht">
      <Klein bild="ertappt_halb_rechts" x={720} y={950} mass={0.8} />
      <Breit bild="ratlos_vorn" x={1190} y={965} mass={0.9} />
    </Wiesenblick>
  </Blick>
);
const Huhu = () => (
  <Blick x={960} y={720} hoehe={560}>
    <Wiesenblick zeit="nacht">
      <M.Megabuehne x={1150} y={840} mass={1.05} licht />
      <Stiefel x={600} y={600} mass={1.05} dreh={6} />
      <Flaeche>
        <path
          d="M800 962q40 14 84 2M790 985q60 14 110 0"
          fill="none"
          stroke="#29503a"
          strokeWidth={8}
          strokeLinecap="round"
        />
      </Flaeche>
      <Klein bild="laut_a" x={845} y={900} mass={0.72} quetsch={1.14} />
      <Breit bild="gelangweilt_halb_links" x={1260} y={960} mass={0.74} />
    </Wiesenblick>
  </Blick>
);
const AugeZuckt = () => (
  <Blick x={960} y={690} hoehe={150}>
    <Wiesenblick zeit="nacht">
      <Klein bild="beleidigt_vorn" x={960} y={840} mass={1.05} />
    </Wiesenblick>
  </Blick>
);
const Biss = () => (
  <>
    <AbendHimmel />
    <Stiefel x={760} y={520} mass={3} dreh={-4} />
    <Klein bild="meckert_seite_links" x={1370} y={690} mass={1.45} dreh={16} />
    <R.Laut text="Haps" x={1560} y={170} groesse={150} dreh={7} />
  </>
);
const DaIstJaJemand = () => (
  <>
    <AbendHimmel />
    <M.Rocker
      x={960}
      y={1290}
      mass={3.4}
      wer="ricky"
      blick={[0.35, 1]}
      mund={0.35}
      arme={[24, -24]}
      dreh={5}
    />
  </>
);
const Schleifen = () => (
  <Blick {...GANZ}>
    <Wiesenblick zeit="nacht">
      <KonzertNacht x={330} y={850} mass={0.3} reihen={[0, 1, 2, 3]} />
      <M.Megabuehne x={1430} y={860} mass={0.5} licht />
      <Flaeche>
        <path
          d="M1420 480C1200 200 900 120 760 300S980 560 1060 360S700 40 430 190S330 470 520 440"
          fill="none"
          stroke="#000"
          strokeWidth={20}
          strokeLinecap="round"
          strokeDasharray="60 34"
        />
        <path
          d="M1420 480C1200 200 900 120 760 300S980 560 1060 360S700 40 430 190S330 470 520 440"
          fill="none"
          stroke="#f3f3f3"
          strokeWidth={9}
          strokeLinecap="round"
          strokeDasharray="60 34"
        />
      </Flaeche>
      <M.Rocker
        x={560}
        y={420}
        mass={0.52}
        wer="ricky"
        leer={0.45}
        blick={[0, 0]}
        mund={1}
        dreh={104}
        arme={[150, -150]}
      />
      {[
        [1270, 300, 'Peng'],
        [1650, 210, 'Peng'],
      ].map(([x, y, t], i) => (
        <g key={x}>
          <Knall x={x} y={y} />
          <M.Huelle
            x={x + 20}
            y={y + 60}
            wer={i ? 'slim' : 'vince'}
            mass={0.34}
            dreh={i ? -40 : 50}
            schatten={false}
          />
          <R.Laut text={t} x={x + 10} y={y - 120} groesse={82} dreh={i ? 8 : -8} />
        </g>
      ))}
    </Wiesenblick>
  </Blick>
);
/** Gezackte Wolke eines geplatzten Ballons, runde Zacken statt Blitzform */
const Knall = ({ x, y, mass = 1 }) => (
  <Ort {...{ x, y, mass }}>
    <Flaeche>
      <path
        d="M0 -150L34 -92L98 -118L94 -50L160 -28L104 18L132 84L64 78L36 146L-10 92L-74 126L-76 58L-146 46L-100 -4L-142 -66L-70 -64L-62 -132L-18 -92Z"
        fill="#f3f3f3"
        stroke="#000"
        strokeWidth={8}
        strokeLinejoin="round"
      />
    </Flaeche>
  </Ort>
);
const InDerBuche = () => (
  <Blick {...GANZ}>
    <Wiesenblick zeit="nacht">
      <Element name="laubbaum" x={960} y={1060} mass={7.2} />
      <M.Huelle x={690} y={420} wer="vince" mass={0.72} dreh={-28} schatten={false} />
      <M.Huelle x={1240} y={430} wer="slim" mass={0.72} dreh={150} schatten={false} hand={false} />
      <M.Huelle x={965} y={330} wer="ricky" mass={0.8} dreh={14} schatten={false} mund={0.4} />
    </Wiesenblick>
  </Blick>
);

/* ---------- 10. Triple Bass ---------- */

const NaLos = () => (
  <Blick x={960} y={640} hoehe={470}>
    <Umgebung name="buehne_nacht" bewegt ohne="licht wortmarke" />
    <Element name="bassdrum" x={960} y={795} mass={1.5} />
    <F
      n="schlagzeuger"
      licht="buehne_nacht"
      x={800}
      y={800}
      basis={430}
      pose={tut(
        { oberarm_rechts: 60, unterarm_rechts: 70, oberarm_links: 14 },
        { braue: 0.7, auf: 0.3, winkel: 0.7 },
        0.8,
        6,
      )}
      haelt={in_hand(
        <Flaeche>
          <path d="M-14 30L40 -120" stroke={L} strokeWidth={13} strokeLinecap="round" />
          <path d="M-14 30L40 -120" stroke="#c79a45" strokeWidth={7} strokeLinecap="round" />
        </Flaeche>,
      )}
    />
    <F
      n="buergermeister"
      licht="buehne_nacht"
      x={1150}
      y={810}
      basis={430}
      pose={tut(haelt_pedal, { braue: 0.9, lid: -0.2, winkel: 0.4 }, -0.8, -5)}
      haelt={in_hand(<R.Pedal x={-60} y={18} mass={0.48} dreh={-6} />)}
    />
  </Blick>
);
const DrittesPedal = () => (
  <Blick {...GANZ}>
    <Flaeche>
      <rect x={-20} y={-20} width={1960} height={1120} fill="#17131a" />
      <path d="M-20 760L1940 740V1100H-20Z" fill="#4a3422" stroke={L} strokeWidth={6} />
      <path
        d="M200 760L-20 1010M620 755L420 1100M1040 750L1020 1100M1460 746L1640 1100"
        stroke="#2c1e14"
        strokeWidth={7}
      />
      {/* Rand der Bassdrum */}
      <path
        d="M1500 -60C1250 160 1250 640 1500 860L1960 860V-60Z"
        fill="#E9B628"
        stroke={L}
        strokeWidth={8}
      />
      <path
        d="M1590 -60C1360 160 1360 640 1590 850L1960 850V-60Z"
        fill="#e6dcc0"
        stroke={L}
        strokeWidth={8}
      />
    </Flaeche>
    <R.Pedal x={1010} y={790} mass={2.1} tritt={0.1} />
    <R.Pedal x={930} y={870} mass={2.3} tritt={0.1} />
    <R.Pedal x={800} y={985} mass={2.7} tritt={0.5} />
    <R.Halbschuh x={760} y={936} mass={1.75} dreh={-7} />
  </Blick>
);
const SchraubeFaellt = () => (
  <Blick {...GANZ}>
    <Flaeche>
      <rect x={-20} y={-20} width={1960} height={1120} fill="#121212" />
      <path d="M-20 330L1940 300M-20 760L1940 780" stroke="#000" strokeWidth={12} />
      <path d="M-20 344L1940 314M-20 774L1940 794" stroke="#373737" strokeWidth={6} />
      <circle cx={640} cy={540} r={62} fill="#000" stroke={M.S.kante} strokeWidth={8} />
      <path
        d="M700 520q90 -8 150 30M700 556q70 4 120 40"
        fill="none"
        stroke="#f3f3f3"
        strokeWidth={9}
        strokeLinecap="round"
      />
      {[
        [300, 540],
        [1640, 540],
      ].map(([a, b]) => (
        <g key={a}>
          <circle cx={a} cy={b} r={62} fill="#373737" stroke="#000" strokeWidth={8} />
          <path d={`M${a - 36} ${b + 6}L${a + 36} ${b - 6}`} stroke="#000" strokeWidth={14} />
        </g>
      ))}
      {/* Ein Stück Pappe schaut hervor */}
      <path
        d="M720 1100L760 900L820 940L880 880L930 950L1000 910L1040 1100Z"
        fill="#8e8e8e"
        stroke="#000"
        strokeWidth={8}
        strokeLinejoin="round"
      />
    </Flaeche>
    <R.Schraube x={960} y={690} mass={2.1} dreh={38} />
    <R.Laut text="Bumm" x={1420} y={170} groesse={190} />
  </Blick>
);
const Stemmen = () => (
  <Blick {...GANZ}>
    <Wiesenblick zeit="nacht">
      <KonzertNacht x={290} y={850} mass={0.28} reihen={[0, 1, 2, 3]} />
      <M.Megabuehne x={1250} y={880} mass={0.8} dreh={-7} licht />
      {[830, 960, 1090, 1220, 1350, 1480].map((x, i) => (
        <M.Helfer
          key={x}
          x={x}
          y={1000 + (i % 2) * 8}
          hoehe={290}
          haltung={{ al: [150, 14], ar: [-150, -14], bl: [16, 10], br: [-16, 10] }}
          mund={0.5}
        />
      ))}
      <Klein bild="ratlos_vorn" x={560} y={1000} mass={0.26} />
      <Breit bild="panik_vorn" x={690} y={1040} mass={0.3} />
      <R.Laut text="Bumm" x={560} y={420} groesse={120} />
    </Wiesenblick>
  </Blick>
);
/** De breide Muff steckt im G: Er füllt das Innere und quillt aus der Öffnung */
const ShirtAmG = (ort) => (
  <Ort {...ort}>
    <R.Tourshirt x={8} y={-106} b={196} h={98} spalten={2} zeilen={6} schrift={9.5} />
  </Ort>
);
const ImG = ({ x, y, mass, bild, shirt }) => (
  <>
    <Ort {...{ x, y, mass }}>
      <div
        style={{
          position: 'absolute',
          left: -72,
          top: -222,
          width: 200,
          height: 200,
          clipPath:
            'polygon(0 0, 130px 0, 158px 40px, 160px 90px, 150px 112px, 150px 200px, 0 200px)',
        }}
      >
        <Breit bild={bild} x={72} y={138} mass={0.36} />
      </div>
    </Ort>
    <M.Buchstabe i={2} {...{ x, y, mass }} />
    {shirt && <ShirtAmG {...{ x, y, mass }} />}
  </>
);
/** Umgekippt: hinten die Rückwand platt auf der Wiese, vorn stehen die Buchstaben, wie sie gefallen sind */
const Truemmer = ({ breit = 'panik_vorn', klein = 'ertappt_vorn' }) => (
  <>
    <Flaeche>
      <path d="M560 690L1700 684L1930 900L380 910Z" fill="#070b0c" transform="translate(6 12)" />
      <path
        d="M560 690L1700 684L1930 900L380 910Z"
        fill="#6f6f6f"
        stroke="#000"
        strokeWidth={6}
        strokeLinejoin="round"
      />
      {[0.12, 0.38, 0.64, 0.88].map((u) => (
        <path
          key={u}
          d={`M${560 + 1140 * u} 688L${380 + 1550 * u} 906L${430 + 1550 * u} 906L${590 + 1140 * u} 688Z`}
          fill="#4f4f4f"
          stroke="#000"
          strokeWidth={4}
        />
      ))}
      <path
        d="M505 756L1772 750L1796 772L484 780ZM440 838L1858 832L1884 856L420 864Z"
        fill="#5c5c5c"
        stroke="#000"
        strokeWidth={4}
      />
      {[
        [700, 768, 16],
        [1240, 760, -14],
        [1560, 846, 10],
        [900, 850, -12],
      ].map(([a, b, w]) => (
        <path
          key={a}
          transform={`translate(${a} ${b}) rotate(${w})`}
          d="M-50 -9L48 -12L56 2L46 12L-50 12Z"
          fill="#c9c9c9"
          stroke="#000"
          strokeWidth={4}
        />
      ))}
    </Flaeche>
    <M.Rekorder x={1610} y={704} mass={0.85} />
    <M.Buchstabe i={0} x={440} y={985} mass={1.25} dreh={-13} />
    <M.Buchstabe i={1} x={690} y={965} mass={1.25} dreh={9} />
    <ImG x={960} y={1035} mass={1.45} bild={breit} />
    <M.Buchstabe i={4} x={1535} y={985} mass={1.25} dreh={20} />
    <M.Buchstabe i={5} x={1720} y={1000} mass={1.25} dreh={14} />
    <Klein bild={klein} x={1300} y={1028} mass={0.33} />
    <M.Buchstabe i={3} x={1300} y={1040} mass={1.55} dicke={42} />
  </>
);
const Umgekippt = () => (
  <Blick {...GANZ}>
    <Wiesenblick zeit="nacht">
      <KonzertNacht x={260} y={850} mass={0.27} reihen={[0, 1, 2, 3]} />
      <Truemmer />
      {/* Staub: helle, deckende Ballen am Rand */}
      <Flaeche>
        <path
          d="M1880 900q-46 -10 -36 -44q34 -30 60 -4q40 -20 56 16V912Z"
          fill="#8a8c80"
          stroke={L}
          strokeWidth={4}
        />
      </Flaeche>
    </Wiesenblick>
  </Blick>
);
const ImBuchstaben = () => (
  <Blick x={1120} y={880} hoehe={420}>
    <Wiesenblick zeit="nacht">
      <Truemmer klein="ratlos_vorn" breit="ratlos_vorn" />
    </Wiesenblick>
  </Blick>
);
const WasNeues = () => (
  <Blick x={960} y={690} hoehe={400}>
    <Umgebung name="buehne_nacht" bewegt ohne="licht" />
    <Leute
      licht="buehne_nacht"
      blick="vorn"
      basis={380}
      liste={dicht('luft-10f', 'staunen', {
        von: 640,
        bis: 1300,
        blick: 'vorn',
        reihen: [
          [800, 80],
          [840, 90],
        ],
        klein: 0,
      }).filter(([n]) => !['oma', 'buergermeister'].includes(n))}
    />
    <F
      n="oma"
      blick="rechts"
      licht="buehne_nacht"
      x={780}
      y={930}
      basis={560}
      pose={{ oberarm_nah: 24, unterarm_nah: 90, gesicht: { braue: 0.7, winkel: 0.9, auf: 0.25 } }}
    />
    <F
      n="buergermeister"
      licht="buehne_nacht"
      x={1080}
      y={940}
      basis={560}
      pose={tut(GESTE.hand_am_mund, { braue: 0.7, lid: 0.35, winkel: 1, blick_y: 0.4 }, -0.7, -8)}
    />
  </Blick>
);

/* ---------- 11. Alle hauen ab ---------- */

const LuftRaus = () => (
  <Blick x={960} y={690} hoehe={760}>
    <Wiesenblick zeit="nacht">
      <Element name="laubbaum" x={1560} y={840} mass={2} />
      <R.Rolle x={620} y={960} mass={1.2} schuh />
      <M.Helfer x={640} y={872} hoehe={400} haltung="knien" />
      <R.Rolle x={1060} y={975} mass={1.2} />
      <M.Helfer x={1080} y={886} hoehe={400} haltung="knien" />
      <M.Helfer x={1420} y={960} hoehe={400} haltung="tragen" />
      <M.Huelle x={1420} y={590} wer="slim" mass={0.6} dreh={92} hand={false} schatten={false} />
      <R.Laut text="pfrrrt" x={860} y={520} groesse={90} farbe="#f3f3f3" />
      <Fundstueck name="badelatschen" x={330} y={1020} mass={0.42} hell={0.5} />
    </Wiesenblick>
  </Blick>
);
const Rueckzug = () => (
  <Blick {...GANZ}>
    <Wiesenblick zeit="nacht">
      <Flaeche>
        <path
          d="M1960 560Q1500 566 1240 640T900 800Q700 900 820 1100L1960 1100L1960 940Q1500 900 1420 800Q1500 700 1960 660Z"
          fill="#2c2a20"
          stroke={L}
          strokeWidth={4}
        />
      </Flaeche>
      {[
        [1850, 616, 0.13],
        [1640, 632, 0.18],
        [1400, 676, 0.26],
        [1170, 770, 0.4],
      ].map(([x, y, mass]) => (
        <M.Laster key={x} {...{ x, y, mass }} />
      ))}
      <M.Laster x={980} y={960} mass={0.66} fracht="Applaus" />
      <KonzertNacht x={330} y={800} mass={0.33} reihen={[0, 1, 2, 3]} />
      <M.Helfer x={760} y={1000} hoehe={250} haltung="rennen" seite={-0.6} spiegeln />
      <Fundstueck name="code-zettel" x={420} y={1010} mass={0.42} hell={0.5} dreh={-8} />
    </Wiesenblick>
  </Blick>
);
const WasKostetDieLuft = () => (
  <Blick x={960} y={600} hoehe={470}>
    <Wiesenblick zeit="nacht" />
    <R.Tankwagen nacht x={1250} y={1130} mass={1.6} />
    <F
      n="feuerwehrfrau"
      blick="links"
      licht={NACHT}
      x={1170}
      y={960}
      basis={570}
      pose={{ oberarm_nah: 20, unterarm_nah: 60, gesicht: { braue: 0.4, winkel: 0.7, auf: 0.25 } }}
    />
    <M.Helfer x={770} y={970} hoehe={530} haltung="halten" mund={0.5} seite={0.7} />
  </Blick>
);
const TourshirtLiegt = () => (
  <Blick {...GANZ}>
    <Wiesenblick zeit="nacht" />
    <Flaeche>
      <path d="M-20 -20H1940V1100H-20Z" fill="#14281e" />
      <path
        d="M140 180q30 -50 50 -70M200 190q0 -50 20 -90M1660 260q20 -60 50 -80M1720 270q10 -40 40 -60M180 900q20 -60 50 -80M240 910q0 -40 20 -70M1700 940q30 -60 60 -70M1500 120q20 -40 40 -50"
        fill="none"
        stroke="#29503a"
        strokeWidth={9}
        strokeLinecap="round"
      />
    </Flaeche>
    <R.Tourshirt x={940} y={110} mass={1.75} dreh={4} schrift={18} />
  </Blick>
);
/** Er hat das Shirt an, mitsamt dem Buchstaben */
const ImShirt = () => (
  <Blick x={1010} y={790} hoehe={540}>
    <Wiesenblick zeit="nacht">
      <ImG x={1006} y={1015} mass={2.05} bild="selbstzufrieden_vorn" shirt />
      <Fundstueck name="fischgraete" x={1420} y={950} mass={0.4} hell={0.5} dreh={14} />
    </Wiesenblick>
  </Blick>
);
const NaechstesJahr = () => (
  <Blick x={960} y={680} hoehe={620}>
    <Wiesenblick zeit="nacht">
      <Leute
        licht={NACHT}
        blick="vorn"
        basis={400}
        bezug={860}
        liste={dicht('luft-11d', 'staunen', {
          von: 420,
          bis: 1520,
          blick: 'vorn',
          reihen: [
            [780, 84],
            [820, 94],
          ],
          klein: 0,
        }).filter(([n]) => n !== 'lehrer')}
      />
      <F
        n="lehrer"
        blick="rechts"
        licht={NACHT}
        x={720}
        y={945}
        basis={500}
        pose={{
          oberarm_nah: 40,
          unterarm_nah: 74,
          oberarm_fern: 46,
          unterarm_fern: 70,
          kopf: 12,
          gesicht: { braue: 0.9, winkel: 0.8, auf: 0.3, blick_y: 0.7 },
        }}
        haelt={{ hand: 'hand_nah', inhalt: <Element name="klemmbrett" x={14} y={20} mass={0.5} /> }}
      />
      <Klein bild="selbstzufrieden_seite_links" x={1180} y={945} mass={0.72} />
    </Wiesenblick>
  </Blick>
);
const JeffDich = () => (
  <Blick x={960} y={560} hoehe={250}>
    <Umgebung name="buehne_nacht" bewegt />
    <F
      n="saengerin"
      licht="buehne_nacht"
      x={960}
      y={950}
      basis={620}
      pose={tut(
        { oberarm_rechts: 24, unterarm_rechts: 100 },
        { braue: 0.3, lid: 0.25, winkel: 0.7, auf: 0.25 },
        0.4,
        -4,
      )}
    />
  </Blick>
);
const Aufgeblaeht = () => (
  <Blick x={960} y={640} hoehe={760}>
    <Wiesenblick zeit="nacht">
      <Klein bild="beleidigt_vorn" x={960} y={940} mass={1.5} quetsch={1.18} />
      <F
        n="lehrer"
        blick="rechts"
        licht={NACHT}
        x={450}
        y={960}
        basis={480}
        pose={{ rumpf: -8, kopf: -8, oberarm_nah: 30, unterarm_nah: 110, gesicht: STAUNEN }}
      />
    </Wiesenblick>
  </Blick>
);
const WegIstEr = () => (
  <Blick {...GANZ}>
    <Wiesenblick zeit="nacht">
      <KonzertNacht x={330} y={850} mass={0.3} reihen={[0, 1, 2, 3]} />
      <Flaeche>
        <path
          d="M900 900C1100 700 1300 760 1240 620S960 500 1080 360S1400 260 1500 170"
          fill="none"
          stroke={L}
          strokeWidth={18}
          strokeLinecap="round"
          strokeDasharray="50 30"
        />
        <path
          d="M900 900C1100 700 1300 760 1240 620S960 500 1080 360S1400 260 1500 170"
          fill="none"
          stroke="#b4b6ae"
          strokeWidth={8}
          strokeLinecap="round"
          strokeDasharray="50 30"
        />
      </Flaeche>
      <Zerstieben x={1560} y={210} mass={0.4} alter={0.4} richtung={[120, -90]} />
      <R.Laut text="Pffft" x={1290} y={470} groesse={120} farbe="#b4b6ae" />
      <F
        n="lehrer"
        blick="rechts"
        licht={NACHT}
        x={760}
        y={960}
        basis={340}
        pose={{ kopf: -18, gesicht: STAUNEN }}
      />
      <Fundstueck name="ente" x={1220} y={1000} mass={0.36} hell={0.5} />
      <Fundstueck name="fischgraete" x={1650} y={980} mass={0.4} hell={0.5} />
    </Wiesenblick>
  </Blick>
);
const LauwarmesBier = () => (
  <Blick x={1180} y={760} hoehe={560}>
    <Wiesenblick zeit="nacht">
      <ImG x={1006} y={1015} mass={1.95} bild="gelangweilt_vorn" shirt />
      <F
        n="wirtin"
        blick="links"
        licht={NACHT}
        x={1440}
        y={985}
        basis={500}
        pose={{
          oberarm_nah: 44,
          unterarm_nah: 84,
          oberarm_fern: 40,
          unterarm_fern: 74,
          kopf: 6,
          gesicht: { braue: 0.5, winkel: 0.6, blick_y: 0.6 },
        }}
        haelt={{
          hand: 'hand_nah',
          inhalt: <Element name="klemmbrett" x={-14} y={20} mass={0.5} />,
        }}
      />
    </Wiesenblick>
  </Blick>
);
const LeeresG = () => (
  <Blick x={1000} y={760} hoehe={560}>
    <Wiesenblick zeit="nacht">
      <F
        n="wirtin"
        blick="links"
        licht={NACHT}
        x={1440}
        y={985}
        basis={500}
        pose={{ gesicht: STAUNEN }}
      />
      <Zerstieben
        x={900}
        y={760}
        mass={0.6}
        alter={0.62}
        richtung={[-200, -120]}
        farben={FLUSEN_BREIT}
      />
      <M.Buchstabe i={2} x={830} y={965} mass={2.05} dreh={64} />
      <ShirtAmG x={830} y={965} mass={2.05} dreh={64} />
      <Flaeche>
        <path
          d="M1010 560q70 40 100 110M1050 530q90 50 116 130"
          fill="none"
          stroke="#29503a"
          strokeWidth={9}
          strokeLinecap="round"
        />
      </Flaeche>
      <Grasrand zeit="nacht" y={1050} hoch={0.8} />
    </Wiesenblick>
  </Blick>
);
const Termin = () => <Terminbild ab={-6} />;

const BM = 'Bürgermeister';
const KM = 'De biese Muff';
const DM = 'De breide Muff';
const RV = 'Ricky Ventil';

/** Szenen mit ihren Einstellungen: [Kamera, Bild, was geschieht, Sätze], jeder Satz als [wer, was, wie gesprochen]. */
export const SZENEN = [
  {
    titel: 'Bürgerhaus, Versammlung',
    bilder: [
      [
        'Totale',
        Versammlung,
        'Das ganze Dorf berät. Der Bürgermeister hat ein Basspedal unter dem Arm. Niemand fragt, warum.',
        [[BM, 'Ich bin für Asche zu Kuchen.', 'todernst']],
      ],
      [
        'Halbnah',
        Ernst,
        'Der Bürgermeister erklärt es dem Saal wie einen Haushaltsplan.',
        [
          [
            BM,
            'Die spielen jetzt Triple Bass. Double Bass ist doch kalter Kaffee. Bei der letzten Platte ist bei mir daheim die Wand umgefallen.',
            'sachlich',
          ],
          ['Sparkassenleitung', 'Die tragende?', 'besorgt'],
          [BM, 'Beim dritten Schlag.', 'voller Achtung'],
        ],
      ],
      [
        'Halbtotale, Gegenschuss',
        OmaImSaal,
        'Die Oma legt ihr Strickzeug weg. Ein Raunen.',
        [
          [
            'Oma',
            'Schön und gut. Aber seit dem zweiten Album ist das immer derselbe Brei.',
            'abgeklärt',
          ],
        ],
      ],
      [
        'Nah, von der Seite',
        OmaGegenBuergermeister,
        'Der Bürgermeister drückt das Pedal an sich.',
        [
          ['Oma', 'Drei Töne aus Stoff sind keine gute Musik.', 'streng'],
          [BM, 'Da hast du allerdings recht.', 'kleinlaut'],
          ['Oma', 'So heißen die.', 'trocken'],
        ],
      ],
      [
        'Detail',
        Mitschrift,
        'Pause. Mehrere schreiben mit.',
        [
          [
            'Oma',
            'Punk. Den dritten Ton haben sie rausgeworfen. War ihnen zu kommerziell.',
            'aus dem Off',
          ],
          ['Bäcker', 'Ich kenn nur die Kassette mit dem Hund.', 'aus dem Off'],
          ['Oma', 'Der Hund hat die produziert.', 'aus dem Off'],
          ['Direktorin', 'Vielleicht mal eine Band, die noch keiner kennt?', 'vorsichtig'],
          ['Altenpfleger', 'Kenn ich. Früher waren die besser.', 'sofort'],
        ],
      ],
      [
        'Halbnah, im Profil',
        Scheune,
        'Die Bäuerin war natürlich dabei. Der Polizist hat mitgezählt.',
        [
          [
            'Bäuerin',
            'Die hab ich gesehen, da kannte die noch keiner. In der Scheune vom Pitter. Vor sieben Leuten.',
            'stolz',
          ],
          ['Polizist', 'Fünf davon waren die Band.', 'dienstlich'],
        ],
      ],
      [
        'Vier Großaufnahmen',
        Rufe,
        'Alle rufen durcheinander, im Clip als schnelle Schnitte.',
        [
          ['Bäuerin', 'My Dying Dackel!', 'ruft'],
          ['Polizist', 'Betrayed by Mutti!', 'ruft'],
          ['Feuerwehrfrau', 'When Tears Burn Toast!', 'ruft'],
          ['Wirtin', 'Lauwarmes Bier!', 'ruft'],
          [DM, 'Hier!', 'von ganz hinten'],
        ],
      ],
    ],
  },
  {
    titel: 'Die andere Seite des Saals',
    bilder: [
      [
        'Halbtotale',
        MuffsInDerEcke,
        'Zwischen leeren Flaschen schauen die Muffs betont in die andere Richtung.',
        [
          [KM, 'Festival. Un dann noch mit Leuten. Dat braucht kein Mensch.', 'verächtlich'],
          [DM, 'Wat braucht man denn?', 'träge'],
        ],
      ],
      [
        'Nah',
        MuffsMeckern,
        'De biese Muff erklärt seine Lebenshaltung.',
        [
          [KM, 'Nix tun un meckern. Dat hätt mal Sinn.', 'überzeugt'],
          [DM, 'Dat machen wir doch schon.', 'träge'],
          [KM, 'Un? Beschwert sich einer?', 'triumphierend'],
        ],
      ],
    ],
  },
  {
    titel: 'Alle heißt alle',
    bilder: [
      [
        'Halbnah',
        LehrerSteht,
        'Der Lehrer steht auf, ergriffen von der eigenen Idee.',
        [
          [
            'Lehrer',
            'Wir reden immer von allen. Dann sollen auch alle mitentscheiden! Auch die zwei da hinten!',
            'feierlich',
          ],
        ],
      ],
      ['Detail, am Boden', FlascheRollt, 'Stille. Eine Flasche rollt durch den Saal.'],
      [
        'Großaufnahme',
        LehrerNah,
        'Der Lehrer hört sich selbst zu.',
        [
          ['Lehrer', 'Hab ich das laut gesagt?', 'flüstert'],
          ['Oma', 'Laut und deutlich.', 'trocken'],
        ],
      ],
      [
        'Nah',
        FellGlatt,
        'De biese Muff streicht sich das Fell glatt, merkt, dass man es sieht, und verwuschelt es wieder.',
        [
          [
            KM,
            'Na ja. Wenn ihr unbedingt wen braucht. Mit Geschmack. Mit Kontakten. Da will ich net im Weg stehen.',
            'gönnerhaft',
          ],
          [DM, 'Du stehst doch immer im Weg.', 'ohne Arg'],
          [KM, 'Aber ihr müsst mir schon vertrauen. Ich kann dat nämlich alles.', 'gönnerhaft'],
        ],
      ],
      [
        'Nah, zwei Profile',
        Matschsocke,
        'De breide Muff fragt nach. Das war ein Fehler.',
        [
          [
            DM,
            'Wirklich? Du hast doch gar keine Ahnung. Wie willst du dat machen?',
            'ehrlich verwundert',
          ],
          [KM, 'Halt den Rand, du Matschsocke!', 'zischt'],
        ],
      ],
      [
        'Totale, Gegenschuss',
        VertrautMir,
        'Zum Saal wird er zuckersüß. Das Dorf schaut sich ratlos an.',
        [
          [
            KM,
            'Vertraut mir. Ich hab die dickste Band am Start. Dat sind gute Freunde von mir.',
            'zuckersüß',
          ],
          [DM, 'Du hast Freunde?', 'laut'],
          [BM, 'Nun ja. Versuch macht klug.', 'seufzt'],
        ],
      ],
    ],
  },
  {
    titel: 'Megair kommt',
    bilder: [
      [
        'Halbnah',
        LetzteSchraube,
        'Mittag. An der selbst gebauten Bühne dreht die Handwerkerin die letzte Schraube fest.',
        [['Handwerkerin', 'So. Die steht.', 'zufrieden']],
      ],
      [
        'Totale',
        Kolonne,
        'Der Boden bebt. Über den Hügel kommt eine Lastwagenkolonne, die nicht aufhört.',
      ],
      [
        'Halbtotale',
        Gleichschritt,
        'Die Helfer steigen im selben Takt aus, einer wie der andere.',
        [
          ['Helfer', 'Wo ist die Stadt?', 'ohne jede Betonung'],
          ['Bassistin', 'Du stehst drauf.', 'freundlich'],
        ],
      ],
      ['Großaufnahme', NurEinMund, 'Sie haben kein Gesicht, nur einen Mund.'],
      [
        'Totale',
        Schatten,
        'Mit drei Handgriffen klappt die Megabühne auf. Ihr Schatten verschluckt erst die kleine Bühne, dann das Gelände.',
      ],
      [
        'Halbnah',
        Beeindruckt,
        'Das Team schaut nach oben und steht mit einem Akkuschrauber da.',
        [
          ['Crew-Kind', 'Die Stage ist so big, die ist schon fast wieder small.', 'andächtig'],
          ['Sparkassenleitung', 'Das ist alles so schön unnötig.', 'gerührt'],
        ],
      ],
      [
        'Nah',
        Klopfprobe,
        'Die Handwerkerin klopft an die Megabühne. Es klingt nach Pappe. Ein Helfer schiebt ihre Hand sanft weg.',
      ],
    ],
  },
  {
    titel: 'Backstage',
    bilder: [
      [
        'Totale',
        Einzug,
        'Vier Bodyguards tragen eine schwarze Sänfte ins Zelt. Die Band steht auf.',
      ],
      [
        'Aufsicht',
        DreiHuellen,
        'Darin liegen drei uralte Rockstars, vollkommen platt. Lange Pause.',
        [
          [RV, 'Könnt ihr hier mal sauber machen?', 'vom Boden, erschöpft'],
          ['Vince Vakuum', 'Wir müssen uns auf die Show vorbereiten.', 'erhaben'],
          ['Slim Schlaff', 'Und tretet nicht auf meine Hand. Die liegt da drüben.', 'beiläufig'],
        ],
      ],
      [
        'Detail',
        DieHand,
        'Schwenk quer durch das Zelt. Da drüben liegt die Hand.',
        [['Schlagzeuger', 'Das ist sie. Die Hand.', 'flüstert ehrfürchtig']],
      ],
      [
        'Halbtotale',
        Schrubben,
        'Die Band schrubbt. Die Sängerin fegt um den Sänger herum und will ihn glatt streichen.',
      ],
      [
        'Großaufnahme',
        DieFalte,
        'Sein Gesicht liegt in Falten.',
        [[RV, 'Die Falte bleibt. Die ist Image.', 'streng']],
      ],
    ],
  },
  {
    titel: 'Es fehlt an Luft',
    bilder: [
      [
        'Totale',
        Panik,
        'Panik im Gleichschritt. Die Helfer suchen unter dem Sofa und in den Kisten.',
        [['Helfer', 'Wir brauchen Luft! Es fehlt an Luft!', 'alarmiert, eintönig']],
      ],
      [
        'Froschblick aus der Kiste',
        LeereKiste,
        'Drei gleiche Köpfe schauen hinein.',
        [
          ['Zweiter Helfer', 'Leer!', 'meldet'],
          ['Dritter Helfer', 'Auch leer!', 'meldet'],
        ],
      ],
      [
        'Halbnah',
        MuffsKommen,
        'De biese Muff schlendert herein, hinter ihm schiebt sich de breide Muff durch den Eingang.',
        [
          [
            KM,
            'Seht ihr? Nur durch meine Kontakte wird aus eurem Dorffest mal ’ne richtig große Nummer.',
            'prahlt',
          ],
        ],
      ],
      [
        'Nah',
        Socken,
        'De breide Muff lacht mit. In seinem Fell hängt eine alte Tennissocke.',
        [
          [
            KM,
            'Un ich muss mich für euch schämen. Wie ihr arbeitet. Un wie scheiße ihr ausseht.',
            'von unten herab',
          ],
          [DM, 'Ja. Guckt euch mal an.', 'lacht, Sabber läuft'],
        ],
      ],
      ['Nah', BesenBlick, 'Die Band schaut auf ihre Besen. Es wird still.'],
      [
        'Großaufnahme',
        Leise,
        'Eine sagt es trotzdem. Alle Helfer erstarren.',
        [['pinkfigur', 'Hier ist doch überall Luft.', 'leise']],
      ],
      [
        'Halbnah',
        Kostprobe,
        'Ein Helfer schnappt vorsichtig nach der Luft und kaut.',
        [
          ['Helfer', 'Das? Das liegt hier ja einfach so rum.', 'angewidert'],
          ['Zweiter Helfer', 'Mein Gott, habt ihr hier etwa keine richtige Luft?', 'entsetzt'],
        ],
      ],
      [
        'Halbnah',
        Landluft,
        'Einer beugt sich vor und schnuppert. Die Bäuerin freut sich über das Interesse.',
        [
          ['Helfer', 'Das ist ja Landluft. Die ist benutzt.', 'schnuppert, eintönig'],
          ['Bäuerin', 'Ich hab heut Gülle gefahren.', 'freundlich'],
        ],
      ],
      [
        'Nah, drei gleiche Köpfe',
        KeineLuft,
        'Jetzt bricht Panik aus, in drei gleichen Gesichtern.',
        [
          ['Dritter Helfer', 'Wir sind am Arsch der Welt! Hier gibt es keine Luft!', 'panisch'],
          ['Bassistin', 'Und was atmet ihr?', 'neugierig'],
          ['Helfer', 'Dazu dürfen wir nichts sagen.', 'eintönig'],
        ],
      ],
    ],
  },
  {
    titel: 'Der Tankwagen',
    bilder: [
      [
        'Totale',
        Rueckwaerts,
        'Das Dorf berät im Kreis. Eine Hupe. Der Tankwagen fährt rückwärts ans Zelt.',
      ],
      [
        'Nah',
        DannPusteIch,
        'Die Feuerwehrfrau hat vorgesorgt.',
        [
          [
            'Feuerwehrfrau',
            'Das Wasser wird ja knapp, bei der Hitze. Da hab ich schon mal Luft reingetan.',
            'praktisch',
          ],
          ['Schlagzeuger', 'Und wenn’s brennt?', 'besorgt'],
          ['Feuerwehrfrau', 'Dann puste ich.', 'selbstverständlich'],
        ],
      ],
      [
        'Großaufnahme',
        Weinprobe,
        'Ein Helfer riecht am Schlauch wie an einem Weinglas.',
        [['Helfer', 'Aus dem Tank. Endlich richtige Luft.', 'fast gerührt']],
      ],
      [
        'Halbnah',
        WoIstDasVentil,
        'Die Feuerwehrfrau steht mit dem Schlauch vor der Hülle und sucht den Anschluss.',
        [
          ['Sängerin', 'Wo ist das Ventil?', 'hilfsbereit'],
          ['Helfer', 'Hinten.', 'eintönig'],
          ['Feuerwehrfrau', 'Ich mach viel. Aber dat net.', 'trocken'],
        ],
      ],
      ['Halbtotale', AlleSchauenWeg, 'Der Helfer schließt selbst an. Alle schauen weg.'],
      [
        'Detail',
        EinStiefel,
        'Ein Stiefel richtet sich auf. Sonst passiert nichts.',
        [
          ['Sängerin', 'Wie lange dauert das?', 'aus dem Off'],
          ['Helfer', 'Zwei Stunden. Der Kopf braucht am längsten.', 'eintönig'],
        ],
      ],
      [
        'Halbnah',
        BesenUebergabe,
        'Draußen wartet eine dichte Menge. Die Sängerin drückt dem Helfer den Besen in die Hand.',
        [['Sängerin', 'Dann fangen wir schon mal an.', 'vergnügt']],
      ],
    ],
  },
  {
    titel: 'Zwei Bühnen',
    bilder: [
      [
        'Totale',
        ZweiBuehnen,
        'Abend. Links die kleine Bühne, davor alle. Rechts die Megabühne, davor zwei Wollmäuse.',
      ],
      [
        'Nah',
        GutePlaetze,
        'Beide sind sehr zufrieden.',
        [
          [DM, 'Gute Plätze.', 'träge'],
          [KM, 'Exklusiv.', 'stolz'],
        ],
      ],
      [
        'Totale, von unten',
        Aufstieg,
        'Licht, Ersatznebel. Drei pralle Rockstars steigen an Halteseilen auf.',
        [[RV, 'Hallo, Ortsname einsetzen!', 'liest ab']],
      ],
      [
        'Totale, von oben',
        VonOben,
        'Eine Grille. Gegenschuss: zwei Wollmäuse und sehr viel Wiese.',
        [[RV, 'Danke, dass ihr alle hier seid! Ihr seid tolle Fans!', 'große Geste']],
      ],
      [
        'Großaufnahme',
        DreiBlicke,
        'Sie schauen in drei verschiedene Richtungen, keine davon ist unten.',
        [
          [
            RV,
            'Das ist der vierhundertste Tag unserer Tour, und es fühlt sich an wie das beste Konzert ever!',
            'auswendig',
          ],
          ['Vince Vakuum', 'Das war gestern.', 'müde'],
          [RV, 'Ich seh euch alle!', 'in die Wolken'],
        ],
      ],
      [
        'Totale, von hinten',
        NichtHoeren,
        'Ricky Ventil hält eine Hand ans Ohr.',
        [
          [RV, 'Ich kann euch nicht hören!', 'fordernd'],
          [DM, 'Wir sagen ja auch nix.', 'träge'],
        ],
      ],
      [
        'Nah, Gegenschuss',
        KeineHaende,
        'Zwei Wollmäuse sehen an sich herunter.',
        [
          [RV, 'Ich will eure Hände sehen!', 'aus dem Off'],
          [DM, 'Ham wir net.', 'sachlich'],
        ],
      ],
    ],
  },
  {
    titel: 'Der Biss',
    bilder: [
      [
        'Halbnah',
        Huhu,
        'De biese Muff hüpft auf und ab.',
        [
          [KM, 'Huhu! Ich bin’s! Euer Freund!', 'aufgekratzt'],
          [RV, 'Danke, Publikum.', 'aus dem Off'],
          [KM, 'Nee, ich! Der mit den Kontakten!', 'drängend'],
          [RV, 'Ihr seid die Besten.', 'aus dem Off'],
          [DM, 'Der kennt dich gar net.', 'ruhig'],
        ],
      ],
      ['Detail', AugeZuckt, 'Sein Auge zuckt.'],
      ['Nah', Biss, 'Er springt und beißt in den Stiefel.'],
      [
        'Großaufnahme',
        DaIstJaJemand,
        'Stille. Zum ersten Mal schaut Ricky Ventil nach unten.',
        [[RV, 'Oh. Da ist ja jemand.', 'zum ersten Mal echt']],
      ],
      [
        'Totale',
        Schleifen,
        'Er saust in Schleifen über das Gelände und streift die beiden anderen. Peng. Peng.',
      ],
      ['Halbtotale', InDerBuche, 'Drei leere Hüllen hängen in der alten Buche.'],
    ],
  },
  {
    titel: 'Triple Bass',
    bilder: [
      [
        'Halbnah',
        NaLos,
        'Zur selben Zeit auf der kleinen Bühne. Der Bürgermeister hält noch immer sein Pedal.',
        [['Schlagzeuger', 'Na los.', 'nickt ihm zu']],
      ],
      [
        'Großaufnahme',
        DrittesPedal,
        'Das dritte Pedal ist angeschraubt. Darauf ein sehr ordentlicher Halbschuh.',
      ],
      ['Detail', SchraubeFaellt, 'Bumm. An der Megabühne fällt eine Schraube heraus.'],
      [
        'Totale',
        Stemmen,
        'Bumm. Sie neigt sich. Die Helfer stemmen sich dagegen, alle mit derselben Bewegung.',
      ],
      [
        'Totale',
        Umgekippt,
        'Bumm. Alles war nur Pappe, Latten und Klebeband. Dahinter steht ein Kassettenrekorder und spielt Applaus.',
      ],
      [
        'Nah',
        ImBuchstaben,
        'De biese Muff steht unversehrt im A. De breide Muff steckt im G fest. Der Applaus leiert aus. Klack.',
      ],
      [
        'Nah',
        WasNeues,
        'Der Bürgermeister errötet.',
        [['Oma', 'Das ist jetzt mal was Neues.', 'anerkennend']],
      ],
    ],
  },
  {
    titel: 'Alle hauen ab',
    bilder: [
      [
        'Halbtotale',
        LuftRaus,
        'Die Helfer rollen die Hüllen auf und knien sich darauf, bis die letzte Luft heraus ist. Es klingt, wie es klingt.',
      ],
      [
        'Totale',
        Rueckzug,
        'Die Kolonne schleicht rückwärts vom Gelände, mit abgeschaltetem Licht. Ein Helfer kommt noch einmal zurück.',
      ],
      [
        'Nah',
        WasKostetDieLuft,
        'Ordnung muss sein.',
        [
          ['Helfer', 'Was kostet die Luft?', 'eintönig'],
          ['Feuerwehrfrau', 'Nix. War ja auch nix drin.', 'winkt ab'],
        ],
      ],
      [
        'Detail, von oben',
        TourshirtLiegt,
        'Der Helfer eilt der Kolonne nach und verliert ein Tourshirt. Auf dem Rücken steht vierzigmal dasselbe.',
      ],
      ['Nah', ImShirt, 'De breide Muff hat es schon an, mitsamt dem G. Niemand fragt, wie.'],
      [
        'Halbnah',
        NaechstesJahr,
        'De biese Muff will sich davonstehlen. Da steht der Lehrer, mit Block und Stift. Entsetzen im Hintergrund.',
        [
          ['Lehrer', 'Und? Wen schlagt ihr fürs nächste Jahr vor?', 'arglos'],
          [KM, 'Ich hätt da noch ’ne größere.', 'richtet sich auf'],
        ],
      ],
      [
        'Großaufnahme',
        JeffDich,
        'Die Sängerin, von der Bühne.',
        [['Sängerin', 'Jeff dich.', 'ruhig und klar']],
      ],
      [
        'Halbtotale',
        Aufgeblaeht,
        'De biese Muff bläht sich vor Wut auf, immer runder, bis er so prall ist wie Ricky Ventil.',
      ],
      ['Totale', WegIstEr, 'Pffft. Weg ist er.'],
      [
        'Halbnah',
        LauwarmesBier,
        'De breide Muff steckt noch im G. Die Wirtin schreibt mit.',
        [
          [DM, 'Ich wär ja für Lauwarmes Bier.', 'aus dem G'],
          ['Wirtin', 'Die haben im August Zeit.', 'geschäftsmäßig'],
          [DM, 'Eine Band? Ich wollt wat trinken.', 'enttäuscht'],
        ],
      ],
      [
        'Halbnah',
        LeeresG,
        'Er seufzt so tief, dass auch aus ihm die Luft entweicht. Das leere G kippt um.',
      ],
      [
        'Totale, Schlussbild',
        Termin,
        'Die Band spielt weiter. Logo, Datum und Ort, danach Abspann.',
      ],
    ],
  },
];
export const BILDER = SZENEN.flatMap((s) => s.bilder.map(([, Bild]) => Bild));
