/**
 * Autoprolls, Mofa-Fahrer und Zweier-Gang in ein Artefakt setzen, in Bewegung.
 *
 *   const auto = await mountAutoproll(container, 'limousine', { ansicht: 'front', farbe: 'weinrot' });
 *   auto.destroy();
 *
 * Fahrzeuge: kompaktwagen, limousine, mofafahrer, rollerriese, rollerwinzling. ansicht: seite, front, ruecken.
 * Varianten (farbe, besetzung, lichter, stimmung, spiegeln): shared/brand/figuren/autoprolls/README.md.
 * Außerhalb des sichtbaren Bereichs pausiert das Fahrzeug, bei reduzierter Bewegung steht es still.
 */
import { loadSvg } from './brand.js';
import { baueAutoproll } from './brand/figuren/autoprolls/baustein.js';
import { onVisibilityChange, prefersReducedMotion } from './motion.js';

export async function mountAutoproll(container, name, { ansicht = 'seite', titel, ...wahl } = {}) {
  const endung = ansicht === 'seite' ? '' : `_${ansicht}`;
  const auto = baueAutoproll(await loadSvg(`figuren/autoprolls/${name}${endung}.svg`), wahl);
  const { root } = auto;
  root.style.cssText = 'display:block;width:100%;height:100%';
  if (titel) {
    root.setAttribute('role', 'img');
    root.setAttribute('aria-label', titel);
  } else root.setAttribute('aria-hidden', 'true');
  container.append(root);
  const stopObserving = prefersReducedMotion()
    ? () => {}
    : onVisibilityChange(root, (sichtbar) => (sichtbar ? auto.play() : auto.pause()));
  return {
    ...auto,
    destroy() {
      stopObserving();
      auto.pause();
      root.remove();
    },
  };
}
