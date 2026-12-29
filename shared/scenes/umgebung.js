/**
 * Bewegte Umgebungen: Vulkaneifel, Festivalbühne, sechs Landschaften und sieben Räume, bei Tag oder Nacht.
 *
 *   const scene = await mountUmgebung(container, { szene: 'buehne', zeit: 'nacht', band: true });
 *   scene.play(); scene.pause(); scene.destroy();
 *   scene.figuren.append(el);  // Ebene für Figuren, in Räumen hinter Sitzreihen, Tafel oder Bank
 *
 * Gestapelte SVG-Ebenen aus shared/brand/umgebungen/ebenen/: ruhende als <img>, bewegte inline.
 * Die Bewegung (Lava, Rauch, Herzen, Licht, Band) steckt als CSS in den SVGs selbst und schließt
 * alle 12 Sekunden nahtlos. Reduzierte Bewegung zeigt das ruhige Bild.
 *
 * Der Container braucht eine Höhe (z. B. aspect-ratio); die Szene füllt ihn wie object-fit: cover.
 */
import { brandUrl, loadSvg } from '../brand.js';
import { onVisibilityChange } from '../motion.js';

// focus: Bildmitte bei schmalen und breiten Ausschnitten. Die Ebenen nennt ebenen.json der Szene.
const SZENEN = {
  vulkaneifel: {
    label: 'Comic-Landschaft der Vulkaneifel mit rauchendem Vulkan, aus dem Herzen steigen',
    focus: [0.35, 0.3],
  },
  buehne: {
    label: 'Festivalbühne mit Bogendach, links und rechts Planen mit dem Bild des Vulkans',
    focus: [0.5, 0.4],
  },
  steinbruch: {
    label: 'Basaltsteinbruch als Amphitheater mit Säulenbühne, Uhu und Spiegelkugel am Grubenkran',
    focus: [0.5, 0.6],
  },
  maar: {
    label: 'Maar mit Kapelle, in dem ein Ungeheuer schwimmt; auf dem Steg Verstärker und Gitarre',
    focus: [0.55, 0.6],
  },
  streuobstwiese: {
    label: 'Streuobstwiese, an deren Bäumen Instrumente wachsen, davor Böcke mit Irokesen',
    focus: [0.35, 0.6],
  },
  buchenwald: {
    label: 'Buchenwald mit Lichterkette, Rothirsch und leuchtenden Pilzen',
    focus: [0.45, 0.6],
  },
  steiningen: {
    label:
      'Blick auf Steiningen mit der Kirche St. Mauritius, Fachwerkhaus, Bürgerhaus und Pferden auf der Wiese',
    focus: [0.45, 0.6],
  },
  allscheid: {
    label: 'Kapelle bei Allscheid an der Landstraße, in der Ferne liegt Steiningen',
    focus: [0.3, 0.6],
  },
  allscheidinnen: {
    label: 'Kapelle bei Allscheid von innen, Nische aus rotem Sandstein mit Kerzen und Figuren',
    focus: [0.5, 0.5],
  },
  kino: {
    label: 'Kinosaal mit Vulkanfilm auf der Leinwand, Lavalampen und Popcornwagen',
    focus: [0.5, 0.4],
  },
  dorfgemeinschaftshaus: {
    label: 'Dorfgemeinschaftshaus mit Bühne, Wimpelkette, Spiegelplektrum und Kuchentafel',
    focus: [0.5, 0.5],
  },
  kneipe: {
    label: 'Dorfkneipe mit Tresen, Zapfanlage aus Basalt, Kachelofen und Geweihleuchtern',
    focus: [0.45, 0.6],
  },
  grillhuette: {
    label: 'Offene Grillhütte mit Schwenkgrill über dem Feuer und Lichterkette',
    focus: [0.5, 0.6],
  },
  backhaus: {
    label: 'Backhaus aus Bruchstein, im Ofen brennt Feuer, davor ein Tisch mit Broten',
    focus: [0.5, 0.6],
  },
  bushaltestelle: {
    label: 'Bushaltestelle als Dorftreff mit kleiner Bühne, dahinter der Tourbus',
    focus: [0.55, 0.6],
  },
};

const css = `
.ug{position:absolute;inset:0;overflow:hidden;container-type:size;background:#002808}
.ug-stage{--sw:max(100cqw,calc(100cqh * 16 / 9));position:absolute;width:var(--sw);aspect-ratio:16/9;pointer-events:none;
  left:calc((100cqw - var(--sw)) * var(--fx));top:calc((100cqh - var(--sw) * 9 / 16) * var(--fy))}
.ug-layer{position:absolute;inset:0;width:100%;height:100%}
.ug-layer>svg{display:block;width:100%;height:100%}
`;

export async function mountUmgebung(
  container,
  { szene = 'vulkaneifel', zeit = 'tag', band = false } = {},
) {
  const { label, focus } = SZENEN[szene];
  const ordner = `umgebungen/ebenen/${szene}_${zeit === 'nacht' ? 'nacht' : 'tag'}`;
  const antwort = await fetch(brandUrl(`${ordner}/ebenen.json`));
  if (!antwort.ok) throw new Error(`Ebenen von ${szene} nicht gefunden`);
  const ebenen = (await antwort.json()).filter((ebene) => !ebene.band || band);
  const root = document.createElement('div');
  root.className = 'ug';
  root.setAttribute('role', 'img');
  root.setAttribute('aria-label', label);
  root.style.setProperty('--lauf', 'paused');
  root.innerHTML = `<style>${css}</style><div class="ug-stage" style="--fx:${focus[0]};--fy:${focus[1]}"></div>`;
  const stage = root.querySelector('.ug-stage');

  const laden = [];
  const figuren = document.createElement('div');
  figuren.className = 'ug-layer';
  for (const { datei, bewegt, vorn } of ebenen) {
    if (vorn && !figuren.parentNode) stage.append(figuren);
    const pfad = `${ordner}/${datei}`;
    const el = document.createElement(bewegt ? 'div' : 'img');
    el.className = 'ug-layer';
    if (el instanceof HTMLImageElement) {
      el.alt = '';
      el.src = brandUrl(pfad);
    } else {
      laden.push(loadSvg(pfad).then((svg) => (el.innerHTML = svg)));
    }
    stage.append(el);
  }
  if (!figuren.parentNode) stage.append(figuren);
  container.append(root);
  try {
    await Promise.all(laden);
  } catch (error) {
    root.remove();
    throw error;
  }

  const play = () => root.style.setProperty('--lauf', 'running');
  const pause = () => root.style.setProperty('--lauf', 'paused');
  const stopObserving = onVisibilityChange(root, (visible) => (visible ? play() : pause()));

  return {
    el: root,
    stage,
    figuren,
    play,
    pause,
    destroy: () => {
      stopObserving();
      root.remove();
    },
  };
}
