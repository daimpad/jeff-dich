"""Bibliothek: ein Katalog aller wiederkehrenden Elemente, mit beweglichen Teilen.

Neues Element eintragen (Anleitung: shared/brand/bibliothek/README.md):
  1. Funktion fn(p) zeichnen, Nullpunkt = Standpunkt, bewegliche Teile mit teil() aus bewegung.py.
  2. In ELEMENTE hier oder im Objekt-Verzeichnis des eigenen Moduls (OBJEKTE, MOEBEL …) eintragen; Titel und Thema stehen in OBJEKT_TITEL.
Figuren und anderes, das nicht aus diesen Werkzeugen kommt, steht als JSON in shared/brand/bibliothek/eintraege/.
"""

import json
import re

import baustelle as bau
import elemente as e
import gewaechse as gw
import metal as m
import steiningen as st
import wildtiere as wild
from bewegung import AUSSEN, BEWEGUNGEN, benutzt, css, teil
from dorftiere_element import element as dorftier
from fein import einzeln
from felsbild import felsbild
from gartenstuhl import gartenstuhl
from regenwurm import lavatropfen, regenwurm
from landschaften import knorrbaum
from maeher_ansichten import maeher_hinten, maeher_vorn
from tiere import kuh
from traktor import traktor
from vorlagen import VORLAGEN

THEMEN = {
    'tiere': 'Tiere und Wesen', 'pflanzen': 'Pflanzen und Pilze', 'instrumente': 'Musik', 'buehne': 'Bühne und Licht', 'zeichen': 'Zeichen',
    'vulkane': 'Vulkane und Steine', 'bauten': 'Bauten', 'technik': 'Fahrzeuge und Geräte', 'einrichtung': 'Einrichtung', 'essen': 'Essen und Trinken',
    'festival': 'Festivalplatz', 'teilhabe': 'Teilhabe', 'fundstuecke': 'Fundstücke', 'bands': 'Bands der Superfans', 'figuren': 'Figuren', 'weitere': 'Weitere',
}


def haengend(fn, lang=60):
    """Instrument am Seil; Nullpunkt = Aufhängung."""
    return lambda p: teil('pendeln', m.bei(0, lang, e.stiel(p, lang) + fn(p)), um=(0, 0), grad=3, name='seil')


def _pilz(farbe, hell, seed, h):
    return lambda p: e.leuchtpilz(p, farbe, hell, seed, h)


def _maarwesen(p):
    """Ungeheuer mit etwas Wasser, damit es nicht abgeschnitten endet."""
    s = [(m.U(-120, 600), 11 + m.U(-5, 9), m.U(30, 90)) for _ in range(46)]
    wasser = [teil('treiben', m.P(''.join(m.keil((x - l, y), (x + l, y + m.U(-2, 2)), m.U(2, 4.6)) for x, y, l in s[i::2]), f), i * 3, x=14, name='wellen') for i, f in enumerate((m.K, p['seel']))]
    return e.ungeheuer(p) + ''.join(wasser)


def _mit(fn):
    return lambda p: fn(m.MNACHT if p['stern'] else m.MTAG)


# Name: (Titel, Thema, Zeichnung, Ausschnitt x/y/b/h). Startwert für Zufall in der Zeichnung ist der Name.
ELEMENTE = {
    'ungeheuer': ('Ungeheuer aus dem Maar', 'tiere', _maarwesen, (-230, -422, 930, 452)),
    'uhu': ('Uhu', 'tiere', wild.uhu, (-60, -130, 120, 150)),
    'steinkauz': ('Steinkauz', 'tiere', wild.steinkauz, (-30, -50, 60, 58)),
    'milan': ('Rotmilan', 'tiere', wild.milan, (-116, -76, 316, 158)),
    'bock': ('Eifelbock mit Irokese', 'tiere', lambda p: wild.bock(p, 4), (-110, -190, 270, 200)),
    'hirsch': ('Rothirsch', 'tiere', wild.hirsch, (-104, -206, 180, 216)),
    'biene': ('Biene', 'tiere', lambda p: wild.biene(p, 0, 0, 1.4), (-88, -62, 162, 102)),
    'dorfhund': ('Dorfhund mit Halstuch', 'tiere', dorftier('dorfhund'), (-290, -603, 570, 620)),
    'dorfkatze': ('Dorfkatze', 'tiere', dorftier('dorfkatze'), (-175, -353, 370, 370)),
    'dorfkatze-sitzt': ('Dorfkatze, sitzend auf einer Kante', 'tiere', dorftier('dorfkatze-sitzt'), (-225, -313, 370, 470)),
    'dorfschrat': ('Dorfschrat, alte Dorfpumpe', 'tiere', dorftier('dorfschrat'), (-250, -740, 480, 760)),
    'leuchtpilz-rot': ('Leuchtpilz, rot', 'pflanzen', _pilz('#7A2A2E', '#E07A54', 2, 220), (-182, -368, 364, 382)),
    'leuchtpilz-violett': ('Leuchtpilz, violett', 'pflanzen', _pilz('#4A3470', '#A98AD8', 5, 190), (-157, -319, 314, 332)),
    'leuchtpilz-petrol': ('Leuchtpilz, petrol', 'pflanzen', _pilz('#2E6B66', '#7FD0BE', 7, 140), (-116, -236, 232, 248)),
    'farn': ('Farn', 'pflanzen', lambda p: e.farnbusch(p, 1, 150), (-198, -136, 356, 143)),
    'wacholder': ('Wacholder', 'pflanzen', lambda p: gw.wacholder(p, 120), (-40, -140, 80, 150)),
    'schilf': ('Schilf mit Rohrkolben', 'pflanzen', lambda p: gw.schilf(p, -80, 80, 0, 240, 26), (-102, -246, 204, 252)),
    'knorrbaum': ('Instrumentenbaum', 'pflanzen', lambda p: knorrbaum(p, 0, 0, 480, 14, ((e.v_haengend, -238, 246, 0.62), (e.trommel, -150, 214, 0.7), (e.becken, -150, 302, 0.72), (e.mikro, 146, 304, 0.6), (e.trompete, 146, 212, 0.72), (e.bass, 236, 238, 0.62))), (-470, -655, 866, 690)),
    'gitarre-v': ('V-Gitarre am Seil', 'instrumente', haengend(e.v_haengend), (-102, -6, 200, 388)),
    'bass-stern': ('Sternbass am Seil', 'instrumente', haengend(e.bass), (-90, -10, 180, 330)),
    'trommel': ('Trommel mit Logo', 'instrumente', haengend(e.trommel), (-75, -10, 150, 195)),
    'trompete': ('Trompete am Seil', 'instrumente', haengend(e.trompete), (-70, -10, 140, 260)),
    'mikro': ('Mikrofon am Seil', 'instrumente', haengend(e.mikro), (-50, -10, 100, 225)),
    'becken': ('Becken am Seil', 'instrumente', haengend(e.becken), (-85, -10, 170, 125)),
    'boxenturm': ('Verstärker mit Box', 'buehne', lambda p: m.bei(-85, 0, m.boxenturm(p)), (-95, -240, 200, 252)),
    'bienenkasten': ('Bienenkasten als Verstärker', 'buehne', e.bienenkasten, (-85, -178, 170, 186)),
    'spiegelkugel': ('Spiegelkugel', 'buehne', lambda p: teil('pendeln', e.spiegelkugel(p), um=(0, 0), d=6, grad=1.6, name='kette'), (-68, -8, 136, 205)),
    'laterne': ('Laterne', 'buehne', lambda p: m.laterne(p), (-138, -112, 276, 270)),
    'fackel': ('Fackel', 'buehne', lambda p: e.fackel(p, 0, 0), (-78, -170, 156, 178)),
    'grubenkran': ('Grubenkran mit Spiegelkugel', 'technik', e.grubenkran, (-150, -345, 480, 355)),
    'leiter': ('Holzleiter', 'technik', e.leiter, (-45, -310, 90, 320)),
    'erntekiste': ('Kiste mit Instrumenten', 'instrumente', e.kiste, (-140, -250, 260, 262)),
    'fahne': ('Regenbogenflagge am Mast', 'zeichen', lambda p: e.fahne(p, 0, 0, 250, 130), (-14, -262, 162, 272)),
    'glutherz': ('Glutherz im Fels', 'vulkane', e.glutherz, (-220, -218, 454, 436)),
    'treckerreifen': ('Treckerreifen', 'technik', bau.treckerreifen, (-84, -160, 168, 170)),
    'bassdrum': ('Bassdrum mit Logo', 'instrumente', bau.bassdrum, (-110, -180, 220, 190)),
    'fels': ('Fels', 'vulkane', lambda p: gw.fels(p), (-105, -118, 210, 126)),
    'felsbild': ('Felsen mit uralter Malerei', 'vulkane', lambda p: einzeln(felsbild, 1), (-410, -500, 820, 540)),
    'gartenstuhl': ('Gartenstuhl', 'einrichtung', lambda p: einzeln(gartenstuhl, 1), (-165, -420, 330, 445)),
    'gartenstuhl-loch': ('Gartenstuhl mit Lavaloch', 'einrichtung', lambda p: einzeln(gartenstuhl, 1, loch=True), (-165, -420, 330, 450)),
    'regenwurm': ('Regenwurm', 'vulkane', lambda p: einzeln(regenwurm, 1), (-230, -190, 400, 210)),
    'lavatropfen': ('Lavatropfen', 'vulkane', lambda p: einzeln(lavatropfen, 1), (-55, -200, 110, 265)),
    'kapelle': ('Kapelle am Maar', 'bauten', m.kapelle, (-55, -315, 235, 330)),
    'kirche': ('Kirche St. Mauritius, Steiningen', 'bauten', st.mauritius, (-122, -372, 330, 382)),
    'kapelle-allscheid': ('Kapelle bei Allscheid', 'bauten', st.allscheid, (-84, -252, 256, 262)),
    'fachwerkhaus': ('Fachwerkhaus an der Kirche', 'bauten', st.fachwerkhaus, (-194, -190, 430, 202)),
    'scheune': ('Scheune mit Hufeisen', 'bauten', st.scheune, (-146, -174, 314, 184)),
    'buergerhaus': ('Bürgerhaus Steiningen', 'bauten', st.buergerhaus, (-242, -186, 494, 202)),
    'maeherladen': ('Rasenmäher-Fachhandel', 'bauten', st.maeherladen, (-222, -182, 414, 208)),
    'friedhof': ('Friedhof mit Linden', 'bauten', st.friedhof, (-216, -230, 432, 240)),
    'haltestelle': ('Bushaltestelle im Dorf', 'bauten', st.haltestelle, (-112, -142, 232, 152)),
    'dorf-steiningen': ('Steiningen aus der Ferne', 'bauten', st.dorf, (-530, -340, 1070, 360)),
    'ortsschild': ('Ortsschild Steiningen', 'zeichen', st.ortsschild, (-98, -206, 198, 218)),
    'wappen': ('Wappen von Steiningen', 'zeichen', lambda p: st.wappen(p, 244), (-132, -150, 264, 300)),
    'hufeisen': ('Hufeisen', 'zeichen', st.hufeisen, (-36, -62, 72, 70)),
    'holzpolter': ('Brennholz am Dorfrand', 'bauten', lambda p: st.holzpolter(p, 300, 74, 3), (-12, -92, 326, 102)),
    'linde': ('Linde', 'pflanzen', lambda p: gw.linde(p, 300, 6), (-140, -306, 280, 316)),
    'traktor': ('Traktor', 'technik', traktor, (-172, -256, 372, 266)),
    'aufsitzmaeher': ('Aufsitzmäher', 'technik', st.aufsitzmaeher, (-72, -106, 146, 114)),
    'aufsitzmaeher-vorn': ('Aufsitzmäher von vorn', 'technik', maeher_vorn, (-52, -112, 104, 120)),
    'aufsitzmaeher-hinten': ('Aufsitzmäher von hinten', 'technik', maeher_hinten, (-52, -112, 104, 120)),
    'handmaeher': ('Schiebemäher', 'technik', st.handmaeher, (-76, -78, 116, 84)),
    'maehroboter': ('Mähroboter mit Heckflügel', 'technik', st.maehroboter, (-96, -116, 170, 122)),
    'plueschwuerfel': ('Plüschwürfel an der Kordel', 'einrichtung', st.plueschwuerfel_paar, (-66, -6, 142, 128)),
    'huhn-hockt': ('Huhn mit Helm, hockend', 'tiere', st.huhn_hockt, (-68, -106, 114, 118)),
    'huhn-hockt-flug': ('Huhn mit Helm, hält das Gleichgewicht', 'tiere', lambda p: st.huhn_hockt(p, True), (-68, -106, 114, 118)),
    # Neben Figuren: Strich näher an ihrer Kontur, kein Gras an den Hufen
    'kuh-fein': ('Kuh mit Kopfhörern, feiner Strich', 'tiere', lambda p: kuh(p, strich=0.38, gras=False), (-175, -240, 345, 250)),
    'pferd': ('Pferd mit Irokese', 'tiere', wild.pferd, (-164, -264, 316, 276)),
}

# Gegenstände aus objekte.py, objekte_festival.py, moebel.py und tiere.py: Thema -> Titel. Ohne Eintrag landen sie unter „Weitere“.
OBJEKT_TITEL = {
    'tiere': {'kuh': 'Kuh mit Kopfhörern'},
    'pflanzen': {'fichte': 'Fichte', 'laubbaum': 'Laubbaum', 'ginster': 'Ginster', 'distel': 'Disteln in der Tonne'},
    'instrumente': {'mikrofon': 'Mikrofon am Stativ', 'plektrum': 'Plektrum mit Logo'},
    'buehne': {'scheinwerfer': 'Scheinwerfer', 'linearray': 'Lautsprecherbanane', 'bassbox': 'Bassbox', 'monitorbox': 'Monitorbox', 'spiegelplektrum': 'Spiegelplektrum'},
    'zeichen': {'regenbogenflagge': 'Regenbogenflagge', 'anarchie': 'Anarchiezeichen'},
    'vulkane': {'vulkan': 'Vulkan, groß', 'vulkan_mittel': 'Vulkan, mittel', 'vulkan_klein': 'Vulkan, klein', 'schlackenkegel': 'Schlackenkegel', 'zwillingsvulkan': 'Zwillingsvulkan', 'caldera': 'Caldera', 'basaltkuppe': 'Basaltkuppe',
                'ausbruch': 'Ausbruch', 'vulkan_ausbruch': 'Vulkan mit Ausbruch', 'basaltsaeulen': 'Basaltsäulen', 'felsbrocken': 'Felsbrocken', 'lavabrocken': 'Lavabrocken'},
    'bauten': {'haus': 'Haus', 'aussichtsturm': 'Aussichtsturm'},
    'technik': {'bus': 'Tourbus', 'foodtruck': 'Foodtruck'},
    'einrichtung': {'kinosessel': 'Kinosessel', 'lavalampe': 'Lavalampe', 'stuhl': 'Stuhl', 'stuhlstapel': 'Stuhlstapel', 'pinnwand': 'Pinnwand', 'badewanne': 'Badewanne', 'barhocker': 'Barhocker', 'geweih': 'Geweih', 'kerze': 'Kerze', 'geweihleuchter': 'Geweihleuchter',
                    'feuer': 'Feuer', 'vulkanofen': 'Vulkanofen', 'stammtisch': 'Stammtisch', 'baumbank': 'Baumbank', 'holzstapel': 'Holzstapel', 'haltestellenschild': 'Haltestellenschild'},
    'essen': {'popcornwagen': 'Popcornwagen', 'kuchentafel': 'Kuchentafel', 'vulkankuchen': 'Vulkankuchen', 'kuchen': 'Kuchen', 'kaffeekanne': 'Kaffeekanne', 'tasse': 'Tasse', 'bierkrug': 'Bierkrug', 'zapfanlage': 'Zapfanlage', 'brezel': 'Brezel', 'wurst': 'Wurst', 'brot': 'Brot', 'banane': 'Banane'},
    'festival': {'zelt': 'Zelt', 'kuppelzelt': 'Kuppelzelt', 'biergarnitur': 'Biergarnitur', 'wimpelkette': 'Wimpelkette', 'wegweiser': 'Wegweiser', 'absperrung': 'Absperrung', 'strohballen': 'Strohballen',
                 'zaunlatte': 'Zaunlatte', 'zaunlatte2': 'Zaunlatte, zweite Form', 'zaunlatte3': 'Zaunlatte, dritte Form', 'zaunlatte4': 'Zaunlatte, vierte Form', 'brett': 'Brett', 'brett_lang': 'Langes Brett', 'balken': 'Kantholz', 'bohle': 'Bohle'},
    'teilhabe': {'hublift': 'Hublift', 'rampe': 'Rampe', 'rollstuhlpodest': 'Rollstuhlpodest', 'rollstuhl': 'Rollstuhl', 'ruhezelt': 'Ruhezelt'},
}
_TITEL = {name: (titel, thema) for thema, liste in OBJEKT_TITEL.items() for name, titel in liste.items()} | VORLAGEN


def zeichne(name, p):
    """Element aus ELEMENTE zeichnen; der Zufall hängt nur am Namen, damit jeder Bau dasselbe Bild ergibt."""
    m.wuerfeln(name)
    return _mit(ELEMENTE[name][2])(p)


def teile(text):
    """Bewegliche Teile eines Bildes: [{name, bewegung}], jedes Paar einmal."""
    paare = []
    for klasse, name in re.findall(r'<g class="(\w+)"(?: data-teil="([^"]+)")?', text):
        if klasse in BEWEGUNGEN and (name or klasse, klasse) not in paare:
            paare.append((name or klasse, klasse))
    return [{'name': a, 'bewegung': b} for a, b in paare]


def eintrag(name, titel, thema, box, text, datei):
    """Zeile im Katalog; datei mit Platzhalter {zeit}, relativ zu shared/brand."""
    return {'id': name, 'titel': titel, 'thema': thema, 'box': list(box), 'datei': datei, 'teile': teile(text) if benutzt(text) else []}


def objekt_eintrag(name, box, text, datei):
    titel, thema = _TITEL.get(name, (name.replace('_', ' ').capitalize(), 'weitere'))
    return eintrag(name, titel, thema, box, text, datei)


def schreibe_katalog(ziel, eintraege):
    """katalog.json und bewegungen.js; eintraege aus eintraege/*.json kommen dazu. Gleiche id: ELEMENTE gewinnt vor Gegenständen."""
    fertig = {}
    for x in eintraege:
        fertig.setdefault(x['id'], x)
    for datei in sorted((ziel / 'eintraege').glob('*.json')):
        for x in json.loads(datei.read_text()):
            fertig[x['id']] = {'box': None, 'teile': [], **x}
    reihe = list(THEMEN)
    liste = sorted(fertig.values(), key=lambda x: (reihe.index(x['thema']), not x['teile'], x['titel']))
    zeilen = ',\n'.join('    ' + json.dumps(x, ensure_ascii=False) for x in liste)
    (ziel / 'katalog.json').write_text(f'{{\n  "themen": {json.dumps(THEMEN, ensure_ascii=False)},\n  "elemente": [\n{zeilen}\n  ]\n}}\n')
    b = {k: {'titel': BEWEGUNGEN[k][3], 'aussen': k in AUSSEN, 'css': css([k])} for k in BEWEGUNGEN}
    (ziel / 'bewegungen.js').write_text('// Erzeugt von tools/umgebungen/bauen.py aus bewegung.py, nicht von Hand ändern.\nexport const BEWEGUNGEN = ' + json.dumps(b, ensure_ascii=False, indent=2) + ';\n')
