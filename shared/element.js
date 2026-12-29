/**
 * Element aus der Bibliothek in ein Artefakt setzen (Übersicht: shared/brand/bibliothek/).
 *
 *   const uhu = await mountElement(container, 'uhu', { zeit: 'nacht' });
 *   const brezel = await mountElement(container, 'brezel', { bewegung: 'schweben' });
 *   uhu.destroy();
 *
 * Der Container bestimmt die Größe. Außerhalb des sichtbaren Bereichs pausiert das Element, bei reduzierter Bewegung steht es still.
 * Weitere Optionen: siehe shared/brand/bibliothek/element.js.
 */
import { brandUrl, loadSvg } from './brand.js';
import { baueElement } from './brand/bibliothek/element.js';
import { onVisibilityChange } from './motion.js';

let katalog;

/** Katalog aller Elemente: { themen, elemente }. */
export const ladeKatalog = () =>
  (katalog ??= fetch(brandUrl('bibliothek/katalog.json')).then((res) => {
    if (!res.ok) throw new Error('Katalog der Bibliothek nicht gefunden');
    return res.json();
  }));

export async function mountElement(container, id, { zeit = 'nacht', titel, ...optionen } = {}) {
  const eintrag = (await ladeKatalog()).elemente.find((e) => e.id === id);
  if (!eintrag) throw new Error(`Kein Element „${id}“ in der Bibliothek`);
  const markup = await loadSvg(eintrag.datei.replace('{zeit}', zeit));
  const element = baueElement(markup, optionen);
  const { root } = element;
  root.style.cssText += ';width:100%;height:100%';
  // Schmuck bleibt für Vorleseprogramme unsichtbar, außer das Element bekommt einen Titel
  if (titel) {
    root.setAttribute('role', 'img');
    root.setAttribute('aria-label', titel);
  }
  container.append(root);
  const stopObserving = onVisibilityChange(root, (sichtbar) =>
    sichtbar ? element.play() : element.pause(),
  );
  return {
    ...element,
    destroy: () => {
      stopObserving();
      root.remove();
    },
  };
}
