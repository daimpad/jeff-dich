"""Gartenstuhl aus Kunststoff, schon viele Sommer draußen; mit loch=True hat sich ein Lavatropfen durch den Sitz gebrannt.

Nullpunkt = Mitte zwischen den Füßen, 270 breit, 400 hoch.
"""

from fein import eckig, ellipse, fl, maske, rau, schnitte, stoff, strang, weich, zitter, zug
from zeichnen import rund

WEISS, WEISS2, WEISS3, WEISS_L = '#CFCBB6', '#9E9C8C', '#6D6F69', '#EDE8D2'
ALGE, SCHWARZ, KOHLE = '#8C9270', '#15181A', '#2A1C18'
GLUT, GLUT2, GLUT_L, GLUT_W = '#F28A1D', '#D8431A', '#F6CF73', '#FBE9B0'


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
        rand = weich([(-46, -152), (-30, -168), (-4, -164), (20, -170), (44, -156), (40, -140), (18, -130), (-8, -134), (-34, -130)], 1.5, 2)
        o += fl(weich([(-60, -152), (-34, -178), (4, -172), (34, -178), (60, -158), (50, -132), (14, -122), (-14, -126), (-48, -122)], 2, 5), KOHLE)
        o += fl(rand, SCHWARZ) + zug(rand, 0.9, GLUT)
        # zähe Tropfen, die durch den Sitz hängen
        for x, y, l, b in ((-24, -132, 34, 9), (2, -132, 78, 13), (26, -131, 24, 8)):
            _, d = strang([(x, y - 4), (x + 1, y + l * 0.45), (x - 1, y + l * 0.8), (x, y + l)], [b * 1.2, b * 0.6, b * 1.1, b * 0.7], 5)
            o += stoff(rund(d, True), GLUT, GLUT2, None, 3, 0.6, innen=schnitte([((x - 2, y + 6), (x - 2, y + l * 0.8), 2, 0)], GLUT_L), dicht=0)
        lache = weich([(-58, 8), (-36, -4), (-6, -2), (22, -8), (54, 0), (66, 10), (36, 17), (4, 15), (-24, 20)], 1.5, 3)
        o += stoff(lache, GLUT, GLUT2, None, 6, 0.9, innen=fl(weich([(-32, 6), (-4, 2), (30, 3), (14, 10), (-14, 11)], 1, 4), GLUT_W), dicht=0)
        o += zug('M-30 -186Q-44 -210 -28 -226Q-14 -244 -30 -264', 0.7, WEISS3) + zug('M26 -186Q14 -206 28 -224Q38 -238 26 -252', 0.6, WEISS3)
    return o
