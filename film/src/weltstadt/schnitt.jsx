import { Sequence } from 'remotion';
import { useFormat } from '../format.js';
import { useLage } from './lage.jsx';

/*
 * Schnitte innerhalb der Einstellungen: Gesicht, Gegenstand, Halbtotale und Totale im Wechsel.
 * Je Schnitt: [ab Sekunde, Mitte x, Mitte y, Vergrößerung] in Bildpunkten der Totalen (1920 × 1080).
 */
const T = [960, 540, 1];
export const SCHNITTE = [
  [
    [0, 320, 850, 3],
    [1.2, ...T],
    [3.3, 470, 540, 3],
  ],
  [
    [0, 1040, 500, 2.2],
    [1.72, 730, 270, 2.2],
    [3.06, ...T],
  ],
  [
    [0, 960, 700, 2.5],
    [1.23, 1500, 460, 2.2],
    [3.22, ...T],
  ],
  [
    [0, 640, 590, 4.4],
    [1.85, 545, 940, 4.6],
    [2.75, ...T],
    [4.6, 960, 430, 2.3],
  ],
  [
    [0, ...T],
    [0.85, 1570, 760, 2],
    [2.95, 780, 680, 1.7],
    [4.16, 1540, 740, 3.2],
  ],
  [
    [0, 990, 890, 2.7],
    [1.49, 960, 480, 2.6],
    [2.25, 370, 700, 2.4],
    [5.07, 960, 470, 3.2],
    [7.19, ...T],
  ],
  [
    [0, 640, 700, 1.9],
    [2.38, 1240, 480, 2.6],
    [4.08, 1040, 680, 2.8],
    [6.88, 590, 600, 3.2],
    [8.21, ...T],
  ],
  [
    [0, ...T],
    [0.95, 390, 850, 2.5],
    [2.97, 470, 880, 3.6],
    [5.25, 980, 830, 2.2],
    [8, 390, 850, 2.6],
  ],
  [
    [0, 1340, 640, 2.3],
    [1.81, 560, 640, 2.7],
    [3, ...T],
  ],
  [
    [0, 1190, 560, 2.6],
    [2.13, ...T],
    [3.29, 480, 850, 2.6],
  ],
  [
    [0, ...T],
    [1.9, 640, 800, 2.6],
    [3.8, ...T],
  ],
  [
    [0, 790, 530, 2.4],
    [3.07, 1140, 500, 2.4],
    [4.34, ...T],
  ],
  [
    [0, 1000, 720, 2.6],
    [1.25, ...T],
    [3.86, 960, 860, 2.2],
    [5.45, ...T],
  ],
  [
    [0, 660, 800, 2.3],
    [3.28, 1270, 830, 2.1],
    [5.87, ...T],
  ],
  [
    [0, ...T],
    [2.4, 1300, 860, 2.6],
    [4.1, ...T],
  ],
  [
    [0, ...T],
    [0.65, 830, 560, 2.5],
    [2.85, 1150, 560, 2.5],
    [4.45, ...T],
  ],
  [
    [0, ...T],
    [1.2, 1240, 740, 3],
    [2.88, 740, 690, 2.8],
  ],
  [
    [0, ...T],
    [2.46, 760, 740, 3.2],
    [3.71, 920, 800, 2],
    [4.34, 1070, 820, 3.4],
    [6.52, ...T],
  ],
  [
    [0, 1130, 660, 3],
    [1.5, 640, 470, 2.2],
    [2.7, 1180, 600, 2.4],
    [4.65, ...T],
    [6.4, 1560, 560, 2.3],
    [8.16, 1130, 560, 3.6],
    [9.96, 1590, 540, 3.4],
    [11.32, ...T],
  ],
  [
    [0, ...T],
    [1.2, 770, 800, 2.2],
    [3.15, 960, 640, 1.6],
  ],
  [
    [0, ...T],
    [0.85, 560, 580, 3],
    [2.56, 1390, 540, 3],
    [3.66, ...T],
  ],
  [[0, 740, 800, 2.4]],
  [
    [0, ...T],
    [2.2, 1040, 540, 1.9],
    [3.87, 1600, 540, 2.1],
    [5.7, 1020, 480, 2.8],
    [8.15, ...T],
  ],
  [
    [0, ...T],
    [1.4, 970, 300, 2.6],
    [2.5, 960, 640, 2.0],
  ],
  [
    [0, 1030, 560, 3],
    [2.43, ...T],
  ],
  [
    [0, 1240, 950, 2.6],
    [1.3, 640, 680, 2.6],
    [3.01, ...T],
  ],
  [
    [0, 860, 560, 2.4],
    [1.9, 1620, 330, 2.6],
    [3.14, ...T],
  ],
  [
    [0, 860, 700, 3],
    [1.1, 680, 650, 5],
    [2.1, 960, 760, 1.5],
  ],
  [
    [0, 960, 540, 2.6],
    [1.1, ...T],
  ],
  [
    [0, 360, 640, 4.5],
    [1.1, 360, 700, 2.4],
    [4.06, 1690, 560, 2.3],
    [6.81, ...T],
  ],
  [
    [0, ...T],
    [1.2, 560, 900, 2.4],
    [2.59, 1300, 820, 2],
  ],
  [
    [0, 1700, 700, 2.4],
    [1, ...T],
    [2.5, 840, 950, 2.6],
    [4.25, 1120, 950, 2.4],
  ],
  [
    [0, 1330, 800, 1.8],
    [2.04, 1390, 560, 3],
    [3.2, 580, 880, 2.4],
    [4.4, 620, 760, 1.6],
    [5.2, 1330, 800, 1.8],
    [6.4, ...T],
  ],
  [
    [0, 1040, 700, 2.6],
    [1.4, 560, 900, 2.6],
    [2.5, ...T],
  ],
  [[0, ...T]],
];

/*
 * Hochformat: Vom Bild ist immer nur ein schmaler Streifen zu sehen, 607 Bildpunkte breit. Nahe Schnitte behalten ihre
 * Mitte. Für jede Totale steht hier die Fahrt [von x, bis x]; Schlüssel: Einstellung-Schnitt, Schnitte ab 0 gezählt.
 */
const FAHRT = {
  '1-1': [500, 800],
  '2-2': [900, 940],
  '3-2': [960, 1150],
  '4-2': [560, 1000],
  '5-0': [880, 900],
  '6-4': [960, 960],
  '7-4': [800, 1150],
  '8-0': [560, 900],
  '9-2': [640, 1050],
  '10-1': [480, 560],
  '11-0': [900, 1200],
  '11-2': [900, 500],
  '12-2': [1000, 1000],
  '13-1': [880, 960],
  '13-3': [960, 1000],
  '14-2': [620, 700],
  '16-0': [900, 960],
  '16-3': [960, 1060],
  '17-0': [760, 900],
  '18-0': [920, 940],
  '18-4': [920, 920],
  '19-3': [1000, 1300],
  '19-7': [1250, 1400],
  '20-0': [960, 960],
  '21-0': [700, 700],
  '21-3': [1250, 1250],
  '23-0': [1000, 1550],
  '23-4': [1000, 1000],
  '24-0': [960, 960],
  '25-1': [960, 960],
  '26-2': [620, 1050],
  '27-2': [500, 420],
  '28-2': [700, 1250],
  '29-1': [700, 1250],
  '30-3': [1000, 1500],
  '31-0': [700, 1250],
  '32-1': [600, 1150],
  '33-5': [1200, 1330],
  '34-2': [800, 800],
};
/** Der Kreis von oben liegt im Hochformat quer zur Kamera, so passt der ganze Ring ins Bild. */
const GEDREHT = 15;
/** Das Terminbild hat eine eigene Fassung im Hochformat. */
const TERMIN = '35-0';

/** Ausschnitt im Hochformat (1080 × 1920); u läuft im Schnitt von 0 bis 1. */
function hochkant(nummer, k, [, x, y, z], u) {
  const gedreht = nummer === GEDREHT;
  const klein = gedreht ? 1 : 1920 / 1080;
  const s = z === 1 ? klein : Math.max(klein, z * 0.8) * (1 + 0.05 * u);
  const [von, bis] = FAHRT[`${nummer}-${k}`] ?? [x, x];
  const [breit, hoch] = gedreht ? [960 / s, 540 / s] : [540 / s, 960 / s];
  const halte = (mitte, rand, kante) => Math.min(kante - rand, Math.max(rand, mitte));
  const mx = halte(von + (bis - von) * u, breit, 1920);
  const my = halte(y, hoch, 1080);
  return `translate(540px, 960px) scale(${s}) rotate(${gedreht ? 90 : 0}deg) translate(${-mx}px, ${-my}px)`;
}

export function Schnitt({ nummer, children }) {
  const { t, dauer } = useLage();
  const hoch = useFormat() === 'hoch';
  const liste = SCHNITTE[nummer - 1];
  const i = Math.max(
    0,
    liste.findLastIndex(([ab]) => t >= ab),
  );
  const [ab, x, y, z] = liste[i];
  if (hoch && `${nummer}-${i}` === TERMIN) return children;
  const lang = (liste[i + 1]?.[0] ?? dauer) - ab;
  if (hoch) {
    const transform = hochkant(nummer, i, liste[i], Math.min(1, (t - ab) / lang));
    return (
      // Die Szene rechnet weiter im Querformat, nur der Ausschnitt ist hochkant
      <Sequence layout="none" width={1920} height={1080}>
        <div
          style={{
            position: 'absolute',
            width: 1920,
            height: 1080,
            transformOrigin: '0 0',
            transform,
          }}
        >
          {children}
        </div>
      </Sequence>
    );
  }
  // ruhig näher heran, damit auch ein stiller Ausschnitt lebt
  const s = z === 1 ? 1 : z * (1 + (0.05 * (t - ab)) / Math.max(1, lang));
  const grenze = (mitte, kante) => Math.min(0, Math.max(kante - kante * s, kante / 2 - mitte * s));
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        transformOrigin: '0 0',
        transform: `translate(${grenze(x, 1920)}px, ${grenze(y, 1080)}px) scale(${s})`,
      }}
    >
      {children}
    </div>
  );
}
