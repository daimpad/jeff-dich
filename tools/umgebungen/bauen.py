"""Baut Szenen und Einzelobjekte: python3 tools/umgebungen/bauen.py [zielordner]"""

import re
import sys
from pathlib import Path

import objekte as o
import raeume as r
import szenen as s
from bewegung import stil
from kompakt import kompakt
from landschaften import LANDSCHAFTEN
from moebel import MOEBEL
from objekte_festival import OBJEKTE_FESTIVAL
from stimmung import faerben
from tiere import kuh, traktor
from zeichnen import gruppe, setze, svg, zurueck

ZIEL = Path(sys.argv[1]) if len(sys.argv) > 1 else s.MARKE / 'umgebungen'
VARIANTEN = {'tag': o.TAG, 'nacht': o.NACHT}


def schreibe(name, inhalt, **kw):
    ziel = ZIEL / f'{name}.svg'
    ziel.parent.mkdir(parents=True, exist_ok=True)
    praefix = re.sub(r'\W+', '-', name)
    text = svg(inhalt, **kw)
    text = re.sub(r'(id="|url\(#)clip-', rf'\1{praefix}-clip-', text)
    text = re.sub(r'(id="|href="#)baum-', rf'\1{praefix}-baum-', text)
    # Band und Landschaften (metal.py) bringen fertig abgestimmte Farben mit
    if not name.endswith('band') and not name.startswith('landschaften/'):
        text = faerben(text, 'nacht' if 'nacht' in name else 'tag')
    ziel.write_text(kompakt(text))


schreibe('ebenen/band', s.band_ebene(), titel='Band auf der Bühne')
for v, p in VARIANTEN.items():
    zurueck()
    schreibe(f'vulkaneifel_{v}', s.vulkaneifel(p), titel=f'Vulkaneifel, {v}')
    zurueck()
    schreibe(f'buehne_{v}', s.buehne(p), titel=f'Festivalbühne, {v}')
    # Getrennte Ebenen für Web und Film; die bewegten enthalten ihre Animation
    for szene, fn in (('vulkaneifel', s.vulkaneifel), ('buehne', s.buehne)):
        zurueck()
        for ebene, inhalt in fn(p, ebenen=True).items():
            schreibe(f'ebenen/{szene}_{v}/{ebene}', inhalt, titel=f'{szene} {v}: {ebene}')
    # Bühne ohne Umgebung in zwei Teilen: Die Band steht dazwischen
    for teil, fn in (('hinten', s.buehne_hinten), ('vorn', s.buehne_vorn)):
        zurueck()
        schreibe(f'buehne-teile/{teil}_{v}', gruppe(teil, fn(p)), box=(0, -260, 1920, 1340), titel=f'Bühne {teil}, {v}')
    for name, (fn, titel) in LANDSCHAFTEN.items():
        zurueck()
        schreibe(f'landschaften/{name}_{v}', fn(p), titel=f'{titel}, {v}')
    for name, (fn, box) in {**o.OBJEKTE, **OBJEKTE_FESTIVAL, **MOEBEL}.items():
        zurueck()
        schreibe(f'objekte/{name}_{v}', setze(fn, 0, 0, 1, p=p, name=name), box=box, titel=name)
    # Mit Bewegung, auch als <img> verwendbar
    for name, inhalt, box in (('kuh', lambda: kuh(p), (-175, -240, 345, 250)), ('traktor', lambda: traktor(p, fahrt=True), (-172, -256, 372, 266))):
        zurueck()
        schreibe(f'objekte/bewegt/{name}_{v}', stil() + inhalt(), box=box, titel=name)
    for name, (fn, titel) in r.RAEUME.items():
        zurueck()
        hinten, vorn = fn(p)
        schreibe(f'raeume/{name}_{v}', gruppe('hinten', hinten) + gruppe('vorn', vorn), titel=f'{titel}, {v}')
        # Dieselbe Szene in zwei Teilen: Die Figuren stehen dazwischen
        schreibe(f'raeume/teile/{name}_hinten_{v}', hinten, titel=f'{titel}, Hintergrund, {v}')
        schreibe(f'raeume/teile/{name}_vorn_{v}', vorn, titel=f'{titel}, Vordergrund, {v}')
