// Fertige Posen. Winkel: o = Oberarm/Oberschenkel, u = Beugung, h = Hand, f = Fuß.
const stand = { beide: { o: 7, u: -3 } };
const breit = { beide: { o: 17, u: -8 } };

export const POSEN = {
  stehen: { titel: 'Stehen', arme: { beide: { o: 14, u: -6 } }, beine: stand },
  haende_huefte: {
    titel: 'Hände in die Hüfte',
    arme: { beide: { ziel: 'huefte', hand: 'faust' } },
    beine: breit,
  },
  faust_hoch: {
    titel: 'Faust hoch',
    arme: { l: { o: 152, u: 22, hand: 'faust', wende: true }, r: { o: 16, u: -14, hand: 'faust' } },
    beine: breit,
  },
  rockhand: {
    titel: 'Rockhand',
    kopf: -4,
    arme: { l: { o: 118, u: 58, hand: 'rock', wende: true }, r: { ziel: 'huefte', hand: 'faust' } },
    beine: breit,
  },
  jubel: {
    titel: 'Jubeln',
    arme: { beide: { o: 148, u: 22, hand: 'offen', wende: false } },
    beine: breit,
  },
  winken: {
    titel: 'Winken',
    kopf: 4,
    arme: { l: { o: 14, u: -6 }, r: { o: 112, u: 62, hand: 'offen' } },
    beine: stand,
  },
  peace: {
    titel: 'Peace',
    arme: { l: { o: 14, u: -10 }, r: { o: 62, u: 112, hand: 'peace', wende: true } },
    beine: breit,
  },
  daumen_hoch: {
    titel: 'Daumen hoch',
    arme: {
      l: { o: 34, u: 78, hand: 'daumen', wende: true, h: -14 },
      r: { ziel: 'huefte', hand: 'faust' },
    },
    beine: stand,
  },
  zeigen: {
    titel: 'Zeigen',
    kopf: 3,
    arme: { l: { ziel: 'huefte', hand: 'faust' }, r: { o: 88, u: 14, hand: 'zeigen' } },
    beine: breit,
  },
  tanzen: {
    titel: 'Tanzen',
    rumpf: 7,
    kopf: -5,
    arme: {
      l: { o: 96, u: 66, hand: 'faust', wende: true },
      r: { o: 46, u: -88, hand: 'faust', vorn: true },
    },
    beine: { l: { o: 30, u: -46, f: 6 }, r: { o: 14, u: -6 } },
  },
  sprung: {
    titel: 'Sprung',
    hoehe: 170,
    arme: {
      l: { o: 156, u: 18, hand: 'faust', wende: true },
      r: { o: 122, u: 40, hand: 'rock', wende: true },
    },
    beine: { l: { o: 42, u: -88, f: 24 }, r: { o: 34, u: -70, f: 20 } },
  },
  singen: {
    titel: 'Singen',
    mimik: ['singen', 'schreien', 'lachen'],
    arme: { l: { ziel: 'mund', hand: 'faust', ding: 'mikro' }, r: { o: 58, u: 40, hand: 'offen' } },
    beine: breit,
  },
  mikro_hoch: {
    titel: 'Mikrofon hoch',
    mimik: ['singen', 'schreien', 'lachen'],
    arme: {
      l: { o: 150, u: 24, hand: 'faust', ding: 'mikro', dw: 76 },
      r: { ziel: 'huefte', hand: 'faust' },
    },
    beine: breit,
  },
  gitarre: {
    titel: 'Gitarre',
    instrument: 'gitarre',
    arme: { beide: { ziel: 'instrument' } },
    beine: breit,
  },
  gitarre_solo: {
    titel: 'Gitarrensolo',
    instrument: 'gitarre',
    mimik: ['lachen', 'schreien', 'singen'],
    rumpf: -9,
    kopf: 10,
    griff: 0.8,
    arme: { beide: { ziel: 'instrument' } },
    beine: { l: { o: 26, u: -30, f: 4 }, r: { o: 24, u: -10 } },
  },
  bass: {
    titel: 'Bass',
    instrument: 'bass',
    arme: { beide: { ziel: 'instrument' } },
    beine: breit,
  },
  sticks: {
    titel: 'Sticks hoch',
    arme: {
      l: { o: 142, u: 34, hand: 'faust', ding: 'stick', dw: 152 },
      r: { o: 142, u: 34, hand: 'faust', ding: 'stick', dw: 152 },
    },
    beine: breit,
  },
  schlagzeug: {
    titel: 'Am Schlagzeug',
    instrument: 'schlagzeug',
    arme: {
      l: { o: 40, u: 96, hand: 'faust', ding: 'stick', dw: 140, vorn: true },
      r: { o: 34, u: -66, hand: 'faust', ding: 'stick', dw: 20, vorn: true },
    },
    beine: { beide: { o: 62, u: -62 } },
  },
  ruecken: {
    titel: 'Von hinten',
    ansicht: 'hinten',
    arme: { beide: { o: 14, u: -6 } },
    beine: stand,
  },
  ruecken_jubel: {
    titel: 'Von hinten, jubelnd',
    ansicht: 'hinten',
    arme: { l: { o: 150, u: 20, hand: 'rock' }, r: { o: 128, u: 44, hand: 'faust' } },
    beine: breit,
  },
  profil: {
    titel: 'Seitenansicht',
    ansicht: 'links',
    arme: { l: { o: 2, u: 12 }, r: { o: 6, u: 10 } },
    beine: { l: { o: 0, u: 0 }, r: { o: 3, u: 0 } },
  },
  gehen: {
    titel: 'Gehen',
    ansicht: 'links',
    arme: { l: { o: -26, u: 22 }, r: { o: 30, u: 26 } },
    beine: { l: { o: 22, u: -6, f: 0 }, r: { o: -22, u: -16, f: -18 } },
  },
  rennen: {
    titel: 'Rennen',
    ansicht: 'rechts',
    rumpf: 10,
    hoehe: 30,
    arme: { l: { o: 48, u: 84, hand: 'faust' }, r: { o: -46, u: 78, hand: 'faust' } },
    beine: { l: { o: -24, u: -56, f: -30 }, r: { o: 58, u: -62, f: 4 } },
  },
  profil_singen: {
    titel: 'Mikrofon, seitlich',
    ansicht: 'rechts',
    arme: { l: { ziel: 'mund', hand: 'faust', ding: 'mikro' }, r: { o: 62, u: 30, hand: 'offen' } },
    beine: { l: { o: -8, u: -4 }, r: { o: 12, u: -4 } },
  },
};
