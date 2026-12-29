"""Baut Szenen, Einzelobjekte und Bibliothek: python3 tools/umgebungen/bauen.py [zielordner]"""

import json
import re
import sys
from multiprocessing import Pool
from pathlib import Path

import bestand
import bibliothek
import objekte as o
import raeume as r
import szenen as s
from bewegung import benutzt, lebendig, mit_stil, stil
from deckend import deckend, gemeinsam
from ebenen import schichten
from holz import HOLZTEILE
from kompakt import kompakt
from landschaften import LANDSCHAFTEN
from moebel import MOEBEL
from objekte_festival import OBJEKTE_FESTIVAL
from stimmung import faerben, fertig as vollendet
from tiere import kuh, traktor
from zeichnen import gruppe, setze, svg, zurueck

ZIEL = Path(sys.argv[1]) if len(sys.argv) > 1 else s.MARKE / 'umgebungen'
BIBLIOTHEK = ZIEL.parent / 'bibliothek'
VARIANTEN = {'tag': o.TAG, 'nacht': o.NACHT}


def schreibe(name, inhalt, ordner=ZIEL, fertig=False, **kw):
    """SVG schreiben; fertig = Farben sind schon auf die Tageszeit abgestimmt."""
    ziel = ordner / f'{name}.svg'
    ziel.parent.mkdir(parents=True, exist_ok=True)
    praefix = re.sub(r'\W+', '-', name)
    if not fertig:
        inhalt = faerben(inhalt, 'nacht' if 'nacht' in name else 'tag')
    text = svg(deckend(inhalt), **kw)
    text = re.sub(r'(id="|url\(#)clip-', rf'\1{praefix}-clip-', text)
    text = re.sub(r'(id="|href="#)baum-', rf'\1{praefix}-baum-', text)
    text = kompakt(text)
    ziel.write_text(mit_stil(text))
    return text


def ebenenliste(name, liste):
    """ebenen.json: Ebenen einer Szene von hinten nach vorn, für Web und Film."""
    (ZIEL / f'ebenen/{name}/ebenen.json').write_text(json.dumps(liste, indent=2) + '\n')


def szenen(v):
    p = VARIANTEN[v]
    zurueck()
    schreibe(f'vulkaneifel_{v}', s.vulkaneifel(p), titel=f'Vulkaneifel, {v}')
    zurueck()
    schreibe(f'buehne_{v}', s.buehne(p), titel=f'Festivalbühne, {v}')
    # Getrennte Ebenen für Web und Film; die bewegten enthalten ihre Animation
    for szene, fn in (('vulkaneifel', s.vulkaneifel), ('buehne', s.buehne)):
        zurueck()
        liste = []
        lagen = fn(p, ebenen=True)
        for ebene, inhalt in zip(lagen, gemeinsam(lagen.values(), v)):
            text = schreibe(f'ebenen/{szene}_{v}/{ebene}', inhalt, fertig=True, titel=f'{szene} {v}: {ebene}')
            liste.append({'datei': f'{ebene}.svg', 'bewegt': stil() in text})
            if ebene == '3-licht':
                liste.append({'datei': '../band.svg', 'bewegt': True, 'band': True})
        ebenenliste(f'{szene}_{v}', liste)
    # Bühne ohne Umgebung in zwei Teilen: Die Band steht dazwischen
    zurueck()
    for teil, inhalt in zip(('hinten', 'vorn'), gemeinsam([s.buehne_hinten(p), s.buehne_vorn(p)], v)):
        schreibe(f'buehne-teile/{teil}_{v}', gruppe(teil, inhalt), fertig=True, box=(0, -260, 1920, 1340), titel=f'Bühne {teil}, {v}')


def landschaften(v):
    for name, (fn, titel) in LANDSCHAFTEN.items():
        zurueck()
        bild = deckend(fn(VARIANTEN[v]))
        schreibe(f'landschaften/{name}_{v}', bild, fertig=True, titel=f'{titel}, {v}')
        ebenen(name, v, titel, {'': bild}, fertig=True)


def raum(fn, name, v):
    """Hintergrund und Vordergrund eines Raums, Farben abgestimmt und deckend."""
    teile = fn(VARIANTEN[v])
    return gemeinsam(map(vollendet, teile) if name in r.FERTIG else teile, v)


def raeume(v):
    for name, (fn, titel) in r.RAEUME.items():
        zurueck()
        hinten, vorn = raum(fn, name, v)
        schreibe(f'raeume/{name}_{v}', gruppe('hinten', hinten) + gruppe('vorn', vorn), fertig=True, titel=f'{titel}, {v}')
        # Dieselbe Szene in zwei Teilen: Die Figuren stehen dazwischen
        schreibe(f'raeume/teile/{name}_hinten_{v}', hinten, fertig=True, titel=f'{titel}, Hintergrund, {v}')
        schreibe(f'raeume/teile/{name}_vorn_{v}', vorn, fertig=True, titel=f'{titel}, Vordergrund, {v}')
        zurueck()
        with lebendig(ohne=r.RUHIG):
            hinten, vorn = raum(fn, name, v)
        ebenen(name, v, titel, {'': hinten, 'vorn-': vorn}, fertig=True)


def ebenen(name, v, titel, bilder, fertig=False):
    """Szene in Ebenen schreiben, abwechselnd ruhend und bewegt. Bei Räumen stehen die Figuren vor den Ebenen mit `vorn`."""
    ordner = ZIEL / f'ebenen/{name}_{v}'
    for alt in ordner.glob('*.svg'):
        alt.unlink()
    liste = []
    for teil, bild in bilder.items():
        for i, (bewegt, inhalt) in enumerate(schichten(bild), 1):
            ebene = f'{teil}{i}-{"bewegt" if bewegt else "ruhend"}'
            schreibe(f'ebenen/{name}_{v}/{ebene}', stil() * bewegt + inhalt, fertig=True, titel=f'{titel}, {v}: Ebene {teil}{i}')
            liste.append({'datei': f'{ebene}.svg', 'bewegt': bewegt} | ({'vorn': True} if teil else {}))
    ebenenliste(f'{name}_{v}', liste)


def objekte(v):
    """Gegenstände als Standbild; wer bewegliche Teile hat, kommt zusätzlich mit Bewegung in die Bibliothek."""
    p, katalog = VARIANTEN[v], []
    bewegt = {'kuh': (lambda p: kuh(p), (-175, -240, 345, 250)), 'traktor': (lambda p: traktor(p, fahrt=True), (-172, -256, 372, 266))}
    for name, (fn, box, *box_bewegt) in {**o.OBJEKTE, **OBJEKTE_FESTIVAL, **MOEBEL, **HOLZTEILE}.items():
        zurueck()
        text = schreibe(f'objekte/{name}_{v}', setze(fn, 0, 0, 1, p=p, name=name), box=box, titel=name)
        datei = f'umgebungen/objekte/{name}_{{zeit}}.svg'
        fn, weiter = bewegt.get(name, (fn, *(box_bewegt or [box])))
        zurueck()
        with lebendig():
            bild = setze(fn, 0, 0, 1, p=p)
        if benutzt(bild) and name not in bibliothek.ELEMENTE:
            box = weiter
            text = schreibe(f'{name}_{v}', stil() + bild, BIBLIOTHEK, box=box, titel=name)
            datei = f'bibliothek/{name}_{{zeit}}.svg'
        katalog.append(bibliothek.objekt_eintrag(name, box, text, datei))
    return katalog


def elemente(v):
    katalog = []
    for name, (titel, thema, _, box) in bibliothek.ELEMENTE.items():
        zurueck()
        text = schreibe(f'{name}_{v}', stil() + bibliothek.zeichne(name, VARIANTEN[v]), BIBLIOTHEK, fertig=True, box=box, titel=titel)
        katalog.append(bibliothek.eintrag(name, titel, thema, box, text, f'bibliothek/{name}_{{zeit}}.svg'))
    return katalog


def _baue(auftrag):
    fn, v = auftrag
    return fn(v)


if __name__ == '__main__':
    schreibe('ebenen/band', s.band_ebene(), fertig=True, titel='Band auf der Bühne')
    # Reihenfolge zählt für den Katalog: Elemente gehen gleichnamigen Gegenständen vor
    auftraege = [(fn, v) for fn in (elemente, objekte, landschaften, raeume, szenen) for v in VARIANTEN]
    with Pool() as pool:
        ergebnisse = pool.map(_baue, auftraege, chunksize=1)
    bibliothek.schreibe_katalog(BIBLIOTHEK, ergebnisse[0] + ergebnisse[2])
    bestand.schreibe_bestand()
