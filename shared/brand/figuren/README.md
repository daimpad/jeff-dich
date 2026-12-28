# Band-Figuren: eine Fassung je Figur

Sängerin, Gitarrist, Bassistin und Schlagzeuger in vereinfachtem Comicstil: Jede Figur hat einen Kopf und je
Material genau eine Farbe, ohne Schatten und Verläufe. Vorlage ist das gemeinsame Bandbild. Zum Durchsehen:
[`uebersicht.html`](https://daimpad.github.io/jeff-dich/brand/figuren/uebersicht.html) (nach dem Deploy).

Eigene Posen: Im [Figuren-Baukasten](https://daimpad.github.io/jeff-dich/brand/figuren/rig/baukasten.html) lassen sich
alle vier Figuren bewegen und als SVG oder PNG speichern. Technik dazu in [`rig/`](rig/README.md).

| Figur        | Posen | Mimik                               | Motive |
| ------------ | ----: | ----------------------------------- | -----: |
| Sängerin     |    15 | neutral, lachen, singen, zwinkern   |     39 |
| Gitarrist    |    12 | neutral, grinsen, lachen, zwinkern  |     30 |
| Bassistin    |    11 | neutral, lachen, zwinkern           |     21 |
| Schlagzeuger |    10 | neutral, lachen, schreien, zwinkern |     22 |

Seitenansichten (`seite_links`, `seite_rechts`, `seite_gehen`, `seite_rennen`, bei der Sängerin auch `seite_mikro`) und
Rückansichten (`ruecken`, `ruecken_jubel`) gibt es mit je einem Gesicht. Alle Motive stehen in [`Inventar.tsv`](Inventar.tsv).

## Dateien

| Ordner              | Inhalt                                                                       |
| ------------------- | ---------------------------------------------------------------------------- |
| `<figur>/svg/`      | Vektor, transparent: `<pose>_<mimik>.svg`                                    |
| `<figur>/hell/`     | Vektor mit heller Kontur für dunkle Flächen, zum Beispiel Dunkelgrün         |
| `<figur>/animiert/` | Vektor mit Kopfnicken (CSS), `<pose>.svg`                                    |
| `<figur>/png/`      | transparent, 1600 px hoch                                                    |
| `teile/<figur>/`    | Köpfe und Körper getrennt, dazu `posen.json` mit der Lage des Kopfes je Pose |
| `instrumente/`      | Gitarre, Bass, Mikrofon, Schlagzeug, Sticks                                  |
| `band/`             | alle vier zusammen: stehend, auf der Bühne und unterwegs (Seitenansicht)     |
| `rig/`              | bewegliche Figuren und Baukasten                                             |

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

- Der Kopf schaut in allen Vorderansichten im Dreiviertelblick.
- In den fertigen Motiven sind Arme und Beine fest. Beweglich sind sie im Rig.
- Stiefel und Falten sind je Pose etwas unterschiedlich fein gezeichnet.
