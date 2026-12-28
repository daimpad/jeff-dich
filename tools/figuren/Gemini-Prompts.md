# Gemini-Prompts: neue Körperposen

**Stand Dezember 2026:** Die Gesichter kommen immer aus den Originalvorlagen und werden im Set auf den neuen Körper gesetzt. Ein neues Bild muss deshalb nur Körper, Kleidung und Instrument liefern. Wie gut Gemini das Gesicht trifft, spielt keine Rolle mehr.

**Damit der Originalkopf gut passt, ergänze im Grundprompt diese Sätze:**

> Der Kopf wird später ersetzt. Halte Hals, Kragen und beide Schultern vollständig sichtbar: Das Haar endet über den Schultern und verdeckt weder Weste noch Gurt. Mikrofon und Hände haben Abstand zu Gesicht und Haar. Kopfhaltung aufrecht.

**Grenze:** Es gibt keine Originalvorlage mit reinem Profilgesicht. In den Profilansichten schaut der Originalkopf daher im Dreiviertelblick zur Kamera.

**So gehst du vor**

1. Lade das genannte Referenzbild hoch.
2. Füge den Grundprompt ein und setze an den beiden Stellen in Klammern die Figur und die Ansicht ein.
3. Erzeuge pro Bild nur eine Figur in einer Ansicht.
4. Lege die Ergebnisse in `THEMING/SOLOMEMBER/PIXEL/ANSICHTEN` ab, zum Beispiel als `gitarrist_profil_links_ohne.png`.

## Grundprompt

> Zeichne exakt die Figur aus dem Referenzbild in einer neuen Ansicht. Figur: [FIGUR]. Ansicht: [ANSICHT].
> Hautfarbe, Kleidung, Proportionen und Schuhe bleiben identisch zur Vorlage.
> Stil: Comic-Illustration mit kräftigen schwarzen Konturen, flächigen Farben und höchstens zwei Schattentönen je Farbe. Keine Farbverläufe, keine Textur, kein farbiges Licht.
> Ganze Figur von Kopf bis Schuhsohle sichtbar, mittig, mit Abstand zum Bildrand.
> Hintergrund: gleichmäßiges reines Weiß. Kein Boden, kein Schatten, keine weiteren Personen, kein Text.
> Hochformat, höchste Auflösung.

## Ansichten

| Dateiname             | Text für [ANSICHT]                                                                                                   |
| --------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `profil_links`        | reine Seitenansicht, Blick nach links, aufrechter Stand, Arme locker, sodass Rumpf und Arme getrennt erkennbar sind  |
| `profil_rechts`       | reine Seitenansicht, Blick nach rechts, aufrechter Stand, Arme locker, sodass Rumpf und Arme getrennt erkennbar sind |
| `ruecken`             | Rückenansicht, aufrechter Stand, Beine schulterbreit, Arme leicht vom Körper abgespreizt                             |
| `ruecken_dreiviertel` | Dreiviertelansicht von hinten, Kopf über die Schulter zur Kamera gedreht                                             |

Bei asymmetrischen Details (Ohrring, Kette, Stiefelschnalle) lohnt es sich, beide Profile zu erzeugen, statt eines zu spiegeln.

## Figuren

**Sängerin**, Referenz `BAND/PIXEL/Band.png` (Ausschnitt der Figur)

- _ohne Instrument:_ Sängerin mit grüner Haut, schulterlangem rotem Haar, gelbem T-Shirt, ausgefranster blauer Jeansweste, schwarzer zerrissener Hose mit Kette, Nietenarmbändern und schwarzen Schnürstiefeln
- _mit Instrument, zusätzlich:_ singt in ein Handmikrofon; schwarze E-Gitarre mit rotem Gurt umgehängt

**Gitarrist**, Referenz `SOLOMEMBER/PIXEL/Gemini_Generated_Image_3r1kn93r1kn93r1k.png`

- _ohne Instrument:_ muskulöser Gitarrist mit violetter Haut, spitzen Ohren, Reißzähnen, wildem orangerotem Haar, ärmelloser Weste mit Nieten, Nietenhalsband, schwarzer zerrissener Hose und schwarzen Schnürstiefeln
- _mit Instrument, zusätzlich:_ spielt eine rote E-Gitarre mit cremefarbenem Schlagbrett

**Bassistin**, Referenz `SOLOMEMBER/PIXEL/Gemini_Generated_Image_f0iwlof0iwlof0iw.png`

- _ohne Instrument:_ schlanke Bassistin mit grüner Haut, langen spitzen Ohren, hohem petrolfarbenem Irokesen, schwarzem Tanktop, Nietenhalsband, Nietengürtel, schwarzer zerrissener Hose und schwarzen Schnürstiefeln
- _mit Instrument, zusätzlich:_ spielt einen orangefarbenen viersaitigen E-Bass

**Schlagzeuger**, Referenz `BAND/PIXEL/Band.png` (Ausschnitt der Figur, dritte von links)

- _ohne Instrument:_ kräftiger Schlagzeuger mit roter Haut, spitzen Ohren, ohne Hörner, flammenblondem Haar, cremefarbenem T-Shirt, blauer Jeansweste, schwarzer zerrissener Hose und schwarzen Schnürstiefeln
- _mit Instrument, zusätzlich:_ sitzt am roten Schlagzeug mit Flammenmotiv auf der Bassdrum, einen Trommelstock erhoben

## Prüfung vor dem Ablegen

- Hintergrund wirklich weiß und ohne Bodenschatten?
- Hände vollständig, richtige Fingerzahl?
- Instrument durchgehend, Saiten und Hals gerade?
- Kleidungsfarben wie in der Vorlage?
