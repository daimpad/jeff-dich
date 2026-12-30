import { Fragment } from 'react';
import { Img, staticFile } from 'remotion';
import { Element } from '../Element.jsx';
import { FLUSEN_BREIT, Zerstieben } from '../Muff.jsx';
import { Terminbild } from '../Terminbild.jsx';
import { Fundstueck } from '../fundstuecke.jsx';
import { poseFuerFrontal } from '../../../shared/brand/figuren/rigs/steuerung-frontal.js';
import { BETRETEN, FREUDE, GESTE, NEUGIER, STAUNEN, tut } from '../musikwettbewerb/bilder.jsx';
import { Sabberspur, Teil } from '../musikwettbewerb/requisiten.jsx';
import * as G from './gemeinsam.jsx';
import * as K from './kulissen.jsx';
import * as R from './requisiten.jsx';
import { Unterm } from './szenen-1.jsx';

/* Szenen 11 bis 14: alle schuld, unter uns, die Auflösung, der nächste Morgen */

const { Blick, N, P, PA, PD, A, D, Foto, Klein, Breit, Gaeste, ding, seite, hebt, HAELT_VOR } = G;
const { REDET, RUHIG, SORGE, STOLZ, LACHT, ZWEIFEL } = G;
const NACHT = 'steiningen_nacht';
const FotoNacht = (props) => <Foto licht={NACHT} {...props} />;
const sitzt = (n, miene, blick = 0, kopf = 0, mehr) => ({
  ...poseFuerFrontal(n, 'sitzen'),
  ...tut({}, miene, blick, kopf),
  ...mehr,
});

/* ---------- 11. Alle schuld ---------- */

const Platsch = () => {
  const { film, t } = G.useSpiel();
  return (
    <Blick quer={[830, 640, 560]} hoch={[820, 620, 860]}>
      <K.Saal>
        <Gaeste
          von={420}
          bis={1500}
          y={800}
          zahl={6}
          blick="vorn"
          ab={3}
          pose={tut({}, STAUNEN, 0)}
        />
        <K.Buffet kuhle={!film || t > 0.62} />
        <Klein
          wie={() => ({ dy: -720 * (1 - G.fall(t, 0.2, 0.42)) })}
          x={814}
          y={782}
          bild="meckert_vorn"
          mass={0.62}
        />
        {[
          [640, 560, 20],
          [710, 480, -30],
          [930, 470, 60],
          [1010, 560, 10],
          [590, 660, -50],
          [1050, 680, 40],
        ].map(([x, y, dreh]) => (
          <G.Regung
            key={x}
            wie={() => {
              const u = (t - 0.62) / 0.45;
              return {
                weg: u < 0,
                x: (u - 1) * (x - 814),
                y: (u - 1) * (y - 700) + 260 * (u - 1) * u,
                dreh: 0,
              };
            }}
          >
            <R.Nudel x={x} y={y} dreh={dreh} mass={1.3} />
          </G.Regung>
        ))}
        <G.Wort ab={0.62} text="platsch" hoch={[840, 400]} x={1060} y={450} groesse={76} dreh={8} />
      </K.Saal>
    </Blick>
  );
};
const JederFuerSich = () => (
  <Blick quer={[960, 590, 460]} hoch={[960, 580, 680]}>
    <K.Saal>
      <R.Schuessel x={960} y={900} mass={2.3} farbe="#8300E9" name="mf" kuhle />
      <Klein x={960} y={800} bild="meckert_vorn" mass={1.2} />
      <G.Regung wie={(t) => ({ y: -330 * (1 - G.fall(t, 0, 0.4)) })}>
        <R.Nudel x={975} y={468} mass={2} dreh={-14} />
      </G.Regung>
    </K.Saal>
  </Blick>
);
const LeereStuehle = () => (
  <Blick quer={[960, 620, 760]} hoch={[960, 600, 960]} eng={[0.66, 960]}>
    <K.Saal kette={false}>
      {['nachbar', 'wirtin', 'altenpfleger', 'lederfigur', 'oma', 'crew-1'].map((n, i) => (
        <N
          key={n}
          n={n}
          x={460 + i * 200}
          y={830}
          basis={540}
          pose={tut({}, { ...BETRETEN, lid: 0.1 }, i < 3 ? 0.4 : -0.4, 4)}
        />
      ))}
      {[470, 660, 850, 1040, 1230, 1420].map((x, i) => (
        <G.Eng key={x} x={x}>
          <R.Stuhl
            x={x}
            y={940 + (i % 2) * 24}
            mass={0.72}
            farbe={i % 3 ? '#1f6f66' : '#8c1f30'}
            dreh={(i % 3) - 1}
          />
        </G.Eng>
      ))}
    </K.Saal>
  </Blick>
);
const FuerDich = () => (
  <Blick quer={[960, 560, 540]} hoch={[960, 570, 820]} eng={[0.6, 960]}>
    <K.Saal>
      <P
        n="buergermeister"
        x={720}
        k={470}
        basis={1000}
        pose={tut(GESTE.haende_am_mund, { ...SORGE, auf: 0.2, blick_y: 0.3 }, 0.8, 5)}
      />
      <G.Eng x={1190}>
        <R.Schuessel x={1190} y={800} mass={1.5} farbe="#8300E9" name="mf2" kuhle />
      </G.Eng>
      <Klein x={1190} y={735} bild="selbstzufrieden_halb_links" mass={0.9} hm={0.85} />
      <G.Eng x={1190}>
        <R.Nudel x={1190 + 6} y={492} mass={1.4} dreh={-14} />
      </G.Eng>
    </K.Saal>
  </Blick>
);
const Widerlich = () => (
  <Blick quer={[960, 560, 540]} hoch={[960, 570, 820]} eng={[0.6, 960]}>
    <K.Saal>
      <P
        n="lehrer"
        x={740}
        k={450}
        basis={1000}
        pose={tut(
          { oberarm_links: 40, unterarm_links: 62, oberarm_rechts: 20, unterarm_rechts: 60 },
          { ...STAUNEN, zorn: 0.3 },
          0.8,
          -5,
        )}
      />
      <Klein x={1190} y={800} bild="meckert_halb_links" mass={0.95} />
      <G.Eng x={1190}>
        <R.Nudel x={1190 + 6} y={545} mass={1.4} dreh={-14} />
      </G.Eng>
      <G.Eng x={990}>
        <G.Regung
          um={[990, 600]}
          wie={(t) => ({
            x: G.zug(t, 0.4, 0.62, -120),
            dreh: G.zug(t, 0.4, 0.62, 22) + 2 * Math.sin(t * 23),
          })}
        >
          <R.Liste x={990} y={600} mass={0.42} dreh={-16} ruecken />
        </G.Regung>
      </G.Eng>
    </K.Saal>
  </Blick>
);
const DeineListe = () => (
  <Blick quer={[960, 610, 760]} hoch={[960, 610, 960]}>
    <K.Saal kette={false}>
      <R.Liste
        x={960}
        y={520}
        mass={0.86}
        dreh={3}
        zeilen={[['Thelen (?)'], ['Müller'], ['Die da hinten'], ['Allscheid']]}
      />
      <Klein x={960} y={1010} bild="selbstzufrieden_vorn" mass={0.95} />
    </K.Saal>
  </Blick>
);
const SiehtSieAn = () => (
  <Blick quer={[960, 480, 220]} hoch={[960, 490, 380]}>
    <K.Saal kette={false}>
      <P
        n="lehrer"
        x={960}
        k={480}
        basis={1350}
        pose={tut({}, { ...SORGE, blick_y: 0.35, lid: -0.1 }, 0.2, 3)}
      />
    </K.Saal>
  </Blick>
);
const Loescht = () => (
  <Blick quer={[960, 650, 500]} hoch={[960, 640, 700]}>
    <Unterm beine={false}>
      <R.InOut weg={G.useWert(true, (t) => t > 0.7)} x={960} y={650} mass={0.72} dreh={-7} />
    </Unterm>
  </Blick>
);
const Buendelbild = ({ x, y, breite }) => (
  <Img
    src={staticFile('figuren/gepaeck/tuchbuendel.svg')}
    style={{
      position: 'absolute',
      left: G.useEng(x) - breite / 2,
      bottom: 1080 - y,
      width: breite,
    }}
  />
);
const Buendel = () => (
  <Blick quer={[960, 600, 560]} hoch={[960, 580, 840]} eng={[0.6, 960]}>
    <K.Innen banner={false}>
      <Foto
        n="auswanderin"
        x={1180}
        y={1190}
        basis={1000}
        pose={tut({}, { ...SORGE, blick_y: 0.4 }, -0.5, 4)}
      />
      <Foto
        n="auswanderer"
        x={820}
        y={1180}
        basis={1000}
        pose={tut(
          { oberarm_links: 18, unterarm_links: 16 },
          { ...RUHIG, blick_y: 0.7, lid: 0.3 },
          0.4,
          6,
        )}
      />
      <G.Regung wie={(t) => ({ y: G.zug(t, 0.8, 1.7, 90) })}>
        <Buendelbild x={1010} y={880} breite={250} />
      </G.Regung>
    </K.Innen>
  </Blick>
);
const VanMehren = () => (
  <Blick quer={[960, 560, 560]} hoch={[1000, 570, 880]} eng={[0.7, 960]}>
    <K.Saal>
      <P
        n="feuerwehrfrau"
        x={960}
        k={470}
        basis={1000}
        pose={tut({}, { ...REDET, braue: 0, lid: 0.2, winkel: 0.1 }, 0.5, -3)}
      />
      <G.Eng x={1170}>
        <G.Regung wie={(t) => ({ y: -110 * (1 - G.fall(t, 0.08, 0.24)) })}>
          <R.Stuhl x={1220} y={890} mass={1.15} dreh={2} />
        </G.Regung>
      </G.Eng>
      <G.Wort ab={0.32} bis={1.4} text="tock" x={1180} y={520} groesse={54} dreh={7} />
    </K.Saal>
  </Blick>
);
const Schluckt = () => (
  <Blick quer={[960, 510, 250]} hoch={[960, 520, 420]}>
    <K.Innen banner={false}>
      <Foto
        n="auswanderer"
        x={960}
        y={1290}
        basis={1200}
        pose={tut({}, { ...SORGE, lid: 0.15, winkel: -0.1 }, -0.6, -3)}
      />
    </K.Innen>
  </Blick>
);
const Nachbardorf = () => (
  <Blick quer={[960, 520, 480]} hoch={[960, 550, 780]} eng={[0.58, 960]}>
    <K.Saal>
      <P
        n="altenpfleger"
        x={760}
        k={480}
        basis={1050}
        pose={tut(GESTE.hoch('rechts'), { ...REDET, lid: 0.3 }, 0.6, -4)}
      />
      <P
        n="wirtin"
        x={1160}
        k={510}
        basis={1050}
        pose={tut(GESTE.hoch('links'), { ...STOLZ, auf: 0.4 }, -0.6, 5)}
      />
    </K.Saal>
  </Blick>
);
const Angenehm = () => (
  <Blick quer={[660, 520, 480]} hoch={[660, 550, 780]} eng={[0.58, 660]}>
    <K.Ecke>
      <P
        n="tollenfigur"
        x={450}
        k={490}
        basis={1050}
        pose={tut(GESTE.arme_zu, { ...RUHIG, lid: 0.45, auf: 0.3 }, 0.6, 4)}
      />
      <P
        n="nachbar"
        x={860}
        k={490}
        basis={1050}
        pose={tut(GESTE.gruss('rechts'), { ...STOLZ, auf: 0.5 }, -0.7, 6)}
      />
    </K.Ecke>
  </Blick>
);
const OpaAuch = () => (
  <Blick quer={[960, 550, 520]} hoch={[960, 570, 820]} eng={[0.62, 960]}>
    <K.Innen>
      <P
        n="grossvater"
        x={1080}
        k={460}
        basis={1050}
        pose={tut(GESTE.hoch('links'), { ...STOLZ, lid: 0.2 }, 0, -5)}
      />
      <P
        n="kursjunge"
        x={800}
        k={555}
        basis={1150}
        pose={tut({}, { ...REDET, lid: 0.1 }, 0.5, -4)}
      />
    </K.Innen>
  </Blick>
);
const AlleVerhaftet = () => (
  <Blick quer={[960, 530, 580]} hoch={[960, 560, 860]} eng={[0.6, 960]}>
    <K.Saal>
      <P
        n="polizist-2"
        x={1130}
        k={400}
        basis={980}
        pose={tut(GESTE.zeigen('links'), REDET, 0.3, 4)}
      />
      <P
        n="polizist-1"
        x={790}
        k={530}
        basis={980}
        pose={tut(
          {
            oberarm_links: 20,
            unterarm_links: -80,
            oberarm_rechts: 14,
            unterarm_rechts: 100,
            hand_form: 'faust',
          },
          { ...SORGE, blick_y: 0.8 },
          0.2,
          6,
        )}
      />
      <G.Eng x={800}>
        <R.Liste x={800} y={795} mass={0.36} ruecken dreh={4} />
      </G.Eng>
    </K.Saal>
  </Blick>
);
const IchNicht = () => (
  <Blick quer={[960, 480, 340]} hoch={[960, 510, 560]}>
    <K.Saal>
      <P
        n="lehrer"
        x={960}
        k={480}
        basis={1150}
        pose={tut(GESTE.huefte('rechts'), { ...STOLZ, auf: 0.35 }, 0.3, -6)}
      />
    </K.Saal>
  </Blick>
);
const SCHENKEL = { oberarm_links: 9, unterarm_links: -24, oberarm_rechts: 9, unterarm_rechts: -24 };
const So = () => (
  <Blick quer={[960, 600, 640]} hoch={[960, 600, 1000]}>
    <K.Saal kette={false}>
      <P
        n="nachbar"
        x={960}
        k={430}
        basis={920}
        wie={(t, s) => G.schenkelschlag(t, s.ab(0) + 0.05)}
        pose={tut(SCHENKEL, { ...REDET, winkel: 0.1 }, 0)}
      />
      <G.Wort
        ab={(s) => s.ab(0)}
        text="SO."
        hoch={[960, 230]}
        x={1200}
        y={560}
        groesse={150}
        dreh={-4}
      />
    </K.Saal>
  </Blick>
);
const ZUGLEICH = (t, s) => G.schenkelschlag(t, s.ab(0) + 0.08);
const AlleSo = () => (
  <Blick quer={[960, 560, 860]} hoch={[960, 570, 1040]} eng={[0.6, 960]}>
    <K.Saal>
      <Gaeste
        von={330}
        bis={1590}
        y={740}
        zahl={11}
        blick="vorn"
        basis={440}
        wie={ZUGLEICH}
        pose={tut(SCHENKEL, REDET)}
      />
      <Gaeste
        von={390}
        bis={1530}
        y={820}
        zahl={9}
        ab={5}
        blick="vorn"
        basis={460}
        wie={ZUGLEICH}
        pose={tut(SCHENKEL, REDET)}
      />
      {[
        'crew-3',
        'lederfigur',
        'oma',
        'feuerwehrfrau',
        'altenpfleger',
        'tollenfigur',
        'wirtin',
        'crew-1',
      ].map((n, i) => (
        <N
          key={n}
          n={n}
          x={400 + i * 160}
          y={940}
          basis={500}
          wie={ZUGLEICH}
          pose={tut(SCHENKEL, REDET)}
        />
      ))}
      {[
        [420, 330, 70, -8, [780, 200]],
        [960, 290, 130, 3, [960, 300]],
        [1480, 340, 84, 7, [1140, 190]],
        [700, 420, 58, 5, [780, 420]],
        [1240, 430, 62, -6, [1140, 420]],
      ].map(([x, y, groesse, dreh, hoch]) => (
        <G.Wort
          key={x}
          ab={(s) => s.ab(0) + (x % 7) * 0.02}
          text="SO."
          hoch={hoch}
          x={x}
          y={y}
          groesse={groesse}
          dreh={dreh}
        />
      ))}
    </K.Saal>
  </Blick>
);
const KapitelNeun = () => (
  <Blick quer={[960, 560, 480]} hoch={[960, 560, 1050]}>
    <K.Saal kette={false}>
      <G.Heft
        x={960}
        y={560}
        mass={0.98}
        dreh={-2}
        kapitel="Kapitel neun"
        zeilen={['Jetzt gehen', 'sie. (1 Std.)']}
      />
    </K.Saal>
  </Blick>
);
const Hinaus = () => (
  <Blick quer={[960, 560, 800]} hoch={[960, 560, 1060]} eng={[0.62, 960]}>
    <K.Innen offen>
      <N n="baeuerin" x={900} y={700} basis={400} blick="hinten" />
      <N n="buerger-5" x={1010} y={710} basis={400} blick="hinten" />
      <N
        n="wirtin"
        wie={(t) => G.geht(t, -260, 4, undefined, 600)}
        x={700}
        y={930}
        basis={600}
        blick="rechts"
        pose={seite(
          { oberarm_nah: 40, unterarm_nah: 50, oberarm_fern: 40, unterarm_fern: 50 },
          RUHIG,
        )}
      />
      <G.Eng x={790}>
        <G.Regung wie={(t) => ({ x: -260 + 65 * t })}>
          <R.Schuessel frei x={790} y={705} mass={0.55} name="w" />
        </G.Regung>
      </G.Eng>
      <N
        n="oma"
        wie={(t) => G.geht(t, -260, 4, undefined, 600)}
        x={480}
        y={960}
        basis={600}
        blick="rechts"
        pose={seite(
          { oberarm_nah: 40, unterarm_nah: 50, oberarm_fern: 40, unterarm_fern: 50 },
          STOLZ,
        )}
      />
      <G.Eng x={570}>
        <G.Regung wie={(t) => ({ x: -260 + 65 * t })}>
          <R.Schuessel frei x={570} y={712} mass={0.55} farbe="#8300E9" name="o" />
        </G.Regung>
      </G.Eng>
      <N
        n="lederfigur"
        wie={(t) => G.geht(t, 200, 4, undefined, 600)}
        x={1210}
        y={950}
        basis={600}
        blick="links"
        pose={seite({ oberarm_nah: 60, unterarm_nah: 20 }, RUHIG)}
      />
      <N
        n="nachbar"
        wie={(t) => G.geht(t, 200, 4, undefined, 600)}
        x={1560}
        y={960}
        basis={600}
        blick="links"
        pose={seite({ oberarm_nah: 60, unterarm_nah: 20 }, RUHIG)}
      />
      <G.Eng x={1370}>
        <G.Regung wie={(t) => ({ x: 200 - 50 * t })}>
          <R.Bank x={1370} y={860} b={560} mass={0.9} />
        </G.Regung>
      </G.Eng>
    </K.Innen>
  </Blick>
);
const Schlagzeug = () => (
  <Blick quer={[960, 560, 640]} hoch={[960, 570, 900]} eng={[0.62, 960]}>
    <K.Saal kette={false}>
      <G.Regung
        wie={(t, s) => ({ x: 90 - (180 * t) / s.dauer, y: -9 * Math.abs(Math.sin(t * 4.4)) })}
      >
        <P
          n="schlagzeuger"
          wie={(t) => ({
            pose: {
              unterarm_links: 88 - 34 * Math.max(0, Math.sin(t * 15.7)),
              unterarm_rechts: 88 - 34 * Math.max(0, -Math.sin(t * 15.7)),
            },
          })}
          x={960}
          k={370}
          basis={800}
          pose={{
            ...tut(
              { oberarm_links: 62, unterarm_links: 88, oberarm_rechts: 62, unterarm_rechts: 88 },
              LACHT,
              0,
              5,
            ),
            instrument: 'stick',
            hand_form: 'faust',
          }}
        />
        <Element name="bassdrum" x={960} y={850} mass={1.5} />
        <P
          n="gitarrist"
          x={620}
          k={430}
          basis={860}
          blick="rechts"
          pose={seite({ oberarm_nah: 40, unterarm_nah: 30, kopf: 6 }, SORGE)}
        />
        <P
          n="bassistin"
          x={1310}
          k={470}
          basis={860}
          blick="links"
          pose={seite({ oberarm_nah: 40, unterarm_nah: 30, kopf: 6 }, SORGE)}
        />
      </G.Regung>
      <G.Wort
        ab={0.4}
        bis={1.4}
        text="ba-dumm"
        x={1190}
        y={330}
        groesse={58}
        hoch={[960, 270]}
        dreh={-4}
      />
      <G.Erst ab={2}>
        <G.Wort ab={2} text="ba-dumm" x={1190} y={330} groesse={58} hoch={[960, 270]} dreh={-4} />
      </G.Erst>
    </K.Saal>
  </Blick>
);
const Autoschluessel = () => (
  <Blick quer={[960, 500, 420]} hoch={[960, 530, 680]}>
    <K.Innen offen>
      <P
        n="buergermeister"
        x={960}
        k={480}
        basis={1050}
        pose={tut(GESTE.gruss('links'), { ...SORGE, auf: 0.45 }, 0.3, 6)}
      />
    </K.Innen>
  </Blick>
);

/* ---------- 12. Unter uns ---------- */

const LeererSaal = () => (
  <Blick quer={[960, 560, 900]} hoch={[1060, 560, 1040]} eng={[0.6, 1060]}>
    <K.Saal kette={false}>
      <Sabberspur x1={1090} x2={1380} y={862} dicke={9} />
      <Klein x={800} y={850} bild="selbstzufrieden_vorn" mass={0.42} hm={0.8} />
      <Breit x={1070} y={862} bild="gelangweilt_vorn" mass={0.52} hm={0.66} />
      <N n="lehrer" x={1500} y={880} basis={480} blick="links" pose={seite({ kopf: 6 }, SORGE)} />
      <G.Eng x={560}>
        <Fundstueck name="klopapier" x={560} y={930} mass={0.5} />
      </G.Eng>
      <G.Eng x={1250}>
        <R.Nudel x={1250} y={950} mass={0.9} dreh={20} />
      </G.Eng>
    </K.Saal>
  </Blick>
);
const WerKocht = () => (
  <Blick quer={[960, 660, 500]} hoch={[960, 640, 900]} eng={[0.62, 940]}>
    <K.Saal kette={false}>
      <Klein x={640} y={850} bild="selbstzufrieden_halb_rechts" mass={0.78} hm={0.75} />
      <Breit x={1160} y={870} bild="ratlos_halb_links" mass={0.76} hm={0.72} />
    </K.Saal>
  </Blick>
);
const KeinePizza = () => (
  <Blick quer={[960, 670, 420]} hoch={[960, 640, 860]}>
    <K.Saal kette={false}>
      <Breit x={960} y={850} bild="ratlos_vorn" mass={0.95} />
    </K.Saal>
  </Blick>
);
const PizzaIsVonHier = () => (
  <Blick quer={[960, 620, 300]} hoch={[960, 620, 500]}>
    <K.Saal kette={false}>
      <Klein x={960} y={850} bild="ertappt_vorn" mass={1.4} />
    </K.Saal>
  </Blick>
);
const Gewohnheit = () => (
  <Blick quer={[960, 510, 440]} hoch={[960, 540, 720]}>
    <K.Saal kette={false}>
      <P
        n="lehrer"
        x={960}
        k={470}
        basis={1080}
        pose={tut(hebt('links'), { ...NEUGIER, auf: 0.4 }, -0.5, 6)}
        haelt={{ hand: 'hand_links', inhalt: <R.Bleistift mass={0.62} x={0} y={-10} dreh={-30} /> }}
      />
    </K.Saal>
  </Blick>
);
const SchonImmer = () => (
  <Blick quer={[960, 670, 480]} hoch={[960, 650, 900]} eng={[0.6, 940]}>
    <K.Saal kette={false}>
      <Klein x={660} y={870} bild="meckert_vorn" mass={0.86} hm={0.72} />
      <Breit x={1190} y={850} bild="gelangweilt_vorn" mass={0.68} hm={0.78} />
    </K.Saal>
  </Blick>
);
const VonWeitWeg = () => (
  <Blick quer={[960, 640, 320]} hoch={[960, 630, 520]}>
    <K.Saal kette={false}>
      <Breit x={1060} y={850} bild="gelangweilt_halb_links" mass={1.25} />
    </K.Saal>
  </Blick>
);
const AuchSchuld = () => (
  <Blick quer={[960, 580, 620]} hoch={[960, 580, 900]} eng={[0.62, 960]}>
    <K.Saal kette={false}>
      <P
        n="lehrer"
        x={1210}
        k={420}
        basis={900}
        blick="links"
        pose={seite({ kopf: 12, oberarm_nah: 24, unterarm_nah: 80 }, REDET)}
      />
      <Klein x={760} y={870} bild="meckert_halb_rechts" mass={0.95} hm={0.75} />
    </K.Saal>
  </Blick>
);
const TuerInnen = () => (
  <Blick quer={[985, 470, 280]} hoch={[1000, 470, 400]}>
    <K.Innen />
  </Blick>
);
const BeideDruecken = () => (
  <Blick quer={[960, 520, 480]} hoch={[960, 530, 700]} eng={[0.8, 940]}>
    <K.Innen>
      <Sabberspur x1={1060} x2={1330} y={716} dicke={9} />
      <Breit
        wie={(t) => ({ quetsch: 1 - 0.09 * Math.abs(Math.sin(t * 2.6)) })}
        x={1090}
        y={712}
        bild="hinten"
        mass={0.44}
        hm={0.8}
      />
      <Klein
        wie={(t) => ({ quetsch: 1 + 0.12 * Math.sin(t * 9), dreh: 2 * Math.sin(t * 13) })}
        x={860}
        y={704}
        bild="hinten"
        mass={0.44}
      />
      <G.Wort
        ab={(s) => s.bis(0) + 0.15}
        text="hnnng"
        hoch={[900, 400]}
        x={830}
        y={400}
        groesse={42}
        dreh={-8}
      />
    </K.Innen>
  </Blick>
);
const ImmerZu = () => (
  <Blick quer={[960, 560, 580]} hoch={[960, 570, 860]} eng={[0.62, 960]}>
    <K.Innen>
      <Klein x={760} y={850} bild="ertappt_halb_rechts" mass={0.9} />
      <P
        n="lehrer"
        x={1200}
        k={430}
        basis={950}
        blick="links"
        pose={seite({ kopf: 8, oberarm_nah: 20, unterarm_nah: 70 }, { ...STOLZ, auf: 0.35 })}
      />
    </K.Innen>
  </Blick>
);
const Hinaussteigen = () => (
  <Blick quer={[1500, 420, 640]} hoch={[1560, 440, 760]}>
    <K.Innen
      fenster
      imFenster={
        <>
          <div
            style={{
              position: 'absolute',
              left: 1482,
              top: 192,
              width: 187,
              height: 262,
              overflow: 'hidden',
            }}
          >
            <div style={{ position: 'absolute', left: -1482, top: -192 }}>
              <N
                n="lehrer"
                x={1575}
                y={730}
                basis={620}
                wie={(t) => ({ dy: 14 * Math.sin(t * 5) * (t < 1.7) + G.zug(t, 1.7, 3, 0, 420) })}
                blick="hinten"
                pose={{ kopf: 8, oberarm_links: 40, oberarm_rechts: 40 }}
              />
            </div>
          </div>
          <G.Erst bis={1.7}>
            <R.Sandalen x={1575} y={640} mass={0.36} />
          </G.Erst>
          <G.Wort
            ab={0.3}
            bis={1.7}
            text="quiiietsch"
            hoch={[1580, 130]}
            x={1330}
            y={210}
            groesse={44}
            dreh={-9}
          />
        </>
      }
    />
  </Blick>
);

/* ---------- 13. Die Auflösung ---------- */

const REIHE = [
  ['nachbar', RUHIG, 0.6],
  ['lederfigur', RUHIG, -0.6],
  ['auswanderer', RUHIG, 0.6],
  ['feuerwehrfrau', LACHT, -0.6],
  ['oma', STOLZ, 0.4],
  ['tollenfigur', { ...RUHIG, lid: 0.5 }, 0.5],
  ['grossvater', STOLZ, 0.6],
  ['crew-1', NEUGIER, -0.6],
];
const EineBank = () => (
  <Blick quer={[960, 660, 800]} hoch={[960, 560, 1040]} eng={[0.44, 960]}>
    <K.Wiese>
      {REIHE.map(([n, miene, blick], i) => {
        const Wer = n === 'auswanderer' ? FotoNacht : A;
        return (
          <Wer key={n} n={n} basis={460} x={400 + i * 160} y={985} pose={sitzt(n, miene, blick)} />
        );
      })}
      <Fundstueck name="ente" x={560} y={1040} mass={0.45} hell={0.6} />
      <Fundstueck name="fischgraete" x={1300} y={1046} mass={0.5} hell={0.6} />
    </K.Wiese>
  </Blick>
);
const Kaemmt = () => (
  <Blick quer={[960, 480, 460]} hoch={[960, 520, 740]} eng={[0.62, 960]}>
    <K.Wiese bank={false}>
      <PA
        n="lederfigur"
        x={1290}
        k={520}
        basis={1000}
        pose={tut({}, { ...NEUGIER, auf: 0.2 }, -0.8, 5)}
      />
      <PA
        n="tollenfigur"
        x={850}
        k={510}
        basis={1000}
        pose={tut({}, { ...STOLZ, lid: 0.75 }, 0, 6)}
      />
      <PA
        n="grossvater"
        wie={(t) => ({
          pose: {
            oberarm_rechts: 86 + 9 * Math.sin(t * 3.4),
            unterarm_rechts: 62 - 16 * Math.sin(t * 3.4),
          },
        })}
        x={1090}
        k={490}
        basis={1000}
        pose={tut(
          { oberarm_rechts: 86, unterarm_rechts: 62, hand_form_rechts: 'faust' },
          { ...RUHIG, lid: 0.3, winkel: 0.5 },
          -0.8,
          -5,
        )}
        haelt={{
          hand: 'hand_rechts',
          inhalt: (
            <Teil mass={0.9} dreh={-30} x={-20} y={-20}>
              {R.KammForm}
            </Teil>
          ),
        }}
      />
    </K.Wiese>
  </Blick>
);
const WerIstGestorben = () => (
  <Blick quer={[960, 520, 480]} hoch={[960, 550, 780]} eng={[0.56, 960]}>
    <K.Wiese bank={false}>
      <FotoNacht
        n="auswanderer"
        x={740}
        y={1200}
        basis={1020}
        blick="rechts"
        pose={seite({ kopf: 3 }, { ...SORGE, auf: 0.3 })}
      />
      <PA
        n="oma"
        x={1180}
        k={510}
        basis={1020}
        blick="links"
        pose={seite({ kopf: 2 }, { ...STOLZ, auf: 0.35 })}
      />
    </K.Wiese>
  </Blick>
);
const Fruehschicht = () => (
  <Blick quer={[960, 510, 440]} hoch={[960, 540, 740]} eng={[0.56, 960]}>
    <K.Wiese bank={false}>
      <PA
        n="nachbar"
        x={760}
        k={500}
        basis={1050}
        pose={tut({}, { ...STAUNEN, auf: 0.4 }, 0.8, -5)}
      />
      <PA
        n="lederfigur"
        x={1160}
        k={490}
        basis={1050}
        pose={tut({}, { ...RUHIG, lid: 0.4, auf: 0.25 }, -0.8, 5)}
      />
    </K.Wiese>
  </Blick>
);
const InDenGinster = () => (
  <Blick quer={[520, 600, 860]} hoch={[430, 600, 960]}>
    <K.Haus nacht griff="weg" fenster="offen" ginster={false} kette>
      <G.Regung
        um={[400, 700]}
        wie={(t) => ({
          y: -330 * (1 - G.fall(t, 0.25, 0.4)),
          dreh: G.zug(t, 0.25, 0.65, -50) + 5 * Math.sin(t * 11) * (t > 0.8),
          weg: t < 0.25,
        })}
      >
        <R.Sandalen x={400} y={560} mass={0.55} dreh={172} />
      </G.Regung>
      <G.Regung
        um={[400, 960]}
        wie={(t) => ({ dreh: t > 0.6 ? 5 * Math.exp(-(t - 0.6) * 2.4) * Math.sin(t * 26) : 0 })}
      >
        <Element name="ginster" zeit="nacht" x={270} y={950} mass={1.3} />
      </G.Regung>
      <G.Regung
        um={[400, 960]}
        wie={(t) => ({ dreh: t > 0.6 ? 5 * Math.exp(-(t - 0.6) * 2.4) * Math.sin(t * 26) : 0 })}
      >
        <Element name="ginster" zeit="nacht" x={510} y={966} mass={1.45} spiegeln />
      </G.Regung>
      <G.Wort ab={0.62} text="raschel" hoch={[430, 740]} x={720} y={700} groesse={62} dreh={9} />
    </K.Haus>
  </Blick>
);
const StehtNichtImHeft = () => (
  <Blick quer={[960, 610, 660]} hoch={[960, 610, 900]} eng={[0.6, 960]}>
    <K.Wiese bank={false}>
      <PA
        n="physiklehrerin"
        x={790}
        k={470}
        basis={1050}
        pose={tut({}, { ...STAUNEN, auf: 0.3 }, 0.6, -4)}
      />
      <PA
        n="kursjunge"
        x={1140}
        k={590}
        basis={1150}
        pose={tut(hebt('rechts'), { ...ZWEIFEL, blick_y: 0.3, auf: 0.3 }, -0.6, 5)}
        haelt={ding('rechts', R.HeftForm, 1150, 0.95)}
      />
    </K.Wiese>
  </Blick>
);
const EinunddreissigJahre = () => (
  <Blick quer={[520, 520, 560]} hoch={[520, 560, 860]} eng={[0.56, 520]}>
    <K.Haus nacht griff="weg" fenster="offen" ginster={false}>
      <PA
        n="lehrer"
        x={330}
        k={480}
        basis={900}
        pose={tut({}, { ...REDET, winkel: 0, braue: 0.8 }, 0.8, 7)}
      />
      <G.Eng x={240}>
        <Element name="ginster" zeit="nacht" x={240} y={900} mass={1.45} />
      </G.Eng>
      <G.Eng x={460}>
        <Element name="ginster" zeit="nacht" x={460} y={920} mass={1.4} spiegeln />
      </G.Eng>
      <PA
        n="buergermeister"
        x={800}
        k={510}
        basis={950}
        blick="links"
        pose={seite({ kopf: 4 }, { ...STAUNEN, auf: 0.3 })}
      />
    </K.Haus>
  </Blick>
);
const Gabel = () => (
  <Blick quer={[960, 620, 360]} hoch={[1035, 600, 1100]}>
    <K.Wiese bank={false}>
      <Teil>
        <path d="M-300 600H2300V1500H-300Z" fill="#a5713c" stroke="#0b1113" strokeWidth={6} />
        <path
          d="M-300 680Q900 660 2300 690M-300 800Q900 780 2300 812"
          fill="none"
          stroke="#6b4424"
          strokeWidth={5}
        />
      </Teil>
      <R.Teller x={900} y={650} mass={1.5} />
      <G.Regung
        um={[1170, 690]}
        wie={(t) => ({
          x: G.zug(t, 0.1, 1.4, 70),
          y: G.zug(t, 0.1, 1.4, -170),
          dreh: G.zug(t, 0.1, 1.4, 24),
        })}
      >
        <Teil x={1170} y={690} dreh={62}>
          <path
            d="M-9 130L9 130L8 10Q26 -4 26 -30L27 -86L15 -86L14 -36L6 -36L6 -88L-6 -88L-6 -36L-14 -36L-15 -86L-27 -86L-26 -30Q-26 -4 -8 10Z"
            fill="#c9cfca"
            stroke="#0b1113"
            strokeWidth={6}
            strokeLinejoin="round"
          />
        </Teil>
      </G.Regung>
      <G.Wort ab={1.4} text="tick" hoch={[1200, 540]} x={1230} y={560} groesse={34} dreh={6} />
    </K.Wiese>
  </Blick>
);
const WoGefunden = () => (
  <Blick quer={[960, 560, 600]} hoch={[1010, 560, 880]}>
    <K.Wiese bank={false}>
      <PA
        n="physiklehrerin"
        x={940}
        k={510}
        basis={1050}
        pose={tut(hebt('links'), { ...NEUGIER, auf: 0.4, winkel: 0 }, 0.6, -4)}
        haelt={ding('links', R.BeutelForm, 1050, 0.7)}
      />
    </K.Wiese>
  </Blick>
);
const Oh = () => (
  <Blick quer={[400, 485, 210]} hoch={[400, 495, 360]}>
    <K.Haus nacht griff="weg" fenster="offen" ginster={false}>
      <PA
        n="lehrer"
        x={400}
        k={485}
        basis={1350}
        pose={tut({}, { braue: 1, lid: -0.2, auf: 0.35, rund: 0.9 }, 0.1)}
      />
    </K.Haus>
  </Blick>
);
const Zugezogen = () => (
  <Blick quer={[960, 570, 680]} hoch={[960, 570, 900]} eng={[0.6, 960]}>
    <K.Wiese bank={false}>
      <PA
        n="polizist-2"
        x={1130}
        k={400}
        basis={980}
        pose={tut(GESTE.hand_am_mund, { ...REDET, winkel: 0 }, -0.6, 5)}
      />
      <PA
        n="polizist-1"
        x={790}
        k={530}
        basis={980}
        pose={tut(
          {
            oberarm_links: 20,
            unterarm_links: -80,
            oberarm_rechts: 14,
            unterarm_rechts: 100,
            hand_form: 'faust',
          },
          { ...ZWEIFEL, auf: 0.3 },
          0.7,
          -6,
        )}
      />
      <G.Eng x={800}>
        <R.Liste
          x={800}
          y={800}
          mass={0.42}
          dreh={4}
          titel="Verhaftet"
          zeilen={[['Thelen', 1], ['Müller', 1], ['Opa', 1], ['Lehrer']]}
        />
      </G.Eng>
    </K.Wiese>
  </Blick>
);
const AufDieSchuhe = () => (
  <Blick quer={[960, 560, 600]} hoch={[960, 570, 900]} eng={[0.56, 960]}>
    <K.Wiese bank={false}>
      {['wirtin', 'altenpfleger', 'oma', 'feuerwehrfrau', 'lederfigur'].map((n, i) => (
        <PA
          key={n}
          n={n}
          x={500 + i * 230}
          k={470 + (i % 2) * 24}
          basis={860}
          pose={tut(
            i % 2 ? GESTE.arme_zu : {},
            { ...BETRETEN, blick_y: 1, lid: 0.45 },
            i < 2 ? -0.3 : 0.3,
            i % 2 ? 6 : -6,
          )}
        />
      ))}
    </K.Wiese>
  </Blick>
);
const AusMayen = () => (
  <Blick quer={[960, 510, 480]} hoch={[960, 540, 800]} eng={[0.56, 960]}>
    <K.Wiese bank={false}>
      <PA
        n="buergermeister"
        x={740}
        k={510}
        basis={1050}
        pose={tut(
          { oberarm_rechts: 10, unterarm_rechts: -30 },
          { ...BETRETEN, auf: 0.3, blick_y: 0.3 },
          0.7,
          6,
        )}
      />
      <PA
        n="lehrer"
        x={1170}
        k={470}
        basis={1050}
        pose={tut(GESTE.gruss('links'), { ...REDET, zorn: 0.3, auf: 0.8 }, -0.8, -5)}
      />
    </K.Wiese>
  </Blick>
);
/** Zusatz aus der Witzprüfung: Jetzt fragt das Dorf */
const WasIsstMan = () => (
  <Blick quer={[960, 530, 500]} hoch={[960, 550, 800]} eng={[0.56, 960]}>
    <K.Wiese bank={false}>
      <PA
        n="wirtin"
        x={750}
        k={490}
        basis={1030}
        blick="rechts"
        pose={seite({ kopf: 5, oberarm_nah: 40, unterarm_nah: 60 }, NEUGIER)}
      />
      <PA
        n="lehrer"
        x={1170}
        k={470}
        basis={1050}
        blick="links"
        pose={seite({ kopf: 2 }, { ...REDET, winkel: 0, auf: 0.3 })}
      />
    </K.Wiese>
  </Blick>
);
const Mit = () => (
  <Blick quer={[960, 500, 220]} hoch={[960, 515, 380]}>
    <K.Wiese bank={false}>
      <PA
        n="lehrer"
        x={960}
        k={505}
        basis={1300}
        pose={tut({}, { ...BETRETEN, auf: 0.18, lid: 0.35, blick_y: 0.6 }, -0.6, 8)}
      />
    </K.Wiese>
  </Blick>
);
const Raunen = () => (
  <Blick quer={[960, 540, 560]} hoch={[960, 560, 860]} eng={[0.5, 960]}>
    <K.Wiese bank={false}>
      {['altenpfleger', 'oma', 'feuerwehrfrau', 'tollenfigur', 'nachbarin'].map((n, i) => (
        <PA
          key={n}
          n={n}
          x={500 + i * 230}
          k={470 + (i % 2) * 24}
          basis={860}
          pose={tut(i % 2 ? GESTE.hand_am_mund : {}, STAUNEN, i < 2 ? 0.8 : -0.8, i % 2 ? 7 : -7)}
        />
      ))}
      <G.Wort ab={0.2} text="raun" hoch={[800, 270]} x={620} y={330} groesse={54} dreh={-7} />
      <G.Wort ab={0.6} text="raun" hoch={[1110, 300]} x={1310} y={330} groesse={44} dreh={6} />
    </K.Wiese>
  </Blick>
);
const KapitelEins = () => (
  <Blick quer={[960, 600, 660]} hoch={[960, 600, 1000]} eng={[0.62, 960]}>
    <K.Wiese bank={false}>
      <PA
        n="crew-3"
        x={650}
        k={560}
        basis={1000}
        pose={tut({}, { ...SORGE, lid: 0.2, auf: 0.3 }, 0.8, 5)}
      />
      <PA
        n="kursjunge"
        x={930}
        k={600}
        basis={1080}
        pose={tut(hebt('links'), { ...REDET, winkel: 0.8, blick_y: -0.4 }, 0.7, 4)}
        haelt={ding('links', R.HeftForm, 1080, 1)}
      />
      <PA
        n="lehrer"
        x={1270}
        k={440}
        basis={1000}
        pose={tut({}, { ...SORGE, blick_y: 0.6, winkel: 0.1 }, -0.8, -6)}
      />
    </K.Wiese>
  </Blick>
);
const Fuehrt = () => (
  <Blick quer={[1160, 600, 760]} hoch={[1200, 600, 960]} eng={[0.8, 1200]}>
    <K.Haus nacht griff="weg" kette ginster={false}>
      <A
        n="lehrer"
        x={1020}
        y={970}
        basis={640}
        blick="rechts"
        pose={seite({ oberarm_nah: 30, unterarm_nah: 30, kopf: -3 }, { ...ZWEIFEL, auf: 0.3 })}
      />
      <A
        n="kind-2"
        x={1170}
        y={985}
        basis={640}
        pose={tut(GESTE.zeigen('links'), { ...REDET, lid: 0.2 }, -0.6, -4)}
      />
    </K.Haus>
  </Blick>
);
const DaStehtZiehen = () => (
  <Blick quer={[1330, 540, 330]} hoch={[1240, 540, 720]}>
    <K.Haus nacht griff="weg">
      <PA
        n="lehrer"
        wie={(t) => ({ dx: 16 * Math.max(0, Math.sin(t * 7)) })}
        x={1130}
        k={560}
        basis={820}
        blick="rechts"
        pose={seite({ oberarm_nah: 92, unterarm_nah: 4, kopf: -2 }, { ...ZWEIFEL, zorn: 0.2 })}
      />
    </K.Haus>
  </Blick>
);
const StemmtSich = () => (
  <Blick quer={[960, 540, 400]} hoch={[960, 540, 600]}>
    <K.Innen banner={false}>
      <Klein
        wie={(t) => ({ quetsch: 1 + 0.09 * Math.sin(t * 19), dreh: 3 * Math.sin(t * 13) })}
        x={960}
        y={690}
        bild="meckert_vorn"
        mass={0.72}
      />
      <G.Wort text="hnnnnng" hoch={[960, 350]} x={1100} y={420} groesse={44} dreh={8} />
      <Teil>
        <path
          d="M818 560l-30 -14M812 600h-34M1108 560l30 -14M1114 600h34"
          stroke="#E9B628"
          strokeWidth={9}
          strokeLinecap="round"
          fill="none"
        />
      </Teil>
    </K.Innen>
  </Blick>
);
const Rechnet = () => (
  <Blick quer={[960, 470, 420]} hoch={[960, 510, 700]}>
    <K.Haus nacht griff="weg" ginster={false}>
      <PA
        n="physiklehrerin"
        x={960}
        k={500}
        basis={1100}
        pose={tut(GESTE.hand_am_mund, { ...NEUGIER, blick_y: -0.7, lid: 0.15 }, 0.7, 4)}
      />
      <G.Wort ab={0.9} text="F = m · a" hoch={[960, 240]} x={1140} y={330} groesse={48} dreh={-5} />
    </K.Haus>
  </Blick>
);
const AlleSchieben = () => {
  const druckt = { oberarm_nah: 84, unterarm_nah: 8, oberarm_fern: 78, unterarm_fern: 10, kopf: 6 };
  return (
    <Blick quer={[1000, 620, 860]} hoch={[1070, 600, 1000]} eng={[0.8, 1200]}>
      <K.Haus nacht griff="weg" kette ginster={false}>
        {[
          'tollenfigur',
          'oma',
          'crew-1',
          'feuerwehrfrau',
          'lederfigur',
          'nachbar',
          'physiklehrerin',
          'lehrer',
        ].map((n, i) => (
          <A
            key={n}
            n={n}
            x={230 + i * 118}
            y={960 + (i % 2) * 34}
            basis={600}
            blick="rechts"
            wie={(t) => ({ dx: 20 * Math.max(0, Math.sin(t * 5.2 - i * 0.12)) })}
            pose={seite(druckt, { ...SORGE, zorn: 0.5, winkel: 0 })}
          />
        ))}
      </K.Haus>
    </Blick>
  );
};
/** Der Muff, breit gedrückt: b und h strecken ihn */
const Platt = ({ x, y, b, h, dreh = 0, mass = 0.7, bild = 'ertappt_vorn' }) => (
  <div
    style={{
      position: 'absolute',
      left: 0,
      top: 0,
      transformOrigin: `${x}px ${y}px`,
      transform: `rotate(${dreh}deg) scale(${b}, ${h})`,
    }}
  >
    <G.MuffFrei x={x} y={y} mass={mass} bild={bild} />
  </div>
);
const TuerFliegtAuf = () => {
  const { film, t } = G.useSpiel();
  const auf = !film || t > 0.4;
  const wackelt = film && auf ? 12 * Math.exp(-(t - 0.4) * 4) * Math.sin(t * 40) : 0;
  return (
    <Blick quer={[860, 470 + wackelt, 640]} hoch={[770, 500 + wackelt, 1080]}>
      <K.Innen offen={auf} banner={false}>
        {auf ? (
          <G.Regung wie={() => ({ x: G.zug(t, 0.4, 0.52, 380), y: G.zug(t, 0.4, 0.52, 90) })}>
            <Platt x={560} y={600} b={1.35} h={1.1} dreh={-5} mass={0.72} />
          </G.Regung>
        ) : (
          <Klein
            wie={() => ({ quetsch: 1 + 0.09 * Math.sin(t * 19) })}
            x={960}
            y={690}
            bild="meckert_vorn"
            mass={0.72}
          />
        )}
        <G.Erst ab={0.4} bis={1.1}>
          <Teil>
            <path
              d="M330 330l-60 -50M560 230v-70M760 250l40 -60M320 560l-70 20"
              stroke="#E9B628"
              strokeWidth={12}
              strokeLinecap="round"
              fill="none"
            />
          </Teil>
        </G.Erst>
        <G.Erst ab={0.4}>
          <G.Wort ab={0.4} text="RUMMS" hoch={[770, 160]} x={960} y={240} groesse={92} dreh={-5} />
          <N n="lehrer" x={910} y={690} basis={400} pose={tut(GESTE.jubel, STAUNEN, 0, 6)} />
          <N
            n="lederfigur"
            x={1040}
            y={700}
            basis={400}
            pose={tut({ oberarm_links: 80, unterarm_links: 20 }, LACHT, -0.4)}
          />
        </G.Erst>
      </K.Innen>
    </Blick>
  );
};
const Fussmatte = () => (
  <Blick quer={[960, 800, 440]} hoch={[960, 760, 800]}>
    <K.Innen offen banner={false}>
      <G.Regung
        um={[960, 960]}
        wie={(t) => ({ sy: 1 + 0.12 * Math.cos(t * 16), x: 9 * Math.sin(t * 8) })}
      >
        <Platt x={960} y={960} b={1.9} h={0.42} mass={1.05} />
      </G.Regung>
      <N
        n="nachbar"
        wie={(t) => ({ dx: 34 * Math.sin(t * 8) })}
        x={960}
        y={900}
        basis={1500}
        pose={{ kopf: 0 }}
      />
      <G.Wort ab={0.25} text="schrubb" hoch={[1065, 600]} x={1230} y={760} groesse={54} dreh={8} />
      <G.Wort ab={0.65} text="schrubb" hoch={[810, 500]} x={690} y={730} groesse={42} dreh={-8} />
    </K.Innen>
  </Blick>
);
const JeffDich = () => {
  const s = G.useSpiel();
  const platzt = s.bis(0) + 0.25;
  return (
    <Blick quer={[960, 560, 600]} hoch={[960, 580, 900]} eng={[0.6, 960]}>
      <K.Innen offen banner={false}>
        <P
          n="saengerin"
          x={1210}
          k={440}
          basis={960}
          pose={tut(GESTE.winken('links'), { ...STOLZ, auf: 0.4 }, -0.7, 9)}
        />
        <G.Eng x={760}>
          <Zerstieben
            x={760}
            y={800}
            mass={0.9}
            alter={s.film ? s.t - platzt : 0.4}
            richtung={[-320, -140]}
          />
        </G.Eng>
        {s.film && s.t < platzt && (
          <Klein
            wie={(t) => ({ dreh: 3 * Math.sin(t * 31) * G.zug(t, 0.4, platzt) })}
            x={760}
            y={800}
            bild="ertappt_halb_rechts"
            mass={0.9}
          />
        )}
      </K.Innen>
    </Blick>
  );
};
const StecktFest = () => (
  <Blick quer={[400, 520, 560]} hoch={[400, 540, 960]}>
    <K.Haus nacht griff="weg" fenster="offen">
      <G.Breit
        wie={(t) => ({ quetsch: 1 + 0.05 * Math.sin(t * 7), dreh: 2.5 * Math.sin(t * 3.4) })}
        x={400}
        y={668}
        bild="ratlos_vorn"
        mass={0.76}
      />
      <Teil>
        <path
          d="M140 470l-46 -12M140 530h-50M660 470l46 -12M660 530h50"
          stroke="#E9B628"
          strokeWidth={9}
          strokeLinecap="round"
          fill="none"
        />
      </Teil>
    </K.Haus>
  </Blick>
);
const DenktZuViel = () => {
  const { film, t } = G.useSpiel();
  return (
    <Blick quer={[440, 520, 640]} hoch={[430, 540, 960]}>
      <K.Haus nacht griff="weg" fenster="offen">
        <Zerstieben
          x={400}
          y={560}
          mass={0.95}
          alter={film ? t - 1.5 : 0.42}
          richtung={[260, -160]}
          farben={FLUSEN_BREIT}
        />
        {film && t < 1.5 && (
          <G.Breit
            wie={() => ({
              quetsch: 1 + 0.02 * t * Math.sin(t * 40),
              dreh: 1.6 * t * Math.sin(t * 33),
            })}
            x={400}
            y={668}
            bild="ratlos_vorn"
            mass={0.76}
          />
        )}
        <G.Wort ab={1.5} text="pfff" hoch={[430, 160]} x={690} y={300} groesse={74} dreh={7} />
      </K.Haus>
    </Blick>
  );
};
const ReinUndRaus = () => (
  <Blick quer={[1250, 560, 820]} hoch={[1250, 580, 960]}>
    <K.Haus nacht offen kette ginster={false}>
      <G.Regung
        um={[1250, 830]}
        wie={(t) => ({
          mass: 0.86 + 0.14 * Math.cos(t * 3.8),
          y: -10 * Math.abs(Math.sin(t * 7.6)),
        })}
      >
        <A n="lehrer" x={1250} y={880} basis={560} pose={tut(GESTE.jubel, LACHT, 0, 5)} />
      </G.Regung>
      <A n="kind-2" x={960} y={960} basis={600} blick="rechts" pose={seite({}, STOLZ)} />
      <A n="altenpfleger" x={1560} y={960} basis={600} blick="links" pose={seite({}, LACHT)} />
    </K.Haus>
  </Blick>
);
const Bratkartoffeln = () => (
  <Blick quer={[960, 540, 560]} hoch={[960, 570, 860]} eng={[0.52, 960]}>
    <K.Wiese bank={false}>
      <PA
        n="feuerwehrfrau"
        x={650}
        k={490}
        basis={980}
        pose={tut({}, { ...ZWEIFEL, lid: 0.3 }, 0.8, 4)}
      />
      <PA
        n="lehrer"
        x={960}
        k={440}
        basis={980}
        pose={tut(HAELT_VOR, { ...FREUDE, auf: 0.7 }, 0.6, 5)}
      />
      <R.Teller x={960} y={775} mass={1.15} />
      <PA
        n="physiklehrerin"
        x={1280}
        k={480}
        basis={980}
        pose={tut({}, { ...RUHIG, auf: 0.2, lid: 0.25 }, -0.8, -5)}
      />
    </K.Wiese>
  </Blick>
);

/* ---------- 14. Am nächsten Morgen ---------- */

const RichtigRum = () => (
  <Blick quer={[1120, 560, 700]} hoch={[1060, 580, 980]}>
    <K.Haus griff="neu">
      <D
        n="buergermeister"
        x={900}
        y={980}
        basis={860}
        pose={tut(
          { ...hebt('rechts'), oberarm_links: 42, unterarm_links: -96 },
          { ...STOLZ, auf: 0.4 },
          0.5,
          -4,
        )}
        haelt={ding('rechts', R.SchraubenzieherForm, 860, 1.1)}
      />
      <Fundstueck name="fischgraete" x={700} y={1010} mass={0.45} />
    </K.Haus>
  </Blick>
);
const STOESSE = [0.8, 1.7, 2.6];
const Bumm = () => {
  const druckt = { oberarm_nah: 84, unterarm_nah: 8, oberarm_fern: 78, unterarm_fern: 10, kopf: 6 };
  return (
    <Blick quer={[1010, 610, 880]} hoch={[1080, 600, 1040]} eng={[0.8, 1200]}>
      <K.Haus griff="neu" ginster={false}>
        {['bauer', 'oma', 'nachbar', 'lederfigur', 'wirtin', 'feuerwehrfrau'].map((n, i) => (
          <D
            key={n}
            n={n}
            x={320 + i * 142}
            y={960 + (i % 2) * 34}
            basis={600}
            blick="rechts"
            wie={(t) => ({
              dx: STOESSE.reduce(
                (x, ab) => x + 30 * G.zug(t, ab - 0.3, ab) * (1 - G.zug(t, ab, ab + 0.35)),
                -12,
              ),
            })}
            pose={seite(druckt, { ...ZWEIFEL, zorn: 0.3 })}
          />
        ))}
        <G.Wort ab={0.8} text="bumm" hoch={[1080, 230]} x={1250} y={330} groesse={96} dreh={-6} />
        <G.Wort ab={1.7} text="bumm" hoch={[1240, 340]} x={1420} y={440} groesse={62} dreh={7} />
        <G.Wort ab={2.6} text="bumm" hoch={[930, 340]} x={1090} y={440} groesse={54} dreh={4} />
      </K.Haus>
    </Blick>
  );
};
const LiestZiehen = () => (
  <Blick quer={[1270, 530, 420]} hoch={[1190, 540, 760]}>
    <K.Haus griff="neu">
      <PD
        n="lehrer"
        wie={(t) => ({ dx: G.zug(t, 1.5, 1.9, 0, -34) })}
        x={1090}
        k={520}
        basis={900}
        blick="rechts"
        pose={seite({ oberarm_nah: 70, unterarm_nah: 24, kopf: -2 }, { ...NEUGIER, auf: 0.2 })}
      />
    </K.Haus>
  </Blick>
);
const KommtRein = () => (
  <Blick quer={[1250, 560, 640]} hoch={[1250, 580, 860]}>
    <K.Haus offen griff="neu">
      <D
        n="lehrer"
        x={1250}
        y={872}
        basis={580}
        pose={tut(
          { oberarm_links: 78, unterarm_links: 24, oberarm_rechts: 78, unterarm_rechts: 24 },
          LACHT,
          0,
          4,
        )}
      />
    </K.Haus>
  </Blick>
);
const SehenDieTuerAn = () => (
  <Blick quer={[620, 540, 520]} hoch={[660, 560, 820]} eng={[0.56, 660]}>
    <K.Haus griff="neu" ginster={false}>
      {['oma', 'nachbar', 'wirtin', 'lederfigur'].map((n, i) => (
        <PD
          key={n}
          n={n}
          x={300 + i * 240}
          k={480 + (i % 2) * 20}
          basis={920}
          pose={tut(i === 2 ? GESTE.arme_zu : {}, { ...ZWEIFEL, lid: 0.15 }, 0.9, i % 2 ? 5 : -4)}
        />
      ))}
    </K.Haus>
  </Blick>
);
const Reihe = () => (
  <Blick quer={[850, 640, 840]} hoch={[560, 600, 1040]} eng={[0.6, 500]}>
    <K.Haus
      griff="neu"
      fenster="offen"
      ginster={false}
      drinnen={
        <D
          n="altenpfleger"
          wie={(t) => ({ dy: G.zug(t, 1, 2.6, 0, 300) })}
          x={400}
          y={800}
          basis={600}
          blick="hinten"
          pose={{ kopf: 8, oberarm_links: 40, oberarm_rechts: 40 }}
        />
      }
    >
      <G.Erst bis={1}>
        <R.Sandalen x={400} y={770} mass={0.34} hose="#e8e4d6" />
      </G.Erst>
      {['oma', 'wirtin', 'lederfigur', 'nachbar', 'feuerwehrfrau', 'crew-1'].map((n, i) => (
        <Fragment key={n}>
          <D
            n={n}
            wie={(t, s) => G.geht(t, 110, s.dauer + 0.3, undefined, 540)}
            x={620 + i * 178}
            y={985}
            basis={540}
            blick="links"
            pose={seite(
              { oberarm_nah: 40, unterarm_nah: 50, oberarm_fern: 40, unterarm_fern: 50 },
              i % 2 ? RUHIG : STOLZ,
            )}
          />
          <G.Eng x={620 + i * 178}>
            <G.Regung wie={(t, s) => ({ x: 110 - (110 * t) / (s.dauer + 0.3) })}>
              <R.Schuessel
                frei
                x={620 + i * 178 - 74}
                y={778}
                mass={0.46}
                name={n}
                farbe={['#8300E9', '#2f6f63', '#8c1f30', '#E9B628', '#2c5f94', '#a5713c'][i]}
              />
            </G.Regung>
          </G.Eng>
        </Fragment>
      ))}
    </K.Haus>
  </Blick>
);
const HierKultur = () => (
  <Blick quer={[620, 520, 500]} hoch={[620, 550, 800]} eng={[0.56, 620]}>
    <K.Haus griff="neu" fenster="offen" ginster={false}>
      <PD
        n="physiklehrerin"
        x={430}
        k={500}
        basis={1020}
        pose={tut({}, { ...STAUNEN, auf: 0.25 }, 0.8, -4)}
      />
      <PD
        n="lehrer"
        x={830}
        k={470}
        basis={1020}
        pose={tut(GESTE.klatschen, { ...STOLZ, lid: 0.5, auf: 0.25 }, -0.6, 6)}
      />
    </K.Haus>
  </Blick>
);

const L = 'Lehrer';
const BM = 'Bürgermeister';
const FW = 'Feuerwehrfrau';
const AP = 'Altenpfleger';
const BIESE = 'De biese Muff';
const BREIT = 'De breide Muff';
export const TEIL3 = [
  {
    titel: 'Alle schuld',
    bilder: [
      [
        'Halbtotale',
        Platsch,
        'De biese Muff springt aufs Buffet, mitten in den Nudelsalat „Sehr fern“.',
        [],
      ],
      [
        'Großaufnahme',
        JederFuerSich,
        'Eine Nudel bleibt ihm auf dem Kopf liegen.',
        [[BIESE, 'So is et richtig! Jeder für sich! Un wer net von hier is, der war et schuld!']],
      ],
      ['Halbtotale', LeereStuehle, 'Stille. Alle schauen auf die leeren Stühle.', []],
      [
        'Halbnah',
        FuerDich,
        '',
        [
          [BM, 'Nein, nein. So war dat net gemeint.'],
          [BIESE, 'Du hast doch gesagt, man darf nix mehr sagen. Ich sag et für dich.'],
        ],
      ],
      [
        'Halbnah',
        Widerlich,
        'Der Muff reißt ihm die Liste aus der Hand.',
        [[L, 'Das ist ja widerlich!']],
      ],
      ['Detail', DeineListe, 'Er hält sie hoch.', [[BIESE, 'Et is deine Liste.']]],
      ['Großaufnahme', SiehtSieAn, 'Der Lehrer.', []],
      ['Detail, unterm Tisch', Loescht, 'Crew 1 löscht etwas auf dem Handy.', []],
      [
        'Halbnah',
        Buendel,
        'Der Auswanderer greift nach seinem Bündel, ruhig, als hätte er es geübt.',
        [],
      ],
      [
        'Halbnah',
        VanMehren,
        'Sie stellt ihren Stuhl ab.',
        [[FW, 'Meng Motter öess van Mehren. Dann woar ech et.']],
      ],
      ['Großaufnahme', Schluckt, 'Der Auswanderer schluckt.', []],
      [
        'Halbnah',
        Nachbardorf,
        '',
        [
          [AP, 'Ich hatte Spätdienst. Aber gut, dann war ich’s.'],
          ['Wirtin', 'Ich bin aus dem Nachbardorf. Schuldig.'],
        ],
      ],
      [
        'Halbnah',
        Angenehm,
        '',
        [
          ['tollenfigur', 'Wir sind sowieso immer schuld.'],
          ['Vater', 'Müller. Schuldig. Angenehm.'],
        ],
      ],
      ['Halbnah', OpaAuch, '', [['Junge', 'Opa weiß nicht, worum es geht. Aber er war’s auch.']]],
      [
        'Halbnah',
        AlleVerhaftet,
        'Dem kleinen Polizisten geht der Block aus.',
        [['Langer Polizist', 'Dann sind jetzt alle verhaftet. Bitte mal nach draußen.']],
      ],
      ['Nah', IchNicht, 'Keiner rührt sich.', [[L, 'Ich nicht. Ich bin ja von hier.']]],
      ['Halbnah', So, 'Er schlägt sich mit beiden Händen auf die Schenkel.', [['Vater', 'So.']]],
      ['Totale', AlleSo, 'Vierzig Leute schlagen sich auf die Schenkel.', [['Alle', 'So.']]],
      [
        'Detail',
        KapitelNeun,
        'Der Junge blättert.',
        [['Junge', 'Kapitel neun. Jetzt gehen sie. Dauert noch eine Stunde.']],
      ],
      [
        'Totale',
        Hinaus,
        'Sie nehmen die Schüsseln mit, dann eine Bank, dann die Lichterkette.',
        [],
      ],
      [
        'Halbnah',
        Schlagzeug,
        'Die Band trägt das Schlagzeug hinaus, der Schlagzeuger spielt weiter.',
        [],
      ],
      [
        'Nah',
        Autoschluessel,
        'Zuletzt der Bürgermeister.',
        [[BM, 'Meine Frau is zugezogen. Dann war die dat. Un die hat den Autoschlüssel.']],
      ],
    ],
  },
  {
    titel: 'Unter uns',
    bilder: [
      [
        'Totale',
        LeererSaal,
        'Zwei Wollmäuse, am Rand der Lehrer. Es hallt.',
        [[BIESE, 'So. Endlich unter uns.']],
      ],
      [
        'Halbnah',
        WerKocht,
        '',
        [
          [BREIT, 'Un wer kocht?'],
          [BIESE, 'Hier gibt et jetz nur noch wat von hier!'],
        ],
      ],
      ['Nah', KeinePizza, '', [[BREIT, 'Also keine Pizza?']]],
      ['Großaufnahme', PizzaIsVonHier, 'Er kämpft mit sich.', [[BIESE, 'Pizza is von hier.']]],
      [
        'Nah',
        Gewohnheit,
        'Er hebt den Bleistift, aus reiner Gewohnheit.',
        [[L, 'Und wo kommen Sie eigentlich her?']],
      ],
      [
        'Halbnah',
        SchonImmer,
        '',
        [
          [BIESE, 'Wat? Wir sind von hier! Schon immer!'],
          [BREIT, 'Unterm Schrank.'],
          [L, 'Und der Schrank?', 'aus dem Off'],
        ],
      ],
      [
        'Großaufnahme',
        VonWeitWeg,
        '',
        [[BREIT, 'Von weit weg. Da war ’ne Anleitung dabei, die konnt keiner lesen.']],
      ],
      [
        'Halbnah',
        AuchSchuld,
        '',
        [
          [L, 'Dann wären Sie ja auch schuld.'],
          [BIESE, 'Dat is ja diskriminierend!'],
        ],
      ],
      [
        'Detail',
        TuerInnen,
        'Von draußen Musik, Gelächter, Bratkartoffeln. Innen steht „DRÜCKEN“.',
        [],
      ],
      [
        'Halbtotale, von hinten',
        BeideDruecken,
        'Beide drücken. Nichts.',
        [[BIESE, 'Zu! Die haben uns eingesperrt!']],
      ],
      ['Halbnah', ImmerZu, '', [[L, 'Nein, nein. Die Tür ist immer zu.']]],
      [
        'Halbtotale',
        Hinaussteigen,
        'Geübter Griff, und er steigt hinaus. Es ist das Quietschen aus Szene 1.',
        [],
      ],
    ],
  },
  {
    titel: 'Die Auflösung',
    bilder: [
      ['Totale', EineBank, 'Eine einzige lange Bank. Alle sitzen dicht an dicht.', []],
      ['Halbnah', Kaemmt, 'Der Großvater kämmt einen Punker.', []],
      [
        'Nah, Seite',
        WerIstGestorben,
        '',
        [
          ['Auswanderer', 'Achtzehn Schüsseln. Wer ist denn gestorben?'],
          ['Oma', 'Noch keiner. Aber die mit Mayo stehen seit sechs.'],
        ],
      ],
      [
        'Nah',
        Fruehschicht,
        '',
        [
          ['Vater', 'Und? Arbeiten Sie eigentlich auch was?', 'steif'],
          ['lederfigur', 'Frühschicht. Neben Ihnen. Seit elf Jahren.'],
          ['Vater', 'Ach! Ohne Helm erkennt man Sie ja gar nicht.'],
        ],
      ],
      [
        'Halbtotale',
        InDenGinster,
        'Der Lehrer fällt rückwärts aus dem Fenster in den Ginster.',
        [],
      ],
      [
        'Halbnah',
        StehtNichtImHeft,
        '',
        [
          ['Mutter', 'Warum Fenster?'],
          ['Junge', 'Steht nicht im Heft.', 'blättert'],
        ],
      ],
      [
        'Halbnah',
        EinunddreissigJahre,
        '',
        [
          [L, 'Na, die Tür ist doch immer zu.'],
          [BM, 'Seit wann?'],
          [
            L,
            'Seit ich hier wohne. Einunddreißig Jahre. Bei euch geht sie immer auf. Nur bei mir nicht.',
          ],
        ],
      ],
      ['Detail', Gabel, 'Eine Gabel wird sehr langsam abgelegt.', []],
      [
        'Halbnah',
        WoGefunden,
        'Sie hält den Gefrierbeutel hoch.',
        [['Mutter', 'Wo haben Sie das gefunden?']],
      ],
      [
        'Großaufnahme',
        Oh,
        'Er hört sich selbst zu.',
        [
          [L, 'In meiner Hand.'],
          [L, 'Oh.'],
        ],
      ],
      [
        'Halbnah',
        Zugezogen,
        'Der Kleine streicht vierzig Namen durch.',
        [
          ['Kleiner Polizist', 'Von hier oder nicht von hier?'],
          ['Langer Polizist', 'Einunddreißig Jahre. Schreib: zugezogen.'],
        ],
      ],
      [
        'Halbnah',
        AufDieSchuhe,
        'Das Dorf schaut auf seine Schuhe.',
        [[L, 'Warum hat mir das denn keiner gesagt?', 'aus dem Off']],
      ],
      [
        'Nah',
        AusMayen,
        '',
        [
          [BM, 'Wir dachten, dat is deine Kultur.', 'kleinlaut'],
          [L, 'Ich bin aus Mayen!'],
          [BM, 'Eben.'],
        ],
      ],
      [
        'Nah, Seite',
        WasIsstMan,
        'Jetzt fragt das Dorf.',
        [
          ['Wirtin', 'Und was isst man so in Mayen?'],
          [L, 'Nudelsalat.'],
          ['Wirtin', 'Mit oder ohne?'],
        ],
      ],
      ['Großaufnahme', Mit, 'Eine lange Pause.', [[L, 'Mit.', 'leise']]],
      ['Halbnah', Raunen, 'Ein Raunen geht durch das Dorf.', []],
      [
        'Halbnah',
        KapitelEins,
        'Der Junge hält ihm das Kursheft hin.',
        [
          ['Crew 3', 'Wir wollten das respektieren.'],
          ['Junge', 'Für Sie. Kapitel eins: Ankommen.'],
        ],
      ],
      [
        'Halbtotale',
        Fuehrt,
        'Thelens Tochter führt ihn zum Eingang.',
        [
          ['Tochter', 'Drücken.'],
          [L, 'Da steht ‚Ziehen‘.'],
          ['Tochter', 'Ja.'],
        ],
      ],
      ['Nah, Seite', DaStehtZiehen, 'Er drückt. Nichts.', []],
      [
        'Nah, Schnitt nach innen',
        StemmtSich,
        'De biese Muff stemmt sich von der anderen Seite dagegen.',
        [],
      ],
      ['Nah', Rechnet, 'Die Physiklehrerin schaut, rechnet kurz und drückt mit.', []],
      ['Totale', AlleSchieben, 'Dann kommt die ganze Bank dazu, Schulter an Schulter.', []],
      ['Halbtotale', TuerFliegtAuf, 'Die Tür fliegt auf. Hinter ihr klebt de biese Muff.', []],
      [
        'Detail, vom Boden',
        Fussmatte,
        'Der Vater tritt sich aus Gewohnheit die Schuhe an ihm ab.',
        [],
      ],
      [
        'Halbnah',
        JeffDich,
        'Sie schaut um die Ecke. Er zerfällt zu Staub.',
        [['Sängerin', 'Jeff dich.']],
      ],
      [
        'Halbnah',
        StecktFest,
        'De breide Muff steckt im Fenster fest.',
        [[BREIT, 'Bin ich jetz hier oder von hier?']],
      ],
      ['Halbnah', DenktZuViel, 'Er denkt so angestrengt nach, dass er verpufft.', []],
      [
        'Halbtotale',
        ReinUndRaus,
        'Der Lehrer geht hinein, wieder heraus und noch einmal hinein.',
        [],
      ],
      [
        'Halbnah',
        Bratkartoffeln,
        'Sie drückt ihm einen Teller in die Hand.',
        [
          [L, 'Ach! Schrompere sind Kartoffeln! Endlich etwas, das wirklich von hier ist!'],
          ['Mutter', 'Bisschen weiter.'],
        ],
      ],
    ],
  },
  {
    titel: 'Am nächsten Morgen',
    bilder: [
      [
        'Halbtotale',
        RichtigRum,
        'Neuer Griff, Werkzeug in der Hand.',
        [[BM, 'So. Ich hab die Tür richtig rum einhängen lassen. Dann passt dat Schild.']],
      ],
      ['Totale', Bumm, 'Das Dorf kommt. Alle drücken. Keiner kommt hinein.', []],
      ['Nah, Seite', LiestZiehen, 'Der Lehrer liest „ZIEHEN“ und zieht.', []],
      [
        'Halbtotale',
        KommtRein,
        'Er steht drinnen und dreht sich um.',
        [[L, 'Un ihr? Kommt rein!']],
      ],
      ['Halbnah', SehenDieTuerAn, 'Das Dorf sieht die Tür an.', []],
      [
        'Totale',
        Reihe,
        'Dann geht es ums Haus, ordentlich in einer Reihe, und steigt durchs Fenster.',
        [],
      ],
      [
        'Nah',
        HierKultur,
        '',
        [
          ['Mutter', 'Warum Fenster?'],
          [L, 'Das ist hier Kultur.', 'andächtig'],
        ],
      ],
      [
        'Schlussbild',
        Terminbild,
        'Darunter quietscht das Fenster. Und noch einmal. Und noch einmal.',
        [],
      ],
    ],
  },
];
