# Bewegliche Figuren (2D-Rig)

Alle vier Figuren in Teilen, mit Gelenken an Hals, Schulter, Ellbogen, Hand, Hüfte, Knie und Fuß. Jede Figur gibt es
von vorn, von der Seite (links und rechts) und von hinten.

**Ausprobieren:** [Figuren-Baukasten](https://daimpad.github.io/jeff-dich/brand/figuren/baukasten/baukasten.html). Hände,
Füße, Kopf und Oberkörper ziehen, Gesicht, Handform und Instrument wählen, Varianten würfeln, als SVG oder PNG speichern.
Mit `#gitarrist` am Ende der Adresse startet er direkt mit dieser Figur.

| Datei                           | Inhalt                                                                 |
| ------------------------------- | ---------------------------------------------------------------------- |
| `<figur>.json`                  | Teile, Gelenke, Köpfe, Hände und die Haltung an Gitarre und Bass       |
| `gemeinsam.json`                | Mikrofon, Sticks, Gitarre, Bass, Schlagzeug                            |
| `figur-rig.js`                  | Pose berechnen und zeichnen, ohne Abhängigkeiten, auch in Node nutzbar |
| `posen.js`                      | 24 fertige Posen                                                       |
| `bewegung.js`                   | Wippen, Headbangen, Arme bewegen, Spielen, Gehen                       |
| `einsetzen.js`                  | Figur in eine Seite einsetzen, mit oder ohne Bewegung                  |
| `baukasten.html`, `.css`, `.js` | Oberfläche                                                             |

## In einem Artefakt

```js
import { brandUrl } from '../../shared/brand.js';
import { einsetzen } from '../../shared/brand/figuren/baukasten/einsetzen.js';
import { laden } from '../../shared/brand/figuren/baukasten/figur-rig.js';
import { POSEN } from '../../shared/brand/figuren/baukasten/posen.js';

const rig = await laden('gitarrist', brandUrl('figuren/baukasten/'));
const aufraeumen = einsetzen(
  ziel,
  rig,
  { ...POSEN.gitarre, mimik: 'grinsen' },
  { bewegung: 'spielen' },
);
```

## Pose

```js
const pose = {
  ansicht: 'vorne', // vorne, links, rechts, hinten
  mimik: 'lachen',
  kopf: -4, // Neigung in Grad
  rumpf: 0,
  hoehe: 0, // Sprunghöhe
  instrument: null, // gitarre, bass, schlagzeug
  arme: { l: { o: 118, u: 58, hand: 'rock' }, r: { ziel: 'huefte', hand: 'faust' } },
  beine: { beide: { o: 17, u: -8 } },
};
```

- `l` und `r` meinen die Bildseite, in der Seitenansicht die vordere und die hintere Seite.
- `o` Oberarm oder Oberschenkel, `u` Beugung in Ellbogen oder Knie, `h` Hand, `f` Fuß. 0 hängt senkrecht, positiv geht
  nach außen, in der Seitenansicht nach vorn.
- `ziel`: `mund`, `huefte` oder `instrument` berechnet den Arm selbst.
- `hand`: `locker`, `faust`, `offen`, `rock`, `peace`, `zeigen`, `daumen`. `ding`: `mikro` oder `stick`.

## Grenzen

- Von der Seite gibt es je Figur ein Gesicht, so wie es in der Vorlage gezeichnet ist.
- Gitarre und Bass gibt es von vorn und von hinten, das Schlagzeug nur von vorn.
- Dreiviertelansicht von hinten, Blick von oben oder unten: dafür fehlen Vorlagen.
