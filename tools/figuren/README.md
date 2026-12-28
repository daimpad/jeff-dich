# Werkzeuge der Band-Figuren

Skripte, mit denen [`shared/brand/figuren`](../../shared/brand/figuren/README.md) entstanden ist. Sie dokumentieren
den Ablauf und sind nicht ohne Anpassung lauffähig: Pfade sind fest eingetragen, die Originalvorlagen liegen
nicht im Repo.

## Ablauf

1. **Körper der Originalposen:** `set/vektor.py` vektorisiert einen Ausschnitt mit fester Farbpalette
   (Beschreibungen in `set/spez/`; für die Bassistin liegt keine vor).
2. **Köpfe:** `kopf/reg.py` legt jede Pose passgenau auf ihre Originalvorlage. `kopf/einbau.py` und
   `kopf/drum.py` zeichnen den Kopf direkt aus den Originalpixeln nach. Kein Gesicht ist von Hand gezeichnet.
3. **Mimik:** `kopf/tausch.py` setzt einen Originalkopf auf einen anderen Körper, `kopf/mimik.py` enthält die
   Zuordnung. `kopf/zwinkern.py` erzeugt das Zwinkern aus zwei Originalen.
4. **Neue Ansichten:** `kopf/neu.py` vektorisiert neue Körper und gleicht die Farben an, `kopf/neukopf.py` setzt
   den Originalkopf auf.
5. **Ausgabe:** `kopf/fertig.py` und `kopf/rahmen.py` schreiben die SVG, `set/anim/` die WebP,
   `set/kontur.py` die helle Kontur, `set/paket.py` Spiegelungen und Inventar.

Voraussetzungen: Python 3 mit OpenCV, NumPy, Shapely, Pillow, vtracer, PyTorch und Playwright, dazu `rsvg-convert`, SVGO
und das Modell `RealESRGAN_x4plus_anime_6B` (nicht im Repo).

## Weitere Dateien

- [`Gemini-Prompts.md`](Gemini-Prompts.md): Anleitung für neue Körperposen
- [`Gesichter_Original_Vektor.png`](Gesichter_Original_Vektor.png): Gesichter neben ihrer Vorlage
