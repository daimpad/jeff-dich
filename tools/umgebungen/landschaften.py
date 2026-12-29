"""Vier Eifel-Landschaften: Steinbruch, Maar, Streuobstwiese, Buchenwald. Ebenen wie in szenen.py."""

import math

from natur import *  # noqa: F403
from natur import CREME, GLUT, GOLD, LAVA, LILA, ROSA, ROT, TUERKIS, fichte, laubbaum
from objekte import kapelle, kirche
from szenen import himmel, wolken, zwischen
from zeichnen import flaeche, gruppe, herz_d, kreis, maske, n, pfad, poly, pt, rechteck, rund, setze, strom, wuerfel


def waldvorrat(p, s=0.75):
    v = Vorrat('w')
    v.art('fichte', fichte, (1, 2, 3, 4), s=s, p=p)
    v.art('laubbaum', laubbaum, (1, 2, 3, 5), s=s, p=p)
    return v


# --- Basaltsteinbruch -----------------------------------------------------

def uhu(p):
    """Uhu mit Kopfhörern: In Eifeler Steinbrüchen brüten Uhus. Etwa 90 hoch."""
    br, br2, hell = '#A8682F', '#7A4E2B', '#E8C98E'
    o = pfad(rund([(-26, -4), (-34, -34), (-28, -66), (0, -76), (28, -66), (34, -34), (26, -4), (0, 2)], True), br)
    o += pfad(rund([(-14, -6), (-18, -30), (0, -46), (18, -30), (14, -6), (0, 0)], True), hell, 0.6)
    o += pfad('M-9 -30l4 5l5 -5M2 -30l4 5l5 -5M-5 -18l4 5l5 -5', 'none', 0.6, linie=br2)
    for s in (-1, 1):
        o += pfad(rund([(s * 24, -46), (s * 37, -28), (s * 30, -4), (s * 20, -20)], True), br2)
        o += pfad(f'M{s * 26} -62Q{s * 34} -80 {s * 30} -94Q{s * 14} -84 {s * 8} -74Z', br2)
        o += kreis(s * 11, -58, 12, GOLD) + kreis(s * 10, -58, 5.5, '#131211', 0) + kreis(s * 8, -60, 1.8, CREME, 0)
        o += pfad(f'M{s * 6} 0v7M{s * 11} 0v7M{s * 16} -1v7', 'none', 1.1, linie=GLUT)
    o += pfad('M-5 -52L0 -42L5 -52Z', GLUT, 0.8)
    o += pfad('M-31 -58C-30 -98 30 -98 31 -58', 'none', 3.4) + pfad('M-31 -58C-30 -98 30 -98 31 -58', 'none', 1.8, linie=ROT)
    return o + ''.join(pfad(rund([(s * 27, -70), (s * 38, -66), (s * 38, -50), (s * 27, -46)], True), ROT) for s in (-1, 1))


def grubenkran(p, nacht):
    """Alter Grubenkran, wie er in den Mayener und Mendiger Lavabrüchen stand; trägt eine Spiegelkugel."""
    holz, holz2 = '#A8682F', '#85501F'
    o = poly([(-54, 0), (-10, -250), (6, -250), (-34, 0)], holz) + poly([(56, 0), (4, -250), (-8, -250), (36, 0)], holz2)
    for y, a in ((-60, 42), (-125, 30), (-185, 19)):
        o += poly([(-a - 4, y), (a + 6, y + 3), (a + 5, y - 7), (-a - 2, y - 10)], holz, 0.8)
    o += poly([(-104, -196), (-96, -210), (268, -330), (272, -318)], holz) + poly([(0, -246), (4, -300), (14, -300), (12, -246)], holz2)
    o += pfad('M9 -298L262 -326M9 -298L-94 -206', 'none', 0.9)
    o += pfad(rund([(-124, -206), (-90, -214), (-82, -176), (-116, -168)], True, 9), p['basalt'])
    o += kreis(9, -300, 9, p['basaltkopf']) + kreis(258, -322, 8, p['basaltkopf'])
    o += pfad('M258 -314V-262', 'none', 1)
    if nacht:
        o += schein(258, -224, 84, CREME, 0.1)
    d = 'M220 -224A38 38 0 1 1 296 -224A38 38 0 1 1 220 -224Z'
    felder = rechteck(218, -264, 80, 80, '#B9C6D6', 0)
    z = wuerfel(3)
    for i in range(6):
        for j in range(6):
            if z.random() < 0.5:
                felder += poly([(220 + j * 13, -262 + i * 13), (232 + j * 13, -262 + i * 13), (232 + j * 13, -250 + i * 13), (220 + j * 13, -250 + i * 13)],
                               z.choice([CREME, ROSA, '#7FB4C4', GOLD, '#8A96AA']), 0)
    felder += ''.join(pfad(f'M218 {n(-250 + i * 13)}Q258 {n(-250 + i * 13 + (i - 2) * 5)} 298 {n(-250 + i * 13)}', 'none', 0.4) for i in range(5))
    felder += ''.join(pfad(f'M258 -264Q{258 + a} -224 258 -184', 'none', 0.4) for a in (-60, -32, 0, 32, 60))
    return o + maske(d, felder) + pfad(d)


def basaltfeld(p, y0, zellen, seed=5):
    """Sechseckraster mit verschobenen Ecken; je Zelle eine Säule bis zur Höhe zellen(X, Z).

    zellen liefert (Höhe, Farbe) oder None. Gezeichnet werden nur sichtbare Seiten, von hinten nach vorn.
    """
    z = wuerfel(seed)
    r, sq = 34, 0.36
    dx, dz = r * math.sqrt(3), r * 1.5
    ecken = {}

    def ecke(X, Z):
        k = (round(X), round(Z))
        for q in ((k[0] + a, k[1] + b) for a in (-1, 0, 1) for b in (-1, 0, 1)):
            if q in ecken:
                return ecken[q]
        ecken[k] = (X + z.uniform(-9, 9), Z + z.uniform(-9, 9))
        return ecken[k]

    feld = {}
    for j in range(-9, 34):
        for i in range(-20, 21):
            X, Z = (i + (j % 2) / 2) * dx, j * dz
            c = zellen(X, Z, z)
            if c:
                feld[i, j] = (*c, X, Z)
    o = ''
    for (i, j), (h, farbe, X, Z) in sorted(feld.items(), key=lambda t: (-t[0][1], t[0][0])):
        ek = [ecke(X + math.cos(math.radians(30 + 60 * a)) * r, Z + math.sin(math.radians(30 + 60 * a)) * r) for a in range(6)]
        q = [(960 + a, y0 - b * sq) for a, b in ek]
        u = j % 2
        nachbarn = [((i - 1, j), 2, 3), ((i + 1, j), 5, 0), ((i - 1 + u, j - 1), 3, 4), ((i + u, j - 1), 4, 5)]
        for nb, a, b in nachbarn:
            hn = feld[nb][0] if nb in feld else 0
            if h - hn > 3:
                A, B = q[a], q[b]
                f = p['basalt'] if a == 4 else p['basalt2']
                o += poly([(A[0], A[1] - h), (B[0], B[1] - h), (B[0], B[1] - hn), (A[0], A[1] - hn)], f, 0.75)
                y = h - z.uniform(30, 80)
                while y > hn + 16:
                    t = z.uniform(2, 7)
                    o += pfad(f'M{n(A[0])} {n(A[1] - y)}Q{n((A[0] + B[0]) / 2)} {n((A[1] + B[1]) / 2 - y + t)} {n(B[0])} {n(B[1] - y + z.uniform(-3, 3))}', 'none', 0.5)
                    y -= z.uniform(46, 96)
        o += poly([(a, b - h) for a, b in q], farbe, 0.75)
    return o


def kissen(x, y, f, w=0):
    return f'<g transform="translate({n(x)} {n(y)}) rotate({w})">' + pfad('M-21 -2C-20 -9 20 -10 21 -3C24 4 20 8 18 8C6 11 -8 11 -18 8C-22 7 -23 2 -21 -2Z', f, 0.8) + pfad('M-14 1Q0 5 14 0', 'none', 0.5) + '</g>'


def steinbruch(p):
    nacht = bool(p['stern'])
    z = wuerfel(12)
    v = waldvorrat(p)
    y0 = 842
    hell = '#7C8192' if nacht else '#A9AEB7'
    wand_r, sitz_r = 850, 400

    def r(X, Z):
        return math.hypot(X / 1.12, Z)

    def zellen(X, Z, zz):
        rr = r(X, Z)
        if rr < 236 and Z > -230:
            return 38, zz.choice([p['basaltkopf']] * 4 + [hell] * 3)
        if Z < -90:
            return None
        if sitz_r <= rr < wand_r:
            st = int((rr - sitz_r) // 112) + 1
            # Sitzkante aus Basalt, dahinter Gras: So bleiben die Ränge lesbar
            kante_ = (rr - sitz_r) % 112 < 60
            f = zz.choice([p['basaltkopf'], p['basaltkopf'], hell]) if kante_ else zz.choice([p['wiese'], p['wiese2']])
            return st * 33 + zz.uniform(-2, 2), f
        if wand_r <= rr < wand_r + 170:
            w = math.atan2(X, Z)
            h = 330 + 46 * math.sin(w * 5 + 0.6) + 30 * math.sin(w * 11) + zz.uniform(-26, 26) - (wand_r + 90 - rr) * 0.5
            return h, zz.choice([p['wiese2'], p['wiese2'], p['basaltkopf'], p['basalt'], GOLD if zz.random() < 0.5 else GLUT])
        return None

    fern = gruppe('huegel-fern', flaeche([(-20, 420), (240, 350), (520, 392), (860, 330), (1240, 380), (1560, 318), (1940, 372)], 1080, p['fern'], 0.7))
    kante = zwischen([(-20, 300), (300, 246), (640, 240), (960, 252), (1300, 236), (1640, 250), (1940, 300)])
    oben = gruppe('wald', flaeche([(-20, 300), (300, 246), (640, 240), (960, 252), (1300, 236), (1640, 250), (1940, 300)], 700, p['wiese2'], 0.8),
                  saum(v, ['fichte', 'fichte', 'laubbaum'], -20, 1940, lambda x: kante(x) - 4, z, 40, (0.8, 1.35)),
                  saum(v, ['laubbaum', 'laubbaum', 'fichte'], -20, 1940, lambda x: kante(x) + 22, z, 56, (0.6, 0.95)))
    boden = pfad('M-20 560H1940V1100H-20Z', p['weg'], 0)
    becken = gruppe('basaltraenge', basaltfeld(p, y0, zellen))

    # Herz aus Glut in der Wand, dahinter liegt der Berg offen
    hx, hy = 960, 316
    riss = ''
    for i, w in enumerate((8, 38, 75, 118, 158, 196, 236, 300, 335)):
        a, l = math.radians(w), (150, 118, 80, 96, 160, 126, 84, 92, 130)[i]
        pts = [(hx + math.cos(a) * (40 + l * t) + (0, 9, -8, 6, 0)[k], hy + math.sin(a) * (40 + l * t) * 0.8 + (0, -8, 9, -7, 0)[k]) for k, t in enumerate((0, 0.3, 0.55, 0.8, 1))]
        riss += pfad(strom(pts, [16, 13, 9, 6, 1.5]), GLUT, 0.8)
    riss += pfad(herz_d(hx, hy, 164, -3), LAVA, 1.1) + pfad(herz_d(hx, hy + 2, 122, 2), GLUT, 0) + pfad(herz_d(hx, hy + 2, 74, -2), GOLD, 0)
    glut = gruppe('glutherz', schein(hx, hy, 190, GLUT, 0.12) if nacht else '', riss)

    ki = ''
    for w, st, f in ((-62, 1, ROT), (-50, 2, GOLD), (-38, 1, LILA), (-26, 3, TUERKIS), (-15, 2, ROSA), (9, 1, GOLD), (20, 3, ROT), (31, 2, LILA), (44, 1, TUERKIS), (53, 3, GOLD), (63, 2, ROSA), (-58, 3, GLUT), (0, 2, TUERKIS)):
        a, rr = math.radians(w), sitz_r + (st - 1) * 112 + 52
        ki += kissen(960 + math.sin(a) * rr * 1.12, y0 - math.cos(a) * rr * 0.36 - st * 33 - 3, f, z.uniform(-7, 7))
    kran = gruppe('grubenkran', setze(grubenkran, 1624, 1004, 1.5, p=p, nacht=nacht, spiegeln=True))
    eule = gruppe('uhu', setze(uhu, 512, 318, 1.05, p=p))
    kette = gruppe('lichterkette', ''.join(pfad(strom([(x, y + 78), (x + 2, y + 30), (x, y - 6)], [9, 7, 7]), '#A8682F', 0.8) for x, y in ((236, 236), (742, 190), (1190, 190), (1660, 214))),
                   lichterkette((236, 236), (742, 190), 84, 11, nacht), lichterkette((1190, 190), (1660, 214), 84, 10, nacht))

    vorn = pfad(rund([(-20, 900), (120, 912), (270, 968), (420, 1010), (600, 1050), (690, 1100)]) + 'L-20 1100Z', p['wiese'])
    vorn += pfad(rund([(1230, 1100), (1340, 1046), (1500, 1012), (1650, 962), (1800, 908), (1940, 892)]) + 'L1940 1100Z', p['wiese'])
    for _ in range(26):
        x = z.choice([z.uniform(10, 420), z.uniform(1500, 1910)])
        vorn += gras(p, x, z.uniform(1030, 1070), z, 18)
    steine = ''.join(setze(fels, x, y, s, p=p, seed=i, spiegeln=i % 2 == 0) for i, (x, y, s) in enumerate(((420, 1024, 0.8), (330, 988, 1.3), (1530, 1020, 0.9), (1640, 996, 1.4)), 3))
    kies = ''.join(kreis(z.uniform(560, 1360), z.uniform(960, 1064), z.uniform(3, 8), p['basaltkopf'], 0.5, ry=z.uniform(2.5, 5)) for _ in range(22))
    bus = ''.join(setze(busch, x, y, s, p=p, seed=i) for i, (x, y, s) in enumerate(((70, 1000, 2.1), (210, 1066, 1.5), (1850, 996, 2.2), (1720, 1070, 1.5)), 1))
    blu = ''.join(bluete(x, y, z.uniform(6, 9), z.choice([ROSA, CREME, GOLD]), z=z) for x, y in [(z.choice([z.uniform(300, 520), z.uniform(1420, 1640)]), z.uniform(1040, 1072)) for _ in range(16)])
    return ''.join([v.aus(), himmel(p, (0, 90, 180, 270)), '' if nacht else wolken(p), fern, oben, gruppe('grubenboden', boden, kies), becken, glut, gruppe('kissen', ki), kette, eule,
                    gruppe('vordergrund', vorn, kran, steine, bus, blu)])


# --- Maar im Morgennebel --------------------------------------------------

def maarwesen(p):
    """Freundliches Wesen; Nullpunkt = Wasserlinie unter dem Hals. Etwa 330 hoch, 560 breit."""
    haut, bauch, fleck = '#8A5BD1', '#C9A7F2', '#6A3FB0'
    hals = strom([(-6, 40), (-2, -40), (-26, -110), (-30, -180), (6, -238), (44, -262)], [128, 104, 74, 62, 62, 70])
    kopf = rund([(-16, -300), (26, -324), (74, -308), (104, -282), (140, -268), (148, -240), (122, -218), (70, -214), (22, -222), (-14, -254)], True)
    ruecken = rund([(-60, 40), (30, -40), (110, -84), (190, -74), (262, -20), (300, 40)]) + 'Z'
    schwanz = strom([(330, 40), (352, -20), (372, -66), (408, -92), (446, -84)], [64, 46, 32, 20, 4])
    o = ''
    for x, y, w, g in ((86, -86, -24, 1), (134, -98, -8, 1.2), (184, -92, 12, 1.1), (228, -62, 34, 0.9)):
        o += f'<g transform="translate({x} {y}) rotate({w}) scale({g})">' + pfad('M-22 16Q-16 -14 4 -30Q8 -4 24 16Z', GLUT, 1) + '</g>'
    for x, y, w, l in ((-22, -292, -52, 46), (-10, -306, -34, 60), (8, -316, -16, 68), (28, -320, 4, 58), (-32, -262, -70, 38), (-44, -228, -82, 32)):
        o += f'<g transform="translate({x} {y}) rotate({w})">' + pfad(f'M-13 10Q-12 {-l * 0.5} 6 {-l}Q12 {-l * 0.4} 13 10Z', GLUT, 1) + '</g>'
    flosse = rund([(-30, 24), (-84, -34), (-136, -92), (-160, -130), (-138, -138), (-104, -112), (-62, -74), (-20, -50), (10, 0)], True)
    o += vereint([(schwanz, haut), (ruecken, haut), (hals, haut), (flosse, haut), (kopf, haut)])
    o += pfad(strom([(26, 40), (30, -34), (8, -106), (4, -170), (26, -212)], [44, 42, 28, 22, 8]), bauch, 0)
    o += ''.join(pfad(f'M{x} {y}q{b / 2} 9 {b} 0', 'none', 0.6, linie=fleck) for x, y, b in ((8, -20, 40), (2, -56, 34), (-4, -92, 26), (-8, -128, 22), (-6, -164, 20)))
    for x, y, a in ((120, -44, 11), (164, -52, 15), (208, -36, 10), (146, -14, 8), (238, -6, 9), (-40, -96, 7), (-52, -140, 6), (-44, -60, 9)):
        o += kreis(x, y, a, TUERKIS if not p['stern'] else '#5FE3D0', 0, ry=a * 0.85)
    for x in (52, 92):
        o += pfad(rund([(x - 17, -276), (x - 12, -298), (x + 2, -303), (x + 16, -292), (x + 15, -272), (x, -262)], True), CREME, 0.9)
        o += kreis(x + 4, -280, 8, '#131211', 0, ry=10) + kreis(x + 7, -285, 3, CREME, 0)
    o += pfad('M70 -242Q104 -222 138 -244', 'none', 1.2) + pfad('M108 -231Q113 -218 120 -234Z', CREME, 0.7)
    o += kreis(130, -260, 2.6, '#131211', 0) + kreis(50, -244, 10, ROSA, 0, ry=7)
    # Flosse winkt
    return o + pfad('M-140 -122q10 14 22 22M-124 -122q8 10 18 16M-58 -18Q-46 0 -50 22', 'none', 0.7)


def ente(p):
    o = pfad(rund([(-34, -6), (-44, -22), (-26, -18), (-4, -20), (10, -26), (30, -14), (22, 2), (-16, 4)], True), '#A8682F')
    o += pfad(rund([(6, -18), (8, -40), (22, -50), (36, -42), (34, -28), (28, -14)], True), '#2F6B45') + pfad('M7 -24Q18 -14 31 -20', 'none', 1.4, linie=CREME)
    return o + pfad('M34 -42Q50 -40 50 -34Q42 -31 33 -33Z', GOLD, 0.8) + kreis(25, -41, 2.6, '#131211', 0) + pfad('M-22 -10Q-6 -2 10 -10', 'none', 0.7)


def ruderboot(p):
    o = pfad(rund([(-130, -46), (-60, -34), (20, -32), (96, -40), (142, -58)]) + weiter(rund([(142, -58), (120, -14), (84, 6), (-70, 8), (-108, -8), (-130, -46)])) + 'Z', ROT)
    o += pfad(rund([(-130, -46), (-60, -34), (20, -32), (96, -40), (142, -58), (60, -56), (-50, -54)], True), '#7A4E2B')
    o += poly([(-52, -52), (-30, -54), (-22, -34), (-46, -35)], '#C98B4A', 0.8) + poly([(46, -55), (66, -56), (76, -38), (54, -36)], '#C98B4A', 0.8)
    o += pfad('M-120 -24Q0 -6 126 -34', 'none', 2.2, linie=CREME)
    o += pfad(strom([(-104, -84), (-10, -44), (90, 4)], [6, 7, 8]), '#C98B4A') + pfad(rund([(78, -10), (120, 6), (146, 26), (126, 30), (88, 12)], True), '#C98B4A')
    return o


def seerose(x, y, s, p, bl=None):
    o = f'<g transform="translate({n(x)} {n(y)}) scale({s})">' + pfad('M4 0L40 -9C30 -19 -26 -20 -40 -4C-46 10 26 18 42 4Z', p['laub'], 0.8) + pfad('M4 0L-24 -5M4 0L-14 8M4 0L18 9', 'none', 0.5)
    if bl:
        o += pfad('M-16 -6Q-26 -20 -18 -24Q-10 -20 -8 -14Q-10 -32 -2 -36Q8 -30 6 -14Q10 -22 20 -23Q24 -14 14 -5Z', bl, 0.8) + pfad('M-8 -14Q-6 -8 0 -6Q5 -8 6 -14', 'none', 0.6)
    return o + '</g>'


def nebel(name, lagen, deck):
    """Nebelbank: flache, weiche Bänder ohne Kontur; je Bank eine Gruppe, damit sie ziehen kann."""
    o = ''
    for x, y, b, h in lagen:
        ob = [(x - b / 2, y), (x - b * 0.42, y - h * 0.45), (x - b * 0.28, y - h * 0.4), (x - b * 0.12, y - h), (x + b * 0.08, y - h * 0.7), (x + b * 0.24, y - h * 0.9), (x + b * 0.4, y - h * 0.35), (x + b / 2, y),
              (x + b * 0.36, y + h * 0.3), (x + b * 0.1, y + h * 0.18), (x - b * 0.16, y + h * 0.36), (x - b * 0.38, y + h * 0.16)]
        o += pfad(rund(ob, True), CREME, 0, extra=f' fill-opacity="{deck}"')
    return gruppe(name, o)


def maar(p):
    nacht = bool(p['stern'])
    z = wuerfel(21)
    if not nacht:
        p = {**p, 'himmel': ['#F2A98F', '#F7C59A', '#FBDDA6', '#FBEBC4'], 'wolke': '#FCE3D3', 'fern': '#A8A3B5', 'fern2': '#7E9C95', 'wasser': '#5C9FAE', 'wasser2': '#A9D3D0'}
    v = waldvorrat(p)
    lx, ly = 1330, 250
    if nacht:
        licht = schein(lx, 190, 150, CREME, 0.08) + kreis(lx, 190, 66, '#F6EBC2') + ''.join(kreis(lx + a, 190 + b, c, '#DDCF9C', 0, ry=c * 0.8) for a, b, c in ((-22, -16, 13), (18, 14, 17), (24, -24, 8), (-18, 28, 7)))
    else:
        licht = schein(lx, ly + 60, 250, CREME, 0.25) + kreis(lx, ly + 60, 92, GOLD)
    fern = flaeche([(-20, 372), (180, 330), (420, 356), (620, 268), (690, 250), (760, 262), (960, 346), (1240, 330), (1560, 356), (1940, 318)], 1080, p['fern'], 0.7)
    rand = [(-20, 330), (160, 306), (380, 330), (640, 398), (980, 430), (1300, 412), (1560, 350), (1760, 300), (1940, 290)]
    k = zwischen(rand)
    kessel = flaeche(rand, 1080, p['fern2'], 0.8) + saum(v, ['fichte', 'laubbaum', 'laubbaum'], 520, 1940, lambda x: k(x) + 4, z, 34, (0.5, 0.85))
    for i in range(1, 6):
        kessel += saum(v, ['laubbaum', 'laubbaum', 'fichte'], 700 - i * 14, 1950, lambda x, i=i: k(x) + (560 - k(x)) * i / 5.6, z, 46, (0.6 + i * 0.05, 0.95 + i * 0.06))
    kessel += ''.join(setze(busch, x, 588 + z.uniform(-6, 4), z.uniform(0.6, 1.0), 0.85, p=p, seed=i % 5 + 1) for i, x in enumerate(range(800, 1960, 74)))
    hang = pfad(rund([(-20, 330), (160, 306), (380, 330), (560, 384), (680, 450), (770, 540), (820, 600)]) + 'L-20 640Z', p['wiese2'], 0.9)
    hang += pfad(strom([(300, 352), (380, 398), (330, 446), (430, 500), (560, 556), (640, 600)], [8, 14, 18, 24, 32, 44]), p['weg'], 0.8)
    hang += saum(v, ['laubbaum', 'fichte'], -10, 130, lambda x: 350, z, 40, (0.9, 1.3)) + saum(v, ['laubbaum'], 470, 690, lambda x: 430 + (x - 470) * 0.42, z, 60, (0.55, 0.8))
    hang += setze(laubbaum, 176, 366, 1.55, 0.9, p=p, seed=7) + setze(kapelle, 282, 366, 0.92, 0.95, p=p)
    hang += saum(v, ['laubbaum'], 0, 300, lambda x: 520 - x * 0.1, z, 90, (0.5, 0.8)) + ''.join(setze(busch, x, y, g, 0.9, p=p, seed=i) for i, (x, y, g) in enumerate(((60, 560, 0.9), (190, 590, 1.1), (470, 590, 0.9), (570, 596, 0.6))))
    ufer = [(-20, 604), (140, 590), (420, 604), (700, 588), (960, 578), (1240, 584), (1500, 572), (1760, 588), (1940, 578)]
    see = flaeche([(a, b - 8) for a, b in ufer], 1100, p['weg'], 0.8) + flaeche(ufer, 1100, p['wasser'])
    # Spiegelung: dunkles, ausgefranstes Band am Gegenufer
    sp = rund([(560, 586), (640, 640), (760, 622), (860, 668), (980, 640), (1100, 676), (1220, 648), (1340, 690), (1460, 652), (1600, 700), (1740, 664), (1940, 706)])
    spiegel = pfad(sp + 'L1940 580L1500 574L1240 586L960 580L700 590Z', p['laub2'], 0, extra=' fill-opacity=".45"')
    bahn = ''.join(pfad(rund([(lx - b, y), (lx - b * 0.3, y - 5), (lx + b * 0.8, y - 1), (lx + b * 0.3, y + 6)], True), GOLD if not nacht else '#F6EBC2', 0, extra=' fill-opacity=".75"')
                   for y, b in ((640, 70), (668, 46), (694, 84), (724, 58), (760, 96), (800, 60)))
    wellen = ''.join(pfad(f'M{n(x)} {n(y)}q{n(w / 4)} -6 {n(w / 2)} 0t{n(w / 2)} 0', 'none', 1, linie=p['wasser2'])
                     for x, y, w in [(z.uniform(40, 1800), z.uniform(640, 960), z.uniform(50, 130)) for _ in range(34)])
    ringe = ''.join(pfad(f'M{n(1010 - b)} {n(772 + h * 0.2)}C{n(1010 - b * 0.7)} {n(772 + h)} {n(1010 + b * 0.8)} {n(772 + h)} {n(1010 + b * 1.25)} {n(772 + h * 0.1)}', 'none', 1.1, linie=p['wasser2']) for b, h in ((190, 34), (260, 58), (330, 84)))
    form = 'M600 200H1600V772Q1400 788 1300 774T1080 778T900 772T600 780Z'
    tier = gruppe('maarwesen', maske(form, setze(maarwesen, 960, 774, 1.0, p=p)))
    tier += ringe + pfad(rund([(846, 772), (900, 766), (960, 773), (1040, 767), (1130, 774), (1220, 767), (1300, 773), (1360, 768), (1424, 774)]), 'none', 1.4, linie=CREME)
    ent = gruppe('enten', setze(ente, 420, 742, 0.95, p=p), setze(ente, 340, 756, 0.6, p=p), setze(ente, 278, 752, 0.55, p=p))
    # Mofetten: Kohlensäure steigt im Vulkansee in Blasen auf, hier teils als Herzen
    bl = ''
    for x, y, g, h in ((1560, 800, 13, 0), (1584, 764, 9, 0), (1546, 742, 26, 1), (1590, 700, 34, 1), (1560, 664, 8, 0), (1610, 640, 24, 1), (1530, 700, 7, 0), (1636, 776, 18, 1)):
        bl += pfad(herz_d(x, y, g, z.uniform(-14, 14)), ROSA, 0.8) if h else kreis(x, y, g, CREME, 0.8) + pfad(f'M{n(x - g * 0.5)} {n(y - 1)}q1 {n(-g * 0.45)} {n(g * 0.5)} {n(-g * 0.5)}', 'none', 0.6)
    blasen = gruppe('mofetten', pfad('M1510 806q30 -12 60 0t70 -2M1530 818q24 -8 50 0', 'none', 1, linie=CREME), bl)
    steg = ''
    for x, y, h in ((214, 850, 74), (330, 850, 74), (470, 820, 64), (420, 890, 90), (560, 830, 64), (640, 884, 80)):
        steg += pfad(strom([(x, y - 34), (x + 2, y), (x, y + h)], [15, 16, 17]), '#85501F')
    d = [(-20, 852), (120, 846), (300, 832), (520, 806), (668, 846), (420, 886), (160, 916), (-20, 926)]
    dielen = poly(d, '#B9793B') + maske('M' + 'L'.join(pt(q) for q in d) + 'Z', ''.join(pfad(f'M{x} {n(800 + z.uniform(-3, 3))}l{n(74 + z.uniform(-8, 8))} 150', 'none', 0.7) for x in range(-90, 660, 32)))
    steg += dielen + poly([(d[7][0], 926), (160, 916), (420, 886), (668, 846), (668, 858), (420, 900), (160, 931), (-20, 941)], '#85501F', 0.9)
    for x, y in ((520, 812), (642, 850)):
        steg += pfad(strom([(x, y), (x + 1, y - 50), (x, y - 96)], [11, 10, 9]), '#85501F') + (schein(x, y - 112, 62, GOLD, 0.18) if nacht else '')
        steg += pfad(f'M{x - 14} {y - 98}L{x - 11} {y - 124}Q{x} {y - 142} {x + 11} {y - 124}L{x + 14} {y - 98}Z', GOLD, 0.9) + pfad(f'M{x - 17} {y - 97}h34', 'none', 1.6)
    boot = gruppe('ruderboot', pfad('M668 850Q700 884 724 868', 'none', 0.9), setze(ruderboot, 850, 916, 1.0, p=p), pfad('M700 930q40 -8 80 0t90 2t100 -4', 'none', 1.2, linie=p['wasser2']))
    ro = gruppe('seerosen', *(seerose(x, y, g, p, f) for x, y, g, f in ((1180, 906, 1, ROSA), (1262, 934, 1.2, None), (1130, 948, 0.9, None), (1390, 910, 0.9, CREME), (1350, 960, 1.25, ROSA), (1040, 990, 1.1, CREME))))
    vorn = pfad(rund([(-20, 984), (180, 968), (420, 1000), (660, 1040), (820, 1100)]) + 'L-20 1100Z', p['wiese']) + pfad(rund([(1180, 1100), (1360, 1040), (1560, 1002), (1740, 936), (1940, 902)]) + 'L1940 1100Z', p['wiese'])
    vorn += ''.join(gras(p, x, y, z, 20) for x, y in ((90, 1040), (240, 1060), (430, 1050), (610, 1068), (1480, 1062), (1610, 1050), (1840, 1010)))
    vorn += ''.join(setze(schilf, x, y, g, p=p, seed=i, anz=a) for i, (x, y, g, a) in enumerate(((60, 1050, 1.7, 9), (200, 1076, 1.3, 7), (1880, 1010, 2.2, 10), (1740, 1052, 1.8, 9), (1590, 1076, 1.3, 7), (520, 1084, 0.9, 6)), 2))
    vorn += setze(fels, 1450, 1064, 0.9, p=p, seed=9) + setze(fels, 360, 1062, 0.8, p=p, seed=11)
    deck = 0.32 if nacht else 0.7
    return ''.join([v.aus(), himmel(p, (0, 130, 230, 320)), gruppe('gestirn', licht), '' if nacht else wolken(p), gruppe('vulkan-fern', fern), gruppe('kraterrand', kessel),
                    nebel('nebel-hinten', [(1240, 500, 1300, 90), (1700, 420, 620, 60), (560, 560, 800, 60)], deck * 0.8), gruppe('kapellenhang', hang), gruppe('see', see, spiegel, bahn, wellen),
                    nebel('nebel-mitte', [(1500, 620, 1100, 66), (420, 640, 900, 60)], deck), tier, ent, blasen, nebel('nebel-vorn', [(1640, 850, 760, 50), (330, 740, 640, 44)], deck * 0.9), boot, gruppe('steg', steg), ro, gruppe('ufer', vorn)])


# --- Streuobstwiese -------------------------------------------------------

def blattpaar(p):
    return pfad('M0 0Q-26 -20 -40 -2Q-22 10 0 0Z', p['laub'], 0.8) + pfad('M0 0Q22 -26 40 -12Q24 8 0 0Z', p['laub2'], 0.8)


def gitarre(p, farbe=ROT):
    """Wächst mit dem Hals am Stiel, der Korpus hängt unten wie eine Birne. 210 hoch."""
    o = pfad(rund([(0, 98), (24, 100), (34, 118), (27, 138), (42, 158), (40, 190), (0, 206), (-40, 190), (-42, 158), (-27, 138), (-34, 118), (-24, 100)], True), farbe)
    o += kreis(0, 146, 13, '#3A2416', 0.8) + pfad('M-13 178H13V185H-13Z', '#3A2416', 0.6)
    o += pfad('M-6 34L-7 138H7L6 34Z', '#7A4E2B') + pfad('M-12 6Q0 -2 12 6L9 36H-9Z', '#A8682F')
    o += ''.join(kreis(s * 14, y, 3.4, GOLD, 0.6) for s in (-1, 1) for y in (14, 26))
    return o + pfad('M-3 34V180M0 34V180M3 34V180', 'none', 0.3, linie=CREME) + pfad('M-6 56H6M-6 74H6M-7 92H7M-7 110H7', 'none', 0.5)


def trommel(p, farbe=ROT):
    o = pfad('M-46 30Q-48 60 -44 88Q0 112 44 88Q48 60 46 30Z', farbe) + kreis(0, 30, 46, CREME, 1, ry=15)
    o += pfad('M-46 34Q0 64 46 34M-45 84Q0 108 45 84', 'none', 2.2) + pfad('M-46 34Q0 64 46 34M-45 84Q0 108 45 84', 'none', 1, linie=GOLD)
    return o + pfad('M-38 44L-22 94L-4 53L14 97L36 45', 'none', 0.8, linie=CREME) + pfad('M-44 26Q-30 -4 0 0Q30 -4 44 26', 'none', 1)


def trompete(p, farbe=GOLD):
    o = pfad(strom([(0, 4), (0, 40), (0, 96), (0, 126)], [8, 9, 10, 20]), farbe) + pfad(rund([(-8, 118), (-14, 140), (-38, 162), (0, 170), (38, 162), (14, 140), (8, 118)], True), farbe)
    o += kreis(0, 163, 37, '#C98A12', 0.9, ry=9)
    o += pfad('M5 40C46 34 46 106 5 100', 'none', 3.6) + pfad('M5 40C46 34 46 106 5 100', 'none', 1.8, linie=farbe)
    return o + ''.join(rechteck(8, y, 24, 9, farbe, 0.8, 3) + kreis(36, y + 4.5, 5, CREME, 0.7) for y in (52, 67, 82)) + pfad('M-6 0h12l-2 8h-8Z', '#9AA1A8', 0.8)


def rassel(p, farbe=TUERKIS):
    o = pfad(strom([(0, 2), (1, 30), (0, 62)], [9, 10, 13]), '#A8682F')
    o += pfad(rund([(0, 52), (24, 62), (32, 90), (18, 116), (-4, 120), (-26, 108), (-32, 84), (-22, 60)], True), farbe)
    return o + pfad('M-31 78Q0 92 32 80M-30 98Q0 110 27 104', 'none', 1.6, linie=GOLD) + ''.join(kreis(x, y, 4, CREME, 0.5) for x, y in ((-14, 72), (4, 74), (18, 70), (-8, 100), (10, 100)))


def mikro(p, farbe='#3A3F47'):
    o = pfad(strom([(0, 0), (0, 40), (0, 76)], [10, 15, 24]), farbe) + rechteck(-15, 72, 30, 9, GOLD, 0.8, 3)
    d = rund([(-15, 82), (-25, 96), (-22, 116), (0, 128), (22, 116), (25, 96), (15, 82)], True)
    return o + pfad(d, '#C9CED2', 0) + maske(d, pfad('M-30 88L20 134M-20 76L34 122M-34 104L0 134M30 88L-20 134M20 76L-34 122M34 104L0 134', 'none', 0.5)) + pfad(d)


def schellenkranz(p, farbe=LILA):
    o = kreis(0, 48, 40, 'none', 4.6) + f'<circle cx="0" cy="48" r="40" fill="none" stroke="{farbe}" stroke-width="10"/>' + pfad('M0 0V6', 'none', 1.2)
    for i in range(6):
        w = 0.5 + i * 1.047
        x, y = math.cos(w) * 40, 48 + math.sin(w) * 40
        o += kreis(x, y, 9, GOLD, 0.8) + kreis(x, y, 2, '#131211', 0)
    return o


def obstbaum(p, seed, frucht, bluehend=False):
    """Alter Apfelbaum: gedrehter Stamm, ausladende Äste. Etwa 520 breit, 520 hoch, Früchte = Instrumente."""
    z = wuerfel(seed)
    holz = '#7A5236' if not p['stern'] else '#4A3020'
    stamm = strom([(-6, 12), (10, -50), (-10, -120), (14, -190), (4, -250)], [104, 60, 50, 52, 44])
    aeste = [strom([(6, -180), (-60, -238), (-130, -262), (-214, -310)], [40, 32, 24, 10]), strom([(6, -196), (70, -240), (120, -290), (206, -308)], [38, 32, 24, 10]),
             strom([(4, -230), (-24, -300), (0, -370), (-30, -430)], [36, 28, 22, 8]), strom([(-130, -262), (-150, -300), (-140, -350)], [18, 14, 6]), strom([(-34, 14), (-60, 6), (-86, 14)], [34, 22, 6]), strom([(30, 14), (56, 4), (88, 14)], [34, 22, 6])]
    krone_h = [(laub_d(-150, -330, 116, 84, z, 11), p['laub2']), (laub_d(150, -340, 118, 86, z, 11), p['laub2']), (laub_d(0, -400, 170, 110, z, 14), p['laub2'])]
    o = vereint(krone_h) + vereint([(d, holz) for d in aeste] + [(stamm, holz)])
    o += pfad('M-14 -20Q6 -70 -14 -110M12 -30Q24 -80 8 -140Q4 -170 14 -196M-30 0Q-16 -20 -16 -40', 'none', 0.7) + pfad(rund([(-2, -96), (12, -108), (20, -92), (8, -76)], True), '#3A2416', 0.8)
    buesche = [(-190, -356, 92, 62), (-84, -402, 104, 72), (54, -430, 116, 78), (186, -368, 98, 66), (-10, -486, 104, 58)]
    kr = [(laub_d(a, b, c, d, z, 10), p['laub']) for a, b, c, d in buesche]
    o += vereint(kr) + ''.join(blattbogen(a, b, c * 0.9, d * 0.9, z, 6, p['laub2']) for a, b, c, d in buesche)
    if bluehend:
        for a, b, c, d in buesche:
            for _ in range(7):
                w, r = z.uniform(0, 6.28), z.uniform(0.2, 0.85)
                o += bluete(a + math.cos(w) * c * r, b + math.sin(w) * d * r, z.uniform(8, 12), z.choice([CREME, '#F9C6CF']), z=z)
    for i, (fn, f, x, y, s) in enumerate(frucht):
        w = z.uniform(-7, 7)
        o += f'<g class="frucht" transform="translate({x} {y}) rotate({n(w)}) scale({s})">' + pfad('M0 2Q-4 -18 3 -34', 'none', 1.8) + fn(p, f) + f'<g transform="scale(.7)">{blattpaar(p)}</g></g>'
    return o


def schaf(p, farbe=GOLD, seed=1):
    """Schaf mit Irokesenschnitt. Etwa 150 breit."""
    z = wuerfel(seed)
    o = ''.join(pfad(strom([(x, -30), (x + 1, -14), (x, 2)], [13, 11, 13]), '#3A3F47') for x in (-38, -18, 20, 40))
    o += pfad(laub_d(0, -62, 66, 40, z, 13), '#FBF6E9' if not p['stern'] else '#C9CBB8') + blattbogen(-6, -62, 50, 28, z, 7, '#9DA396')
    for i, (w, l) in enumerate(((-34, 28), (-14, 36), (6, 38), (26, 30))):
        o += f'<g transform="translate({64 + i * 7} {-104 + i * 3}) rotate({w})">' + pfad(f'M-7 6Q-5 {-l * 0.5} 3 {-l}Q8 {-l * 0.4} 8 6Z', farbe, 0.9) + '</g>'
    o += pfad(rund([(58, -98), (82, -106), (100, -92), (108, -66), (98, -52), (80, -56), (62, -74)], True), '#3A3F47') + pfad(rund([(62, -92), (42, -92), (36, -80), (56, -78)], True), '#3A3F47')
    o += kreis(80, -84, 7, CREME, 0.7) + kreis(82, -83, 3, '#131211', 0) + kreis(96, -84, 6, CREME, 0.7) + kreis(98, -83, 2.8, '#131211', 0)
    return o + pfad('M84 -62Q94 -56 102 -63', 'none', 0.8, linie=CREME)


def bienenverstaerker(p, farbe=GOLD):
    """Bienenkasten, der zugleich ein Gitarrenverstärker ist."""
    o = poly([(-42, 0), (-40, -18), (-30, -18), (-32, 0)], '#85501F') + poly([(42, 0), (40, -18), (30, -18), (32, 0)], '#85501F')
    o += pfad('M-56 -16Q-58 -70 -55 -124Q0 -128 55 -124Q58 -70 56 -16Q0 -12 -56 -16Z', farbe)
    o += pfad('M-45 -26Q-47 -60 -45 -88Q0 -91 45 -88Q47 -60 45 -26Q0 -23 -45 -26Z', '#3A2416', 0.9)
    o += kreis(0, -56, 26, '#5C4632', 0.8) + kreis(0, -56, 10, '#24272D', 0.7) + ''.join(kreis(x, -106, 6, CREME, 0.7) for x in (-36, -16, 4)) + rechteck(18, -112, 26, 11, '#24272D', 0.6, 4)
    return o + pfad('M-64 -122Q0 -148 64 -124L60 -134Q0 -160 -60 -134Z', '#4A5563')


def biene(x, y, s=1.0):
    return f'<g class="biene" transform="translate({x} {y}) scale({s})">' + pfad('M-2 -6Q-14 -24 -4 -26Q6 -22 2 -6ZM4 -6Q8 -24 16 -20Q18 -10 6 -5Z', CREME, 0.6) + pfad(rund([(-14, 0), (-6, -8), (8, -8), (16, 0), (8, 8), (-6, 8)], True), GOLD, 0.7) + pfad('M-4 -7V7M4 -8V8', 'none', 1.1) + kreis(12, -2, 1.6, '#131211', 0) + '</g>'


def leiter(p):
    o = ''.join(pfad(f'M{n(-24 + i * 1.4)} {-20 - i * 34}L{n(24 - i * 0.8)} {-22 - i * 34}', 'none', 3) + pfad(f'M{n(-24 + i * 1.4)} {-20 - i * 34}L{n(24 - i * 0.8)} {-22 - i * 34}', 'none', 1.5, linie='#C98B4A') for i in range(8))
    return pfad(strom([(-28, 2), (-22, -140), (-14, -290)], [10, 9, 8]), '#A8682F') + o + pfad(strom([(28, 2), (23, -140), (18, -290)], [10, 9, 8]), '#A8682F')


def korb(p):
    o = ''.join(f'<g transform="translate({x} {y}) rotate({w}) scale({s})">{fn(p, f)}</g>' for fn, f, x, y, w, s in ((gitarre, TUERKIS, -58, -196, -14, 0.74), (trompete, GOLD, 60, -170, 24, 0.72), (rassel, ROSA, 24, -36, 190, 0.7), (rassel, GLUT, -18, -40, 168, 0.66), (mikro, '#3A3F47', 4, -34, 178, 0.7)))
    d = rund([(-70, -58), (-66, -26), (-50, 0), (0, 6), (50, 0), (66, -26), (70, -58)]) + 'Z'
    o += pfad(d, '#C98B4A') + maske(d, ''.join(pfad(f'M-80 {y}q10 -8 20 0' + 't20 0' * 7, 'none', 0.7, linie='#85501F') for y in range(-50, 6, 11)) + ''.join(pfad(f'M{x} -60L{n(x * 0.75)} 8', 'none', 0.6, linie='#85501F') for x in range(-56, 60, 16)))
    return o + pfad(d) + pfad(rund([(-76, -62), (0, -52), (76, -62), (74, -50), (0, -40), (-74, -50)], True), '#A8682F')


def streuobstwiese(p):
    nacht = bool(p['stern'])
    z = wuerfel(33)
    v = waldvorrat(p)
    fern = flaeche([(-20, 470), (220, 410), (460, 444), (640, 350), (720, 326), (800, 342), (980, 430), (1300, 396), (1620, 440), (1940, 380)], 1080, p['fern'], 0.7)
    h1 = [(-20, 530), (260, 500), (560, 528), (900, 486), (1240, 520), (1560, 474), (1940, 520)]
    k1 = zwischen(h1)
    huegel = flaeche(h1, 1080, p['fern2'], 0.8) + saum(v, ['fichte', 'laubbaum'], -20, 520, lambda x: k1(x) + 8, z, 34, (0.45, 0.75)) + saum(v, ['fichte', 'laubbaum', 'fichte'], 1240, 1940, lambda x: k1(x) + 8, z, 32, (0.45, 0.8))
    h2 = [(-20, 590), (300, 560), (700, 584), (1100, 548), (1500, 580), (1940, 556)]
    k2 = zwischen(h2)
    felder = flaeche(h2, 1080, p['wiese2']) + pfad(rund([(560, 596), (760, 572), (1000, 566), (1120, 584), (980, 622), (700, 634)], True), p['raps'], 0.8) + pfad(rund([(1200, 580), (1400, 580), (1600, 588), (1560, 624), (1340, 634), (1180, 612)], True), p['acker'], 0.8)
    felder += ''.join(pfad(rund([(1210 + i * 8, 590 + i * 8), (1400, 592 + i * 9), (1590 - i * 10, 596 + i * 7)]), 'none', 0.5, linie=p['acker2']) for i in range(4))
    dorf = setze(kirche, 852, 560, 0.52, 0.8, p=p) + saum(v, ['laubbaum'], 740, 1080, lambda x: k2(x) + 12, z, 44, (0.36, 0.52))
    felder += saum(v, ['laubbaum'], 30, 560, lambda x: k2(x) + 44, z, 86, (0.5, 0.75)) + saum(v, ['laubbaum'], 1400, 1920, lambda x: k2(x) + 54, z, 84, (0.5, 0.78))
    h3 = [(-20, 700), (320, 668), (760, 700), (1160, 676), (1560, 706), (1940, 670)]
    wiese = flaeche(h3, 1100, p['wiese'])
    pfadweg = pfad(wegband([(1010, 684), (1034, 730), (940, 800), (990, 900), (910, 1000), (930, 1110)], [24, 46, 76, 116, 170, 240]), p['weg'], 0.9)
    klein = gruppe('baeume-hinten', setze(obstbaum, 760, 762, 0.46, 0.9, p=p, seed=5, bluehend=True, frucht=[(trommel, LILA, -150, -270, 1), (rassel, ROT, 30, -330, 1.1), (trompete, GOLD, 160, -280, 1)]),
                   setze(obstbaum, 1196, 748, 0.42, 0.9, p=p, seed=8, spiegeln=True, bluehend=True, frucht=[(gitarre, GLUT, -140, -290, 1), (schellenkranz, ROSA, 40, -330, 1.1), (trommel, TUERKIS, 170, -290, 1)]))
    links = gruppe('baum-links', setze(obstbaum, 356, 946, 1.28, p=p, seed=3, bluehend=True, frucht=[
        (gitarre, ROT, -196, -300, 0.86), (trommel, TUERKIS, -98, -334, 0.74), (schellenkranz, LILA, -30, -376, 0.7), (trompete, GOLD, 74, -350, 0.8), (rassel, ROSA, 148, -318, 0.86), (gitarre, GLUT, 226, -324, 0.7), (mikro, '#3A3F47', -130, -420, 0.62)]))
    rechts = gruppe('baum-rechts', setze(obstbaum, 1590, 958, 1.34, p=p, seed=14, spiegeln=True, bluehend=True, frucht=[
        (trompete, GOLD, -206, -300, 0.84), (gitarre, LILA, -104, -340, 0.84), (rassel, GLUT, -20, -386, 0.8), (trommel, ROT, 84, -350, 0.78), (mikro, '#3A3F47', 158, -316, 0.86), (gitarre, TUERKIS, 226, -330, 0.72)]))
    lei = gruppe('leiter', f'<g transform="translate(496 976) rotate(-17) scale(1.12)">{leiter(p)}</g>')
    ko = gruppe('ernte', setze(korb, 700, 1004, 1.0, p=p))
    sch = gruppe('schafe', setze(schaf, 1090, 842, 0.92, p=p, farbe=ROSA, seed=2), setze(schaf, 1330, 910, 1.1, p=p, farbe=GLUT, seed=4, spiegeln=True), setze(schaf, 600, 772, 0.5, p=p, farbe=TUERKIS, seed=5))
    bi = gruppe('bienenkaesten', setze(bienenverstaerker, 1800, 1010, 1.05, p=p), setze(bienenverstaerker, 1690, 1036, 0.95, p=p, farbe=ROSA), *(biene(x, y, g) for x, y, g in ((1700, 836, 1.1), (1780, 800, 0.9), (1866, 850, 1), (1610, 900, 0.8), (1240, 560, 0.8), (720, 846, 0.8))))
    gl = ''.join(gras(p, x, y, z, z.uniform(12, 22)) for x, y in [(z.uniform(20, 1900), z.uniform(740, 1070)) for _ in range(60)] if not 850 < x < 1090)
    bt = ''.join(bluete(x, y, 4 + (y - 700) / 60, z.choice([CREME, GOLD, ROSA, LILA]), z.choice([GOLD, CREME]), z) for x, y in [(z.uniform(10, 1910), z.uniform(760, 1072)) for _ in range(80)] if not 830 < x < 1110)
    fall = ''.join(pfad(f'M{n(x)} {n(y)}q7 -8 13 -1q-4 8 -13 1Z', '#F9C6CF', 0.5) for x, y in [(z.uniform(60, 1880), z.uniform(500, 960)) for _ in range(26)])
    gluehen = ''
    if nacht:
        gluehen = gruppe('gluehwuermchen', *(schein(x, y, 16, GOLD, 0.25) + kreis(x, y, 3.4, GOLD, 0) for x, y in [(z.uniform(40, 1880), z.uniform(640, 1040)) for _ in range(38)]))
    return ''.join([v.aus(), himmel(p, (0, 150, 270, 370)), '' if nacht else wolken(p), gruppe('huegel-fern', fern), gruppe('huegel', huegel), gruppe('felder', felder), gruppe('dorf', dorf), gruppe('wiese', wiese, pfadweg, gl), klein, gruppe('bluemchen', bt), links, rechts, lei, sch, ko, bi, gruppe('bluetenblaetter', fall), gluehen])


# --- Buchenwald -----------------------------------------------------------

def leuchtpilz(p, farbe=ROSA, seed=1, h=150):
    """Pilz mit leuchtendem Hut."""
    z = wuerfel(seed)
    b, nei = h * z.uniform(0.44, 0.58), z.uniform(-0.12, 0.12) * h
    stiel = strom([(0, 4), (nei * 0.2, -h * 0.3), (nei, -h * 0.74)], [h * 0.24, h * 0.15, h * 0.13])
    o = pfad(stiel, '#F6EBC2') + pfad(f'M{n(nei * 0.4 - h * 0.02)} {n(-h * 0.2)}Q{n(nei * 0.5)} {n(-h * 0.35)} {n(nei * 0.8)} {n(-h * 0.52)}', 'none', 0.6)
    y = -h * 0.7
    o += pfad(rund([(nei - b, y), (nei - b * 0.4, y + b * 0.17), (nei + b * 0.45, y + b * 0.16), (nei + b, y), (nei + b * 0.3, y - b * 0.18), (nei - b * 0.4, y - b * 0.16)], True), GOLD)
    o += ''.join(pfad(f'M{n(nei + i * b * 0.13)} {n(y - b * 0.05)}L{n(nei + i * b * 0.2)} {n(y + b * (0.15 - abs(i) * 0.022))}', 'none', 0.5) for i in range(-4, 5))
    hut = rund([(nei - b * 1.03, y + 1), (nei - b * 0.94, y - b * 0.38), (nei - b * 0.5, y - b * z.uniform(0.76, 0.9)), (nei + b * z.uniform(-0.05, 0.12), y - b * z.uniform(0.95, 1.12)), (nei + b * 0.6, y - b * 0.72), (nei + b * 0.97, y - b * 0.32), (nei + b * 1.02, y + 1), (nei + b * 0.5, y - b * 0.1), (nei - b * 0.45, y - b * 0.09)], True)
    o += pfad(hut, farbe)
    for a, c, r in ((-0.5, -0.42, 0.13), (-0.12, -0.72, 0.16), (0.34, -0.45, 0.18), (0.68, -0.28, 0.09), (-0.78, -0.2, 0.08), (0.0, -0.32, 0.08)):
        o += kreis(nei + a * b, y + c * b, r * b, CREME, 0.6, ry=r * b * 0.78)
    return o


def buche(p, x, b, seed, farbe, dunkel, k=1.0, fuss=1000, kopf=-20):
    """Glatter, leicht gebogener Buchenstamm mit Wurzelanlauf; reicht oben aus dem Bild."""
    z = wuerfel(seed)
    a, c = z.uniform(-0.5, 0.5) * b, z.uniform(-0.7, 0.7) * b
    m = [(x, fuss), (x + a * 0.2, fuss - (fuss - kopf) * 0.16), (x + a, fuss - (fuss - kopf) * 0.45), (x + c * 0.6, fuss - (fuss - kopf) * 0.75), (x + c, kopf)]
    stamm = strom(m, [b * 1.35, b, b * 0.88, b * 0.82, b * 0.84])
    wz = [strom([(x + s * b * 0.3, fuss - b * 0.5), (x + s * b * 0.72, fuss - b * 0.08), (x + s * b * z.uniform(1.15, 1.6), fuss + b * 0.08)], [b * 0.6, b * 0.34, b * 0.06]) for s in (-1, 1)]
    ya = fuss - (fuss - kopf) * z.uniform(0.6, 0.78)
    s = z.choice([-1, 1])
    ast = strom([(m[2][0], ya + b), (m[2][0] + s * b * 1.1, ya - b * 0.4), (m[2][0] + s * b * 2.1, ya - b * 1.6), (m[2][0] + s * b * 3, ya - b * 3.4)], [b * 0.44, b * 0.36, b * 0.26, b * 0.12])
    o = vereint([(d, farbe) for d in (*wz, ast, stamm)], k)
    o += pfad(strom([(q[0] + b * 0.27, q[1]) for q in m], [b * 0.5, b * 0.36, b * 0.3, b * 0.26, b * 0.28]), dunkel, 0)
    # Rindenaugen und Querrisse, typisch für Buchen
    for _ in range(4):
        y = z.uniform(fuss - (fuss - kopf) * 0.75, fuss - b)
        g = b * z.uniform(0.1, 0.18)
        cx = zwischen([(-q[1], q[0]) for q in m])(-y) + z.uniform(-0.2, 0.05) * b
        o += pfad(f'M{n(cx - g)} {n(y)}q{n(g)} {n(-g * 0.9)} {n(g * 2)} 0', 'none', 0.7 * k) + pfad(f'M{n(cx - g * 0.5)} {n(y + g * 0.35)}q{n(g * 0.5)} {n(g * 0.4)} {n(g)} 0', 'none', 0.7 * k)
    return o


def buchenwald(p):
    nacht = bool(p['stern'])
    z = wuerfel(44)
    if nacht:
        luft, fern1, fern2, fern3 = ['#0F4430', '#0B3827', '#072B1C'], '#1C5A48', '#174A3C', '#123B30'
        rinde, rinde2, boden, boden2, moos = '#6E7680', '#4C5360', '#4F4527', '#3E371F', '#1F5230'
        blatt = ['#1F5A33', '#184828', '#123A20']
    else:
        luft, fern1, fern2, fern3 = ['#D9EBB4', '#C2DFA0', '#A8CF8C'], '#A3C795', '#86AE80', '#6B9370'
        rinde, rinde2, boden, boden2, moos = '#B4B8AE', '#8D938C', '#C98B4A', '#A86E35', '#74A640'
        blatt = ['#8DBB4A', '#6DA53C', '#4F8A34']
    o = rechteck(0, 0, 1920, 1080, luft[2], 0) + pfad(rund([(300, 0), (420, 260), (380, 560), (600, 760), (1340, 760), (1560, 520), (1500, 240), (1640, 0)]) + 'Z', luft[1], 0)
    o += pfad(rund([(560, 0), (640, 280), (600, 520), (760, 740), (1200, 740), (1330, 480), (1280, 220), (1390, 0)]) + 'Z', luft[0], 0)
    hinten = ''
    for i in range(26):
        x = 20 + i * 76 + z.uniform(-26, 26)
        b = z.uniform(14, 26)
        hinten += pfad(strom([(x, 760), (x + z.uniform(-10, 10), 420), (x + z.uniform(-26, 26), -20)], [b * 1.3, b, b * 0.8]), fern1, 0)
    mitte = ''
    for i in range(15):
        x = i * 136 + z.uniform(-34, 34)
        if 800 < x < 1120:
            continue
        b = z.uniform(30, 44)
        mitte += pfad(strom([(x, 790), (x + z.uniform(-14, 14), 460), (x + z.uniform(-34, 34), -20)], [b * 1.4, b, b * 0.84]), fern2, 0.6, linie=fern3)
        s = z.choice([-1, 1])
        mitte += pfad(strom([(x, 330), (x + s * 40, 270), (x + s * 90, 190)], [16, 12, 3]), fern2, 0)
    strahlen = ''.join(f'<path fill="{CREME}" fill-opacity="{0.07 if nacht else 0.3}" d="M{a} -10L{a + b} -10L{c + d} 770L{c} 770Z"/>' for a, b, c, d in ((760, 60, 420, 150), (900, 40, 700, 110), (1010, 80, 960, 210), (1170, 40, 1320, 100)))
    kante = [(-20, 730), (300, 752), (640, 736), (980, 742), (1300, 730), (1620, 756), (1940, 726)]
    gr = flaeche(kante, 1090, boden, 0.8)
    for _ in range(12):
        x, y, b = z.uniform(0, 1900), z.uniform(790, 1050), z.uniform(110, 260)
        gr += pfad(rund([(x - b, y), (x - b * 0.3, y - b * 0.13), (x + b * 0.6, y - b * 0.09), (x + b, y + 3), (x + b * 0.3, y + b * 0.1), (x - b * 0.5, y + b * 0.09)], True), z.choice([boden2, moos, boden2]), 0)
    weg = wegband([(990, 741), (1020, 776), (920, 830), (1000, 912), (920, 1000), (960, 1110)], [22, 46, 90, 150, 240, 350])
    gr += pfad(weg, p['weg'], 0.9)
    laub = ''
    for _ in range(110):
        x, y = z.uniform(0, 1920), z.uniform(766, 1074)
        g = 5 + (y - 760) / 40
        laub += f'<g transform="translate({n(x)} {n(y)}) rotate({z.randint(0, 180)})">' + pfad(f'M{n(-g)} 0Q0 {n(-g * 0.9)} {n(g)} 0Q0 {n(g * 0.9)} {n(-g)} 0Z', z.choice([GLUT, GOLD, '#8A4B2A', '#D9732B']) if not nacht else z.choice(['#A8682F', '#85501F', '#6E6532']), 0.45) + '</g>'
    st2 = ''.join(buche(p, x, b, s, rinde, rinde2, 0.85, f) for x, b, s, f in ((452, 62, 3, 836), (694, 50, 8, 800), (1262, 54, 5, 804), (1496, 66, 12, 846)))
    # Hausbaum mit Tür, Fenster und eingeritztem Herz
    gross = buche(p, 214, 150, 7, rinde, rinde2, 1, 972) + buche(p, 1730, 164, 10, rinde, rinde2, 1, 986)
    tx, ty = 1722, 968
    if nacht:
        gross += schein(tx, ty - 60, 120, GOLD, 0.14)
    tuer = f'M{tx - 46} {ty}Q{tx - 50} {ty - 60} {tx - 42} {ty - 96}Q{tx - 4} {ty - 138} {tx + 40} {ty - 98}Q{tx + 48} {ty - 56} {tx + 46} {ty}Z'
    gross += pfad(tuer, '#8A4B2A', 1.3) + maske(tuer, ''.join(pfad(f'M{tx + a} {ty - 140}q{b} 70 0 142', 'none', 0.7) for a, b in ((-24, 4), (0, -4), (24, 3)))) + kreis(tx + 28, ty - 50, 6, GOLD, 0.8)
    gross += pfad(herz_d(tx - 2, ty - 80, 30), GOLD, 0.9) + pfad(rund([(tx - 62, ty + 8), (tx, ty - 6), (tx + 64, ty + 6), (tx + 58, ty + 22), (tx - 58, ty + 24)], True), p['basalt'])
    gross += pfad(rund([(tx - 34, 700), (tx - 4, 672), (tx + 28, 698), (tx + 22, 738), (tx - 28, 740)], True), GOLD if nacht else p['fenster'], 1.2) + pfad(f'M{tx - 4} 674V739M{tx - 32} 712H{tx + 26}', 'none', 0.8)
    gross += pfad(herz_d(196, 640, 74, -5), rinde2, 0) + pfad(herz_d(196, 640, 74, -5), 'none', 1.3) + pfad('M176 640l14 -10l8 14l16 -12', 'none', 1)
    kette = gruppe('lichterketten', lichterkette((716, 270), (1248, 270), 110, 11, nacht, g=1.15), lichterkette((470, 356), (690, 270), 60, 5, nacht, g=1.2), lichterkette((1276, 270), (1482, 350), 60, 5, nacht, g=1.2), lichterkette((238, 420), (424, 356), 54, 4, nacht, g=1.3), lichterkette((1510, 350), (1690, 430), 54, 4, nacht, g=1.3))
    dach = [(laub_d(x, y, b, h, z, 13), blatt[2]) for x, y, b, h in ((120, 40, 260, 130), (520, 0, 260, 110), (930, -20, 280, 100), (1330, 0, 270, 110), (1760, 40, 280, 140))]
    dach2 = [(laub_d(x, y, b, h, z, 12), f) for x, y, b, h, f in ((20, 130, 190, 130, blatt[0]), (330, 20, 190, 100, blatt[1]), (690, -20, 180, 84, blatt[0]), (1140, -24, 190, 90, blatt[1]), (1560, 10, 190, 104, blatt[0]), (1890, 130, 190, 140, blatt[1]))]
    krone = gruppe('blaetterdach', vereint(dach), ''.join(pfad(d, f) for d, f in dach2), ''.join(blattbogen(x, y, b, h, z, 7, blatt[2]) for x, y, b, h in ((40, 130, 150, 100), (330, 40, 150, 70), (690, 10, 140, 50), (1140, 10, 150, 50), (1560, 40, 150, 70), (1870, 140, 140, 100))))
    def pz(name, l):
        # Lichthöfe zuerst, damit sie nicht auf den Nachbarpilzen liegen
        hof = ''.join(schein(x, y - h * 0.8, h * 0.85, f, 0.15) for x, y, h, f in l) if nacht else ''
        return gruppe(name, hof, *(setze(leuchtpilz, x, y, h / 150, p=p, farbe=f, seed=i) for i, (x, y, h, f) in enumerate(l, 1)))
    klein = pz('pilze-hinten', ((560, 822, 78, TUERKIS), (604, 832, 52, ROSA), (780, 802, 44, LILA), (1166, 806, 56, ROSA), (1204, 816, 80, LILA), (1400, 836, 66, TUERKIS), (1370, 850, 42, GLUT), (820, 812, 30, ROSA)))
    vorn = pz('pilze-vorn', ((438, 984, 250, ROSA), (560, 1014, 140, LILA), (356, 1024, 120, TUERKIS), (1440, 992, 210, LILA), (1334, 1022, 116, ROSA), (1540, 1036, 140, TUERKIS), (640, 1046, 70, GLUT), (1262, 1050, 62, GOLD)))
    fa = ''.join(setze(farn, x, y, s, p=p, seed=i) for i, (x, y, s) in enumerate(((90, 1046, 2.2), (270, 1072, 1.4), (1850, 1050, 2.2), (1650, 1074, 1.4), (500, 1078, 1.0), (1410, 1080, 1.0)), 1))
    steine = setze(fels, 742, 1040, 0.7, p=p, seed=4) + setze(fels, 1186, 1010, 0.6, p=p, seed=6)
    sporen = gruppe('leuchtsporen', *((schein(x, y, 13, f, 0.25) if nacht else '') + kreis(x, y, g, f, 0 if nacht else 0.4) for x, y, g, f in [(z.uniform(300, 1640), z.uniform(500, 960), z.uniform(2.5, 5), z.choice([GOLD, ROSA, '#5FE3D0', CREME])) for _ in range(34)]))
    return ''.join([gruppe('licht', o), gruppe('staemme-fern', hinten), gruppe('staemme-mitte', mitte), gruppe('lichtstrahlen', strahlen), gruppe('waldboden', gr, laub), klein, gruppe('buchen', st2, gross), kette, krone, vorn, gruppe('farne', steine, fa), sporen])


LANDSCHAFTEN = dict(
    steinbruch=(steinbruch, 'Basaltsteinbruch als Amphitheater'), maar=(maar, 'Maar im Morgennebel'),
    streuobstwiese=(streuobstwiese, 'Streuobstwiese mit Instrumenten'), buchenwald=(buchenwald, 'Buchenwald mit leuchtenden Pilzen'),
)
