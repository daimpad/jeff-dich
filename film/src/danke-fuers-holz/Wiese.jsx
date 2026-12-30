import { Fragment } from 'react';
import { random } from 'remotion';
import { hoeheVon } from '../../../shared/brand/figuren/rigs/groessen.js';
import { rollen } from '../../../shared/brand/figuren/rigs/steuerung.js';
import { poseFuerFrontal } from '../../../shared/brand/figuren/rigs/steuerung-frontal.js';
import { Element } from '../Element.jsx';
import { EINHEITEN, Figur } from '../Figur.jsx';
import { Brett, Holz } from '../Holz.jsx';
import { Kamera } from '../Kamera.jsx';
import { Muff } from '../Muff.jsx';
import { useFormat, useSekunde } from '../format.js';
import {
  Flaeche,
  Fundstuecke,
  ORT,
  Ort,
  Schild,
  Wiesenteil,
  blickVon,
  feder,
  klemme,
  mische,
  mund,
  mundbild,
  stufe,
} from './helfer.jsx';
import { LAUTE, PLOPP, SATZ, SCHNITT } from './zeiten.js';

/* Der Zaun auf der Nachtwiese, bis die letzte Latte weg ist */

const BASIS = 580;
const ZAUN_Y = -34;
const LATTEN = Array.from({ length: 10 }, (_, i) => ({
  i,
  x: -279 + 62 * i,
  form: ['zaunlatte', 'zaunlatte2', 'zaunlatte3', 'zaunlatte4'][(i * 3 + (i >> 2)) % 4],
  mass: 0.97 + 0.06 * random(`latte${i}`),
}));
const ERSTE = 6;
// Halbe Länge einer Latte
const HALB = 191;
// Reihenfolge und Takt: erst jeden Schlag, dann doppelt und zum Schluss viermal so schnell
const TAKT = [0, 0.5, 1, 1.25, 1.5, 1.75, 2, 2.125, 2.25];
const WEG = new Map([
  [ERSTE, PLOPP],
  ...[5, 2, 7, 0, 4, 9, 1, 8, 3].map((i, n) => [i, SCHNITT.latten + TAKT[n]]),
]);
const FLUG = 0.6;

/** Schlinge mit Knoten um eine Latte, Nullpunkt ist die Mitte der Schlinge. */
const Schlinge = () => (
  <g fill="none">
    {[-5, 4].map((y) => (
      <Fragment key={y}>
        <path d={`M-33 ${y - 2}Q0 ${y + 8} 33 ${y}`} stroke="#0b0b0d" strokeWidth={11} />
        <path d={`M-33 ${y - 2}Q0 ${y + 8} 33 ${y}`} stroke="#b08d55" strokeWidth={7} />
        <path
          d={`M-33 ${y - 2}Q0 ${y + 8} 33 ${y}`}
          stroke="#6f5430"
          strokeWidth={7}
          strokeDasharray="2.2 6"
        />
      </Fragment>
    ))}
    <path
      d="M24 -11Q38 -15 43 -3Q44 10 32 13Q20 11 20 1Q20 -7 24 -11Z"
      fill="#b08d55"
      stroke="#0b0b0d"
      strokeWidth={2.4}
    />
    <path d="M25 -4Q33 0 40 -5M24 5Q32 8 40 3" stroke="#6f5430" strokeWidth={2.4} />
  </g>
);

/** Kurzer Kranz aus Splittern, wo eine Latte herausgesprungen ist. */
const Plopp = ({ x, y, alter }) => {
  if (alter < 0 || alter > 0.3) return null;
  const u = alter / 0.3;
  return (
    <g stroke="#e8dfc4" strokeWidth={7 * (1 - u)} strokeLinecap="round">
      {Array.from({ length: 9 }, (_, i) => {
        const w = (-160 + i * 17.5) * (Math.PI / 180);
        const [a, b] = [26 + 60 * u, 48 + 95 * u ** 0.6];
        return (
          <line
            key={i}
            x1={x + Math.cos(w) * a}
            y1={y + Math.sin(w) * a}
            x2={x + Math.cos(w) * b}
            y2={y + Math.sin(w) * b}
          />
        );
      })}
    </g>
  );
};

/** Lage der ersten Latte: steht, gibt dem Zug nach, springt heraus und schleift am Seil hinterher. */
function ersteLage(t, ort) {
  const alter = t - PLOPP;
  const zug = stufe(t, PLOPP - 0.16, PLOPP);
  const u = stufe(alter, 0, 0.45);
  const { x } = LATTEN[ERSTE];
  return {
    x: mische(x + 7 * zug, elfeOrt(t, ort) - 254, u),
    y:
      mische(ZAUN_Y - HALB - 16 * zug, -62, u) -
      130 * Math.sin(Math.PI * klemme(Math.max(0, alter) / 0.5)),
    dreh:
      mische(4 * zug, 79, u) + (alter > 0 ? 4 * Math.sin(alter * 24) * Math.exp(-alter * 2) : 0),
  };
}
/** Punkt auf der Achse einer Latte, hoch: Abstand von der Mitte zum Kopf. */
const aufLatte = ({ x, y, dreh }, hoch) => {
  const w = (dreh * Math.PI) / 180;
  return [x + hoch * Math.sin(w), y - hoch * Math.cos(w)];
};
const KNOTEN = 62;

/** Die erste Latte mit der Schlinge. */
function ErsteLatte({ t, ort }) {
  const lage = ersteLage(t, ort);
  const [x, y] = aufLatte(lage, KNOTEN);
  return (
    <>
      <Holz name={LATTEN[ERSTE].form} mass={LATTEN[ERSTE].mass} {...lage} />
      {t >= SCHNITT.kabel && (
        <Flaeche>
          <g transform={`translate(${x} ${y}) rotate(${lage.dreh})`}>
            <Schlinge />
          </g>
        </Flaeche>
      )}
    </>
  );
}

function Zaun({ t, vorn, ort }) {
  const rest = [...WEG.values()].filter((ab) => t < ab).length;
  return (
    <>
      {/* Die Querbalken fallen, sobald nichts mehr an ihnen hängt */}
      {!vorn && rest > 2 && (
        <>
          <Brett name="balken" x={0} y={ZAUN_Y - 292} lang={640} dicke={26} />
          <Brett name="balken" x={0} y={ZAUN_Y - 92} lang={640} dicke={26} dreh={0.4} />
        </>
      )}
      {LATTEN.map(({ i, x, form, mass }) => {
        const ab = WEG.get(i);
        const zug = vorn ? 0 : stufe(t, ab - 0.16, ab);
        if (!vorn && t >= ab) return null;
        if (!vorn && i === ERSTE) return <ErsteLatte key={i} t={t} ort={ort} />;
        return (
          <Holz
            key={i}
            name={form}
            mass={mass}
            x={x + 3.5 * zug}
            y={ZAUN_Y - HALB * mass - 16 * zug}
            dreh={(random(`schief${i}`) - 0.5) * 3 + 2 * zug}
          />
        );
      })}
      {vorn && (
        <Flaeche>
          <g transform="translate(0 -262) rotate(-3)">
            <Schild />
          </g>
        </Flaeche>
      )}
    </>
  );
}

/** Fliegende Latten: Die erste hängt am Seil, die übrigen reißt die Mannschaft hinter dem Zaun hoch und weg. */
function Flug({ t, ort }) {
  return (
    <>
      {LATTEN.map(({ i, x, form, mass }) => {
        const alter = t - WEG.get(i);
        if (alter < 0) return null;
        if (i === ERSTE) return alter > 1.2 ? null : <ErsteLatte key={i} t={t} ort={ort} />;
        if (alter > FLUG) return null;
        const seite = x < 0 ? -1 : 1;
        const hoch = stufe(alter, 0, 0.16);
        const fort = Math.max(0, alter - 0.12) / (FLUG - 0.12);
        return (
          <Holz
            key={i}
            name={form}
            mass={mass}
            x={x + seite * 1150 * fort ** 1.6}
            y={ZAUN_Y - HALB * mass - 330 * hoch - 60 * fort}
            dreh={seite * (84 * hoch + 60 * fort)}
          />
        );
      })}
      <Flaeche>
        {[...WEG].map(([i, ab]) => (
          <Plopp key={i} x={LATTEN[i].x} y={ZAUN_Y - 190} alter={t - ab} />
        ))}
      </Flaeche>
    </>
  );
}

// Wer hinter dem Zaun steht und welche Latten er oder sie herausreißt
// Zwei Reihen, die Großen hinten: Von hinten nach vorn gezeichnet, y ist der Abstand zum Zaun
const MANNSCHAFT = [
  { name: 'gitarrist', x: -240, y: -44, latten: [0, 1] },
  { name: 'schlagzeuger', x: 215, y: -44, latten: [8, 9] },
  { name: 'tollenfigur', x: -125, y: -18, latten: [2, 3] },
  // Die Kleinste steht auf einem Strohballen, sonst sähe sie nicht über die Querbalken
  { name: 'pinkfigur', x: -12, y: -18, latten: [4, 5], ballen: 1.25 },
  { name: 'bassistin', x: 108, y: -8, latten: [7] },
];
function Mannschaft({ t }) {
  const da = t - SCHNITT.latten + 0.3;
  if (da < 0) return null;
  return MANNSCHAFT.map(({ name, x, y, latten, ballen }, n) => {
    const griff = Math.max(
      ...latten.map((i) => {
        const alter = t - WEG.get(i);
        return stufe(alter, -0.2, -0.02) * (1 - stufe(alter, 0.22, 0.45));
      }),
    );
    const jubel = poseFuerFrontal(name, 'jubel');
    const auftritt = 330 * (1 - feder(da - n * 0.05));
    return (
      <Fragment key={name}>
        {ballen && <Element name="strohballen" x={x} y={ZAUN_Y + y + 2 + auftritt} mass={ballen} />}
        <Figur
          name={name}
          ansicht="vorn"
          x={x}
          y={ZAUN_Y + y - 92 * (ballen ?? 0) + auftritt - 14 * Math.abs(Math.sin(t * 6.283 + n))}
          hoehe={hoeheVon(name, BASIS)}
          pose={{
            ...jubel,
            oberarm_links: mische(20, 150, griff),
            oberarm_rechts: mische(20, 150, griff),
            unterarm_links: mische(70, 14, griff),
            unterarm_rechts: mische(70, 14, griff),
            hand_form: 'faust',
            instrument: 'ohne',
            kopf: 5 * Math.sin(t * 6.283 + n * 2),
          }}
        />
      </Fragment>
    );
  });
}

const ELFE = { hoehe: hoeheVon('elfe', BASIS) };
const RADWEG = ((160 * Math.PI) / 2) * (ELFE.hoehe / EINHEITEN);
// Sie zieht schon, während sie noch fragt
const ELFE_LOS = PLOPP - 0.4;
/** Weg der Rollstuhlfahrerin: von rechts heran, Halt für den Satz, dann mit Schwung hinaus. */
function elfeOrt(t, { halt, zug }) {
  if (t < ELFE_LOS)
    return mische(
      620,
      halt,
      1 - (1 - klemme((t - SCHNITT.kabel) / (SATZ.noch.von - SCHNITT.kabel))) ** 2,
    );
  const u = t - ELFE_LOS;
  // Das Kabel spannt sich, sie bleibt fast hängen, dann gibt die Latte nach
  const straff = PLOPP - ELFE_LOS;
  if (u < straff) return halt + zug * (1 - (1 - u / straff) ** 2.2);
  return halt + zug + 330 * (u - straff) + 500 * (u - straff) ** 2;
}

/** Sie bleibt dem Zaun zugewandt, hält das Seil in der Faust und zieht rückwärts rollend. */
function ElfeMitSeil({ t, ort }) {
  if (t < SCHNITT.kabel || t > SCHNITT.latten + 0.2) return null;
  const x = elfeOrt(t, ort);
  const los = t >= PLOPP;
  const spannung = stufe(t, ELFE_LOS, PLOPP - 0.05);
  const rede = mund(SATZ.noch, t);
  const zeigt =
    stufe(t, SATZ.noch.von - 0.1, SATZ.noch.von + 0.2) * (1 - stufe(t, ELFE_LOS - 0.15, ELFE_LOS));
  const ruck = los ? Math.exp(-(t - PLOPP) * 5) : 0;
  return (
    <Figur
      name="elfe"
      x={x}
      y={8}
      hoehe={ELFE.hoehe}
      seil={{
        hand: 'hand_fern',
        nach: aufLatte(ersteLage(t, ort), KNOTEN),
        durchhang: los ? 16 * (1 - ruck) : mische(70, 0, spannung),
      }}
      pose={{
        ...rollen((620 - x) / RADWEG),
        kiefer: 11 * rede + 9 * spannung * (los ? ruck : 0.5),
        kopf: -4 - 5 * zeigt + 2 * rede + 6 * spannung,
        oberkoerper: spannung * (los ? 5 + 7 * ruck : 9),
        oberarm_fern: 50 + 14 * zeigt + 22 * spannung,
        unterarm_fern: 52 - 20 * zeigt - 40 * spannung,
        hand: 'faust',
        instrument: 'ohne',
      }}
    />
  );
}

/** Erst ertappt, dann gelangweilt; ohne Latten tobt er im Takt und staunt am Ende nur noch. */
function muffBild(t) {
  const laut = LAUTE.find(({ von, bis }) => t >= von && t < bis);
  if (laut) return `laut_${laut.laut}`;
  if (t < 3.6) return 'ertappt_vorn';
  if (t < SATZ.noch.von) return 'gelangweilt_vorn';
  if (t < PLOPP - 0.2) return 'gelangweilt_halb_rechts';
  if (t < SCHNITT.latten) return 'ertappt_halb_rechts';
  if (t > 9.6) return 'ertappt_vorn';
  return ['meckert_vorn', 'meckert_halb_rechts', 'beleidigt_vorn', 'meckert_vorn'][
    Math.floor((t - SCHNITT.latten) * 6) % 4
  ];
}

export function Wiese() {
  const t = useSekunde();
  const format = useFormat();
  const ort = ORT[format];
  const davor = t < SCHNITT.licht;
  const seit = t - SCHNITT.licht;
  const blick = blickVon(ort);
  const schnitt = (sek, ...rest) => blick(sek - 0.001, ...rest);
  const { licht: l, kabel: k, latten, tragen } = SCHNITT;
  const fahrt = {
    hoch: [
      blick(0, 0, -420, 1320),
      schnitt(l, 0, -330, 1080),
      blick(l, 0, -350, 1190),
      schnitt(k, 0, -335, 1070),
      blick(k, 200, -270, 1240),
      schnitt(PLOPP, 225, -270, 1220),
      blick(PLOPP + 0.3, 80, -220, 860),
      schnitt(latten, 60, -215, 830),
      blick(latten, 0, -330, 1130),
      blick(9.4, 0, -330, 1100),
      blick(tragen, 0, -170, 640),
    ],
    quer: [
      blick(0, 0, -330, 830),
      schnitt(l, 0, -250, 640),
      blick(l, 0, -290, 750),
      schnitt(k, 0, -285, 710),
      blick(k, 120, -230, 560),
      schnitt(PLOPP, 140, -225, 540),
      blick(PLOPP + 0.3, 40, -170, 440),
      schnitt(latten, 30, -165, 430),
      blick(latten, 0, -310, 760),
      blick(9.4, 0, -300, 740),
      blick(tragen, 0, -130, 400),
    ],
  };
  const zuletzt = Math.max(-9, ...[...WEG.values()].filter((ab) => t >= ab));
  const kollaps = stufe(seit, 0.05, 0.5);
  const licht = seit < 0.05 ? 0 : seit < 0.12 ? 0.8 : seit < 0.2 ? 0.25 : 1;
  const schreck = Math.exp(-Math.max(0, seit - 0.35) * 7) * Math.sin(Math.max(0, seit - 0.35) * 24);
  const zucken = t > latten ? 0.07 * Math.exp(-(t - zuletzt) * 8) : 0;
  const wut = t > latten && t < 9.6 ? 1 : 0;
  // Zum Staunen wird er lang und schmal
  const staunen = 0.14 * feder(t - 9.6);
  return (
    <Kamera hoch={fahrt.hoch} quer={fahrt.quer} breite={ort.breite} hoehe={ort.hoehe}>
      <Wiesenteil name="himmel" />
      {(davor || kollaps < 1) && (
        <Wiesenteil
          name="muff-gross"
          style={{
            transformOrigin: `${ort.x}px ${ort.y}px`,
            transform: davor
              ? `scale(${1 + 0.012 * Math.sin(t * 2.4)}, ${1 + 0.02 * Math.sin(t * 2.4)})`
              : `scale(${mische(1, 0.16, kollaps)})`,
            opacity: 1 - stufe(kollaps, 0.7, 1),
          }}
        />
      )}
      <Wiesenteil name="wald" />
      <Wiesenteil name="wiese" />
      {!davor && <Wiesenteil name="scheinwerfer" style={{ opacity: licht }} />}
      <Ort x={ort.x} y={ort.y} mass={ort.mass}>
        <div style={{ filter: davor ? 'brightness(.62)' : undefined }}>
          <Fundstuecke />
        </div>
        {!davor && t < k && (
          <div
            style={{
              position: 'absolute',
              left: -400,
              top: -900,
              width: 800,
              height: 900 + ZAUN_Y,
              overflow: 'hidden',
            }}
          >
            <Figur
              name="saengerin"
              ansicht="vorn"
              x={250}
              y={900 + ZAUN_Y - 68 + 260 * (1 - stufe(seit, 0.15, 0.42))}
              hoehe={hoeheVon('saengerin', BASIS)}
              pose={{
                kopf: 7 * stufe(t, SATZ.biese.von + 0.5, SATZ.biese.von + 0.8),
                mimik: mundbild(SATZ.biese, t),
              }}
            />
          </div>
        )}
        {/* Beim Hochkommen verdeckt der Boden die Beine */}
        {t > latten - 0.3 && (
          <div
            style={{
              position: 'absolute',
              left: -900,
              top: -1000,
              width: 1800,
              height: 1000 + (t < latten + 0.5 ? ZAUN_Y : 200),
              overflow: 'hidden',
            }}
          >
            <Ort x={900} y={1000}>
              <Mannschaft t={t} />
            </Ort>
          </div>
        )}
        <div style={{ filter: davor ? 'brightness(.62)' : undefined }}>
          <Zaun t={t} vorn={davor} ort={ort} />
        </div>
        {!davor && (
          <>
            <Flaeche>
              <ellipse cx={0} cy={-4} rx={125} ry={13} fill="#1d2418" />
            </Flaeche>
            <Muff
              bild={muffBild(t)}
              x={wut * 9 * Math.sin(t * 37)}
              y={-wut * 34 * Math.abs(Math.sin((t - latten) * Math.PI * 4))}
              dreh={wut * 5 * Math.sin(t * 25)}
              mass={0.56}
              quetsch={1 + 0.012 * Math.sin(t * 3) + 0.16 * schreck - zucken + staunen}
            />
            {t >= k && <Flug t={t} ort={ort} />}
            <ElfeMitSeil t={t} ort={ort} />
          </>
        )}
      </Ort>
      {!davor && <Wiesenteil name="scheinwerfer" style={{ opacity: 0.35 * licht }} />}
    </Kamera>
  );
}
