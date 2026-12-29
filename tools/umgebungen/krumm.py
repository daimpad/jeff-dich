"""Bauten aus dem Lot bringen: Ein weiches Verzerrungsfeld biegt alle Linien eines Baus gemeinsam.

Gerade Kanten werden zu leicht gebogenen, Anschlüsse bleiben geschlossen, weil jeder Punkt durch dasselbe Feld läuft.
Untergruppen mit eigenem `transform` (Wappen, Mäher) wandern mit, behalten aber ihre Form.
Pfade mit `data-fein` (Schrift) kommen zehnfach vergrößert in eine verkleinerte Gruppe und behalten so glatte Kanten.
"""

import math
import re

from metal import U, n

_TAG = re.compile(r'<(/?)(\w+)([^>]*?)(/?)>')
_ZAHL = re.compile(r'[MLHVCQZmlhvcqz]|-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?')


def feld(breite, hoehe, staerke=1.0, neigung=None):
    """Verzerrung für einen Bau mit Standpunkt (0, 0): lehnt sich leicht, wird nach oben etwas breiter, First und Traufe hängen durch."""
    a = 0.02 * staerke * min(breite, hoehe * 1.6)
    f = [U(0, 6.28) for _ in range(4)]
    lehn = U(-0.035, 0.035) * staerke if neigung is None else neigung
    weit = U(0.02, 0.06) * staerke

    def g(x, y):
        t = -y / hoehe
        auf = min(1, max(0, t * 3))
        dx = -y * lehn + x * weit * t + a * auf * (math.sin(t * 3.4 + f[0]) - math.sin(f[0]) + 0.4 * math.sin(x / breite * 7 + f[1]))
        dy = a * (0.25 + 0.75 * auf) * (math.sin(x / breite * 5.2 + f[2]) + 0.35 * math.sin(x / breite * 11 + t * 2 + f[3]))
        return x + dx, y + dy
    return g


def _pfad(d, g, schritt):
    t = _ZAHL.findall(d)
    o, i, b = [], 0, 'M'
    x = y = sx = sy = 0.0

    def punkt(a, c):
        u, v = g(a, c)
        return f'{n(u)} {n(v)}'

    def gerade(a, c):
        m = max(1, min(40, round(math.dist((x, y), (a, c)) / schritt)))
        return ''.join(f'L{punkt(x + (a - x) * k / m, y + (c - y) * k / m)}' for k in range(1, m + 1))
    while i < len(t):
        if t[i].isalpha():
            b = t[i]
            i += 1
        if b in 'Zz':
            if math.dist((x, y), (sx, sy)) > schritt * 1.5:
                o.append(gerade(sx, sy))
            o.append('Z')
            x, y = sx, sy
            continue
        k = dict(M=2, L=2, H=1, V=1, Q=4, C=6)[b.upper()]
        w = [float(z) for z in t[i:i + k]]
        i += k
        if b.islower():
            w = [z + (y if b == 'v' or (b != 'h' and j % 2) else x) for j, z in enumerate(w)]
        if b in 'Hh':
            w = [w[0], y]
        elif b in 'Vv':
            w = [x, w[0]]
        if b in 'Mm':
            o.append('M' + punkt(*w))
            sx, sy = w
            b = 'L' if b == 'M' else 'l'
        elif b in 'LlHhVv':
            o.append(gerade(*w))
        else:
            o.append(b.upper() + ' '.join(punkt(*w[j:j + 2]) for j in range(0, k, 2)))
        x, y = w[-2:]
    return ''.join(o)


def krumm(text, g, schritt=14):
    """Alle Pfade, Kreise und Untergruppen in `text` durch das Feld g schicken."""
    tief = []  # je offene Gruppe: True, wenn sie oder eine äußere ein eigenes transform hat

    def tag(m):
        zu, name, att, leer = m.groups()
        if zu:
            if name in ('g', 'clipPath'):
                tief.pop()
            return m[0]
        fest = bool(tief) and tief[-1]
        if name in ('g', 'clipPath') and not leer:
            tief.append(fest or 'transform="' in att)
        if fest:
            return m[0]
        if name == 'g':
            return re.sub(r'(transform="translate\()(\S+) ([^)]+)\)', lambda q: '{}{} {})'.format(q[1], *map(n, g(float(q[2]), float(q[3])))), m[0])
        if name == 'path' and 'data-fein' in att:
            fein = _pfad(re.search(r' d="([^"]*)"', att)[1], lambda x, y: [10 * z for z in g(x, y)], schritt)
            rest = re.sub(r' data-fein="1"| d="[^"]*"', '', att)
            return f'<g transform="scale(.1)"><path{rest} d="{fein}"/></g>'
        if name == 'path':
            return re.sub(r' d="([^"]*)"', lambda q: f' d="{_pfad(q[1], g, schritt)}"', m[0])
        if name in ('circle', 'ellipse'):
            c = re.search(r' cx="([^"]*)" cy="([^"]*)"', m[0])
            u, v = g(float(c[1]), float(c[2]))
            return m[0].replace(c[0], f' cx="{n(u)}" cy="{n(v)}"')
        return m[0]
    return _TAG.sub(tag, text)


def schief(breite, hoehe, staerke=1.0, neigung=None, schritt=None):
    """Dekorator für Bauten: zeichnen, dann durch ein eigenes Feld biegen."""
    def aussen(fn):
        def innen(p, *a, **k):
            return krumm(fn(p, *a, **k), feld(breite, hoehe, staerke, neigung), schritt or max(9, breite / 16))
        innen.__name__, innen.__doc__ = fn.__name__, fn.__doc__
        return innen
    return aussen
