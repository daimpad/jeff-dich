/**
 * Element der Bibliothek einsetzen. Läuft ohne Abhängigkeiten: im Artefakt, im Film und auf der Übersichtsseite.
 *
 *   const el = baueElement(markup, { bewegung: 'schweben' });
 *   container.append(el.root);
 *   el.pause(); el.zeit(2.5); el.play();
 *
 * markup    SVG-Text eines Elements; seine Teile bewegen sich von selbst
 * bewegung  Bewegung des ganzen Elements, siehe BEWEGUNGEN mit aussen: true
 * um        Drehpunkt dafür: 'oben' (hängt), 'mitte' oder 'unten' (steht); Vorgabe je Bewegung
 * werte     Stellgrößen, etwa { a: '6deg', h: '12px', d: '3s' } für Winkel, Hub und Dauer
 * ruhig     Namen von Teilen, die stillstehen sollen, etwa ['lid']
 * versatz   Sekunden, damit mehrere gleiche Elemente nicht im Gleichschritt laufen
 */
import { BEWEGUNGEN } from './bewegungen.js';

const UM = { oben: '50% 0', mitte: '50% 50%', unten: '50% 100%' };
let nummer = 0;

/** IDs je Einsatz eindeutig machen, damit sich Masken mehrerer Kopien nicht in die Quere kommen. */
function eigeneIds(markup) {
  const nr = ++nummer;
  return markup
    .replace(/(\sid=")([^"]+)"/g, `$1$2-e${nr}"`)
    .replace(/(url\(#)([^)]+)\)/g, `$1$2-e${nr})`)
    .replace(/(href="#)([^"]+)"/g, `$1$2-e${nr}"`);
}

export function baueElement(
  markup,
  { bewegung, um, werte = {}, ruhig = [], versatz = 0, spiegeln = false } = {},
) {
  const root = document.createElement('div');
  root.innerHTML = eigeneIds(markup);
  const svg = root.querySelector('svg');
  svg.style.cssText = 'display:block;width:100%;height:100%;overflow:visible';
  svg.setAttribute('aria-hidden', 'true');
  if (spiegeln) svg.style.transform = 'scaleX(-1)';
  for (const name of ruhig)
    for (const teil of svg.querySelectorAll(`[data-teil="${name}"]`)) teil.style.animation = 'none';

  if (bewegung) {
    if (!BEWEGUNGEN[bewegung]?.aussen) throw new Error(`Unbekannte Bewegung: ${bewegung}`);
    const stil = document.createElement('style');
    stil.textContent = BEWEGUNGEN[bewegung].css;
    const huelle = document.createElement('div');
    huelle.className = bewegung;
    huelle.style.height = '100%';
    if (um) huelle.style.transformOrigin = UM[um];
    for (const [k, w] of Object.entries(werte)) huelle.style.setProperty(`--${k}`, w);
    huelle.append(svg);
    root.append(stil, huelle);
  }

  let start = versatz;
  const setze = (lauf) => {
    root.style.setProperty('--lauf', lauf);
    root.style.setProperty('--t', `${start}s`);
  };
  setze('running');
  return {
    root,
    svg,
    play: () => root.style.setProperty('--lauf', 'running'),
    pause: () => root.style.setProperty('--lauf', 'paused'),
    /** Hält das Bild bei dieser Sekunde an, für Einzelbilder im Film. */
    zeit: (sekunde) => {
      start = versatz + sekunde;
      setze('paused');
    },
  };
}
