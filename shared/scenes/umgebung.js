/**
 * Bewegte Umgebungen: Vulkaneifel und Festivalbühne, bei Tag oder Nacht.
 *
 *   const scene = await mountUmgebung(container, { szene: 'buehne', zeit: 'nacht', band: true });
 *   scene.play(); scene.pause(); scene.destroy();
 *
 * Gestapelte SVG-Ebenen aus shared/brand/umgebungen/ebenen/: ruhende als <img>, bewegte inline.
 * Die Bewegung (Lava, Rauch, Herzen, Licht, Pegel, Band) steckt als CSS in den SVGs selbst und schließt
 * alle 12 Sekunden nahtlos. Reduzierte Bewegung zeigt das ruhige Bild.
 *
 * Der Container braucht eine Höhe (z. B. aspect-ratio); die Szene füllt ihn wie object-fit: cover.
 */
import { brandUrl, loadSvg } from '../brand.js';
import { onVisibilityChange } from '../motion.js';

// Ebenen von hinten nach vorn; focus: Bildmitte bei schmalen und breiten Ausschnitten
const SZENEN = {
  vulkaneifel: {
    label: 'Comic-Landschaft der Vulkaneifel mit rauchendem Vulkan, aus dem Herzen steigen',
    focus: [0.35, 0.3],
    ebenen: ['1-hintergrund', '2-ausbruch', '3-landschaft', '4-lava-herzen'],
    bewegt: ['2-ausbruch', '4-lava-herzen'],
  },
  buehne: {
    label: 'Festivalbühne mit Vulkandach, aus dem Herzen steigen',
    focus: [0.5, 0.4],
    ebenen: [
      '1-hintergrund',
      '2-ausbruch',
      '3-buehne-hinten',
      '4-licht',
      'band',
      '5-buehne-vorn',
      '6-lava-pegel-herzen',
    ],
    bewegt: ['2-ausbruch', '4-licht', 'band', '6-lava-pegel-herzen'],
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
  const { label, focus, ebenen, bewegt } = SZENEN[szene];
  const ordner = `umgebungen/ebenen/${szene}_${zeit === 'nacht' ? 'nacht' : 'tag'}`;
  const root = document.createElement('div');
  root.className = 'ug';
  root.setAttribute('role', 'img');
  root.setAttribute('aria-label', label);
  root.style.setProperty('--lauf', 'paused');
  root.innerHTML = `<style>${css}</style><div class="ug-stage" style="--fx:${focus[0]};--fy:${focus[1]}"></div>`;
  const stage = root.querySelector('.ug-stage');

  const laden = [];
  for (const ebene of ebenen) {
    if (ebene === 'band' && !band) continue;
    const pfad = ebene === 'band' ? 'umgebungen/ebenen/band.svg' : `${ordner}/${ebene}.svg`;
    const el = document.createElement(bewegt.includes(ebene) ? 'div' : 'img');
    el.className = 'ug-layer';
    if (el instanceof HTMLImageElement) {
      el.alt = '';
      el.src = brandUrl(pfad);
    } else {
      laden.push(loadSvg(pfad).then((svg) => (el.innerHTML = svg)));
    }
    stage.append(el);
  }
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
    play,
    pause,
    destroy: () => {
      stopObserving();
      root.remove();
    },
  };
}
