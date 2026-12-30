"""Gemeinschaftsräume der Eifel. Jede Funktion liefert (hinten, vorn): Figuren stehen dazwischen."""

import math

from bewegung import rege
from freihand import *  # noqa: F403
from motive import *  # noqa: F403
from moebel import *  # noqa: F403
from objekte import *  # noqa: F403
from objekte import NACHT, TAG
from raumlicht import *  # noqa: F403
from rock import CI_GOLD, CI_GRUEN, CI_LILA
from raumlicht import K, flaeche_schwarz, schatten, kerben
from steiningen import dorf as steiningen_dorf, einsetzen, hof as bauernhaus, mauritius
from steiningen_szenen import allscheid_innen
from szenen import gestirn, himmel, strahl, zwischen
from vorlagen import vorlage
from zeichnen import *  # noqa: F403
from vulkane import basaltkuppe, vulkan, vulkan_mittel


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
    i = kasten(480, 180, 960, 440, NACHT['schlacke2'], 0)
    i += flaeche([(480, 310), (760, 286), (1100, 320), (1440, 292)], 640, NACHT['schlacke'], 0) + flaeche([(480, 430), (800, 410), (1140, 436), (1440, 414)], 640, NACHT['rauch2'], 0)
    i += kerben((470, 190, 1400, 500), BLUT, 90, 0, (60, 200), (0.8, 2.4), 3)
    z = wuerfel(5)
    i += ''.join(kreis(z.uniform(500, 1420), z.uniform(200, 330), z.choice((1.6, 2.4)), CREME, 0) for _ in range(34))
    i += gestirn(NACHT, 1200, 310, 56)
    i += rege('rauch', pfad(wolke_d([(700, 262), (724, 232), (770, 222), (812, 236), (846, 262), (816, 284), (770, 292), (728, 284)]), GLUT), name='rauch')
    i += rege('rauch', pfad(wolke_d([(742, 292), (752, 268), (774, 260), (796, 270), (806, 294), (775, 306)]), GOLD), 2, name='rauch')
    i += setze(basaltkuppe, 1190, 580, 0.6, 0.9, p=NACHT) + setze(vulkan, 772, 584, 0.66, 0.9, p=NACHT)
    i += flaeche([(480, 548), (700, 566), (960, 540), (1220, 562), (1440, 540)], 640, K)
    i += funken(772, 300, 210, 100, 18, 4)
    return gruppe('leinwand', pfad(d, CREME, 0), gruppe('film', maske(d, i)), pfad(d))


def kino(p):
    """Kinosaal, Blick zur Leinwand. Tag = Saallicht und leere Leinwand, Nacht = der Film läuft."""
    nacht = bool(p['stern'])
    wand, seite, decke, teppich = p['wald'], p['schiefer2'], SCHWARZ, p['schlacke2']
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
        for x, y, q in ((66, 400, 190), (246, 404, 140)):
            waende += kerben((X(x) - q, y - 240, X(x) + q, y + 200), GLUT, 90, 90, (16, 70), (0.8, 2.2), 7 + x, None, 0.55, (X(x), y, q))
        waende += schatten([(X(-20), 730), (X(322), 610)], [(X(322), 724), (X(-20), 932)], (0, -1), 150, 5 + s)
        waende += schatten([(X(-20), 40), (X(322), 176)], [(X(322), 126), (X(-20), -22)], (0, 1), 110, 9 + s)
        waende += setze(lavalampe, X(66), 486, 1.25) + setze(lavalampe, X(246), 474, 0.92)
    o += gruppe('waende', waende)
    # Portal aus Basalt, darüber ein Felssturz mit Lavaborte
    pf = ''
    for s in (-1, 1):
        pf += setze(basaltsaeulen, 960 + s * 560, 704, 1.0, p=p, spiegeln=s > 0, hoehen=(560, 580, 566), glut=False)
    buehne = kasten(420, 160, 1080, 480, K) + film(nacht)
    vh = vorhangbahn(430, 590, 150, 664, 74) + vorhangbahn(1490, 1330, 150, 664, -74)
    sturz = rund([(372, 196), (366, 150), (420, 122), (520, 116), (640, 96), (760, 98), (862, 76), (1060, 74), (1160, 96), (1290, 94), (1400, 118), (1500, 120), (1556, 150), (1548, 196)])
    tropf = [(1548, 196), (1512, 206), (1490, 240), (1462, 204), (1410, 196), (1384, 224), (1350, 194), (1270, 190), (1236, 236), (1204, 192), (1120, 186), (1088, 208),
             (1052, 184), (960, 182), (872, 184), (838, 214), (806, 186), (720, 190), (690, 240), (656, 192), (570, 194), (536, 222), (506, 196), (450, 202), (424, 236), (400, 202), (372, 196)]
    st_d = sturz + rund(tropf).replace('M', 'L', 1) + 'Z'
    lava = pfad(st_d, LAVA, 0) + maske(st_d, pfad(rund([(360, 176), (460, 160), (640, 164), (800, 150), (960, 158), (1130, 150), (1290, 164), (1460, 160), (1560, 176)]) + 'L1560 60H360Z', p['basalt2'], 0.9)
                                     + ''.join(strich(q, 0.7) for q in ([(470, 126), (500, 152)], [(700, 100), (684, 140)], [(1230, 100), (1250, 142)], [(1430, 124), (1410, 150)]))) + pfad(st_d)
    schild = eck([(824, 58), (1098, 54), (1112, 150), (810, 152)], CI_GRUEN, 1.3, 16) + schrift('Kino', 961, 132, 84, CI_GOLD, weite=0.05)
    for i in range(12):
        x = 836 + i * 22.6
        schild += kreis(x, 61 - i * 0.2, 5, GOLD, 0.7) + kreis(x, 145, 5, GOLD, 0.7)
    o += gruppe('buehnenloch', buehne) + gruppe('vorhang', vh) + gruppe('portal', pf, lava) + gruppe('schild', schild)
    # Dunkle Fuge zwischen Wand und Podest, davor Dielen und Lichterleiste
    podest = flaeche_schwarz('M310 708H1610L1644 746H276Z') + dielen((424, 1496), (330, 1590), 602, 706, HOLZ, 15) + kasten(326, 704, 1268, 40, SCHWARZ)
    podest += ''.join(kreis(380 + i * 84, 724, 11, GOLD if nacht else CREME, 0.8, ry=8) for i in range(15))
    boden = eck([(-20, 744), (1940, 744), (1940, 1100), (-20, 1100)], teppich, 1, 2)
    # Schlichter Teppichläufer mit abgesetzter Borte
    gang = pfad('M886 742H1036Q1100 900 1190 1100H728Q822 900 886 742Z', SCHWARZ) + pfad('M900 742H1022Q1080 900 1160 1100H758Q842 900 900 742Z', p['schlacke2'], 0.7)
    gang += pfad('M908 742H1014Q1068 900 1143 1100H775Q854 900 908 742Z', SCHWARZ, 0.5) + kerben((880, 760, 1040, 1080), p['strich'], 46, 0, (24, 90), (0.8, 2.2), 4, None, 0.45)
    boden += kerben((60, 760, 1860, 1080), p['schlacke3'], 160, 0, (30, 120), (0.8, 2.4), 8, None, 0.5)
    boden += schatten([(-20, 800), (330, 792), (960, 770), (1590, 792), (1940, 800)], [(1940, 744), (-20, 744)], (0, 1), 60, 12)
    o += gruppe('boden', boden, gang) + gruppe('podest', podest, maske('M424 602H1496L1590 706H330Z', spiegelung(960, 612, 1000, 86, CREME, 60, 4, 0.35)))
    # Vorn: Sitzreihen, jede Reihe einzeln
    v = ''
    for r, (y, s, m) in enumerate(((872, 0.66, 6), (972, 0.86, 5), (1096, 1.12, 4))):
        reihe = ''
        for s2 in (-1, 1):
            for i in range(m):
                x = 960 + s2 * (150 + r * 34 + (i + 0.5) * 126 * s)
                # Reihe 3 lässt zwei Rollstuhlplätze frei
                if s2 > 0 and r == 2 and i < 2:
                    continue
                reihe += setze(kinosessel, x, y + abs(x - 960) * -0.02, s, 1, nr=m - i if s2 < 0 else m + 1 + i)
        if r == 2:
            platz = eck([(1140, 1018), (1410, 1014), (1450, 1068), (1166, 1072)], BLAU, 1, 8) + rollstuhlzeichen(1292, 1043, 0.92, grund=None)
            reihe = gruppe('rollstuhlplaetze', platz) + reihe
        v += gruppe(f'sitzreihe-{r + 1}', reihe)
    v += gruppe('popcornwagen', setze(popcornwagen, 150, 1064, 1.12))
    return o, v


# --- Dorfgemeinschaftshaus ------------------------------------------------

def dorfgemeinschaftshaus(p):
    """Saal mit Bühne, Durchreiche und Kuchentafel; das Dachtragwerk schlägt aus."""
    wand, seite, decke = p['laden'], p['wald'], p['schiefer2']
    o = kasten(-20, -20, 1960, 1120, wand, 0)
    giebel = [(330, 330), (960, 60), (1590, 330)]
    o += eck([(-20, -20), (1940, -20), (1940, 210), (1590, 330), (960, 60), (330, 330), (-20, 210)], decke, 1, 2)
    for t in (0.3, 0.62):
        o += strich([(330 - 350 * t, 330 - 120 * t), (960, 60 - 80 * t)], 0.7) + strich([(1590 + 350 * t, 330 - 120 * t), (960, 60 - 80 * t)], 0.7)
    boden = dielen((330, 1590), (-420, 2340), 716, 1100, HOLZ2, 22)
    o += gruppe('boden', boden)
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
    boden += kerben((60, 730, 1860, 1080), p['mond2'], 170, 0, (30, 110), (0.8, 2.2), 5, None, 0.35)
    licht = kerben((340, 180, 1580, 700), p['strich'], 150, 90, (16, 60), (0.8, 2.2), 6, None, 0.6)
    dunkel = schatten([(330, 380), (640, 246), (960, 116), (1280, 246), (1590, 380)], [(1590, 330), (960, 60), (330, 330)], (0, 1), 60, 21)
    for s in (-1, 1):
        dunkel += schatten([(960 + s * 550, 340), (960 + s * 556, 716)], [(960 + s * 630, 716), (960 + s * 630, 330)], (-s, 0), 90, 23 + s)
        dunkel += schatten([(960 + s * 980, 780), (960 + s * 630, 660)], [(960 + s * 630, 718), (960 + s * 980, 896)], (0, -1), 90, 26 + s)
    dunkel += schatten([(-20, 940), (330, 738), (1590, 738), (1940, 940)], [(1940, 890), (1590, 712), (330, 712), (-20, 890)], (0, 1), 60, 29)
    o += gruppe('wandlicht', licht) + gruppe('schatten', dunkel).replace('id="schatten"', 'id="raumschatten"') + gruppe('fenster', fen) + vignette(5, 40)
    # Bühne
    bu = eck([(650, 700), (650, 330), (720, 290), (960, 268), (1200, 290), (1270, 330), (1270, 700)], NACHT['schlacke2'], 1, 10)
    bd = eck_d([(650, 700), (650, 330), (720, 290), (960, 268), (1200, 290), (1270, 330), (1270, 700)], 10)
    kulisse = kerben((640, 280, 1240, 560), BLUT, 70, 0, (50, 160), (0.8, 2.4), 3) + gestirn(NACHT, 1040, 404, 62)
    metal.wuerfeln(8)
    kulisse += metal.waldsaum(stil(NACHT), lambda x: 580, 640, 1290, 1040, ((-14, 70, 130, 26), (6, 50, 96, 30)))
    bu += gruppe('kulisse', maske(bd, kulisse))
    bu += dielen((650, 1270), (606, 1314), 572, 658, HOLZ, 11) + vorhangbahn(650, 768, 288, 622, 54, BLUT, BLUT2, 3) + vorhangbahn(1270, 1152, 288, 622, -54, BLUT, BLUT2, 3)
    borte = 'M640 334C700 270 860 252 960 252C1064 252 1222 272 1280 334' + ''.join(f'q{-20 - i % 2 * 3} {34 - i % 3 * 5} {-42.6} {(-9, -7, -5, -3, -2, -1, 0, 0, 1, 2, 3, 5, 7, 9, 0)[i]}' for i in range(15)) + 'Z'
    bu += pfad(borte, BLUT) + kasten(600, 656, 720, 62, HOLZ2, 1, 4) + ''.join(strich([(604 + i * 71, 660), (606 + i * 71, 716)], 0.6) for i in range(1, 10))
    bu += setze(plektrum, 960, 714, 0.48)
    o += gruppe('buehne', bu)
    # Durchreiche mit Getränken. Der Tresen ragt in den Saal, sein Fluchtpunkt ist der der Dielen (960, 393)
    def vor(x, y, k=1.07):
        return 960 + (x - 960) * k, 393 + (y - 393) * k
    kue = kasten(396, 430, 200, 160, '#F2C46A', 1.2) + eck([(596, 430), (596, 590), (584, 583), (584, 430)], HOLZ2, 0.8, 2)
    kue += eck([(398, 484), (584, 484), (578, 492), (396, 492)], HOLZ2, 0.8, 2)
    kue += ''.join(setze(flasche, x, 486, 0.42, farbe=f, form=i % 3) for i, (x, f) in enumerate(((414, 'petrol'), (436, 'rot'), (458, 'gruen'), (480, 'bernstein'), (502, 'klar'), (524, 'braun'), (546, 'petrol'), (568, 'rot'))))
    kue += eck([(396, 583), (584, 583), (596, 590), vor(596, 590), vor(412, 590), (396, 590)], HOLZ, 1.1, 3)
    kue += setze(bierkrug, 416, 597, 0.72) + setze(bierkrug, 458, 598, 0.72) + setze(flasche, 496, 597, 0.6, farbe='gruen', form=1) + setze(flasche, 520, 598, 0.6, farbe='braun', form=2) + setze(bierkrug, 552, 598, 0.72)
    (l, ob), (rr, _), (_, un) = vor(412, 590), vor(596, 590), vor(412, 716)
    kue += eck([(rr, ob + 14), (596, 603), (596, 716), (rr, un)], SCHWARZ, 1, 3) + eck([(l, ob + 14), (rr, ob + 14), (rr, un), (l, un)], HOLZ2, 1, 4) + eck([(l - 6, ob), (rr + 5, ob), (rr + 5, ob + 17), (l - 6, ob + 17)], HOLZ, 1.1, 3)
    kue += eck([(l + 12, ob + 32), (rr - 12, ob + 30), (rr - 14, un - 20), (l + 14, un - 18)], SAMT, 1, 8) + schrift('Getränke', (l + rr) / 2, ob + 82, 38, CREME)
    o += gruppe('durchreiche', kue)
    brett = gruppe('schwarzes-brett', setze(pinnwand, 1424, 500, 0.86))
    s2 = eck([(1700, 392), (1826, 356), (1826, 792), (1700, 728)], HOLZ2, 1.4, 4) + eck([(1714, 408), (1812, 382), (1812, 770), (1714, 724)], HOLZ, 0.9, 4) + kreis(1732, 588, 7, GOLD, 0.8)
    s2 += eck([(1744, 452), (1784, 444), (1784, 552), (1744, 548)], p['fenster'], 1, 3) + strich([(1764, 448), (1764, 550)], 1.2) + strich([(1744, 500), (1784, 498)], 1.2)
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
        for q, sd in (([(330, 700), (372, 640), (322, 580), (366, 520), (320, 460), (360, 400), (326, 350)], 1), ([(400, 330), (470, 282), (500, 306), (580, 222), (620, 246), (700, 172), (760, 184), (840, 118)], 2),
                      ([(352, 480), (420, 430), (440, 380), (520, 340), (548, 290)], 3), ([(330, 360), (290, 330), (262, 340), (236, 300)], 4), ([(840, 130), (880, 150), (900, 190)], 5)):
            tr += ranke([(X(x), y) for x, y in q], sd, 13)
    o += gruppe('tragwerk', tr)
    o += gruppe('wimpel', wimpelkette([(372, 372), (660, 262), (960, 176), (1260, 262), (1548, 372)]))
    dh = setze(spiegelplektrum, 960, 84, 1.05)
    o += gruppe('spiegelplektrum', dh)
    # Vorn: Tafel und Stuhlstapel am Rand, Mitte bleibt frei
    t = setze(stuhl, 120, 960, 1.15) + setze(stuhl, 262, 960, 1.15, farbe=BLUT, dunkel=BLUT2) + setze(stuhl, 404, 960, 1.15, farbe=DUNKEL, dunkel=SCHWARZ)
    t += setze(tafel, 262, 1058, 1.3, b=430) + setze(vulkankuchen, 262, 946, 1.35) + setze(kaffeekanne, 92, 950, 1.15) + setze(kuchen, 440, 948, 1.0, farbe=CREME)
    t += ''.join(setze(tasse, x, y, 1.15, farbe=f) for x, y, f in ((154, 958, CREME), (366, 960, BLUT), (22, 956, CREME)))
    t = standschatten(262, 1058, 480, 26, 3) + t
    stp = standschatten(1740, 1046, 300, 30, 4) + setze(stuhlstapel, 1806, 1030, 1.5, anz=6) + setze(stuhlstapel, 1676, 1054, 1.5, anz=4)
    return o, gruppe('kuchentafel', t) + gruppe('stuhlstapel', stp)


# --- Kneipe ---------------------------------------------------------------

MARKE = '<!--platte-->'

def kneipe(p):
    """Dorfkneipe: Zapfanlage aus Basaltsäulen, Vulkanofen, geschnitzter Hirsch mit Kopfhörern."""
    nacht = bool(p['stern'])
    wand, decke, bod = p['schlacke2'], SCHWARZ, p['stamm']
    o = kasten(-20, -20, 1960, 1120, wand, 0)
    o += gruppe('boden', dielen((-20, 1940), (-700, 2620), 720, 1100, bod, 22))
    # Fachwerk und Täfelung
    fw = kasten(-20, 560, 1960, 160, HOLZ, 1, 2) + ''.join(strich([(30 + i * 62, 566), (32 + i * 62, 716)], 0.6) for i in range(31)) + kasten(-20, 548, 1960, 20, HOLZ2, 1, 3)
    for x in (430, 1496):
        fw += kasten(x, 90, 34, 632, HOLZ2, 1, 4, 7)
    fw += eck([(34, 100), (66, 100), (66, 550), (34, 550)], HOLZ2, 1, 3)
    wl = kerben((-20, 110, 1940, 540), p['schlacke3'], 150, 90, (14, 60), (0.8, 2.2), 6, None, 0.7)
    for x, y, q in ((238, 640, 330), (502, 210, 260), (1424, 210, 260), (1608, 640, 150)):
        wl += kerben((x - q, max(110, y - q), x + q, min(700, y + q)), GLUT, 110, 90, (12, 46), (0.8, 2.2), int(x), None, 0.4, (x, y, q))
    wl += schatten([(-20, 150), (960, 150), (1940, 150)], [(1940, 60), (-20, 60)], (0, 1), 100, 41)
    wl += schatten([(-20, 690), (960, 690), (1940, 690)], [(1940, 722), (-20, 722)], (0, -1), 90, 42) + schatten([(-20, 760), (1940, 760)], [(1940, 716), (-20, 716)], (0, 1), 60, 43)
    o += gruppe('wand', fw, wl, kerben((60, 740, 1860, 1080), p['acker2'], 150, 0, (30, 110), (0.8, 2.2), 9, None, 0.6), spiegelung(238, 780, 420, 130, GLUT, 46, 3, 0.45)) + vignette(7, 0)
    fen = fenster_blick(p, 1586, 220, 250, 270, 5)
    o += gruppe('fenster', fen)
    # Rückbüfett
    reg = kasten(560, 176, 800, 470, HOLZ2, 1.3, 14) + kasten(584, 200, 752, 420, SCHWARZ, 1, 8)
    spiegel = bogen_d(824, 226, 272, 330)
    reg += pfad(spiegel, p['acker2'], 0) + maske(spiegel, pfad('M850 560L1010 200H1070L910 560Z', CREME, 0, extra=' fill-opacity=".45"')) + pfad(spiegel, 'none', 1.2)
    fl = ('petrol', 'braun', 'gruen', 'rot', 'klar', 'schwarz', 'bernstein', 'rum')
    for zeile, y in enumerate((330, 446, 560)):
        for a in (600, 1112):
            for i in range(5):
                reg += setze(flasche, a + 24 + i * 40, y, 1 + 0.09 * ((i * 3 + zeile) % 3), farbe=fl[(i * 3 + zeile * 2 + a) % 8], form=(i + zeile) % 3)
            reg += kasten(a - 8, y, 216, 13, HOLZ, 0.9, 3)
    o += gruppe('regal', reg)
    o += gruppe('geweih', setze(geweih, 960, 398, 0.92))
    # Tresen, rechts abgesenkt
    tr = eck([(500, 590), (1400, 590), (1420, 846), (484, 846)], HOLZ, 1.2, 6) + ''.join(kasten(520 + i * 126, 624, 106, 190, HOLZ2, 0.9, 12) for i in range(7))
    tr += setze(logo, 951, 718, 1, b=88, farbe=CI_GOLD)
    tr += eck([(1404, 690), (1650, 690), (1664, 846), (1414, 846)], HOLZ, 1.2, 6) + kasten(1440, 726, 190, 120, SCHWARZ, 0.9, 8) + setze(regenbogenflagge, 1535, 784, 1, b=136, h=78)
    tr += MARKE + eck([(470, 566), (1424, 566), (1430, 600), (462, 600)], HOLZ, 1.2, 12) + eck([(1396, 668), (1682, 668), (1686, 698), (1396, 698)], HOLZ, 1.2, 10)
    tr += stab([(490, 822), (1410, 822)], 8, GOLD, 0.9)
    tr += setze(zapfanlage, 960, 568, 1, p=p) + ''.join(setze(bierkrug, x, 568, s) for x, s in ((590, 1.0), (648, 1.08), (1150, 1.05), (1352, 1.0)))
    tr += setze(brezelstaender, 1258, 568, 1) + setze(bierkrug, 1490, 670, 1) + setze(kerze, 1594, 670, 1.1) + setze(kerze, 1622, 670, 0.75, v=0.9)
    dkl = schatten([(482, 630), (960, 622), (1420, 630)], [(1422, 600), (470, 600)], (0, 1), 70, 47) + kerben((490, 700, 1410, 830), HOLZ, 60, 90, (14, 50), (0.8, 2), 6, None, 0.7)
    o += gruppe('tresen', standschatten(1070, 850, 900, 30, 5), tr[:tr.index(MARKE)], dkl, tr[tr.index(MARKE) + len(MARKE):])
    o += gruppe('ofen', setze(vulkanofen, 238, 760, 1.12))
    tf = eck([(98, 118), (404, 112), (408, 242), (96, 246)], HOLZ2, 1.2, 6) + eck([(112, 130), (392, 126), (394, 230), (110, 232)], CI_GRUEN, 0.8, 4)
    tf += schrift('Live-Musik', 252, 196, 48, CI_GOLD, -1.5)
    o += gruppe('tafel', tf)
    # Balkendecke
    bd = eck([(-20, -20), (1940, -20), (1940, 78), (-20, 78)], decke, 1, 2) + kasten(-20, 66, 1960, 34, HOLZ2, 1.1, 3, 7)
    for i in range(9):
        x = 40 + i * 230
        bd += eck([(960 + (x - 960) * 1.25 - 26, -20), (960 + (x - 960) * 1.25 + 26, -20), (x + 18, 84), (x - 18, 84)], HOLZ2, 1, 4)
    o += gruppe('decke', bd)
    o += gruppe('hocker', ''.join(setze(barhocker, x, 912, 1.12, farbe=f) for x, f in ((610, SAMT2), (780, DUNKEL), (1100, SAMT2), (1280, DUNKEL))))
    lampen = ''.join(setze(geweihleuchter, x, 84, s, an=True) for x, s in ((502, 0.84), (1424, 0.84)))
    if nacht:
        lampen = lampen
    o += gruppe('leuchter', lampen)
    v = standschatten(1716, 1090, 260, 20, 6) + setze(stammtisch, 1716, 1096, 1.2) + setze(bierkrug, 1624, 948, 1.3) + setze(bierkrug, 1814, 952, 1.3) + setze(brezel, 1720, 948, 1.15)
    return o, gruppe('stammtisch', v)


# --- Draußen --------------------------------------------------------------

def land(p, kante=690, seed=1, mond=(1640, 220, 84), vulkan_x=1700, licht=None):
    """Gemeinsamer Hintergrund: Himmel mit Mond oder fahler Sonne, der Vulkan der Marke, Fichtensaum, Wiese."""
    m = stil(p)
    metal.wuerfeln(40 + seed)
    o = himmel(p, mond=mond)
    o += gruppe('huegel-fern', metal.gelaende([(-20, 590), (260, 540), (620, 580), (1000, 548), (1420, 584), (1700, 536), (1940, 570)], 1080, p['fern'], p['strich'], 120, op=0.5))
    o += gruppe('vulkan-fern', setze(vulkan_mittel, vulkan_x, 660, 0.92, 0.8, p=p))
    k = [(-20, kante - 34), (300, kante - 8), (800, kante - 24), (1300, kante - 4), (1940, kante - 38)]
    o += gruppe('wald', metal.waldsaum(m, zwischen(k), -10, 1935, mond[0], ((-6, 90, 170, 26), (10, 70, 130, 30), (28, 50, 96, 34))))
    o += metal.nebel(p | dict(nebel=p['dampf']), 'nebel', ((500, kante - 18, 1300, 16, 0.3, 34), (1500, kante - 10, 1100, 14, 0.3, 30)))
    return o + gruppe('wiese', metal.gelaende([(-20, kante), (400, kante + 18), (960, kante), (1500, kante + 20), (1940, kante - 4)], 1080, p['wiese2'], p['strich'], 420, op=0.7))


def halme(p, seed, frei=(0, 0), y=(900, 1066), anz=40):
    z = wuerfel(seed)
    o = ''
    for _ in range(anz):
        x, yy = z.uniform(20, 1900), z.uniform(*y)
        if not frei[0] < x < frei[1]:
            o += pfad(f'M{n(x - 9)} {n(yy - 12)}Q{n(x - 3)} {n(yy - 7)} {n(x)} {n(yy)}Q{n(x - 1)} {n(yy - 9)} {n(x + 3)} {n(yy - 17)}M{n(x)} {n(yy)}Q{n(x + 4)} {n(yy - 7)} {n(x + 11)} {n(yy - 10)}', 'none', 0.7)
    return o


def vorn(p, kante, seed=3):
    """Vordergrund als schwarze Wiesenkante mit Halmen im Gegenlicht."""
    metal.wuerfeln(seed)
    g = zwischen(kante)
    o = metal.P(metal.L(metal.kante(kante, 3, 22) + [(1940, 1100), (-20, 1100)]), K)
    d = ''
    for _ in range(420):
        x = metal.U(-20, 1940)
        d += metal.keil((x, g(x) + 10), (x + metal.U(-16, 22), g(x) - metal.U(6, 40)), metal.U(2, 4), metal.U(-0.1, 0.1))
    return o + metal.P(d, K) + metal.gras(stil(p), 150, (0, 1920), (min(b for _, b in kante) + 40, 1090), (12, 40))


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
    """Offene Schutzhütte mit Schwenkgrill; mit Walmdach aus Schiefer."""
    nacht = bool(p['stern'])
    o = land(p, 700, 1, (1640, 200, 84), 210)
    platz = pfad(rund([(330, 868), (460, 800), (760, 772), (1160, 772), (1460, 800), (1600, 866), (1480, 940), (1160, 972), (760, 974), (440, 940)], True), p['acker2'])
    z = wuerfel(12)
    for _ in range(26):
        x, y = z.uniform(430, 1500), z.uniform(800, 950)
        platz += pfad(f'M{n(x)} {n(y)}q{n(z.uniform(8, 20))} {n(z.uniform(-7, 7))} {n(z.uniform(22, 40))} 0', 'none', 0.6)
    platz += spiegelung(960, 800, 900, 150, GLUT, 80, 3, 0.5)
    platz += ''.join(standschatten(x, 900, 170, 24, 5) for x in (468, 1450)) + standschatten(960, 846, 330, 22, 7)
    o += gruppe('platz', platz)
    # Rückseite: Brüstung und hintere Pfosten
    h = eck([(620, 660), (1300, 660), (1306, 790), (612, 790)], HOLZ2, 1, 4) + ''.join(strich([(660 + i * 64, 664), (658 + i * 65, 788)], 0.7) for i in range(10))
    h += eck([(604, 644), (1316, 644), (1318, 668), (602, 668)], HOLZ, 1, 6)
    h += ''.join(eck([(x - 15, 400), (x + 15, 400), (x + 17, 796), (x - 17, 796)], HOLZ2, 1, 4, 7) for x in (640, 860, 1060, 1280))
    # Dachunterseite
    h = eck([(520, 470), (960, 380), (1400, 470), (1300, 520), (620, 520)], SCHWARZ, 1, 3) + h
    h += kerben((620, 672, 1296, 770), GLUT, 150, 90, (12, 50), (0.8, 2.4), 5, None, 0.5, (960, 740, 330))
    o += gruppe('huette-hinten', h)
    # Feuerstelle mit Schwenkgrill
    def schwenk(inhalt):
        return rege('pendeln', inhalt, um=(960, 380), d=6, grad=1.2, name='grill')
    f = schwenk(stab([(960, 380), (960, 560)], 4, METALL, 0.8, 2) + ''.join(stab([(960, 560), (x, 660)], 3, METALL, 0.7, 1) for x in (850, 960, 1070))) + setze(feuer, 960, 806, 1.25)
    f += ''.join(setze(felsbrocken, x, y, s, p=p, spiegeln=i % 2 > 0) for i, (x, y, s) in enumerate(((838, 822, 0.66), (912, 838, 0.7), (1000, 840, 0.72), (1080, 824, 0.66))))
    rost = kreis(960, 664, 126, METALL2, 1.2, ry=22) + ''.join(strich([(960 - v, 664 - 20 * (1 - (v / 126) ** 2) ** 0.5), (960 - v, 664 + 20 * (1 - (v / 126) ** 2) ** 0.5)], 0.6, amp=0) for v in range(-105, 120, 21))
    f += schwenk(rost + ''.join(setze(wurst, x, y, 1, w=w) for x, y, w in ((880, 660, -6), (936, 670, 5), (996, 656, -4), (1044, 668, 8))))
    o += gruppe('schwenkgrill', f)
    # Dach
    d = rund([(356, 470), (470, 410), (600, 332), (720, 246), (806, 176)]) + rund([(806, 176), (900, 170), (1020, 173), (1116, 176)]).replace('M', 'L', 1)
    d += rund([(1116, 176), (1204, 248), (1322, 334), (1452, 412), (1566, 474)]).replace('M', 'L', 1) + rund([(1566, 474), (1360, 494), (960, 502), (560, 496), (356, 470)]).replace('M', 'L', 1) + 'Z'
    reihen = [(212 + i * 48, 960 - (200 + i * 76), 960 + (200 + i * 76)) for i in range(6)]
    schatt = pfad(rund([(1096, 150), (1150, 260), (1220, 380), (1280, 520), (1640, 520), (1600, 150)]) + 'Z', p['schiefer2'], 0) + schatten([(1170, 170), (1260, 290), (1380, 390), (1470, 520)], [(1640, 520), (1600, 150)], (-1, 0.2), 110, 53)
    dach = schuppendach(d, reihen, p['schiefer'], schatt, 62) + eck([(790, 162), (1132, 160), (1138, 186), (784, 188)], p['schiefer2'], 1.1, 7)
    dach += eck([(790, 432), (1130, 428), (1138, 516), (784, 520)], HOLZ, 1.2, 9) + schrift('Grillhütte', 961, 490, 54, CREME)
    pf = ''.join(eck([(x - 22, 480), (x + 22, 480), (x + 25, 868), (x - 25, 868)], HOLZ, 1.1, 5, 8, schatten=[([(x + 7, 470), (x + 40, 470), (x + 40, 880), (x + 9, 880)], HOLZ2)]) for x in (468, 1450))
    pf += ''.join(stab([(x + s * 6, 590), (x + s * 86, 492)], 15, HOLZ2, 1) for x, s in ((468, 1), (1450, -1)))
    pf += ''.join(setze(basaltsaeulen, x, 896, 0.62, p=p, hoehen=(70, 104, 84), glut=False) for x in (468, 1450))
    o += gruppe('dach', pf, dach, setze(plektrum, 960, 420, 1.35))
    o += gruppe('lichterkette', lichterkette([(-20, 430), (380, 472)], nacht) + lichterkette([(1546, 476), (1940, 410)], nacht))
    v = vorn(p, [(-20, 950), (400, 984), (960, 1004), (1500, 982), (1940, 946)]) + halme(p, 4, y=(1010, 1070), anz=26)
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
            f = z.choice((p['basaltkopf'], p['basalt'], p['basalt'], p['schiefer']))
            o += eck([(x + 3, y + 3 + z.uniform(-3, 3)), (x + w - 3, y + 3 + z.uniform(-3, 3)), (x + w - 3 + z.uniform(-5, 3), y + h - 3), (x + 3 + z.uniform(-3, 5), y + h - 3)], f, 0.6, 13, 6)
            x += w
        y += h
        r += 1
    return pfad(d, p['basalt2'], 0) + maske(d, o) + pfad(d, 'none', 1.2)


DACH = '<!--dach-->'


def backhaus(p):
    """Backhaus wie eine Schmiede: Glut hinter Gittern, gemauerter Schornstein."""
    nacht = bool(p['stern'])
    o = land(p, 700, 2, (1610, 190, 84), 330)
    dorf = einsetzen(nacht, bauernhaus, 440, 744, 1.05) + einsetzen(nacht, mauritius, 220, 748, 0.92) + einsetzen(nacht, bauernhaus, 1590, 744, 1.1, True) + einsetzen(nacht, bauernhaus, 1830, 756, 1.25) + setze(laubbaum, 60, 780, 1.5, 0.9, p=p, seed=8) + setze(laubbaum, 1690, 780, 1.4, 0.9, p=p, seed=5)
    o += gruppe('dorf', dorf)
    hof = pfad(rund([(-20, 846), (300, 806), (800, 790), (1300, 796), (1700, 816), (1940, 850)]) + 'L1940 1100H-20Z', p['basalt2'])
    z = wuerfel(7)
    gelegt = []
    for _ in range(260):
        y = z.uniform(866, 1066)
        x, w = z.uniform(0, 1900), 20 + (y - 840) * 0.16
        if any(abs(x - a) < (w + c) * 1.1 and abs(y - b) < (w + c) * 0.44 for a, b, c in gelegt):
            continue
        gelegt.append((x, y, w))
        hof += pfad(rund([(x - w, y), (x - w * 0.5, y - w * 0.4), (x + w * 0.6, y - w * 0.36), (x + w, y + 2), (x + w * 0.4, y + w * 0.36), (x - w * 0.6, y + w * 0.34)], True), z.choice((p['basalt'], p['basalt'], p['schiefer'])), 0.6)
    hof += spiegelung(962, 862, 640, 200, GLUT, 80, 5, 0.5) + standschatten(962, 860, 900, 26, 6)
    o += gruppe('hof', hof)
    # Gemauerter Schornstein mit Abdeckplatte
    ks = setze(rauch, 1216, 134, 1, p=p, hoch=104, b=42, seed=2)
    ks += bruchstein(eck_d([(1172, 156), (1262, 156), (1268, 410), (1166, 410)], 5), 1160, 156, 1275, 410, p, 5, 44)
    ks += schatten([(1240, 170), (1236, 410)], [(1272, 410), (1272, 170)], (-1, 0), 26, 63) + kasten(1156, 134, 122, 26, p['basaltkopf'], 1.1, 6)
    o += gruppe('schornstein', ks)
    # Haus
    wd = 'M566 470Q762 262 962 214Q1164 268 1356 470Q1364 660 1372 850Q960 866 550 850Q560 660 566 470Z'
    b = bruchstein(wd, 540, 210, 1390, 870, p)
    dd = ('M962 128C980 128 1000 140 1040 168C1180 262 1330 392 1452 508C1440 536 1420 546 1398 548C1270 420 1120 300 962 224'
          'C806 300 656 420 524 548C502 546 482 534 470 508C594 390 742 262 884 168C922 140 944 128 962 128Z')
    b += DACH + pfad(dd, p['schiefer'], 0) + maske(dd, pfad('M962 120L1480 520V560H1390L962 224Z', p['schiefer2'], 0) + ''.join(
        pfad(f'M{n(962 + s * (30 + i * 58))} {n(140 + i * 46)}q{s * -16} 40 {s * -2} 84', 'none', 0.7) for s in (-1, 1) for i in range(8))) + pfad(dd, 'none', 1.2)
    dkl = schatten([(1180, 230), (1236, 520), (1216, 870)], [(1420, 870), (1420, 230)], (-1, 0.15), 150, 61) + schatten([(540, 560), (962, 270), (1390, 560)], [(1390, 470), (962, 190), (540, 470)], (0, 1), 90, 62)
    b = b.replace(DACH, maske(wd, dkl) + pfad(wd, 'none', 1.2))
    # Ladeluke mit geschlossenen Holzläden
    b += eck([(872, 352), (1052, 352), (1056, 512), (868, 512)], p['basaltkopf'], 1.1, 6)
    for x in (886, 964):
        b += eck([(x, 366), (x + 74, 366), (x + 74, 502), (x, 502)], HOLZ, 1, 3) + ''.join(strich([(x + q, 370), (x + q, 498)], 0.6) for q in (24, 49))
        b += eck([(x + 4, 392), (x + 70, 392), (x + 70, 406), (x + 4, 406)], HOLZ2, 0.8, 2) + eck([(x + 4, 464), (x + 70, 464), (x + 70, 478), (x + 4, 478)], HOLZ2, 0.8, 2)
    b += kasten(858, 506, 208, 18, p['basalt2'], 1, 4)
    # Ofen mit hochgezogenem Gitter
    b += pfad(bogen_d(752, 560, 420, 292), p['basaltkopf'], 1.2)
    for i in range(9):
        w = math.radians(180 + i * 22.5)
        b += strich([(962 + math.cos(w) * 158, 770 + math.sin(w) * 158), (962 + math.cos(w) * 209, 770 + math.sin(w) * 209)], 0.8)
    md = bogen_d(804, 612, 316, 212)
    glut = pfad(md, '#4A140C', 0) + setze(feuer, 880, 826, 1.5) + setze(feuer, 1040, 826, 1.6, spiegeln=True) + setze(feuer, 962, 830, 1.2)
    glut += ''.join(setze(brot, x, y, s) for x, y, s in ((870, 822, 0.95), (1050, 822, 1.0), (960, 826, 1.1)))
    glut += ''.join(eck([(x - 6, 600), (x + 6, 600), (x + 6, 668), (x - 6, 668)], DUNKEL, 0.8, 1, 2) for x in range(832, 1100, 33))
    glut += kasten(790, 636, 344, 11, DUNKEL, 0.8, 2)
    b += maske(md, glut) + pfad(md, 'none', 1.2) + kasten(732, 822, 460, 28, p['basaltkopf'], 1.1, 9)
    b += eck([(830, 538), (1096, 534), (1102, 602), (826, 606)], HOLZ, 1.2, 9) + schrift('Backhaus', 963, 585, 48, CREME)
    o += gruppe('backhaus', b)
    o += gruppe('holzstapel', setze(holzstapel, 1500, 866, 1.1)) + gruppe('brotschieber', stab([(640, 860), (596, 560)], 11, HOLZ, 1) + eck([(566, 566), (622, 556), (606, 440), (552, 448)], HOLZ, 1, 20))
    v = setze(brottisch, 330, 1050, 1.3) + ''.join(setze(brot, x, y, s, art=a) for x, y, s, a in ((170, 938, 1.1, 0), (276, 938, 1.2, 1), (386, 940, 1.05, 0), (490, 938, 1.1, 1), (226, 896, 1.0, 1), (330, 894, 1.1, 0)))
    return o, gruppe('brottisch', v)


def plakat(x, y, w, farbe, motiv):
    """Verwittertes Konzertplakat, 92 × 124, mit abgerissener Ecke."""
    o = pfad(spitz([(-46, -62), (46, -60), (45, 30), (30, 40), (34, 50), (14, 63), (-45, 61)]), farbe, 0.9)
    if motiv == 'flagge':
        o += setze(regenbogenflagge, 0, -12, 1, b=74, h=50, welle=3) + strich([(-34, 46), (6, 47)], 1.2)
    else:
        o += f'<g transform="translate(0 26)">{setze(plektrum, 0, 6, 0.62)}</g>' + strich([(-34, 46), (10, 46)], 1.2)
    return f'<g transform="translate({x} {y}) rotate({w})">{o}</g>'


# Nachtfarben der Einrichtung, wie TON.nacht in wartehaus.jsx
WARTEHAUS_NACHT = {
    '#3C6B5A': '#1C3F37', '#528572': '#28544A', '#1F3D33': '#0F2420', '#386454': '#1A3A33', '#355F50': '#19372F', '#417262': '#1E443B',
    '#2A4D41': '#142C27', '#6D4F31': '#46331F', '#C79A6C': '#16241F', '#6C6A48': '#22392E', '#454A2E': '#122119', '#F1EBD6': '#A9A48F',
    '#8A6743': '#5A422B', '#A88258': '#73563A', '#4A5257': '#2C3338', '#E0D8BD': '#8F8B78', '#C99B22': '#A8851F', '#8D8774': '#5F5C4F',
    '#7B8385': '#4F5455',
}


def dorftreff(p):
    """Einrichtung mit Wandbild, Bank und Miniaturbühne: Rückwand und Möbel."""
    nacht = bool(p['stern'])
    innen = eck_d([(560, 400), (1280, 400), (1284, 800), (554, 800)], 6)
    metal.wuerfeln(9)
    bild = pfad(innen, NACHT['schlacke2'], 0)
    bild += kerben((880, 420, 1240, 700), BLUT, 60, 0, (40, 130), (0.8, 2.4), 5) + gestirn(NACHT, 1160, 520, 44) + metal.waldsaum(stil(NACHT), lambda x: 780, 890, 1290, 1160, ((-14, 60, 120, 26), (6, 46, 86, 30)))
    bild += kasten(540, 390, 380, 420, p['wald'], 1) + kerben((560, 400, 900, 800), p['strich'], 90, 90, (14, 60), (0.8, 2.2), 4, None, 0.7)
    bild += schatten([(554, 430), (900, 424), (1284, 430)], [(1284, 396), (554, 396)], (0, 1), 60, 71) + plakat(708, 530, -4, SAMT, 'plektrum') + plakat(824, 524, 3, KNOCHEN2, 'flagge')
    bild += schatten([(596, 400), (590, 800)], [(550, 800), (550, 400)], (1, 0), 60, 72)
    wand = gruppe('wandbild', maske(innen, bild)) + pfad(innen)
    # Bühne rechts
    b = dielen((900, 1276), (872, 1330), 752, 800, HOLZ, 8) + kasten(870, 800, 462, 40, HOLZ2, 1.1, 4)
    b += vorhangbahn(900, 968, 404, 776, 30, falten=2) + vorhangbahn(1284, 1214, 404, 776, -30, falten=2)
    borte = 'M888 408H1292' + ''.join(f'q-22 {40 if i % 2 else 32} -40.4 {4 if i in (0, 9) else 0}' for i in range(10)) + 'Z'
    b += pfad(borte, SAMT) + setze(mikrofon, 1092, 780, 1.15) + setze(bassbox, 948, 800, 0.62) + setze(bassbox, 1236, 800, 0.62)
    if nacht:
        b += gruppe('lichtkegel', rege('licht', strahl(1010, 474, -14, 300, 52, GOLD, 0.16), name='strahl') + rege('licht', strahl(1174, 474, 14, 300, 52, CI_LILA, 0.3), 3, name='strahl'))
    b += setze(scheinwerfer, 1010, 446, 0.8, farbe=GOLD, w=-14) + setze(scheinwerfer, 1174, 446, 0.8, farbe='#A45BFF', w=14)
    # Bank links
    bk = ''.join(stab([(x, 744), (x - 3, 826)], 8, METALL2, 1) for x in (708, 832)) + ''.join(eck([(690, y), (850, y - 2), (852, y + 22), (688, y + 24)], f, 1, 7) for y, f in ((620, HOLZ), (656, HOLZ2)))
    bk += ''.join(stab([(x, 612), (x, 744)], 7, METALL2, 0.9) for x in (716, 824)) + eck([(682, 728), (856, 726), (866, 758), (672, 760)], HOLZ, 1.1, 8) + rollstuhlzeichen(616, 600, 1.15)
    return wand, gruppe('bank', bk) + gruppe('minibuehne', b)


def bretterwand(p):
    """Einrichtung aus „Musikwettbewerb“ (film/src/musikwettbewerb/wartehaus.jsx): Bretterwand, Fenster, Fahrplan und lange Bank."""
    return '', vorlage('wartehaus-innen', 'tag', WARTEHAUS_NACHT if p['stern'] else None)


def wartehaeuschen(p, innen=dorftreff):
    """Basaltsäulen, Schieferdach und Schild. innen(p) liefert Rückwand und Einrichtung, dazwischen liegt der Boden."""
    h = standschatten(920, 866, 1000, 28, 8) + eck([(470, 372), (1366, 372), (1372, 860), (462, 860)], p['basalt'], 1.2, 4)
    wand, moebel = innen(p)
    h += wand
    h += eck([(462, 860), (1372, 860), (1284, 798), (554, 798)], p['basaltkopf'], 1, 2)
    h += moebel
    # Pfosten und Dach
    h += ''.join(setze(basaltsaeulen, x, 866, 0.86, p=p, hoehen=(560, 566), glut=False) for x in (506, 1332))
    d = rund([(396, 402), (470, 318), (560, 236), (634, 186)]) + rund([(634, 186), (780, 176), (960, 184), (1120, 174), (1206, 186)]).replace('M', 'L', 1) + rund([(1206, 186), (1290, 250), (1370, 322), (1446, 404)]).replace('M', 'L', 1) + 'Q920 424 396 402Z'
    dach = schuppendach(d, [(222 + i * 38, 590 - i * 44, 1250 + i * 44) for i in range(5)], p['schiefer'], pfad('M1130 160Q1200 280 1240 430H1500V160Z', p['schiefer2'], 0) + schatten([(1190, 170), (1260, 280), (1330, 420)], [(1500, 420), (1500, 170)], (-1, 0.1), 110, 73), 58)
    dach += eck([(716, 226), (1130, 220), (1138, 316), (710, 322)], CI_GRUEN, 1.2, 14) + schrift('Haltestelle', 924, 290, 62, CI_GOLD)
    h += gruppe('dach', dach, eck([(620, 172), (1218, 170), (1224, 196), (614, 198)], p['schiefer2'], 1.1, 7))
    return h


def haltestelle(p):
    """Die Bushaltestelle für die Bibliothek, wie sie in den Filmen steht. Nullpunkt = Mitte vorn am Boden."""
    return f'<g transform="translate(-960 -866)">{wartehaeuschen(p, bretterwand)}{setze(haltestellenschild, 1520, 878, 1.15)}</g>'


def bushaltestelle(p):
    """Wartehäuschen als Dorftreff mit Miniaturbühne, dahinter kommt der Tourbus."""
    nacht = bool(p['stern'])
    o = land(p, 690, 3, (1700, 190, 80), 1740)
    # Die Straße wird zum Horizont hin schmal und verschwindet hinter dem Wartehäuschen
    st = pfad(rund([(-20, 764), (150, 756), (300, 734), (400, 712), (520, 698)]) + 'L' + rund([(520, 703), (420, 726), (330, 762), (190, 806), (-20, 850)])[1:] + 'Z', p['basalt'])
    o += gruppe('baum', setze(laubbaum, 60, 750, 1.4, 0.9, p=p, seed=4)) + gruppe('landstrasse', st) + gruppe('bus', setze(bus, 212, 806, 1.0, an=nacht))
    o += gruppe('dorf', einsetzen(nacht, steiningen_dorf, 1690, 742, 0.72))
    o += gruppe('gehweg', pfad(rund([(-20, 866), (400, 846), (960, 842), (1500, 846), (1940, 862)]) + 'L1940 1000H-20Z', p['basalt']) + ''.join(strich([(40 + i * 160, 856), (10 + i * 164, 966)], 0.6) for i in range(13)))
    h = wartehaeuschen(p)
    o += gruppe('wartehaeuschen', h)
    o += gruppe('lichterkette', lichterkette([(404, 408), (640, 418), (886, 424)], nacht, (GOLD,), 48))
    o += gruppe('haltestellenschild', setze(haltestellenschild, 1520, 908, 1.15))
    o += gruppe('distel', setze(distel, 1424, 900, 1.2))
    # Leitstreifen, Bord und Fahrbahn
    v = eck([(-20, 936), (1940, 936), (1940, 962), (-20, 964)], CREME, 0.8, 1, 2) + ''.join(strich([(6 + i * 30, 940), (4 + i * 30, 960)], 0.5, amp=1) for i in range(65))
    v += eck([(-20, 976), (1940, 976), (1940, 1002), (-20, 1002)], p['basaltkopf'], 1, 1, 4) + ''.join(strich([(90 + i * 148, 978), (88 + i * 148, 1000)], 0.7) for i in range(13))
    v += eck([(-20, 1000), (1940, 1000), (1940, 1100), (-20, 1100)], p['basalt2'], 1, 1, 4) + ''.join(eck([(60 + i * 260, 1048), (210 + i * 260, 1047), (206 + i * 260, 1062), (54 + i * 260, 1063)], CREME, 0, 4) for i in range(8))
    return o, gruppe('strasse', v)


# Diese Teile ruhen in den Räumen: Sie wären als Hintergrund zu unruhig oder kaum zu sehen
RUHIG = ('tuch', 'laub', 'licht', 'aufbau', 'lampe', 'kopfhörer', 'zettel', 'bläschen')

RAEUME = dict(
    kino=(kino, 'Kino'), dorfgemeinschaftshaus=(dorfgemeinschaftshaus, 'Dorfgemeinschaftshaus'), kneipe=(kneipe, 'Kneipe'),
    grillhuette=(grillhuette, 'Grillhütte'), backhaus=(backhaus, 'Backhaus'), bushaltestelle=(bushaltestelle, 'Bushaltestelle'),
    allscheidinnen=(lambda p: allscheid_innen(metal.MNACHT if p['stern'] else metal.MTAG), 'Kapelle bei Allscheid, innen'),
)
# Gegenstände aus den Räumen, auch einzeln in der Bibliothek: (Funktion, Ausschnitt)
RAUMTEILE = {'haltestelle': (haltestelle, (-680, -720, 1430, 760))}
FERTIG = {'allscheidinnen'}  # gezeichnet mit den Farben aus metal.py, die schon abgestimmt sind
