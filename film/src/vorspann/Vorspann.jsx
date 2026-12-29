import { AbsoluteFill, Img, Sequence, random, staticFile, useVideoConfig } from 'remotion';
import { hoeheVon } from '../../../shared/brand/figuren/rigs/groessen.js';
import { gehen, poseFuer, rollen } from '../../../shared/brand/figuren/rigs/steuerung.js';
import { poseFuerFrontal } from '../../../shared/brand/figuren/rigs/steuerung-frontal.js';
import { Element } from '../Element.jsx';
import { Figur, EINHEITEN } from '../Figur.jsx';
import { Muff } from '../Muff.jsx';
import { MuffLebendig } from '../abspann/MuffLebendig.jsx';
import { Kamera } from '../Kamera.jsx';
import { Umgebung } from '../Umgebung.jsx';
import { useFormat, useSekunde } from '../format.js';
import { feder, klemme, mische, stufe } from '../riss.js';
import { FARBE } from '../schrift.js';
import { Ausschnitt, Loch, Papier, Raster } from './Papier.jsx';

/** Ein Schlag sind zehn Bilder: 180 Schläge je Minute. Alle Schnitte liegen auf Schlägen oder halben. */
export const SCHLAG = 1 / 3;
export const VORSPANN_DAUER = 9.5;
/** Beginn der Szenen in Schlägen. */
export const SZENE = {
  vulkan: 0,
  dorf: 4,
  raeume: 8,
  wald: 12,
  gesichter: 16,
  sog: 20,
  buehne: 22.5,
};

const useSchlag = () => useSekunde() / SCHLAG;
const RADWEG = 80 * Math.PI;

/** Maße des Bildes: b, h und p([x, y]) für Anteile der Bildgröße. */
const useBild = () => {
  const { width: b, height: h } = useVideoConfig();
  return { b, h, hoch: useFormat() === 'hoch', p: ([x, y]) => [x * b, y * h] };
};

/** Szene, die mit Schlag 0 beginnt und länge Schläge läuft. */
const Szene = ({ ab, laenge, children }) => (
  <Sequence from={Math.round(ab * 10)} durationInFrames={Math.round(laenge * 10)}>
    {children}
  </Sequence>
);

/** Motiv, das um seinen Standpunkt skaliert und gedreht wird. */
const Ding = ({ x, y, mass = 1, dreh = 0, spiegeln = 1, children }) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      transform: `rotate(${dreh}deg) scale(${mass * spiegeln}, ${mass})`,
    }}
  >
    {children}
  </div>
);

/** Motiv aus den Umgebungen ohne eigene Bewegung, box wie im Katalog der Bibliothek. */
const Bild = ({ name, box: [x, y, b, h] }) => (
  <Img
    src={staticFile(`umgebungen/objekte/${name}_nacht.svg`)}
    style={{ position: 'absolute', left: x, top: y, width: b, height: h }}
  />
);

/** Fliegende Figur, gedreht wird sie um ihre Körpermitte. */
const Springer = ({ name, licht }) => {
  const hoehe = hoeheVon(name, 900);
  return (
    <Figur
      frei
      name={name}
      ansicht="vorn"
      licht={licht}
      x={0}
      y={hoehe * 0.45}
      hoehe={hoehe}
      pose={{ ...poseFuerFrontal(name, 'sprung'), y: 0 }}
    />
  );
};

/** Szenenbild mit Fahrt; bis in Schlägen. Hoch- und Querformat dürfen eigene Ausschnitte haben. */
function Fahrt({ name, von, bis, laenge, hoch, bewegt, ohne }) {
  const punkte = ([x, y, hoehe], sek) => ({ sek, x, y, hoehe, gleichmaessig: true });
  const quer = [punkte(von, 0), punkte(bis, laenge * SCHLAG)];
  return (
    <Kamera quer={quer} hoch={hoch ? [punkte(hoch[0], 0), punkte(hoch[1], laenge * SCHLAG)] : quer}>
      <Umgebung name={name} bewegt={bewegt} ohne={ohne} />
    </Kamera>
  );
}

/** Goldenes Gitarrenkabel, das durch alle Szenen läuft und bei jedem Schlag ausschlägt wie eine Tonspur. */
function Kabel({ y, laut = 1 }) {
  const { b, h } = useBild();
  const t = useSekunde();
  const s = t / SCHLAG;
  const hub = 0.35 + 0.65 * Math.exp(-(s % 1) * 3.2);
  let d = '';
  for (let x = -40; x <= b + 40; x += 12) {
    const u = x / 1080;
    const lang = Math.sin(u * 3.1 + t * 5) * 90 + Math.sin(u * 1.7 - t * 3.3) * 60;
    const kurz = Math.sin(u * 47 - t * 31) * Math.sin(u * 6.5 + t * 9) * 85 * hub * laut;
    d += `${d ? 'L' : 'M'}${x} ${(y * h + lang + kurz).toFixed(1)}`;
  }
  return (
    <svg width={b} height={h} style={{ position: 'absolute', left: 0, top: 0 }}>
      <g fill="none" strokeLinejoin="round" strokeLinecap="round">
        <path d={d} stroke="#0b0b0d" strokeWidth={21} />
        <path d={d} stroke={FARBE.gold} strokeWidth={11} />
      </g>
    </svg>
  );
}

/* ---------- 1. Der Vulkan spuckt Instrumente ---------- */

const AUSWURF = [
  { name: 'gitarre-v', mitte: 185, ab: 0.4, ziel: [-0.15, 0.2], mass: 3.4 },
  { name: 'bierkrug', mitte: -35, ab: 0.9, ziel: [1.15, 0.62], mass: 6, still: [-35, -80, 85, 95] },
  { figur: 'rapfigur', ab: 1, ziel: [1.12, 0.12], mass: 1.1 },
  { name: 'trompete', mitte: 120, ab: 1.4, ziel: [1.1, -0.1], mass: 4 },
  { name: 'brezel', mitte: -30, ab: 1.7, ziel: [-0.2, 0.75], mass: 5, still: [-60, -75, 120, 90] },
  { name: 'mikro', mitte: 110, ab: 2.2, ziel: [0.95, 1.15], mass: 4.4 },
  { name: 'bass-stern', mitte: 160, ab: 2.6, ziel: [0.05, 1.2], mass: 3.6 },
];

function Vulkan() {
  const { b, h, hoch, p } = useBild();
  const s = useSchlag();
  const krater = hoch ? [b * 0.5, h * 0.4] : [b * 0.44, h * 0.42];
  const trommel = klemme((s - 2.8) / 1.2) ** 2.2;
  return (
    <AbsoluteFill>
      <Fahrt
        name="vulkaneifel_nacht"
        bewegt
        laenge={5.5}
        von={[960, 540, 1080]}
        bis={[700, 330, 430]}
        hoch={[
          [760, 540, 1080],
          [690, 330, 520],
        ]}
      />
      {/* Fichten im Vordergrund treten zur Seite */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const seite = i % 2 ? 1 : -1;
        const u = klemme(s / 3.2);
        return (
          <Ding
            key={i}
            x={b * (0.5 + seite * (0.2 + 0.13 * Math.floor(i / 2) + 0.75 * u ** 1.6))}
            y={h * 1.05}
            mass={5.2 + 1.3 * Math.floor(i / 2) + 3 * u}
          >
            <Bild name="fichte" box={[-50, -130, 100, 140]} />
          </Ding>
        );
      })}
      {AUSWURF.map(({ name, figur, mitte, ab, ziel, mass, still }, i) => {
        const u = klemme((s - ab) / 1.7);
        if (u <= 0 || u >= 1) return null;
        const [zx, zy] = p(ziel);
        const g = u ** 1.8;
        return (
          <Ding
            key={name ?? figur}
            x={mische(krater[0], zx, g)}
            y={mische(krater[1], zy, g) - h * 0.22 * Math.sin(Math.PI * u)}
            mass={mische(mass * 0.03, mass, g)}
            dreh={(i % 2 ? 1 : -1) * (40 + 420 * u)}
          >
            {figur ? (
              <Springer name={figur} licht="vulkaneifel_nacht" />
            ) : (
              <div style={{ position: 'absolute', top: -mitte }}>
                {still ? <Bild name={name} box={still} /> : <Element name={name} x={0} y={0} />}
              </div>
            )}
          </Ding>
        );
      })}
      {s >= 1.5 && (
        <Papier
          saat="kuh"
          grund={FARBE.gold}
          punkte={[
            [-0.1, 0.7],
            [1.1, hoch ? 0.66 : 0.6],
            [1.1, hoch ? 0.86 : 0.93],
            [-0.1, hoch ? 0.9 : 0.98],
          ].map(p)}
          lage={`translateX(${(1 - feder(s * SCHLAG - 0.5, 14, 20)) * b}px)`}
        >
          <Raster farbe={FARBE.gold} winkel={12} />
          {[0, 1, 2].map((i) => (
            <Ding
              key={i}
              x={b * (0.98 + (hoch ? 0.75 : 0.42) * i) - (s - 1.5) * 300}
              y={h * (hoch ? 0.87 : 0.93) - Math.abs(Math.sin((s + i * 0.5) * Math.PI)) * 45}
              mass={hoch ? 1.75 : 1.65}
              dreh={Math.sin((s + i * 0.5) * Math.PI) * 5}
            >
              <Element name="kuh" x={0} y={0} />
            </Ding>
          ))}
        </Papier>
      )}
      {s >= 2.5 && (
        <Papier
          saat="lauf"
          grund={FARBE.rot}
          punkte={[
            [-0.1, 0.03],
            [1.1, hoch ? 0.07 : 0.1],
            [1.1, hoch ? 0.27 : 0.42],
            [-0.1, hoch ? 0.24 : 0.36],
          ].map(p)}
          lage={`translateX(${(feder(s * SCHLAG - 2.5 * SCHLAG, 14, 20) - 1) * b}px)`}
        >
          <Raster farbe={FARBE.rot} winkel={-10} />
          {['schlagzeuger', 'gitarrist', 'bassistin', 'saengerin'].map((name, i) => (
            <Figur
              frei
              key={name}
              name={name}
              nach="rechts"
              x={b * (hoch ? 0.02 + 0.32 * i : 0.08 + 0.25 * i) + (s - 2.5) * 150}
              // Kleinere rücken höher, damit in jedem Fall Kopf und Schultern im Streifen stehen
              y={h * (hoch ? 0.45 : 0.75) - (hoch ? 700 : 780) * 0.5 * (1.12 - hoeheVon(name, 1))}
              hoehe={hoeheVon(name, hoch ? 700 : 780)}
              pose={gehen(s * 0.5 + i * 0.25)}
            />
          ))}
        </Papier>
      )}
      {/* Die Trommel fliegt auf die Kamera zu und wird zum Fenster ins Dorf */}
      {trommel > 0 && trommel < 1 && (
        <Ding
          x={mische(krater[0], b / 2, trommel)}
          y={mische(krater[1], h / 2, trommel)}
          mass={mische(0.3, 6.5, trommel)}
          dreh={360 * trommel}
        >
          <div style={{ position: 'absolute', top: -120 }}>
            <Element name="trommel" x={0} y={0} />
          </div>
        </Ding>
      )}
    </AbsoluteFill>
  );
}

/* ---------- 2. Mit dem Traktor durchs Dorf ---------- */

/** Haube, Kotflügel und Räder des Traktors, in dessen Einheiten: Das liegt vor der Person am Steuer. */
const VORDERTEIL =
  'path("M-180 -124L0 -121L24 -113L40 -121L66 -125L98 -122L116 -109L145 -80L210 -80L210 20L-180 20Z")';

/** Eine Badewanne mit Gast fliegt über das Dorf. Die Person ist unter dem Rand der Wanne abgedeckt. */
function Wanne() {
  const { b, h, hoch } = useBild();
  const s = useSchlag();
  const u = (s - 0.9) / 3;
  if (u < 0 || u > 1) return null;
  return (
    <Ausschnitt>
      <Ding
        x={b * mische(-0.35, 1.35, u)}
        y={h * (hoch ? 0.38 : 0.6) - h * 0.1 * Math.sin(Math.PI * u)}
        mass={hoch ? 2.1 : 1.7}
        dreh={-9 + 16 * u + 4 * Math.sin(s * Math.PI * 2)}
      >
        <div
          style={{
            position: 'absolute',
            left: -200,
            top: -400,
            width: 400,
            height: 310,
            overflow: 'hidden',
          }}
        >
          <Figur
            frei
            name="baerenfigur"
            ansicht="vorn"
            licht="raeume/backhaus_nacht"
            x={190}
            y={440}
            hoehe={270}
            pose={{ ...poseFuerFrontal('baerenfigur', 'jubel'), kopf: 7 * Math.sin(s * Math.PI) }}
          />
        </div>
        <Bild name="badewanne" box={[-130, -162, 260, 172]} />
      </Ding>
    </Ausschnitt>
  );
}

function Dorf() {
  const { b, h, hoch } = useBild();
  const s = useSchlag();
  const x = mische(b * 1.5, hoch ? -b * 0.45 : -b * 0.05, klemme(s / 4.8));
  const rumpeln = Math.abs(Math.sin(s * Math.PI)) * 18;
  const mass = hoch ? 2.5 : 2.55;
  const boden = h * (hoch ? 0.8 : 0.93);
  return (
    <AbsoluteFill>
      <Fahrt
        name="raeume/backhaus_nacht"
        laenge={5.5}
        von={[640, 560, 860]}
        bis={[1240, 500, 760]}
        hoch={[
          [560, 540, 1000],
          [1200, 540, 900],
        ]}
      />
      {/* Häuserzeile zieht vor dem Dorf vorbei, schneller als der Hintergrund */}
      {[0, 1, 2, 3].map((i) => (
        <Ding
          key={i}
          x={b * (-0.75 + 0.55 * i) + s * 260}
          y={h * (hoch ? 0.74 : 0.86)}
          mass={hoch ? 2.6 : 2.5}
        >
          {i % 2 ? (
            <Bild name="kirche" box={[-122, -372, 330, 382]} />
          ) : (
            <Bild name="haus" box={[-80, -150, 180, 160]} />
          )}
        </Ding>
      ))}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: boden - 70,
          width: b,
          height: h,
          background: '#0f1a12',
          borderTop: '7px solid #0b0b0d',
        }}
      />
      <Wanne />
      <Ausschnitt>
        {/* Die Sängerin sitzt zwischen Überrollbügel und Kotflügel: Traktor, Figur, dann die vordere Hälfte noch einmal */}
        <Ding x={x} y={boden - rumpeln} mass={mass} dreh={2.5 * Math.sin(s * Math.PI * 2)}>
          <Element name="traktor" x={0} y={0} />
          <Figur
            frei
            name="saengerin"
            licht="raeume/backhaus_nacht"
            x={84}
            y={-58}
            hoehe={235}
            pose={{
              ...poseFuer('saengerin', 'sitzen'),
              oberarm_nah: 48,
              unterarm_nah: 22,
              oberarm_fern: 150 + 14 * Math.sin(s * Math.PI * 2),
              unterarm_fern: 18,
              hand_form: 'offen',
              kiefer: 10,
              kopf: 6 * Math.sin(s * Math.PI),
            }}
          />
          <div style={{ position: 'absolute', clipPath: VORDERTEIL }}>
            <Element name="traktor" x={0} y={0} />
          </div>
        </Ding>
        {[0, 1].map((i) => (
          <Ding
            key={i}
            x={x + (560 + 330 * i) * (mass / 2)}
            y={boden + 20 - Math.abs(Math.sin((s + 0.3 + i / 2) * Math.PI)) * 70}
            mass={1.75}
            dreh={8 * Math.sin((s + i / 2) * Math.PI)}
          >
            <Element name="bock" x={0} y={0} />
          </Ding>
        ))}
      </Ausschnitt>
      {/* Strohballen rollt ganz vorn in die Gegenrichtung */}
      <Ding
        x={mische(-b * 0.4, b * 1.5, klemme((s - 1) / 2.6))}
        y={h * 0.92}
        mass={4.2}
        dreh={s * 150}
      >
        <div style={{ position: 'absolute', top: 60 }}>
          <Bild name="strohballen" box={[-110, -128, 235, 145]} />
        </div>
      </Ding>
      {/* Riesige Beine laufen quer durchs Bild, der Rest der Person passt nicht hinein */}
      {s > 2.7 && (
        <Ausschnitt breit={8}>
          <Figur
            frei
            name="festivalfigur"
            nach="rechts"
            licht="raeume/backhaus_nacht"
            x={b * mische(-0.45, 1.6, (s - 2.7) / 1.9)}
            y={h * 0.985}
            hoehe={hoch ? 4000 : 2500}
            pose={gehen((s - 2.7) * 0.55)}
          />
        </Ausschnitt>
      )}
    </AbsoluteFill>
  );
}

/* ---------- 3. Vier Räume auf einmal ---------- */

const RAEUME = [
  {
    name: 'kneipe',
    stand: [620, 945, 690],
    ab: 0,
    blick: [960, 1080],
    figur: 'bassistin',
    pose: 'faust',
    quer: {
      punkte: [
        [-0.03, -0.04],
        [0.56, -0.04],
        [0.49, 0.6],
        [-0.03, 0.54],
      ],
    },
    hoch: {
      stand: [620, 945, 610],
      punkte: [
        [-0.05, -0.03],
        [1.05, -0.03],
        [1.05, 0.25],
        [-0.05, 0.31],
      ],
    },
  },
  {
    name: 'grillhuette',
    stand: [1290, 1000, 720],
    ab: 1,
    blick: [960, 1080],
    figur: 'fotofigur',
    pose: 'jubel',
    quer: {
      punkte: [
        [0.5, -0.04],
        [1.03, -0.04],
        [1.03, 0.56],
        [0.44, 0.48],
      ],
    },
    hoch: {
      punkte: [
        [-0.05, 0.29],
        [1.05, 0.23],
        [1.05, 0.52],
        [-0.05, 0.54],
      ],
    },
  },
  {
    name: 'bushaltestelle',
    stand: [615, 960, 690],
    ab: 2,
    blick: [700, 1080],
    figur: 'blondfigur',
    pose: 'faust',
    quer: {
      punkte: [
        [0.46, 0.49],
        [1.03, 0.55],
        [1.03, 1.04],
        [0.4, 1.04],
      ],
    },
    hoch: {
      stand: [615, 960, 540],
      punkte: [
        [-0.05, 0.53],
        [1.05, 0.515],
        [1.05, 0.77],
        [-0.05, 0.74],
      ],
    },
  },
  {
    name: 'dorfgemeinschaftshaus',
    stand: [690, 955, 520],
    // Ausschnitt ohne die Seitenrampe der Bühne
    breite: 1250,
    ab: 3,
    blick: [680, 1080],
    figur: 'schlagzeuger',
    pose: 'sticks',
    quer: {
      punkte: [
        [-0.03, 0.5],
        [0.52, 0.56],
        [0.46, 1.04],
        [-0.03, 1.04],
      ],
    },
    hoch: {
      stand: [690, 985, 460],
      punkte: [
        [-0.05, 0.74],
        [1.05, 0.765],
        [1.05, 1.03],
        [-0.05, 1.03],
      ],
    },
  },
];

function Raeume() {
  const { b, h, hoch, p } = useBild();
  const s = useSchlag();
  const da = ({ ab }) => feder((s - ab) * SCHLAG, 15, 24);
  return (
    <AbsoluteFill>
      {/* Der erste Raum schlägt noch über dem Dorf ein, die Farbfläche kommt mit dem zweiten */}
      {s >= 1 && <Raster farbe={FARBE.lila} winkel={s * 6} />}
      {RAEUME.map((raum, i) => {
        if (s < raum.ab) return null;
        const { punkte } = raum[hoch ? 'hoch' : 'quer'];
        const von = i % 2 ? 1 : -1;
        return (
          <Papier
            key={raum.name}
            saat={raum.name}
            punkte={punkte.map(p)}
            lage={`translate(${von * b * 0.7 * (1 - da(raum))}px, 0) rotate(${von * (5 * (1 - da(raum)) + 0.5 * Math.sin(s * Math.PI))}deg)`}
          >
            <Raumbild {...raum} {...raum[hoch ? 'hoch' : 'quer']} punkte={punkte.map(p)} />
          </Papier>
        );
      })}
    </AbsoluteFill>
  );
}

/** Füllt das Vieleck mit einem Raum und fährt auf dessen Blickpunkt zu. Die Figur steht im Raum auf dem Boden. */
function Raumbild({ name, blick, punkte, ab, figur, pose, stand, breite = 1720 }) {
  const s = useSchlag();
  const [xs, ys] = [punkte.map((q) => q[0]), punkte.map((q) => q[1])];
  const [x1, x2] = [Math.min(...xs) - 20, Math.max(...xs) + 20];
  const [y1, y2] = [Math.min(...ys) - 20, Math.max(...ys) + 20];
  const [x, y, hoehe] = stand;
  const mass = Math.max((x2 - x1) / breite, (y2 - y1) / 964) * (1 + 0.06 * (s - ab));
  const lage = (mitte, von, bis, ganz) =>
    klemme((von + bis) / 2 - mitte * mass, bis - ganz * mass, von);
  return (
    <div
      style={{
        position: 'absolute',
        left: lage(blick[0], x1, x2, 1920),
        top: lage(blick[1], y1, y2, 1080),
        transform: `scale(${mass})`,
        transformOrigin: '0 0',
      }}
    >
      <Img
        src={staticFile(`umgebungen/raeume/${name}_nacht.svg`)}
        style={{ position: 'absolute', maxWidth: 'none', width: 1920, height: 1080 }}
      />
      <Figur
        name={figur}
        ansicht="vorn"
        licht={`raeume/${name}_nacht`}
        x={x}
        y={y}
        hoehe={hoeheVon(figur, hoehe)}
        pose={{ ...poseFuerFrontal(figur, pose), kopf: 4 * Math.sin(s * Math.PI) }}
      />
    </div>
  );
}

/* ---------- 4. Wald und Maar ---------- */

/** Wasserlinie von rechts nach links als Teil eines Pfads. */
const wellen = (b, y, s) =>
  Array.from({ length: 41 }, (_, i) => {
    const x = b * (1 - i / 40);
    return `L${x.toFixed(1)} ${(y + 7 * Math.sin(x / 38 + s * 4)).toFixed(1)}`;
  }).join('');

function Wald() {
  const { b, h, hoch, p } = useBild();
  const s = useSchlag();
  const welle = feder((s - 1.5) * SCHLAG, 10, 17);
  const auf = feder((s - 2) * SCHLAG, 7, 14);
  const oben = 1.15 - 0.62 * welle;
  // Das ganze Tier passt in die Bildbreite, die Wasserlinie liegt vor den Felsen
  const wasser = h * (hoch ? 0.76 : 0.84);
  const tierMass = hoch ? 1.12 : 1.9;
  const tierX = (hoch ? 262 : 470) + 12 * s;
  return (
    <AbsoluteFill>
      <Fahrt
        name="landschaften/buchenwald_nacht"
        bewegt
        laenge={5.5}
        von={[760, 560, 900]}
        bis={[1040, 420, 640]}
        hoch={[
          [820, 540, 1000],
          [1010, 460, 820],
        ]}
      />
      {/* Pilze schießen im Vordergrund hoch */}
      {['leuchtpilz-rot', 'leuchtpilz-violett', 'leuchtpilz-petrol'].map((name, i) => (
        <Ding
          key={name}
          x={b * [0.14, 0.86, 0.55][i]}
          y={h * (hoch ? 0.86 : 0.9)}
          mass={(hoch ? 1.9 : 1.8) * feder((s - 0.5 * i) * SCHLAG, 8, 18)}
        >
          <Element name={name} x={0} y={0} />
        </Ding>
      ))}
      {s >= 1.5 && (
        <Papier
          saat="maar"
          punkte={[
            [-0.06, oben + 0.05],
            [0.2, oben - 0.02],
            [0.5, oben + 0.04],
            [0.8, oben - 0.03],
            [1.06, oben + 0.03],
            [1.06, 1.1],
            [-0.06, 1.1],
          ].map(p)}
        >
          <Fahrt
            name="landschaften/maar_nacht"
            laenge={5.5}
            von={[1250, 860, 420]}
            bis={[1330, 860, 420]}
            hoch={[
              [1300, 860, 700],
              [1340, 860, 700],
            ]}
          />
        </Papier>
      )}
      {/* Das Ungeheuer taucht über den Bildrand des Maars hinaus auf */}
      {s >= 1.5 && (
        <>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              clipPath: `path("M0 0L${b} 0${wellen(b, wasser, s)}Z")`,
            }}
          >
            <Ausschnitt>
              <Ding
                x={tierX}
                y={wasser + Math.max(-4, 12 + 950 * (1 - auf))}
                mass={tierMass}
                dreh={1.5 * Math.sin(s * Math.PI)}
              >
                <Element name="ungeheuer" x={0} y={0} />
              </Ding>
            </Ausschnitt>
          </div>
          {/* Schaum, wo Hals und Buckel aus dem Wasser kommen */}
          <svg width={b} height={h} style={{ position: 'absolute', opacity: klemme(auf * 2 - 1) }}>
            {[
              [-45, 105],
              [237, 125],
              [460, 85],
            ].map(([mitte, breit], i) => (
              <g
                key={i}
                transform={`translate(${tierX + mitte * tierMass} ${wasser + 4}) scale(${tierMass * (1 + 0.05 * Math.sin(s * 6 + i))})`}
                fill="none"
                stroke="#d9e4d6"
                strokeLinecap="round"
              >
                <path
                  d={`M${-breit} 0q${breit * 0.4} 13 ${breit} 11q${breit * 0.6} 1 ${breit} -11`}
                  strokeWidth={5}
                />
                <path
                  d={`M${-breit * 1.15} 12q${breit * 0.7} 16 ${breit * 1.2} 13M${breit * 0.4} 25q${breit * 0.4} -3 ${breit * 0.75} -12`}
                  strokeWidth={3}
                />
              </g>
            ))}
          </svg>
        </>
      )}
      {/* Der Milan quert oben, das Gesicht des Ungeheuers bleibt frei */}
      <Ding
        x={mische(b * 1.2, b * 0.1, klemme((s - 2.4) / 1.9))}
        y={h * 0.13 + 40 * Math.sin(s * 4)}
        mass={3.4}
        dreh={-14}
      >
        <Element name="milan" x={0} y={0} />
      </Ding>
      {/* Aus dem Mond wird die Spiegelkugel, jemand reitet darauf */}
      {s >= 2.7 && (
        <Ding
          x={b * (hoch ? 0.6 : 0.8)}
          y={-900 + 900 * feder((s - 2.7) * SCHLAG, 8, 15)}
          mass={hoch ? 3.6 : 2.6}
          dreh={7 * Math.sin(s * 2.4)}
        >
          <Element name="spiegelkugel" x={0} y={0} />
          <Figur
            frei
            name="pinkfigur"
            ansicht="vorn"
            licht="landschaften/buchenwald_nacht"
            x={0}
            y={106}
            hoehe={105}
            pose={{
              ...poseFuerFrontal('pinkfigur', 'sitzen'),
              ...arme(poseFuerFrontal('pinkfigur', 'jubel')),
              mimik: 'lachen',
            }}
          />
        </Ding>
      )}
    </AbsoluteFill>
  );
}

/** Rollt groß durchs Bild und zieht die nächste Szene hinter sich auf. */
function Wischer({ children }) {
  const { b, h, hoch } = useBild();
  const s = useSchlag();
  const x = mische(-0.35, 1.45, klemme(s / 1.6)) * b;
  const hoehe = hoch ? 1500 : 1000;
  const boden = h * (hoch ? 0.9 : 0.96);
  return (
    <AbsoluteFill>
      <Papier
        saat="wisch"
        punkte={[
          [-60, -60],
          [x - 60, -60],
          [x + 60, h * 0.5],
          [x - 90, h + 60],
          [-60, h + 60],
        ]}
      >
        {children}
      </Papier>
      {/* Der Weg, auf dem sie rollt */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: boden - 26 + (h - boden + 60) * stufe(s, 1.5, 2),
          width: b,
          height: h,
          background: '#0f1a12',
          borderTop: '7px solid #0b0b0d',
        }}
      />
      {s < 1.8 && (
        <Ausschnitt breit={8}>
          <Figur
            frei
            name="elfe"
            nach="rechts"
            licht="landschaften/buchenwald_nacht"
            x={x}
            y={boden}
            hoehe={hoehe}
            pose={{
              ...rollen(x / (RADWEG * (hoehe / EINHEITEN))),
              kiefer: 14,
              oberarm_fern: 150,
              unterarm_fern: 20,
              kopf: -6,
            }}
          />
        </Ausschnitt>
      )}
    </AbsoluteFill>
  );
}

/* ---------- 5. Gesichter im halben Schlag ---------- */

const LAUT = [
  { name: 'saengerin', pose: 'singen', farbe: FARBE.lila },
  { name: 'grossauge', pose: 'jubel', farbe: FARBE.gold },
  { name: 'schlagzeuger', pose: 'sticks', farbe: FARBE.rot },
  { name: 'muff', farbe: FARBE.gruen },
  { name: 'gitarrist', pose: 'faust', farbe: FARBE.gold },
  { name: 'pinkfigur', pose: 'faust', farbe: FARBE.lila },
  { name: 'bassistin', pose: 'faust', farbe: FARBE.rot },
  { name: 'brillenfigur', pose: 'jubel', farbe: FARBE.gruen },
];

/** Abweichende Lage des Kopfs in der Höhe. */
const KOPF = { pinkfigur: 0.63, brillenfigur: 0.63, saengerin: 0.7, bassistin: 0.6 };

/**
 * Dinge, die zwischen den Gesichtern durchfliegen: ab in Schlägen, von und bis als [x in Anteilen, Abstand zur
 * freien Bahn]. Die Bahn liegt im Querformat über den Köpfen, im Hochformat zwischen den Feldern.
 */
const FLUG = [
  {
    name: 'brezel',
    box: [-60, -75, 120, 90],
    ab: 0.3,
    von: [-0.2, 0.04],
    bis: [1.2, 0],
    mass: 2.8,
  },
  {
    name: 'kaffeekanne',
    box: [-68, -126, 133, 141],
    ab: 1.1,
    von: [1.2, 0.02],
    bis: [-0.2, 0.03],
    mass: 2,
  },
  { name: 'wurst', box: [-38, -24, 76, 44], ab: 1.8, von: [-0.2, 0.05], bis: [1.2, 0], mass: 5 },
  { name: 'treckerreifen', ab: 2.3, von: [1.25, 0.05], bis: [-0.25, 0], mass: 1.8, mitte: -75 },
  {
    name: 'banane',
    box: [-100, -95, 215, 105],
    ab: 2.9,
    von: [-0.2, 0.05],
    bis: [1.2, 0],
    mass: 2,
  },
];

function Gesichter() {
  const { b, h, hoch, p } = useBild();
  const s = useSchlag();
  // Abwechselnd links/rechts (oder oben/unten) schlägt ein Gesicht ein und bleibt einen Schlag stehen
  const haelfte = hoch
    ? [
        [
          [-0.05, -0.03],
          [1.05, -0.03],
          [1.05, 0.46],
          [-0.05, 0.56],
        ],
        [
          [-0.05, 0.54],
          [1.05, 0.44],
          [1.05, 1.03],
          [-0.05, 1.03],
        ],
      ]
    : [
        [
          [-0.03, -0.05],
          [0.58, -0.05],
          [0.44, 1.05],
          [-0.03, 1.05],
        ],
        [
          [0.56, -0.05],
          [1.03, -0.05],
          [1.03, 1.05],
          [0.42, 1.05],
        ],
      ];
  const mitte = hoch
    ? [
        [0.5, 0.29],
        [0.5, 0.79],
      ]
    : [
        [0.25, 0.5],
        [0.76, 0.5],
      ];
  return (
    <AbsoluteFill>
      {LAUT.map(({ name, pose, farbe }, i) => {
        const alter = s - i * 0.5;
        if (alter < 0 || alter > 1.7) return null;
        const seite = i % 2;
        const [x, y] = p(mitte[seite]);
        const schlag = 1 + 0.3 * Math.exp(-alter * 9);
        const sitzt = name === 'grossauge';
        const hoehe = (hoch ? 2000 : 2150) + 200 * alter;
        // Kopfmitte: stehend bei rund 90 % der Körperhöhe, im Rollstuhl tiefer
        const kopf = sitzt ? 0.56 : (KOPF[name] ?? 0.73);
        return (
          <Papier
            key={name}
            saat={`g${i}`}
            grund={farbe}
            punkte={haelfte[seite].map(p)}
            lage={`translate(${x - b / 2}px, ${y - h / 2}px) scale(${schlag}) rotate(${(i % 3) - 1}deg) translate(${b / 2 - x}px, ${h / 2 - y}px)`}
          >
            <Raster farbe={farbe} winkel={30 * i} kraft={0.3} />
            {name === 'muff' ? (
              // Der Muff macht nicht mit
              <Muff
                bild="meckert_vorn"
                x={x}
                y={y + 270}
                mass={hoch ? 1.75 : 1.65}
                quetsch={1 + 0.03 * Math.sin(s * 9)}
                dreh={1.5 * Math.sin(s * 5)}
              />
            ) : (
              <Ding x={x} y={y + hoehe * kopf} dreh={0}>
                <Figur
                  frei
                  name={name}
                  ansicht="vorn"
                  x={0}
                  y={0}
                  hoehe={hoehe}
                  pose={{
                    ...poseFuerFrontal(name, pose),
                    kopf: (i % 2 ? -1 : 1) * 7 * Math.sin(s * Math.PI * 2),
                  }}
                />
              </Ding>
            )}
          </Papier>
        );
      })}
      <Ausschnitt>
        {FLUG.map(({ name, box, ab, von, bis, mass, mitte }, i) => {
          const u = (s - ab) / 1.3;
          if (u < 0 || u > 1) return null;
          const bahn = hoch ? 0.52 : 0.14;
          const [[x1, y1], [x2, y2]] = [von, bis].map(([x, y]) => p([x, bahn + y]));
          return (
            <Ding
              key={name}
              x={mische(x1, x2, u)}
              y={mische(y1, y2, u) - h * 0.03 * Math.sin(Math.PI * u)}
              mass={mass}
              dreh={(i % 2 ? -1 : 1) * 400 * u}
            >
              {box ? (
                <Bild name={name} box={[-box[2] / 2, -box[3] / 2, box[2], box[3]]} />
              ) : (
                <Element name={name} x={0} y={-mitte} />
              )}
            </Ding>
          );
        })}
      </Ausschnitt>
    </AbsoluteFill>
  );
}

/* ---------- 6. Alles wird ins Glutherz gesogen ---------- */

const FETZEN = [
  { name: 'raeume/kneipe_nacht', ab: 0, von: [-0.1, 0.1] },
  { name: 'landschaften/streuobstwiese_nacht', ab: 0.25, von: [1.1, 0.15] },
  { name: 'raeume/grillhuette_nacht', ab: 0.5, von: [1.05, 0.95] },
  { name: 'landschaften/maar_nacht', ab: 0.75, von: [-0.05, 0.9] },
  { name: 'raeume/backhaus_nacht', ab: 1.0, von: [0.5, 1.15] },
  { name: 'landschaften/buchenwald_nacht', ab: 1.25, von: [0.55, -0.15] },
];
const SOGDINGE = [
  ['traktor', 0.1, [-0.2, 0.5]],
  ['kuh', 0.3, [1.2, 0.6]],
  ['uhu', 0.6, [0.2, -0.2]],
  ['trommel', 0.8, [0.9, -0.2]],
  ['gitarre-v', 1.1, [0.1, 1.2]],
  ['bock', 1.3, [0.85, 1.2]],
];
/** Auch Leute geraten in den Sog, der Muff ungern. */
const SOGLEUTE = [
  ['fotofigur', 0.2, [1.15, 0.25]],
  ['muff', 0.55, [0.1, 1.15]],
  ['dreadfigur', 0.8, [-0.15, 0.3]],
  ['lederfigur', 1.1, [0.9, 1.25]],
];

function Sog() {
  const { b, h, p } = useBild();
  const s = useSchlag();
  const [mx, my] = [b / 2, h * 0.47];
  const puls = 1 + 0.16 * Math.exp(-(s % 1) * 4);
  return (
    <AbsoluteFill>
      <Fahrt
        name="landschaften/steinbruch_nacht"
        bewegt
        ohne="glutherz"
        laenge={4}
        von={[960, 420, 840]}
        bis={[960, 330, 330]}
        hoch={[
          [960, 420, 1000],
          [960, 340, 420],
        ]}
      />
      {FETZEN.map(({ name, ab, von }, i) => {
        const u = klemme((s - ab) / 1.5);
        if (s < ab || u >= 1) return null;
        const [x, y] = p(von);
        const g = u ** 1.7;
        const [fb, fh] = [820, 520];
        return (
          <div
            key={name}
            style={{
              position: 'absolute',
              left: mische(x, mx, g),
              top: mische(y, my, g),
              transform: `rotate(${(i % 2 ? 1 : -1) * (15 + 200 * g)}deg) scale(${mische(1.25, 0.02, g)})`,
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: -fb / 2 - 12,
                top: -fh / 2 - 12,
                padding: 12,
                background: '#efe8d2',
                border: '3px solid #0b0b0d',
              }}
            >
              <div style={{ position: 'relative', width: fb, height: fh, overflow: 'hidden' }}>
                <Img
                  src={staticFile(`umgebungen/${name}.svg`)}
                  style={{
                    position: 'absolute',
                    left: -52,
                    top: 0,
                    width: (fh * 16) / 9,
                    height: fh,
                  }}
                />
              </div>
            </div>
          </div>
        );
      })}
      {SOGDINGE.map(([name, ab, von], i) => {
        const u = klemme((s - ab) / 1.3);
        if (s < ab || u >= 1) return null;
        const [x, y] = p(von);
        const g = u ** 1.6;
        return (
          <Ding
            key={name}
            x={mische(x, mx, g)}
            y={mische(y, my, g)}
            mass={mische(2.8, 0.05, g)}
            dreh={(i % 2 ? 1 : -1) * 500 * g}
          >
            <Element name={name} x={0} y={60} />
          </Ding>
        );
      })}
      {SOGLEUTE.map(([name, ab, von], i) => {
        const u = klemme((s - ab) / 1.4);
        if (s < ab || u >= 1) return null;
        const [x, y] = p(von);
        const g = u ** 1.6;
        return (
          <Ding
            key={name}
            x={mische(x, mx, g)}
            y={mische(y, my, g)}
            mass={mische(1, 0.03, g)}
            dreh={(i % 2 ? -1 : 1) * 420 * g}
          >
            {name === 'muff' ? (
              <Muff bild="beleidigt_vorn" y={130} mass={1.1} />
            ) : (
              <Springer name={name} licht="landschaften/steinbruch_nacht" />
            )}
          </Ding>
        );
      })}
      <Ding x={mx} y={my} mass={mische(1.1, 2, klemme(s / 2.5)) * puls}>
        <Element name="glutherz" x={0} y={0} />
      </Ding>
    </AbsoluteFill>
  );
}

const HERZ = Array.from({ length: 48 }, (_, i) => {
  const w = (i / 48) * Math.PI * 2;
  return [
    16 * Math.sin(w) ** 3,
    -(13 * Math.cos(w) - 5 * Math.cos(2 * w) - 2 * Math.cos(3 * w) - Math.cos(4 * w)),
  ];
});

/** Das Herz platzt auf, dahinter liegt die Bühne. */
function Herzfenster({ children }) {
  const { b, h } = useBild();
  const s = useSchlag();
  const r = 6 + 190 * klemme(s / 1.1) ** 2;
  if (s > 1.1) return children;
  return (
    <Papier saat="herz" punkte={HERZ.map(([x, y]) => [b / 2 + x * r, h * 0.47 + y * r])}>
      {children}
    </Papier>
  );
}

/* ---------- 7. Alle auf die Bierbank, Schriftzug ---------- */

const BANK = [
  { name: 'elfe', ab: 1.9, quer: [-740, 0], hoch: [-345, 215] },
  { name: 'gitarrist', ab: 1.0, quer: [-505, -20], hoch: [-375, -20] },
  { name: 'schlagzeuger', ab: 1.1, quer: [-240, -20], hoch: [-190, -20] },
  { name: 'saengerin', ab: 1.2, quer: [0, -20], hoch: [0, -20] },
  { name: 'bassistin', ab: 1.3, quer: [240, -20], hoch: [190, -20] },
  { name: 'brillenfigur', ab: 1.8, quer: [480, -20], hoch: [440, -20] },
  { name: 'tollenfigur', ab: 2.2, steht: true, quer: [740, 0], hoch: [290, 215] },
];
const AUFSCHLAG = 1.5;
/** Ab hier ist die Band nicht mehr auf der Bühne, sondern in der Luft. */
const ABSPRUNG = 1;

/** Schlag, in dem der Muff ins Schlussbild fällt. */
const MUFF_AB = 2.4;

function Buehne() {
  const { b, h, hoch } = useBild();
  const s = useSchlag();
  const bodenY = h * (hoch ? 0.82 : 0.985);
  const titel = feder((s - AUFSCHLAG) * SCHLAG, 19, 21);
  const rums = Math.exp(-Math.max(0, s - AUFSCHLAG) * 3.2) * (s > AUFSCHLAG ? 1 : 0);
  const hoehe = hoch ? 600 : 560;
  const muffFall = klemme(((s - MUFF_AB) * SCHLAG) / 0.22) ** 2;
  const muffAlter = (s - MUFF_AB) * SCHLAG - 0.22;
  const sitzer = (vorn) =>
    BANK.filter(({ name }) => (name === 'elfe') === vorn).map(
      ({ name, ab, steht, quer, hoch: platzHoch }) => {
        const alter = (s - ab) * SCHLAG;
        if (alter < 0) return null;
        const [dx, dy] = hoch ? platzHoch : quer;
        const u = klemme(alter / 0.28);
        const plumps =
          alter > 0.28 ? Math.exp(-(alter - 0.28) * 9) * Math.sin((alter - 0.28) * 28) : 0;
        const x = vorn
          ? b / 2 + dx + Math.sign(dx) * b * 0.6 * (1 - stufe(alter, 0, 0.4))
          : b / 2 + dx;
        const pose = vorn || u < 1 ? 'jubel' : ab > 1.25 ? 'jubel' : 'sitzen';
        return (
          <Figur
            frei
            key={name}
            name={name}
            ansicht="vorn"
            licht="buehne_nacht"
            x={x}
            y={bodenY + dy - (vorn ? 0 : h * 0.55 * (1 - u) + 40 * plumps)}
            hoehe={hoeheVon(name, hoehe)}
            pose={{
              ...(vorn || steht ? {} : poseFuerFrontal(name, 'sitzen')),
              ...arme(poseFuerFrontal(name, pose)),
              mimik: 'lachen',
              kopf: 5 * Math.sin(s * Math.PI + dx) * klemme(6 - s),
            }}
          />
        );
      },
    );
  return (
    <AbsoluteFill style={{ background: '#0b1113' }}>
      <AbsoluteFill
        style={{
          transform: `translate(${rums * 16 * Math.sin(s * 40)}px, ${rums * 22 * Math.cos(s * 33)}px) scale(${1 + 0.02 * rums})`,
        }}
      >
        <Kamera
          quer={[
            { sek: 0, x: 960, y: 700, hoehe: 620 },
            { sek: AUFSCHLAG * SCHLAG, x: 960, y: 540, hoehe: 1080 },
          ]}
          hoch={[
            { sek: 0, x: 960, y: 640, hoehe: 800 },
            { sek: AUFSCHLAG * SCHLAG, x: 960, y: 540, hoehe: 1080 },
          ]}
        >
          <Umgebung name="buehne_nacht" bewegt band={s < ABSPRUNG} />
        </Kamera>
        {/* Herzen fliegen beim Aufschlag aus der Mitte */}
        <svg width={b} height={h} style={{ position: 'absolute' }}>
          {s > AUFSCHLAG &&
            Array.from({ length: 34 }, (_, i) => {
              const z = (n) => random(`herz-${i}-${n}`);
              const alter = (s - AUFSCHLAG) * SCHLAG;
              const w = z('w') * Math.PI * 2;
              const weg = (300 + 900 * z('v')) * (1 - Math.exp(-alter * 3));
              const farbe = [FARBE.rot, FARBE.gold, FARBE.lila][i % 3];
              return (
                <path
                  key={i}
                  d={`M${HERZ.map((q) => q.join(' ')).join('L')}Z`}
                  transform={`translate(${b / 2 + Math.cos(w) * weg} ${h * 0.3 + Math.sin(w) * weg * 0.8 + 160 * alter * alter}) rotate(${(z('d') - 0.5) * 120 * (1 + alter)}) scale(${1 + 1.6 * z('g')})`}
                  fill={farbe}
                  stroke="#0b0b0d"
                  strokeWidth={2.5}
                />
              );
            })}
        </svg>
        {/* Dunkler Boden vorn, damit Bank und Figuren ruhig stehen */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: bodenY - (hoch ? 130 : 90),
            bottom: 0,
            background: 'linear-gradient(#0f1a1200, #0f1a12 40%)',
          }}
        />
        <Ding
          x={b / 2}
          y={bodenY + h * 0.4 * (1 - feder((s - 0.5) * SCHLAG, 12, 20))}
          mass={hoch ? 3.6 : 4}
        >
          <Element name="biergarnitur" x={0} y={0} />
        </Ding>
        {sitzer(false)}
        {sitzer(true)}
        {/* Der Muff fällt zuletzt vor die Bank und bleibt schlecht gelaunt liegen */}
        {s >= MUFF_AB && (
          <Ausschnitt breit={3}>
            <Muff
              bild={s < MUFF_AB + 1.6 ? 'meckert_vorn' : 'beleidigt_vorn'}
              x={b / 2}
              y={h * (hoch ? 0.93 : 0.985) - h * 0.8 * (1 - muffFall)}
              mass={hoch ? 0.8 : 0.62}
              quetsch={
                1 - 0.35 * (muffFall < 1 ? 0 : Math.exp(-muffAlter * 7) * Math.cos(muffAlter * 24))
              }
              dreh={-25 * (1 - muffFall)}
            />
          </Ausschnitt>
        )}
      </AbsoluteFill>
      {s >= AUFSCHLAG && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            transform: `scale(${mische(2.6, 1, titel)}) rotate(${mische(-10, -2, titel)}deg)`,
          }}
        >
          <Papier
            saat="titel"
            grund={FARBE.gruen}
            punkte={(hoch
              ? [
                  [0.05, 0.17],
                  [0.95, 0.15],
                  [0.97, 0.395],
                  [0.03, 0.41],
                ]
              : [
                  [0.25, 0.06],
                  [0.75, 0.04],
                  [0.77, 0.47],
                  [0.23, 0.49],
                ]
            ).map(([x, y]) => [x * b, y * h])}
          >
            <AbsoluteFill style={{ background: FARBE.gruen }} />
            <Img
              src={staticFile('logos/wortmarke-weiss.svg')}
              style={
                hoch
                  ? { position: 'absolute', width: 900, left: 90, top: h * 0.28 - 235 }
                  : { position: 'absolute', width: 860, left: b / 2 - 430, top: h * 0.265 - 225 }
              }
            />
          </Papier>
        </div>
      )}
    </AbsoluteFill>
  );
}

/** Nur die Arme einer Pose, für Figuren, die dabei sitzen. */
const arme = (pose) =>
  Object.fromEntries(
    Object.entries(pose).filter(([teil]) => /^(kurz_)?(oberarm|unterarm|hand)/.test(teil)),
  );

/**
 * Vorspann für jeden Clip, eine Collage im Takt: Jede Szene reißt in die nächste auf, bevor sie zu Ende ist.
 * Länge: VORSPANN_DAUER.
 */
export function Vorspann() {
  const { hoch } = useBild();
  const { height: h, width: b } = useVideoConfig();
  const s = useSchlag();
  const weite = Math.hypot(b, h) * 0.56;
  const loch = (ab, dauer) => 60 + (weite - 60) * klemme((s - ab) / dauer) ** 1.8;
  return (
    <AbsoluteFill style={{ background: '#0b1113' }}>
      <Szene ab={SZENE.vulkan} laenge={5.2}>
        <Vulkan />
      </Szene>
      <Szene ab={SZENE.dorf} laenge={5.4}>
        <Loch x={b / 2} y={h / 2} r={loch(SZENE.dorf, 1.1)} saat="dorf">
          <Dorf />
        </Loch>
      </Szene>
      <Szene ab={SZENE.raeume} laenge={5.8}>
        <Raeume />
      </Szene>
      <Szene ab={SZENE.wald} laenge={5}>
        <Wischer>
          <Wald />
        </Wischer>
      </Szene>
      <Szene ab={SZENE.gesichter} laenge={4.6}>
        <Gesichter />
      </Szene>
      <Szene ab={SZENE.sog} laenge={3.8}>
        <Loch x={b / 2} y={h * 0.47} r={loch(SZENE.sog, 0.7)} saat="sog">
          <Sog />
        </Loch>
      </Szene>
      {s < SZENE.buehne + 0.3 && (
        <Kabel
          y={
            (hoch ? 0.6 : 0.68) +
            (hoch ? 0.37 : 0.27) * stufe(s, 15.6, 16.2) * (1 - stufe(s, 19.6, 20.2))
          }
        />
      )}
      <Szene ab={SZENE.buehne} laenge={VORSPANN_DAUER / SCHLAG - SZENE.buehne}>
        <Herzfenster>
          <Buehne />
        </Herzfenster>
      </Szene>
    </AbsoluteFill>
  );
}
