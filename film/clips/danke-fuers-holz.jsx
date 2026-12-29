import { AbsoluteFill, Img, random, staticFile } from 'remotion';
import { rollen } from '../../shared/brand/figuren/rigs/steuerung.js';
import { poseFuerFrontal } from '../../shared/brand/figuren/rigs/steuerung-frontal.js';
import { Element } from '../src/Element.jsx';
import { Figur, EINHEITEN } from '../src/Figur.jsx';
import { Balken, Latte, Rampe } from '../src/Holz.jsx';
import { Kamera } from '../src/Kamera.jsx';
import { Muff, Zerstieben, undIch } from '../src/Muff.jsx';
import { Schicht } from '../src/Schicht.jsx';
import { Untertitel } from '../src/Untertitel.jsx';
import { useFormat, useSekunde } from '../src/format.js';
import { FARBE } from '../src/schrift.js';

export const dauer = 20;

// Beginn, Ende und Silben jedes Satzes, gemessen an der Aufnahme. Ändert sie sich, nur hier anpassen: Mund,
// Untertitel, das Herausziehen der ersten Latte und der Schlag auf die Bassdrum richten sich danach.
const SATZ = {
  // formen: Mundbild ab der genannten Sekunde, eines je Laut
  du: {
    von: 3.8,
    bis: 5.66,
    formen: [
      [3.8, 'sprechen_a'],
      [4.2, 'sprechen_e'],
      [4.41, 'neutral'],
      [4.75, 'sprechen_o'],
      [4.97, 'sprechen_e'],
      [5.17, 'neutral'],
      [5.24, 'sprechen_a'],
      [5.5, 'sprechen_e'],
    ],
    text: 'Ach, du bist das.',
  },
  noch: { von: 6.5, bis: 7.48, silben: 5, text: 'Brauchst du die noch?' },
  ich: { von: 8.4, bis: 9.71, silben: 2, text: 'Und ich?' },
  jeff: { von: 15.9, bis: 16.87, silben: 2, text: 'Jeff dich.' },
  ihr: { von: 17.5, bis: 18.01, silben: 2, text: 'Un ihr?' },
  rein: { von: 18.4, bis: 19.07, silben: 2, text: 'Kommt rein!' },
};
const SCHNITT = { licht: 3, kabel: 6, latten: 10, rampe: 14, finale: 17.2 };
const PLOPP = SATZ.ich.von - 0.15;
const SCHLAG = SATZ.jeff.von - 0.5;
const TERMIN_AB = 18.8;
const zeilen = Object.values(SATZ).map((s) => ({ ...s, bis: s.bis + 0.2 }));

const klemme = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const weich = (u) => u * u * (3 - 2 * u);
const stufe = (t, a, b) => weich(klemme((t - a) / (b - a)));
const mische = (a, b, u) => a + (b - a) * u;
/** Schnappt über das Ziel hinaus und federt zurück. */
const feder = (alter) => (alter < 0 ? 0 : 1 - Math.exp(-alter * 9) * Math.cos(alter * 22));

const spricht = (satz, t) => t >= satz.von && t < satz.bis;
/** Mundöffnung 0 bis 1: je Silbe einmal auf und zu, in einer Sprechpause geschlossen. */
const mund = (satz, t) => {
  if (!spricht(satz, t) || (satz.pause && t > satz.pause[0] && t < satz.pause[1])) return 0;
  const u = (t - satz.von) / (satz.bis - satz.von);
  return Math.abs(Math.sin(u * satz.silben * Math.PI)) ** 0.7;
};

/** Kleine Mundbilder für ruhiges Sprechen; danach bleibt ein Schmunzeln. */
const mundbild = (satz, t) => {
  if (t >= satz.bis) return 'schmunzeln';
  return satz.formen.findLast(([ab]) => t >= ab)?.[1] ?? 'neutral';
};

const Flaeche = ({ children, style }) => (
  <svg
    width={1}
    height={1}
    style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', ...style }}
  >
    {children}
  </svg>
);

/* ---------- Nachtwiese: Einstellung 1 bis 4 ---------- */

// Nullpunkt der Figuren ist der Platz des Muffs. Je Format liegt er woanders im Hintergrund.
const ORT = {
  hoch: { breite: 1080, hoehe: 1920, x: 540, y: 1560, mass: 1.45, buehne: 0, halt: 258 },
  quer: { breite: 1920, hoehe: 1080, x: 960, y: 960, mass: 1.3, buehne: 210, halt: 330 },
};
const ZAUN_Y = -34;
const LATTEN = Array.from({ length: 10 }, (_, i) => ({
  i,
  x: -279 + 62 * i,
  hoehe: 372 + 26 * random(`latte${i}`),
}));
const ERSTE = 8;
// Reihenfolge und Takt: erst jeden Schlag, zum Schluss doppelt so schnell
const WEG = new Map([
  [ERSTE, PLOPP],
  ...[5, 2, 7, 0, 4, 9, 1, 6, 3].map((i, n) => [
    i,
    SCHNITT.latten + (n < 5 ? n * 0.5 : 2.5 + (n - 5) * 0.25),
  ]),
]);
const FLUG = 0.55;
const BANK = { x: -205, y: -70 };
const RAMPE = { x1: 60, y1: -60, x2: 330, y2: -150 };

const Wiesenteil = ({ name, style }) => {
  const format = useFormat();
  return (
    <Img
      src={staticFile(`umgebungen/nachtwiese/${name}_${format}.svg`)}
      style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', ...style }}
    />
  );
};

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

const Schild = () => (
  <g transform="translate(0 -262) rotate(-3)">
    <path
      d="M-132 -46L-60 -51L134 -44L130 6L136 44L20 49L-134 45L-129 4Z"
      fill="#cfc8b0"
      stroke="#131211"
      strokeWidth={6}
      strokeLinejoin="round"
    />
    <path d="M-120 36L40 41L126 37L124 28L-20 33L-122 28Z" fill="#a69d82" />
    <text
      y={25}
      textAnchor="middle"
      fontFamily="Alata"
      fontSize={72}
      letterSpacing={3}
      fill="#131211"
    >
      MEINS
    </text>
    {[-116, 116].map((x) => (
      <circle key={x} cx={x} cy={-30} r={5} fill="#131211" />
    ))}
  </g>
);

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
      {vorn && <Schild />}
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

/** Fliegende Latten: Die erste folgt dem Kabel aus dem Bild, die übrigen werden zu Bank und Rampe. */
function Flug({ t, halt }) {
  return (
    <Flaeche>
      {LATTEN.map(({ i, x, hoehe }) => {
        const ab = WEG.get(i);
        const alter = t - ab;
        if (alter < 0) return null;
        if (i === ERSTE) {
          if (alter > 1.2) return null;
          return (
            <Latte
              key={i}
              saat={`latte${i}`}
              x={ersteLage(t, halt).x}
              y={ersteLage(t, halt).y + hoehe / 2}
              hoehe={hoehe}
              dreh={ersteLage(t, halt).dreh}
            />
          );
        }
        if (alter > FLUG) return null;
        const u = alter / FLUG;
        const ziel = i % 2 ? [195, -100] : [BANK.x, BANK.y - 60];
        return (
          <Latte
            key={i}
            saat={`latte${i}`}
            x={mische(x, ziel[0], u)}
            y={mische(ZAUN_Y, ziel[1] + hoehe / 2, u) - 520 * u * (1 - u) * 1.6}
            hoehe={hoehe}
            dreh={(i % 2 ? 1 : -1) * 450 * u}
            mass={mische(1, 0.42, u ** 1.5)}
          />
        );
      })}
      {[...WEG].map(([i, ab]) => (
        <Plopp key={i} x={LATTEN[i].x} y={ZAUN_Y - 190} alter={t - ab} />
      ))}
    </Flaeche>
  );
}
const gelandet = (rest, t) =>
  [...WEG].filter(([i, ab]) => i !== ERSTE && i % 2 === rest && t >= ab + FLUG).length;
const letzte = (rest, t) =>
  Math.max(
    -9,
    ...[...WEG]
      .filter(([i, ab]) => i !== ERSTE && i % 2 === rest && t >= ab + FLUG)
      .map(([, ab]) => ab + FLUG),
  );

function Gebautes({ t }) {
  const gerade = LATTEN.filter(({ i }) => i !== ERSTE && i % 2 === 0).length;
  const bank = gelandet(0, t) / gerade;
  const ruck = 1 + 0.1 * Math.exp(-(t - letzte(0, t)) * 9) * Math.cos((t - letzte(0, t)) * 26);
  return (
    <>
      <Flaeche>
        <Rampe {...RAMPE} anteil={gelandet(1, t) / 5} />
      </Flaeche>
      {bank > 0 && (
        <div
          style={{
            position: 'absolute',
            left: BANK.x,
            top: BANK.y,
            transform: `scale(${2 - ruck}, ${ruck})`,
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: -160,
              top: -175,
              width: 320 * bank,
              height: 190,
              overflow: 'hidden',
            }}
          >
            <Element name="biergarnitur" x={160} y={175} />
          </div>
        </div>
      )}
    </>
  );
}

const ELFE = { hoehe: 480 };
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
  if (t < SCHNITT.kabel || t > SCHNITT.latten) return null;
  const x = elfeOrt(t, halt);
  const gedreht = t >= ELFE_LOS - 0.05;
  const [erste] = LATTEN.filter(({ i }) => i === ERSTE);
  const griff = [x + (gedreht ? -38 : 38), -187];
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

/** Kabel von der Bühne: hakt vor jedem Schlag an der nächsten Latte ein und reißt sie heraus. */
function Bandkabel({ t }) {
  if (t < SCHNITT.latten - 0.01) return null;
  const naechste = [...WEG].find(([i, ab]) => i !== ERSTE && t < ab + 0.12);
  if (!naechste) return null;
  const [i, ab] = naechste;
  const { x } = LATTEN[i];
  const weg = stufe(t, ab, ab + 0.12);
  return (
    <Flaeche>
      <Kabel
        von={[640, -900]}
        nach={[x + 140 * weg, ZAUN_Y - 240 - 260 * weg]}
        durchhang={t < ab - 0.1 ? 60 : 0}
      />
    </Flaeche>
  );
}

function muffBild(t) {
  if (t < 4.1) return 'ertappt_vorn';
  if (t < SATZ.noch.von) return 'gelangweilt_vorn';
  if (t < PLOPP - 0.25) return 'gelangweilt_halb_rechts';
  if (t < SATZ.ich.von) return 'ratlos_halb_rechts';
  if (t < SATZ.ich.bis) return undIch((t - SATZ.ich.von) / (SATZ.ich.bis - SATZ.ich.von));
  if (t < SCHNITT.latten) return 'gelangweilt_vorn';
  if (t > 13.4) return 'beleidigt_vorn';
  const zuletzt = [...WEG].filter(([i, ab]) => i !== ERSTE && t >= ab - 0.1).at(-1);
  return !zuletzt || LATTEN[zuletzt[0]].x > 0 ? 'beleidigt_halb_rechts' : 'beleidigt_halb_links';
}

function Wiese() {
  const t = useSekunde();
  const format = useFormat();
  const ort = ORT[format];
  const davor = t < SCHNITT.licht;
  const seit = t - SCHNITT.licht;
  // Einstellungen in Einheiten der Figuren: x/y Bildmitte, hoehe der Ausschnitt
  const blick = (sek, x, y, hoehe) => ({
    sek,
    x: ort.x + x * ort.mass,
    y: ort.y + y * ort.mass,
    hoehe: hoehe * ort.mass,
  });
  const schnitt = (sek, ...rest) => blick(sek - 0.001, ...rest);
  const fahrt = {
    hoch: [
      blick(0, 0, -420, 1320),
      schnitt(3, 0, -330, 1080),
      blick(3, 0, -350, 1190),
      schnitt(6, 0, -335, 1070),
      blick(6, 95, -260, 1000),
      schnitt(PLOPP, 105, -260, 960),
      blick(PLOPP + 0.35, 20, -200, 720),
      schnitt(10, 0, -190, 680),
      blick(10, 0, -330, 1130),
      blick(14, 0, -360, 1220),
    ],
    quer: [
      blick(0, 0, -330, 830),
      schnitt(3, 0, -250, 640),
      blick(3, 40, -260, 660),
      schnitt(6, 20, -255, 620),
      blick(6, 120, -230, 560),
      schnitt(PLOPP, 140, -225, 540),
      blick(PLOPP + 0.35, 40, -170, 440),
      schnitt(10, 30, -160, 410),
      blick(10, 30, -290, 720),
      blick(14, 60, -320, 800),
    ],
  };
  const gezogen = [...WEG.values()].filter((ab) => t >= ab).length;
  const zuletzt = Math.max(-9, ...[...WEG.values()].filter((ab) => t >= ab));
  // Mit jeder Latte kommt mehr Licht von der Bühne durch
  const helle = 0.2 + 0.075 * gezogen + 0.16 * Math.exp(-(t - zuletzt) * 5);
  const kollaps = stufe(seit, 0.05, 0.5);
  const licht = seit < 0.05 ? 0 : seit < 0.12 ? 0.8 : seit < 0.2 ? 0.25 : 1;
  const schreck = Math.exp(-Math.max(0, seit - 0.35) * 7) * Math.sin(Math.max(0, seit - 0.35) * 24);
  const zucken = t > SCHNITT.latten ? 0.07 * Math.exp(-(t - zuletzt) * 8) : 0;
  const dunkel = davor ? 'brightness(.62)' : undefined;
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
      <div
        style={{
          position: 'absolute',
          left: ort.x,
          top: ort.y,
          transformOrigin: '0 0',
          transform: `scale(${ort.mass})`,
        }}
      >
        {!davor && (
          <div
            style={{
              position: 'absolute',
              transformOrigin: '0 0',
              transform: `translate(${ort.buehne}px, -150px) scale(.75) translate(-960px, -908px)`,
              filter: `brightness(${helle.toFixed(3)})`,
            }}
          >
            <Schicht datei="buehne_nacht/3-buehne-hinten" />
            {gezogen > 1 && <Schicht datei="buehne_nacht/4-licht" />}
            <Schicht datei="buehne_nacht/5-buehne-vorn" ohne={['feld', 'absperrung']} />
          </div>
        )}
        {!davor && t < SCHNITT.kabel && (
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
              y={900 + ZAUN_Y - 14 + 260 * (1 - feder(seit - 0.35))}
              hoehe={620}
              pose={{
                kopf: 7 * stufe(t, SATZ.du.von - 0.3, SATZ.du.von + 0.1),
                mimik: mundbild(SATZ.du, t),
              }}
            />
          </div>
        )}
        {!davor && t >= SCHNITT.latten && <Gebautes t={t} />}
        <div style={{ filter: dunkel }}>
          <Zaun t={t} vorn={davor} />
        </div>
        {!davor && (
          <>
            <Flaeche>
              <ellipse cx={0} cy={-4} rx={125} ry={13} fill="#0b0b0d" fillOpacity={0.6} />
            </Flaeche>
            <Muff
              bild={muffBild(t)}
              mass={0.56}
              quetsch={1 + 0.012 * Math.sin(t * 3) + 0.16 * schreck - zucken}
            />
            {t >= SCHNITT.kabel && <Flug t={t} halt={ort.halt} />}
            <ElfeMitKabel t={t} halt={ort.halt} />
            <Bandkabel t={t} />
          </>
        )}
      </div>
      {!davor && <Wiesenteil name="scheinwerfer" style={{ opacity: 0.35 * licht }} />}
    </Kamera>
  );
}

/* ---------- Bühne: Einstellung 5 und 6 ---------- */

const AUF = { x1: 560, y1: 938, x2: 775, y2: 838 };
const MUFF_ORT = { x: 985, y: 940 };
const PLATZ = 838;

/** Lage der Rollstuhlfahrerin auf Boden, Rampe und Bühne: x, y und Neigung. */
function aufDieBuehne(t) {
  const u = 1 - (1 - klemme((t - SCHNITT.rampe) / (SCHLAG - 0.15 - SCHNITT.rampe))) ** 1.7;
  const x = mische(500, PLATZ, u);
  const a = klemme((x - AUF.x1) / (AUF.x2 - AUF.x1));
  const steil = stufe(x, AUF.x1 - 10, AUF.x1 + 45) - stufe(x, AUF.x2 - 35, AUF.x2 + 20);
  const winkel = Math.atan2(AUF.y1 - AUF.y2, AUF.x2 - AUF.x1) * (180 / Math.PI);
  // Oben rollt sie hinter die Monitorbox
  return {
    x,
    y: mische(AUF.y1, AUF.y2, a) - 2 - 12 * stufe(x, AUF.x2, PLATZ),
    neigung: -winkel * steil,
  };
}

function Buehne() {
  const t = useSekunde();
  const finale = t >= SCHNITT.finale;
  const alter = t - SCHLAG;
  const stoss = alter > 0 ? 9 * Math.exp(-alter * 9) * Math.cos(alter * 60) : 0;
  const { x, y, neigung } = aufDieBuehne(t);
  const RAD = ((160 * Math.PI) / 2) * (230 / EINHEITEN);
  const rede = mund(SATZ.jeff, t);
  const wach = Math.max(mund(SATZ.ihr, t), mund(SATZ.rein, t));
  const helle = finale ? 1 : 0.55 + 0.4 * stufe(alter, 0, 0.12);
  const bandzeit = Math.max(0, alter);
  const fahrt = {
    hoch: [
      { sek: 14, x: 690, y: 800, hoehe: 640 },
      { sek: 15.1, x: 905, y: 800, hoehe: 650 },
      { sek: SCHNITT.finale - 0.001, x: 900, y: 790, hoehe: 610 },
      { sek: SCHNITT.finale, x: PLATZ, y: 730, hoehe: 430 },
      { sek: SATZ.ihr.bis, x: PLATZ, y: 730, hoehe: 415 },
      { sek: SATZ.ihr.bis + 0.9, x: 960, y: 540, hoehe: 1080 },
    ],
    quer: [
      { sek: 14, x: 760, y: 800, hoehe: 440 },
      { sek: 15.1, x: 880, y: 800, hoehe: 440 },
      { sek: SCHNITT.finale - 0.001, x: 880, y: 795, hoehe: 415 },
      { sek: SCHNITT.finale, x: PLATZ + 60, y: 745, hoehe: 300 },
      { sek: SATZ.ihr.bis, x: PLATZ + 60, y: 745, hoehe: 290 },
      { sek: SATZ.ihr.bis + 0.9, x: 960, y: 540, hoehe: 1080 },
    ],
  };
  const wackeln = (weg) => weg.map((p) => ({ ...p, y: p.y + (finale ? 0 : stoss) }));
  return (
    <Kamera hoch={wackeln(fahrt.hoch)} quer={wackeln(fahrt.quer)}>
      <div style={{ position: 'absolute', inset: 0, filter: `brightness(${helle.toFixed(3)})` }}>
        <Schicht datei="buehne_nacht/1-hintergrund" />
        <Schicht datei="buehne_nacht/2-ausbruch" />
        <Schicht datei="buehne_nacht/3-buehne-hinten" />
        {alter > 0 && <Schicht datei="buehne_nacht/4-licht" />}
        <Schicht datei="band" ohne={['saengerin']} sek={bandzeit} />
        <Schicht datei="buehne_nacht/5-buehne-vorn" ohne={['absperrung']} />
        {alter > 0 && <Schicht datei="buehne_nacht/6-lava-pegel-herzen" />}
      </div>
      <Flaeche>
        <Rampe {...AUF} dicke={8} />
        {alter > 0 && alter < 0.4 && (
          <circle
            cx={950}
            cy={742}
            r={30 + 620 * alter}
            fill="none"
            stroke="#f4e6b8"
            strokeWidth={16 * (1 - alter / 0.4)}
            opacity={0.8}
          />
        )}
      </Flaeche>
      {finale ? (
        <Figur
          licht="buehne_nacht"
          name="elfe"
          ansicht="vorn"
          x={PLATZ}
          y={AUF.y2 - 14}
          hoehe={230}
          pose={{
            kopf: 3 * Math.sin(t * 5),
            mimik: wach > 0.5 ? 'singen' : t > SATZ.rein.bis ? 'zwinkern' : 'grinsen',
          }}
        />
      ) : (
        <div
          style={{
            position: 'absolute',
            left: x,
            top: y,
            transformOrigin: '0 0',
            transform: `rotate(${neigung}deg)`,
          }}
        >
          <Figur
            licht="buehne_nacht"
            name="elfe"
            nach="rechts"
            x={0}
            y={0}
            hoehe={230}
            pose={{
              ...rollen((x - 500) / RAD),
              kiefer: 10 * rede,
              kopf: -9 * stufe(t, SCHLAG + 0.1, SCHLAG + 0.4) + 3 * rede,
              oberkoerper: neigung / 4,
            }}
          />
        </div>
      )}
      {!finale && alter < 0 && (
        <Muff
          bild={t > SCHLAG - 0.35 ? 'ertappt_vorn' : 'beleidigt_halb_links'}
          {...MUFF_ORT}
          mass={0.24}
          quetsch={1 + 0.012 * Math.sin(t * 3) + 0.12 * stufe(t, SCHLAG - 0.35, SCHLAG - 0.2)}
        />
      )}
      {!finale && <Zerstieben {...MUFF_ORT} mass={0.24} alter={alter} richtung={[640, -330]} />}
      {finale && (
        <>
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 260 * (1 - stufe(t, SATZ.ihr.bis, SATZ.ihr.bis + 0.6)),
            }}
          >
            {/* Der freie Platz steht im Licht */}
            <Flaeche>
              <path d="M930 640L1000 640L1150 1062L780 1062Z" fill={FARBE.gold} fillOpacity={0.1} />
              <ellipse cx={965} cy={1056} rx={215} ry={20} fill={FARBE.gold} fillOpacity={0.3} />
            </Flaeche>
            <Element name="biergarnitur" x={965} y={1060} />
            <Figur
              licht="buehne_nacht"
              name="grossauge"
              nach="rechts"
              x={755}
              y={1064}
              hoehe={260}
            />
            <Figur
              licht="buehne_nacht"
              name="saengerin"
              ansicht="vorn"
              x={1185}
              y={1066}
              hoehe={235}
              pose={{
                ...poseFuerFrontal('saengerin', 'breit'),
                // Mit dem ausgestreckten Arm zeigt sie auf die Bank
                oberarm_rechts: 14 + 62 * feder(t - SATZ.rein.von + 0.15),
                mimik: 'lachen',
              }}
            />
          </div>
        </>
      )}
    </Kamera>
  );
}

function Termin() {
  const t = useSekunde();
  const hoch = useFormat() === 'hoch';
  const u = feder(t - TERMIN_AB);
  if (t < TERMIN_AB) return null;
  return (
    <div
      style={{
        position: 'absolute',
        ...(hoch ? { left: 0, right: 0, top: 775 } : { left: 70, top: 90 }),
        display: 'flex',
        flexDirection: 'column',
        alignItems: hoch ? 'center' : 'flex-start',
        gap: 18,
        scale: `${u}`,
        transformOrigin: hoch ? '50% 50%' : '0 0',
        fontFamily: 'Alata',
      }}
    >
      {!hoch && <Img src={staticFile('logos/wortmarke-weiss.svg')} style={{ width: 400 }} />}
      <span
        style={{
          background: FARBE.gruen,
          color: FARBE.gold,
          padding: '0.15em 0.5em',
          fontSize: hoch ? 68 : 50,
          whiteSpace: 'nowrap',
        }}
      >
        27. bis 29. August 2027
      </span>
    </div>
  );
}

export function Clip() {
  const t = useSekunde();
  return (
    <AbsoluteFill style={{ background: '#0b1113' }}>
      {t < SCHNITT.rampe ? <Wiese /> : <Buehne />}
      <Termin />
      <Untertitel oben={t >= SCHNITT.finale} zeilen={zeilen} />
    </AbsoluteFill>
  );
}
