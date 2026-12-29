# Umgebungen: Vulkaneifel und Bühne

Hintergründe und Einzelobjekte im Stil der Band-Figuren: wenige Farben je Material, ein Schattenton,
geschlossene Konturen in `#131211`. Alles gibt es bei Tag (`_tag`) und bei Nacht (`_nacht`).

| Datei                      | Inhalt                                                                  |
| -------------------------- | ----------------------------------------------------------------------- |
| `vulkaneifel_<zeit>.svg`   | Vulkan, Herz-Maar mit Kapelle, Dorf, Aussichtsturm, Basalt, Ginster     |
| `buehne_<zeit>.svg`        | Festivalbühne mit Vulkandach auf der Wiese, ohne Band                   |
| `buehne-teile/hinten_…svg` | Rückwand, Vorhang, Boden, Licht – liegt hinter der Band                 |
| `buehne-teile/vorn_…svg`   | Dach, Pfeiler, Boxen, Treppe, Hublift – liegt vor der Band              |
| `objekte/<name>_….svg`     | 64 Einzelobjekte zum freien Kombinieren (Haus, Fichte, Bassbox, Zelt …) |

## Gemeinschaftsräume

`raeume/<name>_<zeit>.svg`: `kino`, `dorfgemeinschaftshaus`, `kneipe`, `grillhuette`, `backhaus`, `bushaltestelle`.
Dazu je Raum zwei deckungsgleiche Teile unter `raeume/teile/`: `<name>_hinten_<zeit>.svg` liegt hinter den Figuren,
`<name>_vorn_<zeit>.svg` davor.

- **Kino:** Bei Tag ist die Leinwand leer (Gruppe `leinwand`), bei Nacht läuft ein Vulkanfilm (Gruppe `film`). Beide lassen
  sich durch eigene Bilder oder Videos ersetzen. Die drei Sitzreihen sind einzelne Gruppen.
- **Beweglich gedacht:** `discoherz`, `lichterkette`, `schwenkgrill`, `bus`, `projektorstrahl`, `ofen`.
- **Einrichtung einzeln:** 29 Objekte unter `objekte/`, etwa `kinosessel`, `popcornwagen`, `zapfanlage`, `hirsch`, `bus`, `brot`.

Gezeichnet in `tools/umgebungen/raeume.py` (Szenen), `moebel.py` (Einrichtung) und `freihand.py` (runde Ecken, Rohre,
Schrift als Pfade aus Alata).

## Vulkantypen

`vulkan` (Schichtvulkan), `schlackenkegel` (aufgebrochener Krater), `zwillingsvulkan`, `caldera` (Kessel mit See und
kleinem Kegel), `basaltkuppe` (erloschen, mit Basaltwand). Der `ausbruch` liegt getrennt, Nullpunkt am Krater.

## Objekte für Festival, Teilhabe und Eifel

- **Festival:** `biergarnitur`, `foodtruck`, `wimpelkette`, `wegweiser` (Bildzeichen statt Text), `kuppelzelt`
- **Teilhabe:** `rampe` (sechs Prozent Steigung), `rollstuhlpodest` mit Hublift, `rollstuhl`, `ruhezelt`
- **Eifel:** `traktor`, `strohballen`, `kuh` mit Kopfhörern, `lavabrocken`

Gezeichnet in `tools/umgebungen/objekte_festival.py`.

## Landschaften (`landschaften/<name>_<zeit>.svg`)

- `steinbruch`: Basaltsteinbruch als Amphitheater, Säulenrund als Bühne, Grubenkran mit Spiegelkugel, Uhu
- `maar`: Maar im Morgennebel mit Kapelle, freundlichem Wesen, Steg und Boot
- `streuobstwiese`: Apfelbäume, an denen Instrumente wachsen, Schafe, Bienenkästen als Verstärker
- `buchenwald`: Buchen mit leuchtenden Pilzen, Lichterketten und bewohntem Baum

Gut zu animierende Ebenen: `glutherz`, `lichterkette`, `maarwesen`, `mofetten`, `nebel-hinten`/`-mitte`/`-vorn`,
`bluetenblaetter`, `gluehwuermchen` (nur Nacht), `pilze-vorn`, `leuchtsporen`. Einzelne Instrumente tragen die Klasse `frucht`.
Gezeichnet in `tools/umgebungen/landschaften.py`, Pflanzen und Licht in `natur.py`.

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
