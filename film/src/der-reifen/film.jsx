import { Fragment } from 'react';
import { Sequence, useVideoConfig } from 'remotion';
import { useFormat, useSekunde } from '../format.js';
import { Kamera } from '../Kamera.jsx';
import { Umgebung } from '../Umgebung.jsx';
import { FARBE } from '../schrift.js';
import { Terminbild } from '../Terminbild.jsx';
import { Untertitel } from '../Untertitel.jsx';
import { NACH_NAME } from './bilder.jsx';
import { Lauf } from './lauf.jsx';
import { SCHNITT, wegpunkte } from './schnitt.js';
import ZEITEN from './zeiten.json';

/* Die Geschichte am Stück. Zeiten und Sätze kommen aus den aufgenommenen Stimmen (zeiten.json), Schnitte aus schnitt.js. */

const punkt = (sek, [x, y, hoehe]) => ({ sek, x, y, hoehe });
const Schlagzeug = () => <Umgebung name="buehne_tag" bewegt band />;
/** Schnelle, immer kürzere Schnitte, bevor es still wird: [Dauer, Bild, Kamera, Beginn im Bild] */
const HETZE = [
  [
    1.1,
    NACH_NAME.Donnert,
    {
      quer: [
        [420, 760, 640],
        [760, 760, 640],
      ],
      hoch: [
        [260, 700, 800],
        [560, 700, 800],
      ],
    },
    0.4,
  ],
  [0.8, Schlagzeug, { quer: [[1030, 610, 300]], hoch: [[1030, 610, 380]] }, 0],
  [
    0.7,
    NACH_NAME.Donnert,
    {
      quer: [
        [700, 780, 520],
        [900, 780, 520],
      ],
      hoch: [
        [640, 740, 720],
        [860, 740, 720],
      ],
    },
    1.6,
  ],
  [
    0.5,
    NACH_NAME.Donnert,
    {
      quer: [
        [1500, 600, 560],
        [1500, 600, 480],
      ],
      hoch: [
        [1500, 600, 760],
        [1500, 600, 660],
      ],
    },
    0,
  ],
  [0.4, NACH_NAME.Donnert, { quer: [[960, 800, 420]], hoch: [[960, 780, 560]] }, 2.6],
  [0.25, Schlagzeug, { quer: [[1030, 590, 230]], hoch: [[1030, 590, 300]] }, 1],
  [0.25, NACH_NAME.Donnert, { quer: [[1080, 620, 860]], hoch: [[1180, 600, 1000]] }, 3],
];

/** Schrift im Bild wie im Fernsehkrimi, Buchstabe für Buchstabe getippt */
const EINBLENDUNG = {
  EineSpur: { ab: 0.3, bis: 2.3, zeilen: ['Sonderkommission', 'Hillesheim'] },
};
const Einblendung = ({ ab, bis, zeilen }) => {
  const t = useSekunde();
  const hoch = useFormat() === 'hoch';
  if (t < ab || t >= bis) return null;
  const getippt = Math.floor((t - ab) * 32);
  return (
    <div
      style={{
        position: 'absolute',
        left: hoch ? 90 : 130,
        ...(hoch ? { top: 1240 } : { bottom: 110 }),
        fontFamily: 'Alata',
        fontSize: hoch ? 104 : 112,
        lineHeight: 1.15,
        color: '#fff',
        WebkitTextStroke: `16px ${FARBE.gruen}`,
        paintOrder: 'stroke fill',
      }}
    >
      {zeilen.map((zeile, i) => {
        const vorher = zeilen.slice(0, i).join('').length;
        return (
          <div key={zeile} style={{ height: '1.15em', color: i ? FARBE.gold : '#fff' }}>
            {zeile.slice(0, Math.max(0, getippt - vorher))}
          </div>
        );
      })}
    </div>
  );
};

const Einstellung = ({ Bild, kamera, dauer, saetze }) => (
  <Lauf.Provider value={{ dauer, saetze }}>
    <Kamera {...kamera}>
      <Bild />
    </Kamera>
  </Lauf.Provider>
);
/** Beide Fahrten; ohne eigene Zeiten laufen sie über die ganze Dauer. */
const fahrten = (k, dauer) =>
  Object.fromEntries(Object.entries(k).map(([f, w]) => [f, w.map((p, i) => punkt(i * dauer, p))]));

export const DAUER = ZEITEN.dauer;
export function Film() {
  const { fps } = useVideoConfig();
  const hoch = useFormat() === 'hoch';
  const f = (s) => Math.round(s * fps);
  let ab = 0;
  return (
    <>
      {ZEITEN.bilder.map(({ name, ab: beginn, dauer }) => {
        const saetze = ZEITEN.saetze.filter((s) => s.bild === name);
        if (name === 'Donnert') {
          ab = beginn;
          return (
            <Fragment key={name}>
              {HETZE.map(([d, Bild, k, imBild], i) => {
                const start = ab;
                ab += d;
                return (
                  <Sequence key={i} from={f(start)} durationInFrames={f(ab) - f(start)}>
                    <Kameraruck kamera={fahrten(k, d)} imBild={f(imBild)}>
                      <Lauf.Provider value={{ dauer, saetze }}>
                        <Bild />
                      </Lauf.Provider>
                    </Kameraruck>
                  </Sequence>
                );
              })}
            </Fragment>
          );
        }
        if (name === 'Termin') {
          return (
            <Sequence key={name} from={f(beginn)}>
              <Terminbild />
            </Sequence>
          );
        }
        if (name === 'Flug') {
          const Flug = NACH_NAME.Flug;
          return (
            <Sequence key={name} from={f(beginn)} durationInFrames={f(beginn + dauer) - f(beginn)}>
              <Lauf.Provider value={{ dauer, saetze }}>
                <Flug />
              </Lauf.Provider>
            </Sequence>
          );
        }
        const daten = { dauer, saetze };
        const kamera = {
          quer: wegpunkte(SCHNITT[name], dauer, 1),
          hoch: wegpunkte(SCHNITT[name], dauer, 2),
        };
        return (
          <Sequence key={name} from={f(beginn)} durationInFrames={f(beginn + dauer) - f(beginn)}>
            <Einstellung Bild={NACH_NAME[name]} kamera={kamera} {...daten} />
            {EINBLENDUNG[name] && <Einblendung {...EINBLENDUNG[name]} />}
            <Untertitel
              oben={false}
              hochAb={hoch ? 230 : 0}
              zeilen={saetze.map((s) => ({ ...s, bis: s.bis + 0.3 }))}
            />
          </Sequence>
        );
      })}
    </>
  );
}
/** Bild, das mitten in seiner Bewegung beginnt */
const Kameraruck = ({ kamera, imBild, children }) => (
  <Kamera {...kamera}>
    <Sequence from={-imBild} layout="none">
      {children}
    </Sequence>
  </Kamera>
);
