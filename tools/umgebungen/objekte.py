"""Einzelobjekte. Nullpunkt ist jeweils der Standpunkt (unten Mitte), y zeigt nach unten."""

import math

from bewegung import lebt, nur_bewegt, rege
from motive import anarchie, logo, regenbogenflagge
from rock import (
    BOHLE, BOHLE_L, BRETT, BRETT_L, BRUCH, BRUCH_L, CI_GOLD, CI_GRUEN, CI_LILA, CI_LILA_L, GUSS, GUSS_L, LEINEN, LEINEN_L, MESSING, MESSING_L, NADEL_L, OLIV_L, PECH, PECH_L,
    SCHIEFER, SCHIEFER_L, STAHL, STAHL_L, STROH_L, balken, bogen, bruchstein, ein, fensterlicht, fl, gluehen, grasbueschel, kratzer, niete, platt,
    rad_d, rau, rollizeichen, schieferdach, schn, stange, stueck, viereck, zug,
)
from zeichnen import LINIE, maske, mische, n, pt, strom, technik, wuerfel
from vulkane import (  # noqa: F401
    GLUT, GOLD, HERZEN, LAVA, ROSA, ROT, ausbruch, basaltkuppe, caldera, herzen, schlackenkegel, vulkan, vulkan_ausbruch, vulkan_klein, vulkan_mittel, zwillingsvulkan,
)

# Metal-Plattencover: dunkle Grün- und Petroltöne, Knochengelb als Licht, nur Glut leuchtet.
# TAG ist ein glühender Abend, NACHT eine Mondnacht.
TAG = dict(
    himmel=['#1C2630', '#3A3D48', '#74575A', '#BC9068'], wolke='#2E3440', wolke2='#20262F', fern='#3B2C2E', fern2='#33302A',
    wald='#2C3A2E', wald2='#1A211D', laub='#44492A', laub2='#2A301E', wiese='#4A4E2A', wiese2='#363D22',
    acker='#6B5230', acker2='#8A6A3C', raps='#94702A', stamm='#3A271B', fels='#40364E', fels2='#272033',
    basalt='#43444A', basalt2='#2B2B30', basaltkopf='#6A6A68', putz='#C2B594', putz2='#94866A',
    schiefer='#33333A', schiefer2='#232328', fenster='#F28A1D', wasser='#2C3A3D', wasser2='#A58E68',
    weg='#8F7A55', ginster='#C98F2C', tuer='#4C2A1A', fels3='#5C4C62', fels4='#6A4650', kohle='#130F1C',
    schlacke='#5E3230', schlacke2='#3E2022', schlacke3='#7E4A3C', laden='#3E4A38', dampf='#CDB08C', stern=None,
    lampe='#F28A1D', mond='#EBCF9A', mond2='#CDA873', strich='#8A7560', rauch='#2C2224', rauch2='#6E2219',
)
NACHT = dict(
    himmel=['#0B1113', '#13211F', '#20372F', '#35523F'], wolke='#1F2C2A', wolke2='#16211F', fern='#1A2B27', fern2='#142B24',
    wald='#17362D', wald2='#0B1A16', laub='#20402D', laub2='#10211A', wiese='#22381F', wiese2='#192C1D',
    acker='#3A3420', acker2='#57492A', raps='#5A4A1E', stamm='#2E2016', fels='#2F2A45', fels2='#1A1829',
    basalt='#2D323A', basalt2='#1A1D23', basaltkopf='#4A505A', putz='#8E9385', putz2='#686D61',
    schiefer='#1E262B', schiefer2='#151B20', fenster='#F28A1D', wasser='#0F2429', wasser2='#4B7F7C',
    weg='#6E6A50', ginster='#B98A22', tuer='#3B2216', fels3='#453F63', fels4='#46334C', kohle='#0C0B14',
    schlacke='#43232A', schlacke2='#2C161C', schlacke3='#5E343A', laden='#223A30', dampf='#8FA79C', stern='#D8CC9E',
    lampe='#F28A1D', mond='#D8CC9E', mond2='#B5A777', strich='#3B5A4C', rauch='#2C2429', rauch2='#6E2219',
)
HOLZ, HOLZ2 = '#A8682F', '#85501F'
METALL, METALL2, DUNKEL, SCHWARZ = '#C9CED2', '#9AA1A8', '#3A3F47', '#24272D'


def gesetzt(x, y, inhalt, w=0):
    """Zeichen (Mitte bei 0/0) an einen Ort setzen."""
    return f'<g transform="translate({n(x)} {n(y)}) rotate({w})">{inhalt}</g>'


# --- Pflanzen und Gelände -------------------------------------------------

def fichte(p, h=120, seed=1):
    """Zerzauste Wetterfichte: schwarze Schattenseite, Lichtschnitte entlang der Äste, abgebrochene Zweige."""
    z = wuerfel(seed * 101 + round(h))
    st, nei = 8 if h < 100 else 11, z.uniform(-0.05, 0.05) * h
    li, re, hell, dunkel = [], [], [], []
    for i in range(1, st + 1):
        t = i / st
        y, mx = -h + h * 0.95 * t, nei * (1 - t)
        for s, seite in ((-1, li), (1, re)):
            w = h * 0.27 * t ** 0.85 * z.uniform(0.62, 1.12) + h * 0.015
            tip = (mx + s * w, y + h * z.uniform(0.0, 0.045))
            seite += [tip, (mx + s * w * z.uniform(0.55, 0.7), y - h * 0.004), (mx + s * w * z.uniform(0.25, 0.42), y - h * z.uniform(0.0, 0.025))]
            for q in (0.0, 0.035):
                a = (mx + s * w * 0.1, y - h * (0.055 + q))
                if s < 0 and t > 0.1:
                    hell.append((a, (mx - w * z.uniform(0.6, 0.92), y - h * q * 0.6 - 1), h * 0.011, -0.1))
                elif z.random() < 0.4 and t > 0.25 and not q:
                    hell.append((a, (mx + w * z.uniform(0.35, 0.7), y - 2), h * 0.006, 0.1))
        dunkel.append((mx + z.uniform(-0.02, 0.05) * h, y))
    d = 'M' + 'L'.join(pt(q) for q in [(nei, -h * 1.03)] + re + [(0, -h * 0.03)] + li[::-1]) + 'Z'
    schatten = 'M' + 'L'.join(pt(q) for q in [(nei, -h * 1.1)] + [(x + (h * 0.03 if i % 2 else -h * 0.015), y) for i, (x, y) in enumerate(dunkel)] + [(h, 0), (h, -h * 1.1)]) + 'Z'
    stamm = fl(rau([(-h * 0.035, 2), (-h * 0.022, -h * 0.16), (h * 0.022, -h * 0.16), (h * 0.045, 2)]), LINIE) + schn([((-h * 0.012, 0), (-h * 0.008, -h * 0.05), h * 0.012)], p['stamm'])
    return stamm + fl(d, p['wald']) + maske(d, fl(schatten, p['wald2'])) + zug(d, 0.8) + schn(hell, NADEL_L)


def _laub(x, y, r, z, m=17):
    """Büschel aus spitzen Blättern."""
    v = z.uniform(0, 1)
    return [(x + math.cos((i + v) * 2 * math.pi / m) * r * (z.uniform(0.98, 1.16) if i % 2 else z.uniform(0.78, 0.9)),
             y + math.sin((i + v) * 2 * math.pi / m) * r * (z.uniform(0.98, 1.16) if i % 2 else z.uniform(0.78, 0.9))) for i in range(m)]


def laubbaum(p, h=130, seed=1):
    """Knorrige Hutebuche: gedrehter Stamm mit Wurzeln, sichtbare Äste, Laub in gezackten, schwarz unterlegten Schichten."""
    z = wuerfel(seed * 57 + 3)
    q, e = h * z.uniform(-0.05, 0.05), ein()
    b, hh = h * z.uniform(0.3, 0.36), h * z.uniform(0.2, 0.25)
    my = -h * 0.66
    kr = []
    m = 7 if h < 100 else 9
    for i in range(m):
        w = math.pi * (0.86 + 1.28 * i / (m - 1)) + z.uniform(-0.12, 0.12)
        kr.append((q + math.cos(w) * b * z.uniform(0.82, 1.08), my - h * 0.02 + math.sin(w) * hh * z.uniform(0.85, 1.15), h * z.uniform(0.11, 0.15)))
    kr += [(q - b * 0.45, my + h * 0.02, h * 0.15), (q + b * 0.42, my + h * 0.05, h * 0.14), (q, my - h * 0.06, h * 0.17), (q - b * 0.72, my + h * 0.13, h * 0.09), (q + b * 0.8, my + h * 0.14, h * 0.085)]
    # Dunkle Rückseite der Krone, Äste, Stamm
    o = fl(''.join('M' + 'L'.join(pt(c) for c in _laub(x + e, y + h * 0.02, r * 1.1 + 3 * e, wuerfel(i), 15)) + 'Z' for i, (x, y, r) in enumerate(kr)), LINIE)
    aeste = ''.join(strom([(q * 0.5, -h * 0.2), ((x + q) / 2, (y - h * 0.24) / 2 + h * 0.02), (x, y)], [h * 0.07, h * 0.042, h * 0.014]) for x, y, _ in kr[-5:])
    o += fl(aeste, LINIE)
    stamm = [(-h * 0.17, h * 0.02), (-h * 0.075, -h * 0.035), (-h * 0.05, -h * 0.14), (-h * 0.06 + q * 0.6, -h * 0.3), (-h * 0.17 + q, -h * 0.43), (-h * 0.13 + q, -h * 0.45), (-h * 0.015 + q * 0.8, -h * 0.35), (h * 0.02 + q, -h * 0.46), (h * 0.055 + q, -h * 0.35),
             (h * 0.16 + q, -h * 0.44), (h * 0.18 + q, -h * 0.41), (h * 0.06 + q * 0.5, -h * 0.26), (h * 0.055, -h * 0.12), (h * 0.085, -h * 0.03), (h * 0.17, h * 0.02), (h * 0.05, h * 0.005), (0, h * 0.025), (-h * 0.06, h * 0.003)]
    st = rau(stamm, h * 0.008, h * 0.09)
    rinde = [((-h * 0.05 + i * h * 0.018, -h * 0.01), (-h * 0.045 + i * h * 0.016 + q * 0.5, -h * z.uniform(0.2, 0.33)), h * 0.009, 0.07) for i in range(5)]
    o += stueck(st, p['stamm'], None, 0.9, h * 0.028, 0.9, schn(rinde, BRETT_L) + schn([((-h * 0.03 + i * h * 0.022, 0), (-h * 0.03 + i * h * 0.02, -h * 0.25), h * 0.01, -0.06) for i in range(4)], LINIE))
    # Laubschichten von hinten nach vorn
    hell, dunkel = [], []
    for i, (x, y, r) in enumerate(kr):
        d = 'M' + 'L'.join(pt(c) for c in _laub(x, y - r * 0.08, r * 0.96, wuerfel(i + 50), 15)) + 'Z'
        bueschel = fl('M' + 'L'.join(pt(c) for c in _laub(x + r * 0.07, y + r * 0.1, r * 1.04, wuerfel(i + 50), 15)) + 'Z', LINIE) + fl(d, p['laub'] if i % 3 else p['laub2'])
        k = max(5, int(r / (1.9 * e)))
        hell, dunkel = [], []
        for _ in range(k):
            w, g = z.uniform(3.0, 5.0), z.uniform(0.2, 0.92)
            a = (x + math.cos(w) * r * g, y - r * 0.1 + math.sin(w) * r * g)
            l, v = r * z.uniform(0.2, 0.36), w + z.uniform(1.2, 2.0)
            hell.append((a, (a[0] + math.cos(v) * l, a[1] + math.sin(v) * l), max(0.9 * e, r * 0.055), 0.16))
        for _ in range(k):
            w, g = z.uniform(-0.4, 2.2), z.uniform(0.35, 0.95)
            a = (x + math.cos(w) * r * g, y + math.sin(w) * r * g)
            l, v = r * z.uniform(0.3, 0.55), w + math.pi + z.uniform(-0.7, 0.7)
            dunkel.append((a, (a[0] + math.cos(v) * l, a[1] + math.sin(v) * l), max(1.4 * e, r * 0.11), 0.14))
        o += rege('schaukeln', bueschel + schn(dunkel, LINIE) + schn(hell, OLIV_L), i * 0.83, um=(q, -h * 0.4), grad=1.3, name='laub')
    return o


def ginster(p, seed=3):
    """Eifelgold: wilder Ginster, schwarze Ruten wie Drahtborsten, Blüten als kleine Flammen. Etwa 220 breit."""
    z = wuerfel(seed)
    ruten = []
    for i in range(23):
        w = math.radians(-174 + i * 7.6 + z.uniform(-5, 5))
        r = z.uniform(84, 130) * (0.82 + 0.18 * abs(math.sin(w)))
        e = (math.cos(w) * r, math.sin(w) * r + abs(math.cos(w)) * 14)
        ruten.append([(i * 1.4 - 15, 2), (e[0] * 0.34, e[1] * 0.6 - 8), (e[0] * 0.72, e[1] * 0.97 - 6), e])
    z.shuffle(ruten)
    busch = 'M' + 'L'.join(pt((math.cos(a) * r * 1.15, math.sin(a) * r * 0.74 + 2)) for i, a in enumerate(-math.pi + i * math.pi / 24 for i in range(25)) for r in ((82 if i % 2 else 58) * z.uniform(0.85, 1.1),)) + 'Z'
    o = fl(busch, LINIE) + fl(''.join(strom(a, [5, 4.2, 3, 0.6]) for a in ruten), LINIE)
    o += schn([(a[0], a[2], 1.7, -0.08 if a[3][0] < 0 else 0.08) for a in ruten], p['laub']) + schn([((a[1][0] - 2, a[1][1] - 2), a[3], 1.0, -0.05 if a[3][0] < 0 else 0.05) for a in ruten[::2]], OLIV_L)
    rand, voll, licht = '', '', ''
    for a in ruten:
        for j in range(9):
            s = (0.36 + j * 0.08 + z.uniform(-0.03, 0.03)) * 3
            i = min(2, int(s))
            x, y = (a[i][c] + (a[i + 1][c] - a[i][c]) * (s - i) + z.uniform(-5, 5) for c in (0, 1))
            g, w = z.uniform(6, 10) * (1.1 - 0.05 * j), math.atan2(y + 20, x) + z.uniform(-0.9, 0.9)
            for q, ziel in ((1.45, 'r'), (1, 'v'), (0.5, 'l')):
                b = [(-0.55, 0), (-0.1, 0.42), (0.95, 0.1), (0.25, -0.05), (0.7, -0.45), (-0.1, -0.4)]
                t = 'M' + 'L'.join(pt((x + (math.cos(w) * u - math.sin(w) * v) * g * q, y + (math.sin(w) * u + math.cos(w) * v) * g * q)) for u, v in b) + 'Z'
                if ziel == 'r':
                    rand += t
                elif ziel == 'v':
                    voll += t
                elif x < 30:
                    licht += t
    return o + fl(rand, LINIE) + fl(voll, p['ginster']) + fl(licht, STROH_L) + grasbueschel((-60, -24, 20, 58), 22)


def basaltsaeulen(p, hoehen=(150, 215, 270, 330, 300, 240, 180, 120), glut=True, schutt=True, seed=6):
    """Basaltorgel: sechseckige Säulen, je eine Seite tiefschwarz, gebrochene Köpfe; tief in den Fugen glüht es."""
    z = wuerfel(seed)
    breiten = [46 * z.uniform(0.82, 1.2) for _ in hoehen]
    links, o = -sum(breiten) / 2, ''
    x, glutfugen = links, ''
    for i, (h, b) in enumerate(zip(hoehen, breiten)):
        nei, f = z.uniform(-5, 5) if schutt else 0, z.uniform(0.56, 0.7)
        yl, yr, ym = -h + z.uniform(-7, 4), -h + z.uniform(-4, 9), -h + z.uniform(9, 16)
        umriss = [(x, 0), (x + nei, yl), (x + nei + b * 0.3, -h - z.uniform(9, 15)), (x + nei + b * 0.74, -h - z.uniform(7, 13)), (x + nei + b, yr), (x + b, 0)]
        d = rau(umriss, 1.6, 30)
        schatten = rau([(x + b * f, 4), (x + nei * 0.5 + b * (f - 0.06), -h * 0.5), (x + nei + b * f, ym), (x + nei + b * 1.1, yr - 3), (x + b * 1.1, 4)], 2.6, 16)
        kopf = rau([(x + nei + 1, yl), (x + nei + b * 0.3, -h - 12), (x + nei + b * 0.74, -h - 10), (x + nei + b - 1, yr), (x + nei + b * f, ym)], 0.8, 12)
        innen = fl(schatten, p['basalt2']) + fl(kopf, p['basaltkopf']) + schn([((x + nei + 3, yl + 1), (x + nei + b * f, ym + 1), 2.6, 0.02), ((x + nei + b * f, ym), (x + nei + b, yr + 1), 2.2, 0.02)], LINIE)
        dunkel, hell = [], []
        for j in range(1, int(h // 54) + 1):
            y = -h + j * 54 + z.uniform(-14, 14)
            if y < -14:
                v, s = nei * -y / h, z.uniform(3, 9)
                dunkel += [((x + v - 2, y), (x + v + b * f, y + s), z.uniform(2, 4), 0.05), ((x + v + b * f, y + s), (x + v + b, y - 1), 2, 0.05)]
                hell.append(((x + v + 3, y + 5), (x + v + b * f * z.uniform(0.5, 0.95), y + s + 4), 1.3, 0.03))
        for _ in range(int(h // 34)):
            t, u = z.uniform(0.04, 0.9), z.uniform(0.06, f - 0.1)
            l = z.uniform(14, 44)
            hell.append(((x + b * u + nei * t, -h * t), (x + b * u + nei * t + z.uniform(-1.5, 1.5), min(-3, -h * t + l)), z.uniform(0.8, 2.0) * (1.25 - u), 0.02))
        for _ in range(int(h // 40)):
            t = z.uniform(0.04, 0.85)
            dunkel.append(((x + b * f + nei * t, -h * t), (x + b * (f - z.uniform(0.12, 0.26)) + nei * t, -h * t + z.uniform(4, 12)), 1.9, 0.05))
        innen += schn(dunkel, LINIE) + schn(hell, mische(p['basaltkopf'], LEINEN, 0.28))
        i_ = d
        o += fl(d, p['basalt']) + maske(i_, innen) + zug(d, 1.15)
        if glut and i < len(hoehen) - 1 and i in (0, 2, 4, 5):
            t = min(h, hoehen[i + 1])
            lauf = [(x + b + nei * 0.5 + z.uniform(-1, 1), -t * 0.82), (x + b - 2.5, -t * 0.62), (x + b + 2, -t * 0.42), (x + b - 1.5, -t * 0.22), (x + b, -t * 0.04)]
            glutfugen += fl(strom(lauf, [0.6, 7, 5, 8.5, 2]), LAVA) + fl(strom(lauf, [0.2, 2.8, 1.6, 3.6, 0.6]), GOLD)
        x += b
    o += rege('glimmen', glutfugen, name='glut')
    if schutt:
        w = sum(breiten) / 2
        for xx, g in ((-w + 6, 17), (-w + 44, 11), (-w * 0.35, 14), (w * 0.1, 11), (w * 0.52, 18), (w - 24, 12), (w + 8, 15)):
            o += stueck(rau([(xx - g, 4), (xx - g * 1.15, -g * 0.6), (xx - g * 0.4, -g * 1.3), (xx + g * 0.6, -g * 1.05), (xx + g * 1.2, -g * 0.2), (xx + g * 0.8, 5)], 0.8), p['basaltkopf'], BRUCH_L, 0.9, 5)
            o += schn([((xx - g * 0.3, -g * 1.2), (xx + g * 0.1, -g * 0.1), 1.5), ((xx + g * 0.05, -g * 0.4), (xx + g, -g * 0.3), 1.3)], LINIE)
        o += grasbueschel((-w - 6, -w + 62, w * 0.3, w - 6), 18)
    return o


def felsbrocken(p):
    """Gespaltener Basaltblock mit Moos in den Kerben."""
    d = rau([(-66, 3), (-75, -14), (-66, -34), (-52, -44), (-44, -62), (-18, -72), (2, -64), (12, -71), (30, -66), (46, -50), (54, -33), (69, -22), (72, -6), (60, 4)], 1.4, 18)
    flanke = rau([(14, -80), (4, -52), (18, -38), (8, -20), (22, 8), (90, 8), (90, -80)], 1.5, 12)
    keil = rau([(-46, -66), (-34, -46), (-42, -28), (-28, -10), (-36, 8), (-28, 8), (-18, -10), (-30, -28), (-24, -46), (-34, -68)], 1, 12)
    moos = rau([(-80, -30), (-64, -28), (-58, -20), (-52, -32), (-42, -30), (-36, -44), (-26, -40), (-20, -54), (-8, -50), (-2, -60), (12, -56), (20, -90), (-80, -90)], 1.4, 8)
    innen = fl(flanke, p['basalt2']) + fl(moos, p['laub']) + kratzer((-72, -72, 84, 40), 34, OLIV_L, 62, (5, 12), (0.7, 1.5), 4) + fl(keil, LINIE)
    innen += kratzer((-64, -28, 66, 26), 12, p['basaltkopf'], 64, (10, 24), (0.8, 1.8), 5) + kratzer((24, -56, 40, 48), 9, p['basaltkopf'], 70, (8, 20), (0.6, 1.3), 6)
    innen += schn([((14, -66), (4, -50), 2.4), ((4, -50), (18, -38), 2), ((18, -38), (8, -20), 2.6), ((8, -20), (22, 6), 2), ((18, -38), (52, -30), 1.6), ((8, -20), (-14, -14), 1.6)], LINIE)
    return stueck(d, p['basalt'], None, 1.1, 6, 1.1, innen) + grasbueschel((-68, -52, 40, 66), 24)


# --- Bauten ---------------------------------------------------------------

def _tuer(x, b, h, p):
    """Spitzbogige Brettertür in Steinlaibung, Fuß bei y = 0."""
    d = f'M{n(x - b / 2)} 1L{n(x - b / 2)} {n(-h * 0.62)}Q{n(x - b * 0.36)} {n(-h * 0.9)} {n(x)} {n(-h)}Q{n(x + b * 0.38)} {n(-h * 0.88)} {n(x + b / 2)} {n(-h * 0.6)}L{n(x + b / 2)} 1Z'
    g = b + 9
    r = f'M{n(x - g / 2)} 1L{n(x - g / 2)} {n(-h * 0.62)}Q{n(x - g * 0.38)} {n(-h * 0.98)} {n(x)} {n(-h - 6)}Q{n(x + g * 0.4)} {n(-h * 0.96)} {n(x + g / 2)} {n(-h * 0.6)}L{n(x + g / 2)} 1Z'
    o = stueck(r, BRUCH, BRUCH_L, 0.8, 2) + stueck(d, p['tuer'], None, 0.8, 2.5, 0.6, schn([((x - b * 0.3 + i * b * 0.2, -h * 0.06), (x - b * 0.3 + i * b * 0.2, -h * 0.84), 1.2, 0.01) for i in range(4)], LINIE))
    o += schn([((x - b * 0.42, -h * 0.24), (x + b * 0.2, -h * 0.26), 1.8), ((x - b * 0.42, -h * 0.6), (x + b * 0.2, -h * 0.58), 1.8)], STAHL)
    return o + niete(x + b * 0.28, -h * 0.4, 1.4, MESSING) + stueck(viereck(x - g / 2 - 3, -2.5, g + 6, 5.5, 0.5), BRUCH, BRUCH_L, 0.6, 1.5)


def haus(p, b=120, tuer=True, rauch=False):
    """Eifeler Fachwerkhaus: windschiefer Giebel, durchhängendes Schieferdach, Bruchsteinsockel."""
    s = b / 120
    o = ''
    if rauch:
        for i, (x, y, r) in enumerate(((36, -146, 6), (42, -158, 9), (53, -170, 12), (69, -178, 9))):
            o += rege('rauch', stueck(rad_d(x, y, r, a=0.07, m=11), p['dampf'], None, 0.7, 2.5, 0.8), i * 1.3, name='rauch')
    # Schornstein
    o += stueck(rau([(26, -96), (25, -138), (40, -139), (41, -90)]), BRUCH, BRUCH_L, 0.9, 3) + kratzer((27, -132, 11, 34), 6, LINIE, 2, (5, 10), (1, 1.5), 3) + stueck(viereck(22, -143, 22, 6), BRUCH, BRUCH_L, 0.8, 1.5)
    # Längswand im Schatten
    o += stueck(rau([(-2, 0), (-2, -66), (75, -63), (74, 0)], 0.9), p['putz2'], None, 1, 2, 0.8, kratzer((4, -52, 66, 40), 16, LINIE, 84, (4, 10), (0.6, 1.2), 5) + kratzer((4, -52, 66, 40), 10, p['putz'], 84, (4, 9), (0.6, 1.2), 6))
    for x1, y1, x2, y2, w in ((2, -36, 74, -35, 3.6), (18, -62, 17, -6, 3.6), (45, -60, 45, -6, 3.6), (71, -60, 71, -4, 4.4), (46, -36, 70, -8, 3.2)):
        o += fl(rau([(x1 - w / 2, y1 - w / 2), (x2 + w / 2 - (w if x1 == x2 else 0), y2 - w / 2), (x2 + w / 2, y2 + w / 2), (x1 + w / 2 - (0 if x1 == x2 else w), y1 + w / 2)], 0.5), LINIE)
    # Giebel im Licht
    o += stueck(rau([(-62, 0), (-61, -62), (-31, -122), (2, -64), (1, 0)], 0.9), p['putz'], None, 1.1, 3, 0.8, kratzer((-58, -100, 56, 92), 18, p['putz2'], 80, (5, 14), (0.7, 1.5), 7) + kratzer((-58, -100, 56, 92), 9, LINIE, 80, (3, 8), (0.5, 1), 8))
    stroeme = [((-59, -61), (0, -63), 5), ((-59, -31), (0, -32), 4), ((-59, -60), (-58, -6), 4.6), ((-1, -60), (-1, -6), 4.6), ((-31, -118), (-31, -62), 4), ((-55, -36), (-46, -58), 3.4), ((-6, -36), (-15, -58), 3.4), ((-49, -78), (-33, -64), 3), ((-13, -80), (-29, -64), 3)]
    for a, c, w in stroeme:
        o += balken(a, c, w, w * 0.9, BOHLE, BOHLE_L, 0.35, 1, 2)
    o += bruchstein(-63, 76, 11, 2)
    o += schieferdach([(-32, -127), (54, -123), (86, -55), (2, -57)], 5, 3)
    o += fl(rau([(-33, -134), (-73, -57), (-61, -52), (-31, -112), (-1, -54), (10, -58)], 1.2, 14), LINIE) + schn([((-34, -129), (-69, -60), 1.9), ((-29, -126), (3, -62), 1)], SCHIEFER_L)
    o += fensterlicht(-39, -91, 16, 18, p['fenster']) + fensterlicht(23, -32 - 22, 16, 17, p['fenster']) + fensterlicht(51, -32 - 21, 15, 16, p['fenster'])
    if tuer:
        o += _tuer(-30, 19, 38, p)
    else:
        o += fensterlicht(-52, -28, 14, 16, p['fenster']) + fensterlicht(-24, -28, 14, 16, p['fenster'])
    # Efeu frisst sich die Hausecke hoch
    z = wuerfel(3)
    efeu = [((78 + z.uniform(-10, 4), -i * 3.1), (78 + z.uniform(-12, 6), -i * 3.1 - z.uniform(5, 9)), z.uniform(2.4, 4), 0.2) for i in range(18)]
    o += schn([(a, c, w + 1.8, q) for a, c, w, q in efeu], LINIE) + schn(efeu, p['laub'])
    o += grasbueschel((-60, 14, 60), 13)
    return o if s == 1 else f'<g transform="scale({s:g})">{o}</g>'


def _wetterhahn(x, y):
    o = schn([((x, y + 34), (x, y - 2), 2.2, 0)], LINIE) + fl(viereck(x - 9, y + 11, 18, 2.6, 0.4), LINIE)
    return o + platt(f'M{x - 11} {y - 2}L{x - 15} {y - 15}L{x - 6} {y - 8}Q{x} {y - 6} {x + 3} {y - 14}L{x + 4} {y - 19}L{x + 8} {y - 15}L{x + 13} {y - 13}L{x + 8} {y - 11}Q{x + 8} {y - 1} {x} {y + 1}Z', MESSING, 0.7)


def kirche(p):
    """Dorfkirche: gedrehter Schieferhelm, Bruchsteinkanten, schmale Spitzbogenfenster."""
    o = stueck(rau([(22, 0), (22, -72), (154, -70), (153, 0)]), p['putz2'], None, 1, 2, 0.8, kratzer((34, -62, 114, 50), 26, LINIE, 86, (4, 12), (0.6, 1.2), 3) + kratzer((34, -62, 114, 50), 22, p['putz'], 86, (4, 14), (0.6, 1.4), 4)) + bruchstein(28, 155, 13, 4)
    for x in (64, 97, 130):
        o += stueck(rau([(x - 4, 0), (x - 3, -50), (x + 4, -54), (x + 5, 0)], 0.7), BRUCH, BRUCH_L, 0.8, 2)
    o += schieferdach([(36, -128), (146, -124), (167, -64), (18, -66)], 6, 5)
    for x in (43, 74, 107, 137):
        o += fensterlicht(x, -56, 12, 38, p['fenster'], True)
    turm = rau([(-32, 0), (-30, -148), (30, -149), (32, 0)], 0.9)
    o += stueck(turm, p['putz'], None, 1.1, 0, 1.2, fl(rau([(10, 4), (14, -40), (8, -80), (13, -120), (10, -152), (40, -152), (40, 4)], 2, 14), p['putz2']) + kratzer((-26, -142, 34, 130), 24, p['putz2'], 86, (6, 18), (0.7, 1.6), 5) + kratzer((8, -142, 20, 130), 24, LINIE, 86, (5, 14), (0.7, 1.4), 6))
    z = wuerfel(4)
    y = -13
    while y > -140:
        for s in (-1, 1):
            q = z.uniform(9, 15)
            o += stueck(rau([(s * 32, y), (s * 32, y - 10), (s * (32 - q), y - 10.5), (s * (32 - q + 1), y - 0.5)], 0.6), BRUCH, None, 0.7, 1.4, 0.4)
        y -= z.uniform(15, 20)
    o += bruchstein(-33, 33, 13, 6)
    helm = 'M-41 -144L-28 -158L-18 -184L-9 -226L2 -274L11 -226L20 -184L29 -158L41 -145L26 -140L12 -144L0 -139L-14 -144L-27 -140Z'
    z = wuerfel(9)
    reihen = []
    for i in range(11):
        yy = -154 - i * 9.5
        w = 27 * (1 - i / 12.5)
        reihen += [((-w + j * w * 0.5, yy + z.uniform(-1, 1)), (-w + (j + 0.8) * w * 0.5, yy + z.uniform(-1, 2)), 2, 0.12) for j in range(4)]
    o += stueck(helm, SCHIEFER, None, 1.1, 0, 1, fl(rau([(2, -280), (5, -226), (8, -184), (12, -138), (60, -138), (60, -280)], 1.4, 14), SCHWARZ) + schn(reihen, LINIE) + schn([((0, -262), (-14, -186), 2.2), ((-13, -192), (-35, -148), 2.4), ((2, -240), (-2, -160), 1.2)] + [((a[0] + 1, a[1] - 3), (c[0], c[1] - 3), 1) for a, c, _, _ in reihen[::3]], SCHIEFER_L))
    o += _wetterhahn(2, -300)
    # Turmuhr, Schallfenster, Portal
    o += platt(rad_d(0, -122, 15), BOHLE, 1) + fl(rad_d(0, -122, 12), LEINEN) + schn([((math.cos(a) * 11.5, -122 + math.sin(a) * 11.5), (math.cos(a) * 8, -122 + math.sin(a) * 8), 1.6, 0) for a in (i * math.pi / 6 for i in range(12))], LINIE) + schn([((0, -121), (-2, -132), 2.2, 0), ((-1, -122), (7, -117), 2.4, 0)], LINIE)
    o += fensterlicht(-7, -96, 14, 32, p['fenster'], True) + _tuer(0, 24, 45, p)
    return o + grasbueschel((-34, 50, 88, 150), 14)


def kapelle(p):
    """Wegkapelle am Maar: geduckt, vom Wetter schief gedrückt, mit Dachreiter und Glocke."""
    o = stueck(rau([(-20, 0), (-20, -60), (112, -57), (110, 0)]), p['putz2'], None, 1, 2, 0.8, kratzer((-8, -50, 112, 40), 24, LINIE, 86, (4, 12), (0.6, 1.2), 3) + kratzer((-8, -50, 112, 40), 20, p['putz'], 86, (4, 13), (0.6, 1.4), 4)) + bruchstein(-14, 112, 12, 9)
    for x in (-1, 33, 66, 100):
        o += stueck(rau([(x - 4, 0), (x - 3, -38), (x + 4, -42), (x + 6, 0)], 0.7), BRUCH, BRUCH_L, 0.8, 2)
    o += schieferdach([(-28, -122), (90, -118), (122, -50), (-46, -54)], 6, 8)
    # Dachreiter mit Glocke
    o += stueck(rau([(-60, -120), (-59, -152), (-34, -153), (-33, -118)]), p['putz'], None, 1, 3, 0.8) + platt('M-53 -126L-53 -141L-46 -149L-39 -141L-39 -126Z', LINIE, 0.5)
    o += platt('M-51 -130Q-50 -141 -46 -141Q-42 -141 -41 -130L-39 -128H-53Z', MESSING, 0.7) + schn([((-49, -131), (-47, -140), 1.6)], MESSING_L)
    haube = 'M-68 -150L-58 -158L-51 -178L-46 -210L-40 -178L-33 -158L-24 -149L-36 -146L-46 -149L-57 -146Z'
    o += stueck(haube, SCHIEFER, None, 1, 0, 0.9, fl(rau([(-46, -214), (-43, -178), (-40, -146), (-10, -146), (-10, -214)], 1, 12), SCHWARZ) + schn([((-47, -204), (-54, -172), 1.8), ((-54, -172), (-63, -152), 1.8)] + [((-56 + i, -158 - i * 7), (-45, -157 - i * 7), 1.7, 0.1) for i in range(5)], SCHIEFER_L))
    o += schn([((-46, -207), (-46, -230), 2.4, 0), ((-53, -221), (-39, -221), 2.4, 0)], LINIE)
    # Giebel
    o += stueck(rau([(-80, 0), (-78, -58), (-46, -118), (-13, -58), (-12, 0)], 0.9), p['putz'], None, 1.1, 0, 1.1, fl(rau([(-30, 4), (-26, -30), (-32, -60), (-28, -100), (0, -100), (0, 4)], 2, 12), p['putz2']) + kratzer((-74, -80, 44, 70), 16, p['putz2'], 84, (6, 16), (0.7, 1.6), 5) + kratzer((-32, -84, 18, 74), 18, LINIE, 84, (5, 14), (0.7, 1.4), 6))
    o += bruchstein(-81, -11, 12, 3)
    o += fl(rau([(-46, -133), (-92, -54), (-79, -49), (-46, -108), (-13, -49), (0, -54)], 1.2, 14), LINIE) + schn([((-47, -128), (-87, -57), 2), ((-42, -124), (-7, -60), 1)], SCHIEFER_L)
    o += platt(rad_d(-46, -72, 11), BRUCH, 1) + gluehen(-46, -72, 18, p['fenster'], 0.14) + fl(rad_d(-46, -72, 7.5), p['fenster']) + schn([((-46 + math.cos(a) * 2, -72 + math.sin(a) * 2), (-46 + math.cos(a) * 9, -72 + math.sin(a) * 9), 1.7, 0) for a in (math.pi / 2 + i * math.tau / 5 for i in range(5))], LINIE) + fl(rad_d(-46, -72, 2.6), LINIE)
    o += _tuer(-46, 25, 44, p)
    for x in (10, 43, 77):
        o += fensterlicht(x, -48, 13, 32, p['fenster'], True)
    return o + grasbueschel((-80, 18, 54, 108), 14)


def aussichtsturm(p):
    """Aussichtsturm auf der Steineberger Ley: verwitterte Stämme, Stahltreppe, Regenbogenflagge (freie Darstellung)."""
    o = balken((2, 2), (-1, -240), 14, 10, BOHLE, BOHLE_L, 1, 3, 5)
    for i in range(9):
        y = -8 - i * 25
        a, b = (-18, 18) if i % 2 == 0 else (18, -18)
        o += stange([(a, y), (b, y - 21)], 4.4, GUSS, GUSS_L) + schn([((a, y - 12), (b, y - 33), 1.6, 0)], LINIE)
        o += schn([((a + (b - a) * t, y - 21 * t), (a + (b - a) * t, y - 21 * t - 12), 1.2, 0) for t in (0.2, 0.5, 0.8)], LINIE) + platt(viereck(b - 7, y - 25, 14, 4, 0.4), STAHL, 0.6)
    for y, w in ((-66, 46), (-146, 41)):
        o += balken((-w, y), (w * 0.94, y + 62), 4.6, 4, BOHLE, BOHLE_L, 0.7, 2, 2) + balken((w, y), (-w * 0.94, y + 62), 4.6, 4, BOHLE, BOHLE_L, 0.7, 4, 2)
    o += balken((-52, 2), (-35, -240), 14, 10, seed=5, maser=8) + balken((52, 2), (35, -240), 14, 10, BOHLE, BRETT_L, seed=6, maser=8)
    for y, w in ((-70, 47), (-150, 42)):
        o += balken((-w - 9, y + 3), (w + 9, y + 2), 8, 7, seed=y, maser=5) + niete(-w, y + 3, 1.8) + niete(w, y + 3, 1.8)
    # Plattform, Geländer, Dach
    o += stueck(rau([(-67, -242), (67, -243), (57, -226), (-56, -227)], 1.2, 12), BRETT, None, 1.1, 3, 1, schn([((-56 + i * 13, -240), (-52 + i * 12, -229), 1.6, 0) for i in range(10)], LINIE))
    o += schn([((x, -241), (x + (x % 5 - 2) * 0.5, -266), 2.6, 0.02) for x in range(-60, 62, 11)], LINIE) + balken((-68, -268), (67, -267), 6.4, 6, seed=9, maser=5)
    for x in (-46, 46):
        o += balken((x, -240), (x * 0.98, -302), 6.4, 6, seed=x, maser=2)
    o += fl(rau([(-44, -298), (46, -298), (40, -286), (-38, -287)], 1, 10), LINIE)
    o += stueck(rau([(-68, -293), (-32, -309), (0, -334), (34, -308), (69, -294), (50, -291), (34, -295), (12, -290), (-8, -295), (-30, -290), (-48, -294)], 1, 14), SCHIEFER, None, 1.1, 0, 1,
                fl(rau([(0, -340), (8, -310), (4, -286), (80, -286), (80, -340)], 1.4, 9), SCHWARZ) + schn([((-4, -329), (-56, -296), 2.4, 0.08), ((-2, -322), (-26, -298), 1.6), ((0, -318), (-6, -298), 1.4), ((6, -326), (52, -297), 1.2)], SCHIEFER_L))
    # Fahnenmast mit Regenbogenflagge
    o += schn([((0, -330), (0, -384), 3, 0)], LINIE)
    return o + gesetzt(33, -366, regenbogenflagge(64, 34, 3)) + grasbueschel((-60, -44, 6, 46, 60), 18)


# --- Bühne ----------------------------------------------------------------

@technik
def scheinwerfer(farbe=GOLD, w=0):
    """PAR-Scheinwerfer: verbeulter Topf, Bügel mit Schelle, Torblenden."""
    klemme = platt(viereck(-8, -18, 16, 12, 0.6), STAHL, 0.8) + niete(0, -12, 2)
    o = nur_bewegt(rege('glimmen', gluehen(0, 48, 24, farbe, 0.2), name='lichthof'), 'lichthof')
    o += stange([(-19, 14), (-20, -4), (-10, -9), (10, -9), (20, -4), (19, 14)], 3.4)
    for s in (-1, 1):
        o += stueck(rau([(s * 18, 40), (s * 34, 52), (s * 31, 63), (s * 14, 47)], 0.6), PECH, PECH_L, 1, 2.5)
    topf = rau([(-12, 0), (-16, 5), (-15, 16), (-18, 24), (-21, 43), (-10, 47), (10, 47), (21, 43), (18, 24), (15, 16), (16, 5), (12, 0)], 0.5, 14)
    o += stueck(topf, GUSS, None, 1.1, 0, 1, fl(rau([(5, -4), (4, 14), (8, 30), (7, 50), (30, 50), (30, -4)], 1, 8), PECH) + schn([((-11, 4), (-10, 14), 2), ((-12, 22), (-16, 41), 3), ((-7, 24), (-8, 42), 1.6), ((-1, 26), (0, 40), 1)], GUSS_L) + schn([((-17, 15), (17, 16), 2.4, 0.02), ((-18, 22), (18, 23), 2.4, 0.02)] + [((x, 3), (x, 13), 1.8, 0) for x in (-6, 0, 6, 11)], LINIE))
    o += platt(rad_d(0, 44, 20, 6.4), farbe, 1.1) + schn([((-15, 44), (-2, 40.5), 2.4, -0.1), ((-10, 47), (2, 47), 1.2, 0.05)], '#FBF6E9')
    o += niete(-18.5, 13, 3) + niete(18.5, 13, 3)
    return f'<g transform="rotate({w})">{klemme}{rege("schaukeln", o, um=(0, -8), d=6, grad=9, name="lampe")}</g>'


@technik
def traverse(x1, x2, y, h=30, feld=32):
    m = round((x2 - x1) / feld)
    f = (x2 - x1) / m
    zz = [(x1 + i * f, y + (h - 4 if i % 2 else 4)) for i in range(m + 1)]
    o = stange(zz, 3.6, GUSS, GUSS_L)
    return o + stange([(x1, y + 1), (x2, y + 1)], 6, GUSS, STAHL_L) + stange([(x1, y + h - 1), (x2, y + h - 1)], 6, GUSS, GUSS_L) + ''.join(niete(a, b, 2) for a, b in zz[::2])


def _membran(x, y, r, staub=None):
    """Lautsprecher: Sicke, Trichter, Staubkappe."""
    korb = platt(rad_d(x, y, r), PECH, 1.0) + fl(rad_d(x, y, r * 0.82), LINIE)
    o = fl(rad_d(x - r * 0.04, y - r * 0.05, r * 0.74), GUSS)
    m = int(max(10, r * 0.9))
    if r > 9:
        o += schn([((x + math.cos(a) * r * 0.36, y + math.sin(a) * r * 0.36), (x + math.cos(a) * r * 0.72, y + math.sin(a) * r * 0.72), r * 0.05, 0) for a in (i * 2 * math.pi / m for i in range(m))], LINIE)
    o += fl(bogen(x, y, r * 0.62, 190, 285, r * 0.09) + bogen(x, y, r * 0.93, 185, 300, r * 0.06) + bogen(x, y, r * 0.48, 200, 270, r * 0.06), GUSS_L) + fl(bogen(x, y, r * 0.66, -10, 95, r * 0.22), LINIE)
    o += platt(rad_d(x, y, r * 0.3), staub or STAHL, 0.7) + fl(bogen(x, y, r * 0.17, 185, 290, r * 0.1), LEINEN)
    return korb + rege('puls', o, um=(x, y), s=1.07, name='membran')


@technik
def linearray(anz=7):
    """Geflogene Lautsprecherzeile an Ketten; Nullpunkt = Aufhängung oben."""
    o = ''
    for x in (-15, 15):
        o += ''.join(f'<ellipse cx="{x}" cy="{n(-36 + i * 7.2)}" rx="{2.6 if i % 2 else 1}" ry="4.4" fill="none" stroke="{LINIE}" stroke-width="4.2"/><ellipse cx="{x}" cy="{n(-36 + i * 7.2)}" rx="{2.6 if i % 2 else 1}" ry="4.4" fill="none" stroke="{STAHL}" stroke-width="1.7"/>' for i in range(5))
    o += stueck(viereck(-42, -5, 84, 11, 0.6), GUSS, GUSS_L, 1, 2.5) + niete(-34, 0) + niete(34, 0)
    y = 6
    for i in range(anz):
        s = 0.075 * i * i
        o += stueck(rau([(-47 + s, y), (47 - s, y), (43 - s, y + 28), (-43 + s, y + 28)], 0.6, 20), PECH, None, 1.1, 2.5, 0.7)
        o += fl(viereck(-37 + s, y + 5, 74 - 2 * s, 19, 0.6), LINIE) + _membran(-22, y + 14, 8) + _membran(22, y + 14, 8)
        o += schn([((-9, y + 7 + j * 4), (9, y + 7 + j * 4), 2, 0) for j in range(4)], GUSS) + schn([((-44 + s, y + 2.5), (18, y + 2.5), 1.6, 0), ((-43 + s, y + 4), (-41 + s, y + 25), 1.6, 0)], PECH_L)
        o += niete(-41 + s, y + 14, 1.6) + niete(41 - s, y + 14, 1.6)
        y += 29.5
    return o


@technik
def bassbox():
    """Bassbox mit Tourschäden: Stahlecken, gerissene Bespannung, Klebeband, Aufkleber."""
    o = stueck(viereck(-53, -85, 106, 85, 0.9, 18), PECH, None, 1.2, 4, 0.9, kratzer((-50, -84, 100, 6), 14, PECH_L, 4, (6, 18), (0.7, 1.5), 3))
    o += fl(rau([(-45, -77), (45, -77), (45, -8), (-45, -8)], 1.2, 12), LINIE)
    o += _membran(-1, -42, 32)
    # Bespannung hängt in Fetzen an den Rändern
    netz = rau([(-46, -78), (46, -78), (46, -62), (34, -58), (37, -70), (22, -66), (8, -74), (-10, -72), (-22, -66), (-33, -56), (-31, -40), (-38, -30), (-32, -18), (-22, -14), (-26, -7), (-46, -7)], 0.9, 9)
    o += maske(netz, fl(netz, '#24292A') + fl(''.join(f'M{x} {y}h1.7v1.7h-1.7Z' for y in range(-77, -6, 4) for x in range(-45 + y % 8 // 4 * 2, 46, 4)), PECH_L)) + zug(netz, 0.6)
    for a, b in ((-1, -1), (1, -1), (-1, 1), (1, 1)):
        x, y = a * 53, -42.5 + b * 42.5
        o += platt(rau([(x + a, y + b), (x - a * 17, y + b), (x - a * 12, y - b * 5), (x - a * 5, y - b * 12), (x + a, y - b * 17)], 0.5), STAHL, 0.9) + niete(x - a * 5, y - b * 5, 1.5, LEINEN)
    o += platt(rau([(17, -33), (47, -37), (48, -11), (19, -8)], 0.6), CI_GRUEN, 0.8) + gesetzt(33, -22, logo(23, CI_GOLD), -6)
    o += platt(rau([(-46, -20), (-16, -9), (-18, -3), (-48, -13)], 0.7, 8), STAHL_L, 0.6) + kratzer((-42, -16, 22, 8), 5, LINIE, 20, (5, 10), (0.5, 0.9), 2)
    for x in (-42, 28):
        o += fl(viereck(x, -1.5, 15, 5, 0.4), LINIE)
    return o


@technik
def monitorbox():
    """Bühnenmonitor: Keil mit Stahlgitter, Klebeband und Kabel."""
    o = stange([(42, -5), (58, -9), (58, 3), (72, 1), (84, -4), (92, 0)], 2.4, PECH, PECH_L, 1, True)
    o += stueck(rau([(-48, 1), (-40, -31), (37, -32), (48, 1)], 0.7, 16), PECH, None, 1.1, 2, 0.8, schn([((-39, -29), (34, -30), 2.2, 0), ((-40, -28), (-46, -3), 2, 0)], PECH_L))
    gitter_ = rau([(-39, -5), (-33, -26), (30, -27), (38, -5)], 0.5, 14)
    o += maske(gitter_, fl(gitter_, LINIE) + _membran(-13, -15, 12) + _membran(18, -15, 7) + fl(''.join(f'M{x} -30L{x + 1.2} -30L{x + 7} 0L{x + 5.8} 0Z' for x in range(-44, 44, 5)), LINIE)) + zug(gitter_, 0.8)
    o += platt(rau([(28, -34), (41, -31), (45, -14), (37, -13), (33, -25), (27, -27)], 0.5), STAHL_L, 0.6)
    return o + platt(viereck(-9, -36, 18, 6, 0.5), STAHL, 0.8) + niete(-42, -5, 1.4) + niete(42, -5, 1.4)


@technik
def hublift():
    """Hublift neben der Bühne: barrierefreier Zugang ohne steile Rampe. 120 breit."""
    o = stueck(viereck(-61, -11, 122, 12, 0.7), PECH, PECH_L, 1.1, 2.5) + kratzer((-54, -8, 108, 6), 12, PECH_L, 3, (8, 20), (0.7, 1.3), 2)
    schere = stange([(-46, -12), (46, -44)], 6.4) + stange([(46, -12), (-46, -44)], 6.4) + niete(0, -28, 4.4, MESSING) + ''.join(niete(x, y, 2.6) for x in (-46, 46) for y in (-12, -44))
    boden, o = o + rege('schere', schere, um=(0, -12), s=0.5, name='schere'), ''
    platte = viereck(-62, -58, 124, 14, 0.8, 16)
    o += stueck(platte, PECH, None, 1.2, 2, 0.6, fl(''.join(f'M{x} -60L{x + 11} -60L{x + 1} -42L{x - 10} -42Z' for x in range(-60, 70, 22)), MESSING) + kratzer((-58, -56, 116, 9), 12, LINIE, 8, (4, 10), (0.8, 1.6), 5))
    for x in (-55, 55):
        o += stange([(x, -58), (x, -128)], 5)
    o += stange([(-55, -94), (55, -94)], 4.2) + stange([(-56, -128), (56, -128)], 6) + niete(-55, -128, 2.4) + niete(55, -128, 2.4)
    return boden + rege('hub', o + rollizeichen(0, -97, 50), h=16, name='plattform')


@technik
def absperrung(b=150, tuch=True):
    """Absperrgitter nach drei Tagen Festival: Stäbe verbogen, Rost, ein Bandana."""
    o = ''
    for i in range(1, 10):
        x, v = -b / 2 + i * b / 10, (0, 1, -1.5, 6, -4, 0, -1, 1.5, 0)[i - 1]
        o += stange([(x, -72), (x + v * 0.6, -54), (x + v, -38), (x + v * 0.4, -20), (x, -8)], 2.2, GUSS, STAHL_L, 0.8, True)
    r = [(-b / 2 + 2, -7), (-b / 2, -68), (-b / 2 + 6, -75), (b / 2 - 6, -74), (b / 2, -68), (b / 2 - 1, -7)]
    o += stange(r, 4.6, GUSS, STAHL_L) + stange([(-b / 2, -8), (b / 2, -8)], 4.4, GUSS, GUSS_L)
    for x in (-b / 2 + 27, b / 2 - 27):
        o += stueck(rau([(x - 19, 3), (x - 15, -5), (x + 16, -5), (x + 20, 3)], 0.5), PECH, PECH_L, 1, 1.6)
    if tuch:
        q = b * 0.31
        t = stueck(rau([(q - 7, -78), (q + 7, -78), (q + 6, -68), (q + 16, -50), (q + 7, -53), (q + 4, -42), (q - 1, -56), (q - 9, -46), (q - 7, -62), (q - 5, -68)], 0.5, 12), CI_LILA, CI_LILA_L, 0.9, 2)
        o += rege('wiegen', t + ''.join(niete(q + a, c, 0.6, LEINEN) for a, c in ((1, -62), (6, -56), (-3, -56))), um=(q, -74), d=3, grad=14, name='tuch')
    return o + grasbueschel((-b * 0.12, b * 0.14), 17)


def _plane(d, f, hell, innen='', s=4):
    return stueck(d, f, hell, 1.1, s, 1.1, innen)


def _flicken(x, y, g, f, w=0):
    """Aufgenähter Flicken mit groben Stichen."""
    q = g / 2
    o = platt(viereck(-q, -q, g, g, 0.8, 9), f, 0.7)
    st = [((-q + g * t, s * (q - 2.4)), (-q + g * t, s * (q + 2.6)), 1.3, 0) for t in (0.15, 0.5, 0.85) for s in (-1, 1)] + [((s * (q - 2.4), -q + g * t), (s * (q + 2.6), -q + g * t), 1.3, 0) for t in (0.3, 0.7) for s in (-1, 1)]
    return f'<g transform="translate({n(x)} {n(y)}) rotate({w})">{o}{schn(st, LEINEN)}</g>'


def zelt(p, farbe='#A39A58', dunkel='#5F5A36', zeichen=False):
    """Altes Baumwollzelt: durchhängende Plane, Flicken, Abspannleinen mit Heringen, Stiefel davor."""
    hell = mische(farbe, LEINEN_L, 0.45)
    o = schn([((-14, -68), (-92, 1), 2.2, 0.01), ((57, -51), (106, 1), 2.2, 0.01), ((-14, -64), (-15, -80), 3.4, 0), ((57, -48), (57, -58), 3, 0)], LINIE) + schn([((-96, 5), (-88, -8), 3.4, 0), ((111, 5), (102, -8), 3.4, 0)], LINIE)
    o += _plane(rau([(33, 2), (16, -30), (-15, -68), (6, -58), (30, -55), (58, -52), (64, -34), (74, -18), (90, 1)], 1, 14), dunkel, None, kratzer((14, -46, 60, 40), 12, farbe, 66, (12, 30), (0.8, 2), 4) + schn([((57, -51), (62, 0), 2, 0.06), ((26, -54), (50, 0), 1.6, 0.05)], LINIE))
    o += _plane(rau([(-70, 2), (-44, -24), (-15, -69), (8, -34), (36, 2)], 1, 14), farbe, hell, kratzer((-54, -26, 34, 24), 8, hell, 128, (10, 24), (0.8, 1.8), 5) + kratzer((-8, -30, 30, 26), 8, LINIE, 58, (8, 22), (0.8, 1.6), 6))
    o += fl(rau([(-30, 3), (-22, -20), (-15, -52), (-6, -22), (8, 3)], 0.8, 10), LINIE)
    if p['stern']:
        o += rege('glimmen', fl(rau([(-24, 3), (-18, -14), (-15, -40), (-9, -14), (3, 3)], 0.6, 10), GLUT, 0.85), name='licht')
    o += rege('wiegen', _plane(rau([(8, 3), (-6, -22), (-15, -54), (2, -34), (20, -6), (14, -2)], 0.7, 9), farbe, hell, s=2), um=(-15, -54), grad=5, name='eingang')
    o += (_flicken(52, -24, 21, PECH, 8) + gesetzt(52, -24, anarchie(14, LEINEN_L), 8) if zeichen else _flicken(54, -23, 13, CI_GOLD, 8))
    return o + grasbueschel((-66, 32, 84), 13)


OBJEKTE = dict(
    vulkan=(vulkan, (-470, -450, 940, 470)), vulkan_mittel=(vulkan_mittel, (-295, -285, 590, 300)), vulkan_klein=(vulkan_klein, (-175, -170, 350, 180)), schlackenkegel=(schlackenkegel, (-330, -300, 690, 315)),
    zwillingsvulkan=(zwillingsvulkan, (-490, -450, 980, 465)), caldera=(caldera, (-490, -300, 1010, 315)),
    basaltkuppe=(basaltkuppe, (-350, -255, 730, 275)), ausbruch=(ausbruch, (-310, -320, 620, 360)), vulkan_ausbruch=(vulkan_ausbruch, (-470, -720, 940, 740)),
    fichte=(lambda p: rege('wiegen', fichte(p), grad=1.6, name='baum'), (-50, -130, 100, 140)), laubbaum=(laubbaum, (-70, -150, 140, 160)), ginster=(lambda p: rege('wiegen', ginster(p), grad=2.5, name='busch'), (-150, -145, 300, 160)),
    basaltsaeulen=(basaltsaeulen, (-225, -355, 450, 370)), felsbrocken=(felsbrocken, (-80, -80, 160, 90)),
    haus=(lambda p: haus(p, rauch=lebt()), (-80, -150, 180, 160), (-80, -198, 180, 208)), kirche=(kirche, (-60, -325, 240, 335)), kapelle=(kapelle, (-105, -240, 240, 250)),
    aussichtsturm=(aussichtsturm, (-85, -390, 170, 400)), zelt=(zelt, (-100, -85, 215, 100)),
    scheinwerfer=(lambda p: scheinwerfer(), (-42, -25, 84, 95), (-48, -25, 96, 104)), linearray=(lambda p: rege('pendeln', linearray(), um=(0, -40), d=6, grad=0.7, name='kette'), (-60, -45, 120, 270)),
    bassbox=(lambda p: bassbox(), (-65, -95, 130, 108)), monitorbox=(lambda p: monitorbox(), (-60, -45, 160, 58)),
    hublift=(lambda p: hublift(), (-75, -140, 150, 150)),
    absperrung=(lambda p: absperrung(), (-90, -90, 180, 105)),
)
