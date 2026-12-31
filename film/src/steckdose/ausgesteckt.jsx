import { Flaeche } from '../danke-fuers-holz/helfer.jsx';
import { Blick, GESTE, tut } from '../musikwettbewerb/bilder.jsx';
import { useFormat } from '../format.js';
import { hoeheVon } from '../../../shared/brand/figuren/rigs/groessen.js';
import { useLage } from '../weltstadt/lage.jsx';
import { HALT, reihum, Rennt as RenntRoh, Zackig as ZackigRoh } from '../zackig.jsx';
import { Kabelsalat, Saal } from './kulissen.jsx';
import * as R from './requisiten.jsx';

/* Szene 6 und Anfang von 7: Der Schlagzeuger zieht sich beim Reden selbst den Stecker. */
const IM_SAAL = { licht: 'dorfgemeinschaftshaus_nacht', basis: 700 };
const Pappe = (angaben) => <ZackigRoh {...IM_SAAL} {...angaben} />;
const Rennt = (angaben) => <RenntRoh {...IM_SAAL} {...angaben} />;
const ROT = '#E42441';

const GROSS = { braue: 0.9, lid: -0.3, auf: 0.6 };
const REDE = { braue: 0.7, lid: -0.1, winkel: 0.5 };
const beide = (o, u, form) => ({
  oberarm_links: o,
  unterarm_links: u,
  oberarm_rechts: o,
  unterarm_rechts: u,
  ...(form && { hand_form: form }),
});
/** Fuchteln beim Reden, je Haltung ein Sechstel bis Viertel einer Sekunde */
const REDEN = [
  tut({ ...beide(120, 30), oberkoerper: 4 }, REDE, 0, -12),
  tut(GESTE.zeigen('links'), REDE, 0.8, 10),
  tut({ ...GESTE.huefte('links'), ...GESTE.hoch('rechts') }, REDE, -0.6, -8),
  tut(beide(60, -118), REDE, 0, 13),
  tut(GESTE.zeigen('rechts'), REDE, -0.9, -12),
  tut({ ...GESTE.hoch('links'), ...GESTE.zeigen('rechts') }, REDE, 0, 9),
];

const Redner = ({ ab2 = 0, quer }) => {
  const hochkant = useFormat() === 'hoch';
  const { t } = useLage();
  const d = HALT;
  const k = Math.floor((t + ab2) / d + 0.01);
  const x = 760 + 95 * (k % 5) + (quer ? 80 : 0);
  return (
    <Blick x={quer ? 1020 : 960} y={quer ? 560 : 610} hoehe={quer ? 620 : 800} hoch={{ x: x + 20 }}>
      <Saal>
        <Flaeche>
          <R.Kabel
            d={`M${x + 20} 900Q${x + 220} ${1040 - 14 * k} 1960 ${930 + (k % 2) * 16}`}
            farbe={ROT}
            dicke={11}
          />
        </Flaeche>
        <Pappe
          n="schlagzeuger"
          x={x}
          y={hochkant ? 1030 : 970}
          folge={reihum(REDEN, d, quer ? 3 : 0)}
          kipp={k % 2 ? 5 : -5}
          huepf={(k % 2) * 22}
        />
      </Saal>
    </Blick>
  );
};
/** Das Kabel am Boden strafft sich mit einem Ruck */
const Kabelruck = () => {
  const { t, dauer } = useLage();
  const straff = t > dauer * 0.5;
  const f = Math.round(t * 30);
  const w = straff ? (f % 2 ? 9 : -9) : 0;
  return (
    <Blick x={1100} y={900} hoehe={300}>
      <Saal>
        <Flaeche>
          <R.Kabel
            d={
              straff
                ? `M700 880Q1100 ${915 + w} 1500 940`
                : 'M700 880C860 1040 980 780 1090 930S1320 1020 1500 940'
            }
            farbe={ROT}
            dicke={14}
          />
        </Flaeche>
      </Saal>
    </Blick>
  );
};
const Kopf = ({ n, folge, x = 960, y = 470, gross = 1500, hoehe = 340, sitz = 0.73, ...mehr }) => (
  <Blick x={x} y={y} hoehe={hoehe}>
    <Saal>
      <Pappe n={n} x={x} y={y + sitz * hoeheVon(n, gross)} basis={gross} folge={folge} {...mehr} />
    </Saal>
  </Blick>
);
const Nah = () => {
  return (
    <>
      <Kopf
        n="schlagzeuger"
        hoehe={400}
        folge={reihum(
          [
            tut(beide(100, 60), REDE, 0.8, -13),
            tut(beide(70, 100), REDE, -0.8, 12),
            tut(beide(100, 60), { ...REDE, lid: -0.3 }, 0, -6),
          ],
          HALT,
        )}
      />
    </>
  );
};
const Mund = () => <Kopf n="schlagzeuger" y={540} hoehe={170} folge={[[0, tut({}, REDE, 0, 0)]]} />;
const PLATZ = 0;
/** Der rote Stecker hält kurz dagegen und fliegt dann im Bogen davon */
const Popp = () => {
  const hoch = useFormat() === 'hoch';
  const { t, dauer } = useLage();
  const los = dauer * 0.22;
  const s = t - los;
  const f = Math.round(t * 30);
  const [px, py] = [960 - 330 * 1.5, 615];
  const flug = Math.min(1, Math.max(0, s / 0.3));
  const [x, y] = [px - 30 + 620 * flug, py - 90 - 900 * flug * (1 - flug) + 60 * flug];
  return (
    <>
      <Blick x={720} y={500} hoehe={460} hoch={{ x: 640 }}>
        <Saal>
          <R.Tisch x={960} y={960} mass={1.2} />
          <R.Leiste
            x={960 + (s < 0 && f % 2 ? 6 : 0)}
            y={690}
            mass={1.5}
            hinten={10}
            {...(s < 0 ? { hoch: { [PLATZ]: f % 2 ? 14 : 4 } } : { ohne: [PLATZ] })}
          />
          {s >= 0 && (
            <>
              <R.Stecker
                x={x}
                y={y}
                mass={1.7}
                farbe={ROT}
                dicke={9}
                kabel={'C20 -160 180 -60 260 -210'}
                dreh={t * 1500}
              />
              <R.Ruf
                text="Plopp!"
                x={hoch ? 640 : 690}
                y={hoch ? 330 : 430}
                groesse={hoch ? 78 : 120}
                dreh={-7}
                mass={s < 0.07 ? 1.35 : 1}
              />
            </>
          )}
        </Saal>
      </Blick>
    </>
  );
};
const TOT = tut(
  { ...GESTE.hoch('rechts'), ...GESTE.zeigen('links'), oberkoerper: 3 },
  { lid: 0.62, auf: 0.65, blick_y: -0.9 },
  0,
  13,
);
const Grau = ({ children }) => (
  <div style={{ filter: 'grayscale(1) brightness(0.8)' }}>{children}</div>
);
/** Ausgeschaltet: Er kippt in harten Stufen wie ein Pappaufsteller */
const Umfallen = () => {
  const { t, dauer } = useLage();
  const u = Math.max(0, t / dauer - 0.3) / 0.7;
  const kipp = Math.floor(u * u * 5) * 5;
  return (
    <Blick x={1010} y={600} hoehe={830} hoch={{ x: 1010 }}>
      <Saal>
        <Grau>
          <Pappe n="schlagzeuger" stumm x={930} y={980} kipp={kipp} folge={[[0, TOT]]} />
        </Grau>
      </Saal>
    </Blick>
  );
};
const Schreck = ({ wer }) => (
  <>
    <Kopf
      n={wer}
      stumm
      ueber={0}
      hoehe={330}
      folge={[
        [0, tut({}, { ...GROSS, auf: 0.1, lid: 0.2 }, 0, 0)],
        [
          0.04,
          tut(GESTE.ohren_zu, { ...GROSS, auf: 1, rund: 0.4 }, 0, wer === 'saengerin' ? 9 : -9),
        ],
      ]}
    />
  </>
);
const Rettung = ({ ab2 = 0 }) => {
  const { t } = useLage();
  const an = 0.5;
  const da = t + ab2;
  const d = HALT;
  const k = Math.floor(da / d + 0.01);
  const kipp = da < an ? 25 + Math.min(12, da * 30) : k % 2 ? 9 : 13;
  const ruft = [
    {
      oberarm_fern: 66,
      unterarm_fern: 8,
      oberarm_nah: 150,
      unterarm_nah: 10,
      kopf: 10,
      gesicht: GROSS,
    },
    {
      oberarm_fern: 66,
      unterarm_fern: 8,
      oberarm_nah: 95,
      unterarm_nah: 80,
      kopf: -12,
      gesicht: GROSS,
    },
  ];
  return (
    <Blick x={1010} y={610} hoehe={830} hoch={{ x: 1120 }}>
      <Saal>
        <Pappe
          n="bassistin"
          blick="links"
          x={1560}
          y={940}
          stumm
          folge={[[0, { gesicht: { winkel: 0.8, lid: 0.55 } }]]}
        />
        <Grau>
          <Pappe n="schlagzeuger" stumm x={930} y={980} kipp={kipp} folge={[[0, TOT]]} />
        </Grau>
        {ab2 ? (
          <Pappe
            n="gitarrist"
            blick="links"
            x={1290}
            y={990}
            folge={reihum(ruft, d)}
            kipp={k % 2 ? 5 : -4}
            huepf={k % 2 ? 16 : 0}
          />
        ) : (
          <Rennt
            n="gitarrist"
            von={2150}
            bis={1290}
            an={an}
            y={990}
            gesicht={GROSS}
            danach={{
              blick: 'links',
              folge: reihum(ruft, d),
              kipp: k % 2 ? 5 : -4,
              huepf: k % 2 ? 16 : 0,
            }}
          />
        )}
      </Saal>
    </Blick>
  );
};
const Fuesse = () => (
  <Blick x={960} y={880} hoehe={330}>
    <Saal>
      <Rennt n="gitarrist" von={700} bis={1250} an={0.24} y={990} basis={900} gesicht={GROSS} />
    </Saal>
  </Blick>
);
/** Sie genießt die Ruhe. Hinter ihr rennt einer hin und her. */
const Gleich = () => {
  const { t, dauer } = useLage();
  const runde = 0.6;
  const k = Math.floor(t / runde);
  return (
    <Blick x={1200} y={560} hoehe={620} hoch={{ x: 1200 }}>
      <Saal>
        <Rennt
          key={k}
          n="gitarrist"
          stumm
          von={k % 2 ? 1900 : 560}
          bis={k % 2 ? 560 : 1900}
          ab={k * runde}
          an={(k + 1) * runde}
          y={900}
          basis={560}
          gesicht={GROSS}
        />
        <Pappe
          n="bassistin"
          blick="links"
          x={1210}
          y={1250}
          basis={1050}
          folge={[
            [0, { gesicht: { winkel: 0.9, lid: 0.95 } }],
            [dauer * 0.1, { kopf: 7, gesicht: { winkel: 0.9, lid: 0.95 } }],
          ]}
        />
      </Saal>
    </Blick>
  );
};
/** Eine Faust knallt einen Stecker hinein, von links und rechts im Wechsel */
const WER = ['gitarrist', 'saengerin'];
const PLAETZE = [3, 8, 5, 9, 2, 7];
const Stecken = ({ k = 0 }) => {
  const { t, dauer } = useLage();
  const drin = t >= Math.min(0.12, dauer * 0.5);
  const platz = PLAETZE[k];
  const px = 960 + (platz * 60 - 330) * 1.5;
  const rechts = k % 2 === 1;
  const hub = drin ? 0 : 95;
  const leer = PLAETZE.slice(k + 1);
  return (
    <>
      <Blick x={px} y={560} hoehe={440} hoch={{ x: px, hoehe: 700 }}>
        <Saal>
          <R.Tisch x={960} y={960} mass={1.2} />
          <R.Leiste x={960} y={690} mass={1.5} hinten={10} ohne={leer} hoch={{ [platz]: hub }} />
          <Pappe
            n={WER[k % 2]}
            stumm
            blick={rechts ? 'links' : 'rechts'}
            x={px + (rechts ? 1 : -1) * (k % 2 ? 222 : 232)}
            y={(rechts ? 1240 : 1325) - hub * 1.5}
            basis={1250}
            kipp={drin ? (rechts ? -2 : 2) : 0}
            folge={[
              [
                0,
                {
                  oberarm_fern: 56,
                  unterarm_fern: 26,
                  hand_form_fern: 'faust',
                  gesicht: { zorn: 0.8, lid: 0.1, winkel: -0.5 },
                },
              ],
            ]}
          />
        </Saal>
      </Blick>
    </>
  );
};
const TAUSCH = [7, 4, 10, 1, 8, 11, 0, 9, 2, 5, 3, 6];
/** Alle übrigen prasseln hinein */
const Salat = () => {
  const { t, dauer } = useLage();
  const je = (dauer * 0.72) / 12;
  const f = Math.round(t * 30);
  const hoch = Object.fromEntries(
    TAUSCH.map((n, i) => [i, t < n * je ? 150 : t < n * je + 0.034 ? 50 : 0]),
  );
  const wackelt = t < dauer * 0.75 ? (f % 2 ? 5 : -5) : 0;
  return (
    <Blick x={960} y={570} hoehe={360}>
      <Saal>
        <Kabelsalat />
        <R.Tisch x={960} y={930} />
        <R.Leiste x={960} y={672 + wackelt} hinten={10} tausch={TAUSCH} hoch={hoch} />
      </Saal>
    </Blick>
  );
};
const FRAGT = [
  tut(beide(48, 60), { ...GROSS, auf: 0.2 }, -1, -13),
  tut(beide(30, 105), { ...GROSS, auf: 0.2 }, 1, 13),
  tut(beide(95, 70), { ...GROSS, auf: 0.2 }, 0, 0),
];
const Welcher = ({ ab2 = 0 }) => {
  const { t } = useLage();
  const d = HALT * 1.1;
  const k = Math.floor((t + ab2) / d + 0.01);
  return (
    <>
      <Blick x={960} y={ab2 ? 440 : 480} hoehe={ab2 ? 420 : 620}>
        <Saal>
          <Pappe
            n="gitarrist"
            x={960}
            y={470 + 0.73 * hoeheVon('gitarrist', 1250)}
            basis={1250}
            folge={reihum(FRAGT, d, ab2 ? 2 : 0)}
            kipp={k % 2 ? 2.5 : -2.5}
          />
          <R.Leiste x={960} y={880} mass={1.4} hinten={10} tausch={TAUSCH} />
        </Saal>
      </Blick>
    </>
  );
};
const Augen = () => {
  return (
    <Kopf
      n="gitarrist"
      y={455}
      hoehe={150}
      folge={reihum(
        [-1, 1, -0.3, 1, -1].map((b, i) => tut({}, { ...GROSS, blick_y: i % 2 ? 0.8 : 0 }, b, 0)),
        HALT * 0.7,
      )}
    />
  );
};

export const AUSGESTECKT = {
  redner: Redner,
  kabelruck: Kabelruck,
  nah: Nah,
  popp: Popp,
  grau: Umfallen,
  schreck: Schreck,
  rettung: Rettung,
  fuesse: Fuesse,
  geniesst: Gleich,
  stecken: Stecken,
  prasselt: Salat,
  welcher: Welcher,
  augen: Augen,
};
