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

Voraussetzungen: Python 3 mit OpenCV, NumPy, Pillow, potracer und PyTorch, dazu `rsvg-convert`, SVGO und das Modell
`RealESRGAN_x4plus_anime_6B` (nicht im Repo). In `vorlage/` liegen Hilfen für Bildquellen und Passung.

[`Gemini-Prompts.md`](Gemini-Prompts.md): Anleitung für neue Körperposen.

## Rigs im Profil (`rig/`)

`vek.py` ordnet der Profilvorlage die Materialien zu, `daten.py` enthält je Figur Umrisse, Gelenke und
Gesichtszüge in Bildpunkten, `bau.py` zerlegt in Teile und ergänzt verdeckte Flächen, `rig.py` setzt daraus das SVG
zusammen. An jedem Gelenk überlappen sich zwei Teile kreisförmig, deshalb entstehen beim Drehen keine Lücken.
