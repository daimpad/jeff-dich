import { Img, staticFile } from 'remotion';
import { Element } from '../Element.jsx';
import { Muff, Zerstieben } from '../Muff.jsx';
import { Termin } from '../Termin.jsx';
import { Rohr } from '../abspann/Rohr.jsx';
import { Comicschrift } from '../abspann/Comicschrift.jsx';
import { FARBE } from '../schrift.js';
import { Flaeche } from '../danke-fuers-holz/helfer.jsx';
import {
  Blick,
  F,
  FREUDE,
  GESTE,
  Leute,
  NEUGIER,
  STAUNEN,
  tut,
} from '../musikwettbewerb/bilder.jsx';
import { Laut, Sabberspur, Teil } from '../musikwettbewerb/requisiten.jsx';
import {
  Buehne,
  BuehneFern,
  Grasrand,
  KX,
  KY,
  Kabine,
  Kloplatz,
  Leitung,
  Unterwelt,
  Wiesenblick,
} from './kulissen.jsx';
import { Cockpit } from './cockpit.jsx';
import * as R from './requisiten.jsx';
import { Rutsche } from './rutsche.jsx';

const TAG = 'steiningen_tag';
const NACHT = 'steiningen_nacht';
// Das Maß der Figuren hat oben Luft, daher der Zuschlag: So reichen Erwachsene bis über den Riegel der Tür
const P = ({ basis = 345, ...props }) => <F licht={TAG} {...props} basis={basis * 1.22} />;
const Klein = ({ bild, tag = true, ...ort }) => (
  <Muff bild={`${tag ? 'tag/' : ''}${bild}`} mass={0.34} {...ort} />
);
const Breit = ({ bild, tag = true, ...ort }) => (
  <Muff figur="breider-muff" bild={`${tag ? 'tag/' : ''}${bild}`} mass={0.42} {...ort} />
);
const seite = (werte, gesicht = {}) => ({ ...werte, gesicht });

const KANNE = (
  <>
    <Element name="kaffeekanne" zeit="tag" x={-70} y={-96} mass={0.62} />
    <Element name="tasse" zeit="tag" x={-8} y={-96} mass={0.55} />
  </>
);
/** Oma an ihrem Tisch vor den Kabinen */
const Tisch = ({ x, y, mass = 1, mit = KANNE }) => (
  <div style={{ position: 'absolute', left: x, top: y, transform: `scale(${mass})` }}>
    <Element name="biergarnitur" zeit="tag" x={0} y={0} mass={0.86} />
    {mit}
  </div>
);
const BRETT = (mass = 0.62, hand = 'hand_links') => ({
  hand,
  inhalt: <R.Klemmbrett mass={mass} y={26 * mass} dreh={hand === 'hand_links' ? 8 : -8} />,
});
const TASSE = (mass = 0.6) => ({
  hand: 'hand_rechts',
  inhalt: <Element name="tasse" zeit="tag" x={-6} y={18} mass={mass} />,
});
const HAELT_BRETT = { oberarm_links: 24, unterarm_links: -72, hand_form_links: 'faust' };
const BRETT_RECHTS = { oberarm_rechts: 24, unterarm_rechts: -72, hand_form_rechts: 'faust' };
const TRINKT = { oberarm_rechts: 24, unterarm_rechts: 96, hand_form_rechts: 'faust' };
const TRAEGT_VOR = {
  oberarm_links: 16,
  unterarm_links: -84,
  oberarm_rechts: 16,
  unterarm_rechts: -84,
  hand_form: 'faust',
};

/* ---------- 1. Die Nacht davor ---------- */

const NachtTotale = () => (
  <Kloplatz zeit="nacht" rot={[5]}>
    <Klein tag={false} bild="ertappt_seite_rechts" x={690} y={900} mass={0.28} />
    <Sabberspur x1={120} x2={400} y={926} />
    <Breit tag={false} bild="gelangweilt_seite_rechts" x={440} y={930} mass={0.34} />
    <Grasrand zeit="nacht" />
  </Kloplatz>
);
const Hoehle = (props) => (
  <Unterwelt zeit="nacht" {...props}>
    <Breit
      tag={false}
      bild={props.breit ?? 'gelangweilt_seite_links'}
      x={1260}
      y={915}
      mass={0.5}
    />
    <Klein tag={false} bild={props.klein ?? 'meckert_halb_rechts'} x={760} y={905} mass={0.42} />
  </Unterwelt>
);
const RohreTotale = () => <Hoehle breit="ratlos_halb_links" klein="gelangweilt_halb_links" />;
const Umstecken = () => (
  <Blick x={985} y={790} hoehe={500}>
    <Unterwelt zeit="nacht" vertauscht>
      <Breit tag={false} bild="gaehnt_halb_links" x={1235} y={955} mass={0.62} />
      <Flaeche>
        <Leitung farbe="#c79a2c" breite={54} d="M826 896L1146 944" muffen={[[846, 899, 98]]} />
        <ellipse
          cx={1148}
          cy={944}
          rx={11}
          ry={27}
          transform="rotate(8 1148 944)"
          fill="#05090b"
          stroke="#0b1113"
          strokeWidth={4}
        />
      </Flaeche>
      <Klein tag={false} bild="meckert_halb_rechts" x={735} y={950} mass={0.6} />
    </Unterwelt>
  </Blick>
);

/* ---------- 2. Einer weniger ---------- */

const GEHT = {
  oberarm_links: 10,
  oberarm_rechts: -8,
  oberschenkel_links: 6,
  unterschenkel_links: 8,
};
const HineinVier = () => (
  <Blick x={KX(4) - 60} y={610} hoehe={640}>
    <Kloplatz offen={{ 4: 'leer' }}>
      <P n="buerger-5" blick="hinten" x={KX(4) + 24} y={812} pose={GEHT} />
    </Kloplatz>
  </Blick>
);
const Plopp = () => (
  <Blick x={KX(4)} y={570} hoehe={430}>
    <Kloplatz offen={{ 4: 'leer' }}>
      <Laut text="Plopp" x={KX(4) - 66} y={458} dreh={-8} groesse={38} />
    </Kloplatz>
  </Blick>
);
const Triumph = () => (
  <Blick x={830} y={850} hoehe={430}>
    <Kloplatz>
      <Breit bild="gaehnt_halb_links" x={1050} y={1000} mass={0.62} />
      <Klein bild="selbstzufrieden_vorn" x={700} y={1000} mass={0.62} />
      <R.Strichliste zahl={1} x={872} y={1016} mass={1.02} dreh={6} />
      <Grasrand y={1078} />
    </Kloplatz>
  </Blick>
);

/* ---------- 3. Vier ist Lissabon ---------- */

const Putzer = (props) => <P n="zahnputzer" traegt={<R.Zahnbuerste />} {...props} />;
const BomDia = () => (
  <Blick x={KX(4) + 10} y={580} hoehe={470}>
    <Kloplatz offen={{ 4: 'lissabon' }}>
      <Putzer
        x={KX(4) + 128}
        y={806}
        basis={350}
        pose={tut(
          { oberarm_rechts: 30, unterarm_rechts: -60, ...GEHT },
          { ...STAUNEN, rund: 0, auf: 0 },
          -0.9,
          6,
        )}
      />
    </Kloplatz>
  </Blick>
);
const OmaMustert = () => (
  <Blick x={985} y={606} hoehe={530}>
    <Wiesenblick>
      <P
        n="oma"
        x={800}
        y={885}
        basis={520}
        pose={tut({ ...HAELT_BRETT, ...TRINKT }, { braue: 0.7, winkel: 0.4, auf: 0.25 }, 0.9, 5)}
        haelt={[BRETT(0.85), TASSE(1.05)]}
      />
      <Putzer x={1260} y={950} basis={640} blick="hinten" pose={{ kopf: -5 }} traegt={undefined} />
    </Wiesenblick>
  </Blick>
);
const OmaTisch = () => (
  <Kloplatz offen={{ 4: 'lissabon' }}>
    <P
      n="oma"
      x={760}
      y={900}
      basis={440}
      pose={tut({ ...BRETT_RECHTS, ...GESTE.zeigen('links') }, { winkel: 0.3, auf: 0.5 }, 0.8, 4)}
      haelt={BRETT(0.64, 'hand_rechts')}
    />
    <Tisch x={860} y={975} mass={1.25} />
    <P
      n="buerger-3"
      blick="links"
      x={1180}
      y={930}
      basis={440}
      pose={seite({ kopf: 4 }, STAUNEN)}
    />
    <P
      n="crew-2"
      blick="links"
      x={1340}
      y={915}
      basis={430}
      pose={seite({ oberarm_fern: 34, unterarm_fern: 100 }, NEUGIER)}
    />
    <P n="kind-1" blick="links" x={1460} y={940} basis={440} pose={seite({ kopf: 8 }, FREUDE)} />
    <Klein bild="ertappt_halb_rechts" x={150} y={1010} mass={0.36} />
    <Grasrand y={1080} bis={420} hoch={1.1} />
  </Kloplatz>
);
const Toertchen = () => (
  <Blick x={KX(4) + 20} y={600} hoehe={480}>
    <Kloplatz offen={{ 4: 'lissabon' }}>
      <P
        n="buerger-5"
        x={KX(4) + 118}
        y={818}
        basis={345}
        pose={tut(
          { oberarm_rechts: 24, unterarm_rechts: 118, hand_form_rechts: 'offen', ...GESTE.frei },
          FREUDE,
          -0.3,
          -4,
        )}
        haelt={{ hand: 'hand_rechts', inhalt: <R.Toertchen y={-6} mass={0.55} /> }}
      />
    </Kloplatz>
  </Blick>
);
const Katze = () => (
  <Blick x={(KX(1) + KX(3)) / 2} y={640} hoehe={520}>
    <Kloplatz offen={{ 1: 'leer', 3: 'leer' }}>
      <Element name="dorfkatze" zeit="tag" x={KX(3) - 6} y={806} mass={0.42} spiegeln />
      <Teil x={KX(1) + 6} y={KY - 6}>
        <path
          d="M10 -12Q46 -20 44 -62Q42 -92 62 -96Q74 -90 64 -76Q66 -30 40 0Q22 10 6 2Z"
          fill="#4b4640"
          stroke="#0b1113"
          strokeWidth={4}
          strokeLinejoin="round"
        />
      </Teil>
    </Kloplatz>
  </Blick>
);
const Besetzt = () => (
  <Blick x={KX(5) - 50} y={590} hoehe={470}>
    <Kloplatz>
      <P
        n="lehrer"
        blick="rechts"
        x={KX(5) - 158}
        y={815}
        pose={seite({ oberarm_fern: 78, unterarm_fern: 40, hand: 'faust', kopf: 3 }, NEUGIER)}
      />
      <Laut text="Besetzt!" x={KX(5) - 74} y={336} dreh={-5} groesse={34} />
    </Kloplatz>
  </Blick>
);

/* ---------- 4. In Daun umsteigen ---------- */

const Hochzeit = () => (
  <Blick x={KX(2) + 170} y={655} hoehe={700}>
    <Kloplatz offen={{ 2: 'fest' }}>
      <P
        n="kind-2"
        x={KX(2) - 10}
        y={800}
        basis={330}
        pose={tut(TRAEGT_VOR, { ...STAUNEN, rund: 0.3 }, 0.6, 5)}
      />
      <Teil x={KX(2) - 8} y={760} mass={0.52}>
        <R.Torte />
      </Teil>
      <P
        n="buerger-4"
        x={KX(2) + 92}
        y={812}
        basis={350}
        pose={tut(GESTE.klatschen, FREUDE, 0.6, 6)}
      />
      <P
        n="braut-2"
        x={KX(2) + 170}
        y={870}
        basis={420}
        pose={tut(GESTE.huefte('links'), FREUDE, 0.8, -4)}
      />
      <P
        n="braut"
        blick="rechts"
        x={KX(2) + 320}
        y={890}
        basis={430}
        pose={seite({ oberarm_fern: 40, unterarm_fern: 70 }, { ...NEUGIER, auf: 0.5 })}
      />
      <P
        n="oma"
        blick="links"
        x={KX(2) + 560}
        y={900}
        basis={440}
        pose={seite(
          { oberarm_fern: 74, unterarm_fern: 14, hand_form_fern: 'zeigen', kopf: 5 },
          { auf: 0.4 },
        )}
      />
    </Kloplatz>
  </Blick>
);
const PILOTIN_DRAENGT = tut(GESTE.zeigen('rechts'), { ...STAUNEN, auf: 0.5, rund: 0.2 }, 0.9, 4);
const PilotinTuer = () => (
  <Blick x={KX(3) + 90} y={600} hoehe={520}>
    <Kloplatz offen={{ 3: 'cockpit' }}>
      <P n="pilotin" x={KX(3) + 124} y={822} basis={362} pose={PILOTIN_DRAENGT} />
      <P
        n="oma"
        blick="links"
        x={KX(3) + 320}
        y={850}
        basis={390}
        pose={seite({ oberarm_nah: 30, unterarm_nah: 88, kopf: 5 }, { ...NEUGIER, auf: 0.4 })}
      />
    </Kloplatz>
  </Blick>
);

/* ---------- 5. Drei ist verstopft ---------- */

const Verstopfen = () => (
  <Blick x={KX(3) + 40} y={650} hoehe={560}>
    <Unterwelt zeit="tag" kante={330} vertauscht rot={[3, 5]}>
      <Breit bild="ertappt_vorn" x={KX(3)} y={762} mass={0.44} quetsch={1.35} />
      <Flaeche>
        <Leitung farbe="#8a5aa8" breite={84} d={`M${KX(3)} 440V612`} muffen={[[KX(3), 610]]} />
      </Flaeche>
      <Klein bild="meckert_halb_rechts" x={KX(3) - 14} y={886} mass={0.52} />
    </Unterwelt>
  </Blick>
);
const Ruettelt = () => (
  <Blick x={KX(3) + 130} y={610} hoehe={540}>
    <Kloplatz rot={[3, 5]}>
      <P
        n="pilotin"
        blick="links"
        x={KX(3) + 142}
        y={830}
        basis={375}
        pose={seite(
          {
            oberarm_fern: 66,
            unterarm_fern: 30,
            oberarm_nah: 58,
            unterarm_nah: 38,
            hand: 'faust',
            oberkoerper: 5,
          },
          { ...STAUNEN, auf: 0.5 },
        )}
      />
      <P
        n="oma"
        x={KX(3) + 370}
        y={870}
        basis={420}
        pose={tut({ ...HAELT_BRETT, ...TRINKT }, { braue: 0.8, lid: -0.1 }, -0.9, -4)}
        haelt={[BRETT(0.62), TASSE(0.72)]}
      />
    </Kloplatz>
  </Blick>
);
const KatzeFliegt = () => (
  <Cockpit schraeg={9}>
    <Flaeche>
      {/* Schatten auf der Ablage, nach hinten verkürzt */}
      <path
        d="M905 700Q930 660 1060 652Q1230 650 1290 684Q1270 712 1130 712Q960 716 905 700Z"
        fill="#1c4539"
      />
    </Flaeche>
    <Element name="lavalampe" x={300} y={700} mass={0.8} />
    <R.Ente x={1480} y={690} mass={0.95} />
    <Element name="dorfkatze-sitzt" zeit="tag" x={1090} y={708} mass={1.32} />
    <R.Kopfhoerer x={962} y={312} mass={1.36} dreh={-3} />
    <R.Kippt x={790} y={662} mass={1.5} />
  </Cockpit>
);
const Klopfen = () => (
  <Blick x={KX(3) + 60} y={690} hoehe={600}>
    <Kloplatz offen={{ 3: 'cockpit' }}>
      <P
        n="oma"
        blick="links"
        x={KX(3) + 235}
        y={868}
        basis={420}
        pose={seite(
          {
            oberarm_fern: 58,
            unterarm_fern: 12,
            hand_fern: -10,
            hand: 'faust',
            oberkoerper: 4,
            kopf: 4,
          },
          { zorn: 0.2 },
        )}
      />
      <P
        n="pilotin"
        blick="hinten"
        x={KX(3) + 10}
        y={800}
        basis={345}
        pose={{ ...GEHT, ...GESTE.winken('rechts') }}
      />
      <Breit bild="ratlos_halb_links" x={KX(3) - 300} y={940} mass={0.44} dreh={-24} />
      <Laut text="Plopp" x={KX(3) - 270} y={740} dreh={-10} groesse={46} />
      <Klein bild="ertappt_halb_links" x={KX(3) - 80} y={985} mass={0.36} />
    </Kloplatz>
  </Blick>
);

/* ---------- 6. Mehr statt weniger ---------- */

/** Stiefel und Schuhe im Vordergrund: nur die Beine sind im Bild */
const Schuhe = () => (
  <Blick x={960} y={850} hoehe={420}>
    <Kloplatz offen={{ 1: 'leer', 2: 'fest', 3: 'cockpit', 4: 'lissabon' }}>
      {[
        ['braut', 330, 960, 900],
        ['feuerwehrmann', 560, 940, 840],
        ['zahnputzer', 1380, 950, 860],
        ['pilotin', 1590, 965, 900],
      ].map(([n, x, y, basis]) => (
        <P key={n} n={n} x={x} y={y} basis={basis} blick="hinten" />
      ))}
      <Breit bild="gelangweilt_halb_links" x={1130} y={1010} mass={0.6} />
      <Klein bild="meckert_halb_rechts" x={790} y={1015} mass={0.6} />
    </Kloplatz>
  </Blick>
);
const VOLL = [
  ['buergermeister', 560, 880, GESTE.zeigen('links'), 'hinten'],
  ['zahnputzer', 700, 868, tut(GESTE.klatschen, FREUDE, 0.4, 3), 'vorn'],
  ['buerger-2', 830, 874, { oberarm_fern: 60, unterarm_fern: 50 }, 'links'],
  ['braut', 1010, 900, tut(GESTE.winken('links'), FREUDE, 0.4, -4), 'vorn'],
  ['braut-2', 1120, 890, tut(GESTE.jubel, FREUDE, -0.4, 5), 'vorn'],
  ['saengerin', 1270, 868, { oberarm_fern: 40, unterarm_fern: 70 }, 'links'],
  ['altenpfleger', 1400, 890, tut(GESTE.krug('rechts'), NEUGIER, -0.6, 4), 'vorn'],
  ['foersterin', 1530, 876, { oberarm_nah: 22, unterarm_nah: 60 }, 'links'],
  ['kind-2', 1650, 930, tut(GESTE.hoch('rechts'), FREUDE, -0.5, 6), 'vorn'],
  ['tuerkisfigur', 1780, 896, tut(GESTE.huefte('rechts'), FREUDE, -0.8, 3), 'vorn'],
  ['bauer', 170, 885, { oberarm_fern: 30, unterarm_fern: 80 }, 'rechts'],
  ['baerenfigur', 420, 870, tut(GESTE.daumen, FREUDE, 0.6, -3), 'vorn'],
];
const WieseVoll = () => (
  <Kloplatz offen={{ 1: 'leer', 2: 'fest', 3: 'cockpit', 4: 'lissabon' }}>
    <Leute liste={VOLL} licht={TAG} basis={435} bezug={880} />
    <Tisch x={300} y={985} mass={1.2} />
    <Breit bild="gelangweilt_halb_links" x={1010} y={1030} mass={0.4} />
    <Klein bild="meckert_vorn" x={840} y={1035} mass={0.36} />
  </Kloplatz>
);
const Flucht = () => (
  <Blick x={KX(3) + 60} y={690} hoehe={620}>
    <Kloplatz offen={{ 1: 'leer', 3: 'leer', 4: 'lissabon' }}>
      <Klein bild="ertappt_seite_rechts" x={KX(4) - 50} y={800} mass={0.4} dreh={-6} />
      <Sabberspur x1={KX(2) - 40} x2={KX(3) - 90} y={905} />
      <Breit bild="ratlos_seite_rechts" x={KX(3) - 60} y={908} mass={0.46} />
      <P
        n="oma"
        blick="links"
        x={KX(5) + 40}
        y={880}
        basis={420}
        pose={seite({ oberarm_nah: 34, unterarm_nah: 86, kopf: -4 }, {})}
      />
    </Kloplatz>
  </Blick>
);
const VorDerBuehne = () => (
  <Buehne>
    <Teil x={1290} y={1058} mass={1.05}>
      <R.Stummel farbe="#c79a2c" />
    </Teil>
    <Klein bild="beleidigt_vorn" x={820} y={1030} mass={0.62} />
    <Teil x={812} y={862} dreh={-9} mass={1.1}>
      <R.Toertchen />
    </Teil>
    <Breit bild="stimmt_zu_vorn" x={1290} y={990} mass={0.42} quetsch={1.06} />
    <Leute
      licht="buehne_tag"
      basis={520}
      bezug={1080}
      liste={[
        ['braut', 160, 1090, tut(GESTE.jubel, FREUDE), 'hinten'],
        ['zahnputzer', 390, 1100, GESTE.hoch('rechts'), 'hinten'],
        ['lederfigur', 1680, 1095, GESTE.jubel, 'hinten'],
      ]}
    />
  </Buehne>
);

/* ---------- 7. Nach sechs fragen Sie bitte nicht ---------- */

const Frage = () => (
  <Blick x={KX(6) - 170} y={690} hoehe={640}>
    <Kloplatz rot={[1, 2, 3, 4, 5]}>
      <P
        n="oma"
        x={KX(6) - 130}
        y={905}
        basis={460}
        pose={tut(
          { ...HAELT_BRETT, ...GESTE.huefte('rechts') },
          { lid: 0.35, blick_y: 1, auf: 0.35 },
          0.3,
          6,
        )}
        haelt={BRETT(0.68)}
      />
      <Breit bild="gelangweilt_halb_rechts" x={KX(6) - 540} y={985} mass={0.5} />
      <Klein bild="ratlos_halb_rechts" x={KX(6) - 330} y={975} mass={0.44} />
    </Kloplatz>
  </Blick>
);
const Hinein = () => (
  <Blick x={KX(6) - 60} y={640} hoehe={560}>
    <Kloplatz offen={{ 6: 'dunkel' }} rot={[1, 2, 3, 4, 5]}>
      <Klein bild="ertappt_halb_links" x={KX(6) + 20} y={758} mass={0.34} />
      <Sabberspur x1={KX(6) - 420} x2={KX(6) - 190} y={858} />
      <Breit bild="ertappt_seite_rechts" x={KX(6) - 160} y={862} mass={0.44} />
    </Kloplatz>
  </Blick>
);
const Riegel = () => (
  <Blick x={KX(6) + 44} y={578} hoehe={150}>
    <Kloplatz rot={[1, 2, 3, 4, 5, 6]} />
  </Blick>
);
const ROHR = [
  [KX(6), 752],
  [KX(6) - 24, 812],
  [KX(6) - 130, 868],
  [1390, 868],
  [1230, 852],
  [1040, 888],
  [850, 940],
  [660, 950],
  [490, 1010],
  [390, 1140],
];
/** Nah am aufgeschnittenen Rohr; zeit: für die Bewegungsprobe */
export const RutscheNah = ({ zeit = 0.35 }) => (
  <>
    <Flaeche>
      <rect width={1920} height={1080} fill="#33251b" />
      <path
        d="M-20 -20H1230Q1010 60 820 40T420 150T-20 210ZM1940 700Q1760 760 1650 880T1290 1000T1160 1100H1940Z"
        fill="#4a3323"
        stroke="#0b1113"
        strokeWidth={6}
      />
      <path
        d="M60 90l70 -16M400 60l54 22M640 -4l60 14M1270 1040l70 -20M1790 850l56 10M1880 960l-40 14"
        stroke="#1d140e"
        strokeWidth={8}
        strokeLinecap="round"
      />
    </Flaeche>
    <R.Stiefel x={250} y={196} mass={1.5} dreh={-24} />
    <R.Krone x={1700} y={1010} mass={1.7} dreh={12} />
    <R.Haufen x={1450} y={1060} mass={1.5} dreh={-5} />
    <Rutsche
      punkte={[
        [2160, 60],
        [1880, 250],
        [1560, 372],
        [1230, 420],
        [900, 520],
        [560, 690],
        [230, 800],
        [-220, 1010],
      ]}
      radius={262}
      zeit={zeit}
      breit={3.05}
      klein={5.75}
    />
  </>
);
const Totale = () => (
  <>
    <Kloplatz
      offen={{ 1: 'leer', 2: 'fest', 3: 'cockpit', 4: 'lissabon' }}
      ohne={[1, 2, 3, 4, 5, 6]}
    >
      <BuehneFern x={520} y={672} mass={0.36} />
      <Flaeche>
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <Kabine
            key={n}
            n={n}
            x={KX(6) - (6 - n) * 128}
            y={616}
            mass={0.46}
            rot={n > 4}
            innen={[null, 'leer', 'fest', 'cockpit', 'lissabon'][n]}
          />
        ))}
      </Flaeche>
      <Leute
        licht={TAG}
        basis={195}
        bezug={680}
        blick="hinten"
        liste={VOLL.map(([n, , , pose, wohin], i) => [
          n,
          330 + i * 62 + (i % 2) * 18,
          676 + (i % 3) * 16,
          wohin === 'vorn' ? pose : GESTE.jubel,
          'hinten',
        ])}
      />
    </Kloplatz>
    <Flaeche>
      <path
        d="M-20 742Q480 722 960 740T1940 732V1100H-20Z"
        fill="#33251b"
        stroke="#0b1113"
        strokeWidth={5}
      />
      <path
        d="M-20 1034Q180 1022 420 1040T960 1040T1500 1034T1940 1026V1100H-20Z"
        fill="#5d3a1a"
        stroke="#0b1113"
        strokeWidth={4}
      />
    </Flaeche>
    <Rutsche punkte={ROHR} radius={62} zeit={0.35} breit={7.2} klein={16.6} />
    <Flaeche>
      <path
        d={`M${KX(6) - 92} 738Q${KX(6)} 732 ${KX(6) + 92} 738L${KX(6) + 90} 764Q${KX(6)} 770 ${KX(6) - 90} 764Z`}
        fill="#a83a46"
        stroke="#0b1113"
        strokeWidth={5}
        strokeLinejoin="round"
      />
      <path
        d={`M${KX(6) - 78} 744Q${KX(6) - 20} 739 ${KX(6) + 40} 741`}
        fill="none"
        stroke="#dc8a90"
        strokeWidth={5}
        strokeLinecap="round"
      />
    </Flaeche>
    {/* Am Rand liegen geblieben */}
    <R.Haufen x={96} y={1046} mass={0.95} fliege />
    <R.Stiefel x={212} y={1050} mass={0.7} />
    <R.Haufen x={318} y={1056} mass={0.6} />
    <R.Gebiss x={1010} y={1056} mass={0.75} />
    <R.Haufen x={1120} y={1050} mass={0.85} />
    <R.Klorolle x={1370} y={1040} mass={0.9} />
    <R.Haufen x={1500} y={1052} mass={0.7} fliege />
    <R.Krone x={1640} y={1040} mass={0.85} />
    <R.Haufen x={1790} y={1046} mass={1.05} />
    <div
      style={{ position: 'absolute', inset: 0, transform: 'scale(0.86)', transformOrigin: '0 0' }}
    >
      <Termin zeilen={['27. bis 29.', 'August 2027']} ab={-6} />
    </div>
  </>
);

/* ---------- 8. Abspann ---------- */

const Gruen = ({ children }) => (
  <div style={{ position: 'absolute', inset: 0, background: FARBE.gruen, overflow: 'hidden' }}>
    {children}
  </div>
);
/** Rohr im Abspann, aus dem es noch tropft; children stehen auf dem Boden davor */
const Auslauf = ({ children, spritzer = true }) => (
  <Gruen>
    <Flaeche>
      <path d="M-20 868Q500 846 960 862T1940 856V1100H-20Z" fill="#001a05" />
      <Leitung farbe="#a83a46" breite={230} d="M430 -40V196" muffen={[[430, 206]]} />
      <ellipse cx={430} cy={234} rx={112} ry={18} fill="#05090b" stroke="#0b1113" strokeWidth={5} />
      <path
        d="M120 925Q240 878 480 886T820 912Q850 946 640 954T240 952Q120 950 120 925Z"
        fill="#7a4a1f"
        stroke="#0b1113"
        strokeWidth={5}
      />
      <path
        d="M690 914Q750 908 780 922M160 930Q190 918 220 922"
        fill="none"
        stroke="#b57a3a"
        strokeWidth={7}
        strokeLinecap="round"
      />
      {spritzer &&
        [
          [356, 236, 64, '#7a4a1f'],
          [398, 238, 122, '#7a4a1f'],
          [452, 238, 84, '#cfa928'],
          [500, 236, 150, '#7a4a1f'],
        ].map(([x, y, l, f]) => (
          <path
            key={x}
            d={`M${x - 13} ${y}L${x - 7} ${y + l * 0.6}Q${x - 17} ${y + l} ${x} ${y + l + 8}Q${x + 17} ${y + l} ${x + 7} ${y + l * 0.6}L${x + 13} ${y}Z`}
            fill={f}
            stroke="#0b1113"
            strokeWidth={4}
            strokeLinejoin="round"
          />
        ))}
    </Flaeche>
    {children}
  </Gruen>
);
const AbspannAnfang = () => (
  <Auslauf>
    <Muff bild="beleidigt_halb_rechts" x={455} y={925} mass={1.35} quetsch={0.86} />
    <R.Kronhaufen x={428} y={670} dreh={-3} />
    <div style={{ position: 'absolute', left: 930, top: 330, transform: 'rotate(-2deg)' }}>
      <Comicschrift
        text="Klemmbrett"
        ab={-5}
        style={{ fontFamily: 'Alata', fontSize: 60, color: '#fff', lineHeight: 1.3 }}
      />
      <Comicschrift
        text="Oma"
        ab={-5}
        versatz={[9, 8]}
        schatten={FARBE.lila}
        style={{ fontFamily: 'Blaka', fontSize: 260, lineHeight: 0.92, color: FARBE.gold }}
      />
    </div>
  </Auslauf>
);
const ZEIGT = { oberarm_fern: 76, unterarm_fern: 4, hand_form_fern: 'zeigen' };
const VonRechts = () => (
  <Auslauf spritzer={false}>
    <Muff bild="ertappt_halb_rechts" x={455} y={925} mass={1.35} />
    <R.Kronhaufen x={426} y={638} dreh={3} />
    <Putzer
      blick="links"
      traegt={<R.ZahnbuersteSeite />}
      x={1420}
      y={985}
      basis={860}
      licht={undefined}
      pose={seite({ ...ZEIGT, kopf: 2 }, { ...FREUDE, auf: 0.3 })}
    />
  </Auslauf>
);
const Verpufft = () => (
  <Auslauf spritzer={false}>
    <Zerstieben x={455} y={925} mass={1.45} alter={0.36} richtung={[-260, -200]} />
    <R.Haufen x={452} y={934} mass={2} dreh={-3} />
    <Laut text="Pff" x={700} y={600} dreh={-8} groesse={84} />
    <Putzer
      blick="links"
      traegt={<R.ZahnbuersteSeite />}
      x={1420}
      y={985}
      basis={860}
      licht={undefined}
      pose={seite({ kopf: 5 }, FREUDE)}
    />
  </Auslauf>
);
const AbspannEnde = () => (
  <Gruen>
    <div style={{ position: 'absolute', inset: 0, background: FARBE.gold }} />
    <Img
      src={staticFile('logos/wortmarke-gruen.svg')}
      style={{ position: 'absolute', width: 756, left: 960 - 378, top: 540 - 198 }}
    />
    <Rohr x={960} y={540} r={360} breite={1920} hoehe={1080} fahrt={9} licht={1} />
    <Laut text="Besetzt." x={1330} y={930} dreh={-6} groesse={62} />
  </Gruen>
);

/* ---------- Reihenfolge ---------- */

const KM = 'Kleiner Muff';
const BM = 'De breide Muff';
/** neu: gegenüber dem freigegebenen Ablauf ergänzt */
export const SZENEN = [
  {
    titel: '1. Die Nacht davor',
    bilder: [
      [
        'Totale',
        NachtTotale,
        'Festivalwiese, sechs Klohäuschen, dahinter Steiningen. Zwei Schatten huschen und kriechen durchs Gras.',
      ],
      [
        'Fahrt nach unten',
        RohreTotale,
        'Unter der Wiese: sechs Rohre, ordentlich nebeneinander. Darunter Kothäufchen und Dinge, die keiner vermisst: eine Krone, ein Gebiss, eine Lavalampe.',
        [
          [BM, 'Un wohin damit?'],
          [KM, 'Weg.'],
          [BM, 'Weg is weit.'],
        ],
      ],
      [
        'Nah',
        Umstecken,
        'Der kleine Muff steckt hastig um, der breite hält ein Rohr und sabbert hinein.',
        [[KM, 'Morgen sind die alle weg. Außer die, die noch da sind.']],
      ],
    ],
  },
  {
    titel: '2. Einer weniger',
    bilder: [
      [
        'Von hinten',
        HineinVier,
        'Der Morgen. Ein Gast geht in die Vier. Der Riegel wird rot, dann wieder grün.',
      ],
      ['Nah', Plopp, 'Die Tür schwingt auf, die Kabine ist leer. Plopp, dann Stille.'],
      [
        'Nah, Bodenhöhe',
        Triumph,
        'Der kleine Muff führt eine Strichliste.',
        [
          [KM, 'Einer weniger.'],
          [BM, 'Ich hab zwei gezählt.'],
          [KM, 'Das andere war die Tür.'],
        ],
      ],
    ],
  },
  {
    titel: '3. Vier ist Lissabon',
    bilder: [
      [
        'Nah',
        BomDia,
        'Die Vier geht auf: ein Mann mit Zahnbürste, hinter ihm sein Bad mit Blick auf Lissabon.',
        [['Mann', 'Bom dia?']],
      ],
      [
        'Gegenschuss',
        OmaMustert,
        'Oma mustert ihn, trinkt einen Schluck und antwortet in fließendem Portugiesisch.',
        [['Oma', 'Bom dia. O espelho ficou lá dentro.']],
      ],
      [
        'Halbtotale',
        OmaTisch,
        'Eine Stunde später ist alles geregelt.',
        [['Oma', 'Vier ist Lissabon, fünf ist besetzt, nach sechs fragen Sie bitte nicht.']],
      ],
      ['Schneller Schnitt', Toertchen, 'Der Gast vom Morgen kommt zurück, mit Puddingtörtchen.'],
      ['Schneller Schnitt', Katze, 'Die Katze geht in die Eins und kommt aus der Drei.'],
      ['Schneller Schnitt', Besetzt, 'Jemand klopft an die Fünf.', [['Aus der Fünf', 'Besetzt!']]],
    ],
  },
  {
    titel: '4. In Daun umsteigen',
    bilder: [
      [
        'Halbnah',
        Hochzeit,
        'Aus der Zwei steigt eine Hochzeitsgesellschaft, zuletzt die Torte.',
        [
          ['Braut', 'Nach Neroth?'],
          ['Oma', 'Die Eins. In Daun umsteigen.'],
        ],
      ],
      [
        'Nah',
        PilotinTuer,
        'Die Drei geht auf: eine Pilotin, hinter ihr das leere Cockpit.',
        [
          ['Pilotin', 'Ich muss dringend zurück.'],
          ['Oma', 'Wer fliegt denn jetzt?'],
          ['Pilotin', 'Deshalb ja.'],
        ],
      ],
    ],
  },
  {
    titel: '5. Drei ist verstopft',
    neu: true,
    bilder: [
      [
        'Unter der Erde',
        Verstopfen,
        'Der kleine Muff stopft den breiten ins Rohr der Drei.',
        [
          [KM, 'Da kommt keiner mehr durch!'],
          [BM, 'Ich auch nich.'],
          [KM, 'Du sollst auch nich durch!'],
        ],
      ],
      [
        'Seitlich',
        Ruettelt,
        'Oben schnappt der Riegel zu. Die Pilotin rüttelt, Oma lässt die Tasse sinken.',
        [
          ['Oma', 'Immer mit der Ruhe. Wie lange fliegt das von allein?'],
          ['Pilotin', 'Bis eben.'],
        ],
      ],
      [
        'Schnitt',
        KatzeFliegt,
        'Das Flugzeug neigt sich. Auf dem Armaturenbrett sitzt die Katze und schiebt den Kaffee über die Kante.',
      ],
      [
        'Halbtotale',
        Klopfen,
        'Oma klopft zweimal ans Klo. Plopp, der breite Muff fliegt heraus, die Pilotin springt hinein.',
        [
          ['Oma', 'Kleine Sünden bestraft der liebe Gott sofort. Drei ist wieder frei.'],
          [BM, 'War schön warm.'],
        ],
      ],
    ],
  },
  {
    titel: '6. Mehr statt weniger',
    bilder: [
      [
        'Bodenhöhe',
        Schuhe,
        'Die Muffs zwischen lauter Schuhen.',
        [[KM, 'Die sollten doch weg! Das ist doch kein Zustand.']],
      ],
      [
        'Zoom hinaus',
        WieseVoll,
        'Die Wiese ist voll, jeder ist aus eigenem Grund da.',
        [[BM, 'Lissabon.']],
      ],
      ['Halbnah', Flucht, 'Die Muffs wollen selbst weg: durch die Eins, die Drei, die Vier.'],
      [
        'Totale',
        VorDerBuehne,
        'Jedes Mal landen sie vor der Bühne. Beim dritten Mal mit Törtchen.',
        [[BM, 'Noch mal?']],
      ],
    ],
  },
  {
    titel: '7. Nach sechs fragen Sie bitte nicht',
    bilder: [
      [
        'Halbnah',
        Frage,
        'Nur die Sechs ist frei. Oma sieht nicht auf.',
        [
          [KM, 'Und die Sechs? Man wird ja wohl noch fragen dürfen.'],
          ['Oma', 'Jeff dich.'],
        ],
      ],
      ['Halbnah', Hinein, 'Die Muffs verschwinden in der Sechs.'],
      ['Sehr nah', Riegel, 'Der Riegel springt auf Rot. Stille.'],
      [
        'Nah, im Rohr',
        RutscheNah,
        'Die Muffs schießen durchs Rohr, mitten in Brühe, Urin, Häufchen und allem, was sonst noch hineingefallen ist.',
        [
          [KM, 'Sag jetzt nix!'],
          [BM, 'Is wieder schön warm.'],
        ],
      ],
      [
        'Totale mit Schnitt',
        Totale,
        'Die volle Wiese, die Bühne, der Termin. Darunter rauschen die Muffs auf den Abspann zu.',
      ],
    ],
  },
  {
    titel: '8. Abspann',
    bilder: [
      [
        'Abspann',
        AbspannAnfang,
        'Der kleine Muff plumpst aus dem Rohr, ein Häufchen hinterher. Es bleibt auf seinem Kopf liegen wie eine Krone.',
        [[KM, 'Die auch noch.']],
      ],
      [
        'Von rechts',
        VonRechts,
        'Der Mann aus Lissabon kommt ins Bild, die Zahnbürste noch im Mund.',
        [['Mann', 'Jeff dich.']],
      ],
      ['Halbnah', Verpufft, 'Der Muff verpufft. Übrig bleibt das Krönchen.'],
      [
        'Schluss',
        AbspannEnde,
        'Das Rohr schließt sich, das Logo bleibt stehen. Dumpf von drinnen:',
        [[BM, 'Besetzt.']],
      ],
    ],
  },
];
export const BILDER = SZENEN.flatMap(({ bilder }) => bilder.map(([, Bild]) => Bild));
