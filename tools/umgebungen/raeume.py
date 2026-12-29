"""Gemeinschaftsräume der Eifel. Jede Funktion liefert (hinten, vorn): Figuren stehen dazwischen."""

import math

from freihand import *  # noqa: F403
from moebel import *  # noqa: F403
from objekte import *  # noqa: F403
from objekte import NACHT, TAG
from szenen import himmel, strahl, vorlagen, wald, wolken, zwischen
from zeichnen import *  # noqa: F403
from vulkane import basaltkuppe, schlackenkegel, vulkan, zwillingsvulkan


def dielen(p1, p2, y1, y2, fuell, anz, flucht=960, linie=0.6):
    """Holzboden mit Dielen, die auf einen Punkt zulaufen."""
    (a, b), (c, d) = p1, p2
    o = eck([(a, y1), (b, y1), (d, y2), (c, y2)], fuell, 1, 2, 3)
    for i in range(1, anz):
        t = i / anz
        o += strich([(a + (b - a) * t, y1), (c + (d - c) * t, y2)], linie, amp=3)
        for v in ((i * 0.37) % 1, (i * 0.37 + 0.52) % 1):
            v = v ** 1.4
            y = y1 + (y2 - y1) * v
            x = a + (b - a) * t + ((c - a) * (1 - t) + (d - b) * t) * v
            w = (b - a) / anz + ((d - c) - (b - a)) / anz * v
            o += strich([(x, y), (x + w, y)], linie, amp=1)
    return o


# --- Kino -----------------------------------------------------------------

def film(nacht):
    """Bild auf der Leinwand: eigene Gruppe, damit sich hier ein echter Film einsetzen lässt."""
    d = 'M498 196Q960 214 1422 196Q1414 400 1422 606Q960 590 498 606Q506 400 498 196Z'
    if not nacht:
        return gruppe('leinwand', pfad(d, CREME, 0), maske(d, pfad('M1180 180Q1230 400 1160 620H1440V180Z', CREME2, 0)), pfad(d))
    i = kasten(480, 180, 960, 440, '#3B1A66', 0)
    i += flaeche([(480, 330), (760, 306), (1100, 340), (1440, 312)], 640, LILA, 0) + flaeche([(480, 440), (800, 420), (1140, 446), (1440, 424)], 640, ROSA, 0)
    z = wuerfel(5)
    i += ''.join(kreis(z.uniform(500, 1420), z.uniform(200, 330), z.choice((1.6, 2.4)), CREME, 0) for _ in range(34))
    i += pfad(herz_d(1210, 306, 96, 10), CREME)
    i += pfad(wolke_d([(700, 262), (724, 232), (770, 222), (812, 236), (846, 262), (816, 284), (770, 292), (728, 284)]), GLUT)
    i += pfad(wolke_d([(742, 292), (752, 268), (774, 260), (796, 270), (806, 294), (775, 306)]), GOLD)
    i += setze(basaltkuppe, 1190, 580, 0.6, 0.9, p=TAG) + setze(vulkan, 772, 580, 0.52, 0.9, p=TAG)
    i += flaeche([(480, 548), (700, 566), (960, 540), (1220, 562), (1440, 540)], 640, '#1B1430')
    i += herzdampf([(640, 300, 30, -14), (900, 262, 36, 12), (596, 246, 22, 10), (960, 330, 22, -10)])
    return gruppe('leinwand', pfad(d, CREME, 0), gruppe('film', maske(d, i)), pfad(d))


def kino(p):
    """Kinosaal, Blick zur Leinwand. Tag = Saallicht und leere Leinwand, Nacht = der Film läuft."""
    nacht = bool(p['stern'])
    wand, seite, decke, teppich = ('#2B1840', '#23143A', '#1B1030', '#3A1030') if nacht else ('#5B3A7E', '#4B2E6B', '#3E2659', '#6E2044')
    o = kasten(-20, -20, 1960, 1120, wand, 0)
    o += eck([(-20, -20), (1940, -20), (1600, 128), (320, 128)], decke, 1, 3)
    # Krateröffnung in der Decke mit Blick in den Himmel
    loch = rund([(690, 46), (780, 16), (960, 8), (1130, 18), (1236, 44), (1150, 80), (980, 92), (780, 82)], True)
    st = ''.join(kreis(x, y, r, CREME, 0) for x, y, r in ((760, 48, 2.4), (840, 30, 1.8), (905, 62, 2.6), (1010, 34, 2), (1090, 58, 2.6), (1160, 40, 1.8), (970, 74, 1.8)))
    o += gruppe('deckenkrater', pfad(loch, p['himmel'][1], 0), maske(loch, st if nacht else pfad(wolke_d([(860, 62), (884, 38), (930, 30), (980, 40), (1006, 62), (930, 74)]), CREME, 0.8)), pfad(loch, 'none', 3), pfad(loch, 'none', 1.6, linie=GLUT))
    waende = ''
    for s in (-1, 1):
        def X(v):
            return 960 + s * (960 - v)
        waende += eck([(X(-20), -20), (X(322), 128), (X(322), 722), (X(-20), 930)], seite, 1, 3)
        # Akustikpaneele in Basaltform
        for i, x in enumerate((26, 122, 210, 288)):
            b = 74 - i * 12
            t1, t2 = x / 322, (x + b) / 322
            def oben(t): return 40 + 118 * t + (24 if i % 2 else 0)
            def unten(t): return 800 - 130 * t - (30 if i % 2 else 0)
            if x + b < 322:
                waende += eck([(X(x), oben(t1)), (X(x + b), oben(t2)), (X(x + b), unten(t2)), (X(x), unten(t1))], wand, 0.8, 8)
        waende += setze(lavalampe, X(66), 486, 1.25) + setze(lavalampe, X(246), 474, 0.92)
    o += gruppe('waende', waende)
    # Portal aus Basalt, darüber ein Felssturz mit Lavaborte
    pf = ''
    for s in (-1, 1):
        pf += setze(basaltsaeulen, 960 + s * 560, 704, 1.0, p=p, spiegeln=s > 0, hoehen=(560, 580, 566), glut=False)
    b1, b2 = '#1B1430', '#2B1840'
    buehne = kasten(420, 160, 1080, 480, b1) + film(nacht)
    vh = vorhangbahn(430, 590, 150, 664, 74) + vorhangbahn(1490, 1330, 150, 664, -74)
    sturz = rund([(372, 196), (366, 150), (420, 122), (520, 116), (640, 96), (760, 98), (862, 76), (1060, 74), (1160, 96), (1290, 94), (1400, 118), (1500, 120), (1556, 150), (1548, 196)])
    tropf = [(1548, 196), (1512, 206), (1490, 240), (1462, 204), (1410, 196), (1384, 224), (1350, 194), (1270, 190), (1236, 236), (1204, 192), (1120, 186), (1088, 208),
             (1052, 184), (960, 182), (872, 184), (838, 214), (806, 186), (720, 190), (690, 240), (656, 192), (570, 194), (536, 222), (506, 196), (450, 202), (424, 236), (400, 202), (372, 196)]
    st_d = sturz + rund(tropf).replace('M', 'L', 1) + 'Z'
    lava = pfad(st_d, LAVA, 0) + maske(st_d, pfad(rund([(360, 176), (460, 160), (640, 164), (800, 150), (960, 158), (1130, 150), (1290, 164), (1460, 160), (1560, 176)]) + 'L1560 60H360Z', p['fels'], 0.9)
                                     + ''.join(strich(q, 0.7) for q in ([(470, 126), (500, 152)], [(700, 100), (684, 140)], [(1230, 100), (1250, 142)], [(1430, 124), (1410, 150)]))) + pfad(st_d)
    schild = eck([(824, 58), (1098, 54), (1112, 150), (810, 152)], ROT, 1.3, 16) + schrift('Kino', 961, 132, 84, CREME, weite=0.05)
    for i in range(12):
        x = 836 + i * 22.6
        schild += kreis(x, 61 - i * 0.2, 5, GOLD, 0.7) + kreis(x, 145, 5, GOLD, 0.7)
    o += gruppe('buehnenloch', buehne) + gruppe('vorhang', vh) + gruppe('portal', pf, lava) + gruppe('schild', schild)
    podest = dielen((400, 1520), (330, 1590), 640, 706, HOLZ, 15) + kasten(326, 704, 1268, 40, SCHWARZ)
    podest += ''.join(kreis(380 + i * 84, 724, 11, GOLD if nacht else CREME, 0.8, ry=8) for i in range(11))
    podest += eck([(1270, 706), (1560, 706), (1760, 792), (1400, 792)], HOLZ2, 1, 3) + strich([(1318, 726), (1600, 728)], 0.6) + strich([(1360, 756), (1668, 758)], 0.6)
    podest += stab([(1564, 704), (1566, 652), (1764, 734), (1764, 792)], 6, METALL, 0.8)
    boden = eck([(-20, 744), (1940, 744), (1940, 1100), (-20, 1100)], teppich, 1, 2)
    gang = pfad(rund([(886, 742), (872, 800), (846, 850), (832, 910), (786, 980), (770, 1040), (728, 1100)]) + 'L' + rund([(1188, 1100), (1156, 1030), (1130, 980), (1092, 910), (1078, 850), (1046, 800), (1036, 742)])[1:] + 'Z', LAVA)
    gang += pfad(rund([(922, 746), (916, 810), (888, 870), (890, 930), (842, 1000), (836, 1100)]) + 'L' + rund([(1080, 1100), (1084, 1010), (1040, 940), (1036, 870), (1004, 810), (1000, 746)])[1:] + 'Z', GLUT, 0)
    o += gruppe('boden', boden, gang) + gruppe('podest', podest)
    if nacht:
        o += gruppe('leinwandlicht', '<path fill="#FFB92E" fill-opacity=".1" d="M500 640H1420L1640 1080H280Z"/>')
    # Vorn: Sitzreihen, jede Reihe einzeln
    v = ''
    for r, (y, s, m) in enumerate(((872, 0.66, 6), (972, 0.86, 5), (1096, 1.12, 4))):
        reihe = ''
        for s2 in (-1, 1):
            for i in range(m):
                x = 960 + s2 * (150 + r * 34 + (i + 0.5) * 126 * s)
                # Reihe 1 lässt die Rampe frei, Reihe 3 zwei Rollstuhlplätze
                if s2 > 0 and (r == 2 and i < 2 or r == 0 and i > 2):
                    continue
                reihe += setze(kinosessel, x, y + abs(x - 960) * -0.02, s, 1, nr=m - i if s2 < 0 else m + 1 + i)
        if r == 2:
            platz = eck([(1140, 1018), (1410, 1014), (1450, 1068), (1166, 1072)], BLAU, 1, 8) + rollstuhlzeichen(1292, 1043, 0.92, grund=None)
            reihe = gruppe('rollstuhlplaetze', platz) + reihe
        v += gruppe(f'sitzreihe-{r + 1}', reihe)
    if nacht:
        v = gruppe('projektorstrahl', '<path fill="#FFF3C9" fill-opacity=".13" d="M940 -20H980L1422 196V606L960 590L498 606V196Z"/>') + v
    v += gruppe('popcornwagen', setze(popcornwagen, 150, 1064, 1.12))
    return o, v


# --- Dorfgemeinschaftshaus ------------------------------------------------

def dorfgemeinschaftshaus(p):
    """Saal mit Bühne, Durchreiche und Kuchentafel; das Dachtragwerk schlägt aus."""
    nacht = bool(p['stern'])
    wand, seite, decke = ('#B08A5E', '#94704A', '#6B4A2E') if nacht else ('#F6E7C4', '#E8D3A6', '#C99A5F')
    o = kasten(-20, -20, 1960, 1120, wand, 0)
    giebel = [(330, 330), (960, 60), (1590, 330)]
    o += eck([(-20, -20), (1940, -20), (1940, 210), (1590, 330), (960, 60), (330, 330), (-20, 210)], decke, 1, 2)
    for t in (0.3, 0.62):
        o += strich([(330 - 350 * t, 330 - 120 * t), (960, 60 - 80 * t)], 0.7) + strich([(1590 + 350 * t, 330 - 120 * t), (960, 60 - 80 * t)], 0.7)
    boden = dielen((330, 1590), (-420, 2340), 716, 1100, '#8A5A30' if nacht else '#C98A48', 22)
    for s in (-1, 1):
        def X(v):
            return 960 + s * (960 - v)
        o += eck([(X(-20), 205), (X(330), 330), (X(330), 716), (X(-20), 895)], seite, 1, 2)
    fen = ''
    for i, (a, b) in enumerate(((22, 128), (178, 262))):
        q = [(a, 292 + a * 0.3), (b, 292 + b * 0.3), (b, 726 - b * 0.44), (a, 726 - a * 0.44)]
        d = eck_d(q, 6, 3)
        fen += ausblick(p, d, a, 300, b - a, 400, 3 + i) + stab(q + [q[0]], 10, HOLZ2, 1, 2)
        fen += stab([((a + b) / 2, 292 + (a + b) * 0.15), ((a + b) / 2, 726 - (a + b) * 0.22)], 6, HOLZ2, 0.8, 2) + stab([(a, 420 + a * 0.12), (b, 420 + b * 0.12)], 6, HOLZ2, 0.8, 2)
    o += gruppe('fenster', fen) + gruppe('boden', boden)
    # Bühne
    bu = eck([(650, 700), (650, 330), (720, 290), (960, 268), (1200, 290), (1270, 330), (1270, 700)], '#3B1A66', 1, 10)
    bd = eck_d([(650, 700), (650, 330), (720, 290), (960, 268), (1200, 290), (1270, 330), (1270, 700)], 10)
    kulisse = kreis(960, 420, 92, GOLD, 0.8) + setze(berg, 960, 600, 1, b=520, h=190, fels=LILA, fels2=LILA2, seed=4)
    bu += gruppe('kulisse', maske(bd, kulisse))
    bu += dielen((650, 1270), (610, 1310), 584, 640, HOLZ, 11) + vorhangbahn(650, 768, 288, 622, 54, TUERKIS, TUERKIS2, 3) + vorhangbahn(1270, 1152, 288, 622, -54, TUERKIS, TUERKIS2, 3)
    borte = 'M640 334C700 270 860 252 960 252C1064 252 1222 272 1280 334' + ''.join(f'q{-20 - i % 2 * 3} {34 - i % 3 * 5} {-42.6} {(-9, -7, -5, -3, -2, -1, 0, 0, 1, 2, 3, 5, 7, 9, 0)[i]}' for i in range(15)) + 'Z'
    bu += pfad(borte, TUERKIS) + kasten(604, 640, 712, 78, HOLZ2, 1, 4) + ''.join(strich([(604 + i * 71, 644), (606 + i * 71, 716)], 0.6) for i in range(1, 10))
    bu += pfad(herz_d(960, 680, 46), ROT)
    ramp = eck([(1314, 640), (1580, 716), (1700, 760), (1330, 760), (1306, 716)], HOLZ, 1, 3) + strich([(1318, 716), (1590, 720)], 0.7)
    ramp += stab([(1318, 640), (1320, 586), (1586, 664), (1588, 716)], 6, METALL, 0.8) + strich([(1450, 624), (1452, 680)], 1.2)
    o += gruppe('buehne', bu, ramp)
    # Durchreiche zur Küche
    kue = kasten(384, 430, 216, 150, '#F2C46A', 1.2) + stab([(398, 482), (590, 480)], 7, HOLZ, 0.8)
    kue += ''.join(setze(tasse, x, 478, 0.8, farbe=f) for x, f in ((420, ROSA), (456, GOLD), (492, TUERKIS), (530, CREME), (566, GLUT)))
    kue += setze(kaffeekanne, 436, 584, 0.82) + setze(kuchen, 520, 584, 0.8) + kasten(368, 578, 248, 18, HOLZ, 1.1) + kasten(380, 596, 224, 122, HOLZ2, 1, 4)
    kue += eck([(398, 618), (588, 614), (584, 696), (402, 698)], ROT, 1, 10) + schrift('Kuchen', 493, 670, 44, CREME)
    o += gruppe('durchreiche', kue)
    brett = gruppe('schwarzes-brett', setze(pinnwand, 1424, 500, 0.86))
    s2 = eck([(1700, 392), (1826, 356), (1826, 792), (1700, 728)], HOLZ2, 1.4, 4) + eck([(1714, 408), (1812, 382), (1812, 770), (1714, 724)], HOLZ, 0.9, 4) + kreis(1732, 588, 7, GOLD, 0.8)
    s2 += pfad(herz_d(1764, 500, 52, -4), p['fenster'])
    o += brett + gruppe('tuer', s2)
    # Tragwerk: gewachsene Stämme statt Balken
    tr = ''
    for s in (-1, 1):
        def X(v):
            return 960 + s * (960 - v)
        st = rund([(X(314), 720), (X(322), 600), (X(312), 470), (X(326), 350)]) + rund([(X(326), 350), (X(440), 292), (X(640), 196), (X(800), 128), (X(966), 56)]).replace('M', 'L', 1)
        st += rund([(X(962), 92), (X(810), 160), (X(650), 232), (X(480), 312), (X(372), 372), (X(360), 480), (X(368), 610), (X(384), 720)]).replace('M', 'L', 1) + 'Z'
        ast = pfad(strom([(X(350), 470), (X(420), 410), (X(500), 336), (X(560), 270)], [24, 20, 16, 14]), HOLZ2)
        ast += pfad(strom([(X(700), 206), (X(770), 236), (X(850), 238)], [16, 10, 3]), HOLZ2)
        tr += ast + pfad(st, HOLZ, 0) + maske(st, pfad(rund([(X(352), 740), (X(344), 560), (X(350), 400), (X(480), 306), (X(700), 206), (X(970), 84)]) + f'L{X(970)} 400L{X(420)} 760Z', HOLZ2, 0)) + pfad(st)
        tr += strich([(X(334), 640), (X(330), 560)], 0.7) + strich([(X(336), 500), (X(342), 440)], 0.7)
        tr += blattwerk(p, [(X(856), 232, 26), (X(560), 256, 30), (X(600), 214, 22), (X(438), 392, 24), (X(334), 344, 40), (X(300), 372, 24), (X(740), 146, 24), (X(716), 164, 18)], 3)
    tr += blattwerk(p, [(930, 66, 30), (990, 64, 32), (960, 84, 26)], 8)
    o += gruppe('tragwerk', tr)
    o += gruppe('wimpel', wimpelkette([(372, 372), (660, 262), (960, 176), (1260, 262), (1548, 372)]))
    dh = setze(discoherz, 960, 90, 1.0)
    if nacht:
        dh = ''.join(strahl(960, 214, w, 1300, 80, f, 0.15) for w, f in ((-58, ROSA), (-36, GOLD), (-13, '#A45BFF'), (13, ROSA), (36, GOLD), (58, '#A45BFF'))) + dh
    o += gruppe('discoherz', dh)
    # Vorn: Tafel und Stuhlstapel am Rand, Mitte bleibt frei
    t = setze(stuhl, 120, 960, 1.15) + setze(stuhl, 262, 960, 1.15, farbe='#D93A1E', dunkel='#A32A14') + setze(stuhl, 404, 960, 1.15, farbe=LILA, dunkel=LILA2)
    t += setze(tafel, 262, 1058, 1.3, b=430) + setze(vulkankuchen, 262, 946, 1.35) + setze(kaffeekanne, 92, 950, 1.15) + setze(kuchen, 440, 948, 1.0, farbe=GOLD)
    t += ''.join(setze(tasse, x, y, 1.15, farbe=f) for x, y, f in ((154, 958, ROSA), (366, 960, TUERKIS), (22, 956, CREME)))
    stp = setze(stuhlstapel, 1806, 1030, 1.5, anz=6) + setze(stuhlstapel, 1676, 1054, 1.5, anz=4)
    return o, gruppe('kuchentafel', t) + gruppe('stuhlstapel', stp)


# --- Kneipe ---------------------------------------------------------------

def kneipe(p):
    """Dorfkneipe: Zapfanlage aus Basaltsäulen, Vulkanofen, geschnitzter Hirsch mit Kopfhörern."""
    nacht = bool(p['stern'])
    wand, decke, bod = ('#A9743F', '#3E2616', '#5B3719') if nacht else ('#EBCB8D', '#7A4E2B', '#A06A38')
    o = kasten(-20, -20, 1960, 1120, wand, 0)
    o += gruppe('boden', dielen((-20, 1940), (-700, 2620), 720, 1100, bod, 22))
    # Fachwerk und Täfelung
    fw = kasten(-20, 560, 1960, 160, HOLZ, 1, 2) + ''.join(strich([(30 + i * 62, 566), (32 + i * 62, 716)], 0.6) for i in range(31)) + kasten(-20, 548, 1960, 20, HOLZ2, 1, 3)
    for x in (430, 1496):
        fw += kasten(x, 90, 34, 632, HOLZ2, 1, 4, 7)
    fw += eck([(34, 100), (66, 100), (66, 550), (34, 550)], HOLZ2, 1, 3)
    o += gruppe('wand', fw)
    fen = fenster_blick(p, 1586, 220, 250, 270, 5)
    o += gruppe('fenster', fen)
    # Rückbüfett
    reg = kasten(560, 176, 800, 470, HOLZ2, 1.3, 14) + kasten(584, 200, 752, 420, '#5B2A1A' if nacht else '#7A3B22', 1, 8)
    spiegel = bogen_d(824, 226, 272, 330)
    reg += pfad(spiegel, '#F2C46A' if nacht else '#CFE3DC', 0) + maske(spiegel, pfad('M850 560L1010 200H1070L910 560Z', CREME, 0, extra=' fill-opacity=".45"')) + pfad(spiegel, 'none', 1.2)
    fl = (TUERKIS, GOLD, '#467F33', ROT, CREME, LILA, GLUT, '#7A4E2B')
    for zeile, y in enumerate((330, 446, 560)):
        for a in (600, 1112):
            for i in range(5):
                reg += setze(flasche, a + 24 + i * 40, y, 1 + 0.09 * ((i * 3 + zeile) % 3), farbe=fl[(i * 3 + zeile * 2 + a) % 8], form=(i + zeile) % 3)
            reg += kasten(a - 8, y, 216, 13, HOLZ, 0.9, 3)
    o += gruppe('regal', reg)
    o += gruppe('hirsch', setze(hirsch, 960, 392, 0.98))
    # Tresen, rechts abgesenkt
    tr = eck([(500, 590), (1400, 590), (1420, 846), (484, 846)], HOLZ, 1.2, 6) + ''.join(kasten(520 + i * 126, 624, 106, 190, HOLZ2, 0.9, 12) for i in range(7))
    tr += ''.join(pfad(herz_d(573 + i * 126, 716, 40, (-5, 4, 0, 6, -4, 3, -6)[i]), HOLZ, 0.8) for i in range(7))
    tr += eck([(1404, 690), (1650, 690), (1664, 846), (1414, 846)], HOLZ, 1.2, 6) + kasten(1440, 726, 190, 120, SCHWARZ, 0.9, 8)
    tr += eck([(470, 566), (1424, 566), (1430, 600), (462, 600)], '#C98A48', 1.2, 12) + eck([(1396, 668), (1682, 668), (1686, 698), (1396, 698)], '#C98A48', 1.2, 10)
    tr += stab([(490, 822), (1410, 822)], 8, GOLD, 0.9)
    tr += setze(zapfanlage, 960, 568, 1, p=p) + ''.join(setze(bierkrug, x, 568, s) for x, s in ((590, 1.0), (648, 1.08), (1150, 1.05), (1352, 1.0)))
    tr += setze(brezelstaender, 1258, 568, 1) + setze(bierkrug, 1490, 670, 1) + setze(blumentopf, 1600, 670, 0.9, p=p)
    o += gruppe('tresen', tr)
    o += gruppe('ofen', setze(vulkanofen, 238, 760, 1.12))
    tf = eck([(98, 118), (404, 112), (408, 242), (96, 246)], HOLZ2, 1.2, 6) + eck([(112, 130), (392, 126), (394, 230), (110, 232)], '#2B3530', 0.8, 4)
    tf += schrift('Live-Musik', 252, 196, 48, CREME, -1.5) + pfad(herz_d(252, 216, 14), ROSA, 0)
    o += gruppe('tafel', tf)
    # Balkendecke
    bd = eck([(-20, -20), (1940, -20), (1940, 78), (-20, 78)], decke, 1, 2) + kasten(-20, 66, 1960, 34, HOLZ2, 1.1, 3, 7)
    for i in range(9):
        x = 40 + i * 230
        bd += eck([(960 + (x - 960) * 1.25 - 26, -20), (960 + (x - 960) * 1.25 + 26, -20), (x + 18, 84), (x - 18, 84)], HOLZ2, 1, 4)
    o += gruppe('decke', bd)
    o += gruppe('hocker', ''.join(setze(barhocker, x, 912, 1.12, farbe=f) for x, f in ((610, ROT), (780, TUERKIS), (1100, GOLD), (1280, LILA))))
    lampen = ''.join(setze(geweihleuchter, x, 84, s, an=True) for x, s in ((502, 0.84), (1424, 0.84)))
    if nacht:
        lampen = ''.join(schein(x, 200, 210, GOLD, 0.1) for x in (502, 1424)) + schein(238, 640, 230, GLUT, 0.12) + lampen
    o += gruppe('leuchter', lampen)
    v = setze(stammtisch, 1716, 1096, 1.2) + setze(bierkrug, 1624, 948, 1.3) + setze(bierkrug, 1814, 952, 1.3) + setze(brezel, 1720, 948, 1.15)
    return o, gruppe('stammtisch', v)


# --- Draußen --------------------------------------------------------------

def land(p, kante=690, seed=1):
    """Gemeinsamer Hintergrund: Himmel, ferner Vulkan, Wald, Wiese."""
    nacht = bool(p['stern'])
    o = himmel(p) + ('' if nacht else wolken(p))
    o += gruppe('huegel-fern', flaeche([(-20, 560), (260, 512), (620, 556), (1000, 520), (1420, 560), (1700, 510), (1940, 548)], 1080, p['fern'], 0.7))
    x, fn, g = ((250, schlackenkegel, 0.8), (1690, vulkan, 0.62), (340, zwillingsvulkan, 0.72))[seed % 3]
    o += gruppe('vulkan-fern', setze(fn, x, 650, g, 0.9, p=p))
    k = [(-20, kante - 60), (300, kante - 30), (800, kante - 50), (1300, kante - 26), (1940, kante - 64)]
    g = zwischen(k)
    o += gruppe('wald', flaeche(k, 1080, p['wiese2'], 0.8), wald(p, (-10, 1935, lambda x: g(x) - 6), 40 + seed, 34, (70, 120), 0.3), wald(p, (-10, 1935, lambda x: g(x) + 18), 50 + seed, 40, (90, 140), 0.45))
    return vorlagen() + o + gruppe('wiese', flaeche([(-20, kante), (400, kante + 18), (960, kante), (1500, kante + 20), (1940, kante - 4)], 1080, p['wiese'], 0.9))


def halme(p, seed, frei=(0, 0), y=(900, 1066), anz=40):
    z = wuerfel(seed)
    o = ''
    for _ in range(anz):
        x, yy = z.uniform(20, 1900), z.uniform(*y)
        if not frei[0] < x < frei[1]:
            o += pfad(f'M{n(x - 9)} {n(yy - 12)}Q{n(x - 3)} {n(yy - 7)} {n(x)} {n(yy)}Q{n(x - 1)} {n(yy - 9)} {n(x + 3)} {n(yy - 17)}M{n(x)} {n(yy)}Q{n(x + 4)} {n(yy - 7)} {n(x + 11)} {n(yy - 10)}', 'none', 0.7)
            if z.random() < 0.3:
                o += kreis(x + 14, yy - 13, 4.5, z.choice((CREME, GOLD, ROSA)), 0.7)
    return o


def schuppendach(d, reihen, fuell, dunkel, breite=54):
    """Schieferdach: unregelmäßige Schuppen; reihen = Liste (y, x1, x2)."""
    o = ''
    for i, (y, a, b) in enumerate(reihen):
        m = max(3, round((b - a) / breite))
        w = (b - a) / m
        zug = f'M{n(a)} {n(y)}' + ''.join(f'q{n(w * (0.45 + (i + j) % 3 * 0.05))} {n(17 + (i * 5 + j * 3) % 7)} {n(w)} 0' for j in range(m))
        o += pfad(zug, 'none', 0.7)
    return pfad(d, fuell, 0) + maske(d, dunkel + o) + pfad(d, 'none', 1.2)


def grillhuette(p):
    """Offene Schutzhütte mit Schwenkgrill; das Dach ist ein kleiner Vulkan mit Rauchabzug."""
    nacht = bool(p['stern'])
    o = land(p, 700, 1)
    platz = pfad(rund([(330, 868), (460, 800), (760, 772), (1160, 772), (1460, 800), (1600, 866), (1480, 940), (1160, 972), (760, 974), (440, 940)], True), p['weg'])
    z = wuerfel(12)
    for _ in range(26):
        x, y = z.uniform(430, 1500), z.uniform(800, 950)
        platz += pfad(f'M{n(x)} {n(y)}q{n(z.uniform(8, 20))} {n(z.uniform(-7, 7))} {n(z.uniform(22, 40))} 0', 'none', 0.6)
    o += gruppe('platz', platz)
    # Rückseite: Brüstung und hintere Pfosten
    h = eck([(620, 660), (1300, 660), (1306, 790), (612, 790)], HOLZ2, 1, 4) + ''.join(strich([(660 + i * 64, 664), (658 + i * 65, 788)], 0.7) for i in range(10))
    h += eck([(604, 644), (1316, 644), (1318, 668), (602, 668)], HOLZ, 1, 6)
    h += ''.join(eck([(x - 15, 400), (x + 15, 400), (x + 17, 796), (x - 17, 796)], HOLZ2, 1, 4, 7) for x in (640, 860, 1060, 1280))
    # Dachunterseite
    h = eck([(520, 470), (960, 380), (1400, 470), (1300, 520), (620, 520)], '#3E2616' if nacht else '#5B3719', 1, 3) + h
    o += gruppe('huette-hinten', h)
    # Feuerstelle mit Schwenkgrill
    f = (schein(960, 760, 300, GLUT, 0.13) if nacht else '') + stab([(960, 380), (960, 560)], 4, METALL, 0.8, 2)
    f += ''.join(stab([(960, 560), (x, 660)], 3, METALL, 0.7, 1) for x in (850, 960, 1070)) + setze(feuer, 960, 806, 1.25)
    f += ''.join(setze(felsbrocken, x, y, s, p=p, spiegeln=i % 2 > 0) for i, (x, y, s) in enumerate(((838, 822, 0.66), (912, 838, 0.7), (1000, 840, 0.72), (1080, 824, 0.66))))
    f += kreis(960, 664, 126, METALL2, 1.2, ry=22) + ''.join(strich([(960 - v, 664 - 20 * (1 - (v / 126) ** 2) ** 0.5), (960 - v, 664 + 20 * (1 - (v / 126) ** 2) ** 0.5)], 0.6, amp=0) for v in range(-105, 120, 21))
    f += ''.join(setze(wurst, x, y, 1, w=w) for x, y, w in ((880, 660, -6), (936, 670, 5), (996, 656, -4), (1044, 668, 8)))
    o += gruppe('schwenkgrill', f)
    # Dach
    d = rund([(356, 470), (480, 424), (600, 366), (706, 286), (786, 204), (838, 116), (862, 84)]) + rund([(862, 84), (902, 94), (950, 82), (1010, 96), (1058, 82)]).replace('M', 'L', 1)
    d += rund([(1058, 82), (1086, 124), (1140, 210), (1222, 294), (1330, 370), (1450, 430), (1566, 474)]).replace('M', 'L', 1) + rund([(1566, 474), (1360, 494), (960, 502), (560, 496), (356, 470)]).replace('M', 'L', 1) + 'Z'
    reihen = [(150 + i * 54, 960 - (120 + i * 78 + i * i * 5), 960 + (130 + i * 76 + i * i * 5)) for i in range(7)]
    schatt = pfad(rund([(1000, 60), (1040, 200), (1130, 330), (1190, 520), (1640, 520), (1600, 60)]) + 'Z', p['fels2'], 0)
    lava = ''.join(pfad(strom(a, b), LAVA, 0.8) + pfad(strom(a[:-1], [w * 0.36 for w in b[:-1]]), GLUT, 0) for a, b in (
        ([(890, 90), (850, 180), (786, 250), (760, 330), (670, 392), (640, 440)], [36, 30, 24, 22, 14, 3]), ([(950, 90), (968, 180), (940, 260), (956, 330)], [34, 24, 18, 3]),
        ([(1030, 90), (1068, 170), (1130, 240), (1150, 320), (1240, 380), (1270, 430)], [36, 30, 24, 20, 14, 3])))
    lava += pfad(rund([(830, 60), (838, 130), (866, 158), (890, 134), (924, 166), (956, 138), (990, 168), (1024, 134), (1052, 156), (1086, 128), (1090, 60)]) + 'Z', LAVA, 0.8)
    dach = setze(rauch, 960, 92, 1, p=p, hoch=84, b=46) + schuppendach(d, reihen, p['fels'], schatt, 62) + maske(d, lava) + pfad(d, 'none', 1.2)
    dach += eck([(790, 432), (1130, 428), (1138, 516), (784, 520)], HOLZ, 1.2, 9) + schrift('Grillhütte', 961, 490, 54, CREME)
    pf = ''.join(eck([(x - 22, 480), (x + 22, 480), (x + 25, 868), (x - 25, 868)], HOLZ, 1.1, 5, 8, schatten=[([(x + 7, 470), (x + 40, 470), (x + 40, 880), (x + 9, 880)], HOLZ2)]) for x in (468, 1450))
    pf += ''.join(stab([(x + s * 6, 590), (x + s * 86, 492)], 15, HOLZ2, 1) for x, s in ((468, 1), (1450, -1)))
    pf += ''.join(setze(basaltsaeulen, x, 896, 0.62, p=p, hoehen=(70, 104, 84), glut=False) for x in (468, 1450))
    o += gruppe('dach', pf, dach, setze(herzen, 960, 104, 0.7, auswahl=[(-190, -60, 40, -16, ROT), (190, -80, 44, 14, ROSA), (-290, 20, 28, 12, GLUT), (300, 30, 30, -12, ROT)]))
    o += gruppe('lichterkette', lichterkette([(-20, 430), (380, 472)], nacht) + lichterkette([(1546, 476), (1940, 410)], nacht))
    v = flaeche([(-20, 950), (400, 984), (960, 1000), (1500, 982), (1940, 946)], 1100, p['wiese'], 0.9) + halme(p, 4, y=(1010, 1070), anz=26)
    v = gruppe('wiese-vorn', v)
    v += gruppe('sitzgruppe', setze(baumbank, 250, 1010, 1.3) + setze(holzstapel, 1690, 1000, 1.25))
    return o, v


def bruchstein(d, x1, y1, x2, y2, p, seed=3, g=62):
    """Mauer aus Bruchstein mit wechselnden Steingrößen."""
    z = wuerfel(seed)
    o, y, r = '', y1, 0
    while y < y2:
        h = g * z.uniform(0.6, 0.85)
        x = x1 - z.uniform(0, g)
        while x < x2:
            w = g * z.uniform(0.8, 1.7)
            f = z.choice((p['basaltkopf'], p['basalt'], p['basalt'], p['putz2']))
            o += eck([(x + 3, y + 3 + z.uniform(-3, 3)), (x + w - 3, y + 3 + z.uniform(-3, 3)), (x + w - 3 + z.uniform(-5, 3), y + h - 3), (x + 3 + z.uniform(-3, 5), y + h - 3)], f, 0.6, 13, 6)
            x += w
        y += h
        r += 1
    return pfad(d, p['basalt2'], 0) + maske(d, o) + pfad(d, 'none', 1.2)


def backhaus(p):
    """Backhaus mit Gesicht: Der Ofen ist der Mund, im Schornstein brodelt es."""
    nacht = bool(p['stern'])
    o = land(p, 700, 2)
    dorf = setze(kirche, 210, 742, 1.15, 0.9, p=p) + setze(haus, 420, 748, 0.9, 0.9, p=p) + setze(haus, 1560, 744, 1.0, 0.9, p=p, spiegeln=True) + setze(haus, 1800, 756, 1.15, 0.9, p=p) + setze(laubbaum, 60, 770, 1.3, 0.9, p=p, seed=8) + setze(laubbaum, 1690, 766, 1.1, 0.9, p=p, seed=5)
    o += gruppe('dorf', dorf)
    hof = pfad(rund([(-20, 846), (300, 806), (800, 790), (1300, 796), (1700, 816), (1940, 850)]) + 'L1940 1100H-20Z', p['weg'])
    z = wuerfel(7)
    gelegt = []
    for _ in range(260):
        y = z.uniform(866, 1066)
        x, w = z.uniform(0, 1900), 20 + (y - 840) * 0.16
        if any(abs(x - a) < (w + c) * 1.1 and abs(y - b) < (w + c) * 0.44 for a, b, c in gelegt):
            continue
        gelegt.append((x, y, w))
        hof += pfad(rund([(x - w, y), (x - w * 0.5, y - w * 0.4), (x + w * 0.6, y - w * 0.36), (x + w, y + 2), (x + w * 0.4, y + w * 0.36), (x - w * 0.6, y + w * 0.34)], True), z.choice((p['putz2'], p['putz2'], p['basaltkopf'])), 0.6)
    o += gruppe('hof', hof)
    # Schornstein als Krater
    ks = setze(rauch, 1216, 96, 1, p=p, hoch=90, b=50, seed=2) + pfad(rund([(1120, 400), (1146, 260), (1168, 160), (1180, 108)]) + rund([(1180, 108), (1206, 98), (1230, 110), (1256, 100)]).replace('M', 'L', 1) + rund([(1256, 100), (1272, 170), (1290, 270), (1322, 400)]).replace('M', 'L', 1) + 'Z', p['fels'])
    ks += pfad(strom([(1246, 130), (1254, 210), (1244, 260), (1262, 320)], [16, 14, 12, 3]), LAVA, 0.8)
    ks += pfad(rund([(1178, 106), (1206, 98), (1230, 110), (1258, 100), (1268, 146), (1254, 170), (1240, 150), (1224, 206), (1206, 152), (1188, 184), (1170, 150)], True), LAVA, 0.9)
    o += gruppe('schornstein', ks, setze(herzen, 1216, 80, 0.62, auswahl=[(-150, 30, 40, -16, ROT), (150, 20, 46, 14, ROSA), (-240, 110, 28, 12, GLUT), (250, 120, 30, -12, ROT)]))
    # Haus
    wd = 'M566 470Q762 262 962 214Q1164 268 1356 470Q1364 660 1372 850Q960 866 550 850Q560 660 566 470Z'
    b = bruchstein(wd, 540, 210, 1390, 870, p)
    dd = ('M962 128C980 128 1000 140 1040 168C1180 262 1330 392 1452 508C1440 536 1420 546 1398 548C1270 420 1120 300 962 224'
          'C806 300 656 420 524 548C502 546 482 534 470 508C594 390 742 262 884 168C922 140 944 128 962 128Z')
    b += pfad(dd, p['schiefer'], 0) + maske(dd, pfad('M962 120L1480 520V560H1390L962 224Z', p['schiefer2'], 0) + ''.join(
        pfad(f'M{n(962 + s * (30 + i * 58))} {n(140 + i * 46)}q{s * -16} 40 {s * -2} 84', 'none', 0.7) for s in (-1, 1) for i in range(8))) + pfad(dd, 'none', 1.2)
    # Augen
    for x, s in ((800, 1), (1124, -1)):
        fd = bogen_d(x - 46, 396, 92, 108)
        b += pfad(bogen_d(x - 62, 378, 124, 134), p['putz2']) + pfad(fd, GOLD if nacht else CREME, 0) + maske(fd, kreis(x + s * 8, 466, 22, SCHWARZ, 0) + kreis(x + s * 8 + 8, 456, 7, CREME, 0) + pfad(f'M{x - 60} 380H{x + 60}V{434 + s * 6}Q{x} {422} {x - 60} {434 - s * 6}Z', HOLZ, 0.9)) + pfad(fd)
        b += kasten(x - 72, 506, 144, 18, HOLZ2, 1, 6)
    # Mund
    b += pfad(bogen_d(752, 560, 420, 292), p['putz2'], 1.2)
    for i in range(9):
        w = math.radians(180 + i * 22.5)
        b += strich([(962 + math.cos(w) * 158, 770 + math.sin(w) * 158), (962 + math.cos(w) * 209, 770 + math.sin(w) * 209)], 0.8)
    md = bogen_d(804, 612, 316, 212)
    glut = pfad(md, '#4A140C', 0) + setze(feuer, 880, 826, 1.5) + setze(feuer, 1040, 826, 1.6, spiegeln=True) + setze(feuer, 962, 830, 1.2)
    glut += ''.join(setze(brot, x, y, s) for x, y, s in ((870, 822, 0.95), (1050, 822, 1.0), (960, 826, 1.1)))
    b += maske(md, glut) + pfad(md, 'none', 1.2) + kasten(732, 822, 460, 28, p['basaltkopf'], 1.1, 9)
    b += eck([(830, 538), (1096, 534), (1102, 602), (826, 606)], HOLZ, 1.2, 9) + schrift('Backhaus', 963, 585, 48, CREME)
    if nacht:
        b += schein(962, 740, 300, GLUT, 0.12)
    o += gruppe('backhaus', b)
    o += gruppe('holzstapel', setze(holzstapel, 1500, 866, 1.1)) + gruppe('brotschieber', stab([(640, 860), (596, 560)], 11, HOLZ, 1) + eck([(566, 566), (622, 556), (606, 440), (552, 448)], HOLZ, 1, 20))
    v = setze(brottisch, 330, 1050, 1.3) + ''.join(setze(brot, x, y, s, art=a) for x, y, s, a in ((170, 938, 1.1, 0), (276, 938, 1.2, 1), (386, 940, 1.05, 0), (490, 938, 1.1, 1), (226, 896, 1.0, 1), (330, 894, 1.1, 0)))
    return o, gruppe('brottisch', v)


def bushaltestelle(p):
    """Wartehäuschen als Dorftreff mit Miniaturbühne; der Bus kommt mit einem Lächeln."""
    nacht = bool(p['stern'])
    o = land(p, 690, 1)
    st = pfad(rund([(-20, 756), (150, 744), (300, 720), (392, 694), (410, 672)]) + 'L' + rund([(434, 672), (440, 700), (380, 744), (250, 790), (-20, 836)])[1:] + 'Z', p['basalt'])
    o += gruppe('landstrasse', st) + gruppe('bus', setze(bus, 212, 806, 1.0, an=nacht))
    o += gruppe('dorf', setze(haus, 1610, 736, 0.95, 0.9, p=p) + setze(kapelle, 1810, 750, 0.9, 0.9, p=p, spiegeln=True) + setze(laubbaum, 1490, 752, 1.1, 0.9, p=p, seed=9))
    o += gruppe('gehweg', pfad(rund([(-20, 866), (400, 846), (960, 842), (1500, 846), (1940, 862)]) + 'L1940 1000H-20Z', p['weg']) + ''.join(strich([(40 + i * 160, 856), (10 + i * 164, 966)], 0.6) for i in range(13)))
    # Häuschen
    h = eck([(470, 372), (1366, 372), (1372, 860), (462, 860)], p['putz2'], 1.2, 4)
    innen = eck_d([(560, 400), (1280, 400), (1284, 800), (554, 800)], 6)
    bild = pfad(innen, '#8A4FB0' if nacht else '#F5B95A', 0) + kreis(1130, 510, 60, CREME if nacht else GOLD, 0.8) + setze(berg, 1040, 806, 1, b=560, h=310, fels=LILA, fels2=LILA2, seed=9)
    bild += flaeche([(540, 700), (760, 740), (1000, 716), (1300, 750)], 820, p['laub'], 0.8)
    h += gruppe('wandbild', maske(innen, bild)) + pfad(innen)
    h += eck([(462, 860), (1372, 860), (1284, 798), (554, 798)], p['basaltkopf'], 1, 2)
    # Bühne rechts
    b = dielen((900, 1276), (872, 1330), 752, 800, HOLZ, 8) + kasten(870, 800, 462, 40, HOLZ2, 1.1, 4) + pfad(herz_d(1101, 821, 26), ROT, 0.8)
    b += vorhangbahn(900, 968, 404, 776, 30, falten=2) + vorhangbahn(1284, 1214, 404, 776, -30, falten=2)
    borte = 'M888 408H1292' + ''.join(f'q-22 {40 if i % 2 else 32} -40.4 {4 if i in (0, 9) else 0}' for i in range(10)) + 'Z'
    b += pfad(borte, SAMT) + setze(mikrofon, 1092, 780, 1.15) + setze(bassbox, 948, 800, 0.62) + setze(bassbox, 1236, 800, 0.62)
    if nacht:
        b += strahl(1010, 474, -14, 300, 52, GOLD, 0.22) + strahl(1174, 474, 14, 300, 52, ROSA, 0.22)
    b += setze(scheinwerfer, 1010, 446, 0.8, farbe=GOLD, w=-14) + setze(scheinwerfer, 1174, 446, 0.8, farbe=ROSA, w=14)
    # Bank links
    bk = ''.join(stab([(x, 744), (x - 3, 826)], 8, METALL2, 1) for x in (708, 832)) + ''.join(eck([(690, y), (850, y - 2), (852, y + 22), (688, y + 24)], f, 1, 7) for y, f in ((620, HOLZ), (656, HOLZ2)))
    bk += ''.join(stab([(x, 612), (x, 744)], 7, METALL2, 0.9) for x in (716, 824)) + eck([(682, 728), (856, 726), (866, 758), (672, 760)], HOLZ, 1.1, 8) + rollstuhlzeichen(616, 600, 1.15)
    h += gruppe('bank', bk) + gruppe('minibuehne', b)
    # Pfosten und Dach
    h += ''.join(setze(basaltsaeulen, x, 866, 0.86, p=p, hoehen=(560, 566), glut=False) for x in (506, 1332))
    d = rund([(396, 402), (470, 318), (560, 236), (634, 186)]) + rund([(634, 186), (780, 176), (960, 184), (1120, 174), (1206, 186)]).replace('M', 'L', 1) + rund([(1206, 186), (1290, 250), (1370, 322), (1446, 404)]).replace('M', 'L', 1) + 'Q920 424 396 402Z'
    dach = schuppendach(d, [(222 + i * 38, 590 - i * 44, 1250 + i * 44) for i in range(5)], p['schiefer'], pfad('M1130 160Q1200 280 1240 430H1500V160Z', p['schiefer2'], 0), 58)
    dach += eck([(716, 226), (1130, 220), (1138, 316), (710, 322)], GOLD, 1.2, 14) + schrift('Haltestelle', 924, 290, 62, SCHWARZ)
    h += gruppe('dach', dach, setze(berg, 1010, 184, 1, b=170, h=92, fels=p['fels'], fels2=p['fels2'], seed=3), herzdampf([(1008, 66, 34, -8), (1062, 40, 24, 14), (958, 34, 22, -16)]))
    o += gruppe('wartehaeuschen', h)
    if nacht:
        o += schein(700, 560, 170, GOLD, 0.1)
    o += gruppe('lichterkette', lichterkette([(404, 408), (640, 418), (886, 424)], nacht, BUNT, 48))
    o += gruppe('haltestellenschild', setze(haltestellenschild, 1520, 908, 1.15))
    o += gruppe('blumen', setze(blumentopf, 1424, 896, 1.5, p=p))
    # Leitstreifen, Bord und Fahrbahn
    v = eck([(-20, 936), (1940, 936), (1940, 962), (-20, 964)], CREME, 0.8, 1, 2) + ''.join(strich([(6 + i * 30, 940), (4 + i * 30, 960)], 0.5, amp=1) for i in range(65))
    v += eck([(-20, 976), (1940, 976), (1940, 1002), (-20, 1002)], p['basaltkopf'], 1, 1, 4) + ''.join(strich([(90 + i * 148, 978), (88 + i * 148, 1000)], 0.7) for i in range(13))
    v += eck([(-20, 1000), (1940, 1000), (1940, 1100), (-20, 1100)], p['basalt2'], 1, 1, 4) + ''.join(eck([(60 + i * 260, 1048), (210 + i * 260, 1047), (206 + i * 260, 1062), (54 + i * 260, 1063)], CREME, 0, 4) for i in range(8))
    return o, gruppe('strasse', v)


RAEUME = dict(
    kino=(kino, 'Kino'), dorfgemeinschaftshaus=(dorfgemeinschaftshaus, 'Dorfgemeinschaftshaus'), kneipe=(kneipe, 'Kneipe'),
    grillhuette=(grillhuette, 'Grillhütte'), backhaus=(backhaus, 'Backhaus'), bushaltestelle=(bushaltestelle, 'Bushaltestelle'),
)
