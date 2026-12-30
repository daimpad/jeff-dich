import { Element } from '../Element.jsx';
import { FLUSEN_BREIT, Zerstieben } from '../Muff.jsx';
import { Menge } from '../Menge.jsx';
import { Terminbild } from '../Terminbild.jsx';
import { Fundstueck } from '../fundstuecke.jsx';
import { Umgebung } from '../Umgebung.jsx';
import { Flaeche, Ort } from '../danke-fuers-holz/helfer.jsx';
import { BuehneHinten } from '../der-reifen/kulissen.jsx';
import { Kabine, Wiesenblick } from '../klo-vier/kulissen.jsx';
import {
  BETRETEN,
  FREUDE,
  GESTE,
  MIES,
  NEUGIER,
  STAUNEN,
  tut,
} from '../musikwettbewerb/bilder.jsx';
import { Butterbrot } from '../musikwettbewerb/brot.jsx';
import { Kruemel, Staub, Teil } from '../musikwettbewerb/requisiten.jsx';
import { L, duenn, strich } from '../weltstadt/strich.js';
import { F, Leute, Muff, useSpiel } from './leben.jsx';
import * as K from './kulissen.jsx';
import * as R from './requisiten.jsx';
import { Bayerin, Berliner, Enkel, Postbote, Schwabe } from './leute.jsx';

/* Storyboard der Geschichte „Lost in Translation“: SZENEN nennt je Einstellung Bild, Größe, Bildtext und Sätze. */

const { Laut } = R;
const { Blick, Buehne, Einlass, Finster, Halle, Kuss } = K;
const TAG = 'steiningen_tag';
const BT = 'buehne_tag';
const HALLE = 'dorfgemeinschaftshaus_tag';
const BASIS = 400;
const P = (props) => <F licht={TAG} basis={BASIS} {...props} />;
const Klein = ({ bild = 'meckert_vorn', mass = 0.4, ...ort }) => (
  <Muff bild={`tag/${bild}`} mass={mass} {...ort} />
);
const Breit = ({ bild = 'gelangweilt_vorn', mass = 0.5, ...ort }) => (
  <Muff figur="breider-muff" bild={`tag/${bild}`} mass={mass} {...ort} />
);
/** Haltung von der Seite: Gelenke und Miene */
const seite = (werte, gesicht = {}) => ({ ...werte, gesicht });
const REDET = { braue: 0.4, winkel: 0.7, auf: 0.55, zaehne: 0.7 };
const EKEL = { braue: -0.2, zorn: 0.25, lid: 0.35, winkel: -1, ober: 0.4 };
const MUEDE = { braue: -0.1, lid: 0.5, winkel: -0.4 };
const SELIG = { braue: 0.6, lid: 0.9, winkel: 1 };

/* Feste Plätze am Einlass */
const KISTE = [668, 912];
const OBEN = KISTE[1] - 88;
const Steht = ({ x = KISTE[0], kiste = {}, ...muff }) => (
  <>
    <R.Kiste x={x} y={KISTE[1]} mass={0.94} {...kiste} />
    <Klein x={x} y={OBEN} {...muff} />
  </>
);
const Fan = (props) => <P n="punkfan" x={430} y={915} {...props} />;
const Baer = (props) => <P n="baerenfigur" x={960} y={860} {...props} />;
const Maeher = ({ mass = 1.5, ...ort }) => (
  <Element name="aufsitzmaeher" zeit="tag" mass={mass} {...ort} />
);
/** Dichtes Gedränge hinter Zaun und Tor */
const HINTEN = [
  ...[
    'tollenfigur',
    'buerger-2',
    'crew-3',
    'fotofigur',
    'lederfigur',
    'buerger-5',
    'crew-1',
    'festivalfigur',
    'buerger-3',
  ].map((n, i) => [n, 815 + i * 36, 742 + (i % 3) * 7]),
  ...[
    'blondfigur',
    'crew-2',
    'buerger-1',
    'feuerwehrfrau',
    'dreadfigur',
    'baecker',
    'crew-5',
    'lehrer',
    'pinkfigur',
  ].map((n, i) => [n, 1180 + i * 52, 752 + (i % 2) * 8]),
].map(([n, x, y], i) => [i, n, x, y]);
const JUBEL = [GESTE.jubel, GESTE.hoch('rechts'), GESTE.klatschen, GESTE.winken('links')];
const WARTET = [GESTE.frei, GESTE.huefte('links'), GESTE.frei, GESTE.huefte('rechts')];
const Gedraenge = ({ still }) => (
  <Leute
    liste={HINTEN.map(([i, n, x, y]) => [n, x, y, (still ? WARTET : JUBEL)[i % 4]])}
    licht={TAG}
    basis={225}
    tiefe={0}
    ruhig={still}
  />
);
/** Ab den kaputten Boxen bis zur Eröffnung ist es still: keine Band, die Menge wartet */
const Tor = ({ voll = true, still, feld, ...mehr }) => {
  const ruhe = still ?? (mehr.runde > 1 && mehr.runde < 7);
  return (
    <Einlass
      still={ruhe}
      hinten={
        <>
          {feld}
          {voll && <Gedraenge still={ruhe} />}
        </>
      }
      {...mehr}
    />
  );
};

/* Feste Plätze auf der Bühne: Füße hinter den Monitorboxen */
const B = ({ y = 812, basis = 330, ...mehr }) => <F licht={BT} y={y} basis={basis} {...mehr} />;
const Band = ({ tun = {}, ohne = [] }) =>
  [
    ['schlagzeuger', 1130, 780],
    ['gitarrist', 640, 812],
    ['saengerin', 860, 814],
    ['bassistin', 1300, 812],
  ]
    .filter(([n]) => !ohne.includes(n))
    .map(([n, x, y]) => <B key={n} n={n} x={x} y={y} {...tun[n]} />);
const Leer = ({ children, ...mehr }) => (
  <Buehne band={false} {...mehr}>
    {children}
  </Buehne>
);
const DAVOR = ['punkfan'];
const Publikum = ({ reihen = [0, 1, 2, 3], ...mehr }) => (
  <Menge licht={BT} reihen={reihen} ohne={DAVOR} {...mehr} />
);
/** ab: Ab hier ist sie im Film kaputt; sackt: So weit fällt sie danach in sich zusammen */
const Kaputt = ({ x, dreh: schief, ab = 0, sackt = 0 }) => {
  const { film, t, zug } = useSpiel();
  const ganz = film && t < ab;
  const dreh = zug(0, schief, ab, ab + 0.35);
  const platt = zug(1, 1 - sackt, ab + 0.2, ab + 1.1, 1);
  return (
    <div
      style={{
        position: 'absolute',
        transformOrigin: `${x}px 948px`,
        transform: `scale(${2 - platt}, ${platt})`,
      }}
    >
      <Element name="bassbox" zeit="tag" x={x} y={948} mass={1.05} dreh={dreh} />
      {!ganz && (
        <>
          <Teil x={x} y={948} mass={1.05} dreh={dreh}>
            <path d="M-14 -62l16 14l-10 12l20 16l-9 20" fill="none" {...strich} strokeWidth={6} />
            <path
              d="M-34 -30Q-8 -10 24 -28L18 -14L4 -20L-2 -6L-14 -18Z"
              fill="#1a120a"
              {...duenn}
            />
          </Teil>
          <R.Schwaden x={x + 10} y={835} mass={0.9} farbe="#8d9698" tief="#5c6669" />
          <R.Schwaden x={x - 42} y={862} mass={0.55} farbe="#8d9698" tief="#5c6669" />
        </>
      )}
    </div>
  );
};

/* ---------- 1. Einlass ---------- */

const Ankunft = () => (
  <Blick quer={[960, 540, 1080]} hoch={[780, 540, 1080]}>
    <Tor runde={1} stelle={0.72} funde>
      <Breit x={400} y={930} bild="gelangweilt_halb_rechts" />
      <Klein x={635} y={925} bild="gelangweilt_halb_rechts" />
      <Baer pose={tut(GESTE.winken('links'), FREUDE)} />
      <P n="buerger-6" x={1080} y={900} blick="links" pose="stehen" />
      <P n="oma" x={1200} y={935} blick="links" pose="stehen" />
      <P n="kind-1" x={1285} y={960} blick="links" pose="winken" />
      <P n="crew-4" x={1390} y={985} blick="links" pose="schritt" />
    </Tor>
  </Blick>
);
const Abriss = () => (
  <Blick quer={[985, 640, 430]} hoch={[990, 640, 780]}>
    <Tor runde={1}>
      <Baer
        arme={false}
        x={890}
        blick="rechts"
        pose={seite(
          { oberarm_fern: 62, unterarm_fern: 30, oberarm_nah: 48, unterarm_nah: 40 },
          REDET,
        )}
      />
      <P
        n="oma"
        arme={false}
        x={1080}
        y={870}
        blick="links"
        pose={seite({ oberarm_fern: 58, unterarm_fern: 34 }, FREUDE)}
      />
      <R.Ticket x={988} y={655} dreh={-12} mass={0.42} />
    </Tor>
  </Blick>
);
const Beobachter = () => (
  <Blick quer={[560, 850, 270]} hoch={[610, 820, 640]}>
    <Tor runde={1}>
      <Breit x={440} y={930} bild="gelangweilt_halb_rechts" />
      <Klein x={668} y={915} bild="meckert_halb_rechts" />
    </Tor>
  </Blick>
);
const Bauch = () => (
  <Blick quer={[960, 690, 190]} hoch={[960, 700, 440]} beben={[0.3, 1.2, 4]}>
    <Tor runde={1}>
      <Baer
        pose={tut(
          { oberarm_rechts: 20, unterarm_rechts: -100, oberarm_links: 20, unterarm_links: -100 },
          STAUNEN,
        )}
      />
      <Laut x={862} y={738} text="GRRMM" ab={0.3} groesse={34} dreh={-5} />
    </Tor>
  </Blick>
);
const Vulkanblick = () => (
  <Blick quer={[540, 470, 800]} hoch={[470, 540, 1080]}>
    <Tor runde={1}>
      <Breit x={520} y={850} bild="hinten" mass={0.66} />
      <Klein x={330} y={845} bild="hinten" mass={0.56} />
    </Tor>
  </Blick>
);
const Oh = () => (
  <Blick quer={[960, 572, 135]} hoch={[960, 575, 210]}>
    <Tor runde={1}>
      <Baer pose={tut(GESTE.frei, { ...STAUNEN, lid: -0.3, auf: 0.35, rund: 1, blick_x: 0.7 })} />
    </Tor>
  </Blick>
);
const Rennt = () => {
  const { film, t } = useSpiel();
  const flug = (x, y, dreh, i) =>
    film
      ? { x: x + 40 * Math.sin(t * 4 + i), y: y - 90 + 70 * t, dreh: dreh + 160 * t }
      : { x, y, dreh };
  return (
    <Blick quer={[1480, 640, 620]} hoch={[1600, 600, 900]}>
      <Tor runde={1} klo={{ auf: 0.8, innen: undefined }}>
        <Baer x={1530} y={890} blick="rechts" pose="rennen" />
        <Staub x={1370} y={898} mass={0.7} />
        <R.Ticket {...flug(1330, 760, 38, 0)} mass={0.4} />
        <R.Ticket {...flug(1270, 840, -22, 2)} mass={0.4} />
      </Tor>
    </Blick>
  );
};
const Riegel = ({ klopft, laut }) => {
  const { film, t, zug, ab } = useSpiel();
  // Ohne Klopfen: Die Tür fällt zu, dann springt der Riegel auf Rot
  const tuer = klopft
    ? {}
    : { innen: film && t < 0.35 ? 'dunkel' : undefined, auf: zug(0.8, 0, 0, 0.32) };
  const schlaegt = film && t < 1.15 ? 16 * Math.abs(Math.sin(t * 13)) : 0;
  return (
    <Blick quer={[960, 560, 400]} hoch={klopft ? [1010, 560, 700] : [960, 540, 660]}>
      <Wiesenblick>
        <Flaeche>
          <Kabine n={1} x={920} y={1010} mass={2} rot={klopft || ab(0.75)} {...tuer} />
        </Flaeche>
        {klopft && (
          <P
            n="kind-2"
            x={1165}
            y={985}
            basis={920}
            blick="links"
            pose={seite({ oberarm_fern: 96, unterarm_fern: 24 + schlaegt, hand: 'faust' }, NEUGIER)}
          />
        )}
        {klopft && <Laut x={962} y={505} text="POCH POCH" groesse={26} dreh={-8} />}
        {laut}
      </Wiesenblick>
    </Blick>
  );
};

/** Zweites Klopfen: Das Kind weicht zurück, die Kabine drückt sich durch */
const Auchmorgen = () => {
  const { film, t, zug } = useSpiel();
  const bebt = film ? 1.6 * Math.sin(t * 40) * Math.max(0, 1 - Math.abs(t - 0.5) * 1.6) : 0;
  return (
    <Blick quer={[1090, 700, 680]} hoch={[1085, 650, 860]}>
      <Wiesenblick>
        <Flaeche>
          <Kabine n={1} x={960} y={1010} mass={1.2} dreh={-4 + bebt} rot />
        </Flaeche>
        <R.Schwaden x={1088} y={520} mass={0.9} />
        <R.Schwaden x={1112} y={440} mass={0.6} />
        <R.Schwaden x={1090} y={1000} mass={0.7} />
        <R.Schwaden x={846} y={1006} mass={0.6} />
        <P
          n="kind-2"
          x={zug(1175, 1250, 0.4, 1.2)}
          y={1000}
          basis={620}
          blick="links"
          pose={seite(
            { rumpf: -9, oberarm_fern: 70, unterarm_fern: 104, oberschenkel_nah: 16 },
            { ...STAUNEN, winkel: -0.8 },
          )}
        />
      </Wiesenblick>
    </Blick>
  );
};
/** Drittes Bild vom Klo, ohne Worte */
const Voegel = () => {
  const { zug, film, t } = useSpiel();
  return (
    <Blick quer={[1615, 670, 335]} hoch={[1638, 650, 480]}>
      <Tor runde={6} stelle={0.4} voll={false} klo={{ rot: true }}>
        <R.Schwaden x={1744} y={650} mass={0.8} />
        <R.Schwaden x={1700} y={600} mass={0.55} />
        <R.Vogel x={1590} y={668} mass={0.62} dreh={zug(0, -62, 0.25, 0.5)} />
        <R.Vogel
          x={1690}
          y={zug(668, 735, 0.55, 0.85)}
          mass={0.62}
          dreh={zug(0, 172, 0.5, 0.85)}
          kleid="#5c5148"
          bauch="#c9b48e"
        />
        <R.Feder
          x={1650 + (film ? 12 * Math.sin(t * 5) : 0)}
          y={film ? 600 + 34 * t : 630}
          mass={0.6}
          dreh={-20}
        />
        <R.Feder x={1622} y={film ? 690 + 40 * t : 735} mass={0.5} dreh={35} />
      </Tor>
    </Blick>
  );
};

/* ---------- 2. Bühne ---------- */

const Pfff = () => (
  <Blick quer={[960, 560, 1000]} hoch={[470, 560, 1060]}>
    <Buehne>
      <Kaputt x={312} dreh={-9} ab={1.5} />
      <Laut ab={1.5} x={205} y={800} text="pfff" groesse={58} dreh={-10} />
      <Publikum reihen={[1, 2, 3]} />
    </Buehne>
  </Blick>
);
const BoxNah = () => (
  <Blick quer={[330, 880, 300]} hoch={[312, 860, 430]}>
    <Leer>
      <Kaputt x={312} dreh={-9} sackt={0.24} />
      <Laut ab={0.5} x={360} y={850} text="pf…" groesse={38} dreh={8} />
    </Leer>
  </Blick>
);
const AlleLinks = () => (
  <Blick quer={[930, 610, 410]} hoch={[750, 630, 620]}>
    <Leer>
      <Band
        tun={{
          gitarrist: { blick: 'links', pose: seite({}, REDET) },
          saengerin: {
            blick: 'links',
            pose: seite({ oberarm_nah: 20, unterarm_nah: 60 }, STAUNEN),
          },
          schlagzeuger: { blick: 'links', x: 1060 },
          bassistin: { blick: 'links', x: 1200, pose: seite({}, MIES) },
        }}
      />
    </Leer>
  </Blick>
);
const BoxRechts = () => (
  <Blick quer={[1560, 860, 340]} hoch={[1560, 850, 460]}>
    <Leer>
      <Kaputt x={1612} dreh={10} ab={0.45} sackt={0.12} />
      <Laut ab={0.45} x={1440} y={830} text="PFFF" groesse={52} dreh={-6} />
    </Leer>
  </Blick>
);
const AlleRechts = () => (
  <Blick quer={[1130, 625, 330]} hoch={[1190, 650, 620]}>
    <Leer>
      <Band
        tun={{
          gitarrist: { blick: 'rechts', x: 830 },
          saengerin: { blick: 'rechts', x: 950, pose: seite({}, MUEDE) },
          schlagzeuger: {
            x: 1130,
            y: 806,
            pose: tut(
              { oberarm_links: 16, unterarm_links: 118, oberarm_rechts: 16, unterarm_rechts: 118 },
              { ...MUEDE, auf: 0.2 },
              0.6,
            ),
          },
          bassistin: {
            blick: 'links',
            x: 1330,
            pose: seite({ oberarm_fern: 60, unterarm_fern: 40, hand_form_fern: 'zeigen' }, REDET),
          },
        }}
      />
    </Leer>
  </Blick>
);
const Durcheinander = () => (
  <Blick quer={[960, 660, 620]} hoch={[960, 640, 860]}>
    <Leer>
      <B n="crew-1" x={520} blick="rechts" pose="rennen" />
      <B n="wuschelfigur" x={760} blick="links" pose="rennen" />
      <B n="tuerkisfigur" x={1010} pose={tut(GESTE.augen_zu, BETRETEN)} />
      <B n="crew-3" x={1190} blick="rechts" pose="rennen" />
      <B n="tollenfigur" x={1390} blick="links" pose="rennen" />
      <Laut x={690} y={500} text="?" groesse={70} />
      <Laut x={1240} y={470} text="??" groesse={58} dreh={8} />
      <Publikum reihen={[2, 3]} ruhig />
    </Leer>
  </Blick>
);
const Unbesetzt = () => (
  <Blick quer={[900, 640, 720]} hoch={[800, 600, 960]}>
    <Tor still runde={1} stelle={0.97}>
      <Breit x={440} y={930} bild="gaehnt_vorn" />
      <Klein x={675} y={925} bild="gelangweilt_vorn" />
      <R.Ticket x={960} y={900} dreh={14} mass={0.45} />
    </Tor>
  </Blick>
);
const Bitte = () => (
  <Blick quer={[760, 775, 460]} hoch={[840, 700, 720]}>
    <Tor still runde={1} stelle={0.97}>
      <P
        n="saengerin"
        x={945}
        y={890}
        blick="links"
        pose={seite({ oberkoerper: -8, kopf: -12, oberarm_fern: 48, unterarm_fern: 30 }, REDET)}
      />
      <Breit x={500} y={930} bild="ratlos_halb_rechts" />
      <Klein x={735} y={925} bild="ertappt_halb_rechts" />
    </Tor>
  </Blick>
);
const Ansehen = () => (
  <Blick quer={[630, 855, 230]} hoch={[690, 840, 480]}>
    <Tor still runde={1} stelle={0.97}>
      <Klein x={735} y={915} bild="gelangweilt_seite_links" />
      <Breit x={505} y={925} bild="gelangweilt_seite_rechts" />
    </Tor>
  </Blick>
);
const Verstohlen = () => (
  <Blick quer={[690, 862, 140]} hoch={[690, 862, 230]}>
    <Tor still runde={1} stelle={0.97}>
      <Klein x={690} y={915} bild="selbstzufrieden_halb_links" />
    </Tor>
  </Blick>
);
const Warum = () => (
  <Blick quer={[610, 850, 320]} hoch={[670, 830, 540]}>
    <Tor still runde={1} stelle={0.97}>
      <Klein x={735} y={920} bild="gelangweilt_halb_links" />
      <Breit x={500} y={930} bild="ratlos_halb_rechts" />
    </Tor>
  </Blick>
);
const Gelaechter = () => {
  const { film, t, zug } = useSpiel();
  // Erst Stille, dann lacht der kleine zwei Sekunden, der breite fünf
  const lacht = (von, bis) => film && t > von && t < bis;
  const [k, b] = [lacht(1.15, 3.15), lacht(1.6, 6.55)];
  const takt = (n) => Math.floor(t * n) % 2;
  const klein = !film
    ? 'laut_a'
    : k
      ? ['laut_a', 'laut_e'][takt(9)]
      : t < 1.2
        ? 'selbstzufrieden_vorn'
        : t < 4
          ? 'selbstzufrieden_halb_links'
          : 'beleidigt_halb_links';
  const breit = !film
    ? 'mund_a'
    : b
      ? ['mund_a', 'mund_o'][takt(5.5)]
      : t < 1.6
        ? 'ratlos_halb_rechts'
        : 'gelangweilt_vorn';
  return (
    <Blick
      quer={[630, 840, 310]}
      hoch={film ? [zug(705, 505, 2.5, 3.5), 850, 620] : [680, 840, 560]}
    >
      <Tor still runde={1} stelle={0.97}>
        <Klein
          x={745}
          y={915}
          bild={klein}
          dreh={film ? (k ? 6 * Math.sin(t * 18) : 0) : 8}
          quetsch={k ? 1 + 0.06 * Math.sin(t * 36) : 1}
        />
        <Breit
          x={505}
          y={930}
          bild={breit}
          dreh={film ? (b ? 4 * Math.sin(t * 11) : 0) : -5}
          quetsch={b ? 1 + 0.06 * Math.sin(t * 22) : 1}
        />
        <Laut ab={1.2} bis={3.1} takt={0.8} x={752} y={808} text="HEHE" groesse={24} dreh={-10} />
        <Laut ab={1.7} bis={6.4} takt={1.1} x={372} y={800} text="HÖ HÖ" groesse={30} dreh={-6} />
      </Tor>
    </Blick>
  );
};

/* ---------- 3. Bestellung ---------- */

const Hinten = ({ children }) => (
  <Wiesenblick>
    <K.Acker runde={2} stelle={0.72} />
    <BuehneHinten x={1330} y={810} mass={1.05} />
    {children}
  </Wiesenblick>
);
const HOERER = (mass) => ({
  hand: 'hand_rechts',
  inhalt: <R.Hoerer mass={mass} x={6} y={-24 * mass} dreh={10} />,
});
const AM_OHR = { oberarm_rechts: 14, unterarm_rechts: 168, hand_form_rechts: 'faust' };
const Wuschel = ({ miene = REDET, brot = true, ...mehr }) => (
  <P
    n="wuschelfigur"
    pose={tut(AM_OHR, miene, 0.1, -4)}
    haelt={HOERER(0.62)}
    traegt={
      brot ? (
        <g transform="translate(4 374) rotate(12) scale(0.85)">
          <Butterbrot />
        </g>
      ) : undefined
    }
    {...mehr}
  />
);
const TEAM = ['bassistin', 'crew-1', 'tuerkisfigur', 'gitarrist', 'tollenfigur'];
const Halbkreis = ({ miene, von = 820, weit = 145, gesten = [] }) =>
  TEAM.map((n, i) => (
    <P
      key={n}
      n={n}
      x={von + i * weit}
      y={890 - Math.abs(i - 2) * -14}
      pose={tut(gesten[i] ?? GESTE.frei, Array.isArray(miene) ? miene[i] : miene, -0.7)}
    />
  ));
const HOFFT = { braue: 0.8, winkel: 0.5, lid: -0.1 };
const Anruf = () => (
  <Blick quer={[900, 680, 640]} hoch={[735, 640, 860]}>
    <Hinten>
      <Halbkreis
        miene={HOFFT}
        gesten={[GESTE.haende_am_mund, GESTE.klatschen, GESTE.frei, GESTE.frei, GESTE.klatschen]}
      />
      <Wuschel x={580} y={935} />
    </Hinten>
  </Blick>
);
const MitBrot = () => (
  <Blick quer={[585, 725, 215]} hoch={[570, 740, 420]}>
    <Hinten>
      <Wuschel x={580} y={935} miene={{ ...REDET, auf: 0.8, braue: 0.9 }} />
    </Hinten>
  </Blick>
);
const Erleichtert = () => (
  <Blick quer={[1110, 640, 330]} hoch={[1110, 660, 560]}>
    <Hinten>
      <Halbkreis
        miene={[SELIG, FREUDE, SELIG, FREUDE, SELIG]}
        gesten={[GESTE.klatschen, GESTE.jubel, GESTE.frei, GESTE.klatschen, GESTE.jubel]}
      />
    </Hinten>
  </Blick>
);
const Kippen = () => {
  const { film, t } = useSpiel();
  const ziel = [EKEL, EKEL, { ...STAUNEN, winkel: -1 }, FREUDE, SELIG];
  const kippt = (_, i) =>
    film
      ? t > 0.4 + i * 0.18 && i < 4
        ? [...ziel.slice(0, 3), EKEL][i]
        : i % 2
          ? FREUDE
          : SELIG
      : ziel[i];
  return (
    <Blick quer={[1080, 690, 250]} hoch={[1110, 632, 300]}>
      <Hinten>
        <Halbkreis miene={ziel.map(kippt)} />
      </Hinten>
    </Blick>
  );
};
const Drauf = () => (
  <Blick quer={[700, 710, 300]} hoch={[690, 720, 600]}>
    <Hinten>
      <P n="bassistin" x={815} y={935} blick="links" pose={seite({ kopf: 4 }, EKEL)} />
      <Wuschel
        x={610}
        y={935}
        pose={tut(
          { ...AM_OHR, oberarm_links: 22, unterarm_links: -140, kurz_oberarm_links: 0.85 },
          { ...NEUGIER, winkel: 0.2 },
          0.8,
          5,
        )}
      />
    </Hinten>
  </Blick>
);

/* ---------- 4. Der erste Gast ---------- */

const Wichtig = () => {
  const { zug } = useSpiel();
  return (
    <Blick quer={[690, 760, 420]} hoch={[680, 740, 620]}>
      <Tor runde={3} stelle={0.72}>
        <Steht bild="selbstzufrieden_vorn" quetsch={zug(0.92, 1.18, 0.2, 1.1)} />
        <Breit x={875} y={935} bild="stimmt_zu_halb_links" />
      </Tor>
    </Blick>
  );
};
const Stempeln = () => {
  const { film, t } = useSpiel();
  const druck = film ? Math.max(0, 1 - Math.abs(t - 2.2) / 0.28) : 0;
  return (
    <Blick quer={[850, 745, 440]} hoch={[920, 760, 600]}>
      <Tor runde={3} stelle={0.6}>
        <Steht bild="meckert_halb_rechts" />
        <Breit x={880} y={950} bild="stimmt_zu_halb_rechts" quetsch={0.9 - 0.24 * druck} />
        <P
          n="crew-1"
          x={1052}
          y={962}
          blick="links"
          pose={seite(
            {
              kopf: 6,
              oberarm_fern: 34 - 8 * druck,
              unterarm_fern: 26 - 12 * druck,
              hand_form_fern: 'offen',
            },
            EKEL,
          )}
        />
        <Laut ab={2.2} x={905} y={778} text="SCHMATZ" groesse={26} dreh={-7} />
      </Tor>
    </Blick>
  );
};
const Abdruck = () => (
  <Blick quer={[1010, 660, 300]} hoch={[1010, 660, 400]}>
    <Tor runde={3} ohneTrecker>
      <R.Stempelhand
        x={1010}
        y={735}
        mass={0.62}
        dreh={5}
        haut="#e8a0a6"
        tief="#b26a76"
        aermel="#2c2a36"
        aermeltief="#1a1822"
      />
    </Tor>
  </Blick>
);
const Auftritt = () => {
  const { film, t, zug } = useSpiel();
  const da = 1.35;
  return (
    <Blick quer={[640, 660, 760]} hoch={[560, 600, 960]}>
      <Tor runde={3} stelle={0.72} funde>
        <Fan
          blick="rechts"
          pose={film && t > da ? seite({}, FREUDE) : 'schritt'}
          lauf={0}
          x={film ? Math.min(400, 400 + (t - da) * 170) : 400}
        />
        <Steht bild="gelangweilt_halb_links" quetsch={zug(0.95, 1.08, 1.1, 1.4, 1)} />
        <Breit x={875} y={935} bild="gelangweilt_halb_links" />
      </Tor>
    </Blick>
  );
};
const Billett = () => (
  <Blick quer={[440, 640, 270]} hoch={[430, 650, 430]}>
    <Tor runde={3} stelle={0.72} ohneTrecker>
      <Fan
        pose={tut(
          { ...GESTE.hoch('rechts'), hand_form: 'zeigen' },
          { ...REDET, strahlen: 1, blick_x: 0.8 },
          0.8,
          4,
        )}
      />
    </Tor>
  </Blick>
);
const Bulldog = ({ runde = 3, stelle = 0.72, mitBauer }) => (
  <Blick quer={[330, 610, 260]} hoch={[320, 600, 430]}>
    <Tor runde={runde} stelle={stelle}>
      {mitBauer && null}
    </Tor>
  </Blick>
);
const WatRedet = () => {
  const dreht = useSpiel().bis(0.75);
  return (
    <Blick quer={[760, 830, 300]} hoch={[770, 810, 480]}>
      <Tor runde={3}>
        <Steht bild={dreht ? 'gelangweilt_halb_links' : 'ratlos_halb_rechts'} />
        <Breit x={875} y={935} bild="ratlos_halb_links" />
      </Tor>
    </Blick>
  );
};
const Baendchen = () => (
  <Blick quer={[670, 760, 200]} hoch={[670, 760, 320]}>
    <Tor runde={3} ohneTrecker>
      <Steht bild="meckert_halb_links" mass={0.46} />
    </Tor>
  </Blick>
);
const Welches = () => (
  <Blick quer={[600, 610, 370]} hoch={[575, 650, 900]}>
    <Tor runde={3} ohneTrecker>
      <Fan
        x={400}
        y={1120}
        basis={760}
        arme={false}
        pose={tut(
          { ...GESTE.frei, oberarm_links: 86, unterarm_links: 0 },
          { ...FREUDE, braue: 0.8, blick_x: 0.8 },
          0.8,
          5,
        )}
      />
      <R.Baendchenarm x={640} y={640} mass={0.4} dreh={-5} />
    </Tor>
  </Blick>
);
const ZeigTicket = () => (
  <Blick quer={[610, 740, 330]} hoch={[610, 730, 520]}>
    <Tor runde={3}>
      <Fan x={500} blick="hinten" y={960} basis={470} pose="stehen" />
      <Steht x={690} bild="meckert_halb_links" mass={0.44} />
    </Tor>
  </Blick>
);
const Goldfischsatz = () => (
  <Blick quer={[500, 655, 230]} hoch={[480, 670, 380]}>
    <Tor runde={3} ohneTrecker>
      <Fan
        blick="rechts"
        pose={seite(
          { kopf: 5, oberarm_fern: 74, unterarm_fern: 62, hand_form_fern: 'offen' },
          REDET,
        )}
      />
    </Tor>
  </Blick>
);
const SiebenBier = () => (
  <Blick quer={[850, 865, 210]} hoch={[845, 860, 340]}>
    <Tor runde={3}>
      <Steht bild="meckert_halb_links" />
      <Breit x={875} y={935} bild="selbstzufrieden_vorn" />
    </Tor>
  </Blick>
);
const Freundlich = () => (
  <Blick quer={[430, 632, 130]} hoch={[430, 640, 220]}>
    <Tor runde={3} stelle={0.2} ohneTrecker>
      <Fan pose={tut(GESTE.frei, { ...FREUDE, auf: 0.35, braue: 0.8 }, 0.6, 6)} />
    </Tor>
  </Blick>
);
const Kolleg = () => (
  <Blick quer={[910, 770, 400]} hoch={[1000, 750, 560]}>
    <Tor runde={3} stelle={0.3}>
      <Steht bild="beleidigt_halb_rechts" />
      <Breit x={880} y={940} bild="ratlos_halb_rechts" />
      <Fan
        x={1085}
        y={945}
        blick="links"
        pose={seite(
          { rumpf: 10, kopf: 9, oberarm_fern: 48, unterarm_fern: 46, hand_form_fern: 'offen' },
          REDET,
        )}
      />
    </Tor>
  </Blick>
);
const Tobt = ({ runde = 3 }) => {
  const { film, t } = useSpiel();
  const wut = film ? Math.min(1, Math.max(0, (t - 0.25) * 4)) : 0;
  const w = (n) => wut * Math.sin(t * n);
  const mund = film ? ['laut_e', 'laut_a', 'laut_o', 'mund_i'][Math.floor(t * 9) % 4] : 'laut_e';
  return (
    <Blick quer={[600, 740, 460]} hoch={[610, 720, 820]}>
      <Tor runde={runde} stelle={0.97}>
        <Fan pose={tut(GESTE.frei, { ...NEUGIER, winkel: 0.8 }, 0.7, 7)} />
        <R.Kiste x={KISTE[0]} y={KISTE[1]} mass={0.94} dreh={film ? 7 * w(13) : -7} />
        <Klein
          x={676 + 6 * w(47)}
          y={816 - 14 * Math.abs(w(13))}
          bild={mund}
          mass={0.5}
          dreh={film ? 11 * w(13) : 9}
          quetsch={1 + 0.09 * w(26)}
        />
        <Breit x={890} y={935} bild="ertappt_halb_links" />
        <Laut
          x={712}
          y={690}
          text="KRRZZ"
          ab={0.3}
          takt={1.3}
          groesse={36}
          farbe="#E42441"
          dreh={-12}
        />
        <Laut
          x={540}
          y={715}
          text="PIEP"
          ab={0.8}
          takt={1.1}
          groesse={28}
          farbe="#E9B628"
          dreh={-16}
        />
        <Laut
          x={745}
          y={750}
          text="PIIEP"
          ab={1.4}
          takt={1.4}
          groesse={26}
          farbe="#E9B628"
          dreh={9}
        />
      </Tor>
    </Blick>
  );
};

/* ---------- 5. Musikhaus Klomann ---------- */

const Pult = ({ x = 960, y = 900, mass = 1 }) => (
  <Teil x={x} y={y} mass={mass}>
    <path d="M-330 -190L330 -196L350 -160L-350 -154Z" fill="#8d673e" {...strich} />
    <path d="M-340 -154L340 -160L336 6L-336 8Z" fill="#0f4a46" {...strich} />
    <path d="M-336 -40L338 -44L336 6L-336 8Z" fill="#0a302e" />
    <R.Klomannzeichen x={-120} y={-92} mass={1.1} />
    <path d="M-262 -196L-250 -236L-190 -238L-176 -198Z" fill="#8c1f30" {...strich} />
    <path d="M-232 -218m-14 0a14 11 0 1 0 28 0a14 11 0 1 0 -28 0" fill="#efe3c0" {...duenn} />
  </Teil>
);
const H = ({ Wer, basis = 560, ...mehr }) => <Wer licht={HALLE} basis={basis} {...mehr} />;
const Kram = () => (
  <>
    <K.Gitarre x={250} y={600} mass={0.8} />
    <K.Gitarre x={372} y={600} mass={0.8} farbe="#8300E9" tief="#5a00a0" />
    <K.Gitarre x={1540} y={600} mass={0.8} farbe="#E9B628" tief="#b5851a" />
    <Element name="strohballen" zeit="tag" x={1700} y={600} mass={1.25} />
    <Element name="strohballen" zeit="tag" x={1690} y={950} mass={1.35} />
    <Element name="boxenturm" zeit="tag" x={260} y={950} mass={1.1} />
  </>
);
const HalleTotale = () => (
  <Blick quer={[960, 540, 1080]} hoch={[960, 540, 1080]}>
    <Halle>
      <Kram />
      <H
        Wer={Schwabe}
        x={760}
        y={880}
        pose={tut({ oberarm_links: 24, unterarm_links: -78 }, REDET, 0.3)}
      />
      <H Wer={Berliner} x={985} y={870} blick="links" pose="stehen" />
      <H Wer={Bayerin} x={1190} y={880} pose={tut(GESTE.huefte('links'), NEUGIER, -0.6)} />
      <Pult />
    </Halle>
  </Blick>
);
const Zettelhaltung = {
  oberarm_links: 26,
  unterarm_links: -96,
  oberarm_rechts: 26,
  unterarm_rechts: -96,
};
const SchwabeSchreibt = () => (
  <Blick quer={[770, 610, 380]} hoch={[770, 610, 620]}>
    <Halle>
      <Kram />
      <H
        Wer={Schwabe}
        arme={false}
        x={760}
        y={910}
        basis={640}
        pose={tut(
          {
            oberarm_rechts: 26,
            unterarm_rechts: -96,
            oberarm_links: 24,
            unterarm_links: -84,
            hand_form_links: 'faust',
          },
          { ...REDET, blick_y: 0.4 },
          0.2,
          6,
        )}
      />
      <R.Zettel x={752} y={694} mass={0.3} dreh={4} zeilen={[['2 Boxa'], ['Pizza']]} />
      <Pult y={960} />
    </Halle>
  </Blick>
);
const BestellungNah = () => {
  const { zug, film, t } = useSpiel();
  const zahl = film ? Math.min(4, 2 + Math.floor(t / 0.45)) : 4;
  return (
    <Blick quer={[960, 560, 520]} hoch={[960, 560, 620]}>
      <Halle>
        <Teil x={960} y={560}>
          <path d="M-1000 -30L1000 -60V600H-1000Z" fill="#8d673e" {...strich} />
          <path
            d="M-900 120Q-300 96 320 122T980 110M-980 240Q-300 262 300 236T990 250"
            fill="none"
            stroke="#6b4a2c"
            strokeWidth={6}
          />
        </Teil>
        <R.Zettel
          x={960}
          y={570}
          dreh={-4}
          mass={1.5}
          zeilen={[
            ['2 Boxa'],
            ['Pizza mit Majo', -2],
            ['Honigkuacha', 1],
            ['’S PRESSIERT!', -3],
          ].slice(0, zahl)}
        />
        <Teil
          x={zug(1180, 1310, 0.95, 1.2)}
          y={zug(640, 700, 0.3, 1.2) + (film && t < 0.95 ? 7 * Math.sin(t * 40) : 0)}
          dreh={-32}
          mass={1.4}
        >
          <path d="M-10 -100L10 -100L10 60L0 86L-10 60Z" fill="#E9B628" {...strich} />
          <path d="M-10 60L10 60L0 86Z" fill="#efe3c0" {...duenn} />
        </Teil>
      </Halle>
    </Blick>
  );
};
const BerlinerRuft = () => (
  <Blick quer={[1000, 560, 380]} hoch={[1010, 590, 560]}>
    <Halle>
      <Kram />
      <H
        Wer={Schwabe}
        x={730}
        y={900}
        basis={620}
        blick="rechts"
        pose={seite({ oberarm_fern: 55, unterarm_fern: 30 }, NEUGIER)}
      />
      <H
        Wer={Berliner}
        x={985}
        y={900}
        basis={640}
        pose={tut(
          {
            oberarm_links: 40,
            unterarm_links: 100,
            hand_form_links: 'faust',
            oberarm_rechts: 40,
            unterarm_rechts: 100,
            hand_form_rechts: 'faust',
          },
          { ...REDET, auf: 0.9, zorn: 0.2 },
          0.8,
          4,
        )}
      />
      <H Wer={Bayerin} x={1230} y={905} basis={640} blick="links" pose={seite({}, NEUGIER)} />
    </Halle>
  </Blick>
);
const Schulterzucken = () => (
  <Blick quer={[960, 560, 360]} hoch={[1000, 600, 640]}>
    <Halle>
      <Kram />
      <H
        Wer={Bayerin}
        arme={false}
        x={960}
        y={920}
        basis={660}
        pose={tut(
          { oberarm_links: 34, unterarm_links: 70, oberarm_rechts: 34, unterarm_rechts: 70 },
          { braue: 0.9, winkel: -0.2, auf: 0.25 },
          -0.6,
          -8,
        )}
      />
      <R.Zettel
        x={1102}
        y={560}
        mass={0.36}
        dreh={10}
        zeilen={[
          ['2 schwaare', 3],
          ['m. alles', -4],
          ['GALOPP', 4],
        ]}
      />
    </Halle>
  </Blick>
);
const Fliessband = () => {
  const { film, t, m } = useSpiel();
  const vor = 55 * m;
  const atem = film ? 8 * Math.sin(t * 5) : 0;
  const ruck = film ? 12 * Math.max(0, Math.sin(t * 7)) : 0;
  return (
    <Blick quer={[960, 660, 740]} hoch={[1180, 620, 1040]}>
      <Halle>
        <Kram />
        <R.Karton x={560 + vor} y={830} b={380 + atem} h={320 + atem} t={90} />
        <R.Schwaden x={345 + vor} y={600} mass={0.9} farbe="#c7ccc4" tief="#8d9698" />
        <Laut x={330} y={440} text="SCHNAUF" groesse={42} dreh={-6} />
        <R.Karton x={1030 + vor + ruck} y={822 - ruck} b={250} h={220} t={60} dreh={5 - ruck / 2} />
        <Laut x={960} y={510} ab={0.7} text="RUCK" groesse={40} dreh={8} />
        <R.Karton x={1400 + vor} y={830} b={130} h={100} t={36} />
        <R.Schwaden x={1420 + vor} y={690} mass={0.8} />
        <K.Band y={866} />
      </Halle>
    </Blick>
  );
};
const ZweiKartons = () => {
  const { film, t, m } = useSpiel();
  const hub = film ? Math.abs(Math.sin(t * 4.6)) : 0.3;
  return (
    <Blick quer={[1250, 700, 460]} hoch={[1060, 710, 560]}>
      <Halle>
        <Kram />
        <R.Karton
          x={1050 + 70 * m}
          y={830 - 80 * hub}
          b={250}
          h={220}
          t={60}
          dreh={film ? 10 * Math.sin(t * 4.6) : -8}
        />
        <Laut takt={0.68} x={1215} y={545} text="HÜPF" groesse={34} dreh={-10} />
        <R.Karton x={1470} y={830} b={150} h={112} t={40} />
        <R.Schwaden x={1500} y={675} mass={0.9} />
        <R.Schwaden x={1430} y={640} mass={0.5} />
        <K.Band y={866} />
      </Halle>
    </Blick>
  );
};
const KlappeZu = () => {
  const { zug } = useSpiel();
  return (
    <Blick quer={[960, 560, 800]} hoch={[960, 540, 1000]} beben={[0.7, 0.4, 10]}>
      <Halle>
        <R.Heck
          x={960}
          y={1000}
          mass={1.25}
          offen={zug(1, 0, 0.35, 0.7, 0.72)}
          darin={
            <g>
              <R.Karton x={-90} y={-130} b={220} h={190} t={44} />
              <R.Karton x={108} y={-130} b={124} h={104} t={30} />
              <R.Karton x={106} y={-238} b={86} h={60} t={22} />
            </g>
          }
        />
        <Laut x={830} y={392} text="WUMMS" ab={0.68} groesse={64} dreh={-7} />
      </Halle>
    </Blick>
  );
};

/* ---------- 6. Komische Schuhe ---------- */

const Schuhblick = () => (
  <Blick quer={[600, 740, 470]} hoch={[590, 720, 680]}>
    <Tor runde={4} stelle={0.4}>
      <Fan pose={tut(GESTE.frei, { ...NEUGIER, blick_y: 0.9 }, 0.2, 5)} />
      <Steht bild="meckert_halb_links" dreh={-6} />
      <Breit x={880} y={935} bild="gelangweilt_halb_links" />
    </Tor>
  </Blick>
);
const Schuhe = ({ leer }) => (
  <Blick quer={[960, 880, 360]} hoch={[960, 760, 820]}>
    <Tor runde={4} ohneTrecker konzert={false}>
      {leer ? (
        <Klein x={960} y={795} mass={1.15} bild="beleidigt_vorn" />
      ) : (
        <>
          <Teil x={960} y={968}>
            <path
              d="M-190 -700L-60 -700L-78 -90L-184 -90ZM60 -700L190 -700L184 -90L78 -90Z"
              fill="#34323E"
              {...strich}
            />
            <path
              d="M-96 -700L-60 -700L-78 -90L-112 -90ZM150 -700L190 -700L184 -90L156 -90Z"
              fill="#1D1B25"
            />
          </Teil>
          <R.Schuh x={866} y={985} mass={1.5} spiegeln />
          <R.Schuh x={1054} y={985} mass={1.5} />
        </>
      )}
    </Tor>
  </Blick>
);
const ZweiStueck = () => (
  <Blick quer={[770, 820, 320]} hoch={[770, 800, 480]}>
    <Tor runde={4} stelle={0.4}>
      <Steht bild="meckert_halb_rechts" />
      <Breit x={880} y={935} bild="ertappt_halb_links" />
    </Tor>
  </Blick>
);
const FuenfPaar = () => {
  const { film, t, m } = useSpiel();
  return (
    <Blick quer={[900, 800, 400]} hoch={[800, 780, 640]}>
      <Tor runde={4} ohneTrecker>
        <K.Ort>
          <R.Beine
            x={420 + 150 * m}
            y={925}
            mass={0.92}
            schritt={film ? Math.cos(t * 5.2) : 1}
            hosen={['#6B5B3E', '#47698F', '#7a1a5a', '#2f6f4a', '#8d9698']}
          />
        </K.Ort>
        <Klein x={690} y={985} bild="gelangweilt_halb_links" mass={0.34} />
        <Breit x={905} y={990} bild="gelangweilt_halb_links" mass={0.38} />
      </Tor>
    </Blick>
  );
};
const Fremder = () => {
  const { film, zug } = useSpiel();
  return (
    <Blick quer={[700, 780, 380]} hoch={film ? [zug(620, 850, 7, 7.7), 760, 640] : [620, 760, 640]}>
      <Tor runde={4} stelle={0.4}>
        <Fan pose={tut(GESTE.winken('rechts'), FREUDE, 0.6)} />
        <Steht bild="beleidigt_vorn" />
        <Breit x={880} y={935} bild="eingenickt_vorn" />
      </Tor>
    </Blick>
  );
};
const MaeherKommt = () => {
  const { film, t, zug } = useSpiel();
  const kommt = zug(0, 1, 0, 1.3);
  return (
    <Blick quer={[660, 760, 520]} hoch={[545, 740, 680]}>
      <Tor runde={4} ohneTrecker>
        <Steht
          bild="ertappt_halb_links"
          mass={zug(0.42, 0.28, 0.5, 1)}
          zittert={film && t > 0.8 ? 2 : 0}
        />
        <Breit x={900} y={935} bild="panik_halb_links" />
        <Element
          name="aufsitzmaeher-hinten"
          zeit="tag"
          x={440}
          y={1180 - 170 * kommt}
          mass={3.5 - 0.5 * kommt}
        />
        <Laut x={330} y={685} ab={0.5} text="BRRRUMM" groesse={44} farbe="#E42441" dreh={-7} />
      </Tor>
    </Blick>
  );
};
const Bibbert = () => {
  const { film, t } = useSpiel();
  const fliegt = film ? 16 * (t % 1.4) : 0;
  return (
    <Blick quer={[668, 800, 150]} hoch={[668, 800, 240]}>
      <Tor runde={4} stelle={0.4}>
        {!film && <Klein x={662} y={OBEN + 2} bild="ertappt_vorn" mass={0.3} quetsch={0.85} />}
        <Klein
          x={film ? 667 : 672}
          y={OBEN}
          bild="ertappt_vorn"
          mass={0.3}
          quetsch={0.85}
          zittert={4}
        />
        <R.Kiste x={KISTE[0]} y={KISTE[1]} mass={0.94} />
        <Teil x={736 + fliegt} y={770 - fliegt * 0.7}>
          {[
            [0, 0, 7],
            [22, -12, 5],
            [38, 4, 4],
          ].map(([x, y, r]) => (
            <path
              key={x}
              d={`M${x - r} ${y}q${r} ${-r * 1.5} ${2 * r} 0q-${r} ${r * 1.5} -${2 * r} 0`}
              fill="#b4b6ae"
              {...duenn}
              strokeWidth={2}
            />
          ))}
        </Teil>
      </Tor>
    </Blick>
  );
};
const MaeherGesicht = () => {
  const { film, t } = useSpiel();
  const heult = film ? Math.max(0, Math.sin(t * 2.6)) : 0;
  return (
    <Blick quer={[960, 760, 400]} hoch={[960, 750, 660]}>
      <Tor runde={4} ohneTrecker>
        <Element
          name="aufsitzmaeher-vorn"
          zeit="tag"
          x={960 + 5 * heult * Math.sin(t * 83)}
          y={960 + 3 * heult * Math.sin(t * 61)}
          mass={3.9 + 0.12 * heult}
        />
      </Tor>
    </Blick>
  );
};
const GuderOnkel = ({ satz = 1 }) => (
  <Blick
    quer={satz === 1 ? [440, 760, 460] : [490, 640, 200]}
    hoch={satz === 1 ? [400, 730, 760] : [500, 660, 420]}
  >
    <Tor runde={4} stelle={satz === 1 ? 0.4 : 0.1} ohneTrecker={satz === 2}>
      <Maeher
        x={satz === 1 ? 290 : 790}
        y={satz === 1 ? 975 : 980}
        mass={1.9}
        spiegeln={satz === 1}
      />
      <Fan
        x={520}
        blick={satz === 1 ? 'links' : 'vorn'}
        pose={
          satz === 1
            ? seite({ oberarm_nah: 60, unterarm_nah: 26, oberkoerper: -4 }, REDET)
            : tut(GESTE.hoch('rechts'), { ...REDET, blick_y: -0.9 }, 0, -7)
        }
      />
      {satz === 1 && <Klein x={KISTE[0]} y={OBEN} mass={0.3} bild="beleidigt_halb_links" />}
      {satz === 1 && <R.Kiste x={KISTE[0]} y={KISTE[1]} mass={0.94} />}
    </Tor>
  </Blick>
);
const GsaelzBrot = ({ ...ort }) => (
  <Teil {...ort}>
    <Butterbrot />
    <path
      d="M-38 -26Q-18 -40 4 -30Q26 -24 34 -4Q44 20 20 28Q4 24 -4 36Q-14 26 -28 26Q-46 6 -38 -26Z"
      fill="#E9B628"
      {...duenn}
    />
    <path
      d="M-26 -18Q-12 -28 2 -22"
      fill="none"
      stroke="#fbe9a6"
      strokeWidth={6}
      strokeLinecap="round"
    />
    <path
      d="M-10 6m-6 0a6 5 0 1 0 12 0a6 5 0 1 0 -12 0M16 8m-5 0a5 4 0 1 0 10 0a5 4 0 1 0 -10 0"
      fill="#b5851a"
    />
  </Teil>
);
const BrotAngebot = () => {
  const { zug } = useSpiel();
  const reicht = zug(-1, 0, 0.1, 0.9);
  return (
    <Blick quer={[670, 775, 400]} hoch={[620, 760, 700]}>
      <Tor runde={4} stelle={0.1}>
        <Fan
          arme={false}
          x={440}
          y={960}
          basis={460}
          blick="rechts"
          pose={seite(
            { oberarm_fern: 60 + 26 * reicht, unterarm_fern: 12, oberkoerper: -5 },
            FREUDE,
          )}
        />
        <Steht x={735} bild="ertappt_halb_links" />
        <Breit x={905} y={935} bild="mund_a" />
        <GsaelzBrot x={572 + 36 * reicht} y={722 - 36 * reicht} mass={0.62} dreh={-6} />
      </Tor>
    </Blick>
  );
};
const Meins = () => (
  <Blick quer={[735, 790, 190]} hoch={[735, 790, 300]}>
    <Tor runde={4} stelle={0.1}>
      <Breit x={905} y={935} bild="ertappt_halb_links" />
      <Steht x={735} bild="laut_a" mass={0.46} />
      <GsaelzBrot x={724} y={786} mass={0.4} dreh={-12} />
      <Kruemel x={680} y={800} />
      <Kruemel x={782} y={812} />
    </Tor>
  </Blick>
);
/** Der goldene Krümel im Fell; an: Er leuchtet */
const Goldkrume = ({ an, mass = 1, ...ort }) => {
  const { film, t } = useSpiel();
  const leuchtet = film ? 1 + 0.22 * Math.sin(t * 9) : 1;
  return (
    <Teil {...ort} mass={mass * (an ? leuchtet : 1)}>
      {an && (
        <g fill="#fff3c4" stroke={L} strokeWidth={1.6}>
          {[0, 60, 120, 180, 240, 300].map((w) => (
            <path key={w} transform={`rotate(${w})`} d="M-3.4 -16L0 -34L3.4 -16Z" />
          ))}
        </g>
      )}
      <path
        d="M-11 2Q-12 -9 -2 -11Q10 -12 12 -1Q10 11 0 11Q-9 10 -11 2Z"
        fill="#E9B628"
        {...duenn}
        strokeWidth={2.4}
      />
      <path d="M-5 -4L2 -7" stroke="#fbe9a6" strokeWidth={3} strokeLinecap="round" />
    </Teil>
  );
};
const Kruemelnah = () => {
  return (
    <Blick quer={[748, 775, 105]} hoch={[765, 775, 200]}>
      <Tor runde={4} stelle={0.1}>
        <Steht x={735} bild="selbstzufrieden_vorn" mass={0.46} />
        <Goldkrume x={722} y={752} mass={0.6} />
        <Laut x={782} y={742} ab={0.8} text="hicks" groesse={13} dreh={-8} />
      </Tor>
    </Blick>
  );
};

/* ---------- 7. Das Postauto ---------- */

const PostautoKommt = () => (
  <Blick quer={[960, 560, 1040]} hoch={[930, 560, 1040]}>
    <Tor runde={5} stelle={0.72} voll={false} funde={false}>
      <R.Postauto x={1420} y={965} mass={0.76} />
      <Fan x={330} y={905} pose={tut(GESTE.frei, NEUGIER, 0.8)} />
      <Klein x={530} y={900} bild="ertappt_halb_rechts" mass={0.36} />
      <Breit x={430} y={1010} bild="ratlos_halb_rechts" mass={0.44} />
      <Leute
        licht={TAG}
        basis={350}
        bezug={900}
        tiefe={0.4}
        blick="rechts"
        liste={[
          ...['crew-1', 'tollenfigur', 'buerger-1', 'baeuerin', 'crew-3', 'lehrer'].map((n, i) => [
            n,
            640 + i * 62,
            860 + (i % 2) * 26,
            'rennen',
          ]),
          ...[
            'oma',
            'kind-1',
            'wuschelfigur',
            'feuerwehrmann',
            'kind-2',
            'buerger-5',
            'blondfigur',
          ].map((n, i) => [n, 610 + i * 70, 950 + (i % 2) * 30, i % 3 ? 'rennen' : 'sprung']),
          ...['baecker', 'fotofigur', 'crew-5', 'buerger-3', 'wirtin'].map((n, i) => [
            n,
            660 + i * 92,
            1050 + (i % 2) * 14,
            'rennen',
          ]),
        ]}
      />
    </Tor>
  </Blick>
);
const ErschtFuenfe = () => (
  <Blick quer={[470, 690, 420]} hoch={[430, 690, 620]}>
    <Tor runde={5} stelle={0.72}>
      <Fan
        pose={tut(
          { ...GESTE.gruss('rechts'), hand_form_rechts: 'offen' },
          { ...FREUDE, auf: 0.2 },
          0.8,
          5,
        )}
      />
      <P n="crew-4" x={650} y={985} basis={440} blick="rechts" pose="rennen" />
      <P n="buerger-2" x={240} y={1000} basis={440} blick="rechts" pose="rennen" />
    </Tor>
  </Blick>
);
const Nichtalle = () => (
  <Blick quer={[900, 670, 320]} hoch={[880, 660, 560]}>
    <Tor runde={5} voll={false}>
      <R.Postauto x={1150} y={960} mass={1} />
      <P n="crew-3" x={690} y={930} blick="rechts" pose="rennen" />
      <P n="buerger-1" x={1130} y={940} blick="links" pose="rennen" />
      <Postbote
        licht={TAG}
        basis={430}
        x={900}
        y={930}
        pose={tut(
          { ...GESTE.zeigen('links'), oberarm_rechts: 30, unterarm_rechts: 80 },
          { ...STAUNEN, auf: 0.5 },
          0.5,
          -5,
        )}
      />
    </Tor>
  </Blick>
);
const Zerren = () => {
  const { film, t } = useSpiel();
  const zerrt = film ? 16 * Math.sin(t * 6.4) : 0;
  return (
    <Blick quer={[960, 660, 640]} hoch={[960, 640, 960]}>
      <Tor runde={5} voll={false} ohneTrecker>
        <R.Heck
          x={960}
          y={860}
          mass={0.92}
          darin={
            <g>
              <R.Karton x={-95} y={-130} b={190} h={160} t={40} />
              <R.Karton x={100} y={-130} b={150} h={210} t={40} />
            </g>
          }
        />
        <R.Karton x={948 + zerrt} y={870} b={230} h={180} t={56} dreh={film ? zerrt * 0.4 : -5} />
        <P
          n="feuerwehrmann"
          arme={false}
          x={800 + zerrt}
          y={925}
          basis={430}
          blick="rechts"
          pose={{
            oberkoerper: 10,
            oberarm_nah: 62,
            unterarm_nah: 6,
            oberarm_fern: 70,
            unterarm_fern: 8,
            oberschenkel_nah: 26,
            oberschenkel_fern: -22,
          }}
        />
        <P
          n="baecker"
          arme={false}
          x={1150 + zerrt}
          y={925}
          basis={430}
          blick="links"
          pose={{
            oberkoerper: 10,
            oberarm_nah: 62,
            unterarm_nah: 6,
            oberarm_fern: 70,
            unterarm_fern: 8,
            oberschenkel_nah: 26,
            oberschenkel_fern: -22,
          }}
        />
        <P n="lehrer" x={600} y={960} basis={430} blick="rechts" pose="rennen" />
        <P n="wirtin" x={1330} y={960} basis={430} blick="links" pose="rennen" />
        <P n="crew-5" x={480} y={990} basis={440} pose={tut(GESTE.jubel, FREUDE, 0.6)} />
        <P n="buerger-3" x={1460} y={985} basis={440} pose={tut(GESTE.jubel, FREUDE, -0.6)} />
      </Tor>
    </Blick>
  );
};
const Getragen = () => {
  const { m } = useSpiel();
  const vor = 120 * m;
  return (
    <Blick quer={[900, 640, 560]} hoch={[880, 640, 760]}>
      <Tor runde={5} stelle={0.4}>
        <Ort x={680 + vor} y={600 + 5 * Math.sin(m * 9)} dreh={80}>
          <Postbote
            licht={TAG}
            frei
            basis={400}
            x={0}
            y={0}
            pose={tut(GESTE.winken('links'), { ...STAUNEN, auf: 0.6 })}
          />
        </Ort>
        {['crew-1', 'festivalfigur', 'buerger-1', 'tollenfigur'].map((n, i) => (
          <P
            key={n}
            n={n}
            x={700 + i * 92}
            y={920 + (i % 2) * 14}
            blick="rechts"
            geht
            lauf={120}
            pose={seite(
              {
                oberarm_nah: 160,
                unterarm_nah: 8,
                oberarm_fern: 158,
                unterarm_fern: 6,
                oberschenkel_nah: 24,
                oberschenkel_fern: -20,
              },
              FREUDE,
            )}
          />
        ))}
        <R.Karton x={1180} y={925} b={130} h={100} t={34} />
      </Tor>
    </Blick>
  );
};
const KREIS = [
  'crew-2',
  'buerger-6',
  'foersterin',
  'blondfigur',
  'handwerkerin',
  'buerger-4',
  'direktorin',
  'altenpfleger',
];
const Kreiskette = () => {
  const { t } = useSpiel();
  const ort = (i) => {
    const w = (i / 8) * Math.PI * 2 - Math.PI / 2;
    return { x: 900 + Math.cos(w) * 330, y: 890 + Math.sin(w) * 95, vorn: Math.sin(w) };
  };
  // Die Leute stehen, die Kartons wandern: je Übergabe ein Platz weiter
  const platz = Math.floor(t / 0.6) + Math.min(1, ((t / 0.6) % 1) * 1.8);
  const kartons = [0, 2, 4, 6].map((i) => {
    const { x, y } = ort(i + platz);
    return { karton: i, x: x + 78 * Math.max(-1, Math.min(1, (900.1 - x) / 60)), y, tief: y + 1 };
  });
  return (
    <Blick quer={[900, 650, 700]} hoch={[900, 620, 920]}>
      <Tor runde={5} stelle={0.4}>
        {[...KREIS.map((n, i) => ({ n, ...ort(i), tief: ort(i).y })), ...kartons]
          .sort((a, b) => a.tief - b.tief)
          .map(({ n, karton, x, y, vorn }) =>
            n ? (
              <P
                key={n}
                n={n}
                x={x}
                y={y}
                basis={330 + 60 * (vorn + 1) * 0.6}
                blick={vorn > 0.9 ? 'hinten' : x > 1000 ? 'links' : x < 800 ? 'rechts' : 'vorn'}
                pose={
                  x > 1000 || x < 800
                    ? seite(
                        { oberarm_nah: 66, unterarm_nah: 30, oberarm_fern: 72, unterarm_fern: 26 },
                        REDET,
                      )
                    : tut(
                        {
                          oberarm_links: 40,
                          unterarm_links: 20,
                          oberarm_rechts: 40,
                          unterarm_rechts: 20,
                        },
                        FREUDE,
                      )
                }
              />
            ) : (
              <R.Karton
                key={`k${karton}`}
                x={x}
                y={y - 165}
                b={96}
                h={74}
                t={26}
                dreh={karton * 3 - 8}
                aufdruck={false}
              />
            ),
          )}
      </Tor>
    </Blick>
  );
};
const Unboxing = () => (
  <Blick quer={[900, 760, 330]} hoch={[930, 750, 540]}>
    <Tor runde={5} voll={false} ohneTrecker>
      <R.Postauto x={1360} y={940} mass={0.9} />
      <R.Karton x={1040} y={905} b={210} h={170} t={52} />
      <P
        n="kind-2"
        x={860}
        y={925}
        basis={520}
        pose={tut(GESTE.daumen, { ...FREUDE, lid: 0.25 }, 0.4, 5)}
      />
      <P n="feuerwehrmann" x={620} y={930} blick="rechts" pose="rennen" />
    </Tor>
  </Blick>
);
const Atmet = () => {
  const { film, t, zug } = useSpiel();
  const atem = film ? 9 * Math.sin(t * 3.4) : 0;
  return (
    <Blick
      quer={[940, 720, 420]}
      hoch={film ? [zug(960, 1110, 2.3, 2.8), 680, 860] : [985, 680, 860]}
    >
      <Tor runde={5} voll={false} ohneTrecker>
        <R.Postauto x={1500} y={940} mass={0.9} />
        <R.Karton x={960} y={925} b={300 + atem} h={250 + atem} t={76} />
        <P
          n="baeuerin"
          x={770}
          y={930}
          blick="rechts"
          pose={seite({ oberkoerper: -18, kopf: -4, oberarm_fern: 70, unterarm_fern: 8 }, STAUNEN)}
        />
        <P
          n="bassistin"
          x={1230}
          y={935}
          pose={tut(GESTE.huefte('rechts'), { ...MUEDE, lid: 0.4 }, -0.7, -5)}
        />
        <Laut x={852} y={655} ab={0.35} takt={1.85} text="HNNF" groesse={34} dreh={-6} />
      </Tor>
    </Blick>
  );
};
const Hieven = () => {
  const { zug, film, t } = useSpiel();
  const hoch = zug(150, 0, 0.1, 1);
  const fall = (i) => (film ? Math.max(0, t - 0.9 - i * 0.12) : 0);
  return (
    <Blick quer={[960, 600, 960]} hoch={[1250, 600, 1040]}>
      <Leer>
        <R.Karton x={900} y={800 + hoch} b={330} h={270} t={80} dreh={-6} />
        <B
          n="crew-1"
          x={690}
          blick="rechts"
          pose={{
            oberkoerper: -12,
            oberarm_nah: 80,
            unterarm_nah: 4,
            oberarm_fern: 84,
            unterarm_fern: 4,
            oberschenkel_nah: 30,
            oberschenkel_fern: -24,
          }}
        />
        <B
          n="gitarrist"
          x={1180}
          blick="links"
          pose={{
            oberkoerper: 8,
            oberarm_nah: 78,
            unterarm_nah: 6,
            oberarm_fern: 82,
            unterarm_fern: 4,
          }}
        />
        {[
          ['lehrer', 1440, 690, 28],
          ['tollenfigur', 1570, 740, 74],
          ['baecker', 1660, 850, 122],
        ].map(([n, x, y, dreh], i) => (
          <Ort
            key={n}
            x={film ? x - 120 + 170 * Math.min(1, t) + 60 * fall(i) : x}
            y={film ? y - 60 * Math.sin(Math.min(1, t) * 3.1) + 420 * fall(i) ** 2 : y}
            dreh={dreh * (film ? Math.min(1.4, 0.3 + t) : 1)}
          >
            <F
              licht={BT}
              frei
              n={n}
              x={0}
              y={150}
              basis={360}
              pose={tut(GESTE.jubel, { ...STAUNEN, auf: 0.7 })}
            />
          </Ort>
        ))}
        <Publikum reihen={[0, 1, 2, 3]} />
      </Leer>
    </Blick>
  );
};
const VorsichtGlas = () => {
  const { film, zug } = useSpiel();
  const rollt = zug(1, 0, 0, 0.35);
  return (
    <Blick
      quer={[680, 830, 340]}
      hoch={film ? [zug(640, 770, 2.9, 3.4), 810, 640] : [700, 810, 640]}
    >
      <Tor runde={6} stelle={0.72}>
        <R.Karton
          x={720 + 260 * rollt}
          y={935 - 30 * Math.sin(rollt * 3.1)}
          b={190}
          h={150}
          t={48}
          dreh={-3 + 50 * rollt}
        />
        <Breit x={500} y={950} bild="ratlos_halb_rechts" />
        <Klein x={890} y={930} bild="selbstzufrieden_halb_links" />
      </Tor>
    </Blick>
  );
};
const Kartonritt = () => {
  const { film, t, m } = useSpiel();
  const vor = 95 * m;
  const hub = film ? 16 * Math.abs(Math.sin(t * 7)) : 0;
  return (
    <Blick quer={[720, 750, 500]} hoch={[760, 730, 760]}>
      <Tor runde={6} stelle={0.72}>
        <R.Karton
          x={700 + vor}
          y={925 - hub}
          b={210}
          h={150}
          t={50}
          dreh={film ? 5 * Math.sin(t * 7) : 4}
        />
        <Breit x={722 + vor} y={772 - 1.3 * hub} bild="selbstzufrieden_halb_links" quetsch={0.86} />
        <Klein x={925} y={940} bild="ertappt_halb_links" />
        <Laut x={480} y={900} ab={0.2} takt={0.9} text="TRAB TRAB" groesse={24} dreh={-4} />
      </Tor>
    </Blick>
  );
};
const Paeckchen = () => {
  const { ab, zug } = useSpiel();
  const auf = ab(0.55);
  const raus = zug(1, 0, 0.55, 0.95);
  return (
    <Blick quer={[850, 840, 380]} hoch={[780, 830, 620]}>
      <Tor runde={6} stelle={0.72}>
        <R.Karton x={1070} y={930} b={170} h={110} t={44} offen={auf} aufdruck={false} />
        {auf && (
          <>
            <R.Schuh
              x={818 + 240 * raus}
              y={968 - 90 * Math.sin(raus * 3.1) - 60 * raus}
              mass={0.7}
              spiegeln
            />
            <R.Schuh
              x={906 + 160 * raus}
              y={962 - 60 * Math.sin(raus * 3.1) - 60 * raus}
              mass={0.7}
            />
          </>
        )}
        <Breit x={600} y={940} bild="ertappt_halb_rechts" mass={0.46} />
      </Tor>
    </Blick>
  );
};

/* ---------- 8. Die Eröffnung ---------- */

const GROSS = { x: 960, y: 806, b: 360, h: 250, t: 84 };
const RANG = ['buergermeister', 'sparkassenleitung', 'direktorin'];
const Eroeffnung = () => (
  <Blick quer={[960, 570, 1000]} hoch={[960, 560, 1060]}>
    <Leer>
      <R.Karton {...GROSS} />
      <B n="gitarrist" x={610} blick="rechts" />
      <B n="bassistin" x={1290} blick="links" />
      <B n="schlagzeuger" x={1410} blick="links" />
      <B n="saengerin" x={500} blick="rechts" />
      <Publikum reihen={[0, 1, 2, 3, 4]} ruhig ohne={RANG} />
    </Leer>
  </Blick>
);
/** Blick von der Bühne ins Publikum: dahinter Wiese und Dorf */
const VonOben = ({ children, ...mehr }) => (
  <Blick {...mehr}>
    <Ort y={340}>
      <Wiesenblick />
    </Ort>
    {children}
  </Blick>
);
const Quetscht = () => (
  <VonOben quer={[960, 860, 440]} hoch={[960, 870, 680]}>
    <Publikum
      reihen={[0, 1, 2]}
      ruhig
      ansicht="vorn"
      gesicht={{ ...STAUNEN, auf: 0 }}
      ohne={RANG}
    />
    <B
      n="direktorin"
      x={1110}
      y={1190}
      basis={440}
      pose={tut(GESTE.huefte('links'), MUEDE, -0.4, 4)}
    />
    <B
      n="sparkassenleitung"
      x={815}
      y={1190}
      basis={450}
      pose={tut({ ...GESTE.hoch('rechts'), hand_form_rechts: 'zeigen' }, { ...REDET, zorn: 0.3 })}
    />
    <B
      n="buergermeister"
      x={960}
      y={1210}
      basis={520}
      pose={tut({ ...GESTE.hoch('links') }, { ...REDET, auf: 0.8, zorn: 0.2 })}
    />
    <Publikum reihen={[4]} ruhig ansicht="vorn" gesicht={EKEL} luecke={[720, 1200]} ohne={RANG} />
  </VonOben>
);
const Erlaubnis = () => (
  <Blick quer={[1130, 625, 390]} hoch={[1200, 640, 640]}>
    <Leer>
      <R.Karton {...GROSS} x={840} />
      <B
        n="sparkassenleitung"
        x={1130}
        y={818}
        blick="rechts"
        pose={seite({ oberarm_fern: 66, unterarm_fern: 40, hand_form_fern: 'zeigen' }, REDET)}
      />
      <B
        n="gitarrist"
        x={1300}
        y={816}
        blick="links"
        pose={seite({ kopf: 4 }, { ...MIES, auf: 0.3 })}
      />
      <B n="direktorin" x={600} y={816} blick="rechts" pose={seite({}, MUEDE)} />
    </Leer>
  </Blick>
);
const Messer = () => {
  const { zug, film, t } = useSpiel();
  const saegt = film ? 5 * Math.sin(t * 11) : 0;
  const tropfen = zug(0, 1, 0.6, 1.3, 0);
  return (
    <Blick quer={[930, 590, 190]} hoch={[930, 600, 290]}>
      <Leer>
        <B
          n="buergermeister"
          arme={false}
          x={870}
          y={800}
          basis={400}
          blick="rechts"
          pose={seite(
            { kopf: -8, oberarm_fern: 66, unterarm_fern: 46, hand: 'faust' },
            { ...NEUGIER, blick_y: 0.5 },
          )}
        />
        <R.Karton {...GROSS} x={1120} schnitt={zug(1, 9, 0.1, 1.4)} />
        <R.Messerchen x={946 + saegt} y={612 + saegt * 0.4} mass={0.42} dreh={112} />
        <Teil x={899 - 3 * tropfen} y={572 + 46 * tropfen}>
          <path d="M0 0Q8 14 0 18Q-8 14 0 0Z" fill="#a9cdd0" {...duenn} strokeWidth={2} />
        </Teil>
      </Leer>
    </Blick>
  );
};
const Weile = () => (
  <Blick quer={[960, 640, 350]} hoch={[900, 650, 640]}>
    <Leer>
      <B n="schlagzeuger" x={1210} y={816} blick="links" pose={seite({ kopf: 6 }, MUEDE)} />
      <R.Karton {...GROSS} x={1060} schnitt={12} />
      <B
        n="buergermeister"
        x={810}
        y={820}
        basis={390}
        pose={tut(
          {
            ...GESTE.hand_am_mund,
            oberarm_rechts: 46,
            unterarm_rechts: 176,
            hand_form_rechts: 'faust',
          },
          { ...REDET, lid: 0.5, auf: 0.3 },
          0.3,
          5,
        )}
      />
    </Leer>
  </Blick>
);
const Mucke = () => (
  <VonOben quer={[930, 880, 420]} hoch={[930, 860, 600]}>
    <Publikum
      ansicht="vorn"
      reihen={[0, 1, 2, 3, 4]}
      gesicht={{ ...MIES, auf: 0.7, zaehne: 0.6 }}
      ohne={RANG}
    />
  </VonOben>
);
const Halblang = () => {
  const { film, t } = useSpiel();
  return (
    <Blick quer={[1040, 545, 130]} hoch={[1040, 560, 200]}>
      <Leer>
        <B n="schlagzeuger" x={1270} y={816} blick="links" />
        <R.Karton {...GROSS} x={1060} schnitt={15} />
        <R.Messerchen
          x={1056}
          y={596 - (film ? 5 + 3 * Math.sin(t * 4) : 0)}
          mass={0.45}
          dreh={16}
        />
      </Leer>
    </Blick>
  );
};
const Ochsenkarton = ({ quer = [960, 600, 640], hoch = [960, 590, 820], nah }) => {
  const { ab, zug } = useSpiel();
  // In der Halbtotalen klappt der Karton erst auf, dann tauchen die Ochsen auf
  const auf = nah || ab(1);
  const taucht = nah ? 0 : zug(150, 0, 1.1, 1.7);
  return (
    <Blick quer={quer} hoch={hoch}>
      <Leer>
        {!nah && (
          <B
            n="buergermeister"
            x={590}
            y={816}
            blick="rechts"
            pose={seite(
              {
                oberkoerper: 8,
                oberarm_nah: 60,
                unterarm_nah: 60,
                oberarm_fern: 70,
                unterarm_fern: 60,
              },
              STAUNEN,
            )}
          />
        )}
        {!nah && (
          <B
            n="direktorin"
            x={1330}
            y={816}
            blick="links"
            pose={seite({ oberkoerper: 6 }, STAUNEN)}
          />
        )}
        <R.Karton
          {...GROSS}
          b={430}
          offen={auf}
          darin={
            <g transform={`translate(0 ${taucht})`}>
              <R.Ochse fell="hell" maul="kaut" schielt={-1} x={108} y={-178} mass={0.92} />
              <R.Ochse maul="zu" x={-92} y={-172} mass={0.98} />
            </g>
          }
        />
        {!nah && <Publikum reihen={[0, 1, 2]} ruhig />}
      </Leer>
    </Blick>
  );
};
const Endlich = () => (
  <Blick quer={[1010, 610, 260]} hoch={[1045, 640, 560]}>
    <Leer>
      <B n="gitarrist" x={820} y={810} pose={tut(GESTE.frei, { ...STAUNEN, auf: 0.1 }, 0.6)} />
      <B
        n="saengerin"
        x={960}
        y={818}
        basis={380}
        pose={tut(GESTE.huefte('rechts'), { ...REDET, auf: 0.3, lid: 0.15 }, 0.7, 3)}
      />
      <B
        n="bassistin"
        x={1130}
        y={818}
        basis={380}
        pose={tut(GESTE.frei, { ...MUEDE, winkel: 0.4 }, -0.7, -4)}
      />
    </Leer>
  </Blick>
);
const Stereo = () => {
  // Hochkant passt nur ein Ochse ins Bild: Die Kamera schwenkt vom linken zum rechten
  const { film } = useSpiel();
  return (
    <Blick
      quer={[960, 560, 1000]}
      hoch={[film ? 1450 : 960, 560, 1060]}
      von={{ hoch: [470, 560, 1060] }}
    >
      <Buehne>
        <R.Ochse maul="auf" x={452} y={835} mass={0.95} />
        <R.Ochse
          fell="hell"
          maul="auf"
          schlag={0.5}
          x={1470}
          y={835}
          mass={0.95}
          spiegeln
          schielt={-1}
        />
        <Laut x={380} y={590} ab={0} takt={1} text="MUUH" groesse={56} dreh={-8} />
        <Laut x={1400} y={600} ab={0.5} takt={1} text="MUH" groesse={46} dreh={8} />
        <Publikum reihen={[0, 1, 2, 3, 4]} />
      </Buehne>
    </Blick>
  );
};
const Wind = () => {
  const { film, t } = useSpiel();
  return (
    <VonOben quer={[950, 850, 400]} hoch={[950, 850, 600]}>
      <Menge
        licht={BT}
        reihen={[0, 1, 2]}
        ansicht="vorn"
        gesicht={{ ...FREUDE, lid: 0.8, auf: 0.8 }}
      />
      {[
        ['blondfigur', 640, 1110, -13],
        ['fotofigur', 800, 1120, -17],
        ['tuerkisfigur', 960, 1115, -14],
        ['lederfigur', 1110, 1120, -18],
        ['tollenfigur', 1260, 1112, -12],
      ].map(([n, x, y, kopf]) => (
        <F
          key={n}
          licht={BT}
          n={n}
          x={x}
          y={y}
          basis={470}
          pose={tut(
            { ...GESTE.jubel, oberkoerper: -7 },
            { ...FREUDE, lid: 0.75, auf: 0.9 },
            0,
            kopf,
          )}
        />
      ))}
      <Teil x={film ? 1100 - 1100 * ((t / 0.9) % 1) : 560} y={700}>
        {[0, 74, 150, 214].map((y, i) => (
          <path
            key={y}
            d={`M${i * 60} ${y}Q${230 + i * 40} ${y - 26} ${420 + i * 50} ${y - 6}Q${230 + i * 40} ${y - 14} ${i * 60} ${y}Z`}
            fill="#d8d2be"
          />
        ))}
      </Teil>
    </VonOben>
  );
};
const Gefressen = () => (
  <Blick quer={[640, 660, 380]} hoch={[680, 660, 860]}>
    <Leer>
      <R.Ochse maul="kaut" x={455} y={835} mass={1} />
      <B
        n="bassistin"
        x={690}
        y={820}
        basis={370}
        blick="links"
        pose={seite({ kopf: -6 }, REDET)}
      />
      <B
        n="schlagzeuger"
        x={860}
        y={818}
        basis={370}
        blick="links"
        pose={seite({ oberarm_fern: 60, unterarm_fern: 20, hand_form_fern: 'zeigen' }, NEUGIER)}
      />
      <Publikum reihen={[3]} />
    </Leer>
  </Blick>
);
const Faellt = () => {
  const { zug, film, t } = useSpiel();
  return (
    <Blick quer={[620, 745, 290]} hoch={[688, 740, 440]} beben={[0.62, 0.6, 12]}>
      <Leer>
        <R.Ochse maul="kaut" x={455} y={835} mass={1} />
        <R.Fladen
          x={668 - (film && t < 0.6 ? 62 * (1 - t / 0.6) : 0)}
          y={film ? Math.min(822, 712 + 306 * t * t) : 822}
          mass={zug(0.3, 0.6, 0, 0.5)}
        />
        <Laut x={662} y={738} ab={0.62} text="WUMM" groesse={34} dreh={-8} />
      </Leer>
    </Blick>
  );
};
const Subwoofer = () => (
  <Blick quer={[905, 590, 230]} hoch={[880, 600, 360]}>
    <Leer>
      <B
        n="bassistin"
        x={820}
        y={820}
        basis={370}
        blick="links"
        pose={seite({ kopf: 5 }, STAUNEN)}
      />
      <B
        n="schlagzeuger"
        x={930}
        y={818}
        basis={370}
        blick="links"
        pose={seite({ kopf: 4 }, REDET)}
      />
    </Leer>
  </Blick>
);
const KeineMayo = () => (
  <Blick quer={[880, 700, 320]} hoch={[880, 710, 480]}>
    <Wiesenblick>
      <K.Acker runde={7} stelle={0.4} />
      <BuehneHinten x={1330} y={810} mass={1.05} />
      <P
        n="wuschelfigur"
        arme={false}
        x={860}
        y={940}
        pose={tut(
          { oberarm_links: 26, unterarm_links: -88, oberarm_rechts: 30, unterarm_rechts: -92 },
          { ...BETRETEN, winkel: -0.9, auf: 0.2 },
          0.2,
          7,
        )}
      />
      <R.Doener x={868} y={800} mass={0.6} />
      <R.Karton x={1040} y={945} b={130} h={86} t={34} offen />
    </Wiesenblick>
  </Blick>
);

/* ---------- 9. Sonne und Mond ---------- */

const Sieben = () => (
  <Blick quer={[330, 610, 360]} hoch={[290, 620, 640]}>
    <Tor
      runde={7}
      ohneTrecker
      feld={
        <>
          <Element name="traktor" zeit="tag" x={420} y={712} mass={0.95} />{' '}
          <P
            n="bauer"
            x={215}
            y={722}
            basis={330}
            pose={tut(
              { ...GESTE.hoch('rechts'), hand_form_rechts: 'zeigen' },
              { ...REDET, auf: 0.3 },
              0.4,
            )}
          />
        </>
      }
    />
  </Blick>
);
const KussGross = () => {
  const { zug, dauer } = useSpiel();
  return (
    <Blick quer={[950, 540, 760]} hoch={[930, 540, 1000]}>
      <Finster anteil={zug(0, 0.4, 0.4, dauer - 0.5)}>
        <Umgebung name="landschaften/steiningen_tag" />
        <Flaeche>
          <path d="M-20 -20H1940V1100H-20Z" fill="#16302a" />
          {Array.from({ length: 60 }, (_, i) => {
            const [x, y] = [(i * 397) % 1920, (i * 211) % 1080];
            return (
              <path
                key={i}
                d={`M${x} ${y}q60 -10 ${90 + (i % 5) * 24} -4`}
                fill="none"
                stroke="#0b1d18"
                strokeWidth={5}
                strokeLinecap="round"
              />
            );
          })}
        </Flaeche>
        <Kuss nah={zug(-0.6, 1, 0, dauer - 0.7)} x={1000} y={540} mass={2.1} />
      </Finster>
    </Blick>
  );
};
const Finsternis = () => {
  const { zug } = useSpiel();
  return (
    <Blick quer={[960, 540, 1080]} hoch={[1300, 540, 1080]}>
      <Finster anteil={zug(0.35, 0.72, 0, 1)}>
        <Tor runde={7} stelle={0.9} uhu funde>
          <Kuss x={1500} y={128} mass={0.95} />
          <Fan pose={tut(GESTE.frei, { ...FREUDE, blick_y: -0.9 }, 0.8, 6)} />
          <Maeher x={270} y={985} mass={1.5} spiegeln />
          <Steht bild="ratlos_halb_rechts" />
          <Breit x={890} y={935} bild="ratlos_halb_rechts" />
        </Tor>
      </Finster>
    </Blick>
  );
};
const Uhu = () => {
  return (
    <Blick quer={[600, 620, 190]} hoch={[560, 620, 360]} beben={[0.2, 1.5, 1.6]}>
      <Finster anteil={0.55}>
        <Tor runde={7} stelle={0.1} uhu>
          <Laut ab={0.2} takt={0.8} x={650} y={590} text="RRRING" groesse={24} dreh={-10} />
          <Laut ab={0.4} takt={0.8} x={478} y={640} text="RRRING" groesse={18} dreh={12} />
        </Tor>
      </Finster>
    </Blick>
  );
};
const Sodele = () => (
  <Blick quer={[460, 660, 290]} hoch={[410, 670, 520]}>
    <Finster anteil={0.45}>
      <Tor runde={7} stelle={0.9} uhu>
        <Fan
          pose={tut(
            { ...GESTE.gruss('rechts'), hand_form_rechts: 'faust' },
            { ...FREUDE, lid: 0.2, auf: 0.25 },
            0.5,
            5,
          )}
          haelt={{ hand: 'hand_rechts', inhalt: <R.Ticket glanz y={-34} mass={0.85} /> }}
        />
      </Tor>
    </Finster>
  </Blick>
);
/** Ab hier steht vom vorderen Klo nur noch der Umriss */
const DANACH = { umriss: true };
const Heraus = () => {
  const { film, t, zug } = useSpiel();
  const kommt = zug(0, 1, 0.5, 1.7);
  return (
    <Blick quer={[960, 610, 800]} hoch={[950, 610, 800]}>
      <Finster anteil={zug(0.6, 0, 0, 0.8)}>
        <Wiesenblick>
          <R.Umriss
            x={960}
            y={960}
            mass={1.35}
            darin={
              <P
                n="baerenfigur"
                x={964}
                y={film ? 944 + 60 * kommt : 966}
                basis={film ? 430 + 60 * kommt : 470}
                geht={film && t < 1.7}
                pose={tut(GESTE.frei, { ...SELIG, lid: 0.7 }, 0, 4)}
              />
            }
          />
        </Wiesenblick>
      </Finster>
    </Blick>
  );
};
const WarWas = () => (
  <Blick quer={[985, 640, 430]} hoch={[990, 640, 780]}>
    <Wiesenblick>
      <R.Umriss x={1100} y={890} mass={0.95} />
      <Baer
        x={900}
        y={985}
        basis={470}
        pose={tut(GESTE.huefte('rechts'), { ...SELIG, lid: 0.2, auf: 0.2 }, -0.6, 4)}
      />
    </Wiesenblick>
  </Blick>
);
const Passt = () => (
  <Blick quer={[760, 660, 360]} hoch={[760, 670, 540]}>
    <Tor runde={7} klo={DANACH} stelle={0.9}>
      <Fan
        arme={false}
        x={650}
        y={900}
        blick="rechts"
        pose={seite({ oberarm_fern: 62, unterarm_fern: 34 }, FREUDE)}
      />
      <Baer
        arme={false}
        x={880}
        y={895}
        blick="links"
        pose={seite({ kopf: -5, oberarm_fern: 62, unterarm_fern: 32 }, REDET)}
      />
      <R.Ticket x={763} y={672} glanz mass={0.46} dreh={-6} />
    </Tor>
  </Blick>
);
const Opa = () => {
  const { film, t } = useSpiel();
  // Er läuft herbei und bleibt dann stehen
  const fehlt = film ? Math.min(0, (t - 0.8) * 230) : 0;
  return (
    <Blick quer={[560, 700, 480]} hoch={[600, 690, 800]}>
      <Tor runde={7} klo={DANACH} stelle={0.9}>
        <Enkel
          arme={false}
          licht={TAG}
          basis={400}
          x={440 + fehlt}
          geht={fehlt < 0}
          y={925}
          blick="rechts"
          pose={seite(
            {
              oberschenkel_nah: 24,
              oberschenkel_fern: -22,
              unterschenkel_fern: 18,
              oberarm_nah: 60,
              unterarm_nah: 28,
              oberarm_fern: 64,
              unterarm_fern: 26,
            },
            REDET,
          )}
          traegt={undefined}
        />
        <R.Goldfische x={528 + fehlt} y={706} mass={0.62} />
        <Fan
          x={740}
          y={905}
          blick="links"
          pose={seite(
            { oberarm_nah: 50, unterarm_nah: 20, oberarm_fern: 84, unterarm_fern: 14 },
            FREUDE,
          )}
        />
      </Tor>
    </Blick>
  );
};
const Bua = () => (
  <Blick quer={[620, 640, 260]} hoch={[625, 670, 500]}>
    <Tor runde={7} klo={DANACH} stelle={0.9}>
      <Enkel
        licht={TAG}
        basis={400}
        x={545}
        y={925}
        pose={tut(GESTE.frei, { ...SELIG, lid: 0.3 }, 0.6, 7)}
      />
      <R.Goldfische x={548} y={800} mass={0.6} />
      <Fan x={712} y={905} pose={tut(GESTE.frei, { ...REDET, strahlen: 1 }, -0.8, -5)} />
    </Tor>
  </Blick>
);
const Hinein = () => {
  const { zug, dauer } = useSpiel();
  const weg = zug(0, 1, 0, dauer, 0);
  const klein = 1 - 0.16 * weg;
  return (
    <Blick quer={[900, 640, 700]} hoch={[910, 600, 940]}>
      <Tor runde={7} klo={DANACH} stelle={0.9} uhu>
        <P
          n="baerenfigur"
          x={1040 - 40 * weg}
          y={850 - 44 * weg}
          basis={400 * klein}
          geht
          blick="hinten"
          pose={GESTE.winken('rechts')}
        />
        <P
          n="punkfan"
          x={940}
          y={870 - 50 * weg}
          basis={400 * klein}
          geht
          blick="hinten"
          pose={GESTE.jubel}
        />
        <Enkel
          licht={TAG}
          basis={400 * klein}
          geht
          x={845 + 40 * weg}
          y={885 - 54 * weg}
          blick="hinten"
          traegt={undefined}
        />
        <Element
          name="aufsitzmaeher-hinten"
          zeit="tag"
          x={960}
          y={990 - 90 * weg}
          mass={1.6 * klein}
        />
        <Breit x={440} y={940} bild="ratlos_halb_rechts" />
        <Klein x={680} y={935} bild="beleidigt_halb_rechts" />
      </Tor>
    </Blick>
  );
};

/* ---------- 10. Lost in Translation ---------- */

const Jetzetle = () => (
  <Blick quer={[690, 850, 200]} hoch={[690, 850, 310]}>
    <Tor runde={7} klo={DANACH} stelle={0.9}>
      <Klein x={690} y={920} bild="laut_a" mass={0.52} />
      <Goldkrume an x={680} y={824} mass={0.6} />
    </Tor>
  </Blick>
);
const WieDer = () => (
  <Blick quer={[690, 862, 130]} hoch={[690, 862, 200]}>
    <Tor runde={7} klo={DANACH} stelle={0.9}>
      <Klein x={690} y={920} bild="ertappt_vorn" mass={0.52} />
      <Goldkrume an x={680} y={824} mass={0.6} />
    </Tor>
  </Blick>
);
/** De breide Muff als Türsteher: Kiste durchgesackt, die Schuhe ordentlich davor */
const Neuer = ({ bild = 'selbstzufrieden_vorn', bricht = 0 }) => {
  const { bis, zug } = useSpiel();
  return (
    <>
      <R.Kiste kaputt={!bis(bricht)} x={860} y={912} mass={1.1} />
      <Breit
        x={860}
        y={zug(808, 890, bricht, bricht + 0.16)}
        bild={bild}
        mass={0.56}
        quetsch={bricht ? zug(0.82, 1, bricht + 0.1, bricht + 0.4) : 1}
      />
      <R.Schuh x={1052} y={936} mass={0.44} />
      <R.Schuh x={1120} y={940} mass={0.44} />
    </>
  );
};
const NeuerTuersteher = () => (
  <Blick quer={[900, 830, 360]} hoch={[880, 800, 760]} beben={[0.62, 0.4, 7]}>
    <Tor runde={7} klo={DANACH} stelle={0.9}>
      <Neuer bild="ratlos_halb_links" bricht={0.6} />
      <Laut ab={0.6} x={700} y={988} text="KNACKS" groesse={28} dreh={-8} />
    </Tor>
  </Blick>
);
const Quarktasch = () => (
  <Blick quer={[820, 825, 360]} hoch={[720, 810, 640]}>
    <Tor runde={7} klo={DANACH} stelle={0.9}>
      <Klein x={600} y={935} bild="meckert_halb_rechts" mass={0.46} />
      <Goldkrume an x={592} y={850} mass={0.5} />
      <Neuer bild="gelangweilt_halb_links" />
    </Tor>
  </Blick>
);
const KeineSchuhe = () => (
  <Blick quer={[690, 905, 110]} hoch={[690, 925, 130]}>
    <Tor runde={7} klo={DANACH} ohneTrecker>
      <Klein x={690} y={920} bild="gelangweilt_vorn" mass={0.62} />
    </Tor>
  </Blick>
);
const GanzKomisch = () => (
  <Blick quer={[850, 820, 190]} hoch={[850, 830, 320]}>
    <Tor runde={7} klo={DANACH} stelle={0.9}>
      <Neuer bild="stimmt_zu_vorn" />
    </Tor>
  </Blick>
);
const KeinBier = () => {
  const { zug, ab } = useSpiel();
  const auf = ab(0.6);
  return (
    <Blick quer={[640, 800, 370]} hoch={[640, 790, 680]}>
      <Tor runde={7} klo={DANACH} stelle={0.9}>
        <R.Karton
          x={640}
          y={945}
          b={210}
          h={120}
          t={52}
          offen={auf}
          darin={<R.Honigkuchenpferd ohneSchatten x={6} y={-26} mass={zug(0.4, 0.82, 0.6, 1)} />}
        />
        <Klein x={455} y={945} bild="ratlos_halb_rechts" mass={0.46} />
        <Breit x={865} y={945} bild="ratlos_halb_links" mass={0.5} />
      </Tor>
    </Blick>
  );
};
const Grinst = () => (
  <Blick quer={[740, 740, 150]} hoch={[740, 740, 220]}>
    <Tor runde={7} klo={DANACH} stelle={0.9}>
      <R.Honigkuchenpferd ohneSchatten x={640} y={940} mass={0.95} />
    </Tor>
  </Blick>
);
const HabtIhr = () => (
  <Blick quer={[760, 720, 500]} hoch={[740, 690, 800]}>
    <Tor runde={7} klo={DANACH} stelle={0.9}>
      <Baer
        x={840}
        y={870}
        pose={tut(
          {
            oberarm_links: 40,
            unterarm_links: -60,
            oberarm_rechts: 40,
            unterarm_rechts: -60,
            oberkoerper: -6,
          },
          { ...FREUDE, auf: 0.3, blick_y: 0.9 },
          -0.3,
          -8,
        )}
      />
      <Klein x={690} y={945} bild="ertappt_halb_rechts" mass={0.46} />
      <Breit x={930} y={960} bild="ertappt_halb_links" mass={0.52} />
      <R.Honigkuchenpferd x={500} y={935} mass={0.62} />
    </Tor>
  </Blick>
);
const Erscht = () => (
  <Blick quer={[690, 868, 150]} hoch={[690, 868, 240]}>
    <Tor runde={7} klo={DANACH} stelle={0.9}>
      <Klein x={690} y={930} bild="und_ich_vorn" mass={0.52} />
      <Goldkrume an x={680} y={834} mass={0.6} />
    </Tor>
  </Blick>
);
const Schluessel = () => (
  <Blick quer={[330, 590, 250]} hoch={[245, 640, 440]}>
    <Tor
      runde={7}
      klo={DANACH}
      ohneTrecker
      feld={
        <>
          <Element name="traktor" zeit="tag" x={420} y={712} mass={0.95} ruhig={['rauch']} />
          <P
            n="bauer"
            x={240}
            y={722}
            basis={330}
            pose={tut(
              { ...GESTE.gruss('rechts'), hand_form_rechts: 'faust' },
              { ...MUEDE, winkel: 0.3 },
              0.5,
            )}
            haelt={{
              hand: 'hand_rechts',
              inhalt: (
                <Teil mass={0.8}>
                  <path
                    d="M-9 6a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M-3 14V44M-3 34H8M-3 43H8"
                    fill="none"
                    stroke={L}
                    strokeWidth={9}
                  />
                  <path
                    d="M-9 6a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M-3 14V44M-3 34H8M-3 43H8"
                    fill="none"
                    stroke="#E9B628"
                    strokeWidth={4.5}
                  />
                </Teil>
              ),
            }}
          />
        </>
      }
    />
  </Blick>
);
const Jeffdich = () => (
  <Blick quer={[850, 590, 170]} hoch={[845, 600, 270]}>
    <Tor runde={7} klo={DANACH} stelle={0.9}>
      <Baer
        x={840}
        y={870}
        pose={tut(GESTE.frei, { ...FREUDE, auf: 0.35, blick_y: 0.6 }, -0.3, -5)}
      />
    </Tor>
  </Blick>
);
const Schlussakkord = () => {
  return (
    <Blick quer={[960, 620, 640]} hoch={[620, 640, 820]} beben={[0.1, 2.4, 9]}>
      <Buehne>
        <R.Ochse maul="auf" takt={0} x={560} y={850} mass={1.5} />
        <R.Ochse
          fell="hell"
          maul="auf"
          takt={0}
          x={1360}
          y={850}
          mass={1.5}
          spiegeln
          schielt={-1}
        />
        <Laut x={480} y={500} text="MUUUUH" groesse={74} dreh={-6} />
        <Publikum reihen={[2, 3]} />
      </Buehne>
    </Blick>
  );
};
const Verpufft = () => {
  const { film, t } = useSpiel();
  // Eine halbe Sekunde begreifen, dann rollt die Druckwelle durch
  const weg = 0.62;
  const steht = film && t < weg;
  const alter = (still) => (film ? t - weg : still);
  return (
    <Blick quer={[760, 720, 560]} hoch={[740, 690, 780]} zoom={1} beben={[0.35, 0.9, 13]}>
      <Tor runde={7} klo={DANACH} stelle={0.9}>
        <Baer x={1010} y={870} blick="links" pose={seite({ kopf: 6 }, FREUDE)} />
        <R.Honigkuchenpferd x={450} y={935} mass={0.62} />
        {steht && (
          <>
            <Klein
              x={670}
              y={930}
              bild="ertappt_halb_rechts"
              mass={0.46}
              dreh={-14 * t}
              zittert={3}
            />
            <Breit x={850} y={940} bild="panik_halb_rechts" mass={0.52} dreh={-9 * t} zittert={2} />
          </>
        )}
        <Zerstieben x={670} y={930} mass={0.5} alter={alter(0.32)} richtung={[-420, -260]} />
        <Zerstieben
          x={850}
          y={940}
          mass={0.66}
          alter={alter(0.28)}
          dauer={1.4}
          richtung={[-360, -300]}
          farben={FLUSEN_BREIT}
        />
        <Laut ab={weg} x={600} y={640} text="PUFF" groesse={62} dreh={-8} />
      </Tor>
    </Blick>
  );
};
const Fluse = () => {
  const { film, t, zug } = useSpiel();
  const schwebt = zug(1, 0, 0, 1.75);
  const wiegt = film ? schwebt * Math.sin(t * 4.2) : 0;
  return (
    <Blick quer={[760, 890, 190]} hoch={[760, 890, 300]}>
      <Tor runde={7} klo={DANACH} ohneTrecker>
        <R.Schuh x={880} y={950} mass={0.5} />
        <R.Schuh x={948} y={952} mass={0.5} />
        <Teil x={730 + 34 * wiegt} y={900 - 130 * schwebt} dreh={12 + 26 * wiegt}>
          <path
            d="M-15 3Q-20 -12 -4 -14Q12 -18 16 -3Q18 12 3 14Q-10 15 -15 3Z"
            fill="#b4b6ae"
            {...duenn}
            strokeWidth={2.6}
          />
          <path
            d="M-14 -6Q-26 -16 -24 -26M10 -13Q16 -26 28 -24M14 8Q26 12 28 22M-10 11Q-20 20 -30 16"
            fill="none"
            {...duenn}
            strokeWidth={2.4}
          />
          <path
            d="M-7 -3m-2.4 0a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0 -4.8 0M5 -4m-2.4 0a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0 -4.8 0"
            fill={L}
          />
          <path d="M-4 6Q0 3 4 6" fill="none" {...duenn} strokeWidth={2} />
        </Teil>
        <Teil x={704 + 34 * wiegt} y={842 - 130 * schwebt}>
          <path
            d="M0 0Q18 8 8 20T16 38"
            fill="none"
            stroke="#5a4a2c"
            strokeWidth={3}
            strokeLinecap="round"
            strokeDasharray="6 7"
          />
        </Teil>
      </Tor>
    </Blick>
  );
};
const PferdTicket = () => (
  <Blick quer={[740, 700, 340]} hoch={[790, 700, 640]}>
    <Tor runde={7} klo={DANACH} stelle={0.9}>
      <R.Honigkuchenpferd ticket x={660} y={930} mass={1.05} />
      <Baer
        x={920}
        y={880}
        blick="links"
        pose={seite({ kopf: -4, oberarm_fern: 88, unterarm_fern: 14 }, FREUDE)}
      />
    </Tor>
  </Blick>
);
const Galopp = () => {
  const { film, m, t } = useSpiel();
  const sprung = film ? Math.abs(Math.sin(t * 4)) : 0.5;
  return (
    <Blick quer={[960, 600, 900]} hoch={[920, 580, 1060]}>
      <Buehne>
        <R.Ochse maul="auf" x={452} y={835} mass={0.95} />
        <R.Ochse
          fell="hell"
          maul="auf"
          schlag={0.5}
          x={1470}
          y={835}
          mass={0.95}
          spiegeln
          schielt={-1}
        />
        <Publikum reihen={[0, 1, 2, 3, 4]} />
        <R.Honigkuchenpferd
          ohneSchatten
          x={900 + 470 * m}
          y={film ? 1035 - 110 * sprung : 985}
          dreh={film ? -16 * Math.cos(t * 4) * Math.sign(Math.sin(t * 4)) : -14}
          mass={1.2}
        />
        <Laut ab={0.2} takt={0.785} x={650} y={735} text="HOPP" groesse={64} dreh={-10} />
      </Buehne>
    </Blick>
  );
};
const Schlussbild = () => <Terminbild ab={useSpiel().film ? 0.6 : -3} />;

/* ---------- Schnittliste ---------- */

const KM = 'De biese Muff';
const BM = 'De breide Muff';
const BO = 'Bärenohren';
const SF = 'Superfan';
const WU = 'Wuschelfigur';
/** bilder: [Bild, Größe, Bildtext, [[Wer, wie, Satz], …]] */
export const SZENEN = [
  {
    titel: 'Einlass, kurz vor Mittag',
    bilder: [
      [
        Ankunft,
        'Totale',
        'Das Festival läuft, hinter dem Zaun steht die Menge. Links dreht ein Traktor die erste Runde, die Tafel zählt mit.',
      ],
      [
        Abriss,
        'Halbnah, im Profil',
        'Bärenohren reißt ein Ticket ab.',
        [[BO, 'herzlich', 'Schön, dass du da bist. Viel Spaß!']],
      ],
      [
        Beobachter,
        'Nah',
        'Neben dem Tor hocken die Muffs, wie jeden Tag.',
        [
          [KM, 'gallig', 'Wieder einer.'],
          [BO, 'im Off', 'Schön, dass du da bist!'],
          [KM, 'gallig', 'Un noch einer. Dat is doch kein Zustand.'],
        ],
      ],
      [Bauch, 'Detail', 'Der Bauch von Bärenohren grollt sehr tief.'],
      [Vulkanblick, 'Von hinten', 'Die Muffs schauen zum Vulkan.'],
      [Oh, 'Großaufnahme', 'Der war es nicht.', [[BO, 'klein', 'Oh.']]],
      [Rennt, 'Halbtotale', 'Sie rennt. Die Tickets fliegen.'],
      [Riegel, 'Detail', 'Tür zu, Riegel rot, Stille.'],
    ],
  },
  {
    titel: 'Zwei Boxen',
    bilder: [
      [Pfff, 'Totale', 'Die Band spielt. Links macht die Box „pfff“.'],
      [BoxNah, 'Detail', 'Sie sackt in sich zusammen.'],
      [
        AlleLinks,
        'Halbnah, im Profil',
        'Alle schauen nach links.',
        [['Gitarrist', 'gefasst', 'Eine kaputte Box ist Pech.']],
      ],
      [BoxRechts, 'Detail', 'Rechts macht es auch „pfff“.'],
      [
        AlleRechts,
        'Halbnah',
        'Alle schauen nach rechts.',
        [
          ['Bassistin', '', 'Und zwei?'],
          ['Schlagzeuger', 'trocken', 'Akustisch.'],
        ],
      ],
      [Durcheinander, 'Halbtotale', 'Das Team läuft in verschiedene Richtungen.'],
      [
        Unbesetzt,
        'Halbtotale',
        'Am Tor steht niemand mehr. Nur die beiden, die dort immer hocken.',
      ],
      [
        Bitte,
        'Halbnah',
        'Die Sängerin beugt sich hinunter.',
        [
          [
            'Sängerin',
            'gehetzt, freundlich',
            'Hey. Du stehst doch eh jeden Tag hier. Machst du kurz die Tür?',
          ],
        ],
      ],
      [Ansehen, 'Nah, im Profil', 'Die Muffs schauen sich an. Lange.'],
      [
        Verstohlen,
        'Großaufnahme',
        'Ein verstohlener Blick zur Seite.',
        [[KM, 'zu freundlich', 'Ja. Gerne.']],
      ],
      [
        Warum,
        'Nah',
        'Die Sängerin ist weg.',
        [
          [BM, 'verständnislos', 'Warum machst du dat? Für dat blöde Festival?'],
          [KM, 'leise', 'Wer die Tür hat, hat dat Bier, du Filzklops.'],
        ],
      ],
      [
        Gelaechter,
        'Nah',
        'Pause. De breide Muff rechnet nach. Dann lachen beide, er etwas zu lange.',
      ],
    ],
  },
  {
    titel: 'Die Bestellung',
    bilder: [
      [
        Anruf,
        'Halbtotale',
        'Hinter der Bühne, zweite Runde. Das Team hofft.',
        [
          [
            WU,
            'mit vollem Mund',
            'Ja, hallo, isch dort Klomann? Wir brauchen schwei Bokschen. Gansch dringend.',
          ],
        ],
      ],
      [Erleichtert, 'Halbnah', 'Erleichterung. Wuschelfigur legt nicht auf.'],
      [
        MitBrot,
        'Großaufnahme',
        'Das halbe Butterbrot bleibt drin.',
        [[WU, 'mit vollem Mund', 'Und eine Pischa. Mit Mayo.']],
      ],
      [
        Kippen,
        'Nah',
        'Die Gesichter kippen, eines nach dem anderen.',
        [[WU, 'im Off', 'Und einen Honigkuchen.']],
      ],
      [
        Drauf,
        'Halbnah',
        'Hand auf dem Hörer.',
        [
          ['Bassistin', 'angewidert', 'Zur Pizza?'],
          [WU, 'klar, ohne Brot im Ton', 'Nein. Drauf.'],
        ],
      ],
    ],
  },
  {
    titel: 'Der erste Gast',
    bilder: [
      [Wichtig, 'Halbnah, von unten', 'De biese Muff macht sich auf einer Getränkekiste groß.'],
      [
        Stempeln,
        'Halbnah',
        'Wer kurz draußen war, bekommt einen Stempel. Das Stempelkissen ist de breide Muff.',
        [[KM, 'amtlich', 'Ohne Stempel kein Einlass.']],
      ],
      [Abdruck, 'Detail', 'Der Abdruck sabbert.'],
      [
        Auftritt,
        'Halbtotale',
        'Dritte Runde. Der Superfan kommt und strahlt.',
        [[KM, 'knapp', 'Ticket.']],
      ],
      [
        Billett,
        'Großaufnahme',
        'Das Preisschild baumelt an der Kappe.',
        [
          [
            SF,
            'herzlich, schnell',
            'Ha freilich han i a Billett! Des zeig i dir au gern. Aber erscht, wenn d’ Sonn hoch gnug am Himmel stoht ond dr Bulldog siebe Ronda om dr Acker gfahra isch.',
          ],
        ],
      ],
      [
        Bulldog,
        'Fern',
        'Der Traktor zieht seine Furche.',
        [
          [
            SF,
            'im Off',
            'Weil erscht no gebet sich Sonn ond Mond an Kuss. Ond erscht no derf mr so a wertvolls Papierle herzeiga.',
          ],
        ],
      ],
      [
        WatRedet,
        'Nah',
        'Eine Grille. De biese Muff dreht langsam den Kopf.',
        [
          [KM, '', 'Wat redet der da?'],
          [BM, 'nach einer Pause', 'War dat ein Ja?'],
        ],
      ],
      [Baendchen, 'Großaufnahme', 'Neuer Versuch.', [[KM, 'bellend', 'Bändchen!']]],
      [
        Welches,
        'Halbnah',
        'Der Superfan zeigt den Arm. Festivalbändchen bis zur Schulter.',
        [[SF, 'hilfsbereit', 'Welches?']],
      ],
      [
        ZeigTicket,
        'Über die Schulter',
        'Er baut sich auf.',
        [[KM, 'drohend', 'Zeig mir dein Ticket, Alter, sonst kommst du hier net rein.']],
      ],
      [
        Goldfischsatz,
        'Nah, im Profil',
        'Der Superfan bleibt freundlich.',
        [
          [
            SF,
            'vertraulich',
            'I ka dir au a anders zeiga. Des ghört meim Enkel. Dem sei Neffe hot vier Goldfischla em Garta vergraba, grad wo d’ Katz vom Dach gjuckt isch. Ond siebe Bier, des isch bei dem a Mahlzeit. Bsonders nachts, wenn d’ Uhu läutet.',
          ],
        ],
      ],
      [
        SiebenBier,
        'Nah',
        'De breide Muff ist zufrieden.',
        [
          [BM, 'stolz', 'Sieben Bier hab ich verstanden.'],
          [KM, 'schrill', 'Sprich Deutsch!'],
        ],
      ],
      [Freundlich, 'Großaufnahme', '', [[SF, 'freundlich', 'Ha, des isch doch Deitsch.']]],
      [
        Kolleg,
        'Halbnah, im Profil',
        'Der Superfan beugt sich zu de breide Muff.',
        [[SF, 'vertraulich, freundlich', 'Dei Kolleg schwätzt aber au a bissle ausländisch.']],
      ],
      [
        Tobt,
        'Halbnah',
        'De biese Muff tobt. Zu hören sind nur Rauschen und Piepsen, die Kiste wackelt mit.',
      ],
    ],
  },
  {
    titel: 'Musikhaus Klomann',
    bilder: [
      [HalleTotale, 'Totale', 'Regale bis zum Horizont, Gitarren neben Heuballen.'],
      [
        SchwabeSchreibt,
        'Halbnah',
        'Einer schreibt mit.',
        [
          [
            'Schwabe bei Klomann',
            'eifrig',
            'Zwoi Boxa. Oi Pizza mit Majo. Oin Honigkuacha. Ond’s pressiert!',
          ],
        ],
      ],
      [BestellungNah, 'Detail', 'Der Zettel ist noch richtig.'],
      [
        BerlinerRuft,
        'Halbnah',
        'Der Nächste gibt es weiter.',
        [
          [
            'Berliner',
            'überzeugt',
            'Zwee Boxer. Schwerjewicht. Eene Pizza mit allet. Und ’n Honichkuchen, aba im Jalopp!',
          ],
        ],
      ],
      [
        Schulterzucken,
        'Nah',
        'Sie schaut auf ihren Zettel, dann in die Halle.',
        [
          ['Bayerin', 'liest', 'Zwoa … schwaare. Mit alles. Und im Galopp.'],
          ['Bayerin', 'zuckt mit den Schultern', 'Ham ma ois da.'],
        ],
      ],
      [Fliessband, 'Halbtotale', 'Drei Kartons. Der große schnauft.'],
      [
        ZweiKartons,
        'Nah',
        'Der mittlere hüpft von allein weiter, der kleine riecht nach Knoblauch.',
      ],
      [KlappeZu, 'Halbtotale', 'Die Klappe des Postautos fällt zu.'],
    ],
  },
  {
    titel: 'Komische Schuhe',
    bilder: [
      [
        Schuhblick,
        'Halbnah',
        'Vierte Runde. De biese Muff schimpft noch immer, der Superfan hört höflich zu.',
        [[KM, 'empört', 'Un guck dir die Schuhe an!']],
      ],
      [Schuhe, 'Detail', 'Ganz normale Schuhe. Das Bild bleibt etwas zu lange stehen.'],
      [
        ZweiStueck,
        'Nah',
        '',
        [
          [BM, 'ernst', 'Ganz komische. Zwei Stück.'],
          [KM, '', 'So wat trägt hier sonst keiner.'],
        ],
      ],
      [
        FuenfPaar,
        'Froschperspektive',
        'Hinter ihnen gehen fünf Leute vorbei. Alle tragen dieselben Schuhe.',
      ],
      [
        Fremder,
        'Halbnah',
        'Der Superfan winkt.',
        [
          [
            KM,
            'wichtig',
            'Wat will der Fremde hier überhaupt? Ich hab keinen Bock auf Leute, die komische Schuhe tragen un komisch sprechen. Dat strengt mich an.',
          ],
          [BM, 'im Halbschlaf', 'Mich strengt alles an.'],
        ],
      ],
      [
        MaeherKommt,
        'Über die Schulter',
        'Ein Brummen, ein Schatten. De biese Muff wird sehr klein.',
      ],
      [
        Bibbert,
        'Großaufnahme',
        'Einzelne Flusen lösen sich.',
        [[KM, 'bibbernd', 'H-hast du ein T-ticket? Du kommst hier … bitte net rein.']],
      ],
      [MaeherGesicht, 'Großaufnahme, frontal', 'Der Mäher lässt den Motor aufheulen.'],
      [
        GuderOnkel,
        'Halbnah, im Profil',
        'Der Superfan kennt ihn.',
        [
          [
            SF,
            'überschwänglich',
            'Ha, guder Onkel! Bisch du au do? I han grad den netta Türsteher kennaglernt. Der sieht aus wie des, was d’ Oma onterm Sofa rausholt, wenn Bsuch kommt. A bissle verfilzt, aber a liabs Kerle. Den tät i bei dreißig Grad wäscha.',
          ],
        ],
      ],
      [
        () => <GuderOnkel satz={2} />,
        'Großaufnahme',
        'Der Mäher tuckert versöhnt.',
        [
          [
            SF,
            'verträumt',
            '’s letschte Mol han i di gseha, wo die drei Mond a neis Sternzeicha gmacht hent. Do hent mir zom Früschtück zwoi Happa Brot mit Käs-Gsälz gessa. Des isch fei scho a Weile her.',
          ],
        ],
      ],
      [
        BrotAngebot,
        'Nah',
        'Er bietet ein Brot mit Käsemarmelade an. De breide Muff öffnet den Mund.',
      ],
      [Meins, 'Großaufnahme', 'De biese Muff ist schneller.', [[KM, 'mit vollem Mund', 'Meins!']]],
      [Kruemelnah, 'Detail', 'Ein goldener Krümel bleibt im Fell hängen.'],
      [
        () => <Riegel klopft />,
        'Detail',
        'Am Klo klopft jemand.',
        [[BO, 'von drinnen', 'Moment noch.']],
      ],
      [
        Auchmorgen,
        'Halbtotale',
        'Es grollt. Das Kind weicht zurück.',
        [[BO, 'von drinnen, freundlich', 'Nicht reinkommen. Auch morgen nicht.']],
      ],
    ],
  },
  {
    titel: 'Das Postauto',
    bilder: [
      [
        PostautoKommt,
        'Totale',
        'Fünfte Runde. Erst rennt das Team, dann das ganze Dorf.',
        [['Alle', 'durcheinander', 'Endlich sind sie da!']],
      ],
      [
        ErschtFuenfe,
        'Halbnah',
        'Alle rennen ohne Ticket vorbei. Nur der Superfan wartet und zählt.',
        [[SF, 'gewissenhaft', 'Erscht fünfe.']],
      ],
      [
        Nichtalle,
        'Halbnah',
        'Der Postbote kommt nicht durch.',
        [
          [
            'Postbote',
            'dienstlich, dann hilflos',
            'Klomann-Eilpost, bestellt vor drei Runden. Moment, die sind nicht alle für …',
          ],
          ['Alle', '', 'Auf die Bühne mit denen!'],
        ],
      ],
      [Zerren, 'Halbtotale', 'Zwei ziehen am selben Karton.'],
      [Getragen, 'Halbtotale', 'Jemand trägt den Postboten zur Bühne und merkt es erst oben.'],
      [Kreiskette, 'Halbtotale', 'Eine Kette reicht Kartons weiter, im Kreis.'],
      [
        Unboxing,
        'Halbnah',
        '',
        [['Crew-Kind', 'fachkundig', 'Safe, das ist voll das Unboxing. Nur ohne Un.']],
      ],
      [
        Atmet,
        'Halbnah',
        'Die Bäuerin legt das Ohr an den großen Karton.',
        [
          ['Bäuerin', 'erschrocken', 'Der hier atmet!'],
          ['Bassistin', 'ungerührt', 'Das ist der Bass.'],
        ],
      ],
      [
        Hieven,
        'Totale',
        'Der Karton kommt auf die Bühne, drei Leute fallen auf der anderen Seite herunter.',
      ],
      [
        VorsichtGlas,
        'Nah',
        'Der mittlere Karton ist vor die Muffs gerollt.',
        [
          [BM, 'buchstabiert', 'Vor-sicht, Glas.'],
          [KM, 'gierig', 'Wo Glas draufsteht, is Bier drin.'],
        ],
      ],
      [
        Kartonritt,
        'Halbnah',
        'De breide Muff setzt sich darauf. Der Karton trägt ihn neben das Tor.',
      ],
      [
        Paeckchen,
        'Nah',
        'Ein fremdes Päckchen platzt auf: ganz normale Schuhe. De breide Muff nimmt sie mit.',
      ],
      [Voegel, 'Detail', 'Am Klo kippen zwei Vögel vom Zaun.'],
    ],
  },
  {
    titel: 'Die Eröffnung',
    bilder: [
      [Eroeffnung, 'Totale', 'Der große Karton steht auf der Bühne. Die siebte Runde beginnt.'],
      [
        Quetscht,
        'Halbnah',
        'Der Bürgermeister quetscht sich durch, hinter ihm Sparkasse und Schule.',
        [['Bürgermeister', 'amtlich', 'Halt! Das muss erst begutachtet werden.']],
      ],
      [
        Erlaubnis,
        'Halbnah, im Profil',
        '',
        [
          [
            'Sparkassenleitung',
            'spitz',
            'Ohne unsere Erlaubnis stünde dieser Karton gar net hier.',
          ],
          ['Gitarrist', 'müde', 'Ohne eure Erlaubnis wäre er schon offen.'],
        ],
      ],
      [Messer, 'Detail', 'Ein sehr kleines Taschenmesser. Ein Zentimeter.'],
      [
        Weile,
        'Halbnah',
        'Er tupft sich die Stirn.',
        [['Bürgermeister', 'weise', 'Gut Ding will Weile haben.']],
      ],
      [
        Mucke,
        'Gegenschuss',
        'Die Menge wird ungeduldig.',
        [
          ['Ruf aus der Menge', '', 'Wir wollen Mucke hören!'],
          ['Bürgermeister', 'im Off', 'Es wird nichts so heiß gegessen, wie es gekocht wird.'],
        ],
      ],
      [
        Halblang,
        'Detail',
        'Der Schnitt. Er ist winzig.',
        [
          ['Schlagzeuger', 'im Off', 'Nu mach mal halblang.'],
          ['Bürgermeister', 'stolz', 'Halb lang is er doch schon.'],
        ],
      ],
      [Ochsenkarton, 'Halbtotale', 'Der Karton klappt von allein auf. Zwei kleine Ochsen.'],
      [
        () => <Ochsenkarton nah quer={[960, 520, 300]} hoch={[964, 550, 580]} />,
        'Großaufnahme',
        'Einer kaut. Stille.',
      ],
      [
        Endlich,
        'Nah',
        'Alle schauen zur Band.',
        [
          ['Sängerin', 'erleichtert', 'Endlich. Die Ochsen sind da.'],
          ['Bassistin', 'fachlich', 'Stereo-Ochsen.'],
        ],
      ],
      [Stereo, 'Totale', 'Ein Ochse links, einer rechts. Sie blöken im Takt.'],
      [Wind, 'Gegenschuss, nah', 'Der ersten Reihe bläst es entgegen.'],
      [
        Gefressen,
        'Halbnah',
        '',
        [
          ['Schlagzeuger', '', 'Links ist lauter.'],
          ['Bassistin', '', 'Links hat mehr gefressen.'],
        ],
      ],
      [Faellt, 'Detail', 'Der linke Ochse lässt hinten etwas fallen. Es klingt sehr tief.'],
      [Subwoofer, 'Nah', '', [['Schlagzeuger', 'anerkennend', 'Subwoofer hat er auch.']]],
      [
        KeineMayo,
        'Nah',
        'Hinter der Bühne, der kleine Karton: ein Döner.',
        [[WU, 'enttäuscht', 'Da ist ja gar keine Mayo drauf.']],
      ],
    ],
  },
  {
    titel: 'Sonne und Mond',
    bilder: [
      [Sieben, 'Halbnah', 'Der Traktor hält an.', [['Bauer', 'nüchtern', 'Sieben.']]],
      [KussGross, 'Detail', 'Der Mond schiebt sich vor die Sonne.'],
      [Finsternis, 'Totale', 'Alles wird dunkelgrün und gold.'],
      [Uhu, 'Detail', 'Auf dem Zaun läutet ein Uhu wie ein altes Telefon.'],
      [Sodele, 'Nah', 'Das Ticket glänzt.', [[SF, 'zufrieden', 'Sodele.']]],
      [
        Heraus,
        'Halbtotale',
        'Es wird wieder hell. Vom Klohäuschen steht nur noch ein rauchender Umriss, Bärenohren kommt erleichtert heraus.',
      ],
      [WarWas, 'Halbnah', 'Hinter ihr raucht es.', [[BO, 'trocken, arglos', 'War was?']]],
      [
        Passt,
        'Halbnah, im Profil',
        'Sie prüft das Ticket.',
        [[BO, 'herzlich', 'Passt. Schön, dass du da bist.']],
      ],
      [
        Opa,
        'Halbnah',
        'Ein alter Herr läuft herbei, im Glas vier Goldfische mit etwas Erde.',
        [['Alter Herr', 'jubelnd', 'Opa! Do bisch ja!']],
      ],
      [Bua, 'Nah', '', [[SF, 'gerührt', 'Bua, bisch du groß worra!']]],
      [
        Hinein,
        'Von hinten',
        'Bärenohren bringt alle hinein, auch den Mäher. Die Muffs sind wieder allein.',
      ],
    ],
  },
  {
    titel: 'Lost in Translation',
    bilder: [
      [
        Jetzetle,
        'Nah',
        'De biese Muff will losschimpfen. Der Krümel leuchtet auf.',
        [[KM, 'selbst überrascht', 'Ha, jetzetle! Wo kommet mir denn do na!']],
      ],
      [
        WieDer,
        'Großaufnahme',
        'Er versucht es noch einmal, vorsichtig.',
        [[KM, 'entsetzt', 'Was isch’n des? I schwätz jo wie der!']],
      ],
      [
        NeuerTuersteher,
        'Nah',
        'De breide Muff schiebt sich auf die Kiste, sie gibt nach. Daneben stehen ordentlich die Schuhe.',
        [[BM, 'langsam', 'Wat redet der da?']],
      ],
      [
        Quarktasch,
        'Halbnah',
        '',
        [
          [KM, 'verzweifelt', 'I ben’s doch, du Quarktasch!'],
          [BM, 'im Dienst', 'Zeig mir dein Ticket, Alter, sonst kommst du hier net rein.'],
          [BM, '', 'Un wo sind überhaupt deine Schuhe?'],
        ],
      ],
      [
        KeineSchuhe,
        'Detail',
        'Die Stelle, an der Schuhe wären. Das Bild bleibt wieder zu lange stehen.',
      ],
      [GanzKomisch, 'Großaufnahme', '', [[BM, 'nickt', 'Ganz komisch.']]],
      [
        KeinBier,
        'Halbnah',
        'Trotzig reißt de biese Muff den geklauten Karton auf.',
        [[BM, 'nach langem Hinsehen', 'Dat is kein Bier.']],
      ],
      [Grinst, 'Großaufnahme', 'Das Honigkuchenpferd grinst. Es hört nicht auf.'],
      [
        HabtIhr,
        'Halbnah',
        'Bärenohren steht wieder hinter ihnen.',
        [[BO, 'freundlich', 'Habt ihr zwei eigentlich ein Ticket?']],
      ],
      [
        Erscht,
        'Großaufnahme',
        'Gegen seinen Willen.',
        [[KM, 'gepresst', 'Erscht, wenn dr Bulldog siebe Ronda …']],
      ],
      [Schluessel, 'Nah', 'Der Bauer zieht den Schlüssel ab.'],
      [
        Jeffdich,
        'Großaufnahme',
        'Derselbe herzliche Ton wie bei allen anderen.',
        [[BO, 'herzlich', 'Jeff dich.']],
      ],
      [Schlussakkord, 'Halbtotale', 'Drinnen blöken die Stereo-Ochsen den Schlussakkord.'],
      [Verpufft, 'Halbtotale', 'Die Druckwelle rollt durch das Tor, beide Muffs verpuffen.'],
      [
        Fluse,
        'Detail',
        'Eine einzelne Fluse schwebt zu Boden.',
        [['Fluse', 'winzig', 'Heidenei.']],
      ],
      [PferdTicket, 'Halbnah', 'Hinter dem Ohr des Honigkuchenpferds steckt ein Ticket.'],
      [Galopp, 'Totale', 'Im Galopp über die Menge, zwischen die Ochsen.'],
      [Schlussbild, 'Terminbild', 'Logo, Termin und Ort.'],
    ],
  },
];
export const BILDER = SZENEN.flatMap(({ bilder }) => bilder.map(([Bild]) => Bild));

/** Nur im Film: kurze Gegenschnitte in langen Sätzen, je Einstellung [von, bis, Bild] in Sekunden */
export const GEGENSCHNITTE = {
  30: [[5.9, 8.4, Bulldog]],
  36: [
    [3.6, 5.3, SiebenBier],
    [8.6, 9.9, WatRedet],
  ],
  53: [[4.0, 5.9, Schuhe]],
  57: [
    [3.4, 5.0, MaeherGesicht],
    [6.4, 8.2, ZweiStueck],
  ],
  58: [[3.9, 5.6, MaeherGesicht]],
};
