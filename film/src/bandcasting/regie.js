/*
 * Regie im Film „Bandcasting“: Nummer der Einstellung (ab 0) → Teil → Werte zur Zeit t in Sekunden ab dem Schnitt.
 * Figuren, Muffs und Bauteile fragen ihren Eintrag mit useRegie ab; ohne Eintrag leben sie von selbst (leben.jsx).
 * x, y, dreh kommen zum Ort hinzu, mass wird multipliziert, fort blendet aus.
 */
const { sin, cos, abs, max, min, exp, floor, PI } = Math;
const lin = (t, a, b) => min(1, max(0, (t - a) / (b - a)));
/** Weich von 0 bis 1 */
const weg = (t, a, b) => {
  const u = lin(t, a, b);
  return u * u * (3 - 2 * u);
};
/** Von 0 bis 1 mit kleinem Überschwung */
const feder = (t, ab, tempo = 5) =>
  t < ab ? 0 : 1 - exp(-(t - ab) * tempo) * cos((t - ab) * tempo * 1.9);
/** Fällt von 0 bis 1 und prallt zweimal ab */
const fall = (t, ab, dauer = 0.45) => {
  const u = (t - ab) / dauer;
  if (u <= 0) return 0;
  if (u < 1) return u * u;
  if (u < 1.6) return 1 - 0.12 * (1 - ((u - 1.3) / 0.3) ** 2);
  return u < 1.9 ? 1 - 0.03 * (1 - ((u - 1.75) / 0.15) ** 2) : 1;
};
/** Zittern mit abklingender Kraft */
const bebt = (t, ab, kraft, tempo = 6) =>
  t < ab ? 0 : kraft * exp(-(t - ab) * tempo) * sin((t - ab) * 70);
/** Nicken ab einer Sekunde, 0 bis 1 */
const nick = (t, ab = 0, takt = 1.1) => (t < ab ? 0 : 0.5 - 0.5 * cos((t - ab) * takt * 2 * PI));
const nickt =
  (ab, takt = 1.1, kraft = 1) =>
  (t) => ({ nickt: kraft * nick(t, ab, takt) });
/** Ein kurzer Klang als Wort: springt auf, zittert, geht */
const wort =
  (ab, bis, x = 0) =>
  (t) => ({
    x,
    fort: t < ab || t > bis,
    mass: feder(t, ab, 10),
    dreh: bebt(t, ab, 4),
  });
const fest = (werte) => () => werte;
const schnitte = (quer, hoch) => fest({ quer: { schnitte: quer }, hoch: { schnitte: hoch } });
const wege = (quer, hoch = quer) => {
  const f = (w) => ({ wege: w.map(([sek, x, y, hoehe]) => ({ sek, x, y, hoehe })) });
  return fest({ quer: f(quer), hoch: f(hoch) });
};
/** Die Schaufel holt aus und wirft, einmal in 1,3 Sekunden */
const schaufelt = (t) => {
  const u = (t % 1.3) / 1.3;
  const schwung = u < 0.45 ? weg(u, 0, 0.45) : 1 - weg(u, 0.45, 0.62);
  return {
    pose: { oberarm_links: 24 + 44 * schwung, unterarm_links: 104 - 40 * schwung },
    wippt: 14 * schwung,
  };
};
const rudert = (t) => ({
  pose: {
    oberarm_links: 128 + 22 * sin(t * 9),
    oberarm_rechts: 128 + 22 * sin(t * 9 + 2.4),
  },
  wippt: 10 * sin(t * 6),
});
/** Jury meldet sich nacheinander */
const meldet = (ab) => (t) => ({ arme: feder(t, ab, 6) });
const JURY_HEBT = {
  buergermeister: meldet(0.25),
  spiegelfigur: meldet(0.5),
  sickelzahn: meldet(0.8),
  pfauenfigur: meldet(1.0),
};
/** Der Kran setzt etwas in die Kugel: herab, los, zurück */
const setztAb = {
  kran: (t) => ({
    haken: -210 + 210 * weg(t, 0, 0.9) - 170 * weg(t, 1.15, 2.2),
    greift: t < 1 ? 1 : 0,
  }),
  neu: (t) => ({ y: -470 + 210 * weg(t, 0, 0.9) + 260 * fall(t, 1, 0.4) }),
  kugel: (t) => ({ dreh: bebt(t, 1.4, 1.4, 5) }),
  volk: fest({ wippt: 1.5 }),
};
/** Die Kapelle auf dem Rücken des Wals spielt träge */
const TRAEGE = fest({ takt: 1.7 });
const treibt =
  (p, hoch = 14) =>
  (t) => ({ y: hoch * sin(t * 1.9 + p), x: 9 * sin(t * 1.1 + p), dreh: 3 * sin(t * 1.4 + p) });
/** Zwei Töne von Grimmgurke */
const TON_1 = 0.45;
const TON_2 = 1.35;

export const REGIE = {
  /* ---------- 1. Die Postflut ---------- */
  0: { kommissar: schaufelt, pinkfigur: rudert, 'schwall-flut': fest({ tempo: 0.9 }) },
  1: { laptop: (t) => ({ zahl: `4.${312 + floor(t * 9)}` }) },
  2: { kommissar: schaufelt, 'schwall-s2': fest({ tempo: 0.9 }) },
  3: { pinkfigur: (t) => ({ y: 330 * (weg(t, 0.15, 0.6) - feder(t, 1.15, 6)) }) },
  5: {
    lehrer: nickt(0.5),
    handwerkerin: nickt(0.75),
    saengerin: nickt(0.15),
    schlagzeuger: nickt(0.35),
    bassistin: nickt(0.6),
    pinkfigur: nickt(0.9),
  },
  /* ---------- 2. Der Plan der Muffs ---------- */
  6: { muff: (t) => ({ x: 26 * weg(t, 0.7, 0.85) - 26 * weg(t, 1.6, 1.75) }) },
  7: { kamera: schnitte([[5.2, [950, 650, 400]]], [[5.2, [950, 600, 560]]]) },
  8: { paeckchen: (t) => ({ my: 1 - 0.16 * weg(t, 0.5, 4.4), mx: 1 + 0.05 * weg(t, 0.5, 4.4) }) },
  9: { muff: (t) => ({ dreh: 3 * sin(t * 2.2), x: 5 * sin(t * 1.3) }) },
  11: {
    kamera: wege(
      [
        [0, 960, 690, 340],
        [3.3, 960, 676, 200],
      ],
      [
        [0, 960, 690, 520],
        [3.3, 960, 680, 330],
      ],
    ),
    'breider-muff': (t) => ({
      bild: abs(t - 1.2) < 0.09 || abs(t - 2.5) < 0.12 ? 'eingenickt_vorn' : 'gelangweilt_vorn',
    }),
  },
  12: {
    muff: (t) => ({ bild: t < 0.5 ? 'ratlos_halb_rechts' : 'selbstzufrieden_halb_rechts' }),
  },
  13: {
    brief: (t) => {
      const u = weg(t, 0.35, 1.35);
      return {
        x: 110 * u,
        y: -120 * sin(PI * 0.62 * u),
        dreh: 200 * u,
        mass: 1 - 0.72 * u,
        fort: t > 1.45,
      };
    },
    muff: (t) => ({ x: 14 * weg(t, 0.1, 0.3) - 60 * weg(t, 1, 1.15) }),
  },
  /* ---------- 3. Ein faires Verfahren ---------- */
  16: { tafel: (t) => ({ my: 0.03 + 0.97 * feder(t, 0.1, 6) }) },
  17: {
    kamera: wege(
      [
        [0, 860, 560, 300],
        [0.8, 1200, 600, 300],
        [1.5, 900, 760, 300],
        [2.3, 1190, 800, 280],
      ],
      [
        [0, 960, 520, 560],
        [0.8, 1150, 600, 520],
        [1.5, 1000, 760, 520],
        [2.3, 1180, 800, 480],
      ],
    ),
  },
  19: {
    handwerkerin: nickt(1.35),
    gitarrist: nickt(0.75),
    saengerin: nickt(0.4),
    schlagzeuger: nickt(1.05),
    pinkfigur: nickt(1.65),
  },
  20: { saengerin: nickt(0, 0.8) },
  21: {
    'crew-3': (t) => ({ y: 520 * (1 - feder(t, 0.05, 6)), wippt: 7 * abs(sin(t * 5)) }),
    kamera: schnitte(
      [
        [4.6, [960, 640, 340]],
        [7.4, [960, 640, 520]],
      ],
      [
        [4.6, [960, 600, 560]],
        [7.4, [960, 630, 820]],
      ],
    ),
  },
  22: { 'crew-3': nickt(0.4, 1.2, 0.8) },
  /* ---------- 4. Die Castingshow ---------- */
  23: {
    kamera: wege(
      [
        [0, 980, 330, 420],
        [0.7, 980, 330, 420],
        [3, 960, 540, 1080],
      ],
      [
        [0, 1000, 330, 520],
        [0.7, 1000, 330, 520],
        [3, 1040, 540, 1080],
      ],
    ),
    volk: fest({ wippt: 2, je: 7 }),
  },
  24: {
    handwerkerin: (t) => {
      const schlag = t < 0.7 || t > 3.6 ? max(0, sin(t * 2 * PI * 2.4)) : 0;
      return { pose: { oberarm_nah: 104 + 22 * schlag, unterarm_nah: 26 + 34 * schlag } };
    },
  },
  25: {
    kamera: wege([
      [0, 960, 860, 440],
      [0.4, 960, 860, 440],
      [2.6, 960, 170, 300],
      [3, 960, 160, 290],
    ]),
  },
  26: {
    buergermeister: (t) => ({ pose: { unterarm_rechts: 20 + 22 * sin(t * 9) } }),
  },
  29: { volk: fest({ hebt: [1.4, 6.2] }) },
  30: { volk: fest({ nickt: 1.8, je: 10 }) },
  34: { traene: (t) => ({ y: 58 * weg(t, 0.3, 1.5), mass: 0.6 + 0.4 * weg(t, 0, 0.4) }) },
  35: Object.fromEntries(
    ['saengerin', 'gitarrist', 'schlagzeuger', 'bassistin'].map((n) => [
      n,
      (t) => ({
        pose: { kopf: 9 * sin(t * 2 * PI * 0.95) },
        gesicht: { blick_x: 0.6 * sin(t * 2 * PI * 0.95 + 0.3) },
      }),
    ]),
  ),
  /* ---------- 5. Gullykinder ---------- */
  37: {
    chat: (t) => ({ getippt: floor(lin(t, 0.35, 1.25) * 13), antwortet: t > 1.65 }),
  },
  38: {
    zug: (t) => ({
      x: 820 * (1 - weg(t, 0, 2.7)),
      y: t < 2.7 ? 5 * sin(t * 17) : bebt(t, 2.7, 6),
    }),
    volk: fest({ wippt: 1.2 }),
  },
  40: { wal: (t) => ({ wach: 0.05 + 0.6 * weg(t, 0.2, 0.7) }) },
  41: { laut: (t) => ({ text: t < 0.7 ? 'eins …' : 'eins, zwo …' }), wal: TRAEGE },
  42: {
    wal: TRAEGE,
    laut: (t) => ({ fort: t < 4.3, mass: feder(t, 4.3, 5), dreh: 2 * sin(t * 2) }),
    kamera: schnitte([[3, [720, 640, 680]]], [[3, [480, 640, 900]]]),
    volk: fest({ wippt: 0.8 }),
  },
  43: {
    wal: (t) => ({
      blaeht: weg(t, 0.1, 2.1) + (t > 1.8 ? 0.04 * sin(t * 50) : 0),
      mund: 0.4 + 0.6 * weg(t, 0, 0.3),
      wach: 0.9,
    }),
    sog: (t) => ({ sog: t * 420 }),
    blatt: (t) => ({
      x: 130 * lin(t, 0.2, 1.4) ** 2,
      y: 200 * weg(t, 0.2, 1.4),
      fort: t > 1.4,
      dreh: t * 300,
    }),
    volk: (t) => ({ x: 70 * weg(t, 0.3, 2.2) + 3 * sin(t * 40) }),
  },
  44: {
    fontaene: (t) => ({ my: 0.04 + 0.96 * feder(t, 0.12, 7), mx: 1 + 0.03 * sin(t * 30) }),
    wal: (t) => ({ y: bebt(t, 0.1, 12, 3), mund: 0.1, wach: 0.05, blaeht: 1 - weg(t, 0.1, 1.6) }),
    tropfen: (t) => ({ y: ((t * 900) % 780) + 0.01 }),
    volk: fest({ wippt: 3, je: 8 }),
  },
  45: { rinnt: (t) => ({ y: 34 * (t % 1.1) }) },
  48: { wal: TRAEGE },
  49: { ...JURY_HEBT },
  50: {
    kran: (t) => ({
      seilX: 46 * sin(t * 2.4) * (1 - weg(t, 1, 2.4)),
      haken: 90 * weg(t, 1.2, 2.6),
    }),
    wal: (t) => ({
      x: 46 * sin(t * 2.4) * (1 - weg(t, 1, 2.4)),
      y: 90 * weg(t, 1.2, 2.6),
      dreh: 5 * sin(t * 2.4 + 0.7) * (1 - weg(t, 1, 2.6)),
      mund: 0.05,
      wach: 1,
    }),
    volk: fest({ wippt: 1 }),
  },
  51: { schild: (t) => ({ zahl: t < 0.55 ? 0 : 1 }), handwerkerin: fest({ arme: 1 }) },
  53: {
    ungeheuer: (t) => ({ y: 7 * sin(t * 1.6), dreh: 1.2 * sin(t * 1.1) }),
  },
  /* ---------- 6. Grimmgurke ---------- */
  54: { dornen: (t) => ({ dreh: -90 * weg(t, 0.2, 0.8) + 90 * weg(t, 1.5, 2.1) }) },
  57: { chat: (t) => ({ getippt: floor(lin(t, 0.4, 1.3) * 13), antwortet: false }) },
  59: {
    fernseher: (t) => ({ x: 620 * (1 - weg(t, 0, 2.8)), y: t < 2.8 ? 3 * sin(t * 26) : 0 }),
    altenpfleger: (t) => ({
      x: 620 * (1 - weg(t, 0, 2.8)),
      wippt: t < 2.8 ? 6 * abs(sin(t * 7)) : 0,
    }),
    volk: fest({ nickt: 0.5 }),
  },
  61: {
    laut: (t) => ({
      text: t < TON_2 ? 'Dumm.' : 'Dumm. Dumm.',
      fort: t < TON_1,
      dreh: bebt(t, TON_1, 4) + bebt(t, TON_2, 5),
    }),
    videogitarre: (t) => ({ wippt: 5 * (exp(-max(0, t - TON_1) * 5) * (t > TON_1)) }),
    videosaenger: (t) => ({
      nickt: (t > TON_1 ? exp(-(t - TON_1) * 4) : 0) + (t > TON_2 ? exp(-(t - TON_2) * 4) : 0),
    }),
  },
  62: { video: (t) => ({ sinkt: weg(t, 0.3, 1.1) }) },
  64: {
    kamera: schnitte(
      [
        [2.6, [1130, 590, 330]],
        [7.35, [790, 590, 330]],
      ],
      [
        [2.6, [1070, 560, 560]],
        [7.35, [850, 560, 560]],
      ],
    ),
  },
  66: { kamera: schnitte([[3.6, [1530, 620, 270]]], [[3.6, [1530, 580, 430]]]) },
  67: Object.fromEntries(
    [
      ['buergermeister', 1.9, 13],
      ['sickelzahn', 9, 10],
      ['pfauenfigur', 9, 12],
      ['spiegelfigur', 1.4, 15],
    ].map(([n, bis, tempo]) => [
      n,
      (t) => {
        const lacht = 1 - weg(t, bis, bis + 0.3);
        return {
          wippt: 7 * lacht * abs(sin(t * tempo)),
          gesicht: { auf: 0.15 + 0.75 * lacht * (0.6 + 0.4 * sin(t * tempo * 1.3)) },
        };
      },
    ]),
  ),
  68: setztAb,
  /* ---------- 7. Probe im Postauto ---------- */
  69: { laut: (t) => ({ dreh: 2 * sin(t * 8), mass: 1 + 0.06 * abs(sin(t * 2 * PI)) }) },
  70: {
    kamera: schnitte(
      [
        [4.3, [800, 690, 340]],
        [6.9, [960, 720, 500]],
      ],
      [
        [4.3, [840, 700, 560]],
        [6.9, [930, 600, 1060]],
      ],
    ),
  },
  71: Object.fromEntries(
    Array.from({ length: 5 }, (_, i) => [
      `pfropf${i}`,
      (t) => ({
        y: -330 * (1 - fall(t, 0.15 + i * 0.28, 0.24)),
        dreh: 160 * (1 - weg(t, 0.15 + i * 0.28, 0.4 + i * 0.28)),
        fort: t < 0.15 + i * 0.28,
      }),
    ]),
  ),
  72: {
    'breider-muff': (t) => ({
      y: -260 * (1 - fall(t, 0.1, 0.42)),
      quetsch: 1 - 0.22 * (t > 0.52 ? exp(-(t - 0.52) * 5) * cos((t - 0.52) * 16) : 0),
    }),
    laut: wort(0.56, 9),
    muff: (t) => ({ x: -36 * weg(t, 0.5, 0.62) }),
  },
  73: {
    kamera: schnitte(
      [
        [2.6, [1160, 740, 330]],
        [4.6, [830, 740, 330]],
      ],
      [
        [2.6, [1080, 700, 620]],
        [4.6, [880, 700, 620]],
      ],
    ),
    'breider-muff': (t) => ({ quetsch: 1 + 0.03 * sin(t * 9) * exp(-abs(t - 0.4) * 3) }),
  },
  /* ---------- 8. Arsch zu buchen ---------- */
  74: { kamera: schnitte([[2.9, [390, 690, 320]]], [[2.9, [390, 640, 500]]]) },
  75: {
    zug: (t) => ({
      x: -1150 * (1 - weg(t, 0, 2.2)),
      y: t < 2.2 ? 5 * sin(t * 18) : bebt(t, 2.2, 7),
    }),
    volk: fest({ wippt: 1.2 }),
  },
  78: {
    buergermeister: (t) => (t < 0.45 ? { kleide: null } : {}),
  },
  80: {
    sofa: (t) => ({ art: t > 1.3 && t < 2.55 ? 'steht' : 'schaut' }),
    laut: (t) => ({ mass: feder(t, 1.32, 10), dreh: bebt(t, 1.32, 5, 3), x: bebt(t, 1.32, 14, 2) }),
    volk: (t) => ({ x: bebt(t, 1.36, 10, 3), je: 8 }),
  },
  81: { sofa: (t) => ({ art: t < 0.35 ? 'schaut' : 'isst' }) },
  82: { buergermeister: meldet(0.3) },
  83: setztAb,
  85: { volk: fest({ nickt: 1.8, je: 10 }) },
  /* ---------- 9. Update verfügbar ---------- */
  86: {
    brett: (t) => ({
      x: 34 * sin(t * 5.2) * (sin(t * 5.2) > 0 ? 1 : 0.6),
      dreh: 1.6 * sin(t * 5.2),
    }),
    laut: (t) => ({ dreh: 5 * sin(t * 10), mass: 0.9 + 0.18 * abs(sin(t * 5.2)) }),
  },
  87: {
    roboter: (t) => ({ x: 200 * (1 - weg(t, 0, 1)), y: -60 * (1 - weg(t, 0, 1)) }),
  },
  89: { laut: wort(0.45, 1.6) },
  90: {
    kamera: (t, { dauer }) => ({
      quer: {
        wege: [
          { sek: 0, x: 640, y: 330, hoehe: 360 },
          { sek: dauer, x: 1240, y: 760, hoehe: 360, gleichmaessig: true },
        ],
      },
      hoch: {
        wege: [
          { sek: 0, x: 640, y: 380, hoehe: 620 },
          { sek: dauer, x: 1220, y: 740, hoehe: 620, gleichmaessig: true },
        ],
      },
    }),
    brett: (t, { dauer }) => ({ streicht: 0.05 + 0.9 * (t / dauer) }),
  },
  93: { kamera: schnitte([[2.5, [1530, 620, 280]]], [[2.5, [1530, 580, 460]]]) },
  95: { telefon: (t) => ({ an: t < 0.35 }) },
  96: { ...JURY_HEBT },
  97: { neu: (t) => ({ y: 6 * bebt(t, 0, 1, 3) }) },
  /* ---------- 10. Die schweigende Mehrheit ---------- */
  98: {
    kommissar: (t) => ({ pose: { oberarm_links: 60 + 40 * feder(t, 3.0, 8) } }),
    paket: (t) => ({
      zu: true,
      x: 205 * (1 - weg(t, 3.0, 3.6)),
      y: -150 * (1 - fall(t, 3.05, 0.5)) - 130 * sin(PI * lin(t, 3.05, 3.55)),
      dreh: 17 * (1 - weg(t, 3.0, 3.6)),
    }),
    paketschatten: (t) => ({ fort: t < 3.1, mass: 0.4 + 0.6 * weg(t, 3.1, 3.6) }),
  },
  99: {
    paket: (t) => ({ zu: t < 0.55, x: t < 0.55 ? 8 * sin(t * 60) : 0 }),
    muff: (t) => ({
      fort: t < 0.55,
      y: 90 * (1 - feder(t, 0.55, 7)),
      mass: 0.6 + 0.4 * feder(t, 0.55, 7),
    }),
    'breider-muff': (t) => ({
      fort: t < 0.75,
      y: 90 * (1 - feder(t, 0.75, 5)),
      mass: 0.6 + 0.4 * feder(t, 0.75, 5),
    }),
    'schwall-platz': (t) => ({ fort: t < 0.55 || t > 1.7, y: 500 * lin(t, 0.55, 1.6) ** 2 - 120 }),
    volk: fest({ wippt: 1.5 }),
  },
  101: { kamera: schnitte([[2.6, [1040, 720, 560]]], [[2.6, [1010, 700, 900]]]) },
  104: {
    gitarre: (t) => ({ dreh: 2 * sin(t * 2.1) }),
    muff: (t) => ({ x: 22 * sin(t * 1.6), dreh: 4 * sin(t * 1.6) }),
    'breider-muff': (t) => ({ quetsch: 1 + 0.035 * sin(t * 2.4) }),
  },
  105: {
    fliege: (t) => ({
      x: 170 * cos(t * 2.6) + 40 * sin(t * 7),
      y: 70 * sin(t * 3.9) + 16 * sin(t * 13),
      dreh: 24 * sin(t * 5),
    }),
    'breider-muff': (t) => ({
      bild: t % 1.6 < 0.8 ? 'gelangweilt_halb_links' : 'gelangweilt_halb_rechts',
    }),
  },
  106: {
    buergermeister: (t) => ({
      pose: {
        unterarm_links: 118 + 14 * sin(t * 13),
        unterarm_rechts: 118 + 14 * sin(t * 13 + 1),
      },
    }),
  },
  107: {
    buerste: (t) => {
      const u = weg(t, 0.1, 2);
      return { x: -110 * (1 - u), y: 620 * (1 - u), dreh: 14 * sin(t * 9) };
    },
    kamera: wege(
      [
        [0, 740, 800, 520],
        [2.1, 860, 330, 520],
        [2.6, 900, 280, 500],
      ],
      [
        [0, 800, 760, 700],
        [2.1, 860, 350, 700],
        [2.6, 880, 340, 680],
      ],
    ),
  },
  108: {
    buergermeister: (t) => ({
      pose: { oberarm_links: 100 + 5 * sin(t * 16), unterarm_links: 118 + 10 * sin(t * 16) },
    }),
  },
  109: { sickelzahn: (t) => ({ wippt: 4 * abs(sin(t * 5)) }) },
  110: { spiegelfigur: (t) => ({ wippt: 9 * abs(sin(t * 7)) }) },
  111: {
    sickelzahn: (t) => ({ pose: { kopf: 9 * sin(t * 2.2) } }),
    pfauenfigur: (t) => ({ pose: { kopf: -9 * sin(t * 2.2) } }),
    spiegelfigur: (t) => ({ pose: { kopf: 9 * sin(t * 2.2) } }),
  },
  113: {
    kran: (t) => ({ haken: -190 * (1 - weg(t, 0, 0.9)) }),
    handwerkerin: (t) => ({ x: 420 * (1 - weg(t, 0.15, 0.7)), arme: feder(t, 0.55, 6) }),
  },
  /* ---------- 11. Kräftig schütteln ---------- */
  115: {
    kran: (t) => ({ haken: -120 * weg(t, 0.5, 1.4), greift: t < 0.35 ? 1 : 0 }),
    muff: (t) => ({ y: -360 * (1 - fall(t, 0.35, 0.4)) }),
    'breider-muff': (t) => ({ y: -380 * (1 - fall(t, 0.6, 0.45)) }),
    kugel: (t) => ({ dreh: bebt(t, 0.75, 1.5, 5) + bebt(t, 1.05, 2.6, 4) }),
  },
  116: {
    kran: (t) => ({ seilX: 34 * sin(t * 13) }),
    kugel: (t) => ({ x: 34 * sin(t * 13) + 6, dreh: -11 + 13 * sin(t * 13 + 0.5) }),
    striche: (t) => ({ x: 24 * sin(t * 13), fort: sin(t * 13) ** 2 < 0.1 }),
    wal: (t) => ({ y: 14 * sin(t * 15) }),
    fernseher: (t) => ({ x: 22 * sin(t * 11), dreh: 14 * sin(t * 12) }),
    sofa: (t) => ({ y: 18 * sin(t * 12 + 2), dreh: 9 * sin(t * 10) }),
    brett: (t) => ({ dreh: 7 * sin(t * 13 + 1) }),
    muff: (t) => ({ x: 26 * sin(t * 14), y: 20 * sin(t * 17), dreh: 26 * sin(t * 12) }),
    'breider-muff': (t) => ({
      x: 20 * sin(t * 12 + 2),
      y: 16 * sin(t * 15),
      dreh: 18 * sin(t * 11),
    }),
    volk: fest({ wippt: 2, je: 8 }),
  },
  117: {
    kamera: (t) => {
      const w = [{ sek: 0, x: 960 + 50 * sin(t * 6), y: 540 + 26 * sin(t * 8), hoehe: 940 }];
      return { quer: { wege: w }, hoch: { wege: w } };
    },
    brett: (t) => ({ x: 120 * sin(t * 3), y: 60 * cos(t * 3), dreh: 60 * sin(t * 2) }),
    wal: (t) => ({ x: 150 * sin(t * 2.6), y: 70 * sin(t * 4), dreh: 24 * sin(t * 2.6) }),
    sofa: (t) => ({ x: 130 * sin(t * 2.9 + 2), y: 90 * sin(t * 3.7), dreh: 40 * sin(t * 2.4) }),
    fernseher: (t) => ({
      x: 160 * sin(t * 3.3 + 1),
      y: 90 * cos(t * 3.1),
      dreh: 70 * sin(t * 2.2),
    }),
    roboter: (t) => ({ x: 160 * cos(t * 3), y: 130 * sin(t * 3), dreh: t * 220 }),
    muff: (t) => ({ x: 220 * sin(t * 3.8), y: 150 * cos(t * 3.4), dreh: t * 260 }),
    'breider-muff': (t) => ({ x: 180 * cos(t * 2.7), y: -120 * abs(sin(t * 3)), dreh: -t * 130 }),
    loeffel0: (t) => ({ x: 160 * sin(t * 4), y: 120 * cos(t * 4), dreh: t * 500 }),
    loeffel1: (t) => ({ x: 190 * cos(t * 3.4), y: 130 * sin(t * 4), dreh: -t * 420 }),
    loeffel2: (t) => ({ x: 170 * sin(t * 3.1 + 1), y: 140 * cos(t * 3.7), dreh: t * 460 }),
  },
  118: {
    krebs: (t) => ({ x: 130 * (1 - weg(t, 0.1, 0.45)), dreh: t > 0.45 ? 5 * sin(t * 30) : 0 }),
    laut: wort(0.45, 9, -40),
    muff: (t) => ({
      x: t > 0.45 ? 6 * sin(t * 45) : 0,
      bild: t < 0.45 ? 'ertappt_vorn' : 'und_ich_vorn',
    }),
  },
  119: {
    volk: fest({ wippt: 2, klatscht: 1, je: 10 }),
    laut: (t) => ({ dreh: 5 * sin(t * PI * 2), y: -12 * abs(sin(t * PI * 2)) }),
  },
  120: {
    kran: (t) => ({ riss: t > 0.45, seilX: bebt(t, 0.45, 10) }),
    kugel: (t) => ({ riss: t > 0.45, y: 16 * weg(t, 0.45, 0.5), x: bebt(t, 0.45, 10) }),
    laut: wort(0.45, 9, -40),
    kamera: (t) => ({
      quer: {
        wege: [{ sek: 0, x: 960 + bebt(t, 0.45, 8), y: 430 + bebt(t, 0.46, 8), hoehe: 430 }],
      },
      hoch: {
        wege: [{ sek: 0, x: 960 + bebt(t, 0.45, 8), y: 470 + bebt(t, 0.46, 8), hoehe: 880 }],
      },
    }),
  },
  122: {
    knall: (t) => ({ knall: max(0.001, 1.15 * feder(t, 0.02, 9) * (1 - weg(t, 0.25, 0.7))) }),
    splitter: (t) => ({ flug: 1.25 * (1 - exp(-t * 4.5)) }),
    ...Object.fromEntries(
      [
        ['brett', -330, 40, -50],
        ['wal', 290, -120, 20],
        ['sofa', -310, -220, -30],
        ['fernseher', 40, 30, -60],
        ['roboter', -160, 280, 70],
        ['muff', 180, 230, 90],
        ['breider-muff', -40, -230, -60],
      ].map(([n, x, y, d]) => [
        n,
        (t) => {
          const u = exp(-t * 4);
          return {
            x: x * u,
            y: y * u + 60 * t * t * (n === 'roboter' ? 0 : 1),
            dreh: d * (u - 0.3 * t),
            mass: 0.55 + 0.45 * (1 - u),
          };
        },
      ]),
    ),
    kamera: (t) => {
      const w = [
        { sek: 0, x: 960 + bebt(t, 0, 24, 3), y: 540 + bebt(t, 0.01, 24, 3), hoehe: 1010 },
      ];
      return { quer: { wege: w }, hoch: { wege: w } };
    },
    volk: (t) => ({ y: bebt(t, 0, 14, 3), je: 10 }),
  },
  123: {
    wasser: (t) => ({ y: 260 * (1 - weg(t, 0, 0.8)) + 8 * sin(t * 4) }),
    wal: treibt(0, 24),
    sofa: treibt(1.4, 22),
    fernseher: treibt(2.6, 26),
    roboter: treibt(3, 10),
    muff: treibt(4, 30),
    'breider-muff': treibt(5, 22),
    volk: fest({ wippt: 2, je: 8 }),
  },
  124: {
    schild: (t) => ({ dreh: 9 * exp(-t * 1.3) * sin(t * 9) }),
    krebs: (t) => ({ x: 40 * (floor(t * 3) % 2) - 20, y: -8 * abs(sin(t * 3 * PI)) }),
  },
  /* ---------- 12. Dann spielen alle ---------- */
  125: {
    buergermeister: (t) => ({ y: 260 * (1 - feder(t, 0.3, 5)) }),
  },
  128: { volk: fest({ klatscht: 1, wippt: 3, je: 10 }) },
  129: {
    kamera: schnitte(
      [
        [3.05, [1160, 740, 340]],
        [5.1, [840, 740, 340]],
      ],
      [
        [3.05, [1080, 700, 640]],
        [5.1, [880, 700, 640]],
      ],
    ),
  },
  /* ---------- 13. Die Post von gestern ---------- */
  134: {
    'lage-s13b': (t) => ({ y: 520 * (1 - weg(t, 0, 1.8)) + 10 * sin(t * 5) }),
    'lage-s13bb': (t) => ({ y: 520 * (1 - weg(t, 0.15, 2)) + 10 * sin(t * 5 + 1) }),
    kommissar: (t) => ({ y: 470 * (1 - weg(t, 0, 1.8)) + 10 * sin(t * 5) }),
    'schwall-s13b1': (t) => ({ tempo: 1.1, fort: t < 0.7 }),
    'schwall-s13b2': (t) => ({ tempo: 1.1, fort: t < 0.7 }),
    volk: fest({ wippt: 3, je: 8 }),
  },
  135: {
    rund: (t) => ({ rund: weg(t, 0.1, 1.7) }),
    muff: (t) => ({ x: 9 * weg(t, 0.4, 1.8) * sin(t * 58) }),
    dampf: (t) => ({ fort: t < 1, mass: 0.96 + 0.06 * sin(t * 22) }),
  },
  136: {
    saengerin: (t) => ({ pose: { unterarm_links: 96 + 16 * sin(t * 9) } }),
  },
  137: {
    'schwall-s13e1': fest({ tempo: 1.2 }),
    'schwall-s13e2': fest({ tempo: 1.1 }),
    muff: (t) => ({
      x: 150 * exp(-t * 2.4) - 30 * t,
      y: -170 * exp(-t * 3) + 60 * t * t,
      dreh: -150 * t,
    }),
    'breider-muff': (t) => ({
      x: -160 * exp(-t * 2) + 20 * t,
      y: -300 * exp(-t * 2.4) + 30 * t * t,
      dreh: 60 * t,
    }),
    kamera: wege([
      [0, 960, 620, 760],
      [1, 960, 660, 940],
    ]),
  },
  138: {
    muff: (t) => ({ fort: t > 0.6, bild: 'beleidigt_vorn', x: t > 0.3 ? 5 * sin(t * 60) : 0 }),
    'breider-muff': (t) => ({ fort: t > 1.35, x: t > 1.1 ? 5 * sin(t * 60) : 0 }),
    puff: (t) => ({ alter: [t - 0.6, t - 1.35] }),
    laut: wort(0.6, 1.9),
    laut2: wort(1.35, 2.5, -40),
    fluse: (t) => ({
      x: 46 * sin(t * 1.7),
      y: 250 * weg(t, 1.5, 4),
      dreh: 40 * sin(t * 1.7),
      fort: t < 1.4,
    }),
  },
  139: {
    'lage-s13g': (t) => ({ y: 8 * sin(t * 1.6) }),
    'lage-s13g2': (t) => ({ y: 10 * sin(t * 1.6 + 1) }),
    wal: treibt(0, 12),
    oma: treibt(1, 14),
    lehrer: treibt(2, 14),
    'crew-3': treibt(3, 14),
    buergermeister: treibt(4, 14),
  },
  140: {
    'lage-s13h2': (t) => ({ y: 5 * sin(t * 1.5) }),
    gitarrist: (t) => ({ y: 6 * sin(t * 1.5) }),
  },
};
