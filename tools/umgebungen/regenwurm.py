"""Regenwurm und Lavatropfen, klein und fein. Nullpunkt des Wurms = Boden unter seiner Mitte, rund 420 breit; Nullpunkt des Tropfens = Mitte."""

import math

from fein import ellipse, fl, glatt, maske, sichtbar, stoff, strang, weich, zug
from zeichnen import rund

HAUT, HAUT2, HAUT_L, GLANZ = '#B0626F', '#7E3F50', '#CC8790', '#EFC9C4'
GUERTEL, GUERTEL2, GUERTEL_L = '#CB8478', '#A25F58', '#E6B0A0'
RING, L = '#6F3547', '#0b1113'
SCHATTEN = '#08110d'
GLUT, GLUT2, GLUT_L, GLUT_W, KRUSTE = '#F28A1D', '#D8431A', '#F6CF73', '#FBE9B0', '#3A1B17'

WEG = [(-208, -10), (-168, -21), (-128, -36), (-88, -31), (-52, -20), (-14, -24), (20, -46), (42, -84), (56, -124), (82, -154), (118, -160), (142, -149), (153, -139)]
DICKE = [3, 20, 28, 31, 32, 33, 34, 34, 32, 29, 25, 20, 7]


def _an(mitte, t):
    """Punkt, Richtung an der Stelle t (0 bis 1) der Mittellinie."""
    i = min(len(mitte) - 2, max(0, int(t * (len(mitte) - 1))))
    (x, y), (u, v) = mitte[i], mitte[i + 1]
    return x, y, math.atan2(v - y, u - x)


def _breite(t):
    k = t * (len(DICKE) - 1)
    i = min(len(DICKE) - 2, int(k))
    return DICKE[i] + (DICKE[i + 1] - DICKE[i]) * (k - i)


def _ring(mitte, t, bauch=0.2, von=-1.0, bis=1.0):
    """Gebogene Linie quer über den Körper, endet genau an der Kontur."""
    x, y, w = _an(mitte, t)
    h = _breite(t) / 2
    q = []
    for i in range(7):
        s = von + (bis - von) * i / 6
        vor = math.cos(s * math.pi / 2) * h * bauch * 2
        q.append((x + math.cos(w) * vor - math.sin(w) * h * s, y + math.sin(w) * vor + math.cos(w) * h * s))
    return q


def _strich(pts, w, f):
    if not sichtbar(w):
        return ''
    _, d = strang(pts, [w * 0.5, w, w, w * 0.5], 2) if len(pts) == 4 else strang(pts, [w * 0.6] + [w] * (len(pts) - 2) + [w * 0.6], 2)
    return fl(rund(d, True), f)


def regenwurm():
    m = 10
    mitte, umriss = strang(WEG, DICKE, m)
    d = rund(umriss, True)
    o = fl(weich([(-214, -4), (-120, -9), (0, -8), (70, -6), (128, 0), (60, 8), (-60, 9), (-180, 6)]), SCHATTEN)
    # Körper: Unterseite dunkler, Rücken heller
    ruecken = [(x + math.sin(_an(mitte, i / (len(mitte) - 1))[2]) * _breite(i / (len(mitte) - 1)) * 0.17, y - math.cos(_an(mitte, i / (len(mitte) - 1))[2]) * _breite(i / (len(mitte) - 1)) * 0.17) for i, (x, y) in enumerate(mitte)]
    n = len(mitte) - 1
    _, hell = strang(ruecken[::m], [b * 0.64 for b in DICKE], m)
    i = fl(d, HAUT2) + fl(rund(hell, True), HAUT)
    # Der helle Gürtel, zwischen Mitte und Kopf
    a, b = 0.6, 0.735
    ga = _ring(mitte, a) + _ring(mitte, b)[::-1]
    gurt = 'M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in ga) + 'Z'
    i += fl(gurt, GUERTEL2)
    q = [mitte[round(n * (a + (b - a) * k / 5))] for k in range(6)]
    q = [(x + math.sin(_an(mitte, a + (b - a) * k / 5)[2]) * 4, y - math.cos(_an(mitte, a + (b - a) * k / 5)[2]) * 4) for k, (x, y) in enumerate(q)]
    _, g = strang(q, [24] * 6, 3)
    i += maske(gurt, fl(rund(g, True), GUERTEL))
    # Ringe folgen der Rundung, zum Kopf hin enger
    t = 0.05
    while t < 0.975:
        if not a - 0.004 < t < b + 0.004:
            i += _strich(_ring(mitte, t), 1.9, RING)
        t += 0.0215 if t < a else 0.0185
    for t in (a, b):
        i += _strich(_ring(mitte, t), 3, RING)
    for t in (a + 0.045, a + 0.09):
        i += _strich(_ring(mitte, t, von=-0.75, bis=0.35), 1.5, GUERTEL2)
    # Feuchter Glanz auf dem Rücken, zwischen den Ringen unterbrochen
    for u, v in ((0.12, 0.2), (0.23, 0.34), (0.44, 0.5), (0.52, 0.58), (0.62, 0.71), (0.76, 0.84), (0.86, 0.91)):
        q = []
        for k in range(4):
            s = u + (v - u) * k / 3
            x, y, w = _an(mitte, s)
            h = _breite(s) * 0.29
            q.append((x + math.sin(w) * h, y - math.cos(w) * h))
        i += _strich(q, 3.4, GUERTEL_L if 0.6 < u < 0.7 else HAUT_L)
    for t in (0.17, 0.3, 0.665, 0.8):
        x, y, w = _an(mitte, t)
        h = _breite(t) * 0.31
        i += fl(weich(ellipse(x + math.sin(w) * h, y - math.cos(w) * h, 3.6, 1.8, m=8)), GLANZ)
    o += maske(d, i) + zug(d, 0.46)
    # Kopflappen und kleines Auge
    x, y, w = _an(mitte, 0.91)
    o += fl(weich(ellipse(x - 1, y - 5, 4.2, 4.6, m=10)), L) + fl(weich(ellipse(x + 0.4, y - 6.6, 1.3, 1.3, m=6)), GLANZ)
    return o


def lavatropfen():
    """Ein Batzen Lava auf dem Weg nach unten: vorn heiß und rund, hinten zieht er eine erkaltende Spur."""
    _, spur = strang([(-6, -190), (4, -140), (-3, -92), (2, -40)], [2, 9, 13, 26], 8)
    o = stoff(rund(spur, True), GLUT2, '#8E2B16', None, 4, 0.34, innen=_strich([(-4, -170), (3, -138), (-2, -94), (1, -50)], 4, GLUT), dicht=0, roh=0)
    d = weich(glatt([(0, -62), (17, -38), (33, -8), (37, 22), (22, 46), (-2, 52), (-26, 44), (-37, 18), (-30, -10), (-15, -38), (0, -62)], 3)[:-1], 0.8, 2)
    i = fl(weich([(2, -40), (22, -4), (25, 20), (10, 38), (-12, 36), (-25, 16), (-16, -12)], 0.6, 3), GLUT)
    i += fl(weich([(0, -14), (14, 8), (14, 24), (2, 32), (-13, 26), (-14, 8)], 0.6, 4), GLUT_L) + fl(weich([(-1, 6), (6, 16), (3, 24), (-6, 22), (-7, 13)]), GLUT_W)
    # Kruste: erkaltete Schollen am Rand
    for x, y, a, b, s in ((-26, -12, 6, 9, 1), (20, -32, 5, 9, 2), (-31, 14, 6, 11, 3), (32, 16, 6, 11, 4), (-20, 41, 10, 6, 5), (17, 44, 11, 5, 6), (37, -2, 4, 7, 7)):
        i += fl(weich(ellipse(x, y, a, b, m=8, a=1.4, seed=s)), KRUSTE)
    return o + stoff(d, GLUT2, GLUT2, None, 2, 0.4, innen=i, dicht=0, roh=0)
