# Umgebungen: Vulkaneifel und Bühne

Hintergründe und Einzelobjekte im Stil der Band-Figuren: eine Farbe je Material, höchstens ein Schattenton,
geschlossene Konturen in `#131211`. Alles gibt es bei Tag (`_tag`) und bei Nacht (`_nacht`).

| Datei                      | Inhalt                                                                  |
| -------------------------- | ----------------------------------------------------------------------- |
| `vulkaneifel_<zeit>.svg`   | Vulkan, Herz-Maar mit Kapelle, Dorf, Aussichtsturm, Basalt, Ginster     |
| `buehne_<zeit>.svg`        | Festivalbühne mit Vulkandach auf der Wiese, ohne Band                   |
| `buehne-teile/hinten_…svg` | Rückwand, Vorhang, Boden, Licht – liegt hinter der Band                 |
| `buehne-teile/vorn_…svg`   | Dach, Pfeiler, Boxen, Treppe, Hublift – liegt vor der Band              |
| `objekte/<name>_….svg`     | 18 Einzelobjekte zum freien Kombinieren (Haus, Fichte, Bassbox, Zelt …) |

Szenen: 1920 × 1080. Jede Ebene ist eine Gruppe mit eigener `id` (`himmel`, `vulkan`, `maar`, `dach`, `lichtkegel` …)
und lässt sich einzeln ausblenden oder animieren. Die beiden Bühnenteile haben dieselbe viewBox und liegen deckungsgleich.

Die SVGs nicht von Hand ändern, sondern `tools/umgebungen/` anpassen und neu bauen:

```bash
python3 tools/umgebungen/bauen.py
```
