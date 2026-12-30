"""Gegenstände, die als SVG gezeichnet sind: tools/umgebungen/vorlagen/<name>.svg, Farben für den Tag.

Diese Dateien sind die Quelle und werden von Hand gepflegt. Die Nachtfassung entsteht hier. Bewegliche Gruppen tragen
`data-bewegung` (Name aus bewegung.py), dazu nach Bedarf `data-um` (Drehpunkt), `data-grad`, `data-d`, `data-name`.
`<text>` wird mittig gesetzt und in Pfade der Alata umgewandelt.
"""

import re
import xml.etree.ElementTree as ET
from pathlib import Path

from bewegung import rege
from freihand import schrift

ORDNER = Path(__file__).parent / 'vorlagen'
_NS = '{http://www.w3.org/2000/svg}'


def nacht(f):
    """Mondlicht wie in stimmung.py: alle Töne gleich gedämpft und etwas kühler."""
    return '#' + ''.join(f'{round(int(f[i:i + 2], 16) * k):02X}' for i, k in zip((1, 3, 5), (0.69, 0.73, 0.76)))


def ausschnitt(name):
    """Ausschnitt x, y, Breite, Höhe einer Vorlage."""
    return tuple(int(w) for w in ET.parse(ORDNER / f'{name}.svg').getroot().get('viewBox').split())


def vorlage(name, zeit, farben=None, text=None, bewegt=rege):
    """Zeichnung einer Vorlage. farben = {Farbe der Vorlage: neue Farbe}, text = andere Beschriftung."""
    farben = {k.upper(): w for k, w in (farben or {}).items()}

    def ton(f):
        if not re.fullmatch('#[0-9A-Fa-f]{3,6}', f):
            return f
        f = '#' + ''.join(c * 2 for c in f[1:]) if len(f) == 4 else f
        if f.upper() in farben:
            return 'fertig:' + farben[f.upper()].upper()
        dunkel = zeit == 'nacht' and f.upper() != '#0B1113'
        return 'fertig:' + (nacht(f) if dunkel else f.upper())

    def knoten(e, fuell='#0B1113', groesse=14.0):
        marke, a = e.tag.replace(_NS, ''), dict(e.attrib)
        fuell, groesse = a.get('fill', fuell), float(a.get('font-size', groesse))
        if marke == 'text':
            return schrift(text or e.text, float(a.get('x', 0)), float(a.get('y', 0)), groesse, ton(fuell))
        innen = ''.join(knoten(k, fuell, groesse) for k in e)
        if 'data-bewegung' in a:
            um = a.get('data-um')
            return bewegt(a['data-bewegung'], innen, um=um and tuple(map(float, um.split())), name=a.get('data-name'),
                          **{k: float(a[f'data-{k}']) for k in ('grad', 'd') if f'data-{k}' in a})
        s = ''.join(f' {k}="{ton(w) if k in ("fill", "stroke") else w}"' for k, w in a.items() if k != 'font-size')
        return f'<{marke}{s}>{innen}</{marke}>' if marke in ('g', 'defs', 'clipPath') else f'<{marke}{s}/>'

    return ''.join(map(knoten, ET.parse(ORDNER / f'{name}.svg').getroot()))


# Leuchtet nachts
LICHT = {name: {'#E9B628': '#E9B628', '#D8CFA8': '#FFF0B0', '#9A9272': '#E0B64E', '#E6DBA6': '#FFF0B0'} for name in ('linienbus', 'linienbus-vorn')}


def _eintrag(name):
    return (lambda p: vorlage(name, 'nacht', LICHT.get(name)) if p['stern'] else vorlage(name, 'tag'), ausschnitt(name))


# Name: (Titel, Thema)
VORLAGEN = {
    'becken-staender': ('Becken am Ständer', 'instrumente'),
    'standtrommel': ('Standtrommel', 'instrumente'),
    'bassdrum-seite': ('Bassdrum von der Seite', 'instrumente'),
    'linienbus': ('Linienbus von der Seite', 'technik'),
    'linienbus-vorn': ('Linienbus von vorn', 'technik'),
    'koffer': ('Reisekoffer mit Aufklebern', 'einrichtung'),
    'klemmbrett': ('Klemmbrett mit Liste', 'einrichtung'),
    'ente': ('Quietscheente mit Sonnenbrille', 'einrichtung'),
    # Fundstücke: von oben gesehen, Nullpunkt in der Mitte. Im Film legt film/src/fundstuecke.jsx sie auf den Boden.
    'fischgraete': ('Fischgräte', 'fundstuecke'),
    'klopapier': ('Klopapierrolle, angerissen', 'fundstuecke'),
    'tampon': ('Tampon, unbenutzt', 'fundstuecke'),
    'code-zettel': ('Ein Stück Code auf Endlospapier', 'fundstuecke'),
    'kassette': ('Kassette mit Bandsalat', 'fundstuecke'),
    'badelatschen': ('Einzelner Badelatschen', 'fundstuecke'),
    'gummihuhn': ('Gummihuhn', 'fundstuecke'),
    # Erfundene Bands der Superfans, gebaut mit tools/figuren/rig/fans.py: Aufnäher, auch als Plakat oder Aufkleber zu verwenden
    'band-kuchen': ('Aufnäher „Asche zu Kuchen“', 'bands'),
    'band-mutti': ('Aufnäher „Betrayed by Mutti“', 'bands'),
    'band-gurke': ('Aufnäher „Grimmgurke“', 'bands'),
    'band-dackel': ('Aufnäher „My Dying Dackel“', 'bands'),
    'band-toast': ('Aufnäher „When Tears Burn Toast“', 'bands'),
    'band-dachs': ('Aufnäher „Bury Your Dachs“', 'bands'),
    'band-schmerz': ('Aufnäher „This Is Schmerz“', 'bands'),
    'band-hobbyraum': ('Aufnäher „Anarchie im Hobbyraum“', 'bands'),
    'band-pfand': ('Aufnäher „Pfandflasche“', 'bands'),
    'band-bier': ('Aufnäher „Lauwarmes Bier“', 'bands'),
    'band-akkorde': ('Aufnäher „Zweieinhalb Akkorde“', 'bands'),
    'band-dosen': ('Aufnäher „Die Kaputten Dosen“', 'bands'),
    'band-rotz': ('Aufnäher „Rotz am Stiel“', 'bands'),
    'band-gully': ('Aufnäher „Gullykinder“', 'bands'),
    'band-punx': ('Aufnäher „Küchenpunx“', 'bands'),
    'aschekuchen': ('Verbrannter Napfkuchen mit Asche', 'bands'),
    'kuehlbox': ('Kühlbox mit Aufklebern', 'festival'),
    'torte': ('Hochzeitstorte mit zwei Bräuten', 'essen'),
    'butterbrot': ('Belegtes Brot, angebissen', 'essen'),
    'tomatenpflanze': ('Tomatenpflanze im Topf', 'pflanzen'),
    # Aus „Bandcasting“ (film/src/bandcasting)
    'fernseher': ('Röhrenfernseher auf dem Wagen', 'technik'),
    'roboter': ('Schwebender Roboter', 'technik'),
    'wal': ('Wal mit Krebsen und Fischen', 'tiere'),
    'krebs': ('Krebs', 'tiere'),
    'glaskugel': ('Große Glaskugel, oben offen', 'einrichtung'),
    'laptop': ('Laptop mit vielen E-Mails', 'technik'),
    'schaufel': ('Schaufel', 'technik'),
    'klobuerste': ('Klobürste', 'einrichtung'),
    'schmuddelpaket': ('Schmuddeliges Paket', 'einrichtung'),
    # Aus „Der Reifen“ (film/src/der-reifen)
    'plakatschild': ('Plakat am Holzpfosten', 'festival'),
    'klappstuhl': ('Klappstuhl mit durchgesessenem Tuch', 'einrichtung'),
    'einrad': ('Einrad mit Anhänger', 'technik'),
    'lupe': ('Lupe', 'einrichtung'),
    'waescheleine': ('Wäscheleine mit Wäsche', 'einrichtung'),
    'ufo': ('Ufo der Campingfamilie', 'technik'),
    'unterhemd': ('Unterhemd', 'einrichtung'),
    'zollstock': ('Zollstock', 'technik'),
    'paket': ('Aufgerissenes Paket', 'einrichtung'),
    'buehnenwagen': ('Zugeklappte Bühne auf dem Anhänger', 'buehne'),
    'trecker-oben': ('Trecker von oben', 'technik'),
    # Aus „Gerd“ (film/src/gerd)
    'gerd': ('Gerd, das Mammut aus Kuh und Schlauch', 'tiere'),
    'schlauchhaufen': ('Zusammengerollter Schlauch mit Düse', 'technik'),
    'sprudel': ('Sprudelflasche', 'essen'),
    'bauplan': ('Bauplan auf Packpapier', 'einrichtung'),
    'fischstaebchen': ('Fischstäbchen auf der Gabel', 'essen'),
    # Aus „Die große Integration“ (film/src/grosse-integration)
    'nudelsalat': ('Schüssel Nudelsalat', 'essen'),
    'topf': ('Topf mit Deckel', 'essen'),
    'brotkorb': ('Brotkorb', 'essen'),
    'teller': ('Teller', 'essen'),
    'loeffel': ('Löffel', 'essen'),
    'heizkoerper': ('Alter Heizkörper', 'einrichtung'),
    'bleistift': ('Bleistift', 'einrichtung'),
    'feuerwehrhelm': ('Feuerwehrhelm', 'technik'),
    'bank': ('Lange Holzbank', 'einrichtung'),
    # Aus „Klo vier ist Lissabon“ (film/src/klo-vier)
    'klohaeuschen': ('Klohäuschen', 'festival'),
    'klohaeuschen-offen': ('Klohäuschen, Tür offen', 'festival'),
    'kopfhoerer': ('Kopfhörer mit Sprechbügel', 'technik'),
    'puddingtoertchen': ('Puddingtörtchen', 'essen'),
    'haufen': ('Häufchen', 'festival'),
    'krone': ('Verbeulte Krone', 'einrichtung'),
    'gummistiefel': ('Einzelner Gummistiefel', 'einrichtung'),
    'gebiss': ('Gebiss im Wasserglas', 'einrichtung'),
    'socke': ('Fliegende Socke', 'einrichtung'),
    'klorolle': ('Klorolle, das Papier läuft davon', 'einrichtung'),
    'strichliste': ('Strichliste des Muffs', 'einrichtung'),
    'poempel': ('Pömpel', 'einrichtung'),
    # Aus „Lost in Translation“ (film/src/lost-in-translation)
    'ochse': ('Kleiner Ochse', 'tiere'),
    'honigkuchenpferd': ('Honigkuchenpferd', 'tiere'),
    'vogel': ('Kleiner brauner Vogel', 'tiere'),
    'goldfische': ('Vier Goldfische im Glas', 'tiere'),
    'postauto': ('Postauto', 'technik'),
    'karton': ('Karton', 'einrichtung'),
    'doener': ('Döner im Papier', 'essen'),
    'schuh': ('Schuh von der Seite', 'einrichtung'),
    'postmuetze': ('Dienstmütze der Post', 'einrichtung'),
    'ticket': ('Eintrittskarte', 'festival'),
    'telefonhoerer': ('Alter Telefonhörer', 'technik'),
    'gitarre': ('Gitarre am Haken', 'instrumente'),
    # Aus „Luftnummer“ (film/src/luftnummer)
    'tankwagen': ('Tankwagen', 'technik'),
    'sofa': ('Durchgesessenes Sofa', 'einrichtung'),
    'bierkasten': ('Bierkasten', 'essen'),
    'flasche': ('Leere Bierflasche', 'essen'),
    'tafel': ('Tafel auf Rollen', 'einrichtung'),
    'akkuschrauber': ('Akkuschrauber', 'technik'),
    'fussmaschine': ('Fußmaschine der Bassdrum', 'instrumente'),
    'strickzeug': ('Strickzeug', 'einrichtung'),
    'bandbus': ('Schwarzer Bandbus', 'technik'),
    'laster': ('Sattelzug', 'technik'),
    'rekorder': ('Kassettenrekorder', 'technik'),
    'saenfte': ('Schwarze Sänfte', 'festival'),
    'megabuehne': ('Megabühne aus „Luftnummer“', 'buehne'),
    # Aus „Musikwettbewerb“ (film/src/musikwettbewerb)
    'besen': ('Besen', 'einrichtung'),
    'feuerzeug': ('Feuerzeug mit Flamme', 'festival'),
    'hut': ('Hut', 'einrichtung'),
    'lampenschirm': ('Lampenschirm', 'einrichtung'),
    'pappherz': ('Pappherz am Stiel', 'festival'),
    'pokal': ('Pokal mit Gesicht', 'instrumente'),
    'scheinwerferwesen': ('Scheinwerfer als Wesen', 'buehne'),
    'suppenkelle': ('Suppenkelle', 'essen'),
    'pflanze': ('Große Topfpflanze', 'pflanzen'),
    'sojaschwein': ('Halbes Sojaschwein, der zweite Preis', 'essen'),
    'maiskolben': ('Gegrillter Maiskolben', 'essen'),
    # Aus „Eine Steckdose“ (film/src/steckdose)
    'duschhaube': ('Duschhaube', 'einrichtung'),
    'glocke': ('Kirchenglocke am Joch', 'einrichtung'),
    'leuchtturm': ('Schiefer kleiner Leuchtturm', 'bauten'),
    'abfluss': ('Abfluss mit Strudel und Stöpsel', 'einrichtung'),
    'schminkspiegel': ('Schminkspiegel mit Lampen', 'einrichtung'),
    'hupe': ('Hupe mit Gummiball', 'technik'),
    'steckdosenleiste': ('Überfüllte Steckdosenleiste', 'technik'),
    'tisch': ('Fester Holztisch', 'einrichtung'),
    'maibaum': ('Maibaum, liegend', 'festival'),
    'muelltonne': ('Mülltonne', 'technik'),
    # Aus „Weltstadt“ (film/src/weltstadt)
    'bussitze': ('Doppelsitz aus dem Bus', 'technik'),
    'fahrerplatz': ('Fahrerplatz im Bus', 'technik'),
    'netzplan': ('Netzplan aus „Weltstadt“', 'zeichen'),
    'hausschnecke': ('Schnecke mit einem Haus als Haus', 'tiere'),
    'riesentaube': ('Riesentaube mit Sonnenbrille', 'tiere'),
    'luftcroissant': ('Croissant als Luftschiff', 'technik'),
    'schnappblume': ('Blume, die nach Gebäck schnappt', 'pflanzen'),
}
GEGENSTAENDE = {name: _eintrag(name) for name in VORLAGEN}


