"""Objekte für Festival, Teilhabe und Eifel. Nullpunkt ist der Standpunkt (unten Mitte)."""

import math

from bewegung import lebt, rege
from motive import logo
from objekte import gesetzt, hublift
from rock import (
    BLAU, BLAU2, BLAU_L, BLUTROT, BLUTROT_L, BOHLE, BOHLE_L, BRETT, BRETT_L, CI_GOLD, CI_GOLD_L, CI_GRUEN, CI_GRUEN_L, CI_LILA, CI_LILA_L, CI_ROT, CI_ROT_L, GUSS, GUSS_L, FLAMME, FLAMME2, FLAMME3, LEINEN, LEINEN_L, MESSING, MESSING_L,
    ESSE, ESSE2, KRUSTE_L, OLIV, OLIV2, OLIV_L, LACKGRUEN, QUALM, ROST, PECH, PECH_L, SCHILD, SCHILD_L, STAHL, STAHL_L, STROH, STROH2, STROH3, STROH_L,
    TEER, TEER_L, TUCH, TUCH2, TUCH_L, VIOLETT, VIOLETT_L, balken, bogen, fl,
    gluehen, grasbueschel, kratzer, niete, platt, rad_d, rau, rollizeichen, schn, stange, stueck, viereck, zug,
)
from tiere import kuh, traktor
from zeichnen import LINIE, n, rund, strom, technik, wuerfel


def spiegel(inhalt, x=0):
    return f'<g transform="translate({n(2 * x)} 0) scale(-1 1)">{inhalt}</g>'


# --- Festival ---------------------------------------------------------------

def _krug(x, y, f, hell):
    o = stange([(x + 9, y - 19), (x + 18, y - 18), (x + 18, y - 7), (x + 9, y - 5)], 3, STAHL, STAHL_L, 0.9, True)
    o += stueck(rau([(x - 11, y), (x - 10, y - 24), (x + 10, y - 24), (x + 11, y)], 0.4, 12), f, None, 1, 2, 0.8, schn([((x - 6, y - 21), (x - 6, y - 4), 2.4, 0), ((x - 1, y - 20), (x - 1, y - 6), 1.4, 0)], hell) + schn([((x + 4, y - 22), (x + 4, y - 2), 1.6, 0)], LINIE))
    schaum = [(x - 13, y - 22), (x - 14, y - 29), (x - 8, y - 33), (x - 2, y - 31), (x + 3, y - 35), (x + 10, y - 32), (x + 13, y - 26), (x + 9, y - 21), (x + 6, y - 15), (x + 2, y - 21), (x - 6, y - 20), (x - 9, y - 16)]
    return o + stueck(rund(schaum, True), LEINEN_L, None, 0.9, 1.8, 0.6)


def biergarnitur(p):
    """Biergarnitur mit Brandflecken und Kerben, Krügen und Disteln in der Dose."""
    o = ''
    for x in (-84, 84):
        o += stange([(x - 18, -40), (x + 15, -1)], 3.4) + stange([(x + 18, -40), (x - 15, -1)], 3.4)
    o += balken((-130, -39), (126, -40), 9, 8, BOHLE, BOHLE_L, 1, 3, 9)
    for x in (-84, 84):
        o += stange([(x - 22, -76), (x + 17, -2)], 4) + stange([(x + 22, -76), (x - 17, -2)], 4) + niete(x, -38, 2.4)
    o += balken((-141, -79), (140, -80), 13, 12, BRETT, BRETT_L, 1.2, 1, 14) + schn([((-60, -83), (-28, -82), 2.6), ((18, -76), (50, -78), 2.2), ((96, -84), (120, -82), 2.4)], LINIE)
    for x in (-104, -70, 70, 104):
        o += stange([(x, -26), (x + (12 if x < 0 else -12) * (1 if abs(x) > 90 else -1), 0)], 3.4)
    o += balken((-145, -28), (145, -29), 11.5, 11, BRETT, BRETT_L, 1.2, 2, 14) + schn([((-20, -31), (14, -30), 2.4), ((-120, -26), (-96, -27), 2)], LINIE)
    o += _krug(-66, -86, MESSING, MESSING_L) + _krug(40, -86, MESSING, MESSING_L) + _krug(74, -86, BLUTROT, BLUTROT_L)
    # Disteln in der Konservendose
    for i, (x, y) in enumerate(((-34, -132), (-15, -143), (3, -129))):
        s = schn([((-17 + (x + 16) * 0.2, -104), (x, y), 2.6, 0.06)], LINIE)
        strahl = ''.join(f'M{n(x + a * 1.6)} {y - 2}L{n(x + a * 3.4)} {n(y - 13 + abs(a) * 1.2)}L{n(x + a * 1.6 + 1.6)} {y - 2}Z' for a in (-3, -2, -1, 0, 1, 2, 3))
        s += zug(strahl, 1) + fl(strahl, VIOLETT_L) + stueck(rad_d(x, y + 2, 5.4, 6, 9, 0.08), OLIV, OLIV_L, 0.8, 1.4)
        o += rege('schaukeln', s, i * 1.3, um=(-17, -100), grad=2.5, name='distel')
    o += schn([((-24, -108), (-36, -114), 4, 0.2), ((-10, -108), (2, -115), 4, -0.2)], LINIE)
    o += stueck(viereck(-28, -108, 22, 23, 0.6), STAHL, None, 1, 2.4, 0.7, fl(viereck(-30, -102, 26, 11, 0.4), BLUTROT) + schn([((-24, -106), (-24, -87), 1.8, 0)], STAHL_L))
    return o + grasbueschel((-100, -66, 68, 104), 14)


def _reifen(x, y, r):
    o = platt(rad_d(x, y, r, m=30, a=0.02), PECH, 1.3)
    o += schn([((x + math.cos(a) * r * 0.99, y + math.sin(a) * r * 0.99), (x + math.cos(a + 0.12) * r * 0.76, y + math.sin(a + 0.12) * r * 0.76), 2.6, 0) for a in (i * math.pi / 13 for i in range(26))], LINIE)
    o += fl(bogen(x, y, r * 0.86, 190, 290, r * 0.09), PECH_L) + platt(rad_d(x, y, r * 0.58), GUSS, 0.9) + fl(bogen(x, y, r * 0.46, 185, 290, r * 0.12), STAHL_L) + fl(bogen(x, y, r * 0.44, 0, 110, r * 0.2), LINIE)
    o += ''.join(f'<circle cx="{n(x + math.cos(a) * r * 0.34)}" cy="{n(y + math.sin(a) * r * 0.34)}" r="{n(r * 0.08)}" fill="{LINIE}"/>' for a in (i * math.pi / 2.5 for i in range(5)))
    return o + niete(x, y, r * 0.15)


def foodtruck(p):
    """Foodtruck wie ein alter Tourbus: Kochesse als kleiner Vulkan, aufgemalte Glut, Stahlstoßstange."""
    z = wuerfel(3)
    # Rauch der Kochesse
    o = ''
    for i, (x, y, r) in enumerate(((150, -270, 13), (131, -262, 17), (110, -250, 16), (96, -237, 11))):
        o += rege('rauch', stueck(rad_d(x, y, r, a=0.09, m=12), QUALM, None, 0.9, 4, 1.2, fl(bogen(x, y, r * 0.66, 195, 290, 2.6), STAHL)), i * 1.4, name='rauch')
    esse = rau([(62, -194), (76, -210), (82, -230), (90, -227), (101, -231), (107, -210), (124, -194)], 1, 10)
    o += stueck(esse, ESSE, None, 1.1, 0, 1, fl(rau([(94, -236), (92, -212), (98, -190), (130, -190), (130, -236)], 1, 8), ESSE2) + rege('glimmen', fl(strom([(90, -232), (86, -216), (91, -204), (84, -190)], [15, 6, 5, 8]), FLAMME) + fl(strom([(90, -232), (87, -216), (90, -204)], [8, 3, 1]), FLAMME3), name='glut'))
    # Aufbau
    d = rau([(-168, -30), (-172, -66), (-166, -92), (-150, -124), (-136, -140), (-98, -146), (-98, -190), (-86, -200), (30, -202), (152, -198), (163, -186), (166, -110), (163, -30)], 1.2, 26)
    innen = fl(rau([(136, -210), (142, -160), (134, -110), (141, -60), (136, -20), (180, -20), (180, -210)], 2.4, 14), CI_GRUEN)
    innen += kratzer((-90, -196, 220, 26), 20, CI_GRUEN_L, 3, (10, 34), (0.8, 2), 4) + kratzer((-160, -84, 290, 30), 14, LINIE, 6, (6, 16), (0.8, 1.6), 8)
    aussen = 'M-190 -20V-84Q-150 -92 -122 -86Q-134 -80 -140 -75Q-98 -88 -52 -78Q-76 -74 -88 -68Q-40 -76 14 -62Q-28 -62 -50 -55Q-22 -54 -2 -44Q-40 -48 -72 -20Z'
    mitte = 'M-190 -20V-74Q-158 -80 -138 -76Q-148 -70 -152 -66Q-116 -76 -84 -70Q-104 -64 -114 -59Q-78 -66 -42 -60Q-76 -56 -92 -46L-110 -20Z'
    kern = 'M-190 -20V-64Q-170 -68 -158 -66Q-164 -61 -168 -57Q-142 -64 -122 -58Q-142 -52 -152 -40V-20Z'
    innen += zug(aussen, 1.5) + fl(aussen, FLAMME) + fl(mitte, FLAMME2) + fl(kern, FLAMME3)
    innen += fl(rau([(120, -52), (134, -60), (142, -48), (156, -54), (170, -60), (170, -20), (112, -20)], 1.4, 7), ROST) + schn([((-98, -148), (-99, -32), 2.6, 0)], LINIE)
    o += stueck(d, LACKGRUEN, None, 1.3, 5, 1.1, innen)
    # Fahrerfenster mit Riss
    o += platt(rau([(-155, -92), (-145, -118), (-132, -131), (-106, -133), (-105, -92)], 0.7, 16), p['fenster'] if p['stern'] else '#2B3B40', 1.1)
    o += schn([((-142, -100), (-124, -126), 3, 0), ((-133, -98), (-117, -122), 1.6, 0)], LEINEN_L) + schn([((-108, -128), (-118, -112), 1.4), ((-118, -112), (-110, -100), 1.2), ((-118, -112), (-128, -114), 1)], LINIE)
    o += stange([(-124, -82), (-111, -83)], 3.4, STAHL, STAHL_L)
    # Ausgabe: Luke, Zapfhahn, Flaschen, Theke
    o += fl(viereck(-75, -161, 180, 76, 1.2, 20), LINIE) + (fl(viereck(-69, -155, 168, 66, 1, 20), p['fenster']) if p['stern'] else fl(viereck(-69, -155, 168, 66, 1, 20), '#3A261A'))
    o += rege('glimmen', gluehen(16, -132, 30, FLAMME2, 0.22), name='schein') + schn([((16, -168), (16, -146), 1.8, 0)], LINIE) + platt('M4 -138L10 -147H22L28 -138Z', GUSS, 0.8) + fl('M9 -137H23L19 -132H13Z', FLAMME3)
    o += stueck(viereck(-63, -121, 38, 34, 0.7), GUSS, GUSS_L, 1, 2.4) + _knopf(-44, -106, 8)
    for x, f, h in ((-10, BLUTROT, 24), (4, MESSING, 28), (40, OLIV, 25)):
        o += stueck(rau([(x - 5.5, -87), (x - 5, -87 - h * 0.6), (x - 2, -87 - h * 0.78), (x - 2, -87 - h), (x + 2, -87 - h), (x + 2, -87 - h * 0.78), (x + 5, -87 - h * 0.6), (x + 5.5, -87)], 0.3, 14), f, None, 0.8, 1.6, 0.6, schn([((x - 3, -87 - h * 0.6), (x - 3, -91), 1.6, 0)], LEINEN_L))
    o += stueck('M58 -87L57 -93Q76 -89 97 -93L96 -87Z', BRETT, None, 0.8, 1.4) + schn([((54, -95), (100, -95), 4.4, 0.02)], OLIV_L) + stueck('M57 -97Q58 -114 77 -115Q96 -113 97 -97Q76 -93 57 -97Z', BRETT, BRETT_L, 1, 2.4) + schn([((68, -109), (72, -107), 1.4), ((78, -111), (82, -109), 1.4), ((86, -106), (89, -103), 1.4)], LEINEN)
    streifen, faeden = '', []
    for i in range(8):
        a, b, a2, b2 = -85 + i * 25.3, -85 + (i + 1) * 25.3, -97 + i * 28, -97 + (i + 1) * 28
        t = z.uniform(-3, 5)
        q = rau([(a, -169), (b, -169), (b2, -141 + z.uniform(-2, 1)), ((b2 + a2) / 2 + 4, -133 + t), ((b2 + a2) / 2 - 3, -138 + t), (a2 + 4, -132 + t), (a2, -140)], 0.6, 16)
        streifen += stueck(q, LEINEN if i % 2 else CI_GOLD, None, 1, 2.4, 0.9)
        faeden += [((a + 6, -166), (a2 + 8, -146), 2)]
    o += streifen + schn(faeden, LEINEN_L, 0.7)
    o += balken((-90, -84), (118, -85), 11, 11, BRETT, BRETT_L, 1.1, 4, 10)
    o += gesetzt(51, -58, logo(38, CI_GOLD), -3)
    # Lampen am Dachrand
    kette = [(-94, -192), (-40, -180), (14, -191), (80, -179), (158, -192)]
    o += zug(rund(kette), 0.9) + ''.join(rege('glimmen', gluehen(x, y, 9, FLAMME2, 0.2 + 0.25 * lebt()), abs(x) % 3, name='lampen') + platt(rad_d(x, y, 3.6, 4.4, 9), FLAMME3, 0.7) for x, y in ((-68, -181), (-40, -175), (-12, -181), (48, -179), (80, -174), (118, -178)))
    # Stoßstange, Scheinwerfer, Räder
    o += stueck(rau([(-178, -36), (0, -30), (170, -36), (169, -22), (0, -17), (-178, -23)], 0.8, 20), GUSS, STAHL_L, 1.1, 2.4) + ''.join(niete(x, -26, 1.8) for x in (-160, -60, -20, 30, 150))
    o += platt(rad_d(-165, -62, 9.5, 11), STAHL, 1.1) + fl(rad_d(-166, -62, 6, 7.5), FLAMME3)
    for x in (-112, 104):
        o += fl(rau([(x - 34, -20), (x - 30, -48), (x - 14, -62), (x + 14, -62), (x + 30, -48), (x + 34, -20)], 0.8, 12), LINIE) + _reifen(x, -24, 26)
    return o


def _knopf(x, y, r):
    return platt(rad_d(x, y, r), PECH, 0.9) + schn([((x, y), (x + r * 0.5, y - r * 0.7), 2, 0)], LEINEN) + fl(bogen(x, y, r * 0.75, 190, 280, 1.4), PECH_L)


def wimpelkette(p, b=420):
    """Wimpel aus alten Hemden und Zeltplane an einem Hanfseil zwischen zwei Pfählen."""
    z, o = wuerfel(4), ''
    for s in (-1, 1):
        x = s * b / 2
        o += balken((x, 3), (x + s * 2, -196), 13, 10, seed=int(x), maser=7) + stange([(x - 7, -184), (x + 7, -180), (x - 7, -176), (x + 7, -172)], 2, STROH, STROH_L, 0.8)

    def seil(t):
        return (-b / 2 + b * t, -181 + 58 * 4 * t * (1 - t))
    farben = ((CI_GOLD, CI_GOLD_L), (CI_GRUEN, CI_GRUEN_L), (CI_LILA, CI_LILA_L), (LEINEN, None), (CI_ROT, CI_ROT_L), (CI_GRUEN, CI_GRUEN_L))
    m = 13
    for i in range(m):
        t1, t2 = 0.035 + i * 0.93 / m, 0.035 + (i + 0.84) * 0.93 / m
        a, c, w = seil(t1), seil(t2), z.uniform(-8, 8)
        mx, my, l = (a[0] + c[0]) / 2 + w, (a[1] + c[1]) / 2, z.uniform(36, 47)
        f, hell = farben[i % 6]
        if i % 3 == 1:  # ausgefranst
            q = [a, c, (c[0] - 5 + w * 0.5, c[1] + l * 0.6), (mx + 4, my + l * 0.55), (mx + 2, my + l), (mx - 3, my + l * 0.62), (a[0] + 5 + w * 0.5, a[1] + l * 0.72)]
        else:
            q = [a, c, (c[0] - 4 + w * 0.6, c[1] + l * 0.48), (mx, my + l), (a[0] + 4 + w * 0.6, a[1] + l * 0.45)]
        falte = schn([((a[0] + 7, a[1] + 3), (mx - 2, my + l * 0.7), 2.6, 0.06)], hell or LEINEN_L) + schn([((c[0] - 7, c[1] + 2), (mx + 2, my + l * 0.75), 3, -0.06)], LINIE)
        w = stueck(rau(q, 0.7, 12), f, None, 1, 3, 0.9, falte)
        if i % 4 == 2:
            w += schn([((mx - 5 + k * 5, my + 9), (mx - 6 + k * 5, my + 16), 1.6, 0) for k in range(3)], LINIE)
        o += rege('wiegen', w, 6 - i * 0.45, um=(mx, my), d=4, grad=13, name='wimpel')
    return o + stange([seil(i / 16) for i in range(17)], 2.6, STROH, STROH_L, 0.9, True)


def wegweiser(p):
    """Wegweiser aus Treibholz mit eingebrannten Bildzeichen statt Text, damit er in jeder Sprache funktioniert."""
    o = balken((1, 4), (0, -250), 17, 13, seed=8, maser=12)

    def schild(y, s, l, f, hell, w, zeichen):
        q = [(-s * 26, y - 17), (s * (l - 6), y - 19), (s * (l + 21), y), (s * (l - 3), y + 17), (-s * 23, y + 17), (-s * 19, y + 6), (-s * 28, y - 2)]
        maser = kratzer((min(-s * 26, s * l), y - 15, l + 26, 28), 10, hell, 0, (14, 34), (0.8, 1.6), int(-y)) + kratzer((min(-s * 26, s * l), y - 15, l + 26, 28), 9, LINIE, 2, (12, 30), (0.8, 1.8), int(-y) + 1)
        brett = stueck(rau(q, 1.1, 14), f, None, 1.2, 3.2, 1, maser) + niete(-4, y - 9, 2) + niete(4, y + 9, 2) + zeichen
        return f'<g transform="rotate({w} 0 {y})">' + rege('schaukeln', brett, -y / 47, um=(0, y), grad=1.3, name='schild') + '</g>'
    k = LEINEN_L
    noten = fl(viereck(34, -221, 3, 23, 0.2) + viereck(54, -224, 3, 23, 0.2) + rau([(34, -221), (57, -225), (57, -218), (34, -214)], 0.3) + rad_d(31, -198, 5.6, 4.4, 9) + rad_d(51, -201, 5.6, 4.4, 9), k)
    zelt_ = fl('M-70 -152L-49 -175L-28 -152H-42L-49 -166L-56 -152Z', k) + schn([((-49, -174), (-45, -180), 2, 0), ((-49, -174), (-54, -180), 2, 0)], k)
    essen = fl(viereck(29, -128, 3, 18, 0.2) + 'M23 -135V-127Q24 -122 30.500 -122Q37 -122 38 -127V-135H35.500V-127H32V-135H29V-127H25.500V-135Z'.replace('500', '5') + viereck(49, -122, 3, 12, 0.2) + rad_d(50.5, -128, 5, 7.5, 9), k)
    o += schild(-208, 1, 80, BLUTROT, BLUTROT_L, -5, noten) + schild(-163, -1, 76, OLIV, OLIV_L, 4, zelt_)
    o += schild(-122, 1, 68, TEER, TEER_L, 3, essen) + schild(-79, -1, 66, SCHILD, SCHILD_L, -3, rollizeichen(-44, -79, 29))
    return o + stange([(-10, -240), (10, -236), (-10, -232), (10, -228)], 2.2, STROH, STROH_L, 0.8) + grasbueschel((-14, -4, 10, 18), 22)


def kuppelzelt(p, farbe=OLIV, dunkel=OLIV2):
    """Kuppelzelt nach drei Regentagen: Stangen drücken sich durch, Eingang offen, Flicken."""
    o = schn([((-52, -64), (-110, 0), 2, 0.01), ((68, -58), (117, 1), 2, 0.01)], LINIE) + schn([((-114, 5), (-105, -7), 3.4, 0), ((121, 5), (112, -7), 3.4, 0)], LINIE)
    d = rau([(-89, 2), (-84, -26), (-68, -54), (-46, -72), (-18, -84), (16, -86), (50, -74), (74, -52), (90, -24), (97, 2)], 1.1, 16)
    innen = fl(rau([(24, -92), (44, -62), (52, -34), (48, -8), (54, 8), (120, 8), (120, -92)], 2, 12), dunkel)
    innen += kratzer((-76, -66, 60, 56), 18, OLIV_L, 118, (10, 26), (0.8, 2), 6) + kratzer((30, -66, 50, 60), 12, farbe, 66, (10, 24), (0.8, 1.6), 7)
    innen += schn([((-22, -84), (62, 2), 4, -0.16), ((48, -76), (-64, 2), 4, 0.16), ((-88, -10), (96, -11), 2.4, 0.02)], LINIE)
    o += stueck(d, farbe, None, 1.2, 4, 1.1, innen)
    o += fl(rau([(-36, 4), (-32, -26), (-20, -43), (-4, -53), (12, -42), (24, -22), (28, 4)], 0.9, 10), LINIE)
    if p['stern']:
        o += rege('glimmen', fl(rau([(-29, 4), (-26, -22), (-4, -44), (12, -30), (20, 4)], 0.8, 10), FLAMME2), name='licht')
    o += rege('wiegen', stueck(rau([(28, 4), (24, -22), (12, -43), (-4, -54), (12, -30), (38, -17), (37, -2)], 0.7, 9), farbe, OLIV_L, 1, 2.4), um=(-4, -54), grad=5, name='eingang')
    o += stueck(rau([(-52, -78), (-20, -96), (18, -99), (54, -88), (74, -72), (54, -64), (18, -80), (-14, -78), (-38, -66)], 1, 12), MESSING, MESSING_L, 1.1, 3)
    return o + grasbueschel((-84, -46, 44, 88), 14)


# --- Teilhabe ---------------------------------------------------------------

@technik
def rampe(p):
    """Rampe mit sechs Prozent Steigung, Radabweisern, zwei Handläufen und Podest oben."""
    h, l = 34, 560
    x0, x1 = -330, -330 + l

    def y(x):
        return -h * min(1, max(0, (x - x0) / l))
    o = stueck(rau([(x0, 2), (x1, -h), (330, -h), (330, 2)], 0.8, 40), BOHLE, None, 1.1, 2, 0.8, schn([((x, 4), (x + z, y(x) + 3), 2.4, 0) for x, z in ((x, (x % 3) - 1) for x in range(-190, 330, 42))], LINIE) + kratzer((-120, -20, 440, 18), 30, BOHLE_L, 1, (14, 34), (0.8, 1.6), 3))
    o += stueck(rau([(x0 - 8, 2), (x0, -8), (x1, -h - 8), (333, -h - 8), (333, -h + 3), (x1, -h + 3)], 0.7, 40), BRETT, None, 1.1, 2, 0.8, schn([((x, y(x) - 9), (x, y(x) + 4), 1.7, 0) for x in range(-312, 332, 18)], LINIE) + kratzer((-300, -30, 620, 22), 30, BRETT_L, -3, (8, 16), (0.7, 1.4), 5))
    for x in range(-314, 330, 80):
        o += stange([(x, y(x) - 7), (x, y(x) - 80)], 4.4) + niete(x, y(x) - 9, 2.4)
    for dy, k in ((-54, 4), (-82, 6)):
        o += stange([(x0 + 4, dy), (x0 + l / 2, dy - h / 2), (x1, -h + dy), (327, -h + dy)], k, GUSS, STAHL_L)
    # Leuchtstreifen an der Kante, damit der Verlauf im Dunkeln sichtbar bleibt
    o += ''.join(fl(viereck(x, y(x + 7) - 7, 14, 3, 0.2), MESSING) for x in range(-306, 320, 40))
    return o + rollizeichen(274, -h - 58, 42) + grasbueschel((-150, -20, 120, 300), 13)


@technik
def rollstuhlpodest(p):
    """Podest mit freier Sicht zur Bühne: Geländer, Sonnendach, Sitzbank für Begleitpersonen, Hublift."""
    o = ''
    for a, b in ((-160, -96), (-96, -32), (32, 96), (96, 160)):
        o += stange([(a, -58), (b, -6)], 3, GUSS, GUSS_L)
    for x in range(-160, 161, 64):
        o += stange([(x, -62), (x, -2)], 5) + fl(viereck(x - 7, -4, 14, 6, 0.4), LINIE)
    o += balken((-175, -69), (175, -70), 15, 15, seed=3, maser=16) + schn([((x, -76), (x + 1, -63), 2, 0) for x in range(-150, 170, 27)], LINIE)
    # Rückseite des Dachs und Stützen
    for x in (-166, 166):
        o += stange([(x, -76), (x, -236)], 5.4)
    for x in (-83, 0, 83):
        o += stange([(x, -76), (x, -138)], 4.4)
    o += stange([(112, -78), (112, -98)], 3.4) + stange([(150, -78), (150, -98)], 3.4) + balken((100, -101), (162, -101), 9, 9, seed=5, maser=4)
    o += stange([(-168, -108), (168, -108)], 3.6) + stange([(-170, -138), (170, -138)], 6, GUSS, STAHL_L)
    # Banner
    o += rege('wiegen', stueck(rau([(-130, -137), (-82, -132), (-34, -137), (-35, -97), (-82, -92), (-128, -97)], 0.8, 14), CI_GRUEN, CI_GRUEN_L, 1.1, 2.6) + gesetzt(-82, -115, logo(40, CI_GOLD), -1), um=(-82, -137), grad=4, name='banner')
    # Sonnendach aus geflickter Plane
    dach = [(-190, -226), (-120, -246), (0, -270), (120, -246), (190, -226), (172, -212), (152, -224), (128, -210), (102, -224), (76, -209), (50, -224), (26, -208), (0, -223), (-26, -210), (-50, -224), (-76, -208), (-102, -224), (-128, -211), (-152, -224), (-172, -211)]
    bahn = ''.join(fl(rau([(0, -272), (a, -224), (a + 52, -224)], 0.6, 20), LEINEN) for a in (-154, -50, 50, 154))
    o += stueck(rau(dach, 1, 14), CI_GOLD, None, 1.2, 0, 1.1, bahn + schn([((0, -270), (a, -218), 2, 0.02) for a in (-154, -102, -50, 2, 50, 102, 154)], LINIE) + schn([((-8, -262), (a, -230), 1.8, 0.02) for a in (-140, -118, -84, -64)], LEINEN_L))
    o += rollizeichen(0, -34, 42) + grasbueschel((-150, -60, 70, 150), 13)
    # Zugang ohne steile Rampe: Hublift bis auf Podesthöhe
    return o + f'<g transform="translate(238 0)">{hublift()}</g>'


@technik
def rollstuhl(p):
    """Sportrollstuhl: schräges Rad, Rahmen in Lackrot, Nieten auf der Lehne, Speichenschutz in Regenbogenfarben."""
    o = stange([(-6, -58), (-40, -58), (-54, -14), (-70, -13)], 5.4, BLUTROT, BLUTROT_L) + stueck(rau([(-74, -13), (-52, -14), (-50, -9), (-74, -7)], 0.4), GUSS, GUSS_L, 0.9, 1.4)
    o += stange([(-36, -54), (-32, -14)], 4, GUSS, GUSS_L) + platt(rad_d(-33, -10, 10), PECH, 1.1) + fl(bogen(-33, -10, 7.6, 190, 290, 2), PECH_L) + niete(-33, -10, 3)
    o += stange([(20, -52), (31, -108), (46, -109)], 4.6, GUSS, STAHL_L) + stange([(33, -109), (47, -110)], 5.6, PECH, PECH_L)
    lehne = rau([(13, -62), (22, -92), (26, -107), (38, -104), (35, -84), (27, -58)], 0.6, 12)
    o += stueck(lehne, PECH, None, 1.1, 2.4, 0.8, schn([((18, -68), (27, -100), 2.4, 0)], VIOLETT_L)) + ''.join(niete(x, y, 1.6, STAHL_L) for x, y in ((21, -65), (24.5, -75), (28, -86), (31, -97)))
    o += stueck(rau([(-42, -66), (24, -64), (24, -53), (-42, -55)], 0.6, 16), CI_LILA, CI_LILA_L, 1.1, 2.4)
    o += stange([(-10, -64), (-9, -82), (16, -83)], 4, GUSS, STAHL_L, 1, True)
    # Greifrad: Reifen, Speichen, Speichenschutz
    cx, cy = 8, -33
    o += fl(rad_d(cx, cy, 36, m=30) + rad_d(cx, cy, 26.5, m=30)[::1], LINIE).replace('<path ', '<path fill-rule="evenodd" ')
    speichen = schn([((cx, cy), (cx + math.cos(a) * 29, cy + math.sin(a) * 29), 1.7, 0) for a in (i * math.pi / 10 for i in range(20))], LINIE)
    o += rege('rad', speichen, um=(cx, cy), d=3, name='rad')
    o += f'<g fill="none"><circle cx="{cx}" cy="{cy}" r="27.4" stroke="{STAHL}" stroke-width="2"/></g>' + fl(bogen(cx, cy, 32.4, 185, 290, 3.4), PECH_L) + fl(bogen(cx, cy, 32.4, 20, 80, 2), PECH_L)
    schutz = rad_d(cx, cy, 19)
    farben = (BLUTROT, FLAMME2, FLAMME3, OLIV_L, SCHILD, VIOLETT_L)
    felder = ''.join(fl('M' + 'L'.join(f'{n(cx + math.cos(w) * r)} {n(cy + math.sin(w) * r)}' for w, r in ((a, 4), (a, 24), (a + math.pi / 6, 26), (a + math.pi / 3, 24), (a + math.pi / 3, 4))) + 'Z', f) for f, a in ((f, i * math.pi / 3 - 1.7) for i, f in enumerate(farben)))
    naehte = schn([((cx, cy), (cx + math.cos(a) * 19, cy + math.sin(a) * 19), 2, 0) for a in (i * math.pi / 3 - 1.7 for i in range(6))], LINIE)
    o += stueck(schutz, PECH, None, 1.1, 0, 0.9, rege('rad', felder + naehte, um=(cx, cy), d=3, name='rad') + fl(bogen(cx, cy, 14, 190, 280, 2.2), LEINEN_L))
    return o + niete(cx, cy, 5.4, STAHL_L)


def ruhezelt(p):
    """Ruhezelt: gedämpfte Pagode mit Vorhang, Kissen, Laterne und Mondfahne. Bewusst die ruhigste Form im Set."""
    nacht = p['stern']
    o = schn([((-112, -112), (-150, 1), 2, 0.01), ((112, -112), (150, 1), 2, 0.01)], LINIE) + schn([((-154, 5), (-146, -8), 3.4, 0), ((154, 5), (146, -8), 3.4, 0)], LINIE)
    o += stange([(0, -196), (0, -242)], 3.4, BOHLE, BOHLE_L)
    o += rege('schaukeln', stueck(rau([(2, -243), (22, -248), (46, -240), (38, -230), (45, -219), (22, -226), (2, -218)], 0.8, 12), BLAU, BLAU_L, 1, 2.4) + fl('M23 -241A8.500 8.500 0 1 0 30 -228A9 9 0 0 1 23 -241Z'.replace('500', '5'), LEINEN_L), um=(0, -231), d=3, grad=5, name='fahne')
    wand = rau([(-114, 2), (-110, -60), (-114, -114), (114, -114), (110, -60), (114, 2)], 1, 22)
    falten = schn([((x, -114), (x + s * 3, 0), 3, s * 0.04) for x, s in ((-92, 1), (-70, -1), (70, 1), (90, -1))], LINIE) + schn([((x, -106), (x + 1, -6), 2.4, 0.02) for x in (-100, -80, -60, 60)], TUCH_L)
    o += stueck(wand, TUCH, None, 1.2, 4, 1.1, fl(rau([(62, -120), (70, -70), (62, -30), (70, 6), (130, 6), (130, -120)], 2, 16), TUCH2) + falten)
    o += platt('M-50 2Q-52 -72 0 -112Q52 -72 50 2Z', FLAMME2 if nacht else '#1E2A36', 1)
    if nacht:
        o += rege('glimmen', fl('M-30 2Q-32 -52 0 -84Q32 -52 30 2Z', FLAMME3, 0.6), d=6, name='licht')
    o += stueck(rau([(-32, -4), (-35, -24), (-16, -31), (12, -30), (19, -16), (12, 0)], 0.8, 12), VIOLETT, VIOLETT_L, 1, 3) + stueck(rau([(-4, 0), (-3, -20), (14, -23), (34, -20), (37, -4), (24, 2)], 0.8, 12), TEER, TEER_L, 1, 3)
    vor = rau([(-52, 3), (-54, -52), (-32, -92), (0, -114), (-16, -80), (-36, -56), (-31, -28), (-34, 3)], 0.8, 16)
    vorhang = stueck(vor, LEINEN, None, 1.1, 3, 1.1, schn([((-4, -108), (-40, -58), 2.4, 0.06), ((-42, -50), (-44, 0), 2.4), ((-37, -48), (-38, 0), 1.6)], LEINEN_L)) + stange([(-52, -52), (-34, -56)], 4, MESSING, MESSING_L)
    o += vorhang + spiegel(vorhang)
    traufe = [(-134, -106), (-68, -130), (-30, -164), (0, -204), (30, -164), (68, -130), (134, -106), (114, -94), (98, -106), (80, -92), (65, -105), (48, -91), (33, -105), (16, -91), (0, -105), (-16, -92), (-33, -106), (-48, -91), (-65, -106), (-80, -92), (-98, -106), (-114, -94)]
    o += stueck(rau(traufe, 0.9, 16), BLAU, None, 1.2, 0, 1, fl(rau([(4, -210), (14, -168), (40, -134), (50, -90), (140, -90), (140, -210)], 2, 12), BLAU2) + schn([((0, -202), (a, -106), 2.2, 0.1 if a > 0 else -0.1) for a in (-65, -33, 33, 65)] + [((-28, -164), (-98, -108), 2.2, -0.06), ((28, -164), (98, -108), 2.2, 0.06)], LINIE)
                + schn([((-5, -192), (-44, -112), 2.4, -0.08), ((-24, -162), (-84, -112), 2.6, -0.06), ((-3, -188), (-16, -112), 1.6, -0.06), ((8, -186), (22, -112), 1.2, 0.06)], BLAU_L))
    # Sturmlaterne
    o += rege('glimmen', gluehen(90, -16, 26, FLAMME2, 0.12), name='schein') + zug('M81 -30Q90 -46 99 -30', 1) + stueck(viereck(80, -29, 20, 29, 0.6), FLAMME2, None, 1, 0, 0, rege('flackern', fl('M90 -8Q82 -14 90 -25Q98 -14 90 -8Z', FLAMME3), name='flamme')) + platt(viereck(77, -33, 26, 6, 0.5), GUSS, 0.9) + platt(viereck(76, -4, 28, 6, 0.5), GUSS, 0.9) + fl(viereck(89, -28, 2, 25, 0.2), LINIE)
    return o + grasbueschel((-104, -76, 66, 112), 14)


# --- Eifel --------------------------------------------------------------------

def strohballen(p):
    """Rundballen von schräg vorn: geschnürt, zerzaust, mit losen Halmen."""
    z = wuerfel(6)
    halme = []
    for x, y, w0, w1 in [(-36, -52, 95, 265)] * 22 + [(40, -104, 230, 310)] * 14 + [(100, -52, -60, 60)] * 12 + [(20, 0, 60, 120)] * 12:
        w = math.radians(z.uniform(w0, w1))
        if x == -36:
            a = (x + math.cos(w) * 50, y + math.sin(w) * 52)
        else:
            a = (x + z.uniform(-50, 50) * (x != 100), y + z.uniform(-34, 34) * (x == 100))
        l = z.uniform(6, 17)
        halme.append((a, (a[0] + math.cos(w) * l, a[1] + math.sin(w) * l), 1.3, z.uniform(-0.2, 0.2)))
    o = schn([(a, c, w + 1.7, q) for a, c, w, q in halme], LINIE) + schn(halme, STROH_L)
    d = rau([(-34, -106), (30, -110), (68, -105), (94, -86), (106, -52), (96, -18), (70, 2), (-34, 2)], 1.6, 9)
    innen = fl(rau([(-40, 6), (-10, -10), (30, -14), (70, -22), (92, -44), (120, -60), (120, 10)], 2, 9), STROH3)
    innen += kratzer((-4, -102, 92, 60), 40, STROH_L, 3, (10, 26), (0.9, 2), 4, 14) + kratzer((-4, -70, 104, 70), 44, LINIE, 3, (8, 24), (0.9, 2.2), 5, 14)
    for x in (18, 46, 72):
        innen += zug(f'M{x - 22} -112Q{x + 16} -84 {x + 14} -52Q{x + 14} -18 {x - 16} 6', 1.3)
    o += stueck(d, STROH, None, 1.2, 4, 1.2, innen)
    scheibe = rau([(-36 + math.cos(a) * 52 * z.uniform(0.96, 1.04), -52 + math.sin(a) * 54 * z.uniform(0.96, 1.04)) for a in (i * math.pi / 14 for i in range(28))], 0.8, 14)
    dunkel, hell = [], []
    for i in range(150):
        a, r = z.uniform(0, 2 * math.pi), 6 + 42 * math.sqrt(z.random())
        l = z.uniform(0.16, 0.42) * (1 if r > 20 else 1.8)
        q = ((-36 + math.cos(a) * r, -52 + math.sin(a) * r), (-36 + math.cos(a + l) * (r + 2.4), -52 + math.sin(a + l) * (r + 2.4)), z.uniform(1, 2.2), -0.08)
        (dunkel if (math.cos(a) + math.sin(a) > z.uniform(-1.3, 1.3)) else hell).append(q)
    spirale = [(-36 + math.cos(a) * (3 + a * 2.3), -52 + math.sin(a) * (3 + a * 2.35)) for a in (i * 0.5 for i in range(38))]
    o += stueck(scheibe, STROH2, None, 1.2, 3, 0.8, schn(hell, STROH_L) + schn(dunkel, STROH3) + zug(rund(spirale), 0.8))
    return o + grasbueschel((-72, -40, 30, 74), 16)


def lavabrocken(p):
    """Erkalteter Lavabrocken: poröse Kruste, in den Rissen steht noch Glut."""
    d = rau([(-62, 4), (-71, -12), (-65, -34), (-50, -43), (-42, -62), (-18, -75), (4, -69), (22, -77), (44, -60), (53, -41), (67, -29), (70, -7), (59, 4)], 2, 11)
    z = wuerfel(8)
    innen = fl(rau([(20, -84), (14, -52), (30, -32), (20, -10), (26, 8), (90, 8), (90, -84)], 2.4, 10), p['fels2'])
    innen += kratzer((-64, -66, 74, 60), 26, KRUSTE_L, 128, (5, 13), (0.8, 1.9), 3, 20) + kratzer((26, -58, 38, 50), 9, p['fels'], 110, (5, 12), (0.8, 1.7), 4, 20)
    for _ in range(17):
        x, y, r = z.uniform(-56, 58), z.uniform(-64, -6), z.uniform(2, 5)
        innen += fl(rad_d(x, y, r, r * 0.75, 8, 0.12), LINIE) + fl(bogen(x, y, r * 1.1, 20, 130, 1.2, r * 0.85), KRUSTE_L)
    risse = ([(-74, -20), (-56, -25), (-44, -20), (-31, -13), (-18, -20), (-4, -16), (6, -5), (22, 8)], [(-31, -13), (-37, -4), (-34, 8)], [(-16, -80), (-13, -64), (-4, -52), (9, -43), (16, -30), (30, -25), (44, -20), (74, -28)], [(9, -43), (2, -32), (3, -24), (-4, -16)])

    def riss(a, breite):
        m = len(a) - 1
        return 'M' + strom([(x + z.uniform(-1, 1), y + z.uniform(-1, 1)) for x, y in a], [breite * (0.5 + 0.8 * math.sin(math.pi * (i + 0.4) / (m + 0.8))) for i in range(m + 1)])[1:]
    zs = wuerfel(8)
    innen += ''.join(fl(riss(a, 13), LINIE) for a in risse) + rege('glimmen', ''.join(fl(riss(a, 6.6), FLAMME) for a in risse) + ''.join(fl(riss(a, 2.8), FLAMME3 if zs.random() > 0.4 else FLAMME2) for a in risse), name='glut')
    o = stueck(d, p['fels'], None, 1.3, 0, 1.3, innen)
    # Funken und Hitze statt Wölkchen
    f = [((x, y), (x + z.uniform(-3, 5), y - z.uniform(6, 13)), z.uniform(1.8, 3), 0.1) for x, y in ((-24, -84), (-10, -96), (6, -86), (-2, -108), (20, -92), (32, -84), (-32, -98))]
    funken = ''.join(rege('steigen', schn([s], FLAMME2), i * 0.57, d=4, h=40, x=5, name='funken') for i, s in enumerate(f)) if lebt() else schn(f, FLAMME2)
    return o + funken + grasbueschel((-64, 40, 62), 14)


OBJEKTE_FESTIVAL = dict(
    biergarnitur=(biergarnitur, (-155, -165, 310, 175)), foodtruck=(foodtruck, (-190, -295, 390, 305)),
    wimpelkette=(wimpelkette, (-230, -210, 460, 220)), wegweiser=(wegweiser, (-115, -275, 230, 290)),
    kuppelzelt=(kuppelzelt, (-122, -110, 248, 125)),
    rampe=(rampe, (-350, -135, 700, 145)), rollstuhlpodest=(rollstuhlpodest, (-200, -285, 515, 295)),
    rollstuhl=(rollstuhl, (-82, -122, 138, 134)), ruhezelt=(ruhezelt, (-160, -258, 320, 271)),
    traktor=(traktor, (-160, -240, 325, 250)), strohballen=(strohballen, (-110, -128, 235, 145)),
    kuh=(kuh, (-155, -225, 310, 235)), lavabrocken=(lavabrocken, (-82, -134, 164, 146)),
)
