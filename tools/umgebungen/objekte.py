"""Einzelobjekte. Nullpunkt ist jeweils der Standpunkt (unten Mitte), y zeigt nach unten."""

import math

from zeichnen import (
    ballung, hand, herz_d, kreis, maske, n, pfad, poly, rechteck, rund, strom, technik, wuerfel,
)
from vulkane import (  # noqa: F401
    GLUT, GOLD, HERZEN, LAVA, ROSA, ROT, ausbruch, basaltkuppe, caldera, herzen, schlackenkegel, vulkan, vulkan_ausbruch, vulkan_klein, vulkan_mittel, zwillingsvulkan,
)

# Metal-Plattencover: dunkle Grün- und Petroltöne, Knochengelb als Licht, nur Glut leuchtet.
# TAG ist ein glühender Abend, NACHT eine Mondnacht.
TAG = dict(
    himmel=['#241A20', '#4A2C2A', '#7D4630', '#B4713C'], wolke='#3A2828', wolke2='#2A1D20', fern='#3B2C2E', fern2='#33302A',
    wald='#2C3A2E', wald2='#1A211D', laub='#44492A', laub2='#2A301E', wiese='#4A4E2A', wiese2='#363D22',
    acker='#6B5230', acker2='#8A6A3C', raps='#94702A', stamm='#3A271B', fels='#40364E', fels2='#272033',
    basalt='#43444A', basalt2='#2B2B30', basaltkopf='#6A6A68', putz='#C2B594', putz2='#94866A',
    schiefer='#33333A', schiefer2='#232328', fenster='#F28A1D', wasser='#2C3A3D', wasser2='#A58E68',
    weg='#8F7A55', ginster='#C98F2C', tuer='#4C2A1A', fels3='#5C4C62', fels4='#6A4650', kohle='#130F1C',
    schlacke='#5E3230', schlacke2='#3E2022', schlacke3='#7E4A3C', laden='#3E4A38', dampf='#CDB08C', stern=None,
    lampe='#F28A1D', mond='#E9A24A', mond2='#C97B32', strich='#8C5A42', rauch='#2C2224', rauch2='#6E2219',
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


# --- Pflanzen und Gelände -------------------------------------------------

def fichte(p, h=120, seed=1):
    """Fichte mit hängenden, ungleichen Ästen; die Spitze neigt sich leicht."""
    z = wuerfel(seed)
    b, stufen = h * z.uniform(0.25, 0.31), 6
    nx = h * z.uniform(-0.025, 0.025)
    seiten = {-1: [], 1: []}
    for s in seiten:
        for i in range(1, stufen + 1):
            f = i / stufen
            y = -h + h * 0.88 * f ** 0.92 + z.uniform(-0.015, 0.015) * h
            w = b * (0.2 + 0.8 * f) * z.uniform(0.84, 1.1)
            seiten[s].append((s * w + nx * (1 - f), y, s * w * z.uniform(0.42, 0.56) + nx * (1 - f), y - h * 0.045))
    d = f'M{n(nx)} {n(-h)}'
    x0, y0 = nx, -h
    for i, (x, y, xi, yi) in enumerate(seiten[1]):
        d += f'Q{n(x0 + (x - x0) * 0.3)} {n(y - h * 0.045)} {n(x)} {n(y)}'
        if i < stufen - 1:
            d += f'Q{n((x + xi) / 2)} {n(y + h * 0.004)} {n(xi)} {n(yi)}'
            x0, y0 = xi, yi
    lx, ly = seiten[-1][-1][:2]
    rx, ry = seiten[1][-1][:2]
    d += f'Q{n(rx * 0.6)} {n(ry + h * 0.035)} {n(rx * 0.3)} {n(ry - h * 0.004)}Q0 {n(ry + h * 0.045)} {n(lx * 0.35)} {n(ly)}Q{n(lx * 0.7)} {n(ly + h * 0.03)} {n(lx)} {n(ly)}'
    for i in range(stufen - 1, -1, -1):
        x, y = seiten[-1][i][:2]
        xi, yi = seiten[-1][i - 1][2:] if i else (nx, -h)
        d += f'Q{n(xi + (x - xi) * 0.3)} {n(y - h * 0.045)} {n(xi)} {n(yi)}'
        if i:
            xa, ya = seiten[-1][i - 1][:2]
            d += f'Q{n((xa + xi) / 2)} {n(ya + h * 0.004)} {n(xa)} {n(ya)}'
    d += 'Z'
    o = poly([(-h * 0.035, 0), (-h * 0.022, -h * 0.16), (h * 0.022, -h * 0.16), (h * 0.04, 0)], p['stamm'])
    schatten = rund([(nx + h * 0.01, -h * 1.02), (h * 0.05, -h * 0.72), (h * 0.02, -h * 0.55), (h * 0.075, -h * 0.4), (h * 0.04, -h * 0.25), (h * 0.09, 0), (h * 0.5, 0), (h * 0.5, -h)], True)
    zweige = ''.join(pfad(f'M{n(s * h * f * 0.12)} {n(-h + h * f)}q{n(s * h * 0.03)} {n(h * 0.028)} {n(s * h * 0.07)} {n(h * 0.03)}', 'none', 0.55)
                     for s, f in ((-1, 0.36), (1, 0.47), (-1, 0.6), (1, 0.7), (-1, 0.78)))
    return o + pfad(d, p['wald'], 0) + maske(d, pfad(schatten, p['wald2'], 0) + (zweige if h > 80 else '')) + pfad(d)


def laubbaum(p, h=130, seed=1):
    """Laubbaum mit gewachsenem Stamm, Astgabel und lockerer Krone."""
    z = wuerfel(seed)
    q = h * z.uniform(-0.04, 0.04)
    stamm = rund([(-h * 0.085, 2), (-h * 0.045, -h * 0.07), (-h * 0.035 + q * 0.5, -h * 0.24), (-h * 0.13 + q, -h * 0.46)])
    stamm += f'L{n(-h * 0.08 + q)} {n(-h * 0.5)}L{n(q)} {n(-h * 0.34)}L{n(h * 0.1 + q)} {n(-h * 0.5)}L{n(h * 0.14 + q)} {n(-h * 0.45)}'
    stamm += rund([(h * 0.14 + q, -h * 0.45), (h * 0.04 + q * 0.5, -h * 0.25), (h * 0.045, -h * 0.07), (h * 0.09, 2)]).replace('M', 'L', 1) + 'Z'
    b, hh = h * z.uniform(0.25, 0.34), h * z.uniform(0.24, 0.3)
    kr = [(q, -h * 0.66, h * 0.2)]
    m = z.randint(7, 9)
    for i in range(m):
        w = 2 * math.pi * i / m + z.uniform(-0.2, 0.2)
        kr.append((q + math.cos(w) * b * z.uniform(0.6, 0.85), -h * 0.66 + math.sin(w) * hh * z.uniform(0.6, 0.85), h * z.uniform(0.105, 0.15)))
    return pfad(stamm, p['stamm']) + ballung(kr, p['laub'], z, 1, p['laub2'], 0.45 if h > 70 else 0.15)


def ginster(p, seed=3):
    """Eifelgold: blühender Ginsterbusch mit überhängenden Ruten, etwa 220 breit."""
    z = wuerfel(seed)
    o = ballung([(x, y, r) for x, y, r in ((-58, -26, 26), (-28, -44, 32), (8, -50, 34), (42, -40, 30), (66, -22, 22), (0, -22, 26))], p['laub2'], z, 1, None, 0)
    ruten = []
    for i in range(17):
        w = math.radians(-172 + i * 10.3 + z.uniform(-5, 5))
        r = z.uniform(78, 128)
        e = (math.cos(w) * r, math.sin(w) * r + abs(math.cos(w)) * 16)
        ruten.append([(i * 1.6 - 13, 0), (e[0] * 0.34, e[1] * 0.6 - 8), (e[0] * 0.72, e[1] * 0.97 - 6), e])
    z.shuffle(ruten)
    for a in ruten:
        o += pfad(rund(a), 'none', 2.2) + pfad(rund(a), 'none', 1.0, linie=p['laub'])
    for a in ruten:
        for f in (0.38, 0.52, 0.64, 0.76, 0.88, 1.0):
            s = f * 3
            j = min(2, int(s))
            x = a[j][0] + (a[j + 1][0] - a[j][0]) * (s - j) + z.uniform(-6, 6)
            y = a[j][1] + (a[j + 1][1] - a[j][1]) * (s - j) + z.uniform(-5, 5)
            # Schmetterlingsblüte: zwei Blütenblätter und ein Kiel
            g, w = z.uniform(5, 7.6), z.uniform(-40, 40)
            o += f'<g transform="translate({n(x)} {n(y)}) rotate({n(w)})">' + pfad(
                f'M0 {n(g * 0.9)}C{n(-g * 1.5)} {n(g * 0.3)} {n(-g * 1.1)} {n(-g * 1.1)} 0 {n(-g * 0.45)}C{n(g * 1.1)} {n(-g * 1.1)} {n(g * 1.5)} {n(g * 0.3)} 0 {n(g * 0.9)}Z', p['ginster'], 0.55) + '</g>'
    return o


def basaltsaeulen(p, hoehen=(150, 215, 270, 330, 300, 240, 180, 120), glut=True, schutt=True, seed=6):
    """Gewachsene Säulen: ungleich breit, leicht geneigt, mit Bruchkanten; aus den Fugen glüht es."""
    z = wuerfel(seed)
    breiten = [46 * z.uniform(0.82, 1.2) for _ in hoehen]
    x, o = -sum(breiten) / 2, ''
    for i, (h, b) in enumerate(zip(hoehen, breiten)):
        nei, f = z.uniform(-5, 5) if schutt else 0, z.uniform(0.3, 0.48)
        yl, yr, ym = -h + z.uniform(-5, 5), -h + z.uniform(-5, 5), -h + z.uniform(7, 12)
        links = [(x, 0), (x + nei, yl), (x + nei + b * f, ym), (x + b * f, 0)]
        rechts = [(x + b * f, 0), (x + nei + b * f, ym), (x + nei + b, yr), (x + b, 0)]
        o += poly(links, p['basalt'], 0) + poly(rechts, p['basalt2'], 0)
        for j in range(1, int(h // 62) + 1):
            y = -h + j * 62 + z.uniform(-16, 16)
            if y < -16:
                v, s = nei * -y / h, z.uniform(4, 9)
                o += poly([(x + v, y), (x + v + b * f, y + s)], 'none', 0.6, zu=False)
                if z.random() < 0.7:
                    o += poly([(x + v + b * f, y + s), (x + v + b, y + z.uniform(-2, 3))], 'none', 0.6, zu=False)
        for _ in range(int(h // 90)):
            xx, yy = x + b * z.uniform(0.15, 0.8), -z.uniform(20, h - 30)
            o += pfad(f'M{n(xx)} {n(yy)}l{n(z.uniform(-3, 3))} {n(z.uniform(9, 20))}', 'none', 0.5)
        o += poly([(x + nei + b * f, ym), (x + b * f, 0)], 'none', 0.7, zu=False)
        o += poly([(x, 0), (x + nei, yl), (x + nei + b, yr), (x + b, 0)], 'none', 1)
        kopf = [(x + nei, yl), (x + nei + b * 0.26, -h - z.uniform(9, 14)), (x + nei + b * 0.74, -h - z.uniform(8, 13)), (x + nei + b, yr), (x + nei + b * f, ym)]
        o += poly(kopf, GOLD if glut and i % 3 == 0 else (GLUT if glut and i % 3 == 1 else p['basaltkopf']))
        if glut and i in (1, 4, 6):
            o += pfad(strom([(x + b + nei * 0.7, -h * 0.72), (x + b - 4, -h * 0.55), (x + b + 3, -h * 0.36), (x + b - 2, -h * 0.2), (x + b, -h * 0.06)], [2, 8, 6, 9, 2]), GLUT, 0.6)
        x += b
    if schutt:
        w = sum(breiten) / 2
        for xx, g in ((-w + 8, 15), (-w + 40, 11), (-w * 0.35, 13), (w * 0.1, 10), (w * 0.52, 16), (w - 22, 12), (w + 10, 15)):
            o += poly([(xx - g, 3), (xx - g * 1.1, -g * 0.7), (xx - g * 0.3, -g * 1.25), (xx + g * 0.8, -g), (xx + g * 1.15, -g * 0.2), (xx + g * 0.8, 4)], p['basalt'], 0.9)
            o += poly([(xx - g * 0.3, -g * 1.25), (xx, -g * 0.5), (xx + g * 1.15, -g * 0.2)], 'none', 0.55, zu=False)
    return o


def felsbrocken(p):
    """Bemooster Basaltblock."""
    d = hand([(-64, 2), (-73, -16), (-68, -33), (-49, -47), (-40, -61), (-14, -70), (8, -65), (25, -68), (44, -53), (53, -36), (67, -24), (70, -9), (60, 3), (20, 0), (-24, 4)])
    o = pfad(d, p['basalt'], 0)
    innen = poly([(25, -70), (18, -42), (30, -24), (22, 6), (80, 8), (80, -70)], p['basalt2'], 0)
    innen += pfad(rund([(-80, -30), (-58, -34), (-46, -26), (-34, -44), (-16, -48), (-4, -38), (10, -54), (22, -50), (32, -80), (-60, -90)], True), p['laub'], 0.7)
    innen += poly([(18, -42), (30, -24), (22, 6)], 'none', 0.7, zu=False) + poly([(30, -24), (52, -30)], 'none', 0.6, zu=False)
    innen += poly([(-30, -36), (-24, -20), (-34, -6)], 'none', 0.6, zu=False) + poly([(-24, -20), (-8, -14)], 'none', 0.5, zu=False)
    o += maske(d, innen) + pfad(d)
    for x, s in ((-66, -1), (-58, 1), (56, -1), (64, 1)):
        o += pfad(f'M{x} 4q{s * 2} -9 {s * 7} -15M{x} 4q0 -8 {-s * 3} -12', 'none', 0.7)
    return o


# --- Bauten ---------------------------------------------------------------

def fenster(x, y, b, h, p, bogen=False, laden=False):
    if bogen:
        d = f'M{x} {y + h}L{x + 0.6} {y + b * 0.55}Q{x + b * 0.2} {y + b * 0.1} {x + b / 2} {y}Q{x + b * 0.85} {y + b * 0.12} {x + b} {y + b * 0.55}L{x + b} {y + h}Z'
        return pfad(d, p['fenster'], 0.8) + poly([(x + b / 2, y + 1), (x + b / 2, y + h)], 'none', 0.45, zu=False) + poly([(x - 2, y + h), (x + b + 2, y + h)], 'none', 1, zu=False)
    o = ''
    if laden:
        o += rechteck(x - b * 0.42, y, b * 0.36, h, p['laden'], 0.7) + rechteck(x + b * 1.06, y, b * 0.36, h, p['laden'], 0.7)
    o += rechteck(x, y, b, h, p['fenster'], 0.8) + poly([(x + b / 2, y), (x + b / 2, y + h)], 'none', 0.55, zu=False)
    return o + poly([(x, y + h * 0.42), (x + b, y + h * 0.42)], 'none', 0.55, zu=False) + rechteck(x - 2, y + h, b + 4, 3, p['putz2'], 0.6)


def dach(ecken, p, farbe='schiefer', reihen=4, seed=1):
    """Schieferdach: vier Ecken (First links, First rechts, Traufe rechts, Traufe links), leicht durchhängend."""
    z = wuerfel(seed)
    (ax, ay), (bx, by), (cx, cy), (dx, dy) = ecken
    form = f'M{n(ax)} {n(ay)}Q{n((ax + bx) / 2)} {n((ay + by) / 2 + 3.5)} {n(bx)} {n(by)}L{n(cx)} {n(cy)}Q{n((cx + dx) / 2)} {n((cy + dy) / 2 + 3)} {n(dx)} {n(dy)}Z'
    innen = ''
    for i in range(1, reihen):
        f = i / reihen
        x1, y1, x2, y2 = ax + (dx - ax) * f, ay + (dy - ay) * f, bx + (cx - bx) * f, by + (cy - by) * f
        x = x1 + z.uniform(2, 16)
        while x < x2 - 8:
            l = z.uniform(7, 15)
            y = y1 + (y2 - y1) * (x - x1) / (x2 - x1) + 2
            innen += pfad(f'M{n(x)} {n(y)}q{n(l / 2)} 3.4 {n(l)} 0', 'none', 0.45)
            x += l + z.uniform(3, 20)
    return pfad(form, p[farbe], 0) + maske(form, innen) + pfad(form)


def sockel(x1, x2, p, h=8, seed=2):
    """Bruchsteinsockel aus unregelmäßigen Steinen."""
    z, o, x = wuerfel(seed), '', x1
    while x < x2 - 3:
        b = min(z.uniform(9, 18), x2 - x)
        o += poly([(x, 0), (x, -h + z.uniform(-1, 1)), (x + b, -h + z.uniform(-1, 1)), (x + b, 0)], p['basaltkopf'], 0.55)
        x += b
    return o


def haus(p, b=120, tuer=True, rauch=False):
    """Eifelhaus: Putz, Bruchsteinsockel, Schieferdach, Fensterläden, Bank vor der Tür."""
    h, o = 62, ''
    if rauch:
        z = wuerfel(7)
        o += ballung([(b * 0.26, -h - 90, 7), (b * 0.31, -h - 102, 10), (b * 0.42, -h - 114, 13), (b * 0.56, -h - 122, 10)], p['dampf'], z, 0.8, None, 0.2)
    o += poly([(b * 0.2, -h - 40), (b * 0.2, -h - 80), (b * 0.31, -h - 81), (b * 0.31, -h - 40)], p['basalt']) + rechteck(b * 0.185, -h - 85, b * 0.14, 6, p['basaltkopf'], 0.8)
    o += rechteck(0, -h, b * 0.62, h, p['putz']) + poly([(-b / 2, 0), (-b / 2, -h), (-b / 4, -h - 52), (0, -h), (0, 0)], p['putz'])
    o += sockel(-b / 2, b * 0.62, p)
    o += dach([(-b / 4, -h - 60), (b * 0.45, -h - 58), (b * 0.69, -h + 5), (4, -h + 4)], p)
    o += poly([(-b / 4, -h - 61), (-b / 2 - 9, -h + 4), (-b / 2 + 1, -h + 8), (-b / 4, -h - 44), (-5, -h + 8), (5, -h + 4)], p['schiefer2'])
    o += fenster(-b / 4 - 8, -h - 20, 16, 18, p) + fenster(b * 0.1, -46, 17, 23, p, laden=True) + fenster(b * 0.38, -46, 17, 23, p, laden=True)
    if tuer:
        o += poly([(-b / 4 - 12, 0), (-b / 4 - 12, -36), (-b / 4 + 12, -36), (-b / 4 + 12, 0)], p['basaltkopf'], 0.8)
        o += rechteck(-b / 4 - 8, -32, 16, 32, p['tuer'], 0.8) + kreis(-b / 4 + 5, -15, 1.4, GOLD, 0) + rechteck(-b / 4 - 15, -3, 30, 5, p['basalt'], 0.7)
    else:
        o += fenster(-b / 4 - 8, -44, 16, 22, p, laden=True)
    for x in (b * 0.1, b * 0.38):
        o += ''.join(kreis(x + 2 + i * 6.5, -24 + (i % 2), 3, (ROT, ROSA, GOLD)[i % 3], 0.4) for i in range(3))
    # Kletterpflanze an der Hausecke
    return o + ballung([(b * 0.58, -10, 8), (b * 0.6, -22, 7), (b * 0.57, -33, 6), (b * 0.6, -42, 4.5)], p['laub'], wuerfel(3), 0.7, None, 0.3)


def eckquader(x, y1, y2, p, s=1):
    o, y, i = '', y1, 0
    while y > y2 + 6:
        o += rechteck(x if s > 0 else x - (9 if i % 2 else 13), y - 11, 9 if i % 2 else 13, 9, p['basaltkopf'], 0.5)
        y, i = y - 17, i + 1
    return o


def kirche(p):
    """Dorfkirche mit leicht gedrehtem Schieferhelm, Eckquadern und Wetterhahn."""
    o = rechteck(24, -70, 130, 70, p['putz']) + sockel(30, 154, p, 8, 4) + eckquader(154, -8, -70, p, -1)
    o += dach([(38, -124), (145, -121), (164, -68), (22, -70)], p, seed=5)
    for i in range(3):
        o += fenster(46 + i * 33, -56, 15, 38, p, True)
    o += rechteck(-30, -148, 60, 148, p['putz']) + sockel(-30, 30, p, 9, 6) + eckquader(-30, -9, -146, p) + eckquader(30, -18, -146, p, -1)
    helm = rund([(-39, -145), (-27, -158), (-19, -180), (-9, -228), (2, -270)]) + rund([(2, -270), (12, -226), (20, -180), (27, -158), (39, -145)]).replace('M', 'L', 1) + 'Z'
    o += pfad(helm, p['schiefer'], 0) + maske(helm, pfad(rund([(2, -270), (4, -226), (9, -180), (12, -144), (60, -144), (60, -270)]) + 'Z', p['schiefer2'], 0)
         + ''.join(pfad(f'M{x} {y}q5 3 10 0', 'none', 0.45) for x, y in ((-22, -160), (-8, -166), (-14, -182), (-4, -196), (-6, -214), (14, -164), (10, -186), (-2, -152)))
         + pfad(rund([(2, -270), (4, -226), (9, -180), (12, -144)]), 'none', 0.7)) + pfad(helm)
    o += pfad('M2 -270V-300M-7 -289H11', 'none', 1) + pfad('M-6 -305q3 -7 8 -4q3 -6 9 -4q-2 9 -9 10q-5 1 -8 -2Z', GOLD, 0.7)
    o += kreis(0, -120, 14, '#FBF6E9', 0.9) + ''.join(pfad(f'M{n(math.cos(a) * 9.5)} {n(-120 + math.sin(a) * 9.5)}l{n(math.cos(a) * 2)} {n(math.sin(a) * 2)}', 'none', 0.5) for a in (i * math.pi / 4 for i in range(8)))
    o += pfad('M0 -129L0 -120L6 -116', 'none', 0.8) + fenster(-7, -94, 14, 28, p, True)
    o += pfad('M-17 0L-16 -30Q-13 -47 0 -48Q14 -46 16 -30L17 0Z', p['basaltkopf'], 0.8) + pfad('M-12 0L-11.5 -29Q-9 -41 0 -42Q9 -41 11.5 -29L12 0Z', p['tuer'], 0.8)
    return o + pfad('M0 -41V0M-7 -20H-3M3 -20H7', 'none', 0.5) + rechteck(-21, -4, 42, 6, p['basalt'], 0.8)


def kapelle(p):
    """Weiße Kapelle am Maar mit Dachreiter, Bruchsteinmauer und Efeu."""
    o = rechteck(-20, -58, 130, 58, p['putz']) + sockel(-14, 110, p, 7, 9) + eckquader(110, -7, -58, p, -1)
    o += dach([(-24, -120), (90, -117), (119, -55), (-48, -58)], p, seed=8)
    o += poly([(-78, 0), (-78, -58), (-46, -116), (-14, -58), (-14, 0)], p['putz']) + sockel(-78, -14, p, 7, 3)
    o += poly([(-46, -129), (-89, -56), (-79, -51), (-46, -109), (-13, -51), (-3, -56)], p['schiefer2'])
    o += rechteck(-58, -151, 24, 27, p['putz'])
    haube = rund([(-67, -149), (-57, -158), (-51, -176), (-45, -206)]) + rund([(-45, -206), (-40, -176), (-34, -158), (-25, -149)]).replace('M', 'L', 1) + 'Z'
    o += pfad(haube, p['schiefer']) + pfad('M-45 -206V-226M-52 -218H-38', 'none', 1)
    o += pfad('M-52 -128L-51.5 -139Q-46 -147 -40.5 -139L-40 -128Z', p['schiefer2'], 0.6) + pfad('M-49 -130q0 -7 3 -7t3 7Z', GOLD, 0.5)
    o += pfad('M-61 0L-60 -24Q-57 -41 -46 -42Q-35 -41 -32 -24L-31 0Z', p['basaltkopf'], 0.8) + pfad('M-57 0L-56 -24Q-54 -36 -46 -37Q-38 -36 -36 -24L-35 0Z', p['tuer'], 0.8)
    o += pfad(f'{herz_d(-46, -66, 17)}', p['fenster'], 0.8)
    o += ''.join(fenster(8 + i * 33, -48, 14, 31, p, True) for i in range(3))
    return o + ballung([(100, -8, 9), (106, -22, 8), (102, -35, 7), (107, -46, 5)], p['laub'], wuerfel(5), 0.7, None, 0.3)


def aussichtsturm(p):
    """Aussichtsturm auf der Steineberger Ley: drei Baumstämme, Stahltreppe, Plattform (freie Darstellung)."""
    def baum(x1, x2, b1, b2, farbe):
        f = rund([(x1 - b1, 1), (x1 + (x2 - x1) * 0.35 - b1 * 0.8, -84), (x1 + (x2 - x1) * 0.7 - b2 * 1.05, -168), (x2 - b2, -240)])
        f += rund([(x2 + b2, -240), (x1 + (x2 - x1) * 0.7 + b2 * 0.95, -168), (x1 + (x2 - x1) * 0.35 + b1 * 0.85, -84), (x1 + b1, 1)]).replace('M', 'L', 1) + 'Z'
        maser = ''.join(pfad(f'M{n(x1 + (x2 - x1) * -y / 240 + v)} {y}q{n(1.5 * (-1) ** i)} -11 0 -20', 'none', 0.45) for i, (y, v) in enumerate(((-16, -2), (-52, 2), (-96, -1), (-140, 1.5), (-186, -1))))
        return pfad(f, farbe) + maser
    o = baum(2, -1, 7, 6, HOLZ2)
    for i in range(9):
        y = -8 - i * 25
        a, b = (-17, 17) if i % 2 == 0 else (17, -17)
        o += poly([(a, y), (b, y - 21)], 'none', 2.6, zu=False) + poly([(a, y), (b, y - 21)], 'none', 1.2, zu=False, linie=METALL)
        o += poly([(a, y - 11), (b, y - 32)], 'none', 0.6, zu=False) + rechteck(b - 7, y - 25, 14, 4, METALL, 0.6)
    for y, w in ((-70, 45), (-150, 40)):
        o += poly([(-w, y + 4), (w, y + 66)], 'none', 0.8, zu=False) + poly([(w, y + 4), (-w, y + 66)], 'none', 0.8, zu=False)
    o += baum(-50, -35, 7, 5.5, HOLZ) + baum(50, 35, 7, 5.5, HOLZ)
    for y, w in ((-70, 45), (-150, 40)):
        o += rechteck(-w - 6, y, 2 * w + 12, 6, METALL, 0.7) + kreis(-w, y + 3, 1.6, DUNKEL, 0) + kreis(w, y + 3, 1.6, DUNKEL, 0)
    o += poly([(-64, -240), (64, -241), (55, -227), (-54, -228)], HOLZ2) + ''.join(poly([(-50 + i * 17, -240), (-47 + i * 16, -228)], 'none', 0.5, zu=False) for i in range(7))
    for i in range(10):
        o += poly([(-61 + i * 13.5, -240), (-61 + i * 13.5, -267)], 'none', 0.7, zu=False)
    o += rechteck(-65, -271, 130, 5, HOLZ, 0.7)
    for x in (-44, 44):
        o += poly([(x - 3, -240), (x - 2.5, -300), (x + 2.5, -300), (x + 3, -240)], HOLZ, 0.9)
    d = 'M-62 -295Q-28 -302 -2 -331Q28 -304 63 -296Q0 -288 -62 -295Z'
    o += pfad(d, p['schiefer']) + pfad('M-34 -299q6 3 12 0M-10 -304q6 3 12 0M16 -299q6 3 12 0M-4 -316q5 2 9 0', 'none', 0.45)
    o += poly([(-1, -331), (0, -343)], 'none', 1, zu=False)
    # Überspitzt: ein Herz als Leuchtfeuer
    return o + pfad(herz_d(0, -356, 36, 5), ROT)


# --- Bühne ----------------------------------------------------------------

@technik
def scheinwerfer(farbe=GOLD, w=0):
    """Scheinwerfer mit Bügel, Kühlrippen und Torblenden."""
    o = pfad('M-17 10Q-19 -9 -5 -9H5Q19 -9 17 10', 'none', 2.2) + pfad('M-17 10Q-19 -9 -5 -9H5Q19 -9 17 10', 'none', 0.9, linie=METALL)
    o = rechteck(-6, -16, 12, 10, METALL, 0.8) + f'<g transform="rotate({w})">{o}'
    o += poly([(-19, 41), (-31, 53), (-28, 60), (-15, 46)], DUNKEL, 0.8) + poly([(19, 41), (31, 53), (28, 60), (15, 46)], DUNKEL, 0.8)
    o += pfad('M-13 6Q-16 24 -20 42Q0 48 20 42Q16 24 13 6Z', SCHWARZ) + rechteck(-15, 0, 30, 13, DUNKEL, 0.9, 4)
    o += pfad('M-8 3V10M-2 3V10M4 3V10M10 3V10', 'none', 0.5) + kreis(0, 42, 19, farbe, 0.9, ry=6)
    return o + pfad('M-10 41Q-2 38 6 39', 'none', 0.8, linie='#FBF6E9') + '</g>'


@technik
def traverse(x1, x2, y, h=30, feld=32):
    o = rechteck(x1, y, x2 - x1, h, 'none', 0)
    m = round((x2 - x1) / feld)
    f = (x2 - x1) / m
    zz = [(x1 + i * f, y + (h - 4 if i % 2 else 4)) for i in range(m + 1)]
    o += poly(zz, 'none', 2.6, zu=False) + poly(zz, 'none', 1.1, zu=False, linie=METALL2)
    return o + rechteck(x1, y - 3, x2 - x1, 8, METALL, 0.8, 3) + rechteck(x1, y + h - 5, x2 - x1, 8, METALL, 0.8, 3)


def gitter(x, y, b, h, schritt=7):
    """Angedeutetes Lochblech."""
    d = ''.join(f'M{n(x + (i * schritt) % b)} {n(y + (i * 5.3) % h)}h1.6' for i in range(int(b * h / 60)))
    return pfad(d, 'none', 0.5, linie=METALL2)


@technik
def linearray(anz=7):
    """Geflogene Lautsprecherzeile an Kette und Rahmen; Nullpunkt = Aufhängung oben."""
    o = ''
    for x in (-14, 14):
        o += ''.join(kreis(x, -33 + i * 7.5, 2.4, METALL, 0.6, ry=4) for i in range(5))
    o += rechteck(-40, -4, 80, 10, METALL)
    y = 6
    for i in range(anz):
        s = 0.25 * i * i * 0.3
        o += poly([(-46 + s, y), (46 - s, y), (43 - s, y + 28), (-43 + s, y + 28)], DUNKEL)
        o += rechteck(-36 + s, y + 5, 72 - 2 * s, 18, SCHWARZ, 0.6, 4)
        o += kreis(-21, y + 14, 6.5, '#4B515B', 0.6) + kreis(21, y + 14, 6.5, '#4B515B', 0.6) + kreis(-21, y + 14, 2, METALL2, 0) + kreis(21, y + 14, 2, METALL2, 0)
        o += pfad(f'M-6 {y + 9}h12M-6 {y + 14}h12M-6 {y + 19}h12', 'none', 0.6, linie=METALL2)
        o += kreis(-41 + s, y + 7, 1.4, METALL, 0) + kreis(41 - s, y + 7, 1.4, METALL, 0)
        y += 29.5
    return o


@technik
def bassbox():
    """Bassbox mit Griffmulden, Lochblech und Aufkleber."""
    o = rechteck(-52, -84, 104, 84, DUNKEL, 1, 5) + rechteck(-44, -77, 88, 70, SCHWARZ, 0.6, 4) + gitter(-41, -74, 82, 64)
    o += kreis(-2, -41, 31, SCHWARZ) + kreis(-2, -41, 24, '#4B515B', 0.7) + kreis(-2, -41, 16, 'none', 0.45) + kreis(-2, -41, 9, METALL2, 0.7)
    o += pfad('M-20 -52Q-14 -62 -3 -61', 'none', 0.8, linie=METALL2) + pfad(herz_d(34, -17, 13, 12), ROT, 0.6)
    for x in (-48, 48):
        o += rechteck(x - 3, -52, 6, 20, SCHWARZ, 0.6, 2)
    return o + rechteck(-46, -2, 16, 5, SCHWARZ, 0.6) + rechteck(30, -2, 16, 5, SCHWARZ, 0.6)


@technik
def monitorbox():
    """Bühnenmonitor mit Kabel."""
    o = pfad('M44 -4C58 -8 56 4 70 1S84 -5 90 0', 'none', 1.3)
    o += poly([(-46, 0), (-39, -30), (36, -31), (46, 0)], DUNKEL) + poly([(-38, -5), (-32, -25), (30, -26), (37, -5)], SCHWARZ, 0.7) + gitter(-29, -23, 56, 16)
    return o + kreis(-12, -15, 8.5, '#4B515B', 0.6, ry=7) + kreis(-12, -15, 3, METALL2, 0.4, ry=2.6) + kreis(16, -15, 5, METALL2, 0.6) + rechteck(-6, -34, 12, 5, SCHWARZ, 0.6, 2)


@technik
def hublift():
    """Hublift neben der Bühne: barrierefreier Zugang ohne steile Rampe. 120 breit."""
    o = rechteck(-60, -10, 120, 10, DUNKEL)
    for a, b in (((-46, -10), (46, -44)), ((46, -10), (-46, -44))):
        o += poly([a, b], 'none', 3, zu=False) + poly([a, b], 'none', 1.4, zu=False, linie=METALL)
    o += kreis(0, -27, 5, METALL, 0.7) + rechteck(-60, -56, 120, 12, GOLD)
    for x in (-54, 54):
        o += poly([(x, -56), (x, -128)], 'none', 3, zu=False) + poly([(x, -56), (x, -128)], 'none', 1.4, zu=False, linie=METALL)
    for y in (-128, -94):
        o += poly([(-54, y), (54, y)], 'none', 3, zu=False) + poly([(-54, y), (54, y)], 'none', 1.4, zu=False, linie=METALL)
    # Schild mit Rollstuhlzeichen
    o += rechteck(-23, -122, 46, 50, '#2C5FA8', 0.8, 5)
    w = '#FBF6E9'
    o += kreis(-3, -114, 4, w, 0) + pfad('M-3 -107V-94H8L13 -81', 'none', 1.5, linie=w) + pfad('M-3 -101H6', 'none', 1.2, linie=w)
    return o + pfad('M-7 -98A11 11 0 1 0 8 -86', 'none', 1.2, linie=w)


@technik
def absperrung(b=150):
    """Absperrgitter; ein paar Stäbe sind verbogen, unten wächst Gras."""
    d = hand([(-b / 2 + 4, -74), (b / 2 - 4, -73), (b / 2, -68), (b / 2, -8), (b / 2 - 5, -4), (-b / 2 + 5, -4), (-b / 2, -8), (-b / 2, -68)])
    o = pfad(d, 'none', 2.6) + pfad(d, 'none', 1.2, linie=METALL)
    for i in range(1, 9):
        x = -b / 2 + i * b / 9
        v = (0, 1, -1, 0, 5, 0, -1, 1)[i - 1]
        s = f'M{n(x)} -72Q{n(x + v * 2)} -40 {n(x)} -6'
        o += pfad(s, 'none', 1.7) + pfad(s, 'none', 0.7, linie=METALL)
    o += rechteck(-b / 2 + 12, -4, 34, 7, METALL2, 0.8, 3) + rechteck(b / 2 - 46, -4, 34, 7, METALL2, 0.8, 3)
    return o + pfad(f'M{n(-b * 0.1)} 3q-2 -9 -7 -13M{n(-b * 0.1)} 3q1 -10 4 -16M{n(b * 0.12)} 3q-1 -8 -5 -11M{n(b * 0.12)} 3q2 -8 7 -12', 'none', 0.7)


def zelt(p, farbe='#E9B628', dunkel='#B98C15'):
    """Zelt mit durchhängender Plane, Abspannleinen und Stiefeln davor."""
    o = pfad('M-14 -66L-88 -2M56 -48L104 -1M-14 -66L-16 -76', 'none', 0.7) + pfad('M-91 3l6 -10M101 4l6 -10', 'none', 1.4)
    o += pfad('M34 0Q14 -28 -14 -67Q22 -52 57 -50Q66 -20 86 0Q60 3 34 0Z', dunkel) + pfad('M57 -50Q52 -24 58 0M14 -56Q30 -26 48 0', 'none', 0.5)
    o += pfad('M-66 0Q-34 -28 -14 -67Q8 -30 35 1Q-16 4 -66 0Z', farbe) + pfad('M-44 -8Q-30 -24 -22 -42', 'none', 0.55)
    o += pfad('M-28 1Q-18 -22 -14 -47Q-6 -20 7 1Z', p['fenster'] if p['stern'] else SCHWARZ, 0.9) + pfad('M7 1Q-6 -20 -14 -47Q4 -30 18 -4Z', farbe, 0.8)
    return o


OBJEKTE = dict(
    vulkan=(vulkan, (-470, -450, 940, 470)), vulkan_mittel=(vulkan_mittel, (-295, -285, 590, 300)), vulkan_klein=(vulkan_klein, (-175, -170, 350, 180)), schlackenkegel=(schlackenkegel, (-330, -300, 690, 315)),
    zwillingsvulkan=(zwillingsvulkan, (-490, -450, 980, 465)), caldera=(caldera, (-490, -300, 1010, 315)),
    basaltkuppe=(basaltkuppe, (-350, -255, 730, 275)), ausbruch=(ausbruch, (-310, -320, 620, 360)), vulkan_ausbruch=(vulkan_ausbruch, (-470, -720, 940, 740)),
    fichte=(fichte, (-50, -130, 100, 140)), laubbaum=(laubbaum, (-70, -150, 140, 160)), ginster=(ginster, (-150, -145, 300, 160)),
    basaltsaeulen=(basaltsaeulen, (-225, -355, 450, 370)), felsbrocken=(felsbrocken, (-80, -80, 160, 90)),
    haus=(haus, (-80, -150, 180, 160)), kirche=(kirche, (-60, -325, 240, 335)), kapelle=(kapelle, (-105, -240, 240, 250)),
    aussichtsturm=(aussichtsturm, (-85, -390, 170, 400)), zelt=(zelt, (-100, -85, 215, 100)),
    scheinwerfer=(lambda p: scheinwerfer(), (-42, -25, 84, 95)), linearray=(lambda p: linearray(), (-60, -45, 120, 270)),
    bassbox=(lambda p: bassbox(), (-65, -95, 130, 108)), monitorbox=(lambda p: monitorbox(), (-60, -45, 160, 58)),
    hublift=(lambda p: hublift(), (-75, -140, 150, 150)),
    absperrung=(lambda p: absperrung(), (-90, -90, 180, 105)),
)
