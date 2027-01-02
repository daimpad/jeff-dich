# Band-Figuren: eine Fassung je Figur

Sängerin, Gitarrist, Bassistin und Schlagzeuger in vereinfachtem Comicstil: Jede Figur hat einen Kopf und je
Material eine Farbe und einen flächigen Schattenton, ohne Verläufe. Das gilt für die beweglichen Figuren (`rigs/`) von Band und Team
ebenso wie für die fertigen Motive. Vorlage ist das gemeinsame Bandbild. Zum Durchsehen:
[`uebersicht.html`](https://daimpad.github.io/jeff-dich/brand/figuren/uebersicht.html) (nach dem Deploy).

Eigene Posen: Auf der Seite [Bewegliche Figuren](https://daimpad.github.io/jeff-dich/brand/figuren/rigs.html) lassen sich alle Figuren
von Band und Team bewegen und als SVG oder PNG speichern.

| Figur        | Posen | Mimik                               | Motive |
| ------------ | ----: | ----------------------------------- | -----: |
| Sängerin     |    15 | neutral, lachen, singen, zwinkern   |     39 |
| Gitarrist    |    12 | neutral, grinsen, lachen, zwinkern  |     30 |
| Bassistin    |    11 | neutral, lachen, zwinkern           |     21 |
| Schlagzeuger |    10 | neutral, lachen, schreien, zwinkern |     22 |

Seitenansichten (`seite_links`, `seite_rechts`, `seite_gehen`, `seite_rennen`, bei der Sängerin auch `seite_mikro`) und
Rückansichten (`ruecken`, `ruecken_jubel`) gibt es mit je einem Gesicht. Alle Motive stehen in [`Inventar.tsv`](Inventar.tsv).

## Dateien

| Ordner              | Inhalt                                                                       |
| ------------------- | ---------------------------------------------------------------------------- |
| `<figur>/svg/`      | Vektor, transparent: `<pose>_<mimik>.svg`                                    |
| `<figur>/hell/`     | Vektor mit heller Kontur für dunkle Flächen, zum Beispiel Dunkelgrün         |
| `<figur>/animiert/` | Vektor mit Kopfnicken (CSS), `<pose>.svg`                                    |
| `<figur>/png/`      | transparent, 1600 px hoch                                                    |
| `teile/<figur>/`    | Köpfe und Körper getrennt, dazu `posen.json` mit der Lage des Kopfes je Pose |
| `instrumente/`      | Gitarre, Bass, Mikrofon, Schlagzeug, Sticks                                  |
| `band/`             | alle vier zusammen: stehend, auf der Bühne und unterwegs (Seitenansicht)     |
| `rigs/`             | bewegliche Figuren von Band und Team, je Ansicht ein SVG                     |

## Bewegliche Figuren

In `rigs/` liegt jede Figur in drei Ansichten mit Gelenken: `<figur>_front.svg` (vorn), `<figur>.svg` (Seite) und
`<figur>_ruecken.svg` (hinten). Ausprobieren, Posen einstellen und als SVG oder PNG speichern:
[`rigs.html`](https://daimpad.github.io/jeff-dich/brand/figuren/rigs.html) (nach dem Deploy).

- Auf der Seite an den Punkten ziehen: Hände, Füße, Kopf und Oberkörper ([`rigs/griffe.js`](rigs/griffe.js)). Dazu Rückgängig, Spiegeln,
  gewürfelte Variationen, helle Kontur für dunkle Flächen und ein Link, der genau diese Pose öffnet.
- Beweglich sind Kopf, Oberkörper, Schultern, Ellbogen, Handgelenke, Hüften, Knie und Füße.
- Handformen (`HANDFORMEN`): `offen`, `faust`, `rock`, `peace`, `zeigen`, `daumen`. `hand_form` (vorn, hinten) und `hand` (Seite) gelten für
  beide Hände, `hand_form_links`/`_rechts` und `hand_form_nah`/`_fern` für eine. In die Faust passen Mikrofon und Sticks.
- Bewegungen über jeder Pose: `nicken()`, `headbangen()`, `armeBewegen()`, für vorn und hinten mit der Endung `Frontal`.
- Körpergrößen stehen in [`rigs/groessen.js`](rigs/groessen.js). In den SVGs sind alle etwa gleich hoch gezeichnet; wo mehrere Figuren zusammen
  stehen, die Höhe mit `hoeheVon(name, basis)` setzen und an der Standlinie (y = 1006) ausrichten.
- Jedes Gelenk ist eine Gruppe mit `data-teil` und Drehpunkt `data-px`/`data-py`.
- Alle Flächen sind geschlossen und haben eine einheitliche Strichstärke: 3 außen, 2 innen, 1,5 für sehr kleine Details.
  Ausnahme sind die Köpfe von vorn, sie sind unverändert die Originale.

**Vorn und hinten** steuert [`rigs/steuerung-frontal.js`](rigs/steuerung-frontal.js) mit `setzePoseFrontal()`.

- Beide Ansichten haben dieselben Gelenke, eine Pose passt deshalb auf beide. „links“ und „rechts“ meinen die Seite der
  Figur.
- Vorn sitzen die Originalköpfe aus `teile/<figur>/kopf_<mimik>.svg`, wählbar über `mimik`. Die Sängerin hat für ruhiges Sprechen
  zusätzlich `sprechen_a`, `sprechen_e`, `sprechen_o` und `schmunzeln` (gebaut mit `tools/figuren/rig/sprechen.py`).
- `kurz_<teil>` verkürzt ein Glied, das auf den Betrachter zu zeigt (Sitzen, Singen, Gehen).
- Ist der Arm erhoben, zeigt die Hand automatisch die andere Seite. `flaeche_links`/`flaeche_rechts` (`a` oder `b`)
  legt sie fest.

**Seite** steuert [`rigs/steuerung.js`](rigs/steuerung.js) mit `setzePose()`.

- Zusätzlich beweglich sind Kiefer, Brauen und Augen.
- Das Profilgesicht folgt einer neuen Vorlage, weil es im Bandbild kein Profil gibt.
- Der hintere Arm und das hintere Bein sind Kopien der vorderen; die hintere Hand ist eigens gezeichnet (Handfläche statt
  Handrücken).

**Teamfiguren im Rollstuhl:** `elfe` (weißes Haar, Rock-Shirt) und `grossauge` (violett, rote Dreads, Jacke), Dateien wie oben.

- Die Ruhehaltung steht im SVG (`data-grund`), Posen bewegen nur Kopf, Oberkörper und Arme.
- `rollen(t, schieben)` und `rollenFrontal(t, schieben)` lassen den Rollstuhl fahren, mit `schieben` treiben die Hände die
  Greifreifen an. Von der Seite drehen sich `rad_nah`, `rad_fern`, `lenkrad_nah` und `lenkrad_fern` auch einzeln.
- `elfe` hat rechts einen kurzen Arm mit kleiner Hand, links endet der Arm unter dem Ellbogen, wie in der Vorlage.

**Stehende Teamfiguren:** `tuerkisfigur` (türkis, kurzes Haar, weißes Top, Trainingshose mit Streifen), `fotofigur` (blau, lila Haar, Strickmütze, Kamera), `brillenfigur` (gelb, Brille, gemustertes Hemd, Tasche mit Ace-Flagge), `wuschelfigur` (Fell in Regenbogenfarben, Kapuzenpulli „NUR NEIN!“, breiter Körper), `rapfigur` (umgedrehte Kappe, Schnurrbart, Shirt ohne Schrift, Cargohose; der Aufdruck „RAP GEGEN RECHTS“ bleibt als Variante erhalten), `tollenfigur` (blau, Haartolle, olivfarbene Weste, Armbänder, Hosenkette), `rotfigur` (rot, Kappe, Shirt „FCK AFD“, Stiefel), `bartfigur` (Bart, Kappe, offene Lederjacke, Shirt „YES HOMO“), `blondfigur` (grün, blonde Tolle, Sonnenbrille, olivfarbene Weste), `lederfigur` (grün, kurzes schwarzes Haar, Lederjacke, helles Shirt), `festivalfigur` (lila, Lockenkopf, Shirt mit der Wortmarke, Fell an den Unterarmen), `baerenfigur` (lila, runde Ohren, ausgefranste Jeansweste, Perlenkette, Medaillon), `dreadfigur` (Hakennase, großes Auge, dunkler Mantel, gemustertes Hemd) und `pinkfigur` (gelb, pinke Zöpfe, Jeansweste, Ukulele; in Ruhe liegen die Hände am Instrument). Posen und Gangarten wie bei der Band. Schriftzüge auf Shirts liegen in einer Gruppe `data-druck` und lassen sich über `display` ein- und ausblenden.

**Historische Figuren:** `mausefallenkraemer` (Neroth, um 1890: Hut, Rucksack, Drahtwaren, Schellen an den Armen), `auswanderer`,
`auswanderin` und `auswanderkind` (Allscheid, 1852), dazu [`gepaeck/`](gepaeck) mit Reisetruhe und Bündel. Posen, Gang und Gesicht wie bei allen.

- Eigene Farben in Szenen aus ihrer Zeit, beim Festival wie eine alte Fotografie: `alsFotografie()` und `SCHEIN` aus
  [`rigs/fotografie.js`](rigs/fotografie.js), im Film `<Figur fotografie />`.
- Was belegt und was angenommen ist, steht am Anfang von `tools/figuren/rig/historisch.py`.

**Röcke und lange Kittel:** [`rigs/rock.js`](rigs/rock.js) legt alles in einer Gruppe `data-rock` mit jeder Pose neu, sodass der Stoff
den Beinen folgt, auch im Sitzen.

**Sickelzahn und seine Truppe** (Clip „Musikwettbewerb“):

- `sickelzahn`: Veranstalter, glasierte Porzellanfigur mit gemalten Blüten, hinten hohl und zerbrochen. Als einzige Figur mit
  symmetrischem Gesicht. `strahlen` (1 in Ruhe) hält sein Lächeln beim Sprechen und mit `zorn` fest, `{ strahlen: 0 }` nimmt es weg.
  Gezeichnet gibt es dazu das Gesicht `aerger`.
- `pfauenfigur`: sein Freund, Porzellanblüte am Revers. `rad` von 0 bis 1 schlägt das Pfauenrad auf ([`rigs/rad.js`](rigs/rad.js)); es ragt
  über die `viewBox` hinaus. In jedem Spiegel steckt sein eigenes Gesicht, von hinten sieht man nur die Fassungen.
- `spiegelfigur`: die Schöne, übertrieben schön: Fliederhaut, pinkes Haar, riesige Augen mit Wimpern, Kussmund und sehr viel Schmuck. `instrument: 'spiegel'` gibt ihr den Handspiegel, Pose `spiegel` hebt ihn vor das Gesicht.

**Dorfbewohner** (`DORF` in [`rigs/steuerung.js`](rigs/steuerung.js)), zum Beleben von Szenen:

- Berufe: `buergermeister`, `sparkassenleitung`, `baecker`, `handwerkerin`, `lehrer`, `altenpfleger`, `oma` (Chefin vom Strom), `tierforscherin`, `direktorin`, `wirtin`, `baeuerin`, `bauer`,
  `foersterin`, `steinbrucharbeiter`, `polizist-1`, `polizist-2`, `polizistin`, `feuerwehrfrau`, `feuerwehrmann`, `sanitaeter`, `sanitaeterin`.
- Ohne besondere Rolle, zum Auffüllen: `buerger-1` bis `buerger-6`, dazu `kind-1` und `kind-2`.
- Eigene Gruppe: `crew-1` bis `crew-5`, Jugendliche von 10 bis 16 in sehr weiter Kleidung.
- Reisende (`tools/figuren/rig/reisende.py`): `pilotin`, `zahnputzer` (Mann im Schlafanzug), `braut` (Kleid) und `braut-2` (Anzug).
- „Der Reifen“ (`tools/figuren/rig/ufofamilie.py`): Ufo-Familie `ufomutter` (dritter Arm mit Becher), `ufovater` (drittes Auge), `ufokind` (Fühler), alle in Socken und Sandalen, dazu die Sonderkommission `kommissarin` und `kommissar`.
- „Die große Integration“ (`tools/figuren/rig/integration.py`): Familie Grzegorzewski, strohblond, mit `nachbar`, `nachbarin`, `nachbarssohn`; die geflüchtete Familie mit `physiklehrerin`, `grossvater` (Kamm in der Brusttasche) und `kursjunge`.
- Superfans (`tools/figuren/rig/fans.py`): `punkfan` (Schwabe, lange schiefe Nase, Koteletten, Kutte, Iro durch die Kappe, Preisschild) und `corefan` (Shirt „Asche zu Kuchen“, Kappe, Kniestrümpfe), Mitte 20, von Kopf bis Fuß in
  Fankleidung erfundener Bands. Himmeln Musik an und verstehen nichts davon, reden in Klischees, sind liebenswert.
- Rock und Schürze haben im Profil zwei Zeichnungen (`data-haltung`), beim Sitzen liegen sie auf den Oberschenkeln.
- Hund, Katze und Dorfschrat sind Elemente der Bibliothek: `dorfhund`, `dorfkatze`, `dorfschrat`.

**Gesicht (alle Figuren):** [`rigs/mimik.js`](rigs/mimik.js) bewegt Augen, Lider, Brauen und Mund am gezeichneten Kopf, vorn und
im Profil. Ohne `gesicht` bleibt der Originalkopf unverändert.

```js
const spur = lautspur('Un ihr? Kommt rein!', 0.5, 2); // Laute mit Anfang und Ende in Sekunden
setzePoseFrontal(svg, {
  gesicht: gesichtBei('gitarrist', sekunde, { spur }),
  kopf: kopfBeimSprechen('gitarrist', sekunde, spur),
});
```

- Übertriebene Stimmungen mit Armen für alle Figuren und Ansichten: `spiele(figur, { t, ansicht, stimmung, rede })` aus
  [`rigs/stimmung.js`](rigs/stimmung.js). `glotz` in `gesicht` macht Glubschaugen.
  Vergrößerte Augen und das dümmliche Standardgesicht kommen von selbst dazu (`standardgesicht()`, `hektischerBlick()` in `rigs/mimik.js`);
  wer seine eigenen Augen behält, steht dort in `EIGENE_AUGEN`.
- Einzelwerte in `gesicht`: `lid`, `unterlid`, `blick_x`, `blick_y`, `braue`, `zorn`, `auf`, `breit`, `rund`, `winkel` und weitere, siehe Dateikopf.
- Teamfiguren sprechen aus dem Gesicht `ernst` mit geschlossenem Mund; das Gesicht der Vorlage bleibt als `neutral` erhalten.
  Maße: `tools/figuren/rig/teamgesicht.py`.
- `KINETIK` legt je Person Lidschlag, Blickwechsel, Weite des Mundes und Kopfbewegung fest.

**Instrumente (Band):** [`rigs/instrument.js`](rigs/instrument.js) legt Gitarre (Gitarrist) und Bass (Bassistin) mit Gurt und beiden Armen,
[`rigs/raum.js`](rigs/raum.js) Mikrofon (Sängerin) und Schlagzeug (Schlagzeuger). `spielen()` gibt jeder Person ihre eigene Bewegung.

```js
setzePoseFrontal(svg, { spiel: { griff: 0.4, schlag: -1 } }); // Haltung
setzePoseFrontal(svg, spielen('gitarrist', sekunde)); // Spielen im Takt, vorn und hinten
setzePose(svg, spielen('gitarrist', sekunde, { von: 'rechts' })); // Seite, Schlaghand vorn; Bild dann spiegeln
```

- `griff` führt die Greifhand am Hals entlang, `schlag` die Schlaghand über die Saiten, `finger` hebt einzelne Finger.
- `links: false` oder `rechts: false` gibt einen Arm frei, er folgt dann wieder den Gelenken.
- Gehen und Spielen lassen sich verbinden: `{ ...gehen(t), spiel }`.

- Bass: `zupf: [0…1, 0…1]` bewegt Zeige- und Mittelfinger der Schlaghand.
- Mikrofon: `spiel: { links: false, abstand: 0…1 }`, die rechte Hand folgt dem Mund. Mund, freier Arm und Kopf kommen aus `singen()`.
- Schlagzeug: je Hand `{ von: 'snare', nach: 'tom', weg: 0…1, hoch }`, Ziele `snare`, `tom`, `stand`, `hihat`, `ride`, `crash`, `crash2`.
  Sitzhaltung, Füße und Becken kommen aus `trommeln()`. Bildausschnitt: vorn und hinten `-440 -30 880 1130`, Seite `-380 -30 880 1130`.
- Schläge, Laute und Gesten stehen als Listen in [`rigs/auftritt.js`](rigs/auftritt.js). Im Profil `von` immer angeben, vorn und hinten weglassen.

## Farben

Verbindlich sind die Werte in [`Farbpalette.tsv`](Farbpalette.tsv), abgebildet in
[`Farbpalette.png`](Farbpalette.png). Im SVG ist jede Farbe ein Pfad mit eigener `id` (`haut`, `haar`, `jeans`, …),
die schwarzen Linien liegen als eigener Pfad `linien` darüber. Umfärben geht so mit einer einzigen Änderung.

## Verwenden

```js
import { brandUrl } from '../../shared/brand.js';

img.src = brandUrl('figuren/saengerin/svg/mikro_singend_singen.svg');
```

- `animiert/` berücksichtigt `prefers-reduced-motion`.
- Spiegeln geht per CSS: `transform: scaleX(-1)`.
- Neue Kombination aus Teilen: Körper laden, den Kopf mit `transform="matrix(…)"` aus `posen.json` (`kopf`, zeilenweise
  a c e / b d f) darüberlegen. Drehpunkt für Bewegungen ist `nacken`.
- Mehrere Figuren inline auf einer Seite teilen sich `id`-Namen. Dann als `<img>` einbinden oder IDs mit Präfix versehen.

## Grenzen

- Der Kopf schaut in allen Vorderansichten im Dreiviertelblick, auch in den beweglichen Figuren.
- In den fertigen Motiven ist nur der Kopf beweglich, Arme und Beine bewegen sich in den Rigs.
- Stiefel und Falten sind je Pose etwas unterschiedlich fein gezeichnet.
