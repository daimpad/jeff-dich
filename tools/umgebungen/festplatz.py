"""Festivalplatz und Boxen, rau und mit wenigen großen Texturen (siehe fein.py). Vier Einheiten = eine Einheit der Szene."""

import math
import re
from pathlib import Path

import metal as m
import speisen
from bewegung import rege
from einrichtung import EISEN, EISEN2, EISEN_L, GOLD, GOLD2, GOLD_L, HOLZ, HOLZ2, HOLZ3, HOLZ_L, STAHL, STAHL2, STAHL_L, brett, niete, rohr
from fein import eckig, ellipse, fl, maske, schnitte, stoff, strang, weich, zufall, zug
from rock import CI_GOLD, CI_GRUEN, CI_LILA, CI_ROT, rollizeichen
from zeichnen import LINIE, rund

FARBEN = set(re.findall(r"#[0-9A-F]{6}", Path(__file__).read_text()))  # fertig abgestimmt, siehe stimmung.py
LEUCHTET = {'#F2A53A', '#FAD98A'}

OLIVE, OLIVE2, OLIVE3, OLIVE_L = '#59643A', '#3A4327', '#262D1A', '#96A06B'
PLANE, PLANE2, PLANE3, PLANE_L = '#8F8558', '#655D3B', '#453F28', '#C6BB8B'
STROH, STROH2, STROH3, STROH_L = '#B98B3E', '#8A6328', '#5E4119', '#E3C27C'
KISTE, KISTE2, KISTE_L = '#2D3335', '#1A1F21', '#677376'
DUNKEL = '#1B1A17'
LICHT, LICHT_L = '#F2A53A', '#FAD98A'


def an(x, y, s, inhalt, w=0):
    return f'<g transform="translate({x} {y})' + (f' rotate({w})' if w else '') + f' scale({s})">{inhalt}</g>'


def gras(xs, h=70, seed=1):
    """Kurze Büschel aus wenigen breiten Halmen."""
    z = zufall(seed, len(xs))
    o = ''
    for x in xs:
        for i in range(5):
            b, l, s = x + (i - 2) * 15 + z.uniform(-4, 4), h * z.uniform(0.6, 1.05), (i - 2) * 9 + z.uniform(-6, 6)
            o += weich([(b - 6, 10), (b + s * 0.4 - 4, -l * 0.5), (b + s, -l), (b + s * 0.4 + 5, -l * 0.5), (b + 6, 10)])
    return fl(o, OLIVE3)


def leine(a, b, k=0.55):
    """Abspannleine mit Hering."""
    s = 1 if b[0] > a[0] else -1
    return zug(rund([a, ((a[0] + b[0]) / 2 + s * 6, (a[1] + b[1]) / 2 + 8), b]), k) + stoff(eckig([(b[0] - s * 14 - 8, b[1] - 34), (b[0] - s * 14 + 8, b[1] - 36), (b[0] + s * 12 + 6, b[1] + 20), (b[0] + s * 12 - 5, b[1] + 20)]), HOLZ, HOLZ2, None, 4, 0.7, dicht=0)


# --- Platz -----------------------------------------------------------------

def gitter():
    """Absperrgitter nach drei Tagen Festival: Stäbe verbogen, ein Halstuch. 600 breit, 300 hoch."""
    f = (STAHL, STAHL2, STAHL_L)
    o = ''
    for i, v in enumerate((0, 10, -6, 34, -26, 0, 8)):
        x = -225 + i * 75
        o += rohr([(x, -280), (x + v * 0.7, -200), (x + v, -130), (x, -34)], 17, f, 0.85)
    _, d = strang([(-292, -24), (-300, -150), (-298, -270), (-262, -300), (0, -302), (262, -298), (298, -268), (300, -150), (292, -24)], [32] * 9)
    o += stoff(rund(d, True), f[0], f[1], None, 9, 0.95, innen=schnitte([((-230, -308), (-20, -310), 4.5, 0), ((60, -309), (200, -306), 4, 0), ((-306, -230), (-302, -90), 4.5, 0)], f[2]), dicht=0.2)
    o += rohr([(-300, -34), (0, -32), (300, -34)], 30, f)
    for x in (-196, 196):
        o += stoff(eckig([(x - 82, 12), (x - 60, -26), (x + 62, -26), (x + 84, 12)]), EISEN, EISEN2, None, 8, innen=schnitte([((x - 46, -14), (x + 14, -15), 4, 0)], EISEN_L), dicht=0.2)
    t = weich([(158, -318), (216, -318), (222, -276), (250, -214), (262, -164), (226, -196), (206, -138), (188, -206), (148, -176), (160, -236), (162, -278)], 1)
    tuch = stoff(t, CI_LILA, '#5A06A3', None, 13, 0.95, innen=schnitte([((186, -300), (178, -220), 5), ((206, -262), (214, -180), 5)], '#4A0588') + schnitte([((170, -300), (168, -250), 4.5)], '#B574F2'), dicht=0.4)
    return o + rege('wiegen', tuch, um=(188, -306), d=3, grad=14, name='tuch') + gras((-60, 70), 62)


def garnitur():
    """Biergarnitur mit Krügen, Becher und Disteln in der Dose. 1160 breit."""
    dkl, eis = (HOLZ2, HOLZ3, HOLZ3, HOLZ), (EISEN, EISEN2, EISEN_L)
    o = ''
    for x in (-336, 336):
        o += rohr([(x - 60, -156), (x + 52, -4)], 17, eis, 0.85) + rohr([(x + 60, -156), (x - 52, -4)], 17, eis, 0.85)
    o += brett([(-510, -178), (506, -182), (510, -146), (-514, -142)], dkl, maser=1, s=7)
    for x in (-336, 336):
        o += rohr([(x - 88, -300), (x + 68, -6)], 21, eis) + rohr([(x + 88, -300), (x - 68, -6)], 21, eis) + niete(x, -146, 13)
    o += brett([(-566, -344), (562, -350), (568, -294), (-572, -288)], maser=2, s=13, k=1.1, seed=3)
    # Disteln in der Konservendose
    for i, (x, y) in enumerate(((-150, -520), (-62, -566), (24, -512))):
        s = zug(rund([(-66 + i * 8, -430), (-66 + (x + 60) * 0.5, -470), (x, y + 20)]), 0.95, OLIVE2)
        krone = eckig([(x - 20, y + 2), (x - 42, y - 48), (x - 19, y - 34), (x - 9, y - 66), (x + 4, y - 36), (x + 25, y - 60), (x + 22, y - 30), (x + 44, y - 42), (x + 20, y + 2)])
        s += stoff(krone, '#6C3FA0', '#45246D', None, 6, 0.75, dicht=0, roh=0) + stoff(weich(ellipse(x, y + 14, 24, 25, m=9, a=2, seed=i)), OLIVE, OLIVE2, None, 8, 0.8, dicht=0, roh=0)
        o += rege('schaukeln', s, i * 1.3, um=(-68, -400), grad=2.5, name='distel')
    dose = eckig([(-112, -436), (-22, -438), (-24, -344), (-110, -342)])
    o += stoff(dose, STAHL, STAHL2, None, 13, 0.95, innen=fl(eckig([(-120, -416), (-10, -418), (-10, -366), (-120, -364)]), '#8E2A2F') + schnitte([((-98, -428), (-97, -352), 6, 0)], STAHL_L), dicht=0)
    o += an(-290, -344, 0.54, speisen.masskrug()) + an(150, -346, 0.54, speisen.masskrug()) + an(322, -347, 0.36, speisen.emaillebecher(*speisen.BECHER['rot']))
    for x in (-440, 440):
        o += rohr([(x - 54, -100), (x - 36, 0)], 19, eis, 0.9) + rohr([(x + 54, -100), (x + 36, 0)], 19, eis, 0.9)
    return o + brett([(-582, -136), (580, -140), (586, -90), (-588, -86)], maser=2, s=12, k=1.1, seed=5) + gras((-400, -270, 290, 420), 52)


def kuppel(licht=False):
    """Kuppelzelt nach drei Regentagen: Stangen, offener Eingang, Überzelt. 760 breit, 400 hoch."""
    o = leine((-216, -250), (-440, 0)) + leine((272, -230), (468, 0))
    d = weich([(-356, 10), (-342, -96), (-282, -206), (-190, -290), (-72, -342), (64, -346), (200, -300), (298, -208), (364, -96), (388, 10), (200, 14), (0, 12), (-200, 14)], 3)
    i = fl(weich([(96, -380), (168, -250), (196, -130), (190, 30), (500, 30), (500, -380)], 4), OLIVE2)
    i += zug(rund([(-110, -336), (60, -250), (190, -120), (258, 10)]), 0.8, OLIVE3) + zug(rund([(190, -306), (20, -250), (-140, -120), (-226, 10)]), 0.8, OLIVE3)
    i += schnitte([((-290, -150), (-318, -40), 8, 0.03), ((-226, -230), (-262, -120), 7, 0.03), ((-160, -286), (-196, -212), 6, 0.03), ((-250, -90), (-262, -24), 6)], OLIVE_L) + schnitte([((270, -190), (318, -70), 8, 0.03), ((236, -110), (262, -20), 7)], OLIVE3)
    o += stoff(d, OLIVE, OLIVE2, None, 20, 1.1, tief=OLIVE3, innen=i, dicht=0.6)
    o += fl(weich([(-144, 14), (-134, -100), (-82, -176), (-14, -212), (52, -166), (98, -86), (112, 14)], 2), DUNKEL)
    if licht:
        o += rege('glimmen', fl(weich([(-116, 14), (-108, -86), (-62, -150), (-14, -180), (38, -140), (76, -70), (84, 14)], 2), LICHT) + fl(weich([(-70, 14), (-62, -60), (-14, -104), (30, -50), (38, 14)], 2), LICHT_L), name='licht')
    klappe = weich([(-14, -216), (60, -198), (128, -130), (158, -46), (152, 8), (114, 14), (98, -86), (52, -166)], 1)
    o += rege('wiegen', stoff(klappe, OLIVE, OLIVE2, None, 11, 0.95, innen=schnitte([((92, -150), (134, -60), 5.5)], OLIVE_L), dicht=0.4), um=(-14, -214), grad=5, name='eingang')
    dach = weich([(-214, -310), (-90, -380), (60, -394), (210, -354), (304, -286), (214, -254), (70, -322), (-56, -314), (-152, -262)], 2)
    i = schnitte([((-60, -372), (-76, -324), 6), ((130, -372), (150, -300), 6)], GOLD2) + schnitte([((-160, -320), (-60, -362), 6, 0.05)], GOLD_L)
    return o + stoff(dach, GOLD, GOLD2, None, 13, 1.05, innen=i, dicht=0.5) + gras((-330, -190, 180, 350), 56)


def hauszelt(licht=False):
    """Altes Baumwollzelt: durchhängende Plane, Flicken, Leinen mit Heringen. 840 breit, 330 hoch."""
    o = leine((-58, -274), (-372, 0)) + leine((230, -206), (430, 0))
    o += ''.join(rohr([(x, y), (x + 1, y - 62)], 15, (HOLZ, HOLZ2, HOLZ_L), 0.85) for x, y in ((-60, -262), (230, -190)))
    seite = weich([(134, 8), (60, -120), (-60, -276), (30, -236), (130, -222), (232, -210), (258, -140), (298, -72), (362, 6), (250, 10)], 2)
    i = schnitte([((40, -190), (150, -20), 7, -0.02), ((140, -196), (232, -20), 7, -0.02), ((232, -170), (300, -30), 6, -0.03)], PLANE3) + schnitte([((90, -206), (190, -196), 6, 0.02)], PLANE)
    o += stoff(seite, PLANE2, PLANE3, None, 16, 1.05, innen=i, dicht=0.5)
    front = weich([(-284, 8), (-180, -96), (-60, -280), (32, -136), (146, 8), (0, 12)], 2)
    i = schnitte([((-90, -210), (-200, -60), 8, 0.03), ((-150, -100), (-216, -20), 7, 0.03)], PLANE_L) + schnitte([((-30, -200), (70, -40), 7, -0.03)], PLANE2)
    o += stoff(front, PLANE, PLANE2, None, 16, 1.05, innen=i, dicht=0.6)
    o += fl(weich([(-124, 12), (-92, -80), (-60, -214), (-22, -86), (34, 12)], 1), DUNKEL)
    if licht:
        o += rege('glimmen', fl(weich([(-100, 12), (-76, -60), (-60, -164), (-34, -58), (12, 12)], 1), LICHT) + fl(weich([(-78, 12), (-60, -90), (-14, 12)], 1), LICHT_L), name='licht')
    klappe = weich([(34, 12), (-22, -84), (-60, -218), (8, -136), (84, -24), (58, -4)], 2)
    o += rege('wiegen', stoff(klappe, PLANE, PLANE2, None, 10, 0.95, innen=schnitte([((-20, -140), (40, -40), 5.5)], PLANE_L), dicht=0.3), um=(-60, -218), grad=5, name='eingang')
    flicken = eckig([(192, -124), (246, -130), (252, -70), (196, -66)])
    o += stoff(flicken, CI_GOLD, '#A97F12', None, 8, 0.75, dicht=0)
    o += ''.join(zug(f'M{x} {y}L{x + a} {y + b}', 0.5) for x, y, a, b in ((184, -110, 18, -2), (186, -84, 18, -1), (242, -112, 18, -2), (244, -86, 18, -1), (210, -136, 2, 18), (232, -138, 2, 18), (212, -76, 2, 18), (234, -78, 2, 18)))
    return o + gras((-262, 150, 330), 52)


def schilderbaum():
    """Wegweiser aus Treibholz mit Bildzeichen statt Text, damit er in jeder Sprache funktioniert. 420 breit, 1010 hoch."""
    o = brett([(-26, -1000), (28, -996), (34, 10), (-30, 12)], maser=2, s=14, seed=2)
    hell = '#EADFC2'

    def schild(y, s, l, f, f2, fl_, w, zeichen):
        q = [(-s * 104, y - 68), (s * (l - 24), y - 76), (s * (l + 84), y), (s * (l - 12), y + 70), (-s * 92, y + 68), (-s * 76, y + 22), (-s * 112, y - 8)]
        q = q if s > 0 else q[::-1]
        a, b = sorted((-s * 80, s * l))
        i = schnitte([((a + 10, y - 50), (a + (b - a) * 0.55, y - 54), 5, 0.005), ((a + (b - a) * 0.4, y + 48), (b - 10, y + 46), 5, 0.005)], f2) + schnitte([((a + 4, y - 36), (a + (b - a) * 0.24, y - 38), 5, 0)], fl_)
        t = stoff(eckig(q), f, f2, None, 13, 1.05, innen=i, dicht=0.4) + niete(-12, y - 36, 9) + niete(14, y + 34, 9) + zeichen
        return f'<g transform="rotate({w} 0 {y})">' + rege('schaukeln', t, -y / 188, um=(0, y), grad=1.3, name='schild') + '</g>'
    noten = fl(eckig([(140, -886), (232, -902), (232, -874), (140, -858)]) + eckig([(140, -886), (152, -888), (152, -792), (140, -790)]) + eckig([(220, -900), (232, -902), (232, -806), (220, -804)]) + weich(ellipse(128, -790, 25, 19, m=10, a=1)) + weich(ellipse(208, -804, 25, 19, m=10, a=1)), hell)
    zelt = fl(eckig([(-286, -606), (-198, -704), (-110, -606), (-166, -606), (-198, -662), (-230, -606)]), hell)
    gabel = fl(eckig([(118, -536), (128, -536), (128, -508), (134, -508), (134, -536), (144, -536), (144, -508), (150, -508), (150, -536), (160, -536), (160, -498), (146, -486), (146, -440), (132, -440), (132, -486), (118, -498)]) + weich(ellipse(204, -516, 19, 27, m=10, a=1)) + eckig([(197, -494), (211, -494), (211, -440), (197, -440)]), hell)
    o += schild(-832, 1, 320, '#8E2A2F', '#5F191F', '#C4696A', -5, noten) + schild(-652, -1, 304, OLIVE, OLIVE2, OLIVE_L, 4, zelt)
    o += schild(-488, 1, 272, '#24596A', '#163B47', '#6EA3AF', 3, gabel) + schild(-316, -1, 264, '#28529A', '#1A3667', '#7D9FD3', -3, an(-176, -316, 4, rollizeichen(0, 0, 29)))
    return o + ''.join(zug(rund([(-40, y), (0, y + 12), (42, y - 4)]), 1.2, STROH) + zug(rund([(-40, y + 7), (0, y + 19), (42, y + 3)]), 0.4) for y in (-962, -938)) + gras((-50, 44), 84)


def wimpel(b=1680):
    """Wimpel aus alten Hemden und Zeltplane an einem Hanfseil zwischen zwei Pfählen."""
    z, o = zufall(4), ''
    for s in (-1, 1):
        x = s * b / 2
        o += brett([(x - 26, -790), (x + 24, -786), (x + 28, 10), (x - 26, 12)], maser=2, s=12, seed=s + 3)

    def seil(t):
        return (-b / 2 + b * t, -724 + 232 * 4 * t * (1 - t))
    farben = ((CI_GOLD, '#A97F12', '#FFE58F'), (CI_GRUEN, '#001A06', '#3E7747'), (CI_LILA, '#5A06A3', '#B574F2'), ('#D3C7A6', '#A39776', '#F1E9D0'), (CI_ROT, '#9C1429', '#FF8B8F'), (CI_GRUEN, '#001A06', '#3E7747'))
    anz = 11
    for i in range(anz):
        a, c = seil(0.03 + i * 0.945 / anz), seil(0.03 + (i + 0.86) * 0.945 / anz)
        w, l = z.uniform(-24, 24), z.uniform(158, 200)
        mx, my = (a[0] + c[0]) / 2 + w, (a[1] + c[1]) / 2
        f, f2, hell = farben[i % 6]
        q = [a, c, (c[0] - 18 + w * 0.5, c[1] + l * 0.46)]
        q += [(mx + 14, my + l * 0.62), (mx + 6, my + l), (mx - 12, my + l * 0.68), (a[0] + 22 + w * 0.5, a[1] + l * 0.7)] if i % 3 == 1 else [(mx, my + l), (a[0] + 18 + w * 0.5, a[1] + l * 0.45)]
        i_ = schnitte([((c[0] - 34, c[1] + 16), (mx + 10, my + l * 0.7), 7, -0.05)], f2) + schnitte([((a[0] + 26, a[1] + 18), (mx - 14, my + l * 0.56), 6, 0.05)], hell)
        o += rege('wiegen', stoff(eckig(q), f, f2, None, 11, 0.95, innen=i_, dicht=0.4), 6 - i * 0.5, um=(mx, my), d=4, grad=13, name='wimpel')
    pts = [seil(i / 12) for i in range(13)]
    o += zug(rund(pts), 2.0) + zug(rund(pts), 1.0, STROH)
    return o + ''.join(zug(rund([(x - 38, y), (x, y + 12), (x + 38, y - 4)]), 1.7) + zug(rund([(x - 36, y), (x, y + 12), (x + 36, y - 4)]), 0.8, STROH) for x in (-b / 2, b / 2) for y in (-736, -712)) + gras((-b / 2, b / 2), 66)


def rundballen():
    """Strohballen von schräg vorn: geschnürt, mit losen Halmen. 600 breit, 460 hoch."""
    z = zufall(6)
    halme = []
    for x, y, w0, w1, anz in ((-144, -208, 100, 260, 11), (150, -424, 240, 300, 6), (400, -208, -50, 50, 5)):
        for _ in range(anz):
            w = math.radians(z.uniform(w0, w1))
            a = (x + math.cos(w) * 196, y + math.sin(w) * 204) if x == -144 else (x + z.uniform(-170, 190), y + 10) if y < -400 else (x + 8, y + z.uniform(-110, 110))
            l = z.uniform(48, 82)
            halme.append((a, (a[0] + math.cos(w) * l, a[1] + math.sin(w) * l), 7, z.uniform(-0.15, 0.15)))
    o = schnitte([(a, c, w + 4.5, q) for a, c, w, q in halme], LINIE) + schnitte(halme, STROH_L)
    d = weich([(-150, -250), (-110, -400), (0, -432), (140, -438), (270, -420), (372, -346), (420, -208), (380, -76), (280, 4), (80, 10), (-60, 6), (-140, -60)], 5)
    i = fl(weich([(-160, 30), (-40, -44), (120, -60), (280, -92), (370, -180), (500, -250), (500, 60)], 5), STROH2)
    i += schnitte([((x, y), (x + l, y + z.uniform(-8, 8)), 6.5, 0.02) for x, y, l in ((60, -380, 110), (210, -350, 100), (96, -290, 90), (260, -270, 110), (110, -190, 120), (290, -190, 90))], STROH_L)
    i += schnitte([((x, y), (x + l, y + z.uniform(-8, 8)), 6.5, 0.02) for x, y, l in ((90, -330, 120), (240, -310, 110), (110, -240, 110), (270, -230, 120), (80, -120, 130), (230, -90, 130), (60, -50, 110))], STROH3)
    for x in (80, 200, 306):
        i += zug(rund([(x - 90, -460), (x + 40, -350), (x + 58, -208), (x + 36, -70), (x - 70, 30)]), 1.5) + zug(rund([(x - 90, -460), (x + 40, -350), (x + 58, -208), (x + 36, -70), (x - 70, 30)]), 0.5, STROH_L)
    o += stoff(d, STROH, STROH2, None, 22, 1.15, tief=STROH3, innen=i, dicht=0.7)
    scheibe = weich(ellipse(-144, -208, 206, 216, m=28, a=4, seed=3))
    spirale = [(-144 + math.cos(a) * (10 + a * 10.4), -208 + math.sin(a) * (10 + a * 10.8)) for a in (k * 0.5 for k in range(34))]
    i = ''
    for r, w0 in ((60, 0.4), (96, 2.2), (96, 4.4), (134, 0.9), (134, 3.4), (170, 2.1), (170, 5.0)):
        i += zug(rund(ellipse(-144, -208, r - 14, r - 10, w0, w0 + 0.9, 6)), 0.75, STROH_L if math.cos(w0) + math.sin(w0) < 0.4 else STROH3)
    return o + stoff(scheibe, '#C99C4E', STROH2, None, 17, 1.1, innen=i + zug(rund(spirale), 0.9, '#4A3212'), dicht=0.7) + gras((-290, -150, 130, 300), 66)


# --- Boxen -----------------------------------------------------------------

def membran(x, y, r):
    """Lautsprecher: Rand, Kegel mit drei großen Lichtstrichen, Kappe."""
    o = stoff(weich(ellipse(x, y, r, r, m=20, a=r * 0.02)), KISTE, KISTE2, None, r * 0.12, 1.0, dicht=0, roh=0)
    kegel = weich(ellipse(x, y, r * 0.82, r * 0.82, m=18, a=r * 0.02))
    i = fl(weich(ellipse(x + r * 0.12, y + r * 0.14, r * 0.66, r * 0.64, m=14, a=r * 0.03)), '#3A4346')
    i += schnitte([((x + math.cos(w) * r * 0.38, y + math.sin(w) * r * 0.38), (x + math.cos(w) * r * 0.72, y + math.sin(w) * r * 0.72), r * 0.03, 0.05) for w in (3.3, 3.8, 4.3, 0.3, 0.9, 1.5)], KISTE_L)
    o += maske(kegel, fl(kegel, '#232A2C') + i) + zug(kegel, 0.7)
    if r < 40:
        return o + fl(weich(ellipse(x, y, r * 0.3, r * 0.3, m=9)), STAHL)
    kappe = weich(ellipse(x, y, r * 0.3, r * 0.3, m=12, a=r * 0.015))
    return o + stoff(kappe, STAHL, STAHL2, None, r * 0.08, 0.8, innen=fl(weich(ellipse(x - r * 0.09, y - r * 0.1, r * 0.09, r * 0.07, m=7)), STAHL_L), dicht=0, roh=0)


def bass():
    """Bassbox mit Stahlecken, Lüftungsschlitz und Logo. 430 breit, 340 hoch."""
    d = eckig([(-212, -340), (212, -342), (214, 0), (-214, 0)])
    i = schnitte([((-150, -326), (30, -328), 5, 0), ((-200, -240), (-201, -110), 5, 0)], KISTE_L)
    o = stoff(d, KISTE, KISTE2, None, 14, 1.15, innen=i, dicht=0.5)
    o += stoff(eckig([(-178, -308), (178, -309), (178, -34), (-178, -33)]), '#20272A', '#151A1C', None, 10, 0.8, dicht=0) + membran(-12, -172, 124)
    o += ''.join(zug(f'M{x} -300L{x + 2} -262', 0.8, KISTE_L) for x in (120, 138, 156))
    for a, b in ((-1, -1), (1, -1), (-1, 1), (1, 1)):
        x, y = a * 212, -170 + b * 170
        q = [(x + a * 4, y + b * 4), (x - a * 66, y + b * 4), (x - a * 46, y - b * 22), (x - a * 22, y - b * 46), (x + a * 4, y - b * 66)]
        o += stoff(eckig(q if a * b > 0 else q[::-1]), STAHL, STAHL2, None, 7, 0.85, dicht=0) + niete(x - a * 20, y - b * 20, 8)
    schild = eckig([(72, -122), (184, -134), (190, -44), (78, -32)])
    o += stoff(schild, CI_GRUEN, '#001A06', None, 7, 0.85, dicht=0) + f'<g transform="rotate(-5 131 -83)">{m.monogramm(CI_GOLD, 131, -84, 92)}</g>'
    return o + ''.join(fl(eckig([(x, -4), (x + 58, -4), (x + 54, 14), (x + 4, 14)]), LINIE) for x in (-170, 112))


def monitor():
    """Bühnenmonitor: Keil mit Gitter, Griff und Kabel. 580 breit, 150 hoch."""
    kabel = [(168, -20), (232, -36), (236, 4), (290, 6), (330, -16), (372, 2)]
    o = rohr(kabel, 17, (KISTE, KISTE2, KISTE_L), 0.9)
    o += stoff(eckig([(-36, -146), (34, -148), (32, -120), (-34, -118)]), STAHL, STAHL2, None, 6, 0.9, dicht=0)
    d = eckig([(-164, -126), (148, -130), (194, 4), (-194, 4)])
    o += stoff(d, KISTE, KISTE2, None, 11, 1.1, innen=schnitte([((-140, -114), (40, -116), 5, 0)], KISTE_L), dicht=0.3)
    g = eckig([(-140, -100), (124, -103), (156, -18), (-162, -17)])
    o += maske(g, fl(g, '#20272A') + membran(-54, -60, 46) + membran(70, -60, 28)) + zug(g, 0.8)
    o += ''.join(zug(f'M{x} -100L{x + 14} -18', 0.45, KISTE_L) for x in range(-126, 140, 42))
    return o + niete(-172, -10, 9) + niete(172, -10, 9)
