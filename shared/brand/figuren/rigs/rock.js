/**
 * Röcke, Schürzen und lange Kittel folgen den Beinen. Alles in einer Gruppe data-rock wird mit jeder Pose neu gelegt:
 * am Bund hält es am Oberkörper, bis zum Knie liegt es auf den Oberschenkeln, darunter hängt es herab.
 * Vorn führt jedes Bein seine Seite, im Profil das vordere Bein die Vorderkante und das hintere die Rückseite.
 * setzePose() und setzePoseFrontal() rufen setzeRock() selbst auf, Figuren ohne data-rock bleiben unberührt.
 */
const klemme = (v) => Math.max(0, Math.min(1, v));
const weich = (v) => klemme(v) ** 2 * (3 - 2 * klemme(v));
const misch = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const MITSCHWUNG = 0.7; // so weit folgt der Stoff unterhalb des Knies dem Unterschenkel
const ZAHL = /-?\d+(?:\.\d+)?/g;

/** Lage eines Elements im SVG. ruhe: ohne alles, was eine Pose gesetzt hat. */
function lage(element, ruhe) {
  let m = new DOMMatrix();
  for (let e = element; e && e.nodeName !== 'svg'; e = e.parentNode) {
    const { teil, kurz, schub } = e.dataset;
    if (ruhe && (teil || kurz || schub)) continue;
    const liste = e.transform.baseVal;
    let eigen = new DOMMatrix();
    for (let i = 0; i < liste.numberOfItems; i++)
      eigen = eigen.multiply(DOMMatrix.fromMatrix(liste.getItem(i).matrix));
    m = eigen.multiply(m);
  }
  return m;
}
const auf = (m, [x, y]) => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f];

const speicher = new WeakMap();
function lies(gruppe) {
  if (speicher.has(gruppe)) return speicher.get(gruppe);
  const pfade = [...gruppe.querySelectorAll('path')].map((e) => {
    const d = e.getAttribute('d');
    const z = d.match(ZAHL).map(Number);
    return { e, texte: d.split(ZAHL), punkte: z.flatMap((v, i) => (i % 2 ? [] : [[v, z[i + 1]]])) };
  });
  // Die erste Fläche ist der Rock selbst und gibt Bund und Saum vor
  const p = pfade[0].punkte;
  const oben = Math.min(...p.map((q) => q[1]));
  const unten = Math.max(...p.map((q) => q[1]));
  const kanten = (von, bis) => {
    const x = p.filter((q) => q[1] >= von && q[1] <= bis).map((q) => q[0]);
    return [Math.min(...x), Math.max(...x)];
  };
  const mass = {
    pfade,
    oben,
    unten,
    bund: kanten(oben, oben + 20),
    saum: kanten(unten - 45, unten),
  };
  speicher.set(gruppe, mass);
  return mass;
}

/** Ein Bein als Führung: (Punkt) => Punkt im Raster des Rocks. */
function fuehrung(svg, seite, zurueck) {
  const schenkel = svg.querySelector(`[data-teil="oberschenkel_${seite}"]`);
  const schiene = svg.querySelector(`[data-teil="unterschenkel_${seite}"]`);
  if (!schenkel || !schiene) return null;
  const punkt = (g) => [Number(g.dataset.px), Number(g.dataset.py)];
  const [ruhe, ruheSchiene] = [lage(schenkel, true), lage(schiene, true)];
  const innen = schenkel.querySelector(`[data-kurz="oberschenkel_${seite}"]`) ?? schenkel;
  const bein = zurueck.multiply(lage(innen)).multiply(ruhe.inverse());
  const unten = zurueck.multiply(lage(schiene)).multiply(ruheSchiene.inverse());
  const huefte = auf(ruhe, punkt(schenkel));
  const knie = auf(ruheSchiene, punkt(schiene));
  const knieNeu = auf(unten, knie);
  const winkel = Math.atan2(unten.b, unten.a) * MITSCHWUNG;
  const [c, s] = [Math.cos(winkel), Math.sin(winkel)];
  const folge = (p) => {
    const [dx, dy] = [p[0] - knie[0], p[1] - knie[1]];
    const haengt = [knieNeu[0] + dx * c - dy * s, knieNeu[1] + dx * s + dy * c];
    const liegt = misch(auf(bein, p), haengt, weich((p[1] - knie[1] + 55) / 110));
    return misch(p, liegt, weich((p[1] - huefte[1] + 70) / 110));
  };
  return { folge, x: huefte[0] };
}

export function setzeRock(svg) {
  for (const gruppe of svg.querySelectorAll('[data-rock]')) {
    const { pfade, oben, unten, bund, saum } = lies(gruppe);
    const zurueck = lage(gruppe).inverse();
    const profil = !!svg.querySelector('[data-teil="oberschenkel_nah"]');
    const beine = (profil ? ['nah', 'fern'] : ['links', 'rechts']).map((s) =>
      fuehrung(svg, s, zurueck),
    );
    if (beine.some((b) => !b)) continue;
    const [a, b] = beine;
    // Anteil, zu dem Bein a die linke Kante führt; im Profil wechselt das weich mit jedem Schritt
    const mitte = [(saum[0] + saum[1]) / 2, unten];
    const fuehrt = profil
      ? weich((b.folge(mitte)[0] - a.folge(mitte)[0]) / 90 + 0.5)
      : Number(a.x < b.x);
    for (const { e, texte, punkte } of pfade) {
      const neu = punkte.flatMap((p) => {
        const t = klemme((p[1] - oben) / (unten - oben));
        const [l, r] = misch(bund, saum, t);
        const quer = klemme((p[0] - l) / (r - l || 1));
        const anteil = fuehrt * (1 - quer) + (1 - fuehrt) * quer;
        return misch(b.folge(p), a.folge(p), anteil);
      });
      e.setAttribute(
        'd',
        texte.map((s, i) => s + (i < neu.length ? neu[i].toFixed(1) : '')).join(''),
      );
    }
  }
}
