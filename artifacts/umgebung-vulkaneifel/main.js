import { mountUmgebung } from '../../shared/scenes/umgebung.js';

/** Vulkaneifel als bewegter Hintergrund; `zeit="nacht"` am Element zeigt die Nacht. */
export default function mount(root, { host }) {
  root.innerHTML = `<section class="relative aspect-video w-full overflow-hidden bg-primary"></section>`;
  const zeit = host.getAttribute('zeit') ?? 'tag';
  let scene;
  let disposed = false;
  mountUmgebung(root.querySelector('section'), { szene: 'vulkaneifel', zeit }).then((s) => {
    scene = s;
    if (disposed) scene.destroy();
  });
  return () => {
    disposed = true;
    scene?.destroy();
  };
}
