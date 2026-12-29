# Umgebungen: Vulkaneifel und Bühne

Hintergründe und Einzelobjekte im Stil eines Metal-Plattencovers: dunkle Grün- und Petroltöne, Schatten im dunkleren Materialton,
feine Lichtschnitte, Glut als einziger leuchtender Akzent. Konturen in `#0D0E0E`. Alles gibt es bei Tag (`_tag`) und bei Nacht (`_nacht`).

| Datei                        | Inhalt                                                               |
| ---------------------------- | -------------------------------------------------------------------- |
| `vulkaneifel_<zeit>.svg`     | Vulkan, Herz-Maar mit Kapelle, Dorf, Aussichtsturm, Basalt, Ginster  |
| `buehne_<zeit>.svg`          | Festivalbühne mit Bogendach und bedruckten Sidewings, ohne Band      |
| `buehne-teile/hinten_…svg`   | Rückwand, Seitenaushang, Boden, Licht – liegt hinter der Band        |
| `buehne-teile/vorn_…svg`     | Dach, Masten, Sidewings, Boxen, Treppe – liegt vor der Band          |
| `ebenen/<szene>_<zeit>/…svg` | Szenen in Ebenen, bewegte Teile mit Animation (siehe unten)          |
| `objekte/<name>_….svg`       | Einzelobjekte zum freien Kombinieren (Haus, Fichte, Bassbox, Zelt …) |

## Figuren im Szenenlicht

Figuren stehen immer im Licht ihrer Szene: abgestufte Schattenflächen statt Schwarz, ein schmaler Lichtrand zur Lichtquelle hin, Schatten am Boden.
Form, Gesicht und Farben der Figuren bleiben unverändert.

- **Lichtquellen:** `SZENENLICHT` in `shared/brand/figuren/szenenlicht.js`, Ort und Farbe je Szene. Neue Szene: dort eintragen.
- **Film:** `<Figur licht="maar_nacht" …>`, das Licht folgt jeder Pose und jedem Schritt.
- **Webseite:** In `ebenen/band.svg` ist das Licht als Pfad enthalten, ohne Filter. Ändert sich die Band oder das Licht:
  `BROWSER=<chrome> node tools/figuren/band-licht.mjs`, danach `bauen.py`.

## Bewegte Szenen

`ebenen/<szene>_<zeit>/` enthält Vulkaneifel, Bühne, die sechs Landschaften und die sieben Räume als deckungsgleiche Ebenen; `ebenen.json` nennt sie
von hinten nach vorn. Bewegte Ebenen tragen ihre Bewegung als CSS in der Datei, alles schließt nach 12 Sekunden nahtlos.
Landschaften und Räume teilt `tools/umgebungen/ebenen.py` von selbst in ruhende und bewegte Ebenen. Damit es wenige bleiben, in der Szene
erst das Ruhende und dann das Bewegliche zeichnen. Die Band liegt in `ebenen/band.svg`, vor `4-buehne-vorn`.

- **Web:** `mountUmgebung(container, { szene, zeit, band })` aus `shared/scenes/umgebung.js`; fertige Artefakte
  `umgebung-<szene>` mit `vulkaneifel`, `buehne`, `maar`, `steinbruch`, `streuobstwiese`, `buchenwald`, `steiningen`, `allscheid` und den sieben Räumen. Außerhalb des sichtbaren Bereichs pausiert die Szene, bei reduzierter
  Bewegung steht sie still.
- **Film:** `<Umgebung name="maar_nacht" bewegt />`. Ohne Remotion: SVGs inline einsetzen und am Container `--lauf: paused; --t: 2.5s` setzen. Das ergibt genau das Bild bei
  2,5 Sekunden.
- **Einzeln:** Alle beweglichen Elemente liegen in der [Bibliothek](../bibliothek/README.md), etwa Kuh, Traktor (fährt nach links,
  die Strecke gibt die Szene vor), Uhu oder Ungeheuer. Auch als `<img>` verwendbar, Steuerung wie bei den Szenen.
- Bewegungen ändern in `tools/umgebungen/bewegung.py`; Dauern müssen Teiler von 12 Sekunden sein.

## Gemeinschaftsräume

`raeume/<name>_<zeit>.svg`: `kino`, `dorfgemeinschaftshaus`, `kneipe`, `grillhuette`, `backhaus`, `bushaltestelle`,
`allscheidinnen` (Kapelle bei Allscheid).
Dazu je Raum zwei deckungsgleiche Teile unter `raeume/teile/`: `<name>_hinten_<zeit>.svg` liegt hinter den Figuren,
`<name>_vorn_<zeit>.svg` davor.

- **Kino:** Bei Tag ist die Leinwand leer (Gruppe `leinwand`), bei Nacht läuft ein Vulkanfilm (Gruppe `film`). Beide lassen
  sich durch eigene Bilder oder Videos ersetzen. Die drei Sitzreihen sind einzelne Gruppen.
- **Band auf der Bühne:** `band_buehne.svg` so einsetzen, dass alle Füße auf dem Bühnenboden stehen (Koordinaten 1920 × 1080):
  Kino Höhe 420, links 515, oben 291; Dorfgemeinschaftshaus Höhe 320, links 621, oben 339.
- **In Bewegung:** Feuer, Kerzen, Lichterketten und Bühnenlicht glimmen, Rauch und Dampf steigen, Schwenkgrill und Spiegelplektrum
  pendeln. Was als Hintergrund zu unruhig wäre, ruht (`RUHIG` in `raeume.py`). Die Ebenen vor den Figuren heißen `vorn-…`.
- **Figuren im bewegten Raum:** Im Web in `scene.figuren` einsetzen (Rückgabe von `mountUmgebung`), im Film als Inhalt:
  `<Umgebung name="kino_nacht" bewegt>…</Umgebung>`. Beides liegt hinter Sitzreihen, Tafel und Bank.
- **Einrichtung einzeln:** Objekte unter `objekte/`, etwa `kinosessel`, `popcornwagen`, `zapfanlage`, `geweih`, `bus`, `brot`.

Verbindliche Regeln: [`REGELN.md`](../../../REGELN.md). Umsetzung in den Räumen: keine Fledermäuse, Totenköpfe oder leuchtenden Augen. Schilder und Logo stehen in den CI-Farben (`CI_GRUEN`, `CI_GOLD`), Lila
(`CI_LILA`) nur als Bühnenlicht.

Gezeichnet in `tools/umgebungen/raeume.py` (Szenen), `moebel.py` (Einrichtung), `motive.py` (Plektren, Geweih,
Kerzen, Hopfenranken, Tourbus, dazu die Zeichen `logo`, `regenbogenflagge`, `anarchie`), `raumlicht.py` (Schattenflächen, Lichtschnitte) und `freihand.py` (runde Ecken, Rohre,
Schrift als Pfade aus Alata).

## Vulkantypen

Nach dem Vulkan der Marke (`szenen/vulkan.svg`), symmetrisch und mit verästelten Lavaadern, in drei Größen: `vulkan`,
`vulkan_mittel`, `vulkan_klein`. Für kleine Darstellungen die kleinere Fassung nehmen, nicht die große verkleinern.

Weitere Formen: `schlackenkegel` (aufgebrochener Krater), `zwillingsvulkan`, `caldera` (Kessel mit See und
kleinem Kegel), `basaltkuppe` (erloschen, mit Basaltwand). Der `ausbruch` liegt getrennt, Nullpunkt am Krater;
`vulkan_ausbruch` ist beides in einem Bild. Am vorderen Kraterrand steht keine Linie, weil die Lava dort überläuft.

## Objekte für Festival, Teilhabe und Eifel

- **Festival:** `biergarnitur`, `foodtruck`, `wimpelkette`, `wegweiser` (Bildzeichen statt Text), `kuppelzelt`
- **Teilhabe** (Rampe, Podest und Hublift zurückgestellt, siehe `REGELN.md`): `rampe` (sechs Prozent Steigung), `rollstuhlpodest` mit Hublift, `rollstuhl`, `ruhezelt`
- **Eifel:** `traktor`, `strohballen`, `kuh` mit Kopfhörern, `lavabrocken`

Gezeichnet in `tools/umgebungen/objekte_festival.py` mit den Bausteinen aus `rock.py` (`stueck`, `stange`, `balken`, `schn`); Kuh und Traktor in `tiere.py`, als Maßstab für den raueren Rock-Stil
(abgesetzte Schatten, `schraffur()` an den Schattenkanten, gedämpfte Farben).

## Landschaften (`landschaften/<name>_<zeit>.svg`)

- `steinbruch`: Basaltsteinbruch als Amphitheater, Säulenrund als Bühne, Glutherz in der Wand, Grubenkran mit Spiegelkugel, Uhu
- `maar`: Maar mit Kapelle, rauchendem Vulkan und Ungeheuer, Steg mit Verstärker und Gitarre
- `streuobstwiese`: knorrige Obstbäume, an denen Instrumente wachsen, Böcke mit Irokesen, Bienenkästen als Verstärker
- `buchenwald`: Buchen mit Astnarben, Rothirsch, Leuchtpilze mit müden Gesichtern, Lichterkette und bewohnter Baum
- `steiningen`: Blick auf das Dorf mit St. Mauritius, Fachwerkhaus, Bürgerhaus, Rasenmäher-Fachhandel, Friedhof und Haltestelle, Altbach, Pferde
- `allscheid`: Kapelle bei Allscheid an der Landstraße, in der Ferne Steiningen; innen als Raum `allscheidinnen`

**Steiningen:** Bauten in `tools/umgebungen/steiningen.py`, Szenen in `steiningen_szenen.py`. St. Mauritius, die Allscheider Kapelle, Bürgerhaus mit Feuerwehr,
Fachwerkhaus, Scheune und Wappen folgen Fotos; Fachhandel, Friedhof und Haltestelle sind frei gezeichnet. `dorf(p, s)` ist die
Fernsilhouette für den Hintergrund jeder Landschaft, `einsetzen(nacht, fn, x, y, s)` setzt Bauten in Szenen mit den Paletten `TAG` und `NACHT`.
`krumm.py` biegt alle Linien eines Baus durch ein gemeinsames Feld (Dekorator `@schief`): Kanten werden lebendig, Anschlüsse bleiben geschlossen.

Stil „Metal-Plattencover“: ruhige Schatten im dunkleren Materialton, Licht als keilförmige Schnitte, wenige dunkle Farben, Glut sparsam.
„Tag“ ist ein Gewitterabend. Palette (`MTAG`, `MNACHT`) und Bausteine liegen in `tools/umgebungen/metal.py`, die Szenen in
`landschaften.py`, ihre Pflanzen und Instrumente mit beweglichen Teilen in `elemente.py`, die Tiere in `wildtiere.py` (Katalog: `bibliothek.py`).
Maßstab für die Linie aller Tiere sind Kuh (`tiere.py`) und Maarungeheuer: Tuschekontur, wenige große Striche, kantige Flecken. Neue Formen dort mit `koerper()` (Fläche, Schatten, Schnitte), `keil()` und `strom()` zeichnen.

Umsetzung der Halloween-Regel aus [`REGELN.md`](../../../REGELN.md) in den Landschaften: keine Fledermäuse, Schädel, Grabkreuze
oder glühenden Augen im Dunkeln, kein Orange auf Schwarz als Grundstimmung.

Bewegt unter `ebenen/` (siehe oben), hier als ruhendes Gesamtbild. Bewegliche Teile tragen `data-teil`. Die Dateien sind 0,5 bis 1 MB groß; auf der Webseite als Standbild besser ein WebP einsetzen.

## Tuschestrich

`pfad()` zieht jede Kontur über `tools/umgebungen/tusche.py` wie mit dem Pinselstift: Die Linie schwillt an und ab, setzt an
Ecken neu an und läuft an freien Enden spitz aus. Neue Szenen bekommen das ohne eigenes Zutun. Linien ab `k > 1.7` und
farbige Rohre bleiben gleichmäßig. Texturen wie Risse und Pinselflächen: `risse()` und `pinsel()` in `vulkane.py`.

## Farbstimmung und Schraffur

- **Palette:** `TAG` (glühender Abend) und `NACHT` (Mondnacht) in `objekte.py` sind die einzige Quelle für Farben.
- **Feste Farben** im Code rechnet `stimmung.py` beim Schreiben in diese Stimmung um. Lava, Gold und Weiß bleiben Akzent.
- **Licht und Schatten:** `pfad()` setzt an größere gefüllte Formen rechts unten Schatten und links oben Lichtschnitte.
- **Deckende Flächen:** `deckend.py` ersetzt beim Schreiben jede durchscheinende Fläche durch feste Mischtöne, je Material einen.
  Ausgenommen sind Bühnenlicht (Klasse `licht`, id `lichtkegel`) und bewegte Falten. Licht möglichst nur auf einem Material zeigen.
  Wie dunkel, steht an einer Stelle: `SCHATTEN` in `zeichnen.py`. Große Schatten in Räumen: `schatten()` in `raumlicht.py`, zwei ruhige Stufen.
  `ohne_licht(fn, …)` schaltet das für von Hand schraffierte Motive ab.
- **Neue Gegenstände:** mit `fein.py` zeichnen, siehe nächster Punkt. Ältere stehen in `rock.py`: `stueck()` legt das Material zum Licht
  versetzt auf seinen Schattenton, Materialfarben stehen dort paarweise (Grundton, Lichtschnitt). Keine gezackten Blitze, keine Kreuze im Kreis, keine Zackenräder (Nähe zu NS-Symbolen).
- **Bausteine in `fein.py`:** groß zeichnen (rund 500 Einheiten), dann verkleinern. `einzeln()` für die Bibliothek (schlanke Kontur),
  `inszene()` für Räume (Kontur passt zur Umgebung). `stoff()` schattiert mit einem dunkleren Ton des Materials, `schnitte()` setzt wenige
  große Striche und dünnt kurze aus. Motive: `speisen.py` (Essen und Trinken), `einrichtung.py`, `festplatz.py` (Festivalplatz, Monitorbox).
  Ihre Farben gelten unverändert für den Tag. Keine Farbwerte aus anderen Modulen verwenden, sonst ändern sich dort die Szenen.
- **CI-Farben:** `CI_GRUEN`, `CI_GOLD`, `CI_LILA`, `CI_ROT` in `rock.py` für Stoffe, Lack, Aufkleber und Schilder verwenden, wo es passt.
- **Logo:** steht in Gold auf Dunkelgrün.
- **Eigene Schnitte:** `schnitte()` und `schraffur()` in `zeichnen.py`; `halme()`, `gestirn()`, `milane()` (aus `metal.py`) und
  `himmel(p, mond=(x, y, r))` in `szenen.py`.
- `kompakt.py` verkleinert die Pfade beim Schreiben, ohne das Bild zu ändern.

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
