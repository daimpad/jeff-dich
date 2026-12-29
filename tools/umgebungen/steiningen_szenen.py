"""Szenen in Steiningen: Blick auf das Dorf, die Kapelle bei Allscheid und ihr Inneres. Bauten: steiningen.py."""

import math

from bewegung import teil
from metal import K, L, P, U, bei, form, gelaende, gras, himmel, kante, keil, linie, milane, n, nebel, rau, rund, schein, strom, vulkan_fern, waldsaum, wuerfeln
from steiningen import (PUTZ, SANDSTEIN, _t, allscheid, buergerhaus, dorf, fachwerkhaus, friedhof, haltestelle, holzpolter, linde, maeherladen, ortsschild, ruhig, scheune,
                        wappen)
from krumm import feld as verzug, krumm
from wildtiere import pferd
from zeichnen import gruppe


def hecke(p, pts, h=22):
    """Dunkle Heckenreihe zwischen den Weiden."""
    f = linie(pts)
    d, s, x = '', '', pts[0][0]
    while x < pts[-1][0]:
        r = h * U(0.55, 1.1)
        d += rund([(x + r * a, f(x) + r * b) for a, b in ((-1, 0.2), (-0.6, -0.7), (0.1, -1), (0.8, -0.6), (1, 0.2))], True)
        s += keil((x, f(x) - r * 0.7), (x + r * 0.7, f(x) - r * 0.5), 1.2)
        x += r * 0.9
    return P(d, p['wald'][1]) + P(s, p['waldl'], 0.8)


def feldweg(p, mitte, breite, spuren=True):
    """Weg mit zwei Fahrspuren und Grasnarbe."""
    o = form(rau(strom(mitte, breite), 2, 22), p['weg'], 3.6)
    if spuren:
        o += P(strom(mitte[1:], [1, *(b * U(0.18, 0.28) for b in breite[2:])]), p['wiese'], 0.75)
    fx, fb = linie(sorted((b, a) for a, b in mitte)), linie(sorted((y, b) for (_, y), b in zip(mitte, breite)))
    y0, y1 = min(b for _, b in mitte), max(b for _, b in mitte)
    return o + P(''.join(keil((fx(y) + U(-0.42, 0.3) * fb(y), y), (fx(y) + U(-0.2, 0.42) * fb(y), y + U(-2, 2)), U(0.8, 2.2)) for y in [U(y0 + 8, min(1080, y1)) for _ in range(60)]), K, 0.45)


def altbach(p, mitte, breite):
    """Der Altbach als silbernes Wellenband wie im Wappen."""
    silber = '#C9D0C4' if p['zeit'] == 'tag' else '#8FA5A0'
    o = form(rau(strom(mitte, breite), 1.4, 20), p['see'], 3.4) + P(strom(mitte, [b * 0.62 for b in breite]), silber)
    glanz = [keil((x + U(-0.3, 0.1) * b, y + U(-3, 3)), (x + U(0.1, 0.4) * b, y + U(-3, 3)), U(1, 2.4)) for (x, y), b in zip(mitte, breite) for _ in range(5) if not 1600 < x < 1860]  # nicht über dem Ortsschild
    return o, ''.join(teil('treiben', P(''.join(glanz[i::2]), p['see'] if i else '#F1EBD2', 0.8), i * 3, d=6, x=(12, -9)[i], name='wellen') for i in range(2))


def steiningen(p):
    """Steiningen vom Feldweg aus, nach den Luftbildern: Kirche in der Mitte, grüne Kuppen dahinter, Holzstapel am Dorfrand."""
    wuerfeln(1741)
    gx, gy = 1500, 170
    o = himmel(p, gx, gy, 88, 350) + milane(((1180, 150, 1.0), (1090, 200, 0.6), (700, 110, 0.7), (1700, 300, 0.5)))
    o += vulkan_fern(p, 330, 404, 0.62)
    h0 = [(-20, 402), (300, 384), (620, 372), (930, 318), (1180, 312), (1460, 356), (1940, 372)]
    f0 = linie(h0)
    o += gruppe('kuppen', gelaende(h0, 640, p['hang'], p['hangl'], 130), waldsaum(p, f0, 830, 1230, gx, ((4, 30, 52, 13), (14, 34, 60, 16))), hecke(p, [(250, 434), (520, 420), (800, 404)], 13), hecke(p, [(1200, 420), (1500, 398), (1900, 420)], 14))
    h1 = [(-20, 470), (400, 452), (860, 470), (1300, 448), (1940, 474)]
    o += gruppe('weiden', gelaende(h1, 760, p['wiese'], p['wiesel'], 170), hecke(p, [(-20, 512), (240, 500), (420, 508)], 17), hecke(p, [(1500, 500), (1700, 486), (1940, 500)], 17))
    # Das Dorf; die Bauten ruhen, damit die Szene mit wenigen Ebenen auskommt
    h2 = [(-20, 616), (500, 600), (900, 604), (1400, 600), (1940, 622)]
    bau = gelaende(h2, 800, p['wiese'], p['wiesel'], 120)
    bau += bei(900, 604, dorf(p, 1.0)) + bei(212, 622, friedhof(p), 0.62) + bei(1514, 632, buergerhaus(p), 0.56)
    str_ = [(-30, 676), (300, 664), (700, 652), (1100, 652), (1500, 664), (1950, 690)]
    bau += form(strom(str_, [34, 30, 26, 26, 32, 42]), p['stein'], 3.4) + P(''.join(keil((x, linie(str_)(x) - 1), (x + 34, linie(str_)(x + 34) - 1), 1.6) for x in range(0, 1920, 74)), p['horn'], 0.7)
    bau += bei(560, 637, fachwerkhaus(p), 0.7) + bei(1235, 640, haltestelle(p), 0.62) + bei(1792, 656, maeherladen(p), 0.74)
    o += gruppe('dorf', ruhig(bau))
    h3 = [(-20, 728), (380, 712), (800, 690), (1200, 700), (1600, 716), (1940, 730)]
    ws = gelaende(h3, 1100, p['wiese'], p['wiesel'], 400, w=1.15)
    ws += feldweg(p, [(1112, 667), (1098, 688), (1058, 726), (1016, 800), (1002, 910), (930, 1100)], [44, 30, 38, 62, 108, 200])
    bach, glanz = altbach(p, [(1950, 800), (1800, 836), (1660, 826), (1530, 880), (1420, 940), (1330, 948), (1250, 1010), (1210, 1100)], [30, 38, 44, 54, 66, 76, 96, 130])
    ws += ''.join(ruhig(bei(x, y, fn(p), g)) for x, y, fn, g in ((790, 818, scheune, 1.28),)) + bei(1180, 772, holzpolter(p, 300, 66, 3), 0.9) + bei(1490, 780, holzpolter(p, 330, 74, 5), 1)
    ws += ruhig(bei(596, 802, linde(p, 190, 6)))
    o += gruppe('wiese', ws, bach)
    vg = bei(1740, 1016, ortsschild(p), 1.3)
    vg += gras(p, 150, (-10, 840), (1020, 1085), (18, 50)) + gras(p, 120, (1300, 1930), (1030, 1085), (18, 50))
    vg += P(''.join(keil((x, 1090), (x + U(-18, 18), 1090 - U(26, 74)), U(3, 6), U(-0.1, 0.1)) for x in [z for z in (U(-10, 1930) for _ in range(210)) if not 800 < z < 1300]), p['vorn'])
    blumen = ''.join(f'<circle cx="{n(x)}" cy="{n(y)}" r="{n(U(2, 3.6))}" fill="{c}"/>' for x, y, c in [(U(20, 780), U(880, 1050), (p['horn'], p['tierl'], p['auge'])[i % 3]) for i in range(46)])
    return o + gruppe('vordergrund', blumen, vg) + gruppe('bachglanz', glanz) + gruppe('pferde', bei(590, 924, pferd(p), 0.7, spiegeln=True), bei(330, 990, pferd(p), 1.12))


def allscheid_aussen(p):
    """Die Kapelle bei Allscheid an der Landstraße, in der Ferne Steiningen."""
    wuerfeln(1852)
    gx, gy = 1180, 200
    o = himmel(p, gx, gy, 96, 420) + milane(((1420, 170, 1.0), (1500, 230, 0.6), (860, 130, 0.7)))
    h0 = [(-20, 330), (260, 372), (560, 452), (900, 476), (1300, 462), (1640, 430), (1940, 448)]
    f0 = linie(h0)
    o += gruppe('waldhang', gelaende(h0, 720, p['hang'], p['hangl'], 120), waldsaum(p, f0, -20, 560, gx, ((0, 60, 110, 24), (40, 66, 120, 28))), waldsaum(p, f0, 1740, 1950, gx, ((6, 40, 80, 20),)))
    h1 = [(-20, 560), (400, 548), (900, 540), (1400, 520), (1940, 540)]
    o += gruppe('dorf', gelaende(h1, 800, p['wiese'], p['wiesel'], 160), bei(1330, 540, dorf(p, 0.5)), hecke(p, [(1000, 558), (1300, 552), (1660, 556)], 11))
    korn = '#A08745' if p['zeit'] == 'tag' else '#4C4A2A'
    feld = P(L(kante([(-20, 640), (300, 622), (620, 616), (700, 660), (300, 720), (-20, 748)], 3, 24)), korn) + P(''.join(keil((x, y), (x + U(-4, 6), y - U(10, 24)), U(1, 2)) for x, y in [(U(-10, 640), U(640, 722)) for _ in range(260)]), p['messing'], 0.6)
    h2 = [(-20, 742), (400, 716), (800, 668), (1200, 640), (1940, 650)]
    ws = gelaende(h2, 1100, p['wiese'], p['wiesel'], 420, w=1.15)
    st = [(1300, 554), (1284, 582), (1284, 622), (1336, 690), (1490, 784), (1712, 900), (2030, 1070)]
    fst = linie(st[2:])
    ws += form(rau(strom(st, [6, 12, 22, 46, 88, 146, 230]), 1.6, 24), p['stein'], 4) + P(''.join(keil((x0, fst(x0)), (x1, fst(x1)), w, 0.02) for x0, x1, w in ((1304, 1328, 1.4), (1356, 1398, 2.2), (1444, 1508, 3), (1572, 1658, 4), (1740, 1850, 5.4))), p['horn'], 0.8)
    for x, y, g in ((1252, 640, 0.42), (1296, 722, 0.68), (1460, 846, 1.05)):
        ws += bei(x, y, form(L([(-6, 0), (-6, -52), (6, -56), (6, 0)]), p['horn'], 2.6) + P(L([(-6, -34), (6, -37), (6, -47), (-6, -44)]), K), g)
    # Steinplatten bis zur Schwelle
    pl = ''
    for x, y, b, h in ((640, 862, 110, 22), (672, 896, 130, 26), (716, 938, 150, 30), (772, 988, 176, 36), (842, 1050, 200, 42)):
        pl += form(rau(rund([(x - b / 2, y), (x - b * 0.2, y - h * 0.6), (x + b * 0.34, y - h * 0.5), (x + b / 2, y + h * 0.1), (x + b * 0.2, y + h * 0.6), (x - b * 0.3, y + h * 0.5)], True), 1.4, 16), p['steinl'] if p['zeit'] == 'tag' else p['stein'], 3)
    o += gruppe('feld', feld) + gruppe('wiese', ws, pl)
    o += nebel(p, 'nebel', ((1300, 610, 900, 14, 0.25, 26),))
    o += gruppe('kapelle', bei(450, 838, allscheid(p), 2.05))
    # Linde mit Hinweistafel und Bank
    bk = ''.join(form(L([(x - 5, 0), (x + 5, 0), (x + 9, -82), (x, -82)]), p['stein'], 2.6) for x in (-78, 80)) + ''.join(form(L([(x - 7, 0), (x + 7, 0), (x + 7, -34), (x - 7, -34)]), p['stein'], 3) for x in (-84, 84)) + ''.join(form(L([(-112, y), (112, y - 2), (112, y - 13), (-112, y - 11)]), p['holz'], 3) + P(keil((-104, y - 7), (104, y - 8), 1.8), p['holzl']) for y in (-32, -56, -74))
    ta = form(L([(-7, 2), (-6, -176), (6, -176), (7, 2)]), p['holz'], 3) + form(L([(-50, -96), (50, -96), (50, -168), (-50, -168)]), p['holz'], 3.4) + form(L([(-62, -164), (0, -196), (62, -164), (58, -156), (0, -184), (-58, -156)]), p['dach'], 3)
    ta += bei(-24, -132, wappen(p, 40)) + P(''.join(keil((4, -152 + i * 9), (42 - i % 3 * 7, -152 + i * 9), 1.6) for i in range(6)), p['horn'], 0.8)
    o += gruppe('linde', bei(1044, 806, linde(p, 470, 12), name='baum'), ruhig(bei(960, 850, krumm(ta, verzug(130, 200, 1.2, -0.03), 12), 1.05) + bei(1190, 872, krumm(bk, verzug(240, 90, 1.6, 0.02), 14), 0.92)))
    vg = gras(p, 160, (-10, 700), (1010, 1085), (18, 54)) + gras(p, 60, (980, 1500), (1040, 1085), (18, 50))
    vg += P(''.join(keil((x, 1090), (x + U(-18, 18), 1090 - U(26, 80)), U(3, 6), U(-0.1, 0.1)) for x in [z for z in (U(-10, 1500) for _ in range(190)) if not 720 < z < 960]), p['vorn'])
    vg += ''.join(f'<circle cx="{n(x)}" cy="{n(y)}" r="{n(U(2, 3.8))}" fill="{c}"/>' for x, y, c in [(U(20, 640), U(900, 1050), (p['horn'], p['tierl'], p['auge'])[i % 3]) for i in range(34)])
    return o + gruppe('vordergrund', vg)


# --- Innen -------------------------------------------------------------------

def _figur(p, mantel, kleid, arme, haar):
    """Kleine Heiligenfigur auf dem Bord, ruhig und schlicht. Nullpunkt = Sockel, 118 hoch."""
    haut = '#C99B78' if p['zeit'] == 'tag' else '#7D6350'
    o = form(L([(-24, 0), (24, 0), (20, -9), (-20, -9)]), p['stein'], 2.6) + form('M-20 -8Q-26 -50 -17 -82Q0 -98 17 -82Q26 -50 20 -8Z', mantel, 3) + form('M-8 -8Q-10 -50 -6 -84L6 -84Q10 -50 8 -8Z', kleid, 1.8)
    o += P(''.join(keil((x, -12), (x * 0.8, -70), 1.5) for x in (-15, 14)), K, 0.6) + form(arme, mantel, 2.4)
    o += form(rund([(-14, -84), (-14, -108), (0, -123), (14, -108), (14, -84), (0, -80)], True), haar, 2.6)
    return o + form(rund([(-8, -98), (-7, -109), (0, -114), (7, -109), (8, -98), (0, -88)], True), haut, 1.6) + P(keil((-5.5, -102), (-1.5, -101.6), 0.9) + keil((1.5, -101.6), (5.5, -102), 0.9) + keil((-2, -94), (2, -94), 0.7), K)


def _kerze(p, x, y, farbe, h=36, b=20):
    """Grablicht im Glas mit ruhiger Flamme."""
    o = teil('glimmen', schein(x, y - h * 0.7, 46, p['fenster'], 0.12), x % 40 / 10, name='schein')
    return o + form(L([(x - b / 2, y), (x + b / 2, y), (x + b / 2 + 1, y - h), (x - b / 2 - 1, y - h)]), farbe, 2.6) + teil('glimmen', P(f'M{n(x)} {n(y - h - 17)}Q{n(x + 7)} {n(y - h - 5)} {n(x)} {n(y - h)}Q{n(x - 7)} {n(y - h - 5)} {n(x)} {n(y - h - 17)}Z', p['auge']), x % 30 / 10, d=2, name='flamme')


def allscheid_innen(p):
    """Das Innere der Kapelle nach dem Foto: weiße Wand, rote Nische mit dem heiligen Bischof, zwei Borde. Liefert (hinten, vorn)."""
    wuerfeln(1877)
    tag = p['zeit'] == 'tag'
    pz, pd = _t(PUTZ, p)
    stein, hell = _t(SANDSTEIN, p)
    bo = p['stein']
    # Boden, Seitenwände, Gewölbeschrägen, Altarwand
    o = P('M-20 780H1940V1100H-20Z', bo)
    fugen = ''.join(keil((960 + (x - 960) * 0.5, 806), (960 + (x - 960) * 1.75, 1090), 2.2) for x in range(-400, 2400, 150)) + ''.join(keil((-10, y), (1930, y + U(-3, 3)), w) for y, w in ((834, 1.4), (876, 1.8), (934, 2.2), (1012, 2.8)))
    o += P(fugen, K) + P(''.join(keil((x, y), (x + U(20, 80), y + U(-2, 2)), U(0.8, 1.8)) for x, y in [(U(200, 1720), U(815, 1075)) for _ in range(90)]), p['steinl'], 0.6)
    links, rechts = [(-20, 1020), (-20, 150), (520, 262), (520, 806)], [(1940, 1020), (1940, 150), (1400, 262), (1400, 806)]
    schatten = '#8F866F' if tag else '#4A524C'
    for w in (links, rechts):
        o += form(L(w), pd, 4)
    o += form(L([(-20, 150), (520, 262), (960, 20), (960, -40), (-20, -40)]), schatten, 4) + form(L([(1940, 150), (1400, 262), (960, 20), (960, -40), (1940, -40)]), schatten, 4)
    o += form(L(kante([(520, 806), (520, 262), (960, 20), (1400, 262), (1400, 806), (520, 806)], 1, 60)), pz, 4.4)
    st = ''.join(keil((x, y), (x + U(-3, 3), y + U(30, 90)), U(1, 2.4)) for x, y in [(U(530, 1390), U(280, 720)) for _ in range(70)] if y > 262 + abs(x - 960) * 0.1 and (y < 700)) + ''.join(keil((s * x + (0 if s > 0 else 1920), y), (s * (x + 4) + (0 if s > 0 else 1920), y + U(40, 120)), U(1, 2.6)) for s in (1, -1) for x, y in [(U(0, 500), U(270, 760)) for _ in range(34)])
    o += P(st, schatten, 0.55) + P(L([(520, 806), (1400, 806), (1400, 784), (520, 784)]) + L([(-20, 1020), (520, 806), (520, 784), (-20, 988)]) + L([(1940, 1020), (1400, 806), (1400, 784), (1940, 988)]), stein, 0.9)
    # Licht aus der offenen Tür fällt über den Boden bis an die Wand
    licht = P('M700 1100L850 806L1070 806L1220 1100Z', p['gestirn'], 0.26)
    # Nische
    o += form(L(kante([(828, 716), (828, 336), (960, 236), (1092, 336), (1092, 716), (828, 716)], 0.8, 50)), stein, 5) + P(keil((838, 706), (838, 346), 2.6) + keil((840, 334), (956, 246), 2.6) + keil((834, 712), (1080, 712), 2), hell)
    o += form(L([(862, 552), (862, 358), (960, 284), (1058, 358), (1058, 552)]), pd, 4) + form(L([(862, 690), (862, 578), (1058, 578), (1058, 690)]), schatten, 4)
    o += P('M862 552V358L880 344V552ZM862 690V578H882V690Z', K, 0.4)
    # Der heilige Bischof als silbernes Relief mit Mitra und Stab
    si, sh = ('#8E9693', '#D8DAD0') if tag else ('#56625F', '#94A09A')
    re_ = form('M912 550Q904 478 926 440Q960 420 994 440Q1016 478 1008 550Z', si, 3.4) + form('M946 440L944 548L976 548L974 440Z', sh, 1.8) + form(rund([(945, 420), (943, 402), (960, 392), (977, 402), (975, 420), (960, 436)], True), si, 2.6) + form('M940 404L944 372L960 350L976 372L980 404Q960 396 940 404Z', sh, 2.8)
    re_ += P(L([(957, 396), (963, 396), (963, 358), (957, 358)]) + keil((924, 470), (916, 540), 2) + keil((996, 470), (1004, 540), 2) + keil((950, 412), (956, 413), 1) + keil((964, 413), (970, 412), 1), K, 0.8)
    re_ += f'<path d="M1016 550L1020 392Q1020 368 1036 368Q1050 370 1048 384Q1044 394 1034 388" fill="none" stroke="{K}" stroke-width="8"/><path d="M1016 550L1020 392Q1020 368 1036 368Q1050 370 1048 384Q1044 394 1034 388" fill="none" stroke="{p["messing"]}" stroke-width="4"/>' + form('M994 462L1022 466L1020 482L996 484Z', si, 2.4)
    o += gruppe('nische', re_)
    # Kreuz über der Nische
    o += gruppe('kreuz', form(L([(952, 214), (968, 214), (968, 68), (952, 68)]) + L([(910, 118), (1010, 118), (1010, 102), (910, 102)]), p['holz'], 4) + P(keil((957, 206), (957, 74), 2) + keil((916, 107), (1004, 107), 2), p['holzl']))
    # Borde mit Figuren, Lichtern und Blumen
    bl = ''
    for x in (690, 1230):
        bl += form(L([(x - 118, 672), (x + 118, 672), (x + 118, 658), (x - 118, 658)]), '#15181A', 3.4) + ''.join(f'<path d="M{x + s * 92} 672V704Q{x + s * 92} 720 {x + s * 76} 716" fill="none" stroke="{K}" stroke-width="6"/>' for s in (-1, 1)) + P(keil((x - 110, 661), (x + 110, 661), 1.6), p['metall'])
    blau, weiss, rot = ('#3E7A8C', '#D8CDB0', '#8E2F2A') if tag else ('#27505C', '#8E927F', '#5A211E')
    bl += bei(650, 658, _figur(p, blau, weiss, 'M-18 -70Q-4 -56 0 -52Q4 -56 18 -70L16 -56Q2 -40 0 -40Q-2 -40 -16 -56Z', blau), 1.15) + bei(1262, 658, _figur(p, rot, weiss, 'M-18 -74L-34 -52L-28 -46L-10 -62ZM18 -74L10 -60L2 -60L4 -52L16 -54Z', p['holz']), 1.15)
    for x, y in ((590, 420), (1180, 416), (1322, 430)):
        bl += form(rau(rund([(x - 20, y + 30), (x - 26, y - 6), (x - 8, y - 38), (x + 14, y - 34), (x + 24, y), (x + 12, y + 34)], True), 1.4, 12), p['holz'], 3.4) + form(rund([(x - 8, y - 6), (x - 7, y - 22), (x + 4, y - 24), (x + 9, y - 8), (x, y + 2)], True), p['holzl'], 1.8) + P(keil((x - 14, y + 24), (x - 10, y), 2) + keil((x + 12, y + 24), (x + 8, y), 2), p['holzl'])
    bl += form(L([(676, 484), (748, 484), (748, 384), (676, 384)]), p['messing'], 3) + P(L([(684, 476), (740, 476), (740, 392), (684, 392)]), blau) + form('M694 476Q698 436 712 432Q726 436 730 476Z', weiss, 1.8) + f'<circle cx="712" cy="418" r="11" fill="{p["holzl"]}" stroke="{K}" stroke-width="2"/>'
    o += gruppe('borde', bl)
    # Blumentopf: Ginster statt Schnittblumen
    def topf(x, y, seed):
        wuerfeln(seed)
        z = ''.join(strom([(x, y - 26), (x + U(-10, 10), y - 48), (x + U(-30, 30), y - U(56, 82))], [3, 2.4, 1]) for _ in range(9))
        return P(z, p['wiesel']) + ''.join(f'<circle cx="{n(x + U(-28, 28))}" cy="{n(y - U(50, 82))}" r="{n(U(2.6, 4.4))}" fill="{p["auge"] if i % 3 else p["horn"]}"/>' for i in range(15)) + form(L([(x - 14, y), (x + 14, y), (x + 18, y - 28), (x - 18, y - 28)]), stein, 2.8)
    o += gruppe('blumen', topf(1316, 658, 3), topf(912, 690, 5))
    # Zwei schmale Bänke an den Seiten
    for s in (1, -1):
        def f(x, y):
            return (x if s > 0 else 1920 - x, y)
        o += gruppe('bank', form(L([f(150, 958), f(430, 846), f(470, 860), f(196, 984)]), p['holz'], 4) + form(L([f(196, 984), f(470, 860), f(470, 874), f(196, 1000)]), K, 2) + ''.join(form(L([f(x, y), f(x + 16, y - 6), f(x + 16, y + 62 * g), f(x, y + 66 * g)]), p['holz'], 3) for x, y, g in ((208, 992, 1), (430, 890, 0.72))) + P(''.join(keil(f(170 + i * 9, 960 + i * 6), f(440 + i * 8, 850 + i * 3), 1.6) for i in range(3)), p['holzl']))
    k = ''.join(_kerze(p, *a) for a in ((596, 658, p['lack'], 34), (738, 658, p['horn'], 44), (1190, 658, p['lack'], 38), (980, 690, p['horn'], 32, 34), (1026, 690, p['lack'], 30)))
    o += gruppe('tuerlicht', licht) + gruppe('kerzen', k)
    staub = ''.join(teil('steigen', f'<circle cx="{n(x)}" cy="{n(y)}" r="{n(r)}" fill="{p["gestirn"]}" fill-opacity=".7"/>', i * 3.7 % 12, h=120, x=10 + i * 5 % 14, name='staub') for i, (x, y, r) in enumerate([(U(760, 1160), U(720, 1000), U(1.4, 2.8)) for _ in range(16)]))
    # Türgewände im Vordergrund: Man schaut durch die offene Tür hinein
    v = ''
    for s in (1, -1):
        def f(x, y):
            return (x if s > 0 else 1920 - x, y)
        v += form(L([f(-30, 1100), f(-30, -30), f(74, -30), f(74, 60), f(116, 60), f(116, 330), f(74, 330), f(74, 470), f(116, 470), f(116, 740), f(74, 740), f(74, 900), f(116, 900), f(116, 1100)]), stein, 7)
        v += P(''.join(L([f(-30, y), f(116 if (60 < y < 330 or 470 <= y < 740 or y >= 900) else 74, y), f(116 if (60 < y < 330 or 470 <= y < 740 or y >= 900) else 74, y + 4), f(-30, y + 4)]) for y in (60, 330, 470, 740, 900)) + ''.join(keil(f(x, y), f(x + U(-3, 3), y + U(16, 50)), U(1.2, 2.6)) for x, y in [(U(-8, 58), U(0, 1040)) for _ in range(34)]), K, 0.7)
        v += P(''.join(keil(f(x, y0), f(x, y1), 3) for x, y0, y1 in ((106, 70, 320), (64, 340, 462), (106, 480, 730), (64, 750, 890), (106, 910, 1080))), hell)
    # Alles läuft durch dasselbe Feld: Wände, Nische und Borde biegen sich gemeinsam, nichts bleibt spiegelgleich
    def schief(x, y):
        return x + 9 * math.sin(y / 230 + 0.6) + 4 * math.sin(x / 210), y + 9 * math.sin(x / 300 + 1) + 4 * math.sin(y / 170 + x / 500)
    return krumm(o + gruppe('staub', staub), schief, 60), krumm(gruppe('gewaende', v), schief, 60)


SZENEN = dict(steiningen=(steiningen, 'Blick auf Steiningen'), allscheid=(allscheid_aussen, 'Kapelle bei Allscheid'))
