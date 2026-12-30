# Werkzeuge der Band-Figuren

Skripte, mit denen [`shared/brand/figuren`](../../shared/brand/figuren/README.md) entstanden ist. Sie dokumentieren
den Ablauf und sind nicht ohne Anpassung lauffähig: Pfade sind fest eingetragen, die Originalvorlagen liegen
nicht im Repo.

## Ablauf

1. **Verbindliche Figuren:** `master.py` zerlegt das Bandbild in Materialien. Jedes Pixel bekommt genau ein Material
   (`karte.py`), die Farben stehen dort in `FARBE` und `FEST`.
2. **Mimik:** `kopfreg.py` legt Köpfe aus Bildern derselben Serie auf den verbindlichen Kopf, `ausdruck.py` tauscht nur
   das Gesicht. Haar, Ohren und Umriss bleiben gleich.
3. **Posen:** `koerper.py` entfernt den alten Kopf, `motive.py` enthält je Pose die Farbregeln, `setbau.py` setzt den
   verbindlichen Kopf auf.
4. **Instrumente:** `instrumente.py` zeichnet Gitarre, Bass und Mikrofon je einmal, `kit.py` Schlagzeug und Sticks.
   Saiten: `saiten.py` führt sie in allen fertigen Motiven vom Steg bis zu den Wirbeln. Die Zahl steht dort in `ZAHL`, für die
   beweglichen Figuren als `saiten` in `rig/instrument.py`. Die Originale in `shared/brand/band` zeichnet `originalsaiten.py` nach. Saiten und Wirbel sind immer gleich viele.
5. **Schmuck:** `schmuck.py` setzt Halsband und Armbänder der Bassistin als geschlossene Bänder mit Nieten ein.
6. **Ausgabe:** `paket.py` schreibt SVG, PNG, helle Kontur, Animation und Einzelteile und prüft, dass nur Farben der
   Palette vorkommen. `blaetter.py` erzeugt Bandbilder, Übersicht, Farbpalette und Inventar.

## Rig und Seitenansichten

1. **Quellen:** `profil.py` (Regeln in `profilregeln.py`) bringt die gezeichneten Seitenansichten in Stil und Farben des
   Sets, `rigquelle.py` liefert Vorder- und Rückansicht als Materialkarten.
2. **Zerlegen:** `rigplan.py` enthält je Figur und Ansicht Schnitte und Gelenke, `rigbau.py` schneidet die Teile und
   ergänzt verdeckte Flächen.
3. **Hände und Dinge:** `rigteile.py` zeichnet Handformen und legt fest, wie Instrumente gehalten werden.
4. **Ausgabe:** `rigdaten.py` schreibt die Teile als JSON, `bogen.mjs` einen Prüfbogen mit allen Posen, `rigmotive.py` (mit
   `einzel.mjs`) Rig-Posen als fertige Motive mit einem Pfad je Farbe.

Diese Schritte gehörten zum früheren Figuren-Baukasten (`shared/brand/figuren/baukasten/`), der durch `rigs/` ersetzt ist. Seine
Dateien, darunter `figur-rig.js` für `bogen.mjs` und `einzel.mjs`, stehen noch in der Git-Historie (bis Pull Request 85).

Voraussetzungen: Python 3 mit OpenCV, NumPy, Pillow, potracer und PyTorch, dazu `rsvg-convert`, SVGO und das Modell
`RealESRGAN_x4plus_anime_6B` (nicht im Repo). In `vorlage/` liegen Hilfen für Bildquellen und Passung.

[`Gemini-Prompts.md`](Gemini-Prompts.md): Anleitung für neue Körperposen.

## Rigs (`rig/`)

**Seite:** Die Profile sind als Vektoren gezeichnet, nicht nachverfolgt. `figuren.py` enthält je Figur Umrisse, Gelenke und
Gesichtszüge, `rumpf.py` die Oberkörper, `haende.py` die Hände (offen, Faust, Griff um Mikrofon und Stick), `form.py`
die Zeichenhilfen. `rig.py` setzt daraus die SVGs zusammen: `python3 tools/figuren/rig/rig.py shared/brand/figuren/rigs`
(nur Python-Standardbibliothek).

- Jede Fläche ist eine geschlossene Kurve. Strichstärken: 3 für Konturen, 2 für Innenlinien, 1,5 für sehr kleine
  Details wie Zähne, Mikrofonkorb und Kette.
- An jedem Gelenk teilen sich beide Glieder denselben Kreis, die Konturen treffen sich auf ihm. Deshalb bleibt der Umriss
  auch beim Beugen geschlossen.

**Vorn und hinten:** `frontal.py` enthält Körpermaße, Kleidung und Details, `rueckseite.py` Haar und Ohren von hinten.
`bau_frontal.py` setzt beides mit den Händen und den Originalköpfen zusammen:
`python3 tools/figuren/rig/bau_frontal.py shared/brand/figuren/rigs`.

- Gezeichnet ist eine Körperhälfte, die andere entsteht durch Spiegeln. Risse und Kette sind je Seite verschieden.
- Zwei Glieder teilen sich am Gelenk einen Kreis und sind ringsum geschlossen. Danach deckt ein Flicken ohne Linie die
  Konturen zu, die innen liegen. Zeigt ein Glied stark verkürzt nach vorn, blendet die Steuerung den Flicken aus.

**Gesichter:** `gesicht.py` enthält je Kopf die Maße für `rigs/mimik.js` (Lidränder, Pupillen, Brauen, Mundlinie, Kiefer), `G` für vorn,
`S` für das Profil. Der gezeichnete Kopf wird dafür nur in feinere Kurvenstücke geteilt (`pfad.py`). Die Maße stehen als JSON im
SVG (`data-gesicht`). Neue Köpfe: Lidränder und Mundlinie an der Zeichnung abnehmen, dann geschlossene Lider, Blicke und alle Laute
am Bild prüfen.

**Instrumente:** `instrument.py` rechnet Gitarre und Bass aus einem räumlichen Modell in jede Ansicht. Beim Spielen ersetzen eigene Arme die
gewöhnlichen, weil die Unterarme auf den Betrachter zeigen: `rigs/instrument.js` legt ihre Umrisse auf die Gliedachsen, die Breite bleibt.
Lage, Neigung, Gurt und Ellbogen stehen unter `spielt` in `frontal.py` und `figuren.py`.

**Mikrofon und Schlagzeug:** `schlagzeug.py` beschreibt das Schlagzeug räumlich (Maße, Ziele der Stöcke, Reihenfolge der Lagen).
`rigs/raum.js` rechnet Schulter, Ellbogen, Hand und Stock im Raum und daraus das Bild jeder Ansicht. Sitzhöhe, Schulter und Mund stehen
unter `raum` in `frontal.py` und `figuren.py`.

**Teamfiguren:** `team.py` ergänzt Figuren aus den Gruppenbildern (Maße, Kleidung, Farben), `koepfe.py` ihre Köpfe von vorn
und hinten. Beide Skripte oben bauen sie mit.

- `elfe`: Rollstuhlfahrerin mit weißem Haar und Rock-Shirt. Der rechte Arm ist kurz mit kleiner Hand, der linke endet unter dem
  Ellbogen (`arme`). Das folgt der Vorlage und soll so bleiben.
- `tuerkisfigur`: türkise Frau mit weißem Top, steht und geht. Streifen der Hose: `beinstreifen` (vorn, hinten), `streifen*` (Seite).
- `grossauge`: Figur im Rollstuhl mit roten Dreads (`zotte()`), Mütze und Jacke. `armfarbe` färbt lange Ärmel.
- `fotofigur`: stehende Figur mit Kamera, Tasche und Leinenschuhen (`schuhart='chuck'`). `unterarmfarbe` ergibt hochgeschobene Ärmel, `umschlag` den Hosensaum, `extra` zeichnet Gegenstände auf den Oberkörper.
- `brillenfigur`: stehende Figur, Brille in der Seitenansicht über `brille`.
- `pinkfigur`: stehende Figur mit Ukulele (`ukulele()` in `rumpf.py`). `kurzhose` legt Hosenbeine mit Aufschlag über die Leggings, `manschette` ein Armband um den Unterarm, `grund` gilt auch im Stehen und führt die Hände zum Instrument.
- `wuschelfigur`: breite Figur mit eigenem Kopf in der Seitenansicht (`kopf`, `auge`). `wuschel()` in `form.py` zeichnet den Fellrand, `regenbogen()` in `rumpf.py` die Farbbänder, `schrift()` Druckbuchstaben auf Kleidung (keine Zacken, damit nichts an Blitze erinnert).
- `rapfigur`: lange Shorts (`kurzhose` mit `lang`: der Saum fällt über das Knie, `taschen` für Cargotaschen), Socken im Schuh (`socke`), Bart in der Seitenansicht (`bart`).
- `weicher_hals()` in `team.py`: In der Seitenansicht läuft das Kinn ohne harte Kieferlinie in den Hals. Für alle neuen Figuren ohne Bart verwenden.
- `tollenfigur`: farbige Felder am Schuh (`schuhfeld`), blaue Strähnen (`straehne`).
- `breiter()` in `form.py` streckt Umrisse waagerecht, etwa für kräftigere Arme und Beine (`wuschelfigur`).
- `lasche=False` lässt in der Seitenansicht die Stiefellasche weg, wenn das Hosenbein darüber fällt (`rotfigur`).
- `ueberkopf`: Teile, die vor dem Kopf liegen (Kapuze der `wuschelfigur`). `gedreht()` in `form.py` dreht und verschiebt ganze Gliedmaßen, `armreif()` in `team.py` legt ein Nietenband um den Arm.
- Kopfgröße an der Vorlage messen: `GROSS` in `koepfe.py` und `groesser()` in `form.py` vergrößern Köpfe, ohne die Striche zu verdicken.
- `sickelzahn.py` und `truppe.py`: Sickelzahn, `pfauenfigur` und `spiegelfigur` mit allen Maßen, Köpfen und Farben. Neue Schlüssel für alle Figuren:
  `schuh` (eigener Schuh als Funktion, die Hose fällt darüber), `dahinter` (Teile hinter dem Körper, etwa das Rad), `haelt` (weitere
  Gegenstände in der Faust), `band` in `teamgesicht.py` (Lächeln, das stehen bleibt).
- `dorf.py`: alle Dorfbewohner. `geruest()` liefert den Körper, `kopf()` und `kindergesicht()` die Gesichter, `seite()` das Profil, `MERKMAL` und
  `SEITMAL` zeichnen Hautmerkmale. `dorftiere.py`: Hund, Katze und Schrat, beweglich über `tools/umgebungen/dorftiere_element.py`.
  Sie zeichnen mit `rauteil.py`: gleiche Befehle wie `form.Teil`, aber mit der Tuschelinie von Kuh und Maarungeheuer.
- `statur.py`: eigener Körperbau je Figur. `statur('name', bauch=1.2, bein=.9)` verschiebt die Punkte der fertigen Zeichnung samt Drehpunkten,
  Gesicht und Strichstärken bleiben. Figuren ohne Eintrag ändern sich nicht. `seite=dict(…)` gilt nur für das Profil.
- `rollstuhl.py` zeichnet Rollstuhl, sitzende Beine und Turnschuhe für alle Ansichten. `breite` passt den Stuhl an die Figur an.
- `grundpose.py` schreibt die Ruhehaltung ins SVG (`data-grund`). Die Steuerung geht davon aus und lässt die Beine sitzen;
  `rollen()` und `rollenFrontal()` lassen den Rollstuhl fahren.

**Historische Figuren:** `python3 tools/figuren/rig/historisch.py` baut Mausefallenkrämer, Auswandererfamilie und ihr Gepäck. Kleidung, Köpfe
und Körperbau nutzen die Bausteine aus `dorf.py` und `statur.py`. Röcke stehen in `<g data-rock="">`, die erste Fläche darin gibt Bund und Saum vor.

**Superfans:** `python3 tools/figuren/rig/fans.py` baut `punkfan` und `corefan`. Die Bandlogos stehen als Pfade in `fanlogos.json`, `fanlogos.py` baut
sie aus freien Schriften. `logo()` und `aufnaeher()` setzen sie auf die Kleidung, `aufdruck` in den Maßen bringt sie je Seite lesbar auf Oberarm, Oberschenkel und Schienbein.
Das Skript schreibt außerdem jede Band als Aufnäher (`band-<name>`) und den verbrannten Kuchen (`aschekuchen`) nach `tools/umgebungen/vorlagen/`; `bauen.py`
stellt sie unter „Bands der Superfans“ in die Bibliothek.

**Schatten der fertigen Motive:** `schattenton.mjs` ersetzt schwarze Flecken durch den dunkleren Ton der Farbe daneben und legt einen
gleichmäßigen Schatten auf die abgewandte Seite (Umrisse mit `umriss.mjs`). Danach `rig/bau_frontal.py`, `rig/rig.py`, `band-licht.mjs`,
`tools/umgebungen/bauen.py` und `bilder.py` (PNGs und Übersicht) ausführen.

**Bandbilder:** `bandgroesse.mjs` stellt `band/band_*.svg` in den Körpergrößen aus `rigs/groessen.js` zusammen und zieht die helle Kontur
neu. Nach einer Änderung der Größen ausführen, danach `tools/umgebungen/bauen.py` und `bilder.py`.

**Feinheitsgrad der Teamfiguren:** Anders als die Band haben sie je Material einen zweiten, flächigen Ton für Schatten
(`toene()` in `team.py`, Farbnamen auf `_s`, Lichtkanten auf `_h`). `Teil.sch()` legt ihn als Sichel an eine Konturlinie,
`straehnen()` und `locken()` in `form.py` zeichnen Haar mit festem Startwert. Mit `fein` in den Maßen teilen sich Unterarm
und Hand am Handgelenk einen Kreis, sodass die Kontur bei jedem Winkel geschlossen bleibt.
