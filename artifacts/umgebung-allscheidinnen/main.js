import { mountUmgebung } from '../../shared/scenes/umgebung.js';

/** Inneres der Kapelle bei Allscheid als bewegter Hintergrund; `zeit="tag"` am Element zeigt den Gewitterabend. */
export default function mount(root, { host }) {
  root.innerHTML = `<section class="relative aspect-video w-full overflow-hidden bg-primary"></section>`;
  const zeit = host.getAttribute('zeit') ?? 'nacht';
  let scene;
  let disposed = false;
  mountUmgebung(root.querySelector('section'), { szene: 'allscheidinnen', zeit }).then((s) => {
    scene = s;
    if (disposed) scene.destroy();
  });
  return () => {
    disposed = true;
    scene?.destroy();
  };
}
