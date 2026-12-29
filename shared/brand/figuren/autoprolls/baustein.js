/**
 * Fahrzeug aus dem SVG-Text bauen, stehend oder in Bewegung. Für die Bestandsseite und shared/autoproll.js.
 *
 *   const auto = baueAutoproll(text, { farbe: 'rot', lichter: true });
 *   container.append(auto.root); auto.play();
 */
import { setzeAutoproll } from './steuerung.js';

/** Weg je Sekunde in Einheiten der Zeichnung, solange jemand fährt. */
const TEMPO = 420;
let nummer = 0;

export function baueAutoproll(text, { spiegeln = false, ...wahl } = {}) {
  const id = `fahrzeug${nummer++}`;
  const root = new DOMParser().parseFromString(
    // Kennungen je Fahrzeug eindeutig, mehrere stehen im selben Dokument
    text
      .replace(/id="(karosserie|innenraum)/g, `id="${id}-$1`)
      .replace(/url\(#(karosserie|innenraum)/g, `url(#${id}-$1`),
    'image/svg+xml',
  ).documentElement;
  const [x, y, b, h] = root.getAttribute('viewBox').split(' ').map(Number);
  // Der Lichtkegel braucht in der Seitenansicht Platz
  const [links, rechts] = wahl.lichter && !root.dataset.ansicht ? [500, 60] : [0, 0];
  const box = [x - links, y, b + links + rechts, h];
  root.setAttribute('viewBox', box.join(' '));
  if (spiegeln) {
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('transform', `translate(${2 * box[0] + box[2]} 0) scale(-1 1)`);
    g.dataset.teil = 'spiegel';
    g.append(...root.childNodes);
    root.append(g);
  }
  const faehrt = wahl.besetzung !== 'leer' && wahl.stimmung !== 'doest';
  const setze = (sekunde) =>
    setzeAutoproll(root, sekunde, { ...wahl, strecke: faehrt ? sekunde * TEMPO : 0 });

  let bild = 0;
  let stand = 2.5;
  let zuletzt;
  const lauf = (jetzt) => {
    stand += (jetzt - (zuletzt ?? jetzt)) / 1000;
    zuletzt = jetzt;
    setze(stand);
    bild = requestAnimationFrame(lauf);
  };
  setze(stand);
  return {
    root,
    setze,
    play() {
      if (!bild) bild = requestAnimationFrame(lauf);
    },
    pause() {
      cancelAnimationFrame(bild);
      bild = 0;
      zuletzt = undefined;
    },
  };
}
