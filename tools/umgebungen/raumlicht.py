"""Schattenflächen und Lichtschnitte der Gemeinschaftsräume: Bausteine aus metal.py mit den Farben aus TAG und NACHT."""

import math

import metal
from motive import GLUT, KNOCHEN, LAVA
from zeichnen import maske, n, pt, rund, strom, wuerfel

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


def schatten(kante, rest, richtung, tiefe=70, seed=1, dichte=13, deck=1.0):
    """Schwarze Fläche, deren Kante in spitzen Zacken in Richtung (dx, dy) ausläuft; rest schließt die Fläche."""
    z = wuerfel(seed)
    q = math.hypot(*richtung)
    rx, ry = richtung[0] / q, richtung[1] / q
    d = 'M' + 'L'.join(pt(a) for a in list(kante) + list(rest)) + 'Z'
    for a, b in zip(kante, kante[1:]):
        l = math.dist(a, b)
        tx, ty = (b[0] - a[0]) / l, (b[1] - a[1]) / l
        m = max(1, int(l / dichte))
        # Alle Zacken gleich herum wie die Fläche, damit sich Überlappungen nicht aufheben
        for i in range(m):
            t = (i + z.uniform(0.1, 0.9)) / m * l
            x, y, w = a[0] + tx * t, a[1] + ty * t, z.uniform(3, 8)
            h, s = tiefe * z.uniform(0.15, 1) ** 1.5, z.uniform(-0.1, 0.22)
            sx, sy = x + (rx + tx * s) * h, y + (ry + ty * s) * h
            rueck = (x - tx * w - rx * 3, y - ty * w - ry * 3), (x + tx * w - rx * 3, y + ty * w - ry * 3)
            d += f'M{pt(rueck[0])}Q{n(x + rx * h * 0.4)} {n(y + ry * h * 0.4)} {n(sx)} {n(sy)}Q{n(x + tx * w * 0.6 + rx * h * 0.4)} {n(y + ty * w * 0.6 + ry * h * 0.4)} {pt(rueck[1])}Z'
    return flaeche_schwarz(d, deck).replace('<path', '<path fill-rule="nonzero"')


def vignette(seed=1, oben=60, seite=12, tiefe=80):
    """Der Raum versinkt an den Rändern im Schwarz."""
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


def kahler_baum(p, x, y, h, seed=1):
    metal.wuerfeln(seed)
    return metal.P(metal.kahl(x, y, h), K)


def _zelle(m, saat):
    """Voronoi-Zelle um den Punkt m: das Einheitsfeld, an jeder Mittelsenkrechten beschnitten."""
    q = [(-0.1, -0.1), (1.1, -0.1), (1.1, 1.1), (-0.1, 1.1)]
    for s in saat:
        if s == m:
            continue
        nx, ny = s[0] - m[0], s[1] - m[1]
        c = nx * (s[0] + m[0]) / 2 + ny * (s[1] + m[1]) / 2
        neu = []
        for a, b in zip(q, q[1:] + q[:1]):
            u, v = nx * a[0] + ny * a[1] - c, nx * b[0] + ny * b[1] - c
            if u <= 0:
                neu.append(a)
            if u * v < 0:
                t = u / (u - v)
                neu.append((a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t))
        q = neu
    return q


def glutkruste(d, y1, y2, mitte, breite, p, seed=1, spalten=6, zeilen=9):
    """Erstarrte Lava: dunkle Schollen, zwischen denen es glüht. mitte(y) und breite(y) beschreiben den Lauf."""
    z = wuerfel(seed)
    saat = [((i + z.uniform(0.05, 0.95)) / spalten, (j + z.uniform(0.05, 0.95)) / zeilen) for j in range(zeilen) for i in range(spalten)]
    o = ''
    for m in saat:
        q, f = _zelle(m, saat), z.uniform(0.84, 0.95)
        pts = []
        for u, v in q:
            u, v = m[0] + (u - m[0]) * f, m[1] + (v - m[1]) * f
            y = y1 + (y2 - y1) * max(0, v + 0.1) ** 1.35 - 12
            pts.append((mitte(y) + (u - 0.5) * breite(y) * 1.2, y))
        farbe = z.choice((p['basalt2'], p['schiefer2'], K, K))
        o += f'<path fill="{farbe}" d="M{"L".join(pt(a) for a in metal.kante(pts + pts[:1], 2, 18))}Z"/>'
    return maske(d, f'<path fill="{LAVA}" d="{d}"/>' + o)


__all__ = ['GLUT', 'K', 'glutkruste', 'kahler_baum', 'metal', 'rund', 'schatten', 'kerben', 'spiegelung', 'standschatten', 'stil', 'strom', 'vignette']
