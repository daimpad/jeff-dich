"""Dorfhund, Dorfkatze und Dorfschrat als bewegliche Elemente. Die Zeichnung steht bei den Figuren (tools/figuren/rig/dorftiere.py), hier
bekommen ihre Teile Bewegungen. Nullpunkt = Standpunkt. Nachts liegen die Farben unter einem Nachtton, wie bei den anderen Tieren."""

import re
import sys
from pathlib import Path

import metal
from bewegung import teil

sys.path.append(str(Path(__file__).resolve().parents[1] / 'figuren/rig'))
import dorftiere  # noqa: E402

STAND = 1003
# Tier: Mitte und je Teil (Bewegung, Winkel, Dauer, Versatz)
MITTE = {'dorfhund': 310, 'dorfkatze': 215, 'dorfkatze-sitzt': 215, 'dorfschrat': 0}
BEWEGT = {
    'dorfhund': {'schwanz': ('pendeln', 9, 1, 0), 'kopf': ('wittern', 4, 12, 0), 'ohr_vorn': ('ohr', None, 4, 1.4), 'braue': ('schweben', None, 6, 0)},
    'dorfkatze': {'schwanz': ('pendeln', 5, 4, 0), 'kopf': ('wittern', -4, 12, 3), 'ohren': ('ohr_leise', None, 6, 2)},
    'dorfkatze-sitzt': {'schwanz': ('pendeln', 4, 4, 0), 'pfote': ('pendeln', 3, 2, 0), 'kopf': ('wittern', -4, 12, 3), 'ohren': ('ohr_leise', None, 6, 2)},
    'dorfschrat': {'arm_schwengel': ('pendeln', 2.5, 6, 0), 'zweige': ('pendeln', 4, 6, 1), 'brauen': ('schweben', None, 6, 0), 'hut': ('schaukeln', 1, 6, 0), 'pilz': ('schaukeln', 5, 3, 0.5), 'tropfen': ('tropfen', None, 3, 0)},
}
ZU = ('auge_zu', 'augen_zu')


def _nacht(text):
    def dunkel(t):
        return '#' + ''.join(f'{round(int(t[1][i:i + 2], 16) * 0.62 + z * 0.14):02X}' for i, z in ((0, 0x1B), (2, 0x4A), (4, 0x55)))

    return re.sub(r'#([0-9A-Fa-f]{6})\b', dunkel, text)


def _beweglich(name, text):
    """Gruppen mit data-teil und data-zustand in bewegliche Teile übersetzen, von innen nach außen."""
    o, stapel = [''], []
    for stueck in re.split(r'(<g [^>]*>|<g>|</g>)', text):
        if stueck.startswith('<g'):
            stapel.append(dict(re.findall(r'([\w-]+)="([^"]*)"', stueck)) | {'_': stueck})
            o.append('')
        elif stueck == '</g>':
            a, inhalt = stapel.pop(), o.pop()
            t, z = a.get('data-teil'), a.get('data-zustand')
            if z in ZU:
                inhalt = teil('lid', inhalt, 2.2, name='lid', ruhe=' opacity="0"')
            elif z:
                inhalt = '' if 'display' in a else inhalt
            elif t in BEWEGT[name]:
                art, grad, dauer, versatz = BEWEGT[name][t]
                werte = {'h': 3} if art == 'schweben' else {}
                um = None if art in ('schweben', 'tropfen') else (float(a['data-px']), float(a['data-py']))
                inhalt = teil(art, inhalt, versatz, um=um, d=dauer, grad=grad, name=t, **werte)
            elif not t:
                inhalt = a['_'] + inhalt + '</g>'
            o[-1] += inhalt
        else:
            o[-1] += stueck
    return o[0]


def element(name):
    def zeichne(p):
        inhalt = re.sub(r'^<svg[^>]*>|</svg>$', '', dorftiere.TIERE[name]())
        bild = _beweglich(name, inhalt)
        kopf = f'<g transform="translate({-MITTE[name]} {-STAND})" stroke-linejoin="round" stroke-linecap="round">'
        return kopf + (_nacht(bild) if p is metal.MNACHT else bild) + '</g>'

    return zeichne
