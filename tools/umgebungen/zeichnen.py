"""Zeichenhilfen: geschlossene Formen mit gleichmäßiger Kontur, wie bei den Band-Figuren."""

import math
import random

LINIE = '#131211'
GRUND = 3.4
_lw = [GRUND]
_skala = [1.0]
_nr = [0]


def lw(f=1.0):
    return round(_lw[-1] * f, 2)


def n(v):
    s = f'{v:.1f}'
    return s[:-2] if s.endswith('.0') else s


def pt(p):
    return f'{n(p[0])} {n(p[1])}'


def neue_id(praefix):
    _nr[0] += 1
    return f'{praefix}-{_nr[0]}'


def zurueck(start=0):
    """IDs je Datei neu zählen, damit das Ergebnis reproduzierbar bleibt."""
    _nr[0] = start


def pfad(d, fuell='none', k=1.0, linie=LINIE, extra=''):
    """Pfad; k = Konturstärke relativ zur Grundlinie, 0 = ohne Kontur."""
    s = f' stroke="{linie}" stroke-width="{lw(k)}"' if k else ''
    return f'<path fill="{fuell}"{s}{extra} d="{d}"/>'


def poly(pts, fuell='none', k=1.0, zu=True, **kw):
    return pfad('M' + 'L'.join(pt(p) for p in pts) + ('Z' if zu else ''), fuell, k, **kw)


def rund(pts, zu=False, spannung=6.0):
    """Weiche Kurve durch alle Punkte (Catmull-Rom als Bézier)."""
    m = len(pts)
    d = 'M' + pt(pts[0])
    for i in range(m if zu else m - 1):
        def g(j):
            return pts[j % m] if zu else pts[max(0, min(m - 1, j))]
        a, b, c, e = g(i - 1), g(i), g(i + 1), g(i + 2)
        d += (
            f'C{n(b[0] + (c[0] - a[0]) / spannung)} {n(b[1] + (c[1] - a[1]) / spannung)}'
            f' {n(c[0] - (e[0] - b[0]) / spannung)} {n(c[1] - (e[1] - b[1]) / spannung)} {pt(c)}'
        )
    return d + ('Z' if zu else '')


def flaeche(oben, unten_y, fuell, k=1.0):
    """Gelände: weiche Oberkante, gerade nach unten geschlossen."""
    d = rund(oben) + f'L{n(oben[-1][0])} {n(unten_y)}L{n(oben[0][0])} {n(unten_y)}Z'
    return pfad(d, fuell, k)


def wolke_d(pts, r=0.56):
    """Geschlossene Form aus Bögen, die nach außen wölben (Punkte im Uhrzeigersinn)."""
    d = 'M' + pt(pts[0])
    for i in range(len(pts)):
        a, b = pts[i], pts[(i + 1) % len(pts)]
        q = math.dist(a, b) * r
        d += f'A{n(q)} {n(q)} 0 0 1 {pt(b)}'
    return d + 'Z'


def ballen(cx, cy, rx, ry, anz, zufall, streu=0.12):
    """Punkte auf einer Ellipse, leicht verstreut, im Uhrzeigersinn."""
    out = []
    for i in range(anz):
        w = 2 * math.pi * (i + zufall.uniform(-streu, streu)) / anz
        f = 1 + zufall.uniform(-streu, streu) * 0.7
        out.append((cx + math.cos(w) * rx * f, cy + math.sin(w) * ry * f))
    return out


def strom(pts, breiten):
    """Verjüngter, geschlossener Lauf entlang einer Mittellinie (Lava, Bach)."""
    li, re = [], []
    for i, p in enumerate(pts):
        a, b = pts[max(0, i - 1)], pts[min(len(pts) - 1, i + 1)]
        w = math.atan2(b[1] - a[1], b[0] - a[0]) + math.pi / 2
        h = breiten[i] / 2
        li.append((p[0] + math.cos(w) * h, p[1] + math.sin(w) * h))
        re.append((p[0] - math.cos(w) * h, p[1] - math.sin(w) * h))
    d2 = rund(re[::-1])
    return rund(li) + 'L' + d2[1:] + 'Z'


def fluss(pts, breiten, fuell, k=1.0, ab=0):
    """Wie strom(), aber am Anfang ohne Querlinie und erst ab Punkt `ab` gezeichnet.

    Die Punkte davor bestimmen nur die Richtung, so schließt der Lauf ohne Knick an einen anderen an.
    """
    li, re = strom(pts, breiten)[:-1].split('L')
    s = li.split('C')
    if ab:
        s = ['M' + ' '.join(s[ab].split()[-2:])] + s[ab + 1:]
    r = re.split('C')
    r = r[:len(r) - ab]
    li, re = 'C'.join(s), 'C'.join(r)
    return pfad(li + 'L' + re + 'Z', fuell, 0) + pfad(li + 'L' + re, 'none', k)


def kreis(x, y, r, fuell='none', k=1.0, ry=None, linie=LINIE):
    s = f' stroke="{linie}" stroke-width="{lw(k)}"' if k else ''
    return f'<ellipse cx="{n(x)}" cy="{n(y)}" rx="{n(r)}" ry="{n(ry or r)}" fill="{fuell}"{s}/>'


def rechteck(x, y, b, h, fuell='none', k=1.0, r=0):
    s = f' stroke="{LINIE}" stroke-width="{lw(k)}"' if k else ''
    rr = f' rx="{n(r)}"' if r else ''
    return f'<rect x="{n(x)}" y="{n(y)}" width="{n(b)}" height="{n(h)}"{rr} fill="{fuell}"{s}/>'


def maske(form_d, inhalt):
    """Inhalt auf eine Form begrenzen (Schatten, Muster)."""
    i = neue_id('clip')
    return f'<clipPath id="{i}"><path d="{form_d}"/></clipPath><g clip-path="url(#{i})">{inhalt}</g>'


def herz_d(x, y, g, w=0.0):
    """Herz, Mitte bei x/y, Breite etwa g, um w Grad gedreht."""
    pts = [
        (0, 0.52), (-0.2, 0.3), (-0.5, 0.08), (-0.5, -0.18), (-0.5, -0.4), (-0.36, -0.5), (-0.24, -0.5),
        (-0.12, -0.5), (-0.03, -0.42), (0, -0.3), (0.03, -0.42), (0.12, -0.5), (0.24, -0.5),
        (0.36, -0.5), (0.5, -0.4), (0.5, -0.18), (0.5, 0.08), (0.2, 0.3), (0, 0.52),
    ]
    c, s = math.cos(math.radians(w)), math.sin(math.radians(w))
    q = [(x + g * (a * c - b * s), y + g * (a * s + b * c)) for a, b in pts]
    return 'M' + pt(q[0]) + ''.join('C' + ' '.join(pt(p) for p in q[i:i + 3]) for i in range(1, 19, 3)) + 'Z'


def setze(fn, x, y, s=1.0, k=1.0, spiegeln=False, name=None, **kw):
    """Objekt (Nullpunkt = Standpunkt) platzieren; die Kontur bleibt trotz Skalierung gleich stark."""
    _skala.append(_skala[-1] * s)
    _lw.append(GRUND * k / _skala[-1])
    inhalt = fn(**kw)
    _lw.pop()
    _skala.pop()
    sx = f'{-s if spiegeln else s:g} {s:g}'
    i = f' id="{name}"' if name else ''
    return f'<g{i} transform="translate({n(x)} {n(y)}) scale({sx})">{inhalt}</g>'


def gruppe(name, *teile):
    return f'<g id="{name}">' + ''.join(teile) + '</g>'


def svg(inhalt, box=(0, 0, 1920, 1080), titel=''):
    b = ' '.join(n(v) for v in box)
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{b}" stroke-linejoin="round" stroke-linecap="round">'
        f'<title>{titel}</title>{inhalt}</svg>\n'
    )


def wuerfel(seed):
    return random.Random(seed)
