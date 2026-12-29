# Autoprolls, Mofa-Fahrer und Zweier-Gang

Fahrzeuge mit ihren Leuten, von der Seite, Fahrtrichtung links. Vorgaben: [`REGELN.md`](../../../../REGELN.md), Abschnitt 4.

| Datei                | Inhalt                                                                                                                  |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `kompaktwagen.svg`   | Tiefergelegter Kompaktwagen mit Basslautsprecher in der Dachsäule, Fahrer und Mitfahrer mit Burger                      |
| `limousine.svg`      | Alte Limousine mit Fensterkissen, Wackeldackel und Fuchsschwanz, Fahrer mit Vokuhila und Mitfahrerin mit Kaugummi       |
| `mofafahrer.svg`     | Junge auf uraltem, rostigem Mofa, viel zu großer Helm, Huhn im Korb                                                     |
| `rollerriese.svg`    | Zweier-Gang: viel zu großer Kerl auf viel zu kleinem Stehroller                                                         |
| `rollerwinzling.svg` | Zweier-Gang: viel zu kleine Frau, hängt oben am Lenker und flattert hinterher                                           |
| `steuerung.js`       | `setzeAutoproll(svg, sekunde, { strecke })` bewegt Köpfe, Augen, Münder, Beiwerk und Räder, Schleife von sechs Sekunden |

Zeichnen: `python3 tools/figuren/rig/autoprolls.py`, danach `python3 tools/umgebungen/bauen.py`. Im Film: `<Autoproll name="limousine" … />`.
