"""Bausteine für Gegenstände im Stil „Metal-Plattencover“.

Jede Form entsteht aus einer schwarzen Fläche, auf der das Material zum Licht (links oben) versetzt liegt. So bleibt
rechts unten ein schwarzer Schatten stehen; darüber kommen Schraffur und helle Schnitte. Maße in lokalen Einheiten.
"""

import math
import random
import zlib

from tusche import federn, keile, tusche
from zeichnen import GRUND, LINIE, _lw, _unruhe, lw, n, neue_id, pt, rund, strom

# Material: (Grundton, Lichtschnitt)
EISEN, EISEN_L = '#363D40', '#95A19F'
RUSS, RUSS_L = '#1D2122', '#66716F'
STAHL, STAHL_L = '#7A8583', '#CDD2C2'
BRETT, BRETT_L = '#65432A', '#BF8B57'
BOHLE, BOHLE_L = '#3F2A1D', '#8C6240'
SCHIEFER, SCHIEFER_L = '#2B3036', '#7F8B8F'
BRUCH, BRUCH_L = '#4A4F4C', '#A3A894'
BLUTROT, BLUTROT_L = '#97261F', '#E0694A'
TEER, TEER_L = '#1F5558', '#6FAEA6'
MESSING, MESSING_L = '#B98A35', '#F0D287'
VIOLETT, VIOLETT_L = '#4B3170', '#9C7BCB'
KNOCHEN, KNOCHEN_L = '#CFC29C', '#F1E8CB'
OLIV, OLIV_L = '#4B5730', '#99A45C'
SCHILD, SCHILD_L = '#24528C', '#7FA6CF'
STROH, STROH_L = '#A67E36', '#E9CD84'
FLAMME, FLAMME2, FLAMME3 = '#D8431A', '#F28A1D', '#F6CF73'
FARBEN = {w for w in list(globals().values()) if isinstance(w, str) and w.startswith('#') and len(w) == 7 and w != LINIE}


def ein():
    """Länge eines Bildpunkts in lokalen Einheiten."""
    return _lw[-1] / GRUND


def fl(d, f, op=1):
    return f'<path fill="{f}"' + (f' fill-opacity="{op}"' if op != 1 else '') + f' d="{d}"/>' if d else ''


def _z(*w):
    return random.Random(zlib.crc32(repr(w).encode()))


def rau(pts, a=1.3, schritt=24, zu=True):
    """Vieleck mit grob geschnittenen Kanten: jede lange Kante bekommt kleine Knicke. Gleiche Kanten knicken gleich."""
    o = []
    m = len(pts) if zu else len(pts) - 1
    a *= _unruhe[-1]
    for i in range(m):
        p, q = pts[i], pts[(i + 1) % len(pts)]
        u, v = sorted((p, q))
        z = _z(round(u[0], 1), round(u[1], 1), round(v[0], 1), round(v[1], 1))
        k = max(1, round(math.dist(p, q) / schritt))
        ts = [(j + z.uniform(-0.25, 0.25)) / k for j in range(1, k)]
        zw = [(u[0] + (v[0] - u[0]) * t + z.uniform(-a, a), u[1] + (v[1] - u[1]) * t + z.uniform(-a, a)) for t in ts]
        o += [p] + (zw if u == p else zw[::-1])
    if not zu:
        o.append(pts[-1])
    return 'M' + 'L'.join(pt(p) for p in o) + ('Z' if zu else '')


def viereck(x, y, b, h, a=1.3, schritt=24):
    return rau([(x, y), (x + b, y), (x + b, y + h), (x, y + h)], a, schritt)


def zug(d, k=1.0, f=LINIE):
    """Tuschestrich entlang eines Pfads."""
    return fl(tusche(d, lw(k) * 1.12, ein()), f)


def schn(striche, f, op=1):
    """Lichtschnitte: (Anfang, Ende, Breite[, Biegung])."""
    q = [(s[0], s[1], s[2], s[3] if len(s) > 3 else 0.04) for s in striche]
    return fl(keile(q, _z(len(q), q[0] if q else 0)), f, op) if q else ''


def kratzer(box, anz, f, w=90, lang=(8, 22), breit=(0.7, 1.7), seed=1, streu=6, op=1, bieg=0.04):
    """Zufällige Schnitte in einem Feld (x, y, b, h), Richtung w in Grad."""
    z = random.Random(seed * 7919 + anz)
    x, y, b, h = box
    o = []
    for _ in range(anz):
        u, v = x + z.random() * b, y + z.random() * h
        r, l = math.radians(w + z.uniform(-streu, streu)), z.uniform(*lang)
        o.append(((u, v), (u + math.cos(r) * l, v + math.sin(r) * l), z.uniform(*breit), z.uniform(-bieg, bieg)))
    return schn(o, f, op)


def stueck(d, f, hell=None, k=1.0, s=6, dicht=1.0, innen='', licht=(-0.62, -0.78), hd=0.8):
    """Körper: schwarze Grundform, zum Licht versetztes Material, Schraffur, Lichtschnitte, Kontur."""
    e = ein()
    i = neue_id('clip')
    o = f'<clipPath id="{i}"><path d="{d}"/></clipPath>' + fl(d, LINIE)
    g = f'<path transform="translate({n(licht[0] * s)} {n(licht[1] * s)})" fill="{f}" d="{d}"/>' if s else fl(d, f)
    if hell:
        g += fl(federn(d, lw(0.55), e, hd, (-licht[0], -licht[1])), hell)
    g += innen + fl(federn(d, lw(0.85), e, dicht, licht), LINIE)
    return o + f'<g clip-path="url(#{i})">{g}</g>' + (zug(d, k) if k else '')


def platt(d, f, k=0.8):
    """Kleine Fläche ohne Schatten, nur mit Kontur."""
    return fl(d, f) + (zug(d, k) if k else '')


def stange(pts, b, f=EISEN, hell=EISEN_L, rand=1.0, bogen=False):
    """Rohr, Balken oder Seil: schwarzer Rand, Material, abgerissener Lichtstreifen."""
    d = rund(pts) if bogen else rau(pts, 0.6, 40, False)
    z = _z(*[round(c) for p in pts for c in p])
    r = lw(0.95) * rand
    dash = ' '.join(n(z.uniform(*q)) for q in ((9, 26), (2, 7), (4, 12), (3, 11), (14, 34), (4, 9)))
    o = f'<g fill="none" stroke-linecap="butt"><path stroke="{LINIE}" stroke-linecap="round" stroke-width="{n(b + 2 * r)}" d="{d}"/><path stroke="{f}" stroke-width="{n(b)}" d="{d}"/>'
    if hell:
        v = -b * 0.22
        o += f'<path stroke="{hell}" stroke-width="{b * 0.24:.2f}" stroke-dasharray="{dash}" transform="translate({v:.2f} {v:.2f})" d="{d}"/>'
    return o + '</g>'


def balken(a, b, w1, w2, f=BRETT, hell=BRETT_L, k=1.0, seed=1, maser=4):
    """Behauener Balken mit Maserung; w1/w2 = Breite an beiden Enden."""
    dx, dy = b[0] - a[0], b[1] - a[1]
    l = math.hypot(dx, dy)
    nx, ny = -dy / l, dx / l
    d = rau([(a[0] + nx * w1 / 2, a[1] + ny * w1 / 2), (b[0] + nx * w2 / 2, b[1] + ny * w2 / 2),
             (b[0] - nx * w2 / 2, b[1] - ny * w2 / 2), (a[0] - nx * w1 / 2, a[1] - ny * w1 / 2)], 0.9, 22)
    z = random.Random(seed * 31 + int(l))
    st = {hell: [], LINIE: []}
    for i in range(maser * 2):
        t, q = z.uniform(0.02, 0.7), z.uniform(-0.38, 0.38) * min(w1, w2)
        t2 = min(0.98, t + z.uniform(0.1, 0.3))
        st[hell if i % 2 else LINIE].append(((a[0] + dx * t + nx * q, a[1] + dy * t + ny * q), (a[0] + dx * t2 + nx * q, a[1] + dy * t2 + ny * q), min(1.3, w1 * 0.12), 0.01))
    return stueck(d, f, None, k, min(w1, w2) * 0.2, 0.6, ''.join(schn(v, c) for c, v in st.items()))


def rad_d(x, y, r, ry=None, m=22, a=0.012):
    """Leicht unrunder Kreis als Pfad."""
    z = _z(round(x), round(y), round(r, 1))
    ry = ry or r
    return rund([(x + math.cos(w) * r * (1 + z.uniform(-a, a)), y + math.sin(w) * ry * (1 + z.uniform(-a, a))) for w in (i * 2 * math.pi / m for i in range(m))], True)


def bogen(x, y, r, w0, w1, b, ry=None):
    """Sichelförmiger Lichtschnitt auf einer Rundung, Winkel in Grad."""
    ry = ry or r
    m = max(4, int(abs(w1 - w0) / 14))
    ws = [math.radians(w0 + (w1 - w0) * i / m) for i in range(m + 1)]
    return strom([(x + math.cos(w) * r, y + math.sin(w) * ry) for w in ws], [b * math.sin(math.pi * i / m) + 0.05 for i in range(m + 1)])


def niete(x, y, r=2.2, f=STAHL):
    return f'<circle cx="{n(x)}" cy="{n(y)}" r="{n(r + 1)}" fill="{LINIE}"/><circle cx="{n(x - r * 0.15)}" cy="{n(y - r * 0.2)}" r="{n(r * 0.8)}" fill="{f}"/>'


def blitz(x, y, g, w=0):
    """Blitz, Höhe g."""
    c, s = math.cos(math.radians(w)), math.sin(math.radians(w))
    q = [(0.12, -0.5), (-0.3, 0.06), (-0.04, 0.04), (-0.2, 0.52), (0.3, -0.12), (0.04, -0.08), (0.3, -0.5)]
    return 'M' + 'L'.join(pt((x + g * (a * c - b * s), y + g * (a * s + b * c))) for a, b in q) + 'Z'


def flammen(x, y, b, h, seed=1, m=5):
    """Aufgemalte Flammen, die nach rechts wehen; (x, y) = linke obere Ecke des Felds."""
    z = random.Random(seed)
    o = [(x, y), ]
    for i in range(m):
        t = (i + 0.5) / m
        l = b * z.uniform(0.55, 1) * (1 - abs(t - 0.45) * 0.7)
        yy = y + h * t
        o += [(x + l, yy - h * 0.1 + z.uniform(-2, 2)), (x + l * z.uniform(0.3, 0.45), yy + h * 0.5 / m)]
    o.append((x, y + h))
    d = 'M' + pt(o[0])
    for i, q in enumerate(o[1:]):
        a = o[i]
        d += f'Q{pt(((a[0] + q[0]) / 2, q[1] + (3 if i % 2 else 1) * h * 0.03))} {pt(q)}'
    return d + 'Z'


def gluehen(x, y, r, f=FLAMME2, op=0.1):
    return ''.join(f'<circle cx="{n(x)}" cy="{n(y)}" r="{n(r * q)}" fill="{f}" fill-opacity="{op}"/>' for q in (1, 0.62))


def fensterlicht(x, y, b, h, f, bogig=False, hof=True):
    """Leuchtendes Sprossenfenster; (x, y) = linke obere Ecke."""
    if bogig:
        d = f'M{n(x)} {n(y + h)}L{n(x)} {n(y + h * 0.34)}L{n(x + b / 2)} {n(y)}L{n(x + b)} {n(y + h * 0.36)}L{n(x + b)} {n(y + h)}Z'
    else:
        d = viereck(x, y, b, h, 0.6, 14)
    o = f'<ellipse cx="{n(x + b / 2)}" cy="{n(y + h / 2)}" rx="{n(b * 1.15)}" ry="{n(h * 0.85)}" fill="{f}" fill-opacity=".14"/>' if hof else ''
    o += platt(d, f, 1.0) + fl(f'M{n(x + b * 0.1)} {n(y + h * 0.95)}L{n(x + b * 0.1)} {n(y + h * 0.6)}L{n(x + b * 0.9)} {n(y + h * 0.95)}Z', FLAMME3, 0.55)
    w = max(1.4, lw(0.5))
    return o + fl(viereck(x + b / 2 - w / 2, y, w, h, 0.3) + viereck(x, y + h * 0.46, b, w, 0.3), LINIE)


def schieferdach(ecken, reihen=5, seed=1, k=1.1, f=SCHIEFER, hell=SCHIEFER_L):
    """Durchhängendes Schieferdach (First links, First rechts, Traufe rechts, Traufe links), Platten fehlen und stehen ab."""
    z = random.Random(seed)
    a, b, c, d = ecken

    def ort(u, v):
        l, r = (a[0] + (d[0] - a[0]) * v, a[1] + (d[1] - a[1]) * v), (b[0] + (c[0] - b[0]) * v, b[1] + (c[1] - b[1]) * v)
        return l[0] + (r[0] - l[0]) * u, l[1] + (r[1] - l[1]) * u + math.sin(u * math.pi) * 3
    breite = math.dist(d, c)
    m = max(4, int(breite / 11))
    form = [ort(i / 6, 0) for i in range(7)] + [ort(1, 0.5)]
    for i in range(m, -1, -1):
        x, y = ort(i / m, 1)
        form += [(x, y + z.uniform(0, 4)), (x - breite / m * 0.45, y + z.uniform(-1.5, 2.5))] if i else [(x, y)]
    s, h = [], []
    for r in range(1, reihen):
        v = r / reihen
        u = z.uniform(0, 0.06)
        while u < 0.97:
            du = z.uniform(6, 13) / breite
            p, q = ort(u, v), ort(min(1, u + du), v)
            s.append(((p[0], p[1]), (q[0], q[1] + z.uniform(-1, 2)), z.uniform(1.4, 3), 0.1))
            if z.random() < 0.6 - 0.35 * u:
                h.append(((p[0] + 1, p[1] - 2.6), (q[0] - 1, q[1] - 2.6), z.uniform(0.6, 1.4), 0.08))
            if z.random() < 0.5:
                o = ort(u + du * z.uniform(0.7, 1), v + z.uniform(0.5, 0.9) / reihen)
                s.append((q, o, z.uniform(0.7, 1.4), 0.02))
            u += du + z.uniform(0.0, 0.03)
    return stueck('M' + 'L'.join(pt(q) for q in form) + 'Z', f, hell, k, 5, 1.0, schn(s, LINIE) + schn(h, hell))


def bruchstein(x1, x2, h, seed=2, y=0, f=BRUCH, hell=BRUCH_L):
    """Sockel oder Mauer aus Bruchsteinen, Fugen schwarz."""
    z = random.Random(seed)
    o = fl(viereck(x1 - 1, y - h - 1, x2 - x1 + 2, h + 2), LINIE)
    lagen = max(1, round(h / 9))
    d, li = '', []
    for i in range(lagen):
        yy, hh = y - h * i / lagen, h / lagen
        x = x1 - z.uniform(0, 4)
        while x < x2 - 2:
            b = z.uniform(8, 17)
            l, r = max(x1, x) + 0.9, min(x2, x + b) - 0.9
            if r - l > 2:
                q = [(l + z.uniform(0, 1.6), yy - 0.9), (l, yy - hh * 0.6), (l + z.uniform(0.5, 2.5), yy - hh + 1), (r - z.uniform(0.5, 2.5), yy - hh + z.uniform(0.6, 1.8)), (r, yy - hh * 0.45), (r - z.uniform(0, 1.5), yy - 0.9)]
                d += 'M' + 'L'.join(pt(c) for c in q) + 'Z'
                li.append(((l + 1.2, yy - hh + 2.2), (r - 2, yy - hh + 2.4), 1.0))
            x += b
    return o + fl(d, f) + schn(li, hell)


def grasbueschel(orte, h=20, f=LINIE):
    """Schwarze Halme am Fuß; orte = x-Werte."""
    st = []
    for x in orte:
        z = _z(round(x), h)
        for i in range(5):
            st.append(((x + i * 2.4 - 5, 4), (x + (i - 2) * z.uniform(3, 6), -h * z.uniform(0.45, 1)), z.uniform(1.2, 2.2), 0.08 * (i - 2) / 2))
    return schn(st, f)


def rollizeichen(x, y, g):
    """Weißes Rollstuhlzeichen auf blauem, verschraubtem Schild. Mitte bei x/y, Kantenlänge g."""
    s = g / 50
    o = stueck(viereck(x - g / 2, y - g / 2, g, g, 0.7), SCHILD, SCHILD_L, 1, 2.4 * s, 0.7)
    o += f'<g transform="translate({n(x)} {n(y)}) scale({s:.3f})" fill="none" stroke="#FBF6E9" stroke-width="5">'
    o += '<circle cx="-3" cy="-17" r="4.6" fill="#FBF6E9" stroke="none"/><path d="M-3 -10V3H8L13 16M-3 -4H6M-7 -1A11 11 0 1 0 8 11"/></g>'
    q = g / 2 - 4 * s
    return o + ''.join(f'<circle cx="{n(x + a * q)}" cy="{n(y + b * q)}" r="{n(1.7 * s)}" fill="{LINIE}"/>' for a in (-1, 1) for b in (-1, 1))
