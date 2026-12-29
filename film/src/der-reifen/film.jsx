import { Fragment } from 'react';
import { Sequence, useVideoConfig } from 'remotion';
import { useFormat } from '../format.js';
import { Kamera } from '../Kamera.jsx';
import { Umgebung } from '../Umgebung.jsx';
import { Termin } from '../Termin.jsx';
import { Untertitel } from '../Untertitel.jsx';
import { NACH_NAME } from './bilder.jsx';
import { Lauf } from './lauf.jsx';
import ZEITEN from './zeiten.json';

/* Kamera und Schnitt der bewegten Fassung. Zeiten und Sätze kommen aus der Leitspur (zeiten.json). */

const TOTALE = [960, 540, 1080];
/** Fahrt von a nach b über die ganze Einstellung, Werte [x, y, sichtbare Höhe] */
const fahrt =
  (a, b = a) =>
  ({ dauer }) => [punkt(0, a), punkt(dauer, b)];
const punkt = (sek, [x, y, hoehe]) => ({ sek, x, y, hoehe });
/** Schuss und Gegenschuss: vor jedem Satz ein harter Schnitt auf die Person, die spricht; davor und danach die Weite */
const schuss =
  (weit, nah, schluss = weit) =>
  ({ dauer, saetze }) => {
    const punkte = [punkt(0, weit)];
    let bis = weit;
    const schnitt = (sek, ziel) => {
      if (ziel === bis) return;
      punkte.push(punkt(sek - 0.001, bis), punkt(sek, ziel));
      bis = ziel;
    };
    for (const s of saetze) schnitt(Math.max(0.3, s.von - 0.18), nah[s.wer] ?? weit);
    const ende = saetze.at(-1).bis + 0.35;
    if (schluss && dauer - ende > 0.5) schnitt(ende, schluss);
    punkte.push(punkt(dauer, bis));
    return punkte;
  };

const KAMERA = {
  Schraube: {
    quer: fahrt([800, 430, 700], TOTALE),
    hoch: fahrt([700, 430, 860], [1230, 600, 1000]),
  },
  Feldrand: {
    quer: fahrt([960, 600, 960], TOTALE),
    hoch: fahrt([720, 540, 1080], [1090, 540, 1080]),
  },
  Abmachung: {
    quer: schuss([960, 770, 620], { klein: [760, 880, 380] }, [1240, 760, 520]),
    hoch: schuss([960, 700, 760], { klein: [710, 860, 520] }, [1240, 760, 640]),
  },
  RolltLos: {
    quer: fahrt([860, 700, 760], [1120, 700, 760]),
    hoch: fahrt([640, 620, 900], [1500, 620, 900]),
  },
  Rechnet: {
    quer: schuss([980, 650, 740], { bauer: [830, 640, 470] }),
    hoch: schuss([1010, 640, 880], { bauer: [740, 640, 560] }),
  },
  Runden: { quer: fahrt([960, 540, 900], TOTALE), hoch: fahrt([960, 540, 1000], [960, 540, 1080]) },
  Halm: {
    quer: fahrt([1010, 660, 500], [960, 620, 820]),
    hoch: fahrt([1010, 680, 640], [900, 620, 900]),
  },
  VonOben: { quer: fahrt([960, 540, 330], TOTALE), hoch: fahrt([960, 540, 330], [960, 540, 1080]) },
  LupeNah: { quer: fahrt([760, 530, 760], TOTALE), hoch: fahrt([760, 530, 900], [860, 540, 1080]) },
  EineSpur: {
    quer: schuss([960, 640, 860], { kommissarin: [840, 780, 600], kommissar: [1290, 830, 460] }),
    hoch: schuss(
      [900, 620, 900],
      { kommissarin: [800, 790, 600], kommissar: [1350, 790, 600] },
      [960, 540, 1080],
    ),
  },
  Befragung: {
    quer: schuss([960, 590, 800], { kommissarin: [720, 540, 480], oma: [1230, 540, 480] }),
    hoch: schuss([960, 560, 1040], { kommissarin: [590, 580, 640], oma: [1340, 580, 640] }),
  },
  ImReifen: {
    quer: schuss(TOTALE, { klein: [900, 280, 560], breit: [980, 800, 560] }),
    hoch: schuss([930, 540, 1080], { klein: [790, 330, 700], breit: [1000, 760, 700] }),
  },
  Dorfstrasse: {
    quer: schuss(TOTALE, {
      'crew-1': [1560, 660, 480],
      'buerger-3': [420, 680, 480],
      kommissarin: [640, 760, 560],
    }),
    hoch: schuss([700, 560, 1040], {
      'crew-1': [1590, 660, 620],
      'buerger-3': [180, 680, 600],
      kommissarin: [520, 760, 680],
    }),
  },
  AmZiel: { quer: fahrt([960, 830, 460], TOTALE), hoch: fahrt([960, 830, 520], [960, 540, 1080]) },
  Einparken: {
    quer: fahrt(TOTALE, [960, 600, 960]),
    hoch: fahrt([1130, 540, 1080], [900, 540, 1080]),
  },
  Parkplatz: {
    quer: schuss(
      [960, 640, 860],
      { ufomutter: [1040, 700, 500], kommissar: [560, 640, 480] },
      [1300, 740, 640],
    ),
    hoch: schuss(
      [1080, 600, 1000],
      { ufomutter: [990, 720, 660], kommissar: [440, 700, 640] },
      [1330, 700, 780],
    ),
  },
  Einladung: {
    quer: fahrt([990, 570, 420], [960, 560, 350]),
    hoch: fahrt([900, 600, 560], [890, 570, 470]),
  },
  AufDemHuegel: {
    quer: schuss(TOTALE, { klein: [560, 260, 460], breit: [500, 340, 400] }, [560, 340, 560]),
    hoch: schuss(
      [1270, 600, 960],
      { klein: [540, 230, 600], breit: [500, 280, 560] },
      [520, 300, 700],
    ),
  },
  Kante: {
    quer: fahrt([960, 530, 980], [960, 440, 760]),
    hoch: fahrt([960, 540, 1080], [980, 500, 960]),
  },
  TuerAuf: {
    quer: fahrt([1080, 640, 860], [1080, 700, 700]),
    hoch: fahrt([1080, 560, 1040], [1100, 660, 820]),
  },
  ImKofferraum: {
    quer: schuss([960, 640, 860], { ufokind: [930, 880, 400] }, [1080, 760, 640]),
    hoch: schuss([960, 600, 960], { ufokind: [880, 860, 440] }, [1080, 760, 640]),
  },
  Rueckgabe: {
    quer: schuss(TOTALE, { ufokind: [1240, 760, 340] }),
    hoch: schuss([900, 600, 960], { ufokind: [1240, 720, 460] }, [640, 760, 640]),
  },
  Verweigert: {
    quer: fahrt([740, 850, 340], [680, 840, 420]),
    hoch: fahrt([650, 830, 560], [680, 690, 800]),
  },
  NichtAmReifen: {
    quer: schuss([960, 620, 860], { kommissarin: [560, 720, 500], bauer: [1040, 500, 440] }),
    hoch: schuss([900, 600, 960], { kommissarin: [470, 760, 620], bauer: [1020, 540, 560] }),
  },
  Schluss: {
    quer: fahrt([1300, 400, 760], TOTALE),
    hoch: fahrt([960, 540, 1000], [1410, 540, 1080]),
  },
};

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
        const daten = { dauer, saetze };
        const kamera = Object.fromEntries(
          Object.entries(KAMERA[name]).map(([k, w]) => [k, w(daten)]),
        );
        return (
          <Sequence key={name} from={f(beginn)} durationInFrames={f(beginn + dauer) - f(beginn)}>
            <Einstellung Bild={NACH_NAME[name]} kamera={kamera} {...daten} />
            {name === 'Schluss' && (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  transformOrigin: '0 0',
                  transform: hoch ? 'translateY(860px)' : 'translate(-40px, 420px) scale(0.86)',
                }}
              >
                <Termin zeilen={['27. bis 29.', 'August 2027']} ab={2.6} />
              </div>
            )}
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
