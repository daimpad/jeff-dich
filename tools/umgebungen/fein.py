"""Feine Zeichnung für kleine Dinge: groß gezeichnet, dann auf ihre Maße in der Szene verkleinert.

Eine Funktion zeichnet in eigenen Einheiten (rund 500 für die längste Seite). `einzeln()` setzt sie für die Bibliothek ein, mit
schlanker Kontur und allen Einzelheiten. `inszene()` setzt sie in einen Raum: Dort bleibt die Kontur so kräftig, dass sie zur
Umgebung passt, und Striche, die unter einem Drittel Bildpunkt lägen, fallen weg.

Schatten sind ein dunklerer Ton des Materials mit Schraffur, keine schwarzen Flächen. Tusche bleibt der Kontur vorbehalten.
"""

import math
import random
import zlib

import zeichnen
from tusche import federn, keile, tusche
from zeichnen import GRUND, LINIE, n, neue_id, pt, rund

LICHT = (-0.55, -0.83)
_e = [1.0]


def _setze(fn, s, e, kw):
    _e.append(e)
    try:
        return f'<g transform="scale({s:g})">{fn(**kw)}</g>'
    finally:
        _e.pop()


def einzeln(fn, s, **kw):
    return _setze(fn, s, 1.0, kw)


def inszene(fn, s, **kw):
    return _setze(fn, s, max(1.0, zeichnen._lw[-1] / GRUND / s), kw)


def kontur(k=1.0):
    """Strichstärke in Einheiten der Zeichnung."""
    return max(5.0, 2.1 * _e[-1]) * k


def sichtbar(w):
    return w > 0.33 * _e[-1]


def zufall(*w):
    return random.Random(zlib.crc32(repr(w).encode()))


def fl(d, f, op=1):
    return f'<path fill="{f}"' + (f' fill-opacity="{op:g}"' if op != 1 else '') + f' d="{d}"/>' if d else ''


def zug(d, k=0.5, f=LINIE):
    """Tuschestrich, an freien Enden spitz."""
    w = kontur(k)
    return fl(tusche(d, w, 1.0 if _e[-1] == 1 else 1.3 * _e[-1]), f) if sichtbar(w) else ''


def schnitte(striche, f, op=1):
    """Spitze Striche: (Anfang, Ende, halbe Breite[, Biegung])."""
    q = [(s[0], s[1], s[2], s[3] if len(s) > 3 else 0.04) for s in striche if sichtbar(s[2])]
    return fl(keile(q, zufall(len(q), q[0])), f, op) if q else ''


def zitter(pts, a, seed=1):
    z = zufall(seed, len(pts), pts[0])
    return [(x + z.uniform(-a, a), y + z.uniform(-a, a)) for x, y in pts]


def weich(pts, a=0.0, seed=1):
    """Geschlossene, weiche Form durch die Punkte."""
    return rund(zitter(pts, a, seed) if a else pts, True)


def eckig(pts):
    return 'M' + 'L'.join(pt(p) for p in pts) + 'Z'


def ellipse(x, y, rx, ry, w0=0.0, w1=math.tau, m=22, a=0.0, seed=1):
    """Punkte auf einer Ellipse, Winkel im Bogenmaß, 0 = rechts, im Uhrzeigersinn."""
    zu = abs(w1 - w0 - math.tau) < 1e-6
    pts = [(x + math.cos(w0 + (w1 - w0) * i / (m if zu else m - 1)) * rx, y + math.sin(w0 + (w1 - w0) * i / (m if zu else m - 1)) * ry) for i in range(m)]
    return zitter(pts, a, seed) if a else pts


def band(pts, breiten, a=0.0, seed=1):
    """Umriss eines Bandes mit wechselnder Breite, Enden rund."""
    li, re = [], []
    for i, p in enumerate(pts):
        u, v = pts[max(0, i - 1)], pts[min(len(pts) - 1, i + 1)]
        w = math.atan2(v[1] - u[1], v[0] - u[0]) + math.pi / 2
        h = breiten[i] / 2
        li.append((p[0] + math.cos(w) * h, p[1] + math.sin(w) * h))
        re.append((p[0] - math.cos(w) * h, p[1] - math.sin(w) * h))
    q = li + re[::-1]
    return zitter(q, a, seed) if a else q


def glatt(pts, m=8):
    """Zwischenpunkte auf der weichen Kurve durch pts (Catmull-Rom)."""
    o = []
    for i in range(len(pts) - 1):
        a, b, c, d = (pts[max(0, min(len(pts) - 1, j))] for j in (i - 1, i, i + 1, i + 2))
        for j in range(m):
            t = j / m
            o.append(tuple(0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3) for k in (0, 1)))
    return o + [pts[-1]]


def spalt(a, b, oben, unten, m=9, rau=3.0, seed=1):
    """Aufgeplatzter Schnitt von a nach b: zwei Bögen mit rauer Kante."""
    z = zufall(seed, a, b)
    dx, dy = b[0] - a[0], b[1] - a[1]
    l = math.hypot(dx, dy)
    nx, ny = dy / l, -dx / l
    if ny > 0:
        nx, ny = -nx, -ny

    def seite(h, ts):
        return [(a[0] + dx * t + nx * (h * math.sin(math.pi * t) ** 0.8 + z.uniform(-rau, rau)), a[1] + dy * t + ny * (h * math.sin(math.pi * t) ** 0.8 + z.uniform(-rau, rau))) for t in ts]
    ts = [i / m for i in range(1, m)]
    return [a] + seite(oben, ts) + [b] + seite(-unten, ts[::-1])


def maske(d, inhalt):
    i = neue_id('clip')
    return f'<clipPath id="{i}"><path d="{d}"/></clipPath><g clip-path="url(#{i})">{inhalt}</g>'


def stoff(d, f, dunkel, hell=None, s=16, k=1.0, tief=None, innen='', dicht=1.0, licht=LICHT, lang=1.5):
    """Körper aus einem Material: Grundton, zum Licht versetzt über dem Schattenton, Schraffur im Schattenton, Kontur.

    s = Breite des Schattens, tief = zweiter, schmalerer Schatten an der Kante, innen = Zeichnung auf dem Material.
    """
    def lage(g, f):
        return f'<path transform="translate({n(licht[0] * g)} {n(licht[1] * g)})" fill="{f}" d="{d}"/>'
    o = fl(d, tief or dunkel) + (lage(s * 0.4, dunkel) if tief else '') + lage(s, f)
    if hell:
        o += fl(federn(d, kontur(0.42), lang, 0.55, (-licht[0], -licht[1])), hell)
    o += innen + (fl(federn(d, kontur(0.5), lang, dicht, licht), tief or dunkel) if dicht else '')
    return maske(d, o) + (zug(d, k) if k else '')


def punkte(d, box, anz, r, f, seed=1, op=1):
    """Kleine unregelmäßige Flecken auf einer Form: Mehl, Sprenkel, Poren."""
    z = zufall(seed, anz, box)
    x, y, b, h = box
    o = ''
    for _ in range(anz):
        u, v, q = x + z.random() * b, y + z.random() * h, z.uniform(*r)
        if sichtbar(q):
            w = z.random() * 3
            o += eckig([(u + math.cos(w + i * 1.57) * q * z.uniform(0.6, 1.2), v + math.sin(w + i * 1.57) * q * z.uniform(0.5, 1)) for i in range(4)])
    return (maske(d, fl(o, f, op)) if d else fl(o, f, op)) if o else ''
