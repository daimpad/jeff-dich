/**
 * Punkte zum Ziehen auf einem beweglichen Rig: Hände, Füße, Kopf und Oberkörper.
 *
 *   const griffe = mountGriffe(buehne, { lies, setze, merke, fertig, gespiegelt });
 *   griffe.ordne(svg, gelenke, sichtbar); // nach jedem Zeichnen
 *
 * lies() gibt die Pose, setze(neu) übernimmt geänderte Winkel und zeichnet, merke() sichert den Stand davor,
 * fertig() läuft nach dem Loslassen. Alle Orte sind Bildschirmpunkte der Bühne; gespiegelt() dreht sie um.
 */
const NS = 'http://www.w3.org/2000/svg';
const GRAD = 180 / Math.PI;
const ART = {
  kopf: 'Kopf',
  oberkoerper: 'Oberkörper',
  hand_links: 'Linke Hand',
  hand_rechts: 'Rechte Hand',
  hand_nah: 'Vordere Hand',
  hand_fern: 'Hintere Hand',
  fuss_links: 'Linker Fuß',
  fuss_rechts: 'Rechter Fuß',
  fuss_nah: 'Vorderer Fuß',
  fuss_fern: 'Hinterer Fuß',
};
const klemme = (w, [, min, max]) => Math.min(max, Math.max(min, w));
const rund = (w) => Math.round(w * 10) / 10;
const kurz = (w) => ((((w + 180) % 360) + 360) % 360) - 180;
const richtung = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]) * GRAD;
const weit = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);

export function mountGriffe(buehne, { lies, setze, merke, fertig, gespiegelt }) {
  const ebene = document.createElementNS(NS, 'svg');
  ebene.setAttribute('class', 'griffe');
  let svg;
  let gelenke = {};
  let gezogen = null;
  const seitlich = {};

  /** Bildschirmpunkt eines Punkts im Koordinatensystem eines Teils; ohne Angabe der Drehpunkt. */
  function ort(teil, dx = 0, dy = 0) {
    const g = svg.querySelector(`[data-teil="${teil}"][data-px]`);
    if (!g) return null;
    const m = g.getCTM();
    const x = Number(g.dataset.px) + dx;
    const y = Number(g.dataset.py) + dy;
    return [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f];
  }
  const glied = (name) => {
    const [art, seite] = name.split('_');
    const [oben, unten] =
      art === 'hand' ? ['oberarm', 'unterarm'] : ['oberschenkel', 'unterschenkel'];
    return [`${oben}_${seite}`, `${unten}_${seite}`];
  };
  const punkt = (name) => {
    if (name === 'kopf') return ort('kopf', 0, -150);
    if (name !== 'oberkoerper') return ort(name);
    const [unten, oben] = [ort('oberkoerper'), ort('kopf')];
    return unten && oben && [0, 1].map((i) => unten[i] * 0.35 + oben[i] * 0.65);
  };

  /** Dreht ein Gelenk probeweise, um zu sehen, in welche Richtung positive Winkel laufen. */
  function sinn(gelenk, ende) {
    const pose = lies();
    const wert = pose[gelenk] ?? 0;
    const vor = richtung(ort(gelenk), ende());
    setze({ [gelenk]: wert + 5 }, true);
    const nach = richtung(ort(gelenk), ende());
    setze({ [gelenk]: wert }, true);
    return Math.sign(kurz(nach - vor)) || 1;
  }

  function zieheGlied(name, ziel, griff) {
    const [oben, unten] = glied(name);
    const [S, E, H] = [ort(oben), ort(unten), ort(name)];
    const [a, b] = [weit(S, E), weit(E, H)];
    const d = Math.min(a + b - 0.01, Math.max(Math.abs(a - b) + 0.01, weit(S, ziel)));
    const pose = lies();
    const innen = Math.acos((a * a + d * d - b * b) / (2 * a * d)) * GRAD;
    const loesungen = [1, -1].map((seite) => {
      const w1 = richtung(S, ziel) + seite * innen;
      const E2 = [S[0] + a * Math.cos(w1 / GRAD), S[1] + a * Math.sin(w1 / GRAD)];
      const Z2 = [
        S[0] + (ziel[0] - S[0]) * (d / (weit(S, ziel) || 1)),
        S[1] + (ziel[1] - S[1]) * (d / (weit(S, ziel) || 1)),
      ];
      const dreh1 = kurz(w1 - richtung(S, E));
      const dreh2 = kurz(richtung(E2, Z2) - richtung(E, H) - dreh1);
      const neu = [
        [oben, dreh1 * griff.sinn[0]],
        [unten, dreh2 * griff.sinn[1]],
      ].map(([g, um]) => {
        const alt = pose[g] ?? 0;
        // Volle Umdrehungen mitprüfen, damit der Arm auch über Kopf in seinen Grenzen bleibt
        const wahl = [0, 360, -360].map((voll) => alt + um + voll);
        const nah = wahl.map((w) => Math.abs(w - klemme(w, gelenke[g])));
        return klemme(wahl[nah.indexOf(Math.min(...nah))], gelenke[g]);
      });
      // Wo landet die Hand nach dem Begrenzen?
      const v1 = richtung(S, E) + (neu[0] - (pose[oben] ?? 0)) * griff.sinn[0];
      const v2 =
        richtung(E, H) +
        (neu[0] - (pose[oben] ?? 0)) * griff.sinn[0] +
        (neu[1] - (pose[unten] ?? 0)) * griff.sinn[1];
      const da = [
        S[0] + a * Math.cos(v1 / GRAD) + b * Math.cos(v2 / GRAD),
        S[1] + a * Math.sin(v1 / GRAD) + b * Math.sin(v2 / GRAD),
      ];
      const sprung = Math.abs(neu[1] - (pose[unten] ?? 0));
      return { neu, fehler: weit(da, ziel) * 20 + sprung * (griff.umknicken ? -1 : 1) };
    });
    const [beste] = loesungen.sort((x, y) => x.fehler - y.fehler);
    setze({ [oben]: rund(beste.neu[0]), [unten]: rund(beste.neu[1]) });
  }

  function ziehe(name, ziel, griff) {
    if (name.includes('_')) return zieheGlied(name, ziel, griff);
    const mitte = ort(name);
    const um = kurz(richtung(mitte, ziel) - richtung(mitte, punkt(name))) * griff.sinn[0];
    setze({ [name]: rund(klemme((lies()[name] ?? 0) + um, gelenke[name])) });
  }

  function greife(name, umknicken = false) {
    if (!name.includes('_')) return { sinn: [sinn(name, () => punkt(name))] };
    const [oben, unten] = glied(name);
    // Verkürzte Glieder zeigen auf den Betrachter; zum Ziehen liegen sie wieder flach
    setze({ [`kurz_${oben}`]: 1, [`kurz_${unten}`]: 1 });
    return { umknicken, sinn: [sinn(oben, () => ort(unten)), sinn(unten, () => ort(name))] };
  }

  const zeiger = (ev) => {
    const r = buehne.getBoundingClientRect();
    return [gespiegelt() ? r.right - ev.clientX : ev.clientX - r.left, ev.clientY - r.top];
  };

  const punkte = Object.entries(ART).map(([name, titel]) => {
    const g = document.createElementNS(NS, 'g');
    g.setAttribute('tabindex', '0');
    g.setAttribute('role', 'button');
    g.setAttribute('aria-label', `${titel} (ziehen oder Pfeiltasten)`);
    g.innerHTML = `<title>${titel}</title><circle class="flaeche" r="20"/><circle class="punkt" r="8"/>`;
    ebene.append(g);
    let getippt = 0;
    // Sonst verschiebt der Finger auf dem Telefon die Seite statt der Figur
    g.addEventListener('touchstart', (ev) => ev.preventDefault(), { passive: false });
    g.addEventListener('pointerdown', (ev) => {
      ev.preventDefault();
      g.focus({ preventScroll: true });
      g.setPointerCapture(ev.pointerId);
      const start = zeiger(ev);
      let versatz;
      let griff;
      const bewegt = (e2) => {
        const z = zeiger(e2);
        if (!griff) {
          if (weit(z, start) < 3) return;
          merke();
          gezogen = name;
          griff = greife(name);
          const p = punkt(name);
          versatz = [p[0] - start[0], p[1] - start[1]];
        }
        ziehe(name, [z[0] + versatz[0], z[1] + versatz[1]], griff);
      };
      const ende = () => {
        g.removeEventListener('pointermove', bewegt);
        g.removeEventListener('pointerup', ende);
        g.removeEventListener('pointercancel', ende);
        const jetzt = performance.now();
        if (!griff && jetzt - getippt < 400 && name.includes('_')) {
          merke();
          ziehe(name, punkt(name), greife(name, true));
        }
        getippt = griff ? 0 : jetzt;
        gezogen = null;
        fertig();
      };
      g.addEventListener('pointermove', bewegt);
      g.addEventListener('pointerup', ende);
      g.addEventListener('pointercancel', ende);
    });
    g.addEventListener('keydown', (ev) => {
      const schritt = {
        ArrowLeft: [-8, 0],
        ArrowRight: [8, 0],
        ArrowUp: [0, -8],
        ArrowDown: [0, 8],
      }[ev.key];
      if (!schritt) return;
      ev.preventDefault();
      merke();
      const griff = greife(name);
      const [x, y] = punkt(name);
      ziehe(name, [x + schritt[0] * (gespiegelt() ? -1 : 1), y + schritt[1]], griff);
      fertig();
    });
    return { name, g };
  });

  return {
    ebene,
    /** Punkte an die Gelenke setzen; ohne = Namen, die gerade nicht gezogen werden können. */
    ordne(neuesSvg, neueGelenke, sichtbar = true, ohne = () => false) {
      svg = neuesSvg;
      gelenke = neueGelenke;
      const breite = buehne.clientWidth;
      const belegt = [];
      for (const { name, g } of punkte) {
        const teile = name.includes('_') ? [...glied(name), name] : [name];
        const da = sichtbar && !ohne(name) && teile.every((t) => gelenke[t] && ort(t));
        g.style.display = da ? '' : 'none';
        if (!da) continue;
        let [x, y] = punkt(name);
        // Liegen zwei Punkte übereinander (Seitenansicht), rückt der hintere zur Seite
        if (gezogen !== name) {
          const nah = belegt.find((p) => weit(p, [x, y]) < 30);
          seitlich[name] = nah ? nah[0] + (x < nah[0] ? -30 : 30) - x : 0;
        }
        x += seitlich[name];
        belegt.push([x, y]);
        g.setAttribute('transform', `translate(${gespiegelt() ? breite - x : x} ${y})`);
      }
    },
  };
}
