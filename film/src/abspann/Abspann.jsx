import { AbsoluteFill, Img, random, staticFile, useVideoConfig } from 'remotion';
import { useFormat, useSekunde } from '../format.js';
import { feder, klemme, mische, stufe } from '../riss.js';
import { FARBE } from '../schrift.js';
import { undIch } from '../Muff.jsx';
import { Comicschrift } from './Comicschrift.jsx';
import { MuffLebendig } from './MuffLebendig.jsx';
import { Rohr } from './Rohr.jsx';

export const AUFTAKT = 0.8;
export const TAKT = 2.4;
const FINALE = 8.6;
/** Zeiten im Finale, gezählt ab dem letzten Namen. */
export const ENDE = { satz: 0.35, satzBis: 1.06, wind: 2.1, ab: 2.45, zu: 3.95, auf: 4.25 };

export const abspannDauer = (besetzung) => AUFTAKT + besetzung.length * TAKT + FINALE;

const halb = (name) => `${name}_halb_rechts`;
/**
 * Wie der Muff eine Einblendung kommentiert: [ab Sekunde, Ausdruck, Blick, Mund]. mund: 'mault' bewegt ihn
 * wie beim Schimpfen ohne Worte. Nach dem letzten Eintrag beginnt die Reihe von vorn.
 */
const KOMMENTARE = [
  [
    [0, 'gelangweilt', [6, -1]],
    [0.75, 'beleidigt', [7, -1]],
    [1.7, 'beleidigt', [-6, 1]],
  ],
  [
    [0, 'ertappt', [5, -4]],
    [0.8, 'beleidigt', [7, -1]],
    [1.15, 'meckert', [7, -1], 'mault'],
    [2.0, 'beleidigt', [4, 1]],
  ],
  [
    [0, 'selbstzufrieden', [-5, 0]],
    [0.45, 'ratlos', [6, -3]],
    [1.3, 'beleidigt', [7, -1]],
  ],
  [
    [0, 'meckert', [7, -1], 'mault'],
    [0.9, 'beleidigt', [7, -1]],
    [1.5, 'gelangweilt', [-7, 1]],
  ],
  [
    [0, 'beleidigt', [7, -1]],
    [0.5, 'ertappt', [6, -4]],
    [1.2, 'meckert', [7, -1], 'mault'],
  ],
];
const AUSDRUECKE = [
  ...['gelangweilt', 'beleidigt', 'ertappt', 'meckert', 'selbstzufrieden', 'ratlos'].map(halb),
  'gelangweilt_vorn',
  'ertappt_vorn',
  ...['u', 'n', 'zu', 'i', 'ch'].map((m) => `mund_${m}`),
];

function gesicht(t, anzahl) {
  const seit = t - AUFTAKT;
  const nr = Math.floor(seit / TAKT);
  if (seit < 0)
    return { ausdruck: halb('gelangweilt'), blick: [mische(-6, 4, stufe(t, 0.2, 0.5)), 0] };
  if (nr >= anzahl) {
    const f = seit - anzahl * TAKT;
    if (f < ENDE.satz - 0.1) return { ausdruck: halb('selbstzufrieden'), blick: [5, 0] };
    if (f < ENDE.satzBis)
      return { ausdruck: undIch((f - ENDE.satz) / (ENDE.satzBis - ENDE.satz)), blick: [0, 0] };
    if (f < ENDE.wind) return { ausdruck: 'gelangweilt_vorn', blick: [0, 0] };
    return { ausdruck: 'ertappt_vorn', blick: [-4, 0] };
  }
  const u = seit - nr * TAKT;
  const folge = KOMMENTARE[nr % KOMMENTARE.length];
  const i = folge.findLastIndex(([ab]) => u >= ab);
  const [ab, name, blick, mund] = folge[i];
  const vorher = folge[i - 1]?.[2] ?? [0, 0];
  const weg = stufe(u, ab, ab + 0.12);
  const mault = Math.abs(Math.sin((u - ab) * 8.5) * Math.sin((u - ab) * 3.1 + 0.8));
  return {
    ausdruck: halb(name),
    blick: [mische(vorher[0], blick[0], weg), mische(vorher[1], blick[1], weg)],
    // Kleine Bewegungen: Er brummelt in sich hinein, er schreit nicht
    mund: mund ? 0.35 + 0.4 * mault : 1,
    // Bei jedem Wechsel ein kurzer Ruck durch den ganzen Körper
    ruck: Math.exp(-(u - ab) * 9) * Math.sin((u - ab) * 26) * (name === 'ertappt' ? 0.14 : 0.05),
  };
}

const PLATZ = {
  quer: {
    muff: { x: 460, y: 905, mass: 1.6 },
    text: { left: 900, right: 60, top: 310 },
    name: 205,
    rolle: 60,
    satz: { left: 800, top: 560 },
    logo: 360,
  },
  hoch: {
    muff: { x: 385, y: 1610, mass: 1.36 },
    text: { left: 250, right: 40, top: 430 },
    name: 190,
    rolle: 54,
    satz: { left: 620, top: 1140 },
    logo: 440,
  },
};

function Eintrag({ rolle, name, ab, platz }) {
  const t = useSekunde();
  const alter = t - ab;
  if (alter < 0 || alter > TAKT) return null;
  const weg = klemme((alter - TAKT + 0.16) / 0.16) ** 2;
  return (
    <div
      style={{
        position: 'absolute',
        ...platz.text,
        textAlign: 'left',
        // Das ganze Schild schwankt wie auf See, nur ganz leicht
        transform: `translate(${Math.sin(t * 1.7) * 7}px, ${Math.sin(t * 2.3) * 6 - 90 * weg}px) rotate(${-2 + Math.sin(t * 1.3) * 0.9}deg)`,
        opacity: 1 - weg,
      }}
    >
      <Comicschrift
        text={rolle}
        ab={ab}
        takt={0.015}
        unruhe={0.45}
        style={{ fontFamily: 'Alata', fontSize: platz.rolle, lineHeight: 1.3, color: '#fff' }}
      />
      <Comicschrift
        text={name}
        ab={ab + 0.18}
        versatz={[9, 8]}
        schatten={FARBE.lila}
        style={{
          fontFamily: 'Blaka',
          fontSize: platz.name,
          lineHeight: 0.92,
          marginTop: 12,
          color: FARBE.gold,
        }}
      />
    </div>
  );
}

/** Windstriche und Flusen, die der Bö folgen. */
function Boe({ alter, breite, hoehe, von, nach }) {
  if (alter < 0 || alter > 1.7) return null;
  return (
    <svg width={breite} height={hoehe} style={{ position: 'absolute', left: 0, top: 0 }}>
      {Array.from({ length: 26 }, (_, i) => {
        const z = (n) => random(`boe-${i}-${n}`);
        const u = (alter - z('s') * 0.9) / 0.5;
        if (u < 0 || u > 1) return null;
        const y0 = von.y + (z('y') - 0.62) * hoehe * 0.42;
        const lage = (k) => [
          mische(-200, nach.x, k),
          mische(y0, nach.y + (y0 - von.y) * 0.12, Math.max(0, k) ** 1.6),
        ];
        const [a, b, c] = [lage(u * 1.05 - 0.05), lage(u + 0.07), lage(u + 0.16)];
        return (
          <path
            key={i}
            d={`M${a.join(' ')}Q${b.join(' ')} ${c.join(' ')}`}
            fill="none"
            stroke="#e8dfc4"
            strokeWidth={(3 + 6 * z('d')) * (1 - u * 0.7)}
            strokeLinecap="round"
          />
        );
      })}
      {Array.from({ length: 22 }, (_, i) => {
        const z = (n) => random(`fluse-${i}-${n}`);
        const u = (alter - 0.25 - z('s') * 0.45) / (0.7 + 0.4 * z('v'));
        if (u < 0 || u > 1) return null;
        const x = mische(von.x + (z('x') - 0.5) * 380, nach.x, u ** 1.3);
        const y = mische(von.y - z('y') * 330, nach.y, u) - 150 * Math.sin(Math.PI * u) * z('b');
        const r = (9 + 20 * z('r')) * (1 - u);
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${u * 500 * (z('q') - 0.5)})`}>
            <ellipse rx={r + 4} ry={r * 0.75 + 4} fill="#0b1113" />
            <ellipse rx={r} ry={r * 0.75} fill={z('c') > 0.5 ? '#a0a29a' : '#8b8d86'} />
            <path
              d={`M${-r} 0q${r} ${-r * 1.4} ${r * 2.3} ${-r * 0.4}`}
              fill="none"
              stroke="#d5d6cf"
              strokeWidth={2.5}
            />
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Abspann für jeden Clip: Namen erscheinen nacheinander, der Muff regt sich über jeden auf, am Ende bläst ihn
 * eine Bö ins Rohr, an dessen Ende das Logo steht. besetzung: [{ rolle, name }], Länge: abspannDauer(besetzung).
 */
export function Abspann({ besetzung }) {
  const t = useSekunde();
  const { width: breite, height: hoehe } = useVideoConfig();
  const platz = PLATZ[useFormat()];
  const f = t - AUFTAKT - besetzung.length * TAKT;
  const ziel = { x: breite / 2, y: hoehe / 2 };
  const { ruck = 0, ...mimik } = gesicht(t, besetzung.length);

  // Der Muff stemmt sich erst gegen die Bö, dann hebt er ab und trudelt in die Tiefe
  const druck = stufe(f, ENDE.wind, ENDE.ab);
  const flug = klemme((f - ENDE.ab) / (ENDE.zu - ENDE.ab - 0.1));
  const zittern = f > ENDE.wind && f < ENDE.ab ? Math.sin(f * 90) * 5 : 0;
  const atem = 0.012 * Math.sin(t * 3);
  const muff = {
    x: mische(platz.muff.x, ziel.x, flug ** 0.9) + zittern + 55 * druck * (1 - flug),
    y:
      mische(platz.muff.y, ziel.y + 40 * (1 - flug), flug) -
      Math.sin(Math.PI * flug) * hoehe * 0.16,
    mass: platz.muff.mass * (1 - flug) ** 1.25,
  };
  const quetsch = 1 + atem + ruck - 0.12 * druck * (1 - flug);
  const verform = `rotate(${9 * druck + 830 * flug ** 1.2}deg) skewX(${-16 * druck * (1 - flug)}deg) scale(${1 / Math.sqrt(quetsch)}, ${quetsch})`;
  const blinzelt = (t * 0.41) % 1 < 0.028 && f < ENDE.satz;

  // Rohr: Die Blende schließt sich um den Muff, dann geht am Ende das Licht an
  const weit = Math.hypot(breite, hoehe) / 2 + 80;
  const zu = klemme((f - ENDE.ab - 0.15) / (ENDE.zu - ENDE.ab - 0.15));
  const licht = feder(f - ENDE.auf, 6.5, 15);
  const offen = f >= ENDE.auf;
  const r = offen
    ? platz.logo * licht
    : f >= ENDE.zu
      ? 0
      : weit * (1 - zu) ** 1.7 + (zu > 0 ? 34 * (1 - zu ** 8) : 0);
  const fahrt = 9 * (1 - (1 - klemme((f - ENDE.ab) / 3.6)) ** 2.4);

  return (
    <AbsoluteFill style={{ background: FARBE.gruen, overflow: 'hidden' }}>
      {!offen && (
        <>
          {besetzung.map((eintrag, i) => (
            <Eintrag key={i} {...eintrag} ab={AUFTAKT + i * TAKT} platz={platz} />
          ))}
          {flug === 0 && (
            <svg width={breite} height={hoehe} style={{ position: 'absolute' }}>
              <ellipse
                cx={platz.muff.x - 6}
                cy={platz.muff.y - 2}
                rx={225 * platz.muff.mass}
                ry={20 * platz.muff.mass}
                fill={`color-mix(in srgb, #000 45%, ${FARBE.gruen})`}
              />
            </svg>
          )}
          {flug < 1 && (
            <MuffLebendig
              {...muff}
              {...mimik}
              lid={blinzelt ? 0.12 : 1}
              ausdruecke={AUSDRUECKE}
              verform={verform}
            />
          )}
          <Boe
            alter={f - ENDE.wind + 0.1}
            breite={breite}
            hoehe={hoehe}
            von={platz.muff}
            nach={ziel}
          />
          {f > ENDE.satz && f < ENDE.wind + 0.1 && (
            <div style={{ position: 'absolute', ...platz.satz, rotate: '-4deg' }}>
              <Comicschrift
                text="Und ich?"
                ab={ENDE.satz + AUFTAKT + besetzung.length * TAKT}
                takt={0.05}
                unruhe={0.6}
                style={{ fontFamily: 'Alata', fontSize: 84, color: '#fff' }}
              />
            </div>
          )}
        </>
      )}
      {offen && (
        <AbsoluteFill style={{ background: FARBE.gold }}>
          <Img
            src={staticFile('logos/wortmarke-gruen.svg')}
            style={{
              position: 'absolute',
              width: platz.logo * 2.1,
              left: ziel.x - platz.logo * 1.05,
              top: ziel.y - platz.logo * 0.55,
              scale: `${feder(f - ENDE.auf - 0.08, 6.5, 15)}`,
            }}
          />
        </AbsoluteFill>
      )}
      <Rohr
        {...ziel}
        r={r}
        breite={breite}
        hoehe={hoehe}
        fahrt={fahrt}
        licht={offen ? klemme(licht) : 0}
      />
    </AbsoluteFill>
  );
}
