"""Röhrenverstärker auf einer Bassbox mit vier Lautsprechern, gebaut wie die echten: Kunstleder, heller Keder, Messingplatte,
Stahlecken, Ledergriff. Ruhig gezeichnet: gerade geführte, leicht lebendige Linien, wenige Lichtkanten, keine Schrammen.

2,5 Einheiten = eine Einheit der Szene. Nullpunkt = linke untere Ecke der Front, 355 breit.
"""

import math

from bewegung import teil
import fein
from fein import eckig, ellipse, fl, glatt, maske, sichtbar, strang, weich, zitter
from zeichnen import rund

BEZUG, BEZUG2, BEZUG_L = '#2B3134', '#1F2528', '#4A5559'
DECKEL, DECKEL2 = '#394144', '#2B3235'
SEITE, SEITE2 = '#1D2225', '#14181A'
TUCH, TUCH2 = '#171B1D', '#0F1214'
KEDER = '#CDBF98'
BLECH, BLECH2, BLECH_L = '#8D989A', '#5C686D', '#C9D0CC'
MESSING, MESSING2, MESSING_L = '#BC9344', '#96713A', '#E3C57E'
KNOPF, KNOPF2, KNOPF_L = '#211E1D', '#131111', '#EFE6CB'
KORB, KORB2 = '#3C4649', '#2A3235'
SICKE, SICKE_L = '#121617', '#465156'
PAPPE, PAPPE2, PAPPE_L = '#2E3639', '#22292B', '#414B4F'
KAPPE, KAPPE2, KAPPE_L = '#50595C', '#394144', '#7D888A'
GLAS, GLAS_L = '#3A2A22', '#8C7A66'
GLUT, GLUT_L, DRAHT = '#D9691F', '#F4A93F', '#FCE7AE'

B, TX, TY = 355, 74, -44  # Breite der Front, Flucht der Seite nach hinten



def stoff(d, f, dunkel, hell, s, k, **kw):
    """Wie in fein.py, mit schlankerer Kontur."""
    return fein.stoff(d, f, dunkel, hell, s, k * 0.66, **kw)


def zug(d, k):
    return fein.zug(d, k * 0.66)


def _linie(pts, w, f):
    """Ruhige Linie gleicher Stärke."""
    if not sichtbar(w):
        return ''
    _, d = strang(pts, [w] * len(pts), 5)
    return fl(rund(d, True), f)


def _rahmen(x0, y0, x1, y1, r, a=0.8, seed=1):
    """Rechteck mit runden Ecken, von Hand geführt."""
    pts = []
    for cx, cy, w in ((x1 - r, y0 + r, -90), (x1 - r, y1 - r, 0), (x0 + r, y1 - r, 90), (x0 + r, y0 + r, 180)):
        pts += [(cx + math.cos(math.radians(w + g)) * r, cy + math.sin(math.radians(w + g)) * r) for g in (0, 30, 60, 90)]
    q = zitter(pts, a, seed)
    return 'M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in q) + 'Z'


def _kiste(y0, y1, seed):
    """Mit Kunstleder bezogene Kiste: Deckel, Seite, Front."""
    s = eckig(zitter([(B - 8, y1 + 3), (B + TX - 5, y1 + TY), (B + TX, y1 + TY + 7), (B + TX, y0 + TY - 7), (B + TX - 5, y0 + TY + 1), (B - 8, y0)], 0.7, seed))
    o = stoff(s, SEITE, SEITE2, None, 8, 0.95, dicht=0, roh=0)
    d = eckig(zitter([(7, y1 + 4), (TX + 4, y1 + TY), (B + TX - 4, y1 + TY), (B - 4, y1 + 5)], 0.7, seed + 1))
    o += stoff(d, DECKEL, DECKEL2, None, 5, 0.95, dicht=0, roh=0)
    o += stoff(_rahmen(0, y1, B, y0, 12, 0.7, seed), BEZUG, BEZUG2, None, 6, 1.05, dicht=0, roh=0)
    return o + _linie([(26, y1 + 6), (B * 0.5, y1 + 5.4), (B - 26, y1 + 6)], 2.6, BEZUG_L)


def _schraube(x, y, r=4.4):
    return fl(weich(ellipse(x, y, r * 1.5, r * 1.5, m=9)), SICKE) + fl(weich(ellipse(x, y, r, r, m=9)), BLECH) if sichtbar(r * 0.6) else ''


def _ecke(x, y, a, b):
    """Stahlkappe auf einer Ecke; a/b = Richtung nach innen."""
    d = rund([(x - a * 3, y + b * 8), (x + a * 1, y - b * 1), (x + a * 9, y - b * 3), (x + a * 34, y - b * 2.6), (x + a * 35, y + b * 5), (x + a * 20, y + b * 10), (x + a * 10, y + b * 20), (x + a * 5, y + b * 35), (x - a * 2.6, y + b * 34)], True)
    return stoff(d, BLECH, BLECH2, None, 3.4, 0.7, innen=_linie([(x + a * 5, y + b * 1.6), (x + a * 26, y + b * 1.2)], 2, BLECH_L), dicht=0, roh=0) + _schraube(x + a * 9, y + b * 9, 2.8)


def _lautsprecher(x, y, r, seed):
    """Korb mit acht Schrauben, Gummisicke, Pappkegel, Staubkappe."""
    def kreis(k, dx=0.0, dy=0.0, m=26):
        return weich(ellipse(x + dx, y + dy, r * k, r * k, m=m, a=0.35, seed=seed))
    o = stoff(kreis(1), KORB, KORB2, None, 4, 0.85, dicht=0, roh=0)
    for i in range(8):
        w = math.tau * (i + 0.5) / 8
        o += _schraube(x + math.cos(w) * r * 0.925, y + math.sin(w) * r * 0.925, 2.7)
    m = fl(kreis(0.84), SICKE) + zug(kreis(0.84), 0.4)
    # Licht auf der Sicke: ein Bogen oben links
    m += _linie(ellipse(x, y, r * 0.775, r * 0.775, 3.5, 5.0, 9), 2.4, SICKE_L)
    # Kegel: Schatten oben links, weil er nach innen fällt, Licht unten rechts
    innen = fl(kreis(0.7), PAPPE) + maske(kreis(0.7), fl(kreis(0.7), PAPPE2) + fl(kreis(0.68, r * 0.1, r * 0.11), PAPPE))
    innen += _linie(ellipse(x, y, r * 0.61, r * 0.61, 0.25, 1.35, 9), 2.6, PAPPE_L) + _linie(ellipse(x, y, r * 0.47, r * 0.47, 0.3, 1.25, 8), 2.2, PAPPE_L)
    innen += zug(kreis(0.7), 0.45)
    k = kreis(0.28, 0, 0, 14)
    innen += stoff(k, KAPPE, KAPPE2, None, 4, 0.6, innen=fl(weich(ellipse(x - r * 0.08, y - r * 0.1, r * 0.075, r * 0.045, m=8)), KAPPE_L), dicht=0, roh=0)
    return o + m + teil('puls', innen, um=(x, y), s=1.05, name='membran')


def _knopf(x, y, w):
    """Drehknopf mit gerändeltem Rand, heller Kappe und Zeiger; w = Stellung im Bogenmaß ab oben. Skala auf der Platte."""
    o = ''
    for i in range(9):
        a = math.radians(-135 + i * 33.75)
        c, s = math.sin(a), -math.cos(a)
        o += _linie([(x + c * 15.4, y + s * 15.4), (x + c * 18.4, y + s * 18.4)], 1.5, KNOPF2)
    o += stoff(weich(ellipse(x, y, 12.4, 12.4, m=16)), KNOPF, KNOPF2, None, 2, 0.5, dicht=0, roh=0)
    o += fl(weich(ellipse(x, y, 6.4, 6.4, m=12)), MESSING2) + fl(weich(ellipse(x - 0.8, y - 1, 4.8, 4.8, m=12)), MESSING_L)
    c, s = math.sin(w), -math.cos(w)
    return o + _linie([(x + c * 6.6, y + s * 6.6), (x + c * 12, y + s * 12)], 2.3, KNOPF_L)


def _roehre(x, y, h):
    """Endröhre: Sockel, Glaskolben, Blech im Inneren, zwei glühende Fäden."""
    d = weich([(x - 11, y - 9), (x - 13, y - h * 0.45), (x - 11, y - h * 0.8), (x - 4, y - h * 0.97), (x + 4, y - h * 0.97), (x + 11, y - h * 0.8), (x + 13, y - h * 0.45), (x + 11, y - 9)])
    i = fl(weich([(x - 9, y - 8), (x - 9, y - h * 0.62), (x, y - h * 0.8), (x + 9, y - h * 0.62), (x + 9, y - 8)]), GLUT)
    i += fl(weich([(x - 5.4, y - 8), (x - 5, y - h * 0.56), (x, y - h * 0.7), (x + 5, y - h * 0.56), (x + 5.4, y - 8)]), GLUT_L)
    i += _linie([(x - 2.4, y - 10), (x - 2.2, y - h * 0.58)], 1.9, DRAHT) + _linie([(x + 2.6, y - 10), (x + 2.4, y - h * 0.58)], 1.9, DRAHT)
    i += _linie([(x - 8, y - h * 0.52), (x - 6.6, y - h * 0.82)], 1.8, GLAS_L)
    return stoff(d, GLAS, GLAS, None, 1, 0.42, innen=i, dicht=0, roh=0) + fl(eckig([(x - 9, y - 9), (x + 9, y - 9), (x + 8, y + 2), (x - 8, y + 2)]), KNOPF2)


def box(h=350):
    o = ''
    for x in (28, B - 62):
        o += fl(_rahmen(x, -4, x + 34, 8, 3), SEITE2)
    o += _kiste(0, -h, 3)
    # Griffschale in der Seite
    x, y = B + 37, -h * 0.56
    o += stoff(rund([(x - 13, y - 24), (x + 12, y - 39), (x + 14, y - 34), (x + 14, y + 16), (x - 12, y + 32), (x - 14, y + 27)], True), SEITE2, SEITE2, None, 2, 0.6, dicht=0, roh=0)
    o += _linie([(x - 1, y - 22), (x - 1, y + 14)], 7, SICKE_L)
    # Schallwand hinter hellem Keder
    o += fl(_rahmen(17, -h + 17, B - 17, -17, 9, 0.6, 2), KEDER) + zug(_rahmen(17, -h + 17, B - 17, -17, 9, 0.6, 2), 0.45)
    wand = _rahmen(22, -h + 22, B - 22, -22, 7, 0.5, 5)
    o += stoff(wand, TUCH, TUCH2, None, -7, 0.55, dicht=0, roh=0)
    r = 71
    for i, (a, b) in enumerate(((102, 252), (253, 252), (102, 99), (253, 99))):
        o += _lautsprecher(a, -b, r, i + 1)
    for x, y, a, b in ((0, -h, 1, 1), (B, -h, -1, 1), (0, 0, 1, -1), (B, 0, -1, -1)):
        o += _ecke(x, y, a, b)
    return o


def kopf():
    """Verstärker, Nullpunkt = linke untere Ecke, 355 breit, 150 hoch."""
    o = ''
    for x in (30, B - 62):
        o += fl(_rahmen(x, -9, x + 32, 3, 3), SEITE2)
    o += _kiste(-6, -150, 11)
    # Ledergriff zwischen zwei Beschlägen
    _, g = strang([(120, -172), (136, -187), (180, -192), (232, -192), (276, -187), (292, -172)], [12, 11, 11, 11, 11, 12])
    o += stoff(rund(g, True), KNOPF, KNOPF2, None, 3, 0.7, innen=_linie([(146, -190), (206, -194), (266, -190)], 1.9, BEZUG_L), dicht=0, roh=0)
    for x in (118, 294):
        o += stoff(_rahmen(x - 13, -177, x + 13, -165, 4, 0.4), BLECH, BLECH2, None, 2.4, 0.6, dicht=0, roh=0) + _schraube(x, -171, 2.2)
    # Gemeinsamer Rahmen für Schlitz und Platte
    o += fl(_rahmen(16, -135, B - 16, -21, 8, 0.6, 2), KEDER) + zug(_rahmen(16, -135, B - 16, -21, 8, 0.6, 2), 0.45)
    s = _rahmen(21, -130, B - 21, -73, 6, 0.5, 3)
    glut = fl(s, TUCH2)
    for x, h in ((62, 46), (106, 46), (178, 42), (250, 46), (294, 46)):
        glut += _roehre(x, -78, h)
    o += maske(s, teil('glimmen', glut, d=2.4, name='roehren')) + zug(s, 0.55)
    # Schutzgitter: drei gerade Stäbe
    for y in (-117, -103, -89):
        o += _linie([(21, y), (B / 2, y + 0.5), (B - 21, y)], 3.6, SICKE) + _linie([(22, y - 0.9), (B / 2, y - 0.4), (B - 22, y - 0.9)], 1.7, BLECH2)
    # Bedienfeld aus Messing: zwei Buchsen, sechs Regler, Schalter, Lampe
    p = _rahmen(21, -69, B - 21, -26, 5, 0.5, 4)
    o += stoff(p, MESSING, MESSING2, None, 3.4, 0.7, innen=_linie([(28, -65), (B / 2, -65.4), (B - 28, -65)], 1.9, MESSING_L), dicht=0, roh=0)
    for y in (-57, -38):
        o += fl(weich(ellipse(38, y, 6.6, 6.6, m=12)), BLECH2) + fl(weich(ellipse(38, y, 5, 5, m=12)), BLECH_L) + fl(weich(ellipse(38, y, 3, 3, m=10)), KNOPF2)
    for i, w in enumerate((0.9, -0.5, 0.2, 1.4, -1.0, 0.6)):
        o += _knopf(72 + i * 38, -46, w)
    o += stoff(_rahmen(288, -58, 300, -35, 2.5, 0.2), KNOPF, KNOPF2, None, 2, 0.45, innen=_linie([(291, -52), (297, -52)], 1.8, KNOPF_L), dicht=0, roh=0)
    lampe = weich(ellipse(317, -46.5, 8.4, 8.4, m=14))
    o += fl(weich(ellipse(317, -46.5, 10.6, 10.6, m=14)), BLECH2)
    o += teil('glimmen', stoff(lampe, GLUT_L, GLUT, None, 3, 0.45, innen=fl(weich(ellipse(314.5, -49.5, 2.6, 2.1, m=8)), DRAHT), dicht=0, roh=0), d=1, name='lampe')
    for x, y, a, b in ((0, -150, 1, 1), (B, -150, -1, 1), (0, -6, 1, -1), (B, -6, -1, -1)):
        o += _ecke(x, y, a, b)
    return o


def _kabel():
    """Lautsprecherkabel, hinten herum vom Verstärker zur Box."""
    _, d = strang(glatt([(B + TX - 4, -428), (B + 92, -404), (B + 90, -352), (B + TX - 2, -318)], 3), [6.4], 4)
    return stoff(rund(d, True), KNOPF, KNOPF2, None, 2, 0.55, dicht=0, roh=0)


def turm(mit_kopf=True):
    o = box()
    if mit_kopf:
        o = _kabel() + o + f'<g transform="translate(0 -353)">{kopf()}</g>'
    return o
