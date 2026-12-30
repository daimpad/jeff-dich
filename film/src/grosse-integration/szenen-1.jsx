import { Umgebung } from '../Umgebung.jsx';
import { Fundstueck } from '../fundstuecke.jsx';
import {
  BETRETEN,
  FREUDE,
  GESTE,
  MIES,
  NEUGIER,
  STAUNEN,
  tut,
} from '../musikwettbewerb/bilder.jsx';
import { Mikrostaender, Teil } from '../musikwettbewerb/requisiten.jsx';
import { Handy } from '../bandcasting/requisiten.jsx';
import { Schlauch } from '../luftnummer/requisiten.jsx';
import * as G from './gemeinsam.jsx';
import * as K from './kulissen.jsx';
import * as R from './requisiten.jsx';

/* Szenen 1 bis 5: der abgerissene Griff, die Einladung, das Buffet, Herr Thelen */

const { Blick, N, P, PA, PD, A, D, Klein, Gaeste, ding, seite, hebt, HAELT_VOR } = G;
const { REDET, RUHIG, SORGE, STOLZ, LACHT, ZWEIFEL } = G;

/* ---------- 1. Nachts am Bürgerhaus ---------- */

const HausSchlaeft = () => (
  <Blick quer={[900, 540, 1080]} hoch={[1130, 540, 1080]}>
    <K.Haus nacht licht={false}>
      <Fundstueck name="ente" x={820} y={990} mass={0.5} hell={0.5} />
      <Fundstueck name="klopapier" x={1680} y={1010} mass={0.42} dreh={-10} hell={0.5} />
    </K.Haus>
  </Blick>
);
const SchildUndGriff = () => (
  <Blick quer={[1318, 556, 330]} hoch={[1318, 556, 420]}>
    <K.Haus nacht licht={false} />
  </Blick>
);
const Schatten = ({ mass = 1 }) => (
  <div style={{ position: 'absolute', left: 0, top: 0, filter: 'brightness(0)' }}>
    <N
      n="lehrer"
      frei
      x={1250}
      y={1010 * mass}
      basis={1000 * mass}
      blick="hinten"
      pose={{ oberarm_rechts: 30, unterarm_rechts: 70, hand_form: 'faust', kopf: 4 }}
    />
  </div>
);
const SchattenFaellt = () => (
  <Blick quer={[1250, 540, 700]} hoch={[1250, 560, 860]}>
    <K.Haus nacht licht={false}>
      <G.Regung
        um={[1250, 1000]}
        wie={(t) => ({
          x: G.zug(t, 0.2, 1.9, 900),
          y: -14 * Math.abs(Math.sin(t * 5)) * (t < 1.9),
          mass: G.zug(t, 0.2, 2.6, 1.25, 1),
        })}
      >
        <Schatten />
      </G.Regung>
    </K.Haus>
  </Blick>
);
/** Erst zaghaft, dann mit Gewalt */
const RUCK = (t) => (t > 0.4 && t < 1.1 ? 1 : t > 1.6 ? 1.6 + 2.4 * G.zug(t, 1.6, 3.2) : 0);
const Ruckelt = () => (
  <Blick quer={[1290, 596, 200]} hoch={[1290, 596, 270]}>
    <K.Haus
      nacht
      licht={false}
      ruettelt={(t) => ({
        dreh: 1.6 * RUCK(t) * Math.sin(t * 37),
        x: 1.8 * RUCK(t) * Math.sin(t * 51),
      })}
    />
    <G.Regung wie={(t) => ({ weg: !RUCK(t) || Math.sin(t * 37) < -0.5 })}>
      <Teil>
        <path
          d="M1238 552q-14 44 0 88M1222 566q-10 30 0 60M1330 552q14 44 0 88M1346 566q10 30 0 60"
          fill="none"
          stroke="#E9B628"
          strokeWidth={5}
          strokeLinecap="round"
        />
      </Teil>
    </G.Regung>
  </Blick>
);
const Knack = () => (
  <Blick quer={[1290, 590, 240]} hoch={[1290, 590, 480]}>
    <K.Haus nacht licht={false} griff="weg" />
    <G.Regung
      um={[1352, 612]}
      wie={(t) =>
        t < 0.35
          ? { x: -70 + 3 * Math.sin(t * 60), y: -16, dreh: -48 + 5 * Math.sin(t * 43) }
          : {
              x: -70 + 260 * (t - 0.35),
              y: -16 - 260 * (t - 0.35) + 1500 * (t - 0.35) ** 2,
              dreh: -48 + 420 * (t - 0.35),
            }
      }
    >
      <R.Griff lose x={1352} y={612} mass={0.62} dreh={48} />
    </G.Regung>
    <G.Wort
      ab={0.35}
      bis={1.5}
      text="Knack"
      hoch={[1240, 720]}
      x={1172}
      y={650}
      groesse={46}
      dreh={-10}
    />
  </Blick>
);
const FensterQuietscht = () => (
  <Blick quer={[430, 560, 620]} hoch={[400, 560, 900]}>
    <K.Haus
      nacht
      licht={false}
      griff="weg"
      fenster={G.useWert('offen', (t) => (t < 0.8 ? 'zu' : 'offen'))}
    >
      <G.Wort ab={0.7} bis={2.3} text="quiiietsch" x={420} y={316} groesse={54} dreh={-5} />
    </K.Haus>
  </Blick>
);

/* ---------- 2. Der Tatort ---------- */

const Tatort = () => (
  <Blick quer={[1080, 600, 860]} hoch={[1190, 590, 1000]} eng={[0.6, 1240]}>
    <K.Haus griff="weg">
      <D n="polizist-2" x={740} y={1000} pose={tut({}, NEUGIER, 0.8)} />
      <D n="polizist-1" x={905} y={1030} pose={tut(GESTE.arme_zu, NEUGIER, 0.7)} />
      <D
        n="lehrer"
        x={1120}
        y={1000}
        pose={tut(hebt('links'), STOLZ, 0.5, 4)}
        haelt={ding('links', R.BeutelForm, 560, 0.62)}
      />
      <D n="buergermeister" x={1530} y={1010} pose={tut(GESTE.huefte('links'), ZWEIFEL, -0.8)} />
    </K.Haus>
  </Blick>
);
const Beweis = () => (
  <Blick quer={[1080, 520, 560]} hoch={[1100, 540, 840]}>
    <K.Haus griff="weg">
      <PD
        n="lehrer"
        x={960}
        k={470}
        basis={1050}
        pose={tut(hebt('links'), { ...STOLZ, auf: 0.4 }, 0.6, 5)}
        haelt={ding('links', R.BeutelForm, 1050, 0.72)}
      />
    </K.Haus>
  </Blick>
);
const KeinerVonHier = () => (
  <Blick quer={[1230, 540, 520]} hoch={[1220, 560, 820]}>
    <K.Haus griff="weg">
      <PD
        n="buergermeister"
        x={1100}
        k={470}
        basis={1050}
        pose={tut(GESTE.zeigen('links'), REDET, -0.4, -4)}
      />
    </K.Haus>
  </Blick>
);
const JederWeiss = () => (
  <Blick quer={[1010, 505, 250]} hoch={[985, 520, 420]}>
    <K.Haus griff="weg">
      <PD
        n="lehrer"
        x={980}
        k={505}
        basis={1300}
        pose={tut({}, { ...STAUNEN, auf: 0.12, rund: 0, winkel: 0.4 }, 0.95, -3)}
      />
    </K.Haus>
  </Blick>
);
const LangerPolizist = () => (
  <Blick quer={[1000, 470, 560]} hoch={[1010, 540, 900]} eng={[0.7, 1010]}>
    <K.Haus griff="weg">
      <PD
        n="polizist-1"
        x={1190}
        k={560}
        basis={1000}
        pose={tut(HAELT_VOR, { ...NEUGIER, blick_y: 0.9 }, 0, 3)}
      />
      <Teil x={1190} y={762} mass={0.8} dreh={-4}>
        <path d="M-70 -56L66 -60L70 60L-66 62Z" fill="#f1e4c4" stroke="#0b1113" strokeWidth={6} />
        <path d="M-46 -24H40M-46 2H30M-46 28H12" stroke="#2c3a5c" strokeWidth={6} />
      </Teil>
      <PD n="polizist-2" x={880} k={360} basis={1000} pose={tut({}, REDET, 0.7, -4)} />
    </K.Haus>
  </Blick>
);
const Entruestet = () => (
  <Blick quer={[1020, 540, 460]} hoch={[1000, 560, 740]}>
    <K.Haus griff="weg">
      <PD
        n="lehrer"
        x={1000}
        k={480}
        basis={1100}
        pose={tut(
          { oberarm_rechts: 40, unterarm_rechts: 96, hand_form_rechts: 'zeigen' },
          { ...REDET, zorn: 0.8, braue: 0.2, winkel: -0.5 },
          -0.6,
          -7,
        )}
      />
    </K.Haus>
  </Blick>
);
const AlleEinladen = () => (
  <Blick quer={[1040, 560, 640]} hoch={[1060, 560, 940]} eng={[0.62, 1080]}>
    <K.Haus griff="weg">
      <PD n="polizist-2" x={700} k={380} basis={960} pose={tut({}, STAUNEN, 0.7)} />
      <PD n="lehrer" x={1010} k={490} basis={960} pose={tut({}, { ...FREUDE, lid: 0.2 }, 0, 6)} />
      <PD
        n="buergermeister"
        x={1370}
        k={560}
        basis={960}
        pose={tut({}, { ...STOLZ, lid: 0.1 }, -0.8, -4)}
      />
    </K.Haus>
  </Blick>
);

/* ---------- 3. Alle müssen kommen ---------- */

const Liest = ({ ort, n, x = 900, k = 470, pose, haelt, licht, seitenkopf = 0.3 }) => (
  <Blick quer={[960, 540, 560]} hoch={[1000, 560, 960]}>
    <Umgebung name={`raeume/${ort}`} />
    <P
      n={n}
      x={x}
      k={k}
      basis={1050}
      licht={licht ?? ort}
      pose={pose ?? tut(hebt('links'), { ...REDET, blick_y: 0.3 }, seitenkopf + 0.5, 6)}
      haelt={haelt ?? ding('links', R.BriefRueck, 1050, 0.82)}
    />
  </Blick>
);
const Gewonnen = () => (
  <Liest
    ort="bushaltestelle_tag"
    n="altenpfleger"
    pose={tut(hebt('links'), { ...FREUDE, blick_y: 0.2 }, 0.8, 6)}
  />
);
const Freibier = () => (
  <Liest
    ort="kneipe_nacht"
    n="lederfigur"
    pose={tut(hebt('links'), { ...STOLZ, auf: 0.4, lid: 0.1 }, 0.8, -4)}
  />
);
const Unterlage = ({ children }) => (
  <Teil>
    <path d="M-600 -600H2600V1700H-600Z" fill="#45290f" />
    {Array.from({ length: 16 }, (_, i) => (
      <path
        key={i}
        d={`M-600 ${-500 + i * 140}Q700 ${-520 + i * 140} 2600 ${-496 + i * 140}`}
        fill="none"
        stroke="#241408"
        strokeWidth={6}
      />
    ))}
    {children}
  </Teil>
);
const EsBrennt = () => (
  <Blick quer={[960, 540, 560]} hoch={[960, 540, 760]}>
    <Unterlage />
    <R.Helm x={1300} y={470} mass={1.05} dreh={14} />
    <R.Tasse x={610} y={640} mass={1.1} />
    <R.Brief
      x={970}
      y={550}
      mass={1.02}
      dreh={-4}
      zeilen={['Es brennt.']}
      klein="Samstag, 18 Uhr"
    />
  </Blick>
);
const FreeWlan = () => (
  <Blick quer={[1010, 590, 600]} hoch={[1050, 590, 1060]} eng={[0.8, 1010]}>
    <Umgebung name="raeume/bushaltestelle_nacht" />
    <P
      n="crew-1"
      x={760}
      k={540}
      basis={1200}
      licht="bushaltestelle_nacht"
      pose={tut(hebt('links'), { ...ZWEIFEL, auf: 0.4 }, 0.8, -5)}
      haelt={ding('links', R.BriefRueck, 1200, 0.68)}
    />
    <P
      n="crew-5"
      x={1230}
      k={560}
      basis={1200}
      licht="bushaltestelle_nacht"
      pose={tut(hebt('links'), { ...NEUGIER, auf: 0.35 }, -0.8, 6)}
      haelt={ding('links', Handy, 1200, 1)}
    />
  </Blick>
);
const GleicherSatz = () => (
  <Blick quer={[960, 600, 330]} hoch={[960, 480, 960]}>
    <Unterlage />
    <R.Brief
      x={960}
      y={440}
      mass={1.3}
      dreh={-2}
      zeilen={['Free WLAN']}
      klein="Kein Haken"
      farbe="#8300E9"
    />
  </Blick>
);
const Samstagabend = () => (
  <Blick quer={[1000, 540, 1080]} hoch={[1240, 540, 1080]} eng={[0.78, 1250]}>
    <K.Haus nacht banner griff="weg">
      <A n="bauer" x={1330} y={905} basis={530} blick="hinten" pose={GESTE.arme_zu} />
      <A
        n="wirtin"
        x={1030}
        y={985}
        blick="rechts"
        pose={seite({ oberarm_nah: 24, unterarm_nah: 70 }, RUHIG)}
      />
      <A
        n="buerger-3"
        wie={(t, s) => G.geht(t, -210, s.dauer + 1)}
        x={830}
        y={1010}
        blick="rechts"
        pose={seite({}, ZWEIFEL)}
      />
      <A
        n="oma"
        wie={(t, s) => G.geht(t, -170, s.dauer + 1)}
        x={620}
        y={1030}
        blick="rechts"
        pose={seite({ kopf: 4 }, RUHIG)}
      />
      <A
        n="handwerkerin"
        wie={(t, s) => G.geht(t, -240, s.dauer + 1)}
        x={330}
        y={1040}
        blick="rechts"
        pose={seite({ kopf: -4 }, MIES)}
      />
    </K.Haus>
  </Blick>
);
/** Zweimal prallt sie ab, beim dritten Mal gibt die Tür nach */
const STOSS = [0.8, 1.7, 2.6];
const stoss = (t) =>
  STOSS.reduce((x, ab) => x + 46 * G.zug(t, ab - 0.22, ab) * (1 - G.zug(t, ab, ab + 0.4)), 0) +
  G.zug(t, 2.6, 3.4, 0, 60);
const Huefte = () => (
  <Blick quer={[1260, 560, 460]} hoch={[1290, 560, 640]}>
    <K.Haus nacht griff="weg" offen={G.useWert(false, (t) => t > STOSS[2])}>
      <PA
        n="baeuerin"
        x={1190}
        k={430}
        basis={900}
        wie={(t) => ({ dx: stoss(t) })}
        pose={tut(
          { oberkoerper: -8, oberarm_links: 24, unterarm_links: 20, ...HAELT_VOR },
          { ...RUHIG, lid: 0.4 },
          0.5,
          8,
        )}
      />
      <G.Regung wie={(t) => ({ x: stoss(t) })}>
        <R.Schuessel frei x={1172} y={740} mass={0.95} farbe="#8c1f30" name="hu" />
      </G.Regung>
      <G.Wort ab={0.8} bis={1.5} text="bumm" x={1392} y={690} groesse={44} dreh={9} />
      <G.Erst ab={1.7} bis={2.4}>
        <G.Wort ab={1.7} text="bumm" x={1392} y={690} groesse={44} dreh={9} />
      </G.Erst>
    </K.Haus>
  </Blick>
);
const Bleistiftspitzer = () => (
  <Blick quer={[960, 520, 720]} hoch={[960, 540, 1000]} eng={[0.7, 960]}>
    <K.Innen offen>
      <N n="buerger-5" x={1050} y={700} basis={450} pose={tut({ kopf: 2 }, RUHIG, 0)} />
      <N
        n="baecker"
        wie={(t) => G.geht(t, -190, 1.6, undefined, 480)}
        x={1180}
        y={760}
        basis={480}
        blick="rechts"
        pose={seite({}, NEUGIER)}
      />
      <N n="buerger-2" x={740} y={770} basis={480} blick="links" pose={seite({}, NEUGIER)} />
      <P
        n="lehrer"
        x={880}
        k={540}
        basis={860}
        pose={tut(HAELT_VOR, { ...STOLZ, blick_y: 0.8 }, 0, 5)}
      />
      <G.Regung um={[825, 860]} wie={(t) => ({ dreh: 13 * Math.sin(t * 9) })}>
        <R.Bleistift x={825} y={860} mass={0.44} dreh={-12} />
      </G.Regung>
      <R.Spaene x={880} y={872} mass={0.5} />
    </K.Innen>
  </Blick>
);
const WoBrenntEt = () => (
  <Blick quer={[960, 540, 660]} hoch={[960, 540, 940]} eng={[0.56, 960]}>
    <K.Innen offen>
      <P
        n="feuerwehrfrau"
        x={1190}
        k={470}
        basis={980}
        pose={tut(HAELT_VOR, { ...REDET, braue: 0.9 }, -0.8, -3)}
      />
      <Schlauch d="M1960 700Q1500 520 1290 760T1090 770" ende={[1060, 770]} dreh={188} />
      <P n="lehrer" x={710} k={490} basis={980} pose={tut(GESTE.jubel, LACHT, 0.8, 5)} />
    </K.Innen>
  </Blick>
);
const LangerBlick = () => (
  <Blick quer={[960, 505, 220]} hoch={[960, 520, 380]}>
    <K.Innen offen>
      <P
        n="feuerwehrfrau"
        x={960}
        k={510}
        basis={1350}
        pose={tut({}, { lid: 0.42, braue: -0.2, winkel: -0.5 }, -0.8, 0)}
      />
    </K.Innen>
  </Blick>
);
const Begegnung = () => (
  <Blick quer={[960, 560, 560]} hoch={[960, 560, 880]} eng={[0.56, 960]}>
    <K.Saal>
      <P
        n="altenpfleger"
        x={740}
        k={510}
        basis={1000}
        blick="rechts"
        pose={seite({ oberarm_nah: 30, unterarm_nah: 70 }, { ...NEUGIER, auf: 0.3 })}
      />
      <P
        n="lehrer"
        x={1180}
        k={480}
        basis={1000}
        blick="links"
        pose={seite({ kopf: 5, oberarm_nah: 24, unterarm_nah: 40 }, { ...FREUDE, lid: 0.3 })}
      />
    </K.Saal>
  </Blick>
);
const Rede = () => (
  <Blick quer={[960, 560, 1000]} hoch={[960, 560, 1040]} eng={[0.66, 960]}>
    <K.Saal>
      <N
        n="buergermeister"
        x={960}
        y={690}
        basis={400}
        pose={tut(GESTE.gruss('links'), REDET, 0, 4)}
      />
      <Mikrostaender x={960} y={694} hoehe={176} />
      <Gaeste von={420} bis={1500} y={860} zahl={8} basis={400} />
      <Gaeste von={330} bis={1600} y={985} zahl={8} ab={8} basis={470} />
    </K.Saal>
  </Blick>
);
const NurAnders = () => (
  <Blick quer={[960, 480, 430]} hoch={[960, 520, 740]}>
    <K.Saal kette={false}>
      <P
        n="buergermeister"
        x={960}
        k={440}
        basis={1050}
        pose={tut(GESTE.hoch('rechts'), { ...REDET, lid: 0.2 }, 0.2, -5)}
      />
      <Mikrostaender x={1010} y={930} hoehe={400} neige={-6} />
    </K.Saal>
  </Blick>
);
const Einer = () => (
  <Blick quer={[960, 560, 600]} hoch={[960, 560, 900]} eng={[0.62, 960]}>
    <K.Innen>
      <P n="oma" x={620} k={470} basis={860} pose={tut({}, { ...ZWEIFEL, lid: 0.5 }, 0)} />
      <P n="lederfigur" x={860} k={500} basis={860} pose={tut(GESTE.arme_zu, MIES, 0)} />
      <P n="wirtin" x={1120} k={530} basis={860} pose={tut({}, { ...RUHIG, lid: 0.6 }, 0.3, 6)} />
      <P n="altenpfleger" x={1340} k={500} basis={860} pose={tut({}, BETRETEN, 0)} />
      <G.Wort ab={0.35} bis={0.85} text="klatsch" x={960} y={350} groesse={50} dreh={-6} />
      <G.Erst ab={1} bis={1.5}>
        <G.Wort ab={1} text="klatsch" x={960} y={350} groesse={50} dreh={-6} />
      </G.Erst>
    </K.Innen>
  </Blick>
);

/* ---------- 4. Das Buffet der Kulturen ---------- */

const Kulturen = () => (
  <Blick quer={[960, 640, 860]} hoch={[960, 580, 1000]} eng={[0.42, 960]}>
    <K.Saal>
      <N n="wirtin" x={620} y={960} basis={560} pose={tut(GESTE.arme_zu, ZWEIFEL, 0.7)} />
      <N n="lehrer" x={960} y={950} basis={560} pose={tut({}, SORGE, 0, 6)} />
      <N n="feuerwehrfrau" x={1330} y={955} basis={560} pose={tut({}, NEUGIER, -0.7)} />
      <K.Buffet y={1000} mass={0.94} />
    </K.Saal>
  </Blick>
);
const Schilderreihe = () => (
  <Blick quer={[850, 740, 300]} hoch={[880, 730, 500]}>
    <K.Saal kette={false}>
      <K.Buffet x={960} y={1010} mass={1.2} />
    </K.Saal>
  </Blick>
);
const OhneMayo = () => (
  <Blick quer={[960, 560, 560]} hoch={[960, 580, 880]} eng={[0.6, 960]}>
    <K.Saal>
      <P
        n="wirtin"
        x={1180}
        k={480}
        basis={1050}
        pose={tut(GESTE.zeigen('rechts'), { ...REDET, zorn: 0.6 }, -0.8, -4)}
      />
      <P n="lehrer" x={730} k={450} basis={1000} pose={tut({}, STAUNEN, 0.8, 4)} />
      <R.Tafel x={960} y={1100} b={1500} h={300} t={56} />
      <R.Schuessel x={790} y={774} mass={0.9} name="om" farbe="#2c5f94" />
      <R.Schuessel x={980} y={786} mass={0.95} mayo={false} name="ohne" farbe="#8c1f30" />
      <R.Schuessel x={1170} y={776} mass={0.9} name="om2" />
    </K.Saal>
  </Blick>
);
const ZweiKulturen = () => (
  <Blick quer={[960, 510, 280]} hoch={[960, 530, 460]}>
    <K.Saal kette={false}>
      <P
        n="lehrer"
        x={960}
        k={510}
        basis={1300}
        pose={tut({}, { ...LACHT, lid: -0.1, braue: 1 }, 0.3, -6)}
      />
    </K.Saal>
  </Blick>
);
const AmTopf = ({ offen, pose, miene, lehrer }) => (
  <K.Saal>
    <P n="lehrer" x={690} k={440} basis={1000} pose={lehrer} />
    <P
      n="feuerwehrfrau"
      x={1200}
      k={460}
      basis={1000}
      pose={pose ?? tut({}, miene, -0.7, -4)}
      haelt={offen && ding('links', R.DeckelForm, 1000, 0.72)}
    />
    <R.Tafel x={960} y={1100} b={1500} h={290} t={56} />
    <R.Topf x={950} y={790} mass={0.95} offen={offen} />
  </K.Saal>
);
const AusIhrerHeimat = () => (
  <Blick quer={[960, 580, 640]} hoch={[960, 580, 940]} eng={[0.6, 960]}>
    <AmTopf
      miene={{ ...ZWEIFEL, auf: 0.3, blick_y: 0.4 }}
      lehrer={tut(
        { oberarm_links: 40, unterarm_links: 30, oberarm_rechts: 12, unterarm_rechts: -80 },
        FREUDE,
        0.8,
        6,
      )}
    />
  </Blick>
);
const VanDaun = () => (
  <Blick quer={[1000, 500, 360]} hoch={[980, 520, 600]}>
    <K.Saal kette={false}>
      <P
        n="feuerwehrfrau"
        x={980}
        k={490}
        basis={1200}
        pose={tut(
          GESTE.huefte('links'),
          { ...REDET, zorn: 1, braue: -0.4, winkel: -0.7, auf: 0.75 },
          -0.8,
          -5,
        )}
      />
    </K.Saal>
  </Blick>
);
const Konflikte = () => (
  <Blick quer={[1010, 520, 420]} hoch={[980, 540, 640]}>
    <K.Saal kette={false}>
      <R.Liste
        x={960}
        y={580}
        mass={1.1}
        dreh={-3}
        zeilen={[['Daun: Konflikte'], ['im Herkunfts-'], ['gebiet!']]}
      />
      <R.Bleistift x={1052} y={606} mass={0.8} />
    </K.Saal>
  </Blick>
);
const DrehtSichUm = () => (
  <Blick quer={[960, 610, 300]} hoch={[960, 590, 460]}>
    <K.Saal kette={false}>
      <R.Tafel x={960} y={1140} b={1500} h={290} t={70} />
      <R.Topf
        x={960}
        y={810}
        mass={1.2}
        offen
        auge={G.useWert(0, (t) => G.zug(t, 0.6, 1.9, 1.3, 0))}
        lid={G.useWert(0, (t) => (t > 2.2 && t < 2.34 ? 1 : 0))}
      />
    </K.Saal>
  </Blick>
);
const WatOessDat = () => (
  <Blick quer={[960, 560, 560]} hoch={[960, 580, 900]} eng={[0.6, 960]}>
    <AmTopf
      offen
      pose={tut(hebt('links'), { ...STAUNEN, blick_y: 0.9 }, -0.4, 6)}
      lehrer={tut({}, { ...STAUNEN, blick_y: 0.8 }, 0.5, -5)}
    />
  </Blick>
);
const Schrompere = () => (
  <Blick quer={[960, 520, 480]} hoch={[960, 540, 800]} eng={[0.5, 960]}>
    <K.Saal>
      <P
        n="feuerwehrfrau"
        x={1190}
        k={500}
        basis={1080}
        blick="links"
        pose={seite({ kopf: 2 }, { ...RUHIG, lid: 0.35, auf: 0.3 })}
      />
      <P
        n="lehrer"
        x={730}
        k={470}
        basis={1080}
        pose={tut(GESTE.haende_am_mund, { ...FREUDE, braue: 1 }, 0.8, 8)}
      />
    </K.Saal>
  </Blick>
);

/* ---------- 5. Herr Thelen ---------- */

const IhrName = () => (
  <Blick quer={[960, 570, 660]} hoch={[960, 570, 940]} eng={[0.56, 960]}>
    <K.Innen>
      <P
        n="lehrer"
        x={720}
        k={450}
        basis={980}
        pose={tut(HAELT_VOR, { ...REDET, winkel: 0.8 }, 0.8, 4)}
      />
      <R.Liste ruecken x={730} y={790} mass={0.5} dreh={-4} />
      <P n="altenpfleger" x={1190} k={480} basis={980} pose={tut(HAELT_VOR, RUHIG, -0.7)} />
      <R.Teller x={1190} y={770} mass={0.95} art="nudeln" />
    </K.Innen>
  </Blick>
);
const Thelen = () => (
  <Blick quer={[960, 500, 320]} hoch={[960, 520, 520]}>
    <K.Innen banner={false}>
      <P
        n="altenpfleger"
        x={980}
        k={500}
        basis={1200}
        pose={tut({}, { ...RUHIG, auf: 0.35, lid: 0.12 }, -0.7)}
      />
    </K.Innen>
  </Blick>
);
const Dreimal = () => (
  <Blick quer={[960, 540, 440]} hoch={[960, 540, 640]}>
    <K.Innen banner={false}>
      <R.Liste
        x={960}
        y={560}
        mass={1.1}
        dreh={2}
        zeilen={[['Thelen (?)', 1], ['Täläään', 1], ['T. (Künstler)', 1], ['Thelen']]}
      />
      <R.Bleistift x={1000} y={666} mass={0.8} />
    </K.Innen>
  </Blick>
);
const Faszinierend = () => (
  <Blick quer={[930, 505, 270]} hoch={[930, 520, 440]}>
    <K.Saal kette={false}>
      <P
        n="lehrer"
        x={930}
        k={500}
        basis={1320}
        pose={tut({}, { ...FREUDE, braue: 1, lid: -0.2 }, 0.8, 7)}
      />
    </K.Saal>
  </Blick>
);
const Krank = () => (
  <Blick quer={[1000, 500, 230]} hoch={[975, 520, 400]}>
    <K.Innen banner={false}>
      <P
        n="altenpfleger"
        x={960}
        k={500}
        basis={1400}
        pose={tut({}, { lid: 0.3, winkel: 0.5, auf: 0.25, braue: 0.2 }, -0.6, 3)}
      />
    </K.Innen>
  </Blick>
);
const Fruehdienst = () => (
  <Blick quer={[960, 620, 860]} hoch={[960, 580, 1000]} eng={[0.66, 960]}>
    <K.Saal>
      <N n="buerger-5" x={420} y={860} basis={460} blick="rechts" pose={seite({}, RUHIG)} />
      <N n="direktorin" x={1500} y={870} basis={460} blick="links" pose={seite({}, RUHIG)} />
      <N
        n="altenpfleger"
        x={800}
        y={920}
        basis={640}
        blick="rechts"
        pose={seite({ kopf: -2 }, { ...RUHIG, auf: 0.2 })}
      />
      <N
        n="lehrer"
        x={1120}
        y={920}
        basis={640}
        blick="links"
        pose={seite({ oberarm_nah: 60, unterarm_nah: 50, hand_form_nah: 'zeigen' }, REDET)}
      />
      <K.Buffet y={1010} mass={0.86} hub={0} />
      <G.Regung
        um={[960, 968]}
        wie={(t) => ({ sy: t % 2.7 < 0.13 ? 0.08 : 1, x: 5 * Math.sin(Math.floor(t * 0.9) * 2) })}
      >
        <R.Augen x={960} y={968} paare={[[-14, 0, 0.9]]} />
      </G.Regung>
    </K.Saal>
  </Blick>
);
/** Unter der Decke. children: wer dort sitzt */
export const Unterm = ({ children, beine = true }) => (
  <>
    <Teil>
      <path d="M-300 -300H2300V1500H-300Z" fill="#0b1512" />
      <path d="M-300 820H2300V1500H-300Z" fill="#241a10" stroke="#0b1113" strokeWidth={5} />
      <path d="M-300 900H2300M-300 1010H2300" stroke="#0b1113" strokeWidth={4} />
      <path
        d="M-300 -300H2300V130Q960 250 -300 130Z"
        fill="#6b4424"
        stroke="#0b1113"
        strokeWidth={7}
      />
      <path d="M-300 90Q960 206 2300 90V130Q960 250 -300 130Z" fill="#45290f" />
    </Teil>
    {beine && (
      <>
        <R.Turnschuhe x={330} y={850} mass={0.7} hose="#23282d" />
        <R.Sandalen x={1620} y={850} mass={0.72} />
      </>
    )}
    {children}
    <Teil>
      <path
        d="M-300 -300H140Q250 400 90 1080H-300ZM2300 -300H1780Q1670 400 1830 1080H2300Z"
        fill="#e6dcc0"
        stroke="#0b1113"
        strokeWidth={7}
      />
      <path
        d="M60 -300H140Q250 400 90 1080H20Q170 400 60 -300ZM1860 -300H1780Q1670 400 1830 1080H1900Q1750 400 1860 -300Z"
        fill="#a89a74"
      />
    </Teil>
  </>
);
const DahinZurueck = () => (
  <Blick quer={[960, 700, 460]} hoch={[960, 690, 640]}>
    <K.Saal kette={false}>
      <R.Tafel x={960} y={960} b={1500} h={560} t={70} mass={1.02} hub={undefined} />
      <G.Regung um={[960, 968]} wie={(t) => ({ sy: G.zug(t, 0.15, 0.7, 0.02, 1), weg: t < 0.15 })}>
        <Teil x={960} y={968}>
          <path
            d="M-330 0Q-300 -330 -20 -366Q290 -330 340 0Z"
            fill="#0b1512"
            stroke="#0b1113"
            strokeWidth={7}
          />
        </Teil>
        <Klein x={960} y={950} bild="meckert_vorn" mass={1.05} />
        <Teil x={960} y={968}>
          <path
            d="M-350 4Q-320 -350 -20 -390Q310 -350 362 4L322 4Q280 -300 -20 -340Q-280 -300 -306 4Z"
            fill="#cbbf9c"
            stroke="#0b1113"
            strokeWidth={7}
          />
        </Teil>
      </G.Regung>
    </K.Saal>
  </Blick>
);
const InDenSpaetdienst = () => (
  <Blick quer={[960, 520, 560]} hoch={[960, 540, 880]} eng={[0.56, 960]}>
    <K.Saal>
      <P
        n="altenpfleger"
        x={760}
        k={500}
        basis={1000}
        pose={tut({}, { ...SORGE, auf: 0.35, blick_y: 1 }, 0.4, 8)}
      />
      <P
        n="lehrer"
        x={1180}
        k={470}
        basis={1000}
        pose={tut(GESTE.haende_am_mund, { ...STAUNEN, blick_y: 1 }, -0.4, -6)}
      />
      <R.Tafel x={960} y={1120} b={1500} h={300} t={60} />
      <R.Schuessel x={960} y={800} mass={0.9} name="sp" />
    </K.Saal>
  </Blick>
);
const NurNetter = () => (
  <Blick quer={[960, 720, 330]} hoch={[960, 720, 540]}>
    <Unterm beine={false}>
      <Klein x={960} y={900} bild="selbstzufrieden_vorn" mass={1.25} />
    </Unterm>
  </Blick>
);
const DeckeFaellt = () => (
  <Blick quer={[960, 800, 480]} hoch={[1090, 760, 880]}>
    <K.Saal kette={false}>
      <G.Regung
        um={[960, 990]}
        wie={(t) => ({ sy: 1 - 0.05 * Math.exp(-t * 3) * Math.cos(t * 17) })}
      >
        <R.Tafel x={960} y={990} b={1700} h={620} t={70} />
      </G.Regung>
      <R.Sandalen x={1090} y={1010} mass={0.8} />
      <G.Wort ab={0.12} text="flapp" hoch={[930, 780]} x={800} y={860} groesse={60} dreh={-8} />
    </K.Saal>
  </Blick>
);

const L = 'Lehrer';
const BM = 'Bürgermeister';
const FW = 'Feuerwehrfrau';
const AP = 'Altenpfleger';
export const TEIL1 = [
  {
    titel: 'Nachts am Bürgerhaus',
    bilder: [
      ['Totale', HausSchlaeft, 'Grillen. Das Bürgerhaus schläft.', []],
      ['Detail', SchildUndGriff, 'Das Schild „ZIEHEN“, darunter ein alter Griff.', []],
      ['Nah', SchattenFaellt, 'Ein Schatten fällt auf die Tür.', []],
      ['Detail', Ruckelt, 'Es ruckelt. Es ruckelt stärker.', []],
      ['Detail', Knack, 'Knack. Stille.', []],
      ['Halbtotale', FensterQuietscht, 'Irgendwo quietscht ein Fenster. Niemand zu sehen.', []],
    ],
  },
  {
    titel: 'Der Tatort',
    bilder: [
      ['Halbtotale', Tatort, 'Morgen. Wo der Griff war, sind zwei Löcher.', []],
      ['Halbnah', Beweis, 'Der Griff im Gefrierbeutel.', [[L, 'Beweisstück A.', 'feierlich']]],
      [
        'Halbnah',
        KeinerVonHier,
        'Er zeigt auf die Tür.',
        [[BM, 'Dat war keiner von hier. Jeder von hier weiß doch, wie die Tür geht.']],
      ],
      [
        'Großaufnahme',
        JederWeiss,
        'Blick auf die Tür, auf das Schild, in die Ferne.',
        [[L, 'Natürlich. Wie die Tür geht. Das weiß doch jeder.', 'dünn']],
      ],
      [
        'Halbnah, von unten',
        LangerPolizist,
        'Der Kleine schreibt mit.',
        [['Langer Polizist', 'Dann suchen wir einen Fremden.']],
      ],
      [
        'Nah',
        Entruestet,
        'Zeigefinger.',
        [
          [
            L,
            'So etwas sagt man nicht! Fremde gibt es nicht. Es gibt nur Menschen, die von woanders sind.',
            'entrüstet',
          ],
        ],
      ],
      [
        'Halbnah',
        AlleEinladen,
        'Pause. Dann strahlt er.',
        [[L, 'Und die laden wir jetzt alle ein.']],
      ],
    ],
  },
  {
    titel: 'Alle müssen kommen',
    bilder: [
      [
        'Halbnah',
        Gewonnen,
        'Haltestelle. Schneller Schnitt.',
        [[AP, 'Sie haben gewonnen.', 'liest']],
      ],
      ['Halbnah', Freibier, 'Kneipe.', [['lederfigur', 'Freibier.', 'liest']]],
      [
        'Detail',
        EsBrennt,
        'Auf dem Tisch in der Wache, daneben Helm und Handschuh.',
        [[FW, 'Es brennt. Samstag, 18 Uhr.', 'liest, aus dem Off']],
      ],
      [
        'Halbnah',
        FreeWlan,
        'Haltestelle, Abend.',
        [
          ['Crew 1', 'Free WLAN. Bro, das ist hundert Prozent eine Falle.'],
          ['Crew 5', 'Wie viel Balken?'],
        ],
      ],
      ['Detail', GleicherSatz, 'Unter jedem Brief derselbe Satz.', []],
      ['Totale', Samstagabend, 'Samstagabend. Banner über dem Eingang, keiner hat Lust.', []],
      ['Nah', Huefte, 'Jeder liest „ZIEHEN“ und drückt: Ellbogen, Hüfte, Kinderwagen.', []],
      [
        'Halbtotale',
        Bleistiftspitzer,
        'Der Lehrer steht mit dem Rücken zur Tür und spitzt den Bleistift. Er sieht nichts.',
        [],
      ],
      [
        'Halbnah',
        WoBrenntEt,
        'Sie kommt mit Schlauch.',
        [
          [FW, 'Wo brennt et?'],
          [L, 'In unseren Herzen!'],
        ],
      ],
      ['Großaufnahme', LangerBlick, 'Sie sieht ihn lange an.', []],
      [
        'Halbnah, Seite',
        Begegnung,
        '',
        [
          [AP, 'Was hab ich denn gewonnen?'],
          [L, 'Begegnung.'],
        ],
      ],
      [
        'Totale, von hinten',
        Rede,
        'Der Bürgermeister am Mikrofon.',
        [[BM, 'Liebe Einheimische, liebe Auswärtige, liebe … andere.']],
      ],
      [
        'Nah',
        NurAnders,
        '',
        [
          [
            BM,
            'Ich bin weit gereist. Vierzehn Länder! Immer dasselbe Hotel. Un ich kann sagen: Der Mensch ist überall gleich. Nur anders.',
          ],
        ],
      ],
      ['Halbnah, Gegenschuss', Einer, 'Einer klatscht. Es ist der Bürgermeister, aus dem Off.', []],
    ],
  },
  {
    titel: 'Das Buffet der Kulturen',
    bilder: [
      [
        'Totale',
        Kulturen,
        'Siebzehn Schüsseln Nudelsalat, ein Topf.',
        [[L, 'Das ist ja siebzehnmal dasselbe.', 'enttäuscht']],
      ],
      [
        'Detail, Fahrt',
        Schilderreihe,
        'Die Schilder stehen trotzdem: „Fern“, „Sehr fern“, „Scharf“.',
        [],
      ],
      [
        'Halbnah',
        OhneMayo,
        'Sie zeigt auf die eine Schüssel.',
        [['Wirtin', 'Der da ist ohne Mayo!', 'beleidigt']],
      ],
      ['Großaufnahme', ZweiKulturen, 'Er strahlt.', [[L, 'Zwei Kulturen!']]],
      [
        'Halbnah',
        AusIhrerHeimat,
        'Der einzige Topf. Es dampft.',
        [
          [L, 'Für Sie habe ich etwas ganz Besonderes. Aus Ihrer Heimat!'],
          [FW, 'Van Mehren?'],
          [L, 'Nein, nein. Viel weiter weg.'],
        ],
      ],
      ['Nah', VanDaun, '', [[FW, 'Van Daun? Möet dänne haan ech neüs ze doon!', 'empört']]],
      ['Detail', Konflikte, 'Er schreibt.', [[L, 'Konflikte im Herkunftsgebiet.']]],
      ['Detail', DrehtSichUm, 'Der Deckel ist ab. Etwas im Topf dreht sich langsam um.', []],
      [
        'Halbnah',
        WatOessDat,
        'Beide schauen hinein.',
        [
          [FW, 'Wat öess dat?'],
          [L, 'Das müssten Sie doch wissen!'],
          [FW, 'Ech hätt jeer Schrompere.'],
        ],
      ],
      [
        'Nah',
        Schrompere,
        '',
        [
          [L, 'Schrompere! Was für ein Klang! Welche Sprache ist das?', 'verzückt'],
          [FW, 'Dat öess van heij.'],
        ],
      ],
    ],
  },
  {
    titel: 'Herr Thelen',
    bilder: [
      [
        'Halbnah',
        IhrName,
        '',
        [
          [L, 'Und Sie sind?'],
          [AP, 'Thelen.'],
          [L, 'Ich meine Ihren richtigen Namen.'],
        ],
      ],
      [
        'Nah',
        Thelen,
        'Er bleibt freundlich.',
        [
          [AP, 'Thelen.'],
          [L, 'Und wie spricht man das bei Ihnen aus?'],
          [AP, 'Thelen.'],
        ],
      ],
      ['Detail', Dreimal, 'Der Lehrer notiert Fassungen.', []],
      [
        'Großaufnahme',
        Faszinierend,
        '',
        [
          [L, 'Und welche Feste feiert man bei Ihnen?'],
          [AP, 'Kirmes.'],
          [L, 'Faszinierend! Und was geschieht da?'],
        ],
      ],
      ['Großaufnahme', Krank, '', [[AP, 'Montags sind alle krank.']]],
      [
        'Totale',
        Fruehdienst,
        'Unter der Tischdecke zwei Augen.',
        [
          [L, 'Und wo kommen Sie eigentlich her?'],
          [AP, 'Vom Spätdienst.'],
          [L, 'Nein, ich meine: ursprünglich.'],
          [AP, 'Vom Frühdienst.'],
          [L, 'Man wird ja wohl noch fragen dürfen, wo einer wirklich herkommt!'],
        ],
      ],
      [
        'Nah, vom Boden',
        DahinZurueck,
        'Die Tischdecke hebt sich.',
        [['De biese Muff', 'Un dann schicken wir den dahin zurück.']],
      ],
      [
        'Halbnah, von oben hinab',
        InDenSpaetdienst,
        'Beide schauen nach unten.',
        [
          [AP, 'In den Spätdienst?'],
          [L, 'So habe ich das nicht gemeint!', 'erschrocken'],
        ],
      ],
      ['Nah, unterm Tisch', NurNetter, '', [['De biese Muff', 'Doch. Du sagst et nur netter.']]],
      ['Detail', DeckeFaellt, 'Der Lehrer lässt die Tischdecke schnell wieder fallen.', []],
    ],
  },
];
