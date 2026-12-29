"""Bretter, Latten und Balken in der Strichstärke der Figuren. Nullpunkt = Mitte des Holzes, damit es sich um die Mitte dreht."""

import einrichtung as ein
from fein import eckig, einzeln, ellipse, schnitte, stoff, weich, zufall

# Obere Kante der Zaunlatten: links, Spitze (Anteil der Breite), rechts, in Einheiten der Zeichnung
KOPF = {1: (20, 0.4, 44), 2: (52, 0.62, 12), 3: (8, 0.28, 60), 4: (40, 0.5, 30)}


def _nagel(x, y, r=13):
    return stoff(weich(ellipse(x, y, r, r, m=8, a=1)), ein.EISEN, ein.EISEN2, None, 4, 0.4, dicht=0, roh=0)


def _holz(pts, seed, naegel=(), schatten=30):
    """Vieleck im Uhrzeigersinn ab links oben: ruhiger Schattenstreifen, drei lange Maserstriche, ein Riss von der Kante."""
    z = zufall(seed, len(pts), 7)
    xs, ys = [p[0] for p in pts], [p[1] for p in pts]
    x0, x1, y0, y1 = min(xs), max(xs), min(ys), max(ys)
    lang = x1 - x0 > y1 - y0
    a, b, u, v = (x0, x1, y0, y1) if lang else (y0, y1, x0, x1)
    ort = (lambda p, q: (p, q)) if lang else (lambda p, q: (q, p))
    st = []
    for j in range(3):
        q = u + (v - u) * (0.24 + 0.24 * j + z.uniform(-0.05, 0.05))
        p = a + (b - a) * z.uniform(0.12, 0.45)
        st.append((ort(p, q), ort(p + (b - a) * z.uniform(0.24, 0.42), q + z.uniform(-6, 6)), z.uniform(5, 8), z.uniform(-0.008, 0.008)))
    hell = [(ort(p := a + (b - a) * z.uniform(0.1, 0.6), u + 26), ort(p + (b - a) * 0.22, u + 25), 6, 0)]
    riss = [(ort(b - 14, u + (v - u) * 0.6), ort(b - (b - a) * 0.11, u + (v - u) * 0.56), 7, 0.01)]
    o = stoff(eckig(pts), ein.HOLZ, ein.HOLZ2, None, schatten, tief=ein.HOLZ3, innen=schnitte(st + riss, ein.HOLZ3) + schnitte(hell, ein.HOLZ_L), dicht=0)
    return o + ''.join(_nagel(*q) for q in naegel)


def zaunlatte(art=1):
    """Zaunlatte, schief abgesägt. 60 breit, 385 hoch."""
    li, sp, re = KOPF[art]
    return _holz([(-118, -770 + li), (-120 + 240 * sp, -790), (120, -770 + re), (116, 770), (-120, 764)], art, [(-16, -400), (-20 + 8 * art, 398)])


def brett(laenge, breite, seed=1, naegel=True):
    """Liegendes Brett; Maße in Einheiten der Szene."""
    l, b = laenge * 2, breite * 2
    q = zufall(seed, 3)
    e = lambda: q.uniform(-10, 10)
    pts = [(-l + e(), -b), (l - 26 + e(), -b + e() * 0.4), (l + e(), b * 0.3), (l - 12 + e(), b), (-l + 8 + e(), b + e() * 0.4)]
    return _holz(pts, seed + 20, [(-l * 0.55, -b * 0.1), (l * 0.52, b * 0.05)] if naegel else (), min(30, b * 0.5))


# name: (Funktion, viewBox)
HOLZTEILE = {
    **{f'zaunlatte{a if a > 1 else ""}': (lambda p, a=a: einzeln(zaunlatte, 0.25, art=a), (-38, -206, 76, 408)) for a in KOPF},
    'brett': (lambda p: einzeln(brett, 0.25, laenge=460, breite=54, seed=1), (-240, -36, 480, 72)),
    'brett_lang': (lambda p: einzeln(brett, 0.25, laenge=780, breite=58, seed=2), (-400, -38, 800, 76)),
    'balken': (lambda p: einzeln(brett, 0.25, laenge=600, breite=30, seed=3, naegel=False), (-310, -24, 620, 48)),
    'bohle': (lambda p: einzeln(brett, 0.25, laenge=600, breite=34, seed=5, naegel=False), (-310, -26, 620, 52)),
}
