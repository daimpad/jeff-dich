/**
 * Gemeinsame Navigation aller Seiten auf GitHub Pages, ganz oben im Dokument:
 *   navigation('bestand')              in shared/brand/<ordner>/
 *   navigation('start', { wurzel, marke })  auf den Seiten im Hauptordner
 */
const SEITEN = {
  start: ['Übersicht', ({ wurzel }) => wurzel],
  figuren: ['Figuren bewegen', ({ marke }) => `${marke}figuren/rigs.html`],
  bestand: ['Bibliothek', ({ marke }) => `${marke}bibliothek/`],
  motive: ['Motive der Band', ({ marke }) => `${marke}figuren/uebersicht.html`],
  clips: ['Clips', ({ wurzel }) => `${wurzel}clips.html`],
  artefakte: ['Für die Webseite', ({ wurzel }) => `${wurzel}artefakte.html`],
};

// Die Schriften legt scripts/build-embeds.mjs neben die Marke, keine Anfragen nach außen (DSGVO)
const schrift = (name, marke) =>
  `@font-face { font-family: ${name}; font-display: swap; src: url('${marke}schriften/${name.toLowerCase()}-latin-400-normal.woff2') format('woff2'); }\n`;
const STIL = `
.jd-navigation { display: flex; flex-wrap: wrap; gap: 2px 26px; padding: 12px max(20px, calc((100vw - 1500px) / 2));
  border-bottom: 1px solid rgb(255 255 255 / 0.25); background: #002808; font-size: 16px; line-height: 1.4; }
.jd-navigation a { padding: 5px 0; border-bottom: 2px solid transparent; color: #fff; text-decoration: none; }
.jd-navigation a:hover, .jd-navigation a[aria-current] { border-color: #e9b628; color: #e9b628; }
.jd-navigation a:focus-visible { outline: 3px solid #e9b628; outline-offset: 3px; }
`;

export function navigation(
  aktiv,
  {
    marke = '../',
    // Beim Entwickeln liegt die Marke unter shared/brand, veröffentlicht unter brand
    wurzel = location.pathname.includes('/shared/brand/') ? '../../../' : '../../',
  } = {},
) {
  const nav = document.createElement('nav');
  nav.className = 'jd-navigation';
  nav.setAttribute('aria-label', 'Seiten');
  for (const [id, [text, ziel]] of Object.entries(SEITEN)) {
    const a = document.createElement('a');
    a.href = ziel({ wurzel, marke });
    a.textContent = text;
    if (id === aktiv) a.setAttribute('aria-current', 'page');
    nav.append(a);
  }
  const stil = document.createElement('style');
  // Hauptordner und Bibliothek bringen ihre Schriften selbst mit
  const eigene = ['figuren', 'motive'].includes(aktiv);
  stil.textContent = `${eigene ? schrift('Alata', marke) + schrift('Blaka', marke) : ''}${STIL}`;
  document.head.append(stil);
  document.body.prepend(nav);
}
