# Gestaltungsregeln

Verbindlich für Bilder, Figuren, Szenen, Clips, Stimmen und Webseite. Hier steht nur, was ausdrücklich festgelegt wurde.

- **Vorrang:** Diese Datei geht jeder README, Notiz und älteren Datei vor.
- **Ändern:** nur nach ausdrücklicher Entscheidung. Die neue Regel ersetzt die alte, beide stehen nie nebeneinander.
- **Unklar oder widersprüchlich:** nachfragen, nicht selbst auslegen. Vorschläge gehören nicht in diese Datei.

Stand: 2.1.2027

## 1. CI

Quelle: [jeff-dich.de/design](https://jeff-dich.de/design/). Technische Werte: [`shared/theme.css`](shared/theme.css).

| Farbe      | Wert      | Rolle    |
| ---------- | --------- | -------- |
| Dunkelgrün | `#002808` | Primär   |
| Gold       | `#E9B628` | Sekundär |
| Lila       | `#8300E9` | Akzent   |
| Rot        | `#E42441` | Signal   |

- Schrift: Alata Regular für Überschriften und Fließtext, Blaka nur für die Hauptüberschrift, die Namen im Abspann und
  den Termin am Ende eines Clips.
- Schreibweise: „Jeff Dich Festival“, ohne Bindestrich, nicht durchgehend in Versalien.
- In Szenen die CI-Farben immer wieder einsetzen, wo es nötig ist und passt.

## 2. Zeichen und Symbolik

- **Keine Waffen**, nirgendwo. Ausnahme: Der Auftrag verlangt sie genau.
- **Kein Blitzzeichen**, es erinnert an das SS-Zeichen. Weglassen oder ersetzen durch Jeff-Dich-Logo, Regenbogenflagge oder Anarchiezeichen.
- Erwünscht sind Zeichen der Inklusion, aber sparsam: Regenbogenflagge und Anarchiezeichen nicht in jedem Bild.
- Ein bisschen spooky ist gut, **auf keinen Fall darf etwas an Halloween erinnern**.
- Elemente des Punkrock kehren sichtbar immer wieder.

## 3. Szenen und Räume

- Stil „Metal-Plattencover“ für alle Landschaften, Räume und Gegenstände: dunkle Grün- und Petroltöne, Glut als Akzent.
- Rau und wie von Hand gezeichnet, nicht geometrisch. Nicht kindlich, nicht quietschbunt.
- **Clips sehen aus wie Scherenschnitt:** farbige Papierlagen mit heller Schnittkante und hartem Schlagschatten, Kulissen mit geraden
  Schnitten, Figuren in flachen Farben ohne schwarze Umrisse. Keine schwarzen Silhouetten, die Gesichter bleiben erkennbar.
  Muster: [`film/clips/scherenschnitt.jsx`](film/clips/scherenschnitt.jsx), Bausteine: [`film/src/scherenschnitt.jsx`](film/src/scherenschnitt.jsx).
- Kontraste statt Halbtransparenzen: Flächen sind deckend. Licht und Schatten entstehen durch klar abgesetzte Farbtöne, nicht durch
  durchscheinende Flächen oder einen Lichtschein. Ausnahmen wie das Bühnenlicht sind möglich, sonst sparsam bis gar nicht.
- Gegenstände mit wenigen großen statt vielen kleinteiligen Texturen. Schatten sind ein dunklerer Ton des Materials mit ruhiger Kante,
  keine ganz schwarzen oder ausgefransten Flächen.
- Zwischen Realität und Fantasie: Die Eifel bleibt wiedererkennbar (Maare, kleine Kirche, Wald).
- Das Festival findet in Steiningen statt. Das Dorf ist in den Landschaften immer in der Nähe, als wiederkehrende, abstrahierte Kulisse.
  Dazu gehören die Kirche St. Mauritius, die Kapelle bei Allscheid (innen und außen), Bürgerhaus, Rasenmäher-Fachhandel, Friedhof und
  die einzige Bushaltestelle. Das Ortswappen erscheint hier und da, wo es Sinn ergibt.
- Räume: Der Zweck ist sofort klar, das Aussehen etwas überspitzt.
- Vulkan: natürlich, etwas symmetrisch, nicht gestaucht, in verschiedenen Größen, überall nach dem Vorbild unseres Vulkans.
  Keine Linie am vorderen Kraterrand, dort strömt die Lava aus.
- Vulkan und Lava in Räumen und an Gebäuden zurückhaltend. Grillhütte, Backhaus und Haltestelle haben normale Dächer.
- Die Festivalbühne hält sich an den echten Aufbau: normales Bühnendach, kein Vulkan obendrauf, nichts Abstraktes oder Fantastisches.
  Links und rechts stehen Sidewings mit einer Abbildung des Vulkans. Fantastisches darf rund um die Bühne passieren.
- Vor der Bühne steht kein Absperrgitter oder Geländer, das gibt es beim Festival nicht.
- Auf der Bühne stehen die Füße der Band immer hinter den Monitorboxen, nie davor.
- Ist bei einem Konzert Publikum zu sehen, ist es immer eine dichte Menschenmenge wie im gemeinsamen Schlussbild
  ([`film/src/Menge.jsx`](film/src/Menge.jsx)).
- Tiere und Fabelwesen müssen im Stil nicht identisch sein, sind aber vor allem in der Linienführung aneinander angeglichen.
  Kein ganz glatter Comic-Stil, sondern etwas dazwischen, wie anfangs ausprobiert.
- Belebte Pilze sind gut, aber fein gezeichnet und nicht zu wild.
- Eine Gitarre hat immer 6 Saiten, ein Bass immer 4.
- Wo viel leere Fläche zu sehen ist, liegen vereinzelt sinnlose Dinge herum, etwa eine Fischgräte, eine Badewannenente, ein Stück Code
  oder eine Klopapierrolle. Es sieht ein bisschen schmutzig und verrückt aus, ist aber wohl dosiert: zwei bis drei kleine Stücke je Totale,
  im Licht der Szene ([`film/src/fundstuecke.jsx`](film/src/fundstuecke.jsx)).
- Wiederkehrende Elemente kommen aus der [Bibliothek](shared/brand/bibliothek/README.md) und werden nicht neu gebaut.

## 4. Figuren

- Die ursprünglichen Gesichter der Band bleiben erhalten. Einfache, comicartige Vektorfiguren mit wenigen Farben und Schattierungen.
- Kein Unterschied zwischen Band und Team: gleicher Aufbau, gleiche Sorgfalt, überall derselbe flächige Schattenton je Material.
- Grundlage für alles sind vollständig bewegliche Figuren, so aufwendig wie möglich: alle Teamfiguren und alle Bandmitglieder,
  diese ohne und mit Instrument, jeweils aus allen Perspektiven.
- Jede Figur hat eigene Augen- und Mundbewegungen. Sie sind fast wichtiger als die Gesten.
- Vor der Freigabe am Bild prüfen: Augen- und Mundpartie sitzen richtig, Bewegungen wirken natürlich, jedes bewegliche Teil ist
  plausibel und sinnvoll eingesetzt.
- Richtige Hände mit Fingern. Linien schließen sich und sind gleichförmig.
- Proportionen und Kleidung der Teamfiguren nach der Vorlage: Köpfe nicht verkleinern, Kleidung nicht glätten.
- Die Figuren sind verschieden groß. Am kleinsten ist `pinkfigur`, ebenfalls klein ist `brillenfigur`. Am größten sind `gitarrist`,
  `dreadfigur`, `schlagzeuger`, `baerenfigur` und `festivalfigur`. Werte für alle: [`groessen.js`](shared/brand/figuren/rigs/groessen.js).
- Die Armform der Figur `elfe` ist gewollt.
- Figuren im Rollstuhl gehören dazu, werden aber sparsam eingesetzt, damit kein falscher Eindruck vom Gelände entsteht.
- Die türkise Frau (`tuerkisfigur`) steht und geht, sie sitzt nicht im Rollstuhl.
- `rapfigur` trägt vorerst ein Shirt ohne Schrift. Die Fassung mit Schrift bleibt als Variante erhalten.
- Schultern und Arme locker, Hals und Kopf gehen weich ineinander über, keine starke Kieferlinie.
- Die Autoprolls sind ein bisschen prollig, ein bisschen dümmlich, aber insgesamt gutmütig. In Clips sieht man sie nur in ihren Autos,
  und die sind typische Wagen, wie sie in Deutschland gefahren werden.
- Dazu kommen in Szenen mit Fahrzeugen ein einzelner Mofa-Fahrer auf einem ganz alten Mofa und eine Zweier-Gang auf E-Scootern:
  ein viel zu großer Typ und eine viel zu kleine Frau, die sich oben am Lenker festhält. Die beiden fahren wie bescheuert und sind
  extrem gezeichnet, eher fantastische Figuren.
- Autoprolls, Mofa-Fahrer und Zweier-Gang gibt es wie die Band aus allen Perspektiven, dazu in Varianten.
- Historische Figuren sind historisch korrekt und immer behutsam dargestellt.
  Beim Festival erscheinen sie wie eine alte Fotografie: Braun- und Cremetöne mit goldenem Schein, fest auf dem Boden, kein Spuk.
- Figuren stehen immer im Licht ihrer Szene, außer im Scherenschnitt, dort sind die Farben flach. Form, Gesicht und Farben bleiben dabei unverändert.
- Figuren stehen auf einer sichtbaren Fläche: auf dem Weg, auf dem Boden, auf der Bühne. Niemand schwebt.

## 5. Bewegung

- **Clips sind lustige Comicfilme, jede Bewegung hat einen Anlass.** Figuren wackeln nicht: Ohne Gefühl, Rede oder Handlung stehen Körper und
  Kopf still. Bewegungen springen in wenigen harten Stufen. Die Kamera steht, den Ausschnitt wechselt der Schnitt.
- **Mimik ist überzeichnet und übertrieben, sobald eine Figur etwas fühlt:** Glubschaugen beim Wundern und Überraschtsein, panisch die Hände
  nach oben bei Aufregung. Der Normalzustand ist ein neutraler, doofer Blick.
- **Alle außer der Band und den Fabelwesen haben vergrößerte Augen und schauen im Normalzustand etwas dümmlich:** große Augen, dazu der
  Mund leicht offen oder klein und geschlossen. Beim Sprechen wandern ihre Augen meist hektisch von links nach rechts.
- **Alle Figuren gestikulieren deutlich:** Die Arme bewegen sich passend zur Stimmung und immer beim Sprechen.
  Vorrat an Stimmungen und Gesten: [`stimmung.js`](shared/brand/figuren/rigs/stimmung.js).
- Die Muffs bewegen sich nicht grundlos, auch nicht durch Atmen oder Wippen. Mit Anlass bewegen sie sich wie bisher.
- Wo jemand ruhig geht, hat jede Bandfigur ihren eigenen Gang: aufrecht, nicht nach hinten gekippt, Knie wenig gewinkelt, Kopf ruhig, Arme locker.
- Bewegungen dürfen je Person leicht verschieden sein, natürliche Verschiedenheit ist erwünscht.
- Stampfen und Grooven nur in bestimmten Szenen.
- Die Leute im Publikum hüpfen nicht, das gilt für alle Filme. Sie winken ungleichmäßig, mal mit beiden Armen, mal mit einem,
  nicht alle gleich und nicht gleich stark, manche gar nicht. Alle haben eine lebendige Mimik ([`film/src/publikum.js`](film/src/publikum.js)).
- Beim Sprechen wechselt der Mund in Clips deutlich die Form, besonders in Nahaufnahmen; auf der Webseite bleiben die Mundbewegungen klein und subtil.
- Räume bewegen sich ruhig, so wie in der jetzigen Fassung.

## 6. Clips und Storys

- Immer Hoch- und Querformat, von Anfang an.
- Vor dem Rendern eines Clips liegt Damian zweierlei vor: ein Storyboard für jede Szene und alle Dialoge in Textform.
  Gerendert wird erst, wenn Damian das Storyboard endgültig freigegeben hat.
- Gerendert wird immer zuerst nur als Probe. Die endgültige Fassung folgt erst, wenn Damian die Probe freigegeben hat.
- Witzig, zugänglich, nicht zu ernst, mit positiver Botschaft. Keine Plattitüden; Haltung zeigen, statt Begriffe zu benennen.
- Haltung: gegen Rassismus, inklusiv, demokratisch. Die Eifel ist weltoffene Heimat, die ganze Dorfgemeinschaft kommt vor.
  Extrem rechte Parteien gehören nicht dazu.
- Die Landgegend wird nicht verspottet und nicht mit den üblichen Klischees erzählt. Auf den Arm nehmen ist erlaubt.
- Jede Geschichte baut Spannung auf, auch mit Antagonisten wie den Muffs, der Narzissten-Crew (Sickelzahn und seine Truppe) oder den Autoprolls.
  Dazu gehören bescheuerte Dialoge, die Teil der Handlung sind.
- Spielen die beiden Muffs mit, kommen sie am Ende immer noch einmal vor: Es passiert das Gegenteil von dem, was sie wollten, sie ärgern
  sich und verpuffen oder stehen auf andere Weise blöd da.
- Natürliches Deutsch, keine Übersetzungen aus dem Englischen; Ausnahme ist das Denglisch der Kids. Eifel und Rheinland dürfen klingen.
- Sprechweise nach Figur, gilt für alle Clips:
  - Kids: Jugendsprache, so denglisch wie möglich, auch mal falsch eingesetzt.
  - Bürgermeister und Ältere: etwas altklug, aber nicht übertrieben, dazu Mundart und Sprüche, die es schon länger gibt.
  - Band und Team: dazwischen, nicht zu altklug und nicht zu neu, vor allem keine plumpen oder blöden Sprüche.
  - Muffs: je dümmer ein Spruch, desto eher sagen sie ihn. Narzissten-Crew: je selbstbezogener. Autoprolls: je prolliger.
- De biese Muff beschimpft de breide Muff regelmäßig, aber nicht immer, wenn er mit ihm spricht, und mit wechselnden Schimpfwörtern.
- Keine diskriminierenden Äußerungen in Dialogen.
  Ausnahme ist nur die Geschichte „Die große Integration“: Dort zeigen unreflektierte Redewendungen aus dem Alltag, ins Absurde gesteigert,
  wie fehlgeleitet der Lehrer, andere Figuren und vor allem die Muffs sind. Nie offen beleidigend, und niemand wird bloßgestellt.
  Bevölkerungsgruppen und Herkunftsländer bleiben dort möglichst vage; Orte in der Eifel und weltbekannte Städte dürfen genannt werden.
- Nichts zeigen, was es beim Festival noch nicht gibt: kein Rollstuhl, der auf die Bühne fährt.
- Rampen, Hublift und Rollstuhlpodest sind zurückgestellt und erscheinen in keinem Bild, bis neu entschieden wird.
  Die Rollstuhlplätze im Kino und das Rollstuhlzeichen an der Bushaltestelle bleiben.
- In Clips keine Shirts mit politischen Parolen.
- Schnitte: etwa 2,5 Sekunden je Einstellung, wo grafisch viel passiert, bis zu 4 Sekunden, wenn gesprochen wird.
- Kamera: Perspektive und Einstellungsgröße wechseln regelmäßig und sinnvoll, damit es aufregend bleibt: Totale, Halbtotale, Nahaufnahme,
  Schuss und Gegenschuss, Blick von der Seite oder von hinten, Schnitte aufs Licht. Nicht durchgehend Halbtotale.
  Figuren nicht ständig in ganzer Größe zeigen: Auch nur ein Ausschnitt eines Gesichts, eine Hand oder ein Gegenstand füllt das Bild.
  Jede Einstellung zeigt etwas Bestimmtes, nicht immer alles; Größe und Position wechseln von Schnitt zu Schnitt. Das gilt für alle Clips.
- Wer miteinander spricht, ist einander zugewandt und spielt nicht zum Publikum.
- Vorspann: höchstens 10 Sekunden, schnelle, dichte Collage nach dem Aufbau des Simpsons-Intros.
  Nur hier dürfen Figuren auch auf reinen Farbflächen erscheinen, ohne Szenenlicht und Standfläche, und die Band darf springen.
  Personen, Teile von Personen und Dinge dürfen hineinfliegen. Der Muff kommt vor, schlecht gelaunt wie immer.
- Der Termin am Ende eines Clips erscheint immer als lebendige Überschrift wie die Namen im Abspann: groß, leicht vibrierend, etwas
  trashig, klar vom Hintergrund abgehoben, ohne Farbkasten.
  Dabei stehen immer das Logo und ein klarer Hinweis auf das Jeff Dich Festival, damit man weiß, was zu diesem Termin stattfindet.
- Abspann: dunkelgrüner CI-Grund, Namen nacheinander, darüber klein die Funktion in der Fließtextschrift, leicht schwankend wie ein
  Comic-Strip. Links kommentiert der Muff argwöhnisch jeden Namen und wird am Ende weggeblasen. Ausblendung in ein Rohr, das Logo bleibt stehen.

## 7. De biese Muff und de breide Muff

- Sie sind ein Paar und stehen beide für rechte, ausländer- und schwulenfeindliche, rückwärtsgewandte Haltungen. Diese werden nie als einzelner Mensch gezeigt.
- Gestalt: Wollmäuse. Der böse Muff ist hellgrau, unauffällig, fast langweilig. De breide Muff hat eine deutlich andere Fellfarbe, einzelne Sachen
  hängen an ihm, und ihm läuft Sabber aus dem Mund. Der gezeichnete Hintergrund (Nachtwiese) gehört dazu.
- Der böse Muff ist der kleinere: bissig, hinterhältiger als der andere und mit etwas mehr Verstand.
  Steht irgendwo nur „der Muff“, ist er gemeint.
- De breide Muff ist deutlich größer, breit und dick: träge, dümmlich, langsam. So heißt er, in dieser Schreibweise.
- Fortbewegung: Beide haben keine Beine. De breide Muff kriecht wie eine Schnecke und hinterlässt eine Sabberspur, der kleine huscht in schnellen
  Rucken voraus, hält an und sieht sich um. Sie gleiten nicht wie Gespenster (`film/src/muffgang.js`).
- Beide sind selbstbezogen. Erst bedrohlich, dann lächerlich. Nie als psychische Krankheit lesbar.
- Nur dort, wo es politischer wird und eine Gegenposition braucht. Nicht glorifizieren, nicht mystifizieren, nicht an ihnen abarbeiten;
  niemand soll ihre Position einnehmen können.

## 8. Mundart und Stimmen

- „Jeff dich“ ist Eifeler Platt für „hau ab“, gemeint ist das Gegenteil: eine Einladung an alle.
- Gesagt wird „Jeff dich“ nur zum Muff, nie zu einem Menschen.
- „Und ich?“ sagt der Muff nur noch im Abspann.
- Aussprache „ieff disch“, [jɛf dɪʃ], mit deutschem J wie in „Jeden“. Geschrieben bleibt „Jeff dich“.
- Festgelegte Sätze, Wortlaut nicht verändern:
  - „Jeff dich.“
  - „Un ihr? Kommt rein!“
  - „Ah, de biese Muff.“ (Sängerin, ironisch, weiches D, langes i; „biese“ heißt „böse“)
  - „Watt soll dat werden, wenn et fertisch is?“ (Muff, abschätzig verwundert)
- Bezug ist die Mundart um Steiningen, nicht allgemein Rheinisch oder Kölsch. Formen Wort für Wort belegen, keine Lautregel übertragen.
- In der Mundart heißt „nicht“ immer „net“, auch nicht „nich“. Das gilt für alle Figuren, die Mundart sprechen, in allen Clips.
- Der böse Muff heißt auf Platt überall „de biese Muff“. So steht er auch als Figurenname neben „de breide Muff“.
- Beide Muffs sprechen in allen Clips mit überzeichneten Comicstimmen aus ElevenLabs, die nicht wie ein Mensch klingen.
  De biese Muff: hoch, gepresst und bösartig. De breide Muff: wie ein kleiner Dicker, nicht wie ein großes Monster, sehr dümmlich,
  träge und schlabberig, mit viel Sabber. Einstellungen: [`film/stimmen`](film/stimmen/README.md).
- Die Band klingt natürlich und behält ihre gewählten Stimmen. Alle anderen Figuren haben Comicstimmen: witzig und deutlich überzeichnet,
  auch das Team und die Rollstuhlfahrerin (`elfe`). Wer schon eine Stimme hat, behält die Person dahinter, nur die Spielweise ändert sich.
- Unter jeder Szene liegt ein leises Hintergrundgeräusch, das zum Ort passt: nachts am ruhigsten und mit Grillen, auf dem Festivalgelände leise,
  in der Stadt etwas mehr, in der Kneipe etwas lauter.
- Die Stimmen kommen auch auf dem Handy klar heraus. Außer beim Konzert und in der Kneipe bleibt alles andere deutlich leiser als sie.
- Jede Aktion im Bild hat ihr eigenes Geräusch. Gesten und Reden bekommen keines, die Figuren machen keine komischen Geräusche.
- Bei Gags, kurz davor oder kurz danach darf Stille herrschen.
- Bestätigte Aufnahmen wiederverwenden. Neue Sätze zuerst mit kostenloser Leitspur planen.

## Noch nicht entschieden

Offene Punkte hier sammeln; bis zur Entscheidung nicht als Regel behandeln und nichts Neues darauf aufbauen.

- Spricht der Muff „Und ich?“ im Abspann ebenfalls mit der neuen Comicstimme, oder bleibt dort die eingesprochene Aufnahme?
  Vorläufig läuft dort die neue Comicstimme, die Aufnahme bleibt aufbewahrt.
- Bleiben Hintergrundgeräusch und Musik in den schnellen Fassungen der Clips stumm? Im nächsten Entwurf sind sie es, danach entscheidet Damian.
