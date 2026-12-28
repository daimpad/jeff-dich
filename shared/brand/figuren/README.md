# Band-Figuren: Posen, Mimik, Ansichten

92 Motive der vier Bandfiguren: Sängerin, Gitarrist, Bassistin, Schlagzeuger. Die Liste mit Ansicht,
Instrument, Animation und Anmerkung steht in [`Inventar.tsv`](Inventar.tsv). Zum Durchsehen:
[`uebersicht.html`](https://daimpad.github.io/jeff-dich/brand/figuren/uebersicht.html) (nach dem Deploy).

| Gruppe         | Anzahl | Herkunft                                                                  |
| -------------- | -----: | ------------------------------------------------------------------------- |
| Originalposen  |     36 | Körper und Kopf aus den Originalvorlagen                                  |
| Mimik          |     30 | Originalkopf mit anderem Ausdruck auf einer Originalpose                  |
| Neue Ansichten |     20 | neuer Körper (`neu_…`), Farben angeglichen, Originalkopf außer von hinten |
| Instrumente    |      6 | einzeln: Gitarren, Bass, Mikrofon, Schlagzeug, Sticks (`instrument_…`)    |

## Dateien

| Ordner          | Inhalt                                                                  |
| --------------- | ----------------------------------------------------------------------- |
| `<figur>/svg/`  | Vektor, transparent, im Schnitt knapp 1 MB                              |
| `<figur>/png/`  | transparent, 1600 px hoch                                               |
| `<figur>/webp/` | animiert: `_ruhe` (Dauerschleife, 4 s) oder `_nicken` (Kopfnicken, 2 s) |
| `<figur>/hell/` | PNG mit heller Kontur für dunkle Flächen, zum Beispiel Dunkelgrün       |
| `band/`         | alle vier zusammen, animiert und als Standbild                          |

Druckdaten (SVG mit heller Kontur, gespiegelte Fassungen) liegen in [`merch/figuren`](../../../merch/figuren/README.md).

## Verwenden

```js
import { brandUrl } from '../../shared/brand.js';

img.src = brandUrl('figuren/saengerin/webp/huefte_ohne_ruhe.webp');
```

- Auf der Website WebP oder PNG nehmen, das SVG ist für Druck und Weiterverarbeitung gedacht.
- Bei `prefers-reduced-motion` das PNG statt des animierten WebP zeigen.
- Spiegeln geht im Web per CSS: `transform: scaleX(-1)`.
- Diese Figuren sind nicht gerigt. Für einzeln bewegliche Teile weiterhin `band/*.svg` mit `mountRig()` verwenden.

## Grenzen

- Es gibt keine Originalvorlage mit reinem Profilgesicht. In den Profilansichten schaut der Kopf im
  Dreiviertelblick zur Kamera.
- Von hinten stammt die Frisur aus der neuen Vorlage. Beim Gitarristen weicht sie deutlich vom Original ab.
- Beim Zwinkern stammt ein Auge aus einer zweiten Originalvorlage derselben Figur.
- Der Schlagzeuger ist überall ohne Hörner. Sein Haar stammt dafür in allen Posen aus dem Bandbild.
- Ein Motiv hat bis etwa 100 Farben. Für Siebdruck müssen die Farben reduziert werden.
