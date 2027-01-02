import { AbsoluteFill } from 'remotion';
import { Muff } from '../src/Muff.jsx';
import { Untertitel } from '../src/Untertitel.jsx';
import { useFormat, useSekunde } from '../src/format.js';
import { Blatt, Lage, PapierFigur, Papierfilter, scheibe, tanne } from '../src/scherenschnitt.jsx';

/* Probe für Mimik und Gestik, nicht zum Veröffentlichen: neutral, staunen, Panik, Streit. Der Muff sitzt still, bis er redet. */
export const dauer = 14;
const SAETZE = [
  ['bassistin', 'Da hinten raucht der Vulkan.', 3.2, 5],
  ['gitarrist', 'Der Vulkan? Der raucht? Alle raus hier!', 5.3, 7.7],
  ['oma', 'Dat is der Grill. Ihr macht mich wahnsinnig!', 8.6, 11.2],
  ['muff', 'Schade.', 12.2, 12.9],
];
const LEUTE = [
  [
    'gitarrist',
    [
      [0, 'neutral'],
      [2.1, 'staunen'],
      [5.2, 'panik'],
      [11.3, 'ratlos'],
    ],
  ],
  [
    'oma',
    [
      [0, 'neutral'],
      [2.3, 'skeptisch'],
      [8.4, 'wut'],
      [11.4, 'genervt'],
    ],
  ],
  [
    'bassistin',
    [
      [0, 'neutral'],
      [1.9, 'schreck'],
      [5, 'staunen'],
      [6.4, 'panik'],
      [11.5, 'freude'],
    ],
  ],
];

/** Schnitte: ab Sekunde, wer im Bild ist (0 bis 2, ohne Angabe alle) */
const SCHNITTE = [[0], [1.4, 2], [2.1, 0], [3.1], [5.2, 0], [7.8], [8.6, 1], [11.3]];

export const Clip = () => {
  const t = useSekunde();
  const hoch = useFormat() === 'hoch';
  const [b, h, abstand, mass] = hoch ? [1080, 1920, 345, 0.56] : [1920, 1080, 520, 0.8];
  const boden = h * (hoch ? 0.72 : 0.87);
  const spricht = t >= 12.2 && t < 12.9;
  const [, nah] = SCHNITTE.findLast(([ab]) => t >= ab);
  const zoom = nah === undefined ? 1 : hoch ? 2.9 : 2.1;
  const mitte =
    nah === undefined ? [b / 2, h / 2] : [b / 2 + (nah - 1) * abstand, boden - 740 * mass];
  const kamera = `translate(${b / 2 - zoom * mitte[0]}px, ${h / 2 - zoom * mitte[1]}px) scale(${zoom})`;
  return (
    <AbsoluteFill style={{ background: '#173f37', overflow: 'hidden' }}>
      <Papierfilter />
      <div style={{ position: 'absolute', inset: 0, transformOrigin: '0 0', transform: kamera }}>
        <svg viewBox={`0 0 ${b} ${h}`} style={{ position: 'absolute', inset: 0 }}>
          <Blatt d={scheibe(b * 0.78, h * 0.2, 110, 'mond')} fill="#d9cb98" />
          {Array.from({ length: 12 }, (_, i) => (
            <Blatt
              key={i}
              d={tanne(i * 180 - 20, boden - 90, 520, `w${i}`)}
              fill={i % 2 ? '#143a31' : '#0c2821'}
            />
          ))}
          <Blatt
            d={`M-40 ${boden - 110}L${b / 2} ${boden - 122}L${b + 40} ${boden - 106}V${h + 40}H-40Z`}
            fill="#54402a"
          />
        </svg>
        {LEUTE.map(([name, stimmung], i) => (
          <PapierFigur
            key={name}
            name={name}
            ansicht="vorn"
            x={b / 2 + (i - 1) * abstand}
            y={boden}
            hoehe={1160 * mass}
            t={t}
            saetze={SAETZE}
            stimmung={stimmung}
          />
        ))}
        <Lage>
          <Muff
            bild={`tag/${spricht ? (t < 12.55 ? 'laut_a' : 'mund_n') : t > 11.3 ? 'beleidigt_vorn' : 'gelangweilt_vorn'}`}
            x={b * (hoch ? 0.34 : 0.365)}
            y={boden + (hoch ? 150 : 20)}
            mass={0.5}
          />
        </Lage>
      </div>
      <Untertitel zeilen={SAETZE.map(([, text, von, bis]) => ({ text, von, bis }))} hochAb={150} />
    </AbsoluteFill>
  );
};
