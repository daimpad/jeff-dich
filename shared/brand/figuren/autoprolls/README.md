# Autoprolls, Mofa-Fahrer und Zweier-Gang

Fahrzeuge mit ihren Leuten, von der Seite (Fahrtrichtung links), von vorn (`_front`) und von hinten (`_ruecken`). Vorgaben: [`REGELN.md`](../../../../REGELN.md), Abschnitt 4.

| Datei                | Inhalt                                                                                                                     |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `kompaktwagen.svg`   | Tiefergelegter Kompaktwagen mit Basslautsprecher in der Dachsäule, Fahrer und Mitfahrer mit Burger                         |
| `limousine.svg`      | Alte Limousine mit Fensterkissen, Wackeldackel und Fuchsschwanz, Fahrer mit Vokuhila und Mitfahrerin mit Kaugummi          |
| `mofafahrer.svg`     | Junge auf uraltem, rostigem Mofa, viel zu großer Helm, Huhn im Korb                                                        |
| `rollerriese.svg`    | Zweier-Gang: viel zu großer Kerl auf viel zu kleinem Stehroller                                                            |
| `rollerwinzling.svg` | Zweier-Gang: viel zu kleine Frau, hängt oben am Lenker und flattert hinterher                                              |
| `steuerung.js`       | `setzeAutoproll(svg, sekunde, { strecke, … })` bewegt Köpfe, Augen, Münder, Beiwerk und Räder, Schleife von sechs Sekunden |
| `baustein.js`        | `baueAutoproll(text, wahl)` baut ein Fahrzeug, das von selbst läuft                                                        |

Varianten gelten für alle Ansichten und lassen sich verbinden:

| Angabe      | Werte                                                                                    |
| ----------- | ---------------------------------------------------------------------------------------- |
| `farbe`     | je Fahrzeug, siehe `FARBEN` in `steuerung.js`                                            |
| `besetzung` | `voll`, `fahrer` (ohne Mitfahrer), `leer` (geparkt)                                      |
| `lichter`   | `true`: Scheinwerfer und Rücklichter an                                                  |
| `stimmung`  | `lacht`, `staunt`, `doest` (nur im Stand); ohne Angabe wechseln die Gesichter von selbst |

Webseite: `mountAutoproll(container, 'limousine', { ansicht: 'front', farbe: 'weinrot' })` aus `shared/autoproll.js`.
Im Bild nach rechts: `spiegeln: true`, im Film `nach="rechts"`.

Zeichnen: `python3 tools/figuren/rig/autoprolls.py`, danach `python3 tools/umgebungen/bauen.py`. Im Film: `<Autoproll name="limousine" … />`.
