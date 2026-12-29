import { Flaeche, feder, klemme, mische, stufe } from '../danke-fuers-holz/helfer.jsx';
import { F } from '../musikwettbewerb/bilder.jsx';
import { Kabine, Kloplatz, Leitung, ROHRFARBE } from './kulissen.jsx';
import { Breit, Klein } from './muffs.jsx';
import * as R from './requisiten.jsx';
import { Fahrt, useHoch, useSpiel } from './spiel.jsx';

/* Der Rohrtausch und seine Folgen: umstecken in der Höhle, Rohre quer durch die Erde, der Ruck in den Klos */

const L = '#0b1113';
const strich = { stroke: L, strokeWidth: 5, strokeLinejoin: 'round', strokeLinecap: 'round' };
const GANZ = [[0, 960, 540, 1080]];

/* ---------- In der Höhle ---------- */

/** Mitte des Rohrs n; im Hochformat stehen die Rohre enger und alles ist schmaler */
const rohrX = (n, hoch) => (hoch ? 750 + (n - 3) * 140 : 330 + (n - 3) * 330);
const ANSCHLUSS = 830;
const Schild = ({ x, y, n, mass }) => (
  <g transform={`translate(${x} ${y}) scale(${mass})`}>
    <path d="M-44 -42L42 -46L46 42L-42 46Z" fill="#002808" {...strich} />
    <text y={26} fontSize={74} fontFamily="Alata" textAnchor="middle" fill="#E9B628">
      {n}
    </text>
  </g>
);
const Dose = ({ n, x, mass }) => (
  <g transform={`translate(${x} ${ANSCHLUSS}) scale(${mass})`}>
    <path d="M-66 0L-54 78H54L66 0Z" fill={ROHRFARBE[n - 1]} {...strich} />
    <path d="M28 8L24 72H50L60 6Z" fill={ROHRFARBE[n - 1]} />
    <ellipse rx={68} ry={20} fill={ROHRFARBE[n - 1]} {...strich} />
    <ellipse rx={48} ry={12} fill={L} />
  </g>
);
/** Ort des losen Endes: gehoben, hinüber, hineingesteckt */
const weg = (t, [von, nach], heben, los, da) => {
  const h = stufe(t, heben, heben + 0.5) - stufe(t, da - 0.35, da);
  return [mische(von, nach, stufe(t, los, da - 0.2)), ANSCHLUSS - 6 - 130 * h];
};
/**
 * Drei an Vier, Vier an Sechs, Sechs an Drei; die Fünf bleibt. Jeder Schritt einzeln, mit Pause dazwischen.
 * Farbe und Schild gehören zum Klo oben, die Dose unten behält die Farbe ihres alten Rohrs.
 */
export const Tausch = () => {
  const { t } = useSpiel();
  const hoch = useHoch();
  const mass = hoch ? 0.6 : 1;
  const RX = (n) => rohrX(n, hoch);
  const enden = {
    3: weg(t, [RX(3), RX(4)], 0.9, 1.5, 2.9),
    4: weg(t, [RX(4), RX(6)], 0.3, 4, 5.4),
    5: [RX(5), ANSCHLUSS - 6],
    6: weg(t, [RX(6), RX(3)], 3.3, 6.2, 7.9),
  };
  const packt = t < 3.4 ? 3 : t < 5.8 ? 4 : 6;
  const [ex] = enden[packt];
  const kleinX = hoch ? (t < 8.2 ? ex - 92 : 830) : t < 8.2 ? Math.max(150, ex - 165) : 560;
  return (
    <Fahrt quer={GANZ} hoch={GANZ}>
      <Flaeche>
        <rect width={1920} height={1080} fill="#140f0d" />
        <path d="M0 0H1920V130Q1500 190 1100 150T300 170T0 140Z" fill="#3a2a1f" {...strich} />
        <path d="M0 800Q500 770 960 790T1920 780V1080H0Z" fill="#4a3524" {...strich} />
        <path
          d="M80 960h80M420 1010h60M900 980h90M1380 1020h70M1700 960h60"
          stroke="#6b4e36"
          strokeWidth={8}
          strokeLinecap="round"
        />
        {[3, 4, 5, 6].map((n) => (
          <Dose key={n} n={n} x={RX(n)} mass={mass} />
        ))}
        {[6, 4, 5, 3].map((n) => {
          const [x, y] = enden[n];
          const a = RX(n);
          return (
            <Leitung
              key={n}
              farbe={ROHRFARBE[n - 1]}
              breite={78 * mass}
              d={`M${a} -20V240C${a} ${430} ${x} ${y - 330} ${x} ${y - 90}V${y}`}
              muffen={[
                [a, 236],
                [x, y - 9],
              ]}
            />
          );
        })}
        {[3, 4, 5, 6].map((n) => (
          <Schild key={n} x={RX(n)} y={120} n={n} mass={mass} />
        ))}
      </Flaeche>
      <Breit
        tag={false}
        bild={t < 8.2 ? 'ratlos_halb_links' : 'gelangweilt_halb_links'}
        x={hoch ? 1110 : 1640}
        y={hoch ? 1035 : 1050}
        mass={hoch ? 0.38 : 0.62}
      />
      <Klein
        tag={false}
        bild="meckert_halb_rechts"
        x={kleinX}
        y={(hoch ? 960 : 1010) - 26 * Math.abs(Math.sin(t * 4.4))}
        mass={hoch ? 0.4 : 0.66}
      />
      <R.Haufen x={90} y={1050} mass={1.3} fliege />
    </Fahrt>
  );
};

/* ---------- Quer durch die Erde ---------- */

const [MX, MY, RAD] = [960, 545, 290];
const pol = (grad, r) => {
  const w = (grad * Math.PI) / 180;
  return [MX + r * Math.sin(w), MY - r * Math.cos(w)];
};
const OBEN = (n) => (n - 3.5) * 13.6;
/** Wo die Rohre nach dem Tausch enden: [Klo, Winkel, Abstand vom Boden, Ort, Tür, Schild rechts oder links] */
const ZIELE = [
  [1, 56, 0, 'Daun', 'leer', 1],
  [3, 96, 70, 'Flugzeug', 'cockpit', 1],
  [2, 142, 0, 'Hochzeit', 'fest', 1],
  [6, 196, 0, '?', 'dunkel', -1],
  [4, 258, 0, 'Lissabon', 'lissabon', -1],
];
/** Punkte der Kurve eines Rohrs vom Klo oben zu seinem Ende */
const kurve = ([n, grad, hoch]) => [
  pol(OBEN(n), RAD + 2),
  pol(OBEN(n) * 0.6, RAD * 0.25),
  pol(grad + (grad > 180 ? 24 : -24), RAD * 0.35),
  pol(grad, RAD + hoch + 2),
];
const punkt = (k, u) =>
  [0, 1].map(
    (i) =>
      (1 - u) ** 3 * k[0][i] +
      3 * (1 - u) ** 2 * u * k[1][i] +
      3 * (1 - u) * u ** 2 * k[2][i] +
      u ** 3 * k[3][i],
  );
const pfad = (k, bis = 1) =>
  Array.from({ length: 41 }, (_, i) => punkt(k, (i / 40) * bis))
    .map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`)
    .join('');

const klemmeX = (x) => Math.min(1420, Math.max(500, x));
const STERNE = Array.from({ length: 60 }, (_, i) => [
  (i * 397) % 1920,
  (i * 211 + (i % 7) * 60) % 1080,
  2 + (i % 3),
]);
const LAND = [
  [-62, 34],
  [40, 70],
  [128, 160],
  [182, 212],
  [238, 274],
];
const bogen = (a, b, r1, r2) => {
  const [p, q, s, u] = [pol(a, r1), pol(b, r1), pol(b, r2), pol(a, r2)];
  const gross = b - a > 180 ? 1 : 0;
  return `M${p}A${r1} ${r1} 0 ${gross} 1 ${q}L${s}A${r2} ${r2} 0 ${gross} 0 ${u}Z`;
};
/** Aufgeschnittene Erde: Meer und Land als Rinde, innen Gestein und ein glühender Kern */
const Erdkugel = () => (
  <g>
    <circle cx={MX} cy={MY} r={RAD} fill="#24508a" {...strich} strokeWidth={8} />
    {LAND.map(([a, b]) => (
      <path key={a} d={bogen(a, b, RAD, RAD - 34)} fill="#2f6b45" {...strich} />
    ))}
    <circle cx={MX} cy={MY} r={RAD - 34} fill="#5a4130" {...strich} />
    <circle cx={MX} cy={MY} r={RAD - 90} fill="#46301f" />
    <circle cx={MX} cy={MY} r={RAD - 160} fill="#33221a" />
    <circle cx={MX} cy={MY} r={74} fill="#a83a1c" {...strich} />
    <circle cx={MX - 6} cy={MY - 6} r={44} fill="#ef8b2c" />
  </g>
);
const Flugzeug = () => (
  <g fill="#e9e4d2" {...strich}>
    <path d="M40 -52L96 -150L128 -146L104 -46Z" fill="#E42441" />
    <path d="M-150 -20Q-146 -64 -84 -66H96L150 -116L166 -112L146 -36Q140 -8 96 -6H-104Q-148 -4 -150 -20Z" />
    <path d="M-20 -30L70 44L98 40L52 -30Z" fill="#b9c4c4" />
    <path d="M-132 -44L-104 -46V-30L-146 -28Z" fill="#7fb2c9" />
  </g>
);
/** Häuser von Lissabon mit roten Dächern, Standpunkt unten in der Mitte */
const Haeuser = () => (
  <g {...strich}>
    <path d="M-150 8V-66H-96V8Z" fill="#f3ead2" />
    <path d="M-158 -64L-123 -96L-88 -64Z" fill="#c4562f" />
    <path d="M-98 8V-92H-46V8Z" fill="#8fb3d9" />
    <path d="M-104 -90L-72 -120L-40 -90Z" fill="#c4562f" />
    <path d="M50 8V-78H104V8Z" fill="#E9B628" />
    <path d="M42 -76L77 -108L112 -76Z" fill="#c4562f" />
    <path d="M-134 -46h16v18h-16ZM-82 -70h16v20h-16ZM68 -56h16v20h-16Z" fill="#24508a" />
  </g>
);
const Kirchlein = () => (
  <g {...strich}>
    <path d="M-60 6V-40H10V6Z" fill="#efe3c4" />
    <path d="M-68 -38L-26 -68L18 -38Z" fill="#39434a" />
    <path d="M8 6V-74H36V6Z" fill="#efe3c4" />
    <path d="M4 -72L22 -118L40 -72Z" fill="#39434a" />
  </g>
);
const Reisender = ({ n, ort: [x, y] }) => (
  <>
    <Flaeche>
      <circle cx={x} cy={y} r={62} fill="#f3ead2" {...strich} strokeWidth={9} />
    </Flaeche>
    <F n={n} licht="steiningen_tag" x={x} y={y + 54} basis={122} pose={{}} />
  </>
);
/**
 * mal 1: Aus kurzen Abflüssen werden Rohre quer durch die Erde. mal 2: Der Gast rauscht nach Lissabon.
 * mal 3: Auf demselben Rohr kommt der Mann aus Lissabon zurück.
 */
export const Globus = () => {
  const { t, mal } = useSpiel();
  const hoch = useHoch();
  const wachsen = mal === 1 ? stufe(t, 1, 3) : 1;
  const vier = kurve(ZIELE.at(-1));
  const fahrt = klemme((t - 0.2) / 1.8);
  const reisend = mal > 1 && fahrt < 1;
  return (
    <Fahrt quer={GANZ} hoch={GANZ}>
      <Flaeche>
        <rect width={1920} height={1080} fill="#0b1520" />
        {STERNE.map(([x, y, r]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="#e9e4d2" />
        ))}
      </Flaeche>
      <div
        style={{
          position: 'absolute',
          width: 1920,
          height: 1080,
          transformOrigin: '960px 540px',
          transform: hoch ? 'scale(0.54)' : undefined,
        }}
      >
        <Flaeche>
          <Erdkugel />
          {/* Das Dorf und die sechs Klos oben auf der Kugel */}
          <g transform={`translate(${pol(-42, RAD)}) rotate(-42)`}>
            <Kirchlein />
          </g>
          {ZIELE.map((ziel, i) => {
            const [n, grad, abstand, , tuer] = ziel;
            const auf = mal === 1 ? feder(t - 2.9 - i * 0.12) : 1;
            const [x, y] = pol(grad, RAD + abstand);
            if (t < 2.9 && mal === 1) return null;
            return (
              <g key={n} transform={`translate(${x} ${y}) rotate(${n === 3 ? 0 : grad})`}>
                {n === 4 && (
                  <g transform="scale(1.25)">
                    <Haeuser />
                  </g>
                )}
                {n === 1 && (
                  <g transform="translate(96 0) scale(.8)">
                    <Kirchlein />
                  </g>
                )}
                {n === 3 ? (
                  <g transform={hoch ? 'translate(30 30) scale(.7)' : 'translate(66 34)'}>
                    <Flugzeug />
                  </g>
                ) : (
                  <Kabine
                    n={n}
                    y={4}
                    mass={0.42 * Math.max(0.01, auf)}
                    innen={mal === 1 || n === 4 ? tuer : undefined}
                    auf={n === 4 && mal === 2 ? stufe(t, 1.9, 2.3) : 1}
                  />
                )}
              </g>
            );
          })}
          {[...ZIELE, [5, 0, 0]].map((ziel) => {
            const n = ziel[0];
            const k = kurve(ziel);
            const kurz = 0.11;
            const d = pfad(k, n === 5 ? kurz : mische(kurz, 1, wachsen));
            return <Leitung key={n} farbe={ROHRFARBE[n - 1]} breite={27} d={d} />;
          })}
          {[1, 2, 3, 4, 5, 6].map((n) => {
            const [x, y] = pol(OBEN(n), RAD);
            return (
              <g key={n} transform={`translate(${x} ${y}) rotate(${OBEN(n)})`}>
                <Kabine
                  n={n}
                  y={4}
                  mass={0.3}
                  rot={n === 5 || (n === 4 && reisend)}
                  dreh={mal === 1 && t > 1 && t < 3 ? 5 * Math.sin(t * 40 + n) : 0}
                />
              </g>
            );
          })}
          <g fontFamily="Alata" fontSize={44} fill="#fff">
            <text x={MX - 250} y={hoch ? 90 : 190} textAnchor={hoch ? 'middle' : 'end'}>
              Steiningen
            </text>
            {(mal > 1 || t > 3.2) &&
              ZIELE.map(([n, grad, abstand, name, , seite]) => {
                const [x, y] = pol(grad, RAD + abstand + (n === 3 ? 170 : 235));
                return (
                  <text
                    key={n}
                    x={hoch ? klemmeX(x) : x + (n === 3 ? 90 : 0)}
                    y={y + (n === 3 ? (hoch ? 120 : -120) : n === 4 && hoch ? 230 : 14)}
                    textAnchor={hoch ? 'middle' : seite > 0 ? 'start' : 'end'}
                  >
                    {name}
                  </text>
                );
              })}
          </g>
        </Flaeche>
        {reisend && (
          <Reisender
            n={mal === 2 ? 'buerger-5' : 'zahnputzer'}
            ort={punkt(vier, mal === 2 ? fahrt : 1 - fahrt)}
          />
        )}
      </div>
    </Fahrt>
  );
};

/* ---------- Der Ruck ---------- */

/** Eben noch ein Klo: Die Tür schlägt zu, alle Klos rucken, die Vier geht wieder auf und dahinter liegt Lissabon */
export const Ruck = () => {
  const { t } = useSpiel();
  const zu = 1 - stufe(t, 0.6, 0.85);
  const auf = stufe(t, 2.1, 2.5);
  const beben = t > 0.9 && t < 2 ? 1 : 0;
  return (
    <Fahrt quer={GANZ} hoch={GANZ}>
      <Kloplatz
        offen={t < 0.9 ? { 4: ['leer', zu] } : t > 2.1 ? { 4: ['lissabon', auf] } : {}}
        rot={beben ? [1, 2, 3, 4, 5, 6] : [5]}
        wackelt={Object.fromEntries(
          [1, 2, 3, 4, 5, 6].map((n) => [n, beben * 4.5 * Math.sin(t * 34 + n * 2.1)]),
        )}
      />
    </Fahrt>
  );
};
