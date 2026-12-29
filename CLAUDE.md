# Hinweise für die Arbeit in diesem Repo

Design-Artefakte (Animationen, interaktive Elemente) für jeff-dich.de (WordPress, Divi 5).
Antworten und Kommentare auf Deutsch.

## Gestaltungsregeln (zuerst lesen)

@REGELN.md

`REGELN.md` ist die einzige verbindliche Quelle für CI, Symbolik, Szenen, Figuren, Bewegung, Clips und Mundart. Vor jeder
gestalterischen Arbeit lesen und das Ergebnis vor dem Mergen dagegen prüfen. READMEs beschreiben nur die technische Umsetzung.
Neue Entscheidungen dort eintragen und die alte Regel ersetzen, Regeln nirgends doppelt führen.

## Aufbau eines Artefakts

- `artifacts/<id>/` – id: `^[a-z][a-z0-9-]*$`; Ordner mit `_` am Anfang werden nicht gebaut.
- Neu immer per `npm run new -- <id> "Titel"`.
- `main.js` exportiert `default function mount(root, ctx)` und gibt eine Aufräumfunktion zurück.
- `index.html` nur für die Seitenvorschau; Logik gehört in `main.js`.

## Regeln (wegen Shadow DOM und Mehrfacheinbindung)

- DOM nur über `root` abfragen, nie `document.querySelector`; kein globaler Zustand.
- GSAP: `gsap.context(fn, root)` oder `gsap.matchMedia(root)`; Aufräumen mit `.revert()`.
- Styles in `style.css` auf `.jd-root` oder Tailwind-Klassen beziehen, nie auf `html`/`body`.
- `@import 'tailwindcss' source('./')` beibehalten (begrenzt Tailwind auf das Artefakt).
- Keine `vh`-Höhen für die Gesamthöhe (stört die automatische iframe-Höhe).
- `prefers-reduced-motion` respektieren (`shared/motion.js`); Render-Loops außerhalb des Viewports pausieren.
- Three.js mit benannten Imports (`import { Scene } from 'three'`), damit Tree-Shaking greift.
- Lottie über `lottie-web/build/player/lottie_light` (kein eval).
- Keine externen CDNs oder Google Fonts (DSGVO); alles über npm bündeln.
- Große Medien (Video) nicht importieren, sondern aus der WordPress-Mediathek per URL laden.

## CI im Code (Regeln: REGELN.md, Tokens: shared/theme.css)

- Farbklassen in Artefakten: `primary`, `secondary`, `accent`, `signal`. Nur diese plus Weiß/Schwarz; Abstufungen als deckende Mischtöne
  (`color-mix`), nicht über Opazität.
  Gute Kontraste: Gold oder Weiß auf Dunkelgrün. Lila und Rot nicht als Text auf Dunkelgrün.
- Schrift: Alata ist `font-sans`, Blaka ist `font-display`; für Blaka `@import '../../shared/fonts/blaka.css'` in `style.css` ergänzen.

## Marke (shared/brand, siehe shared/brand/README.md)

- Logos (Wortmarke, Monogramm; weiß/grün), Band-Figuren (bass, drums, gitarre, voice), Szenen (vulkan).
- Tiere, Pflanzen, Instrumente, Gegenstände: zuerst in der Bibliothek nachsehen (`shared/brand/bibliothek/README.md`), einsetzen mit
  `mountElement()` aus `shared/element.js`, im Film mit `<Element>`. Neue Motive dort eintragen statt im Artefakt zeichnen.
- Logos per `?raw` inline; große Figuren/Szenen per `brandUrl()`/`loadSvg()` aus `shared/brand.js`
  zur Laufzeit laden statt bündeln.
- Logos nicht verzerren, umfärben nur in CI-Farben.
- Band-Figuren mit `mountRig()` aus `shared/rig.js` darstellen (Bildebenen, GPU) und über CSS-Variablen
  `--<teil>-r/-x/-y/-s` an `rig.el` animieren; Ruhewert von `-s` ist 1. Teile und Grenzwerte: shared/brand/README.md.
- Regionen in `<figur>.rig.json` ändern und danach `npm run rig -- <figur>` ausführen, nie die SVG von Hand.
- Gemeinsame Bausteine: `shared/band.js` (`mountBand`), `shared/scenes/vulkan-landschaft.js`
  (`mountVulkanLandschaft`). In `shared/` keine Tailwind-Klassen verwenden (Tailwind scannt nur den
  Artefakt-Ordner) – dort Inline-Styles oder eigenes CSS.
- GSAP-Tweens auf CSS-Variablen brauchen gesetzte Startwerte (`mountRig` setzt die Ruhewerte).
- Animations-Schleifen exakt auf ihre Länge begrenzen (nichts über das Schleifenende hinaus), sonst laufen
  mehrere Figuren auseinander.

## Film (film/, siehe film/README.md)

- Clips für soziale Medien mit Remotion, eigenes `package.json`. Webseite und Artefakte bleiben bei SVG und GSAP.
- Jeder Clip läuft im Hoch- und im Querformat, mit eigener Kamerafahrt je Format.
- Bewegung nur aus der Zeit rechnen (`useSekunde()`), nie mit CSS-Animation, GSAP oder Zufall ohne festen Startwert.
- Figuren und Umgebungen kommen direkt aus `shared/brand`, nichts kopieren. Neue Posen gehören in die
  `steuerung*.js` der Rigs, dann hat sie auch die Webseite.

## Ablage

- Alles für Jeff Dich kommt in dieses Repo, nicht Öffentliches in das private `jeff-dich-intern`, nie in
  `erklaervideos` oder ein anderes. Die Erklärvideos dienen nur zur
  Inspiration und als technisches Vorbild: kein CI, keine Stilregeln und keine Geschichten übernehmen oder dorthin übertragen.
- Gültig ist, was auf `main` liegt. Vorschauen und ältere Stände in der Projektablage nicht als Quelle benutzen.
- Das Repo ist öffentlich. Nicht hierher gehören: Einzelklänge der Klangbibliothek, Sprachaufnahmen und private Angaben.
  Sie liegen in der Projektablage und werden in `jeff-dich-intern` gesichert.

## Mergen

Eigene Pull Requests nach grüner CI ohne Konflikte direkt mergen (Squash), ohne auf Rückfrage zu warten.
Dependabot-PRs merged der Job `automerge` in `.github/workflows/ci.yml`.

## Prüfen

`npm run check` (Lint, Prettier, Build). Nach Änderungen an Zeichenskripten oder erzeugten Dateien committen und `python3 tools/drift.py`
ausführen: Es baut alles neu und meldet, was nicht zu seinem Skript passt. Erzeugte Dateien nie von Hand ändern.
Snippets > 150 KB per Shortcode statt Code-Modul einbinden.
