"""Schattenflächen und Lichtschnitte der Gemeinschaftsräume: Bausteine aus metal.py mit den Farben aus TAG und NACHT."""

import math

import metal
from motive import GLUT, KNOCHEN, LAVA
from zeichnen import SCHATTEN, maske, pt, rund, strom, wuerfel

K = '#131211'


def stil(p):
    """Palette für die Bausteine aus metal.py, abgeleitet aus TAG oder NACHT."""
    return dict(
        metal.MNACHT if p['stern'] else metal.MTAG, himmel=p['himmel'], strich=p['strich'], gestirn=p['mond'], gestirn2=p['mond2'],
        fern=p['fern2'], fernl=p['strich'], wald=[p['wald'], p['wald2'], p['schiefer2']], waldl=p['strich'], nebel=p['dampf'], putz=p['putz2'], stein=p['basalt'],
        dach=p['schiefer2'], hangl=p['strich'], fenster=GLUT, glut=LAVA, rauch=p['rauch'], rauchl=p['rauch2'], vorn=K, vornl=p['strich'], horn=KNOCHEN,
    )


def flaeche_schwarz(d, deck=1.0):
    return f'<path fill="{K}"' + (f' fill-opacity="{deck}"' if deck < 1 else '') + f' d="{d}"/>'


def schatten(kante, rest, richtung, tiefe=70, seed=1, deck=SCHATTEN):
    """Schattenfläche in zwei ruhigen Stufen, von Hand geschnitten statt gezackt; rest schließt die Fläche.

    Die Kante liegt um einen Teil von tiefe in Richtung (dx, dy) versetzt. Durchscheinend, damit die Farbe der Wand erhalten bleibt.
    """
    z = wuerfel(seed)
    q = math.hypot(*richtung)
    rx, ry = richtung[0] / q, richtung[1] / q
    o = ''
    for weite, anteil in ((0.52, 0.42), (0.16, 0.74)):
        linie = []
        for a, b in zip(kante, kante[1:]):
            m = max(1, round(math.dist(a, b) / 95))
            for i in range(m):
                t, h = (i + (z.uniform(-0.2, 0.2) if i else 0)) / m, tiefe * (weite + z.uniform(-0.07, 0.07))
                linie.append((a[0] + (b[0] - a[0]) * t + rx * h, a[1] + (b[1] - a[1]) * t + ry * h))
        linie.append((kante[-1][0] + rx * tiefe * weite, kante[-1][1] + ry * tiefe * weite))
        o += flaeche_schwarz(rund(linie) + ''.join('L' + pt(p) for p in rest) + 'Z', round(deck * anteil, 2))
    return o


def vignette(seed=1, oben=60, seite=12, tiefe=80):
    """Der Raum wird zu den Rändern hin dunkler."""
    o = schatten([(seite, -20), (seite * 0.6, 420), (seite * 0.9, 800), (seite * 1.5, 1100)], [(-20, 1100), (-20, -20)], (1, 0.12), tiefe, seed)
    o += schatten([(1920 - seite, -20), (1920 - seite * 0.6, 420), (1920 - seite * 0.9, 800), (1920 - seite * 1.5, 1100)], [(1940, 1100), (1940, -20)], (-1, 0.12), tiefe, seed + 1)
    if oben:
        o += schatten([(-20, oben * 1.4), (500, oben * 0.7), (960, oben * 0.4), (1420, oben * 0.7), (1940, oben * 1.4)], [(1940, -20), (-20, -20)], (0, 1), tiefe * 0.7, seed + 2)
    return f'<g id="schatten">{o}</g>'


def kerben(box, farbe, anz=60, w=0.0, l=(20, 90), b=(0.9, 2.6), seed=1, d=None, deck=0.8, hof=None):
    """Lichtschnitte in box = (x1, y1, x2, y2), Winkel w in Grad; hof = (x, y, r) sammelt sie um eine Lichtquelle."""
    z = wuerfel(seed)
    metal.wuerfeln(seed)
    o = ''
    for _ in range(anz):
        x, y = z.uniform(box[0], box[2]), z.uniform(box[1], box[3])
        if hof and z.random() < (math.dist((x, y), hof[:2]) / hof[2]) ** 1.5:
            continue
        a, q = math.radians(w + z.uniform(-2.5, 2.5)), z.uniform(*l)
        o += metal.keil((x, y), (x + math.cos(a) * q, y + math.sin(a) * q), z.uniform(*b), z.uniform(-0.03, 0.03))
    if not o:
        return ''
    o = f'<path fill="{farbe}" fill-opacity="{deck}" d="{o}"/>'
    return maske(d, o) if d else o


def spiegelung(x, y, b, h, farbe, anz=40, seed=1, deck=0.6):
    """Licht auf dem Boden: liegende Schnitte, zur Mitte hin dichter."""
    z = wuerfel(seed)
    metal.wuerfeln(seed)
    o = ''
    for _ in range(anz):
        v = z.uniform(0, 1)
        q = b * z.uniform(0.12, 0.5) * (1 - v * 0.45)
        m = x + z.gauss(0, 0.2) * b
        o += metal.keil((m - q / 2, y + v * h), (m + q / 2, y + v * h + z.uniform(-2, 2)), z.uniform(1.2, 3.6))
    return f'<path fill="{farbe}" fill-opacity="{deck}" d="{o}"/>'


def standschatten(x, y, b, h=16, seed=1):
    """Tuschiger Schatten unter einem Möbel."""
    return spiegelung(x, y - h * 0.4, b * 1.5, h, K, max(8, int(b / 9)), seed, 0.9)


__all__ = ['GLUT', 'K', 'metal', 'rund', 'schatten', 'kerben', 'spiegelung', 'standschatten', 'stil', 'strom', 'vignette']
