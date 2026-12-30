import { Flaeche, feder, klemme, mische, stufe } from '../danke-fuers-holz/helfer.jsx';
import { F } from '../musikwettbewerb/bilder.jsx';
import { FUNDE, Kabine, Kloplatz, Leitung, ROHRFARBE } from './kulissen.jsx';
import { Breit, Klein } from './muffs.jsx';
import * as R from './requisiten.jsx';
import { Fahrt, huepf, useHoch, useSpiel } from './spiel.jsx';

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
/** Höhle mit weitem Rand, damit sie auch schräg im Bild noch alles füllt */
const Hoehle = () => (
  <g>
    <rect x={-700} y={-700} width={3320} height={2480} fill="#140f0d" />
    <path
      d="M-700 -700H2620V130Q2100 150 1920 130Q1500 190 1100 150T300 170T-700 140Z"
      fill="#3a2a1f"
      {...strich}
    />
    <path d="M-700 810Q500 770 960 790T2620 780V1780H-700Z" fill="#4a3524" {...strich} />
    <path
      d="M80 960h80M420 1010h60M900 980h90M1380 1020h70M1700 960h60"
      stroke="#6b4e36"
      strokeWidth={8}
      strokeLinecap="round"
    />
  </g>
);
/** Vier Rohre mit Schild am Klo und Dose am Boden; enden: { n: [x, y] } */
const Rohre = ({ enden, hoch }) => {
  const mass = hoch ? 0.6 : 1;
  const RX = (n) => rohrX(n, hoch);
  return (
    <g>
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
    </g>
  );
};

/** Noch passt alles; dann steckt der kleine Muff die Drei an die Vier */
export const TauschAnfang = () => {
  const { t, satz } = useSpiel();
  const hoch = useHoch();
  const u = t - satz(1) + 0.6;
  const RX = (n) => rohrX(n, hoch);
  const enden = {
    3: weg(u, [RX(3), RX(4)], 0.9, 1.5, 2.9),
    4: weg(u, [RX(4), RX(4)], 0.3, 1.5, 9),
    5: [RX(5), ANSCHLUSS - 6],
    6: [RX(6), ANSCHLUSS - 6],
  };
  const [ex] = enden[3];
  return (
    <Fahrt quer={GANZ} hoch={GANZ}>
      <Flaeche>
        <Hoehle />
        <Rohre enden={enden} hoch={hoch} />
      </Flaeche>
      <Breit
        tag={false}
        bild="gelangweilt_halb_links"
        x={hoch ? 1110 : 1640}
        y={hoch ? 1035 : 1050}
        mass={hoch ? 0.38 : 0.62}
      />
      <Klein
        tag={false}
        bild="meckert_halb_rechts"
        x={hoch ? ex - 92 : Math.max(150, ex - 165)}
        y={(hoch ? 960 : 1010) - (u > 0 ? 26 * Math.abs(Math.sin(t * 4.4)) : 0)}
        mass={hoch ? 0.4 : 0.66}
      />
      <R.Haufen x={90} y={1050} mass={1.3} fliege />
    </Fahrt>
  );
};

/** Danach: Drei, Vier und Sechs liegen über Kreuz, die Fünf ist geblieben */
export const TauschEnde = () => {
  const hoch = useHoch();
  const RX = (n) => rohrX(n, hoch);
  const enden = Object.fromEntries(
    [
      [3, 4],
      [4, 6],
      [5, 5],
      [6, 3],
    ].map(([von, nach]) => [von, [RX(nach), ANSCHLUSS - 6]]),
  );
  return (
    <Fahrt quer={GANZ} hoch={GANZ}>
      <Flaeche>
        <Hoehle />
        <Rohre enden={enden} hoch={hoch} />
        <Bogen x={hoch ? 880 : 1290} y={hoch ? 1050 : 1035} mass={hoch ? 0.42 : 0.75} dreh={74} />
      </Flaeche>
      <Breit
        tag={false}
        bild="ratlos_halb_links"
        x={hoch ? 1110 : 1640}
        y={hoch ? 1035 : 1050}
        mass={hoch ? 0.38 : 0.62}
      />
      <Klein
        tag={false}
        bild="selbstzufrieden_halb_rechts"
        x={hoch ? 830 : 560}
        y={hoch ? 960 : 1010}
        mass={hoch ? 0.4 : 0.66}
      />
      <R.Haufen x={90} y={1050} mass={1.3} fliege />
    </Fahrt>
  );
};

/** Mundbilder, wenn der kleine in Fahrt ist */
const IN_FAHRT = ['meckert_vorn', 'laut_a', 'ertappt_vorn'];

/** Loses Bogenstück */
const Bogen = ({ x, y, mass = 1, dreh = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${dreh}) scale(${mass})`}>
    <Leitung
      farbe={ROHRFARBE[0]}
      breite={74}
      d="M-70 40V0Q-70 -70 0 -70H60"
      muffen={[
        [-70, 34],
        [56, -70, 90],
      ]}
    />
  </g>
);
/** Pömpel als Taktstock, Griff unten bei 0/0 */
export const Poempel = ({ x, y, mass, dreh }) => (
  <g transform={`translate(${x} ${y}) rotate(${dreh}) scale(${mass})`}>
    <path d="M-9 20L-7 -210H7L9 20Z" fill="#c99a5b" {...strich} />
    <path d="M2 14V-206H7L9 14Z" fill="#8f6838" />
    <path d="M-62 -290Q-60 -214 -16 -206H16Q60 -214 62 -290Z" fill="#c1272f" {...strich} />
    <path d="M20 -288Q22 -224 4 -208H16Q56 -216 58 -288Z" fill="#8a1a24" />
    <ellipse cy={-290} rx={62} ry={15} fill="#e2525a" {...strich} />
    <ellipse cy={-290} rx={44} ry={8} fill="#5c1019" />
  </g>
);
/** Rohr, das in Schleifen durch die Höhle peitscht: wild 0 bis 1 */
const schlinge = (n, t, a, ziel, wild, breit) => {
  const punkte = Array.from({ length: 49 }, (_, i) => {
    const s = i / 48;
    const huelle = Math.sin(Math.PI * s) ** 0.8 * wild;
    const w = 2 * Math.PI * (1.6 * s + 0.21 * n) + t * (n % 2 ? 2.6 : -2.2);
    return [
      mische(a, ziel[0], stufe(s, 0, 1)) + huelle * breit * Math.sin(w),
      mische(240, ziel[1], s) + huelle * 170 * Math.cos(w * 1.1 + n),
    ];
  });
  const [p, q] = punkte.slice(-2);
  return {
    d: `M${a} -400V240${punkte.map(([x, y]) => `L${x.toFixed(1)} ${y.toFixed(1)}`).join('')}`,
    ende: [...q, (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI - 90],
  };
};
/** Gestrick aus Rohr: Maschen in den Farben der Rohre */
const Gestrick = ({ x, y, mass, t }) => (
  <g transform={`translate(${x} ${y}) scale(${mass})`} fill="none" strokeLinecap="round">
    {[0, 1, 2].flatMap((r) =>
      [0, 1, 2, 3, 4, 5].map((i) => {
        const farbe = ROHRFARBE[[2, 3, 5][r]];
        const d = `M${i * 62 - 26} ${r * 52 + 5 * Math.sin(t * 6 + i)}L${i * 62} ${r * 52 + 46}L${i * 62 + 26} ${r * 52 + 5 * Math.sin(t * 6 + i)}`;
        return (
          <g key={`${r}${i}`} strokeLinejoin="round">
            <path d={d} stroke={L} strokeWidth={34} />
            <path d={d} stroke={farbe} strokeWidth={25} />
          </g>
        );
      }),
    )}
  </g>
);
const FAECHER = ['halb_rechts', 'vorn', 'halb_links', 'halb_rechts', 'vorn'];
/**
 * Der Redeschwall: Der kleine Muff dirigiert mit dem Pömpel, die Rohre schlagen Schleifen, das Bild kippt.
 * Der breide sitzt daneben und versteht nichts; um seinen Kopf kreisen die Nummern. Zuletzt fällt ein Bogen auf ihn.
 */
export const Wirbel = () => {
  const { t, satz } = useSpiel();
  const hoch = useHoch();
  const mass = hoch ? 0.6 : 1;
  const strickt = t >= satz(3) - 0.05;
  const klonk = satz(3) + 4.7;
  // Es wird mit jedem Satz wilder
  const wild = mische(0.35, 1, stufe(t, 0, satz(2)));
  const [bx, by, bm] = hoch ? [1110, 1035, 0.38] : [1600, 1050, 0.62];
  const takt = t * 2.3;
  const sprung = strickt ? 0 : huepf(takt % 1, 0.8, hoch ? 60 : 110);
  const lauf = Math.sin(t * 1.25);
  const kx = strickt ? (hoch ? 850 : 700) : (hoch ? 850 : 720) + lauf * (hoch ? 70 : 210);
  const ky = (hoch ? 960 : 1010) - sprung;
  const km = hoch ? 0.42 : 0.72;
  const kipp = 7 * wild * Math.sin(t * 1.9 + 0.6);
  const fallend = klemme((t - klonk + 0.35) / 0.35);
  const federt = t > klonk ? huepf(t - klonk, 0.5, 40) : 0;
  return (
    <Fahrt quer={GANZ} hoch={GANZ}>
      <div
        style={{
          position: 'absolute',
          width: 1920,
          height: 1080,
          transformOrigin: '960px 620px',
          transform: `rotate(${t > klonk - 0.4 ? 0 : kipp}deg)`,
        }}
      >
        <Flaeche>
          <Hoehle />
          {[3, 4, 5, 6].map((n) => (
            <Dose key={n} n={n} x={rohrX(n, hoch)} mass={mass} />
          ))}
          {[5, 6, 4, 3].map((n) => {
            const a = rohrX(n, hoch);
            const farbe = ROHRFARBE[n - 1];
            if (n === 5)
              return (
                <Leitung
                  key={n}
                  farbe={farbe}
                  breite={78 * mass}
                  d={`M${a} -400V${ANSCHLUSS - 6}`}
                  muffen={[
                    [a, 236],
                    [a, ANSCHLUSS - 15],
                  ]}
                />
              );
            const mitte = rohrX(4.4, hoch);
            const weite = hoch ? 200 : 460;
            const ziel = [
              mitte + weite * Math.sin(t * (1.3 + n * 0.13) + n * 2.1),
              600 + 130 * Math.sin(t * 2.1 + n * 1.7),
            ];
            const { d, ende } = schlinge(n, t, a, ziel, wild, hoch ? 120 : 260);
            return (
              <Leitung key={n} farbe={farbe} breite={78 * mass} d={d} muffen={[[a, 236], ende]} />
            );
          })}
          {[3, 4, 5, 6].map((n) => (
            <Schild key={n} x={rohrX(n, hoch)} y={120} n={n} mass={mass} />
          ))}
        </Flaeche>
        <Breit
          tag={false}
          bild={t > klonk ? 'ertappt_vorn' : 'ratlos_vorn'}
          x={bx}
          y={by}
          mass={bm}
          quetsch={t > klonk ? 1 - 0.2 * Math.exp(-(t - klonk) * 6) : 1}
        />
        <Flaeche>
          {/* Die Nummern kreisen um seinen Kopf */}
          {t < klonk - 0.4 &&
            [3, 4, 6].map((n, i) => {
              const w = t * 2.4 + (i * 2 * Math.PI) / 3;
              return (
                <Schild
                  key={n}
                  x={bx + 330 * bm * Math.cos(w)}
                  y={by - 455 * bm + 70 * bm * Math.sin(w)}
                  n={n}
                  mass={bm * (0.95 + 0.25 * Math.sin(w))}
                />
              );
            })}
          {fallend > 0 && (
            <Bogen
              x={bx + 10}
              y={mische(by - 1000 * bm, by - 330 * bm, fallend ** 2) - federt}
              mass={bm * 1.15}
              dreh={-20 + 200 * (1 - fallend) + federt * 0.4}
            />
          )}
        </Flaeche>
        {!strickt && (
          <Flaeche>
            <Poempel
              x={kx + 175 * km}
              y={ky - 130 * km}
              mass={km * 1.05}
              dreh={20 + 58 * Math.sin(t * 7.2)}
            />
          </Flaeche>
        )}
        <Klein
          tag={false}
          bild={`meckert_${strickt ? 'vorn' : FAECHER[Math.floor(takt) % FAECHER.length]}`}
          x={kx}
          y={ky}
          mass={km}
          dreh={(strickt ? 4 : 13) * Math.sin(t * 5.1)}
          zu="ertappt"
          laute={IN_FAHRT}
        />
        {strickt && (
          <Flaeche>
            <Gestrick x={kx - 155 * km} y={ky - 28 * km} mass={km} t={t} />
            {[-1, 1].map((s) => (
              <Leitung
                key={s}
                farbe={ROHRFARBE[s < 0 ? 0 : 1]}
                breite={34 * km}
                d={`M${kx + s * 330 * km} ${ky - (150 + 50 * Math.sin(t * 11 + s)) * km}L${kx - s * 90 * km} ${ky - 5 * km}`}
              />
            ))}
          </Flaeche>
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
        funde={FUNDE.tag}
        offen={t < 0.9 ? { 4: ['leer', zu] } : t > 2.1 ? { 4: ['lissabon', auf] } : {}}
        rot={beben ? [1, 2, 3, 4, 5, 6] : [5]}
        wackelt={Object.fromEntries(
          [1, 2, 3, 4, 5, 6].map((n) => [n, beben * 4.5 * Math.sin(t * 34 + n * 2.1)]),
        )}
      />
    </Fahrt>
  );
};
