import { Element } from '../Element.jsx';
import {
  BETRETEN,
  FREUDE,
  GESTE,
  MIES,
  NEUGIER,
  STAUNEN,
  tut,
} from '../musikwettbewerb/bilder.jsx';
import { Sabberspur, Staub, Teil } from '../musikwettbewerb/requisiten.jsx';
import { Handy } from '../bandcasting/requisiten.jsx';
import { Tisch } from '../steckdose/requisiten.jsx';
import { useFormat } from '../format.js';
import * as G from './gemeinsam.jsx';
import * as K from './kulissen.jsx';
import * as R from './requisiten.jsx';
import { Unterm } from './szenen-1.jsx';

/* Szenen 6 bis 10: der letzte Tisch, der Weitgereiste, die Geflüchteten, Allscheid, die Sitzordnung */

const { Blick, N, P, Foto, Klein, Breit, Gaeste, MitSchuessel, ding, seite, hebt, HAELT_VOR } = G;
const { REDET, RUHIG, SORGE, STOLZ, LACHT, ZWEIFEL } = G;

/* ---------- 6. Der letzte Tisch ---------- */

const LeuteVonHier = () => (
  <Blick quer={[960, 600, 800]} hoch={[980, 570, 1000]} eng={[0.52, 980]}>
    <K.Innen>
      <N n="nachbar" x={980} y={930} basis={700} pose={tut({}, NEUGIER, -0.6)} />
      <N n="nachbarin" x={1200} y={940} basis={700} pose={tut(HAELT_VOR, RUHIG, -0.7, 4)} />
      <R.Schuessel frei x={1200} y={682} mass={0.62} farbe="#8c1f30" name="gr" />
      <N n="nachbarssohn" x={1390} y={960} basis={700} pose={tut({}, NEUGIER, -0.8, -4)} />
      <N
        n="lehrer"
        x={620}
        y={930}
        basis={700}
        pose={tut(
          { oberarm_links: 92, unterarm_links: 14, oberarm_rechts: 92, unterarm_rechts: 14 },
          LACHT,
          0.8,
          4,
        )}
      />
    </K.Innen>
  </Blick>
);
const Name = () => (
  <Blick quer={[960, 500, 300]} hoch={[960, 520, 480]}>
    <K.Innen banner={false}>
      <P
        n="nachbar"
        x={960}
        k={505}
        basis={1200}
        pose={tut({}, { ...RUHIG, auf: 0.5, breit: 0.4 }, -0.6)}
      />
    </K.Innen>
  </Blick>
);
const Bricht = () => {
  const s = G.useSpiel();
  const ab = s.bis(0) + 0.12;
  const bruch = !s.film || s.t > ab;
  return (
    <Blick quer={[1000, 600, 360]} hoch={[1000, 580, 860]}>
      <K.Innen banner={false}>
        <R.Liste
          x={960}
          y={600}
          mass={1.25}
          dreh={-3}
          bruch={bruch}
          zeilen={[['Thelen (?)'], ['Grz']]}
        />
        <G.Regung
          wie={(t) =>
            bruch
              ? { y: 14 * G.zug(t, ab, ab + 0.1) }
              : {
                  x: -30 + 34 * Math.min(1, t / ab) + 5 * Math.sin(t * 21),
                  y: 6 * Math.sin(t * 27),
                }
          }
        >
          <R.Bleistift bruch={bruch} x={1004} y={606} mass={0.95} dreh={-6} />
        </G.Regung>
        <G.Wort ab={ab} text="knick" x={1150} y={690} groesse={48} dreh={8} />
      </K.Innen>
    </Blick>
  );
};
const ImZeugnis = () => (
  <Blick quer={[960, 580, 520]} hoch={[960, 600, 840]} eng={[0.62, 960]}>
    <K.Innen>
      <P
        n="nachbarin"
        x={830}
        k={480}
        basis={1050}
        pose={tut(GESTE.huefte('rechts'), { ...REDET, zorn: 0.4, winkel: -0.3 }, -0.5, -4)}
      />
      <P
        n="nachbarssohn"
        x={1130}
        k={570}
        basis={1050}
        pose={tut({}, { ...RUHIG, auf: 0.35, lid: 0.3 }, -0.6, 5)}
      />
    </K.Innen>
  </Blick>
);
/** Tisch am Heizkörper, dahinter sitzen die Punker */
const Punkertisch = ({ leder, tolle, kopf = 520, basis = 760, davor }) => (
  <K.Ecke>
    <P n="lederfigur" x={300} k={kopf} basis={basis} pose={leder} />
    <P n="tollenfigur" x={530} k={kopf - 4} basis={basis} pose={tolle} />
    <Tisch x={415} y={930} b={620} hoehe={210} />
    {davor}
  </K.Ecke>
);
const AmHeizkoerper = () => (
  <Blick quer={[720, 580, 800]} hoch={[690, 570, 1000]} eng={[0.46, 700]}>
    <Punkertisch
      leder={tut(GESTE.arme_zu, MIES, 0.8)}
      tolle={tut({}, { ...MIES, lid: 0.4 }, 0.8, 5)}
      davor={
        <>
          <Element name="bierkrug" x={330} y={702} mass={0.5} />
          <N
            n="nachbar"
            x={960}
            y={960}
            basis={640}
            blick="links"
            pose={seite({ oberarm_fern: -30, unterarm_fern: 20, kopf: -4 }, SORGE)}
          />
          <N n="nachbarin" x={1130} y={980} basis={640} blick="links" pose={seite({}, SORGE)} />
          <N
            n="nachbarssohn"
            x={1270}
            y={990}
            basis={640}
            blick="links"
            pose={seite({ kopf: 4 }, NEUGIER)}
          />
        </>
      }
    />
  </Blick>
);
const NurSamstags = () => (
  <Blick quer={[960, 520, 420]} hoch={[960, 550, 720]} eng={[0.72, 960]}>
    <K.Saal kette={false}>
      <P
        n="lehrer"
        x={1130}
        k={470}
        basis={1080}
        pose={tut({}, { ...NEUGIER, lid: 0.2 }, -0.7, 9)}
      />
      <P
        n="nachbar"
        x={830}
        k={490}
        basis={1080}
        pose={tut(
          { oberarm_links: 16, unterarm_links: 128 },
          { ...REDET, lid: 0.2, auf: 0.3 },
          0.8,
          -8,
        )}
      />
    </K.Saal>
  </Blick>
);
const Seit1654 = () => (
  <Blick quer={[600, 560, 560]} hoch={[560, 570, 880]} eng={[0.6, 560]}>
    <Punkertisch
      basis={860}
      kopf={500}
      leder={tut({}, { ...RUHIG, auf: 0.35, lid: 0.3 }, 0.8, -3)}
      tolle={tut(GESTE.arme_zu, { ...RUHIG, lid: 0.45 }, 0.5)}
      davor={
        <P
          n="lehrer"
          x={860}
          k={400}
          basis={860}
          blick="links"
          pose={seite({ kopf: 8, oberarm_nah: 28, unterarm_nah: 88 }, REDET)}
        />
      }
    />
  </Blick>
);
const DieDaHinten = () => (
  <Blick quer={[500, 480, 280]} hoch={[510, 500, 460]}>
    <K.Ecke>
      <P
        n="tollenfigur"
        x={520}
        k={480}
        basis={1150}
        pose={tut({}, { ...STOLZ, auf: 0.35, winkel: 0.6 }, 0.7, 6)}
      />
    </K.Ecke>
  </Blick>
);
/** Zusatz aus der Witzprüfung: der Salat der Punker */
const WoherSalat = () => (
  <Blick quer={[600, 590, 580]} hoch={[560, 590, 900]} eng={[0.72, 560]}>
    <Punkertisch
      basis={860}
      kopf={500}
      leder={tut(GESTE.arme_zu, { ...RUHIG, lid: 0.45 }, 0.8, -3)}
      tolle={tut({}, { ...STOLZ, auf: 0.35 }, 0.8, 5)}
      davor={
        <>
          <G.Eng x={430}>
            <R.Schuessel x={430} y={790} mass={0.95} farbe="#8300E9" name="sm" />
          </G.Eng>
          <P
            n="lehrer"
            x={860}
            k={400}
            basis={860}
            blick="links"
            pose={seite({ kopf: 10, oberarm_nah: 30, unterarm_nah: 40 }, NEUGIER)}
          />
        </>
      }
    />
  </Blick>
);
const Regional = () => (
  <Blick quer={[960, 590, 560]} hoch={[960, 580, 900]}>
    <K.Ecke>
      <R.Liste
        x={960}
        y={600}
        mass={1.15}
        dreh={3}
        zeilen={[['Die da hinten'], ['Salat:'], ['regional']]}
      />
      <R.Bleistift x={1110} y={690} mass={0.9} dreh={8} />
    </K.Ecke>
  </Blick>
);
const Neubaugebiet = () => (
  <Blick quer={[600, 520, 480]} hoch={[620, 550, 800]} eng={[0.62, 620]}>
    <K.Ecke>
      <P
        n="lederfigur"
        x={390}
        k={500}
        basis={1050}
        blick="rechts"
        pose={seite({ kopf: 2 }, { ...MIES, auf: 0.35 })}
      />
      <P
        n="nachbar"
        x={850}
        k={480}
        basis={1050}
        blick="links"
        pose={seite({ kopf: 2 }, { ...MIES, auf: 0.2 })}
      />
    </K.Ecke>
  </Blick>
);
const DenkenNach = () => (
  <Blick quer={[620, 540, 480]} hoch={[640, 560, 800]} eng={[0.46, 640]}>
    <K.Ecke>
      <P
        n="lederfigur"
        x={270}
        k={490}
        basis={820}
        pose={tut(GESTE.hand_am_mund, { ...SORGE, blick_y: -0.9 }, -0.5, 6)}
      />
      <P
        n="tollenfigur"
        x={500}
        k={490}
        basis={820}
        pose={tut({}, { ...SORGE, blick_y: -0.9 }, 0.5, -7)}
      />
      <P
        n="nachbar"
        x={750}
        k={480}
        basis={820}
        pose={tut(GESTE.hand_am_mund, { ...SORGE, blick_y: -0.9 }, 0.4, 5)}
      />
      <P
        n="nachbarin"
        x={970}
        k={510}
        basis={820}
        pose={tut(GESTE.arme_zu, { ...SORGE, blick_y: -0.9 }, -0.4, -6)}
      />
    </K.Ecke>
  </Blick>
);
const Iro = () => (
  <Blick quer={[600, 500, 620]} hoch={[590, 540, 920]} eng={[0.74, 590]}>
    <Punkertisch
      basis={820}
      kopf={520}
      leder={tut({}, STAUNEN, 0.7)}
      tolle={tut({}, STAUNEN, 0.7, 4)}
      davor={
        <>
          <P
            n="oma"
            x={820}
            k={430}
            basis={860}
            pose={tut(GESTE.hoch('links'), { ...REDET, winkel: 0.9 }, -0.8, -4)}
          />
          <R.Teller x={330} y={694} mass={0.6} />
          <R.Teller x={540} y={690} mass={0.6} />
        </>
      }
    />
  </Blick>
);
const WegenDerTuer = () => (
  <Blick quer={[960, 480, 480]} hoch={[960, 520, 800]} eng={[0.6, 960]}>
    <K.Innen banner={false}>
      <P
        n="lehrer"
        x={720}
        k={500}
        basis={1040}
        blick="rechts"
        pose={seite({ kopf: 4 }, { ...NEUGIER, auf: 0.3 })}
      />
      <P
        n="oma"
        x={1190}
        k={510}
        basis={1040}
        blick="links"
        pose={seite({ kopf: -2 }, { ...RUHIG, lid: 0.4, auf: 0.2 })}
      />
    </K.Innen>
  </Blick>
);
const MuffsUnterm = () => (
  <Blick quer={[960, 620, 700]} hoch={[960, 640, 860]} eng={[0.62, 960]}>
    <Unterm>
      <Sabberspur x1={1200} x2={1560} y={952} dicke={12} />
      <Klein x={690} y={930} bild="meckert_halb_rechts" mass={0.8} hm={0.6} />
      <Breit x={1180} y={950} bild="ratlos_halb_links" mass={0.86} hm={0.6} />
    </Unterm>
  </Blick>
);
const Kruemelkoffer = () => (
  <Blick quer={[960, 720, 320]} hoch={[960, 720, 860]}>
    <Unterm beine={false}>
      <Klein x={950} y={890} bild="meckert_halb_rechts" mass={1.2} />
    </Unterm>
  </Blick>
);

/* ---------- 7. Der Weitgereiste ---------- */

const InUndOut = () => (
  <Blick quer={[960, 560, 640]} hoch={[960, 560, 760]}>
    <K.Ecke heizung={false}>
      <R.InOut x={960} y={560} mass={0.92} dreh={-4} />
    </K.Ecke>
  </Blick>
);
/** Die drei Kids in der Ecke */
const Kids = ({ eins, drei, fuenf, x = 420, k = 520, basis = 960, d = 230, handy = true }) => (
  <>
    <P n="crew-3" x={x} k={k - 14} basis={basis} pose={drei} />
    <P
      n="crew-1"
      x={x - d}
      k={k}
      basis={basis}
      pose={eins}
      haelt={handy && ding('links', Handy, basis, 0.9)}
    />
    <P n="crew-5" x={x + d} k={k + 16} basis={basis} pose={fuenf} />
  </>
);
const Tippt = () => (
  <Blick quer={[450, 560, 500]} hoch={[440, 580, 800]} eng={[0.68, 440]}>
    <K.Ecke>
      <Kids
        eins={tut(
          { oberarm_links: 14, unterarm_links: -90, hand_form_links: 'faust' },
          { ...REDET, blick_y: 0.8 },
          0.4,
          5,
        )}
        drei={tut({}, { ...NEUGIER, blick_y: 0.6 }, -0.6, -6)}
        fuenf={tut({}, { ...SORGE, blick_y: 0.9 }, 0, 6)}
      />
    </K.Ecke>
  </Blick>
);
const Boden = ({ children }) => (
  <>
    <Teil>
      <path d="M-600 -600H2600V560H-600Z" fill="#3a2919" stroke="#0b1113" strokeWidth={5} />
      {Array.from({ length: 22 }, (_, i) => (
        <path key={i} d={`M${-560 + i * 150} -600V556`} stroke="#0b1113" strokeWidth={4} />
      ))}
      <path d="M-600 530H2600V572H-600Z" fill="#563d26" stroke="#0b1113" strokeWidth={5} />
      <path d="M-600 572H2600V1700H-600Z" fill="#33261b" />
      {Array.from({ length: 30 }, (_, i) => (
        <path
          key={i}
          d={`M${960 + (i - 15) * 130} 572L${960 + (i - 15) * 340} 1700`}
          stroke="#0b1113"
          strokeWidth={4}
        />
      ))}
    </Teil>
    {children}
  </>
);
const HoseInSocken = () => (
  <Blick quer={[960, 700, 420]} hoch={[960, 700, 820]}>
    <Boden>
      <G.Regung um={[960, 850]} wie={(t) => ({ sy: 1 + 0.02 * Math.max(0, Math.sin(t * 6)) })}>
        <R.Turnschuhe x={960} y={850} hose="#2f7a78" />
      </G.Regung>
      <Teil>
        <path
          d="M700 700q-24 -40 0 -80M1216 700q24 -40 0 -80"
          fill="none"
          stroke="#E9B628"
          strokeWidth={8}
          strokeLinecap="round"
        />
      </Teil>
    </Boden>
  </Blick>
);
const SandalenKommen = () => {
  const { film, t } = G.useSpiel();
  return (
    <Blick quer={[960, 700, 520]} hoch={[960, 700, 860]}>
      <Boden>
        <R.Sandalen
          x={960}
          y={film ? G.zug(t, 0, 2.5, 760, 870) : 870}
          mass={film ? G.zug(t, 0, 2.5, 0.62, 1) : 1}
          schritt={
            film && t < 2.5
              ? [1, 0].map((i) => 46 * Math.max(0, Math.sin(Math.PI * (t * 1.6 + i))))
              : undefined
          }
        />
        <G.Wort
          ab={1.25}
          bis={1.9}
          text="patsch"
          hoch={[1110, 960]}
          x={1290}
          y={800}
          groesse={62}
          dreh={-8}
        />
        <G.Wort ab={1.88} text="patsch" hoch={[820, 990]} x={600} y={910} groesse={48} dreh={6} />
      </Boden>
    </Blick>
  );
};
const SetztSichDazu = () => (
  <Blick quer={[700, 590, 820]} hoch={[640, 570, 1000]} eng={[0.56, 640]}>
    <K.Ecke>
      <Kids
        basis={640}
        k={520}
        d={150}
        x={350}
        eins={tut({}, SORGE, 0.8)}
        drei={tut(GESTE.arme_zu, ZWEIFEL, 0.8)}
        fuenf={tut({}, SORGE, 0.8, -4)}
      />
      <P n="lehrer" x={860} k={440} basis={700} pose={tut({}, FREUDE, -0.8, 6)} />
      <P n="buergermeister" x={1080} k={490} basis={700} pose={tut(HAELT_VOR, STOLZ, -0.6)} />
      <Tisch x={700} y={960} b={1080} hoehe={220} />
      <Element name="bierkrug" x={1040} y={722} mass={0.55} />
      <R.Teller x={330} y={720} mass={0.6} art="nudeln" />
    </K.Ecke>
  </Blick>
);
const Fuenf = () => (
  <Blick quer={[430, 500, 300]} hoch={[430, 520, 480]}>
    <K.Ecke>
      <P
        n="crew-3"
        x={430}
        k={500}
        basis={1500}
        pose={tut({}, { lid: 0.4, braue: 0.1, auf: 0.3, winkel: -0.2 }, 0.8, -3)}
      />
    </K.Ecke>
  </Blick>
);
const Vollpension = () => (
  <Blick quer={[760, 540, 540]} hoch={[760, 560, 860]} eng={[0.62, 760]}>
    <K.Ecke>
      <P
        n="crew-3"
        x={540}
        k={570}
        basis={1150}
        blick="rechts"
        pose={seite({}, { ...ZWEIFEL, auf: 0.25 })}
      />
      <P
        n="lehrer"
        x={990}
        k={450}
        basis={1000}
        pose={tut(GESTE.gruss('rechts'), { ...REDET, winkel: 0.8, blick_y: -0.5 }, -0.4, -6)}
      />
    </K.Ecke>
  </Blick>
);
const Handtuch = () => (
  <Blick quer={[960, 660, 780]} hoch={[1050, 560, 1050]} eng={[0.7, 960]}>
    <K.Traum>
      <N n="lehrer" x={800} y={960} basis={640} pose={tut(GESTE.huefte('rechts'), STOLZ, 0.5, 5)} />
      <G.Regung wie={(t) => ({ y: -620 * (1 - G.fall(t, 2, 0.45)) })}>
        <K.Frottee x={1130} y={950} />
      </G.Regung>
    </K.Traum>
  </Blick>
);
const Kolonialismus = () => (
  <Blick quer={[440, 490, 250]} hoch={[430, 510, 420]}>
    <K.Ecke>
      <P
        n="crew-3"
        x={430}
        k={495}
        basis={1650}
        pose={tut(
          {},
          { lid: 0.2, braue_links: 0.9, braue_rechts: -0.2, auf: 0.45, winkel: -0.3 },
          0.6,
          5,
        )}
      />
    </K.Ecke>
  </Blick>
);
const WeisserMann = () => (
  <Blick quer={[960, 560, 1040]} hoch={[880, 560, 1040]}>
    <K.Traum>
      <N
        n="lehrer"
        x={860}
        y={1000}
        basis={720}
        pose={tut(GESTE.jubel, { ...LACHT, auf: 1 }, 0, 5)}
      />
    </K.Traum>
  </Blick>
);
const Weggelaufen = () => (
  <Blick quer={[1000, 800, 520]} hoch={[950, 720, 760]}>
    <K.Traum>
      <G.Regung
        um={[700, 960]}
        wie={(t) => ({ x: G.zug(t, 0, 1.6, 260), mass: G.zug(t, 0, 2.4, 0.5, 1.1) })}
      >
        <Staub x={700} y={960} mass={1.2} />
      </G.Regung>
      <G.Regung
        um={[1330, 970]}
        wie={(t) => ({ x: G.zug(t, 0, 1.6, -260), mass: G.zug(t, 0, 2.4, 0.5, 1.1) })}
      >
        <Staub x={1330} y={970} mass={1} />
      </G.Regung>
      <Element name="badelatschen" zeit="tag" x={860} y={960} mass={0.8} />
      <Element name="badelatschen" zeit="tag" x={1190} y={1000} mass={0.7} spiegeln />
      <N n="lehrer" x={1010} y={1010} basis={300} blick="hinten" pose={GESTE.jubel} />
    </K.Traum>
  </Blick>
);
const Kuehlschrank = () => (
  <Blick quer={[450, 540, 460]} hoch={[440, 560, 760]} eng={[0.66, 440]}>
    <K.Ecke>
      <Kids
        eins={tut({}, { ...STAUNEN, auf: 0, lid: -0.1, braue: 0.2 }, 0)}
        drei={tut({}, { lid: 0.1, winkel: -0.8 }, 0)}
        fuenf={tut({}, { ...STAUNEN, auf: 0.1 }, 0)}
        handy={false}
      />
      <G.Wort
        ab={0.6}
        text="brrrrrrr"
        hoch={[960, 300]}
        x={700}
        y={360}
        groesse={34}
        farbe="#8fbcc8"
      />
    </K.Ecke>
  </Blick>
);
const NichtGespielt = () => (
  <Blick quer={[640, 560, 560]} hoch={[660, 570, 880]} eng={[0.62, 660]}>
    <K.Ecke>
      <P
        n="crew-1"
        x={420}
        k={560}
        basis={1150}
        blick="rechts"
        pose={seite({ oberarm_nah: 24, unterarm_nah: 60 }, { ...SORGE, auf: 0.4 })}
      />
      <P
        n="lehrer"
        x={900}
        k={450}
        basis={1050}
        pose={tut(GESTE.gruss('links'), { ...LACHT, lid: 0.2 }, -0.7, 5)}
      />
    </K.Ecke>
  </Blick>
);
const Gaensehaut = () => (
  <Blick quer={[450, 560, 460]} hoch={[440, 570, 760]} eng={[0.66, 440]}>
    <K.Ecke>
      <Kids
        handy={false}
        eins={tut({}, { ...MIES, lid: 0.6 }, -0.6, -8)}
        drei={tut(GESTE.augen_zu, { ...MIES, auf: 0.4 }, 0, 6)}
        fuenf={tut(GESTE.zeigen('rechts'), { ...STOLZ, auf: 0.35 }, 0.7, -4)}
      />
    </K.Ecke>
  </Blick>
);
const AndereZeiten = () => (
  <Blick quer={[930, 480, 340]} hoch={[930, 510, 560]}>
    <K.Ecke>
      <P
        n="lehrer"
        x={940}
        k={480}
        basis={1150}
        pose={tut(GESTE.hoch('rechts'), { ...REDET, winkel: 0.4, zorn: 0.2 }, -0.6, 4)}
      />
    </K.Ecke>
  </Blick>
);
const WerIstMan = () => (
  <Blick quer={[935, 470, 170]} hoch={[935, 480, 290]}>
    <K.Ecke>
      <P
        n="lehrer"
        x={940}
        k={470}
        basis={1500}
        pose={tut({}, { ...SORGE, blick_y: -0.8, braue_links: 0.5 }, 0.7, -4)}
      />
    </K.Ecke>
  </Blick>
);
const VierzigMinuten = () => (
  <Blick quer={[760, 550, 560]} hoch={[760, 570, 880]} eng={[0.6, 760]}>
    <K.Ecke>
      <P
        n="buergermeister"
        x={1010}
        k={500}
        basis={1050}
        pose={tut(GESTE.krug('rechts'), { ...REDET, zorn: 0.4 }, -0.6, 4)}
        haelt={{
          hand: 'hand_rechts',
          inhalt: <Element name="bierkrug" x={-4} y={34} mass={0.95} />,
        }}
      />
      <P
        n="crew-5"
        x={530}
        k={580}
        basis={1150}
        pose={tut({}, { lid: 0.35, auf: 0.35, winkel: -0.3 }, 0.8)}
      />
    </K.Ecke>
  </Blick>
);
const Trinkgeld = () => (
  <Blick quer={[620, 520, 420]} hoch={[620, 550, 700]} eng={[0.56, 620]}>
    <K.Ecke>
      <P
        n="crew-3"
        x={420}
        k={530}
        basis={1250}
        blick="rechts"
        pose={seite({}, { ...RUHIG, lid: 0.3, auf: 0.25 })}
      />
      <P
        n="buergermeister"
        x={850}
        k={470}
        basis={1050}
        blick="links"
        pose={seite({ kopf: -5 }, STOLZ)}
      />
    </K.Ecke>
  </Blick>
);
const InKoeln = () => (
  <Blick quer={[960, 480, 270]} hoch={[960, 500, 450]}>
    <K.Ecke>
      <P
        n="buergermeister"
        x={960}
        k={480}
        basis={1250}
        pose={tut({}, { ...SORGE, auf: 0.25, blick_y: 0.8 }, -0.2, 7)}
      />
    </K.Ecke>
  </Blick>
);
const NetVonDa = () => (
  <Blick quer={[640, 560, 640]} hoch={[640, 570, 920]} eng={[0.5, 640]}>
    <K.Ecke>
      <Kids
        basis={860}
        d={190}
        x={330}
        k={560}
        handy={false}
        eins={tut({}, { ...SORGE, lid: 0.7 }, 0, 8)}
        drei={tut(GESTE.augen_zu, MIES, 0)}
        fuenf={tut({}, { ...MIES, lid: 0.5 }, 0.8)}
      />
      <P
        n="buergermeister"
        x={940}
        k={460}
        basis={980}
        pose={tut(GESTE.zeigen('links'), { ...REDET, zorn: 0.7, auf: 0.8 }, -0.5, -5)}
      />
    </K.Ecke>
  </Blick>
);
const ZweiListen = () => {
  const hoch = useFormat() === 'hoch';
  return (
    <Blick quer={[960, 560, 620]} hoch={[960, 560, 1060]}>
      <K.Ecke heizung={false}>
        <R.Liste
          {...(hoch ? { x: 860, y: 330 } : { x: 690, y: 590 })}
          mass={hoch ? 0.78 : 0.95}
          dreh={-6}
          zeilen={[['Thelen'], ['Müller'], ['Die da hinten'], ['Oma?']]}
        />
        <R.InOut
          {...(hoch ? { x: 1070, y: 790 } : { x: 1190, y: 580 })}
          mass={hoch ? 0.76 : 0.8}
          dreh={5}
        />
      </K.Ecke>
    </Blick>
  );
};
const Digital = () => (
  <Blick quer={[580, 540, 500]} hoch={[640, 550, 760]}>
    <K.Ecke>
      <P
        n="crew-1"
        x={500}
        k={530}
        basis={1400}
        pose={tut(hebt('links'), { ...STOLZ, auf: 0.4 }, 0.7, 5)}
        haelt={ding('links', Handy, 1400, 0.95)}
      />
    </K.Ecke>
  </Blick>
);

/* ---------- 8. Bisschen weiter ---------- */

const NeueGaeste = () => (
  <Blick quer={[960, 560, 800]} hoch={[960, 550, 1000]} eng={[0.62, 960]}>
    <K.Innen offen>
      <G.Regung
        um={[960, 470]}
        wie={(t) => ({
          mass: G.zug(t, 0, 1.6, 0.84, 1),
          y: -7 * Math.abs(Math.sin(t * 5.5)) * (t < 1.6),
        })}
      >
        <N
          n="grossvater"
          x={780}
          y={840}
          basis={620}
          pose={tut({}, { ...ZWEIFEL, lid: 0.2 }, 0.4)}
        />
        <N n="physiklehrerin" x={980} y={860} basis={620} pose={tut(HAELT_VOR, RUHIG, 0, 3)} />
        <R.Schuessel frei x={980} y={648} mass={0.56} farbe="#8300E9" name="ph" />
        <N
          n="kursjunge"
          x={1160}
          y={870}
          basis={620}
          pose={tut(hebt('rechts'), NEUGIER, 0)}
          haelt={ding('rechts', R.HeftForm, 620, 0.85)}
        />
      </G.Regung>
    </K.Innen>
  </Blick>
);
const VomDorf = () => (
  <Blick quer={[940, 520, 460]} hoch={[930, 550, 760]} eng={[0.42, 930]}>
    <K.Saal>
      <N
        n="feuerwehrfrau"
        x={1310}
        y={890}
        basis={620}
        blick="rechts"
        pose={seite({ oberarm_nah: 50, unterarm_nah: 50 }, REDET)}
      />
      <P
        n="lehrer"
        x={930}
        k={470}
        basis={1100}
        pose={tut(GESTE.gruss('links'), { ...FREUDE, braue: 0.8 }, -0.5, 5)}
      />
    </K.Saal>
  </Blick>
);
const NichtAlles = () => (
  <Blick quer={[960, 560, 460]} hoch={[960, 570, 740]}>
    <K.Innen offen>
      <MitSchuessel
        n="physiklehrerin"
        x={960}
        k={490}
        basis={1100}
        farbe="#8300E9"
        pose={tut({}, { ...RUHIG, auf: 0.35 }, 0.6, 4)}
      />
    </K.Innen>
  </Blick>
);
const HinterDaun = () => (
  <Blick quer={[960, 510, 480]} hoch={[960, 540, 800]} eng={[0.54, 960]}>
    <K.Innen offen>
      <P
        n="physiklehrerin"
        x={730}
        k={510}
        basis={1080}
        blick="rechts"
        pose={seite({}, { ...RUHIG, auf: 0.25 })}
      />
      <P
        n="lehrer"
        x={1200}
        k={480}
        basis={1080}
        blick="links"
        pose={seite({ kopf: 6, oberarm_nah: 20, unterarm_nah: 60 }, FREUDE)}
      />
    </K.Innen>
  </Blick>
);
/** Zusatz aus der Witzprüfung: Begrüßung im Dorf */
const KapitelZwei = () => (
  <Blick quer={[960, 560, 480]} hoch={[960, 560, 1050]}>
    <K.Innen banner={false}>
      <G.Heft
        x={960}
        y={560}
        mass={0.98}
        dreh={-2}
        bild="gruss"
        kapitel="Kapitel zwei"
        zeilen={['Begrüßung.']}
      />
    </K.Innen>
  </Blick>
);
const UnMuss = () => (
  <Blick quer={[960, 510, 460]} hoch={[960, 540, 780]} eng={[0.56, 960]}>
    <K.Saal>
      <P
        n="feuerwehrfrau"
        x={740}
        k={480}
        basis={1050}
        blick="rechts"
        pose={seite({ kopf: -5 }, { ...RUHIG, lid: 0.3, auf: 0.25 })}
      />
      <P
        n="physiklehrerin"
        x={1180}
        k={500}
        basis={1050}
        blick="links"
        pose={seite({ kopf: 4 }, { ...RUHIG, lid: 0.35, auf: 0.2 })}
      />
    </K.Saal>
  </Blick>
);
const VonHier = () => (
  <Blick quer={[960, 500, 280]} hoch={[960, 515, 470]}>
    <K.Saal kette={false}>
      <P
        n="feuerwehrfrau"
        x={960}
        k={510}
        basis={1200}
        pose={tut({}, { braue: 0.9, lid: 0.15, winkel: 0.8, auf: 0.25 }, 0.5, 7)}
      />
    </K.Saal>
  </Blick>
);
const Fluestert = () => (
  <Blick quer={[960, 510, 380]} hoch={[960, 530, 620]} eng={[0.8, 960]}>
    <K.Saal kette={false}>
      <P
        n="altenpfleger"
        x={830}
        k={510}
        basis={1080}
        pose={tut({ oberarm_links: 14, unterarm_links: 134 }, { ...SORGE, auf: 0.3 }, 0.8, -8)}
      />
      <P
        n="lehrer"
        x={1110}
        k={480}
        basis={1080}
        pose={tut({}, { ...STAUNEN, auf: 0.1, lid: 0.1 }, -0.8, 8)}
      />
    </K.Saal>
  </Blick>
);
const VorKrieg = () => (
  <Blick quer={[960, 500, 230]} hoch={[960, 510, 400]}>
    <K.Innen banner={false}>
      <P
        n="physiklehrerin"
        x={960}
        k={505}
        basis={1400}
        pose={tut({}, { lid: 0.25, auf: 0.18, winkel: -0.6, braue: -0.05 }, 0.4)}
      />
    </K.Innen>
  </Blick>
);
const LoeffelFaellt = () => (
  <Blick quer={[960, 700, 420]} hoch={[960, 690, 620]}>
    <Boden>
      <G.Regung
        um={[960, 780]}
        wie={(t) => ({ y: 88 - 708 * (1 - G.fall(t, 0, 0.4)), dreh: 200 * (1 - G.zug(t, 0, 0.4)) })}
      >
        <R.Loeffel x={960} y={730} dreh={64} mass={1.1} />
      </G.Regung>
      <Teil>
        <path d="M730 826Q960 800 1190 830Q1060 850 940 848Q800 846 730 826Z" fill="#160d07" />
      </Teil>
      <G.Wort ab={0.38} text="kling" x={1180} y={640} groesse={54} dreh={10} />
    </Boden>
  </Blick>
);
const BandHoertAuf = () => (
  <Blick quer={[960, 520, 560]} hoch={[960, 540, 860]} eng={[0.6, 960]}>
    <K.Saal kette={false}>
      <Element name="bassdrum" x={960} y={880} mass={1.5} />
      <P
        n="schlagzeuger"
        x={960}
        k={430}
        basis={840}
        pose={{
          ...tut(
            { oberarm_links: 62, unterarm_links: 88, oberarm_rechts: 62, unterarm_rechts: 88 },
            STAUNEN,
            0,
          ),
          instrument: 'stick',
          hand_form: 'faust',
        }}
      />
      <P n="saengerin" x={640} k={500} basis={900} pose={tut({}, { ...SORGE, lid: 0.1 }, 0.7, 4)} />
      <P n="gitarrist" x={1270} k={480} basis={900} pose={tut({}, SORGE, -0.7, -5)} />
    </K.Saal>
  </Blick>
);
const InDieTeller = () => (
  <Blick quer={[960, 560, 560]} hoch={[960, 570, 860]} eng={[0.6, 960]}>
    <K.Saal>
      {[
        ['oma', 600, 500, true],
        ['nachbar', 850, 480, true],
        ['lederfigur', 1090, 500, false],
        ['feuerwehrfrau', 1320, 510, true],
      ].map(([n, x, k, teller]) => (
        <P
          key={n}
          n={n}
          x={x}
          k={k}
          basis={860}
          pose={tut(HAELT_VOR, { ...BETRETEN, blick_y: 1, lid: 0.35 }, 0, 4)}
          haelt={teller && ding('rechts', R.TellerForm({}), 860, 0.9)}
        />
      ))}
    </K.Saal>
  </Blick>
);
const AufKipp = () => (
  <Blick quer={[380, 420, 560]} hoch={[330, 480, 900]}>
    <K.Ecke kipp>
      <P
        n="wirtin"
        x={480}
        k={470}
        basis={1000}
        blick="links"
        pose={seite({ oberarm_nah: 92, unterarm_nah: 30, kopf: -2 }, { ...RUHIG, auf: 0.25 })}
      />
    </K.Ecke>
  </Blick>
);
const KapitelVier = () => (
  <Blick quer={[960, 560, 480]} hoch={[960, 560, 1050]} eng={[1, 960]}>
    <K.Innen banner={false}>
      <G.Heft
        x={960}
        y={560}
        mass={0.98}
        dreh={2}
        kapitel="Kapitel vier"
        zeilen={['Bei Problemen', 'lüften.']}
      />
    </K.Innen>
  </Blick>
);
const Nudelsalat = () => (
  <Blick quer={[960, 560, 560]} hoch={[960, 570, 880]} eng={[0.58, 960]}>
    <K.Innen>
      <MitSchuessel
        n="physiklehrerin"
        x={1180}
        k={490}
        basis={1020}
        farbe="#8300E9"
        pose={tut({}, { ...RUHIG, auf: 0.35 }, -0.7, -3)}
      />
      <P
        n="lehrer"
        x={720}
        k={460}
        basis={1020}
        pose={tut(GESTE.huefte('rechts'), { ...FREUDE, lid: 0.1 }, 0.8, 6)}
      />
    </K.Innen>
  </Blick>
);
/** Zusatz aus der Witzprüfung: Mahlzeit */
const KapitelSechs = () => (
  <Blick quer={[960, 560, 480]} hoch={[960, 560, 1050]} eng={[1, 960]}>
    <K.Innen banner={false}>
      <G.Heft
        x={960}
        y={560}
        mass={0.98}
        dreh={-2}
        bild="uhr"
        kapitel="Kapitel sechs"
        zeilen={['Um zwölf:', '„Mahlzeit.“', '(Isst keiner.)']}
      />
    </K.Innen>
  </Blick>
);
const Brot = () => (
  <Blick quer={[960, 550, 540]} hoch={[960, 570, 860]} eng={[0.62, 960]}>
    <K.Saal>
      <P
        n="altenpfleger"
        x={760}
        k={470}
        basis={1050}
        pose={tut(HAELT_VOR, { ...REDET, auf: 1, breit: 0.6, braue: 0.8 }, 0.7, 4)}
      />
      <G.Eng x={800}>
        <Teil x={882} y={775} mass={1.25}>
          {R.KorbForm}
        </Teil>
      </G.Eng>
      <P
        n="physiklehrerin"
        x={1200}
        k={490}
        basis={1050}
        pose={tut({}, { ...STAUNEN, auf: 0, lid: 0 }, -0.8, -3)}
      />
    </K.Saal>
  </Blick>
);
/** Korb im Hochformat vor dem Pfleger */
const SoRedenDie = () => (
  <Blick quer={[960, 570, 520]} hoch={[960, 590, 820]} eng={[0.66, 960]}>
    <K.Saal>
      <P
        n="altenpfleger"
        x={1120}
        k={450}
        basis={1050}
        pose={tut({}, { ...BETRETEN, blick_y: 0.9 }, -0.5, 5)}
      />
      <P
        n="kind-2"
        x={820}
        k={560}
        basis={1100}
        pose={tut(GESTE.huefte('rechts'), { ...REDET, winkel: 0, lid: 0.1 }, 0.7, 4)}
      />
    </K.Saal>
  </Blick>
);
const Kaemme = () => (
  <Blick quer={[960, 550, 520]} hoch={[960, 570, 840]} eng={[0.66, 960]}>
    <K.Innen>
      <P
        n="grossvater"
        x={830}
        k={460}
        basis={1050}
        pose={tut({}, { ...ZWEIFEL, lid: 0.35, auf: 0.2, braue: 0.5 }, -0.9, -6)}
      />
      <P
        n="kursjunge"
        x={1130}
        k={545}
        basis={1150}
        pose={tut({}, { ...REDET, winkel: 0.4 }, -0.5, 4)}
      />
    </K.Innen>
  </Blick>
);
const MeintNicht = () => (
  <Blick quer={[620, 520, 480]} hoch={[640, 550, 800]} eng={[0.6, 640]}>
    <K.Ecke>
      <P
        n="tollenfigur"
        x={420}
        k={480}
        basis={1080}
        pose={tut(GESTE.hand_am_mund, { ...RUHIG, lid: 0.4 }, 0.6, 5)}
      />
      <P
        n="physiklehrerin"
        x={850}
        k={510}
        basis={1080}
        pose={tut(GESTE.haende_am_mund, { ...SORGE, lid: 0.2 }, -0.6, -6)}
      />
    </K.Ecke>
  </Blick>
);
const InsLicht = () => (
  <Blick quer={[1010, 440, 600]} hoch={[1040, 500, 900]}>
    <K.Saal>
      <P
        n="physiklehrerin"
        x={930}
        k={500}
        basis={1050}
        pose={tut(
          { oberarm_links: 72, unterarm_links: 66, hand_form_links: 'faust' },
          { ...NEUGIER, blick_y: -0.4, auf: 0.3, lid: 0.1 },
          0.8,
          5,
        )}
        haelt={ding('links', R.BeutelForm, 1050, 0.62)}
      />
    </K.Saal>
  </Blick>
);
const Ahnung = () => (
  <Blick quer={[960, 560, 380]} hoch={[960, 560, 620]} eng={[0.72, 960]}>
    <K.Innen banner={false}>
      <P
        n="physiklehrerin"
        x={820}
        k={480}
        basis={1100}
        pose={tut({}, { ...ZWEIFEL, blick_y: -0.6 }, 0.6, -4)}
      />
      <P
        n="kursjunge"
        x={1110}
        k={530}
        basis={1250}
        pose={tut({}, { ...RUHIG, auf: 0.4 }, -0.7, 5)}
      />
    </K.Innen>
  </Blick>
);

/* ---------- 9. Allscheid ---------- */

const Luftzug = () => (
  <Blick quer={[960, 520, 860]} hoch={[960, 540, 1040]} eng={[0.8, 960]}>
    <K.Innen offen>
      <Foto n="auswanderer" x={850} y={790} basis={560} pose={tut({}, RUHIG, 0)} />
      <Foto n="auswanderkind" x={970} y={810} basis={560} pose={tut({}, NEUGIER, 0)} />
      <Foto n="auswanderin" x={1090} y={795} basis={560} pose={tut({}, RUHIG, 0)} />
      <Gaeste von={420} bis={640} y={1000} zahl={2} basis={520} ab={2} />
      <Gaeste von={1330} bis={1560} y={1010} zahl={2} basis={520} ab={5} />
    </K.Innen>
  </Blick>
);
const WegHeim = () => (
  <Blick quer={[960, 500, 360]} hoch={[960, 520, 600]}>
    <K.Innen offen>
      <Foto
        n="auswanderer"
        x={960}
        y={1230}
        basis={1080}
        pose={tut({}, { ...RUHIG, auf: 0.3 }, 0.4, 5)}
      />
    </K.Innen>
  </Blick>
);
const Karneval = () => (
  <Blick quer={[960, 540, 520]} hoch={[960, 550, 820]}>
    <K.Saal>
      <N n="buerger-2" x={560} y={900} basis={560} pose={tut({}, BETRETEN, 0)} />
      <N
        n="direktorin"
        x={1330}
        y={900}
        basis={560}
        pose={tut({}, { ...ZWEIFEL, lid: 0.4 }, -0.5)}
      />
      <P
        n="lehrer"
        x={950}
        k={480}
        basis={1050}
        pose={tut(GESTE.klatschen, { ...LACHT, auf: 1 }, 0, 8)}
      />
    </K.Saal>
  </Blick>
);
const EineFamilie = () => (
  <Blick quer={[960, 560, 560]} hoch={[960, 560, 880]} eng={[0.62, 960]}>
    <K.Innen offen>
      <Foto
        n="auswanderer"
        x={760}
        y={1180}
        basis={1000}
        pose={tut({}, { ...RUHIG, auf: 0.25 }, 0.4)}
      />
      <Foto
        n="auswanderin"
        x={1140}
        y={1190}
        basis={1000}
        pose={tut({}, { ...RUHIG, auf: 0.35 }, 0.4, 3)}
      />
      <Foto n="auswanderkind" x={950} y={1080} basis={1000} pose={tut({}, NEUGIER, 0)} />
    </K.Innen>
  </Blick>
);
const NichtInDerGegend = () => (
  <Blick quer={[960, 500, 860]} hoch={[960, 540, 1040]} eng={[0.56, 960]}>
    <K.Saal>
      <N n="oma" x={520} y={860} basis={560} pose={tut({}, ZWEIFEL, 0.8)} />
      <N n="wirtin" x={680} y={840} basis={560} pose={tut({}, STAUNEN, 0.8)} />
      <N n="lederfigur" x={1260} y={840} basis={560} pose={tut(GESTE.arme_zu, ZWEIFEL, -0.8)} />
      <N n="feuerwehrfrau" x={1420} y={860} basis={560} pose={tut({}, STAUNEN, -0.8)} />
      <N n="buergermeister" x={1090} y={830} basis={560} pose={tut({}, BETRETEN, -0.8)} />
      <N n="nachbar" x={840} y={830} basis={560} pose={tut({}, STAUNEN, 0.6)} />
      <N
        n="lehrer"
        x={965}
        y={980}
        basis={640}
        pose={tut(HAELT_VOR, { ...NEUGIER, blick_y: 0.6 }, 0)}
      />
      <R.Liste x={965} y={790} mass={0.28} ruecken dreh={-3} />
    </K.Saal>
  </Blick>
);
const Nebenan = () => (
  <Blick quer={[960, 480, 380]} hoch={[960, 500, 620]}>
    <K.Saal kette={false}>
      <P
        n="oma"
        x={960}
        k={520}
        basis={1050}
        pose={tut(GESTE.zeigen('links'), { ...REDET, auf: 0.4, winkel: 0 }, -0.5, -4)}
      />
    </K.Saal>
  </Blick>
);
const VorHunger = () => (
  <Blick quer={[960, 510, 480]} hoch={[960, 540, 800]} eng={[0.56, 960]}>
    <K.Innen offen>
      <P
        n="lehrer"
        x={720}
        k={480}
        basis={1050}
        blick="rechts"
        pose={seite({ kopf: -8 }, { ...SORGE, auf: 0.2 })}
      />
      <Foto
        n="auswanderin"
        x={1190}
        y={1200}
        basis={1050}
        blick="links"
        pose={seite({}, { ...RUHIG, auf: 0.2 })}
      />
    </K.Innen>
  </Blick>
);
const Faulenzer = () => (
  <Blick quer={[960, 500, 290]} hoch={[960, 515, 480]}>
    <K.Innen banner={false}>
      <Foto
        n="auswanderin"
        x={960}
        y={1270}
        basis={1200}
        pose={tut({}, { ...SORGE, auf: 0.25 }, -0.5, 4)}
      />
    </K.Innen>
  </Blick>
);
const WerSagtSowas = () => (
  <Blick quer={[660, 540, 460]} hoch={[660, 550, 760]} eng={[0.62, 660]}>
    <K.Ecke>
      <P
        n="crew-5"
        x={500}
        k={550}
        basis={1200}
        pose={tut({}, { ...SORGE, auf: 0.45, zorn: 0.3 }, 0.6)}
      />
      <P n="oma" x={860} k={460} basis={1000} pose={tut({}, { ...BETRETEN, lid: 0.5 }, 0.7, 6)} />
    </K.Ecke>
  </Blick>
);
const MeineFamilie = () => (
  <Blick quer={[960, 505, 210]} hoch={[960, 515, 360]}>
    <K.Saal kette={false}>
      <P
        n="oma"
        x={960}
        k={510}
        basis={1350}
        pose={tut({}, { ...SORGE, auf: 0.18, lid: 0.25 }, 0.4, 4)}
      />
    </K.Saal>
  </Blick>
);
const BrotTeilen = () => (
  <Blick quer={[960, 600, 460]} hoch={[960, 590, 720]} eng={[0.72, 960]}>
    <K.Saal>
      <P
        n="kursjunge"
        x={780}
        k={520}
        basis={1300}
        pose={tut(
          { oberarm_links: 30, unterarm_links: 46 },
          { ...RUHIG, winkel: 0.6, blick_y: 0.4 },
          0.8,
          4,
        )}
      />
      <Foto
        n="auswanderkind"
        x={1150}
        y={1210}
        basis={1300}
        pose={tut(
          { oberarm_rechts: 24, unterarm_rechts: 50 },
          { ...NEUGIER, blick_y: 0.5 },
          -0.8,
          -4,
        )}
      />
      <G.Regung wie={(t) => ({ x: G.zug(t, 0.8, 2, -70, 26), y: -6 * Math.sin(t * 2) })}>
        <Element name="butterbrot" zeit="tag" x={966} y={850} mass={0.85} />
      </G.Regung>
    </K.Saal>
  </Blick>
);

/* ---------- 10. Die Sitzordnung ---------- */

const Setzen = () => (
  <Blick quer={[960, 540, 640]} hoch={[960, 550, 940]}>
    <K.Saal>
      <P
        n="buergermeister"
        x={960}
        k={460}
        basis={980}
        pose={tut(GESTE.klatschen, { ...REDET, winkel: 0.9 }, 0, 4)}
      />
      {[430, 640, 1290, 1500].map((x, i) => (
        <R.Stuhl key={x} x={x} y={960} mass={0.95} farbe={i % 2 ? '#8c1f30' : '#1f6f66'} />
      ))}
    </K.Saal>
  </Blick>
);
/** Schneller Schnitt: eine Person mit ihrem Stuhl */
const MitStuhl = ({
  n,
  sieht,
  ort: Ort = K.Saal,
  foto,
  miene,
  farbe,
  geneigt = 4,
  basis = 1050,
  k = 460,
}) => {
  const Wer = foto ? Foto : P;
  return (
    <Blick quer={[960, 560, 580]} hoch={[960, 570, 860]}>
      <Ort>
        <Wer
          n={n}
          x={960}
          {...(foto ? { y: 1190 } : { k })}
          basis={basis}
          pose={tut(HAELT_VOR, miene, sieht, geneigt)}
        />
        <R.Stuhl x={968} y={k + 0.5 * basis} mass={1.25} farbe={farbe} dreh={-6} />
      </Ort>
    </Blick>
  );
};
const ZORNIG = { ...REDET, zorn: 0.7, winkel: -0.5, braue: 0 };
const VaterStuhl = () => <MitStuhl n="nachbar" sieht={0.9} miene={ZORNIG} />;
const LederStuhl = () => (
  <MitStuhl n="lederfigur" sieht={-0.9} miene={ZORNIG} farbe="#8c1f30" ort={K.Innen} geneigt={-4} />
);
const CrewStuhl = () => <MitStuhl n="crew-1" sieht={0.8} miene={ZORNIG} basis={1050} k={480} />;
const ThelenStuhl = () => (
  <MitStuhl
    n="altenpfleger"
    sieht={-0.8}
    miene={ZORNIG}
    farbe="#8c1f30"
    ort={K.Innen}
    geneigt={-3}
  />
);
const KeinerAusDaun = () => (
  <Blick quer={[960, 540, 540]} hoch={[960, 560, 860]} eng={[0.6, 960]}>
    <K.Saal>
      <P
        n="feuerwehrfrau"
        x={740}
        k={480}
        basis={1020}
        pose={tut(HAELT_VOR, { ...ZORNIG, winkel: -0.2 }, 0.8, 4)}
      />
      <G.Eng x={740}>
        <R.Stuhl x={740} y={1000} mass={1.15} dreh={5} />
      </G.Eng>
      <P
        n="wirtin"
        x={1190}
        k={510}
        basis={1020}
        pose={tut(GESTE.huefte('links'), { ...ZWEIFEL, auf: 0.4 }, -0.8, -4)}
      />
    </K.Saal>
  </Blick>
);
/** Zusatz aus der Witzprüfung: das Kennzeichen */
const DauDraussen = () => (
  <Blick quer={[960, 550, 520]} hoch={[960, 560, 800]} eng={[0.56, 960]}>
    <K.Saal>
      <P
        n="crew-1"
        x={760}
        k={500}
        basis={1000}
        blick="rechts"
        pose={seite({ kopf: 4, oberarm_nah: 30, unterarm_nah: 70 }, ZORNIG)}
      />
      <P
        n="crew-5"
        x={1170}
        k={500}
        basis={1000}
        blick="links"
        pose={seite({ kopf: 4 }, { ...RUHIG, lid: 0.1 })}
      />
    </K.Saal>
  </Blick>
);
const WAGEN = {
  gruen: { farbe: '#2f6f63', dunkel: '#1d4a42', kennung: 'DAU MO 1' },
  gelb: { farbe: '#c9a13a', dunkel: '#8a6a20', kennung: 'DAU PF 7' },
  rot: { farbe: '#8c1f30', dunkel: '#5a1420', kennung: 'DAU JD 27' },
};
const Kennzeichen = () => {
  const hoch = useFormat() === 'hoch';
  return (
    <Blick quer={[960, 740, 680]} hoch={[960, 630, 900]}>
      <K.Haus nacht ginster={false}>
        {!hoch && <R.Heck x={585} y={690} mass={0.72} {...WAGEN.gruen} />}
        <R.Heck x={hoch ? 1070 : 1335} y={690} mass={0.72} {...WAGEN.gelb} />
        <R.Heck x={hoch ? 880 : 960} y={1000} mass={0.8} {...WAGEN.rot} />
      </K.Haus>
    </Blick>
  );
};
const NichtSoLaut = () => (
  <Blick quer={[960, 490, 260]} hoch={[960, 505, 430]}>
    <K.Saal kette={false}>
      <P n="crew-1" x={960} k={500} basis={1250} pose={tut({}, { ...SORGE, auf: 0.25 }, 0.9, 8)} />
    </K.Saal>
  </Blick>
);
const NebenMehren = () => (
  <MitStuhl
    foto
    n="auswanderer"
    sieht={0.7}
    miene={{ ...RUHIG, auf: 0.3, winkel: -0.4 }}
    farbe="#a5713c"
    ort={K.Innen}
  />
);
const DrehtSichLangsam = () => (
  <Blick quer={[960, 505, 240]} hoch={[960, 515, 400]}>
    <K.Saal kette={false}>
      <P
        n="feuerwehrfrau"
        x={960}
        k={510}
        basis={1300}
        wie={(t) => ({
          pose: {
            kopf: G.zug(t, 0.5, 2.4, 5, -3),
            gesicht: { blick_x: G.zug(t, 0.5, 2.4, -0.9, 0.95) },
          },
        })}
        pose={tut({}, { lid: 0.35, zorn: 0.9, braue: -0.4, winkel: -0.6 }, 0.95, -3)}
      />
    </K.Saal>
  </Blick>
);
/** Im Hochformat liegt der Saal quer im Bild, sonst wären die Leute am Rand nicht zu sehen */
const VonOben = () =>
  useFormat() === 'hoch' ? (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: 1920,
        height: 1080,
        transformOrigin: '0 0',
        transform: 'translateX(1080px) rotate(90deg)',
      }}
    >
      <K.Oben />
    </div>
  ) : (
    <Blick quer={[960, 540, 1080]} hoch={[960, 540, 1080]}>
      <K.Oben />
    </Blick>
  );
const VonAllein = () => (
  <Blick quer={[960, 700, 560]} hoch={[960, 700, 800]} eng={[0.62, 960]}>
    <Unterm beine={false}>
      <Sabberspur x1={1230} x2={1560} y={930} dicke={12} />
      <Klein x={710} y={900} bild="selbstzufrieden_halb_rechts" mass={0.85} hm={0.58} />
      <Breit x={1130} y={926} bild="gelangweilt_halb_links" mass={0.76} hm={0.62} />
    </Unterm>
  </Blick>
);

const L = 'Lehrer';
const BM = 'Bürgermeister';
const FW = 'Feuerwehrfrau';
const AP = 'Altenpfleger';
const BIESE = 'De biese Muff';
const BREIT = 'De breide Muff';
export const TEIL2 = [
  {
    titel: 'Der letzte Tisch',
    bilder: [
      [
        'Halbtotale',
        LeuteVonHier,
        'Familie Grzegorzewski sucht einen Platz. Der Lehrer breitet die Arme aus.',
        [[L, 'Endlich! Leute von hier! Und Sie heißen?']],
      ],
      ['Nah', Name, '', [['Vater', 'Grzegorzewski.']]],
      ['Detail', Bricht, 'Der Bleistift bricht ab.', [[L, 'Ich schreibe mal Müller.']]],
      [
        'Halbnah',
        ImZeugnis,
        '',
        [
          ['Mutter Grzegorzewski', 'Sie schreiben unseren Namen seit zwei Jahren ins Zeugnis.'],
          ['Sohn', 'Falsch.'],
        ],
      ],
      [
        'Halbtotale',
        AmHeizkoerper,
        'Frei ist nur noch der Tisch am Heizkörper. Dort sitzen die Punker. Der Vater hält seine Familie zurück.',
        [],
      ],
      [
        'Nah',
        NurSamstags,
        'Er zieht den Lehrer beiseite.',
        [
          [
            'Vater',
            'Da nicht. Wissen Sie, wir haben uns angepasst. Wir mähen nur samstags. Das kann man ja wohl erwarten.',
            'leise',
          ],
        ],
      ],
      [
        'Halbnah',
        Seit1654,
        '',
        [
          [L, 'Ihr seid aber wirklich nicht von hier!'],
          ['lederfigur', 'Meine Familie wohnt hier seit 1654.'],
          [L, 'Und wie nennt man euch im Dorf?'],
          ['lederfigur', 'Die da.'],
        ],
      ],
      [
        'Nah',
        DieDaHinten,
        '',
        [
          [L, 'Und mit vollem Namen?'],
          ['tollenfigur', 'Die da hinten.'],
        ],
      ],
      [
        'Halbnah',
        WoherSalat,
        'Auf dem Tisch steht, natürlich, Nudelsalat.',
        [
          [L, 'Und woher ist Ihr Salat?'],
          ['tollenfigur', 'Vom Supermarkt. Hinten.'],
        ],
      ],
      ['Detail', Regional, 'Der Lehrer schreibt.', [[L, 'Regional.', 'zufrieden']]],
      [
        'Nah, Seite',
        Neubaugebiet,
        'Die beiden mustern sich.',
        [
          ['lederfigur', 'Neubaugebiet, oder? Hier sitzen nur Leute, die nirgends dazugehören.'],
          ['Vater', 'Da gehören wir nicht dazu.'],
          ['tollenfigur', 'Dann dürft ihr.'],
          ['Vater', 'Wir wollen aber nicht.'],
          ['tollenfigur', 'Dann erst recht.'],
        ],
      ],
      ['Halbnah', DenkenNach, 'Alle vier denken nach. Es führt zu nichts.', []],
      [
        'Halbnah',
        Iro,
        'Die Oma stellt Teller hin und zeigt die Höhe.',
        [['Oma', 'Meinem Großvater sein Iro war noch höher. Der kam in keine Kirche rein.']],
      ],
      [
        'Nah, Seite',
        WegenDerTuer,
        '',
        [
          [L, 'Aus Glaubensgründen?'],
          ['Oma', 'Wegen der Tür.'],
        ],
      ],
      [
        'Halbnah, unterm Tisch',
        MuffsUnterm,
        '',
        [
          [BREIT, 'Die sind doch von hier. Müssen die auch raus?'],
          [BIESE, 'Die sehen net so aus.'],
          [BREIT, 'Du siehst auch net so aus.'],
        ],
      ],
      ['Großaufnahme', Kruemelkoffer, '', [[BIESE, 'Halt den Rand, du Krümelkoffer!']]],
    ],
  },
  {
    titel: 'Der Weitgereiste',
    bilder: [
      ['Detail', InUndOut, 'Zwei Spalten auf dem Handy: „In“ und „Out“.', []],
      [
        'Halbnah',
        Tippt,
        'Die Kids sitzen in der Ecke.',
        [['Crew 1', 'Socken in Sandalen. Out. Und er weiß es nicht mal. Voll tragic.', 'tippt']],
      ],
      [
        'Detail',
        HoseInSocken,
        'Crew 5 hat selbst die Hosenbeine in den Socken und zieht daran.',
        [],
      ],
      ['Detail, vom Boden', SandalenKommen, 'Die Sandalen kommen näher.', []],
      [
        'Halbtotale',
        SetztSichDazu,
        'Der Lehrer setzt sich dazu, der Bürgermeister auch.',
        [[L, 'Na, du bist bestimmt gut in Mathe!']],
      ],
      ['Nah', Fuenf, '', [['Crew 3', 'Ich hab ’ne Fünf. Bei Ihnen.']]],
      [
        'Halbnah',
        Vollpension,
        'Er schwärmt.',
        [
          [
            L,
            'Ich bin früher ja viel gereist. Ganz weit runter. Oder rauf. Jedenfalls war es warm. Oder sehr kalt.',
          ],
          [L, 'Da lebte ein Stamm. So ursprünglich! So glücklich! Die hatten ja gar nichts.'],
          ['Crew 3', 'Und Sie?'],
          [L, 'Vollpension.'],
        ],
      ],
      [
        'Traumbild',
        Handtuch,
        'Kitschige Sonne, Palme, Eisscholle. Darin nur er.',
        [
          [
            L,
            'Jeden Morgen um sechs habe ich mein Handtuch auf ihren Strand gelegt. Das haben die sofort respektiert.',
          ],
        ],
      ],
      [
        'Großaufnahme',
        Kolonialismus,
        '',
        [['Crew 3', 'Das ist literally Kolonialismus. Mit Frottee.']],
      ],
      [
        'Traumbild, Totale',
        WeisserMann,
        'Er steht mitten auf dem Platz und ruft.',
        [
          [
            L,
            'Abends wollte ich mit allen etwas spielen. Also stelle ich mich mitten auf den Platz und rufe: ‚Wer hat Angst vorm weißen Mann?‘',
          ],
        ],
      ],
      [
        'Traumbild',
        Weggelaufen,
        'Nur noch Staub und Badelatschen. Er lacht schon.',
        [[L, 'Da sind alle aufgestanden und weggelaufen! Das ganze Dorf!']],
      ],
      ['Halbnah', Kuehlschrank, 'Niemand lacht. Ein Kühlschrank brummt.', []],
      [
        'Halbnah',
        NichtGespielt,
        '',
        [
          ['Crew 1', 'Bro. Die haben nicht gespielt.'],
          [L, 'Doch, doch! Die kamen drei Tage nicht zurück!'],
        ],
      ],
      [
        'Halbnah',
        Gaensehaut,
        '',
        [
          ['Crew 3', 'Das ist so cringe, ich krieg Gänsehaut nach innen.'],
          [
            'Crew 5',
            'Und rassistisch. Gibt’s ein Video zu. Zwölf Sekunden. Ich bin da quasi Experte.',
          ],
        ],
      ],
      [
        'Nah',
        AndereZeiten,
        '',
        [[L, 'Das waren andere Zeiten. Da hat man noch gelacht, wenn man beleidigt wurde.']],
      ],
      [
        'Augen',
        WerIstMan,
        'Der Lehrer denkt nach. Es dauert.',
        [['Crew 1', 'Wer ist ‚man‘?', 'aus dem Off']],
      ],
      [
        'Halbnah',
        VierzigMinuten,
        'Der Bürgermeister hilft.',
        [
          [BM, 'Man darf ja heute gar nix mehr sagen.'],
          ['Crew 5', 'Sie reden seit vierzig Minuten.'],
        ],
      ],
      [
        'Nah, Seite',
        Trinkgeld,
        '',
        [
          [BM, 'Im Hotel haben die mich immer ‚Chef‘ genannt. Da gab et noch Respekt.'],
          ['Crew 3', 'Das nennt man Trinkgeld.'],
        ],
      ],
      [
        'Großaufnahme',
        InKoeln,
        'Kurz tut er allen leid.',
        [[BM, 'In Köln hat mich der Kellner gefragt, ob ich auch Deutsch kann.', 'leiser']],
      ],
      ['Halbnah', NetVonDa, 'Vorbei.', [[BM, 'Un der war net mal von da!']]],
      [
        'Detail',
        ZweiListen,
        'Der Lehrer entdeckt das Handy. Zwei Listen nebeneinander.',
        [
          [L, 'Moment. Ihr habt ja auch eine Liste!'],
          ['Crew 1', 'Das ist was komplett anderes.'],
          [L, 'Wieso?'],
        ],
      ],
      ['Nah', Digital, '', [['Crew 1', 'Unsere ist digital.']]],
    ],
  },
  {
    titel: 'Bisschen weiter',
    bilder: [
      [
        'Halbtotale',
        NeueGaeste,
        'Die Tür geht auf, gedrückt. Mutter mit Nudelsalat, Großvater, Junge mit Kursheft.',
        [],
      ],
      [
        'Nah',
        VomDorf,
        'Hinter ihm bestellt die Feuerwehrfrau auf Platt Kartoffeln.',
        [
          [
            L,
            'Ach, da sind ja endlich die Leute vom Dorf! Ich sage es Ihnen ehrlich: Man versteht hier heute kaum einen.',
          ],
        ],
      ],
      ['Nah', NichtAlles, '', [['Mutter', 'Ja. Ich verstehe auch nicht alles.']]],
      [
        'Nah, Seite',
        HinterDaun,
        '',
        [
          [L, 'Sehen Sie! Und Ihr Dialekt, herrlich! Das ist doch hinter Daun?'],
          ['Mutter', 'Bisschen weiter.'],
        ],
      ],
      [
        'Detail',
        KapitelZwei,
        'Der Junge blättert.',
        [['Junge', 'Kapitel zwei. Begrüßung.', 'liest']],
      ],
      [
        'Nah, Seite',
        UnMuss,
        'Kopfnicken, sonst nichts.',
        [
          [FW, 'Un?'],
          ['Mutter', 'Muss.'],
        ],
      ],
      ['Großaufnahme', VonHier, '', [[FW, 'Die is von hier.', 'gerührt']]],
      [
        'Nah',
        Fluestert,
        '',
        [
          [AP, 'Das sind die Geflüchteten.', 'flüstert'],
          [L, 'Ah ja. Ich verstehe. Vor was sind Sie denn geflohen?'],
        ],
      ],
      ['Großaufnahme', VorKrieg, '', [['Mutter', 'Vor Krieg.']]],
      ['Detail', LoeffelFaellt, 'Ein Löffel fällt.', []],
      [
        'Halbnah',
        BandHoertAuf,
        'Die Band hört auf zu spielen.',
        [[L, 'Ach, stimmt. Ja. Das ist natürlich eine üble Sache.', 'aus dem Off']],
      ],
      [
        'Halbnah',
        InDieTeller,
        'Alle schauen in ihre Teller. Einer hat gar keinen und schaut trotzdem hinein.',
        [],
      ],
      ['Halbnah', AufKipp, 'Alle nicken erleichtert.', [['Wirtin', 'Ich stell mal auf Kipp.']]],
      [
        'Detail',
        KapitelVier,
        'Der Junge macht einen Haken.',
        [['Junge', 'Kapitel vier. Bei Problemen lüften.', 'liest']],
      ],
      [
        'Halbnah',
        Nudelsalat,
        '',
        [
          [L, 'Aber man sieht es Ihnen gar nicht an!'],
          ['Mutter', 'Das ist der Nudelsalat. Im Kurs haben sie gesagt: immer mitbringen.'],
        ],
      ],
      [
        'Detail',
        KapitelSechs,
        'Der Junge blättert weiter.',
        [['Junge', 'Kapitel sechs. Um zwölf sagen alle ‚Mahlzeit‘. Es isst keiner.', 'liest']],
      ],
      ['Halbnah', Brot, 'Er will die Lage retten, laut und langsam.', [[AP, 'BROT. HIER. GUT.']]],
      [
        'Halbnah',
        SoRedenDie,
        'Er sieht den Korb an, als hätte der es gesagt.',
        [['Tochter', 'Papa. So reden die sonst mit dir.']],
      ],
      [
        'Halbnah',
        Kaemme,
        'Der Großvater mustert den Saal und murmelt.',
        [['Junge', 'Opa fragt, ob es hier keine Kämme gibt.', 'übersetzt']],
      ],
      [
        'Nah',
        MeintNicht,
        '',
        [
          ['Mutter', 'Er meint es nicht so.', 'peinlich berührt'],
          ['tollenfigur', 'Doch.'],
        ],
      ],
      [
        'Halbnah',
        InsLicht,
        'Sie hat dem Lehrer den Beutel abgenommen.',
        [['Mutter', 'Ich bin Lehrerin für Physik. Jemand hat gezogen. Viel Kraft. Wenig …']],
      ],
      [
        'Nah',
        Ahnung,
        'Sie sucht das Wort.',
        [
          ['Junge', 'Ahnung.'],
          ['Mutter', 'Danke.'],
        ],
      ],
    ],
  },
  {
    titel: 'Allscheid',
    bilder: [
      ['Totale', Luftzug, 'Ein Luftzug. Drei Menschen wie auf einer alten Fotografie.', []],
      [
        'Nah',
        WegHeim,
        'Er nimmt den Hut ab.',
        [['Auswanderer', 'Guten Abend. Wir suchen den Weg heim.']],
      ],
      [
        'Halbnah',
        Karneval,
        'Er lacht allein.',
        [[L, 'Ist denn schon Karneval? Köstlich! Was stellen Sie denn dar?']],
      ],
      [
        'Halbnah',
        EineFamilie,
        '',
        [
          ['Auswanderer', 'Eine Familie.'],
          ['Auswanderin', 'Aus Allscheid.'],
        ],
      ],
      [
        'Totale',
        NichtInDerGegend,
        'Der ganze Saal dreht sich zu ihm um.',
        [[L, 'Allscheid. Das ist aber nicht hier in der Gegend?', 'blättert']],
      ],
      [
        'Nah',
        Nebenan,
        '',
        [['Oma', 'Das war gleich nebenan. 1852 sind sie weg, fast das ganze Dorf.']],
      ],
      [
        'Nah, Seite',
        VorHunger,
        '',
        [
          [L, 'Vor was sind Sie denn geflohen?'],
          ['Auswanderin', 'Vor Hunger.'],
          [L, 'Ach. Stimmt.', 'leise'],
        ],
      ],
      [
        'Großaufnahme',
        Faulenzer,
        '',
        [['Auswanderin', 'Und hinterher hieß es, wir wären Faulenzer gewesen.']],
      ],
      ['Halbnah', WerSagtSowas, 'Lange Pause.', [['Crew 5', 'Wer sagt denn so was?']]],
      ['Großaufnahme', MeineFamilie, '', [['Oma', 'Meine Familie.']]],
      ['Nah', BrotTeilen, 'Der Junge schiebt dem Auswandererkind sein Brot hin.', []],
    ],
  },
  {
    titel: 'Die Sitzordnung',
    bilder: [
      ['Halbnah', Setzen, 'Es klingt einfach.', [[BM, 'So! Dann setzen wir uns mal alle.']]],
      [
        'Halbnah, Schnitt',
        VaterStuhl,
        'Jeder mit einem Stuhl in der Hand.',
        [['Vater', 'Aber nicht neben die Punker.']],
      ],
      ['Halbnah, Schnitt', LederStuhl, '', [['lederfigur', 'Nicht neben das Neubaugebiet.']]],
      ['Halbnah, Schnitt', CrewStuhl, '', [['Crew 1', 'Nobody neben Socken.']]],
      ['Halbnah, Schnitt', ThelenStuhl, '', [[AP, 'Nicht neben die mit Mayo.']]],
      [
        'Halbnah',
        KeinerAusDaun,
        '',
        [
          [FW, 'Ech setze net newwent Daun.'],
          ['Wirtin', 'Hier ist gar keiner aus Daun.'],
          [FW, 'Joot.'],
        ],
      ],
      ['Nah, Seite', DauDraussen, '', [['Crew 1', 'Die haben DAU auf dem Kennzeichen.']]],
      [
        'Detail, Schnitt nach draußen',
        Kennzeichen,
        'Vor dem Bürgerhaus. Alle haben DAU.',
        [['Crew 5', 'Wir auch.', 'aus dem Off']],
      ],
      [
        'Großaufnahme',
        NichtSoLaut,
        'Blick über die Schulter.',
        [['Crew 1', 'Bro. Nicht so laut.', 'leise']],
      ],
      [
        'Halbnah, Schnitt',
        NebenMehren,
        '',
        [['Auswanderer', 'Arm waren wir. Aber neben Mehren sitzen wir nicht.']],
      ],
      ['Großaufnahme', DrehtSichLangsam, 'Sie dreht sich sehr langsam zu ihm um.', []],
      [
        'Totale von oben',
        VonOben,
        'Alle stehen am Rand, so weit weg wie möglich. In der Mitte vierzig leere Stühle.',
        [],
      ],
      [
        'Nah, unterm Tisch',
        VonAllein,
        '',
        [
          [BREIT, 'Müssen wir gar nix machen?'],
          [BIESE, 'Nee. Dat läuft von allein.', 'gerührt'],
        ],
      ],
    ],
  },
];
