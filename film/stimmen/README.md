# Stimmen

Wie die Muffs klingen sollen, steht in [`REGELN.md`](../../REGELN.md), Abschnitt 8. Hier steht nur die Technik.

## Muffs

ElevenLabs, Modell `eleven_v4`, `language_code` `de`. Anweisungen auf Englisch in eckigen Klammern vor dem Satz, dazu die Stimmung.

| Figur          | Stimme (`voice_id`)              | `stability` | Anweisung                                                                                             |
| -------------- | -------------------------------- | ----------- | ----------------------------------------------------------------------------------------------------- |
| De biese Muff  | Boggart (`CVexur9IcPb2Ewmr6ajK`) | 0.2         | `crude adult cartoon voice, high, squeezed, nasal`                                                    |
| De breide Muff | Tobi (`Sg8zw6Na9OqprPcNwJo1`)    | 0.1         | `extremely dumb cartoon blob, mouth full of drool, sloppy, slobbering, gurgling, very slow`, `slurps` |

- Danach bearbeiten: `python3 film/stimmen/muffs.py biese|breide roh.mp3 fertig.wav` (kostenlos, braucht ffmpeg mit rubberband).
- Tobi wiederholt manchmal Sätze und macht Zwischenlaute. Anhören und schneiden, die mitgelieferten Wortzeiten stimmen dann nicht.
- Aufnahmen gehören in die Projektablage, nicht ins Repo.

## Leitspur

`muff3` ist die frühere Computerstimme für [eSpeak NG](https://github.com/espeak-ng/espeak-ng). Sie dient nur noch als kostenlose
Leitspur beim Planen.

- Datei nach `espeak-ng-data/voices/!v/` kopieren, dann heißt die Stimme `de+muff3`.
- Sätze: Tonhöhe 45, Tempo 137, Tonumfang 65 (`espeakPITCH`, `espeakRATE`, `espeakRANGE`). Laute wie „O“ mit Tonumfang 50 und Tempo 150 bis 170.
- Lautnah schreiben: „Watt soll datt werden, wenn ett fertisch iss?“. Untertitel behalten die festgelegte Schreibweise aus
  [`REGELN.md`](../../REGELN.md).
