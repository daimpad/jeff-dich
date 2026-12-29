"""Einzelobjekte. Nullpunkt ist jeweils der Standpunkt (unten Mitte), y zeigt nach unten."""

import math

from zeichnen import (
    ballen, flaeche, herz_d, kreis, lw, maske, pfad, poly, rechteck, rund, strom, wolke_d, wuerfel,
)

TAG = dict(
    himmel=['#8FCBD6', '#A9D8DA', '#C8E5DA', '#F3E3B4'], wolke='#FBF6E9', fern='#7FA9A0', fern2='#6C9A86',
    wald='#2F6B45', wald2='#24563A', laub='#5C9A3C', laub2='#467F33', wiese='#8DBB4A', wiese2='#74A640',
    acker='#D9B24A', acker2='#C49A3B', raps='#F2CF3A', stamm='#7A4E2B', fels='#5A5578', fels2='#443F62',
    basalt='#6A6F7A', basalt2='#4F535E', basaltkopf='#8A8F99', putz='#FBF6E9', putz2='#E0D6BE',
    schiefer='#4A5563', schiefer2='#39424E', fenster='#7FB4C4', wasser='#3F8EA6', wasser2='#5FAABB',
    weg='#E3CFA0', ginster='#F6C927', tuer='#8A4B2A', dampf='#FBF6E9', stern=None, lampe='#FBF6E9',
)
NACHT = dict(
    himmel=['#002808', '#06341A', '#0F4430', '#2A5C50'], wolke='#2A5C50', fern='#1F4F48', fern2='#1A443C',
    wald='#123B2A', wald2='#0C2D20', laub='#235A35', laub2='#1A472A', wiese='#2F6B3C', wiese2='#265932',
    acker='#6E6532', acker2='#5C5429', raps='#97852F', stamm='#4A3020', fels='#443F62', fels2='#302C4A',
    basalt='#4B4F60', basalt2='#363947', basaltkopf='#666B7C', putz='#C9CBB8', putz2='#9DA396',
    schiefer='#2D3543', schiefer2='#222934', fenster='#F4C544', wasser='#154C5A', wasser2='#23616C',
    weg='#7D7550', ginster='#D9AE28', tuer='#5E3520', dampf='#A9C4B8', stern='#FBF6E9', lampe='#F4C544',
)
LAVA, GLUT, GOLD = '#E33E12', '#F7871D', '#FFB92E'
ROT, ROSA = '#E42441', '#F2607A'
HOLZ, HOLZ2 = '#A8682F', '#85501F'
METALL, METALL2, DUNKEL, SCHWARZ = '#C9CED2', '#9AA1A8', '#3A3F47', '#24272D'


# --- Vulkan ---------------------------------------------------------------

def vulkan(p):
    """Kegel, 1160 breit und 480 hoch, untere Hänge bewaldet wie in der Eifel."""
    links = [(-600, 20), (-470, -40), (-340, -120), (-235, -225), (-160, -345), (-108, -462)]
    rand = [(-108, -462), (-84, -474), (-58, -462), (-30, -470), (0, -460), (34, -472), (62, -463), (88, -476), (112, -464)]
    rechts = [(112, -464), (170, -340), (250, -222), (362, -118), (490, -42), (620, 20)]
    form = rund(links) + rund(rand).replace('M', 'L', 1) + rund(rechts).replace('M', 'L', 1) + 'Z'
    o = pfad(form, p['fels'], 0)
    schatten = rund([(60, -480), (78, -360), (150, -240), (210, -130), (330, -40), (400, 40), (660, 40), (640, -480)], True)
    glut = rund([(-130, -480), (-128, -430), (-104, -388), (-84, -424), (-62, -372), (-36, -420), (-8, -384),
                 (22, -426), (48, -366), (76, -418), (104, -392), (132, -430), (130, -480)]) + 'Z'
    laeufe = [
        ([(-30, -462), (-46, -390), (-18, -320), (-62, -250), (-34, -180), (-96, -110), (-70, -40), (-120, 30)],
         [44, 34, 40, 30, 40, 34, 48, 60]),
        ([(56, -462), (72, -400), (112, -330), (118, -270), (178, -200), (196, -150), (262, -96)], [34, 26, 28, 20, 22, 14, 3]),
        ([(-80, -462), (-112, -390), (-134, -330), (-190, -262), (-204, -214), (-262, -158)], [26, 20, 20, 15, 13, 3]),
        ([(14, -462), (20, -400), (44, -340), (34, -280), (60, -226)], [22, 17, 16, 12, 3]),
    ]
    zweige = [([(-34, -180), (10, -140), (22, -92), (56, -50)], [22, 18, 14, 3]),
              ([(118, -270), (100, -220), (112, -170)], [15, 11, 3])]
    lava = ''.join(pfad(strom(a, b), LAVA, 0.8) for a, b in zweige + laeufe[::-1])
    lava += ''.join(pfad(strom(a[:-1], [w * 0.36 for w in b[:-1]]), GLUT, 0) for a, b in laeufe)
    falten = [
        [(-150, -330), (-196, -290), (-222, -240)], [(-300, -140), (-350, -96), (-420, -62)], [(-160, -180), (-190, -120), (-250, -80)],
        [(196, -300), (232, -230), (290, -176)], [(330, -130), (392, -80), (450, -58)], [(70, -190), (96, -130), (140, -90)],
        [(-20, -80), (0, -40), (6, -10)], [(-110, -290), (-124, -240), (-150, -210)], [(220, -90), (270, -50), (300, -30)],
    ]
    o += maske(form, pfad(schatten, p['fels2'], 0) + ''.join(pfad(rund(f), 'none', 0.7) for f in falten)
               + lava + pfad(glut, LAVA, 0.8))
    return o + pfad(form, 'none', 1)


def ausbruch(p):
    """Glutsäule mit Rauchpilz, Nullpunkt = Krater."""
    z = wuerfel(4)
    lagen = [(0, -232, 330, 96, 17, ROT), (0, -192, 236, 86, 14, '#F0542A'), (0, -150, 150, 78, 12, GLUT)]
    o = ''.join(pfad(wolke_d(ballen(x, y, a, b, k, z)), f) for x, y, a, b, k, f in lagen)
    saeule = rund([(-100, 12), (-84, -40), (-96, -92), (-70, -128)])
    saeule += wolke_d([(-70, -128), (-34, -158), (6, -168), (44, -156), (74, -126)])[len('M-70 -128'):-1].rsplit('A', 1)[0]
    saeule += rund([(74, -126), (98, -90), (86, -40), (104, 12)]).replace('M', 'L', 1) + 'Z'
    o += pfad(saeule, GOLD)
    for a in ([(-52, 0), (-46, -46), (-54, -92)], [(-14, 0), (-12, -60), (-18, -118)], [(24, 0), (22, -50), (32, -108)], [(62, 0), (56, -40), (62, -78)]):
        o += pfad(rund(a), 'none', 0.7, linie=LAVA)
    return o


HERZEN = [(-250, -90, 62, -18, ROT), (-330, -190, 38, 14, GLUT), (-180, -20, 34, 12, ROSA), (-440, -110, 48, -24, ROSA),
          (-390, -20, 26, 10, ROT), (230, -80, 56, 16, GLUT), (320, -170, 40, -12, ROT), (180, -10, 30, -14, GOLD),
          (420, -90, 50, 22, ROT), (370, 0, 26, -8, ROSA), (-540, -210, 30, 10, GLUT), (520, -200, 34, 18, ROSA), (0, -250, 74, 0, GOLD),
          (-110, -290, 44, -14, ROSA), (128, -300, 40, 14, GLUT)]


def herzen(p=None, auswahl=HERZEN):
    return ''.join(pfad(herz_d(x, y, g, w), f) for x, y, g, w, f in auswahl)


# --- Pflanzen und Gelände -------------------------------------------------

def fichte(p, h=120):
    b = h * 0.27
    pts, stufen = [(0, -h)], 4
    re = []
    for i in range(1, stufen + 1):
        y = -h + h * 0.86 * i / stufen
        w = b * (0.35 + 0.65 * i / stufen)
        re += [(w, y), (w * 0.5, y - h * 0.035)] if i < stufen else [(w, y)]
    pts += re + [(-x, y) for x, y in re[::-1]]
    d = 'M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in pts) + 'Z'
    o = rechteck(-h * 0.035, -h * 0.16, h * 0.07, h * 0.16, p['stamm'])
    o += pfad(d, p['wald'], 0) + maske(d, rechteck(h * 0.05, -h, h, h, p['wald2'], 0))
    return o + pfad(d)


def laubbaum(p, h=130, seed=1):
    z = wuerfel(seed)
    o = pfad(rund([(-h * 0.06, 0), (-h * 0.035, -h * 0.2), (-h * 0.05, -h * 0.42)]) + f'L{h * 0.05:.1f} {-h * 0.42:.1f}'
             + rund([(h * 0.05, -h * 0.42), (h * 0.035, -h * 0.2), (h * 0.06, 0)]).replace('M', 'L', 1) + 'Z', p['stamm'])
    d = wolke_d(ballen(0, -h * 0.64, h * 0.3, h * 0.3, 9, z))
    o += pfad(d, p['laub'], 0) + maske(d, kreis(h * 0.26, -h * 0.5, h * 0.3, p['laub2'], 0, ry=h * 0.36))
    return o + pfad(d)


def ginster(p, seed=3):
    """Eifelgold: blühender Ginsterbusch, etwa 190 breit."""
    z = wuerfel(seed)
    o = pfad(wolke_d(ballen(0, -46, 82, 40, 12, z)), p['laub2'])
    for i in range(13):
        w = math.radians(-168 + i * 13)
        r = z.uniform(92, 122)
        e = (math.cos(w) * r * 0.95, math.sin(w) * r)
        m = (e[0] * 0.42, e[1] * 0.62 - 6)
        o += pfad(rund([(i * 1.6 - 10, 0), m, e]), 'none', 2.6) + pfad(rund([(i * 1.6 - 10, 0), m, e]), 'none', 1.3, linie=p['laub'])
        for t in (0.5, 0.64, 0.78, 0.9, 1.0):
            x = m[0] + (e[0] - m[0]) * (t - 0.4) / 0.6
            y = m[1] + (e[1] - m[1]) * (t - 0.4) / 0.6
            o += kreis(x + z.uniform(-6, 6), y + z.uniform(-6, 6), z.uniform(5, 7.5), p['ginster'], 0.6)
    return o


def basaltsaeulen(p, hoehen=(150, 215, 270, 330, 300, 240, 180, 120), glut=True):
    """Sechseckige Säulen, gestaffelt wie Orgelpfeifen; aus den Fugen glüht es."""
    b, o = 46, ''
    x0 = -b * len(hoehen) / 2
    for i, h in enumerate(hoehen):
        x = x0 + i * b
        o += rechteck(x, -h, b * 0.36, h, p['basalt2'], 0) + rechteck(x + b * 0.36, -h, b * 0.64, h, p['basalt'], 0)
        o += poly([(x, 0), (x, -h), (x + b, -h), (x + b, 0)], 'none', 1)
        o += poly([(x + b * 0.36, 0), (x + b * 0.36, -h + 8)], 'none', 0.6, zu=False)
        kopf = [(x, -h), (x + b * 0.3, -h - 9), (x + b * 0.78, -h - 9), (x + b, -h), (x + b * 0.7, -h + 9), (x + b * 0.24, -h + 9)]
        o += poly(kopf, GOLD if glut and i % 3 == 0 else (GLUT if glut and i % 3 == 1 else p['basaltkopf']))
        for j in range(1, int(h // 74) + 1):
            y = -h + j * 74 + (i * 29) % 40 - 12
            if y < -14:
                o += poly([(x, y), (x + b * 0.36, y + 7), (x + b, y)], 'none', 0.6, zu=False)
        if glut and i in (2, 5):
            o += pfad(strom([(x + b, -h * 0.72), (x + b - 3, -h * 0.5), (x + b + 3, -h * 0.28), (x + b, -h * 0.1)], [3, 9, 8, 2]), GLUT, 0.6)
    return o


def felsbrocken(p):
    d = 'M-62 0L-70 -26L-44 -58L-4 -66L42 -50L66 -20L60 0Z'
    return (pfad(d, p['basalt'], 0) + poly([(60, 0), (66, -20), (42, -50), (18, -30), (26, 0)], p['basalt2'], 0)
            + pfad(d) + poly([(-44, -58), (-14, -36), (18, -30), (42, -50)], 'none', 0.7, zu=False)
            + poly([(18, -30), (26, 0)], 'none', 0.7, zu=False) + poly([(-14, -36), (-26, -10)], 'none', 0.7, zu=False))


# --- Bauten ---------------------------------------------------------------

def fenster(x, y, b, h, p, bogen=False):
    if bogen:
        d = f'M{x} {y + h}V{y + b / 2}A{b / 2} {b / 2} 0 0 1 {x + b} {y + b / 2}V{y + h}Z'
        return pfad(d, p['fenster'], 0.8)
    return (rechteck(x, y, b, h, p['fenster'], 0.8) + poly([(x + b / 2, y), (x + b / 2, y + h)], 'none', 0.6, zu=False)
            + poly([(x, y + h * 0.42), (x + b, y + h * 0.42)], 'none', 0.6, zu=False))


def haus(p, b=120, tuer=True):
    """Eifelhaus: heller Putz, Schieferdach, Giebel nach vorn."""
    h = 62
    o = poly([(-b / 2, 0), (-b / 2, -h), (0, -h - 52), (0, 0)], p['putz2'])
    o += rechteck(0, -h, b * 0.62, h, p['putz'])
    o += poly([(-b / 2, -h), (-b / 4, -h - 52), (0, -h), (0, 0), (-b / 2, 0)], p['putz'])
    o += poly([(-b / 4, -h - 60), (b * 0.44, -h - 60), (b * 0.68, -h + 4), (4, -h + 4)], p['schiefer'])
    o += poly([(-b / 4, -h - 60), (-b / 2 - 8, -h + 4), (-b / 2 + 2, -h + 6), (-b / 4, -h - 44), (-4, -h + 6), (4, -h + 4)], p['schiefer2'])
    o += rechteck(b * 0.2, -h - 78, 13, 26, p['basalt'])
    o += fenster(-b / 4 - 9, -h - 18, 18, 20, p) + fenster(b * 0.36, -44, 20, 24, p)
    o += rechteck(-b / 4 - 9, -34, 18, 34, p['tuer']) if tuer else fenster(-b / 4 - 9, -44, 18, 24, p)
    return o + fenster(b * 0.1, -44, 20, 24, p)


def kirche(p):
    """Dorfkirche mit spitzem Schieferhelm."""
    o = rechteck(24, -70, 130, 70, p['putz']) + poly([(20, -70), (40, -122), (146, -122), (162, -70)], p['schiefer'])
    for i in range(3):
        o += fenster(48 + i * 34, -54, 16, 36, p, True)
    o += rechteck(-30, -148, 60, 148, p['putz']) + rechteck(10, -148, 20, 148, p['putz2'], 0) + rechteck(-30, -148, 60, 148)
    o += poly([(-38, -146), (-22, -172), (0, -268), (22, -172), (38, -146)], p['schiefer'])
    o += poly([(0, -268), (8, -172), (12, -146)], 'none', 0.7, zu=False)
    o += poly([(0, -268), (0, -296)], 'none', 1, zu=False) + poly([(-8, -286), (8, -286)], 'none', 1, zu=False)
    o += kreis(0, -118, 14, '#FBF6E9', 0.8) + poly([(0, -127), (0, -118), (7, -114)], 'none', 0.8, zu=False)
    return o + fenster(-8, -92, 16, 28, p, True) + pfad('M-13 0V-34A13 13 0 0 1 13 -34V0Z', p['tuer'])


def kapelle(p):
    """Weiße Kapelle am Maar mit kleinem Dachreiter."""
    o = rechteck(-20, -58, 130, 58, p['putz']) + poly([(-46, -58), (-22, -120), (92, -120), (118, -58)], p['schiefer'])
    o += poly([(-78, 0), (-78, -58), (-46, -116), (-14, -58), (-14, 0)], p['putz'])
    o += poly([(-46, -128), (-88, -56), (-78, -52), (-46, -108), (-14, -52), (-4, -56)], p['schiefer2'])
    o += rechteck(-58, -150, 24, 26, p['putz']) + poly([(-64, -150), (-46, -204), (-28, -150)], p['schiefer'])
    o += poly([(-46, -204), (-46, -224)], 'none', 1, zu=False) + poly([(-52, -217), (-40, -217)], 'none', 1, zu=False)
    o += pfad('M-50 -128V-138A4 4 0 0 1 -42 -138V-128Z', p['schiefer2'], 0.6)
    o += pfad('M-57 0V-26A11 11 0 0 1 -35 -26V0Z', p['tuer']) + kreis(-46, -66, 8, p['fenster'], 0.8)
    return o + ''.join(fenster(8 + i * 34, -46, 14, 30, p, True) for i in range(3))


def aussichtsturm(p):
    """Aussichtsturm auf der Steineberger Ley: drei Baumstämme, Stahltreppe, Plattform (freie Darstellung)."""
    o = poly([(-7, 0), (-6, -236), (8, -236), (7, 0)], HOLZ2)
    t = 9
    for i in range(t):
        y = -8 - i * 25
        a, b = (-17, 17) if i % 2 == 0 else (17, -17)
        o += poly([(a, y), (b, y - 21)], 'none', 2.6, zu=False) + poly([(a, y), (b, y - 21)], 'none', 1.2, zu=False, linie=METALL)
        o += rechteck(b - 7, y - 25, 14, 4, METALL, 0.6)
    for s in (-1, 1):
        o += poly([(s * 44, 0), (s * 30, -240), (s * 40, -240), (s * 56, 0)], HOLZ)
    for y, w in ((-70, 45), (-150, 40)):
        o += rechteck(-w - 5, y, 2 * w + 10, 6, METALL, 0.7)
    o += poly([(-62, -240), (62, -240), (54, -228), (-54, -228)], DUNKEL)
    for i in range(9):
        o += poly([(-60 + i * 15, -240), (-60 + i * 15, -266)], 'none', 0.7, zu=False)
    o += rechteck(-64, -270, 128, 5, METALL, 0.7)
    o += poly([(-5, -240), (-5, -300), (5, -300), (5, -240)], HOLZ) + poly([(-54, -296), (0, -326), (54, -296)], p['schiefer'])
    # Überspitzt: Die Plattform ist zugleich Leuchtfeuer
    return o + pfad(herz_d(0, -346, 34), ROT)


# --- Bühne ----------------------------------------------------------------

def scheinwerfer(farbe=GOLD, w=0):
    o = f'<g transform="rotate({w})">'
    o += poly([(-13, 8), (13, 8), (19, 42), (-19, 42)], SCHWARZ) + kreis(0, 42, 19, farbe, 0.9, ry=6)
    return rechteck(-4, -8, 8, 14, METALL, 0.7) + o + rechteck(-15, 2, 30, 14, DUNKEL, 0.9, 4) + '</g>'


def traverse(x1, x2, y, h=30, feld=32):
    o = rechteck(x1, y, x2 - x1, h, 'none', 0)
    m = round((x2 - x1) / feld)
    f = (x2 - x1) / m
    zz = [(x1 + i * f, y + (h - 4 if i % 2 else 4)) for i in range(m + 1)]
    o += poly(zz, 'none', 2.6, zu=False) + poly(zz, 'none', 1.1, zu=False, linie=METALL2)
    return o + rechteck(x1, y - 3, x2 - x1, 8, METALL, 0.8, 3) + rechteck(x1, y + h - 5, x2 - x1, 8, METALL, 0.8, 3)


def linearray(anz=7):
    """Geflogene Lautsprecherzeile, leicht gekrümmt; Nullpunkt = Aufhängung oben."""
    o = poly([(-14, -36), (-14, 0)], 'none', 1.2, zu=False) + poly([(14, -36), (14, 0)], 'none', 1.2, zu=False)
    o += rechteck(-40, -4, 80, 10, METALL)
    y = 6
    for i in range(anz):
        b = 46
        o += poly([(-b, y), (b, y), (b, y + 30), (-b, y + 30)], DUNKEL)
        o += rechteck(-b + 8, y + 6, 2 * b - 16, 18, SCHWARZ, 0.6, 3)
        o += kreis(-22, y + 15, 6.5, METALL2, 0.6) + kreis(22, y + 15, 6.5, METALL2, 0.6)
        y += 30
    return o


def bassbox():
    o = rechteck(-52, -84, 104, 84, DUNKEL, 1, 4) + kreis(0, -42, 33, SCHWARZ) + kreis(0, -42, 24, '#4B515B', 0.7)
    return o + kreis(0, -42, 9, METALL, 0.7) + ''.join(kreis(x, y, 2.6, METALL2, 0) for x in (-43, 43) for y in (-75, -9))


def monitorbox():
    o = poly([(-46, 0), (-38, -30), (38, -30), (46, 0)], DUNKEL)
    return o + poly([(-37, -5), (-31, -25), (31, -25), (37, -5)], SCHWARZ, 0.7) + kreis(-12, -15, 8, METALL2, 0.6, ry=7) + kreis(16, -15, 5, METALL2, 0.6)


def hublift():
    """Hublift neben der Bühne: barrierefreier Zugang ohne steile Rampe. 120 breit."""
    o = rechteck(-60, -10, 120, 10, DUNKEL)
    for a, b in (((-46, -10), (46, -44)), ((46, -10), (-46, -44))):
        o += poly([a, b], 'none', 3, zu=False) + poly([a, b], 'none', 1.4, zu=False, linie=METALL)
    o += kreis(0, -27, 5, METALL, 0.7) + rechteck(-60, -56, 120, 12, GOLD)
    for x in (-54, 54):
        o += poly([(x, -56), (x, -128)], 'none', 3, zu=False) + poly([(x, -56), (x, -128)], 'none', 1.4, zu=False, linie=METALL)
    for y in (-128, -94):
        o += poly([(-54, y), (54, y)], 'none', 3, zu=False) + poly([(-54, y), (54, y)], 'none', 1.4, zu=False, linie=METALL)
    # Schild mit Rollstuhlzeichen
    o += rechteck(-23, -122, 46, 50, '#2C5FA8', 0.8, 5)
    w = '#FBF6E9'
    o += kreis(-3, -114, 4, w, 0) + pfad('M-3 -107V-94H8L13 -81', 'none', 1.5, linie=w) + pfad('M-3 -101H6', 'none', 1.2, linie=w)
    return o + pfad('M-7 -98A11 11 0 1 0 8 -86', 'none', 1.2, linie=w)


def absperrung(b=150):
    o = rechteck(-b / 2, -74, b, 70, 'none', 2.6, 8)
    o += f'<rect x="{-b / 2}" y="-74" width="{b}" height="70" rx="8" fill="none" stroke="{METALL}" stroke-width="{lw(1.2)}"/>'
    for i in range(1, 9):
        x = -b / 2 + i * b / 9
        o += poly([(x, -72), (x, -6)], 'none', 1.7, zu=False) + poly([(x, -72), (x, -6)], 'none', 0.7, zu=False, linie=METALL)
    return o + rechteck(-b / 2 + 12, -4, 34, 7, METALL2, 0.8, 3) + rechteck(b / 2 - 46, -4, 34, 7, METALL2, 0.8, 3)


def zelt(p, farbe='#E9B628', dunkel='#B98C15'):
    o = poly([(-64, 0), (-14, -66), (56, -48), (84, 0)], dunkel) + poly([(-64, 0), (-14, -66), (34, 0)], farbe)
    return o + poly([(-28, 0), (-14, -44), (4, 0)], p['fenster'] if p['stern'] else SCHWARZ)


OBJEKTE = dict(
    vulkan=(vulkan, (-620, -500, 1260, 540)), ausbruch=(ausbruch, (-420, -460, 840, 490)),
    fichte=(fichte, (-50, -130, 100, 140)), laubbaum=(laubbaum, (-70, -150, 140, 160)), ginster=(ginster, (-145, -145, 290, 160)),
    basaltsaeulen=(basaltsaeulen, (-200, -350, 400, 360)), felsbrocken=(felsbrocken, (-80, -80, 160, 90)),
    haus=(haus, (-80, -150, 180, 160)), kirche=(kirche, (-60, -310, 240, 320)), kapelle=(kapelle, (-105, -240, 240, 250)),
    aussichtsturm=(aussichtsturm, (-85, -380, 170, 390)), zelt=(zelt, (-80, -80, 180, 90)),
    scheinwerfer=(lambda p: scheinwerfer(), (-35, -20, 70, 80)), linearray=(lambda p: linearray(), (-60, -45, 120, 270)),
    bassbox=(lambda p: bassbox(), (-65, -95, 130, 105)), monitorbox=(lambda p: monitorbox(), (-60, -42, 120, 52)),
    hublift=(lambda p: hublift(), (-75, -140, 150, 150)),
    absperrung=(lambda p: absperrung(), (-90, -90, 180, 105)),
)
