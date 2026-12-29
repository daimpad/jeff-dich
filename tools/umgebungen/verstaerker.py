"""Verstärker mit Box, vom Touren gezeichnet: Röhren glühen hinter dem Schlitz, ein Lautsprecher ist mit Klebeband geflickt.

2,5 Einheiten = eine Einheit der Szene. Nullpunkt = linke untere Ecke der Front, 355 breit.
"""

import math

from bewegung import teil
from einrichtung import niete
from fein import eckig, ellipse, fl, glatt, maske, schnitte, sichtbar, stoff, strang, weich, zitter, zug
from festplatz import membran
from zeichnen import rund

BEZUG, BEZUG2, BEZUG_L = '#2C3234', '#191E20', '#59666A'
DECKEL, DECKEL2 = '#3D4649', '#272E30'
SEITE, SEITE2 = '#1C2123', '#101415'
TUCH, TUCH_L = '#171C1E', '#30393C'
SCHWARZ = '#0D1011'
KEDER = '#C4B68E'
BLECH, BLECH2, BLECH_L = '#8D989A', '#59656A', '#CBD2CE'
MESSING, MESSING2, MESSING_L = '#B88E3E', '#82602A', '#E8C878'
KNOPF, KNOPF2, KNOPF_L = '#231D1A', '#14100E', '#E9DFC0'
BAND, BAND2, BAND_L = '#A3ABA8', '#737D7C', '#D3D8D2'
HORN, HORN2 = '#E2D8BA', '#A79A76'
ROEHRE, ROEHRE2, ROEHRE_L, DRAHT = '#C4551F', '#6B2A17', '#F2A53A', '#FBE3A0'
AUFKLEBER = ('#C8323C', '#E08A2C', '#E6C545', '#4E9A57', '#3E6FA8', '#7C4C9A')

B, TX, TY = 355, 74, -44  # Breite der Front, Flucht der Seite nach hinten


def _kiste(y0, y1, seed, aus=0):
    """Mit Kunstleder bezogene Kiste: Deckel, Seite und Front mit runden, abgestoßenen Ecken."""
    l, r = -aus, B + aus
    o = stoff(rund(zitter([(r - 8, y1 + 4), (r + TX - 4, y1 + TY + 2), (r + TX + 2, y1 + TY + 16), (r + TX, y0 + TY - 14), (r + TX - 6, y0 + TY), (r - 6, y0 - 2)], 1.6, seed), True), SEITE, SEITE2, None, 14, 1, dicht=0.5)
    o += stoff(eckig(zitter([(l + 8, y1 + 8), (l + TX - 2, y1 + TY + 2), (r + TX - 6, y1 + TY), (r - 4, y1 + 8)], 1.8, seed + 1)), DECKEL, DECKEL2, None, 5, 1, dicht=0.3)
    e = 15
    d = weich(glatt([(l + e, y1), ((l + r) / 2, y1 + 3), (r - e, y1 - 1), (r - 2, y1 + e), (r + 1, (y0 + y1) / 2), (r - 1, y0 - e), (r - e, y0), ((l + r) / 2, y0 - 2), (l + e, y0 + 1), (l, y0 - e), (l - 2, (y0 + y1) / 2), (l + 1, y1 + e), (l + e, y1)], 4)[:-1], 0.7, seed)
    # Schrammen: wenige, lange, dazu blanke Kanten
    i = schnitte([((l + 20, y1 + 7), (l + B * 0.56, y1 + 8), 2.6, 0), ((r - 90, y1 + 8), (r - 26, y1 + 7), 2.2, 0), ((l + 6, y0 - 30), (l + 7, y0 - 92), 2.4, 0), ((r - 60, y0 - 9), (r - 16, y0 - 14), 2.2, 0.03)], BEZUG_L)
    return o + stoff(d, BEZUG, BEZUG2, None, 10, 1.15, innen=i, dicht=0.35)


def _schraube(x, y):
    return fl(weich(ellipse(x, y, 6, 6, m=5, a=0.6)), SCHWARZ) + fl(weich(ellipse(x, y, 3.4, 3.4, m=5, a=0.5)), BLECH_L) if sichtbar(1.6) else ''


def _ecke(x, y, a, b):
    """Stahlkappe auf einer Ecke, verbeult; a/b = Richtung nach innen."""
    d = rund(zitter([(x - a * 5, y - b * 5), (x + a * 22, y - b * 5), (x + a * 42, y - b * 1), (x + a * 34, y + b * 9), (x + a * 17, y + b * 15), (x + a * 10, y + b * 34), (x, y + b * 42), (x - a * 5, y + b * 20)], 1.4, round(x + y)), True)
    return stoff(d, BLECH, BLECH2, None, 5, 0.8, innen=schnitte([((x + a * 2, y + b * 2), (x + a * 24, y + b * 1), 2, 0)], BLECH_L), dicht=0) + niete(x + a * 9, y + b * 9, 4.6)


def _band(a, b, w, seed):
    """Streifen Gewebeband mit gerissenen Enden."""
    dx, dy = b[0] - a[0], b[1] - a[1]
    l = math.hypot(dx, dy)
    ux, uy = dx / l, dy / l
    nx, ny = -uy * w / 2, ux * w / 2

    def p(t, s):
        return (a[0] + ux * t + nx * s, a[1] + uy * t + ny * s)
    d = eckig(zitter([p(0, -1), p(l * 0.5, -1.05), p(l, -1), p(l - 7, -0.5), p(l + 3, 0), p(l - 5, 0.5), p(l, 1), p(l * 0.45, 0.95), p(0, 1), p(6, 0.4), p(-3, 0), p(5, -0.5)], 0.9, seed))
    return stoff(d, BAND, BAND2, None, 4, 0.7, innen=schnitte([(p(l * 0.14, -0.45), p(l * 0.62, -0.5), 1.8, 0), (p(l * 0.5, 0.3), p(l * 0.86, 0.35), 1.6, 0)], BAND_L), dicht=0.2)


def _knopf(x, y, w):
    """Zeigerknopf, jeder steht anders."""
    c, s = math.cos(w), math.sin(w)

    def p(u, v):
        return (x + c * u - s * v, y + s * u + c * v)
    o = stoff(weich(ellipse(x, y, 13, 12.4, m=10, a=0.7, seed=round(x))), KNOPF, KNOPF2, None, 3, 0.7, dicht=0, roh=0)
    o += stoff(rund([p(-13, -5), p(4, -5.4), p(19, -1.8), p(19, 1.8), p(4, 5.4), p(-13, 5)], True), KNOPF, KNOPF2, None, 2, 0.55, dicht=0, roh=0)
    return o + schnitte([(p(3, 0), p(17, 0), 1.6, 0)], KNOPF_L)


def _roehre(x, y, h, seed):
    """Glühende Röhre: Kolben, heller Kern, Draht."""
    d = weich([(x - 11, y), (x - 13, y - h * 0.5), (x - 9, y - h * 0.84), (x, y - h), (x + 9, y - h * 0.86), (x + 13, y - h * 0.5), (x + 11, y)], 0.8, seed)
    kern = weich([(x - 6, y - 4), (x - 7, y - h * 0.5), (x, y - h * 0.8), (x + 6, y - h * 0.5), (x + 6, y - 4)], 0.8, seed + 1)
    return stoff(d, ROEHRE, ROEHRE2, None, 4, 0.55, innen=fl(kern, ROEHRE_L) + schnitte([((x - 1, y - 5), (x + 1, y - h * 0.66), 2.4, 0.05)], DRAHT), dicht=0, roh=0)


def box(h=350):
    o = _kiste(0, -h, 3)
    # Griffmulde an der Seite
    x, y = B + 37, -h * 0.55
    o += stoff(rund([(x - 13, y - 28), (x + 13, y - 43), (x + 14, y + 20), (x - 12, y + 34)], True), SEITE2, SEITE2, None, 3, 0.7, dicht=0) + schnitte([((x - 1, y - 28), (x + 1, y + 18), 5, 0.04)], BLECH)
    rahmen = eckig(zitter([(24, -h + 26), (B - 25, -h + 24), (B - 23, -26), (25, -24)], 2, 5))
    faden = ''.join(f'M{a} {-h}l{h * 0.5:g} {h}h2.4l{-h * 0.5:g} {-h}Z' for a in range(-170, 350, 26))
    m = fl(rahmen, TUCH) + fl(faden, TUCH_L)
    r = 70
    for i, (a, b) in enumerate(((0.29, 0.715), (0.715, 0.72), (0.285, 0.285), (0.72, 0.28))):
        cx, cy = B * a, -h * b
        m += teil('puls', membran(cx, cy, r), um=(cx, cy), s=1.05, name='membran')
        for w in (0.8, 2.4, 3.9, 5.5):
            m += _schraube(cx + math.cos(w) * r * 0.92, cy + math.sin(w) * r * 0.92)
    # Geflickt: Der vierte Lautsprecher hat zu viel erlebt
    cx, cy = B * 0.72, -h * 0.28
    m += _band((cx - 50, cy - 34), (cx + 46, cy + 40), 23, 1) + _band((cx + 42, cy - 42), (cx - 40, cy + 38), 22, 2)
    # Reste der Bespannung hängen am Rahmen
    fetzen = [(18, -h + 18), (B - 16, -h + 18), (B - 18, -h + 52), (B - 34, -h + 40), (B - 44, -h + 66), (B - 62, -h + 38), (B - 120, -h + 34), (B * 0.5 + 8, -h + 58), (B * 0.5 - 12, -h + 98), (B * 0.5 - 22, -h + 50), (104, -h + 36), (62, -h + 42), (50, -h + 74), (42, -h + 112), (34, -h + 86), (34, -h + 170), (18, -h + 190)]
    f = eckig(zitter(fetzen, 1.6, 8))
    m += stoff(f, TUCH_L, TUCH, None, 4, 0.65, dicht=0.3, roh=0)
    o += maske(rahmen, m) + zug(rahmen, 1)
    # Heller Keder, an zwei Stellen abgerissen
    for u, v in (((26, -h + 17), (B - 120, -h + 16)), ((B - 92, -h + 15), (B - 26, -h + 17)), ((B - 14, -h + 40), (B - 14, -40)), ((B - 34, -14), (40, -13)), ((15, -44), (14, -h * 0.55)), ((14, -h * 0.63), (16, -h + 40))):
        o += schnitte([(u, v, 2.6, 0.003)], KEDER)
    for x, y, a, b in ((0, -h, 1, 1), (B, -h, -1, 1), (0, 0, 1, -1), (B, 0, -1, -1)):
        o += _ecke(x, y, a, b)
    return o


def kopf():
    """Röhrenverstärker, Nullpunkt = linke untere Ecke, 355 breit, 150 hoch."""
    # Kabel zur Box, hängt an der Seite herunter
    o = _kiste(-6, -150, 11, 3)
    for x in (34, B - 60):
        o += stoff(eckig([(x, -7), (x + 30, -7), (x + 27, 3), (x + 3, 3)]), SEITE2, SEITE2, None, 2, 0.6, dicht=0)
    # Tragegriff aus Leder
    _, g = strang([(112, -168), (122, -190), (176, -199), (238, -197), (286, -188), (296, -170)], [17, 15, 14, 14, 15, 17])
    o += stoff(rund(g, True), KNOPF, KNOPF2, None, 4, 0.9, innen=schnitte([((140, -196), (252, -199), 2.4, 0)], BEZUG_L), dicht=0) + niete(112, -166, 7) + niete(296, -167, 7)
    # Dornen auf der Kante, einer fehlt
    for i, x in enumerate((24, 62, B - 58, B - 18)):
        o += stoff(rund([(x - 12, -148), (x - 7, -160), (x - 1 + i % 2 * 3, -186), (x + 6, -161), (x + 12, -148), (x, -145)], True), HORN, HORN2, None, 5, 0.75, dicht=0)
    # Schlitz mit glühenden Röhren, davor zwei verbogene Stäbe
    s = weich(glatt([(28, -134), (170, -137), (326, -135), (332, -104), (324, -84), (180, -82), (30, -84), (23, -110), (28, -134)], 4)[:-1], 0.8, 2)
    glut = fl(s, SEITE2) + fl(weich([(40, -82), (60, -104), (130, -110), (210, -108), (290, -106), (318, -82)], 2), ROEHRE2)
    for i, (x, h) in enumerate(((62, 46), (104, 42), (158, 47), (202, 41), (250, 46), (294, 43))):
        glut += _roehre(x, -83, h, i)
    o += maske(s, teil('glimmen', glut, d=2.4, name='roehren')) + zug(s, 1)
    for y, v in ((-119, 3), (-102, -4)):
        _, d = strang([(24, y), (120, y + v * 0.3), (206, y + v), (331, y - 1)], [5.5] * 4)
        o += stoff(rund(d, True), BLECH, BLECH2, None, 1.6, 0.5, dicht=0, roh=0)
    # Messingplatte mit Beule, sechs Knöpfen, Buchse und Lampe
    p = eckig(zitter([(18, -72), (120, -74), (B - 22, -71), (B - 17, -40), (B - 21, -17), (200, -15), (96, -18), (17, -16)], 1.4, 4))
    o += stoff(p, MESSING, MESSING2, None, 6, 0.9, innen=schnitte([((30, -67), (190, -69), 2.6, 0), ((60, -23), (150, -24), 2, 0), ((232, -66), (300, -65), 2.2, 0)], MESSING_L), dicht=0.25)
    o += fl(weich(ellipse(44, -44, 11, 11, m=9, a=0.6)), KNOPF) + zug(weich(ellipse(44, -44, 11, 11, m=9, a=0.6)), 0.5) + fl(weich(ellipse(44, -44, 4.6, 4.6, m=7)), KNOPF2)
    for i, w in enumerate((-2.3, -0.7, -1.7, 0.3, -2.8, -1.1)):
        o += _knopf(88 + i * 36, -44 + (i % 3 - 1) * 1.2, w)
    lampe = weich(ellipse(B - 48, -45, 11, 10.6, m=9, a=0.6))
    o += teil('glimmen', stoff(lampe, ROEHRE_L, ROEHRE, None, 4, 0.6, innen=fl(weich(ellipse(B - 51, -49, 3.6, 3, m=6)), DRAHT), dicht=0, roh=0), d=1, name='lampe')
    for x, y, a, b in ((-3, -150, 1, 1), (B + 3, -150, -1, 1)):
        o += _ecke(x, y, a, b)
    return o


def _kabel():
    """Kabel vom Verstärker zur Box, hinten herum an der Seite."""
    _, d = strang([(B + 58, -424), (B + 92, -396), (B + 90, -318), (B + 66, -286), (B + 44, -296)], [9, 8.4, 8, 8, 9])
    return stoff(rund(d, True), KNOPF, KNOPF2, None, 2.4, 0.7, innen='', dicht=0) + niete(B + 45, -297, 8)


def _regenbogen():
    """Aufkleber auf der Seite der Box, der Flucht folgend und halb abgezogen."""
    x0, x1, y = B + 14, B + 60, -74
    o = ''
    for i, f in enumerate(AUFKLEBER):
        a, b = y + i * 7.5, y + (i + 1) * 7.5 + 0.6
        o += fl(eckig([(x0, a), (x1, a - 27), (x1, b - 27), (x0, b)]), f)
    d = eckig([(x0, y), (x1 - 8, y - 23), (x1, y - 16), (x1, y + 18), (x0, y + 45)])
    return maske(d, o) + zug(d, 0.6)


def turm(mit_kopf=True):
    o = box() + _regenbogen()
    if mit_kopf:
        o += f'<g transform="translate(-3 -352) rotate(-1.2)">{kopf()}</g>' + _kabel()
    return o
