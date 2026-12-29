"""Baut Szenen und Einzelobjekte: python3 tools/umgebungen/bauen.py [zielordner]"""

import re
import sys
from pathlib import Path

import objekte as o
import szenen as s
from objekte_festival import OBJEKTE_FESTIVAL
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
    ziel.write_text(text)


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
    for name, (fn, box) in {**o.OBJEKTE, **OBJEKTE_FESTIVAL}.items():
        zurueck()
        schreibe(f'objekte/{name}_{v}', setze(fn, 0, 0, 1, p=p, name=name), box=box, titel=name)
