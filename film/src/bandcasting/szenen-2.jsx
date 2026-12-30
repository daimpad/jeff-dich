import { Element } from '../Element.jsx';
import { useFormat } from '../format.js';
import { Heck } from '../lost-in-translation/requisiten.jsx';
import { FREUDE, GESTE, MIES, STAUNEN, tut } from '../musikwettbewerb/bilder.jsx';
import { LeereGitarre, Standtrommel, Teil } from '../musikwettbewerb/requisiten.jsx';
import { L, duenn, strich } from '../weltstadt/strich.js';
import * as B from './bands.jsx';
import {
  Bewegt,
  Blick,
  Breit,
  Klein,
  LACHT,
  Laut,
  N,
  REDET,
  RUHIG,
  STOLZ,
  ZWEIFEL,
  ding,
  seite,
} from './gemeinsam.jsx';
import * as K from './kulissen.jsx';
import { useRegie } from './leben.jsx';
import * as P from './post.jsx';
import * as R from './requisiten.jsx';
import { SickelNah, Wohlwollen } from './szenen-1.jsx';

/* Szenen 5 bis 9: Gullykinder, Grimmgurke, Probe im Postauto, Arsch zu buchen, Update verfügbar */

const { Volk, Showsaal, Showgegen, Oben, Kugel, Inhalt } = K;

/* ---------- Wiederkehrende Einstellungen ---------- */

/** Vier (oder weniger) Hände über der Tischkante */
export const Haende = ({
  wer = ['buergermeister', 'sickelzahn', 'pfauenfigur', 'spiegelfigur'],
  gesicht = STOLZ,
}) => {
  const eng = useFormat() === 'hoch';
  // Im Querformat der angewinkelte Arm, im Hochformat steil nach oben, damit kein Gesicht verdeckt wird
  const [oben, unten] = eng ? [158, 14] : [74, 98];
  const RECHTS = { oberarm_rechts: oben, unterarm_rechts: unten };
  const LINKS = { oberarm_links: oben, unterarm_links: unten };
  const melden = (n, arm, neigung) => [
    wer.includes(n) ? tut(arm, gesicht, 0, neigung) : tut(GESTE.arme_zu, MIES, 0, 0),
  ];
  return (
    <Blick quer={[960, 560, 960]} hoch={[960, 540, 1080]} eng={[0.36, 960]}>
      <Oben
        eule={false}
        tun={{
          buergermeister: melden('buergermeister', RECHTS, 4),
          sickelzahn: melden('sickelzahn', RECHTS, 5),
          pfauenfigur: melden('pfauenfigur', RECHTS, 6),
          spiegelfigur: melden('spiegelfigur', LINKS, -3),
        }}
      />
    </Blick>
  );
};
/** Die Kugel füllt das Bild, der Kran setzt etwas hinein */
export const InDieKugel = ({
  zahl,
  haken = 330,
  quer = [960, 440, 800],
  hoch = [960, 480, 960],
  greift = 1,
  amHaken,
  muffs,
}) => (
  <Blick {...{ quer, hoch }}>
    <Showsaal
      tisch={false}
      kugel={zahl}
      muffs={muffs}
      kugelmass={1}
      kran={{ zahl: muffs ? 4 : zahl - 1, haken, greift }}
    >
      {amHaken}
    </Showsaal>
  </Blick>
);
/** Handwerkerin macht einen Strich ans Schild */
export const Strich = ({ zahl }) => (
  <Blick quer={[960, 560, 480]} hoch={[910, 560, 1020]}>
    <Showsaal tisch={false} kugel={false} kran={false}>
      <K.Kran luke={false} unten={300} haken={330} schild={false} />
      <K.Schild x={1010} y={500} mass={1.35} zahl={zahl} />
      <N
        n="handwerkerin"
        x={730}
        y={1130}
        basis={860}
        blick="rechts"
        pose={seite(
          { oberarm_nah: 84, unterarm_nah: 22, hand_form_nah: 'faust' },
          { ...RUHIG, auf: 0.25 },
        )}
      />
      <Teil x={912} y={566} dreh={30} mass={0.7}>
        {R.Kreide}
      </Teil>
    </Showsaal>
  </Blick>
);
/** Zwei aus der Jury, nah */
export const JuryPaar = ({ links, rechts, x, breite = 440, tun, hochmitte }) => (
  <Blick quer={[x, 570, breite]} hoch={[hochmitte ?? x, 570, 820]} eng={[0.68, x]}>
    <Oben tun={{ [links]: [tun[0]], [rechts]: [tun[1]] }} />
  </Blick>
);
const Kid = ({ handy = true, ...mehr }) => (
  <N n="crew-3" basis={880} haelt={handy ? ding('links', R.Handy, 880) : undefined} {...mehr} />
);
const HANDY = {
  oberarm_links: 14,
  unterarm_links: -104,
  kurz_oberarm_links: 0.86,
  hand_form_links: 'faust',
};

/* ---------- 5. Gullykinder ---------- */

const Umschlag = () => (
  <Blick quer={[960, 660, 460]} hoch={[890, 660, 780]}>
    <Showgegen>
      <Volk
        name="s5a"
        blick="vorn"
        von={80}
        bis={1840}
        reihen={[
          [800, 76],
          [850, 84],
        ]}
      />
      <Kid
        x={960}
        y={1080}
        pose={tut(
          { ...HANDY, oberarm_rechts: 60, unterarm_rechts: 96, hand_form_rechts: 'faust' },
          { ...FREUDE, auf: 0.5 },
          0.2,
          -5,
        )}
        haelt={[ding('links', R.Handy, 880), ding('rechts', R.Umschlag, 880, 1.4)]}
      />
    </Showgegen>
  </Blick>
);
/** Handy im Bild füllend: Chatverlauf */
const Chat = ({ name, zuletzt, ich: ganz, antwort: rueck }) => {
  const { getippt = ganz.length, antwortet = true } = useRegie('chat');
  const ich = ganz.slice(0, getippt);
  const antwort = antwortet && rueck;
  return (
    <Blick quer={[980, 440, 640]} hoch={[980, 520, 940]}>
      <Showgegen />
      <Teil>
        <path
          d="M700 130Q960 110 1220 130L1226 1000Q960 1020 696 1000Z"
          fill="#1d2224"
          {...strich}
          strokeWidth={8}
        />
        <path d="M730 170H1192V960H728Z" fill="#efe6cc" {...duenn} />
        <path d="M730 170H1192V330H730Z" fill="#0f4a46" {...duenn} />
        <circle cx={796} cy={250} r={44} fill="#E9B628" {...duenn} />
        <path d="M776 262q20 -34 40 0M780 238h6M806 238h6" fill="none" {...strich} />
        <g fontFamily="Alata">
          <text x={862} y={244} fontSize={42} fill="#f2ead2">
            {name}
          </text>
          <text x={862} y={290} fontSize={27} fill="#E9B628">
            {zuletzt}
          </text>
          {ich && (
            <>
              <path d="M850 400L1160 396L1166 520L856 524Z" fill="#8fc044" {...duenn} />
              <text x={880} y={474} fontSize={42} fill="#0b1113">
                {ich}
              </text>
            </>
          )}
          {(rueck && !antwort) || getippt < ganz.length ? null : antwort ? (
            <>
              <path d="M762 580L1010 576L1014 690L768 694Z" fill="#f7f1df" {...duenn} />
              <text x={790} y={650} fontSize={42} fill="#0b1113">
                {antwort}
              </text>
            </>
          ) : (
            <text x={962} y={562} fontSize={26} fill="#6a5a34">
              nicht zugestellt
            </text>
          )}
        </g>
        <path
          d="M1230 760Q1130 700 1080 740Q1060 780 1110 810L1190 850Q1160 900 1200 960L1300 1100H1500V700Z"
          fill="#d9a066"
          {...strich}
          strokeWidth={6}
        />
        <path d="M1082 742Q1074 768 1100 778L1126 756Z" fill="#f0cda0" {...duenn} />
      </Teil>
    </Blick>
  );
};
const Walzug = ({ x = 1060, y = 960, mass = 0.92, mund = 0.3, trecker = true, ...wal }) => (
  <Bewegt regie="zug">
    <B.Anhaenger x={x} y={y} mass={mass} />
    <B.Wal x={x} y={y - 68 * mass} mass={mass} mund={mund} {...wal} />
    {trecker && (
      <>
        <N
          n="baeuerin"
          x={x - 748 * mass}
          y={y + 20}
          basis={420 * mass}
          frei
          blick="links"
          pose={seite({ oberarm_nah: 40, unterarm_nah: 60 }, STOLZ)}
        />
        <Element name="traktor" x={x - 800 * mass} y={y + 4} mass={1.5 * mass} spiegeln />
      </>
    )}
  </Bewegt>
);
const Einfahrt = () => (
  <Blick quer={[960, 540, 1080]} hoch={[610, 540, 1080]}>
    <Showgegen tuer>
      <Volk
        name="s5c1"
        blick="vorn"
        stimmung="staunen"
        von={40}
        bis={1880}
        reihen={[
          [700, 66],
          [740, 70],
        ]}
        frei={[[780, 1140]]}
      />
      <Walzug x={1120} y={985} mass={1} />
    </Showgegen>
  </Blick>
);
const WohinFisch = () => (
  <Blick quer={[800, 660, 520]} hoch={[840, 660, 860]} eng={[0.8, 840]}>
    <Showgegen tuer>
      <Volk
        name="s5d"
        blick="vorn"
        stimmung="staunen"
        von={40}
        bis={1880}
        reihen={[
          [720, 70],
          [770, 74],
        ]}
      />
      <B.Wal x={1420} y={980} mass={1.35} mund={0.2} wach={0.3} band={false} />
      <N
        n="baeuerin"
        x={640}
        y={1090}
        basis={760}
        blick="rechts"
        pose={seite({ oberarm_nah: 70, unterarm_nah: 30, hand_form_nah: 'daumen' }, REDET)}
      />
    </Showgegen>
  </Blick>
);
const Saeugetier = () => (
  <Blick quer={[830, 720, 420]} hoch={[850, 700, 680]}>
    <Showgegen>
      <B.Wal x={1270} y={1110} mass={1.9} mund={0.7} wach={0.55} band={false} />
    </Showgegen>
  </Blick>
);
const KeinAuto = () => (
  <Blick quer={[760, 600, 700]} hoch={[640, 590, 960]}>
    <Showgegen>
      <Volk
        name="s5neu"
        blick="vorn"
        stimmung="neugier"
        von={40}
        bis={1880}
        reihen={[
          [740, 70],
          [790, 74],
        ]}
      />
      <B.Wal x={1080} y={950} mass={1.34} mund={0.55} wach={0.6} />
    </Showgegen>
  </Blick>
);
const Vorzaehlen = () => (
  <Blick quer={[1170, 520, 300]} hoch={[1200, 520, 640]}>
    <Showgegen>
      <B.Wal x={760} y={1300} mass={1.9} />
      <Laut text="eins, zwo …" x={1040} y={404} groesse={26} />
    </Showgegen>
  </Blick>
);
const Ebbe = () => (
  <Blick quer={[960, 600, 960]} hoch={[840, 580, 1080]}>
    <Showgegen>
      <B.Wal x={1010} y={860} mass={1.16} mund={0.9} wach={0.3} />
      <Laut text="Ebbe" x={270} y={540} groesse={96} farbe="#f2ead2" />
      <Volk
        name="s5g"
        stimmung="neugier"
        von={60}
        bis={1860}
        reihen={[
          [1010, 84],
          [1075, 94],
        ]}
      />
    </Showgegen>
  </Blick>
);
const Luftholen = () => {
  const { sog = 0 } = useRegie('sog');
  return (
    <Blick quer={[960, 600, 960]} hoch={[660, 580, 1080]}>
      <Showgegen>
        <Volk
          name="s5h"
          blick="rechts"
          von={40}
          bis={620}
          reihen={[
            [830, 66],
            [890, 72],
            [950, 78],
            [1020, 86],
          ]}
          karte={([n, x, y]) => [
            n,
            x,
            y,
            {
              oberkoerper: 26,
              oberarm_nah: 96,
              unterarm_nah: 10,
              oberarm_fern: 80,
              unterarm_fern: 10,
              oberschenkel_fern: -22,
              kopf: -10,
              gesicht: { ...STAUNEN, auf: 0.7 },
            },
            'rechts',
          ]}
        />
        <B.Wal x={1230} y={960} mass={1.2} mund={1} blaeht={1} wach={0.9} />
        <Teil>
          {[
            [180, 560, 560, 690],
            [120, 700, 560, 760],
            [260, 460, 600, 640],
          ].map(([a, b, c, d]) => (
            <path
              key={b}
              d={`M${a} ${b}Q${(a + c) / 2} ${b - 30} ${c} ${d}`}
              fill="none"
              stroke="#d6e8e2"
              strokeWidth={7}
              strokeLinecap="round"
              strokeDasharray="60 26"
              strokeDashoffset={-sog}
            />
          ))}
        </Teil>
        <Bewegt regie="blatt" um={[560, 600]}>
          <P.Sendung art="brief" i={2} x={560} y={600} dreh={30} mass={0.5} />
        </Bewegt>
      </Showgegen>
    </Blick>
  );
};
const Pustet = () => (
  <Blick quer={[960, 540, 1080]} hoch={[960, 540, 1080]}>
    <Showgegen>
      <B.Fontaene x={985} y={460} mass={1.15} />
      <B.Wal x={985} y={930} mass={1.08} mund={0.1} wach={0.05} band={false} />
      <Volk
        name="s5i"
        stimmung="staunen"
        posen={[
          tut(GESTE.augen_zu, {}, 0, 4),
          tut(GESTE.ohren_zu, {}, 0, -4),
          tut(GESTE.jubel, {}, 0, 0),
          tut(GESTE.haende_am_mund, {}, 0, 6),
        ]}
        von={40}
        bis={1880}
        reihen={[
          [1020, 86],
          [1085, 96],
        ]}
      />
      <Tropfen>
        {Array.from({ length: 46 }, (_, i) => [(i * 211) % 1920, 180 + ((i * 137) % 760)]).map(
          ([x, y], i) => (
            <path
              key={i}
              transform={`translate(${x} ${y})`}
              d="M0 -18Q13 2 8 11Q0 19 -8 11Q-13 2 0 -18Z"
              fill="#8fbcc0"
              {...duenn}
              strokeWidth={2.4}
            />
          ),
        )}
      </Tropfen>
    </Showgegen>
  </Blick>
);
/** Fallende Tropfen, über das Bild hinaus wiederholt */
const Tropfen = ({ children }) => {
  const { y = 0 } = useRegie('tropfen');
  return (
    <>
      {(y ? [y, y - 780] : [0]).map((h) => (
        <Teil key={h < 0 ? 'a' : 'b'} y={h}>
          {children}
        </Teil>
      ))}
    </>
  );
};
const Nass = () => (
  <Blick quer={[960, 700, 400]} hoch={[960, 700, 660]} eng={[0.62, 960]}>
    <Showgegen>
      <Volk
        name="s5j"
        blick="vorn"
        posen={[tut({}, { lid: 0.7, winkel: 0 }, 0, 6), tut({}, { lid: 0.9, winkel: 0.2 }, 0, -6)]}
        von={80}
        bis={1840}
        reihen={[
          [830, 78],
          [890, 84],
        ]}
      />
      <N n="lehrer" x={760} y={1160} basis={720} pose={tut({}, { lid: 0.9, winkel: 0.5 }, 0, -5)} />
      <N n="oma" x={960} y={1120} basis={720} pose={tut({}, { braue: 0.6, winkel: 0.9 }, 0, 4)} />
      <N
        n="altenpfleger"
        x={1150}
        y={1100}
        basis={720}
        pose={tut({}, { lid: 1, winkel: -0.2 }, 0, 7)}
      />
      <Bewegt regie="rinnt">
        <Teil>
          {[
            [742, 640],
            [782, 760],
            [716, 820],
            [930, 650],
            [1002, 730],
            [950, 830],
            [1130, 700],
            [1176, 780],
            [1120, 850],
            [850, 700],
            [1060, 660],
            [690, 700],
            [1230, 700],
          ].map(([x, y]) => (
            <path
              key={`${x}${y}`}
              transform={`translate(${x} ${y})`}
              d="M0 -14Q9 0 6 8Q0 14 -6 8Q-9 0 0 -14Z"
              fill="#8fbcc0"
              {...duenn}
              strokeWidth={2}
            />
          ))}
        </Teil>
      </Bewegt>
      <R.Wasser y={905} hoehe={20} />
    </Showgegen>
  </Blick>
);
const Wunderbar = () => (
  <JuryPaar
    links="sickelzahn"
    rechts="pfauenfigur"
    x={960}
    tun={[tut(GESTE.jubel, LACHT, 0.4, 5), tut(GESTE.klatschen, { ...REDET, lid: 0.4 }, -0.3, -5)]}
  />
);
const GreiferVorn = ({ children }) => {
  const { seilX = 0, haken = 0 } = useRegie('kran');
  return (
    <Teil x={960 + seilX} y={226 + haken}>
      {children}
    </Teil>
  );
};
const Greifer = () => (
  <Blick quer={[960, 440, 860]} hoch={[960, 520, 1040]}>
    <Showsaal tisch={false} kran={{ zahl: 0, haken: 330, greift: 1 }} kugelmass={1}>
      <B.Wal x={960} y={456} mass={0.5} mund={0.05} wach={1} dreh={-10} band />
      <GreiferVorn>
        {[-1, 1].map((s) => (
          <path
            key={s}
            d={`M${s * 30} -10Q${s * 74} 30 ${s * 56} 84`}
            fill="none"
            stroke="#aab3b1"
            strokeWidth={11}
            strokeLinecap="round"
          />
        ))}
      </GreiferVorn>
      <N
        n="handwerkerin"
        x={1310}
        y={880}
        basis={500}
        pose={tut(GESTE.haende_am_mund, { ...STAUNEN, blick_y: -0.8 }, -0.5, 5)}
      />
      <Volk
        name="s5m"
        stimmung="staunen"
        reihen={[
          [1010, 82],
          [1070, 92],
        ]}
      />
    </Showsaal>
  </Blick>
);
const Maarfrage = () => (
  <Blick quer={[960, 610, 480]} hoch={[960, 610, 740]} eng={[0.55, 960]}>
    <Showsaal tisch={false} kugel={1} kran={false}>
      <N
        n="pinkfigur"
        x={700}
        y={1040}
        basis={820}
        blick="rechts"
        pose={seite({ kopf: -6 }, { ...ZWEIFEL, auf: 0.3 })}
      />
      <N n="schlagzeuger" x={990} y={1180} basis={800} pose={tut(GESTE.arme_zu, RUHIG, -0.5, 4)} />
      <N
        n="bassistin"
        x={1250}
        y={1080}
        basis={800}
        blick="links"
        pose={seite({ oberarm_nah: 40, unterarm_nah: 80 }, { ...ZWEIFEL, auf: 0.25 })}
      />
    </Showsaal>
  </Blick>
);
const Besetzt = () => (
  <Blick quer={[1040, 560, 860]} hoch={[1130, 540, 1000]}>
    <K.Maar />
  </Blick>
);

/* ---------- 6. Grimmgurke ---------- */

/** Das Logo ist unlesbar, egal wie herum */
const Gestruepp = () => (
  <Blick quer={[960, 690, 520]} hoch={[960, 690, 860]}>
    <Showgegen>
      <Volk
        name="s6neu"
        blick="vorn"
        von={80}
        bis={1840}
        reihen={[
          [800, 76],
          [850, 84],
        ]}
      />
      <Kid
        handy={false}
        x={960}
        y={1080}
        pose={tut(
          {
            oberarm_links: 40,
            unterarm_links: -92,
            oberarm_rechts: 40,
            unterarm_rechts: -92,
            hand_form: 'faust',
          },
          { ...ZWEIFEL, auf: 0.35, blick_y: 0.7 },
          0,
          17,
        )}
      />
      <Bewegt regie="dornen" um={[960, 846]}>
        <R.Dornenumschlag x={960} y={846} mass={0.66} dreh={14} />

        {[-1, 1].map((s) => (
          <Teil key={s} x={960 + s * 166} y={846 + s * 44} dreh={14 - s * 8} mass={s * 0.62}>
            {[-30, -10, 10, 30].map((y) => (
              <path
                key={y}
                d={`M22 ${y - 9}Q-30 ${y - 13} -32 ${y}Q-30 ${y + 12} 22 ${y + 9}Z`}
                fill="#e7b58e"
                {...duenn}
                strokeWidth={4}
              />
            ))}
          </Teil>
        ))}
      </Bewegt>
      <Teil>
        <path
          d="M750 690Q790 620 850 610"
          fill="none"
          stroke="#f2ead2"
          strokeWidth={8}
          strokeLinecap="round"
        />
        <path
          d="M836 592L866 608L842 630"
          fill="none"
          stroke="#f2ead2"
          strokeWidth={8}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Teil>
    </Showgegen>
  </Blick>
);
const StehtDoch = () => (
  <Blick quer={[930, 640, 400]} hoch={[930, 650, 700]} eng={[0.8, 930]}>
    <Showgegen>
      <Volk
        name="s6neu2"
        blick="vorn"
        von={80}
        bis={1840}
        reihen={[
          [790, 76],
          [840, 84],
        ]}
      />
      <R.Dornenumschlag x={918} y={772} mass={0.36} dreh={-10} />
      <N
        n="crew-3"
        x={760}
        y={1070}
        basis={820}
        blick="rechts"
        pose={seite(
          { oberarm_nah: 34, unterarm_nah: 62, hand_form_nah: 'faust', kopf: -10 },
          { ...STAUNEN, auf: 0.2 },
        )}
      />
      <N
        n="altenpfleger"
        x={1100}
        y={1120}
        basis={800}
        blick="links"
        pose={seite(
          { oberarm_nah: 52, unterarm_nah: 44, hand_form_nah: 'zeigen', kopf: 8 },
          { ...REDET, lid: 0.35 },
        )}
      />
    </Showgegen>
  </Blick>
);
const Offline = ({ gross }) => (
  <Blick quer={[960, gross ? 640 : 680, gross ? 300 : 440]} hoch={[960, 660, gross ? 480 : 700]}>
    <Showgegen>
      <Volk
        name="s6a"
        blick="vorn"
        von={80}
        bis={1840}
        reihen={[
          [800, 76],
          [850, 84],
        ]}
      />
      <Kid
        x={960}
        y={1080}
        pose={tut(
          HANDY,
          gross ? { ...STAUNEN, blick_y: 0.6 } : { ...REDET, blick_y: 0.7 },
          0.2,
          gross ? 0 : 5,
        )}
      />
    </Showgegen>
  </Blick>
);
const Rollwagen = () => (
  <Blick quer={[960, 620, 800]} hoch={[950, 600, 1040]} eng={[0.8, 990]}>
    <Showgegen tuer>
      <Volk
        name="s6c"
        blick="vorn"
        stimmung="neugier"
        posen={[
          tut({}, { lid: 0.6, winkel: -0.2, blick_y: 0.6 }, 0, 7),
          tut(GESTE.arme_zu, { lid: 0.5, winkel: -0.1 }, 0, -7),
        ]}
        von={40}
        bis={1880}
        reihen={[
          [720, 68],
          [770, 74],
        ]}
      />
      <B.Fernseher x={1030} y={960} mass={0.95} art="steht" />
      <N
        n="altenpfleger"
        x={660}
        y={980}
        basis={600}
        pose={tut(
          { oberarm_rechts: 16, unterarm_rechts: -96, hand_form: 'faust' },
          { lid: 0.85, winkel: -0.4 },
          0,
          9,
        )}
        haelt={ding(
          'rechts',
          <path
            d="M-70 20Q-60 -40 0 -44Q60 -40 68 14L104 26Q60 40 -70 20Z"
            fill="#0f4a46"
            stroke={L}
            strokeWidth={8}
          />,
          600,
        )}
      />
    </Showgegen>
  </Blick>
);
/** Der Bildschirm füllt die Einstellung */
const Video = ({ art, quer = [960, 540, 560], laut }) => {
  const hoch = useFormat() === 'hoch';
  return (
    <Blick quer={quer} hoch={[960, 540, 800]}>
      <Showgegen />
      <B.Fernseher x={990} y={985} mass={1.95} ohneWagen art={art} />
      {laut && <Laut text={laut} x={hoch ? 775 : 690} y={760} groesse={hoch ? 40 : 62} />}
    </Blick>
  );
};
const VideoSaenger = () => (
  <Blick quer={[940, 560, 340]} hoch={[950, 580, 600]}>
    <Showgegen />
    <B.Fernseher x={960} y={1130} mass={2.6} ohneWagen art="singt" />
  </Blick>
);
const Klassiker = () => (
  <JuryPaar
    links="sickelzahn"
    rechts="pfauenfigur"
    x={960}
    tun={[
      tut(GESTE.haende_am_mund, { ...STAUNEN, winkel: 0.6 }, 0.4, 6),
      tut(GESTE.gruss('links'), { ...REDET, lid: 0.45 }, -0.2, -6),
    ]}
  />
);
const ReiheVier = () => (
  <Blick quer={[960, 660, 420]} hoch={[930, 660, 680]}>
    <Showgegen>
      <Volk
        name="s6g"
        blick="vorn"
        von={80}
        bis={1840}
        reihen={[
          [800, 76],
          [850, 84],
        ]}
      />
      <B.Fernseher x={1260} y={1100} mass={1.2} art="rauscht" />
      <N
        n="altenpfleger"
        x={860}
        y={1150}
        basis={800}
        pose={tut(
          { oberarm_rechts: 14, unterarm_rechts: -96, hand_form: 'faust' },
          { braue: 0.4, lid: 0.35, auf: 0.25 },
          0,
          5,
        )}
        haelt={ding(
          'rechts',
          <path
            d="M-70 20Q-60 -40 0 -44Q60 -40 68 14L104 26Q60 40 -70 20Z"
            fill="#0f4a46"
            stroke={L}
            strokeWidth={8}
          />,
          800,
        )}
      />
    </Showgegen>
  </Blick>
);
export const Schoene = ({
  pose = tut({ ...GESTE.gruss('links') }, { ...REDET, lid: 0.3 }, 0, -6),
  hoehe = 380,
}) => (
  <Blick quer={[1530, 590, hoehe]} hoch={[1530, 600, hoehe * 1.7]}>
    <Oben tun={{ spiegelfigur: [pose], pfauenfigur: [tut({}, STOLZ, 0.5)] }} />
  </Blick>
);
const Gelaechter = () => (
  <Blick quer={[960, 560, 880]} hoch={[960, 560, 980]} eng={[0.37, 960]}>
    <Oben
      tun={{
        buergermeister: [tut(GESTE.klatschen, { ...LACHT, auf: 0.4 }, 0.3, 6)],
        sickelzahn: [tut(GESTE.huefte('rechts'), LACHT, 0, -9)],
        pfauenfigur: [tut(GESTE.hand_am_mund, LACHT, 0, 9)],
        spiegelfigur: [tut(GESTE.haende_am_mund, { ...LACHT, lid: 0.9 }, 0, -8)],
      }}
    />
  </Blick>
);

/* ---------- 7. Probe im Postauto ---------- */

const Laderaum = ({ children, vorn }) => (
  <>
    <Teil>
      <path d="M0 0H1920V1080H0Z" fill="#10201d" />
      <path d="M130 60H1790L1800 940H120Z" fill="#3a3123" {...strich} />
      <path
        d="M130 60L360 190V760L120 940ZM1790 60L1560 190V760L1800 940Z"
        fill="#2b2419"
        {...strich}
      />
      <path d="M120 940L360 760H1560L1800 940Z" fill="#6b4a2c" {...strich} />
      <path d="M130 60L360 190H1560L1790 60Z" fill="#23200f" {...strich} />
      <path
        d="M560 190V760M960 190V760M1360 190V760"
        {...strich}
        stroke="#241d10"
        strokeWidth={9}
      />
      <path d="M300 850H1620M240 895H1680" {...strich} stroke="#45290f" strokeWidth={6} />
      <path d="M880 72H1040L1030 98H890Z" fill="#E9B628" {...duenn} />
    </Teil>
    <P.Lage
      name="lade"
      von={360}
      bis={1560}
      hoehe={(x) => 560 - Math.abs(x - 960) * 0.35}
      unten={760}
      mass={0.9}
      dunkel={0.3}
    />
    {children}
    <Teil>
      <path d="M0 940H1920V1080H0Z" fill="#a87a17" {...strich} strokeWidth={7} />
      <path
        d="M0 0H126L112 940H0ZM1920 0H1794L1808 940H1920Z"
        fill="#d8a526"
        {...strich}
        strokeWidth={7}
      />
    </Teil>
    {vorn}
  </>
);
const Instrumente = ({ gx = 640, tx = 1180, y = 900 }) => (
  <>
    <Standtrommel x={tx} y={y} mass={1.7} />
    <LeereGitarre x={gx} y={y - 20} mass={1.5} />
  </>
);
const PostautoNacht = () => (
  <Blick quer={[960, 560, 900]} hoch={[960, 560, 1040]}>
    <K.Hofnacht>
      <Heck x={960} y={960} mass={1.12} darin={<g />} />
      <Klein x={860} y={830} bild="meckert_halb_rechts" mass={0.62} />
      <Breit x={1070} y={836} bild="gelangweilt_halb_links" mass={0.46} />
      <Laut text="Zu-ga-be!" x={760} y={225} groesse={62} />
    </K.Hofnacht>
  </Blick>
);
const Grottenschlecht = () => (
  <Blick quer={[930, 720, 500]} hoch={[930, 600, 1060]} eng={[0.68, 930]}>
    <Laderaum>
      <Instrumente gx={560} tx={1330} />
      <Klein x={800} y={900} bild="meckert_halb_rechts" mass={1.2} />
      <Breit x={1230} y={925} bild="ratlos_halb_links" mass={0.95} />
    </Laderaum>
  </Blick>
);
const Stopfen = () => (
  <Blick quer={[960, 700, 360]} hoch={[960, 700, 560]}>
    <Laderaum>
      <Standtrommel x={960} y={930} mass={3.4} breite={110} />
      {[
        [880, 600],
        [960, 578],
        [1040, 604],
        [920, 640],
        [1004, 640],
      ].map(([x, y], i) => (
        <Bewegt key={x} regie={`pfropf${i}`} um={[x, y]}>
          <R.Fusselpfropf x={x} y={y} mass={1.3} dreh={i * 70} />
        </Bewegt>
      ))}
      <Breit x={1330} y={960} bild="stimmt_zu_halb_links" mass={1.1} />
    </Laderaum>
  </Blick>
);
const Fff = () => (
  <Blick quer={[960, 690, 560]} hoch={[1000, 680, 860]}>
    <Laderaum>
      <Standtrommel x={1000} y={930} mass={1.9} />
      <Breit x={1010} y={782} bild="panik_vorn" mass={0.86} dreh={-6} />
      <R.Fusselpfropf x={850} y={800} mass={0.9} />
      <R.Fusselpfropf x={1180} y={790} mass={0.9} dreh={80} />
      <Laut text="Fff." x={1290} y={600} groesse={84} farbe="#d6e8e2" />
      <Klein x={600} y={920} bild="ertappt_halb_rechts" mass={0.95} />
    </Laderaum>
  </Blick>
);
const Bauch = () => (
  <Blick quer={[960, 740, 400]} hoch={[960, 640, 1000]} eng={[0.7, 970]}>
    <Laderaum>
      <Breit x={1220} y={930} bild="ertappt_halb_links" mass={1.05} />
      <Klein x={780} y={920} bild="meckert_halb_rechts" mass={1.25} />
    </Laderaum>
  </Blick>
);

/* ---------- 8. Arsch zu buchen ---------- */

export const BmNah = ({ pose, traegt, haelt, hoehe = 400, kleide }) => (
  <Blick quer={[390, 660, hoehe]} hoch={[390, 650, hoehe * 1.65]}>
    <Oben
      tun={{ buergermeister: [pose, haelt], sickelzahn: [tut({}, RUHIG, -0.4, 3)] }}
      traegt={{ buergermeister: traegt }}
      kleide={{ buergermeister: kleide }}
    />
  </Blick>
);
const Hereingefahren = ({ art = 'isst' }) => (
  <Blick quer={[930, 600, 900]} hoch={[800, 560, 1060]}>
    <Showgegen tuer>
      <Volk
        name="s8b"
        blick="vorn"
        stimmung="staunen"
        von={40}
        bis={1880}
        reihen={[
          [700, 66],
          [745, 70],
        ]}
      />
      <Bewegt regie="zug">
        <N
          n="bauer"
          x={430}
          y={905}
          basis={460}
          frei
          blick="rechts"
          pose={seite({ oberarm_nah: 50, unterarm_nah: 40 }, STOLZ)}
        />
        <Element name="traktor" x={380} y={960} mass={1.7} />
        <B.Gabel x={1040} y={810} mass={1.05} />
        <B.Sofaband x={1040} y={806} mass={1.05} art={art} />
        <Teil x={1040} y={966}>
          <path d="M-300 2Q0 -16 320 2Q250 22 0 22Q-250 22 -300 2Z" fill="#12180f" />
        </Teil>
      </Bewegt>
    </Showgegen>
  </Blick>
);
const Sofanah = ({ wer, art = 'isst', quer = [780, 590, 400], hoch = [800, 600, 700], bauer }) => (
  <Blick {...{ quer, hoch }}>
    <Showgegen>
      <Volk
        name="s8d"
        blick="vorn"
        stimmung="neugier"
        von={40}
        bis={1880}
        reihen={[
          [700, 70],
          [745, 74],
        ]}
      />
      <B.Sofaband x={1010} y={860} mass={1.7} wer={wer} art={art} />
      {bauer && (
        <N
          n="bauer"
          x={450}
          y={1130}
          basis={900}
          blick="rechts"
          pose={seite({ kopf: -8 }, { ...RUHIG, braue: 0.6 })}
        />
      )}
    </Showgegen>
  </Blick>
);
const Nein = () => {
  const { art = 'steht' } = useRegie('sofa');
  return (
    <Blick quer={[960, 560, 920]} hoch={[960, 560, 1000]}>
      <Showgegen>
        <Volk
          name="s8g"
          blick="vorn"
          stimmung="staunen"
          von={40}
          bis={1880}
          reihen={[
            [700, 70],
            [745, 74],
          ]}
        />
        <B.Sofaband x={960} y={880} mass={1.45} art="steht" />
        {art === 'steht' && (
          <Laut text="NEIN!" x={useNeinX()} y={385} groesse={150} farbe="#f2ead2" />
        )}
      </Showgegen>
    </Blick>
  );
};
const useNeinX = () => (useFormat() === 'hoch' ? 720 : 690);
const Fair = () => (
  <Blick quer={[960, 610, 480]} hoch={[960, 610, 740]} eng={[0.72, 960]}>
    <Showsaal tisch={false} kugel={3} kran={false} kugelmass={1}>
      <N
        n="gitarrist"
        x={720}
        y={1160}
        basis={780}
        blick="rechts"
        pose={seite({ oberarm_nah: 60, unterarm_nah: 50 }, { ...ZWEIFEL, auf: 0.35 })}
      />
      <N
        n="lehrer"
        x={1220}
        y={1120}
        basis={780}
        blick="links"
        pose={seite({ oberarm_nah: 24, unterarm_nah: 84, kopf: -5 }, STOLZ)}
      />
    </Showsaal>
  </Blick>
);

/* ---------- 9. Update verfügbar ---------- */

const Steckt = () => (
  <Blick quer={[960, 520, 760]} hoch={[1060, 520, 1000]}>
    <Showgegen tuer>
      <Volk
        name="s9a"
        blick="vorn"
        stimmung="staunen"
        von={40}
        bis={1880}
        reihen={[
          [780, 72],
          [830, 76],
        ]}
        frei={[[600, 1330]]}
      />
      <Teil>
        <defs>
          <clipPath id="durch-die-tuer">
            <path d="M812 226H1400V900H812Z" />
          </clipPath>
        </defs>
        <g clipPath="url(#durch-die-tuer)">
          <foreignObject x={0} y={0} width={1920} height={1080}>
            <B.Brett x={620} y={690} mass={1.02} dreh={-3} haende={false} fuesse={false} />
          </foreignObject>
        </g>
        <path d="M790 206L812 226V636H790Z" fill="#4a3422" {...strich} />
      </Teil>
      <Laut text="Krrrk" x={1010} y={700} groesse={56} />
    </Showgegen>
  </Blick>
);
const Winzling = ({ x = 330, y = 960, basis = 170, ...mehr }) => (
  <N
    n="brillenfigur"
    x={x}
    y={y}
    basis={basis}
    pose={tut({ ...HANDY }, { ...RUHIG, blick_y: 0.7 }, 0.2, 5)}
    haelt={ding('links', R.Handy, basis, 1.3)}
    {...mehr}
  />
);
const Innovativ = () => (
  <Blick quer={[960, 600, 960]} hoch={[960, 580, 1080]} eng={[0.42, 960]}>
    <Showgegen>
      <Volk
        name="s9b"
        blick="vorn"
        stimmung="staunen"
        von={40}
        bis={1880}
        reihen={[
          [700, 66],
          [745, 70],
        ]}
      />
      <B.Brett x={useBrettX(1010)} y={960} mass={useBrett()} streicht={0} />
      <Winzling x={280} y={985} basis={220} />
      <B.Roboter x={useBrettX(1660)} y={useFormat() === 'hoch' ? 300 : 420} mass={1.05} />
    </Showgegen>
  </Blick>
);
const useBrett = () => (useFormat() === 'hoch' ? 0.78 : 1.1);
const useBrettX = (x) => (useFormat() === 'hoch' ? 960 + (x - 960) * 0.3 + (x < 1300 ? 90 : 0) : x);
const RoboterNah = ({ aus, mund = 0.9 }) => (
  <Blick quer={[960, 520, 420]} hoch={[960, 520, 660]}>
    <Showgegen>
      <Volk
        name="s9d"
        blick="vorn"
        stimmung="neugier"
        von={40}
        bis={1880}
        reihen={[
          [760, 70],
          [810, 76],
        ]}
      />
      <B.Roboter x={960} y={530} mass={1.35} mund={mund} aus={aus} />
    </Showgegen>
  </Blick>
);
const Pling = ({ aus: leer }) => {
  const { an } = useRegie('telefon');
  const aus = leer && !an;
  return (
    <Blick quer={[960, 690, 420]} hoch={[960, 680, 620]}>
      <Showgegen>
        <Teil>
          {[
            [640, 0],
            [1180, 0],
          ].map(([x]) => (
            <g key={x} transform={`translate(${x} 860) scale(2.2)`}>
              <path
                d="M-26 -190L30 -190L30 -44Q70 -34 76 -6L76 2L-30 2Z"
                fill="#8c1f30"
                {...strich}
                strokeWidth={3}
              />
              <path d="M-30 -14L76 -14L76 2L-30 2Z" fill="#e6dcc0" {...strich} strokeWidth={3} />
            </g>
          ))}
        </Teil>
        <Winzling
          x={890}
          y={870}
          basis={520}
          pose={tut(HANDY, aus ? { ...STAUNEN, blick_y: 0.7 } : { ...RUHIG, blick_y: 0.7 }, 0.2, 5)}
          haelt={ding(
            'links',
            aus ? (
              <g transform="scale(0.62)">
                <B.TelefonBild aus />
              </g>
            ) : (
              <g transform="scale(0.62)">
                <B.TelefonBild />
              </g>
            ),
            520,
          )}
        />
        {!leer && <Laut text="Pling" x={960} y={590} groesse={34} />}
      </Showgegen>
    </Blick>
  );
};
const Saitenfahrt = () => (
  <Blick quer={[940, 560, 360]} hoch={[900, 560, 620]}>
    <Showgegen />
    <B.Brett x={1300} y={1130} mass={2.3} streicht={0.45} fuesse={false} />
  </Blick>
);
const OmaEntchen = () => (
  <Blick quer={[930, 640, 360]} hoch={[960, 660, 600]}>
    <Showgegen>
      <Volk
        name="s9f"
        blick="vorn"
        von={300}
        bis={1620}
        reihen={[
          [860, 84],
          [920, 90],
        ]}
        frei={[[850, 1070]]}
      />
      <N
        n="oma"
        x={960}
        y={1170}
        basis={800}
        pose={tut(GESTE.hand_am_mund, { braue: 0.9, lid: 0.1, winkel: -0.7, auf: 0.2 }, 0.3, 7)}
      />
    </Showgegen>
  </Blick>
);
const SoInnovativ = () => (
  <JuryPaar
    links="sickelzahn"
    rechts="pfauenfigur"
    x={960}
    tun={[
      tut(GESTE.gruss('rechts'), { ...REDET, braue: 0.9 }, 0, -6),
      tut(GESTE.gruss('rechts'), { ...REDET, braue: 0.9 }, -0.5, -6),
    ]}
  />
);
const EinBrett = () => (
  <Blick quer={[900, 640, 460]} hoch={[840, 640, 740]}>
    <Showgegen>
      <Volk
        name="s9i"
        blick="vorn"
        von={80}
        bis={1840}
        reihen={[
          [780, 76],
          [830, 84],
        ]}
      />
      <B.Brett x={1350} y={1060} mass={1.25} streicht={0.9} />
      <N
        n="bassistin"
        x={760}
        y={1110}
        basis={800}
        pose={tut(
          { oberarm_links: 60, unterarm_links: 30, hand_form_links: 'zeigen' },
          { ...ZWEIFEL, auf: 0.3, blick_y: -0.7 },
          0.2,
          -4,
        )}
      />
    </Showgegen>
  </Blick>
);
const Voll = () => (
  <Blick quer={[1010, 560, 620]} hoch={[1010, 560, 1000]} eng={[0.65, 960]}>
    <Showsaal tisch={false} kugel={4} kugelmass={1} kran={{ zahl: 4, haken: 345 }}>
      <N
        n="handwerkerin"
        x={1350}
        y={960}
        basis={640}
        pose={tut(GESTE.huefte('links'), { ...RUHIG, auf: 0.25, winkel: 0.6 }, -0.3, 4)}
      />
    </Showsaal>
  </Blick>
);

const ROETE = { '#E7B79A': '#e4604f', '#B08B75': '#b03a35', '#DB9079': '#c92f36' };
/** Schamröte: die Haut des Bürgermeisters einen Ton dunkler und röter */
const rot = (svg) => svg.replace(/#[0-9a-f]{6}/gi, (f) => ROETE[f.toUpperCase()] ?? f);

const S = 'Sickelzahn';
const PF = 'Pfauenmensch';
const BG = 'Bürgermeister';
const HW = 'Handwerkerin';
const KM = 'De biese Muff';
const BM = 'De breide Muff';
const ENTCHEN = 'Alle meine Entchen schwimmen unterm See.';
export const TEIL2 = [
  {
    titel: 'Erste Band: Gullykinder',
    bilder: [
      [
        'Nah',
        Umschlag,
        'Das Crew-Kid zieht blind einen Umschlag aus dem Stapel.',
        [['Crew-Kid', 'Gullykinder. Punkrock.', 'aufgekratzt']],
      ],
      [
        'Detail',
        () => <Chat name="Gullykinder" zuletzt="online" ich="Kommt sofort!" antwort="Tür auf." />,
        'Das Handy hat noch nicht fertig gepiept.',
        [['Crew-Kid', 'Ich schreib denen: Kommt sofort.', 'tippend']],
      ],
      [
        'Totale',
        Einfahrt,
        'Die Doppeltür springt auf. Die Bäuerin zieht mit dem Trecker einen riesigen Wal herein, samt Kapelle aus Fischen und Krebsen.',
        [],
      ],
      [
        'Halbnah',
        WohinFisch,
        'Lieferung ist Lieferung.',
        [['Bäuerin', 'Wohin mit dem Fisch?', 'geschäftig']],
      ],
      [
        'Großaufnahme',
        Saeugetier,
        'Ein Auge geht halb auf.',
        [['Wal', 'Säugetier.', 'sehr tief, sehr langsam']],
      ],
      ['Detail', Vorzaehlen, 'Die Krebse zählen mit den Scheren vor.', []],
      [
        'Totale',
        Ebbe,
        'Dreckiger Punk, nur viel zu träge.',
        [['Wal', 'Kein … Morgen. Nur … Ebbe.', 'singt']],
      ],
      [
        'Halbtotale',
        Luftholen,
        'Er holt Luft. Es dauert. Das Publikum rutscht zwei Reihen nach vorn.',
        [],
      ],
      ['Totale', Pustet, 'Dann bläst er aus.', []],
      ['Nah', Nass, 'Alle sind nass. Niemand sagt etwas.', []],
      [
        'Nah, Gegenschuss nach oben',
        Wunderbar,
        'Oben ist es trocken geblieben.',
        [
          [S, 'Wunderbar! Eine tolle Performance.', 'entzückt'],
          [
            PF,
            'Gerade diese Wasserlandschaften müssen wir mehr ins Programm nehmen.',
            'kennerhaft',
          ],
        ],
      ],
      [
        'Großaufnahme',
        () => (
          <Schoene
            pose={tut(
              GESTE.klatschen,
              { braue: 0.8, lid: 0.3, winkel: -0.6, auf: 0.35, blick_y: 0.8 },
              -0.4,
              -9,
            )}
            hoehe={310}
          />
        ),
        'Die Schöne beugt sich vor und schaut hinunter.',
        [['Die Schöne', 'Du hast mich nicht abgeholt.', 'enttäuscht']],
      ],
      [
        'Halbnah, Gegenschuss',
        KeinAuto,
        'Der Wal überlegt.',
        [['Wal', 'Ich pass in kein Auto.', 'sehr tief, entschuldigend']],
      ],
      ['Halbtotale', () => <Haende />, 'Vier Hände gehen hoch.', []],
      [
        'Totale, von unten',
        Greifer,
        'Der Kran packt den ganzen Wal wie ein Stofftier. Die Handwerkerin hält die Luft an.',
        [],
      ],
      [
        'Nah',
        () => <Strich zahl={1} />,
        'Der Kran hält. Ein Kreidestrich.',
        [[HW, 'Eine Band.', 'zählt mit']],
      ],
      [
        'Halbnah',
        Maarfrage,
        'Die Band denkt schon ans Festival.',
        [
          ['pinkfigur', 'Wie soll der auf unsere Bühne passen?', 'ratlos'],
          ['Schlagzeuger', 'Da müssen wir aufs Maar ausweichen.', 'ruhig'],
          ['Bassistin', 'Das wird dem Maardrachen nicht gefallen.', 'trocken'],
        ],
      ],
      [
        'Totale, Zwischenschnitt',
        Besetzt,
        'Am Maar. Der Maardrache hat ein Schild ins Schilf gehängt.',
        [],
      ],
    ],
  },
  {
    titel: 'Zweite Band: Grimmgurke',
    bilder: [
      [
        'Nah',
        Gestruepp,
        'Nächster Umschlag. Das Bandlogo ist ein Dornenknäuel, das Crew-Kid dreht es ringsum.',
        [['Crew-Kid', 'Die heißen … Gestrüpp? Reisig?', 'rätselnd']],
      ],
      [
        'Halbnah, von der Seite',
        StehtDoch,
        'Der Altenpfleger schaut ihm über die Schulter.',
        [['Altenpfleger', 'Grimmgurke. Steht doch da.', 'selbstverständlich']],
      ],
      [
        'Nah',
        () => <Offline />,
        'Das Crew-Kid schaut auf dem Handy nach.',
        [['Crew-Kid', 'Grimmgurke. Death Metal. Zuletzt online: 1994.', 'liest vor']],
      ],
      [
        'Detail',
        () => <Chat name="Grimmgurke" zuletzt="zuletzt online: 1994" ich="Kommt sofort!" />,
        'Es tippt trotzdem. Lange nichts.',
        [],
      ],
      [
        'Großaufnahme',
        () => <Offline gross />,
        'Es begreift.',
        [['Crew-Kid', 'Oh. Die sind offline. Also so richtig.', 'leise']],
      ],
      [
        'Halbtotale',
        Rollwagen,
        'Der Altenpfleger schiebt einen Röhrenfernseher herein und nimmt die Mütze ab.',
        [],
      ],
      [
        'Nah, Bild im Bild',
        VideoSaenger,
        'Schon damals ziemlich angefressen, mit Mottenlöchern in den Kutten.',
        [['Sänger im Video', 'Muss das heute sein?', 'müde']],
      ],
      ['Bildschirm', () => <Video art="singt" laut="Dumm. Dumm." />, 'Zwei Töne.', []],
      [
        'Bildschirm',
        () => <Video art="liegt" quer={[960, 610, 560]} />,
        'Der Schlagzeuger legt sich hin.',
        [],
      ],
      ['Bildschirm', () => <Video art="rauscht" quer={[960, 540, 760]} />, 'Bildrauschen.', []],
      [
        'Nah',
        Klassiker,
        'Die Jury ist erschüttert.',
        [
          [S, 'Wahnsinn, wie schnell die spielen!', 'atemlos'],
          [
            PF,
            'Und wie ausdauernd. Das sind einfach Klassiker, die sollte man immer im Programm haben.',
            'getragen',
          ],
          [S, 'Eine gute Death-Metal-Band ist heute schwer zu finden.', 'seufzend'],
        ],
      ],
      [
        'Nah',
        ReiheVier,
        'Der Altenpfleger kennt sich aus.',
        [['Altenpfleger', 'Die hier liegt in Reihe vier.', 'hilfsbereit']],
      ],
      [
        'Großaufnahme',
        () => <Schoene />,
        'Die Schöne denkt laut.',
        [
          [
            'Die Schöne',
            'Mir ist ja die Ästhetik wichtig. Nur wer gut aussieht, kann auch gut spielen. Und wer gut spielt, sieht irgendwann auch gut aus. Ein Engelskreis.',
            'bedeutungsvoll',
          ],
        ],
      ],
      ['Halbtotale', Gelaechter, 'Die Jury lacht, jeder ein bisschen länger als der andere.', []],
      [
        'Halbtotale',
        () => <InDieKugel zahl={2} />,
        'Der Kran setzt den Fernseher auf den Wal. Zweiter Strich.',
        [],
      ],
    ],
  },
  {
    titel: 'Probe im Postauto',
    bilder: [
      [
        'Totale',
        PostautoNacht,
        'Vor dem Bürgerhaus steht das Postauto. Man hört den Saal jubeln.',
        [],
      ],
      [
        'Halbnah',
        Grottenschlecht,
        'Die Muffs hocken zwischen den Paketen, Trommel und Gitarre dabei.',
        [
          [
            KM,
            'Uns hat keiner gezogen. Dann schicken wir uns halt selber. Aber die zwei Bands eben waren schon grottenschlecht. Da müssen wir drunter.',
            'verbissen',
          ],
          [BM, 'Wat is denn schlechter als schlecht?', 'ehrlich interessiert'],
          [KM, 'Nix. Wir spielen einfach nix.', 'triumphierend'],
        ],
      ],
      ['Detail', Stopfen, 'Sie stopfen die Instrumente mit ihren eigenen Fusseln aus.', []],
      ['Halbnah', Fff, 'De breide Muff haut mit voller Kraft auf die Trommel.', []],
      [
        'Nah',
        Bauch,
        'Stille. Fast.',
        [
          [KM, 'Leiser! Da war wat!', 'zischend'],
          [BM, 'Dat war mein Bauch.', 'verlegen'],
          [KM, 'Dann spiel den auch net, du Flusensieb!', 'giftig'],
        ],
      ],
    ],
  },
  {
    titel: 'Dritte Band: Arsch zu buchen',
    bilder: [
      [
        'Nah',
        () => (
          <BmNah
            pose={tut(
              {
                oberarm_links: 20,
                unterarm_links: -146,
                oberarm_rechts: 20,
                unterarm_rechts: -146,
              },
              { ...REDET, winkel: 0.9 },
              0,
              4,
            )}
          />
        ),
        'Der Bürgermeister reibt sich die Hände.',
        [
          [
            BG,
            'Die nächste Band kenne ich persönlich. Alles sehr gute Freunde von mir. Die können es kaum erwarten, hier zu sein.',
            'stolz',
          ],
        ],
      ],
      [
        'Totale',
        Hereingefahren,
        'Der Bauer fährt ein Sofa herein. Darauf die Band, in Unterhosen, mitten im Frühstück. Hinten hängt noch ein Stück Tapete.',
        [],
      ],
      [
        'Nah',
        () => <BmNah pose={tut(GESTE.jubel, { ...LACHT, lid: 0.2 }, 0, -4)} hoehe={520} />,
        'Er breitet die Arme aus.',
        [[BG, 'Asche zu Kuchen!', 'überschwänglich']],
      ],
      [
        'Halbnah',
        () => <Sofanah wer={0} />,
        'Der Sänger lässt den Löffel nicht sinken.',
        [['Sänger', 'Wir heißen aber Arsch zu buchen.', 'kauend']],
      ],
      [
        'Großaufnahme',
        () => (
          <BmNah
            pose={tut({}, { braue: 0.9, lid: 0.1, blick_y: 0.4, winkel: -0.2, auf: 0.15 }, 0.6, 6)}
            hoehe={270}
            kleide={rot}
          />
        ),
        'Pause. Der Bürgermeister wird rot.',
        [[BG, 'Ja. Meine ich doch. Auch gut. Weiter.', 'verschämt']],
      ],
      [
        'Nah',
        () => <Sofanah wer={0} art="schaut" bauer quer={[640, 600, 470]} hoch={[620, 610, 780]} />,
        'Leise zum Bauern.',
        [['Sänger', 'Wer ist das?', 'leise']],
      ],
      [
        'Halbtotale',
        Nein,
        'Die Band schaut sich an, steht auf und spielt.',
        [['Sänger', 'NEIN!', 'brüllt']],
      ],
      [
        'Halbtotale',
        () => <Sofanah quer={[1010, 620, 620]} hoch={[1010, 600, 960]} />,
        'Sie setzt sich wieder und isst weiter. Das war das Lied.',
        [['Sänger', 'Das war unser längstes.', 'kauend, zufrieden']],
      ],
      [
        'Halbtotale, Gegenschuss',
        () => <Haende wer={['buergermeister']} />,
        'Nur der Bürgermeister hebt die Hand.',
        [[S, 'Die haben mich kein einziges Mal angesehen. Abgelehnt.', 'gekränkt']],
      ],
      [
        'Halbtotale',
        () => <InDieKugel zahl={3} />,
        'Der Kran setzt das Sofa samt Band in die Kugel. Dritter Strich.',
        [],
      ],
      [
        'Nah, von der Seite',
        Fair,
        'Vor der Kugel.',
        [
          ['Gitarrist', 'Ich denke, abgelehnt?', 'irritiert'],
          ['Lehrer', 'Ja. Aber fair.', 'zufrieden'],
        ],
      ],
      [
        'Halbnah, Gegenschuss',
        () => <Wohlwollen name="nick2" quer={[700, 790, 400]} hoch={[1100, 780, 700]} />,
        'Das Publikum nickt.',
        [],
      ],
    ],
  },
  {
    titel: 'Vierte Band: Update verfügbar',
    bilder: [
      [
        'Halbtotale',
        Steckt,
        'Ein Gitarrenhals schiebt sich quer durch die Tür und bleibt stecken. Rückwärts, seitwärts, noch einmal.',
        [],
      ],
      [
        'Totale',
        Innovativ,
        'Eine Gitarre mit vierzig Saiten, breit wie ein Scheunentor. Vom Gitarristen sieht man nur Hände und Füße.',
        [],
      ],
      [
        'Nah',
        () => <RoboterNah />,
        'Der Sänger schwebt.',
        [['Roboter', ENTCHEN, 'freundlich, fehlerfrei betont']],
      ],
      ['Detail', () => <Pling />, 'Der winzige Schlagzeuger tippt einmal. Pling.', []],
      [
        'Detail',
        Saitenfahrt,
        'Der Gitarrist streicht über alle Saiten. Nach zwölf Sekunden ist er unten.',
        [['Roboter', ENTCHEN, 'genau wie vorhin']],
      ],
      [
        'Großaufnahme',
        OmaEntchen,
        'Die Oma leidet mit.',
        [
          ['Oma', 'Unterm? Die armen Tiere.', 'erschrocken'],
          ['Roboter', ENTCHEN, 'genau wie vorhin'],
        ],
      ],
      [
        'Nah',
        SoInnovativ,
        'Zwei Meinungen, eine Geste.',
        [
          [S, 'So innovativ!', 'hingerissen'],
          [PF, 'So innovativ. Ich hätte es genauso gesagt.', 'eifrig'],
        ],
      ],
      [
        'Großaufnahme',
        () => (
          <Schoene
            pose={tut(GESTE.haende_am_mund, { ...STAUNEN, winkel: 0.7 }, 0, 6)}
            hoehe={320}
          />
        ),
        'Die Schöne ist überwältigt.',
        [
          [
            'Die Schöne',
            'Und wie schön die alle sind! Das ist so wichtig, dass Menschen auf der Bühne auch einfach schön aussehen.',
            'gerührt',
          ],
        ],
      ],
      [
        'Halbnah',
        EinBrett,
        'Von unten sieht es anders aus.',
        [
          ['Bassistin', 'Man sieht ein Brett.', 'nüchtern'],
          ['Die Schöne', 'Aber was für eins.', 'aus dem Off'],
        ],
      ],
      [
        'Detail',
        () => <Pling aus />,
        'Das Handy geht aus.',
        [['Schlagzeuger der Band', 'Akku.', 'tonlos']],
      ],
      ['Halbtotale', () => <Haende gesicht={LACHT} />, 'Vier Hände.', []],
      [
        'Halbtotale',
        Voll,
        'Die Gitarre steckt schräg in der Kugel, der Roboter ist freiwillig hineingeschwebt. Vierter Strich.',
        [[HW, 'So. Voll.', 'erleichtert']],
      ],
    ],
  },
];
