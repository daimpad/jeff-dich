"""Bestand: alles, was in shared/brand liegt, mit Fassungen und offenen Punkten je Eintrag.

Schreibt shared/brand/bibliothek/bestand.json für die Bestandsseite (bibliothek/index.html). bauen.py ruft das am Ende auf, nach neuen
Figuren oder Motiven reicht `python3 tools/umgebungen/bestand.py`. `npm run build` schreibt ihn für die Webseite immer frisch nach
dist (scripts/bestand.mjs), so erscheint Neues auch, wenn der Lauf vergessen wurde. Was vorhanden ist, kommt aus den Dateien; von Hand
gepflegt sind nur Titel und OFFEN. Was noch nirgends eingetragen ist, steht unter „Neu, noch nicht eingeordnet“.
"""

import json
import re
import sys
from pathlib import Path

MARKE = Path(__file__).resolve().parents[2] / 'shared/brand'
ZIEL = MARKE / 'bibliothek/bestand.json'

BEREICHE = {'neu': 'Neu', 'figuren': 'Figuren', 'szenen': 'Szenen', 'gegenstaende': 'Gegenstände', 'marke': 'Marke'}

# Offene Punkte, die sich nicht an den Dateien ablesen lassen: Kennung -> Liste
OFFEN = {
    'muff': ['Bewegt sich bisher nur im Film'],
    'breider-muff': ['Bewegt sich bisher nur im Film'],
    'nachtwiese': ['Bewegt sich bisher nur im Film'],
}
ZURUECKGESTELLT = {'hublift', 'rampe', 'rollstuhlpodest'}  # REGELN.md, Abschnitt 6

BAND = {'saengerin': ('Sängerin', 'Mikrofon'), 'gitarrist': ('Gitarrist', 'Gitarre'), 'bassistin': ('Bassistin', 'Bass'), 'schlagzeuger': ('Schlagzeuger', 'Schlagzeug')}
ANSICHTEN = {'_front': 'vorn', '': 'Seite', '_ruecken': 'hinten'}
SZENEN = {
    'vulkaneifel': 'Vulkaneifel', 'maar': 'Maar', 'steinbruch': 'Steinbruch', 'streuobstwiese': 'Streuobstwiese', 'buchenwald': 'Buchenwald', 'steiningen': 'Steiningen', 'allscheid': 'Kapelle bei Allscheid', 'allscheidinnen': 'Kapelle bei Allscheid, innen',
    'buehne': 'Bühne', 'kino': 'Kino', 'dorfgemeinschaftshaus': 'Dorfgemeinschaftshaus', 'kneipe': 'Kneipe', 'grillhuette': 'Grillhütte', 'backhaus': 'Backhaus', 'bushaltestelle': 'Bushaltestelle',
}
WORTE = {'ruecken': 'von hinten', 'front': 'vorn', 'huefte': 'Hüfte', 'haende': 'Hände an der', 'faeuste': 'Fäuste', 'buehne': 'Bühne', 'mikro': 'Mikrofon', 'schlagzeug': 'Schlagzeug', 'gitarre': 'Gitarre', 'bass': 'Bass', 'faust': 'Faust', 'sticks': 'Sticks', 'jubel': 'Jubel', 'seite': 'Seite', 'sprung': 'Sprung', 'solo': 'Solo'}


def da(pfad):
    return (MARKE / pfad).exists()


def zeiten(muster):
    """Fassungen Tag und Nacht; was fehlt, steht als null im Bestand."""
    return {z: muster if da(muster.format(zeit=z)) else None for z in ('tag', 'nacht')}


def aufgeloest(fassungen):
    return {z: m and m.format(zeit=z) for z, m in fassungen.items()}


def lesbar(name):
    text = ' '.join(WORTE.get(w, w) for w in name.split('_'))
    return text[0].upper() + text[1:]


def eintrag(id, titel, gruppe, art, varianten, **mehr):
    offen = [*OFFEN.get(id, []), *mehr.pop('offen', [])]
    daten = {'id': id, 'titel': titel, 'gruppe': gruppe, 'art': art, **mehr, 'offen': offen, 'varianten': varianten}
    if id in ZURUECKGESTELLT:
        daten['zurueckgestellt'] = True
    return daten


def gegenstand(e):
    """Aus dem Katalog der Bibliothek. Alle sind aus einer Ansicht gezeichnet."""
    teile = list(dict.fromkeys(t['name'] for t in e['teile']))
    return eintrag(e['id'], e['titel'], e['thema'], 'gegenstand', [{'titel': 'Bild', 'fassungen': aufgeloest(zeiten(e['datei']))}], bewegt=bool(teile), teile=teile)


def szene(name, titel, ordner):
    lagen = f'umgebungen/ebenen/{name}_{{zeit}}'
    teile = {'landschaften/': None, 'raeume/': 'umgebungen/raeume/teile/{0}_{1}_{{zeit}}.svg', '': 'umgebungen/{0}-teile/{1}_{{zeit}}.svg'}[ordner]
    varianten = [{'titel': 'Ganzes Bild', 'fassungen': aufgeloest(zeiten(f'umgebungen/{ordner}{name}_{{zeit}}.svg'))}]
    for teil, text in (('hinten', 'Nur Hintergrund'), ('vorn', 'Nur Vordergrund')):
        muster = teile and teile.format(name, teil)
        if muster and da(muster.format(zeit='tag')):
            varianten.append({'titel': text, 'fassungen': aufgeloest(zeiten(muster))})
    bewegt = da(f'{lagen.format(zeit="tag")}/ebenen.json')
    gruppe = 'raeume' if ordner == 'raeume/' or name == 'buehne' else 'landschaften'
    seite = f'umgebung-{name}'
    webseite = seite if (MARKE.parents[1] / 'artifacts' / seite).exists() else None
    return eintrag(name, titel, gruppe, 'szene', varianten, bewegt=bewegt, ebenen=lagen if bewegt else None, artefakt=webseite)


def figur(id, titel, gruppe=None):
    """Bewegliche Figur: Ansichten, Gesicht und Instrument stehen in den Rig-Dateien."""
    varianten, gesicht, offen = [], False, []
    instrument = BAND.get(id, (None, None))[1]
    texte = {endung: (MARKE / f'figuren/rigs/{id}{endung}.svg').read_text() for endung in ANSICHTEN if da(f'figuren/rigs/{id}{endung}.svg')}
    for endung, ansicht in ANSICHTEN.items():
        if endung in texte:
            varianten.append({'titel': ansicht, 'rig': f'figuren/rigs/{id}{endung}.svg', 'ansicht': ansicht})
            gesicht = gesicht or 'data-gesicht' in texte[endung]
        else:
            offen.append(f'Ansicht {ansicht} fehlt')
    for endung, text in texte.items():
        if 'data-spiel' in text:
            varianten.append({'titel': f'{ANSICHTEN[endung]}, mit {instrument}', 'rig': f'figuren/rigs/{id}{endung}.svg', 'ansicht': ANSICHTEN[endung], 'spielt': True})
    if 'data-druck' in (vorn := texte.get('_front', '')):
        an = 'data-druck="" display="none"' in vorn
        varianten.append({'titel': f'vorn, Shirt {"mit" if an else "ohne"} Schrift', 'rig': f'figuren/rigs/{id}_front.svg', 'ansicht': 'vorn', 'druck': an})
    if not gesicht:
        offen.append('Augen und Mund bewegen sich noch nicht')
    if id in BAND and not any(v.get('spielt') for v in varianten):
        offen.append('Instrument fehlt')
    return eintrag(id, titel, gruppe or ('band' if id in BAND else 'team'), 'figur', varianten, bewegt=True, ansichten=len(texte), gesicht=gesicht, instrument=instrument if any(v.get('spielt') for v in varianten) else None, offen=offen)


def figuren():
    liste = [x for datei in sorted((MARKE / 'bibliothek/eintraege').glob('*.json')) for x in json.loads(datei.read_text())]
    titel = {x['id']: x['titel'] for x in liste}
    gruppe = {x['id']: x['gruppe'] for x in liste if 'gruppe' in x}
    ids = {re.sub(r'_(front|ruecken)$', '', p.stem) for p in (MARKE / 'figuren/rigs').glob('*.svg')}
    reihe = [*BAND, *[i for i in titel if i in ids and i not in BAND], *sorted(ids - set(titel) - set(BAND))]
    return [figur(i, titel.get(i, i.capitalize()), gruppe.get(i)) for i in reihe]


def muff(id='muff', name_='De biese Muff'):
    """Zuerst der gelangweilte Muff aus allen Blickwinkeln, dann die übrigen Ausdrücke und die Mundformen. Zeichnung: tools/figuren/muff.py und breider_muff.py."""
    lagen = {'vorn': 'vorn', 'halb_links': 'halb links', 'halb_rechts': 'halb rechts', 'seite_links': 'Seite links', 'seite_rechts': 'Seite rechts', 'hinten': 'von hinten', 'oben': 'von oben', 'unten': 'von unten'}
    bilder = []
    for p in (MARKE / 'figuren' / id).glob('*.svg'):
        name = p.stem
        if name.startswith('mund_'):
            rang, titel = (2, name), 'Mund geschlossen' if name == 'mund_zu' else f'Mund bei „{name[5:]}“'
        elif name.startswith('laut_'):
            rang, titel = (3, name), f'Laut „{name[5:].upper()}“'
        else:
            lage = next(l for l in lagen if name.endswith(l))
            wort = name[:-len(lage) - 1].replace('und_ich', '„Und ich?“').replace('stimmt_zu', 'stimmt zu').replace('gaehnt', 'gähnt')
            rang, titel = (wort not in ('gelangweilt', ''), wort, list(lagen).index(lage)), ', '.join(filter(None, (wort, lagen[lage])))
            rang = rang if rang[0] else (0, '', rang[2])
        bilder.append((rang, {'titel': titel, 'fassungen': {'tag': f'figuren/{id}/tag/{p.name}' if da(f'figuren/{id}/tag/{p.name}') else None, 'nacht': f'figuren/{id}/{p.name}'}}))
    return eintrag(id, name_, 'muff', 'bild', [v for _, v in sorted(bilder, key=lambda b: b[0])], bewegt=False)


AUTOPROLL_FARBEN = {
    'kompaktwagen': {'rot': 'Rot', 'gold': 'Gold', 'weiss': 'Weiß'}, 'limousine': {'weinrot': 'Weinrot', 'creme': 'Creme', 'dunkelblau': 'Dunkelblau'},
    'mofafahrer': {'rot': 'Rot', 'petrol': 'Petrol'}, 'rollerriese': {'lila': 'Shirt lila', 'petrol': 'Shirt petrol'}, 'rollerwinzling': {'rot': 'Jacke rot', 'petrol': 'Jacke petrol'},
}


def autoprolls():
    """Fahrzeuge mit ihren Leuten. Zeichnung: tools/figuren/rig/autoprolls.py, Bewegung und Varianten: figuren/autoprolls/steuerung.js."""
    liste = []
    for x in json.loads((MARKE / 'bibliothek/eintraege/autoprolls.json').read_text()):
        id = x['id']
        farben = AUTOPROLL_FARBEN.get(id, {})
        auto = id in ('kompaktwagen', 'limousine')
        alle = [('Seite', ''), ('vorn', '_front'), ('hinten', '_ruecken')]
        gesicht = alle[:2]
        reihe = [('', alle, {}), ('nach rechts', alle[:1], {'spiegeln': True}), ('Licht an', alle, {'lichter': True})]
        reihe += [('nur Fahrer', alle, {'besetzung': 'fahrer'})] if auto else []
        reihe += [('ohne Leute', alle, {'besetzung': 'leer'})]
        reihe += [(t, gesicht, {'stimmung': s}) for s, t in (('lacht', 'lacht'), ('staunt', 'staunt'), ('doest', 'döst'))]
        reihe += [(t, alle, {'farbe': f}) for f, t in farben.items()]
        varianten = [{'titel': ', '.join(filter(None, (a, t))), 'fahrzeug': f'figuren/autoprolls/{id}{e}.svg', 'wahl': w} for t, ansichten, w in reihe for a, e in ansichten]
        liste.append(eintrag(id, x['titel'], 'autoprolls', 'fahrzeug', varianten, bewegt=True, ansichten=3))
    return liste


def nachtwiese():
    """Nur in Ebenen vorhanden, siehe figuren/muff/README.md; lagen von hinten nach vorn."""
    aufbau = (('', ('himmel', 'wald', 'wiese')), (', mit großem Muff', ('himmel', 'muff-gross', 'wald', 'wiese')), (', im Scheinwerferlicht', ('himmel', 'wald', 'wiese', 'scheinwerfer')))
    varianten = [{'titel': titel + zusatz, 'lagen': {'tag': None, 'nacht': [f'umgebungen/nachtwiese/{x}_{f}.svg' for x in lagen]}} for f, titel in (('quer', 'Querformat'), ('hoch', 'Hochformat')) for zusatz, lagen in aufbau]
    return eintrag('nachtwiese', 'Nachtwiese des Muffs', 'landschaften', 'szene', varianten, bewegt=False)


def hell_dunkel(id, name):
    """Dunkle Kontur für helle Flächen und umgekehrt."""
    return {'dunkel': f'figuren/{id}/svg/{name}.svg', 'hell': f'figuren/{id}/hell/{name}.svg'}


def motive():
    liste = []
    for id, (titel, _) in BAND.items():
        namen = sorted(p.stem for p in (MARKE / f'figuren/{id}/svg').glob('*.svg'))
        varianten = [{'titel': lesbar(n), 'fassungen': hell_dunkel(id, n)} for n in namen]
        liste.append(eintrag(f'motive-{id}', f'{titel}, fertige Motive', 'motive', 'bild', varianten, bewegt=False))
    zusammen = [{'titel': t, 'fassungen': {'dunkel': f'figuren/band/band_{n}.svg', 'hell': f'figuren/band/band_{n}_hell.svg'}} for n, t in (('stehend', 'Stehend'), ('buehne', 'Auf der Bühne'), ('unterwegs', 'Unterwegs'))]
    liste.append(eintrag('motive-band', 'Band zusammen', 'motive', 'bild', zusammen, bewegt=False))
    return liste


def einzeln(datei):
    return {'einzeln': datei}


def bandinstrumente():
    namen = {'gitarre': 'Gitarre der Band', 'bass': 'Bass der Band', 'mikro': 'Mikrofon der Band', 'schlagzeug': 'Schlagzeug der Band', 'sticks': 'Sticks'}
    return [eintrag(f'band-{n}', t, 'instrumente', 'bild', [{'titel': 'Bild', 'fassungen': einzeln(f'figuren/instrumente/{n}.svg')}], bewegt=False, offen=['Nur eine Fassung, nicht nach Tag und Nacht getrennt']) for n, t in namen.items()]


def marke():
    logos = [eintrag(f'logo-{n}', t, 'logos', 'bild', [{'titel': t, 'fassungen': {'weiss': f'logos/{n}-weiss.svg', 'gruen': f'logos/{n}-gruen.svg'}}]) for n, t in (('wortmarke', 'Wortmarke'), ('monogramm', 'Monogramm'))]
    herzen = [{'titel': f'Herz {p.stem}', 'fassungen': einzeln(f'szenen/herzen/{p.name}')} for p in sorted((MARKE / 'szenen/herzen').glob('*.svg'))]
    vorlagen = [{'titel': t, 'fassungen': einzeln(f'band/{n}.svg')} for n, t in (('voice', 'Sängerin'), ('gitarre', 'Gitarrist'), ('bass', 'Bassistin'), ('drums', 'Schlagzeuger'))]
    return [
        *logos,
        eintrag('vulkan-marke', 'Unser Vulkan', 'vorlagen', 'bild', [{'titel': 'Vulkan', 'fassungen': einzeln('szenen/vulkan.svg')}, {'titel': 'Vulkanlandschaft', 'fassungen': einzeln('szenen/vulkan-landschaft.svg')}]),
        eintrag('herzen', 'Herzen aus dem Vulkan', 'vorlagen', 'bild', herzen),
        eintrag('band-original', 'Band, Originalzeichnungen', 'vorlagen', 'bild', vorlagen),
    ]


def szenen():
    """Benannte Szenen zuerst, danach neue Dateien aus den beiden Ordnern."""
    ort = {n: '' for n in ('vulkaneifel', 'buehne')}
    for ordner in ('landschaften/', 'raeume/'):
        ort |= {p.stem[:-4]: ordner for p in sorted((MARKE / 'umgebungen' / ordner).glob('*_tag.svg'))}
    reihe = [*[n for n in SZENEN if n in ort], *[n for n in ort if n not in SZENEN]]
    return [szene(n, SZENEN.get(n, lesbar(n.replace('-', '_'))), ort[n]) for n in reihe]


# Bausteine anderer Bilder, sie zählen nicht als eigene Einträge
BAUSTEINE = {'teile', 'ebenen', 'objekte', 'buehne-teile', 'nachtwiese', 'animiert'}


def dateien(e):
    for v in e['varianten']:
        yield from filter(None, [v.get('rig'), v.get('fahrzeug'), *v.get('fassungen', {}).values(), *[d for l in v.get('lagen', {}).values() for d in l or []]])


def uneingeordnet(liste):
    """Zeichnungen, die in keinem Eintrag vorkommen: je Ordner ein Eintrag, lose Dateien der Bibliothek einzeln."""
    bekannt = {d for e in liste for d in dateien(e)}
    kennungen = {e['id'] for e in liste}
    bilder = {}
    for p in sorted(MARKE.rglob('*.svg')):
        pfad = p.relative_to(MARKE)
        if str(pfad) in bekannt or BAUSTEINE & set(pfad.parts[:-1]):
            continue
        name, _, zeit = p.stem.rpartition('_')
        name, zeit = (name, zeit) if zeit in ('tag', 'nacht') else (p.stem, 'einzeln')
        if pfad.parent.name == 'bibliothek' and name in kennungen:
            continue  # ältere Fassung eines Eintrags
        kennung = name if pfad.parent.name == 'bibliothek' else '-'.join(pfad.parts[:-1])
        bilder.setdefault(kennung, {}).setdefault(name, {})[zeit] = str(pfad)
    neu = []
    for kennung, namen in bilder.items():
        varianten = [{'titel': lesbar(n), 'fassungen': f if 'einzeln' in f else {'tag': None, 'nacht': None, **f}} for n, f in namen.items()]
        titel = varianten[0]['titel'] if kennung in namen else lesbar(kennung.split('-')[-1])
        neu.append(eintrag(f'neu-{kennung}' if kennung in kennungen else kennung, titel, 'neu', 'bild', varianten, bewegt=False, offen=['Noch nicht eingeordnet']))
    return neu


def pruefe(liste):
    """Jede genannte Datei muss es geben und jede Kennung nur einmal."""
    kennungen = [e['id'] for e in liste]
    doppelt = {i for i in kennungen if kennungen.count(i) > 1}
    assert not doppelt, f'Kennung doppelt: {doppelt}'
    for e in liste:
        fehlt = [d for d in dateien(e) if not da(d)]
        assert not fehlt, f'{e["id"]}: {fehlt}'


def schreibe_bestand(ziel=ZIEL):
    steuerung = (MARKE / 'figuren/autoprolls/steuerung.js').read_text()
    fehlt = [f for farben in AUTOPROLL_FARBEN.values() for f in farben if f'{f}: {{' not in steuerung]
    assert not fehlt, f'Farbe fehlt in steuerung.js: {fehlt}'
    katalog = json.loads((MARKE / 'bibliothek/katalog.json').read_text())
    themen = {k: v for k, v in katalog['themen'].items() if k != 'figuren'}
    gruppen = {
        'neu': ('Neu, noch nicht eingeordnet', 'neu'),
        'band': ('Band, beweglich', 'figuren'), 'team': ('Team, beweglich', 'figuren'), 'dorf': ('Dorfbewohner, beweglich', 'figuren'), 'historisch': ('Historische Figuren, beweglich', 'figuren'), 'sickelzahn': ('Sickelzahn und seine Truppe, beweglich', 'figuren'), 'muff': ('Die Muffs', 'figuren'), 'autoprolls': ('Autoprolls, Mofa, Stehroller', 'figuren'), 'motive': ('Band, fertige Motive', 'figuren'),
        'landschaften': ('Landschaften', 'szenen'), 'raeume': ('Bühne und Räume', 'szenen'),
        **{k: (v, 'gegenstaende') for k, v in themen.items()},
        'logos': ('Logos', 'marke'), 'vorlagen': ('Vorlagen', 'marke'),
    }
    liste = [
        *figuren(), muff(), muff('breider-muff', 'De breide Muff'), *autoprolls(), *motive(),
        *szenen(), nachtwiese(),
        *[gegenstand(e) for e in katalog['elemente'] if e['thema'] != 'figuren'], *bandinstrumente(),
        *marke(),
    ]
    liste += uneingeordnet(liste)
    pruefe(liste)
    reihe = list(gruppen)
    liste.sort(key=lambda e: reihe.index(e['gruppe']))
    benutzt = {e['gruppe'] for e in liste}
    kopf = {'bereiche': {k: t for k, t in BEREICHE.items() if any(gruppen[g][1] == k for g in benutzt)}, 'gruppen': {k: {'titel': t, 'bereich': b} for k, (t, b) in gruppen.items() if k in benutzt}}
    zeilen = ',\n'.join('    ' + json.dumps(e, ensure_ascii=False) for e in liste)
    ziel.write_text(json.dumps(kopf, ensure_ascii=False, indent=2)[:-2] + f',\n  "eintraege": [\n{zeilen}\n  ]\n}}\n')
    return liste


if __name__ == '__main__':
    print(len(schreibe_bestand(Path(sys.argv[1]) if len(sys.argv) > 1 else ZIEL)), 'Einträge')
