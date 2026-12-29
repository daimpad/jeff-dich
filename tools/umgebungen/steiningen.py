"""Steiningen: die Bauten des Dorfs nach Fotos, dazu das Dorf aus der Ferne für alle Landschaften.

Nach Vorlage: Kirche St. Mauritius, Kapelle bei Allscheid (außen und innen), Bürgerhaus mit Feuerwehr, Fachwerkhaus, Bruchsteinscheune, Holzstapel, Wappen.
Frei gezeichnet, weil Fotos fehlen: Rasenmäher-Fachhandel, Friedhof, Bushaltestelle.
Nullpunkt ist jeweils der Standpunkt, `p` eine Palette aus metal.py.
"""

import functools
import math
import re

from bewegung import teil
from freihand import malschrift
from krumm import schief
import metal
from metal import K, L, P, U, bei, form, kante, keil, koerper, n, rau, rund, strom, wuerfeln
from rock import CI_GOLD, CI_GRUEN
from stimmung import fertig

SANDSTEIN = {'tag': ('#8A4A3A', '#C07A5E'), 'nacht': ('#5C2F28', '#8E5444')}
TUER = {'tag': '#5E1F1C', 'nacht': '#3F1614'}
PUTZ = {'tag': ('#DACFAF', '#A99F86'), 'nacht': ('#A3A896', '#6A736A')}
BRUCHSTEIN = {'tag': ('#8B7A5C', '#C2AE84'), 'nacht': ('#4A493D', '#7F7D66')}
BLECH = {'tag': ('#4F5A60', '#8D989A'), 'nacht': ('#2B373B', '#566A6E')}


def _eigener_wurf(seed):
    """Zeichnung mit eigenem Zufall: Das Motiv sieht überall gleich aus und verschiebt nichts in der Szene, die es einsetzt."""
    def aussen(fn):
        @functools.wraps(fn)
        def innen(p, *a, **k):
            vorher = metal._z[0]
            wuerfeln(seed)
            try:
                return fn(p, *a, **k)
            finally:
                metal._z[0] = vorher
        return innen
    return aussen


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
    o = form(_bogen(x, y + r * 0.7, b + r * 2, h + r * 1.7), stein, 2.4) + P(keil((x - b / 2 - r * 0.5, y - 2), (x - b / 2 - r * 0.5, y - h * 0.7), 0.9), hell)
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
    o += form(L([(-51, -72), (-44, -72), (-42, -82), (-53, -82)]), p['fenster'], 2) + P(L([(-55, -81), (-40, -81), (-47, -88)]), K)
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
    o += form(L(q((38, -52), (64, -52), (64, -60), (51, -65), (38, -60))), p['fenster'], 2.4) + P(''.join(L(q((x, -52), (x + 1.2, -52), (x + 1.2, -64), (x, -64))) for x in (42, 47.5, 53, 58.5)), K)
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
    o += form(bogen, p['fenster'], 3.4)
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


def _traktorrad(x, r, felge, licht, stollen, profil):
    """Ackerrad von der Seite: schräge Stollen, Flanke mit Lichtkante, tiefe Felge mit Schrauben; steht mit den Stollen auf y = 0."""
    y = -r * 1.06

    def kr(q, a=0.0):
        return rund([(x + math.cos(i * 0.5236) * (q + U(-a, a)), y + math.sin(i * 0.5236) * (q + U(-a, a))) for i in range(12)], True)

    def pol(v, q):
        return x + math.cos(v) * q, y + math.sin(v) * q

    def sichel(q0, q1, v0, v1, schritte=9):
        """Mondförmige Fläche zwischen zwei Halbmessern, an den Enden spitz."""
        ws = [v0 + (v1 - v0) * i / schritte for i in range(schritte + 1)]
        return L([pol(v, q0) for v in ws] + [pol(v, q0 + (q1 - q0) * math.sin(math.pi * (v - v0) / (v1 - v0))) for v in reversed(ws)])

    gummi, flanke, kante_ = profil
    o = ''
    for i in range(stollen):
        v, d = i * 2 * math.pi / stollen + 0.1 + U(-0.02, 0.02), 2 * math.pi / stollen
        klotz = [pol(v - d * 0.3, r * 0.86), pol(v - d * 0.12, r * 1.06), pol(v + d * 0.32, r * 1.05), pol(v + d * 0.26, r * 0.86)]
        o += form(L(klotz), gummi, r * 0.05)
        if math.sin(v) < 0.25:
            o += P(keil(pol(v - d * 0.06, r * 1.01), pol(v + d * 0.26, r * 1.005), r * 0.03), kante_)
    o += form(kr(r * 0.93, r * 0.008), gummi, r * 0.06)
    # Rippen der Stollen laufen auf die Flanke
    o += P(''.join(keil(pol(v, r * 0.9), pol(v + 0.13, r * 0.74), r * 0.075) for v in (i * 2 * math.pi / stollen + 0.12 for i in range(stollen))), flanke)
    o += P(sichel(r * 0.7, r * 0.635, 3.3, 5.9), kante_)
    # Felge: Horn, Schüssel mit Schattenseite, Nabe
    tief, hell = licht
    o += form(kr(r * 0.6, r * 0.006), felge, r * 0.055) + P(sichel(r * 0.575, r * 0.5, 3.5, 5.7), hell)
    o += form(kr(r * 0.47), tief, r * 0.035) + P(sichel(r * 0.455, r * 0.24, 0.1, 2.7), felge)
    for i in range(5):
        v = i * 1.2566 + 0.35
        o += form(L([pol(v - 0.2, r * 0.17), pol(v - 0.13, r * 0.46), pol(v + 0.13, r * 0.46), pol(v + 0.2, r * 0.17)]), felge, r * 0.03)
        o += P(keil(pol(v - 0.1, r * 0.22), pol(v - 0.07, r * 0.43), r * 0.022), hell)
    o += form(kr(r * 0.21), felge, r * 0.04) + P(sichel(r * 0.19, r * 0.12, 3.4, 5.6), hell)
    for i in range(5):
        o += P(rund([(pol(i * 1.2566 + 0.98, r * 0.145)[0] + math.cos(w) * r * 0.03, pol(i * 1.2566 + 0.98, r * 0.145)[1] + math.sin(w) * r * 0.03) for w in (0, 1.57, 3.14, 4.71)], True), K)
    return o + P(kr(r * 0.075), K)


@_eigener_wurf(23)
def aufsitzmaeher(p, blick='müde'):
    """Rasentraktor in CI-Rot, überzeichnet: riesiges Hinterrad, lange Haube mit Schmollmund, klappernder Auspuff; Blick nach rechts, 130 breit.

    Aufbau von hinten nach vorn: ferne Räder, Rahmen, Mähwerk, Motor, Lenkung, Sitz, Blech, Gesicht, nahe Räder. Alle Flächen sind deckend.
    blick: müde (Lid halb unten), weit (verliebt), schreck (kleine Pupille), schlitz (fast geschlossen),
    traurig (Lid fällt nach hinten ab, eine Träne aus Kühlwasser), wut (Lid fällt steil nach vorn ab).
    """
    rot, hell, tief = _lack(p)
    tag = p['zeit'] == 'tag'
    glanz, dunkelrot = ('#F0A07E', '#4E150B') if tag else ('#C9694C', '#300D08')
    leder, lederhell, ledertief = ('#2B3132', '#566062', '#171B1C') if tag else ('#222829', '#434D4F', '#121617')
    stahl, stahlhell, stahltief = ('#66706F', '#A9B2AC', '#343C3D') if tag else ('#3E494A', '#758280', '#20282A')
    messing, felgentief, felgenhell = p['messing'], '#7A5312' if tag else '#4C3410', '#F2CF72' if tag else '#C79A45'
    rost = '#B4602A' if tag else '#6E3A1C'
    zahn, zahntief = p['horn'], '#A89C78' if tag else '#77704F'
    profil = ('#1A1F20', '#262D2E', '#59625F') if tag else ('#14181A', '#20272A', '#424C4C')
    felge = (messing, (felgentief, felgenhell))

    def schraube(x, y, r=1.0):
        return P(rund([(x + math.cos(w) * r, y + math.sin(w) * r) for w in (0, 1.05, 2.1, 3.14, 4.2, 5.24)], True), K) + P(keil((x - r * 0.5, y - r * 0.3), (x + r * 0.5, y - r * 0.5), r * 0.3), stahlhell)

    def abplatzer(x, y, r):
        """Abgeplatzter Lack: kleine runde Stelle mit dunklem Rand."""
        def fleck(q):
            return rund([(x + math.cos(w) * r * q * k * 1.5, y + math.sin(w) * r * q * k) for w, k in ((0, 1), (0.9, 0.75), (1.8, 1.05), (2.7, 0.85), (3.6, 1.1), (4.5, 0.7), (5.4, 0.95))], True)
        return P(fleck(1.35), dunkelrot) + P(fleck(1), rost)

    # Räder der abgewandten Seite, Rahmen mit Lochreihe, Kupplung hinten
    o = ''.join(form(rund([(x + math.cos(i * 0.5236) * r, y + math.sin(i * 0.5236) * r) for i in range(12)], True), profil[0], 1.4) for x, y, r in ((-27, -23, 21), (52, -12.6, 11)))
    o += _rohr([(-58, -24), (-66, -23), (-69, -20)], 3.4, stahl) + form(rund([(-70, -23), (-67, -24.4), (-65.6, -21.6), (-68, -19.4), (-71, -20.4)], True), stahl, 1)
    o += form(L([(-34, -29), (62, -23), (63, -18.4), (-34, -21)]), stahltief, 1.6) + P(keil((-6, -25.6), (60, -21.8), 0.8), stahl)
    # Mähwerk: Aufhängung, Keilriemen, Haube mit Falz, Auswurf, Zähne, Stützrolle
    o += _rohr([(-7, -24), (-5, -15)], 2.4, stahlhell) + _rohr([(23, -23), (21, -14)], 2.4, stahlhell)
    o += form('M-1 -16L0 -20.4L15 -20.8L16 -16Z', stahltief, 1.1) + P(L([(0, -18.9), (15.4, -19.2), (15.6, -17.7), (-0.4, -17.4)]), K) + P(keil((1, -20), (14, -20.3), 0.5), stahlhell)
    o += P(''.join(L([(x, -6.2), (x + 4.9, -6), (x + 2.1 + U(-0.5, 0.5), 0.6 + U(-0.7, 0.4))]) for x in (-11, -5.4, 0.2, 5.8, 11.4, 17, 22.4)), K)
    o += P(''.join(L([(x + 0.6, -6.2), (x + 4.3, -6), (x + 2.1, -0.4 + U(-0.5, 0.4))]) for x in (-11, -5.4, 0.2, 5.8, 11.4, 17, 22.4)), zahn) + P(''.join(L([(x + 3, -6), (x + 4.3, -6), (x + 2.1, -0.8)]) for x in (-11, -5.4, 0.2, 5.8, 11.4, 17, 22.4)), zahntief)
    o += form('M-15 -5L-12.4 -14.4Q6 -18.6 25.4 -14.8L30 -5Q6 -2.4 -15 -5Z', rot, 1.7) + P('M-14.6 -5.2L-13.8 -8.6Q6 -5.6 28.8 -8.8L30 -5Q6 -2.4 -14.6 -5.2Z', tief) + P(keil((-9.6, -13.6), (21, -14), 1, -0.04), hell) + P(keil((-3, -14.6), (8, -15.4), 0.7), glanz)
    o += schraube(-9.4, -10.6, 0.8) + schraube(24.4, -11, 0.8) + abplatzer(14, -8.6, 1.1)
    o += P(''.join(keil((x, -6), (x + U(-3, 3), 0.6 + U(-1, 1)), 0.7, 0.1) for x in (-13, -8, 4, 19, 27)), p['wiesel'])
    # Motor unter der Haube: Block, Kühlrippen, Ölfilter, Zündkabel
    o += form('M11 -24L10 -38L58 -38L59 -23Z', '#171C1D', 1.4) + form(L([(17, -24.4), (17, -36), (33, -36), (33.4, -23.6)]), stahltief, 1)
    o += P(''.join(L([(16.2, y), (34.2, y + 0.3), (34.2, y + 1.7), (16.2, y + 1.4)]) for y in (-34.6, -31.9, -29.2, -26.5)), stahlhell) + P(''.join(L([(27, y + 0.2), (34.2, y + 0.3), (34.2, y + 1.7), (27, y + 1.6)]) for y in (-34.6, -31.9, -29.2, -26.5)), stahl)
    o += form(rund([(37, -34), (44, -34), (45, -28), (43.6, -23.6), (37.4, -23.8), (36.2, -28)], True), messing, 1.1) + P(keil((39, -32.6), (38.6, -25.4), 0.9), felgenhell) + _rohr([(34, -33), (40, -37.4), (49, -34), (51, -26)], 1.7, rot)
    # Lenksäule mit Armaturenbrett, Gashebel, Lenkrad mit Speichen
    o += form('M4 -22L5 -47Q8 -54 15 -54L19 -22Z', tief, 1.6) + P(keil((7.4, -46), (6.6, -26), 1), rot)
    o += form(L([(3, -46), (6, -55.4), (17, -57), (18, -51)]), leder, 1.4) + form(rund([(8, -52.6), (10.6, -54.4), (13, -53), (12.6, -50.2), (9.4, -49.6)], True), zahn, 0.8) + P(keil((10.4, -51.4), (12, -53.2), 0.5), K)
    o += _rohr([(15, -55), (18, -61)], 1.7, stahlhell) + form(rund([(18, -64), (20.2, -62.4), (19, -59.8), (16.6, -60.6)], True), rot, 0.9)
    o += _rohr([(10, -55), (6.4, -65), (1.8, -74.4)], 3.2, stahlhell)
    o += form('M-12.4 -83.6Q-9.4 -88.4 2 -81.8Q14.4 -74.8 15 -68.6Q11.4 -65.2 0.6 -71.8Q-10.6 -78.6 -12.4 -83.6Z', leder, 1.6) + form('M-7.6 -82Q-4.8 -83.4 2 -79Q9.6 -74.4 10.8 -71Q7 -70.6 0.8 -74.6Q-5.6 -78.8 -7.6 -82Z', '#0F1314', 0)
    o += P(keil((-7, -81.4), (1.4, -76.6), 1.1) + keil((10.4, -71.4), (1.6, -76.6), 1.1) + keil((3.6, -79.4), (1.4, -76.4), 0.9), stahl) + form(rund([(-0.6, -78), (2.4, -77.8), (3.8, -75.8), (1.4, -74.6), (-1, -76)], True), messing, 0.8) + P(keil((-9.6, -85), (3.6, -80.6), 1, -0.05), lederhell)
    # Sitz auf zwei Federn, Lehne mit Keder, Steppnähten und geklebtem Riss
    for x in (-31, -14):
        o += P(''.join(keil((x - 4.4, y), (x + 4.4, y - 1.4), 1.5) for y in (-44, -46.8, -49.6, -52.4)), K) + P(''.join(keil((x - 3.6, y - 0.1), (x + 3.6, y - 1.3), 0.7) for y in (-44, -46.8, -49.6, -52.4)), stahlhell)
    o += form('M-37 -57Q-50.6 -76 -51 -95Q-48.6 -105 -38 -102.4Q-31 -98.6 -30.6 -84L-25 -67.6L-31 -57Z', leder, 2)
    o += P('M-37 -57.6Q-50 -76 -50.2 -95Q-49.6 -99.6 -47 -101.4Q-46.4 -84 -33 -58Z', ledertief) + P(keil((-46.6, -100), (-34, -99.4), 1.3, -0.2) + keil((-32.4, -95), (-31.4, -80), 1), lederhell)
    o += P(keil((-44.4, -87.6), (-32.4, -84.6), 0.9, 0.08) + keil((-40.8, -73.6), (-28, -71.6), 0.9, 0.08), K) + P(keil((-43.8, -88.9), (-32.6, -86), 0.6, 0.08) + keil((-40.2, -74.9), (-28.4, -73), 0.6, 0.08), lederhell)
    o += form('M-38 -54.6Q-38.6 -62.6 -29 -65.6Q-12 -70.4 -4.4 -64Q-0.4 -58.4 -5.4 -54.6Q-22 -52.2 -38 -54.6Z', leder, 1.9) + P('M-37.8 -55.4Q-22 -56.8 -4 -58.2Q-3 -55.8 -5.4 -54.6Q-22 -52.2 -37.8 -55.4Z', ledertief) + P(keil((-29, -64), (-8, -64.6), 1.2, -0.05), lederhell)
    o += P(keil((-19, -66.4), (-16.6, -57.4), 0.8), K) + form(L([(-14.4, -64.4), (-8.6, -62.4), (-9.6, -59), (-15.4, -61)]), zahn, 0.9) + P(keil((-12.4, -63), (-13, -60.8), 0.4) + keil((-10.4, -62.2), (-11, -60.2), 0.4), zahntief)
    # Auspuff mit gelochtem Hitzeblech und Klappe
    o += form(L([(27, -48), (27.6, -53), (34.4, -53), (35, -48)]), stahltief, 1.2) + _rohr([(31, -51), (30.4, -62), (33.4, -71), (39, -75.4)], 4.8, stahlhell)
    o += form(rund([(27.8, -66.4), (33.4, -65.2), (34, -55.4), (27.6, -55.4)], True), stahl, 1.2) + P(keil((29.2, -64.4), (28.8, -57), 0.9), stahlhell) + P(''.join(keil((31, y), (33, y + 0.4), 0.9) for y in (-63.4, -60.8, -58.2)), K) + P(rund([(28.4, -56), (29.4, -58), (31.4, -57), (33, -58), (33.6, -56)], True), rost)
    o += form(L([(36.4, -78), (43.4, -83.4), (44.6, -81.8), (38.4, -76.4)]), stahl, 1.1)
    # Trittbrett mit Riffelung
    o += form(L([(-14, -26), (12, -24.6), (12.4, -20.8), (-13, -21.4)]), stahltief, 1.4) + P(''.join(keil((x, -25), (x + 2.2, -22), 0.7) for x in (-10, -6, -2, 2, 6)), stahlhell)
    # Kotflügel: Blechkante, Lichtband, Delle, Rost, Rückleuchte
    o += form('M-68 -27Q-70.6 -57 -43 -59.4L-11.6 -55.6Q-4.6 -53 -5 -45L-8 -27.6L-13.4 -26.6Q-16 -50 -38 -52Q-60 -50 -61.4 -26.6Z', rot, 2)
    o += P('M-61.4 -26.6Q-60 -50 -38 -52Q-16 -50 -13.4 -26.6L-15 -26.6Q-18 -47.6 -38 -49.4Q-57.6 -47.6 -59.4 -26.6Z', dunkelrot) + P('M-13.4 -27.2Q-14.4 -45 -25.6 -49.6Q-12 -50.4 -6.2 -41.4L-8.2 -28Z', tief)
    o += P(keil((-65, -42), (-46, -57.4), 1.7, -0.13) + keil((-42, -57.2), (-12, -53.8), 1.8, 0.03), hell) + P(keil((-61.6, -49.4), (-52, -55.8), 0.8, -0.1) + keil((-34, -56.6), (-22, -55), 0.8), glanz)
    o += abplatzer(-64.8, -31.6, 1.1) + schraube(-10.4, -48) + schraube(-11.4, -33)
    o += form(rund([(-69.6, -44.6), (-66, -46.6), (-64.2, -42.4), (-65.6, -38.6), (-69.4, -39.4)], True), felgenhell, 1.1) + P(keil((-68.4, -43.4), (-67.6, -40.4), 0.7), p['horn'])
    # Haube: Oberseite, Zierleiste am Knick, Seite mit Lüftungskiemen, Verschluss
    o += form('M8 -33L9.6 -49Q27 -57.4 49 -54.6Q65.6 -53 67.4 -41L66 -32.4Q36 -28.6 8 -33Z', rot, 2.1)
    o += P('M8.2 -34L8.6 -37Q36 -32.8 66.8 -36.4L66 -32.4Q36 -28.6 8.2 -34Z', tief) + P('M10.4 -48.4Q27 -56.4 48.6 -53.6Q36 -51.6 10 -46Z', hell) + P(keil((17, -50.6), (40, -53), 1, -0.05), glanz)
    o += P('M9.6 -45.6Q24 -49 41.4 -49.6L41.2 -47.4Q24 -46.8 9.4 -43.4Z', K) + P('M10.2 -45.1Q24 -48.3 40.7 -48.9L40.6 -48.1Q24 -47.4 10.1 -44.1Z', messing)
    for x in (13.4, 19, 24.6, 30.2):
        def kieme(e, x=x):
            return f'M{n(x + 1.4 + e)} {n(-42.6 + e)}Q{n(x + 3.4)} {n(-43.8 + e)} {n(x + 4.4 - e)} {n(-42.8 + e)}L{n(x + 3 - e)} {n(-35.6 - e)}Q{n(x + 1.2)} {n(-34.5 - e)} {n(x + e)} {n(-35.5 - e)}Z'
        o += form(kieme(0), dunkelrot, 0.9) + P(kieme(0.7), '#0F0A08') + P(keil((x + 4.7, -42.4), (x + 3.4, -35.4), 0.9), hell)
    o += form(rund([(36, -40.6), (38, -41.4), (40.2, -40.6), (40.8, -37.4), (40, -34.6), (38, -33.8), (36, -34.6), (35.4, -37.4)], True), stahltief, 0.9) + P(rund([(36.6, -39.8), (39.4, -39.8), (39.6, -37), (36.6, -37)], True), stahl) + P(keil((36.8, -39.6), (39.4, -39.7), 0.5), stahlhell) + P(keil((37, -35.6), (39.4, -35.6), 0.5), stahl)
    # Nase: Naht zur Haube mit Lichtkante und Nieten
    o += P('M43 -54.9Q41.2 -43 43.4 -31L44.4 -31Q42.3 -43 44.1 -54.9Z', K) + P(keil((44.9, -53), (43.6, -42), 0.6), hell)
    o += schraube(11.4, -36.6, 0.8) + schraube(41.6, -51.4, 0.55) + schraube(41.4, -33, 0.55) + abplatzer(33.6, -32.6, 0.6)

    # Gesicht: Scheinwerfer als Auge mit Chromring, Reflektor und Blechlid
    ex, ey = 54.4, -42.6

    def ring(q, x=ex, y=ey, m=16):
        return rund([(x + math.cos(i * 2 * math.pi / m) * q, y + math.sin(i * 2 * math.pi / m) * q) for i in range(m)], True)

    def bogen(q0, q1, v0, v1, m=12):
        """Mondsichel im Kreis um das Auge, an den Enden spitz."""
        ws = [v0 + (v1 - v0) * i / m for i in range(m + 1)]
        innen = [q0 + (q1 - q0) * math.sin(math.pi * i / m) for i in range(m + 1)]
        return L([(ex + math.cos(v) * q0, ey + math.sin(v) * q0) for v in ws] + [(ex + math.cos(v) * q, ey + math.sin(v) * q) for v, q in zip(reversed(ws), reversed(innen))])

    o += P(ring(10, ex - 0.7, ey + 0.7), tief) + form(ring(8.9), stahl, 1.5)
    o += P(bogen(8.5, 6.6, 2.2, 5.6), stahlhell) + P(bogen(8.3, 7.5, 3.3, 4.6), zahn) + P(bogen(8.5, 7, -0.3, 1.9), stahltief)
    o += ''.join(schraube(ex + math.cos(v) * 7.7, ey + math.sin(v) * 7.7, 0.45) for v in (0.5, 2.3, 3.2))
    o += P(ring(6.7), K) + P(ring(6), p['auge']) + P(bogen(6, 3.2, 0.1, 3.0), messing) + P(bogen(5.8, 5, 3.6, 5.8), felgenhell)
    o += P(''.join(keil((ex + math.cos(v) * 3.7, ey + math.sin(v) * 3.7), (ex + math.cos(v) * 5.5, ey + math.sin(v) * 5.5), 0.35) for v in (0.35, 0.8, 1.25, 1.7, 2.15, 2.6)), felgentief)
    q, x, y = {'weit': (4.4, ex + 0.3, ey), 'schreck': (1.7, ex + 0.4, ey + 0.2), 'traurig': (3.7, ex + 0.6, ey + 1.9), 'wut': (2, ex + 1.4, ey + 1.6)}.get(blick, (2.7, ex + 1, ey + 0.8))
    o += P(ring(q, x, y), K) + P(ring(max(0.6, q * 0.3), x - q * 0.36, y - q * 0.4, 8), zahn) + (P(ring(0.55, x + 1.7, y + 1.8, 8), zahn) if blick in ('weit', 'traurig') else '')
    # Lid: gewölbtes Blech, folgt dem Ring; an beiden Enden ein Gelenk. Höhe hinten, Höhe vorn, Wölbung
    hinten, vorn, wölbung = {'müde': (-44.2, -44.2, -1.6), 'schlitz': (-41, -41, 1.8), 'traurig': (-39.4, -48.6, -1.2), 'wut': (-49.6, -39.6, 0.6)}.get(blick, (-48.4, -48.4, -2.8))
    unten, q = (hinten + vorn) / 2, 10.2
    v0, v1 = math.pi - math.asin((hinten - ey) / q), math.tau + math.asin((vorn - ey) / q)
    rand = [(ex + math.cos(w) * q, ey + math.sin(w) * q) for w in (v0 + (v1 - v0) * i / 10 for i in range(11))]
    (x0, y0), (x1, y1) = rand[0], rand[-1]
    o += form('M' + ' '.join(f'{n(a)} {n(b)}{"L" if i < 10 else ""}' for i, (a, b) in enumerate(rand)) + f'Q{n(ex)} {n(unten + 2 * wölbung)} {n(x0)} {n(y0)}Z', rot, 1.5)
    o += P(f'M{n(x0 + 0.7)} {n(y0 - 0.5)}Q{n(ex)} {n(unten + 2 * wölbung - 0.4)} {n(x1 - 0.7)} {n(y1 - 0.5)}Q{n(ex)} {n(unten + 2 * wölbung - 4)} {n(x0 + 0.7)} {n(y0 - 0.5)}Z', tief) + P(bogen(9.4, 8.2, 3.9, 5.3), hell)
    o += ''.join(form(ring(1.25, a, b, 8), stahl, 0.7) + P(ring(0.4, a - 0.2, b - 0.2, 6), stahlhell) for a, b in ((x0 + 0.3, y0), (x1 - 0.3, y1)))
    # Schmollmund: Kühlergrill mit Blechlippe, schiefe Zähne mit runden Ecken
    o += form('M46.6 -32.6Q57 -35.4 67.2 -31.4L66.2 -23.2Q56 -27 47.8 -24.8Z', '#120E0C', 1.2) + P(''.join(keil((x, -31.6), (x + 0.2, -25), 0.7) for x in (50.8, 54.6, 58.4, 62.2)), stahltief)
    for i, (x, h) in enumerate(((48.2, 6), (51.8, 7), (55.6, 5.6), (59.3, 7.1), (62.8, 5.7))):
        a, b, c = x, -32.8 + i * 0.24, 3 + U(-0.2, 0.2)
        o += form(f'M{n(a)} {n(b)}L{n(a + c)} {n(b)}L{n(a + c - 0.3)} {n(b + h - 1)}Q{n(a + c - 0.5)} {n(b + h)} {n(a + c * 0.5)} {n(b + h + 0.1)}Q{n(a + 0.4)} {n(b + h)} {n(a + 0.2)} {n(b + h - 1)}Z', zahn, 0.6)
        o += P(f'M{n(a + c - 0.9)} {n(b + 0.6)}L{n(a + c - 0.2)} {n(b + 0.6)}L{n(a + c - 0.5)} {n(b + h - 1)}Q{n(a + c - 0.8)} {n(b + h - 0.3)} {n(a + c * 0.5)} {n(b + h - 0.2)}Q{n(a + c - 1.2)} {n(b + h - 1.6)} {n(a + c - 0.9)} {n(b + 0.6)}Z', zahntief)
    o += form('M45.4 -33.2Q57 -37.4 68.4 -32.2L68 -30.2Q57 -34.6 46 -31.2Z', rot, 1.2) + P(keil((48, -33.4), (64, -33.2), 0.7, -0.05), hell)
    if blick == 'traurig':
        o += form(f'M{n(ex - 9)} {n(ey + 4)}Q{n(ex - 5.6)} {n(ey + 9.4)} {n(ex - 6.4)} {n(ey + 11.6)}Q{n(ex - 9)} {n(ey + 14.4)} {n(ex - 11.6)} {n(ey + 11.6)}Q{n(ex - 12.4)} {n(ey + 9.4)} {n(ex - 9)} {n(ey + 4)}Z', '#CFE6EA', 1.1)
    o += _rohr([(46, -22.6), (56, -20.4), (68, -21.4), (69.4, -25)], 3.4, stahlhell) + _rohr([(30, -21), (43, -14)], 2.6, stahl)
    return o + _traktorrad(-38, 25, *felge, 15, profil) + _traktorrad(43, 13, *felge, 11, profil)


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


def _kunstrad(x, r, profil):
    """Schlichtes Kunststoffrad ohne Felge: grobe Noppen, glatte Scheibe, eine Schraube."""
    y = -r

    def kr(q, w0=0.0):
        return rund([(x + math.cos(w0 + i * 0.5236) * q, y + math.sin(w0 + i * 0.5236) * q) for i in range(12)], True)

    def pol(v, q):
        return x + math.cos(v) * q, y + math.sin(v) * q

    gummi, flanke, licht = profil
    o = ''
    for i in range(14):
        v = i * 0.4488 + 0.1
        o += form(L([pol(v - 0.13, r * 0.84), pol(v - 0.09, r * 1.06), pol(v + 0.13, r * 1.06), pol(v + 0.15, r * 0.84)]), gummi, r * 0.05)
    o += form(kr(r * 0.93), gummi, r * 0.07) + P(''.join(keil(pol(v, r * 0.8), pol(v + 0.5, r * 0.8), r * 0.05, -0.1) for v in (3.5, 4.2, 4.9)), licht)
    o += form(kr(r * 0.62), flanke, r * 0.05) + P(''.join(keil(pol(v, r * 0.5), pol(v + 0.7, r * 0.5), r * 0.05, -0.14) for v in (3.6, 4.5)), licht)
    o += P(''.join(keil(pol(v, r * 0.2), pol(v, r * 0.46), r * 0.07) for v in (0.5, 1.55, 2.6, 3.65, 4.7, 5.75)), gummi)
    return o + form(kr(r * 0.17), licht, r * 0.05) + P(keil(pol(0.6, r * 0.1), pol(3.74, r * 0.1), r * 0.05), K)


def plueschwuerfel(p, augen=(5, 4, 6), schnur=30):
    """Ein Plüschwürfel an seiner Kordel: Vorderseite, rechte Seite und Oberseite, weich gepolstert, mit Nähten und Flor.

    Nullpunkt = Aufhängung, `schnur` ihre Länge, die Kante misst rund 44. `augen` = Punkte vorn, rechts, oben (Gegenseiten ergeben sieben).
    """
    tag = p['zeit'] == 'tag'
    lila, hell, tief, flor = ('#8300E9', '#A443F2', '#5A00A6', '#C07BF8') if tag else ('#5C0BA0', '#7630B8', '#3C0670', '#8F55C6')
    creme, cremetief = ('#F4EDD8', '#CFC1EA') if tag else ('#BDB6A0', '#8E7FAE')
    kordel, kordelhell = ('#E9B628', '#F6DA83') if tag else ('#A98320', '#CBAA55')
    ox, oy = -26, schnur + 16
    u, v, w = (40, 7), (-2, 42), (17, -15)

    def pkt(a, b, c):
        return ox + a * u[0] + b * v[0] + c * w[0], oy + a * u[1] + b * v[1] + c * w[1]

    seiten = (lambda a, b: pkt(a, b, 0), lambda a, b: pkt(1, b, a), lambda a, b: pkt(a, 0, 1 - b))

    def flaeche(f, bauch=0.045, rand=0.07):
        e, g = rand, 1 - rand
        return rund([f(*q) for q in ((e, e), (0.5, -bauch), (g, e), (1 + bauch, 0.5), (g, g), (0.5, 1 + bauch), (e, g), (-bauch, 0.5))], True)

    # Flor am Umriss, dann der Körper mit drei klar abgesetzten Tönen
    ecken = [pkt(*q) for q in ((0, 0, 0), (0, 0, 1), (1, 0, 1), (1, 1, 1), (1, 1, 0), (0, 1, 0))]
    mx, my = pkt(0.5, 0.5, 0.5)
    o, umriss = '', []
    for i, a in enumerate(ecken):
        b = ecken[(i + 1) % 6]
        for t in range(1, 16):
            q = 0.965 + 0.075 * math.sin(math.pi * t / 16) + (0.022 if t % 2 else -0.012) * (1 + 0.5 * math.sin(i * 2.1 + t * 1.7))
            x, y = a[0] + (b[0] - a[0]) * t / 16, a[1] + (b[1] - a[1]) * t / 16
            umriss.append((mx + (x - mx) * q, my + (y - my) * q))
    # Kordel mit Knoten
    kx, ky = pkt(0.5, 0, 0.5)
    o += _rohr([(0, 0), (-2, schnur * 0.5), (kx, ky)], 2.6, kordel) + P(keil((-0.6, 2), (-1.8, schnur * 0.6), 0.9), kordelhell)
    o += form(rund(umriss, True), lila, 3)
    o += P(flaeche(seiten[2]), hell) + P(flaeche(seiten[1]), tief)
    # Nähte an den drei vorderen Kanten
    vorn = pkt(1, 0, 0)
    for ziel in (pkt(0, 0, 0), pkt(1, 0, 1), pkt(1, 1, 0)):
        o += P(keil((vorn[0] * 0.97 + ziel[0] * 0.03, vorn[1] * 0.97 + ziel[1] * 0.03), (vorn[0] * 0.06 + ziel[0] * 0.94, vorn[1] * 0.06 + ziel[1] * 0.94), 1.7, 0.03), K)
    # Flor auf den Flächen, wenige kurze Büschel
    for f, stellen, ton in ((seiten[0], ((0.1, 0.36), (0.36, 0.1), (0.72, 0.36), (0.3, 0.7), (0.88, 0.7), (0.5, 0.9)), hell), (seiten[2], ((0.12, 0.7), (0.5, 0.2), (0.86, 0.45)), flor), (seiten[1], ((0.25, 0.2), (0.75, 0.55), (0.3, 0.88)), lila)):
        for a, b in stellen:
            x, y = f(a, b)
            o += P(keil((x, y), (x + 3.6, y + 3.4), 1.5, 0.15) + keil((x + 2.6, y - 1), (x + 5.4, y + 1.8), 1.2, 0.15), ton)
    # Augen: aufgenähte Filzpunkte, je Fläche in deren Perspektive
    lage = {1: 'm', 2: 'ad', 3: 'amd', 4: 'abcd', 5: 'abcdm', 6: 'abcdef'}
    orte = {'a': (0.24, 0.24), 'b': (0.76, 0.24), 'c': (0.24, 0.76), 'd': (0.76, 0.76), 'e': (0.24, 0.5), 'f': (0.76, 0.5), 'm': (0.5, 0.5)}
    for f, zahl, ton in zip(seiten, augen, (creme, cremetief, creme)):
        for z in lage[zahl]:
            a, b = orte[z]
            for q, farbe in ((0.128, K), (0.096, ton)):
                o += P(rund([f(a + math.cos(i * 0.785) * q, b + math.sin(i * 0.785) * q) for i in range(8)], True), farbe)
    return o + form(rund([(kx + math.cos(i * 0.785) * 4, ky - 1 + math.sin(i * 0.785) * 3) for i in range(8)], True), kordel, 1.6)


def plueschwuerfel_paar(p):
    """Zwei Plüschwürfel an verschieden langen Kordeln, wie am Rückspiegel. Nullpunkt = Aufhängung, rund 110 breit und 130 hoch."""
    return teil('pendeln', bei(0, 0, plueschwuerfel(p, (3, 5, 1), 34), 1, 22), um=(0, 0), grad=2.5, name='wuerfel-1') + teil('pendeln', bei(0, 0, plueschwuerfel(p, (5, 4, 6), 52), 1, -24), 0.4, um=(0, 0), grad=3, name='wuerfel-2')


@_eigener_wurf(31)
def maehroboter(p):
    """Kleiner Mähroboter, Nachwuchs von Aufsitzmäher und Limousine: rote Haube und Auge vom Vater, Schürze, Heckflügel, Doppelrohr und Fuchsschwanz von der Mutter.

    Blick nach rechts, 130 breit. Felgen hat er keine, nur Kunststoffräder. Alle Flächen sind deckend.
    """
    rot, hell, tief = _lack(p)
    tag = p['zeit'] == 'tag'
    glanz, dunkelrot = ('#F0A07E', '#4E150B') if tag else ('#C9694C', '#300D08')
    petrol, petrolhell, petroltief, petrolglanz = ('#17615F', '#2F8480', '#0F4140', '#6DB3A6') if tag else ('#10403F', '#20605D', '#0A2A2A', '#477F77')
    grund, grundhell, grundtief = ('#8B8E8C', '#A9ACA8', '#676B69') if tag else ('#565C5B', '#6F7674', '#3E4443')
    kunst, kunsthell = ('#33373D', '#565D67') if tag else ('#23282C', '#404950')
    stahl, stahlhell, stahltief = ('#66706F', '#B9C0C4', '#343C3D') if tag else ('#3E494A', '#7E898B', '#20282A')
    zahn, zahntief = p['horn'], '#A89C78' if tag else '#77704F'
    lila, fuchs, fuchstief = ('#8300E9', '#C9702F', '#8E4A28') if tag else ('#5C0BA0', '#8A4C24', '#5E311C')
    profil = ('#1A1F20', '#343B3D', '#6A7371') if tag else ('#14181A', '#262D2F', '#4A5453')

    def schraube(x, y, r=1.7):
        return P(rund([(x + math.cos(w) * r, y + math.sin(w) * r) for w in (0, 1.05, 2.1, 3.14, 4.2, 5.24)], True), K) + P(keil((x - r * 0.5, y - r * 0.3), (x + r * 0.5, y - r * 0.5), r * 0.3), stahlhell)

    # Abgewandte Räder, Unterseite mit Messerscheibe, Doppelrohr
    o = ''.join(form(rund([(x + math.cos(i * 0.5236) * r, -r + 1 + math.sin(i * 0.5236) * r) for i in range(12)], True), profil[0], 2) for x, r in ((-26, 16), (45, 12)))
    o += form(L([(-54, -14), (56, -14), (50, -5), (-48, -5)]), '#120E0C', 2) + P(L([(-14, -6), (26, -6.6), (30, -4), (-18, -3.4)]), stahl) + P(keil((-12, -5.4), (24, -5.8), 0.8), stahlhell)
    for y, q in ((-15.4, stahl), (-11, stahlhell)):
        o += _rohr([(-48, y), (-60, y), (-72, y - 0.4)], 6, q) + form(rund([(-74, y - 3.4), (-71.6, y - 1.6), (-71.6, y + 1.6), (-74, y + 3), (-76, y + 1.4), (-76, y - 1.8)], True), K, 1)
    # Antenne mit Fuchsschwanz, sie wippt hinter dem Heckflügel
    o += _rohr([(-22, -56), (-27, -82), (-36, -106)], 2.2, stahl)
    o += form('M-37 -108Q-48 -112 -58 -102Q-68 -90 -70 -74Q-58 -76 -48 -86Q-38 -96 -35 -105Z', fuchs, 2) + P('M-70 -74.8Q-69 -84 -64 -92L-60 -88L-58 -91L-55.6 -85L-51 -83.6Q-59 -76.400 -70 -74.8Z', zahn) + P('M-36 -104.6Q-39 -95 -48 -86.4L-51 -85Q-44 -95 -40 -104Z', fuchstief) + P(keil((-46, -106), (-58, -94), 1) + keil((-42, -103), (-51, -91), 0.9), K)
    # Haube: Kuppel mit Lichtband, dunklem Saum, grundiertem Heckteil und Fuge
    o += form('M-60 -15Q-67 -34 -53 -47Q-30 -62 6 -62Q45 -60 61 -35Q67 -23 63 -13Q0 -7 -60 -15Z', rot, 3.2)
    o += P('M-60.4 -16Q-66 -34 -53 -46.4Q-46 -51 -36 -54.6Q-43 -40 -40 -14Q-50 -14.600 -60.4 -16Z', grund) + P('M-60.4 -16Q-62.6 -23 -62 -29Q-52 -25 -41 -25L-40 -14Q-50 -14.600 -60.4 -16Z', grundtief) + P(keil((-56, -42), (-41, -51), 1.8, -0.12), grundhell) + P(keil((-55, -36), (-46, -38), 0.9) + keil((-53, -32.6), (-46, -34), 0.7), grundtief)
    o += P('M-39.6 -25Q10 -16 64.2 -27Q65.400 -20 63 -13Q0 -7 -40 -14Z', tief) + P('M-33 -53.4Q-14 -60.400 8 -59.800Q34 -58.800 48 -46Q30 -53 4 -53.4Q-18 -53.600 -35 -48Z', hell) + P(keil((-18, -57), (18, -57.6), 1.5, -0.05), glanz)
    o += P(keil((-36.4, -54), (-40, -14.4), 1.3, 0.09), K) + P(keil((-33, -45), (24, -48.4), 1, -0.05), K) + schraube(-31, -39) + schraube(-33.4, -29) + schraube(22, -44)
    for x in (-22, -14, -6):
        o += P(f'M{n(x)} -40.4Q{n(x + 4.6)} -41.8 {n(x + 4.4)} -38.6L{n(x + 2.4)} -29.4Q{n(x - 0.6)} -28.4 {n(x - 1.8)} -30.4Z', K) + P(keil((x + 5, -38.6), (x + 3, -30), 1), hell)
    o += form(L([(3, -40), (14, -40.6), (14.6, -29.6), (3.4, -29)]), kunst, 1.5) + P(''.join(keil((5.4, y), (12.4, y - 0.4), 0.9) for y in (-37, -34.4, -31.8)), kunsthell)
    # Halteknopf
    o += form('M-11 -60.6L-9.4 -65.4Q2 -68.4 12.4 -65.2L14 -60.4Q2 -63 -11 -60.6Z', kunst, 1.8) + form('M-5 -65.6Q-4 -71.400 2 -71.600Q8 -71.400 9 -65.4Q2 -67.4 -5 -65.6Z', p['messing'], 1.6) + P(keil((-2, -69.4), (5, -69.8), 0.9, -0.1), zahn)
    # Schürze der Mutter mit Kante, Schlitzen und Lichtlinie
    o += form('M-60 -17Q0 -9.600 63.400 -15.4L66 -6.4Q0 -0.600 -58 -7Z', petrol, 2.4) + P('M-59 -10.600Q0 -4.400 65 -9.8L66 -6.4Q0 -0.600 -58 -7Z', petroltief) + P(keil((-12, -11.6), (22, -11.4), 1), petrolglanz) + P(''.join(L([(x, -8.6), (x + 5, -8.4), (x + 4, -5.4), (x - 1, -5.6)]) for x in (-4, 3.4, 10.8)), K)
    # Radläufe
    o += P(rund([(-34 + math.cos(w) * 21.6, -16.6 + math.sin(w) * 21) for w in (2.9, 3.6, 4.2, 4.71, 5.2, 5.8, 6.52)], True), K) + P(rund([(35 + math.cos(w) * 15.6, -11.6 + math.sin(w) * 15.4) for w in (2.9, 3.6, 4.2, 4.71, 5.2, 5.8, 6.52)], True), K)
    # Heckflügel: Stützen, Blatt mit Schattenkante, Endplatte
    o += form(L([(-51, -46), (-44, -50), (-49, -73), (-56, -72)]), kunst, 2) + form(L([(-33, -54), (-26, -56), (-30, -76), (-37, -75)]), kunst, 2) + P(keil((-52, -69), (-47.6, -50), 0.9) + keil((-33.6, -72), (-29.6, -57), 0.9), kunsthell) + schraube(-49.4, -53, 1.3) + schraube(-31, -59, 1.3)
    o += form('M-78 -84Q-50 -80 -16 -80Q-10 -78 -13 -73.4Q-44 -71 -76 -74Z', petrol, 2.6) + P('M-77 -77.4Q-46 -74.400 -12.6 -76.400L-13 -73.4Q-44 -71 -76 -74Z', petroltief) + P(keil((-66, -80.6), (-24, -78.4), 1.3), petrolglanz) + form(L([(-82, -89), (-75, -87.6), (-73, -70), (-80, -69)]), petrol, 2.2) + P(keil((-79.4, -85.6), (-77.6, -73), 1), petrolhell)
    # Plüschwürfel an der Endplatte
    o += bei(-77.4, -71, bei(0, 0, plueschwuerfel(p, (3, 5, 1), 34), 1, 22) + bei(0, 0, plueschwuerfel(p, (5, 4, 6), 52), 1, -24), 0.3)
    # Gesicht: großes Auge im Chromring, Lid, Milchzähne mit Lücke
    o += form(rund([(43, -53), (54.4, -49), (57, -37), (49.4, -28), (37, -28.6), (30.4, -38), (33, -49)], True), stahlhell, 2.2) + P(rund([(43.2, -50), (52, -46.6), (54, -37.4), (48.4, -31), (38.6, -31.4), (33.6, -38.4), (35.6, -46.8)], True), K)
    o += P(rund([(43.4, -48.4), (50.8, -45.4), (52.4, -37.6), (47.6, -32.6), (39.4, -33), (35.2, -38.8), (37, -45.6)], True), p['auge']) + P('M35.6 -36.600Q43 -33.600 52 -37Q51 -33.600 47.6 -32.6Q43 -31.800 39.4 -33Q36.400 -34.4 35.6 -36.600Z', p['messing'])
    o += P(rund([(47, -45.4), (51, -42), (50.8, -37), (46.6, -34.6), (42.4, -37), (42.4, -42.4)], True), K) + P(rund([(43.8, -43.8), (46.6, -44), (46.4, -40.8), (43.8, -40.8)], True), zahn) + P(rund([(48, -38.2), (49.4, -38.2), (49.2, -36.8), (48, -36.8)], True), zahn)
    o += form('M29.6 -46Q34 -57.4 46 -55.4Q55 -53 57 -44Q44 -52 29.6 -46Z', tief, 2) + P(keil((35, -51.4), (51, -51), 1.4, -0.14), rot)
    o += form('M49 -25Q57 -28 64.6 -24.4L64 -14.4Q56 -17 49.6 -15.4Z', '#120E0C', 1.8)
    for x, b, h in ((51, 4.4, 7), (60, 3.6, 5.4)):
        o += form(L([(x, -25.4), (x + b, -25.2), (x + b - 0.6, -25 + h), (x + 0.6, -25.2 + h)]), zahn, 0.9) + P(keil((x + b - 0.9, -24), (x + b - 1.2, -26 + h), 0.6), zahntief)
    o += P(''.join(keil((x, -2), (x + U(-4, 2), -2 - U(5, 10)), 1.1, 0.1) for x in (4, 9, 54, 58)), p['wiesel'])
    return o + _kunstrad(-34, 18, profil) + _kunstrad(35, 12.6, profil)


def huhn_hockt(p, flug=False):
    """Das Huhn mit Helm vom Mofa, ganzer Körper, hockend: Nullpunkt = Auflage unter dem Bauch, Blick nach rechts. flug = Flügel hoch, hält das Gleichgewicht."""
    tag = p['zeit'] == 'tag'
    feder, schatten = ('#EFE8DA', '#C4BEB3') if tag else ('#C9C7B8', '#95988E')
    orange, orangetief = ('#E8962B', '#A9641A') if tag else ('#B0701F', '#7A4A14')
    kamm, gold, goldtief = ('#D2303F', '#E9B628', '#B68E1F') if tag else ('#9C2430', '#B38A20', '#806214')

    def z(d, f, k=3.0):
        return form(d, f, k)

    def l(*d):
        return P(''.join(keil(a, b, 1.3, w) for a, b, w in d), K)

    def fuss(x, y, w):
        return bei(x, y, z('M-6 -16C-7 -8 -8 -4 -12 0C-20 3 -26 8 -27 14C-22 16 -16 13 -11 9C-10 15 -7 21 -2 23C2 19 2 13 1 9C6 13 12 15 17 13C15 6 10 2 6 -1C5 -6 5 -10 6 -16Z', orange, 2.4) + P(keil((-10, 8), (-7, 1), 1) + keil((1, 9), (0, 1), 1), orangetief), 1, w)

    # Schwanz aus vier Federn, hoch aufgestellt
    o = z('M806 376C808 346 820 320 844 304C852 312 850 324 844 334C856 324 870 320 882 324C882 338 872 348 862 354C874 352 886 356 892 364C884 376 872 380 862 380C868 384 872 390 872 396C858 402 840 402 826 398Z', feder) + l(((842, 336), (828, 360), 0.1), ((860, 355), (838, 370), 0.08), ((858, 381), (840, 384), 0))
    if flug:
        o += z('M744 366C740 344 730 322 712 306C706 314 706 324 710 332C700 326 690 326 682 330C686 344 694 352 704 356C698 358 694 362 692 368C704 380 724 388 742 388Z', feder)
    leib = 'M716 330C702 348 694 372 698 398C704 422 722 437 748 440C780 444 812 440 830 422C844 408 846 388 838 368C826 362 812 364 800 361C782 358 772 346 766 330Z'
    o += z(leib, feder) + P('M700 402C708 421 724 435 748 438.500C780 442 811 438.500 829 421C840 409 844 394 840 378C834 398 818 412 794 418C764 425 722 424 700 402Z', schatten)
    o += l(((712, 380), (724, 384), 0.2), ((728, 384), (740, 380), 0.2), ((720, 400), (732, 403), 0.2), ((736, 403), (748, 398), 0.2))
    if flug:
        o += z('M764 372C772 346 786 318 812 290C820 300 820 310 816 320C826 312 836 308 846 310C844 324 836 334 828 342C836 340 844 342 850 348C838 370 806 392 778 394C768 390 762 382 764 372Z', feder) + l(((815, 321), (795, 350), 0.08), ((827, 343), (803, 362), 0.08))
    else:
        o += z('M752 372C766 360 790 358 812 368C824 374 834 382 842 392C832 396 826 396 820 394C822 400 820 406 816 410C808 410 802 408 798 404C796 410 790 414 784 414C764 408 750 392 752 372Z', feder) + l(((819, 394), (799, 387), 0), ((798, 403), (781, 395), 0))
    o += fuss(728, 430, 16) + fuss(806, 430, -20)
    # Kopf auf schlankem Hals, Kamm ragt durch den Helm, zwei Kehllappen
    o += P('M718 286C716 318 716 330 712 346Q740 358 770 342C764 328 768 316 768 286Z', feder) + P(keil((718, 312), (707, 350), 3.2, 0.1) + keil((766, 306), (776, 348), 3.2, 0.12), K) + P('M758 306C760 322 758 334 764 346Q770 346 774 344C766 330 767 318 765 306Z', schatten)
    o += z('M722 268C714 252 720 240 732 246C732 232 746 228 750 244C760 234 772 242 766 256C764 264 764 268 764 272Z', kamm, 2.4)
    o += z('M722 298C712 298 700 304 690 315C700 320 712 322 722 321Z', orange, 2.4) + P(keil((698, 314), (720, 311), 1.6), K)
    o += z('M712 322C702 330 700 344 708 350C716 348 718 334 718 323Z', kamm, 2.2) + z('M722 323C716 334 718 346 726 349C732 344 730 330 726 322Z', kamm, 2.2)
    o += form(rund([(733 + math.cos(w) * 7.4, 306 + math.sin(w) * 7.4) for w in (0, 0.8, 1.6, 2.4, 3.14, 3.9, 4.7, 5.5)], True), '#FFFFFF' if tag else '#DDD9C8', 1.8) + P(rund([(730.6 + math.cos(w) * 3.2, 307 + math.sin(w) * 3.2) for w in (0, 1.05, 2.1, 3.14, 4.2, 5.24)], True), K)
    o += z('M712 298C709 289 708 282 712 274C716 265 722 260 732 258C742 255.6 750 258 758 264C767 270 771 277 772 288C773 295 773 300 770 306C760 301 754 299 744 294C732 295.5 724 296.5 712 298Z', gold, 2.6) + P('M757 265C768 274 771 286 769 303.6C764 292 764 280 757 265Z', goldtief)
    o += P(keil((731, 259), (738, 294), 1.7) + keil((744, 259), (750, 296), 1.7) + keil((716, 276), (722, 266), 1.4, -0.1), K) + P(keil((765, 303), (753, 332), 2.4, 0.08) + keil((753, 332), (731, 337), 2.2, 0.08), K)
    return f'<g transform="matrix(-.5 0 0 .5 384 -214)">{o}</g>'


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
    o += form(L([(-134, -11), (-134, -55), (-20, -55), (-20, -11)]), p['fenster'], 2.4)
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
    o += P(L([(-50, -2), (-50, -64), (40, -64), (40, -2)]), K) + form(L([(-44, -20), (34, -20), (34, -26), (-44, -26)]), hl, 2) + ''.join(strom_linie([(x, -2), (x, -20)], 4) for x in (-36, 26))
    o += _dach(p, [(-69, -69), (64, -70), (46, -100), (-84, -101)], 5) + form(L([(-82, -103), (-101, -69), (-96, -66), (-80, -93)]), p['dach'], 2.4)
    o += strom_linie([(88, 0), (88, -112)], 5) + f'<circle cx="88" cy="-112" r="19" fill="{CI_GOLD if p["zeit"] == "tag" else "#A98B34"}" stroke="{K}" stroke-width="3"/><circle cx="88" cy="-112" r="14.5" fill="none" stroke="#1F6B3A" stroke-width="2.4"/>'
    return o + malschrift('H', [(76, -103), (100, -103), (100, -121), (76, -121)], '#1F6B3A', 0.08, 0.7)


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
