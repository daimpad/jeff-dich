"""Essen und Trinken, fein gezeichnet (siehe fein.py). Nullpunkt = Standfläche, Einheiten je Motiv, Maßstab in MASS."""

import math
import re
from pathlib import Path

import metal as m
from bewegung import nur_bewegt, rege
from fein import band, eckig, ellipse, fl, glatt, kontur, maske, punkte, schnitte, sichtbar, spalt, stoff, weich, zitter, zufall, zug
from freihand import schrift
from zeichnen import LINIE, n, pt, rund

# Material: Grundton, Schatten, tiefer Schatten, Licht
KRUSTE, KRUSTE2, KRUSTE3, KRUSTE_L = '#A9682F', '#7F4820', '#5A3117', '#DDA75E'
LAUGE, LAUGE2, LAUGE3, LAUGE_L = '#8F4A1C', '#673012', '#47200D', '#D08A45'
KRUME, KRUME2, MEHL = '#E6CB95', '#BD9155', '#E9DCBC'
BRAT, BRAT2, BRAT3, BRAT_L = '#9C4A2A', '#71301B', '#451C12', '#D98C5C'
SCHALE, SCHALE2, SCHALE3, SCHALE_L = '#D9A92C', '#AC7A1C', '#7A5414', '#F2D571'
FARBEN = set(re.findall(r"#[0-9A-F]{6}", Path(__file__).read_text()))  # fertig abgestimmt, siehe stimmung.py
LEUCHTET = {'#C98E3E', '#E0AE5C', '#F1CE85', '#F6B84A', '#F0E2B4', '#D4B56A', '#A5772F'}  # Licht im Popcornwagen und Glut, nachts gleich hell


# --- Gebackenes und Gegrilltes ---------------------------------------------

def landbrot():
    """Eifeler Landbrot: bemehlt, drei Schnitte, die beim Backen aufgegangen sind. 570 breit."""
    d = weich([(-262, -10), (-287, -62), (-276, -130), (-232, -196), (-152, -246), (-54, -272), (48, -274), (146, -250), (226, -202), (276, -134), (290, -66), (266, -12), (196, 4), (70, 11), (-70, 9), (-196, 3)])
    z = zufall(4)
    i = fl(weich([(-300, -34), (-200, -22), (-60, -14), (90, -12), (220, -26), (310, -50), (310, 40), (-300, 40)], 5), KRUSTE2)
    # Mehl liegt oben und bleibt zwischen den Schnitten stehen
    i += fl(weich([(-226, -150), (-196, -208), (-120, -248), (-20, -266), (30, -262), (-6, -226), (-60, -188), (-104, -120), (-150, -84), (-196, -96)], 7, 2), '#C08A4C')
    i += fl(weich([(66, -262), (150, -240), (214, -196), (236, -150), (196, -148), (150, -178), (92, -196), (44, -222)], 6, 3), '#C08A4C')
    i += punkte('', (-230, -262, 440, 170), 90, (1.6, 4.2), MEHL, 5) + punkte('', (-260, -170, 500, 160), 46, (1.4, 3.2), KRUSTE3, 6)
    for a, b, o, u in (((-182, -76), (-74, -224), 24, 26), ((-46, -62), (76, -232), 27, 30), ((104, -58), (208, -190), 23, 26)):
        lippe = weich(spalt((a[0] - 7, a[1] + 8), (b[0] + 7, b[1] - 8), o + 15, u + 13, 9, 3, 7))
        auf = weich(spalt(a, b, o, u, 9, 3.4, 8))
        i += fl(lippe, KRUSTE_L) + zug(lippe, 0.42, KRUSTE3)
        krume = fl(auf, KRUME) + f'<path transform="translate(13 11)" fill="none" stroke="{KRUME2}" stroke-width="15" d="{auf}"/>'
        dx, dy = b[0] - a[0], b[1] - a[1]
        poren = []
        for _ in range(16):
            t, q = z.uniform(0.12, 0.88), z.uniform(-0.8, 0.8)
            h = q * 19 * math.sin(math.pi * t)
            x, y = a[0] + dx * t - dy / 200 * h, a[1] + dy * t + dx / 200 * h
            poren.append(((x, y), (x + dx * 0.075, y + dy * 0.075 + 3), z.uniform(1.4, 3)))
        i += maske(auf, krume + schnitte(poren, KRUME2)) + zug(auf, 0.5)
    # feine Risse in der Kruste
    risse = []
    for x, y, w in ((-226, -110, 1.2), (-212, -66, 0.3), (-26, -36, 0.1), (62, -118, 1.9), (90, -34, 0.2), (232, -104, 1.7), (246, -58, 2.6), (-70, -128, 2.0)):
        risse += [((x, y), (x + math.cos(w) * 26, y + math.sin(w) * 20), 1.7, 0.12), ((x + math.cos(w) * 12, y + math.sin(w) * 9), (x + math.cos(w + 1) * 22, y + math.sin(w + 1) * 20), 1.3, -0.1)]
    return stoff(d, KRUSTE, KRUSTE2, KRUSTE_L, 20, tief=KRUSTE3, innen=i + schnitte(risse, KRUSTE3))


def kastenbrot():
    """Kastenbrot mit längs aufgerissener Kruste. 470 breit."""
    leib = weich([(-206, -4), (-216, -60), (-214, -130), (-190, -158), (0, -166), (192, -158), (216, -130), (218, -60), (208, -4), (120, 5), (0, 8), (-120, 5)], 3)
    rillen = [((x, -128 + x % 7), (x + 3, -20 - x % 11), 2.2, 0.02) for x in range(-180, 200, 27)]
    o = stoff(leib, KRUSTE, KRUSTE2, None, 16, tief=KRUSTE3, innen=schnitte(rillen, KRUSTE2) + punkte('', (-200, -120, 400, 110), 40, (1.5, 3.4), KRUSTE3, 3))
    kopf = weich([(-226, -128), (-238, -168), (-214, -210), (-142, -240), (-40, -254), (70, -252), (166, -234), (226, -204), (240, -162), (226, -128), (150, -138), (40, -130), (-70, -138), (-160, -130)], 3, 2)
    auf = weich(spalt((-186, -184), (188, -188), 27, 24, 11, 4, 3))
    lippe = weich(spalt((-198, -182), (200, -186), 42, 37, 11, 4, 4))
    z = zufall(9)
    poren = [((x, -188 + z.uniform(-15, 13)), (x + z.uniform(14, 26), -188 + z.uniform(-15, 13)), z.uniform(1.4, 2.8)) for x in range(-150, 150, 15)]
    i = fl(weich([(-200, -196), (-130, -230), (0, -246), (130, -232), (196, -204), (60, -222), (-80, -220)], 5, 6), '#C08A4C') + punkte('', (-200, -246, 400, 100), 60, (1.5, 3.8), MEHL, 7)
    i += fl(lippe, KRUSTE_L) + zug(lippe, 0.42, KRUSTE3) + maske(auf, fl(auf, KRUME) + f'<path transform="translate(8 12)" fill="none" stroke="{KRUME2}" stroke-width="14" d="{auf}"/>' + schnitte(poren, KRUME2)) + zug(auf, 0.5)
    return o + stoff(kopf, KRUSTE, KRUSTE2, KRUSTE_L, 15, tief=KRUSTE3, innen=i)


def _strang(pts, breiten, m=7, **kw):
    q = glatt(pts, m)
    b = [breiten[min(len(breiten) - 1, int(i / m))] + (breiten[min(len(breiten) - 1, int(i / m) + 1)] - breiten[min(len(breiten) - 1, int(i / m))]) * (i % m) / m for i in range(len(q))]
    return q, band(q, b, **kw)


def laugenbrezel():
    """Brezel mit dünnen Armen, dickem, aufgeplatztem Bauch und grobem Salz. 440 breit."""
    # großer Bogen: von der Schlinge links außen herum über den Bauch bis zur Schlinge rechts
    mitte, d = _strang([(2, -150), (-42, -196), (-104, -226), (-168, -204), (-198, -140), (-182, -74), (-116, -32), (0, -20), (116, -32), (184, -76), (198, -142), (166, -206), (102, -226), (42, -196), (-2, -150)],
                       [25, 30, 35, 40, 44, 52, 68, 80, 68, 52, 44, 40, 35, 30, 25])
    d = eckig(d)
    bauch = weich(spalt((-108, -26), (110, -28), 15, 13, 9, 3, 2))
    lippe = weich(spalt((-124, -28), (126, -30), 25, 22, 9, 3, 3))
    glanz = [((-150, -206), (-190, -152), 5, 0.16), ((-196, -124), (-186, -88), 3.4, 0.08), ((82, -226), (124, -222), 4.4, 0.1), ((144, -210), (166, -184), 3.4, 0.1), ((-118, -222), (-78, -216), 3.6, 0.1), ((-150, -62), (-118, -46), 3.4, -0.08)]
    i = schnitte(glanz, LAUGE_L) + fl(lippe, LAUGE_L) + zug(lippe, 0.4, LAUGE3) + maske(bauch, fl(bauch, KRUME) + f'<path transform="translate(6 9)" fill="none" stroke="{KRUME2}" stroke-width="10" d="{bauch}"/>') + zug(bauch, 0.42)
    o = stoff(d, LAUGE, LAUGE2, None, 13, tief=LAUGE3, innen=i, dicht=0.8)
    # Die beiden Arme sind einmal umeinander gedreht, ihre Enden kleben auf dem Bauch
    def arm(s, ab=0):
        weg = [(s * 50, -202), (s * 12, -176), (-s * 16, -150), (s * 1, -124), (s * 26, -100), (s * 74, -64), (s * 108, -46), (s * 122, -42)]
        breit = [30, 26, 25, 25, 26, 31, 30, 13]
        q, a = _strang(weg[ab:], breit[ab:])
        g = [((s * 34, -100), (s * 62, -78), 2.6, 0.05), ((s * 72, -72), (s * 98, -56), 3, 0.05)]
        # Der Anfang schließt ohne Querstrich an die Schlinge an
        naht = band(q[:7], [breit[ab] - 7] * 7) if ab else band([(s * 66, -211), (s * 50, -202), (s * 30, -190)], [22, 22, 20])
        return stoff(rund(a, True), LAUGE, LAUGE2, None, 8, 0, tief=LAUGE3, innen=schnitte(g, LAUGE_L), dicht=0.6) + fl(eckig(naht), LAUGE) + zug(rund(a), 0.86)
    o += arm(-1) + arm(1) + arm(-1, 2)
    z = zufall(12)
    for x, y in ((-176, -176), (-150, -212), (-196, -128), (-168, -96), (-120, -226), (92, -228), (130, -214), (172, -186), (194, -152), (188, -104), (150, -66), (-140, -56), (-74, -198), (70, -204), (-52, -88), (40, -96), (88, -60), (190, -126), (-184, -150), (108, -210)):
        q, w = z.uniform(4.6, 7.4), z.random() * 1.5
        k = [(x + math.cos(w + j * math.pi / 2) * q * z.uniform(0.8, 1.15), y + math.sin(w + j * math.pi / 2) * q * z.uniform(0.75, 1.05)) for j in range(4)]
        o += fl(eckig([(a + 2, b + 3) for a, b in k]), LAUGE3) + fl(eckig(k), '#F0E8D2') + fl(eckig([k[0], k[1], ((k[0][0] + k[2][0]) / 2, (k[0][1] + k[2][1]) / 2)]), '#C9BC9C')
    return o


def bratwurst():
    """Bratwurst vom Rost: gebogen, mit Zipfeln, Rostspuren und geplatzter Haut. 500 breit."""
    mitte, d = _strang([(-226, 8), (-196, -8), (-120, -34), (-20, -44), (80, -34), (170, -4), (214, 26), (232, 44)], [26, 78, 98, 102, 101, 96, 70, 24], m=6)
    enden = ''
    for (x, y), w in (((-232, 10), 2.75), ((238, 48), 0.72)):
        c, s = math.cos(w), math.sin(w)
        q = [(x + c * a - s * b, y + s * a + c * b) for a, b in ((-8, -8), (10, -5), (27, -13), (34, -2), (26, 11), (9, 6), (-8, 9))]
        enden += stoff(weich(q, 1), BRAT, BRAT2, None, 5, 0.8)
    rost = ''
    for x in range(-172, 200, 62):
        y = min(mitte, key=lambda p: abs(p[0] - x))[1]
        rost += rund(spalt((x - 24, y + 45), (x + 26, y - 48), 8, 8, 6, 2.2, x), True)
    glanz = [((-168, -46), (-104, -72), 5.5, -0.06), ((-88, -76), (-34, -84), 4, -0.03), ((6, -84), (64, -78), 5, 0.04), ((104, -68), (150, -46), 3.6, 0.06)]
    platz = weich(spalt((-66, -16), (38, -22), 13, 11, 8, 2.6, 4))
    i = fl(rost, BRAT3) + schnitte(glanz, BRAT_L) + fl(platz, '#D9A273') + schnitte([((x, -20 + x % 5), (x + 13, -16 - x % 7), 2) for x in range(-52, 26, 12)], BRAT2) + zug(platz, 0.45, BRAT3)
    i += punkte('', (-200, -90, 400, 120), 34, (1.6, 3.6), BRAT3, 3) + punkte('', (-190, -80, 380, 60), 18, (1.6, 3), BRAT_L, 8)
    return enden + stoff(rund(d, True), BRAT, BRAT2, None, 20, tief=BRAT3, innen=i, dicht=0.9)


def banane():
    """Reife Banane, liegt mit der Wölbung nach unten. 480 breit."""
    d = weich([(-206, -128), (-190, -92), (-146, -44), (-78, -10), (4, 4), (90, -4), (162, -40), (212, -98), (226, -122), (204, -146), (188, -134), (146, -98), (82, -74), (6, -68), (-72, -80), (-138, -108), (-178, -148)], 1.2)
    i = fl(rund([(-210, -120), (-150, -62), (-76, -30), (6, -18), (92, -26), (160, -62), (216, -122)]) + 'L230 40L-230 40Z', SCHALE2)
    i += zug(rund([(-192, -128), (-140, -80), (-70, -50), (6, -40), (84, -48), (150, -80), (206, -134)]), 0.4, SCHALE3)
    i += fl(weich([(-168, -124), (-120, -92), (-60, -72), (10, -62), (70, -68), (120, -86), (76, -60), (8, -50), (-64, -60), (-130, -88)], 1.5, 2), SCHALE_L)
    z = zufall(3)
    flecken = []
    for _ in range(26):
        x = z.uniform(-160, 170)
        y = -0.0028 * x * x * -1 - 22 - abs(x) * 0.34 - z.uniform(-12, 34)
        flecken.append(((x, y), (x + z.uniform(7, 22), y + z.uniform(-4, 4)), z.uniform(1.6, 3.8), 0.1))
    i += schnitte(flecken, '#6E4715') + punkte('', (-150, -70, 300, 62), 40, (1.4, 2.8), '#6E4715', 6)
    stiel = stoff(weich([(186, -134), (206, -154), (226, -190), (238, -206), (262, -194), (256, -176), (242, -150), (228, -118), (212, -112)], 1), '#9A8A34', '#6B5D22', '#D2C26A', 9, 0.9, innen=schnitte([((206, -136), (238, -186), 1.8), ((218, -132), (246, -180), 1.6)], '#5B4C1B'))
    stiel += fl(weich([(236, -206), (250, -214), (266, -202), (262, -190), (246, -194)], 1), '#3A2C16') + zug(weich([(236, -206), (250, -214), (266, -202), (262, -190), (246, -194)], 1), 0.6)
    zipfel = stoff(weich([(-206, -124), (-222, -138), (-226, -156), (-210, -166), (-192, -160), (-178, -146)], 1), '#4A371C', '#2C2010', None, 5, 0.8)
    return zipfel + stoff(d, SCHALE, SCHALE2, None, 10, tief=SCHALE3, innen=i, dicht=0.7) + stiel


# --- Getränke --------------------------------------------------------------

BIER, BIER2, BIER3, BIER_L = '#E0992B', '#B36C1C', '#7E4713', '#F6CB62'
GLAS, GLAS2, GLAS_L = '#B9C3B4', '#7F8E86', '#EEF0E2'
SCHAUM, SCHAUM2, SCHAUM3 = '#EDE3C8', '#CDBE98', '#A4946F'
EMAILLE, EMAILLE2, EMAILLE3 = '#E2D8BC', '#B7AA88', '#8C7F62'
PETROL, PETROL2, PETROL3, PETROL_L = '#2B6468', '#1B4548', '#123033', '#7FB5AE'
RAND_, RAND_L = '#23282B', '#6C7678'
KAFFEE, KAFFEE_L = '#3E2212', '#8A5630'


def masskrug():
    """Glaskrug mit Augen im Glas, dickem Boden und überlaufendem Schaum. 330 breit, 350 hoch."""
    # Henkel aus dickem Glas
    griff = [(82, -226), (128, -240), (172, -222), (186, -168), (180, -104), (152, -62), (112, -46), (80, -50)]
    _, h = _strang(griff, [34, 31, 29, 28, 28, 28, 30, 34])
    _, licht = _strang([(108, -243), (150, -240), (186, -210), (193, -160)], [3, 7, 7, 3])
    o = stoff(rund(h, True), GLAS, GLAS2, None, 9, tief='#56645E', innen=fl(rund(licht, True), GLAS_L) + schnitte([((168, -106), (150, -74), 3, 0.1), ((174, -148), (174, -118), 2.4)], '#56645E'), dicht=0.7)
    # Körper: Glaswand, darin das Bier
    d = weich([(-98, -262), (-101, -190), (-97, -110), (-92, -36), (-88, -8), (-60, 3), (0, 6), (60, 3), (88, -8), (92, -36), (97, -110), (101, -190), (98, -262), (0, -270)], 0.8)
    bier = weich([(-86, -270), (-88, -190), (-84, -110), (-80, -48), (-72, -34), (0, -28), (72, -34), (80, -48), (84, -110), (88, -190), (86, -270)], 0.8)
    i = fl(bier, BIER) + maske(bier, fl(weich([(40, -290), (58, -200), (52, -110), (36, -20), (100, -20), (110, -290)], 3), BIER2) + fl(weich([(-100, -62), (0, -50), (100, -62), (100, 10), (-100, 10)], 2), BIER2)
                                + fl(weich([(-78, -262), (-66, -262), (-62, -150), (-66, -60), (-74, -70), (-78, -160)], 1), BIER_L))
    # Augen im Glas: jede Vertiefung mit Schatten oben und Licht unten
    for r, (y, q) in enumerate(((-196, 28), (-128, 27), (-66, 22))):
        for x in ((-54, 2, 57) if r < 2 else (-52, 0, 53)):
            b = 21 - abs(x) * 0.06
            auge = weich(ellipse(x, y, b, q, m=12, a=1.2, seed=r))
            i += fl(auge, BIER_L if x < 20 else BIER) + maske(auge, f'<path transform="translate(4 7)" fill="{BIER if x < 20 else BIER2}" d="{auge}"/>') + zug(auge, 0.4, BIER3)
            i += schnitte([((x - b * 0.55, y - q * 0.1), (x - b * 0.2, y - q * 0.66), 2.6, 0.18)], GLAS_L)
    i += zug(rund([(-86, -40), (-40, -31), (0, -28), (40, -31), (86, -40)]), 0.5, BIER3) + schnitte([((-70, -14), (-24, -9), 3.4), ((-8, -8), (30, -9), 2.6), ((48, -12), (70, -16), 2.6)], GLAS_L)
    i += nur_bewegt(''.join(rege('steigen', fl(weich(ellipse(x, -130, q, q, m=7)), GLAS_L), j * 0.7, d=(2, 3)[j % 2], h=170, x=7, name='bläschen') for j, (x, q) in enumerate(((-28, 5), (28, 6), (-76, 4), (72, 5)))), 'bläschen')
    o += stoff(d, GLAS, GLAS2, None, 12, tief='#56645E', innen=i, dicht=0.8)
    # Schaumkrone mit Nasen über dem Rand
    s = [(-104, -238), (-118, -262), (-112, -292), (-88, -302), (-84, -328), (-54, -346), (-24, -336), (0, -352), (34, -346), (50, -326), (82, -328), (98, -304), (114, -284), (112, -254), (100, -240), (92, -222), (84, -204), (74, -210), (66, -238), (44, -246), (24, -240), (12, -246), (-12, -248), (-26, -232), (-34, -196), (-46, -176), (-58, -186), (-62, -220), (-78, -240)]
    k = weich(s, 1.4)
    j = fl(weich([(-120, -262), (-60, -270), (-20, -282), (30, -268), (70, -282), (130, -262), (130, -190), (-120, -160)], 4), SCHAUM2)
    for x, y, q, w in ((-88, -286, 19, 0.6), (-52, -312, 25, 0.3), (2, -318, 27, 0.2), (56, -300, 24, 0.5), (92, -274, 17, 0.7), (-20, -276, 21, 0.4), (34, -262, 17, 0.6), (-66, -262, 15, 0.5)):
        j += zug(rund(ellipse(x, y, q, q * 0.9, w, w + 1.9, 7, 1)), 0.38, SCHAUM3)
    j += punkte('', (-100, -330, 200, 100), 46, (1.8, 4.2), SCHAUM3, 4) + schnitte([((-52, -212), (-48, -186), 3)], '#FEFEFE')
    return o + stoff(k, SCHAUM, SCHAUM2, None, 9, tief=SCHAUM3, innen=j, dicht=0.7)


def emaillebecher(farbe=(EMAILLE, EMAILLE2, EMAILLE3, '#F6F0DC'), zeichen='#002808'):
    """Emaillebecher mit Monogramm, abgeplatztem Rand und Kaffee. 340 breit, 240 hoch."""
    f, f2, f3, f4 = farbe
    griff = [(112, -186), (160, -192), (194, -160), (190, -108), (152, -76), (110, -72)]
    _, h = _strang(griff, [22, 21, 20, 20, 21, 24])
    o = stoff(rund(h, True), RAND_, '#14181B', None, 6, innen=schnitte([((138, -198), (180, -182), 3, 0.12), ((190, -160), (192, -124), 2.6, 0.06)], RAND_L), dicht=0.4)
    d = weich([(-130, -214), (-128, -140), (-120, -60), (-108, -14), (-80, 0), (0, 6), (80, 0), (108, -14), (120, -60), (128, -140), (130, -214), (0, -190)], 0.8)
    i = fl(weich([(62, -230), (74, -130), (60, -40), (30, 20), (140, 20), (150, -230)], 2), f2) + m.monogramm(zeichen, -14, -92, 104)
    i += zug(rund([(-124, -24), (-60, -10), (0, -6), (60, -10), (124, -24)]), 0.42, f3)
    i += schnitte([((-104, -168), (-98, -70), 5, -0.02), ((-90, -160), (-87, -112), 2.6, -0.02)], f4)
    for x, y, q in ((96, -34, 11), (-96, -28, 8), (66, -168, 6)):
        platz = zitter(ellipse(x, y, q * 1.3, q, m=9), q * 0.3, x)
        i += fl(eckig([(a * 1.0 + (a - x) * 0.35, b + (b - y) * 0.35) for a, b in platz]), '#8A5A34') + fl(eckig(platz), '#2B2622')
    o += stoff(d, f, f2, None, 13, tief=f3, innen=i, dicht=0.8)
    rand = weich(ellipse(0, -214, 137, 33, a=0.8))
    innen = weich(ellipse(0, -213, 122, 25, a=0.8))
    kaffee = weich(ellipse(0, -203, 112, 19, a=0.8))
    o += fl(rand, RAND_) + schnitte([((-122, -226), (-60, -243), 3, 0.05), ((20, -245), (80, -238), 2.6, 0.03)], RAND_L) + zug(rand)
    o += maske(innen, fl(innen, EMAILLE2) + fl(kaffee, KAFFEE) + fl(weich([(-96, -202), (-60, -212), (-10, -215), (-40, -208), (-70, -200)], 1), KAFFEE_L) + schnitte([((30, -194), (78, -200), 2.4, -0.06)], KAFFEE_L)) + zug(innen, 0.55)
    return o + fl(eckig(zitter(ellipse(-84, -190, 13, 6, m=8), 2, 3)), '#8A5A34') + fl(eckig(zitter(ellipse(-84, -190, 8, 3.6, m=8), 1.4, 4)), f)


def emaillekanne():
    """Kaffeekanne aus gesprenkelter Emaille mit Schwanenhals. 500 breit, 440 hoch."""
    griff = [(104, -318), (160, -340), (214, -316), (232, -250), (216, -172), (166, -118), (122, -104)]
    _, h = _strang(griff, [24, 24, 23, 23, 23, 24, 28])
    o = stoff(rund(h, True), RAND_, '#14181B', None, 7, innen=schnitte([((150, -346), (206, -326), 3.2, 0.08), ((232, -272), (226, -206), 3, 0.05)], RAND_L), dicht=0.4)
    # Tülle
    _, t = _strang([(-96, -104), (-138, -132), (-160, -190), (-178, -262), (-206, -306), (-236, -330)], [74, 62, 46, 36, 30, 27])
    o += stoff(rund(t, True), PETROL, PETROL2, None, 10, tief=PETROL3, innen=schnitte([((-150, -140), (-176, -220), 4, 0.06), ((-184, -244), (-206, -288), 3, 0.05)], PETROL_L) + punkte('', (-230, -320, 140, 220), 26, (1.8, 3.6), '#CFDACB', 8), dicht=0.7)
    muendung = weich(ellipse(-236, -331, 18, 9, m=12, a=0.5))
    o += fl(muendung, '#0F1A1B') + zug(muendung, 0.7)
    d = weich([(-88, -372), (-102, -310), (-128, -214), (-142, -110), (-138, -34), (-118, -6), (-60, 4), (0, 7), (60, 4), (118, -6), (138, -34), (142, -110), (128, -214), (102, -310), (88, -372), (0, -380)], 1)
    i = fl(weich([(54, -390), (76, -280), (96, -160), (88, -40), (60, 20), (160, 20), (160, -390)], 3), PETROL2)
    i += punkte('', (-140, -370, 280, 370), 130, (1.8, 4.2), '#CFDACB', 5)
    i += fl(weich([(-86, -340), (-76, -342), (-96, -230), (-112, -120), (-108, -60), (-122, -80), (-122, -150), (-106, -240)], 1), PETROL_L)
    i += zug(rund([(-142, -36), (-70, -22), (0, -18), (70, -22), (142, -36)]), 0.42, PETROL3)
    for x, y, q in ((70, -44, 12), (-58, -300, 7), (30, -210, 6)):
        platz = zitter(ellipse(x, y, q * 1.3, q, m=9), q * 0.3, x)
        i += fl(eckig([(a + (a - x) * 0.3, b + (b - y) * 0.3) for a, b in platz]), '#8A5A34') + fl(eckig(platz), '#1A1614')
    o += stoff(d, PETROL, PETROL2, None, 15, tief=PETROL3, innen=i, dicht=0.9)
    ring = weich([(-98, -372), (-96, -384), (0, -394), (96, -384), (98, -372), (92, -360), (0, -350), (-92, -360)], 0.8)
    deckel = weich([(-86, -380), (-74, -406), (-44, -426), (0, -434), (44, -426), (74, -406), (86, -380), (40, -372), (0, -370), (-40, -372)], 0.8)
    o += stoff(deckel, PETROL, PETROL2, PETROL_L, 9, tief=PETROL3, innen=punkte('', (-80, -430, 160, 60), 24, (1.8, 3.4), '#CFDACB', 3), dicht=0.7)
    o += stoff(ring, RAND_, '#14181B', None, 4, 0.8, innen=schnitte([((-78, -378), (-20, -386), 2.8, 0.03), ((14, -387), (54, -383), 2.2)], RAND_L), dicht=0.3)
    knauf = weich([(-10, -432), (-17, -450), (-14, -466), (0, -473), (14, -466), (17, -450), (10, -432)], 0.6)
    return o + stoff(knauf, '#C2933C', '#8C6522', None, 6, 0.8, innen=schnitte([((-9, -452), (-4, -465), 2.4, 0.1)], '#F6DFA0'), dicht=0.4)


def basaltzapfe(p):
    """Zapfanlage aus fünf Basaltsäulen, jede mit eigenem Hahn. 600 breit, 440 hoch."""
    z = zufall(21)
    o = ''
    saeulen = ((-250, 232, 0), (-150, 322, 1), (-50, 400, 2), (50, 350, 3), (150, 262, 4))
    for x, h, nr in sorted(saeulen, key=lambda q: q[0] % 200):
        b = 100
        links, rechts = x + 26, x + 74
        d = eckig([(x + z.uniform(-2, 2), -h * j / 4) for j in range(5)] + [(x + b + z.uniform(-2, 2), -h * j / 4) for j in range(4, -1, -1)])
        i = fl(eckig([(x - 9, 9), (x - 9, -h), (links, -h + 20), (links + 2, 9)]), p['basalt2']) + fl(eckig([(rechts, 9), (rechts - 2, -h + 20), (x + b + 9, -h), (x + b + 9, 9)]), p['basalt2'])
        kanten = [((links + z.uniform(-1, 1), -h + 24 + j * 58), (links + 1, -h + 70 + j * 58), 2.2) for j in range(int(h / 62))] + [((rechts + z.uniform(-1, 1), -h + 30 + j * 64), (rechts, -h + 76 + j * 64), 1.8) for j in range(int(h / 70))]
        i += schnitte(kanten, '#8E9696')
        # Querrisse, wie sie Basaltsäulen haben
        for j in range(1, int(h / 74) + 1):
            y = -h + j * 74 + z.uniform(-14, 14)
            i += zug(f'M{n(x)} {n(y - 5)}L{n(links)} {n(y + 6)}L{n(x + 50 + z.uniform(-8, 8))} {n(y + 3)}L{n(rechts)} {n(y + 7)}L{n(x + b)} {n(y - 4)}', 0.42)
        i += punkte('', (x, -h, b, h), 26, (1.6, 3.6), LINIE, nr) + punkte('', (links, -h, 48, h), 10, (1.6, 3), '#8E9696', nr + 9)
        o += maske(d, fl(d, p['basalt']) + i) + zug(d)
        kopf = weich([(x, -h), (links, -h + 21), (rechts, -h + 21), (x + b, -h), (rechts, -h - 20), (links, -h - 20)], 0)
        kopf = eckig(zitter([(x, -h), (links, -h + 21), (rechts, -h + 21), (x + b, -h), (rechts, -h - 20), (links, -h - 20)], 1.5, nr))
        glut = eckig(zitter([(x + 17, -h), (links + 5, -h + 13), (rechts - 5, -h + 13), (x + b - 17, -h), (rechts - 5, -h - 12), (links + 5, -h - 12)], 2.5, nr + 3))
        o += fl(kopf, '#5A5E66') + zug(kopf, 0.8) + maske(glut, fl(glut, '#D8431A') + fl(weich(ellipse(x + 50, -h + 2, 26, 9, m=9, a=2)), '#F28A1D') + fl(weich(ellipse(x + 48, -h + 3, 13, 4, m=8, a=1)), '#F6CF73')) + zug(glut, 0.5)
        # Hahn: Rosette, Rohr, Griff
        m0, y = x + 50, -h + 104
        o += stoff(weich(ellipse(m0, y, 19, 19, m=12, a=0.6)), MESSING, MESSING2, None, 5, 0.8, dicht=0.3)
        _, rohr = _strang([(m0, y - 2), (m0 + 1, y + 12), (m0, y + 30), (m0 - 1, y + 46)], [17, 19, 17, 14])
        o += stoff(rund(rohr, True), MESSING, MESSING2, None, 6, 0.8, innen=schnitte([((m0 - 5, y + 2), (m0 - 5, y + 34), 2.2)], MESSING_L), dicht=0.4)
        g, g2, gl = (('#8E2A24', '#5E1614', '#D9795F'), ('#D9CFB4', '#A3987A', '#F6F0DC'), ('#2B6468', '#1B4548', '#7FB5AE'), ('#2A2D30', '#15181B', '#7C8688'), ('#5A3A86', '#38225A', '#A98AD9'))[nr]
        griff = weich([(m0 - 7, y - 12), (m0 - 11, y - 36), (m0 - 17, y - 64), (m0 - 12, y - 78), (m0, y - 82), (m0 + 12, y - 78), (m0 + 17, y - 64), (m0 + 11, y - 36), (m0 + 7, y - 12)], 0.8)
        o += stoff(griff, g, g2, None, 7, 0.86, innen=schnitte([((m0 - 9, y - 66), (m0 - 5, y - 32), 2.8, -0.03)], gl), dicht=0.6)
        o += stoff(weich(ellipse(m0, y - 11, 11, 6, m=9)), MESSING, MESSING2, None, 3, 0.7, dicht=0)
    schale = eckig(zitter([(-286, -22), (-140, -24), (0, -23), (140, -24), (286, -22), (280, 2), (140, 5), (0, 4), (-140, 5), (-280, 2)], 1, 5))
    o += stoff(schale, '#7C8683', '#4F5958', None, 7, tief='#343B3B', innen=schnitte([((x, -19), (x + 44, -20), 2.6) for x in range(-262, 230, 74)], '#D3D8CA') + schnitte([((x, -10), (x + 14, -10), 3.2) for x in range(-262, 260, 29)], '#2A3030'), dicht=0.5)
    return o


MESSING, MESSING2, MESSING_L = '#BE8F39', '#86611F', '#F6DFA0'


# --- Kuchen und Tafel ------------------------------------------------------

LEINEN, LEINEN2, LEINEN3 = '#CDC1A1', '#A19474', '#786C52'
ZINN, ZINN2, ZINN3, ZINN_L = '#A9B0A4', '#747E78', '#4B5553', '#E4E6D8'
TEIG_, TEIG2_, TEIG3_ = '#D9AE63', '#B08040', '#855A28'
SAHNE, SAHNE2, SAHNE3 = '#F0E6CE', '#CFBE98', '#A08D66'
GUSS = (('#9A1F2E', '#6B1220', '#E07A78'), ('#EADDBD', '#C4B187', '#FFFAEA'))  # Beere, Vanille
SCHOKO, SCHOKO2, SCHOKO3, SCHOKO_L = '#6A3F24', '#472715', '#2F190D', '#A8713F'
KIRSCHE, KIRSCHE2, KIRSCHE_L = '#B3202F', '#74111D', '#F0A29A'


def _platte(r, ry, y, fuss=True):
    """Tortenplatte aus Zinn mit gewelltem Rand, Mittelpunkt der Oberseite bei y."""
    o = ''
    if fuss:
        d = weich([(-26, y + 10), (-20, y + 34), (-34, y + 52), (-88, -8), (-92, 2), (0, 9), (92, 2), (88, -8), (34, y + 52), (20, y + 34), (26, y + 10)], 0.6)
        o += stoff(d, ZINN, ZINN2, None, 8, 0.9, tief=ZINN3, innen=schnitte([((-60, -12), (-24, -24), 3, 0.05), ((-14, y + 20), (-14, y + 40), 2.4)], ZINN_L), dicht=0.8)
    rand = [(math.cos(w) * r * (1 + 0.014 * math.cos(24 * w)), y + 9 + math.sin(w) * ry * (1 + 0.07 * math.cos(24 * w))) for w in (i / 96 * math.tau for i in range(96))]
    d = eckig(rand)
    oben = weich(ellipse(0, y, r * 0.93, ry * 0.86, a=0.8))
    i = fl(oben, ZINN) + zug(oben, 0.4, ZINN3) + schnitte([((-r * 0.86, y + 2), (-r * 0.5, y + ry * 0.62), 3.4, -0.1), ((r * 0.3, y + ry * 0.76), (r * 0.62, y + ry * 0.55), 2.6, -0.05)], ZINN_L)
    return o + stoff(d, ZINN, ZINN2, None, 7, 0.95, tief=ZINN3, innen=i, dicht=0.5)


def _kirsche(x, y, r=20, stiel=1):
    o = zug(rund([(x + 2, y - r * 0.7), (x + 6 * stiel, y - r * 1.8), (x + 20 * stiel, y - r * 2.7)]), 0.62, '#4B3A1C') if stiel else ''
    d = weich([(x - r, y - 2), (x - r * 0.7, y - r * 0.8), (x, y - r * 0.72), (x + r * 0.7, y - r * 0.84), (x + r, y - 2), (x + r * 0.66, y + r * 0.76), (x, y + r), (x - r * 0.68, y + r * 0.74)], 0.8, x)
    return stoff(d, KIRSCHE, KIRSCHE2, None, r * 0.34, 0.66, innen=schnitte([((x - r * 0.6, y - r * 0.1), (x - r * 0.18, y - r * 0.52), 2.8, 0.15)], KIRSCHE_L), dicht=0.5) + o


def _tuff(x, y, r=30):
    """Sahnetupfen."""
    d = weich([(x - r, y + 4), (x - r * 0.8, y - r * 0.34), (x - r * 0.5, y - r * 0.6), (x, y - r * 0.86), (x + r * 0.52, y - r * 0.6), (x + r * 0.82, y - r * 0.32), (x + r, y + 4), (x + r * 0.5, y + r * 0.34), (x, y + r * 0.42), (x - r * 0.5, y + r * 0.34)], 1.4, x)
    i = ''.join(zug(rund([(x + a * r, y + r * 0.3), (x + a * r * 0.9 + 3, y - r * 0.1), (x + a * r * 0.4, y - r * 0.62)]), 0.36, SAHNE3) for a in (-0.55, -0.05, 0.45))
    return stoff(d, SAHNE, SAHNE2, None, r * 0.24, 0.66, innen=i, dicht=0.3)


def torte(art=0):
    """Angeschnittene Schichttorte auf Zinnplatte, art 0 = Beerenguss, 1 = Vanilleguss. 540 breit, 400 hoch."""
    f, f2, fl_ = GUSS[art]
    o = _platte(266, 52, -86)
    rx, ry, oben, h = 194, 50, -262, 162
    mitte = (6, oben - 4)
    a1, a2 = 0.62, 1.62  # Winkel des fehlenden Stücks

    def rand(w, y=0.0):
        return math.cos(w) * rx, oben + math.sin(w) * ry + y
    z = zufall(14, art)
    # Außenseiten links und rechts vom Anschnitt, mit Sahne bestrichen
    for w0, w1 in ((a2, math.pi), (0.0, a1)):
        ws = [w0 + (w1 - w0) * i / 12 for i in range(13)]
        d = eckig([rand(w) for w in ws] + [rand(w, h) for w in ws[::-1]])
        i = ''.join(zug(rund([rand(w0 + (w1 - w0) * t, q + z.uniform(-4, 4)) for t in (0.04, 0.35, 0.65, 0.96)]), 0.34, SAHNE3) for q in (70, 104, 136))
        o += stoff(d, SAHNE, SAHNE2, None, 15, 0.95, tief=SAHNE3, innen=i, dicht=0.8)
    # Anschnitt: zwei Flächen mit Boden, Kirschen und Sahne
    p1, p2 = rand(a1), rand(a2)
    boden = eckig([(mitte[0], mitte[1] + h), (p1[0], p1[1] + h), (p2[0], p2[1] + h)])
    o += fl(boden, ZINN2) + schnitte([((mitte[0] + 16, mitte[1] + h + 12), (p1[0] - 18, p1[1] + h - 6), 4), ((mitte[0] + 8, mitte[1] + h + 16), (p2[0] + 30, p2[1] + h - 10), 5)], ZINN3)
    lagen = ((0.05, 0.27, 'teig'), (0.27, 0.36, 'sahne'), (0.36, 0.44, 'frucht'), (0.44, 0.66, 'teig'), (0.66, 0.74, 'sahne'), (0.74, 1.0, 'teig'))
    for p, dunkel in ((p2, 1), (p1, 0)):
        def q(t, u):
            return mitte[0] + (p[0] - mitte[0]) * t, mitte[1] + (p[1] - mitte[1]) * t + h * u
        d = eckig([q(0, 0), q(1, 0), q(1, 1), q(0, 1)])
        i = fl(d, SAHNE2 if dunkel else SAHNE)
        for u0, u1, art_ in lagen:
            ts = [j / 9 for j in range(10)]
            form = eckig([q(t, u0 + z.uniform(-0.012, 0.012)) for t in ts] + [q(t, u1 + z.uniform(-0.012, 0.012)) for t in ts[::-1]])
            if art_ == 'teig':
                i += fl(form, TEIG2_ if dunkel else TEIG_)
                poren = [(q(t, u), q(t + 0.05, u + 0.008), z.uniform(1.4, 3)) for t, u in ((z.uniform(0.04, 0.9), z.uniform(u0 + 0.03, u1 - 0.03)) for _ in range(12))]
                i += schnitte(poren, TEIG3_)
            elif art_ == 'frucht':
                i += fl(form, KIRSCHE2 if dunkel else KIRSCHE) + ''.join(fl(weich(ellipse(*q(t, (u0 + u1) / 2), 11, 8, m=8, a=1.5, seed=t)), KIRSCHE2 if not dunkel else '#560C16') for t in (0.16, 0.42, 0.7, 0.9))
        o += maske(d, i) + zug(d, 0.8)
    # Guss mit Nasen, die an der Seite herunterlaufen
    def nasen(w0, w1, seed):
        zz = zufall(seed, art)
        pts, m0 = [], max(6, round((w1 - w0) * 17))
        for j in range(m0 + 1):
            w = w0 + (w1 - w0) * j / m0
            tief = 10 + (zz.uniform(30, 78) if j % 4 == 2 else 12 if j % 2 else 4) * (0.35 + 0.65 * math.sin(w))
            pts.append(rand(w, tief))
        return glatt(pts, 3)
    hinten = [rand(math.pi + math.pi * j / 24) for j in range(25)]
    d = eckig([mitte] + [(p2[0], p2[1] + 8)] + nasen(a2, math.pi, 3)[1:] + hinten + nasen(0.0, a1, 5) + [(p1[0], p1[1] + 8)])
    i = schnitte([((-150, oben - 14), (-70, oben - 36), 5, 0.06), ((-170, oben + 8), (-160, oben + 40), 4, -0.05), ((-104, oben + 42), (-92, oben + 66), 3.4, -0.04), ((120, oben - 26), (164, oben - 8), 4, 0.06)], fl_)
    i += zug(rund([rand(w, 2) for w in (a2 + 0.08, 2.1, 2.6, 3.05)]), 0.36, f2)
    o += stoff(d, f, f2, None, 9, 0.95, innen=i, dicht=0.6)
    for w in (3.5, 4.1, 4.75, 5.4, 5.95, 2.95, 2.3):
        x, y = math.cos(w) * rx * 0.76, oben + math.sin(w) * ry * 0.72 - 4
        o += _tuff(x, y, 27) + _kirsche(x, y - 25, 16, 1 if math.cos(w) < 0.3 else -1)
    return o


def vulkantorte():
    """Schokoladenkuchen in Form des Vulkans, mit Beerenguss als Lava und Sahnetupfen am Fuß. 700 breit, 520 hoch."""
    o = _platte(340, 58, -92)
    z = zufall(31)
    li = [(-292, -98), (-262, -146), (-214, -204), (-176, -276), (-136, -344), (-104, -418), (-76, -484), (-62, -512)]
    re = [(66, -510), (82, -478), (110, -410), (146, -340), (180, -270), (222, -202), (268, -148), (296, -100)]
    fuss = [(210, -66), (100, -52), (0, -48), (-110, -52), (-214, -68)]
    d = eckig(zitter(glatt(li + [(-20, -520), (24, -520)] + re + fuss + [li[0]], 5), 2.6, 6))
    # Teig: Rippen, Krümel, Risse
    rippen = [((x * 0.24 - 4, -470 + abs(x) * 0.12), (x, -96 - (abs(x) % 50)), 9 + abs(x) % 7, 0.03 * (1 if x > 0 else -1)) for x in (-236, -176, -96, 72, 158, 226)]
    i = schnitte(rippen, SCHOKO2) + schnitte([((x * 0.26 - 10, -440), (x - 16, -150), 4, 0.03 * (1 if x > 0 else -1)) for x in (-206, -134, 118, 196)], SCHOKO_L)
    i += punkte('', (-270, -440, 540, 380), 110, (2, 5), SCHOKO3, 3) + punkte('', (-250, -420, 420, 330), 60, (1.8, 4), SCHOKO_L, 4)
    o += stoff(d, SCHOKO, SCHOKO2, None, 24, tief=SCHOKO3, innen=i, dicht=0.9)
    # Krater hinten, vorn läuft der Guss ohne Randlinie über
    f, f2, f3 = GUSS[0]
    lava = [(-62, -512), (-34, -528), (4, -532), (42, -527), (66, -510), (72, -470), (92, -430), (106, -372), (128, -330), (134, -288), (118, -276), (106, -304), (92, -342), (74, -378), (62, -392), (56, -340), (64, -286), (58, -226), (70, -176), (58, -148), (38, -152), (32, -196), (30, -254), (18, -306), (4, -330), (-10, -300), (-16, -246), (-34, -196), (-36, -150), (-54, -128), (-74, -142), (-72, -190), (-62, -240), (-56, -300), (-58, -352), (-72, -378), (-88, -340), (-108, -296), (-124, -282), (-134, -300), (-120, -344), (-100, -396), (-82, -452)]
    d = weich(lava, 1.6, 2)
    i = fl(weich([(-40, -506), (0, -516), (44, -506), (30, -494), (-24, -494)], 1), f2)
    i += schnitte([((-78, -440), (-98, -380), 5, 0.04), ((-50, -470), (-52, -390), 6, -0.03), ((-58, -230), (-66, -168), 4.4, 0.03), ((40, -300), (44, -214), 5, -0.03), ((6, -440), (4, -372), 4.4), ((74, -420), (92, -372), 4, -0.05), ((-116, -330), (-124, -302), 3.4)], f3)
    o += stoff(d, f, f2, None, 11, 0.95, innen=i, dicht=0.7)
    # Zuckerstreusel in CI-Farben auf dem Guss
    for x, y in ((-20, -470), (24, -444), (-28, -416), (30, -402), (-36, -352), (10, -350), (44, -262), (-44, -270), (50, -190), (-56, -200), (90, -396), (-84, -404)):
        w = z.random() * 3
        q = [(x + math.cos(w) * a - math.sin(w) * b, y + math.sin(w) * a + math.cos(w) * b) for a, b in ((-11, -3.4), (11, -3.4), (12, 3.4), (-10, 3.4))]
        o += fl(weich(q, 0.6), ('#E9B628', '#F0E6CE', '#8300E9')[(x + y) % 3])
    for x in (-272, -212, -148, -82, -14, 54, 122, 188, 250):
        y = -60 - (abs(x) / 272) ** 2 * 34
        o += _tuff(x, y, 34)
        if (x // 2) % 2 == 0:
            o += _kirsche(x + 1, y - 32, 17, 1 if x < 0 else -1)
    return o


def tischtuch(b=1050):
    """Lange Tafel mit Leinentuch, gefaltetem Überwurf und Häkelspitze, darunter gedrechselte Beine. Platte bei -215."""
    z = zufall(b)
    h = b / 2
    o = ''
    for x in (-h + 76, h - 76, -h + 190, h - 190):
        hinten = abs(x) < h - 100
        y = -12 if hinten else 0
        bein = [(-13, -150), (-13, -96), (-20, -86), (-12, -76), (-17, -58), (-10, -32), (-16, -22), (-9, -12), (-11, 0), (11, 0), (9, -12), (16, -22), (10, -32), (17, -58), (12, -76), (20, -86), (13, -96), (13, -150)]
        o += stoff(weich([(x + u, y + v) for u, v in bein], 0.6, x), '#6B4526' if not hinten else '#4A2F1B', '#432913' if not hinten else '#2F1D10', None, 7, 0.9, innen='' if hinten else schnitte([((x - 7, -58), (x - 4, -34), 2.4)], '#B98A55'), dicht=0.6)
    # Überwurf: Saum fällt in Wellen, jede Falte beginnt an der Tischkante
    m0 = round(b / 58)
    saum = [(-h - 12 + (b + 24) * j / m0 + z.uniform(-6, 6), -74 + (12 if j % 2 else -9) + z.uniform(-4, 4)) for j in range(m0 + 1)]
    kurve = glatt(saum, 6)
    d = eckig([(-h, -200), (-h - 5, -150)] + kurve + [(h + 5, -150), (h, -200)])
    seiten = 'M' + 'L'.join(pt(q) for q in [(-h, -200), (-h - 5, -150)] + kurve + [(h + 5, -150), (h, -200)])
    i = ''
    for j, (x, y) in enumerate(saum):
        x0 = x + z.uniform(-10, 10)
        if j % 2 == 0:  # Tal zwischen zwei Falten
            i += fl(eckig([(x0, -196 + z.uniform(0, 26)), (x + 15, -140), (x + 19, y + 18), (x - 9, y + 18), (x - 5, -140)]), LEINEN2)
            i += schnitte([((x0 + 2, -190 + z.uniform(0, 20)), (x + 3, y + 4), 3, 0.02), ((x0 + 16, -160), (x + 15, y), 2, -0.02)], LEINEN3)
        else:
            i += schnitte([((x0 - 4, -180 + z.uniform(0, 30)), (x - 6, y - 8), 4, 0.02)], '#EBE2C8')
    # Streifen und Spitze folgen dem Saum
    for ab, k, f in ((40, 0.9, PETROL), (31, 0.4, PETROL)):
        i += zug(rund([(x, y - ab) for x, y in kurve[::3]]), k, f)
    o += stoff(d, LEINEN, LEINEN2, None, 9, 0, tief=LEINEN3, innen=i, dicht=0.4) + zug(seiten, 0.9)
    loecher = ''
    zacken = []
    # gleich lange Bögen, damit die Spitze gehäkelt und nicht gezackt wirkt
    wege = [0.0]
    for a, c in zip(kurve, kurve[1:]):
        wege.append(wege[-1] + math.hypot(c[0] - a[0], c[1] - a[1]))
    anz = round(wege[-1] / 27)
    bogen = []
    for j in range(anz + 1):
        w = wege[-1] * j / anz
        i1 = min(len(wege) - 2, max(k for k, v in enumerate(wege) if v <= w + 1e-6))
        t = (w - wege[i1]) / max(1e-6, wege[i1 + 1] - wege[i1])
        bogen.append((kurve[i1][0] + (kurve[i1 + 1][0] - kurve[i1][0]) * t, kurve[i1][1] + (kurve[i1 + 1][1] - kurve[i1][1]) * t))
    for a, c in zip(bogen, bogen[1:]):
        for t in (0.0, 0.12, 0.3, 0.5, 0.7, 0.88):
            zacken.append((a[0] + (c[0] - a[0]) * t, a[1] + (c[1] - a[1]) * t + 17 * math.sin(math.pi * t) ** 0.55))
        loecher += eckig(ellipse((a[0] + c[0]) / 2, (a[1] + c[1]) / 2 + 5, 4.2, 4.6, m=6))
    spitze = eckig(zacken + [bogen[-1]] + [(x, y - 5) for x, y in bogen[::-1]])
    o += fl(spitze, '#DDD2B4') + zug(spitze, 0.42) + (fl(loecher, LEINEN3) if sichtbar(4.2) else '')
    # Aufsicht: Das Tuch liegt glatt auf der Platte, die vordere Kante ist nur eine weiche Falte
    platte = eckig(zitter(glatt([(-h, -200), (-h + 16, -222), (-h * 0.5, -224), (0, -223), (h * 0.5, -224), (h - 16, -222), (h, -200)], 6), 0.7, 4))
    kante = rund([(-h, -200), (-h * 0.5, -197), (0, -199), (h * 0.5, -197), (h, -200)])
    return o + fl(platte + 'M' + kante[1:] + 'Z', '#DDD2B4') + schnitte([((x, -213), (x + z.uniform(60, 130), -211), 2, 0.01) for x in range(int(-h + 60), int(h - 160), 190)], LEINEN2) + zug(kante, 0.4, LEINEN3) + zug(rund([(-h, -200), (-h + 16, -222), (-h * 0.5, -224), (0, -223), (h * 0.5, -224), (h - 16, -222), (h, -200)]), 0.9)


# --- Popcornwagen ----------------------------------------------------------

LACK, LACK2, LACK3, LACK_L = '#8E1F2C', '#5E121D', '#3A0A12', '#D2696A'
MAIS, MAIS2, MAIS3 = '#F0E2B4', '#D4B56A', '#A5772F'
FELS, FELS2, FELS_L = '#4C5054', '#303438', '#80878A'


def _popcorn(x, y, r=17, seed=1):
    """Ein aufgeplatztes Korn aus vier bis fünf Kissen."""
    z = zufall(seed, int(x), int(y))
    m0 = z.choice((4, 5, 5))
    w0 = z.random() * 2
    pts = []
    for j in range(m0):
        w = w0 + j * math.tau / m0
        q = r * z.uniform(0.42, 0.62)
        cx, cy = x + math.cos(w) * r * 0.5, y + math.sin(w) * r * 0.46
        pts += [(cx + math.cos(w + a) * q, cy + math.sin(w + a) * q) for a in (-0.95, -0.3, 0.35, 1.0)]
    d = weich(pts)
    k = w0 + 1.1
    i = fl(weich(ellipse(x + r * 0.2, y + r * 0.28, r * 0.3, r * 0.22, m=7, a=1)), MAIS3) if sichtbar(r * 0.16) else ''
    i += zug(rund([(x + math.cos(k) * r * 0.1, y + math.sin(k) * r * 0.1), (x + math.cos(k) * r * 0.44, y + math.sin(k) * r * 0.36), (x + math.cos(k + 0.5) * r * 0.72, y + math.sin(k + 0.5) * r * 0.62)]), 0.3, MAIS3)
    return maske(d, fl(d, MAIS2) + f'<path transform="translate({n(-r * 0.13)} {n(-r * 0.2)})" fill="{MAIS}" d="{d}"/>' + i) + f'<path fill="none" stroke="{LINIE}" stroke-width="{n(kontur(0.42))}" stroke-linejoin="round" d="{d}"/>'


def _rad(x, y, r):
    """Speichenrad mit Messingfelge."""
    o = ''
    for j in range(10):
        w = j * math.tau / 10 + 0.17
        a, b = (x + math.cos(w) * 13, y + math.sin(w) * 13), (x + math.cos(w) * (r - 9), y + math.sin(w) * (r - 9))
        d = eckig(band([a, b], [9, 7]))
        o += fl(d, MESSING if math.cos(w) < 0.3 else MESSING2) + zug(d, 0.45)
    aussen, innen = weich(ellipse(x, y, r, r, m=30, a=0.8)), weich(ellipse(x, y, r - 15, r - 15, m=26, a=0.6)[::-1])
    mitte = weich(ellipse(x, y, r - 7, r - 7, m=28)[::-1])
    o += f'<path fill="{RAND_}" fill-rule="evenodd" d="{aussen}{mitte}"/><path fill="{MESSING}" fill-rule="evenodd" d="{weich(ellipse(x, y, r - 7, r - 7, m=28))}{innen}"/>'
    o += zug(rund(ellipse(x, y, r - 11, r - 11, 3.3, 4.9, 9)), 0.42, MESSING_L) + zug(rund(ellipse(x, y, r - 11, r - 11, 0.1, 1.7, 9)), 0.6, MESSING2)
    o += zug(aussen, 0.8) + zug(weich(ellipse(x, y, r - 7, r - 7, m=28)), 0.4) + zug(innen, 0.55)
    return o + stoff(weich(ellipse(x, y, 16, 16, m=12)), MESSING, MESSING2, None, 5, 0.7, innen=schnitte([((x - 9, y - 1), (x - 2, y - 10), 2.4, 0.1)], MESSING_L), dicht=0)


def popcornkarren():
    """Popcornwagen mit Speichenrädern, Glaskasten und einem kleinen Vulkan, der Popcorn spuckt. 640 breit, 950 hoch."""
    z = zufall(77)
    o = ''
    # Schiebegriff
    _, g = _strang([(228, -300), (276, -318), (300, -352), (296, -386)], [17, 16, 15, 17])
    o += stoff(rund(g, True), MESSING, MESSING2, None, 5, 0.8, innen=schnitte([((250, -314), (284, -334), 2.4, -0.05)], MESSING_L), dicht=0.3)
    # Kasten
    d = eckig(zitter([(-232, -322), (232, -320), (218, -96), (-218, -98)], 1.5, 3))
    i = fl(eckig([(150, -330), (250, -330), (240, -80), (138, -80)]), LACK2)
    i += schnitte([((-216, -300), (-206, -130), 5, -0.01), ((-200, -296), (-196, -220), 2.6, -0.01)], LACK_L)
    for x, y, b in ((-212, -118, 26), (196, -300, 20), (170, -116, 34)):
        i += schnitte([((x, y), (x + b, y - 5), 2.6), ((x + 4, y + 7), (x + b * 0.7, y + 5), 2)], LACK3)
    o += stoff(d, LACK, LACK2, None, 12, tief=LACK3, innen=i, dicht=0.8)
    # Schild mit Messingrahmen
    rahmen = weich([(-178, -290), (-150, -300), (0, -303), (150, -300), (178, -290), (186, -212), (178, -138), (150, -128), (0, -125), (-150, -128), (-178, -138), (-186, -212)], 1)
    feld = weich([(-166, -280), (-144, -288), (0, -291), (144, -288), (166, -280), (172, -212), (166, -148), (144, -140), (0, -137), (-144, -140), (-166, -148), (-172, -212)], 1)
    o += stoff(rahmen, MESSING, MESSING2, None, 4, 0.75, dicht=0) + fl(feld, '#002808') + zug(feld, 0.5)
    o += schnitte([((-150, -276), (-90, -281), 2.4), ((96, -146), (146, -149), 2.4)], '#2F5A38') + schrift('Popcorn', 0, -184, 88, EMAILLE)
    for x, y in ((-206, -306), (206, -304), (-196, -112), (196, -110)):
        o += stoff(weich(ellipse(x, y, 8, 8, m=9)), MESSING, MESSING2, None, 3, 0.5, dicht=0)
    # Achse und Räder
    achse = eckig(zitter([(-206, -92), (206, -92), (204, -72), (-204, -72)], 1, 4))
    o += stoff(achse, '#5A3A22', '#3B2414', None, 5, 0.8, dicht=0.4) + _rad(-152, -84, 84) + _rad(156, -84, 84)
    # Glaskasten: Rückwand im Licht, Vulkan, Popcorn
    glas = eckig([(-214, -752), (214, -754), (222, -322), (-222, -324)])
    i = fl(glas, '#C98E3E') + fl(weich(ellipse(0, -600, 190, 170, m=16)), '#E0AE5C') + fl(weich(ellipse(0, -610, 118, 112, m=16)), '#F1CE85')
    berg = eckig(zitter(glatt([(-190, -330), (-150, -376), (-108, -430), (-72, -492), (-44, -548), (-34, -566), (-10, -572), (20, -571), (38, -564), (52, -540), (82, -484), (118, -424), (160, -372), (196, -330)], 4), 3, 9))
    b = schnitte([((x * 0.24, -545), (x, -345), 9 + abs(x) % 5, 0.03 * (1 if x > 0 else -1)) for x in (-130, -74, 66, 116, 160)], FELS2) + schnitte([((x * 0.25 - 8, -530), (x - 12, -390), 3.4) for x in (-112, -52, 84)], FELS_L)
    i += stoff(berg, FELS, FELS2, None, 16, 0.9, innen=b, dicht=0.8)
    lava = weich([(-32, -564), (-8, -574), (22, -573), (38, -562), (44, -520), (60, -474), (56, -446), (38, -458), (28, -496), (18, -474), (16, -426), (2, -400), (-12, -424), (-8, -478), (-18, -506), (-34, -470), (-46, -462), (-46, -490), (-34, -526)], 1.4)
    i += stoff(lava, '#D8431A', '#A22A12', None, 8, 0.7, innen=schnitte([((-20, -548), (-26, -506), 5), ((4, -540), (2, -450), 6), ((26, -544), (40, -486), 5)], '#F6B84A'), dicht=0.3)
    fliegt = ((-8, -640), (-72, -676), (62, -668), (-134, -606), (128, -612), (-24, -712), (168, -540), (-176, -530), (34, -604))
    for j, (x, y) in enumerate(fliegt):
        i += rege('schweben', _popcorn(x, y, 17, j), j * 0.37, d=(1.5, 2, 3)[j % 3], h=-(42 + j * 17 % 52), name='popcorn')
    # Haufen, hinten dunkler
    haufen = weich([(-240, -300), (-236, -392), (-190, -404), (-130, -386), (-60, -374), (10, -370), (80, -378), (150, -390), (210, -402), (240, -388), (240, -300)], 5, 3)
    i += fl(haufen, MAIS2)
    for y, r, versatz in ((-392, 19, 0), (-368, 20, 17), (-340, 21, 2)):
        for x in range(-212 + versatz, 226, 36):
            if y > -385 or abs(x) > 120:
                i += _popcorn(x + z.uniform(-6, 6), y + z.uniform(-6, 6) + (14 if y < -380 and abs(x) < 160 else 0), r, x)
    # Spiegelung im Glas
    i += fl(eckig([(-196, -752), (-130, -752), (-206, -470), (-222, -470), (-222, -640)]), '#FEFEFE', 0.14) + fl(eckig([(-108, -752), (-88, -752), (-184, -400), (-200, -400)]), '#FEFEFE', 0.14) + fl(eckig([(196, -560), (212, -600), (218, -330), (176, -330)]), '#FEFEFE', 0.1)
    o += maske(glas, i) + zug(glas, 0.8)
    for x0, x1 in ((-216, -223), (216, 223)):
        d = eckig(zitter([(x0 - 10, -756), (x0 + 10, -756), (x1 + 10, -320), (x1 - 10, -320)], 0.8, x0))
        o += stoff(d, MESSING, MESSING2, None, 5, 0.8, innen=schnitte([((x0 - 5, -740), (x1 - 5, -500), 2.2, 0)], MESSING_L), dicht=0.3)
    leiste = eckig(zitter([(-246, -336), (246, -334), (244, -310), (-244, -312)], 1, 8))
    o += stoff(leiste, MESSING, MESSING2, None, 6, 0.85, innen=schnitte([((-230, -329), (-60, -331), 2.6, 0), ((10, -330), (120, -329), 2.2, 0)], MESSING_L), dicht=0.4)
    # Dach: gestreifte Markise mit Bögen
    streifen = 9
    oben, unten = (-186, 186, -872), (-272, 272, -756)
    d = eckig(zitter([(oben[0], oben[2]), (0, oben[2] - 5), (oben[1], oben[2]), (232, -806), (unten[1], unten[2]), (unten[0], unten[2]), (-234, -804)], 1.4, 5))
    i = ''
    for j in range(streifen):
        t0, t1 = j / streifen, (j + 1) / streifen
        q = [(oben[0] + (oben[1] - oben[0]) * t0, oben[2] - 8), (oben[0] + (oben[1] - oben[0]) * t1, oben[2] - 8), (unten[0] + (unten[1] - unten[0]) * t1, unten[2] + 8), (unten[0] + (unten[1] - unten[0]) * t0, unten[2] + 8)]
        if j % 2:
            i += fl(eckig(q), EMAILLE if j < 7 else EMAILLE2)
        elif j > 7:
            i += fl(eckig(q), LACK2)
        i += zug(f'M{pt(q[1])}L{pt(q[2])}', 0.36) if j < streifen - 1 else ''
    i += schnitte([((-176, -862), (-236, -782), 5, 0.05), ((-88, -864), (-112, -790), 3.4, 0.03)], LACK_L)
    o += stoff(d, LACK, LACK2, None, 9, 0.95, tief=LACK3, innen=i, dicht=0.5)
    for j in range(streifen):
        x0, x1 = unten[0] - 4 + (552 / streifen) * j, unten[0] - 4 + (552 / streifen) * (j + 1)
        lappen = eckig([(x0, -760)] + [((x0 + x1) / 2 - math.cos(w) * (x1 - x0) / 2, -742 + math.sin(w) * (26 + j * 7 % 5)) for w in (k / 10 * math.pi for k in range(11))] + [(x1, -760)])
        f, f2 = ((LACK, LACK2), (EMAILLE, EMAILLE2))[j % 2]
        o += stoff(lappen, f, f2, None, 7, 0.75, innen=schnitte([((x0 + 13, -752), (x0 + 15, -728), 2.6)], LACK_L if j % 2 == 0 else '#FBF5E2'), dicht=0.5)
    # Popcorn quillt oben heraus
    for x, y, r in ((-74, -882, 24), (70, -884, 23), (-42, -898, 27), (36, -900, 26), (-2, -912, 31), (-20, -884, 25), (20, -882, 24)):
        o += _popcorn(x, y, r, x)
    return o


BECHER = dict(hell=((EMAILLE, EMAILLE2, EMAILLE3, '#F6F0DC'), '#002808'), schwarz=(('#33393C', '#1D2224', '#111516', '#7C8688'), EMAILLE),
              petrol=((PETROL, PETROL2, PETROL3, PETROL_L), EMAILLE), rot=((LACK, LACK2, LACK3, LACK_L), EMAILLE))
