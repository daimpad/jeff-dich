"""Eifel-Landschaften im Stil „Metal-Plattencover“: Maar, Basaltsteinbruch, Streuobstwiese, Buchenwald.

`p` ist die Palette der Tageszeit (TAG oder NACHT aus objekte.py); gezeichnet wird mit der passenden Palette aus metal.py.
"""

import math

from metal import *  # noqa: F403
from metal import K, L, P, U, bei, federn, form, kante, keil, linie, n, pt, rund, schein, strom, tusche, wuerfeln
from bewegung import teil
from elemente import (bass, becken, bienenkasten, fackel, fahne, farnbusch, glutherz, grubenkran, kiste, leiter, leuchtpilz, mikro, stiel, trommel, trompete, tuch, ungeheuer,
                      v_haengend, wacholder)
from motive import anarchie, logo
from steiningen import dorf
from steiningen_szenen import SZENEN as STEININGEN
from zeichnen import herz_d
from wildtiere import biene, bock, hirsch, steinkauz, uhu


def gruppe(name, *teile):
    return f'<g id="{name}">' + ''.join(teile) + '</g>'


# --- Maar -----------------------------------------------------------------

def steg(p):
    hz, hl = p['holz'], p['holzl']
    o = ''
    for x, y, h in ((60, 850, 190), (236, 846, 170), (410, 842, 170), (590, 836, 160), (520, 800, 70), (330, 806, 70)):
        o += form(L(kante([(x - 11, y - 46), (x + 10, y - 50), (x + 13, y + h), (x - 13, y + h), (x - 11, y - 46)], 2, 24)), hz, 3) + P(''.join(keil((x + U(0, 7), y - 40 + i * 24), (x + U(2, 9), y - 14 + i * 24), 1.6) for i in range(int(h / 26))), hl)
    x = -30
    while x < 640:
        b, j = U(26, 36), U(-7, 7)
        if not 452 < x < 478:
            q = [(x, 808 + j - x * 0.012), (x + b, 806 + U(-4, 4) - x * 0.012), (x + b + 34, 876 + U(-8, 12) - x * 0.02), (x + 32, 878 + U(-8, 12) - x * 0.02)]
            o += form(L(q), hz, 3) + P(''.join(keil((x + b * k + U(0, 4), 812), (x + b * k + 30 + U(-3, 3), 868), U(1.1, 2.4)) for k in (0.3, 0.6, 0.85)), hl)
        x += b + 3
    o += fahne(p, 176, 846, 262, 124, True) + bei(232, 850, boxenturm(p)) + bei(303, 780, anarchie(30, p['horn']))
    o += '<path d="M330 846Q430 900 470 872T560 880Q640 910 690 868T800 836" fill="none" stroke="#0A0D0D" stroke-width="5"/>' + bei(438, 780, gitarre_v(p), 1.02, -13)
    o += form(L(kante([(584, 840), (597, 840), (596, 668), (586, 668), (584, 840)], 1.5, 26)), hz, 3) + f'<path d="M590 676Q610 652 640 664L642 676" fill="none" stroke="{hz}" stroke-width="7"/>'
    return gruppe('steg', o) + bei(641, 688, laterne(p), name='laterne')


def wasser(p, gx, ufer, unten=1090, anz=330):
    """See mit Schnittwellen und Lichtbahn unter dem Gestirn."""
    o = P(L(kante(ufer, 3, 40) + [(1940, unten), (-20, unten)]), p['see']) + P(tusche(L(ufer, False), 3, 1), K)
    y0, s, sp = ufer[0][1], [], []
    for _ in range(anz):
        y = y0 + 6 + (U(0, 1) ** 1.25) * (unten - y0 - 30)
        t = (y - y0) / 450
        x, l = U(-60, 1900), U(30, 130) * (0.6 + t * 1.3)
        s.append(keil((x, y), (x + l, y + U(-3, 3)), U(0.7, 1.5) * (0.8 + t * 1.6), U(-0.02, 0.02)))
    for i in range(int((unten - y0) / 6.4)):
        b, x = (30 + i * 1.5) * U(0.5, 1.4), gx + U(-16, 16) - i * 0.6
        sp.append(keil((x - b, y0 + i * 6.4), (x + b, y0 + i * 6.4 + U(-2, 2)), U(1.6, 4.2)))
    # Wellen und Lichtbahn in gegeneinander versetzten Gruppen, damit das Wasser lebt
    wellen = ''.join(teil('treiben', P(''.join(s[i::2]), p['seel'], 0.6), i * 3, d=6, x=(16, -12)[i], name='wellen') for i in range(2))
    glanz = ''.join(teil('treiben', P(''.join(sp[i::3]), p['gestirn']), i * 1.3, d=4, x=(9, -7, 5)[i], name='lichtbahn') for i in range(3))
    return gruppe('see', o, gruppe('wellen', wellen), gruppe('lichtbahn', glanz))


def maar(p):
    wuerfeln(7)
    gx, gy = 1290, 250
    o = himmel(p, gx, gy) + milane(((1090, 150, 1.2), (1010, 196, 0.8), (1156, 96, 0.7), (930, 140, 0.55), (1420, 330, 0.7)))
    o += vulkan_fern(p, 686, 470)
    rand = [(480, 470), (700, 446), (980, 452), (1260, 436), (1520, 380), (1720, 326), (1940, 292)]
    f = linie(rand)
    kr = P(L([(480, 700), *rand, (1940, 700)]), p['wald'][0])
    for dy, i in ((90, 1), (150, 2)):
        kr += P(L([(480, 700)] + [(x, f(x) + dy) for x in range(480, 1961, 60)] + [(1940, 700)]), p['wald'][i])
    o += gruppe('kraterrand', kr, waldsaum(p, f, 500, 1960, gx, ((0, 60, 104, 24), (56, 74, 128, 30), (118, 80, 140, 33)), 604), bei(1690, 602, dorf(p, 0.4), name='dorf'))
    hang = [(-20, 356), (120, 336), (240, 340), (400, 342), (476, 350), (560, 402), (640, 478), (716, 556), (790, 612)]
    hg = gelaende(hang, 625, p['hang'], p['hangl'], 210)
    hg += form(strom([(318, 344), (372, 392), (336, 440), (420, 500), (560, 560), (640, 616)], [10, 15, 20, 26, 34, 48]), p['weg'], 3)
    wuerfeln(5)
    zw = []
    hg += P(kahl(150, 348, 190, enden=zw), K) + laubreste(p, zw, 90)
    wuerfeln(8)
    hg += ''.join(bei(x, y, wacholder(p, h)) for x, y, h in ((206, 346, 44), (232, 348, 30), (496, 366, 50), (524, 384, 34), (578, 428, 42)))
    # Gras am Sockel, damit die Kapelle im Hang steht
    so = P(''.join(keil((x, 358 + U(-1, 4)), (x + U(-7, 7), 350 - U(4, 14)), U(2, 3.6), U(-0.1, 0.1)) for x in [U(256, 456) for _ in range(90)] if not 276 < x < 326), p['hang']) + P(''.join(keil((x, 357 + U(-1, 4)), (x + U(-7, 7), 350 - U(2, 11)), U(1.2, 2.2), U(-0.1, 0.1)) for x in [U(256, 456) for _ in range(50)] if not 276 < x < 326), p['hangl'])
    o += gruppe('kapellenhang', hg, bei(294, 346, kapelle(p), name='kapelle'), so)
    o += wasser(p, gx, [(-20, 612), (400, 616), (760, 606), (1200, 602), (1600, 606), (1940, 600)])
    o += nebel(p, 'nebel-hinten', ((1500, 588, 1000, 26, 0.5, 60), (620, 610, 760, 20, 0.45, 44)))
    tier = bei(880, 784, ungeheuer(p), 1.08, name='ungeheuer')
    s, d = [], []
    for _ in range(120):
        t, x, l = U(0, 1), 770 + U(0, 730), U(30, 110)
        s.append(keil((x - l, 796 + t * 74), (x + l, 796 + t * 74 + U(-3, 3)), U(1.6, 4.6) * (1 - t * 0.5)))
    for _ in range(50):
        x, y = 800 + U(0, 640), 800 + U(0, 60)
        d.append(keil((x - 70, y), (x + 70, y + U(-3, 3)), U(3, 7)))
    kiel = ''.join(teil('treiben', P(''.join(q[i::2]), f, t), v + i * 3, d=6, x=(14, -10)[i], name='wellen') for q, f, t, v in ((d, K, 1, 0), (s, p['nebel'], 0.6, 1)) for i in range(2))
    o += gruppe('maarwesen', tier, kiel)
    o += nebel(p, 'nebel-vorn', ((1560, 742, 620, 18, 0.35, 34),)) + steg(p)
    vg = P(L(kante([(-20, 1090), (-20, 986), (130, 962), (300, 994), (470, 1030), (640, 1090)], 6, 24)) + L(kante([(1180, 1090), (1350, 1040), (1540, 1010), (1720, 940), (1940, 900), (1940, 1090)], 6, 24)), p['vorn'])
    vg += bei(330, 1040, fels(p)) + bei(1480, 1050, fels(p, 220, 120)) + bei(1250, 1076, fels(p, 120, 56))
    vg += gras(p, 60, (-10, 520), (1010, 1080)) + gras(p, 60, (1330, 1920), (1010, 1080))
    vg += ''.join(schilf(p, *a) for a in ((-10, 200, 1080, 330, 34), (1690, 1930, 1070, 400, 44), (1560, 1700, 1090, 220, 16), (470, 560, 1090, 150, 9)))
    return o + gruppe('ufer', vg)


# --- Basaltsteinbruch -----------------------------------------------------

def basaltfeld(p, y0, zellen, gx):
    """Sechseckraster mit verschobenen Ecken; je Zelle eine Säule bis zur Höhe zellen(X, Z).

    zellen liefert (Höhe, Kopffarbe, Lichtkante) oder None. Sichtbare Seiten von hinten nach vorn.
    """
    r, sq = 34, 0.36
    dx, dz, ecken, feld = r * math.sqrt(3), r * 1.5, {}, {}

    def ecke(X, Z):
        k = (round(X), round(Z))
        for q in ((k[0] + a, k[1] + b) for a in (-1, 0, 1) for b in (-1, 0, 1)):
            if q in ecken:
                return ecken[q]
        ecken[k] = (X + U(-10, 10), Z + U(-10, 10))
        return ecken[k]

    for j in range(-9, 34):
        for i in range(-20, 21):
            X, Z = (i + (j % 2) / 2) * dx, j * dz
            c = zellen(X, Z)
            if c:
                feld[i, j] = (*c, X, Z)
    o = ''
    for (i, j), (h, farbe, hell, X, Z) in sorted(feld.items(), key=lambda t: (-t[0][1], t[0][0])):
        q = []
        for a in range(6):
            w = math.radians(30 + 60 * a)
            ex, ez = ecke(X + math.cos(w) * r, Z + math.sin(w) * r)
            q.append((960 + ex, y0 - ez * sq))
        u = j % 2
        rechts = 960 + X < gx  # Licht fällt vom Gestirn auf die zugewandte Seite
        for nb, a, b in (((i - 1, j), 2, 3), ((i + 1, j), 5, 0), ((i - 1 + u, j - 1), 3, 4), ((i + u, j - 1), 4, 5)):
            hn = feld[nb][0] if nb in feld else 0
            if h - hn <= 3:
                continue
            A, B = q[a], q[b]
            hellseite = (a == 4) == rechts and a in (3, 4)
            d = L([(A[0], A[1] - h), (B[0], B[1] - h), (B[0], B[1] - hn), (A[0], A[1] - hn)])
            o += P(d, p['stein'] if hellseite else K)
            if h - hn > 12 and a in (3, 4):
                s = ''
                for _ in range(int(min(9, 2 + (h - hn) / 34)) if hellseite else 1 + (h - hn > 120)):
                    t, y = U(0.12, 0.92), hn + (h - hn) * U(0.35, 1)
                    x_, yb = A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t
                    s += keil((x_, yb - y + 3), (x_ + U(-2, 2), min(yb - hn - 2, yb - y + U(18, 90))), U(0.8, 2.1))
                y = h - U(30, 80)
                while y > hn + 16 and hellseite:
                    s += keil((A[0] + 1, A[1] - y), (B[0] - 1, B[1] - y + U(-3, 3)), 1.2, 0.06)
                    y -= U(46, 110)
                o += P(s, p['steinl'] if hellseite else p['stein'])
        kopf = L([(a, b - h) for a, b in q])
        o += f'<path d="{kopf}" fill="{farbe}" stroke="{K}" stroke-width="2.4"/>'
        if hell:
            a, b = (q[1], q[0]) if rechts else (q[1], q[2])
            o += P(keil((a[0], a[1] - h + 2), (b[0], b[1] - h + 2), 1.8) + ''.join(keil((q[2][0] + 10 + U(0, 26), q[2][1] - h + U(-2, 9)), (q[2][0] + 26 + U(0, 26), q[2][1] - h + U(-2, 9)), 0.9) for _ in range(2)), hell)
    return o


def steinbruch(p):
    wuerfeln(12)
    gx, gy, y0, wand_r, sitz_r = 1400, 150, 842, 850, 400

    def zellen(X, Z):
        rr = math.hypot(X / 1.12, Z)
        if rr < 236 and Z > -230:
            return 38, p['kopf'] if U(0, 1) < 0.6 else p['kopf2'], p['steinl']
        if Z < -90:
            return None
        if sitz_r <= rr < wand_r:
            vorn = (rr - sitz_r) % 112 < 58
            return (int((rr - sitz_r) // 112) + 1) * 33 + U(-2, 2), (p['kopf'] if U(0, 1) < 0.6 else p['kopf2']) if vorn else (p['moos'] if U(0, 1) < 0.7 else p['wald'][0]), p['steinl'] if vorn else p['wiesel']
        if wand_r <= rr < wand_r + 170:
            w = math.atan2(X, Z)
            h = 312 + 44 * math.sin(w * 5 + 0.6) + 30 * math.sin(w * 11) + U(-30, 30) - (wand_r + 90 - rr) * 0.5
            return h, p['moos'] if U(0, 1) < 0.35 else p['kopf2'], p['steinl']
        return None

    o = himmel(p, gx, gy, 84, 330) + milane(((1180, 96, 1.1), (1100, 146, 0.7), (1270, 60, 0.6), (700, 120, 0.8), (620, 90, 0.5)))
    kt = [(-20, 300), (300, 240), (640, 226), (960, 240), (1300, 226), (1640, 244), (1940, 300)]
    f = linie(kt)
    o += gruppe('wald', P(L([(-20, 700), *kt, (1940, 700)]), p['wald'][1]), waldsaum(p, f, -20, 1950, gx, ((0, 80, 150, 27), (34, 70, 120, 34))), bei(240, 262, dorf(p, 0.42), name='dorf'))
    boden = P(L([(-20, 560), (1940, 560), (1940, 1090), (-20, 1090)]), p['boden'])
    boden += P(''.join(keil((x, y), (x + U(20, 110), y + U(-3, 3)), U(0.8, 2.6)) for x, y in [(U(300, 1560), U(700, 1076)) for _ in range(170)]), p['bodenl'])
    o += gruppe('grubenboden', boden) + gruppe('basaltraenge', basaltfeld(p, y0, zellen, gx))
    # Riss in der Wand, dahinter Glut
    o += gruppe('glutherz', bei(960, 326, glutherz(p)))
    fk = ''
    for w, st in ((-52, 2), (-31, 4), (-14, 2), (14, 2), (31, 4), (47, 2)):
        a, rr = math.radians(w), sitz_r + (st - 1) * 112 + 60
        fk += fackel(p, round(960 + math.sin(a) * rr * 1.12), round(y0 - math.cos(a) * rr * 0.36 - st * 33))
    o += gruppe('fackeln', fk) + bei(512, 268, uhu(p), 1.05, name='uhu')
    # Backline auf dem Säulenrund, davor bleibt Platz für die Band
    o += gruppe('backline', *(bei(x, y, P('M-7 2L98 5L122 -10L20 -16Z', K, 0.6) + boxenturm(p, 96, 92) + bei(48, -47, anarchie(21, p['horn']) if x < 800 or x > 1100 else logo(24, p['horn']), spiegeln=g), 0.84, spiegeln=g) for x, y, g in ((840, 762, False), (1082, 762, True), (736, 776, False), (1186, 776, True))))
    o += nebel(p, 'nebel', ((330, 852, 640, 14, 0.2, 22), (1560, 846, 560, 14, 0.2, 22)))
    vg = P(L(kante([(-20, 1090), (-20, 902), (120, 914), (270, 968), (420, 1012), (600, 1052), (690, 1090)], 6, 24)) + L(kante([(1230, 1090), (1340, 1046), (1500, 1012), (1650, 962), (1800, 908), (1940, 892), (1940, 1090)], 6, 24)), p['vorn'])
    vg += fahne(p, 1698, 556, 118, 112) + bei(1712, 1004, grubenkran(p), 1.5, spiegeln=True, name='grubenkran')
    for x, y, b, h in ((330, 990, 210, 116), (440, 1034, 120, 60), (1540, 1030, 150, 74), (1690, 1010, 220, 110), (90, 1000, 260, 130)):
        vg += bei(x, y, fels(p, b, h))
    wuerfeln(31)
    zw = []
    dorn = kahl(1860, 1080, 300, enden=zw, max_t=3) + kahl(40, 1090, 250, enden=zw, max_t=3)
    vg += P(dorn, K) + laubreste(p, zw, 90, 12) + gras(p, 80, (-10, 560), (1010, 1080)) + gras(p, 80, (1330, 1930), (1000, 1080))
    return o + gruppe('vordergrund', vg)


# --- Streuobstwiese -------------------------------------------------------

def knorrbaum(*a, **kw):
    """Alter Obstbaum: gedrehter, hohler Stamm, kahle Zweige mit Laubresten; Früchte sind Instrumente."""
    return ''.join(_knorrbaum(*a, **kw))


def _knorrbaum(p, x, y, h, seed, frucht, laub=1.0, spiegeln=False, gross=True):
    """Baum und bewegliche Teile (Instrumente, Steinkauz) getrennt."""
    z = wuerfeln(seed)
    enden = []
    hinten = kahl(-10, -h * 0.4, h * 0.62, -2.15, 1, h * 0.1, enden) + kahl(14, -h * 0.42, h * 0.62, -1.0, 1, h * 0.1, enden) + kahl(0, -h * 0.44, h * 0.56, -1.57, 1, h * 0.09, enden)
    aeste = ''.join(strom([(a * 0.1, -h * 0.36), (a * 0.42, -h * 0.5 - b), (a * 0.74, -h * 0.54 - b), (a, -h * c)], [h * 0.13, h * 0.095, h * 0.06, h * 0.012]) for a, b, c in ((-h * 0.66, 0, 0.72), (h * 0.68, 6, 0.7), (-h * 0.4, h * 0.12, 0.92), (h * 0.36, h * 0.14, 0.94)))
    stamm = strom([(-8, 8), (12, -h * 0.12), (-14, -h * 0.25), (10, -h * 0.36), (0, -h * 0.5)], [h * 0.25, h * 0.15, h * 0.14, h * 0.17, h * 0.12])
    wz = ''.join(strom([(a * 0.2, -h * 0.06), (a * 0.6, -4), (a, 10)], [h * 0.1, h * 0.05, 3]) for a in (-h * 0.24, h * 0.25, h * 0.12, -h * 0.13))
    o = P(hinten, K)
    rin = p['rinde']
    o += form(aeste + wz + stamm, K, 7) + P(rau(stamm, 1.5, 14) + aeste + wz, rin)
    # Drehwuchs: lange Schnitte folgen dem Stamm, links bleibt es schwarz
    s, l = '', ''
    f = linie([(0, -8), (h * 0.12, 12), (h * 0.25, -14), (h * 0.36, 10), (h * 0.5, 0)])
    b = linie([(0, h * 0.12), (h * 0.12, h * 0.07), (h * 0.25, h * 0.066), (h * 0.36, h * 0.08), (h * 0.5, h * 0.055)])
    for _ in range(int(110 if gross else 44)):
        t0 = U(0, 0.42)
        t1, u = min(0.49, t0 + U(0.06, 0.16)), U(-1, 1)
        q = keil((f(t0 * h) + u * b(t0 * h), -t0 * h), (f(t1 * h) + (u + U(-0.12, 0.3)) * b(t1 * h), -t1 * h), U(1.2, 3.6) * h / 480, 0.04)
        if u < -0.1:
            s += q
        else:
            l += q
    s += strom([(-8 - h * 0.1, 4), (12 - h * 0.062, -h * 0.12), (-14 - h * 0.06, -h * 0.25), (10 - h * 0.07, -h * 0.36), (-h * 0.05, -h * 0.5)], [h * 0.07, h * 0.04, h * 0.036, h * 0.045, h * 0.03])
    o += P(s, K) + P(l, p['rindel'], 0.85) + P(federn(aeste, 2.2 * h / 480, 0.8, 0.9, (-0.6, 0.8)), p['rindel'], 0.8)
    # Astloch, in dem ein Steinkauz wohnt
    o += form(rau(rund([(4, -h * 0.29), (h * 0.045, -h * 0.25), (h * 0.03, -h * 0.19), (-h * 0.012, -h * 0.2), (-h * 0.02, -h * 0.26)], True), 1, 9), K, 5)
    kauz = bei(h * 0.016, -h * 0.205, steinkauz(p), h / 640) if gross else ''
    # Laubreste: dunkle, zerfetzte Büschel an den Zweigenden
    bl, hb, bk = '', '', ''
    z.shuffle(enden)
    for ex, ey in enden[:int(120 * laub)]:
        for _ in range(3):
            a, l_ = U(0, 6.28), U(9, 20) * h / 480
            cx, cy = ex + U(-16, 16), ey + U(-12, 12)
            t = strom([(cx, cy), (cx + math.cos(a) * l_ * 0.5, cy + math.sin(a) * l_ * 0.5), (cx + math.cos(a) * l_, cy + math.sin(a) * l_)], [1.4, l_ * 0.5, 0.6])
            if U(0, 1) < 0.62:
                bl += t
            else:
                hb += t
        if U(0, 1) < 0.16 and gross:
            for i in range(5):
                a = i * 1.257 + U(0, 1)
                bk += keil((ex, ey), (ex + math.cos(a) * 10, ey + math.sin(a) * 9), 3)
    o += P(bl, p['wald'][1]) + P(hb, p['wiesel']) + P(bk, p['horn'])
    fr = ''
    for fn, fx, fy, fs in frucht:
        lang = 26 if fy > 290 else 84
        fr += bei(fx * h / 480, -fy * h / 480, teil('pendeln', stiel(p, lang) + fn(p), abs(fx) % 40 / 10, um=(2, -lang), grad=2.6, name='frucht'), fs * h / 480, U(-9, 9), klasse='frucht')
    return bei(x, y, o, 1, 0, spiegeln), bei(x, y, kauz, 1, 0, spiegeln) + f'<g transform="translate({x} {y})">{fr}</g>'


def zaun(p, x0, x1, f, seed=1):
    wuerfeln(seed)
    o, x, spitzen = '', x0, []
    while x < x1:
        w, h = U(-7, 7), U(76, 104)
        o += bei(x, f(x), form(L(kante([(-7, 4), (-8, -h), (0, -h - 12), (8, -h + 2), (7, 4)], 1.2, 26)), p['holz'], 4) + P(''.join(keil((U(-2, 5), -y), (U(-2, 5), -y - 20), 1.4) for y in range(6, int(h) - 14, 13)), p['holzl']), 1, w)
        spitzen.append((x, f(x), w))
        x += U(88, 126)
    for hh in (30, 62):
        d = ''
        for (a, b, w), (c, e, w2) in zip(spitzen, spitzen[1:]):
            p0, p1 = (a + math.sin(math.radians(w)) * hh, b - hh), (c + math.sin(math.radians(w2)) * hh, e - hh)
            m = ((p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2 + U(4, 12))
            d += f'M{pt(p0)}Q{pt(m)} {pt(p1)}'
        o += f'<path d="{d}" fill="none" stroke="{K}" stroke-width="4"/><path d="{d}" fill="none" stroke="{p["metall"]}" stroke-width="1.5"/>'
    return o


def streuobstwiese(p):
    wuerfeln(33)
    gx, gy = 1010, 236
    o = himmel(p, gx, gy, 112, 470) + milane(((1190, 170, 1.0), (1270, 220, 0.6), (820, 130, 0.7), (760, 190, 0.45)))
    o += vulkan_fern(p, 700, 520, 0.8)
    h1 = [(-20, 520), (260, 480), (560, 520), (900, 494), (1240, 512), (1560, 466), (1940, 500)]
    f1 = linie(h1)
    o += gruppe('huegel', P(L([(-20, 800), *h1, (1940, 800)]), p['wald'][1]), waldsaum(p, f1, -20, 1950, gx, ((4, 40, 76, 20), (30, 50, 84, 24))))
    h2 = [(-20, 590), (300, 566), (700, 584), (1100, 552), (1500, 580), (1940, 556)]
    o += gruppe('felder', gelaende(h2, 760, p['hang'], p['hangl'], 160)) + gruppe('dorf', bei(930, 588, dorf(p, 0.44)))
    h3 = [(-20, 706), (320, 676), (760, 706), (1160, 682), (1560, 710), (1940, 676)]
    f3 = linie(h3)
    wg = [(1016, 700), (1030, 736), (940, 802), (990, 900), (910, 1000), (930, 1110)]
    br = [30, 46, 74, 116, 170, 240]
    weg = rund([(x - b / 2, y) for (x, y), b in zip(wg, br)]) + 'L' + rund([(x + b / 2, y) for (x, y), b in zip(wg, br)][::-1])[1:] + 'Z'
    ws = gelaende(h3, 1100, p['wiese'], p['wiesel'], 420, w=1.15) + form(rau(weg, 2.5, 22), p['weg'], 4)
    ws += P(''.join(keil((x, y), (x + U(14, 60), y + U(-3, 3)), U(1, 2.6)) for x, y in [(linie([(b_, a_) for a_, b_ in wg])(yy) + U(-0.36, 0.2) * linie([(b_, c_) for (_, b_), c_ in zip(wg, br)])(yy), yy) for yy in [U(720, 1080) for _ in range(70)]]), K, 0.55)
    o += gruppe('wiese', ws)
    paar = (_knorrbaum(p, 770, 772, 220, 5, ((trommel, -140, 212, 0.9), (trompete, 234, 238, 0.9)), 0.5, gross=False), _knorrbaum(p, 1222, 756, 200, 9, ((v_haengend, -234, 238, 0.7), (becken, 140, 212, 1.0)), 0.5, True, gross=False))
    # Erst die Bäume, dann alles Bewegliche: So kommt die Szene mit wenigen Ebenen aus
    o += gruppe('baeume-hinten', *(b for b, _ in paar), *(f for _, f in paar))
    o += gruppe('zaun', zaun(p, -30, 250, lambda x: f3(x) + 70, 3), zaun(p, 1330, 1960, lambda x: f3(x) + 64, 4))
    wuerfeln(6)
    o += nebel(p, 'nebel', ((420, 700, 900, 18, 0.3, 36), (1560, 716, 900, 18, 0.3, 36)))
    paar = (_knorrbaum(p, 372, 956, 640, 14, ((v_haengend, -238, 246, 0.62), (trommel, -150, 214, 0.7), (becken, -150, 302, 0.72), (mikro, 146, 304, 0.6), (trompete, 146, 212, 0.72), (bass, 236, 238, 0.62), (mikro, 304, 312, 0.7))), _knorrbaum(p, 1590, 968, 660, 27, ((becken, -304, 312, 0.76), (trompete, -190, 232, 0.72), (mikro, -148, 304, 0.6), (trommel, 150, 210, 0.74), (v_haengend, 226, 236, 0.6))))
    o += gruppe('baeume-vorn', *(b for b, _ in paar), *(f for _, f in paar))
    o += gruppe('flagge', fahne(p, 982, 756, 176, 92))
    o += gruppe('leiter', bei(506, 984, leiter(p), 1.08, -17)) + gruppe('schafe', bei(894, 772, bock(p, 6), 0.42), bei(1130, 900, bock(p, 2), 0.92), bei(1366, 1000, bock(p, 4), 1.1, spiegeln=True))
    wuerfeln(17)
    o += gruppe('ernte', bei(716, 1022, kiste(p) + bei(0, -38, anarchie(46, p['holzl'])), 1.05))
    o += gruppe('bienenkaesten', bei(1812, 1010, bienenkasten(p), 1.05), bei(1690, 1046, bienenkasten(p), 0.95), *(biene(p, *a) for a in ((1716, 846, 1.1), (1786, 806, 0.9), (1878, 830, 1.0), (1620, 912, 0.8), (1250, 640, 0.7), (760, 850, 0.8))))
    vg = gras(p, 150, (-10, 800), (1030, 1085), (18, 54)) + gras(p, 150, (1060, 1930), (1030, 1085), (18, 54)) + P(''.join(keil((x, 1090), (x + U(-18, 18), 1090 - U(30, 84)), U(3, 6), U(-0.1, 0.1)) for x in [z for z in (U(-10, 1930) for _ in range(230)) if not 800 < z < 1050]), p['vorn'])
    bf = [P(keil((x, y), (x + U(8, 16), y + U(-6, 8)), 3.2, 0.12), p['horn'], 0.8) for x, y in [(U(60, 1880), U(560, 1010)) for _ in range(34)]]
    bf = ''.join(teil('fallen', b, i * 4.7 % 12, h=210, x=50 + i * 13 % 40, name='bluetenblatt') for i, b in enumerate(bf))
    gw = ''
    if p['zeit'] == 'nacht':
        gw = gruppe('gluehwuermchen', *(teil('schwirren', teil('glimmen', f'<circle cx="{n(x)}" cy="{n(y)}" r="12" fill="{p["auge"]}" fill-opacity=".16"/><circle cx="{n(x)}" cy="{n(y)}" r="3" fill="{p["auge"]}"/>', i * 0.7 % 3), i * 3.1 % 12, d=12, x=14 + i * 7 % 20, h=10 + i * 5 % 16, name='gluehwuermchen') for i, (x, y) in enumerate([(U(60, 1870), U(720, 1030)) for _ in range(26)])))
    return o + gruppe('bluetenblaetter', bf) + gw + gruppe('vordergrund', vg)


# --- Buchenwald -----------------------------------------------------------

def buche(p, x, b, seed, fuss, dicht=1.0, gx=960):
    """Buchenstamm mit Augen in der Rinde; reicht oben aus dem Bild."""
    wuerfeln(seed)
    h = fuss + 30
    a, c = U(-0.5, 0.5) * b, U(-0.8, 0.8) * b
    m = [(x, fuss), (x + a * 0.2, fuss - h * 0.16), (x + a, fuss - h * 0.45), (x + c * 0.6, fuss - h * 0.75), (x + c, -30)]
    ib = [b * 1.45, b, b * 0.88, b * 0.84, b * 0.9]
    st = rau(strom(m, ib), b * 0.018, 26)
    d = st
    for s, l in ((-1, U(1.2, 1.7)), (1, U(1.2, 1.7)), (-1, 0.8), (1, 0.7)):
        d += strom([(x + s * b * 0.3, fuss - b * 0.6), (x + s * b * 0.7, fuss - b * 0.12), (x + s * b * l, fuss + b * U(0.06, 0.2))], [b * 0.6, b * 0.32, b * 0.05])
    s = 1 if U(0, 1) < 0.5 else -1
    ya = fuss - h * U(0.62, 0.76)
    fx, fb = linie([(-q[1], q[0]) for q in m]), linie([(-q[1], w) for q, w in zip(m, ib)])
    d += strom([(fx(-ya), ya + b * 0.7), (fx(-ya) + s * b * 1.1, ya - b * 0.4), (fx(-ya) + s * b * 2.1, ya - b * 1.7), (fx(-ya) + s * b * 3, ya - b * 3.6)], [b * 0.4, b * 0.34, b * 0.24, b * 0.08])
    zw = kahl(fx(-ya) + s * b * 1.9, ya - b * 1.4, b * 2.6, -1.57 + s * 0.9, 1, b * 0.16) + kahl(fx(-ya - b * 1.2) - s * b * 0.2, ya + b * 1.2, b * 2.2, -1.57 - s * 1.0, 1, b * 0.15)
    li = 1 if x < gx else -1  # Licht kommt aus der Lichtung
    o = P(zw, K) + form(d, K, 6) + P(d, p['rinde'])
    sw, hl = strom([(q[0] - li * w * 0.36, q[1]) for q, w in zip(m, ib)], [w * 0.34 for w in ib]), ''
    for i in range(int(h / 9 * dicht)):
        y = fuss - U(0.02, 1) * h
        w, cx = fb(-y), fx(-y)
        sw += keil((cx - li * w * 0.24, y), (cx + li * w * U(-0.12, 0.16), y + U(-3, 7)), U(1.4, 3.4))
        if i % 2:
            hl += keil((cx + li * w * 0.485, y), (cx + li * w * U(0.12, 0.34), y + U(0, 8)), U(1.1, 2.6))
        if i % 5 == 0:
            y2 = y - U(30, 110)
            hl += keil((cx + li * w * 0.42, y), (fx(-y2) + li * fb(-y2) * 0.42, y2), 2.2)
    o += P(sw, K) + P(hl, p['rindel'], 0.85)
    for i in range(3 if b > 45 else 2):
        y, g = fuss - h * (0.3 + i * 0.17 + U(-0.03, 0.03)), b * U(0.17, 0.24)
        cx = fx(-y) + li * b * U(-0.02, 0.1)
        o += P(f'M{n(cx - g * 1.5)} {n(y)}Q{n(cx)} {n(y - g * 1.3)} {n(cx + g * 1.5)} {n(y - g * 0.1)}Q{n(cx)} {n(y - g * 0.7)} {n(cx - g * 1.5)} {n(y)}ZM{n(cx - g)} {n(y + g * 0.1)}Q{n(cx)} {n(y - g * 0.5)} {n(cx + g)} {n(y)}Q{n(cx)} {n(y + g * 0.9)} {n(cx - g)} {n(y + g * 0.1)}Z', K)
    return o


def buchenwald(p):
    # Leuchten in Bernstein statt Kürbisorange, abends grünes statt orangefarbenes Waldlicht
    p = dict(p, fenster='#EFC46A')
    if p['zeit'] == 'tag':
        p.update(himmel=['#18272A', '#2C443F', '#55705A', '#A9A873'], strich='#7C8A66', gestirn='#EFE0AC', gestirn2='#CDBB80', wald=['#2C4238', '#22332C', '#18241F'], waldl='#8E9A66', nebel='#CFCFA4')
    z = wuerfeln(44)
    gx, gy = 985, 330
    tag = p['zeit'] == 'tag'
    gift = (('#2E6B66', '#7FD0BE'), ('#4A3470', '#A98AD8'), ('#7A2A2E', '#E07A54'))
    if tag:
        gift = (('#33706B', '#A6D8C2'), ('#573D7E', '#C0A2E4'), ('#8E3430', '#F0935F'))
    o = himmel(p, gx, gy, 120, 640)
    fern = ''
    for i, (f, op, anz, b0, b1) in enumerate(((p['himmel'][3], 0.55, 30, 10, 20), (p['himmel'][2], 1, 26, 16, 30), (p['wald'][0], 1, 18, 24, 44))):
        d, hl = '', ''
        for k in range(anz):
            x, b = -20 + k * 1960 / anz + U(-30, 30), U(b0, b1)
            if i == 2 and 760 < x < 1190:
                continue
            x2, x3 = x + U(-14, 14), x + U(-34, 34)
            d += strom([(x, 790), (x2, 420), (x3, -20)], [b * 1.4, b, b * 0.8])
            s = 1 if x < gx else -1
            d += strom([(x2, 380), (x2 + s * 34, 300), (x2 + s * 40, 210)], [b * 0.5, b * 0.35, 1]) if k % 3 == 0 else ''
            hl += ''.join(keil((x2 + s * b * 0.42 + U(-2, 2), y), (x2 + s * b * 0.42, y - U(30, 90)), U(1, 2.2)) for y in [U(120, 740) for _ in range(5)])
        fern += f'<g id="staemme-{i}">' + P(d, f, op) + P(hl, p['waldl'], (0.35, 0.5, 0.7)[i]) + '</g>'
    st = ''.join(L([(a, -10), (a + b, -10), (c + d, 780), (c, 780)]) for a, b, c, d in ((830, 40, 560, 110), (930, 30, 830, 90), (1020, 46, 1050, 130), (1130, 30, 1330, 90)))
    o += gruppe('staemme-fern', fern) + gruppe('lichtstrahlen', P(st, p['gestirn'], 0.07))
    o += nebel(p, 'nebel-hinten', ((960, 700, 1500, 40, 0.3, 70), (960, 640, 1000, 24, 0.18, 30)))
    kt = [(-20, 734), (300, 754), (640, 738), (980, 744), (1300, 732), (1620, 758), (1940, 730)]
    gr = gelaende(kt, 1100, p['boden'], p['bodenl'], 330, w=1.1)
    wg, br = [(990, 743), (1020, 778), (920, 832), (1000, 914), (920, 1002), (960, 1110)], [16, 44, 88, 148, 236, 340]
    weg = rund([(x - b / 2, y) for (x, y), b in zip(wg, br)]) + 'L' + rund([(x + b / 2, y) for (x, y), b in zip(wg, br)][::-1])[1:] + 'Z'
    gr += form(rau(weg, 3, 22), p['weg'], 4)
    fw, fb = linie([(b, a) for a, b in wg]), linie([(b, c) for (_, b), c in zip(wg, br)])
    gr += P(''.join(keil((fw(y) + U(-0.44, 0.24) * fb(y), y), (fw(y) + U(-0.2, 0.42) * fb(y), y + U(-3, 3)), U(1, 2.8)) for y in [U(770, 1080) for _ in range(80)]), K, 0.5)
    lb = [('', p['bodenl']), ('', p['holzl']), ('', p['glut'])]
    lb = [[d, f] for d, f in lb]
    for _ in range(210):
        x, y, a = U(0, 1920), U(772, 1078), U(-0.7, 0.7)
        g = 5 + (y - 760) / 34
        lb[z.choice((0, 0, 0, 0, 1, 1, 1, 1, 1, 2))][0] += strom([(x, y), (x + math.cos(a) * g * 0.7, y + math.sin(a) * g * 0.5), (x + math.cos(a) * g * 1.5, y + math.sin(a) * g)], [0.6, g * 0.6, 0.5])
    o += gruppe('waldboden', gr, ''.join(P(d, f) for d, f in lb))

    def pilze(name, liste):
        hof = ''.join(schein(x, y - h * 0.85, h * 0.95, gift[g][1], 0.055 if tag else 0.085) for x, y, h, g in liste)
        return gruppe(name, hof, *(bei(x, y, leuchtpilz(p, *gift[g], i * 3 + 2, h)) for i, (x, y, h, g) in enumerate(liste)))
    o += gruppe('dorf', bei(960, 748, dorf(p, 0.3)))
    o += gruppe('hirsch', bei(1080, 772, hirsch(p), 0.95))
    o += pilze('pilze-hinten', ((566, 826, 84, 0), (612, 836, 54, 1), (784, 806, 46, 0), (1164, 810, 56, 2), (1204, 820, 86, 1), (1398, 840, 70, 0), (1362, 852, 44, 1), (826, 814, 32, 0)))
    o += gruppe('buchen', *(buche(p, x, b, s, f, 0.9) for x, b, s, f in ((452, 66, 3, 846), (694, 52, 8, 806), (1262, 56, 5, 810), (1496, 70, 12, 852))))
    gr = buche(p, 206, 160, 7, 984, 1.2) + buche(p, 1736, 176, 21, 998, 1.2)
    # Der bewohnte Baum: Tür mit Nieten, Fensterlicht, Namensschild aus Horn
    tx, ty = 1726, 974
    wuerfeln(9)
    gr += schein(tx, ty - 70, 150, p['fenster'], 0.09)
    t = rau(f'M{tx - 50} {ty}Q{tx - 54} {ty - 64} {tx - 44} {ty - 104}Q{tx - 4} {ty - 150} {tx + 42} {ty - 106}Q{tx + 52} {ty - 60} {tx + 50} {ty}Z', 1.2, 14)
    gr += form(t, p['holz'], 9) + P(''.join(keil((tx - 38 + i * 9, ty - 4), (tx - 36 + i * 8.6, ty - 98 - (4 - abs(i - 4)) * 6), 1.6) for i in range(9)), p['holzl'])
    gr += form(L([(tx - 50, ty - 34), (tx + 34, ty - 37), (tx + 34, ty - 27), (tx - 50, ty - 24)]) + L([(tx - 48, ty - 92), (tx + 32, ty - 95), (tx + 32, ty - 85), (tx - 48, ty - 82)]), p['metall'], 3)
    gr += form(herz_d(tx - 2, ty - 116, 26), p['fenster'], 4) + f'<path d="M{tx + 30} {ty - 62}a8 8 0 1 0 9 0" fill="none" stroke="{p["messing"]}" stroke-width="4"/>'
    gr += form(rau(rund([(tx - 66, ty + 10), (tx, ty - 6), (tx + 70, ty + 8), (tx + 60, ty + 26), (tx - 60, ty + 26)], True), 1.5, 16), p['stein'], 4) + schein(tx - 6, 700, 90, p['fenster'], 0.1)
    fe = rau(rund([(tx - 38, 706), (tx - 6, 668), (tx + 28, 702), (tx + 22, 742), (tx - 32, 744)], True), 1.4, 12)
    gr += form(fe, p['fenster'], 8) + P(L([(tx - 8, 668), (tx - 3, 668), (tx - 3, 744), (tx - 8, 744)]) + L([(tx - 38, 706), (tx + 28, 704), (tx + 28, 709), (tx - 38, 711)]) + f'M{tx + 5} 730H{tx + 19}L{tx + 17} 744H{tx + 7}ZM{tx + 11} 731L{tx + 3} 716L{tx + 11} 722L{tx + 12} 709L{tx + 15} 722L{tx + 22} 715L{tx + 14} 731Z', K)
    hz = rau(herz_d(200, 434, 74, -6), 2, 12)
    gr += form(hz, K, 5) + P(federn(hz, 2.4, 1, 1.2, (-0.6, 0.8)), p['rindel']) + P(strom([(166, 404), (194, 430), (206, 434), (238, 464)], [2, 5, 5, 2]), p['rindel'])
    gr += f'<g transform="translate({tx - 38} 768)" opacity="0.9">{tuch(74, 44, 2)}</g>' + bei(188, 800, anarchie(54, K))
    o += gruppe('hausbaum', gr)
    # Lampen an einem alten Kabel
    ka, la_ = '', ''
    for (x0, y0), (x1, y1), dh, k in (((232, 420), (440, 356), 44, 2), ((462, 350), (690, 276), 48, 3), ((706, 274), (1252, 276), 92, 6), ((1270, 280), (1486, 350), 48, 3), ((1506, 356), (1690, 428), 44, 2)):
        ka += f'M{x0} {y0}Q{(x0 + x1) / 2} {(y0 + y1) / 2 + dh * 2} {x1} {y1}'
        for i in range(k):
            t = (i + 0.5) / k
            x, y = x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + dh * 4 * t * (1 - t)
            la_ += f'<g>{teil("glimmen", schein(x, y + 18, 46, p["fenster"], 0.1), x % 30 / 10, name="lampe")}{form(f"M{n(x - 5)} {n(y + 6)}Q{n(x - 13)} {n(y + 22)} {n(x)} {n(y + 31)}Q{n(x + 13)} {n(y + 22)} {n(x + 5)} {n(y + 6)}Z", p["fenster"], 3)}{P(f"M{n(x - 6)} {n(y - 2)}h12v9h-12Z", K)}</g>'
    o += gruppe('lichterkette', f'<path d="{ka}" fill="none" stroke="{K}" stroke-width="4"/>', la_)
    # Blätterdach als zerfetzte Silhouette
    wuerfeln(61)
    dach, dh = '', ''
    f = linie([(-40, 330), (140, 230), (420, 120), (760, 84), (960, 60), (1200, 88), (1500, 124), (1790, 240), (1960, 340)])
    pts = [(-40, -40)]
    x = -40
    while x < 1960:
        t = f(x)
        pts += [(x, t * U(0.62, 0.86)), (x + U(8, 18), t * U(0.95, 1.2))]
        x += U(16, 32)
    dach = L(pts + [(1960, -40)])
    for _ in range(620):
        x = U(-20, 1940)
        y = f(x) * U(0.1, 1.12)
        a, l = U(0.6, 2.5), U(12, 26)
        q = strom([(x, y), (x + math.cos(a) * l * 0.5, y + math.sin(a) * l * 0.5), (x + math.cos(a) * l, y + math.sin(a) * l)], [1, l * 0.42, 0.5])
        if U(0, 1) < 0.5:
            dach += q
        else:
            dh += q
    o += gruppe('blaetterdach', P(dach, p['vorn']), P(dh, p['wald'][0] if not tag else p['wiese']), P(''.join(keil((x, f(x) * t), (x + U(-10, 14), f(x) * t + U(10, 24)), 2.2) for x, t in [(U(300, 1640), U(0.7, 1.1)) for _ in range(150)]), p['wiesel'], 0.8))
    o += pilze('pilze-vorn', ((436, 996, 256, 2), (566, 1028, 146, 1), (352, 1036, 124, 0), (1440, 1002, 220, 1), (1330, 1034, 120, 0), (1540, 1046, 146, 2), (648, 1056, 74, 0), (1256, 1060, 66, 2)))
    wuerfeln(77)
    vg = bei(748, 1056, fels(p, 130, 62)) + bei(1186, 1030, fels(p, 110, 52)) + ''.join(bei(x, y, farnbusch(p, i + 1, h)) for i, (x, y, h) in enumerate(((80, 1072, 230), (260, 1090, 150), (1856, 1076, 230), (1664, 1092, 150), (500, 1092, 100), (1410, 1094, 104))))
    sp = ''.join(teil('steigen', f'<circle cx="{n(x)}" cy="{n(y)}" r="{n(g * 3.4)}" fill="{f}" fill-opacity=".14"/><circle cx="{n(x)}" cy="{n(y)}" r="{n(g)}" fill="{f}"/>', i * 4.3 % 12, h=180, x=12 + i * 5 % 14, name='leuchtspore') for i, (x, y, g, f) in enumerate([(U(300, 1640), U(440, 700), U(1.8, 3.8), gift[z.choice((0, 0, 1, 2))][1]) for _ in range(40)]))
    return o + nebel(p, 'nebel-vorn', ((500, 900, 800, 18, 0.16, 26), (1440, 910, 800, 18, 0.16, 26))) + gruppe('leuchtsporen', sp) + gruppe('farne', vg)


_MALER = dict(
    steinbruch=(steinbruch, 'Basaltsteinbruch als Amphitheater'), maar=(maar, 'Maar mit Ungeheuer'),
    streuobstwiese=(streuobstwiese, 'Streuobstwiese mit Instrumenten'), buchenwald=(buchenwald, 'Buchenwald mit Leuchtpilzen'), **STEININGEN,
)


def _mit(fn):
    return lambda p: fn(MNACHT if p['stern'] else MTAG)


LANDSCHAFTEN = {name: (_mit(fn), titel) for name, (fn, titel) in _MALER.items()}
