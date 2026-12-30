import { AbsoluteFill, Sequence, useVideoConfig } from 'remotion';
import { hoeheVon } from '../../shared/brand/figuren/rigs/groessen.js';
import { poseFuerFrontal } from '../../shared/brand/figuren/rigs/steuerung-frontal.js';
import { Element } from '../src/Element.jsx';
import { Figur } from '../src/Figur.jsx';
import { Kamera } from '../src/Kamera.jsx';
import { Menge } from '../src/Menge.jsx';
import { Schicht } from '../src/Schicht.jsx';
import { Terminbild } from '../src/Terminbild.jsx';
import { Untertitel } from '../src/Untertitel.jsx';
import { Baustelle } from '../src/danke-fuers-holz/Baustelle.jsx';
import { Kette } from '../src/danke-fuers-holz/Kette.jsx';
import { Traeger } from '../src/danke-fuers-holz/Traeger.jsx';
import { Wiese } from '../src/danke-fuers-holz/Wiese.jsx';
import { Flaeche, Ort, feder, mund } from '../src/danke-fuers-holz/helfer.jsx';
import { SATZ, SCHNITT } from '../src/danke-fuers-holz/zeiten.js';
import { useSekunde } from '../src/format.js';
import { FARBE } from '../src/schrift.js';

export const dauer = 34;

const zeilen = Object.values(SATZ).map((s) => ({ ...s, bis: s.bis + 0.2 }));

const BASIS = 260;
const PLATZ = 775;
// Wer außer der Rollstuhlfahrerin vor der Bühne steht; die Äußeren sind nur im Querformat zu sehen
const PUBLIKUM = [
  ['fotofigur', 520, 'vorn', 'jubel'],
  ['wuschelfigur', 330, 'hinten', 'jubel'],
  ['rapfigur', 1370, 'hinten', 'faust'],
  ['tollenfigur', 1540, 'hinten', 'jubel'],
];

/** Und das ist daraus geworden: die große Bühne, davor eine dichte Menge und ein freier Platz. */
function Finale() {
  const t = useSekunde();
  const wach = Math.max(mund(SATZ.ihr, t), mund(SATZ.rein, t));
  const zurueck = SATZ.ihr.bis + 0.9;
  const fahrt = {
    hoch: [
      { sek: SCHNITT.finale, x: PLATZ, y: 900, hoehe: 440 },
      { sek: SATZ.ihr.bis, x: PLATZ, y: 900, hoehe: 420 },
      { sek: zurueck, x: 960, y: 540, hoehe: 1080 },
    ],
    quer: [
      { sek: SCHNITT.finale, x: PLATZ + 70, y: 925, hoehe: 310 },
      { sek: SATZ.ihr.bis, x: PLATZ + 70, y: 925, hoehe: 295 },
      { sek: zurueck, x: 960, y: 540, hoehe: 1080 },
    ],
  };
  return (
    <Kamera hoch={fahrt.hoch} quer={fahrt.quer}>
      <Schicht datei="buehne_nacht/1-hintergrund" />
      <Schicht datei="buehne_nacht/2-buehne-hinten" />
      <Schicht datei="buehne_nacht/3-licht" />
      <Schicht datei="band" sek={t - SCHNITT.finale} />
      <Schicht datei="buehne_nacht/4-buehne-vorn" />
      {/* Die Menge steht zwischen Bühne und Bank, dreimal nebeneinander über die ganze Breite */}
      {[-1382, 0, 1382].map((x) => (
        <Ort key={x} x={269 + x} y={176} mass={0.72}>
          <Menge reihen={[0, 1, 2]} />
        </Ort>
      ))}
      {/* Der freie Platz steht im Licht */}
      <Flaeche>
        <path d="M930 640L1000 640L1150 1062L780 1062Z" fill={FARBE.gold} fillOpacity={0.1} />
        <ellipse cx={965} cy={1056} rx={215} ry={20} fill={FARBE.gold} fillOpacity={0.3} />
      </Flaeche>
      <Element name="biergarnitur" x={985} y={1060} />
      {PUBLIKUM.map(([name, x, ansicht, pose], i) => (
        <Figur
          key={name}
          licht="buehne_nacht"
          name={name}
          ansicht={ansicht}
          x={x}
          y={1064 - 10 * Math.abs(Math.sin((t + i * 0.13) * 6.283))}
          hoehe={hoeheVon(name, BASIS)}
          pose={poseFuerFrontal(name, pose)}
        />
      ))}
      <Figur
        licht="buehne_nacht"
        name="elfe"
        ansicht="vorn"
        x={PLATZ}
        y={1066}
        hoehe={hoeheVon('elfe', BASIS)}
        pose={{
          kopf: 3 * Math.sin(t * 5),
          mimik: wach > 0.5 ? 'singen' : t > SATZ.rein.bis ? 'zwinkern' : 'grinsen',
        }}
      />
      <Figur
        licht="buehne_nacht"
        name="pinkfigur"
        ansicht="vorn"
        x={1200}
        y={1066}
        hoehe={hoeheVon('pinkfigur', BASIS)}
        pose={{
          ...poseFuerFrontal('pinkfigur', 'breit'),
          // Mit dem ausgestreckten Arm zeigt sie auf die Bank
          oberarm_rechts: 14 + 62 * feder(t - SATZ.rein.von + 0.15),
          mimik: 'lachen',
        }}
      />
    </Kamera>
  );
}

export function Clip() {
  const { fps } = useVideoConfig();
  const t = useSekunde();
  return (
    <AbsoluteFill style={{ background: '#0b1113' }}>
      {t < SCHNITT.tragen ? (
        <Wiese />
      ) : t < SCHNITT.bauen ? (
        <Traeger />
      ) : t >= SCHNITT.kette && t < SCHNITT.watt ? (
        <Kette />
      ) : t < SCHNITT.finale ? (
        <Baustelle />
      ) : (
        t < SCHNITT.termin && <Finale />
      )}
      <Sequence from={SCHNITT.termin * fps}>
        <Terminbild />
      </Sequence>
      <Untertitel
        oben={t >= SCHNITT.watt}
        zeilen={zeilen}
        hochAb={t < SCHNITT.finale ? 280 : 116}
      />
    </AbsoluteFill>
  );
}
