import { random } from 'remotion';
import { useFormat } from '../format.js';
import { Postbote as Brieftraeger } from '../lost-in-translation/leute.jsx';
import { FREUDE, GESTE, STAUNEN, tut } from '../musikwettbewerb/bilder.jsx';
import { LeereGitarre, Standtrommel, Teil } from '../musikwettbewerb/requisiten.jsx';
import { Terminbild } from '../Terminbild.jsx';
import { useLage } from '../weltstadt/lage.jsx';
import { L, duenn, strich } from '../weltstadt/strich.js';
import * as B from './bands.jsx';
import {
  Bewegt,
  Blick,
  Breit,
  Klein,
  LACHT,
  Laut,
  Lebt,
  N,
  REDET,
  SORGE,
  STOLZ,
  ZWEIFEL,
  ding,
  seite,
  useEng,
} from './gemeinsam.jsx';
import * as K from './kulissen.jsx';
import { useRegie } from './leben.jsx';
import { FLUSEN_BREIT, Zerstieben } from '../Muff.jsx';
import * as P from './post.jsx';
import * as R from './requisiten.jsx';
import { BmNah, InDieKugel } from './szenen-2.jsx';
import { SickelNah } from './szenen-1.jsx';

/* Szenen 10 bis 13: Die schweigende Mehrheit, der Bruch, alle spielen, die Post von gestern */

const { Volk, Showsaal, Showgegen, Oben, Inhalt } = K;
const Postbote = (props) => (
  <Lebt Teil={Brieftraeger} n="kommissar" licht="dorfgemeinschaftshaus_nacht" {...props} />
);
const V = ({ x, ...mehr }) => <R.Verkleidet x={useEng(x)} {...mehr} />;
/** Bürste steckt im Ohr (Kopfeinheiten) */
const IM_OHR = (
  <g transform="translate(96 392) rotate(74) scale(0.8)">
    <R.KlobuersteBild />
  </g>
);

/* ---------- 10. Die schweigende Mehrheit ---------- */

const Wirft = () => (
  <Blick quer={[960, 590, 820]} hoch={[880, 560, 1060]}>
    <Showgegen tuer>
      <Volk
        name="s10a"
        blick="vorn"
        stimmung="staunen"
        von={40}
        bis={1880}
        reihen={[
          [710, 66],
          [755, 70],
        ]}
        frei={[[740, 1180]]}
      />
      <Postbote
        x={960}
        y={800}
        basis={470}
        pose={tut(
          { oberarm_links: 96, unterarm_links: 8, oberarm_rechts: 70, unterarm_rechts: 20 },
          REDET,
          -0.4,
          -8,
        )}
      />
      <P.Schmuddelpaket x={760} y={890} mass={0.62} dreh={-17} />
      <Bewegt regie="paketschatten" um={[760, 994]}>
        <Teil>
          <path d="M600 994Q760 976 930 994Q850 1012 760 1012Q660 1010 600 994Z" fill="#12180f" />
        </Teil>
      </Bewegt>
    </Showgegen>
  </Blick>
);
const Geplatzt = () => (
  <Blick quer={[960, 600, 800]} hoch={[960, 580, 1040]} eng={[0.62, 960]}>
    <Showgegen>
      <Volk
        name="s10b"
        blick="vorn"
        stimmung="staunen"
        von={40}
        bis={1880}
        reihen={[
          [740, 70],
          [790, 74],
        ]}
      />
      <P.Schmuddelpaket
        offen
        x={960}
        y={960}
        mass={1.15}
        darin={
          <>
            <V x={830} y={880} mass={0.68} bild="ertappt_vorn" />
            <V figur="breider-muff" x={1100} y={880} mass={0.62} bild="gelangweilt_vorn" />
          </>
        }
      />
      <P.Schwall name="platz" von={[560, 420]} nach={[1420, 520]} zahl={7} breit={180} mass={0.6} />
    </Showgegen>
  </Blick>
);
const Ah = () => (
  <Blick quer={[960, 590, 380]} hoch={[960, 590, 620]}>
    <Showsaal tisch={false} kugel={4} kran={false}>
      <N
        n="saengerin"
        x={960}
        y={1170}
        basis={820}
        pose={tut(GESTE.arme_zu, { braue: 0.6, lid: 0.45, winkel: 0.5, auf: 0.35 }, -0.3, 7)}
      />
    </Showsaal>
  </Blick>
);
const Hinterwand = ({
  name,
  children,
  reihen = [
    [760, 72],
    [810, 76],
  ],
}) => (
  <Showgegen>
    <Volk name={name} blick="vorn" stimmung="neugier" von={40} bis={1880} reihen={reihen} />
    {children}
  </Showgegen>
);
const Mehrheit = () => (
  <Blick quer={[960, 720, 460]} hoch={[930, 700, 760]}>
    <Hinterwand name="s10d">
      <V x={930} y={960} mass={1.25} bild="meckert_vorn" />
      <V figur="breider-muff" x={1400} y={985} mass={1.05} bild="gelangweilt_halb_links" />
    </Hinterwand>
  </Blick>
);
const ZuZweit = () => (
  <Blick quer={[960, 590, 420]} hoch={[900, 600, 680]}>
    <Showsaal tisch={false} kugel={4} kran={false}>
      <N n="gitarrist" x={1190} y={1190} basis={790} blick="links" pose={seite({}, ZWEIFEL)} />
      <N
        n="bassistin"
        x={890}
        y={1090}
        basis={800}
        pose={tut(
          { oberarm_rechts: 26, unterarm_rechts: 124, hand_form_rechts: 'peace' },
          { ...ZWEIFEL, auf: 0.35 },
          -0.3,
          6,
        )}
      />
    </Showsaal>
  </Blick>
);
const Welche = () => (
  <Blick quer={[960, 740, 420]} hoch={[950, 620, 1000]} eng={[0.68, 960]}>
    <Hinterwand name="s10f">
      <V figur="breider-muff" x={1190} y={975} mass={1.1} bild="ratlos_halb_links" />
      <V x={740} y={960} mass={1.12} bild="meckert_halb_rechts" />
    </Hinterwand>
  </Blick>
);
const Stumm = ({ fliege }) => (
  <Blick
    quer={fliege ? [1130, 690, 520] : [960, 620, 860]}
    hoch={fliege ? [1130, 660, 620] : [960, 580, 1060]}
    eng={fliege ? undefined : [0.62, 990]}
  >
    <Hinterwand name="s10g">
      <Teil x={960} y={430} dreh={-2}>
        <path d="M-280 -64L276 -70L284 62L-276 70Z" fill="#a08250" {...strich} />
        <path d="M-278 40L282 32L284 62L-276 70Z" fill="#7d6238" />
        <text textAnchor="middle" y={-8} fontFamily="Alata" fontSize={44} fill="#0b1113">
          Die schweigende
        </text>
        <text textAnchor="middle" y={38} fontFamily="Alata" fontSize={44} fill="#0b1113">
          Mehrheit
        </text>
        <path d="M-240 -66V-240M236 -70V-240" fill="none" stroke={L} strokeWidth={6} />
      </Teil>
      <V figur="breider-muff" x={1190} y={900} mass={0.8} bild="stimmt_zu_vorn" />
      <Trommel />
      <V x={730} y={950} mass={0.92} bild="selbstzufrieden_vorn" />
      <Gitarre />
      {fliege && <R.Fliege x={1030} y={560} mass={0.8} />}
    </Hinterwand>
  </Blick>
);
const Gitarre = () => {
  const x = useEng(560);
  return (
    <Bewegt regie="gitarre" um={[x, 950]}>
      <LeereGitarre x={x} y={950} mass={1.25} />
    </Bewegt>
  );
};
const Trommel = () => {
  const x = useEng(1180);
  return (
    <Bewegt regie="trommel" um={[x, 960]}>
      <Standtrommel x={x} y={960} mass={1.15} />
    </Bewegt>
  );
};
/** Klobürste von Hand zu Hand, von Schulter zu Schulter den Turm hinauf */
const RAEUBERLEITER = [
  ['schlagzeuger', 372, 0.62],
  ['baeuerin', 300, 0.62],
  ['lehrer', 236, 0.62],
  ['handwerkerin', 180, 0.6],
  ['crew-3', 136, 0.5],
];
const Hinauf = () => {
  let y = 1064;
  return (
    <Blick quer={[840, 560, 820]} hoch={[870, 550, 1050]}>
      <K.TurmBlick />
      {RAEUBERLEITER.map(([n, basis, schulter], i) => {
        const fuss = y;
        y -= basis * schulter;
        const x = 700 + (1064 - fuss) * 0.17;
        return (
          <N
            key={n}
            n={n}
            x={x}
            y={fuss}
            basis={basis}
            frei={i > 0}
            pose={tut(
              i === 4
                ? { oberarm_links: 150, unterarm_links: 10, oberarm_rechts: 30 }
                : {
                    oberarm_links: 128,
                    unterarm_links: 30,
                    oberarm_rechts: 60,
                    unterarm_rechts: 60,
                  },
              { ...SORGE, blick_y: -0.8 },
              0.4,
              i % 2 ? 5 : -5,
            )}
          />
        );
      })}
      <R.Klobuerste x={846} y={296} mass={0.42} dreh={200} />
      <Volk name="s10i" stimmung="staunen" von={300} bis={1700} reihen={[[1085, 96]]} />
    </Blick>
  );
};
const Geruehrt = () => (
  <SickelNah
    gesicht={{ braue: 0.9, lid: 0.45, winkel: 0.3, auf: 0.4, zaehne: 0.5 }}
    haltung={GESTE.klatschen}
    traegt={
      <g fill="#8fbcc0" stroke={L} strokeWidth={4} transform="translate(0 -172)">
        <path d="M-34 424Q-22 446 -28 456Q-36 464 -44 456Q-50 446 -34 424Z" />
        <path d="M40 440Q52 462 46 472Q38 480 30 472Q24 462 40 440Z" />
      </g>
    }
  />
);
const Nurdie = () => (
  <Blick quer={[1340, 580, 440]} hoch={[1340, 570, 820]} eng={[0.68, 1340]}>
    <Oben
      tun={{
        pfauenfigur: [tut(GESTE.klatschen, { ...LACHT, lid: 0.4 }, 0.4, 6)],
        spiegelfigur: [tut(GESTE.jubel, { ...REDET, lid: 0.2 }, -0.3, -6)],
      }}
    />
  </Blick>
);
const SICH = GESTE.klatschen;
const Umarmen = () => (
  <Blick quer={[960, 560, 880]} hoch={[960, 560, 1080]} eng={[0.44, 960]}>
    <Oben
      traegt={{ buergermeister: IM_OHR }}
      tun={{
        buergermeister: [tut({}, { ...ZWEIFEL, braue: 0.6 }, 0.5, 5)],
        sickelzahn: [tut(SICH, { braue: 0.6, lid: 1, winkel: 1 }, 0, 9)],
        pfauenfigur: [tut(SICH, { braue: 0.6, lid: 1, winkel: 1 }, 0, -9)],
        spiegelfigur: [tut(SICH, { braue: 0.6, lid: 1, winkel: 1 }, 0, 9)],
      }}
    />
  </Blick>
);
const Gefaellt = () => (
  <Blick quer={[960, 740, 440]} hoch={[950, 620, 1000]} eng={[0.68, 960]}>
    <Hinterwand name="s10n">
      <V figur="breider-muff" x={1200} y={975} mass={1.1} bild="selbstzufrieden_halb_links" />
      <V x={740} y={960} mass={1.12} bild="ertappt_halb_rechts" />
    </Hinterwand>
  </Blick>
);
const Vier = () => (
  <Blick quer={[960, 490, 940]} hoch={[960, 520, 1040]} eng={[0.5, 960]}>
    <Showsaal tisch={false} kugel={4} kran={{ zahl: 4, haken: 440 }} kugelmass={0.86}>
      <N
        n="handwerkerin"
        x={1130}
        y={985}
        basis={720}
        pose={tut(
          {
            oberarm_links: 140,
            unterarm_links: 20,
            hand_form_links: 'zeigen',
            oberarm_rechts: 84,
            unterarm_rechts: 10,
          },
          { ...SORGE, auf: 0.4 },
          0,
          -5,
        )}
      />
    </Showsaal>
  </Blick>
);

/* ---------- 11. Kräftig schütteln ---------- */

const MUFFS_OBEN = (
  <>
    <R.Verkleidet x={-86} y={-120} mass={0.24} bild="ertappt_vorn" />
    <R.Verkleidet figur="breider-muff" x={76} y={-96} mass={0.27} bild="panik_vorn" />
  </>
);
const Geschuettelt = () => (
  <Blick quer={[960, 540, 1000]} hoch={[960, 560, 1060]} eng={[0.6, 960]}>
    <Showsaal tisch={false} kugel={false} kran={{ zahl: 4, haken: 330, greift: 1, seilX: 40 }}>
      <K.Kugel x={1000} y={548} dreh={11} fuss={false}>
        <Inhalt zahl={4} muffs={MUFFS_OBEN} mund={0.8} />
      </K.Kugel>
      <Bewegt regie="striche" um={[1000, 540]}>
        <Teil>
          <path
            d="M700 380Q650 520 700 680M660 420Q620 530 660 640M1300 420Q1350 560 1300 700M1344 470Q1384 570 1344 660"
            fill="none"
            stroke="#f2ead2"
            strokeWidth={8}
            strokeLinecap="round"
          />
        </Teil>
      </Bewegt>
      <N
        n="lehrer"
        x={620}
        y={960}
        basis={560}
        pose={tut(GESTE.jubel, { ...REDET, winkel: 0.8 }, 0.5, 5)}
      />
      <Volk
        name="s11b"
        stimmung="staunen"
        reihen={[
          [1030, 82],
          [1090, 92],
        ]}
      />
    </Showsaal>
  </Blick>
);
/** Innenansicht: alles fliegt durcheinander */
const GLAS_INNEN = (
  <Teil>
    <path d="M0 0H1920V1080H0Z" fill="#24584f" />
    <path
      d="M100 -40Q-60 540 140 1120M1820 -40Q1980 540 1780 1120"
      fill="none"
      {...strich}
      strokeWidth={46}
    />
    <path
      d="M100 -40Q-60 540 140 1120M1820 -40Q1980 540 1780 1120"
      fill="none"
      {...strich}
      stroke="#a9d3c6"
      strokeWidth={30}
    />
    <path d="M250 160Q170 330 180 520" fill="none" {...strich} stroke="#e2f2ea" strokeWidth={24} />
  </Teil>
);
const Loeffel = ({ x, y, dreh }) => (
  <Teil {...{ x, y, dreh }} mass={0.8}>
    <path d="M0 0L4 -120" stroke={L} strokeWidth={16} strokeLinecap="round" />
    <path d="M0 0L4 -120" stroke="#b9c4c2" strokeWidth={8} strokeLinecap="round" />
    <path
      d="M4 -190Q32 -176 26 -140Q16 -112 4 -112Q-10 -112 -18 -140Q-24 -176 4 -190Z"
      fill="#b9c4c2"
      {...duenn}
    />
  </Teil>
);
const Durcheinander = () => (
  <Blick quer={[960, 540, 1000]} hoch={[960, 540, 1080]}>
    {GLAS_INNEN}
    <B.Brett x={900} y={760} mass={0.9} dreh={-28} fuesse={false} streicht={0} />
    <B.Wal x={600} y={930} mass={0.86} dreh={-16} mund={1} wach={0.9} band={false} />
    <B.Sofaband x={1180} y={470} mass={0.86} dreh={24} tapete={false} art="schaut" />
    <B.Fernseher x={800} y={420} mass={0.85} dreh={-24} ohneWagen art="liegt" />
    <B.Roboter x={1400} y={760} mass={0.9} dreh={150} mund={0.9} />
    <R.Verkleidet x={1010} y={690} mass={0.72} bild="ertappt_vorn" dreh={24} />
    <R.Verkleidet figur="breider-muff" x={1180} y={1030} mass={0.72} bild="panik_vorn" dreh={-12} />
    {[
      [560, 300, 40],
      [1290, 250, -60],
      [1050, 620, 110],
    ].map(([x, y, d], i) => (
      <Bewegt key={x} regie={`loeffel${i}`} um={[x, y]}>
        <Loeffel x={x} y={y} dreh={d} />
      </Bewegt>
    ))}
  </Blick>
);
const Zwickt = () => (
  <Blick quer={[960, 560, 440]} hoch={[1010, 560, 860]}>
    {GLAS_INNEN}
    <B.Sofaband x={1500} y={760} mass={1.2} dreh={12} tapete={false} art="isst" />
    <R.Verkleidet x={920} y={800} mass={1.3} bild="und_ich_vorn" />
    <Bewegt regie="krebs" um={[1110, 600]}>
      <Teil x={1110} y={600} mass={1.6} dreh={-24}>
        <B.Krebs wuetend />
      </Teil>
    </Bewegt>
    <Laut text="Zwick!" x={1060} y={450} groesse={52} farbe="#f2ead2" />
  </Blick>
);
const WIPPT = [
  tut(GESTE.klatschen, { ...LACHT, lid: 0.8, winkel: 0.9 }, 0, 12),
  tut(GESTE.hoch('links'), { ...LACHT, winkel: 0.9 }, 0, -12),
  tut(GESTE.jubel, LACHT, 0, 10),
  tut({ oberarm_links: 40, unterarm_links: 90 }, { lid: 1, winkel: 0.8 }, 0, -13),
];
const FastEinLied = () => (
  <Blick quer={[960, 740, 680]} hoch={[960, 720, 960]}>
    <Showgegen>
      <Volk
        name="s11e"
        blick="vorn"
        stimmung="jubel"
        posen={WIPPT}
        von={60}
        bis={1860}
        reihen={[
          [800, 74],
          [850, 78],
          [905, 84],
          [965, 90],
          [1030, 98],
          [1100, 106],
        ]}
      />
      <Laut text="♪  ♫  ♪" x={820} y={470} groesse={90} />
    </Showgegen>
  </Blick>
);
const Knack = () => (
  <Blick quer={[960, 430, 430]} hoch={[960, 470, 880]}>
    <Showsaal
      tisch={false}
      kugel={false}
      kran={{ zahl: 4, haken: 440, greift: 1, riss: true, unten: 300 }}
    >
      <K.Kugel x={960} y={700} mass={1.05} riss fuss={false}>
        <Inhalt zahl={4} muffs={MUFFS_OBEN} />
      </K.Kugel>
      <Laut text="Knack" x={1025} y={350} groesse={52} farbe="#f2ead2" />
    </Showsaal>
  </Blick>
);
const Fuenf = () => (
  <Blick quer={[960, 600, 380]} hoch={[960, 600, 620]}>
    <Hinterwand name="s11g">
      <N
        n="handwerkerin"
        x={960}
        y={1080}
        basis={800}
        pose={tut(
          {
            oberarm_rechts: 40,
            unterarm_rechts: 112,
            oberarm_links: 40,
            unterarm_links: 118,
            hand_form_links: 'zeigen',
          },
          { ...SORGE, lid: 0.3, auf: 0.25, blick_x: -0.5 },
          -0.4,
          6,
        )}
      />
    </Hinterwand>
  </Blick>
);
const Bruch = () => {
  const { knall = 1 } = useRegie('knall');
  const hoch = useFormat() === 'hoch';
  const q = (x) => 960 + (x - 960) * (hoch ? 0.5 : 1);
  return (
    <Blick quer={[960, 540, 1080]} hoch={[960, 540, 1080]}>
      <Showsaal
        tisch={false}
        kugel={false}
        kran={{ zahl: 4, haken: 330, seilX: -110, riss: true, unten: 170 }}
      >
        <Teil>
          <path d="M810 760L1110 760L1142 840L778 842Z" fill="#6b4424" {...strich} />
          <path
            transform={`translate(960 540) scale(${knall}) translate(-960 -540)`}
            d="M960 400L1010 250L1040 420L1190 300L1150 460L1320 440L1190 540L1330 640L1150 640L1180 780L1040 690L960 800L890 690L740 780L780 640L590 650L740 540L600 430L780 460L740 300L890 420Z"
            fill="#a9d3c6"
            {...strich}
          />
        </Teil>
        <B.Brett x={q(1330)} y={560} mass={0.5} dreh={28} fuesse={false} streicht={0} />
        <B.Wal x={q(640)} y={690} mass={0.6} dreh={-22} mund={1} wach={1} />
        <B.Sofaband x={q(1310)} y={790} mass={0.62} dreh={16} tapete={false} art="schaut" />
        <B.Fernseher x={q(930)} y={560} mass={0.5} dreh={20} ohneWagen art="rauscht" />
        <B.Roboter x={q(1130)} y={250} mass={0.6} dreh={-24} mund={0.9} />
        <R.Verkleidet x={q(780)} y={330} mass={0.42} dreh={-30} bild="und_ich_vorn" />
        <R.Verkleidet
          figur="breider-muff"
          x={q(1000)}
          y={800}
          mass={0.5}
          dreh={14}
          bild="panik_vorn"
        />
        <R.Splitter x={960} y={530} name="bruch" weit={hoch ? 420 : 760} zahl={34} />
        <Volk
          name="s11h"
          posen={[
            tut(GESTE.ohren_zu, {}, 0, 4),
            tut(GESTE.jubel, {}, 0, -4),
            tut(GESTE.augen_zu, {}, 0, 6),
          ]}
          stimmung="staunen"
          reihen={[
            [1040, 82],
            [1100, 92],
          ]}
        />
      </Showsaal>
    </Blick>
  );
};
const Schwappt = () => (
  <Blick quer={[960, 600, 960]} hoch={[880, 580, 1080]}>
    <Showgegen>
      <Volk
        name="s11i"
        blick="vorn"
        stimmung="staunen"
        posen={[tut(GESTE.jubel, STAUNEN, 0, 14), tut(GESTE.jubel, STAUNEN, 0, -14)]}
        von={40}
        bis={1880}
        reihen={[
          [770, 72],
          [820, 76],
        ]}
      />
      <R.Wasser y={820} hoehe={50} unten={1500} />
      <B.Wal x={820} y={960} mass={0.86} dreh={-6} mund={0.8} wach={0.9} />
      <B.Sofaband x={1450} y={990} mass={0.8} dreh={9} tapete={false} art="isst" />
      <B.Fernseher x={330} y={1000} mass={0.66} dreh={-14} ohneWagen art="singt" />
      <B.Roboter x={1130} y={640} mass={0.6} dreh={12} />
      <R.Verkleidet x={600} y={1040} mass={0.5} dreh={-14} bild="ertappt_vorn" />
      <R.Verkleidet figur="breider-muff" x={1080} y={1060} mass={0.56} dreh={8} bild="panik_vorn" />
      <R.Wasser y={1050} hoehe={40} unten={1500} />
    </Showgegen>
  </Blick>
);
const Truemmer = () => (
  <Teil>
    <path d="M330 900L560 830L574 868L346 940Z" fill="#8d9698" {...strich} />
    <path d="M360 896L400 922M430 876L470 902M500 854L540 880" {...strich} strokeWidth={6} />
    <path d="M1330 930Q1420 840 1500 900" fill="none" {...strich} strokeWidth={18} />
    <path
      d="M1330 930Q1420 840 1500 900"
      fill="none"
      {...strich}
      stroke="#aab3b1"
      strokeWidth={10}
    />
  </Teil>
);
const SchildSteht = () => (
  <Blick quer={[960, 700, 560]} hoch={[960, 680, 820]}>
    <Showsaal tisch={false} kugel={false} kran={false}>
      <Truemmer />
      <R.Splitter x={960} y={900} name="steht" weit={420} zahl={16} mass={0.8} />
      <Teil>
        <path d="M760 912Q960 890 1170 912Q1080 930 960 930Q830 930 760 912Z" fill="#12180f" />
        <path d="M948 760L976 760L980 912L944 912Z" fill="#6b4424" {...strich} />
      </Teil>
      <K.Schild x={960} y={690} mass={1.1} zahl={4} />
      <Bewegt regie="krebs" um={[1130, 890]}>
        <Teil x={1130} y={890} mass={0.7}>
          <B.Krebs />
        </Teil>
      </Bewegt>
    </Showsaal>
  </Blick>
);

/* ---------- 12. Dann spielen alle ---------- */

/** Saal nach dem Bruch: Bands liegen herum, das Publikum steht dazwischen */
const Danach = ({
  name,
  children,
  reihen = [
    [740, 70],
    [785, 74],
  ],
}) => (
  <Showgegen>
    <Volk name={name} blick="vorn" stimmung="neugier" von={40} bis={1880} reihen={reihen} />
    <B.Wal x={420} y={880} mass={0.62} mund={0.2} wach={0.4} />
    <B.Sofaband x={1500} y={880} mass={0.72} art="isst" tapete={false} />
    {children}
  </Showgegen>
);
const AlleUnten = () => (
  <Blick quer={[960, 640, 760]} hoch={[960, 580, 1060]} eng={[0.52, 960]}>
    <Showsaal tisch={false} kugel={false} kran={false}>
      <Tisch />
      <N
        n="sickelzahn"
        x={600}
        y={960}
        basis={560}
        pose={tut(GESTE.haende_am_mund, { ...SORGE }, 0.3, -7)}
      />
      <N
        n="pfauenfigur"
        x={790}
        y={965}
        basis={560}
        pose={tut(GESTE.ohren_zu, { ...SORGE }, 0.3, 7)}
      />
      <N
        n="spiegelfigur"
        x={1150}
        y={965}
        basis={560}
        pose={tut(GESTE.haende_am_mund, STAUNEN, 0, 6)}
      />
      <N
        n="buergermeister"
        x={970}
        y={985}
        basis={600}
        traegt={IM_OHR}
        pose={tut(GESTE.jubel, { ...REDET, winkel: 0.4 }, 0, 0)}
      />
      <R.Splitter x={960} y={960} name="unten" weit={700} zahl={18} mass={0.9} />
      <Volk name="s12a" stimmung="neugier" reihen={[[1120, 86]]} />
    </Showsaal>
  </Blick>
);
const Tisch = () => (
  <Teil x={useEng(1500)} y={870} dreh={-68}>
    <path d="M-330 -60L300 -66L310 -20L-336 -14Z" fill="#8d673e" {...strich} />
    <path d="M-330 -14L300 -20L320 150L-320 160Z" fill="#6a05bd" {...strich} />
    <path
      d="M-330 -14Q-250 40 -170 -16Q-90 40 -10 -18Q70 40 150 -18Q230 34 304 -20Z"
      fill="#E9B628"
      {...strich}
    />
  </Teil>
);
const Regulaer = () => (
  <Blick quer={[960, 700, 380]} hoch={[960, 700, 620]}>
    <Danach name="s12b">
      <N
        n="buergermeister"
        x={960}
        y={1130}
        basis={820}
        traegt={IM_OHR}
        pose={tut(GESTE.gruss('links'), { ...REDET, braue: 0.6, winkel: 0.6 }, 0, -4)}
      />
    </Danach>
  </Blick>
);
const GenauSo = () => (
  <Blick quer={[900, 600, 380]} hoch={[900, 600, 620]}>
    <Danach name="s12c">
      <N
        n="lehrer"
        x={890}
        y={1130}
        basis={760}
        pose={tut(GESTE.huefte('links'), { ...STOLZ, auf: 0.3 }, 0, -7)}
      />
    </Danach>
  </Blick>
);
const Applaus = () => (
  <Blick quer={[960, 720, 760]} hoch={[960, 720, 1000]}>
    <Showgegen>
      <Volk
        name="s12d"
        blick="vorn"
        stimmung="jubel"
        posen={[
          tut(GESTE.klatschen, LACHT, 0, 6),
          tut(GESTE.jubel, LACHT, 0, -6),
          tut(GESTE.klatschen, FREUDE, 0, -6),
          tut(GESTE.hoch('links'), LACHT, 0, 5),
        ]}
        von={60}
        bis={1860}
        reihen={[
          [760, 72],
          [810, 76],
          [865, 82],
          [925, 88],
          [990, 95],
          [1065, 104],
        ]}
      />
    </Showgegen>
  </Blick>
);
const Paar = ({
  name,
  klein,
  breit,
  quer = [960, 740, 460],
  hoch = [950, 620, 1000],
  perruecke = false,
  brille = false,
}) => (
  <Blick {...{ quer, hoch }} eng={[0.68, 960]}>
    <Danach name={name}>
      <V figur="breider-muff" x={1200} y={975} mass={1.05} bild={breit} />
      {perruecke ? (
        <V x={740} y={960} mass={1.12} bild={klein} brille={brille} />
      ) : (
        <Klein x={740} y={960} mass={1.12} bild={klein} />
      )}
    </Danach>
  </Blick>
);
const Freitag = () => (
  <Blick quer={[960, 600, 400]} hoch={[960, 600, 640]}>
    <Danach name="s12f">
      <N
        n="saengerin"
        x={960}
        y={1170}
        basis={800}
        pose={tut(
          {
            ...GESTE.huefte('rechts'),
            oberarm_links: 44,
            unterarm_links: 100,
            hand_form_links: 'zeigen',
          },
          { ...REDET, lid: 0.3, winkel: 0.8 },
          -0.3,
          6,
        )}
      />
    </Danach>
  </Blick>
);
const Koennt = () => (
  <Blick quer={[960, 580, 340]} hoch={[960, 590, 560]}>
    <Danach name="s12h">
      <N
        n="bassistin"
        x={960}
        y={1110}
        basis={840}
        pose={tut(GESTE.arme_zu, { braue: 0.5, lid: 0.35, winkel: 0.7, auf: 0.25 }, -0.5, 6)}
      />
    </Danach>
  </Blick>
);

/* ---------- 13. Die Post von gestern ---------- */

const Vongestern = () => (
  <Blick quer={[960, 520, 480]} hoch={[960, 520, 760]}>
    <Showgegen tuer>
      <P.Lage
        name="s13a"
        von={800}
        bis={1120}
        hoehe={(x) => 330 - Math.abs(x - 960) * 0.2}
        unten={660}
        mass={0.62}
        dunkel={0.25}
      />
      <Volk
        name="s13a"
        blick="vorn"
        stimmung="neugier"
        von={40}
        bis={1880}
        reihen={[[720, 68]]}
        frei={[[740, 1180]]}
      />
      <Postbote
        x={960}
        y={900}
        basis={640}
        pose={tut(
          { oberarm_links: 34, unterarm_links: 138, oberarm_rechts: 20, unterarm_rechts: 10 },
          { ...REDET, lid: 0.4 },
          0,
          5,
        )}
      />
      <Teil>
        {[
          [900, 456],
          [1016, 440],
          [1030, 500],
        ].map(([x, y]) => (
          <path
            key={x}
            transform={`translate(${x} ${y})`}
            d="M0 -14Q9 0 6 8Q0 14 -6 8Q-9 0 0 -14Z"
            fill="#8fbcc0"
            {...duenn}
            strokeWidth={2}
          />
        ))}
      </Teil>
    </Showgegen>
  </Blick>
);
/** Die Welle: Lage mit überschlagendem Kamm */
const kamm = (hoch) => (x) =>
  (hoch ? 470 + Math.abs(x - 960) * 0.5 : 380 + Math.abs(x - 960) * 0.42) + Math.sin(x / 70) * 26;
const Welle = () => {
  const hoch = useFormat() === 'hoch';
  return (
    <Blick quer={[960, 540, 1080]} hoch={[960, 540, 1080]}>
      <Showgegen tuer>
        <P.Lage name="s13b" hoehe={kamm(hoch)} mass={1.05} />
        <Postbote x={960} y={600} basis={430} frei pose={tut(GESTE.jubel, STAUNEN, 0, 8)} />
        <P.Lage name="s13bb" hoehe={(x) => kamm(hoch)(x) + 130} mass={1.15} />
        <P.Schwall name="s13b1" von={[560, 300]} nach={[60, 700]} zahl={9} breit={170} />
        <P.Schwall name="s13b2" von={[1360, 300]} nach={[1860, 700]} zahl={9} breit={170} />
        <Volk
          name="s13b"
          stimmung="staunen"
          posen={[tut(GESTE.jubel, STAUNEN, 0, 8), tut(GESTE.ohren_zu, STAUNEN, 0, -8)]}
          von={40}
          bis={1880}
          reihen={[
            [1020, 86],
            [1085, 96],
          ]}
        />
      </Showgegen>
    </Blick>
  );
};
const Kugelrund = () => {
  const { rund = 1 } = useRegie('rund');
  return (
    <Blick quer={[960, 680, 520]} hoch={[960, 660, 860]}>
      <Showgegen>
        <P.Lage name="s13c" hoehe={(x) => 560 + Math.sin(x / 90) * 30} mass={1} dunkel={0.2} />
        <div
          style={{
            position: 'absolute',
            left: 960,
            top: 930,
            scale: `${0.8 + 0.32 * rund} ${0.8 + 0.62 * rund}`,
          }}
        >
          <Muffrund />
        </div>
        <Bewegt regie="dampf" um={[960, 700]}>
          <Teil>
            {[
              [650, 520, -40],
              [1270, 520, 40],
              [960, 366, 0],
            ].map(([x, y, d]) => (
              <g key={x} transform={`translate(${x} ${y}) rotate(${d})`}>
                <path
                  d="M0 0L0 -44M-34 6L-50 -32M34 6L50 -32"
                  {...strich}
                  stroke="#E42441"
                  strokeWidth={12}
                />
              </g>
            ))}
          </Teil>
        </Bewegt>
        <Breit x={1420} y={985} mass={0.9} bild="panik_halb_links" />
      </Showgegen>
    </Blick>
  );
};
const Muffrund = () => <Klein x={0} y={0} mass={1.35} bild="meckert_vorn" />;
const JeffDich = () => (
  <Blick quer={[960, 580, 330]} hoch={[960, 590, 540]}>
    <Showgegen>
      <P.Lage name="s13d" hoehe={(x) => 480 + Math.sin(x / 80) * 34} mass={0.95} dunkel={0.3} />
      <N
        n="saengerin"
        x={960}
        y={1200}
        basis={860}
        pose={tut(
          GESTE.gruss('links'),
          { braue: 0.5, lid: 0.3, winkel: 0.9, auf: 0.5, zaehne: 0.7 },
          -0.2,
          6,
        )}
      />
    </Showgegen>
  </Blick>
);
const Hinaus = () => (
  <Blick quer={[960, 640, 840]} hoch={[970, 600, 1080]}>
    <K.Aussenwand
      nacht
      drinnen={
        <P.Lage name="s13e" von={500} bis={1420} hoehe={() => 240} unten={760} dunkel={0.45} />
      }
    >
      <P.Schwall name="s13e1" von={[960, 560]} nach={[1240, 1080]} zahl={16} breit={330} mass={1} />
      <P.Schwall name="s13e2" von={[900, 600]} nach={[640, 1080]} zahl={10} breit={260} mass={1} />
      <Klein x={820} y={720} mass={0.82} dreh={-26} bild="und_ich_vorn" />
      <R.Verkleidet figur="breider-muff" x={1130} y={880} mass={0.78} dreh={18} bild="panik_vorn" />
    </K.Aussenwand>
  </Blick>
);
const Puff = () => {
  const p = useRegie('puff');
  const wolken = [
    [840, 890, ['#a0a29a', '#c3c5bc'], undefined],
    [1100, 900, ['#767240', '#a39d5e'], FLUSEN_BREIT],
  ];
  return (
    <Blick quer={[960, 700, 560]} hoch={[960, 680, 860]}>
      <K.Aussenwand
        nacht
        drinnen={
          <P.Lage name="s13e" von={500} bis={1420} hoehe={() => 240} unten={760} dunkel={0.45} />
        }
      >
        <P.Lage name="s13f" hoehe={(x) => 900 + Math.sin(x / 90) * 26} mass={0.9} />
        {p.alter && (
          <>
            <Klein x={840} y={890} mass={0.6} bild="und_ich_vorn" />
            <Breit x={1100} y={900} mass={0.55} bild="panik_vorn" />
            {wolken.map(([x, y, , flusen], i) => (
              <Zerstieben
                key={x}
                x={x}
                y={y}
                mass={0.8}
                alter={p.alter[i]}
                dauer={1.5}
                richtung={[i ? 260 : -200, -260]}
                farben={flusen}
              />
            ))}
          </>
        )}
        {(p.alter ? [] : wolken).map(([x, y, farben]) => (
          <Teil key={x} x={x} y={y - 40}>
            {farben.map((farbe, r) =>
              Array.from({ length: 9 }, (_, i) => {
                const w = (i / 9) * 6.283 + r;
                const g = 62 - r * 24 + random(`puff${x}${i}`) * 16;
                return (
                  <circle
                    key={`${r}${i}`}
                    cx={Math.cos(w) * (74 - r * 34)}
                    cy={Math.sin(w) * (56 - r * 28)}
                    r={g * 0.7}
                    fill={farbe}
                    stroke={r ? 'none' : L}
                    strokeWidth={4}
                  />
                );
              }),
            )}
          </Teil>
        ))}
        <Laut text="Puff." x={735} y={775} groesse={64} farbe="#f2ead2" />
        <Laut regie="laut2" text="Puff." x={1030} y={775} groesse={64} farbe="#f2ead2" />
        <R.Fluse x={965} y={560} mass={2} />
      </K.Aussenwand>
    </Blick>
  );
};
const VOLLER_SAAL = (x) => 520 + Math.sin(x / 120) * 22;
const Flut = () => (
  <Blick quer={[960, 480, 820]} hoch={[880, 500, 1000]}>
    <Showgegen>
      <P.Lage name="s13g" hoehe={VOLLER_SAAL} mass={1} dunkel={0.25} />
      <B.Wal x={960} y={640} mass={0.8} mund={0.7} wach={0.6} />
      <N n="oma" x={360} y={700} basis={400} frei pose={tut(GESTE.jubel, LACHT, 0, 6)} />
      <N n="lehrer" x={1520} y={700} basis={400} frei pose={tut(GESTE.jubel, STAUNEN, 0, 6)} />
      <N n="crew-3" x={590} y={720} basis={420} frei pose={tut(GESTE.jubel, LACHT, 0, -6)} />
      <N
        n="buergermeister"
        x={1330}
        y={720}
        basis={420}
        frei
        traegt={IM_OHR}
        pose={tut(GESTE.jubel, STAUNEN, 0, 0)}
      />
      <P.Lage name="s13g2" hoehe={(x) => VOLLER_SAAL(x) + 90} mass={1.1} />
    </Showgegen>
  </Blick>
);
const BisZumHals = () => (
  <Blick quer={[960, 560, 360]} hoch={[960, 560, 600]}>
    <Showgegen>
      <P.Lage name="s13h" hoehe={(x) => 500 + Math.sin(x / 80) * 20} mass={0.95} dunkel={0.28} />
      <N
        n="gitarrist"
        x={960}
        y={1260}
        basis={860}
        frei
        pose={tut({}, { ...SORGE, lid: 0.15, auf: 0.35 }, 0.3, 5)}
      />
      <P.Lage name="s13h2" hoehe={(x) => 648 + Math.sin(x / 60) * 14} mass={0.95} />
    </Showgegen>
  </Blick>
);

const Schluss = () => <Terminbild ab={useLage().film ? 0.5 : -3} />;

const S = 'Sickelzahn';
const PF = 'Pfauenmensch';
const BG = 'Bürgermeister';
const HW = 'Handwerkerin';
const KM = 'De biese Muff';
const BM = 'De breide Muff';
export const TEIL3 = [
  {
    titel: 'Fünfte Band: Die schweigende Mehrheit',
    bilder: [
      [
        'Totale',
        Wirft,
        'Da geht die Tür noch einmal auf. Der Postbote wirft ein schmuddeliges Paket herein.',
        [['Postbote', 'Eilpost. Muss heut noch gecastet werden, steht drauf.', 'außer Atem']],
      ],
      [
        'Halbtotale',
        Geplatzt,
        'Das Paket platzt auf. Darin die Muffs: Sonnenbrillen, Perücken aus Paketwolle, eine Tennissocke als Krawatte.',
        [],
      ],
      ['Großaufnahme', Ah, 'Die Sängerin.', [['Sängerin', 'Ah, de biese Muff.', 'ironisch']]],
      [
        'Nah',
        Mehrheit,
        'Er verstellt die Stimme.',
        [[KM, 'Wer? Kenn ich net. Wir sind Die schweigende Mehrheit.', 'verstellt']],
      ],
      ['Halbnah', ZuZweit, 'Die Bassistin zählt durch.', [['Bassistin', 'Zu zweit?', 'trocken']]],
      [
        'Nah, von der Seite',
        Welche,
        'De breide Muff versteht seine eigene Band nicht.',
        [
          [KM, 'Die andern sagen nix.', 'verschwörerisch'],
          [BM, 'Welche andern?', 'ehrlich verwirrt'],
        ],
      ],
      ['Totale', () => <Stumm />, 'Sie spielen. Kein Ton.', []],
      ['Nah', () => <Stumm fliege />, 'Eine Fliege ist lauter.', []],
      [
        'Nah',
        () => <BmNah pose={tut(GESTE.ohren_zu, { braue: 0.7, winkel: -0.4, auf: 0.3 }, 0, 8)} />,
        'Der Bürgermeister klopft sich an beide Ohren.',
        [[BG, 'Hat mal jemand eine Klobürste?', 'laut']],
      ],
      [
        'Totale, von unten',
        Hinauf,
        'Sie wird von Hand zu Hand den Turm hinaufgereicht. Niemand fragt.',
        [],
      ],
      [
        'Nah',
        () => (
          <BmNah
            hoehe={340}
            traegt={IM_OHR}
            pose={tut(
              { oberarm_links: 100, unterarm_links: 118, hand_form_links: 'faust' },
              { braue: 0.8, lid: 0.9, winkel: 0.9 },
              0,
              -9,
            )}
          />
        ),
        'Er putzt sich die Ohren. Gründlich.',
        [],
      ],
      [
        'Großaufnahme',
        Geruehrt,
        'Sickelzahn ist zu Tränen gerührt.',
        [[S, 'Endlich eine Band, bei der man sich selbst hört.', 'bewegt']],
      ],
      [
        'Nah',
        Nurdie,
        'Die Jury hat ihre Band gefunden.',
        [
          [PF, 'Die beste seit Langem!', 'jubelnd'],
          ['Die Schöne', 'Nur die! Nur diese Band soll auf dem Festival spielen!', 'entrückt'],
        ],
      ],
      ['Halbtotale', Umarmen, 'Sie fallen sich in die Arme, zuerst jeder sich selbst.', []],
      [
        'Nah',
        Gefaellt,
        'Unten läuft etwas schief.',
        [
          [KM, 'Wieso gefällt denen dat?', 'leise, entsetzt'],
          [BM, 'Du warst halt gut.', 'anerkennend'],
          [KM, 'Nimm dat zurück!', 'zischend'],
        ],
      ],
      [
        'Halbtotale',
        Vier,
        'Der Haken senkt sich. Die Handwerkerin stellt sich davor und zeigt aufs Schild.',
        [[HW, 'Vier, steht da.', 'bestimmt']],
      ],
      [
        'Nah',
        () => (
          <BmNah
            traegt={IM_OHR}
            pose={tut(GESTE.gruss('rechts'), { ...REDET, lid: 0.35 }, 0, -5)}
          />
        ),
        'Die Bürste steckt noch.',
        [[BG, 'Die hört man doch gar nicht. Die zählen nicht.', 'abwinkend']],
      ],
    ],
  },
  {
    titel: 'Kräftig schütteln',
    bilder: [
      [
        'Halbtotale',
        () => <InDieKugel zahl={4} muffs={MUFFS_OBEN} />,
        'Die Muffs plumpsen in die Kugel.',
        [],
      ],
      [
        'Totale',
        Geschuettelt,
        'Der Kran schüttelt.',
        [['Lehrer', 'Kräftig! Es soll ja gerecht zugehen.', 'begeistert']],
      ],
      [
        'Halbtotale, in der Kugel',
        Durcheinander,
        'Flosse, Sofa, Fernseher, Löffel, vierzig Saiten.',
        [],
      ],
      ['Detail', Zwickt, 'Ein Krebs zwickt de biese Muff.', []],
      [
        'Halbtotale, Gegenschuss',
        FastEinLied,
        'Drei Sekunden lang klingt alles zusammen fast wie ein Lied. Das Publikum wippt.',
        [],
      ],
      ['Detail', Knack, 'Knack. Ein Riss im Kran, ein Riss im Glas.', []],
      [
        'Nah',
        Fuenf,
        'Die Handwerkerin zählt an den Fingern bis fünf.',
        [[HW, 'Hab ich gesagt.', 'leise']],
      ],
      ['Totale', Bruch, 'Der Kran bricht, die Kugel platzt.', []],
      [
        'Totale, Gegenschuss',
        Schwappt,
        'Die Bands rutschen im Schwall durch den Saal, das Publikum gleich mit.',
        [],
      ],
      ['Halbnah', SchildSteht, 'Zuletzt steht nur noch das Schild.', []],
    ],
  },
  {
    titel: 'Dann spielen alle',
    bilder: [
      [
        'Totale',
        AlleUnten,
        'Der Jurytisch ist umgekippt. Zum ersten Mal stehen alle auf demselben Boden.',
        [],
      ],
      [
        'Nah',
        Regulaer,
        'Der Bürgermeister, die Klobürste noch im Ohr.',
        [[BG, 'Gut. Dann spielen nach regulären Kriterien alle auf dem Festival.', 'feierlich']],
      ],
      [
        'Nah',
        GenauSo,
        'Stille. Dann der Lehrer.',
        [['Lehrer', 'Genau so war das gedacht.', 'zufrieden']],
      ],
      ['Halbtotale', Applaus, 'Applaus.', []],
      [
        'Nah',
        () => <Paar name="s12e" klein="meckert_halb_rechts" breit="stimmt_zu_halb_links" />,
        'De biese Muff hat seine Perücke verloren.',
        [
          [KM, 'Alle? Ich wollt doch, dat et schlecht wird!', 'fassungslos'],
          [BM, 'Un wir spielen mit.', 'stolz'],
          [KM, 'Auf dem Festival? Wo die all hingehen?', 'entsetzt'],
        ],
      ],
      [
        'Nah',
        Freitag,
        'Die Sängerin hat den Plan schon im Kopf.',
        [['Sängerin', 'Freitag, Viertel nach acht. Soundcheck ist um drei.', 'freundlich']],
      ],
      [
        'Halbnah',
        () => (
          <Paar
            name="s12g"
            klein="und_ich_vorn"
            breit="ratlos_halb_links"
            quer={[960, 720, 540]}
            hoch={[950, 620, 1050]}
          />
        ),
        'Eine berechtigte Frage.',
        [
          [BM, 'Wat checken die da bei uns?', 'grübelnd'],
          [KM, 'Ich spiel da net!', 'wütend'],
        ],
      ],
      [
        'Großaufnahme',
        Koennt,
        'Die Bassistin.',
        [['Bassistin', 'Das könnt ihr doch schon.', 'trocken']],
      ],
    ],
  },
  {
    titel: 'Die Post von gestern',
    bilder: [
      [
        'Nah',
        Vongestern,
        'Der Postbote steht in der Tür und wischt sich die Stirn.',
        [['Postbote', 'So. Dat war die Post von heut. Jetzt kommt die von gestern.', 'gemütlich']],
      ],
      ['Totale', Welle, 'Es kommt eine Welle.', []],
      ['Nah', Kugelrund, 'De biese Muff wird vor Wut immer runder.', []],
      [
        'Großaufnahme',
        JeffDich,
        'Die Sängerin winkt freundlich.',
        [['Sängerin', 'Jeff dich.', 'fröhlich']],
      ],
      ['Totale, von außen', Hinaus, 'Die Welle nimmt die Muffs zum Fenster hinaus.', []],
      [
        'Halbtotale',
        Puff,
        'Zweimal puff. Eine Fluse mit Sonnenbrille bleibt in der Luft hängen.',
        [],
      ],
      [
        'Totale',
        Flut,
        'Der Saal ist bis zur Lampe voll. Obenauf treibt der Wal.',
        [['Wal', 'Flut.', 'sehr tief, zufrieden']],
      ],
      [
        'Großaufnahme',
        BisZumHals,
        'Der Gitarrist steckt bis zum Hals in Bewerbungen.',
        [['Gitarrist', 'Hoffentlich kriegen wir genügend Bands zusammen.', 'besorgt']],
      ],
      ['Schlussbild', Schluss, 'Der Termin, wie in allen Clips.', []],
    ],
  },
];
