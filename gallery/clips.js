/** Seite „Clips“. Der Inhalt kommt aus film/gezeigt/, neue Clips trägt film/zeigen.mjs dort ein. */
import '../shared/fonts/page.css';
import './style.css';
import { navigation } from '../shared/brand/navigation.js';
import clips from '../film/gezeigt/clips.json';

navigation('clips', {
  wurzel: './',
  marke: import.meta.env.DEV ? './shared/brand/' : './brand/',
});

const dateien = import.meta.glob('../film/gezeigt/*.{mp4,jpg}', {
  eager: true,
  query: '?url',
  import: 'default',
});
const datei = (name) => dateien[`../film/gezeigt/${name}`];
const h = (tag, eigenschaften = {}, ...kinder) => {
  const el = Object.assign(document.createElement(tag), eigenschaften);
  el.append(...kinder);
  return el;
};

const FORMATE = [
  // Die Anteile entsprechen den Seitenverhältnissen, so sind beide Filme nebeneinander gleich hoch
  ['hoch', 'Hochformat', 'w-3/5 sm:w-auto sm:flex-[81]', 'aspect-9/16'],
  ['quer', 'Querformat', 'w-full sm:w-auto sm:flex-[256]', 'aspect-video'],
];

const film = (clip, [format, name, breite, verhaeltnis]) =>
  h(
    'figure',
    { className: `min-w-0 ${breite}` },
    h('video', {
      src: datei(`${clip.id}-${format}.mp4`),
      poster: datei(`${clip.id}-${format}.jpg`),
      controls: true,
      playsInline: true,
      preload: 'none',
      ariaLabel: `${clip.titel}, ${name}`,
      className: `${verhaeltnis} w-full rounded-lg bg-black focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-secondary`,
    }),
    h('figcaption', { className: 'mt-2 text-sm text-white/75', textContent: name }),
  );

const tag = (vom) =>
  new Date(vom).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' });

document.getElementById('inhalt').append(
  ...clips.map((clip) =>
    h(
      'section',
      { id: clip.id, className: 'max-w-5xl scroll-mt-4 pt-10' },
      h('h2', { className: 'text-2xl text-secondary', textContent: clip.titel }),
      h('p', {
        className: 'mt-1 text-sm text-white/75',
        textContent: `${clip.stand}, ${tag(clip.vom)}`,
      }),
      h('p', { className: 'mt-2 max-w-3xl text-white/90', textContent: clip.text }),
      h(
        'div',
        { className: 'mt-4 flex flex-col gap-5 sm:flex-row' },
        ...FORMATE.map((f) => film(clip, f)),
      ),
    ),
  ),
);

// Es läuft immer nur ein Film; „play“ steigt nicht auf, deshalb beim Einfangen
document.addEventListener(
  'play',
  (e) =>
    document.querySelectorAll('video').forEach((v) => {
      if (v !== e.target) v.pause();
    }),
  true,
);
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
