# De breide Muff

Der große, dicke, träge Partner des kleinen [Muffs](../muff/README.md). Regeln: [`REGELN.md`](../../../../REGELN.md), Abschnitt 7.

- `<ausdruck>_<ansicht>.svg`: zehn Ausdrücke von vorn, halb seitlich und von der Seite, dazu `hinten`. `mund_*` sind sechs Mundformen
  zum Sprechen (zu, a, e, o, u, m).
- Nachtfassung hier, Tagfassung mit gleichem Namen in `tag/`. Beide unterscheiden sich nur in den Farben.
- Einzeln bewegbar über `data-teil`: `auge-links`, `auge-rechts`, `mund`, `sabber`, `faden`.
- Nullpunkt = Standlinie Mitte, viewBox `-450 -400 900 440`. Gleicher Maßstab wie der kleine Muff.
- Im Film: `<Muff figur="breider-muff" bild="stimmt_zu_vorn" />`, mit demselben `mass` wie beim kleinen Muff.
- Nie von Hand ändern: `python3 tools/figuren/breider_muff.py` zeichnet alles neu, danach `python3 tools/umgebungen/bestand.py`.
