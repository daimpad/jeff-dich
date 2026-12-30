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
        return f'<{marke}{s}>{innen}</{marke}>' if marke == 'g' else f'<{marke}{s}/>'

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
}
GEGENSTAENDE = {name: _eintrag(name) for name in VORLAGEN}


