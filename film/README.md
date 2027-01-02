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
`clips/probe.jsx` zeigt alle Bausteine, `clips/gangarten.jsx` die Gangarten, `clips/autoprolls.jsx` die Fahrzeuge; alle drei sind nicht zum Veröffentlichen gedacht.

| Baustein                  | Aufgabe                                                                                                                                                                                                   |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Element`                 | Bewegliches Motiv aus der [Bibliothek](../shared/brand/bibliothek/README.md), etwa `<Element name="uhu" x={400} y={700} />`                                                                               |
| `Kamera`                  | Fahrt über eine Szene von 1920 × 1080 Einheiten, je Format eigene Wegpunkte                                                                                                                               |
| `Umgebung`                | Szene aus `shared/brand/umgebungen`; mit `bewegt` laufen Wasser, Nebel, Tiere, Lava und Licht, mit `band` spielt die Band auf der Bühne; in Räumen stehen Figuren als Inhalt darin                        |
| `Figur`                   | Bandfigur von der Seite, von vorn oder von hinten, mit Pose und Schatten; `seil` spannt ein Seil aus der Hand zu einem Punkt                                                                              |
| `Autoproll`               | Fahrzeug mit Leuten aus `figuren/autoprolls/`; die Räder drehen sich mit `x`                                                                                                                              |
| `Geher`                   | Gang von A nach B, ein Schritt je Schlag, Füße rutschen nicht; `gangVon()` gibt jeder Figur ihren aufrechten Alltagsgang (`rigs/gangarten.js`). `art: 'stampfen'` und `'grooven'` nur für einzelne Szenen |
| `Schicht`                 | Bewegte Ebene aus `umgebungen/ebenen/`, einzelne Gruppen ausblendbar                                                                                                                                      |
| `Muff`, `Zerstieben`      | Der Muff mit Ausdruck und Mundformen; Staubwolke, wenn er davonweht                                                                                                                                       |
| `Holz`, `Brett`           | Latten, Bretter und Balken aus der Bibliothek, einzeln bewegbar, in der Strichstärke der Figuren (`Holz.jsx`)                                                                                             |
| `Terminbild`              | Letztes Bild jedes Clips: Bühne mit Band und Publikum, davor Logo, Datum und Ort. Rund 4 s als eigene `Sequence`, `ab` startet den Sprung des Logos, `children` stehen mitten in der Menge                |
| `Menge`                   | Dichtes Publikum in acht Reihen, `reihen` wählt aus; im `Terminbild` eingebaut (`Menge.jsx`). Haltung und Mimik jeder Person: `winkt()` aus `publikum.js`, auch für eigene Aufstellungen                  |
| `Fundstueck`              | Sinnlose Dinge auf leeren Flächen: `<Fundstueck name="klopapier" x y mass dreh hell />`, Beispiele in `clips/fundstuecke.jsx` (`fundstuecke.jsx`)                                                         |
| `gangplan()`, `gangort()` | Zeiten der Tritte für Ton und Kamera, Lage der Figur für die Kamera                                                                                                                                       |
| `Weg`                     | Boden im Vordergrund, auf dem die Figuren stehen                                                                                                                                                          |
| `Untertitel`              | Text im Bild, im Hochformat oben, damit die Bedienelemente der Apps ihn nicht verdecken                                                                                                                   |
| `useSekunde()`            | Zeit im Clip; jede Bewegung wird daraus gerechnet                                                                                                                                                         |
| `useFormat()`             | `hoch` oder `quer`, falls ein Format etwas anderes zeigen soll                                                                                                                                            |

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

Was in Clips gezeigt und gesagt wird, regelt [`REGELN.md`](../REGELN.md).

Fertige Filme gehören nicht ins Repository (`dist/` wird ignoriert), sondern in die WordPress-Mediathek oder
auf die jeweilige Plattform. Nur verkleinerte Fassungen zum Ansehen liegen in `gezeigt/`.

## Auf der Seite „Clips“ zeigen

```bash
npm run zeigen -- danke-fuers-holz --hoch=hoch.mp4 --quer=quer.mp4 --titel="Danke fürs Holz"
npm run zeigen -- danke-fuers-holz --stand=Freigegeben   # nur den Stand ändern
```

Das rechnet kleine Fassungen mit Vorschaubild und trägt den Clip in `gezeigt/clips.json` ein. Nach dem Mergen steht er
auf <https://daimpad.github.io/jeff-dich/clips.html>, ohne `--stand` als „Arbeitsstand“. Nur fertig gemischte Filme
verwenden, nie einzelne Klänge oder Stimmen: Das Repository ist öffentlich.

## Lizenz

Remotion ist für Einzelpersonen, Teams bis drei Personen und gemeinnützige Organisationen kostenlos
([Bedingungen](https://www.remotion.dev/docs/license/faq)). Die Clips gibt eine Einzelperson heraus. Ändert sich
das, bitte die Bedingungen erneut prüfen.

## Der Reifen

`clips/der-reifen.jsx`, 3:47 Minuten, Zeiten nach den aufgenommenen Stimmen. Bilder, Kulissen und Requisiten liegen in
`src/der-reifen/`. `clips/der-reifen-storyboard.jsx` zeigt dieselben Bilder still: `von(bild, film)` aus `lauf.jsx` hält beide Werte nebeneinander.
Alle Schnitte und Ausschnitte je Format stehen in `schnitt.js`, die schnelle Folge vor der Stille in `film.jsx`. `zeiten.json` und die Schnittzeiten rechnet
`ton-final/plan.py` in der Projektablage aus den Längen der Aufnahmen, `zeiten.json` nicht von Hand ändern.

## Scherenschnitt

Stil aller neuen Clips (Regel: REGELN.md, Abschnitte 3, 5 und 6). `src/scherenschnitt.jsx` enthält die Bausteine, `clips/scherenschnitt.jsx` ist
das gewählte Muster:

Ein fertiger Clip wird ohne Neuzeichnen zum Scherenschnitt, so wie „Klo vier“ (`clips/klo-vier-scherenschnitt.jsx` und `-2.jsx`,
Schnittfolgen in `src/klo-vier/schnitt-papier*.js`): `src/klo-vier/papier.jsx` schneidet beim Zeichnen zu, was aus React kommt, und `papierdateien.mjs <Bündel>`
einmal vor dem Rendern die Muffs, Steiningen, die Bühne mit Band und die Dinge der Bibliothek im Bündel. Alles bewegt sich in Zehntelsekunden, darum genügt
es, jedes dritte Bild zu rechnen.
Ebenso „Musikwettbewerb“ in zwei Hälften (`clips/musikwettbewerb-scherenschnitt.jsx` und `-2.jsx`, Schnittfolgen und Sätze in
`src/musikwettbewerb/schnitt-papier.js` und `-2.js`, der Clip in `papierfilm.jsx`): Die vorhandenen Szenen laufen mit angehaltener Bilduhr,
`src/musikwettbewerb/aus-papier.jsx` ersetzt darin die Figuren. Ein Satz kann in Teilen stehen (`[[Text, von, bis], …]`), dann wechselt der
Untertitel mit den Teilen.

- `Papierfilter` einmal in den Clip stellen, sonst wirken die Papierfilter nicht.
- `PapierFigur` ist `Figur` aus Papier für alle Figuren und Ansichten; `t` und `saetze` tauschen die Mundformen und lassen sie gestikulieren.
  `stimmung="panik"` oder `stimmung={[[0, 'neutral'], [1.2, 'staunen']]}` gibt übertriebene Mimik und Arme dazu, `frei={['links']}` lässt den
  Arm in Ruhe, der etwas hält. Alle Stimmungen zeigt `clips/stimmungen.jsx`, sie stehen in `shared/brand/figuren/rigs/stimmung.js`.
- Stimmungen stehen in „Klo vier“ und „Musikwettbewerb“ je Schnitt in der Schnittfolge (`schnitt-papier*.js`), auch die im Saal. Wer dort
  nicht genannt ist, schaut neutral. In „Klo vier“ gilt dazu: Zeiten sind Sekunden der Einstellung, und frei ist jeder Arm, der nichts hält.
- `Lage` macht aus allem anderen ein Blatt, etwa aus einem Muff oder einem Element. `Blatt` und `papier()` gelten für eigene SVG-Flächen.
- `tanne`, `scheibe`, `eckig` zeichnen Kulissen mit geraden Schnitten.

## Frühere Fassung: springende Bewegung

`Zackig` nur noch für die bestehende Fassung von „Eine Steckdose“, nicht für neue Clips.

`src/zackig.jsx` enthält die springenden Bewegungen: `Zackig` springt von Haltung zu Haltung, kippt und
hüpft, `Rennt` rennt mit Staub. Beide lesen die Zeit aus `MitLage`.

## Eine Steckdose

`clips/steckdose.jsx`, 2:42 Minuten, 125 Schnitte. `src/steckdose/schnitt.json` rechnet `schnitt-2/plan.py` in der Projektablage aus den
Längen der Aufnahmen, nicht von Hand ändern. Ein Schnitt ist ein Bild aus `bilder.jsx`, ein anderer Ausschnitt davon (`kamera`) oder ein
Zwischenbild.

## Lost in Translation

`clips/lost-in-translation.jsx`, 6:53 Minuten. Die 121 Einstellungen stehen in `src/lost-in-translation/bilder.jsx` und dienen auch dem
Storyboard: Ohne `MitLage` außen herum bleiben sie still, im Film bewegt sie `useSpiel()` aus `leben.jsx`. `zeiten.js` rechnet `ton/plan.py`
in der Projektablage aus den Längen der Aufnahmen, nicht von Hand ändern.

## Die große Integration

`clips/grosse-integration.jsx`, 13:10 Minuten. Bilder, Kulissen und Requisiten liegen in `src/grosse-integration/`,
`clips/grosse-integration-storyboard.jsx` zeigt dieselben Bilder still. `spiel.jsx` gibt jeder Einstellung ihre Sätze und Zeiten.
`zeiten.js` und `schnitte.js` schreiben die Skripte in der Projektablage, nicht von Hand ändern.

## Musikwettbewerb

`clips/musikwettbewerb.jsx`, 5:11 Minuten, bis zum gemeinsamen Schlussbild. Die 71 Einstellungen stehen in `src/musikwettbewerb/bilder.jsx` und
dienen auch dem Storyboard: Ohne `MitFilm` außen herum bleiben sie still, im Film bewegt sie `lebendig()` aus `film.jsx` (Atmen, Sprechen,
Musizieren). Ausschnitte, Takt und Stimmung je Einstellung stehen in `schnitte.js`. `zeiten.js` rechnet `ton-film/plan.py` in der
Projektablage aus den Längen der Aufnahmen, nicht von Hand ändern.

## Danke fürs Holz

`clips/danke-fuers-holz.jsx`, 34 Sekunden, die Szenen liegen in `src/danke-fuers-holz/`. Alle Zeiten stehen in `zeiten.js`; ändert sich die
Aufnahme, genügt es, sie dort anzupassen. Schnitte, Latten und Bauteile liegen auf 120 Schlägen pro Minute, die Bassdrum schlägt bei 26,5 s. Die Stimmen liegen nicht im Repo, weil es öffentlich ist. `--ton` mischt eine Datei nach dem Rendern dazu:

```bash
npm run film -- danke-fuers-holz --ton=/pfad/zu/Stimmen.wav   # dist/danke-fuers-holz-hoch-ton.mp4 und -quer-ton.mp4
```

Regeln für den Muff und die festgelegten Sätze: [`REGELN.md`](../REGELN.md), Abschnitte 7 und 8.

## Luftnummer

`clips/luftnummer.jsx`, 6:57 Minuten, zeigt dieselben Bilder wie `clips/luftnummer-storyboard.jsx`. In `src/luftnummer/bilder.jsx` nennt
`useImFilm()` für alles Bewegte den ruhenden Wert und den Wert aus der Zeit. Die Zeiten der Sätze stehen in `zeiten.js` (erzeugt), Schnitte
und Kamerafahrten je Format in `kamera.js`. Mund, Lidschlag und Hände der Figuren kommen aus `leben.jsx`.
