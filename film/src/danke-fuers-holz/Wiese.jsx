import { Fragment } from 'react';
import { random } from 'remotion';
import { hoeheVon } from '../../../shared/brand/figuren/rigs/groessen.js';
import { rollen } from '../../../shared/brand/figuren/rigs/steuerung.js';
import { poseFuerFrontal } from '../../../shared/brand/figuren/rigs/steuerung-frontal.js';
import { Element } from '../Element.jsx';
import { EINHEITEN, Figur } from '../Figur.jsx';
import { Balken, Latte } from '../Holz.jsx';
import { Kamera } from '../Kamera.jsx';
import { Muff } from '../Muff.jsx';
import { useFormat, useSekunde } from '../format.js';
import { FARBE } from '../schrift.js';
import {
  Flaeche,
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
import { PLOPP, SATZ, SCHNITT } from './zeiten.js';

/* Der Zaun auf der Nachtwiese, bis die letzte Latte weg ist */

const BASIS = 580;
const ZAUN_Y = -34;
const LATTEN = Array.from({ length: 10 }, (_, i) => ({
  i,
  x: -279 + 62 * i,
  hoehe: 372 + 26 * random(`latte${i}`),
}));
const ERSTE = 8;
// Reihenfolge und Takt: erst jeden Schlag, dann doppelt und zum Schluss viermal so schnell
const TAKT = [0, 0.5, 1, 1.25, 1.5, 1.75, 2, 2.125, 2.25];
const WEG = new Map([
  [ERSTE, PLOPP],
  ...[5, 2, 7, 0, 4, 9, 1, 6, 3].map((i, n) => [i, SCHNITT.latten + TAKT[n]]),
]);
const FLUG = 0.6;

/** Kabel als durchhängende Linie, straff bei durchhang 0. */
const Kabel = ({ von, nach, durchhang = 0 }) => {
  const d = `M${von.join(' ')}Q${(von[0] + nach[0]) / 2} ${(von[1] + nach[1]) / 2 + durchhang} ${nach.join(' ')}`;
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke="#0b0b0d" strokeWidth={9} />
      <path d={d} stroke={FARBE.gold} strokeWidth={4.5} />
      <circle cx={nach[0]} cy={nach[1]} r={8} fill="#c9c9c4" stroke="#0b0b0d" strokeWidth={3.5} />
    </g>
  );
};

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

function Zaun({ t, vorn }) {
  const rest = [...WEG.values()].filter((ab) => t < ab).length;
  return (
    <Flaeche>
      {!vorn && rest > 0 && (
        // Die Querbalken fallen, sobald nichts mehr an ihnen hängt
        <g opacity={rest > 2 ? 1 : 0}>
          <Balken saat="oben" x1={-318} x2={318} y={ZAUN_Y - 292} />
          <Balken saat="unten" x1={-318} x2={318} y={ZAUN_Y - 92} />
        </g>
      )}
      {LATTEN.map(({ i, x, hoehe }) => {
        const ab = WEG.get(i);
        const zug = vorn ? 0 : stufe(t, ab - 0.16, ab);
        if (!vorn && t >= ab) return null;
        const nach = i === ERSTE ? 1 : 0.5;
        return (
          <Latte
            key={i}
            saat={`latte${i}`}
            x={x + 7 * zug * nach}
            y={ZAUN_Y - 16 * zug}
            hoehe={hoehe}
            dreh={(random(`schief${i}`) - 0.5) * 3 + 4 * zug * nach}
          />
        );
      })}
      {vorn && (
        <g transform="translate(0 -262) rotate(-3)">
          <Schild />
        </g>
      )}
    </Flaeche>
  );
}

/** Mitte und Drehung der ersten Latte, nachdem sie herausgesprungen ist: Sie hängt am Kabel. */
function ersteLage(t, halt) {
  const alter = Math.max(0, t - PLOPP);
  const u = stufe(alter, 0, 0.45);
  return {
    x: mische(LATTEN[ERSTE].x, elfeOrt(t, halt) - 300, u),
    y: mische(ZAUN_Y - 190, -52, u) - 130 * Math.sin(Math.PI * klemme(alter / 0.5)),
    dreh: 6 + 80 * u + 4 * Math.sin(alter * 24) * Math.exp(-alter * 2),
  };
}

/** Fliegende Latten: Die erste folgt dem Kabel, die übrigen reißt die Mannschaft hinter dem Zaun hoch und weg. */
function Flug({ t, halt }) {
  return (
    <Flaeche>
      {LATTEN.map(({ i, x, hoehe }) => {
        const alter = t - WEG.get(i);
        if (alter < 0) return null;
        if (i === ERSTE) {
          if (alter > 1.2) return null;
          const lage = ersteLage(t, halt);
          return (
            <Latte
              key={i}
              saat={`latte${i}`}
              x={lage.x}
              y={lage.y + hoehe / 2}
              hoehe={hoehe}
              dreh={lage.dreh}
            />
          );
        }
        if (alter > FLUG) return null;
        const seite = x < 0 ? -1 : 1;
        const hoch = stufe(alter, 0, 0.16);
        const fort = Math.max(0, alter - 0.12) / (FLUG - 0.12);
        return (
          <Latte
            key={i}
            saat={`latte${i}`}
            x={x + seite * 1150 * fort ** 1.6}
            y={ZAUN_Y - 330 * hoch - 60 * fort}
            hoehe={hoehe}
            dreh={seite * (84 * hoch + 60 * fort)}
          />
        );
      })}
      {[...WEG].map(([i, ab]) => (
        <Plopp key={i} x={LATTEN[i].x} y={ZAUN_Y - 190} alter={t - ab} />
      ))}
    </Flaeche>
  );
}

// Wer hinter dem Zaun steht und welche Latten er oder sie herausreißt
const MANNSCHAFT = [
  { name: 'gitarrist', x: -240, latten: [0, 1] },
  { name: 'tollenfigur', x: -125, latten: [2, 3] },
  // Die Kleinste steht auf einem Strohballen, sonst sähe sie nicht über die Querbalken
  { name: 'pinkfigur', x: 38, latten: [4, 5], ballen: 1.25 },
  { name: 'schlagzeuger', x: 150, latten: [6, 7] },
  { name: 'bassistin', x: 285, latten: [9] },
];
function Mannschaft({ t }) {
  const da = t - SCHNITT.latten + 0.3;
  if (da < 0) return null;
  return MANNSCHAFT.map(({ name, x, latten, ballen }, n) => {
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
        {ballen && <Element name="strohballen" x={x} y={ZAUN_Y - 20 + auftritt} mass={ballen} />}
        <Figur
          name={name}
          ansicht="vorn"
          x={x}
          y={ZAUN_Y - 22 - 92 * (ballen ?? 0) + auftritt - 14 * Math.abs(Math.sin(t * 6.283 + n))}
          hoehe={hoeheVon(name, BASIS)}
          pose={{
            ...jubel,
            oberarm_links: mische(20, 150, griff),
            oberarm_rechts: mische(20, 150, griff),
            unterarm_links: mische(70, 14, griff),
            unterarm_rechts: mische(70, 14, griff),
            hand_form: 'faust',
            kopf: 5 * Math.sin(t * 6.283 + n * 2),
          }}
        />
      </Fragment>
    );
  });
}

const ELFE = { hoehe: hoeheVon('elfe', BASIS) };
const RADWEG = ((160 * Math.PI) / 2) * (ELFE.hoehe / EINHEITEN);
const ELFE_LOS = SATZ.noch.bis + 0.15;
/** Weg der Rollstuhlfahrerin: von rechts heran, Halt für den Satz, dann mit Schwung hinaus. */
function elfeOrt(t, halt) {
  if (t < ELFE_LOS)
    return mische(
      620,
      halt,
      1 - (1 - klemme((t - SCHNITT.kabel) / (SATZ.noch.von - SCHNITT.kabel))) ** 2,
    );
  const u = t - ELFE_LOS;
  // Das Kabel spannt sich, sie bleibt fast hängen, dann gibt die Latte nach
  const straff = PLOPP - ELFE_LOS;
  if (u < straff) return halt + 75 * (1 - (1 - u / straff) ** 2.2);
  return halt + 75 + 330 * (u - straff) + 500 * (u - straff) ** 2;
}

function ElfeMitKabel({ t, halt }) {
  if (t < SCHNITT.kabel || t > SCHNITT.latten + 0.2) return null;
  const x = elfeOrt(t, halt);
  const gedreht = t >= ELFE_LOS - 0.05;
  const [erste] = LATTEN.filter(({ i }) => i === ERSTE);
  const griff = [x + (gedreht ? -44 : 44), -216];
  const fest = t < PLOPP;
  const haken = fest
    ? [erste.x + 6, ZAUN_Y - 215]
    : [ersteLage(t, halt).x + 60 * stufe(t, PLOPP, PLOPP + 0.4), ersteLage(t, halt).y];
  const eingehakt = gedreht;
  const spannung = stufe(t, ELFE_LOS, ELFE_LOS + 0.35);
  const rede = mund(SATZ.noch, t);
  const zeigt =
    stufe(t, SATZ.noch.von - 0.1, SATZ.noch.von + 0.2) * (1 - stufe(t, SATZ.noch.bis, ELFE_LOS));
  return (
    <>
      <Figur
        name="elfe"
        nach={gedreht ? 'rechts' : 'links'}
        x={x}
        y={8}
        hoehe={ELFE.hoehe}
        pose={{
          ...rollen(Math.abs(x - halt) / RADWEG),
          kiefer: 11 * rede,
          kopf: -4 - 5 * zeigt + 2 * rede,
          oberkoerper: gedreht ? -8 * spannung * (fest ? 1 : 0.4) : 0,
          oberarm_fern: 46 + 26 * zeigt,
          unterarm_fern: 74 - 44 * zeigt,
        }}
      />
      {eingehakt && (
        <Flaeche>
          <Kabel von={griff} nach={haken} durchhang={fest ? mische(90, 0, spannung) : 24} />
        </Flaeche>
      )}
    </>
  );
}

/** Erst ertappt, dann gelangweilt; ohne Latten tobt er im Takt und staunt am Ende nur noch. */
function muffBild(t) {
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
      blick(k, 120, -260, 1020),
      schnitt(PLOPP, 150, -260, 1020),
      blick(PLOPP + 0.3, 20, -200, 720),
      schnitt(latten, 0, -200, 700),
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
                kopf: 7 * stufe(t, SATZ.joode.von + 0.5, SATZ.joode.von + 0.8),
                mimik: mundbild(SATZ.joode, t),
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
          <Zaun t={t} vorn={davor} />
        </div>
        {!davor && (
          <>
            <Flaeche>
              <ellipse cx={0} cy={-4} rx={125} ry={13} fill="#0b0b0d" fillOpacity={0.6} />
            </Flaeche>
            <Muff
              bild={muffBild(t)}
              x={wut * 9 * Math.sin(t * 37)}
              y={-wut * 34 * Math.abs(Math.sin((t - latten) * Math.PI * 4))}
              dreh={wut * 5 * Math.sin(t * 25)}
              mass={0.56}
              quetsch={1 + 0.012 * Math.sin(t * 3) + 0.16 * schreck - zucken + staunen}
            />
            {t >= k && <Flug t={t} halt={ort.halt} />}
            <ElfeMitKabel t={t} halt={ort.halt} />
          </>
        )}
      </Ort>
      {!davor && <Wiesenteil name="scheinwerfer" style={{ opacity: 0.35 * licht }} />}
    </Kamera>
  );
}
