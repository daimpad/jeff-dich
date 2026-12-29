"""Tuschestrich: macht aus einem Pfad eine Linie wie mit dem Pinselstift gezogen.

Die Linie ist eine gefüllte Form: Sie schwillt an und ab, zittert ein wenig, ist in der Waagerechten etwas
kräftiger, setzt an Ecken neu an und läuft an freien Enden spitz aus. Konturen bleiben dabei geschlossen.
"""

import math
import random
import re
import zlib

_ZAHL = re.compile(r'[MmLlHhVvQqCcAaZzTtSs]|-?(?:\d+\.?\d*|\.\d+)')
_ANZ = {'M': 2, 'L': 2, 'H': 1, 'V': 1, 'Q': 4, 'C': 6, 'A': 7, 'T': 2, 'S': 4}


def _bogen(p, rx, ry, w, gross, richtung, q):
    """Punkte eines SVG-Bogens (ohne Startpunkt)."""
    if p == q or not rx or not ry:
        return [q]
    c, s = math.cos(math.radians(w)), math.sin(math.radians(w))
    dx, dy = (p[0] - q[0]) / 2, (p[1] - q[1]) / 2
    x, y = c * dx + s * dy, -s * dx + c * dy
    lam = (x / rx) ** 2 + (y / ry) ** 2
    if lam > 1:
        rx, ry = rx * math.sqrt(lam), ry * math.sqrt(lam)
    z = max(0, (rx * ry) ** 2 - (rx * y) ** 2 - (ry * x) ** 2)
    f = math.sqrt(z / ((rx * y) ** 2 + (ry * x) ** 2)) * (1 if gross != richtung else -1)
    cx, cy = f * rx * y / ry, -f * ry * x / rx
    mx, my = c * cx - s * cy + (p[0] + q[0]) / 2, s * cx + c * cy + (p[1] + q[1]) / 2
    a = math.atan2((y - cy) / ry, (x - cx) / rx)
    d = math.atan2((-y - cy) / ry, (-x - cx) / rx) - a
    if richtung and d < 0:
        d += 2 * math.pi
    if not richtung and d > 0:
        d -= 2 * math.pi
    m = max(2, math.ceil(abs(d) / 0.25))
    out = []
    for i in range(1, m + 1):
        u = a + d * i / m
        out.append((mx + c * rx * math.cos(u) - s * ry * math.sin(u), my + s * rx * math.cos(u) + c * ry * math.sin(u)))
    return out


def linienzug(d):
    """Pfad in Teilzüge zerlegen: [(Punkte, geschlossen)]."""
    t = _ZAHL.findall(d)
    zuege, pts, p, start, i, b, letzte = [], [], (0, 0), (0, 0), 0, 'M', None

    def ende(zu):
        if len(pts) > 1:
            zuege.append((pts[:], zu))
    while i < len(t):
        if t[i].isalpha():
            b = t[i]
            i += 1
            if b in 'Zz':
                ende(True)
                pts, p = [start], start
                continue
        g = b.upper()
        v = [float(x) for x in t[i:i + _ANZ[g]]]
        i += _ANZ[g]
        rel = b.islower()
        ox, oy = p if rel else (0, 0)
        if g == 'M':
            ende(False)
            p = start = (v[0] + ox, v[1] + oy)
            pts = [p]
            b = 'l' if rel else 'L'
        elif g == 'L':
            p = (v[0] + ox, v[1] + oy)
            pts.append(p)
        elif g == 'H':
            p = (v[0] + ox, p[1])
            pts.append(p)
        elif g == 'V':
            p = (p[0], v[0] + oy)
            pts.append(p)
        elif g == 'A':
            q = (v[5] + ox, v[6] + oy)
            pts += _bogen(p, abs(v[0]), abs(v[1]), v[2], bool(v[3]), bool(v[4]), q)
            p = q
        else:
            if g == 'T':
                k = [p, (2 * p[0] - letzte[0], 2 * p[1] - letzte[1]) if letzte else p, (v[0] + ox, v[1] + oy)]
            elif g == 'S':
                k = [p, (2 * p[0] - letzte[0], 2 * p[1] - letzte[1]) if letzte else p, (v[0] + ox, v[1] + oy), (v[2] + ox, v[3] + oy)]
            else:
                k = [p] + [(v[j] + ox, v[j + 1] + oy) for j in range(0, len(v), 2)]
            kubisch = len(k) == 4
            m = 8 if kubisch else 6
            for j in range(1, m + 1):
                u, h = j / m, 1 - j / m
                f = (h * h * h, 3 * h * h * u, 3 * h * u * u, u ** 3) if kubisch else (h * h, 2 * h * u, u * u)
                pts.append((sum(a * q[0] for a, q in zip(f, k)), sum(a * q[1] for a, q in zip(f, k))))
            p = k[-1]
        letzte = k[-2] if g in 'QTCS' else None
    ende(False)
    return zuege


def _sauber(pts, eps):
    out = [pts[0]]
    for p in pts[1:]:
        if math.dist(p, out[-1]) > eps:
            out.append(p)
    return out


def _winkel(a, b, c):
    w = math.atan2(c[1] - b[1], c[0] - b[0]) - math.atan2(b[1] - a[1], b[0] - a[0])
    return abs((w + math.pi) % (2 * math.pi) - math.pi)


def _zuege(pts, zu, e):
    """An Ecken trennen: jede Kante ist ein eigener Strich. Rückgabe: (Punkte, freier Anfang, freies Ende)."""
    pts = _sauber(pts, 0.25 * e)
    if zu and len(pts) > 2 and math.dist(pts[0], pts[-1]) <= 0.25 * e:
        pts.pop()
    if len(pts) < 2:
        return
    m = len(pts)
    ecke = [i for i in (range(m) if zu else range(1, m - 1)) if _winkel(pts[i - 1], pts[i], pts[(i + 1) % m]) > 0.62]
    if zu:
        if not ecke:
            # Rundform: ein Strich, der sich am Ende selbst überlappt
            i = max(range(m), key=lambda j: pts[j][0] * 0.4 - pts[j][1])
            r = pts[i:] + pts[:i + 1]
            yield r + pts[i + 1:i + 2], False, False
            return
        for a, b in zip(ecke, ecke[1:] + [ecke[0] + m]):
            yield [pts[j % m] for j in range(a, b + 1)], False, False
    else:
        s = [0] + ecke + [m - 1]
        for j, (a, b) in enumerate(zip(s, s[1:])):
            yield pts[a:b + 1], j == 0, j == len(s) - 2


def _strich(pts, frei_a, frei_b, b, e, ruhe, z):
    """Ein Strich als gefülltes Band; b = Breite, e = Länge eines Bildpunkts in lokalen Einheiten."""
    weg = [0]
    for p, q in zip(pts, pts[1:]):
        weg.append(weg[-1] + math.dist(p, q))
    l = weg[-1]
    if l < 0.3 * e:
        return ''
    # Stützpunkte nach Länge und Krümmung verteilen: enge Bögen bekommen mehr
    kosten = [0]
    for i in range(1, len(pts)):
        dreh = _winkel(*pts[i - 1:i + 2]) if i < len(pts) - 1 else 0
        kosten.append(kosten[-1] + (weg[i] - weg[i - 1]) / (17 * e) + dreh / 0.36)
    m = max(2, math.ceil(kosten[-1]))
    f1, f2, p1, p2 = z.uniform(0.012, 0.03), z.uniform(0.05, 0.09), z.uniform(0, 6.3), z.uniform(0, 6.3)
    li, re, j = [], [], 0
    ueber = b * 0.42
    for i in range(m + 1):
        ko = kosten[-1] * i / m
        while j < len(pts) - 2 and kosten[j + 1] < ko:
            j += 1
        a, c = pts[j], pts[j + 1]
        f = min(1, (ko - kosten[j]) / ((kosten[j + 1] - kosten[j]) or 1))
        s = weg[j] + (weg[j + 1] - weg[j]) * f
        # Richtung über die Nachbarn mitteln, damit das Band in Kurven glatt bleibt
        a0, c0 = (a, c) if f > 0.02 or j == 0 else (pts[j - 1], c)
        r = math.hypot(c0[0] - a0[0], c0[1] - a0[1]) or 1
        tx, ty = (c0[0] - a0[0]) / r, (c0[1] - a0[1]) / r
        x, y = a[0] + (c[0] - a[0]) * f, a[1] + (c[1] - a[1]) * f
        w = 1 + ruhe * (0.3 * math.sin(s / e * f1 * 2 + p1) + 0.13 * math.sin(s / e * f2 * 2 + p2) + z.uniform(-0.08, 0.08))
        w *= 1 + 0.16 * ruhe * abs(tx)
        rand = min(1, l / (30 * e))
        for frei, abst in ((frei_a, s), (frei_b, l - s)):
            zone = min(l * 0.55, (34 if frei else 14) * e) or 1
            q = min(1, abst / zone)
            w *= (0.12 + 0.88 * math.sin(q * math.pi / 2)) if frei else 1 - 0.28 * ruhe * rand * (1 - q)
        zit = 0.45 * e * ruhe * rand * (math.sin(s / e * f2 + p1) + z.uniform(-0.5, 0.5)) * min(1, s / (6 * e), (l - s) / (6 * e))
        h = b * w / 2
        # An Ecken läuft der Strich ein Stück über und wird dabei schmal, statt stumpf zu enden
        if i == 0 and not frei_a:
            li.append((x - tx * ueber - ty * h * 0.45, y - ty * ueber + tx * h * 0.45))
            re.append((x - tx * ueber + ty * h * 0.45, y - ty * ueber - tx * h * 0.45))
        li.append((x - ty * (h + zit), y + tx * (h + zit)))
        re.append((x + ty * (h - zit), y - tx * (h - zit)))
        if i == m and not frei_b:
            li.append((x + tx * ueber - ty * h * 0.45, y + ty * ueber + tx * h * 0.45))
            re.append((x + tx * ueber + ty * h * 0.45, y + ty * ueber - tx * h * 0.45))
    return _band(li + re[::-1], len(li))


def _n(v):
    s = f'{v:.1f}'
    s = s[:-2] if s.endswith('.0') else s
    return {'-0': '0'}.get(s, s).replace('0.', '.', 1) if s.startswith(('0.', '-0.')) else ('0' if s == '-0' else s)


def _band(pts, m):
    """Geschlossenes Band, geglättet: Stützpunkte sind Kontrollpunkte, dazwischen liegen die Mitten."""
    k = len(pts)
    ax, ay = round(pts[0][0], 1), round(pts[0][1], 1)
    d = f'M{_n(ax)} {_n(ay)}'

    def zahl(*v):
        o = ''
        for x in v:
            t = _n(x)
            o += t if not o or t[0] == '-' else ' ' + t
        return o
    for i in range(1, k):
        ecke = i in (m - 1, m) or i == k - 1
        if ecke:
            x, y = pts[i]
            x, y = round(x, 1), round(y, 1)
            d += 'l' + zahl(x - ax, y - ay)
        else:
            q = pts[i + 1]
            letzter = i + 1 in (m - 1, k - 1)
            x, y = q if letzter else ((pts[i][0] + q[0]) / 2, (pts[i][1] + q[1]) / 2)
            x, y = round(x, 1), round(y, 1)
            d += 'q' + zahl(pts[i][0] - ax, pts[i][1] - ay, x - ax, y - ay)
        ax, ay = x, y
    return d + 'z'


def tusche(d, breite, e, ruhe=1.0):
    """Kontur zu Pfad d als gefüllte Tuschelinie."""
    z = random.Random(zlib.crc32(d.encode()))
    return ''.join(_strich(*s, breite, e, ruhe, z) for zug, zu in linienzug(d) for s in _zuege(zug, zu, e))


def federn(d, breite, e, dichte=1.0, licht=(-0.62, -0.78)):
    """Schraffur wie bei Rockplakaten: spitze Striche von der Schattenkante nach innen.

    Nur geschlossene, genügend große Formen; die Länge folgt der Formgröße, die Dichte dem Winkel zum Licht.
    """
    z = random.Random(zlib.crc32(d.encode()) ^ 77)
    o = []
    for pts, zu in linienzug(d):
        if not zu and math.dist(pts[0], pts[-1]) > e:
            continue
        pts = _sauber(pts, 0.25 * e)
        if len(pts) < 4:
            continue
        xs, ys = [p[0] for p in pts], [p[1] for p in pts]
        flaeche = sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(pts, pts[1:] + pts[:1]))
        # Schmale Bänder (Lava, Wege) nicht wie einen Reißverschluss schraffieren
        umfang = sum(math.dist(a, b) for a, b in zip(pts, pts[1:] + pts[:1]))
        klein = min(max(xs) - min(xs), max(ys) - min(ys), 2.4 * abs(flaeche) / umfang)
        if klein < 22 * e:
            continue
        r = 1 if flaeche > 0 else -1
        lang = min(klein * 0.26, 34 * e)
        rest = z.uniform(3, 9) * e
        for a, b in zip(pts, pts[1:] + pts[:1]):
            l = math.dist(a, b)
            if not l:
                continue
            tx, ty = (b[0] - a[0]) / l, (b[1] - a[1]) / l
            nx, ny = ty * r, -tx * r
            schatten = -(nx * licht[0] + ny * licht[1])
            while rest < l:
                if schatten > 0.3 and z.random() < 0.35 + schatten * 0.6:
                    x, y = a[0] + tx * rest, a[1] + ty * rest
                    h = lang * (0.35 + 0.65 * schatten) * z.uniform(0.3, 1)
                    # leicht schräg, damit die Striche nicht wie ein Kamm wirken
                    s = 0.45 + z.uniform(-0.15, 0.2)
                    ix, iy = -nx + tx * s, -ny + ty * s
                    w = breite * z.uniform(0.5, 1.0)
                    kx, ky = x + ix * h * 0.5 + tx * h * 0.06, y + iy * h * 0.5 + ty * h * 0.06
                    o.append(f'M{_n(x - tx * w)} {_n(y - ty * w)}Q{_n(kx)} {_n(ky)} {_n(x + ix * h)} {_n(y + iy * h)}'
                             f'Q{_n(kx + tx * w * 0.5)} {_n(ky + ty * w * 0.5)} {_n(x + tx * w)} {_n(y + ty * w)}z')
                rest += z.uniform(4.5, 9.5) * e / dichte
            rest -= l
    return ''.join(o)


def keile(striche, z):
    """Lichtschnitte wie mit dem Hohleisen: in der Mitte breit, an beiden Enden spitz. striche: (Anfang, Ende, Breite, Biegung)."""
    d = ''
    for a, b, w, bieg in striche:
        dx, dy = b[0] - a[0], b[1] - a[1]
        l = math.hypot(dx, dy) or 1
        nx, ny = -dy / l, dx / l
        t = z.uniform(0.3, 0.6)
        mx, my = a[0] + dx * t + nx * bieg * l, a[1] + dy * t + ny * bieg * l
        d += (f'M{_n(a[0])} {_n(a[1])}Q{_n(mx + nx * w)} {_n(my + ny * w)} {_n(b[0])} {_n(b[1])}'
              f'Q{_n(mx - nx * w)} {_n(my - ny * w)} {_n(a[0])} {_n(a[1])}z')
    return d
