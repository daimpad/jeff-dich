# Umgebungen: Vulkaneifel und Bühne

Hintergründe und Einzelobjekte im Stil der Band-Figuren: wenige Farben je Material, ein Schattenton,
geschlossene Konturen in `#131211`. Alles gibt es bei Tag (`_tag`) und bei Nacht (`_nacht`).

| Datei                        | Inhalt                                                                  |
| ---------------------------- | ----------------------------------------------------------------------- |
| `vulkaneifel_<zeit>.svg`     | Vulkan, Herz-Maar mit Kapelle, Dorf, Aussichtsturm, Basalt, Ginster     |
| `buehne_<zeit>.svg`          | Festivalbühne mit Vulkandach auf der Wiese, ohne Band                   |
| `buehne-teile/hinten_…svg`   | Rückwand, Vorhang, Boden, Licht – liegt hinter der Band                 |
| `buehne-teile/vorn_…svg`     | Dach, Pfeiler, Boxen, Treppe, Hublift – liegt vor der Band              |
| `ebenen/<szene>_<zeit>/…svg` | Szenen in Ebenen, bewegte Teile mit Animation (siehe unten)             |
| `objekte/<name>_….svg`       | 35 Einzelobjekte zum freien Kombinieren (Haus, Fichte, Bassbox, Zelt …) |

## Bewegte Szenen

`ebenen/vulkaneifel_<zeit>/` und `ebenen/buehne_<zeit>/` enthalten dieselben Bilder als deckungsgleiche Ebenen, nummeriert
von hinten nach vorn. Lava, Rauch, Funken, Herzen, Dampf, Licht und Pegel tragen ihre Bewegung als CSS in der Datei; alles
schließt nach 12 Sekunden nahtlos. Die Band liegt in `ebenen/band.svg` und gehört zwischen `4-licht` und `5-buehne-vorn`.

- **Web:** `mountUmgebung(container, { szene, zeit, band })` aus `shared/scenes/umgebung.js`; fertige Artefakte
  `umgebung-vulkaneifel` und `umgebung-buehne`. Außerhalb des sichtbaren Bereichs pausiert die Szene, bei reduzierter
  Bewegung steht sie still.
- **Film:** SVGs inline einsetzen und am Container `--lauf: paused; --t: 2.5s` setzen. Das ergibt genau das Bild bei
  2,5 Sekunden (für Remotion: `--t` aus `frame / fps`).
- Bewegungen ändern in `tools/umgebungen/bewegung.py`; Dauern müssen Teiler von 12 Sekunden sein.

## Vulkantypen

`vulkan` (Schichtvulkan), `schlackenkegel` (aufgebrochener Krater), `zwillingsvulkan`, `caldera` (Kessel mit See und
kleinem Kegel), `basaltkuppe` (erloschen, mit Basaltwand). Der `ausbruch` liegt getrennt, Nullpunkt am Krater.

## Objekte für Festival, Teilhabe und Eifel

- **Festival:** `biergarnitur`, `foodtruck`, `wimpelkette`, `wegweiser` (Bildzeichen statt Text), `kuppelzelt`
- **Teilhabe:** `rampe` (sechs Prozent Steigung), `rollstuhlpodest` mit Hublift, `rollstuhl`, `ruhezelt`
- **Eifel:** `traktor`, `strohballen`, `kuh` mit Kopfhörern, `lavabrocken`

Gezeichnet in `tools/umgebungen/objekte_festival.py`.

## Zeichenstil für neue Szenen

- Bausteine aus `tools/umgebungen/zeichnen.py`: `poly`/`rechteck` ziehen Kanten wie von Hand, `ballung` zeichnet Laub,
  Rauch und Wolken mit gemeinsamer Außenkontur, `setze` hält die Konturstärke bei jeder Größe gleich.
- Neue Berge mit `Berg` und `zeichne` aus `vulkane.py`; Bäume über `wald` (Vorlagen werden mehrfach verwendet).
- Farben nur aus den Paletten `TAG` und `NACHT` in `objekte.py`. Technisches Gerät mit `@technik` ruhiger zeichnen.

## Aufbau

Szenen: 1920 × 1080. Jede Ebene ist eine Gruppe mit eigener `id` (`himmel`, `vulkan`, `maar`, `dach`, `lichtkegel` …)
und lässt sich einzeln ausblenden oder animieren. Die beiden Bühnenteile haben dieselbe viewBox und liegen deckungsgleich.

Die SVGs nicht von Hand ändern, sondern `tools/umgebungen/` anpassen und neu bauen:

```bash
python3 tools/umgebungen/bauen.py
```
