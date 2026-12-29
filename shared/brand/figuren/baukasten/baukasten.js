import {
  alsSvg,
  aufloesen,
  einbetten,
  ergaenzen,
  mischen,
  rand,
  rechnen,
  verbinden,
  zeichnen,
  ziehen,
} from './figur-rig.js';
import { BEWEGUNGEN, bewegen } from './bewegung.js';
import { POSEN } from './posen.js';

const NAMEN = {
  saengerin: 'Sängerin',
  gitarrist: 'Gitarrist',
  bassistin: 'Bassistin',
  schlagzeuger: 'Schlagzeuger',
};
const START = {
  saengerin: ['singen', 'singen'],
  gitarrist: ['gitarre', 'grinsen'],
  bassistin: ['bass', 'neutral'],
  schlagzeuger: ['schlagzeug', 'schreien'],
};
const ANSICHTEN = {
  vorne: 'Vorne',
  links: 'Seite links',
  rechts: 'Seite rechts',
  hinten: 'Hinten',
};
const MIMIK = {
  neutral: 'Neutral',
  lachen: 'Lachen',
  grinsen: 'Grinsen',
  singen: 'Singen',
  schreien: 'Schreien',
  zwinkern: 'Zwinkern',
};
const HAENDE = {
  locker: 'Locker',
  faust: 'Faust',
  offen: 'Offen',
  rock: 'Rockhand',
  peace: 'Peace',
  zeigen: 'Zeigen',
  daumen: 'Daumen',
};
const DINGE = { '': 'Nichts', mikro: 'Mikrofon', stick: 'Stick' };
const INSTRUMENTE = {
  '': 'Ohne',
  gitarre: 'Gitarre',
  bass: 'Bass',
  schlagzeug: 'Schlagzeug',
};
const GRUENDE = {
  '#ffffff': 'Weiß',
  '#002808': 'Dunkelgrün',
  '#e9b628': 'Gold',
  '#8300e9': 'Lila',
};
const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;

const $ = (id) => document.getElementById(id);
const bild = $('bild');
const lager = $('lager').querySelector('defs');
const NS = 'http://www.w3.org/2000/svg';
const BASIS = new URL('.', import.meta.url);

const zustand = {
  figur: 'saengerin',
  pose: ergaenzen(POSEN.singen),
  name: 'singen',
  bewegung: '',
  grund: '#ffffff',
};
const rigs = {};
const verlauf = [];
let rig;

const daten = async (n) => {
  const eingebettet = document.getElementById(`rig-${n}`);
  if (eingebettet) return JSON.parse(eingebettet.textContent);
  const r = await fetch(new URL(`${n}.json`, BASIS));
  if (!r.ok) throw new Error(`${n}.json: ${r.status}`);
  return r.json();
};
let gemeinsam;
async function rigLaden(figur) {
  gemeinsam ??= await daten('gemeinsam');
  rigs[figur] ??= verbinden(await daten(figur), gemeinsam);
  return rigs[figur];
}

/* ---------- Zeichnen ---------- */

const vorhanden = new Set();
function einlagern(defs) {
  for (const [id, svg] of defs) {
    if (vorhanden.has(id)) continue;
    vorhanden.add(id);
    const g = document.createElementNS(NS, 'g');
    g.id = id;
    g.innerHTML = svg;
    lager.append(g);
  }
}

const istSeite = (p) => p.ansicht === 'links' || p.ansicht === 'rechts';
/** Bildausschnitt um eine Zeichnung, mit fester Mindesthöhe, damit alle Posen gleich groß wirken. */
function ausschnitt(g, hoehe, breite, luft) {
  const b = g.getBBox();
  const h = Math.max(b.height + 2 * luft, hoehe);
  const w = Math.max(b.width + 2 * luft, breite);
  return [b.x + b.width / 2 - w / 2, b.y + b.height + luft - h, w, h].map(Math.round);
}

let gezeigt; // aufgelöste Pose auf der Bühne
function malen(pose) {
  const z = zeichnen(rig, pose, { nr: 'b' });
  einlagern(z.defs);
  $('figur').innerHTML = z.koerper;
  $('rand').innerHTML = $('hell').checked ? rand(einbetten(z)) : '';
  gezeigt = z.pose;
  griffeSetzen(z.gelenke, z.pose);
}

function buehne() {
  malen(zustand.pose);
  bild.setAttribute('viewBox', ausschnitt($('figur'), 1560, 1100, 60).join(' '));
}

/* ---------- Ziehen ---------- */

const GRIFFE = [
  ['kopf', '', 'Kopf neigen'],
  ['rumpf', '', 'Oberkörper neigen'],
  ['beine', 'r', 'Fuß rechts'],
  ['beine', 'l', 'Fuß links'],
  ['arme', 'r', 'Hand rechts'],
  ['arme', 'l', 'Hand links'],
];
const griffe = GRIFFE.map(([teil, s, titel]) => {
  const g = document.createElementNS(NS, 'g');
  g.setAttribute('class', 'griff');
  g.setAttribute('tabindex', '0');
  g.setAttribute('role', 'button');
  g.setAttribute('aria-label', `${titel} (ziehen oder Pfeiltasten)`);
  g.innerHTML = `<title>${titel}</title><circle class="flaeche" r="58"/><circle class="punkt" r="19"/>`;
  $('griffe').append(g);
  return { g, teil, s, ort: [0, 0] };
});

const anwenden = (m, [x, y]) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
function griffeSetzen(e, pose) {
  const L = (p) => anwenden(e.lage, p);
  const hals = L(e.nacken);
  const oben = anwenden(e.lage, anwenden(e.kopf, kopfpunkt(e)));
  const mitte = L(e.mitte);
  const orte = {
    kopf: oben,
    rumpf: [mitte[0] * 0.35 + hals[0] * 0.65, mitte[1] * 0.35 + hals[1] * 0.65],
    armel: L(e.arme.l.g[2]),
    armer: L(e.arme.r.g[2]),
    beinel: L(e.beine.l.g[2]),
    beiner: L(e.beine.r.g[2]),
  };
  for (const h of griffe) {
    h.ort = orte[h.teil + h.s];
    // Liegen zwei Punkte übereinander (Seitenansicht), rückt der hintere zur Seite.
    const nah = h.s === 'r' ? orte[`${h.teil}l`] : null;
    const eng = nah && Math.hypot(nah[0] - h.ort[0], nah[1] - h.ort[1]) < 46;
    const x = h.ort[0] + (eng ? 52 : 0);
    h.g.setAttribute('transform', `translate(${x.toFixed(1)} ${h.ort[1].toFixed(1)})`);
    h.g.style.display =
      $('punkte').checked && !zustand.bewegung && !(h.teil === 'arme' && pose.arme[h.s].finger)
        ? ''
        : 'none';
  }
}
const kopfpunkt = (e) => {
  const n = e.j.nacken ?? rig.kopf.nacken;
  return [n[0], n[1] - 190];
};

const zuBild = (ev) => {
  const p = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(bild.getScreenCTM().inverse());
  return [p.x, p.y];
};

function bewegeGriff(h, ziel) {
  const p = structuredClone(gezeigt);
  const e = rechnen(rig, p);
  const wende = e.lage[0] < 0 ? -1 : 1;
  const seite = istSeite(p) ? -1 : 1;
  const neigung = (zentrum) => {
    const [x, y] = anwenden(e.lage, zentrum);
    return (Math.atan2(ziel[0] - x, y - ziel[1]) * 180) / Math.PI;
  };
  if (h.teil === 'kopf') {
    p.kopf = Math.max(-38, Math.min(38, wende * seite * neigung(e.nacken) - p.rumpf));
  } else if (h.teil === 'rumpf') {
    p.rumpf = Math.max(-45, Math.min(45, wende * seite * neigung(e.mitte)));
  } else ziehen(rig, p, h.teil, h.s, ziel);
  zustand.pose = p;
  zustand.name = '';
  malen(p);
}

const stand = () => JSON.stringify({ f: zustand.figur, p: zustand.pose, n: zustand.name });
function merken() {
  verlauf.push(stand());
  if (verlauf.length > 80) verlauf.shift();
  $('zurueck').disabled = false;
}

/** Ellbogen oder Knie zur anderen Seite beugen. */
function umknicken(h) {
  if (!h.s || istSeite(gezeigt)) return;
  merken();
  const p = structuredClone(gezeigt);
  p[h.teil][h.s].u *= -1;
  delete p[h.teil][h.s].ziel;
  ziehen(rig, p, h.teil, h.s, h.ort);
  zustand.pose = p;
  zustand.name = '';
  malen(p);
}

/** Ausschnitt nur anpassen, wenn die Figur nicht mehr hineinpasst. */
function nachruecken() {
  const b = $('figur').getBBox();
  const v = bild.viewBox.baseVal;
  const passt =
    b.x >= v.x && b.y >= v.y && b.x + b.width <= v.x + v.width && b.y + b.height <= v.y + v.height;
  if (!passt) buehne();
}

for (const h of griffe) {
  // Sonst verschiebt der Finger auf dem Handy die Seite statt der Figur.
  h.g.addEventListener('touchstart', (ev) => ev.preventDefault(), { passive: false });
  let getippt = 0;
  h.g.addEventListener('pointerdown', (ev) => {
    ev.preventDefault();
    lauf++;
    h.g.focus({ preventScroll: true });
    h.g.setPointerCapture(ev.pointerId);
    merken();
    const start = zuBild(ev);
    const versatz = [h.ort[0] - start[0], h.ort[1] - start[1]];
    let ziel = null;
    let wartet = false;
    const zieh = (e2) => {
      const q = zuBild(e2);
      ziel = [q[0] + versatz[0], q[1] + versatz[1]];
      if (wartet) return;
      wartet = true;
      requestAnimationFrame(() => {
        wartet = false;
        bewegeGriff(h, ziel);
      });
    };
    const ende = () => {
      h.g.removeEventListener('pointermove', zieh);
      h.g.removeEventListener('pointerup', ende);
      h.g.removeEventListener('pointercancel', ende);
      const jetzt = performance.now();
      if (!ziel && jetzt - getippt < 400) umknicken(h);
      getippt = ziel ? 0 : jetzt;
      nachruecken();
      bedienung();
    };
    h.g.addEventListener('pointermove', zieh);
    h.g.addEventListener('pointerup', ende);
    h.g.addEventListener('pointercancel', ende);
  });
  h.g.addEventListener('keydown', (ev) => {
    const d = { ArrowLeft: [-9, 0], ArrowRight: [9, 0], ArrowUp: [0, -9], ArrowDown: [0, 9] }[
      ev.key
    ];
    if (!d) return;
    ev.preventDefault();
    merken();
    bewegeGriff(h, [h.ort[0] + d[0], h.ort[1] + d[1]]);
    bedienung();
  });
}

/* ---------- Pose wechseln ---------- */

let lauf = 0;
function wechseln(pose, name = '') {
  merken();
  const von = gezeigt;
  zustand.pose = ergaenzen(pose);
  zustand.name = name;
  bedienung();
  const nach = aufloesen(rig, zustand.pose);
  const gleich = von && von.ansicht === nach.ansicht && von.instrument === nach.instrument;
  if (!gleich || ruhig || zustand.bewegung) return buehne();
  const nr = ++lauf;
  const t0 = performance.now();
  const schritt = (t) => {
    if (nr !== lauf) return;
    const x = Math.min(1, (t - t0) / 320);
    if (x >= 1) return buehne();
    malen(mischen(von, nach, 1 - (1 - x) ** 3));
    requestAnimationFrame(schritt);
  };
  requestAnimationFrame(schritt);
}
const aendern = (fn) => {
  const p = structuredClone(zustand.pose);
  fn(p);
  wechseln(p, '');
};

/* ---------- Bewegung ---------- */

let uhr = 0;
function abspielen(t) {
  if (!zustand.bewegung) return;
  uhr ||= t;
  malen(bewegen(rig, zustand.pose, zustand.bewegung, (t - uhr) / 1000, aufloesen));
  requestAnimationFrame(abspielen);
}
function bewegung(name) {
  const lief = Boolean(zustand.bewegung);
  lauf++;
  zustand.bewegung = name;
  uhr = 0;
  if (name && !lief) requestAnimationFrame(abspielen);
  if (!name) buehne();
  bedienung();
}

/* ---------- Bedienfelder ---------- */

const knopf = (titel, an, los, aus = false) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = titel;
  b.setAttribute('aria-pressed', String(an));
  b.disabled = aus;
  b.addEventListener('click', los);
  return b;
};
function feld(titel, knoepfe, klasse = 'reihe') {
  const f = document.createElement('fieldset');
  const l = document.createElement('legend');
  l.textContent = titel;
  const d = document.createElement('div');
  d.className = klasse;
  d.append(...knoepfe);
  f.append(l, d);
  return f;
}
const eintraege = (liste, wert, setzen, aus = () => false) =>
  Object.entries(liste).map(([k, t]) => knopf(t, (wert ?? '') === k, () => setzen(k), aus(k)));

function gesicht(m) {
  const b = knopf('', gezeigt?.mimik === m, () => aendern((p) => (p.mimik = m)));
  const id = `${rig.figur}-kopf-${m}`;
  einlagern(new Map([[id, rig.koepfe[m]]]));
  b.innerHTML = `<svg aria-hidden="true"><use href="#${id}"/></svg>${MIMIK[m]}`;
  return b;
}

function regler(titel, min, max, lesen, setzen) {
  const l = document.createElement('label');
  l.className = 'regler';
  l.append(titel);
  const r = document.createElement('input');
  r.type = 'range';
  r.min = min;
  r.max = max;
  r.value = lesen(gezeigt ?? zustand.pose);
  let gemerkt = false;
  r.addEventListener('input', () => {
    if (!gemerkt) merken();
    gemerkt = true;
    const p = structuredClone(zustand.pose);
    setzen(p, +r.value);
    zustand.pose = p;
    zustand.name = '';
    malen(p);
  });
  r.addEventListener('change', () => (gemerkt = false));
  l.append(r);
  return l;
}

function bedienung() {
  const p = zustand.pose;
  gezeigt = aufloesen(rig, p);
  const seite = istSeite(p);
  $('figuren').replaceChildren(
    ...Object.entries(NAMEN).map(([f, t]) => knopf(t, f === zustand.figur, () => figur(f))),
  );
  const ding = (s) =>
    eintraege(DINGE, p.arme[s].ding, (k) =>
      aendern((q) => {
        const w = q.arme[s];
        if (k) {
          w.ding = k;
          if (['locker', 'offen'].includes(w.hand)) w.hand = 'faust';
          w.dw ??= k === 'stick' ? 150 : 76;
        } else delete w.ding;
      }),
    );
  const handfeld = (s, titel) => {
    const f = feld(
      titel,
      eintraege(HAENDE, p.arme[s].hand, (k) =>
        aendern((q) => {
          q.arme[s].hand = k;
          if (q.arme[s].ziel === 'instrument') delete q.arme[s].ziel;
        }),
      ),
    );
    const zwei = document.createElement('div');
    zwei.className = 'reihe';
    zwei.style.marginTop = '6px';
    zwei.append(
      ...ding(s),
      knopf('Hand wenden', Boolean(p.arme[s].wende), () =>
        aendern((q) => (q.arme[s].wende = !q.arme[s].wende)),
      ),
    );
    f.append(zwei);
    f.append(
      regler(
        'Hand drehen',
        -90,
        90,
        (q) => q.arme[s].h,
        (q, v) => {
          const w = aufloesen(rig, q).arme[s];
          delete w.ziel;
          q.arme[s] = { ...w, h: v };
        },
      ),
    );
    if (p.arme[s].ding)
      f.append(
        regler(
          DINGE[p.arme[s].ding],
          -180,
          180,
          (q) => q.arme[s].dw ?? 0,
          (q, v) => (q.arme[s].dw = v),
        ),
      );
    return f;
  };
  const felder = [
    feld(
      'Ansicht',
      eintraege(ANSICHTEN, p.ansicht, (k) => {
        const vorlage = { links: 'profil', rechts: 'profil', hinten: 'ruecken' }[k];
        const wechselt = istSeite(p) !== (k === 'links' || k === 'rechts');
        if (wechselt && vorlage) wechseln({ ...POSEN[vorlage], ansicht: k }, '');
        else if (wechselt) wechseln(POSEN.stehen, 'stehen');
        else aendern((q) => (q.ansicht = k));
      }),
    ),
    p.ansicht === 'vorne'
      ? feld('Gesicht', Object.keys(rig.koepfe).map(gesicht), 'reihe gesichter')
      : null,
    feld(
      'Bewegung',
      [['', { titel: 'Stillstand', passt: () => true }], ...Object.entries(BEWEGUNGEN)].map(
        ([k, b]) => knopf(b.titel, zustand.bewegung === k, () => bewegung(k), !b.passt(p)),
      ),
    ),
    seite
      ? null
      : feld(
          'Instrument',
          eintraege(
            INSTRUMENTE,
            p.instrument ?? '',
            (k) => {
              if (k && p.ansicht === 'vorne') wechseln({ ...POSEN[k], mimik: p.mimik }, k);
              else if (k) aendern((q) => (q.instrument = k));
              else if (p.instrument)
                wechseln({ ...POSEN.stehen, ansicht: p.ansicht, mimik: p.mimik });
            },
            (k) => k === 'schlagzeug' && p.ansicht !== 'vorne',
          ),
        ),
    handfeld('l', seite ? 'Vordere Hand' : 'Linke Bildseite: Hand'),
    handfeld('r', seite ? 'Hintere Hand' : 'Rechte Bildseite: Hand'),
    feld(
      'Feineinstellung',
      [
        regler(
          'Kopf',
          -38,
          38,
          (q) => q.kopf,
          (q, v) => (q.kopf = v),
        ),
        regler(
          'Oberkörper',
          -45,
          45,
          (q) => q.rumpf,
          (q, v) => (q.rumpf = v),
        ),
        regler(
          'Sprunghöhe',
          0,
          400,
          (q) => q.hoehe,
          (q, v) => (q.hoehe = v),
        ),
      ],
      '',
    ),
  ];
  $('wahl').replaceChildren(...felder.filter(Boolean));
  for (const svg of $('wahl').querySelectorAll('.gesichter svg'))
    svg.setAttribute('viewBox', ausschnitt(svg.firstChild, 0, 0, 6).join(' '));
  for (const b of $('posen').children)
    b.setAttribute('aria-pressed', String(b.dataset.name === zustand.name));
  if (zustand.bewegung && !BEWEGUNGEN[zustand.bewegung].passt(p)) bewegung('');
}

/* ---------- Vorschaubilder ---------- */

function vorschau(pose, titel, nr) {
  const z = zeichnen(rig, pose, { nr });
  einlagern(z.defs);
  const b = document.createElement('button');
  b.type = 'button';
  b.innerHTML = `<svg aria-hidden="true"><g>${z.koerper}</g></svg><span>${titel}</span>`;
  return b;
}
/** Knöpfe einsetzen und den Ausschnitt messen (geht erst, wenn sie auf der Seite sind). */
function einsetzen(ort, knoepfe) {
  $(ort).replaceChildren(...knoepfe);
  for (const svg of $(ort).querySelectorAll('svg'))
    svg.setAttribute('viewBox', ausschnitt(svg.firstChild, 1420, 0, 24).join(' '));
}
function posenZeigen() {
  einsetzen(
    'posen',
    Object.entries(POSEN).map(([n, p], i) => {
      const b = vorschau(p, p.titel, `p${i}`);
      b.dataset.name = n;
      b.setAttribute('aria-pressed', String(n === zustand.name));
      b.addEventListener('click', () => wechseln(p, n));
      return b;
    }),
  );
}

const zufall = (liste) => liste[Math.floor(Math.random() * liste.length)];
const streuen = (weite) => (Math.random() * 2 - 1) * weite;
function variation() {
  const [name, vorlage] = zufall(Object.entries(POSEN));
  const p = aufloesen(rig, vorlage);
  p.mimik =
    Array.isArray(vorlage.mimik) && Math.random() < 0.6 ? p.mimik : zufall(Object.keys(rig.koepfe));
  p.kopf += streuen(8);
  p.rumpf += streuen(p.instrument === 'schlagzeug' ? 3 : 7);
  p.spiegeln = Math.random() < 0.4;
  for (const s of ['l', 'r']) {
    const a = p.arme[s];
    if (!a.ziel) {
      a.o += streuen(12);
      a.u += streuen(14);
      if (!a.ding && a.hand !== 'locker' && Math.random() < 0.45)
        a.hand = zufall(['faust', 'offen', 'rock', 'peace', 'zeigen']);
    }
    const b = p.beine[s];
    if (p.instrument === 'schlagzeug') continue;
    b.o += streuen(7);
    b.u += (b.u < 0 ? -1 : 1) * Math.random() * 14;
  }
  return [p, POSEN[name].titel];
}
function wuerfeln() {
  einsetzen(
    'variationen',
    Array.from({ length: 12 }, (_, i) => {
      const [p, titel] = variation();
      const b = vorschau(p, titel, `v${i}`);
      b.addEventListener('click', () => wechseln(p, ''));
      return b;
    }),
  );
}

/* ---------- Ausgabe ---------- */

function kastenEng() {
  const b = $('figur').getBBox();
  const r = $('hell').checked ? 26 : 14;
  return [b.x - r, b.y - r, b.width + 2 * r, b.height + 2 * r].map((v) => Math.round(v));
}
const datei = (endung) =>
  `${zustand.figur}_${zustand.name || 'eigene_pose'}_${gezeigt.mimik}.${endung}`;
function speichern(blob, name) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
const svgText = () =>
  alsSvg(rig, gezeigt, { kasten: kastenEng(), hell: $('hell').checked, nr: 'x' });

$('svg').addEventListener('click', () => {
  speichern(new Blob([svgText()], { type: 'image/svg+xml' }), datei('svg'));
  melden('SVG gespeichert');
});
$('png').addEventListener('click', async () => {
  const [, , w, h] = kastenEng();
  const k = 2000 / Math.max(w, h);
  const text = svgText().replace('<svg ', `<svg width="${w * k}" height="${h * k}" `);
  const url = URL.createObjectURL(new Blob([text], { type: 'image/svg+xml' }));
  const img = new Image();
  img.src = url;
  await img.decode();
  const c = document.createElement('canvas');
  c.width = Math.round(w * k);
  c.height = Math.round(h * k);
  c.getContext('2d').drawImage(img, 0, 0);
  URL.revokeObjectURL(url);
  c.toBlob((b) => {
    speichern(b, datei('png'));
    melden('PNG gespeichert, Hintergrund transparent');
  });
});
const packen = (o) => btoa(encodeURIComponent(JSON.stringify(o)));
$('link').addEventListener('click', async () => {
  const url = `${location.href.split('#')[0]}#${packen({ f: zustand.figur, p: zustand.pose, n: zustand.name })}`;
  try {
    await navigator.clipboard.writeText(url);
    melden('Link kopiert');
  } catch {
    location.hash = url.split('#')[1];
    melden('Link steht in der Adresszeile');
  }
});
let meldezeit;
function melden(t) {
  $('meldung').textContent = t;
  clearTimeout(meldezeit);
  meldezeit = setTimeout(() => ($('meldung').textContent = ''), 4000);
}

/* ---------- Start ---------- */

async function figur(f, pose, name) {
  const alt = zustand.figur;
  rig = await rigLaden(f);
  if (gezeigt && alt !== f) merken();
  zustand.figur = f;
  if (pose) {
    zustand.pose = ergaenzen(pose);
    zustand.name = name ?? '';
  }
  gezeigt = null;
  bedienung();
  buehne();
  posenZeigen();
  wuerfeln();
}

$('zurueck').disabled = true;
$('zurueck').addEventListener('click', async () => {
  const jetzt = stand();
  let v = verlauf.pop();
  while (v === jetzt) v = verlauf.pop();
  $('zurueck').disabled = !verlauf.length;
  if (!v) return;
  const { f, p, n } = JSON.parse(v);
  if (f !== zustand.figur) {
    await figur(f, p, n);
    verlauf.pop();
  } else {
    zustand.pose = p;
    zustand.name = n;
    lauf++;
    bedienung();
    buehne();
  }
  $('zurueck').disabled = !verlauf.length;
});
$('spiegeln').addEventListener('click', () => aendern((p) => (p.spiegeln = !p.spiegeln)));
$('punkte').addEventListener('change', buehne);
$('hell').addEventListener('change', buehne);
$('wuerfeln').addEventListener('click', wuerfeln);
$('gruende').replaceChildren(
  ...Object.entries(GRUENDE).map(([f, t]) => {
    const b = knopf('', f === zustand.grund, () => {
      zustand.grund = f;
      document.documentElement.style.setProperty('--grund', f);
      for (const k of $('gruende').children) k.setAttribute('aria-pressed', String(k === b));
    });
    b.style.background = f;
    b.setAttribute('aria-label', `Hintergrund ${t}`);
    b.title = t;
    return b;
  }),
);

let start = null;
if (location.hash.length > 1) {
  try {
    start = JSON.parse(decodeURIComponent(atob(location.hash.slice(1))));
  } catch {
    start = NAMEN[location.hash.slice(1)] ? { f: location.hash.slice(1) } : null;
  }
}
const f0 = start?.f ?? 'saengerin';
const [n0, m0] = START[f0];
await figur(f0, start?.p ?? { ...POSEN[n0], mimik: m0 }, start?.p ? start.n : n0);
