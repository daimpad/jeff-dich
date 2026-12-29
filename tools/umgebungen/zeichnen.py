"""Zeichenhilfen: geschlossene Formen mit einer Kontur wie von Hand getuscht."""

import math
import random

from tusche import federn, keile, tusche

LINIE = '#131211'
GRUND = 3.4
# Schatten dunkeln das Material ab, statt es schwarz zu decken (REGELN.md, Abschnitt 3)
SCHATTEN = 0.5
_lw = [GRUND]
_skala = [1.0]
_unruhe = [1.0]
_nr = [0]
_licht = [True]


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
    if k and ('stroke-' in extra or k > 1.7 or (linie != LINIE and fuell == 'none' and k > 1)):
        # Rohre, Seile und Muster behalten eine gleichmäßige Stärke
        return f'<path fill="{fuell}" stroke="{linie}" stroke-width="{lw(k)}"{extra} d="{d}"/>'
    o = f'<path fill="{fuell}"{extra} d="{d}"/>' if fuell != 'none' or not k else ''
    if k >= 0.8 and fuell.startswith('#') and _licht[-1] and not extra:
        o += modellierung(d, fuell)
    if k:
        o += f'<path fill="{linie}"{extra} d="{tusche(d, lw(k) * 1.12, _lw[-1] / GRUND, 0.45 + 0.55 * min(1.3, _unruhe[-1]))}"/>'
    return o


def mische(a, b, t):
    """Zwei Hexfarben mischen."""
    return '#' + ''.join(f'{round(int(a[i:i + 2], 16) * (1 - t) + int(b[i:i + 2], 16) * t):02X}' for i in (1, 3, 5))


def mischton(a, b, t):
    """Deckender Mischton, den stimmung.py erst nach dem Abstimmen beider Farben ausrechnet."""
    return f'misch:{a}:{b}:{t}'


def schattenton(f):
    """Schatten auf einem Material: deckender, dunklerer Ton derselben Farbe."""
    return mischton(f, LINIE, SCHATTEN)


def modellierung(d, fuell):
    """Schwarze Schattenkeile rechts unten, feine Lichtschnitte links oben."""
    e = _lw[-1] / GRUND
    hell = federn(d, lw(0.5), e, 0.55, (0.62, 0.78))
    dunkel = federn(d, lw(1.0), e, 0.4)
    return (f'<path fill="{mische(fuell, "#D8CC9E", 0.38)}" d="{hell}"/>' if hell else '') + (f'<path fill="{schattenton(fuell)}" d="{dunkel}"/>' if dunkel else '')


def ohne_licht(fn, *a, **kw):
    """Ohne automatische Modellierung zeichnen (für von Hand schraffierte Motive)."""
    _licht.append(False)
    o = fn(*a, **kw)
    _licht.pop()
    return o


def schnitte(striche, farbe, z, deck=1.0):
    """Lichtschnitte als eine Fläche; striche: (Anfang, Ende, Breite, Biegung)."""
    o = f' fill-opacity="{deck}"' if deck < 1 else ''
    return f'<path fill="{farbe}"{o} d="{keile(striche, z)}"/>'


def schraffur(d, k=0.8, dichte=1.0):
    """Schraffur an den Schattenkanten einer geschlossenen Form."""
    return f'<path fill="{LINIE}" d="{federn(d, lw(k), _lw[-1] / GRUND, dichte)}"/>'


def _zufall(*werte):
    """Fester Zufallswert (-1 … 1) je Ort: gleiche Ecken und Kanten verformen sich überall gleich."""
    h = 2166136261
    for w in werte:
        h = ((h ^ (int(round(w * 4)) & 0xFFFFFFFF)) * 16777619) & 0xFFFFFFFF
        h ^= h >> 13
    return (h % 2001) / 1000 - 1


def hand(pts, zu=True):
    """Vieleck wie von Hand gezogen: Ecken leicht versetzt, Kanten leicht gebogen."""
    a = _unruhe[-1]
    if not a:
        return 'M' + 'L'.join(pt(p) for p in pts) + ('Z' if zu else '')
    q = [(x + a * _zufall(x, y, 1), y + a * _zufall(x, y, 2)) for x, y in pts]
    d = 'M' + pt(q[0])
    for i in range(len(q) if zu else len(q) - 1):
        j = (i + 1) % len(q)
        (x1, y1), (x2, y2) = q[i], q[j]
        l = math.dist(q[i], q[j])
        u, v = sorted((pts[i], pts[j]))
        b = min(l * 0.03, a * 3) * _zufall(*u, *v)
        r = 1 if u == pts[i] else -1
        if l < 1:
            d += 'L' + pt(q[j])
            continue
        d += f'Q{n((x1 + x2) / 2 - (y2 - y1) / l * b * r)} {n((y1 + y2) / 2 + (x2 - x1) / l * b * r)} {pt(q[j])}'
    return d + ('Z' if zu else '')


def poly(pts, fuell='none', k=1.0, zu=True, **kw):
    return pfad(hand(pts, zu), fuell, k, **kw)


def klecks_punkte(x, y, r, z, m=9, streu=0.1):
    return [(x + math.cos(2 * math.pi * i / m) * r * (1 + z.uniform(-streu, streu)),
             y + math.sin(2 * math.pi * i / m) * r * (1 + z.uniform(-streu, streu))) for i in range(m)]


def klecks(x, y, r, z, m=9, streu=0.1):
    """Unregelmäßig runde Form."""
    return rund(klecks_punkte(x, y, r, z, m, streu), True)


def vergroessert(kl, b, dx, dy):
    """Klecks (x, y, Punkte) um b nach außen gesetzt und verschoben."""
    x, y, pts = kl
    out = []
    for a, c in pts:
        r = math.dist((a, c), (x, y)) or 1
        out.append((a + (a - x) / r * b + dx, c + (c - y) / r * b + dy))
    return rund(out, True)


def ballung(kreise, fuell, z, k=1.0, schatten=None, falten=0.35, licht='#D8CC9E'):
    """Wolke oder Laub aus vielen Ballen mit einer gemeinsamen Außenkontur und einzelnen Innenbögen."""
    punkte = [(x, y, klecks_punkte(x, y, r, z, 9, 0.07)) for x, y, r in kreise]
    alle = ''.join(rund(q, True) for _, _, q in punkte)
    # Kontur: dieselben Ballen etwas größer und leicht nach unten rechts versetzt, je Ballen verschieden kräftig
    b = lw(k)
    aussen = ''.join(vergroessert(kl, b * z.uniform(0.75, 1.35), b * 0.22, b * 0.3) for kl in punkte)
    o = f'<path fill="{LINIE}" d="{aussen}"/><path fill="{fuell}" d="{alle}"/>'
    innen = ''
    e = _lw[-1] / GRUND
    if _licht[-1]:
        hell, dunkel = [], []
        for x, y, r in kreise:
            if r < 8 * e:
                continue
            for _ in range(max(2, int(r / (5 * e)))):
                for liste, w0 in ((hell, 3.93), (dunkel, 0.79)):
                    w = w0 + z.uniform(-0.75, 0.75)
                    a = (x + math.cos(w) * r * 0.97, y + math.sin(w) * r * 0.97)
                    l = r * z.uniform(0.25, 0.6)
                    v = w + math.pi + z.uniform(0.35, 0.8)
                    liste.append((a, (a[0] + math.cos(v) * l, a[1] + math.sin(v) * l), z.uniform(1.0, 2.2) * e, 0.12))
    if schatten:
        mx = sum(q[0] for q in kreise) / len(kreise)
        my = sum(q[1] for q in kreise) / len(kreise)
        unten = [(x + r * 0.3, y + r * 0.35, r) for x, y, r in kreise if (x - mx) * 0.8 + (y - my) > r * 0.15]
        innen = f'<path fill="{schatten}" d="' + ''.join(klecks(x, y, r, z, 8) for x, y, r in unten) + '"/>'
    if _licht[-1] and hell:
        innen += schnitte(hell, mische(fuell, licht, 0.3 if licht == '#D8CC9E' else 0.75), z) + schnitte(dunkel, LINIE, z)
    for x, y, r in kreise:
        if z.random() < falten:
            w = z.uniform(3.3, 4.9)
            r2 = r * 0.86
            w2 = w + z.uniform(0.8, 1.3)
            a, b = ((x + math.cos(s) * r2, y + math.sin(s) * r2) for s in (w, w2))
            innen += pfad(f'M{pt(a)}A{n(r2)} {n(r2)} 0 0 1 {pt(b)}', 'none', k * 0.65)
    return o + (maske(alle, innen) if innen else '')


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
    """Freihändig gezogener Kreis oder Ellipse."""
    ry = ry or r
    if not k and max(r, ry) * _skala[-1] < 4:
        return f'<ellipse cx="{n(x)}" cy="{n(y)}" rx="{n(r)}" ry="{n(ry)}" fill="{fuell}"/>'
    a = min(0.035 * max(r, ry), 1.6 / _skala[-1]) * _unruhe[-1]
    m = 8
    pts = [(x + math.cos(w) * (r + a * _zufall(x, y, r, i)), y + math.sin(w) * (ry + a * _zufall(x, y, r, i + 20)))
           for i, w in ((i, 2 * math.pi * i / m) for i in range(m))]
    return pfad(rund(pts, True), fuell, k, linie=linie)


def rechteck(x, y, b, h, fuell='none', k=1.0, r=0):
    if not r:
        return poly([(x, y), (x + b, y), (x + b, y + h), (x, y + h)], fuell, k)
    q = min(r, b / 2, h / 2)
    a = _unruhe[-1] * 0.7

    def e(px, py, i):
        return (px + a * _zufall(x, y, b, i), py + a * _zufall(x, y, h, i + 9))
    ecken = [(x, y + q, x, y, x + q, y), (x + b - q, y, x + b, y, x + b, y + q),
             (x + b, y + h - q, x + b, y + h, x + b - q, y + h), (x + q, y + h, x, y + h, x, y + h - q)]
    d = ''
    for i, (x1, y1, xe, ye, x2, y2) in enumerate(ecken):
        d += ('L' if i else 'M') + pt(e(x1, y1, i)) + f'Q{pt((xe, ye))} {pt(e(x2, y2, i + 4))}'
    return pfad(d + 'Z', fuell, k)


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


def setze(fn, x, y, s=1.0, k=1.0, spiegeln=False, name=None, unruhe=1.0, **kw):
    """Objekt (Nullpunkt = Standpunkt) platzieren; die Kontur bleibt trotz Skalierung gleich stark."""
    _skala.append(_skala[-1] * s)
    _unruhe.append(unruhe)
    _lw.append(GRUND * k / _skala[-1])
    inhalt = fn(**kw)
    _lw.pop()
    _skala.pop()
    _unruhe.pop()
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


def technik(fn):
    """Technisches Gerät nur leicht verformen."""
    def g(*a, **kw):
        _unruhe.append(0.45)
        o = fn(*a, **kw)
        _unruhe.pop()
        return o
    g.__doc__ = fn.__doc__
    return g
