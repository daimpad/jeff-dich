"""Gemeinsame Farbstimmung: dämpft alle festen Farben, damit jedes Motiv zu den Paletten TAG und NACHT passt."""

import colorsys
import re

import rock
import einrichtung
import festplatz
import speisen
import tiere
from objekte import NACHT, TAG
from zeichnen import mische

# Glut und Marke bleiben, sie sind der Akzent
FEST = {'#131211': '#0D0E0E', '#E33E12': '#D8431A', '#F7871D': '#F28A1D', '#FFB92E': '#EDAA2C', '#FFD774': '#F6CF73', '#E42441': '#E42441',
        '#F2607A': '#A8455A', '#FBF6E9': '#E4DCC4', '#2C5FA8': '#2F5F98', '#A45BFF': '#8450BE', '#FFFFFF': '#FFFFFF', '#FFF': '#FFF'}
# Fertig abgestimmte Farben: am Tag unverändert, nachts nur dunkler
HANDFARBEN = {w for w in vars(tiere).values() if isinstance(w, str) and w.startswith('#')} | rock.FARBEN
FEIN = speisen.FARBEN | einrichtung.FARBEN | festplatz.FARBEN
LEUCHTET = speisen.LEUCHTET | einrichtung.LEUCHTET | festplatz.LEUCHTET


def _werte(p):
    return {f for w in p.values() for f in (w if isinstance(w, list) else [w]) if f}


PALETTE = {'tag': _werte(TAG), 'nacht': _werte(NACHT)}


def farbe(f, zeit):
    f = f.upper()
    if f in PALETTE[zeit] or f in FEST:
        return FEST.get(f, f)
    if len(f) != 7:
        return f
    if f in FEIN and f not in HANDFARBEN:
        # Mondlicht: alle Töne gleich gedämpft und etwas kühler, damit Creme und Weiß nachts nicht senfgelb werden
        k = (1, 1, 1) if zeit == 'tag' or f in LEUCHTET else (0.69, 0.73, 0.76)
        return '#' + ''.join(f'{round(int(f[i:i + 2], 16) * v):02X}' for i, v in zip((1, 3, 5), k))
    h, l, s = colorsys.rgb_to_hls(*(int(f[i:i + 2], 16) / 255 for i in (1, 3, 5)))
    if f in HANDFARBEN:
        l *= 1 if zeit == 'tag' else 0.74
    else:
        s *= 0.62 if zeit == 'tag' else 0.58
        l = l * 0.74 if zeit == 'tag' else l * 0.52
    r, g, b = colorsys.hls_to_rgb(h, l, s)
    # leichter Grünstich wie bei verblichenem Druck
    m = 0 if f in HANDFARBEN else 0.12
    r, g, b = (a * (1 - m) + c * m for a, c in zip((r, g, b), (0.42 * l * 2, 0.5 * l * 2, 0.4 * l * 2)))
    return '#' + ''.join(f'{round(max(0, min(1, v)) * 255):02X}' for v in (r, g, b))


def fertig(text):
    """Bild aus der Palette von metal.py: Seine Farben sind schon abgestimmt, faerben() lässt sie stehen."""
    return _mischen(text, lambda f: f).replace('"#', '"fertig:#')


def _mischen(text, ton):
    """Mischtöne aus mischton() ausrechnen; ton stimmt die beiden Ausgangsfarben ab."""
    return re.sub(r'(?<=")misch:(#[0-9A-Fa-f]{6}):(#[0-9A-Fa-f]{6}):([0-9.]+)(?=")', lambda m: 'fertig:' + mische(ton(m[1]), ton(m[2]), float(m[3])), text)


def faerben(text, zeit):
    """Alle Farbangaben eines SVGs umrechnen."""
    return re.sub(r'(?<=")#(?:[0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})(?=")', lambda m: farbe(m.group(0), zeit), _mischen(text, lambda f: farbe(f, zeit))).replace('"fertig:#', '"#')
