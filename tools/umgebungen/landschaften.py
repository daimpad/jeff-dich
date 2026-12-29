"""Vier Eifel-Landschaften im Stil „Metal-Plattencover“: Maar, Basaltsteinbruch, Streuobstwiese, Buchenwald.

`p` ist die Palette der Tageszeit (TAG oder NACHT aus objekte.py); gezeichnet wird mit der passenden Palette aus metal.py.
"""

import math

from metal import *  # noqa: F403
from metal import K, L, P, U, bei, bogenkeil, federn, form, kante, keil, koerper, linie, n, pt, rund, schein, strom, tusche, wuerfeln
from motive import anarchie, logo, regenbogenflagge
from zeichnen import herz_d, neue_id


def gruppe(name, *teile):
    return f'<g id="{name}">' + ''.join(teile) + '</g>'


def fahne(p, x, y, h, b=110, links=False):
    """Regenbogenflagge am Holzmast; (x, y) = Fuß, h = Masthöhe."""
    o = form(L(kante([(-4, 2), (4, 2), (3, -h), (-3, -h), (-4, 2)], 0.8, 30)), p['holz'], 3) + P(''.join(keil((1, -t), (1, -t - 22), 1.3) for t in range(8, int(h) - 24, 30)), p['holzl'])
    t = f'<g transform="translate({n((-1 if links else 1) * (b / 2 + 3))} {n(-h + b * 0.34)}) scale({-1 if links else 1} 1)" opacity="{0.94 if p["zeit"] == "tag" else 0.84}">{regenbogenflagge(b, b * 0.62, b * 0.05)}</g>'
    return bei(x, y, t + o + f'<circle cx="0" cy="{-h - 4}" r="5" fill="{p["messing"]}" stroke="{K}" stroke-width="2.4"/>', klasse='fahne')


# --- Maar -----------------------------------------------------------------

def ungeheuer(p):
    """Bewohner des Maars mit Nietenhalsband; Nullpunkt = Wasserlinie unter dem Hals."""
    hals = strom([(-10, 60), (-26, -30), (-58, -110), (-52, -196), (-2, -262), (30, -286)], [158, 128, 92, 76, 78, 70])
    kopf = 'M-22 -300Q-6 -346 48 -350L84 -338Q104 -322 128 -322Q168 -330 192 -306Q204 -290 196 -272L92 -256L150 -238Q176 -232 178 -214Q160 -196 116 -200Q70 -202 40 -216Q-2 -230 -22 -262Z'
    r1, r2 = 'M120 60Q136 -44 214 -76Q290 -92 336 -20Q352 14 356 60Z', 'M392 60Q400 0 440 -18Q486 -22 506 60Z'
    schw = strom([(548, 60), (566, -10), (602, -62), (590, -118), (560, -140)], [44, 34, 26, 16, 3]) + L([(566, -128), (530, -176), (566, -158), (580, -190), (592, -150), (626, -160), (598, -120)])
    st = ''
    for x, y, w, l in ((-112, -44, -76, 44), (-110, -92, -72, 54), (-104, -140, -84, 60), (-94, -188, -78, 62), (-74, -234, -60, 66), (-48, -274, -48, 74), (-22, -306, -36, 86), (8, -330, -22, 84), (36, -342, -8, 64)):
        a = math.radians(w)
        c, s = math.cos(a), math.sin(a)
        st += f'M{n(x - c * 17)} {n(y - s * 17)}Q{n(x + s * l * 0.5 - 6)} {n(y - c * l * 0.55)} {n(x + s * l)} {n(y - c * l)}Q{n(x + s * l * 0.3 + 12)} {n(y - c * l * 0.35)} {n(x + c * 19)} {n(y + s * 19)}Z'
    for x, y, l in ((158, -50, 44), (196, -72, 58), (238, -84, 64), (280, -74, 54), (316, -44, 40), (424, -12, 34), (456, -20, 40), (486, -2, 26)):
        st += f'M{x - 18} {y + 16}Q{x - 16} {y - l * 0.5} {x - 24} {y - l}Q{x + 8} {y - l * 0.4} {x + 20} {y + 18}Z'
    f, h = p['tier'], p['tierl']
    o = form(st, p['glut'], 5) + P(federn(st, 2, 0.8, 1.2, (1, -0.2)), K) + form(hals + r1 + r2 + schw, f, 7)
    o += form(kopf, f, 7) + P(hals, f)
    z = ''
    for i, x in enumerate(range(74, 192, 15)):
        yo = -270 - (x - 74) * 0.055
        z += L([(x, yo), (x + 14, yo - 1), (x + 6 + U(-2, 2), yo + (24 if i in (1, 6) else 15))])
        if 82 < x < 172:
            yu = -226 + (x - 80) * 0.03
            z += L([(x - 4, yu), (x + 9, yu + 1), (x + 3, yu - (20 if i == 4 else 12))])
    sh = strom([(-66, 60), (-82, -30), (-98, -110), (-84, -190), (-40, -252)], [60, 50, 34, 26, 4]) + 'M128 60Q144 -30 200 -56Q176 0 190 60ZM396 60Q404 14 430 -4Q420 24 428 60ZM-18 -258Q20 -226 60 -214Q110 -200 160 -204Q120 -192 70 -198Q10 -206 -18 -230Z'
    for i in range(30):
        t = i / 30
        y, x = 50 - t * 290, -60 - 36 * math.sin(t * 2.6) + 96 * max(0, t - 0.62)
        sh += keil((x - 14, y), (x + U(18, 46) * (1 - t * 0.4), y - U(4, 14)), U(2.4, 4))
    li = ''
    for i in range(34):
        t = i / 33
        y, x = 48 - t * 300, 62 - 62 * math.sin(t * 2.3) - 8 * t + 150 * max(0, t - 0.72)
        li += keil((x - U(14, 40) * (1 - t * 0.35), y - 8), (x, y), U(2, 3.8), 0.08)
    for i in range(20):
        t = i / 19
        x, y = 216 + t * 122, -68 + t ** 2 * 74
        li += keil((x, y), (x - U(4, 18), y + U(24, 58)), U(2, 3.6), 0.06)
    li += ''.join(keil((452 + i * 6, -8 + i * i * 0.9), (448 + i * 6, 20 + i * 5), 2.4) for i in range(8))
    li += ''.join(keil((100 + i * 7.6, -316 + abs(i - 7) * 0.6), (94 + i * 7.6, -300 + U(-2, 8)), 2) for i in range(13))
    li += ''.join(keil((6 + i * 7, -334 - i * 1.4), (i * 7, -308 + U(-4, 8)), 2) for i in range(9)) + ''.join(keil((94 + i * 9, -226 + i), (90 + i * 9, -212 + i * 0.6), 1.7) for i in range(9))
    o += P(sh, K) + P(li, h)
    o += form('M46 -308Q66 -300 98 -304Q92 -282 70 -282Q52 -286 46 -308Z', p['auge'], 4) + P('M74 -302L82 -302L79 -284L73 -285ZM30 -322L62 -318L108 -304L104 -314L70 -332L40 -334ZM176 -300q8 -6 12 2q-6 4 -12 -2Z', K)
    # Das offene Maul ist ausgespart: zwischen den Zähnen sieht man die Landschaft
    i = neue_id('clip')
    o = f'<mask id="{i}" maskUnits="userSpaceOnUse" x="-300" y="-500" width="1100" height="700"><path fill="#FFF" d="M-300 -500H800V200H-300Z"/><path fill="#000" d="M56 -262Q120 -276 214 -275L214 -227L178 -226Q110 -214 62 -236Z"/></mask><g mask="url(#{i})">{o}</g>'
    o += P(tusche('M196 -275Q120 -276 56 -262L62 -236Q110 -214 178 -226', 5, 1), K) + form(z, p['horn'], 2)
    o += ''.join(f'<path d="M182 -286a11 11 0 1 0 13 -2" fill="none" stroke="{f_}" stroke-width="{b}"/>' for f_, b in ((K, 9), (p['horn'], 4.5)))
    return o + P('M-102 -150Q-58 -126 -10 -146L-10 -118Q-58 -98 -104 -122Z', K) + nieten(p, [(-92 + i * 15.6, -132 + math.sin(i / 5 * 3.14) * 9) for i in range(6)])


def wacholder(p, h):
    """Wacholder, wie er auf den Heiden der Eifel steht: schmale, zottige Säule."""
    d, l = strom([(0, 4), (-h * 0.03, -h * 0.4), (h * 0.02, -h)], [h * 0.36, h * 0.34, 2]), ''
    for _ in range(int(h * 1.1)):
        t = U(0, 0.94)
        x, y = U(-0.19, 0.19) * h * (1 - t * 0.8), -h * t
        q = keil((x, y), (x * 1.5 + U(-2, 2), y - h * U(0.08, 0.2)), h * 0.045)
        if x > 0 and U(0, 1) < 0.5:
            l += q
        else:
            d += q
    return P(d, K) + P(l, p['waldl'])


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
    return gruppe('steg', o) + bei(641, 688, laterne(p), name='laterne', klasse='licht')


def wasser(p, gx, ufer, unten=1090, anz=330):
    """See mit Schnittwellen und Lichtbahn unter dem Gestirn."""
    o = P(L(kante(ufer, 3, 40) + [(1940, unten), (-20, unten)]), p['see']) + P(tusche(L(ufer, False), 3, 1), K)
    y0, s, sp = ufer[0][1], '', ''
    for _ in range(anz):
        y = y0 + 6 + (U(0, 1) ** 1.25) * (unten - y0 - 30)
        t = (y - y0) / 450
        x, l = U(-60, 1900), U(30, 130) * (0.6 + t * 1.3)
        s += keil((x, y), (x + l, y + U(-3, 3)), U(0.7, 1.5) * (0.8 + t * 1.6), U(-0.02, 0.02))
    for i in range(int((unten - y0) / 6.4)):
        b, x = (30 + i * 1.5) * U(0.5, 1.4), gx + U(-16, 16) - i * 0.6
        sp += keil((x - b, y0 + i * 6.4), (x + b, y0 + i * 6.4 + U(-2, 2)), U(1.6, 4.2))
    return gruppe('see', o, f'<g id="wellen">{P(s, p["seel"], 0.6)}</g><g id="lichtbahn">{P(sp, p["gestirn"])}</g>')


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
    o += gruppe('kraterrand', kr, waldsaum(p, f, 500, 1960, gx, ((0, 60, 104, 24), (56, 74, 128, 30), (118, 80, 140, 33)), 604))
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
    tier = f'<clipPath id="clip-wasserlinie"><path d="M600 200H1700V796H600Z"/></clipPath><g clip-path="url(#clip-wasserlinie)">{bei(880, 784, ungeheuer(p), 1.08, name="ungeheuer")}</g>'
    s, d = '', ''
    for _ in range(120):
        t, x, l = U(0, 1), 770 + U(0, 730), U(30, 110)
        s += keil((x - l, 796 + t * 74), (x + l, 796 + t * 74 + U(-3, 3)), U(1.6, 4.6) * (1 - t * 0.5))
    for _ in range(50):
        x, y = 800 + U(0, 640), 800 + U(0, 60)
        d += keil((x - 70, y), (x + 70, y + U(-3, 3)), U(3, 7))
    o += gruppe('maarwesen', tier, P(d, K), P(s, p['nebel'], 0.6))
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


def spiegelkugel(p):
    """Discokugel an der Krankette; Nullpunkt = Aufhängung."""
    o = ''
    for i in range(8):
        o += f'<ellipse cx="{(i % 2) * 1.6 - 0.8}" cy="{i * 9.6 + 4}" rx="{4.6 if i % 2 else 2.4}" ry="6.6" fill="none" stroke="{K}" stroke-width="5"/><ellipse cx="{(i % 2) * 1.6 - 0.8}" cy="{i * 9.6 + 4}" rx="{4.6 if i % 2 else 2.4}" ry="6.6" fill="none" stroke="{p["metall"]}" stroke-width="2"/>'
    r, cy = 50, 134
    o += form(L([(-9, 78), (9, 78), (12, 90), (-12, 90)]), p['metall'], 3) + f'<circle cx="0" cy="{cy}" r="{r + 3}" fill="{K}"/>'
    # Spiegelplättchen in Breitenkreisen, Licht von links oben
    f = {}
    for i in range(9):
        a0, a1 = (math.radians(-90 + 20 * k) for k in (i, i + 1))
        for j in range(10):
            b0, b1 = (math.radians(-90 + 18 * k) for k in (j, j + 1))
            q = [(math.sin(b) * math.cos(a) * r, cy + math.sin(a) * r) for a, b in ((a0 + 0.03, b0 + 0.03), (a0 + 0.03, b1 - 0.03), (a1 - 0.03, b1 - 0.03), (a1 - 0.03, b0 + 0.03))]
            am, bm = (a0 + a1) / 2, (b0 + b1) / 2
            h = -0.5 * math.sin(bm) * math.cos(am) - 0.65 * math.sin(am) + 0.57 * math.cos(am) * math.cos(bm) + U(-0.22, 0.22)
            farbe = p['horn'] if h > 0.92 else p['metall'] if h > 0.55 else p['steinl'] if h > 0.25 else p['stein']
            if U(0, 1) < 0.09:
                farbe = p['glut2']
            f[farbe] = f.get(farbe, '') + L(q)
    o += ''.join(P(d, c) for c, d in f.items())
    return o + P(''.join(keil((x - l, y), (x + l, y), 3.4) + keil((x, y - l), (x, y + l), 3.4) for x, y, l in ((-20, 110, 17), (24, 142, 10))), p['horn'])


def grubenkran(p):
    """Alter Grubenkran, wie er in den Mayener und Mendiger Lavabrüchen stand."""
    hz, hl = p['holz'], p['holzl']

    def balken(a, b, w):
        dx, dy = b[0] - a[0], b[1] - a[1]
        l = math.hypot(dx, dy)
        nx, ny = -dy / l * w / 2, dx / l * w / 2
        d = L(kante([(a[0] + nx, a[1] + ny), (b[0] + nx, b[1] + ny), (b[0] - nx, b[1] - ny), (a[0] - nx, a[1] - ny), (a[0] + nx, a[1] + ny)], 1.5, 30))
        s = ''.join(keil((a[0] + dx * t - nx * q, a[1] + dy * t - ny * q), (a[0] + dx * min(1, t + 0.13) - nx * q, a[1] + dy * min(1, t + 0.13) - ny * q), 1.5) for t, q in [(U(0, 0.88), U(-0.1, 0.8)) for _ in range(int(l / 13))])
        return form(d, hz, 4.4) + P(s, hl)
    o = balken((42, 0), (-4, -262), 20) + balken((-46, 0), (6, -262), 22)
    for y, a in ((-60, 44), (-125, 32), (-190, 20)):
        o += balken((-a - 6, y + 3), (a + 8, y - 3), 13) + ''.join(f'<circle cx="{x}" cy="{y}" r="3" fill="{hl}"/>' for x in (-a + 4, a - 4))
    o += balken((4, -240), (8, -304), 15) + balken((-108, -202), (272, -324), 17)
    o += f'<path d="M9 -300L262 -326M9 -300L-96 -208" fill="none" stroke="{K}" stroke-width="4"/><path d="M9 -300L262 -326M9 -300L-96 -208" fill="none" stroke="{p["metall"]}" stroke-width="1.4"/>'
    o += koerper(L(kante([(-134, -214), (-92, -222), (-80, -172), (-122, -160), (-134, -214)], 2, 18)), p['stein'], p['steinl'], 4)
    return o + bei(260, -318, spiegelkugel(p), 0.86, name='spiegelkugel') + ''.join(form(f'M{x - 9} {y}a9 9 0 1 0 18 0a9 9 0 1 0 -18 0Z', p['metall'], 3) for x, y in ((9, -300), (260, -322)))


def uhu(p):
    """Uhu mit Federohren und schlechter Laune; brütet in Eifeler Steinbrüchen. 110 hoch."""
    f, h = p['holz'], p['holzl']
    o = ''.join(form(f'M{s * 24} -70Q{s * 40} -92 {s * 46} -118Q{s * 18} -100 {s * 6} -80Z', f, 4) for s in (-1, 1))
    o += koerper(rund([(-28, 0), (-40, -34), (-34, -74), (0, -88), (34, -74), (40, -34), (28, 0), (0, 8)], True), f, h, 4.5, (0.6, -0.8), 8, dicht=1.5)
    o += P(''.join(keil((x, y), (x + U(-3, 3), y + 12), 2) for x, y in [(-14 + (i % 5) * 7 + U(-1, 1), -42 + (i // 5) * 11) for i in range(18)]), h)
    for s in (-1, 1):
        o += form(f'M{s * 4} -60Q{s * 12} -70 {s * 28} -72Q{s * 28} -52 {s * 14} -50Q{s * 5} -52 {s * 4} -60Z', p['auge'], 3.6) + f'<circle cx="{s * 15}" cy="-61" r="4.6" fill="{K}"/>' + P(f'M{s * 2} -60L{s * 34} -80L{s * 30} -70L{s * 4} -54Z', K)
        o += P(''.join(f'M{s * (8 + i * 6)} 2l-3 13l6 0Z' for i in range(3)), p['horn'])
    return o + form('M-6 -56L6 -56L1 -38Z', p['horn'], 3)


def fackel(p, x, y, h=74):
    o = P(L(kante([(x - 3, y), (x - 4, y - h), (x + 4, y - h), (x + 4, y)], 1, 20)), K) + P(keil((x + 1, y - 4), (x + 1, y - h + 4), 1), p['holzl'])
    o += schein(x, y - h - 18, 74, p['fenster'], 0.1) + form(L([(x - 9, y - h - 4), (x + 9, y - h - 4), (x + 6, y - h + 14), (x - 6, y - h + 14)]), p['metall'], 2.6)
    b = y - h - 4
    return o + f'<g class="flamme">{P(f"M{x - 10} {b}Q{x - 15} {b - 18} {x - 4} {b - 30}Q{x - 3} {b - 20} {x + 2} {b - 23}Q{x} {b - 38} {x + 8} {b - 48}Q{x + 7} {b - 30} {x + 13} {b - 22}Q{x + 15} {b - 8} {x + 9} {b}Z", p["glut"]) + P(f"M{x - 5} {b}Q{x - 8} {b - 12} {x} {b - 18}Q{x + 4} {b - 14} {x + 6} {b - 22}Q{x + 10} {b - 8} {x + 5} {b}Z", p["auge"])}</g>'


def riss(x, y, a, l, b):
    """Riss im Stein: unregelmäßiger Verlauf mit Seitenästen, läuft spitz aus. Bewusst kein Zickzack wie bei einem Blitz."""
    li, re, o, k, q = [], [], '', max(4, int(l / 13)), 0
    for i in range(k + 1):
        t = i / k
        q, w = 0 if i == 0 else q + U(-5, 5) - q * 0.15, b * (1 - t) ** 0.8 / 2 * U(0.75, 1.2)
        cx, cy = x + math.cos(a) * l * t - math.sin(a) * q, y + math.sin(a) * l * t * 0.86 + math.cos(a) * q
        li.append((cx - math.sin(a) * w, cy + math.cos(a) * w))
        re.append((cx + math.sin(a) * w, cy - math.cos(a) * w))
        if 1 < i < k and U(0, 1) < 0.42:
            v = a + (1 if U(0, 1) < 0.5 else -1) * U(0.4, 0.9)
            o += keil((cx, cy), (cx + math.cos(v) * l * 0.24, cy + math.sin(v) * l * 0.24), w * 1.3)
    return L(li + re[::-1]) + o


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
    o += gruppe('wald', P(L([(-20, 700), *kt, (1940, 700)]), p['wald'][1]), waldsaum(p, f, -20, 1950, gx, ((0, 80, 150, 27), (34, 70, 120, 34))))
    boden = P(L([(-20, 560), (1940, 560), (1940, 1090), (-20, 1090)]), p['boden'])
    boden += P(''.join(keil((x, y), (x + U(20, 110), y + U(-3, 3)), U(0.8, 2.6)) for x, y in [(U(300, 1560), U(700, 1076)) for _ in range(170)]), p['bodenl'])
    o += gruppe('grubenboden', boden) + gruppe('basaltraenge', basaltfeld(p, y0, zellen, gx))
    # Riss in der Wand, dahinter Glut; die Herzform ergibt sich aus dem Bruch
    hx, hy = 960, 326
    ri = ''
    for w, l in ((-168, 120), (-139, 74), (-112, 46), (-66, 58), (-34, 96), (-6, 150), (24, 70), (52, 112), (88, 150), (124, 84), (158, 60)):
        ri += riss(hx + math.cos(math.radians(w)) * 44, hy + math.sin(math.radians(w)) * 40, math.radians(w), l + 30, 15)
    herz = rau(herz_d(hx, hy, 160, -4), 5, 13)
    kern = rau(herz_d(hx + 3, hy + 2, 116, 2), 5, 13)
    gl = schein(hx, hy, 210, p['glut'], 0.09) + P(tusche(ri, 4, 1), K) + P(ri, p['glut']) + form(herz, p['glut'], 8) + P(kern, p['glut2']) + P(federn(kern, 3, 1, 1.4, (0.3, -0.9)), K)
    o += gruppe('glutherz', gl)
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

def stiel(p, l=84):
    """Seil zum Ast, l = Länge über dem Instrument."""
    return P(strom([(0, 6), (-3, -l * 0.4), (2, -l)], [9, 9, 8]), K) + P(strom([(0, 4), (-3, -l * 0.4), (2, 3 - l)], [3.4, 3.4, 3]), p['holzl'])


def bass(p):
    """Bass mit Sternkorpus, hängt am Kopf; 250 hoch."""
    o = koerper('M-10 116L-6 110L6 110L10 116L22 146L62 134L38 178L58 232L6 208L-44 244L-32 186L-62 150L-22 148Z', p['petrol'], None, 4.6, (0.6, -0.8), 7, 1, 1.2, 1.3)
    o += f'<path d="M-9 122L-17 154L-48 155L-25 184L-34 230L6 200L46 219L30 176L49 145L18 153L9 122" fill="none" stroke="{p["horn"]}" stroke-width="1.5" stroke-linejoin="round"/>'
    o += P(''.join(keil((44 - i * 3, 150 + i * 6), (32 - i * 2, 155 + i * 6), 1.5) for i in range(5)) + ''.join(keil((38 + i * 3, 198 + i * 5), (26 + i * 3, 198 + i * 5), 1.5) for i in range(4)), p['seel'])
    for x, y, s in ((-9, 9, -1), (-9, 22, -1), (10, 6, 1), (10, 19, 1)):
        o += mechanik(p, x, y, s)
    o += form('M-7 36L-12 28L-14 2Q-4 6 2 -4Q10 -2 17 0L12 28L7 36Z', '#15181A', 3.4) + f'<path d="M-9 27L-10 7Q-2 8 3 1L12 4L9 27" fill="none" stroke="{p["horn"]}" stroke-width="1.1"/>'
    brett, saiten = griffbrett(p, 36, 146, 5, 7, 20, 4, 196)
    o += brett + tonabnehmer(p, 158, 10, 9, 4) + tonabnehmer(p, 177, 10, 9, 4) + form(L([(-12, 191), (12, 191), (12, 199), (-12, 199)]), p['metall'], 1.8) + saiten
    st = ((-7, 22), (-8, 9), (8, 19), (9, 6))
    o += '<path d="' + ''.join(f'M{x0} 36L{x} {y}' for x0, (x, y) in zip((-3.6, -1.2, 3.6, 1.2), st)) + f'" fill="none" stroke="{p["horn"]}" stroke-width=".8"/>'
    o += ''.join(f'<circle cx="{x}" cy="{y}" r="2.2" fill="{p["metall"]}"/><circle cx="{x}" cy="{y}" r=".9" fill="{K}"/>' for x, y in st)
    return o + drehknopf(p, 24, 188) + drehknopf(p, 32, 201)


def v_haengend(p, farbe=None):
    return f'<g transform="translate(0 238)">{gitarre_v(p, farbe)}</g>'


def trommel(p):
    """Trommel mit dem Jeff-Dich-Monogramm auf dem Kessel."""
    d = 'M-50 34L-46 100Q0 122 46 100L50 34Z'
    o = f'<path d="M-46 30Q-30 -2 0 0Q30 -2 46 30" fill="none" stroke="{K}" stroke-width="4"/>' + koerper(d, p['lack'], None, 5) + form('M-52 34Q0 56 52 34Q50 14 0 14Q-50 14 -52 34Z', p['horn'], 4)
    o += P(''.join(keil((-30 + i * 9, 26 + U(-3, 3)), (-16 + i * 9, 32 + U(-3, 3)), 1.3) for i in range(6)), K)
    o += monogramm(p['horn'], 1, 76, 58)
    return o + P(''.join(L([(x, 36), (x + 4, 36), (x + 3, 104), (x, 104)]) for x in (-40, 34)), p['metall'])


def trompete(p):
    o = form(strom([(0, 2), (0, 40), (0, 104), (0, 128)], [9, 9, 11, 24]), p['messing'], 4) + koerper('M-9 122Q-12 146 -42 168Q0 180 42 168Q12 146 9 122Z', p['messing'], p['horn'], 4.4, schatten=8)
    o += ''.join(f'<path d="M4 44C48 36 48 110 4 102" fill="none" stroke="{f}" stroke-width="{b}"/>' for f, b in ((K, 13), (p['messing'], 6.5)))
    return o + ''.join(form(f'M10 {y}L36 {y - 2}L36 {y + 8}L10 {y + 9}Z', p['messing'], 3) for y in (56, 71, 86))


def mikro(p):
    o = form('M-6 0L6 0L13 84L-13 84Z', '#1A1E20', 4) + P(keil((4, 8), (8, 78), 2), p['metall']) + form('M-17 82H17V92H-17Z', p['messing'], 3)
    return o + koerper(rund([(-17, 92), (-27, 108), (-23, 130), (0, 142), (23, 130), (27, 108), (17, 92)], True), p['metall'], p['horn'], 4.4, schatten=9) + P(''.join(keil((x, 96), (x * 0.9 + 7, 136), 1) for x in range(-20, 22, 7)) + ''.join(keil((-24, y), (24, y - 5), 1) for y in range(102, 136, 8)), K)


def becken(p):
    d = 'M-66 30Q-20 12 0 8Q20 12 66 40Q10 48 -66 30Z'
    return koerper(d, p['messing'], p['horn'], 4, schatten=6) + P(''.join(keil((-52 + i * 12, 30 + i * 0.8), (-24 + i * 8, 22 + i * 1.2), 1) for i in range(8)), K) + form('M-9 12Q0 -4 10 14Z', p['messing'], 3)


def steinkauz(p):
    """Steinkauz, Charaktervogel der Streuobstwiesen; schaut aus der Höhle. Nullpunkt = Unterkante."""
    o = koerper('M-19 0Q-24 -22 -17 -34Q0 -46 17 -34Q24 -22 19 0Z', p['holzl'], p['horn'], 3, (0.5, -0.8), 4)
    o += P(''.join(keil((x, y), (x, y + 6), 2.4) for x, y in ((-10, -10), (-3, -12), (5, -10), (12, -12), (-6, -5), (8, -5))), p['horn'])
    for t in (-1, 1):
        o += f'<circle cx="{t * 8}" cy="-24" r="7.4" fill="{p["horn"]}"/><circle cx="{t * 8}" cy="-23.5" r="5" fill="{p["auge"]}"/><circle cx="{t * 8 + 1}" cy="-23" r="2.6" fill="{K}"/>' + P(f'M{t * 1} -27L{t * 17} -34L{t * 16} -29L{t * 3} -24Z', K)
    return o + form('M-2.6 -21L2.6 -21L0 -14Z', p['horn'], 1.2)


def knorrbaum(p, x, y, h, seed, frucht, laub=1.0, spiegeln=False, gross=True):
    """Alter Obstbaum: gedrehter, hohler Stamm, kahle Zweige mit Laubresten; Früchte sind Instrumente."""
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
    if gross:
        o += bei(h * 0.016, -h * 0.205, steinkauz(p), h / 640)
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
        fr += bei(fx * h / 480, -fy * h / 480, stiel(p, 26 if fy > 290 else 84) + fn(p), fs * h / 480, U(-9, 9), klasse='frucht')
    return bei(x, y, o, 1, 0, spiegeln) + (f'<g transform="translate({x} {y})">{fr}</g>')


def bock(p, seed):
    """Zottiger Eifelbock mit gedrehten Hörnern und Irokesen. Etwa 190 breit, Blick nach rechts."""
    wuerfeln(seed)
    o = form(''.join(L([(x, -46), (x + 14, -46), (x + 11, 0), (x + 2, 0)]) for x in (-54, -34, 18, 38)), K, 2)
    zott = []
    for i in range(34):
        a = i * math.tau / 34
        q = 1 + (0.16 if i % 2 else -0.05) + U(-0.04, 0.05)
        zott.append((math.cos(a) * 78 * q - 4, -72 + math.sin(a) * 42 * q + (10 if i % 2 and math.sin(a) > 0 else 0)))
    o += koerper(L(zott), p['kopf'], None, 5, (0.4, -0.9), 14)
    li = ''
    for _ in range(80):
        a, q = U(0, 6.28), U(0.1, 0.9)
        x, y = math.cos(a) * 72 * q, -76 + math.sin(a) * 36 * q
        li += keil((x, y), (x + U(-14, 4), y + U(12, 24)), U(1.2, 2.8), 0.16)
    o += P(li, p['nebel'], 0.75)
    o += form('M56 -112L84 -128L104 -116L132 -76L128 -62L108 -58L86 -72L62 -70Z', '#15181A', 5) + P(''.join(keil((92 + i * 7, -112 + i * 9), (86 + i * 7, -96 + i * 8), 1.6) for i in range(5)), p['kopf'])
    for i, (w, l) in enumerate(((-46, 34), (-28, 46), (-10, 50), (8, 40))):
        o += bei(58 + i * 9, -114 - i * 3, form(f'M-7 6Q-5 {-l * 0.5} 4 {-l}Q8 {-l * 0.4} 8 6Z', p['glut'], 3), 1, w)
    horn = strom([(88, -118), (70, -146), (36, -142), (26, -112), (44, -94), (62, -104)], [22, 20, 17, 13, 9, 2])
    o += form(horn, p['horn'], 4.4) + P(''.join(keil((x - 4, y - 9), (x + 5, y + 8), 1.8) for x, y in ((80, -132), (68, -143), (54, -146), (40, -140), (29, -126), (28, -110), (38, -97))), K)
    o += form('M88 -102L108 -96L102 -84L90 -90Z', p['auge'], 3) + P('M97 -98L100 -97L98 -87L95 -88ZM82 -110L114 -98L110 -92Z', K)
    return o + ''.join(f'<path d="M124 -68a8 8 0 1 0 9 1" fill="none" stroke="{f}" stroke-width="{b}"/>' for f, b in ((K, 6.5), (p['horn'], 3)))


def bienenkasten(p):
    """Verstärker als Bienenkasten: Waben statt Lautsprecher."""
    o = P('M-60 0L-56 -20L-44 -20L-46 0ZM60 0L56 -20L44 -20L46 0Z', K) + form(L(kante([(-66, -16), (66, -18), (64, -152), (-65, -150), (-66, -16)], 1, 36)), '#15181A', 5)
    w = ''
    for j in range(4):
        for i in range(5):
            x, y = -44 + i * 21 + (j % 2) * 10, -38 - j * 18
            w += form(L([(x + math.cos(math.radians(30 + 60 * k)) * 11, y + math.sin(math.radians(30 + 60 * k)) * 11) for k in range(6)]), p['messing'] if (i * 3 + j) % 4 else K, 2.4, p['holzl'] if not (i * 3 + j) % 4 else K)
    o += w + form(L([(-54, -122), (54, -123), (54, -142), (-54, -141)]), p['messing'], 2.6) + ''.join(f'<circle cx="{x}" cy="-132" r="5" fill="{K}"/>' for x in (-42, -26, -10, 6)) + f'<circle cx="40" cy="-132" r="5.5" fill="{p["glut2"]}"/>'
    return o + form('M-76 -146L-60 -166L62 -168L76 -148Z', p['dach'], 4) + P(''.join(keil((-52 + i * 13, -163), (-58 + i * 14, -150), 1.3) for i in range(9)), p['steinl'])


def biene(p, x, y, g=1.0):
    o = P('M-2 -5Q-16 -26 -6 -30Q6 -24 2 -5ZM4 -5Q10 -28 20 -22Q20 -10 6 -4Z', p['nebel'], 0.55) + form('M-20 1L-10 -9L8 -9L17 0L8 9L-10 9Z', p['messing'], 2.6) + P('M-9 -8H-4V8H-9ZM1 -9H6V9H1ZM-20 1L-29 3L-18 5Z', K)
    return bei(x, y, o, g, klasse='biene')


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


def leiter(p, h=300):
    o = ''
    for i in range(8):
        y = -22 - i * 35
        o += form(L([(-26 + i, y + U(-4, 4)), (26 - i, y + U(-4, 4)), (26 - i, y + 8), (-26 + i, y + 8)]), p['holz'], 3) + P(keil((-18, y + 3), (18, y + 2), 1.4), p['holzl'])
    return o + ''.join(form(L(kante([(s * 30 - 5, 2), (s * 30 + 5, 2), (s * 19 + 4, -h), (s * 19 - 4, -h), (s * 30 - 5, 2)], 1, 34)), p['holz'], 4) + P(''.join(keil((s * 29, -y), (s * 27, -y - 30), 1.4) for y in range(6, h - 40, 26)), p['holzl']) for s in (-1, 1))


def kiste(p):
    """Erntekiste mit gepflückten Instrumenten."""
    o = bei(-40, -62, gitarre_v(p, p['petrol']), 0.72, -14) + bei(48, -200, trompete(p), 0.9, 18) + bei(8, -34, mikro(p), 0.82, 176) + bei(-8, -36, mikro(p), 0.72, 158)
    for y in (-74, -48, -22):
        o += form(L(kante([(-84, y), (84, y - 2), (82, y + 21), (-82, y + 23), (-84, y)], 1, 40)), p['holz'], 4) + P(''.join(keil((x, y + U(4, 18)), (x + U(24, 56), y + U(4, 18)), 1.4) for x in range(-78, 40, 17)), p['holzl'])
    return o + ''.join(form(L([(x, -78), (x + 13, -78), (x + 13, 4), (x, 4)]), p['holz'], 4) + ''.join(f'<circle cx="{x + 6.5}" cy="{y}" r="2.2" fill="{p["metall"]}"/>' for y in (-62, -36, -10)) for x in (-84, 71))


def streuobstwiese(p):
    wuerfeln(33)
    gx, gy = 1010, 236
    o = himmel(p, gx, gy, 112, 470) + milane(((1190, 170, 1.0), (1270, 220, 0.6), (820, 130, 0.7), (760, 190, 0.45)))
    o += vulkan_fern(p, 700, 520, 0.8)
    h1 = [(-20, 520), (260, 480), (560, 520), (900, 494), (1240, 512), (1560, 466), (1940, 500)]
    f1 = linie(h1)
    o += gruppe('huegel', P(L([(-20, 800), *h1, (1940, 800)]), p['wald'][1]), waldsaum(p, f1, -20, 1950, gx, ((4, 40, 76, 20), (30, 50, 84, 24))))
    h2 = [(-20, 590), (300, 566), (700, 584), (1100, 552), (1500, 580), (1940, 556)]
    o += gruppe('felder', gelaende(h2, 760, p['hang'], p['hangl'], 160)) + gruppe('dorf', bei(872, 584, dorfkirche(p), 0.62), P(L(kante([(700, 590), (720, 566), (750, 562), (770, 578), (800, 560), (820, 588)], 3, 9)), K))
    h3 = [(-20, 706), (320, 676), (760, 706), (1160, 682), (1560, 710), (1940, 676)]
    f3 = linie(h3)
    wg = [(1016, 700), (1030, 736), (940, 802), (990, 900), (910, 1000), (930, 1110)]
    br = [30, 46, 74, 116, 170, 240]
    weg = rund([(x - b / 2, y) for (x, y), b in zip(wg, br)]) + 'L' + rund([(x + b / 2, y) for (x, y), b in zip(wg, br)][::-1])[1:] + 'Z'
    ws = gelaende(h3, 1100, p['wiese'], p['wiesel'], 420, w=1.15) + form(rau(weg, 2.5, 22), p['weg'], 4)
    ws += P(''.join(keil((x, y), (x + U(14, 60), y + U(-3, 3)), U(1, 2.6)) for x, y in [(linie([(b_, a_) for a_, b_ in wg])(yy) + U(-0.36, 0.2) * linie([(b_, c_) for (_, b_), c_ in zip(wg, br)])(yy), yy) for yy in [U(720, 1080) for _ in range(70)]]), K, 0.55)
    o += gruppe('wiese', ws)
    o += gruppe('baeume-hinten', knorrbaum(p, 770, 772, 220, 5, ((trommel, -140, 212, 0.9), (trompete, 234, 238, 0.9)), 0.5, gross=False), knorrbaum(p, 1222, 756, 200, 9, ((v_haengend, -234, 238, 0.7), (becken, 140, 212, 1.0)), 0.5, True, gross=False))
    o += gruppe('zaun', zaun(p, -30, 250, lambda x: f3(x) + 70, 3), zaun(p, 1330, 1960, lambda x: f3(x) + 64, 4))
    wuerfeln(6)
    o += nebel(p, 'nebel', ((420, 700, 900, 18, 0.3, 36), (1560, 716, 900, 18, 0.3, 36)))
    o += gruppe('baum-links', knorrbaum(p, 372, 956, 640, 14, ((v_haengend, -238, 246, 0.62), (trommel, -150, 214, 0.7), (becken, -150, 302, 0.72), (mikro, 146, 304, 0.6), (trompete, 146, 212, 0.72), (bass, 236, 238, 0.62), (mikro, 304, 312, 0.7))))
    o += gruppe('baum-rechts', knorrbaum(p, 1590, 968, 660, 27, ((becken, -304, 312, 0.76), (trompete, -190, 232, 0.72), (mikro, -148, 304, 0.6), (trommel, 150, 210, 0.74), (v_haengend, 226, 236, 0.6))))
    o += gruppe('flagge', fahne(p, 982, 756, 176, 92))
    o += gruppe('leiter', bei(506, 984, leiter(p), 1.08, -17)) + gruppe('schafe', bei(894, 772, bock(p, 6), 0.42), bei(1130, 900, bock(p, 2), 0.92), bei(1366, 1000, bock(p, 4), 1.1, spiegeln=True))
    wuerfeln(17)
    o += gruppe('ernte', bei(716, 1022, kiste(p) + bei(0, -38, anarchie(46, p['holzl'])), 1.05))
    o += gruppe('bienenkaesten', bei(1812, 1010, bienenkasten(p), 1.05), bei(1690, 1046, bienenkasten(p), 0.95), *(biene(p, *a) for a in ((1716, 846, 1.1), (1786, 806, 0.9), (1878, 830, 1.0), (1620, 912, 0.8), (1250, 640, 0.7), (760, 850, 0.8))))
    vg = gras(p, 150, (-10, 800), (1030, 1085), (18, 54)) + gras(p, 150, (1060, 1930), (1030, 1085), (18, 54)) + P(''.join(keil((x, 1090), (x + U(-18, 18), 1090 - U(30, 84)), U(3, 6), U(-0.1, 0.1)) for x in [z for z in (U(-10, 1930) for _ in range(230)) if not 800 < z < 1050]), p['vorn'])
    bf = P(''.join(keil((x, y), (x + U(8, 16), y + U(-6, 8)), 3.2, 0.12) for x, y in [(U(60, 1880), U(560, 1010)) for _ in range(34)]), p['horn'], 0.8)
    gw = ''
    if p['zeit'] == 'nacht':
        gw = gruppe('gluehwuermchen', *(f'<circle cx="{n(x)}" cy="{n(y)}" r="12" fill="{p["auge"]}" fill-opacity=".16"/><circle cx="{n(x)}" cy="{n(y)}" r="3" fill="{p["auge"]}"/>' for x, y in [(U(60, 1870), U(720, 1030)) for _ in range(26)]))
    return o + gruppe('bluetenblaetter', bf) + gw + gruppe('vordergrund', vg)


# --- Buchenwald -----------------------------------------------------------

def leuchtpilz(p, farbe, hell, seed, h=150):
    """Leuchtpilz, leicht von unten gesehen: ruhige Kuppel, glimmende Lamellen; größere haben ein müdes Gesicht."""
    wuerfeln(seed)
    b, nei, e = h * U(0.4, 0.47), U(-0.1, 0.1) * h, max(0.4, h / 210)
    y, ry = -h * 0.66, b * 0.2

    def el(rx, r2, dy=0.0, k=16):
        return rund([(nei + math.cos(i * math.tau / k) * rx, y + dy + math.sin(i * math.tau / k) * r2) for i in range(k)], True)
    ho = b * U(0.92, 1.05)
    kuppe = [(nei - b, y), (nei - b * 0.97, y - ho * 0.34), (nei - b * 0.72, y - ho * 0.76), (nei - b * 0.3, y - ho * 0.98), (nei + b * 0.12, y - ho), (nei + b * 0.6, y - ho * 0.82), (nei + b * 0.93, y - ho * 0.42), (nei + b, y)]
    d = rund(kuppe) + f'Q{n(nei + b * 0.9)} {n(y + ry * 0.9)} {n(nei)} {n(y + ry)}Q{n(nei - b * 0.9)} {n(y + ry * 0.9)} {n(nei - b)} {n(y)}Z'
    o = koerper(d, farbe, hell, 4.6, (0.5, -0.85), 11, e, 1.1, 1.3)
    # Warzen: flache Tupfen, zum Rand hin schmaler
    wz = ''
    for w, t, g in ((-62, 0.5, 0.8), (-38, 0.8, 1), (-6, 0.9, 1.1), (30, 0.84, 0.9), (58, 0.55, 1), (-78, 0.24, 0.6), (76, 0.26, 0.7), (6, 0.66, 0.6)):
        if h >= 120 and abs(w) < 30 and t < 0.8:
            continue
        x, yy, q = nei + math.sin(math.radians(w)) * b * math.sqrt(1 - (t * 0.93) ** 2 * 0.9) * 1.02, y - ho * t, b * 0.085 * g
        wz += rund([(x + math.cos(i * 0.785) * q * (0.55 + 0.6 * math.cos(math.radians(w))) * U(0.92, 1.08), yy + math.sin(i * 0.785) * q * 0.72 * U(0.92, 1.08)) for i in range(8)], True)
    o += form(wz, p['horn'], 2.2, e=e)
    # Lamellen als Lichtquelle
    o += P(el(b * 0.97, ry * 0.9), K) + P(el(b * 0.9, ry * 0.74), farbe) + P(el(b * 0.9, ry * 0.74), K, 0.45)
    la = ''
    for i in range(40):
        w = i * math.tau / 40
        c, s = math.cos(w), math.sin(w)
        la += keil((nei + c * b * 0.88, y + s * ry * 0.72), (nei + c * b * 0.24, y + s * ry * 0.2), 1.5 * e)
    o += P(la, hell)
    # Stiel mit Manschette und Knolle
    st = strom([(0, 4), (nei * 0.05, -h * 0.05), (nei * 0.35, -h * 0.26), (nei * 0.85, -h * 0.48), (nei, y + ry * 0.1)], [h * 0.17, h * 0.2, h * 0.105, h * 0.09, h * 0.11])
    o += koerper(st, p['nebel'], p['horn'], 4, (0.6, -0.4), 7, e, 0.8, 1)
    o += P(''.join(keil((nei * 0.4 + t * h * 0.03, -h * 0.3), (nei * 0.1 + t * h * 0.055, -h * 0.06), 1.1 * e) for t in (-0.4, 0.3, 1)), K, 0.55)
    mx, my = nei * 0.82, -h * 0.47
    o += form(rund([(mx - h * 0.05, my - h * 0.03), (mx + h * 0.05, my - h * 0.03), (mx + h * 0.1, my + h * 0.035), (mx + h * 0.05, my + h * 0.05), (mx, my + h * 0.038), (mx - h * 0.05, my + h * 0.052), (mx - h * 0.1, my + h * 0.032)], True), p['horn'], 2.8, e=e)
    if h < 100:
        return o
    # Gesicht: schwere Lider, Blick zur Seite, schmales Lächeln
    blick, g = 1 if seed % 2 else -1, b * 0.165
    for s in (-1, 1):
        ex, ey = nei + s * b * 0.33 + blick * b * 0.05, y - ho * 0.5
        auge_d = f'M{n(ex - g)} {n(ey)}Q{n(ex - g * 0.7)} {n(ey - g * 0.85)} {n(ex)} {n(ey - g * 0.88)}Q{n(ex + g * 0.7)} {n(ey - g * 0.85)} {n(ex + g)} {n(ey)}Q{n(ex + g * 0.6)} {n(ey + g * 0.72)} {n(ex)} {n(ey + g * 0.74)}Q{n(ex - g * 0.6)} {n(ey + g * 0.72)} {n(ex - g)} {n(ey)}Z'
        px = ex + blick * g * 0.24
        o += P(auge_d, p['horn']) + f'<circle cx="{n(px)}" cy="{n(ey + g * 0.12)}" r="{n(g * 0.5)}" fill="{farbe}"/><circle cx="{n(px)}" cy="{n(ey + g * 0.12)}" r="{n(g * 0.27)}" fill="{K}"/><circle cx="{n(px + g * 0.16)}" cy="{n(ey + g * 0.24)}" r="{n(g * 0.09)}" fill="{p["horn"]}"/>'
        lid = 0.02 if (seed + s) % 4 else 0.2
        o += P(f'M{n(ex - g)} {n(ey)}Q{n(ex - g * 0.7)} {n(ey - g * 0.85)} {n(ex)} {n(ey - g * 0.88)}Q{n(ex + g * 0.7)} {n(ey - g * 0.85)} {n(ex + g)} {n(ey)}Q{n(ex)} {n(ey + g * (lid - 0.24))} {n(ex - g)} {n(ey)}Z', farbe)
        o += P(tusche(auge_d, 2.8 * e, e), K) + P(keil((ex - g * 1.12, ey + g * 0.04), (ex + g * 1.12, ey + g * 0.04), 2.2 * e, 0.07 - lid * 0.5), K)
        o += P(keil((ex - g * 0.8, ey - g * 1.2), (ex + g * 0.8, ey - g * 1.2), 1.8 * e, -0.14), K)
    mu = y - ho * 0.245
    o += P(strom([(nei - b * 0.17 + blick * b * 0.05, mu - b * 0.015), (nei + blick * b * 0.05, mu + b * 0.035), (nei + b * 0.19 + blick * b * 0.05, mu - b * 0.05)], [1 * e, 3.6 * e, 1.2 * e]), K)
    return o + P(keil((nei + b * 0.16 + blick * b * 0.05, mu - b * 0.09), (nei + b * 0.22 + blick * b * 0.05, mu - b * 0.02), 2 * e), K)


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


def farnbusch(p, seed, h=100):
    wuerfeln(seed)
    d, l = '', ''
    for w in (-78, -54, -30, -8, 16, 38, 60, 82):
        a, r = math.radians(w + U(-6, 6)), h * U(0.8, 1.15)
        ex, ey, cx, cy = math.sin(a) * r * 1.1, -math.cos(a) * r * 0.7 - 4, math.sin(a) * r * 0.35, -r * 0.8
        for j in range(1, 13):
            t = j / 13
            x, y = 2 * t * (1 - t) * cx + t * t * ex, 2 * t * (1 - t) * cy + t * t * ey
            tx, ty = 2 * (1 - 2 * t) * cx + 2 * t * ex, 2 * (1 - 2 * t) * cy + 2 * t * ey
            r2 = math.atan2(ty, tx)
            q = h * 0.2 * (1 - t * 0.8) * min(1, t * 4)
            for s in (-1, 1):
                k = keil((x, y), (x + math.cos(r2 + s * 0.95) * q, y + math.sin(r2 + s * 0.95) * q), h * 0.026)
                if s * math.sin(a) < 0 and U(0, 1) < 0.55:
                    l += k
                else:
                    d += k
        d += strom([(2 * t * (1 - t) * cx + t * t * ex, 2 * t * (1 - t) * cy + t * t * ey) for t in (0.04, 0.3, 0.6, 1)], [2, 1.8, 1.4, 0.4])
    return P(d, p['vorn']) + P(l, p['wiesel'], 0.85)


def hirsch(p):
    """Rothirsch, der zwischen den Stämmen verhofft; Nullpunkt zwischen den Läufen, 190 hoch."""
    d = strom([(48, -72), (18, -80), (-20, -82), (-40, -92)], [38, 42, 46, 30]) + strom([(-34, -84), (-48, -106), (-52, -128)], [38, 25, 17]) + strom([(-46, -128), (-62, -126), (-78, -119)], [17, 14, 7])
    d += strom([(-46, -131), (-34, -140), (-26, -140)], [7, 7, 1]) + strom([(50, -84), (60, -76), (60, -66)], [8, 8, 1])
    for x, k in ((-30, 0), (-18, 5), (38, 0), (50, 6)):
        d += strom([(x, -70), (x + (3 if x < 0 else 5), -36), (x + (0 if x < 0 else -1), -18), (x + k * 0.4, 2)], [15, 8, 5, 6])
    for m in (-1, 1):
        a = [(-52, -134), (-52 + m * 13, -152), (-52 + m * 26, -168), (-52 + m * 25, -194)]
        d += strom(a, [5, 4.6, 4, 1])
        for (x, y), (u, v) in zip(((-52 + m * 8, -146), (-52 + m * 19, -160), (-52 + m * 26, -174)), ((m * 4 - 8, -20), (m * 8 - 4, -22), (m * 14, -14))):
            d += strom([(x, y), (x + u * 0.7, y + v * 0.4), (x + u, y + v)], [3.6, 3, 0.8])
    li = ''.join(keil((x, -100 + abs(x) * 0.1), (x - 9, -94 + abs(x) * 0.1), 1.6) for x in range(-24, 50, 8)) + ''.join(keil((-40 + i * 3, -122 + i * 7), (-48 + i * 3, -114 + i * 7), 1.6) for i in range(4))
    return P(d, K) + P(li, p['waldl'])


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
    gr += f'<g transform="translate({tx - 2} 789)" opacity="0.9">{regenbogenflagge(74, 44, 2)}</g>' + bei(188, 800, anarchie(54, K))
    o += gruppe('hausbaum', gr)
    # Lampen an einem alten Kabel
    ka, la_ = '', ''
    for (x0, y0), (x1, y1), dh, k in (((232, 420), (440, 356), 44, 2), ((462, 350), (690, 276), 48, 3), ((706, 274), (1252, 276), 92, 6), ((1270, 280), (1486, 350), 48, 3), ((1506, 356), (1690, 428), 44, 2)):
        ka += f'M{x0} {y0}Q{(x0 + x1) / 2} {(y0 + y1) / 2 + dh * 2} {x1} {y1}'
        for i in range(k):
            t = (i + 0.5) / k
            x, y = x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + dh * 4 * t * (1 - t)
            la_ += f'<g class="licht">{schein(x, y + 18, 46, p["fenster"], 0.1)}{form(f"M{n(x - 5)} {n(y + 6)}Q{n(x - 13)} {n(y + 22)} {n(x)} {n(y + 31)}Q{n(x + 13)} {n(y + 22)} {n(x + 5)} {n(y + 6)}Z", p["fenster"], 3)}{P(f"M{n(x - 6)} {n(y - 2)}h12v9h-12Z", K)}</g>'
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
    sp = ''.join(f'<circle cx="{n(x)}" cy="{n(y)}" r="{n(g * 3.4)}" fill="{f}" fill-opacity=".14"/><circle cx="{n(x)}" cy="{n(y)}" r="{n(g)}" fill="{f}"/>' for x, y, g, f in [(U(300, 1640), U(440, 700), U(1.8, 3.8), gift[z.choice((0, 0, 1, 2))][1]) for _ in range(40)])
    return o + nebel(p, 'nebel-vorn', ((500, 900, 800, 18, 0.16, 26), (1440, 910, 800, 18, 0.16, 26))) + gruppe('leuchtsporen', sp) + gruppe('farne', vg)


_MALER = dict(
    steinbruch=(steinbruch, 'Basaltsteinbruch als Amphitheater'), maar=(maar, 'Maar mit Ungeheuer'),
    streuobstwiese=(streuobstwiese, 'Streuobstwiese mit Instrumenten'), buchenwald=(buchenwald, 'Buchenwald mit Leuchtpilzen'),
)


def _mit(fn):
    return lambda p: fn(MNACHT if p['stern'] else MTAG)


LANDSCHAFTEN = {name: (_mit(fn), titel) for name, (fn, titel) in _MALER.items()}
