# Band-Figuren: eine Fassung je Figur

Sängerin, Gitarrist, Bassistin und Schlagzeuger in vereinfachtem Comicstil: Jede Figur hat einen Kopf und je
Material genau eine Farbe, ohne Schatten und Verläufe. Vorlage ist das gemeinsame Bandbild. Zum Durchsehen:
[`uebersicht.html`](https://daimpad.github.io/jeff-dich/brand/figuren/uebersicht.html) (nach dem Deploy).

| Figur        | Posen | Mimik                               | Motive |
| ------------ | ----: | ----------------------------------- | -----: |
| Sängerin     |     9 | neutral, lachen, singen, zwinkern   |     33 |
| Gitarrist    |     7 | neutral, grinsen, lachen, zwinkern  |     25 |
| Bassistin    |     6 | neutral, lachen, zwinkern           |     16 |
| Schlagzeuger |     5 | neutral, lachen, schreien, zwinkern |     17 |

Die Rückansicht (`ruecken`) gibt es einmal je Figur. Alle Motive stehen in [`Inventar.tsv`](Inventar.tsv).

## Dateien

| Ordner              | Inhalt                                                                       |
| ------------------- | ---------------------------------------------------------------------------- |
| `<figur>/svg/`      | Vektor, transparent: `<pose>_<mimik>.svg`                                    |
| `<figur>/hell/`     | Vektor mit heller Kontur für dunkle Flächen, zum Beispiel Dunkelgrün         |
| `<figur>/animiert/` | Vektor mit Kopfnicken (CSS), `<pose>.svg`                                    |
| `<figur>/png/`      | transparent, 1600 px hoch                                                    |
| `teile/<figur>/`    | Köpfe und Körper getrennt, dazu `posen.json` mit der Lage des Kopfes je Pose |
| `instrumente/`      | Gitarre, Bass, Mikrofon, Schlagzeug, Sticks                                  |
| `band/`             | alle vier zusammen: stehend und auf der Bühne                                |

## Bewegliche Figuren im Profil

`rigs/<figur>.svg` ist je Figur eine Seitenansicht mit Gelenken. Ausprobieren, Posen einstellen und als SVG oder PNG
speichern: [`rigs.html`](https://daimpad.github.io/jeff-dich/brand/figuren/rigs.html) (nach dem Deploy).

- Beweglich sind Kopf, Kiefer, Brauen, Oberkörper, Schultern, Ellbogen, Handgelenke, Hüften, Knie und Füße. Augen
  lassen sich schließen, Hände wechseln zwischen offen und Faust, in die Faust passen Mikrofon und Sticks.
- Jedes Gelenk ist eine Gruppe mit `data-teil` und Drehpunkt `data-px`/`data-py`. Gesteuert wird über
  [`rigs/steuerung.js`](rigs/steuerung.js) mit `setzePose()`; fertige Posen, Gehen und Kopfnicken liegen dort bei.
- Das Profilgesicht folgt einer neuen Vorlage, weil es im Bandbild kein Profil gibt.
- Der hintere Arm und das hintere Bein sind Kopien der vorderen; die hintere Hand ist eigens gezeichnet (Handfläche statt
  Handrücken).
- Alle Flächen sind geschlossen und haben eine einheitliche Strichstärke: 3 außen, 2 innen, 1,5 für sehr kleine Details.
- Gitarre, Bass und Schlagzeug fehlen im Profil, dazu gibt es noch keine Seitenansicht mit passenden Griffen.

## Farben

Verbindlich sind die Werte in [`Farbpalette.tsv`](Farbpalette.tsv), abgebildet in
[`Farbpalette.png`](Farbpalette.png). Im SVG ist jede Farbe ein Pfad mit eigener `id` (`haut`, `haar`, `jeans`, …),
die schwarzen Linien liegen als eigener Pfad `linien` darüber. Umfärben geht so mit einer einzigen Änderung.

## Verwenden

```js
import { brandUrl } from '../../shared/brand.js';

img.src = brandUrl('figuren/saengerin/svg/mikro_singend_singen.svg');
```

- `animiert/` berücksichtigt `prefers-reduced-motion`.
- Spiegeln geht per CSS: `transform: scaleX(-1)`.
- Neue Kombination aus Teilen: Körper laden, den Kopf mit `transform="matrix(…)"` aus `posen.json` (`kopf`, zeilenweise
  a c e / b d f) darüberlegen. Drehpunkt für Bewegungen ist `nacken`.
- Mehrere Figuren inline auf einer Seite teilen sich `id`-Namen. Dann als `<img>` einbinden oder IDs mit Präfix versehen.

## Grenzen

- Der Kopf schaut in allen Vorderansichten im Dreiviertelblick. Das Profil gibt es nur als bewegliche Figur in `rigs/`.
- In den festen Posen ist nur der Kopf beweglich, Arme und Beine bewegen sich nur in den Rigs.
- Stiefel und Falten sind je Pose etwas unterschiedlich fein gezeichnet.
