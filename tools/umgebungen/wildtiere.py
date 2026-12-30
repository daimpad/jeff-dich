"""Tiere der Landschaften in einer gemeinsamen Linie mit Kuh, Maarungeheuer und den Dorftieren.

Was alle verbindet: Tuschekontur, die an- und abschwillt, Schatten als dunklerer Ton mit ruhiger Kante, vom Rand her einige kräftige
Striche, wenige große Fell- oder Federzeichen, kantige Flecken. `Tier` hält Maß und Farben, damit die Strichstärke zur Größe passt.
Nullpunkt = Standpunkt. Der Zufall läuft über einen eigenen Würfel. `weiter()` rückt den Würfel der Szene so weit vor wie die
ersten Fassungen der Tiere, damit Gras, Laub und Steine drumherum gleich bleiben.
"""

import math
import random
import re

from bewegung import teil
from metal import K, L, P, U, bei, wuerfeln
from tusche import federn, keile, tusche
from zeichnen import mische, n, neue_id, rund, strom


def nachts(farbe):
    """Dieselbe Farbe unter einem Nachtton."""
    return '#' + ''.join(f'{round(int(farbe[i:i + 2], 16) * 0.6 + z * 0.15):02X}' for i, z in ((1, 0x1B), (3, 0x4A), (5, 0x55)))


def weiter(anzahl):
    for _ in range(anzahl):
        U(0, 1)


class Tier:
    def __init__(s, p, k, saat=1):
        s.p, s.k, s.nacht, s.z = p, k, p['zeit'] == 'nacht', random.Random(saat)

    def c(s, farbe):
        return nachts(farbe) if s.nacht else farbe

    def linie(s, d, k=1.0):
        return P(tusche(d, s.k * k, s.k / 4.2, 1.15), K)

    def form(s, d, f, k=1.0):
        return P(d, f) + s.linie(d, k)

    def innen(s, d, inhalt):
        i = neue_id('clip')
        return f'<clipPath id="{i}"><path d="{d}"/></clipPath><g clip-path="url(#{i})">{inhalt}</g>'

    def koerper(s, d, f, tief=None, schatten=2.2, dicht=0.8, innen='', k=1.0, licht=(-0.5, -0.85), kontur=True):
        """Fläche, Schatten im dunkleren Ton, Zeichnung darauf, Schraffur vom Rand, Kontur."""
        g = schatten * s.k
        o = P(d, tief or mische(f, '#0A0D0D', 0.36)) + f'<path transform="translate({n(licht[0] * g)} {n(licht[1] * g)})" fill="{f}" d="{d}"/>' + innen
        o += P(federn(d, s.k * 0.62, s.k / 4.2, dicht, licht), K) if dicht else ''
        return s.innen(d, o) + (s.linie(d, k) if kontur else '')

    def striche(s, liste, f, w=1.0, op=1):
        """Große Zeichen in Fell und Gefieder: (x1, y1, x2, y2)."""
        return P(keile([((a, b), (c, d), s.k * 0.5 * w * s.z.uniform(0.75, 1.3), 0.08) for a, b, c, d in liste], s.z), f, op)

    def bein(s, vorn, hinten, f, huf, offen=True):
        """Lauf aus zwei Kanten von oben nach unten; oben ohne Linie, damit er in den Rumpf übergeht."""
        a, b = rund(vorn), rund(hinten[::-1])
        d = a + b.replace('M', 'L', 1) + 'Z'
        o = s.koerper(d, f, schatten=1.2, dicht=0.7, kontur=not offen) + (s.linie(a, 0.95) + s.linie(rund(hinten), 0.95) if offen else '')
        return o + s.form(L(huf), s.c('#242128'), 0.7)


def _lid(s, d, f, v=0.0):
    return teil('lid', s.form(d, f, 0.6), v, name='lid', ruhe=' opacity="0"')


def hirsch(p):
    """Rothirsch, der zwischen den Stämmen verhofft; Nullpunkt zwischen den Läufen, 190 hoch."""
    weiter(14)
    s = Tier(p, 3.6, 5)
    f, dunkel, hell, horn = s.c('#84502F'), s.c('#5A3622'), s.c('#C08A58'), s.c('#D2BE95')

    def vorn(dx, f, offen):
        q = lambda l: [(x + dx, y) for x, y in l]
        return s.bein(q([(-46, -78), (-39, -46), (-40, -37), (-36, -15), (-38, -5)]), q([(-17, -66), (-25, -45), (-29, -36), (-28, -15), (-28, -5)]), f, q([(-39, -6), (-28, -6), (-27, 2), (-42, 2)]), offen)

    def hinten(dx, f, offen):
        q = lambda l: [(x + dx, y) for x, y in l]
        return s.bein(q([(26, -68), (38, -50), (48, -38), (43, -16), (42, -5)]), q([(69, -84), (61, -54), (59, -38), (53, -16), (52, -5)]), f, q([(41, -6), (52, -6), (54, 2), (38, 2)]), offen)
    o = vorn(15, dunkel, False) + hinten(-15, dunkel, False)
    wedel = rund([(58, -98), (71, -92), (74, -74), (67, -68), (61, -78)], True)
    o += s.form(wedel, hell, 0.7)
    rumpf = rund([(-46, -108), (-24, -110), (6, -104), (36, -108), (58, -103), (70, -86), (66, -68), (46, -57), (10, -54), (-22, -57), (-44, -68), (-52, -88)], True)
    spiegel = L([(76, -100), (62, -96), (65, -88), (59, -83), (64, -77), (60, -71), (68, -66), (76, -64)])
    marken = [(-14, -104, -20, -92), (0, -101, -5, -88), (15, -101, 11, -87), (31, -103, 27, -90), (44, -92, 42, -76), (52, -90, 50, -78), (4, -76, -2, -66), (18, -76, 13, -66)]
    o += s.koerper(rumpf, f, dunkel, 3.2, 1.0, P(spiegel, hell) + s.striche(marken, dunkel, 1.1) + s.striche([(-30, -103, -38, -96), (-8, -103, -13, -97), (23, -102, 18, -96)], hell, 0.8))
    o += vorn(0, f, True) + hinten(0, f, True)
    # Hals mit Mähne, Haupt, Geweih
    ohr = teil('ohr', s.koerper(rund([(-45, -133), (-34, -146), (-20, -147), (-26, -135), (-38, -127)], True), dunkel, dicht=0.3, k=0.8) + s.striche([(-38, -134, -26, -142)], hell, 1.2), 1, um=(-45, -132), name='ohr')
    stangen = ''
    for m, farbe in ((1, mische(horn, '#0A0D0D', 0.3)), (-1, horn)):
        x0 = -50 if m > 0 else -57
        aste = [([(x0, -134), (x0 + m * 14, -150), (x0 + m * 25, -170), (x0 + m * 21, -198)], [6.4, 6, 5, 0.8])]
        aste += [([(x0 + m * a, b), (x0 + m * a + c * 0.6, b + e * 0.4), (x0 + m * a + c, b + e)], [5, 3.8, 0.8]) for a, b, c, e in ((4, -139, -11, -14), (14, -151, m * 2 - 7, -21), (24, -170, m * 14, -17))]
        d = ''.join(strom(*a) for a in aste)
        stangen += P(tusche(d, 4.2, 0.9), K) + P(d, farbe) + s.striche([(x0 + m * 9, -146, x0 + m * 20, -163), (x0 + m * 23, -174, x0 + m * 22, -186)], s.c('#8A7450'), 0.7)
    hals = L([(-40, -138), (-28, -122), (-14, -106), (-18, -84), (-30, -72), (-34, -78), (-41, -68), (-44, -78), (-53, -72), (-52, -84), (-61, -82), (-56, -94), (-65, -96), (-58, -106), (-64, -112), (-58, -122)])
    v = ohr + stangen + s.koerper(hals, dunkel, dicht=0.5, innen=s.striche([(-50, -114, -54, -96), (-42, -108, -46, -86), (-34, -100, -36, -80), (-44, -122, -47, -112), (-28, -98, -28, -84)], f, 1.4))
    haupt = rund([(-42, -138), (-54, -142), (-67, -136), (-82, -128), (-92, -121), (-91, -113), (-80, -110), (-66, -113), (-52, -113), (-41, -122)], True)
    v += s.koerper(haupt, f, dunkel, 1.6, 0.5, P(L([(-96, -124), (-80, -122), (-76, -114), (-82, -104), (-96, -106)]), hell) + s.striche([(-62, -134, -74, -128), (-52, -124, -58, -118)], dunkel, 0.9))
    v += P(rund([(-94, -122), (-87, -124), (-85, -118), (-92, -115)], True), K) + s.linie('M-90 -113Q-82 -112 -76 -115', 0.6)
    auge = 'M-71 -130Q-65 -137 -57 -132Q-61 -125 -71 -130Z'
    v += s.form(auge, s.c('#E9C46A'), 0.42) + f'<circle cx="-64" cy="-131" r="2.2" fill="{K}"/>' + s.linie('M-74 -134Q-65 -142 -54 -134', 0.6)
    return o + teil('wittern', v, um=(-34, -90), name='kopf')


def pferd(p):
    """Pferd der Steininger Pferdesegnung, Mähne als Irokese; grast oder schaut nach links. 210 hoch."""
    weiter(24)
    s = Tier(p, 4.2, 9)
    f, dunkel, hell, glut = s.c('#6E452C'), s.c('#472C1E'), s.c('#A9774D'), p['glut']

    def vorn(dx, f, offen):
        q = lambda l: [(x + dx, y) for x, y in l]
        return s.bein(q([(-70, -112), (-60, -70), (-60, -56), (-56, -26), (-59, -10)]), q([(-26, -92), (-40, -68), (-43, -54), (-45, -26), (-44, -10)]), f, q([(-60, -12), (-43, -12), (-40, 2), (-66, 2)]), offen)

    def hinten(dx, f, offen):
        q = lambda l: [(x + dx, y) for x, y in l]
        return s.bein(q([(42, -96), (62, -76), (79, -56), (74, -26), (72, -10)]), q([(98, -124), (92, -82), (96, -58), (88, -26), (88, -10)]), f, q([(71, -12), (88, -12), (92, 2), (66, 2)]), offen)
    schweif = L([(88, -142), (104, -136), (120, -116), (125, -84), (121, -54), (128, -22), (117, -36), (115, -14), (107, -36), (101, -24), (101, -54), (107, -84), (102, -112), (90, -124)])
    o = teil('schwanz', s.form(schweif, s.c('#2A2430')) + s.striche([(104, -128, 113, -96), (114, -96, 111, -58), (109, -62, 113, -34), (118, -80, 118, -46)], s.c('#6A6272'), 0.8), um=(90, -138), name='schweif')
    o += vorn(24, dunkel, False) + hinten(-25, dunkel, False)
    rumpf = rund([(-66, -146), (-40, -152), (-6, -143), (28, -143), (58, -152), (84, -148), (100, -128), (98, -102), (78, -86), (40, -80), (0, -74), (-36, -78), (-64, -94), (-77, -120)], True)
    marken = [(-8, -136, -16, -118), (8, -136, 2, -114), (24, -136, 20, -114), (56, -140, 62, -122), (68, -138, 76, -120), (-24, -92, -32, -82), (30, -94, 24, -84), (70, -112, 62, -98)]
    o += s.koerper(rumpf, f, dunkel, 3.4, 1.0, s.striche(marken, dunkel, 1.2) + s.striche([(40, -142, 32, -136), (14, -139, 6, -133), (78, -142, 86, -134)], hell, 0.8))
    o += vorn(0, f, True) + hinten(0, f, True) + s.striche([(-56, -58, -47, -57), (80, -58, 91, -60)], K, 0.8)
    # Irokese hinter dem Hals
    zacken = [(-86, -214), (-86, -258), (-74, -222), (-64, -248), (-62, -208), (-44, -230), (-49, -192), (-27, -208), (-37, -175), (-13, -184), (-27, -158), (-8, -160), (-24, -140), (-70, -160)]
    v = s.form(L(zacken), glut, 0.9) + s.striche([(-83, -224, -85, -244), (-70, -216, -66, -236), (-56, -202, -49, -218), (-43, -186, -33, -199), (-31, -169, -20, -178)], K, 0.8)
    ohr = lambda x: L([(x, -214), (x - 5, -232), (x + 5, -248), (x + 13, -230), (x + 11, -212)])
    v += s.form(ohr(-90), dunkel, 0.8)
    a, b = rund([(-92, -188), (-80, -160), (-76, -132), (-62, -102)]), rund([(-78, -220), (-62, -202), (-44, -176), (-22, -148)])
    hals = a + rund([(-62, -102), (-32, -102), (-16, -122), (-22, -148)]).replace('M', 'L', 1) + rund([(-22, -148), (-44, -176), (-62, -202), (-78, -220)]).replace('M', 'L', 1) + 'Z'
    v += s.innen(hals, P(hals, f) + s.striche([(-62, -186, -72, -168), (-52, -172, -62, -152), (-42, -156, -50, -136)], dunkel, 1.2) + s.striche([(-70, -196, -78, -184), (-34, -146, -40, -130)], hell, 0.8)) + s.linie(a) + s.linie(b)
    v += s.striche([(-78, -150, -66, -146), (-75, -136, -62, -131), (-83, -164, -71, -162), (-69, -120, -57, -117)], K, 0.9)
    kopf = rund([(-76, -222), (-90, -228), (-106, -220), (-120, -204), (-136, -186), (-150, -172), (-153, -160), (-144, -151), (-130, -154), (-118, -166), (-104, -178), (-88, -184), (-74, -196)], True)
    maul = L([(-160, -178), (-140, -176), (-136, -166), (-126, -162), (-122, -146), (-160, -144)])
    blesse = L([(-100, -228), (-112, -222), (-126, -204), (-144, -184), (-136, -182), (-126, -192), (-118, -198), (-108, -212)])
    v += s.koerper(kopf, f, dunkel, 1.8, 0.7, P(blesse, s.c('#E8DCC2')) + P(maul, s.c('#8D6A5E')) + s.striche([(-92, -200, -104, -186), (-84, -204, -92, -192)], dunkel, 1.1))
    v += s.form(ohr(-83), f, 0.8) + s.striche([(-79, -218, -78, -236)], dunkel, 1.4)
    v += P(rund([(-148, -170), (-142, -172), (-141, -166), (-146, -163)], True), K) + s.linie('M-150 -158Q-140 -158 -132 -164', 0.6)
    v += s.form('M-109 -206Q-103 -214 -94 -209Q-98 -201 -106 -202Z', s.c('#E9DDBE'), 0.55) + f'<circle cx="-102" cy="-206.5" r="2.8" fill="{K}"/>' + _lid(s, 'M-110 -207Q-103 -215 -93 -209Q-98 -200 -106 -201Z', f, 1.2) + s.linie('M-113 -210Q-104 -220 -91 -212', 0.8)
    # Halfter mit Messingring
    for d in ('M-134 -188L-120 -164', 'M-126 -177L-80 -198', 'M-96 -224L-82 -190'):
        v += P(tusche(d, 7.6, 1, 0.5), K) + P(tusche(d, 4.2, 1, 0.5), p['lack'])
    v += f'<circle cx="-127" cy="-177" r="5" fill="none" stroke="{K}" stroke-width="5.4"/><circle cx="-127" cy="-177" r="5" fill="none" stroke="{p["messing"]}" stroke-width="2.6"/>'
    return o + teil('wittern', v, 1, um=(-46, -128), name='kopf')


def bock(p, seed):
    """Zottiger Eifelbock mit gedrehten Hörnern und Irokesen. Etwa 190 breit, Blick nach rechts."""
    wuerfeln(seed)
    weiter(526)
    s = Tier(p, 3.4, seed)
    r = s.z.uniform
    f, tief, hell, dunkel = s.c('#9A917C'), s.c('#6A6456'), s.c('#CFC3A4'), s.c('#33323A')
    schwarz, matt, horn, hornton, rille = s.c('#1B191E'), s.c('#5E5C68'), s.c('#CFC09A'), s.c('#94835F'), s.c('#5E5038')

    def lauf(x, farbe, knick):
        """Lauf mit Knie, Fessel und gespaltener Klaue"""
        bein = rund([(x - 11, -52), (x - 7 + knick, -34), (x - 6 + knick, -27), (x - 4, -14), (x - 6, -9), (x + 6, -9), (x + 5, -15), (x + 6 + knick, -27), (x + 8 + knick, -35), (x + 12, -52)], True)
        o = s.koerper(bein, farbe, schatten=1.4, dicht=0.5) + s.striche([(x - 3 + knick, -33, x + 3 + knick, -31), (x - 1, -24, x, -16)], matt, 0.8)
        o += s.form(L([(x - 7, -10), (x, -7), (x - 1, 2), (x - 10, 2)]), schwarz, 0.6) + s.form(L([(x, -7), (x + 7, -10), (x + 10, 2), (x + 1, 2)]), schwarz, 0.6)
        return o + s.form(L([(x - 9, -13), (x - 3, -11), (x, -6), (x + 3, -11), (x + 9, -14), (x + 6, -20), (x - 6, -20)]), farbe, 0.55)

    o = ''.join(lauf(x, mische(dunkel, '#0A0D0D', 0.4), k) for x, k in ((-36, -2), (28, 2))) + ''.join(lauf(x, dunkel, k) for x, k in ((-60, -3), (48, 2)))

    # Fell aus hängenden Locken: unten zuerst, jede Reihe darüber deckt die Ansätze der vorigen
    def locke(x, y, l, w, zug):
        spitze = (x + zug, y + l)
        d = 'M{:.1f} {:.1f}C{:.1f} {:.1f} {:.1f} {:.1f} {:.1f} {:.1f}C{:.1f} {:.1f} {:.1f} {:.1f} {:.1f} {:.1f}Z'.format(
            x - w / 2, y, x - w * 0.8, y + l * 0.45, x - w * 0.15 + zug * 0.2, y + l * 0.7, *spitze, x + w * 0.45 + zug * 0.7, y + l * 0.75, x + w * 0.75, y + l * 0.4, x + w / 2, y - 1)
        schatten = 'M{:.1f} {:.1f}C{:.1f} {:.1f} {:.1f} {:.1f} {:.1f} {:.1f}Q{:.1f} {:.1f} {:.1f} {:.1f}Z'.format(
            x + w / 2, y, x + w * 0.75, y + l * 0.4, x + w * 0.45 + zug * 0.7, y + l * 0.75, *spitze, x + w * 0.2 + zug * 0.3, y + l * 0.55, x + w * 0.1, y)
        return d, schatten

    reihen = [(-56, -74, 64, 27, 14, -9), (-70, -84, 74, 28, 15, -5), (-84, -88, 76, 28, 15, 0), (-98, -85, 72, 28, 15, 6), (-112, -78, 64, 27, 15, 11), (-117, -62, 48, 24, 15, 10)]
    locken = []
    for i, (y, a, b, l, w, bogen) in enumerate(reihen):
        x = a + (i % 2) * 6
        while x < b:
            locken.append((*locke(x + r(-2, 2), y + bogen * ((x + 6) / 75) ** 2 + r(-2, 2), l * r(0.85, 1.25), w * r(0.9, 1.2), r(-9, -2)), i))
            x += w * 0.82
    rumpf = rund([(-90, -84), (-78, -106), (-50, -118), (-10, -122), (30, -119), (62, -108), (78, -88), (74, -62), (50, -50), (0, -46), (-50, -48), (-82, -60)], True)
    schwanz = s.form(rund([(-82, -98), (-98, -108), (-110, -96), (-104, -84), (-108, -74), (-92, -76), (-80, -84)], True), tief, 0.9) + s.striche([(-90, -98, -102, -92), (-90, -90, -101, -81)], f, 1.4)
    rand = ''.join(f'<path d="{d}" fill="{K}" stroke="{K}" stroke-width="5" stroke-linejoin="round"/>' for d in (rumpf, *(d for d, _, _ in locken)))
    fl = schwanz + rand + P(rumpf, tief)
    for d, dunkle, i in locken:
        ton = mische(tief, f, min(1, 0.4 + i * 0.13))
        fl += P(d, ton) + P(dunkle, mische(ton, '#0A0D0D', 0.24)) + s.linie(d, 0.34)
    fl += s.striche([(x + r(-3, 3), y + 3, x - 4 + r(-2, 2), y + 17) for y, a, b in ((-112, -58, 48), (-97, -74, 62), (-81, -80, 66)) for x in range(a, b, 15)], hell, 1.15)
    # Kleine Fundsachen im Fell: ein Blatt, ein Halm
    fl += s.form(rund([(-46, -78), (-39, -86), (-29, -87), (-32, -77), (-40, -73)], True), s.c('#7F8F3A'), 0.5) + s.linie('M-44 -75L-32 -84', 0.4)
    o += teil('atmen', fl, seed * 0.4, um=(0, 0), name='fell')

    # Kopf: hinteres Horn, Irokese, Hals, Bart, Gesicht, Ohr, vorderes Horn
    v = s.koerper(strom([(97, -118), (99, -140), (112, -152), (126, -147), (130, -134)], [16, 15, 12, 8, 1]), mische(horn, '#0A0D0D', 0.3), mische(hornton, '#0A0D0D', 0.3), 1.2, 0.3, s.striche([(91, -130, 107, -128), (96, -147, 108, -138), (110, -158, 112, -145), (124, -154, 121, -143)], rille, 1), k=0.8)
    glut, spitze = p['glut'], s.c('#F2A02C')
    for (x, y), (a, b), w in (((44, -112), (22, -150), 11), ((54, -118), (38, -168), 12), ((64, -121), (58, -180), 13), ((75, -122), (78, -184), 13), ((86, -120), (97, -172), 12)):
        mx, my = (x + a) / 2 - 3, (y + b) / 2
        d = f'M{x - w} {y + 6}Q{mx - w * 0.9:.1f} {my:.1f} {a} {b}Q{mx + w * 1.1:.1f} {my + 4:.1f} {x + w} {y + 4}Z'
        v += s.form(d, glut, 0.75) + P(f'M{x - w * 0.5:.1f} {y}Q{mx - w * 0.3:.1f} {my:.1f} {a} {b + 5}Q{mx + w * 0.2:.1f} {my:.1f} {x} {y}Z', spitze)
    kinn = [(92, -70, 34, 12, 0), (112, -64, 30, 11, 3), (102, -66, 44, 13, 2)]
    for x, y, l, w, zug in kinn:
        d, dunkle = locke(x, y, l, w, zug)
        v += s.form(d, hell, 0.7) + P(dunkle, tief)
    kopf = rund([(50, -104), (60, -120), (78, -128), (94, -125), (104, -114), (114, -99), (127, -85), (136, -76), (136, -67), (129, -61), (117, -60), (104, -62), (90, -68), (76, -70), (60, -76), (50, -88)], True)
    schnauze = rund([(144, -90), (130, -86), (120, -76), (119, -64), (124, -54), (144, -54)], True)
    fellzeichen = [(62, -112, 70, -104), (60, -100, 69, -93), (62, -89, 71, -84), (76, -90, 83, -80), (86, -84, 94, -76), (98, -84, 105, -75), (108, -104, 115, -94)]
    v += s.koerper(kopf, dunkel, mische(dunkel, '#0A0D0D', 0.45), 1.8, 0.5, P(schnauze, s.c('#8D6A66')) + P(rund([(138, -84), (130, -82), (127, -77), (134, -76)], True), s.c('#B08A84')) + s.striche(fellzeichen, matt, 0.95), licht=(0.4, -0.9))
    v += P(rund([(127, -78), (133, -76), (132, -71), (126, -73)], True), K) + s.linie('M134 -65Q124 -64 117 -68Q110 -71 106 -77', 0.6) + s.linie('M106 -77L103 -80', 0.45) + s.linie('M116 -95Q122 -92 125 -87', 0.4)
    # Auge mit waagerechter Pupille, schwere Braue
    auge = rund([(86, -102), (94, -106), (103, -102), (106, -95), (98, -91), (89, -94)], True)
    v += s.form(auge, p['auge'], 0.7) + P('M89 -99.5L103 -98L102.5 -94.8L90 -96Z', K) + P('M91 -103.4L95 -103.8L93.6 -100.8Z', s.c('#FFF6DC')) + _lid(s, auge, dunkel, seed * 0.7)
    v += s.form(rund([(80, -108), (92, -113), (106, -107), (110, -99), (101, -102), (90, -105)], True), mische(dunkel, '#0A0D0D', 0.35), 0.6) + s.linie('M89 -88Q97 -85 104 -89', 0.4)
    # Hängeohr
    ohr = rund([(66, -106), (52, -104), (38, -92), (30, -76), (42, -76), (56, -84), (69, -94)], True)
    v += s.koerper(ohr, dunkel, schatten=1.2, dicht=0.5, k=0.85) + P(rund([(60, -99), (48, -93), (38, -81), (48, -83), (60, -91)], True), s.c('#B98078')) + s.linie('M58 -97Q48 -92 41 -82', 0.4)
    # Gedrehtes Horn mit Wülsten
    bahn = [(84, -117), (78, -142), (56, -157), (30, -150), (15, -128), (20, -104), (40, -94), (56, -103), (55, -117), (44, -120)]
    ringe = [(70, -124, 95, -127), (67, -133, 88, -146), (59, -139, 71, -163), (48, -142, 49, -170), (38, -140, 26, -165), (31, -134, 9, -148), (28, -126, 4, -127), (30, -117, 8, -105), (35, -111, 22, -91), (42, -107, 42, -86), (47, -108, 60, -95)]
    v += s.koerper(strom(bahn, [27, 27, 25, 23, 20, 17, 13, 9, 5, 1]), horn, hornton, 1.6, 0.35, s.striche(ringe, rille, 1.5) + s.striche([(a + 3, b + 1, c + 3, d + 2) for a, b, c, d in ringe[:8]], s.c('#EADDB8'), 0.9))
    # Stirnlocke über dem Hornansatz
    for x, y, l, w, zug in ((72, -126, 22, 11, -5), (92, -127, 18, 10, 4), (82, -129, 25, 12, 2)):
        d, dunkle = locke(x, y, l, w, zug)
        v += s.form(d, f, 0.6) + P(dunkle, tief)
    v += teil('pendeln', ''.join(f'<path d="M125 -68a8 8 0 1 0 9 1" fill="none" stroke="{c}" stroke-width="{b}"/>' for c, b in ((K, 6.5), (p['horn'], 3))), um=(128, -68), d=1, grad=7, name='ring')
    return o + teil('kopf', v, seed * 0.06, um=(58, -88), name='kopf')


def _eulenauge(s, x, y, r, iris, lidfarbe, t):
    kreis = lambda r: rund([(x + math.cos(i * math.pi / 5) * r, y + math.sin(i * math.pi / 5) * r) for i in range(10)], True)
    o = s.form(kreis(r), iris, 0.7) + P(kreis(r * 0.48), K) + P(rund([(x - r * 0.42, y - r * 0.5), (x - r * 0.05, y - r * 0.42), (x - r * 0.2, y - r * 0.12)], True), s.c('#FFF6DC'))
    return o + _lid(s, kreis(r * 1.08), lidfarbe, t)


def uhu(p):
    """Uhu mit Federohren und schlechter Laune; brütet in Eifeler Steinbrüchen. 110 hoch."""
    weiter(54)
    s = Tier(p, 3.2, 3)
    f, tief, hell, creme = s.c('#8A5C36'), s.c('#4B3122'), s.c('#C99A62'), s.c('#E3CFA2')
    o = ''
    # Federohren: gefranste Büschel, schräg nach außen
    for t in (-1, 1):
        ohr = L([(t * x, y) for x, y in ((8, -84), (16, -100), (30, -112), (41, -117), (36, -106), (43, -104), (36, -94), (39, -88), (28, -74))])
        o += teil('ohr', s.koerper(ohr, tief, dicht=0.3, k=0.9) + s.striche([(t * 18, -88, t * 34, -109), (t * 26, -84, t * 36, -98)], hell, 0.9), 1 + t, um=(t * 16, -76), name='federohr')
    leib = rund([(-24, 2), (-38, -14), (-43, -42), (-38, -68), (-27, -86), (0, -92), (27, -86), (38, -68), (43, -42), (38, -14), (24, 2), (0, 8)], True)
    latz = L([(-22, -46), (-24, -32), (-17, -34), (-20, -16), (-12, -20), (-10, -2), (-3, -10), (3, 2), (8, -10), (13, -2), (14, -20), (21, -16), (18, -34), (25, -32), (22, -46)])
    brust = [(x + (4 if j % 2 else 0), y, x + (4 if j % 2 else 0) + s.z.uniform(-1.5, 1.5), y + 11) for j, (y, xs) in enumerate(((-43, (-15, -5, 5, 15)), (-32, (-17, -7, 3, 11)), (-21, (-11, -1, 9)))) for x in xs]
    o += s.koerper(leib, f, tief, 2.4, 0.6, P(latz, hell) + s.striche(brust, tief, 1.3) + s.striche([(-6, -88, -9, -78), (6, -89, 5, -78), (0, -90, -2, -82)], tief, 1.2))
    for t in (-1, 1):
        fluegel = L([(t * x, y) for x, y in ((37, -66), (28, -54), (25, -34), (28, -14), (33, 0), (35, -8), (41, 1), (42, -10), (47, -8), (47, -34), (44, -56))])
        o += s.koerper(fluegel, mische(f, tief, 0.45), tief, 1.2, 0.5, s.striche([(t * 34, -52, t * 32, -38), (t * 40, -44, t * 39, -30), (t * 33, -30, t * 34, -16), (t * 41, -24, t * 41, -11)], hell, 1), k=0.85)
        schleier = L([(t * x, y) for x, y in ((1, -62), (3, -76), (14, -80), (29, -76), (34, -64), (28, -52), (16, -47), (5, -50))])
        o += s.koerper(schleier, creme, hell, 1, 0.3, s.striche([(t * 27, -72, t * 32, -76), (t * 28, -62, t * 34, -61), (t * 24, -54, t * 28, -49), (t * 14, -50, t * 15, -45)], tief, 0.9), k=0.6)
        o += _eulenauge(s, t * 15, -63, 8.6, p['auge'], hell, 0.0)
        o += s.form(L([(t * x, y) for x, y in ((2, -62), (6, -70), (22, -78), (38, -84), (31, -72), (14, -66))]), tief, 0.6)
        for i in (0, 1, 2):
            x = t * 15 + (i - 1) * 6.5
            o += s.form(f'M{n(x - 3)} 1Q{n(x)} -4 {n(x + 3)} 1L{n(x + 0.6)} 13Q{n(x - 3)} 8 {n(x - 3)} 1Z', p['horn'], 0.5)
    return teil('atmen', o + s.form('M-5 -62Q0 -66 5 -62Q6 -52 0 -44Q-6 -52 -5 -62Z', s.c('#4A4540'), 0.65) + s.striche([(-2, -59, -1, -51)], p['horn'], 0.7), um=(0, 8), name='koerper')


def steinkauz(p):
    """Steinkauz, Charaktervogel der Streuobstwiesen; schaut aus der Höhle. Nullpunkt = Unterkante."""
    weiter(6)
    s = Tier(p, 1.65, 6)
    f, tief, hell, creme = s.c('#94683F'), s.c('#5B3D27'), s.c('#D9B988'), s.c('#EEE0BC')
    leib = rund([(-10, 1), (-18, -5), (-21, -17), (-21, -30), (-15, -40), (0, -44), (15, -40), (21, -30), (21, -17), (18, -5), (10, 1), (0, 3)], True)
    latz = L([(-12, -18), (-13, -9), (-9, -10), (-9, -1), (-4, -4), (0, 3), (4, -4), (9, -1), (9, -10), (13, -9), (12, -18)])
    brust = [(-8, -15, -8.5, -8), (-2.5, -14, -3, -7), (3, -14, 3, -7), (8.5, -15, 8.5, -8), (-5.5, -7, -5.5, -1.5), (0, -6, 0, 0), (5.5, -7, 5.5, -1.5)]
    o = s.koerper(leib, f, tief, 2.2, 0.5, P(latz, creme) + s.striche(brust, tief, 1.5) + s.striche([(-6, -41, -7, -36), (0, -42, 0, -37), (6, -41, 7, -36), (-12, -38, -13, -34), (12, -38, 13, -34)], creme, 1.1))
    for t in (-1, 1):
        fluegel = L([(t * x, y) for x, y in ((19, -24), (13, -17), (13, -7), (16, 1), (18, -3), (21, 0), (22, -8), (23, -18))])
        o += s.koerper(fluegel, mische(f, tief, 0.4), tief, 0.8, 0.3, s.striche([(t * 17, -17, t * 16.5, -11), (t * 20, -13, t * 20, -7)], creme, 1.2), k=0.8)
        schleier = L([(t * x, y) for x, y in ((0.5, -24), (1.5, -31), (8, -34), (16, -31), (18, -24), (14, -18), (7, -16.5), (2, -19))])
        o += s.koerper(schleier, creme, hell, 0.8, 0, k=0.55) + _eulenauge(s, t * 8.4, -25, 5.4, p['auge'], hell, 2)
        o += s.form(L([(t * x, y) for x, y in ((0.8, -26), (3, -30), (11, -34), (18.5, -34.5), (15, -30.5), (7, -28.5))]), tief, 0.55)
        for i in (-1, 0, 1):
            o += s.form(f'M{n(t * 6 + i * 3 - 1.4)} -0.500Q{n(t * 6 + i * 3)} -3 {n(t * 6 + i * 3 + 1.4)} -0.500L{n(t * 6 + i * 3)} 4.500Z', p['horn'], 0.4)
    return teil('knicksen', o + s.form('M-2.6 -24Q0 -26 2.6 -24Q3 -19 0 -15Q-3 -19 -2.6 -24Z', s.c('#C9B45E'), 0.55), um=(0, 0), h=6, name='koerper')


def biene(p, x, y, g=1.0):
    s = Tier(p, 1.7, 2)
    gold, tief, fluegel = p['messing'], s.c('#2A2018'), mische(p['nebel'], '#FFFFFF', 0.25)
    hinten, vorn = rund([(-4, -6), (-14, -14), (-18, -27), (-9, -30), (0, -20), (2, -8)], True), rund([(3, -6), (4, -19), (13, -29), (21, -24), (17, -12), (8, -5)], True)
    schwinge = ''.join(P(d, fluegel, 0.78) + s.linie(d, 0.6) for d in (hinten, vorn)) + s.striche([(-2, -9, -12, -25), (-5, -12, -14, -18), (7, -9, 15, -24), (9, -10, 17, -17)], tief, 0.7)
    beine = ''.join(s.linie(d, 0.55) for d in ('M2 7L-1 12L-4 14', 'M6 7L6 13L3 16', 'M10 6L13 11L11 15'))
    leib = rund([(1, -7), (-8, -9), (-17, -6), (-23, 1), (-18, 7), (-8, 9), (1, 7)], True)
    streifen = ''.join(P(L([(a, -12), (a + 4.4, -12), (a + 3, -4), (a + 4.6, 3), (a + 3, 12), (a - 1.5, 12), (a, 4), (a - 1.5, -3)]), tief) for a in (-7, -14.5))
    o = beine + P('M-21 0L-30 3L-21 4Z', K) + s.koerper(leib, gold, mische(gold, '#0A0D0D', 0.4), 1.6, 0.5, streifen + P(L([(-19, -8), (-26, -8), (-26, 10), (-19, 9), (-20.5, 1)]), tief))
    pelz = L([(math.cos(i * math.tau / 22) * (9.6 if i % 2 else 7.6) + 5, math.sin(i * math.tau / 22) * (9.4 if i % 2 else 7.6) - 0.5) for i in range(22)])
    kopf = rund([(12, -6), (18, -6.5), (22, -1), (20, 5), (14, 6), (11, 0)], True)
    o += s.koerper(pelz, s.c('#A8763A'), s.c('#6B4726'), 1.4, 0, s.striche([(1, -5, 0, 1), (6, -6, 5, 0), (10, -3, 9, 3), (4, 1, 3, 6)], s.c('#E0B872'), 1.1), k=0.75)
    o += s.koerper(kopf, tief, dicht=0, k=0.7) + s.form(rund([(15.5, -4), (18.5, -3.5), (19, 0.5), (16.5, 2)], True), s.c('#E9DDBE'), 0.4) + f'<circle cx="17.6" cy="-0.7" r="1.1" fill="{K}"/>' + s.linie('M14.5 -5L20 -3', 0.7) + s.linie('M17 -6Q19 -12 24 -12', 0.55) + s.linie('M19 -5Q23 -9 27 -8', 0.55)
    return bei(x, y, teil('schwirren', o + teil('flattern', schwinge, um=(2, -5), name='fluegel'), (x + y) % 60 / 10, name='biene'), g)


def milan(p):
    """Rotmilan im Segelflug aus der Nähe, kenntlich am gegabelten Schwanz; in der Ferne bleibt er ein Umriss (`metal.milane`)."""
    s = Tier(p, 2.8, 4)
    rost, tief, hell, dunkel = s.c('#A3532C'), s.c('#5E3220'), s.c('#E2CDA0'), s.c('#33282A')
    stoss = L([(-6, 14), (-10, 30), (-21, 50), (-9, 44), (0, 36), (9, 44), (21, 50), (10, 30), (6, 14)])
    o = s.koerper(stoss, rost, tief, 1.4, 0.4, s.striche([(-6, 24, -13, 42), (6, 24, 13, 42), (0, 20, 0, 34)], tief, 1))
    for t in (-1, 1):
        d = L([(t * x, y) for x, y in ((2, -13), (18, -22), (38, -23), (62, -15), (93, 0), (78, -1), (94, 9), (76, 4), (89, 16), (70, 9), (80, 21), (62, 12), (48, 9), (42, 13), (34, 8), (27, 12), (19, 7), (4, 9))])
        fenster = L([(t * x, y) for x, y in ((48, -9), (58, -10), (70, -5), (62, -4), (70, 1), (61, 0), (67, 6), (57, 4), (59, 10), (50, 6), (52, 0), (45, -2))])
        decke = L([(t * x, y) for x, y in ((0, -26), (40, -30), (66, -16), (50, -10), (42, -12), (34, -6), (26, -9), (16, -3), (0, -4))])
        hand = L([(t * x, y) for x, y in ((66, -16), (100, -6), (100, 28), (70, 26), (68, 8), (72, 2))])
        fl = P(fenster, hell) + P(hand, dunkel) + P(decke, rost) + s.striche([(t * 14, -4, t * 12, 5), (t * 24, -3, t * 23, 7), (t * 34, -4, t * 34, 6), (t * 44, -4, t * 45, 6)], tief, 1.1) + s.striche([(t * 20, -17, t * 25, -12), (t * 36, -18, t * 41, -13)], tief, 1)
        o += s.koerper(d, mische(rost, dunkel, 0.45), dunkel, 1.2, 0.3, fl)
    leib = rund([(-8, 14), (-9, -4), (-6, -18), (0, -22), (6, -18), (9, -4), (8, 14), (0, 22)], True)
    o += s.koerper(leib, rost, tief, 1.6, 0.4, s.striche([(-3, -4, -3, 5), (3, -3, 3, 6), (0, 6, 0, 15)], tief, 1.2))
    kopf = rund([(-5, -18), (-6, -26), (0, -32), (6, -26), (5, -18), (0, -15)], True)
    o += s.koerper(kopf, hell, dicht=0, schatten=1, k=0.8, innen=s.striche([(-2, -20, -3, -16), (2, -20, 3, -16)], tief, 0.8)) + s.form('M-2.6 -30Q0 -36 1 -39Q3 -34 2.6 -30Z', p['messing'], 0.5) + ''.join(f'<circle cx="{t * 3}" cy="-26" r="1.3" fill="{K}"/>' for t in (-1, 1))
    return bei(0, 0, teil('gleiten', bei(0, 0, o, 1, -14), x=54, h=18, name='milan'))
