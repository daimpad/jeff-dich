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
5. **Ausgabe:** `paket.py` schreibt SVG, PNG, helle Kontur, Animation und Einzelteile und prüft, dass nur Farben der
   Palette vorkommen. `blaetter.py` erzeugt Bandbilder, Übersicht, Farbpalette und Inventar.

## Rig und Seitenansichten

1. **Quellen:** `profil.py` (Regeln in `profilregeln.py`) bringt die gezeichneten Seitenansichten in Stil und Farben des
   Sets, `rigquelle.py` liefert Vorder- und Rückansicht als Materialkarten.
2. **Zerlegen:** `rigplan.py` enthält je Figur und Ansicht Schnitte und Gelenke, `rigbau.py` schneidet die Teile und
   ergänzt verdeckte Flächen.
3. **Hände und Dinge:** `rigteile.py` zeichnet Handformen und legt fest, wie Instrumente gehalten werden.
4. **Ausgabe:** `rigdaten.py` schreibt die JSON-Dateien für `shared/brand/figuren/rig`, `bogen.mjs` einen Prüfbogen mit
   allen Posen, `rigmotive.py` (mit `einzel.mjs`) Rig-Posen als fertige Motive mit einem Pfad je Farbe.
5. **Baukasten als Einzeldatei:** `node tools/figuren/baukasten-einzeln.mjs <ausgabe.html>`.

`bogen.mjs` und `einzel.mjs` gehören neben `figur-rig.js`.

Voraussetzungen: Python 3 mit OpenCV, NumPy, Pillow, potracer und PyTorch, dazu `rsvg-convert`, SVGO und das Modell
`RealESRGAN_x4plus_anime_6B` (nicht im Repo). In `vorlage/` liegen Hilfen für Bildquellen und Passung.

[`Gemini-Prompts.md`](Gemini-Prompts.md): Anleitung für neue Körperposen.
