"""Gartenstuhl aus Kunststoff, schon viele Sommer draußen; mit loch=True hat sich ein Lavatropfen durch den Sitz gebrannt.

Nullpunkt = Mitte zwischen den Füßen, 270 breit, 400 hoch.
"""

import fein
from fein import eckig, ellipse, fl, rau, schnitte, strang, weich, zitter
from zeichnen import rund

WEISS, WEISS2, WEISS3, WEISS_L = '#CFCBB6', '#9E9C8C', '#6D6F69', '#EDE8D2'
ALGE, SCHWARZ, KOHLE = '#8C9270', '#15181A', '#2A1C18'
RAUCH, KRUSTE = '#7F8984', '#3A1B17'
GLUT, GLUT2, GLUT_L, GLUT_W = '#F28A1D', '#D8431A', '#F6CF73', '#FBE9B0'



def stoff(d, f, dunkel, hell, s, k, **kw):
    """Wie in fein.py, mit schlankerer Kontur."""
    return fein.stoff(d, f, dunkel, hell, s, k * 0.62, **kw)


def zug(d, k, f=fein.LINIE):
    return fein.zug(d, k * 0.7, f)


def _teil(pts, f=WEISS, f2=WEISS2, s=8, k=0.9, innen='', seed=1):
    return stoff(rund(zitter(pts, 1.3, seed), True), f, f2, None, s, k, innen=innen, dicht=0.35)


def _bein(x, s):
    """Vorderbein mit Mittelrippe, unten ausgestellt."""
    o = _teil([(x - 19, -176), (x + 19, -178), (x + 21 + s * 4, -100), (x + 22 + s * 12, -8), (x + 15 + s * 13, 4), (x - 15 + s * 13, 5), (x - 21 + s * 11, -6), (x - 20 + s * 4, -96)], seed=round(x))
    return o + schnitte([((x + s * 2, -158), (x + s * 10, -20), 3.4, 0.01)], WEISS3) + schnitte([((x - 9 + s * 3, -150), (x - 8 + s * 8, -60), 2.4, 0)], WEISS_L)


def gartenstuhl(loch=False):
    o = ''
    # Hinterbeine, im Schatten
    for s in (-1, 1):
        x = s * 72
        o += _teil([(x - 14, -170), (x + 14, -170), (x + 13 + s * 14, -40), (x + 11 + s * 16, -26), (x - 11 + s * 16, -26), (x - 13 + s * 10, -60)], WEISS2, WEISS3, 6, 0.8, seed=7 + s)
    # Lehne: geschwungener Rücken mit fünf ausgesparten Schlitzen
    ruecken = [(-88, -168), (-100, -240), (-108, -316), (-104, -366), (-78, -392), (-36, -404), (4, -407), (44, -403), (82, -390), (106, -364), (109, -312), (101, -238), (90, -168), (0, -160)]
    i = fl(rau(eckig([(40, -420), (120, -400), (120, -150), (74, -150), (84, -260), (80, -350)]), 4, 2), WEISS2)
    i += schnitte([((-92, -350), (-94, -262), 4, 0.03), ((-70, -386), (24, -397), 4, 0.05)], WEISS_L)
    i += fl(rau(eckig([(-104, -170), (-98, -204), (-60, -186), (-10, -196), (40, -184), (96, -206), (96, -150), (-104, -150)]), 4, 5), ALGE)
    o += _teil(ruecken, s=10, k=1.05, innen=i, seed=3)
    for j, (u, v, h) in enumerate(((-58, -70, 354), (-30, -36, 366), (-1, -1, 371), (29, 34, 366), (56, 68, 353))):
        d = weich([(u - 7, -196), (v - 7, -h + 14), (v, -h), (v + 7, -h + 12), (u + 7, -194), (u, -188)], 1, j)
        o += fl(d, SCHWARZ) + schnitte([((u + 7, -200), (v + 7, -h + 22), 2.4, 0)], WEISS3) + zug(d, 0.55)
    # Sprung in der Lehne
    o += zug('M84 -388L74 -366L82 -350L70 -330', 0.6)
    # Sitz: vorn heruntergezogen, in der Mitte ausgesessen
    sitz = [(-98, -190), (-50, -183), (0, -181), (52, -183), (99, -191), (114, -160), (122, -134), (112, -120), (60, -111), (0, -107), (-60, -110), (-112, -119), (-122, -133), (-114, -160)]
    i = fl(rau(eckig([(-120, -140), (-60, -130), (0, -127), (60, -131), (122, -141), (126, -100), (-126, -100)]), 2.4, 3), WEISS2)
    i += fl(weich([(-62, -172), (0, -167), (64, -173), (74, -152), (0, -143), (-72, -151)], 2), WEISS2) + schnitte([((-96, -140), (-20, -131), 3.4, 0.03), ((-88, -180), (-20, -175), 3, 0)], WEISS_L)
    for s in (-1, 1):
        o += _bein(s * 96, s)
    o += _teil(sitz, WEISS, WEISS2, 8, 1.05, innen=i, seed=4)
    # Armlehnen: vorn breit, nach unten in das Bein gezogen
    for s in (-1, 1):
        o += _teil([(s * 98, -276), (s * 112, -286), (s * 134, -282), (s * 148, -266), (s * 146, -244), (s * 132, -232), (s * 128, -190), (s * 120, -150), (s * 104, -150), (s * 110, -196), (s * 113, -236), (s * 101, -250)], seed=12 + s, s=6, innen=schnitte([((s * 112, -276), (s * 136, -270), 3.4, 0.05)], WEISS_L))
    if loch:
        o += _schmelzloch()
    return o


def _lache():
    """Erkaltende Lava am Boden: dunkle Krustenschollen, dazwischen helle Fugen."""
    rand = weich([(-64, 6), (-44, -3), (-16, -6), (14, -5), (42, -4), (63, 4), (56, 11), (30, 15), (2, 17), (-30, 15), (-54, 12)], 0.8, 3)
    i = fl(weich([(-46, 5), (-10, 0), (40, 2), (34, 9), (-4, 12), (-36, 10)], 0.6, 4), GLUT) + fl(weich([(-26, 5), (0, 2), (24, 4), (18, 8), (-10, 9)], 0.6, 5), GLUT_L)
    for x, y, b, h in ((-47, 4, 11, 4.4), (-31, -1, 9, 3), (-36, 11, 9, 3), (-12, 12.5, 10, 2.6), (13, 13, 9, 2.6), (36, 10, 10, 3.6), (48, 3, 9, 3.6), (28, -1.5, 10, 2.6), (3, -3, 9, 2)):
        i += fl(weich(ellipse(x, y, b, h, m=8, a=0.9, seed=round(x))), KRUSTE)
    return stoff(rand, GLUT2, GLUT2, None, 2, 0.6, innen=i, dicht=0, roh=0)


def _schmelzloch():
    """Loch in der Sitzfläche, schräg von oben gesehen: weich gezogener Kunststoff, dünner Glutrand, ein Faden Lava zum Boden."""
    o = _lache()
    # Faden unter dem Sitz: nach unten dünner, am Ende ein Tropfen
    _, d = strang([(3, -110), (4, -84), (1, -60), (3, -38)], [9, 5, 3.2, 2.2], 7)
    o += stoff(rund(d, True), GLUT, GLUT2, None, 1.6, 0.42, innen=schnitte([((2, -108), (2, -60), 1.3, 0)], GLUT_W), dicht=0, roh=0)
    t = rund([(3, -36), (7.6, -23), (7, -14), (2, -10), (-3, -14), (-3, -23)], True)
    o += stoff(t, GLUT_L, GLUT, None, 2, 0.42, innen=fl(weich(ellipse(0.6, -19, 1.7, 2.8, m=7)), GLUT_W), dicht=0, roh=0)
    # Eingesunkene Mulde, dann die geschmolzene Lippe
    o += fl(weich([(-64, -156), (-34, -172), (4, -175), (40, -171), (65, -155), (44, -138), (6, -132), (-38, -137)], 1, 5), WEISS2)
    o += fl(weich([(-49, -154), (-26, -166), (4, -168), (32, -165), (50, -153), (32, -142), (4, -138), (-28, -141)], 0.8, 6), WEISS3)
    kante = weich([(-41, -154), (-28, -161), (-12, -162), (4, -165), (20, -161), (33, -160), (42, -152), (28, -146), (14, -145), (2, -142), (-14, -145), (-30, -146)], 0.6, 7)
    o += stoff(kante, KOHLE, KOHLE, None, 1, 0.75, innen='', dicht=0, roh=0)
    glut = weich([(-35, -154), (-24, -159), (-8, -159), (5, -161), (20, -158), (35, -152), (22, -148), (6, -145.5), (-12, -147.5), (-26, -148)], 0.5, 8)
    offen = weich([(-29, -152.6), (-18, -156), (4, -157.4), (20, -155), (29, -151.6), (16, -149.4), (2, -148.4), (-16, -149.6)], 0.4, 9)
    o += fl(glut, GLUT) + zug(glut, 0.28, GLUT2) + fl(offen, SCHWARZ)
    o += schnitte([((-26, -157.6), (0, -159.6), 1.4, 0.05)], GLUT_W)
    # Feine Risse und zwei Blasen im Kunststoff
    o += zug('M-46 -150L-58 -146L-66 -147', 0.34, WEISS3) + zug('M46 -158L58 -165L63 -172', 0.34, WEISS3) + zug('M18 -139L24 -130', 0.34, WEISS3)
    for x, y, r in ((-55, -160, 3.4), (56, -148, 3)):
        o += fl(weich(ellipse(x, y, r, r * 0.7, m=8)), WEISS_L) + zug(weich(ellipse(x, y, r, r * 0.7, m=8)), 0.26)
    # Dünner Rauch
    for q, b in (([(-6, -170), (-13, -196), (-3, -222), (-10, -250), (-4, -272)], [4, 5.4, 4.4, 3.2, 1.4]), ([(10, -170), (17, -190), (9, -210), (15, -230)], [3, 4, 3, 1.2])):
        _, d = strang(q, b, 6)
        o += fl(rund(d, True), RAUCH)
    return o
