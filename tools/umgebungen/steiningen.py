"""Steiningen: die Bauten des Dorfs nach Fotos, dazu das Dorf aus der Ferne für alle Landschaften.

Nach Vorlage: Kirche St. Mauritius, Kapelle bei Allscheid (außen und innen), Bürgerhaus mit Feuerwehr, Fachwerkhaus, Bruchsteinscheune, Holzstapel, Wappen.
Frei gezeichnet, weil Fotos fehlen: Rasenmäher-Fachhandel, Friedhof, Bushaltestelle.
Nullpunkt ist jeweils der Standpunkt, `p` eine Palette aus metal.py.
"""

import math
import re

from bewegung import teil
from freihand import malschrift
from krumm import schief
import metal
from metal import K, L, P, U, bei, form, kante, keil, koerper, n, rau, rund, schein, strom, wuerfeln
from rock import CI_GOLD, CI_GRUEN
from stimmung import fertig

SANDSTEIN = {'tag': ('#8A4A3A', '#C07A5E'), 'nacht': ('#5C2F28', '#8E5444')}
TUER = {'tag': '#5E1F1C', 'nacht': '#3F1614'}
PUTZ = {'tag': ('#DACFAF', '#A99F86'), 'nacht': ('#A3A896', '#6A736A')}
BRUCHSTEIN = {'tag': ('#8B7A5C', '#C2AE84'), 'nacht': ('#4A493D', '#7F7D66')}
BLECH = {'tag': ('#4F5A60', '#8D989A'), 'nacht': ('#2B373B', '#566A6E')}


def _t(tab, p):
    return tab[p['zeit']]


def _foto(ox, oy, g):
    """Punkte aus einem Foto in eigene Einheiten umrechnen; (ox, oy) = Standpunkt im Foto."""
    return lambda *q: [((x - ox) / g, (y - oy) / g) for x, y in q]


def _putz(p, pts, dunkel=False, k=3.4):
    """Verputzte Wand, abgewandte Seiten im dunkleren Ton."""
    return form(L(kante([*pts, pts[0]], 0.8, 34)), _t(PUTZ, p)[dunkel], k)


def _dach(p, pts, reihen=7, k=3.2, farbe=None, hell=None):
    """Schieferfläche als Viereck: Traufe links, Traufe rechts, First rechts, First links; Schnitte liegen in Reihen."""
    a, b, c, d = pts
    o = form(L(kante([a, b, c, d, a], 1.2, 26)), farbe or p['dach'], k)
    s = ''
    for i in range(1, reihen):
        t = i / reihen
        l, r = (a[0] + (d[0] - a[0]) * t, a[1] + (d[1] - a[1]) * t), (b[0] + (c[0] - b[0]) * t, b[1] + (c[1] - b[1]) * t)
        weit = math.dist(l, r)
        u = U(0, 0.05)
        while u < 0.95:
            v = min(0.98, u + U(9, 24) / weit)
            if U(0, 1) < 0.72:
                s += keil((l[0] + (r[0] - l[0]) * u, l[1] + (r[1] - l[1]) * u), (l[0] + (r[0] - l[0]) * v, l[1] + (r[1] - l[1]) * v), U(0.6, 1.3))
            u = v + U(3, 9) / weit
    return o + P(s, hell or p['metall'], 0.6)


def _bogen(x, y, b, h, g=0.5):
    """Rundbogenöffnung; (x, y) = Mitte der Unterkante, g = Höhe des Bogens in halben Breiten."""
    r = b / 2
    return f'M{n(x - r)} {n(y)}L{n(x - r)} {n(y - h + r * g * 2)}Q{n(x - r)} {n(y - h)} {n(x)} {n(y - h)}Q{n(x + r)} {n(y - h)} {n(x + r)} {n(y - h + r * g * 2)}L{n(x + r)} {n(y)}Z'


def _kirchenfenster(p, x, y, b, h, r=4.5):
    """Rundbogenfenster in rotem Sandstein, dahinter Licht."""
    stein, hell = _t(SANDSTEIN, p)
    o = teil('glimmen', f'<ellipse cx="{n(x)}" cy="{n(y - h / 2)}" rx="{n(b * 1.5)}" ry="{n(h * 0.8)}" fill="{p["fenster"]}" fill-opacity=".14"/>', x % 30 / 10, name='fenster')
    o += form(_bogen(x, y + r * 0.7, b + r * 2, h + r * 1.7), stein, 2.4) + P(keil((x - b / 2 - r * 0.5, y - 2), (x - b / 2 - r * 0.5, y - h * 0.7), 0.9), hell)
    o += form(_bogen(x, y, b, h), p['fenster'], 2)
    return o + P(L([(x - 0.8, y), (x + 0.8, y), (x + 0.8, y - h), (x - 0.8, y - h)]) + ''.join(L([(x - b / 2, y - h * t), (x + b / 2, y - h * t), (x + b / 2, y - h * t - 1.3), (x - b / 2, y - h * t - 1.3)]) for t in (0.28, 0.54)), K)


def _fenster(p, x, y, b=15, h=19, an=True):
    """Sprossenfenster eines Wohnhauses."""
    o = form(L([(x - b / 2 - 2, y + 2), (x + b / 2 + 2, y + 2), (x + b / 2 + 2, y - h - 2), (x - b / 2 - 2, y - h - 2)]), p['horn'] if p['zeit'] == 'tag' else p['putz'], 1.6)
    o += P(L([(x - b / 2, y), (x + b / 2, y), (x + b / 2, y - h), (x - b / 2, y - h)]), p['fenster'] if an else '#1B2628')
    return o + P(L([(x - 0.8, y), (x + 0.8, y), (x + 0.8, y - h), (x - 0.8, y - h)]) + L([(x - b / 2, y - h * 0.6), (x + b / 2, y - h * 0.6), (x + b / 2, y - h * 0.6 - 1.4), (x - b / 2, y - h * 0.6 - 1.4)]), K)


def _kreuz(x, y, h, w=2.2):
    return L([(x - w / 2, y), (x + w / 2, y), (x + w / 2, y - h), (x - w / 2, y - h)]) + L([(x - h * 0.28, y - h * 0.62), (x + h * 0.28, y - h * 0.62), (x + h * 0.28, y - h * 0.62 - w), (x - h * 0.28, y - h * 0.62 - w)])


# --- Nach Fotos -------------------------------------------------------------

@schief(300, 365, 0.8, -0.012)
def mauritius(p):
    """St. Mauritius in Steiningen: weißer Saalbau, verschieferter Turm auf dem Giebel, roter Sandstein. 365 hoch."""
    q = _foto(600, 1400, 4)
    stein, hell = _t(SANDSTEIN, p)
    pz, pd = _t(PUTZ, p)
    # Langseite und Chor
    o = _putz(p, q((600, 1400), (610, 890), (1270, 985), (1270, 1354))) + _putz(p, q((1270, 1354), (1270, 985), (1380, 1010), (1372, 1326)), True)
    o += P(L(q((600, 1400), (600, 1360), (1270, 1322), (1270, 1354))) + L(q((1270, 1354), (1270, 1322), (1372, 1296), (1372, 1326))), p['stein'])
    o += P(''.join(keil((x, -104 + x * 0.12 + U(0, 14)), (x + U(-2, 3), -100 + x * 0.12 + U(16, 34)), U(0.7, 1.5)) for x in range(8, 164, 7)), pd)
    o += _kirchenfenster(p, 71, -57, 15, 43) + _kirchenfenster(p, 132, -56, 13, 39) + _kirchenfenster(p, 180, -54, 6, 36, 2.6)
    # Giebel mit geschweiftem Ortgang
    giebel = 'M' + 'L'.join(f'{n(x)} {n(y)}' for x, y in q((168, 1346), (172, 965), (262, 830), (330, 715), (460, 660), (520, 780), (610, 905), (600, 1400))) + 'Z'
    o += form(giebel, pz, 3.6) + P(''.join(keil((x, -20 - U(0, 60)), (x + U(-2, 2), -44 - U(20, 70)), U(0.8, 1.7)) for x in range(-102, -62, 5)), pd)
    o += P(L(q((168, 1346), (168, 1312), (600, 1360), (600, 1400))), p['stein'])
    o += form(L(q((255, 1398), (400, 1412), (400, 1385), (365, 1382), (365, 1362), (300, 1352), (255, 1362))), p['stein'], 2.4) + P(keil((-84, -6), (-52, -4), 1.2) + keil((-74, -11), (-60, -9), 1), p['steinl'])
    o += form(_bogen(-60, -9, 27, 62), stein, 2.6) + P(keil((-71, -14), (-71, -52), 1.4) + keil((-70, -58), (-58, -69), 1.4), hell) + form(_bogen(-59, -9, 17, 54), _t(TUER, p), 2.2)
    o += P(''.join(keil((-64 + i * 5, -12), (-64 + i * 5, -54), 0.8) for i in range(3)), stein)
    o += teil('glimmen', schein(-47, -76, 26, p['fenster'], 0.12), 1, name='lampe') + form(L([(-51, -72), (-44, -72), (-42, -82), (-53, -82)]), p['fenster'], 2) + P(L([(-55, -81), (-40, -81), (-47, -88)]), K)
    # Dach mit Walm
    a = q((612, 912), (1272, 1004), (985, 650), (590, 560))
    o += _dach(p, a, 11) + form(L(q((985, 650), (1272, 1004), (1390, 1024))), p['dach'], 3) + P(''.join(keil((104 + i * 8, -176 + i * 10), (172 + i * 3, -104 + i * 1.5), 0.9) for i in range(5)), p['metall'], 0.5)
    o += P(_kreuz(96, -186, 14, 1.8), K)
    o += form(L(q((455, 655), (600, 560), (690, 700), (612, 912), (520, 770))), p['dach'], 0)
    # Ortgang, rot gefasst wie im Original
    for d in (((612, 915), (625, 900), (520, 740), (462, 640), (440, 668), (500, 790)), ((158, 980), (178, 955), (268, 820), (345, 700), (322, 690), (240, 790))):
        o += form(L(q(*d)), stein, 2.4)
    # Turm: verschiefert, unten ausgestellt, rote Schallläden
    tl, tr = q((262, 722), (330, 640), (326, 350), (430, 285), (430, 610), (455, 652)), q((455, 652), (430, 610), (430, 285), (602, 345), (602, 606), (606, 612))
    o += form(L(kante([*tr, tr[0]], 0.7, 24)), p['dach'], 3) + form(L(kante([*tl, tl[0]], 0.7, 24)), K, 3)
    s = ''
    for i in range(16):
        y = -200 - i * 4.6
        x = -40
        while x < -3:
            w = U(5, 10)
            if not (-252 < y < -230 and -36 < x < -5):
                s += keil((x, y), (min(0, x + w), y + 1), U(0.6, 1.1))
            x += w + 2
    o += P(s, p['metall'], 0.7) + P(''.join(keil((-66 + U(0, 5), y), (-46 + U(-6, 0), y - 3), 0.8) for y in range(-262, -190, 6)), p['metall'], 0.45)
    for d in (((322, 520), (428, 478), (428, 466), (322, 508)), ((428, 478), (608, 516), (608, 504), (428, 466))):
        o += form(L(q(*d)), p['dach'], 2)
    for x, y, w, h, sch in ((-59, -238, 6, 14, -0.45), (-50, -242, 6, 14, -0.45), (-28, -238, 9.5, 14, 0.22), (-14, -235, 9.5, 14, 0.22)):
        r = [(x - w / 2, y - w / 2 * sch), (x + w / 2, y + w / 2 * sch), (x + w / 2, y + w / 2 * sch - h), (x - w / 2, y - w / 2 * sch - h)]
        o += form(L(r), '#A5352B' if p['zeit'] == 'tag' else '#6E241F', 2) + P(''.join(keil((x - w / 2, y - 3 - i * 3.4 - w / 2 * sch), (x + w / 2, y - 3 - i * 3.4 + w / 2 * sch), 0.9) for i in range(4)), K)
    # Haube, Helm, Kugel und Kreuz
    o += form(L(q((312, 352), (412, 250), (440, 244), (432, 288))), K, 2.6) + form(L(q((432, 288), (412, 250), (440, 244), (545, 262), (632, 336))), p['dach'], 2.6)
    o += form(L(q((408, 252), (450, 160), (478, 84), (492, 84), (520, 165), (548, 262), (478, 268))), p['dach'], 2.6) + P(L(q((408, 252), (450, 160), (478, 84), (484, 84), (470, 170), (452, 262))), K)
    o += P(keil((-29, -322), (-22, -290), 1.6) + keil((-27, -318), (-16, -288), 1.2), p['metall']) + f'<circle cx="-29" cy="-335" r="4" fill="{p["metall"]}" stroke="{K}" stroke-width="2"/>'
    return o + P(_kreuz(-29, -338, 24, 2), K)


def _tuergewaende(p, x, y, b, h, r):
    """Türgewände mit Ohren wie an der Kapelle und im Wappen: flacher Bogen, Kämpfer- und Sockelsteine."""
    stein, hell = _t(SANDSTEIN, p)
    w, e = b / 2 + r, r * 0.42

    def seite(s):
        return [(x + s * w, y), (x + s * (w + e), y), (x + s * (w + e), y - h * 0.13), (x + s * w, y - h * 0.13), (x + s * w, y - h * 0.44), (x + s * (w + e), y - h * 0.44), (x + s * (w + e), y - h * 0.58), (x + s * w, y - h * 0.58),
                (x + s * w, y - h * 0.9), (x + s * (w + e), y - h * 0.9), (x + s * (w + e), y - h - r * 0.2)]
    li, re = seite(-1), seite(1)
    d = L(li, False) + f'Q{n(x)} {n(y - h - r * 1.9)} {n(re[-1][0])} {n(re[-1][1])}' + 'L' + 'L'.join(f'{n(a)} {n(c)}' for a, c in re[-2::-1]) + 'Z'
    o = form(d, stein, 2.6 * r / 8)
    o += P(''.join(keil((x - w + r * 0.3, y - h * t), (x - w + r * 0.4, y - h * t - h * 0.2), r * 0.13) for t in (0.04, 0.3, 0.62)) + keil((x - w * 0.8, y - h - r * 0.5), (x + w * 0.5, y - h - r * 0.8), r * 0.13), hell)
    o += P(''.join(keil((x + s * (w - r), y - h * t), (x + s * (w + e * (t in (0.13, 0.58))), y - h * t), r * 0.1) for s in (-1, 1) for t in (0.13, 0.44, 0.58, 0.9)), K)
    return o


@schief(230, 235, 1.0, 0.02)
def allscheid(p):
    """Kapelle bei Allscheid: kleiner Putzbau, Schieferdach, Sandsteingewände mit Ohren, rote Tür. 235 hoch."""
    g = 1.55
    q = lambda *pts: [(x * g, y * g) for x, y in pts]  # noqa: E731
    pz, pd = _t(PUTZ, p)
    o = _putz(p, q((0, 0), (-38, -14), (-38, -74), (0, -72)), True) + P(''.join(keil((x, -36 - U(0, 8)), (x + U(-1, 2), -66 - U(4, 26)), U(1, 2)) for x in range(-54, 0, 6)), K, 0.4)
    o += _putz(p, q((0, 0), (-3, -72), (50, -131), (97, -77), (101, -8))) + P(''.join(keil((x, -14 - U(0, 40)), (x + U(-2, 2), -50 - U(20, 60)), U(0.8, 1.8)) for x in range(4, 40, 5)), pd)
    o += P(L(q((0, 0), (-0.4, -6), (101, -14), (101, -8))) + L(q((0, 0), (-38, -14), (-38, -19), (-0.4, -6))), p['stein'])
    o += _tuergewaende(p, 51 * g, -5 * g, 30 * g, 58 * g, 10)
    t = f'M{n(36 * g)} {n(-5 * g)}L{n(36 * g)} {n(-62 * g)}Q{n(51 * g)} {n(-70 * g)} {n(66 * g)} {n(-62 * g)}L{n(66 * g)} {n(-5 * g)}Z'
    o += form(t, _t(TUER, p), 3) + P(''.join(keil(((38.5 + i * 3.6) * g, -9 * g), ((38.5 + i * 3.6) * g, (-60 - 3 * (1 - abs(i - 3.5) / 3.5)) * g), 1.1) for i in range(8)), _t(SANDSTEIN, p)[1], 0.75)
    # Oberlicht: Kerzenschein aus dem Inneren
    o += teil('glimmen', schein(51 * g, -58 * g, 44, p['fenster'], 0.11), 0.6, name='kerzenschein') + form(L(q((38, -52), (64, -52), (64, -60), (51, -65), (38, -60))), p['fenster'], 2.4) + P(''.join(L(q((x, -52), (x + 1.2, -52), (x + 1.2, -64), (x, -64))) for x in (42, 47.5, 53, 58.5)), K)
    o += _dach(p, q((-47, -72), (-5, -69), (50, -137), (8, -122)), 9)
    stein = _t(SANDSTEIN, p)[0]
    o += form(L(q((-7, -67), (-3, -67), (50, -127), (101, -71), (106, -74), (50, -138))), p['dach'], 3) + P(''.join(L(q(*x)) for x in (((-2, -68), (50, -127), (50, -124.4), (-0.5, -67)), ((50, -127), (100, -72), (98.5, -71), (50, -124.4)))), stein)
    return o + P(_kreuz(51 * g, -136 * g, 32, 2.6), K)


def _stirn(p, x, h, first, tief, s):
    """Abgewandte Giebelseite eines Hauses mit der Traufe nach vorn; s = 1 rechts, -1 links. Beim Dach muss der First um tief / 2 versetzt sein."""
    a, m, e = x, x + s * tief / 2, x + s * tief
    return _putz(p, [(a, 0), (a, -h), (m, -first), (e, -h - 1), (e, -tief * 0.17)], True, 3) + P(L([(a, 0), (a, -8), (e, -tief * 0.17 - 7), (e, -tief * 0.17)]), p['stein'])


def _ortgang(p, x, h, first, tief, s, farbe=None):
    """Dachkante über der abgewandten Giebelseite, nach dem Dach zeichnen."""
    m, e = x + s * tief / 2, x + s * tief
    return form(L([(m + s * 4, -first - 4), (e + s * 9, -h + 5), (e + s * 4, -h + 9), (m + s * 2, -first + 6)]), farbe or p['dach'], 2.6)


@schief(360, 170, 1.0, 0.015)
def fachwerkhaus(p):
    """Langes Bauernhaus gegenüber der Kirche: Fachwerk über dem Scheunentor, daneben der verputzte Wohnteil. 330 breit."""
    o = _stirn(p, 165, 92, 150, 52, 1) + _putz(p, [(-165, 0), (-165, -92), (165, -92), (165, 0)]) + P(L([(-165, 0), (-165, -8), (165, -8), (165, 0)]), p['stein'])
    h, hl = p['holz'], p['holzl']

    def balken(a, b, w=5.5):
        l = math.dist(a, b)
        dx, dy = (b[1] - a[1]) / l * w / 2, -(b[0] - a[0]) / l * w / 2
        return form(L([(a[0] - dx, a[1] - dy), (b[0] - dx, b[1] - dy), (b[0] + dx, b[1] + dy), (a[0] + dx, a[1] + dy)]), h, 1.6) + P(keil(a, b, 0.7), hl)
    for a, b in (((-160, -4), (-160, -90)), ((-128, -48), (-128, -90)), ((-96, -48), (-96, -90)), ((-64, -48), (-64, -90)), ((-32, -48), (-32, -90)), ((0, -4), (0, -90)), ((-160, -88), (0, -88)), ((-160, -49), (0, -49)), ((-160, -68), (0, -68)),
                 ((-158, -52), (-130, -86)), ((-3, -52), (-30, -86))):
        o += balken(a, b)
    o += form(L([(-128, 0), (-128, -44), (-62, -44), (-62, 0)]), _t(TUER, p), 3) + P(''.join(keil((x, -3), (x, -41), 1.1) for x in range(-122, -64, 7)), _t(SANDSTEIN, p)[1], 0.7) + P(L([(-96, 0), (-94, 0), (-94, -44), (-96, -44)]), K)
    o += _fenster(p, -30, -18, 14, 18) + form(L([(-52, 0), (-52, -34), (-46, -34), (-46, 0)]), h, 1.6)
    for x, an in ((30, True), (64, False), (98, True), (134, True)):
        o += _fenster(p, x, -56, 15, 21, an)
    o += _fenster(p, 30, -16, 15, 21) + _fenster(p, 134, -16, 15, 21, False) + form(L([(70, 0), (70, -36), (90, -36), (90, 0)]), h, 2.4) + P(keil((76, -4), (76, -32), 1.2) + keil((83, -4), (83, -32), 1.2), hl)
    o += form(L([(118, -140), (118, -176), (134, -177), (134, -140)]), _t(SANDSTEIN, p)[0], 2.6)
    return o + _dach(p, [(-176, -88), (172, -87), (197, -154), (-150, -152)], 9) + _ortgang(p, 165, 92, 150, 52, 1)


@schief(150, 130, 1.25)
def hof(p, b=90, t=130, h=62, d=46, wand='putz', dach=None, licht=5, hoch=0.1, giebel=''):
    """Haus über Eck: Giebel b breit nach vorn, Langseite t nach rechts hinten; h = Traufe, d = Giebelhöhe."""
    w, dk = _t(PUTZ, p) if wand == 'putz' else _t(BRUCHSTEIN, p)[::-1]
    if wand == 'stein':
        w, dk = _t(BRUCHSTEIN, p)[0], {'tag': '#5C5342', 'nacht': '#33352D'}[p['zeit']]
    s = -t * hoch
    o = form(L(kante([(0, 0), (0, -h), (t, -h + s * 0.2), (t, s), (0, 0)], 0.8, 30)), dk, 3)
    o += form(L(kante([(0, 0), (0, -h), (-b / 2, -h - d), (-b, -h), (-b, s * 0.4), (0, 0)], 0.8, 30)), w, 3)
    if wand == 'stein':
        hl = _t(BRUCHSTEIN, p)[1]
        o += P(''.join(keil((x, y), (x + U(4, 12), y + U(-1, 1)), U(0.8, 1.8)) for x, y in [(U(-b + 6, -14), -U(6, h + d * 0.4)) for _ in range(46)] if -y < h + d * 0.9 * (1 - abs(x + b / 2) * 2 / b)), hl, 0.8)
    o += giebel
    z = max(1, int(t / 40))
    if licht:
        for i in range(z):
            x = (i + 0.6) * t / z
            o += _fenster(p, x, -h * 0.42 + s * x / t * 0.7, 11, 14, (i * 7 + licht) % 3 != 0)
        for i, x in enumerate((-b * 0.72, -b * 0.3)):
            o += _fenster(p, x, -h * 0.34, 12, 15, (i + licht) % 2 == 0)
        o += _fenster(p, -b * 0.5, -h - d * 0.18, 11, 13, licht % 2 == 1)
    v = 7
    o += _dach(p, [(-1, -h + v), (t + 6, -h + s * 0.2 + v), (t - b / 2 + 4, -h - d + s * 0.4), (-b / 2, -h - d - 4)], max(5, int(d / 7)), 3, dach and dach[0], dach and dach[1])
    return o + P(L([(-b / 2, -h - d - 7), (4, -h + v + 2), (-2, -h + v + 6), (-b / 2, -h - d + 2), (-b + 2, -h + v + 6), (-b - 5, -h + v + 2)]), K)


def hufeisen(p, g=1.0):
    d = strom([(-15, 0), (-22, -22), (-16, -42), (0, -50), (16, -42), (22, -22), (15, 0)], [9, 11, 12, 13, 12, 11, 9])
    o = form(d, p['metall'], 2.8) + P(''.join(f'M{n(x - 1.6)} {n(y - 2.4)}h3.2v4.8h-3.2Z' for x, y in ((-20, -14), (-19, -29), (-10, -44), (10, -44), (19, -29), (20, -14))), K)
    return bei(0, 0, o, g)


def scheune(p):
    """Bruchsteinscheune am Feldweg, über dem Tor hängt ein Hufeisen aus dem Wappen."""
    tor = form(L([(-94, -2), (-94, -66), (-40, -68), (-40, 0)]), p['holz'], 3.4) + P(''.join(keil((x, -5), (x, -62), 1.4) for x in range(-90, -40, 6)), p['holzl']) + P(L([(-68, -1), (-66, -1), (-66, -67), (-68, -67)]), K)
    tor += bei(-67, -82, hufeisen(p, 0.62)) + form(L([(-74, -128), (-60, -128), (-60, -144), (-74, -144)]), K, 1)
    return hof(p, 134, 150, 84, 72, 'stein', licht=0, giebel=tor)


def holzpolter(p, b=300, h=74, seed=1):
    """Lange Reihe aus gespaltenem Brennholz, wie sie am Dorfrand liegt."""
    wuerfeln(seed)
    hz, hl = p['holz'], p['holzl']
    o = form(L(kante([(0, 0), (b, -6), (b - 6, -h + 6), (b * 0.6, -h - 4), (b * 0.25, -h + 3), (5, -h), (0, 0)], 2.4, 18)), hz, 3)
    s, r = '', ''
    y = 7
    while y < h - 9:
        x = 5 + U(0, 7)
        while x < b - 16:  # Scheite: mal Keil, mal Halbrund, mal Rundling, dicht an dicht
            w, hh, dr = U(8, 19), U(4.2, 6.4), U(-0.5, 0.5)
            cx, cy = x + w / 2, -y - x / b * 5 + U(-1.6, 1.6)
            m = int(U(3, 7))
            s += rund([(cx + math.cos(dr + i * 6.283 / m) * w * U(0.4, 0.52), cy + math.sin(dr + i * 6.283 / m) * hh * U(0.8, 1.1)) for i in range(m)], True) if m > 3 else L([(x, cy + hh * 0.8), (cx + U(-3, 3), cy - hh), (x + w, cy + hh * U(0.5, 0.9))])
            r += keil((cx - w * 0.25, cy + U(-1, 1)), (cx + w * 0.28, cy + U(-2, 2)), U(0.6, 1.2))
            x += w + U(0.6, 2.4)
        y += U(9.5, 12)
    o += P(s, hl) + P(r, K, 0.7)
    return o + P(strom([(-6, -h + 2), (b * 0.3, -h - 5), (b * 0.6, -h - 9), (b + 4, -h + 3)], [5, 8, 7, 4]), _t(BLECH, p)[0]) + P(keil((4, -h - 3), (b * 0.5, -h - 9), 1.4), _t(BLECH, p)[1])


def wappen(p, b=100, farbe=True):
    """Wappen von Steiningen, nach der Vorlage nachgezeichnet; Nullpunkt = Mitte. Farben gedämpft wie die Szene."""
    g, s = ('#1F6B3A', '#E4DCC4') if p['zeit'] == 'tag' else ('#174B2B', '#B9B79F')
    f = lambda x, y: (x - 125, y - 144)  # noqa: E731
    q = lambda *pts: [f(x, y) for x, y in pts]  # noqa: E731
    schild = 'M-122 -140L122 -140L122 20C122 88 70 128 0 142C-70 128 -122 88 -122 20Z'
    oben, unten = [(91, -141), (83, -116), (47, -102), (25, -56), (-13, -39), (-33, 6), (-75, 26), (-107, 78)], [(-75, 111), (-63, 64), (-25, 41), (0, 4), (47, -19), (61, -62), (90, -74), (121, -99)]
    welle = rund(oben) + 'L' + rund(unten)[1:] + 'L121 -141Z'
    i = f'wappen-{p["zeit"]}'
    o = P(schild, g) + P(welle, s)
    o += P(L(q((14, 141), (14, 65), (53, 29), (92, 65), (92, 141))), s) + P(_kreuz(-72, -115, 17, 3), K)
    # Türgewände der Allscheider Kapelle
    o += '<path d="' + L(q((34, 141), (34, 128), (37, 128), (37, 98), (34, 98), (34, 86), (37, 86), (37, 78), (33, 78), (33, 70), (53, 65), (73, 70), (73, 78), (69, 78), (69, 86), (72, 86), (72, 98), (69, 98), (69, 128), (72, 128), (72, 141))) + L(q((43, 141), (43, 78), (53, 74), (63, 78), (63, 141)), False) + f'" fill="none" stroke="{K}" stroke-width="2.4"/>'
    o += f'<g transform="translate(63 78) scale(1.42)">{P(strom([(-13, 0), (-19, -20), (-15, -38), (0, -46), (15, -38), (19, -20), (13, 0)], [8, 10, 11, 12, 11, 10, 8]), s)}{P("".join(f"M{x - 1.4} {y - 2.6}h2.8v5.2h-2.8Z" for x, y in ((-17, -13), (-17, -27), (-8, -41), (8, -41), (17, -27), (17, -13))), K)}</g>'
    for x, y in ((93, -29), (0, 100)):
        o += P(L([(x + math.sin(k * math.pi / 5) * (19 if k % 2 == 0 else 7.6), y - math.cos(k * math.pi / 5) * (19 if k % 2 == 0 else 7.6)) for k in range(10)]), s)
    return f'<g class="{i}" transform="scale({b / 244:.4g})">{o}<path d="{schild}" fill="none" stroke="{K}" stroke-width="9"/></g>'


# --- Frei gezeichnet ----------------------------------------------------------

def _sandfenster(p, x, y, b=15, h=23, an=True):
    """Fenster mit breitem Sandsteinrahmen wie am Bürgerhaus; (x, y) = Mitte der Unterkante."""
    stein, hell = _t(SANDSTEIN, p)
    o = form(L([(x - b / 2 - 4, y + 4), (x + b / 2 + 4, y + 4), (x + b / 2 + 4, y - h - 4), (x - b / 2 - 4, y - h - 4)]), stein, 1.8) + P(keil((x - b / 2 - 2, y + 1), (x - b / 2 - 2, y - h), 0.8), hell)
    o += form(L([(x - b / 2, y), (x + b / 2, y), (x + b / 2, y - h), (x - b / 2, y - h)]), p['fenster'] if an else '#1B2628', 1.6)
    return o + P(L([(x - 0.8, y), (x + 0.8, y), (x + 0.8, y - h), (x - 0.8, y - h)]), K)


@schief(400, 170, 0.9, -0.012)
def buergerhaus(p):
    """Bürgerhaus nach dem Foto: langer Putzbau, verglastes Bogentor, Sandsteinfenster, rote Tür, rechts das Tor der Feuerwehr. 420 breit."""
    stein, hell = _t(SANDSTEIN, p)
    bl, bh = _t(BLECH, p)
    # Feuerwehr, niedriger Anbau rechts
    o = _putz(p, [(146, -1), (146, -62), (232, -60), (232, -3)]) + P(L([(146, -1), (146, -9), (232, -11), (232, -3)]), bl)
    o += _dach(p, [(140, -58), (240, -56), (222, -92), (126, -95)], 6)
    tor = '#A03A5E' if p['zeit'] == 'tag' else '#63263D'
    o += form(L([(160, -1), (160, -47), (212, -46), (212, -2)]), tor, 2.8) + P(''.join(keil((162, y), (210, y + 0.6), 0.9) for y in range(-30, 0, 8)), K, 0.7) + malschrift('Feuerwehr', [(164, -34.5), (208, -34), (208, -44), (164, -45)], p['horn'], 0.06)
    # Haupthaus
    o += _stirn(p, -180, 104, 166, 48, -1) + _putz(p, [(-180, 0), (-180, -104), (150, -104), (150, 0)]) + P(L([(-180, 0), (-180, -12), (150, -12), (150, 0)]), bl)
    o += P(''.join(keil((x, -16 - U(0, 40)), (x + U(-2, 2), -34 - U(20, 58)), U(0.7, 1.4)) for x in range(-34, 6, 6)), _t(PUTZ, p)[1])
    # Bogentor aus Glas
    bogen = 'M-126 0L-126 -52Q-124 -72 -88 -74Q-52 -72 -50 -52L-50 0Z'
    o += teil('glimmen', schein(-88, -38, 46, p['fenster'], 0.1), 1.4, name='licht') + form(bogen, p['fenster'], 3.4)
    o += P('M-126 0L-126 -13L-50 -13L-50 0Z', bl) + P(''.join(L([(x, 0), (x + 2.6, 0), (x + 2.6, -72), (x, -72)]) for x in (-102, -77)) + L([(-126, -33), (-50, -33), (-50, -35), (-126, -35)]) + L([(-126, -12), (-50, -12), (-50, -14.4), (-126, -14.4)]), K)
    o += _fenster(p, -88, -79, 16, 14, False)
    for x, an in ((32, True), (66, False), (100, True), (132, True)):
        o += _sandfenster(p, x, -72, 13, 17, an)
    for x, an in ((32, True), (100, True), (132, False)):
        o += _sandfenster(p, x, -20, 14, 23, an)
    # Eingang: Sandsteingewände, rote Tür, zwei Leuchten, dunkle Stufen
    o += form(L([(52, 0), (52, -50), (81, -50), (81, 0)]), stein, 2.4) + form(L([(57, 0), (57, -45), (70, -45), (70, 0)]), '#8E1F2C' if p['zeit'] == 'tag' else '#561620', 2) + P(L([(71, 0), (76, 0), (76, -45), (71, -45)]), p['fenster']) + P(keil((67, -14), (67, -36), 1), p['horn'])
    o += ''.join(form(L([(x - 3, -40), (x + 3, -40), (x + 3, -46), (x - 3, -46)]), p['horn'], 1.6) for x in (47, 86))
    o += form(L([(40, 3), (40, -4), (134, -4), (142, 0), (136, 4)]), '#1B1F20', 2.2) + P(keil((44, 0), (132, 0), 1), bh)
    o += form(L([(39, -52), (95, -52), (95, -63), (39, -63)]), p['horn'], 1.8) + malschrift('Bürgerhaus', [(39, -52), (95, -52), (95, -63), (39, -63)], K, 0.14)
    # Dach, Rinne und Fallrohr
    o += _dach(p, [(-188, -100), (158, -100), (128, -168), (-210, -168)], 11) + _ortgang(p, -180, 104, 166, 48, -1)
    o += form(L([(-190, -101), (160, -101), (160, -96), (-190, -96)]), bl, 1.8) + form(L([(10, -97), (14, -97), (15, -1), (11, -1)]), bh, 1.6)
    # Basaltblöcke mit Strauch vor der Hausecke
    kr = rund([(-164 + math.cos(i * 0.628) * U(17, 24), -20 + math.sin(i * 0.628) * U(14, 20)) for i in range(10)], True)
    o += form(kr, p['wald'][0], 2.6) + P(''.join(keil((x, y), (x + U(3, 8), y + U(-5, 3)), U(1, 2)) for x, y in [(-164 + U(-15, 11), -20 + U(-13, 12)) for _ in range(26)]), p['wiesel'], 0.8)
    for x, b, h in ((-194, 26, 15), (-170, 24, 17), (-148, 20, 13)):
        o += form(rau(L([(x - b / 2, 7), (x - b * 0.42, 7 - h * 0.8), (x - b * 0.1, 7 - h), (x + b * 0.36, 7 - h * 0.85), (x + b / 2, 6)]), 0.9, 8), p['stein'], 2.4) + P(keil((x - b * 0.3, 9 - h), (x + b * 0.25, 9 - h), 1.4), p['steinl'])
    return o


def strom_linie(pts, w):
    return f'<path d="{L(pts, False)}" fill="none" stroke="{K}" stroke-width="{w}"/>'


def _rad(p, x, r, felge, stollen=0):
    """Rad auf dem Boden (y = 0): Reifen mit wenigen groben Stollen, helle Flanke, Felge mit Nabe."""
    def kreis(q, a=0.0):
        return rund([(x + math.cos(i * 0.5236) * (q + U(-a, a)), -r + math.sin(i * 0.5236) * (q + U(-a, a))) for i in range(12)], True)
    reifen, flanke = '#15191A', '#4A5152' if p['zeit'] == 'tag' else '#2F3839'
    o = ''
    if stollen:
        w = [i * 2 * math.pi / stollen + 0.1 for i in range(stollen)]
        o += P(''.join(L([(x + math.cos(v + d) * q, -r + math.sin(v + d) * q) for d, q in ((-0.13, r * 0.9), (-0.06, r * 1.07), (0.1, r * 1.07), (0.15, r * 0.9))]) for v in w), K)
    o += form(kreis(r * 0.97, r * 0.012), reifen, max(1.2, r * 0.09))
    o += P(''.join(keil((x + math.cos(v) * r * 0.78, -r + math.sin(v) * r * 0.78), (x + math.cos(v + 0.9) * r * 0.78, -r + math.sin(v + 0.9) * r * 0.78), r * 0.05, -0.12) for v in (3.5, 4.6)), flanke)
    o += form(kreis(r * 0.52, r * 0.01), felge, max(0.9, r * 0.07))
    if r > 12:
        o += P(''.join(keil((x + math.cos(v) * r * 0.2, -r + math.sin(v) * r * 0.2), (x + math.cos(v) * r * 0.47, -r + math.sin(v) * r * 0.47), r * 0.045) for v in (0.5, 1.76, 3.0, 4.27, 5.5)), K)
    return o + form(kreis(r * 0.17), reifen, max(0.5, r * 0.03))


def _rohr(pts, w, hell):
    """Gebogenes Rohr mit schmalem Licht an der Oberseite."""
    d = rund(pts, False)
    return f'<path d="{d}" fill="none" stroke="{K}" stroke-width="{n(w)}" stroke-linecap="round"/><path d="{d}" fill="none" stroke="{hell}" stroke-width="{n(w * 0.34)}" stroke-linecap="round"/>'


def _lack(p):
    """CI-nahes Rot der Mäher: Fläche, Licht, Schatten."""
    return ('#A5301B', '#D9694A', '#74200F') if p['zeit'] == 'tag' else ('#6B2116', '#A34A34', '#47140C')


def _halme(x0, x1, y, h, dicht=2.6):
    """Grasbüschel zwischen x0 und x1, h = Funktion der Höhe über x."""
    o, x = '', x0
    while x < x1:
        g = h(x) * U(0.7, 1.15)
        o += keil((x, y + 1), (x + U(-0.35, 0.35) * g, y - g), U(0.9, 1.6), U(-0.12, 0.12))
        x += dicht * U(0.6, 1.3)
    return o


def aufsitzmaeher(p):
    """Rasentraktor in CI-Rot, überzeichnet: riesiges Hinterrad, lange Haube mit Schmollmund, wehender Auspuff; Blick nach rechts, 130 breit."""
    rot, hell, tief = _lack(p)
    leder, naht = '#1F2425', p['metall']
    # Mähwerk mit Zähnen zwischen den Rädern
    o = form('M-12 -5L-9 -15Q6 -19 24 -15L27 -5Q6 -2 -12 -5Z', tief, 1.8) + P(keil((-6, -13.4), (21, -13.2), 0.9), hell) + P(''.join(L([(x, -5.6), (x + 4.6, -5.4), (x + 2, 0.4)]) for x in (-9, -3.4, 2.2, 7.8, 13.4, 19)), p['horn'])
    # Lenksäule und Lenkrad, dahinter der hohe Sitz
    o += _rohr([(12, -50), (9, -62), (1, -75)], 3.6, naht) + form('M-11 -82Q-8 -86 2 -80Q13 -74 14 -69Q11 -67 1 -73Q-9 -78 -11 -82Z', leder, 1.6)
    o += form('M-37 -56Q-49 -74 -49 -92Q-46 -101 -36 -98Q-30 -94 -30 -80L-24 -64Q-11 -66 -5 -61Q-3 -55 -8 -53L-33 -52Z', leder, 2)
    o += P(keil((-43, -89), (-34, -63), 1.3, 0.08) + keil((-24, -60), (-10, -59.4), 1), naht, 0.7)
    o += form('M-15 -22L-13 -36L16 -38L16 -22Z', '#1B1F20', 1.6)
    # Auspuff
    o += _rohr([(28, -50), (27, -63), (31, -72), (37, -76)], 4.4, naht)
    # Kotflügel und lange, vorn hochgezogene Haube
    o += form('M-67 -28Q-69 -56 -43 -58L-12 -54Q-6 -52 -6 -45L-9 -31L-13 -29Q-17 -50 -38 -52Q-59 -50 -61 -28Z', rot, 2) + P(keil((-58, -47), (-15, -52), 1.7, 0.14), hell)
    o += form('M6 -20L8 -48Q26 -56 48 -53Q64 -52 66 -40L63 -20Q34 -16 6 -20Z', rot, 2.2) + P('M7 -20L7.5 -26Q36 -22 63.6 -27L63 -20Q34 -16 7 -20Z', tief) + P(keil((12, -48.6), (54, -50), 1.8, -0.06), hell)
    o += P(''.join(keil((x, -43), (x - 2.4, -31), 1.2) for x in (16, 21.5, 27, 32.5)), K)
    # Scheinwerfer als müder Blick, Kühler als Mund
    o += form(rund([(52, -47), (59, -43.5), (57, -37), (50, -37), (47, -42)], True), p['auge'], 1.5) + form('M46 -44Q53 -52 61 -44Q54 -45.6 46 -44Z', tief, 1.2) + P(rund([(55, -42.4), (57, -40.6), (55.4, -38.8), (53.6, -40.4)], True), K)
    o += form('M47 -31Q56 -34 64 -30L63 -24Q55 -27 48 -25Z', K, 0) + P(''.join(L([(x, -31.4), (x + 3, -31.4), (x + 2.7, -26.6), (x + 0.2, -26.8)]) for x in (49.4, 53.6, 57.8)), p['horn'])
    return o + _rad(p, -38, 25, p['messing'], 13) + _rad(p, 43, 13, p['messing'], 10)


def handmaeher(p):
    """Schiebemäher, überzeichnet: dicker Motor, geschwungener Holm nach links oben, Zähne am Gehäuse."""
    rot, hell, tief = _lack(p)
    grau = p['metall']
    # Fangkorb hinter dem Gehäuse, Holm mit Griff und Bügel
    o = form('M-50 -9Q-58 -28 -47 -35L-24 -30L-20 -10Q-36 -3 -50 -9Z', '#2A3230', 1.8) + P(''.join(keil((x, -30), (x - 1.5, -9), 0.8, 0.06) for x in (-44, -37, -30)), grau, 0.6)
    o += _rohr([(-15, -15), (-31, -34), (-41, -56), (-53, -68), (-67, -64)], 3.4, grau) + _rohr([(-44, -58), (-54, -62), (-64, -59)], 1.6, grau)
    # Gehäuse mit Zähnen
    o += P(''.join(L([(x, -8.4), (x + 4.4, -8), (x + 2.2, -2.6)]) for x in (-10, -5, 0, 5, 10)), p['horn'])
    o += form('M-28 -8L-25 -21Q-12 -26 14 -23Q30 -21 34 -8Q4 -5 -28 -8Z', rot, 2) + P('M-27 -8L-26.4 -11.6Q4 -8.6 32.6 -11.6L34 -8Q4 -5 -27 -8Z', tief) + P(keil((-20, -20.6), (22, -20), 1.3, -0.05), hell)
    # Motor mit Haube, Lüftung, Tankdeckel und Auspuff
    o += form('M-11 -23L-10 -31L15 -31L16 -23Z', '#4A5254' if p['zeit'] == 'tag' else '#2E393B', 1.5) + form('M-14 -31Q-15 -46 1 -47Q18 -46 20 -31Z', '#1B1F20', 1.8) + form('M-8 -45L-9 -52L0 -53L1 -47Z', p['messing'], 1.2)
    o += P(''.join(keil((x, -42), (x + 2, -34), 0.9) for x in (3, 7.5, 12)), grau) + _rohr([(15, -27), (22, -28), (25, -34)], 3, grau)
    return o + _rad(p, -20, 9.5, grau, 9) + _rad(p, 26, 7, grau, 8)


@schief(380, 140, 1.9, 0.06)
def maeherladen(p):
    """Fachhandel für Rasenmäher: Halle mit Blechdach, Schaufenster mit Regal, Glastür, Rolltor, davor die Ware.

    Auf dem Dach wächst Gras, ein Mäher hat es zur Hälfte geschnitten. 330 breit (freie Darstellung).
    """
    bl, bh = _t(BLECH, p)
    dunkel = _t(PUTZ, p)[1]
    warm = '#8A4A14' if p['zeit'] == 'tag' else '#7A4012'
    o = _stirn(p, -150, 86, 122, 48, -1) + _putz(p, [(-150, 0), (-150, -86), (150, -86), (150, 0)], k=2.6) + P(L([(-150, 0), (-150, -9), (150, -9), (150, 0)]), p['stein'])
    o += P(L([(-150, -86), (150, -86), (150, -79), (-150, -80)]), dunkel) + P(''.join(keil((x, -14), (x + U(-1, 1), -14 - U(14, 34)), 0.9) for x in (127, 133, 140, 145)), dunkel)
    # Blechdach mit Stehfalzen: heller Falz, daneben ein schmaler Schatten
    ecken = [(-159, -81), (162, -82), (136, -126), (-181, -126)]
    o += form(L(kante([*ecken, ecken[0]], 0.8, 30)), bl, 2.6)
    falz = [((-159 + 321 * t, -84), (-181 + 317 * t, -124.4)) for t in (i / 15 for i in range(1, 15))]
    o += P(''.join(L([u, (u[0] + 4.5, u[1]), (v[0] + 2.5, v[1]), v]) for u, v in falz), K, 0.24) + P(''.join(L([u, v, (v[0] - 1.1, v[1]), (u[0] - 1.3, u[1])]) for u, v in falz), bh)
    o += P(L([(-181, -126), (136, -126), (138, -122.6), (-179.4, -122.6)]), bh, 0.55) + _ortgang(p, -150, 86, 122, 48, -1, bl)
    # Dachrinne und Fallrohr
    o += form(L([(142, -80), (145.6, -80), (146, -3), (142.4, -3)]), bh, 1.3) + form(L([(-162, -83), (164, -84), (163, -79), (-161, -78)]), bh, 1.7)
    # Schaufenster: Regal mit Ware im Gegenlicht, Rahmen, Spiegelung, Fensterbank
    o += teil('glimmen', schein(-74, -34, 40, p['fenster'], 0.09), 2, name='schaufenster') + form(L([(-134, -11), (-134, -55), (-20, -55), (-20, -11)]), p['fenster'], 2.4)
    regal = ''.join(L([(x, -36), (x + 32, -36), (x + 32, -34.4), (x, -34.4)]) for x in (-131, -93, -55))
    ware = ''.join('M{0} -36L{0} -{1}Q{2} -{3} {4} -{1}L{4} -36Z'.format(x, 36 + h * 0.8, x + b / 2, 36 + h, x + b) for x, b, h in ((-128, 7, 10), (-118, 5, 7), (-110, 8, 12), (-90, 9, 8), (-78, 5, 12), (-70, 6, 9), (-52, 7, 12), (-42, 6, 8), (-33, 8, 10)))
    o += P(regal + ware, warm) + f'<g opacity=".75">{bei(-105, -12, handmaeher(p), 0.4)}{bei(-34, -12, handmaeher(p), 0.4)}</g>'
    o += P(''.join(L([(x, -13), (x + b, -13), (x + b + 14, -54), (x + 14, -54)]) for x, b in ((-86, 6), (-76, 2.4))), '#FFFFFF', 0.2)
    o += P(''.join(L([(x, -11), (x + 1.8, -11), (x + 1.8, -55), (x, -55)]) for x in (-97, -59)), K) + form(L([(-138, -7), (-16, -7), (-17, -11), (-137, -11)]), p['steinl'], 1.6)
    # Glastür
    o += form(L([(-10, -1), (-10, -57), (13, -57), (13, -1)]), bl, 2) + P(L([(-6, -12), (-6, -53), (9, -53), (9, -12)]), p['fenster']) + P(L([(-4, -14), (-1, -14), (6, -51), (3, -51)]), '#FFFFFF', 0.2) + P(keil((7, -32), (7, -23), 1.1), K)
    # Rolltor mit Kasten und breiten Lamellen
    o += form(L([(22, -1), (22, -58), (120, -58), (120, -1)]), bl, 2.4) + P(''.join(L([(24, y), (118, y), (118, y + 1.6), (24, y + 1.6)]) for y in range(-44, -4, 8)), K, 0.4) + P(''.join(L([(24, y - 1), (118, y - 1), (118, y), (24, y)]) for y in range(-44, -4, 8)), bh, 0.7)
    o += form(L([(20, -51), (122, -51), (122, -59), (20, -59)]), bh, 1.7)
    # Grasdach: rechts noch hoch, links schon gemäht
    o = P(_halme(-176, 132, -125, lambda x: 5 if x < -52 else 19 + 4 * math.sin(x / 13)), p['wald'][0]) + o + P(_halme(-178, 133, -124, lambda x: 4.5 if x < -52 else 12 + 4 * math.sin(x / 9)), p['wiesel'])
    o += bei(-72, -124, handmaeher(p), 0.62, -3) + P(''.join(keil((x, y), (x - U(3, 7), y + U(-5, 4)), 1.2) for x, y in [(-108 - 5 * i + U(-2, 2), -132 - 13 * math.sin(i / 2.6) + U(-6, 6)) for i in range(11)]), p['wiesel'])
    # Ladenschild: schiefes Brett vor der Traufe, Schrift mit Schatten
    brett = [(-140, -58), (128, -64), (133, -96), (-136, -91)]
    o += form(L(brett), CI_GRUEN, 2.6) + P(''.join(keil(a, b, 0.8) for a, b in (((-130, -62), (-64, -63.6)), ((60, -65.6), (122, -67)), ((-128, -88), (-88, -88.6)), ((94, -91.4), (126, -92)))), CI_GOLD, 0.5)
    wort = [(-122, -60.4), (116, -65.4), (119, -93.4), (-119, -89)]
    o += malschrift('Rasenmäher', [(x + 1.7, y + 1.7) for x, y in wort], K, 0.12, 1.7, 0.05, 1.8) + malschrift('Rasenmäher', wort, CI_GOLD, 0.12, 1.7, 0.05, 0.9)
    # Ware: der Traktor bäumt sich auf und wirft Gras hoch
    gras = P(''.join(keil((x, y), (x - U(3, 7), y - U(2, 7)), 1.2) for x, y in [(8 + U(-12, 10), -2 - U(0, 24)) for _ in range(12)]), p['wiesel'])
    return o + gras + bei(72, 8, aufsitzmaeher(p), 0.86, -9) + bei(-44, 8, handmaeher(p), 0.86) + bei(-108, 11, handmaeher(p), 0.9, -7)


def linde(p, h=200, seed=3):
    """Baum mit dichter, dunkler Krone."""
    wuerfeln(seed)
    o = form(strom([(0, 2), (-h * 0.01, -h * 0.2), (h * 0.01, -h * 0.5)], [h * 0.075, h * 0.06, h * 0.05]) + strom([(0, -h * 0.26), (-h * 0.09, -h * 0.4), (-h * 0.16, -h * 0.5)], [h * 0.04, h * 0.03, h * 0.02]) + strom([(0, -h * 0.24), (h * 0.1, -h * 0.38), (h * 0.17, -h * 0.5)], [h * 0.04, h * 0.03, h * 0.02]), p['rinde'], 3)
    o = form('M' + 'L'.join(f'{n(x * h)} {n(y * h)}' for x, y in ((-0.085, 0.012), (-0.045, -0.02), (-0.032, -0.09), (0.03, -0.09), (0.04, -0.025), (0.09, 0.008), (0.03, 0), (0.005, 0.016), (-0.03, 0.002))) + 'Z', p['rinde'], 3) + o
    kr = rund([(math.cos(i * 0.628) * h * 0.23, -h * 0.66 + math.sin(i * 0.628) * h * 0.18) for i in range(10)], True)
    for i in range(13):  # Laubballen am Rand, damit die Krone nicht zum Ei wird
        w, r = i * 0.483 + U(-0.14, 0.14), U(0.82, 1.08)
        x, y, g = math.cos(w) * r * h * 0.25, -h * 0.66 + math.sin(w) * r * h * 0.2, h * U(0.075, 0.125)
        kr += rund([(x + math.cos(i * 0.785) * g * U(0.8, 1.2), y + math.sin(i * 0.785) * g * U(0.75, 1.1)) for i in range(8)], True)
    bl = ''
    for _ in range(int(h * 0.9)):
        w, r = U(0, 6.28), U(0, 1) ** 0.5
        x, y = math.cos(w) * r * h * 0.29, -h * 0.67 + math.sin(w) * r * h * 0.24
        bl += keil((x, y), (x + U(3, 9), y + U(-5, 4)), U(1, 2.4))
    return o + teil('wiegen', f'<path d="{kr}" fill="none" stroke="{K}" stroke-width="5"/>' + koerper(kr, p['wald'][0], None, 0, (0.6, -0.8), h * 0.075) + P(bl, p['wiesel'], 0.8), seed, um=(0, 0), grad=0.7, name='krone')


@schief(420, 130, 0.9, 0)
def friedhof(p):
    """Friedhof als stiller Ort: Bruchsteinmauer, offenes Eisentor, Linden, Blumen. Bewusst ohne Grabkreuze."""
    f, hl = _t(BRUCHSTEIN, p)
    o = bei(-120, -6, linde(p, 190, 4)) + bei(118, -6, linde(p, 220, 7)) + bei(16, -10, linde(p, 150, 9))
    wuerfeln(21)
    for x0, x1 in ((-200, -34), (34, 200)):
        o += form(L(kante([(x0, 0), (x0, -40), (x1, -42), (x1, 0), (x0, 0)], 1.6, 18)), f, 3)
        s, h = '', ''
        for y in (-10, -20, -30):
            s += keil((x0, y), (x1, y), 1)
            x = x0 + U(4, 14)
            while x < x1:
                s += keil((x, y), (x + U(-1, 1), y + 10), 0.9)
                h += keil((x + 3, y + 3), (x + U(8, 14), y + 3), 1)
                x += U(14, 26)
        o += P(s, K) + P(h, hl, 0.7) + form(L([(x0 - 4, -38), (x0 - 2, -47), (x1 + 2, -48), (x1 + 4, -40)]), p['stein'], 2.4)
    for s in (-1, 1):
        o += form(L([(s * 28, 2), (s * 28, -62), (s * 42, -62), (s * 42, 2)]), f, 2.8) + form(L([(s * 25, -60), (s * 45, -60), (s * 35, -74)]), p['stein'], 2.4)
        o += ''.join(strom_linie([(s * x, -1), (s * x, -44 - (27 - x) * 0.5)], 2) for x in (8, 14, 20, 26)) + strom_linie([(s * 7, -12), (s * 27, -12)], 2.4) + strom_linie([(s * 7, -40), (s * 27, -36)], 2.4)
    for x in (-186, -150, -112, -72, 66, 104, 150, 190):
        o += P(''.join(keil((x + U(-9, 9), 3), (x + U(-12, 12), -U(8, 17)), 1.4) for _ in range(8)), p['wiesel']) + ''.join(f'<circle cx="{n(x + U(-11, 11))}" cy="{n(-U(6, 17))}" r="2.6" fill="{c}"/>' for c in (p['horn'], p['tierl'], p['lack'], p['horn']))
    return o


@schief(190, 130, 1.2, 0.03)
def haltestelle(p):
    """Die einzige Bushaltestelle: Wartehäuschen aus Holz mit Bank, Schild mit H."""
    hz, hl = p['holz'], p['holzl']
    o = form(L([(-62, 0), (-62, -74), (-77, -98), (-92, -74), (-92, -6)]), '#241710' if p['zeit'] == 'tag' else '#15100C', 3) + form(L([(-62, 0), (-62, -74), (52, -74), (52, 0)]), hz, 3) + P(''.join(keil((x, -4), (x, -70), 1.2) for x in range(-56, 52, 8)), hl, 0.7)
    o += P(L([(-50, -2), (-50, -64), (40, -64), (40, -2)]), K) + teil('glimmen', schein(-5, -48, 40, p['fenster'], 0.12), 0.8, name='lampe') + form(L([(-44, -20), (34, -20), (34, -26), (-44, -26)]), hl, 2) + ''.join(strom_linie([(x, -2), (x, -20)], 4) for x in (-36, 26))
    o += _dach(p, [(-69, -69), (64, -70), (46, -100), (-84, -101)], 5) + form(L([(-82, -103), (-101, -69), (-96, -66), (-80, -93)]), p['dach'], 2.4)
    o += strom_linie([(88, 0), (88, -112)], 5) + f'<circle cx="88" cy="-112" r="19" fill="{CI_GOLD if p["zeit"] == "tag" else "#A98B34"}" stroke="{K}" stroke-width="3"/><circle cx="88" cy="-112" r="14.5" fill="none" stroke="#1F6B3A" stroke-width="2.4"/>'
    return o + malschrift('H', [(76, -103), (100, -103), (100, -121), (76, -121)], '#1F6B3A', 0.08, 0.7)


def pferd(p):
    """Pferd der Steininger Pferdesegnung, Mähne als Irokese; grast oder schaut nach links. 210 hoch."""
    f, hell = ('#4A3226', '#8F6A4C') if p['zeit'] == 'tag' else ('#2B211C', '#66503F')
    rumpf = rund([(-62, -152), (-30, -147), (10, -141), (46, -149), (76, -148), (96, -128), (96, -100), (74, -86), (40, -84), (4, -78), (-32, -82), (-62, -96), (-74, -124)], True)
    beine = ''.join(strom(q, w) for q, w in (
        ([(78, -118), (82, -84), (92, -60), (84, -32), (84, -6), (81, 1)], [48, 34, 17, 11, 11, 17]), ([(56, -108), (62, -76), (74, -56), (64, -30), (62, -6), (59, 1)], [40, 28, 16, 11, 11, 17]),
        ([(-52, -112), (-50, -74), (-49, -50), (-50, -28), (-50, -6), (-53, 1)], [36, 22, 15, 10, 11, 17]), ([(-34, -104), (-30, -72), (-36, -50), (-30, -28), (-28, -6), (-31, 1)], [32, 20, 14, 10, 11, 17])))
    hals = strom([(-22, -112), (-60, -144), (-82, -180), (-94, -208)], [58, 54, 38, 30])
    kopf = strom([(-86, -212), (-108, -200), (-130, -178), (-144, -164)], [30, 33, 22, 18])
    ohr = strom([(-90, -222), (-88, -236), (-92, -246)], [10, 8, 1]) + strom([(-80, -220), (-74, -234), (-76, -244)], [10, 8, 1])
    schw = strom([(90, -138), (112, -124), (118, -86), (108, -46), (112, -26)], [12, 18, 20, 14, 2])
    maehne = ''.join(L([(x, y), (x + dx, y + dy), (x + 7, y + 13)]) for x, y, dx, dy in ((-84, -220, 4, -30), (-78, -208, 14, -28), (-72, -196, 20, -25), (-66, -183, 24, -22), (-58, -170, 26, -18), (-49, -158, 26, -13)))
    o = teil('schwanz', form(schw, K, 1), um=(90, -138), name='schweif') + form(beine, f, 3.4) + P(''.join(L([(x - 11, 5), (x + 8, 5), (x + 6, -7), (x - 7, -7)]) for x in (83, 61, -51, -29)), K)
    o += form(rumpf, f, 4) + P(beine, f) + P(''.join(L([(x - 11, 5), (x + 8, 5), (x + 6, -7), (x - 7, -7)]) for x in (83, 61, -51, -29)), K) + P(''.join(keil((x, -146 + abs(x - 10) * 0.05), (x - 12, -132 + abs(x) * 0.05), 1.8) for x in range(-40, 86, 9)) + ''.join(keil((58 + i * 6, -136 + i * 5), (52 + i * 6, -112 + i * 4), 1.6) for i in range(4)), hell, 0.85)
    v = form(maehne, p['glut'], 3) + form(hals, f, 4) + P(rund([(-58, -140), (-20, -138), (0, -110), (-30, -90), (-60, -100)], True), f) + form(ohr, f, 2.6) + form(kopf, f, 3.6)
    v += P(''.join(keil((-60 - i * 6, -146 - i * 11), (-68 - i * 5, -134 - i * 10), 1.6) for i in range(5)) + keil((-98, -200), (-126, -176), 1.8), hell, 0.85)
    v += form('M-108 -204Q-102 -210 -96 -204Q-102 -199 -108 -204Z', p['auge'], 2) + f'<circle cx="-103" cy="-204" r="2" fill="{K}"/><circle cx="-143" cy="-168" r="2.4" fill="{K}"/>' + strom_linie([(-146, -158), (-134, -160)], 2)
    # Halfter mit Messingring
    v += f'<path d="M-122 -200L-118 -170M-119 -186L-84 -196" fill="none" stroke="{p["lack"]}" stroke-width="4.4"/><circle cx="-119" cy="-185" r="4.4" fill="none" stroke="{p["messing"]}" stroke-width="2.6"/>'
    return o + teil('wittern', v, 1, um=(-46, -128), name='kopf')


# --- Das Dorf in der Nähe ------------------------------------------------------

def ruhig(text):
    """Bewegliche Teile stilllegen: In der Ferne sieht man sie kaum, und die Szene bleibt bei wenigen Ebenen."""
    return re.sub(r'<g class="\w+"( data-teil="[^"]*")? style="[^"]*"', '<g', text)


def dorf(p, s=1.0, voll=True):
    """Steiningen aus der Ferne: immer dieselbe Silhouette, die Kirche in der Mitte. Nullpunkt = Fuß der Kirche, etwa 900 breit."""
    vorher = metal._z[0]  # der Zufall der umgebenden Szene läuft danach unverändert weiter
    wuerfeln(1193)
    rot = ('#6B3A30', '#A5654F') if p['zeit'] == 'tag' else ('#3A2421', '#6B453A')
    teile = []
    # (x, y, Maß, gespiegelt, Dach, Fenster); hintere zuerst
    for x, y, g, sp, d, l in ((-330, -46, 0.62, 0, None, 1), (-236, -58, 0.6, 1, None, 2), (-150, -52, 0.66, 0, rot, 3), (170, -56, 0.64, 0, None, 4), (262, -62, 0.6, 1, None, 5), (350, -52, 0.62, 0, rot, 6), (440, -40, 0.62, 0, None, 7)):
        teile.append(bei(x, y, hof(p, 84, 104, 54, 44, dach=d, licht=l), g, 0, sp))
    teile.append(bei(-40, -8, mauritius(p), 0.86))
    for x, y, g, sp, d, l in ((-400, 0, 0.84, 0, None, 2), (-262, 6, 0.86, 1, None, 5), (190, 2, 0.86, 0, None, 3), (330, 8, 0.8, 0, None, 1), (452, 2, 0.82, 1, None, 4)):
        teile.append(bei(x, y, hof(p, 88, 112, 56, 46, dach=d, licht=l), g, 0, sp))
    if voll:
        for x, y, h, sd in ((-196, 10, 90, 3), (128, 8, 84, 5), (400, 12, 100, 8), (-460, 8, 96, 6)):
            teile.append(bei(x, y, linde(p, h, sd)))
    metal._z[0] = vorher
    return bei(0, 0, ruhig(''.join(teile)), s)


def einsetzen(nacht, fn, x, y, s=1.0, spiegeln=False):
    """Bau aus diesem Modul in eine Szene mit den Paletten TAG und NACHT setzen; ruht und behält seine Farben."""
    vorher = metal._z[0]
    wuerfeln(f'{fn.__name__}{x}')
    o = fertig(ruhig(bei(x, y, fn(metal.MNACHT if nacht else metal.MTAG), s, 0, spiegeln)))
    metal._z[0] = vorher
    return o


@schief(160, 190, 0.7, 0.03)
def ortsschild(p):
    """Ortstafel am Dorfeingang, darunter das Wappen. 150 breit, 190 hoch."""
    gelb = '#D9A92B' if p['zeit'] == 'tag' else '#8F7428'
    o = ''.join(form(L([(x - 4, 2), (x + 4, 2), (x + 4, -186), (x - 4, -186)]), p['metall'], 2.6) for x in (-58, 58))
    o += form(L(kante([(-78, -106), (78, -108), (77, -190), (-77, -188), (-78, -106)], 0.8, 40)), gelb, 3.6) + f'<path d="{L([(-71, -112), (71, -113), (70, -184), (-70, -182)])}" fill="none" stroke="{K}" stroke-width="2.4"/>'
    o += malschrift('Steiningen', [(-69, -141), (69, -142), (69, -179), (-69, -178)], K, 0.1, 0.7) + malschrift('Landkreis Vulkaneifel', [(-64, -117), (64, -118), (64, -134), (-64, -133)], K, 0.1, 0.7)
    return o + bei(0, -66, wappen(p, 56))
