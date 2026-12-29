# Der böse Muff

Gegenspieler in politischeren Clips, eine Wollmaus, der kleinere von zweien (der andere: [`breider-muff/`](../breider-muff/README.md)). Regeln: [`REGELN.md`](../../../../REGELN.md), Abschnitt 7.

- `<ausdruck>_<ansicht>.svg`: acht Ausdrücke von vorn, halb seitlich und von der Seite. Dazu `hinten`, `gelangweilt_oben` und
  `gelangweilt_unten`. `mund_*` sind die Mundformen für „Und ich?“.
- Nachtfassung hier, Tagfassung mit gleichem Namen in `tag/`. Beide unterscheiden sich nur in den Farben.
- Nullpunkt = Standlinie Mitte, viewBox `-260 -300 520 330`.
- Im Film mit `Muff` aus `film/src/Muff.jsx` einsetzen (`bild="tag/gelangweilt_vorn"` für den Tag), mit beweglichen Augen und Mund als
  `MuffLebendig` aus `film/src/abspann/MuffLebendig.jsx`.
- Der passende Hintergrund liegt in Ebenen in `../../umgebungen/nachtwiese/` (`_hoch` 1080 × 1920, `_quer` 1920 × 1080).
- Nie von Hand ändern: `python3 tools/figuren/muff.py` zeichnet alles neu, danach `python3 tools/umgebungen/bestand.py`.
