import { Muff } from '../Muff.jsx';
import { Flaeche } from '../danke-fuers-holz/helfer.jsx';
import { BM, KM } from './muffs.jsx';
import { muffmund } from './papier.jsx';
import * as R from './requisiten.jsx';
import { useSpiel } from './spiel.jsx';

/*
 * Die Rutsche unter der Wiese: aufgeschnittenes Rohr, darin Brühe, Urin, Häufchen und die beiden Muffs.
 * Alles liegt in Rohrkoordinaten: u = Weg entlang der Mitte, v = Abstand davon (-1 Decke, 1 Sohle), beides in Rohrradien.
 * Jede Kante ist eine Welle aus mehreren ungleichen Schwingungen und wandert mit der Zeit, nichts läuft parallel.
 */

const L = '#0b1113';
const FARBEN = {
  tief: '#4a290f',
  braun: '#7a4a1f',
  mittel: '#96602a',
  hell: '#bd8443',
  schaum: '#e6cd96',
  urin: '#d6ae2c',
  urinHell: '#f2dc78',
};
const TAU = Math.PI * 2;
/** Fester Zufall: immer derselbe Wert je Nummer */
const zufall = (n) => {
  const w = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return w - Math.floor(w);
};
const f1 = (z) => z.toFixed(1);
const rest = (a, b) => ((a % b) + b) % b;

/** Weiche Kurve durch Stützpunkte, nach Weglänge abgetastet */
function mittellinie(punkte, radius) {
  const fein = [];
  for (let i = 0; i < punkte.length - 1; i++) {
    const [a, b, c, d] = [-1, 0, 1, 2].map(
      (k) => punkte[Math.max(0, Math.min(punkte.length - 1, i + k))],
    );
    for (let s = 0; s < 40; s++) {
      const t = s / 40;
      fein.push(
        [0, 1].map(
          (k) =>
            0.5 *
            (2 * b[k] +
              (c[k] - a[k]) * t +
              (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t +
              (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t),
        ),
      );
    }
  }
  fein.push(punkte.at(-1));
  const weg = [0];
  for (let i = 1; i < fein.length; i++)
    weg.push(weg[i - 1] + Math.hypot(fein[i][0] - fein[i - 1][0], fein[i][1] - fein[i - 1][1]));
  const laenge = weg.at(-1) / radius;
  const punkt = (u) => {
    const ziel = Math.max(0, Math.min(laenge, u)) * radius;
    let i = weg.findIndex((w) => w >= ziel);
    i = Math.max(1, i);
    const t = (ziel - weg[i - 1]) / (weg[i] - weg[i - 1] || 1);
    return [0, 1].map((k) => fein[i - 1][k] + (fein[i][k] - fein[i - 1][k]) * t);
  };
  /** Ort zu (u, v); die Sohle liegt bei Fahrt nach links unten, in der Kurve außen */
  const ort = (u, v) => {
    const [x, y] = punkt(u);
    const [ax, ay] = punkt(u - 0.12);
    const [bx, by] = punkt(u + 0.12);
    const l = Math.hypot(bx - ax, by - ay) || 1;
    return [x + ((by - ay) / l) * v * radius, y - ((bx - ax) / l) * v * radius];
  };
  const winkel = (u) => {
    const [ax, ay] = punkt(u - 0.3);
    const [bx, by] = punkt(u + 0.3);
    return (Math.atan2(ay - by, ax - bx) * 180) / Math.PI;
  };
  return { laenge, ort, winkel };
}

const linie = (punkte) => punkte.map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L');

/** Oberfläche der Brühe: lange Dünung, kurze Wellen, einzelne steile Kämme */
const spiegel = (u, t) =>
  0.12 +
  0.15 * Math.sin(u * 1.13 - t * 5.1 + 0.6) +
  0.08 * Math.sin(u * 2.71 - t * 7.9 + 2.1) +
  0.035 * Math.sin(u * 6.3 - t * 12.7 + 0.3) -
  0.13 * Math.max(0, Math.sin(u * 0.83 - t * 4.2 + 1.9)) ** 5;

/** Fläche zwischen zwei Kanten oben(u) und unten(u) */
function schicht(bahn, von, bis, oben, unten) {
  const n = Math.ceil((bis - von) * 14);
  const us = Array.from({ length: n + 1 }, (_, i) => von + ((bis - von) * i) / n);
  return `M${linie([...us.map((u) => bahn.ort(u, oben(u))), ...us.reverse().map((u) => bahn.ort(u, unten(u)))])}Z`;
}
/** Strähne: an beiden Enden spitz, in der Mitte dick, die Breite schwankt */
const straehne = (bahn, von, bis, mitte, dick, n = 0) => {
  const breite = (u) => {
    const s = Math.max(0, Math.min(1, (u - von) / (bis - von)));
    return dick * Math.sin(Math.PI * s ** 0.8) * (0.8 + 0.3 * Math.sin(u * 5 + n * 2.4));
  };
  return schicht(
    bahn,
    von,
    bis,
    (u) => mitte(u) - breite(u),
    (u) => mitte(u) + breite(u) * 0.8,
  );
};

/** Freies Band entlang von Punkten in Pixeln, breite(s) mit s von 0 bis 1 */
function band(punkte, breite) {
  const a = [];
  const b = [];
  punkte.forEach(([x, y], i) => {
    const [px, py] = punkte[Math.max(0, i - 1)];
    const [nx, ny] = punkte[Math.min(punkte.length - 1, i + 1)];
    const l = Math.hypot(nx - px, ny - py) || 1;
    const w = breite(i / (punkte.length - 1));
    a.push([x - ((ny - py) / l) * w, y + ((nx - px) / l) * w]);
    b.push([x + ((ny - py) / l) * w, y - ((nx - px) / l) * w]);
  });
  return `M${linie([...a, ...b.reverse()])}Z`;
}
/** Strudel: eine Strähne, die sich einrollt */
const strudel = (x, y, r, start) =>
  band(
    Array.from({ length: 34 }, (_, i) => {
      const s = i / 33;
      const w = start + s * TAU * 1.45;
      return [
        x + Math.cos(w) * r * (1 - s * 0.86) * 1.5,
        y + Math.sin(w) * r * (1 - s * 0.86) * 0.7,
      ];
    }),
    (s) => r * 0.13 * Math.sin(Math.PI * Math.min(1, s * 0.9 + 0.08)),
  );
/** Spritzer: breite Zunge, die aus der Welle steigt, sich neigt und vorn zu einem Tropfen anschwillt */
const zunge = (x, y, weite, hoehe, r) =>
  band(
    Array.from({ length: 30 }, (_, i) => {
      const s = i / 29;
      return [x + weite * s ** 1.7, y - hoehe * Math.sin(s * Math.PI * 0.66) * 1.1];
    }),
    (s) =>
      r *
      (s < 0.74
        ? 0.5 + 2.1 * (1 - s / 0.74) ** 1.8
        : 0.5 +
          0.75 * Math.sin(((s - 0.74) / 0.26) * Math.PI) -
          0.5 * Math.max(0, (s - 0.9) / 0.1)),
  );
const Tropfen = ({ x, y, r, dreh, f, w }) => (
  <path
    d={`M${-r * 2.3} ${r * 0.1}Q${-r * 0.7} ${-r * 0.35} ${-r * 0.1} ${-r * 0.95}Q${r * 0.9} ${-r} ${r} ${r * 0.05}Q${r * 0.85} ${r * 1.02} ${-r * 0.1} ${r * 0.85}Q${-r * 0.8} ${r * 0.5} ${-r * 2.3} ${r * 0.1}Z`}
    transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(dreh)})`}
    fill={f}
    stroke={L}
    strokeWidth={w}
    strokeLinejoin="round"
  />
);

/** Mitgerissener Batzen: unregelmäßig, in Fließrichtung lang gezogen */
function Batzen({ x, y, r, dreh, n, w }) {
  const form = (g, dx = 0, dy = 0) =>
    `M${linie(
      Array.from({ length: 40 }, (_, i) => {
        const a = (i / 40) * TAU;
        const k =
          1 +
          0.12 * Math.sin(a * 2 + n) +
          0.09 * Math.sin(a * 3 + n * 2.3) +
          0.045 * Math.sin(a * 6 + n * 4.1);
        return [
          dx + Math.cos(a) * r * k * g * (1.5 + 0.25 * zufall(n)),
          dy + Math.sin(a) * r * k * g * 0.72,
        ];
      }),
    )}Z`;
  return (
    <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(dreh)})`}>
      <path d={form(1)} fill="#5e3818" stroke={L} strokeWidth={w} strokeLinejoin="round" />
      <path d={form(0.8, -r * 0.12, -r * 0.13)} fill="#8f5a2b" />
      <path
        d={`M${-r * 0.95} ${-r * 0.1}Q${-r * 0.7} ${-r * 0.5} ${-r * 0.1} ${-r * 0.48}Q${-r * 0.6} ${-r * 0.3} ${-r * 0.95} ${-r * 0.1}Z`}
        fill="#cf9454"
      />
      <path
        d={`M${r * 0.2} ${-r * 0.55}Q${r * 0.42} ${-r * 0.2} ${r * 0.25} ${r * 0.2}M${r * 0.85} ${-r * 0.3}Q${r * 1.02} 0 ${r * 0.85} ${r * 0.25}M${-r * 0.35} ${r * 0.05}Q${-r * 0.1} ${r * 0.28} ${r * 0.05} ${r * 0.3}`}
        fill="none"
        stroke={L}
        strokeWidth={w * 0.75}
        strokeLinecap="round"
      />
    </g>
  );
}

const BEUTE = [
  { art: 'Haufen', u: 0.5, mass: 0.68 },
  { art: 'Batzen', u: 1.35, mass: 0.16 },
  { art: 'Ente', u: 2.3, mass: 0.72 },
  { art: 'Batzen', u: 3.1, mass: 0.2 },
  { art: 'Haufen', u: 5.55, mass: 0.6 },
  { art: 'Batzen', u: 6.3, mass: 0.15 },
  { art: 'Gebiss', u: 7.3, mass: 0.55 },
  { art: 'Batzen', u: 8.1, mass: 0.22 },
  { art: 'Klorolle', u: 9.4, mass: 0.5 },
  { art: 'Batzen', u: 10.4, mass: 0.17 },
  { art: 'Haufen', u: 11.6, mass: 0.7 },
  { art: 'Batzen', u: 12.6, mass: 0.2 },
];

/**
 * punkte: Verlauf der Rohrmitte in Fließrichtung, radius: halber Durchmesser, zeit in Sekunden.
 * klein, breit: Stelle der Muffs (u). Sie schlingern, der Strom zieht an ihnen vorbei.
 */
export function Rutsche({ punkte, radius, zeit = 0, klein, breit, farbe = '#a83a46' }) {
  const { papier } = useSpiel();
  const bahn = mittellinie(punkte, radius);
  const { laenge, ort, winkel } = bahn;
  const t = zeit;
  const tinte = Math.max(3, radius * 0.024);
  const z = Math.min(1, laenge / 6);
  const tempo = 2.6;
  const oben = (u) => spiegel(u, t);
  const sohle = (u) => 0.97 + 0.02 * Math.sin(u * 3.1);
  const wand = (s, unruhe) => (u) =>
    s * (1 + unruhe * Math.sin(u * 1.7 + s) + unruhe * 0.6 * Math.sin(u * 4.3));
  const runde = laenge + 3;
  const treibt = (u0, eile = 1) => rest(u0 + t * tempo * eile, runde) - 1.5;

  // Aus Papier wechselt beim Sprechen der Mund, sonst bleiben sie beim Gähnen und beim Schreck
  const redet = (wer, miene) =>
    papier?.saetze.some(([w, , von, bis]) => w === wer && papier.t >= von && papier.t < bis)
      ? `${miene}-${muffmund(wer, papier) ?? 'zu'}_halb_links`
      : `${miene}_halb_links`;
  const muffs = [
    { figur: 'breider-muff', bild: redet(BM, 'gaehnt'), u: breit, g: 0.0043, sink: 0.52, p: 1.1 },
    { figur: undefined, bild: redet(KM, 'ertappt'), u: klein, g: 0.0043, sink: 0.46, p: 2.9 },
  ].map((m) => {
    const u = m.u + 0.1 * Math.sin(t * 2.3 + m.p);
    const v = oben(u) + m.sink + 0.05 * Math.sin(t * 5.7 + m.p);
    const [x, y] = ort(u, v);
    return { ...m, u, x, y, dreh: winkel(u) + 7 * Math.sin(t * 4.1 + m.p) };
  });

  const beute = BEUTE.map((b, i) => {
    const u = treibt(b.u * (runde / 13.4), 0.9 + zufall(i) * 0.12);
    const v = oben(u) + 0.13 + 0.05 * Math.sin(t * 6 + i * 2);
    const [x, y] = ort(u, v);
    return { ...b, i, u, x, y, dreh: winkel(u) + 26 * Math.sin(t * 3 + i * 2.2) };
  }).filter((b) => b.u > 0.1 && b.u < laenge - 0.1);

  // Spritzer an den Bugwellen der Muffs und an der Biegung
  const spritzer = muffs.flatMap((m, k) =>
    Array.from({ length: 5 }, (_, i) => {
      const n = k * 20 + i;
      const puls = 0.7 + 0.3 * Math.sin(t * 8 + n * 1.9);
      const bug = i < 3;
      const [x, y] = ort(
        m.u + (bug ? 0.86 + i * 0.2 : -0.95 - (i - 3) * 0.26) * (k ? 1 : 1.42),
        oben(m.u) + 0.42,
      );
      return {
        n,
        x,
        y,
        weite: (bug ? -1 : 1) * radius * (0.3 + zufall(n) * 0.35) * puls,
        hoehe: radius * (0.62 - i * 0.12 + zufall(n + 5) * 0.2) * puls * (bug ? 1 : 0.7),
        r: radius * (0.045 + zufall(n + 9) * 0.02),
        f: i % 3 === 1 ? FARBEN.urin : FARBEN.braun,
      };
    }),
  );
  const tropfen = Array.from({ length: 26 }, (_, i) => {
    const p = rest(zufall(i) + t * (0.9 + zufall(i + 40) * 0.5), 1);
    const u = rest(zufall(i + 7) * laenge + t * tempo * 0.4, laenge);
    const hoch = 0.18 + zufall(i + 13) * 0.55;
    const [x, y] = ort(u + p * 0.5, Math.max(-0.82, oben(u) - hoch * 4 * p * (1 - p)));
    return {
      i,
      x,
      y,
      r: radius * (0.022 + zufall(i + 21) ** 2 * 0.055),
      dreh: 180 + winkel(u) + (0.5 - p) * 80,
      f: [FARBEN.braun, FARBEN.urin, FARBEN.mittel][i % 3],
    };
  });

  const Ding = ({ art, i, x, y, mass, dreh }) => {
    const g = radius / 100;
    if (art === 'Batzen')
      return (
        <Flaeche>
          <Batzen x={x} y={y} r={mass * radius} dreh={dreh} n={i} w={tinte * 0.8} />
        </Flaeche>
      );
    const Zeichnung = R[art];
    return <Zeichnung x={x} y={y + 14 * g * mass} mass={mass * g} dreh={dreh} />;
  };
  const straehnen = Array.from({ length: 30 }, (_, i) => {
    const l = 0.8 + zufall(i + 3) * 1.9;
    const von = rest(zufall(i + 60) * runde + t * tempo * (0.8 + zufall(i + 2) * 0.5), runde) - 1.5;
    const tiefe = 0.1 + zufall(i + 31) * 0.62;
    const mitte = (u) =>
      oben(u) * (1 - tiefe) +
      tiefe * 0.95 +
      0.05 * Math.sin(u * 2.3 - t * 3 + i) +
      0.03 * Math.sin(u * 5.1 + i * 1.7);
    return {
      i,
      von: Math.max(0, von),
      bis: Math.min(laenge, von + l),
      mitte,
      dick: 0.014 + zufall(i + 17) * 0.034,
      f: [FARBEN.hell, FARBEN.tief, FARBEN.mittel, FARBEN.tief, FARBEN.schaum][i % 5],
    };
  }).filter((s) => s.bis - s.von > 0.3);
  /** Urin: mäandert, wird mal dick, mal fast nichts, und teilt sich */
  const urin = (versatz, stark) => [
    (u) =>
      oben(u) +
      0.26 +
      versatz +
      0.12 * Math.sin(u * 0.95 - t * 3.3 + versatz * 9) +
      0.05 * Math.sin(u * 2.9 - t * 5),
    (u) =>
      stark *
      (0.05 +
        0.045 * Math.sin(u * 1.4 - t * 2.7 + versatz * 5) +
        0.02 * Math.sin(u * 3.7 + versatz)),
  ];
  const urinband = ([m, b], k = 1, schub = 0) =>
    schicht(
      bahn,
      0,
      laenge,
      (u) => m(u) + schub - Math.max(0.004, b(u) * k),
      (u) => m(u) + schub + Math.max(0.004, b(u) * k),
    );
  const strom = urin(0, 1.25);
  const arm = urin(0.24, 0.6);
  const id = `kv-rutsche-${Math.round(radius)}`;
  const vorn = (u) =>
    oben(u) + 0.34 + 0.09 * Math.sin(u * 1.9 - t * 6.2 + 1) + 0.05 * Math.sin(u * 4.7 - t * 9);

  return (
    <>
      <Flaeche>
        <defs>
          <clipPath id={id}>
            <path d={schicht(bahn, 0, laenge, wand(-0.985, 0.012), wand(0.985, 0.012))} />
          </clipPath>
        </defs>
        {/* Rohr: außen Farbe mit Licht oben und Schatten unten, innen dunkel */}
        <path
          d={schicht(bahn, 0, laenge, wand(-1.24, 0.008), wand(1.24, 0.008))}
          fill={farbe}
          stroke={L}
          strokeWidth={tinte * 1.6}
          strokeLinejoin="round"
        />
        <path d={schicht(bahn, 0, laenge, () => 1.1, wand(1.21, 0.008))} fill="#6b2430" />
        <path d={straehne(bahn, 0.2, laenge * 0.96, () => -1.14, 0.03)} fill="#dc8a90" />
        <path
          d={schicht(bahn, 0, laenge, wand(-1, 0.012), wand(1, 0.012))}
          fill="#1a1210"
          stroke={L}
          strokeWidth={tinte * 1.3}
        />
        <g clipPath={`url(#${id})`}>
          {/* Rückwand: breite Schlieren von früher */}
          <path
            d={schicht(
              bahn,
              0,
              laenge,
              () => -1,
              (u) => -0.62 + 0.13 * Math.sin(u * 1.3) + 0.07 * Math.sin(u * 3.4 + 1),
            )}
            fill="#2c1d15"
          />
          {Array.from({ length: Math.round(laenge * 1.6) }, (_, i) => {
            const u = (i + zufall(i + 70) * 0.8) / 1.6;
            const l = 0.12 + zufall(i + 80) * 0.5;
            const [x, y] = ort(u, -1.02);
            return (
              <path
                key={i}
                d={`M${f1(x - radius * 0.16)} ${f1(y)}Q${f1(x - radius * 0.05)} ${f1(y + radius * 0.08)} ${f1(x - radius * 0.035)} ${f1(y + l * radius * 0.7)}Q${f1(x - radius * 0.07)} ${f1(y + l * radius)} ${f1(x)} ${f1(y + l * radius * 1.06)}Q${f1(x + radius * 0.07)} ${f1(y + l * radius)} ${f1(x + radius * 0.035)} ${f1(y + l * radius * 0.7)}Q${f1(x + radius * 0.05)} ${f1(y + radius * 0.08)} ${f1(x + radius * 0.2)} ${f1(y)}Z`}
                fill={i % 4 === 2 ? '#a88420' : '#5e3818'}
                stroke={L}
                strokeWidth={tinte * 0.7}
              />
            );
          })}
          {/* Hintere Welle, dann die Brühe selbst */}
          <path
            d={schicht(bahn, 0, laenge, (u) => spiegel(u + 0.55, t * 0.93) - 0.12, sohle)}
            fill={FARBEN.tief}
            stroke={L}
            strokeWidth={tinte}
          />
          <path
            d={schicht(bahn, 0, laenge, oben, sohle)}
            fill={FARBEN.braun}
            stroke={L}
            strokeWidth={tinte}
          />
          {/* Tiefe: dunkler Grund mit eigener Welle */}
          <path
            d={schicht(
              bahn,
              0,
              laenge,
              (u) => 0.7 + 0.1 * Math.sin(u * 1.6 - t * 3.9) + 0.04 * Math.sin(u * 4.4 - t * 6),
              () => 1,
            )}
            fill={FARBEN.tief}
          />
          <path d={urinband(strom)} fill={FARBEN.urin} />
          <path d={urinband(arm)} fill={FARBEN.urin} />
          <path d={urinband(strom, 0.3, -0.03)} fill={FARBEN.urinHell} />
          {straehnen.map((s) => (
            <path key={s.i} d={straehne(bahn, s.von, s.bis, s.mitte, s.dick, s.i)} fill={s.f} />
          ))}
          {/* Schaum am Wellenkamm, reißt immer wieder ab */}
          {Array.from({ length: Math.ceil(runde / 0.9) }, (_, i) => {
            const von = treibt(i * 0.9 + zufall(i + 90) * 0.5);
            const bis = von + 0.35 + zufall(i + 95) * 0.7;
            if (von < 0 || bis > laenge) return null;
            return (
              <path
                key={i}
                d={straehne(bahn, von, bis, (u) => oben(u) + 0.035, 0.028, i)}
                fill={FARBEN.schaum}
              />
            );
          })}
          {Array.from({ length: Math.round(5 * z) + 2 }, (_, i) => {
            const u = treibt(i * 2.1 + 1.1, 0.8);
            if (u < 0.3 || u > laenge - 0.3) return null;
            const [x, y] = ort(u, 0.52 + 0.12 * Math.sin(i * 3));
            return (
              <g key={i} transform={`rotate(${f1(winkel(u))} ${f1(x)} ${f1(y)})`}>
                <path
                  d={strudel(x, y, radius * (0.15 + zufall(i + 50) * 0.09), i - t * 3)}
                  fill={i % 2 ? FARBEN.schaum : FARBEN.hell}
                />
              </g>
            );
          })}
        </g>
      </Flaeche>
      {beute.map((b) => (
        <Ding key={b.i} {...b} />
      ))}
      <Flaeche>
        {spritzer.map((s) => (
          <path
            key={s.n}
            d={zunge(s.x, s.y, s.weite, s.hoehe, s.r)}
            fill={s.f}
            stroke={L}
            strokeWidth={tinte * 0.8}
            strokeLinejoin="round"
          />
        ))}
      </Flaeche>
      {muffs.map((m) => (
        <Muff
          key={m.p}
          figur={m.figur}
          bild={`tag/${m.bild}`}
          x={m.x}
          y={m.y}
          mass={m.g * radius}
          dreh={m.dreh}
        />
      ))}
      {/* Vordere Welle schwappt über alles, was mitschwimmt */}
      <Flaeche>
        <g clipPath={`url(#${id})`}>
          <path
            d={schicht(bahn, 0, laenge, vorn, sohle)}
            fill={FARBEN.mittel}
            stroke={L}
            strokeWidth={tinte}
          />
          <path
            d={schicht(
              bahn,
              0,
              laenge,
              (u) => vorn(u) + 0.13 + 0.05 * Math.sin(u * 2.6 - t * 4.4),
              () => 1,
            )}
            fill={FARBEN.braun}
          />
          <path
            d={schicht(
              bahn,
              0,
              laenge,
              (u) => 0.82 + 0.07 * Math.sin(u * 2.1 - t * 5) + 0.03 * Math.sin(u * 5.9),
              () => 1,
            )}
            fill={FARBEN.tief}
          />
          {Array.from({ length: Math.ceil(runde / 1.25) }, (_, i) => {
            const von = Math.max(0, treibt(i * 1.25 + zufall(i + 33) * 0.6, 1.15));
            const bis = Math.min(laenge, von + 0.6 + zufall(i + 36) * 1.1);
            if (bis - von < 0.3) return null;
            const tief = 0.05 + zufall(i + 38) * 0.3;
            return (
              <path
                key={i}
                d={straehne(
                  bahn,
                  von,
                  bis,
                  (u) => vorn(u) + tief + 0.03 * Math.sin(u * 3.3 + i),
                  0.018 + zufall(i + 44) * 0.026,
                  i,
                )}
                fill={[FARBEN.schaum, FARBEN.urin, FARBEN.hell, FARBEN.tief][i % 4]}
              />
            );
          })}
        </g>
        {tropfen.map((p) => (
          <Tropfen key={p.i} {...p} w={tinte * 0.6} />
        ))}
      </Flaeche>
    </>
  );
}
