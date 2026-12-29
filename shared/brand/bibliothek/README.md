# Bibliothek: wiederkehrende Elemente

Ein Katalog aller Motive mit benannten, beweglichen Teilen. **Vor dem Zeichnen hier nachsehen**, damit nichts zweimal entsteht.
Übersicht mit Suche, Bewegung und Code: [daimpad.github.io/jeff-dich/brand/bibliothek](https://daimpad.github.io/jeff-dich/brand/bibliothek/)

| Datei              | Inhalt                                                                        |
| ------------------ | ----------------------------------------------------------------------------- |
| `katalog.json`     | Alle Elemente: Titel, Thema, Ausschnitt, Datei, bewegliche Teile (erzeugt)    |
| `bewegungen.js`    | Alle Bewegungen als CSS (erzeugt)                                             |
| `<id>_<zeit>.svg`  | Bewegliche Elemente (erzeugt); starre bleiben in `../umgebungen/objekte/`     |
| `eintraege/*.json` | Von Hand gepflegte Einträge für alles, was nicht aus `tools/umgebungen` kommt |
| `element.js`       | Baustein ohne Abhängigkeiten, für Web und Film                                |

## Verwenden

```js
// Artefakt: lädt zur Laufzeit, pausiert außerhalb des Bildes, steht still bei reduzierter Bewegung
import { mountElement } from '../../shared/element.js';
const uhu = await mountElement(container, 'uhu', { zeit: 'nacht' });
const brezel = await mountElement(container, 'brezel', {
  bewegung: 'schweben',
  werte: { h: '14px' },
});
```

```jsx
// Clip (film/): x/y ist der Standpunkt in der Szene, die Zeit kommt aus dem Film
<Element name="ungeheuer" x={900} y={760} mass={0.8} />
```

Als `<img src="…/uhu_nacht.svg">` bewegt sich ein Element ebenfalls, dann ohne Einfluss von außen. `ruhig: ['lid']` hält einzelne
Teile an, `versatz` bringt mehrere gleiche Elemente aus dem Gleichschritt. Auch starre Elemente lassen sich als Ganzes bewegen (`bewegung`).

## Neues Element

1. Zeichenfunktion `fn(p)` schreiben, Nullpunkt = Standpunkt (bei hängenden Elementen die Aufhängung).
2. Was sich bewegt, mit `teil()` aus `tools/umgebungen/bewegung.py` umschließen und benennen:

   ```python
   teil('lid', augenlid, 2.4, name='lid')                       # Bewegung, Zeichnung, Versatz in Sekunden
   teil('pendeln', glocke, um=(40, 0), grad=6, d=3, name='glocke')  # Drehpunkt, Ausschlag, Dauer
   ```

3. Eintragen, je nach Modul: in `ELEMENTE` (`bibliothek.py`) oder wie bisher im Verzeichnis des Moduls (`OBJEKTE`, `MOEBEL` …).
   Titel und Thema für Letztere stehen in `OBJEKT_TITEL`. Eine bewegliche Fassung entsteht von selbst, sobald `teil()` vorkommt.
   Gegenstände stehen auch in Szenen und Räumen, dort sollen sie ruhen. Ihre Teile deshalb mit `rege()` statt `teil()` umschließen und
   Zutaten wie Dampf oder Funken mit `nur_bewegt()`: Beides wirkt nur in der Bibliothek, alle anderen Bilder bleiben unverändert.
   Braucht die bewegte Fassung mehr Platz, steht ihr Ausschnitt als dritter Wert im Verzeichnis.
4. `python3 tools/umgebungen/bauen.py`, danach die Übersicht ansehen.

Figuren und andere fremde Quellen: eine JSON-Datei in `eintraege/` mit `id`, `titel`, `thema`, `datei` (relativ zu `shared/brand`,
`{zeit}` wird durch `tag` oder `nacht` ersetzt) und bei Rigs `steuerung` mit dem Verweis auf ihre Posen.

## Regeln

- Bewegungsgruppen tragen kein eigenes `transform`; Platzieren und Bewegen gehören in getrennte Gruppen. Ruhelage bei Bedarf über `ruhe=`.
- Dauern sind Teiler von 12 Sekunden, dann schließt jede Schleife nahtlos. Neue Bewegungen als Zeile in `BEWEGUNGEN` ergänzen.
- Bildregeln wie überall: keine Waffen, keine gezackten Blitze, kein Halloween; CI-Farben, wo sie passen.
