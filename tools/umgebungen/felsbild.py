"""Felsbild: ein Findling mit uralter Malerei, der Vulkan und das Mammut Seite an Seite.

Gemalt wie in einer Höhle: Ocker, Rötel und Kohle, gebrochene Linien, abgeriebene Stellen, Handabdrücke.
Nullpunkt = Mitte unten, 780 breit.
"""

import math

from fein import eckig, ellipse, fl, glatt, maske, rau, schnitte, stoff, strang, weich, zitter, zufall, zug
from zeichnen import rund

STEIN, STEIN2, STEIN3, STEIN_L = '#5B625C', '#3C4342', '#272D2E', '#838A7C'
HELL, FLECK = '#777C6C', '#4C5350'
MOOS, MOOS2, MOOS3, MOOS_L = '#36502F', '#243822', '#172417', '#5F7A44'
OCKER, ROETEL, ROETEL2, KOHLE, KALK = '#B9763A', '#93432A', '#6B2F22', '#211B19', '#D9CBA4'


def _spur(pts, breiten, f, seed, luecke=0.16):
    """Mit dem Finger gezogener Strich: schwankende Breite, raue Ränder, stellenweise abgerieben."""
    z = zufall('spur', seed)
    q = glatt(pts, 9)
    o, i = '', 0
    while i < len(q) - 2:
        k = min(len(q) - 1, i + z.randint(7, 15))
        stueck = q[i:k + 1]
        b = breiten * z.uniform(0.75, 1.2)
        m = len(stueck)
        li, re_ = [], []
        for j, p in enumerate(stueck):
            u, v = stueck[max(0, j - 1)], stueck[min(m - 1, j + 1)]
            w = math.atan2(v[1] - u[1], v[0] - u[0]) + math.pi / 2
            h = b / 2 * (0.55 + 0.45 * math.sin(math.pi * min(1, (j + 0.6) / m))) * z.uniform(0.75, 1.2)
            li.append((p[0] + math.cos(w) * h, p[1] + math.sin(w) * h))
            re_.append((p[0] - math.cos(w) * h, p[1] - math.sin(w) * h))
        o += eckig(li + re_[::-1])
        i = k + (1 if z.random() < luecke else -1)
    return fl(o, f)


def _hand(x, y, g, w, f, seed):
    """Handabdruck."""
    z = zufall('hand', seed)
    o = fl(weich(ellipse(0, 0, 17, 20, m=9, a=2, seed=seed)), f)
    for a, l, b in ((-1.25, 34, 8), (-0.42, 50, 8.6), (-0.1, 55, 9), (0.2, 51, 8.6), (0.55, 40, 7.6)):
        u, v = math.sin(a), -math.cos(a)
        _, d = strang([(u * 8, v * 8), (u * l * 0.6, v * l * 0.6), (u * l, v * l)], [b, b * z.uniform(0.75, 0.95), b * 0.9], 4)
        o += fl(rund(d, True), f)
    return f'<g transform="translate({x} {y}) rotate({w}) scale({g})">{o}</g>'


def _tupfen(mitte, streu, anz, r, f, seed):
    """Mit dem Mund gesprühte Farbe: wenige, ungleiche Tupfen."""
    z = zufall('tupfen', seed)
    o = ''
    for _ in range(anz):
        w, t = z.random() * math.tau, z.random() ** 0.5
        q = z.uniform(*r)
        o += weich([(mitte[0] + math.cos(w) * t * streu[0] + math.cos(j * 0.9) * q * z.uniform(0.7, 1.6), mitte[1] + math.sin(w) * t * streu[1] + math.sin(j * 0.9) * q * z.uniform(0.5, 0.9)) for j in range(7)])
    return fl(o, f)


def _vulkan():
    o = fl(rau(eckig([(-262, -92), (-214, -186), (-182, -262), (-150, -270), (-124, -264), (-96, -196), (-46, -96), (-104, -112), (-128, -92), (-168, -108), (-214, -88)]), 4, 3), ROETEL2)
    # Flanken, mehrmals nachgezogen
    o += _spur([(-276, -78), (-226, -170), (-196, -230), (-180, -284)], 15, ROETEL, 1) + _spur([(-30, -84), (-74, -160), (-104, -224), (-122, -280)], 16, ROETEL, 2)
    o += _spur([(-266, -98), (-214, -190), (-186, -268)], 7, KOHLE, 3) + _spur([(-184, -284), (-164, -272), (-142, -278), (-118, -288)], 11, KOHLE, 4, 0)
    # Lava und Rauch
    for i, p in enumerate(([(-164, -266), (-172, -214), (-196, -164), (-204, -116)], [(-148, -268), (-146, -210), (-158, -160), (-150, -108)], [(-134, -264), (-120, -212), (-104, -164), (-84, -112)])):
        o += _spur(p, 10, OCKER, 10 + i)
    o += _spur([(-156, -296), (-170, -322), (-140, -340), (-156, -372), (-122, -384)], 11, KOHLE, 20) + _spur([(-132, -300), (-118, -322), (-96, -330)], 8, KOHLE, 21)
    return o + _tupfen((-150, -330), (60, 44), 14, (2.4, 5), OCKER, 1)


def _mammut():
    """Blick nach links zum Vulkan: hoher Scheitel, Buckel, abfallender Rücken, langes Fell, große Stoßzähne."""
    umriss = [(66, -206), (60, -238), (72, -276), (98, -302), (124, -298), (140, -272), (160, -286), (192, -294), (228, -278), (258, -244), (274, -204), (280, -160),
              (274, -128), (276, -84), (246, -82), (242, -118), (224, -112), (222, -84), (192, -82), (190, -120), (164, -108), (146, -114), (144, -80), (112, -80), (110, -118), (98, -124), (94, -84), (68, -86), (72, -138), (66, -170)]
    d = rau(eckig(umriss), 3.4, 5)
    z = zufall('fell')
    innen = fl(weich([(80, -300), (130, -306), (138, -230), (110, -190), (64, -200)], 3), OCKER) + fl(weich([(150, -290), (220, -290), (262, -232), (214, -214), (160, -236)], 4), OCKER)
    # abgeriebene Stellen, durch die der Stein scheint
    innen += _tupfen((186, -190), (84, 60), 11, (4, 10), STEIN, 5)
    o = maske(d, fl(d, ROETEL) + innen)
    # Fell: lange, hängende Kohlestriche
    haar = []
    for x in range(78, 276, 11):
        t = z.uniform(-6, 6)
        haar.append(((x + t, -168 + z.uniform(-14, 10)), (x + t - z.uniform(2, 12), -112 + z.uniform(-8, 14)), z.uniform(2, 3.4), 0.06))
    for x, y in ((164, -262), (186, -266), (210, -258), (232, -236), (250, -208), (200, -226), (170, -220), (226, -200), (90, -282), (112, -284), (124, -262)):
        haar.append(((x, y), (x - z.uniform(0, 8), y + z.uniform(34, 48)), z.uniform(2, 3), 0.08))
    o += schnitte(haar, KOHLE)
    # Kontur in Kohle, gebrochen
    o += _spur([(62, -212), (58, -240), (72, -278), (98, -305), (126, -300), (141, -274)], 9, KOHLE, 31, 0.1)
    o += _spur([(141, -274), (162, -290), (194, -298), (232, -281), (262, -246), (279, -204), (284, -158), (277, -122)], 10, KOHLE, 32, 0.25)
    o += _spur([(280, -190), (296, -168), (292, -138)], 7, KOHLE, 33, 0)
    for i, x in enumerate((68, 112, 192, 246)):
        o += _spur([(x + 3, -124), (x, -104), (x + 2, -80)], 6, KOHLE, 40 + i, 0)
    # Rüssel legt sich an den Hang des Vulkans
    o += _spur([(66, -214), (44, -186), (28, -148), (2, -128), (-22, -138), (-32, -160)], 21, ROETEL, 34, 0) + _spur([(56, -216), (33, -186), (18, -156), (0, -140), (-14, -146), (-24, -162)], 6, KOHLE, 35, 0.2)
    # Stoßzähne in Kalk, mit Kohle gefasst
    for p, i in (([(74, -196), (62, -150), (30, -112), (-6, -106), (-22, -122)], 0), ([(84, -190), (76, -138), (46, -96), (8, -86), (-14, -98)], 1)):
        o += _spur(p, 15, KOHLE, 50 + i, 0) + _spur(p, 8, KALK, 60 + i, 0)
    # Auge und Ohr
    o += fl(weich(ellipse(84, -232, 6.4, 7, m=7, a=1)), KOHLE) + fl(weich(ellipse(82.6, -234, 2, 2.2, m=5)), KALK)
    return o + _spur([(112, -250), (128, -232), (122, -204), (108, -208)], 7, KOHLE, 70, 0)


def felsbild():
    d = rau(rund(zitter([(-384, 6), (-392, -70), (-366, -150), (-358, -214), (-318, -286), (-282, -352), (-214, -398), (-164, -440), (-86, -448), (-10, -474), (84, -458), (150, -462), (214, -414), (286, -384), (322, -312),
                         (362, -246), (366, -168), (392, -92), (386, 4), (250, 16), (90, 10), (-80, 18), (-240, 10)], 5, 2), True), 4, 7)
    i = ''
    # Flächen: helle Schulter oben links, rechte Flanke im Schatten, alles unregelmäßig gebrochen
    i += fl(rau(eckig([(-400, -40), (-372, -210), (-290, -340), (-170, -420), (-120, -380), (-236, -314), (-300, -220), (-330, -110), (-352, -20)]), 6, 1), HELL)
    i += fl(rau(eckig([(206, -470), (300, -400), (400, -250), (410, 30), (262, 30), (300, -40), (290, -96), (318, -150), (300, -214), (322, -262), (282, -322), (250, -352)]), 6, 2), STEIN2)
    i += fl(rau(eckig([(344, -300), (400, -250), (410, 30), (330, 30), (352, -60), (338, -130), (360, -190)]), 5, 3), STEIN3)
    i += fl(rau(eckig([(-400, -30), (-300, -44), (-180, -26), (-60, -40), (60, -24), (200, -38), (300, -22), (410, -40), (410, 40), (-400, 40)]), 6, 4), STEIN2)
    i += _tupfen((-40, -210), (330, 200), 20, (5, 13), FLECK, 9) + _tupfen((-120, -200), (240, 190), 12, (3, 7), STEIN_L, 11)
    # Risse und Schichtung
    for k, p in enumerate(([(306, -368), (276, -318), (292, -262), (268, -226)], [(-372, -126), (-330, -112), (-306, -66), (-318, -20)], [(-30, -6), (-14, -36), (14, -44), (30, -62)], [(388, -96), (346, -88), (320, -58)])):
        i += _spur(p, 7, STEIN3, 80 + k, 0)
    i += schnitte([((-350, -150), (-296, -262), 4, 0.05), ((-280, -330), (-206, -384), 4, 0.04), ((-306, -28), (-206, -34), 3.4, 0), ((96, -22), (196, -28), 3.4, 0)], STEIN_L)
    # Die Wand für das Bild ist heller gescheuert
    i += fl(rau(eckig([(-300, -76), (-296, -180), (-236, -290), (-206, -372), (-90, -398), (20, -352), (96, -340), (214, -326), (286, -262), (300, -160), (292, -74), (120, -62), (-60, -72)]), 9, 6), HELL)
    i += _tupfen((0, -210), (270, 130), 12, (5, 11), STEIN, 12)
    i += _vulkan() + _mammut()
    i += _hand(12, -300, 0.72, -14, ROETEL, 1) + _hand(52, -334, 0.58, 12, OCKER, 2)
    # Moos: oben noch dick, wo gewischt wurde nur Fransen
    z = zufall('moos')
    # Polster: verschieden breite, hängende Lappen
    rand = [(-430, -140), (-430, -530), (430, -530), (350, -310), (318, -300)]
    x = 296
    while x > -330:
        oben, b = -(456 - ((x - 10) / 330) ** 2 * 165), z.uniform(22, 62)
        tief = z.uniform(34, 62) if z.random() < 0.7 else z.uniform(70, 104)
        rand += [(x, oben + 30 + z.uniform(-8, 8)), (x - b * 0.22, oben + tief * 0.86), (x - b * 0.55, oben + tief), (x - b * 0.86, oben + tief * 0.74)]
        x -= b
    rand += [(-338, -270), (-330, -216), (-346, -190), (-362, -204), (-368, -150), (-384, -128)]
    m = weich(rand, 2, 9)
    i += stoff(m, MOOS, MOOS2, None, 12, 0.7, innen=_tupfen((-30, -452), (320, 60), 22, (7, 15), MOOS2, 14) + _tupfen((-60, -462), (300, 40), 20, (5, 10), MOOS_L, 15), dicht=0.5, licht=(-0.3, -0.95))
    i += _tupfen((-70, -372), (170, 26), 10, (3, 7), MOOS3, 16)
    return stoff(d, STEIN, STEIN2, None, 14, 1, innen=i, dicht=0.5, roh=0) + zug(d, 1)
