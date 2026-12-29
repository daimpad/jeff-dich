# Clips

Kurze Filme für soziale Medien, gerendert mit [Remotion](https://www.remotion.dev). Figuren und Umgebungen
kommen direkt aus `shared/brand`: Wird dort etwas überarbeitet, zeigt es der nächste Film ohne weiteres Zutun.

```bash
cd film
npm install
npm run studio               # Vorschau im Browser zum Durchspulen
npm run film -- probe        # rendert Hoch- und Querformat nach film/dist/
npm run film -- probe hoch   # nur ein Format
npm run film -- probe --bild=45   # Standbild
```

## Neuer Clip

Eine Datei `clips/<name>.jsx` mit `export const dauer` (Sekunden) und `export function Clip()`. Sie erscheint
von selbst als `<name>-hoch` (1080 × 1920) und `<name>-quer` (1920 × 1080), je 30 Bilder pro Sekunde.
`clips/probe.jsx` zeigt alle Bausteine, `clips/gangarten.jsx` die Gangarten; beide sind nicht zum Veröffentlichen gedacht.

| Baustein                   | Aufgabe                                                                                                                                                                                                   |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Element`                  | Bewegliches Motiv aus der [Bibliothek](../shared/brand/bibliothek/README.md), etwa `<Element name="uhu" x={400} y={700} />`                                                                               |
| `Kamera`                   | Fahrt über eine Szene von 1920 × 1080 Einheiten, je Format eigene Wegpunkte                                                                                                                               |
| `Umgebung`                 | Szene aus `shared/brand/umgebungen`; mit `bewegt` laufen Wasser, Nebel, Tiere, Lava und Licht, mit `band` spielt die Band auf der Bühne                                                                   |
| `Figur`                    | Bandfigur von der Seite, von vorn oder von hinten, mit Pose und Schatten                                                                                                                                  |
| `Geher`                    | Gang von A nach B, ein Schritt je Schlag, Füße rutschen nicht; `gangVon()` gibt jeder Figur ihren aufrechten Alltagsgang (`rigs/gangarten.js`). `art: 'stampfen'` und `'grooven'` nur für einzelne Szenen |
| `Schicht`                  | Bewegte Ebene aus `umgebungen/ebenen/`, einzelne Gruppen ausblendbar                                                                                                                                      |
| `Muff`, `Zerstieben`       | Der Muff mit Ausdruck und Mundformen; Staubwolke, wenn er davonweht                                                                                                                                       |
| `Latte`, `Balken`, `Rampe` | Bretterzaun mit einzeln bewegbaren Latten und Rampe aus Brettern (`Holz.jsx`)                                                                                                                             |
| `gangplan()`, `gangort()`  | Zeiten der Tritte für Ton und Kamera, Lage der Figur für die Kamera                                                                                                                                       |
| `Weg`                      | Boden im Vordergrund, auf dem die Figuren stehen                                                                                                                                                          |
| `Untertitel`               | Text im Bild, im Hochformat oben, damit die Bedienelemente der Apps ihn nicht verdecken                                                                                                                   |
| `useSekunde()`             | Zeit im Clip; jede Bewegung wird daraus gerechnet                                                                                                                                                         |
| `useFormat()`              | `hoch` oder `quer`, falls ein Format etwas anderes zeigen soll                                                                                                                                            |

## Vorspann und Abspann

Beide sind Bausteine für jeden Clip und laufen in Hoch- und Querformat, `npm run film -- vorspann` und
`npm run film -- abspann` rendern sie einzeln.

- `<Vorspann />` (`src/vorspann/`), Länge `VORSPANN_DAUER` (9,5 s): Collage in gerissenem Papier, 180 Schläge je Minute.
  Alle Schnitte liegen auf Schlägen, ihre Zeiten stehen in `SZENE`.
- `<Abspann besetzung={[{ rolle, name }]} />` (`src/abspann/`), Länge `abspannDauer(besetzung)`: Namen in Blaka auf
  Dunkelgrün, der Muff kommentiert jeden (`KOMMENTARE`), am Ende bläst ihn eine Bö ins Rohr und das Logo bleibt stehen.
  Die Namen stehen in `clips/abspann.jsx`.

In einem Clip jeweils in eine `<Sequence>` setzen. Die vorläufigen Tonspuren liegen nicht im Repository.

`Figur` und `Geher` stehen immer im Licht der Szene: `licht="vulkaneifel_nacht"` (Name der Umgebung) setzt Schatten,
Lichtrand und Bodenschatten passend zu deren Lichtquelle.

In keinem Clip kommen Waffen vor, außer eine Geschichte verlangt es ausdrücklich. Keine gezackten
Blitze, sie erinnern an Sigrunen. Stattdessen das Jeff-Dich-Logo, Anarchiezeichen oder Regenbogenflagge.

Fertige Filme gehören nicht ins Repository (`dist/` wird ignoriert), sondern in die WordPress-Mediathek oder
auf die jeweilige Plattform.

## Lizenz

Remotion ist für Einzelpersonen, Teams bis drei Personen und gemeinnützige Organisationen kostenlos
([Bedingungen](https://www.remotion.dev/docs/license/faq)). Die Clips gibt eine Einzelperson heraus. Ändert sich
das, bitte die Bedingungen erneut prüfen.

## Danke fürs Holz

`clips/danke-fuers-holz.jsx`, 20 Sekunden. Die Sprechzeiten stehen oben in `SATZ`; ändert sich die Aufnahme, genügt es, sie dort
anzupassen. Die Stimmen liegen nicht im Repo, weil es öffentlich ist. `--ton` mischt eine Datei nach dem Rendern dazu:

```bash
npm run film -- danke-fuers-holz --ton=/pfad/zu/Stimmen.wav   # dist/danke-fuers-holz-hoch-ton.mp4 und -quer-ton.mp4
```

Regeln für den Muff: Sein einziger Satz ist „Und ich?“, er spricht keine Parolen und ist nie im letzten Bild. „Jeff dich“ gilt nur ihm.
