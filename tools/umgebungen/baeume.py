"""Bäume: Fichte und Laubbaum. Nullpunkt ist der Standpunkt (unten Mitte), h die Höhe.

Laub und Nadeln entstehen aus Blattspitzen und hängenden Zweigen am Rand jeder Lage, nicht aus Vielecken. Licht und Schatten sind je
Material drei deckende Töne mit ruhiger Kante. Tusche bleibt der schlanken Kontur vorbehalten. Kleine Bäume bekommen weniger Spitzen.
"""

import math
import re

from bewegung import rege
from rock import ein, fl, lw, schn, zug
from zeichnen import LINIE, maske, mische, pt, strom, wuerfel

MOND = '#B9C68A'


def _abgestimmt(o):
    """Die Mischtöne stammen aus der Palette der Tageszeit: `stimmung.faerben()` soll sie nicht noch einmal dämpfen."""
    return re.sub(r'"(#[0-9A-F]{6})"', lambda m: m[0] if m[1] == LINIE else f'"fertig:{m[1]}"', o)


def _klein(h):
    """0 für einen großen Baum, 1 für einen fernen: Der bekommt eine dünnere Kontur und hellere Töne, sonst wird der Wald schwarz."""
    return max(0.0, min(1.0, (125 - h / ein()) / 60))


def _rand(d, f, k):
    """Fläche mit schlanker Kontur in einem Pfad: Der Rand ist schon unruhig genug und bleibt so klein als Datei."""
    return f'<path fill="{f}" stroke="{LINIE}" stroke-width="{lw(k)}" stroke-linejoin="round" d="{d}"/>'


def _toene(grund, tief, fern):
    """Schatten, Grundton, Licht und Kante eines Materials."""
    return mische(mische(tief, LINIE, 0.12), grund, 0.35 * fern), mische(grund, tief, 0.35 * (1 - fern)), mische(grund, MOND, 0.2 + 0.05 * fern), mische(grund, MOND, 0.5)


# --- Fichte ----------------------------------------------------------------

def _zweig(x, y, s, w, dick, z, m):
    """Eine Hälfte einer Astlage: oben geschwungen, unten hängen Zweigspitzen herab. Rückgabe: Bézierstücke von der Mitte zur Mitte."""
    fall = dick * z.uniform(0.75, 1.1)
    spitze = (x + s * w, y + fall * 0.5)
    o = f'Q{pt((x + s * w * 0.42, y - dick * 0.12))} {pt(spitze)}'
    a = spitze
    for i in range(1, m + 1):
        t = 1 - i / m
        innen = (x + s * w * t * 0.94, y + fall * (0.42 + 0.3 * (1 - t)) + dick * z.uniform(-0.1, 0.04))
        lang = dick * z.uniform(0.3, 0.62) * (0.7 + 0.5 * (1 - t))
        tief = ((a[0] + innen[0]) / 2 + s * w * z.uniform(0.02, 0.09), max(a[1], innen[1]) + lang)
        if i > 1:
            o += f'Q{pt((a[0] + s * w * 0.015, a[1] + lang * 0.65))} {pt(tief)}'
        o += f'Q{pt((tief[0] - s * w * 0.06, innen[1] + lang * 0.25))} {pt(innen)}'
        a = innen
    return o


def fichte(p, h=120, seed=1):
    """Wetterfichte: hängende Astlagen übereinander, jede wirft einen ruhigen Schatten auf die nächste; Licht von links."""
    z, e = wuerfel(seed * 101 + round(h)), ein()
    lagen = 7 if h / e < 75 else 9 if h / e < 110 else 11
    m = 3 if h / e < 75 else 4 if h / e < 110 else 5
    nei = z.uniform(-0.035, 0.035) * h
    schatten, grund, hell, kante = _toene(p['wald'], p['wald2'], _klein(h))
    stamm = strom([(0, h * 0.015), (h * 0.004, -h * 0.1), (nei * 0.3, -h * 0.5), (nei, -h * 0.98)], [h * 0.062, h * 0.042, h * 0.028, h * 0.006])
    wurzeln = ''.join(strom([(0, -h * 0.035), (s * h * 0.024, -h * 0.008), (s * h * 0.055, h * 0.012)], [h * 0.03, h * 0.022, h * 0.004]) for s in (-1, 1))
    o = fl(stamm + wurzeln, p['stamm']) + schn([((-h * 0.014, -h * 0.005), (-h * 0.008, -h * 0.1), h * 0.007)], mische(p['stamm'], MOND, 0.35)) + zug(stamm, 0.5)
    for i in range(lagen):
        t = 1 - i / lagen  # von unten nach oben
        y = -h * (1 - 0.86 * t)
        x, dick = nei * (1 - t), h * (0.052 + 0.062 * t)
        w = [h * (0.018 + 0.255 * t ** 0.9) * z.uniform(0.78, 1.12) for _ in (0, 1)]
        gipfel = (x + nei * 0.06, y - dick * (1.25 if i < lagen - 1 else 1.7))
        zust = z.getstate()
        links = f'M{pt(gipfel)}Q{pt((x - w[0] * 0.12, y - dick * 0.2))} {pt((x - w[0] * 0.2, y - dick * 0.05))}' + _zweig(x, y, -1, w[0], dick, z, m) + 'Z'
        z.setstate(zust)
        rechts = f'M{pt(gipfel)}Q{pt((x + w[1] * 0.12, y - dick * 0.2))} {pt((x + w[1] * 0.2, y - dick * 0.05))}' + _zweig(x, y, 1, w[1], dick, z, m) + 'Z'
        lage = _rand(links + rechts, schatten, 1.0 - 0.6 * _klein(h)) + fl(links, grund)
        lage += fl(f'M{pt((x, y - dick * 0.9))}L{pt((x + lw(0.8), y - dick * 0.7))}L{pt((x + lw(0.8), y + dick * 0.72))}L{pt((x, y + dick * 0.72))}Z', schatten)  # Naht in der Mitte
        # Schatten der oberen Lage, danach Licht auf den Ästen links und ein Streiflicht rechts
        if i < lagen - 1:
            b = [q * 0.62 for q in w]
            lage += fl(f'M{pt((x, y - dick * 1.1))}Q{pt((x - b[0] * 0.5, y - dick * 0.35))} {pt((x - b[0], y + dick * 0.22))}Q{pt((x - b[0] * 0.4, y + dick * 0.3))} {pt((x, y + dick * 0.62))}Z', schatten)
        licht = [((x - w[0] * a, y + dick * (0.02 + 0.3 * a)), (x - w[0] * (a + z.uniform(0.2, 0.3)), y + dick * (0.3 + 0.36 * a)), h * 0.008, -0.1) for a in ((0.62, 0.36) if m < 5 else (0.68, 0.48, 0.28))]
        lage += schn(licht, hell) + schn([((x - w[0] * 0.42, y - dick * 0.02), (x - w[0] * 0.94, y + dick * 0.36), h * 0.0065, -0.09)], kante)
        if i % 2 and m > 3:
            lage += schn([((x + w[1] * 0.4, y + dick * 0.08), (x + w[1] * 0.86, y + dick * 0.4), h * 0.006, 0.09)], grund)
        o += lage
    return _abgestimmt(o)


# --- Laubbaum --------------------------------------------------------------

def _laubrand(x, y, rx, ry, z, m):
    """Umriss eines Laubbüschels: Blatt neben Blatt, jedes mit eigener Länge und Neigung, unten hängend."""
    v, o, basis = z.uniform(0, 1), '', []
    for i in range(m):
        w = (i + v + z.uniform(-0.22, 0.22)) * math.tau / m
        f = z.uniform(0.84, 0.98)
        basis.append((w, x + math.cos(w) * rx * f, y + math.sin(w) * ry * f))
    for i, (w, bx, by) in enumerate(basis):
        w2, cx, cy = basis[(i + 1) % m]
        w2 += math.tau if w2 < w else 0
        mi, lang = (w + w2) / 2 + z.uniform(-0.12, 0.3), z.uniform(0.1, 0.3) * (1.25 if i % 3 == 0 else 0.8)
        r = 1 + lang
        sx, sy = x + math.cos(mi) * rx * r, y + math.sin(mi) * ry * r + lang * ry * 0.35
        bauch = 0.98 + lang * 0.55
        o += ('' if i else f'M{pt((bx, by))}') + f'Q{pt((x + math.cos(w + 0.02) * rx * bauch, y + math.sin(w + 0.02) * ry * bauch))} {pt((sx, sy))}'
        o += f'Q{pt((x + math.cos(w2) * rx * bauch, y + math.sin(w2) * ry * bauch))} {pt((cx, cy))}'
    return o + 'Z'


def _blatt(x, y, w, l):
    """Einzelnes, spitzes Blatt."""
    dx, dy = math.cos(w) * l, math.sin(w) * l
    return f'M{pt((x, y))}Q{pt((x + dx * 0.45 - dy * 0.3, y + dy * 0.45 + dx * 0.3))} {pt((x + dx, y + dy))}Q{pt((x + dx * 0.5 + dy * 0.26, y + dy * 0.5 - dx * 0.26))} {pt((x, y))}Z'


def laubbaum(p, h=130, seed=1):
    """Alte Hutebuche: gedrehter Stamm, sichtbares Astwerk, darüber lockere Laubbüschel mit Lücken; Licht von links oben."""
    z, e = wuerfel(seed * 57 + 3), ein()
    fein = h / e > 100
    m = 26 if fein else 17
    q = h * z.uniform(-0.04, 0.04)
    schatten, grund, hell, kante = _toene(p['laub'], p['laub2'], _klein(h))
    # Büschel: (x, y, Halbachsen) von hinten nach vorn, bewusst ungleich groß
    plan = [
        (-0.03, -0.87, 0.18, 0.13), (0.19, -0.81, 0.16, 0.125), (-0.23, -0.79, 0.16, 0.12), (0.34, -0.65, 0.13, 0.115), (-0.36, -0.63, 0.13, 0.105),
        (0.26, -0.52, 0.13, 0.085), (-0.24, -0.51, 0.14, 0.085), (0.1, -0.7, 0.18, 0.145), (-0.15, -0.65, 0.17, 0.135), (0.25, -0.62, 0.11, 0.095),
    ]
    kr = [(q + h * (a + z.uniform(-0.025, 0.025)), h * (b + z.uniform(-0.02, 0.02)), h * c * z.uniform(0.92, 1.1), h * d * z.uniform(0.92, 1.12)) for a, b, c, d in plan]
    # Astwerk: jeder Ast läuft in ein Büschel
    gabel = (q * 0.6, -h * 0.34)
    aeste = ''
    for i, (x, y, rx, ry) in enumerate(kr[:7]):
        mx, my = gabel[0] + (x - gabel[0]) * 0.45, gabel[1] + (y - gabel[1]) * (0.62 if abs(x - q) < h * 0.25 else 0.5) + h * 0.015
        aeste += strom([(gabel[0] + (x - gabel[0]) * 0.02, gabel[1] + h * 0.05), (mx, my), (x + (x - mx) * 0.12, y + ry * 0.2)], [h * 0.06, h * (0.034 if i > 2 else 0.028), h * 0.008])
        if fein:
            aeste += strom([(mx, my), ((mx + x) / 2 + h * 0.03, (my + y) / 2 + h * 0.03), (x + h * z.uniform(0.05, 0.1), y + ry * z.uniform(0.5, 0.9))], [h * 0.02, h * 0.012, h * 0.004])
    stamm = strom([(h * 0.004, h * 0.012), (-h * 0.012, -h * 0.07), (h * 0.012 + q * 0.2, -h * 0.17), (q * 0.4 - h * 0.006, -h * 0.27), (gabel[0], gabel[1] - h * 0.05)], [h * 0.15, h * 0.098, h * 0.088, h * 0.092, h * 0.075])
    wurzeln = ''.join(strom([(a * h * 0.25, -h * 0.05), (a * h * 0.62, -h * 0.012), (a * h, h * b)], [h * 0.05, h * 0.032, h * 0.005]) for a, b in ((-0.17, 0.012), (0.18, 0.016), (-0.07, 0.026), (0.09, 0.028)))
    holz, holz2, holz3 = p['stamm'], mische(p['stamm'], LINIE, 0.45), mische(p['stamm'], '#C08A5A', 0.45)
    alles = aeste + wurzeln + stamm
    o = zug(alles, 1.1) + fl(alles, holz)
    dunkel = strom([(h * 0.05, h * 0.01), (h * 0.024, -h * 0.07), (h * 0.046 + q * 0.2, -h * 0.17), (q * 0.4 + h * 0.034, -h * 0.27), (gabel[0] + h * 0.04, gabel[1] - h * 0.04)], [h * 0.07, h * 0.042, h * 0.034, h * 0.03, h * 0.002])
    rinde, tief = [], []
    for i in range(7 if fein else 4):
        x, y0 = h * (-0.046 + i * (0.011 if fein else 0.018)), -h * z.uniform(0.0, 0.1)
        y1 = y0 - h * z.uniform(0.1, 0.2)
        (rinde if i % 2 == 0 else tief).append(((x, y0), (x + q * 0.2 + h * z.uniform(-0.004, 0.012), y1), h * 0.006, z.uniform(-0.09, 0.09)))
    o += maske(stamm + wurzeln, fl(dunkel, holz2)) + schn(rinde, holz3) + schn(tief, holz2)
    if fein:
        o += fl(_blatt(h * 0.002, -h * 0.225, math.pi / 2 + 0.2, h * 0.05), LINIE)
    for i, (x, y, rx, ry) in enumerate(kr):
        hinten = i < 3 or i in (5, 6)
        rand = _laubrand(x, y, rx, ry, z, m)
        b = _rand(rand, schatten, 0.8 - 0.45 * _klein(h))
        b += fl(_laubrand(x - rx * 0.09, y - ry * 0.14, rx * 0.84, ry * 0.8, z, round(m * 0.85)), mische(grund, schatten, 0.45) if hinten else grund)
        if not hinten or fein:
            b += fl(_laubrand(x - rx * 0.26, y - ry * 0.36, rx * 0.5, ry * 0.42, z, round(m * 0.6)), mische(hell, grund, 0.55) if hinten else hell)
        # Wenige einzelne Blätter: hell im Licht, dunkel in der Tiefe
        d, l = '', ''
        for _ in range(5 if fein else 2):
            w, r = z.uniform(3.3, 5.2), z.uniform(0.25, 0.8)
            l += _blatt(x + math.cos(w) * rx * r, y + math.sin(w) * ry * r, z.uniform(0.2, 1.4), h * z.uniform(0.018, 0.028))
            w, r = z.uniform(-0.3, 1.9), z.uniform(0.2, 0.7)
            d += _blatt(x + math.cos(w) * rx * r, y + math.sin(w) * ry * r, z.uniform(0.3, 1.8), h * z.uniform(0.02, 0.032))
        b += fl(d, schatten) + fl(l, mische(kante, grund, 0.4) if hinten else kante)
        o += rege('schaukeln', b, i * 0.83, um=(q, -h * 0.4), grad=1.3, name='laub')
    return _abgestimmt(o)
