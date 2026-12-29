"""Szenen aus Ebenen; jede Ebene ist eine Gruppe mit eigener id."""

import math
import json
import re
from pathlib import Path

from objekte import *  # noqa: F403
from rock import CI_GOLD, CI_GRUEN
from bewegung import glutfluss, stil, teil
from metal import milane
from vulkane import HAUPTLAUF, LINIEN, vulkan_klein, vulkan_mittel
from zeichnen import *  # noqa: F403

MARKE = Path(__file__).resolve().parents[2] / 'shared' / 'brand'


def gestirn(p, x, y, r=92):
    """Mond, am Tag eine fahle Sonne hinter Dunst, mit Höfen und Kratern."""
    z = wuerfel(11)
    o = ''.join(kreis(x, y, r * f, p['mond'], 0).replace('/>', f' fill-opacity="{q}"/>') for f, q in ((3.3, 0.05), (2.3, 0.07), (1.6, 0.1)))
    o += pfad(klecks(x, y, r, z, 16, 0.014), p['mond'], 0)
    krater = []
    for _ in range(24):
        w, q = z.uniform(0, 6.28), r * math.sqrt(z.uniform(0.02, 0.62))
        a = (x + math.cos(w) * q, y + math.sin(w) * q)
        krater.append((a, (a[0] + z.uniform(-4, 6), a[1] + z.uniform(8, 20)), z.uniform(2, 5), 0.25))
    return gruppe('gestirn', o, schnitte(krater, p['mond2'], z))


def himmel(p, grenzen=(0, 210, 380, 520), sterne=True, mond=None):
    """Himmel in Schichten mit Windschnitten; mond = (x, y[, r]) setzt Mond oder Sonne."""
    o = rechteck(-20, -20, 1960, 1120, p['himmel'][0], 0)
    for i in range(1, 4):
        y = grenzen[i]
        o += flaeche([(-20, y), (180, y - 40), (420, y - 6), (700, y + 24), (960, y - 26), (1240, y - 34), (1500, y + 18), (1760, y - 14), (1940, y - 36)], 1080, p['himmel'][i], 0)
    z = wuerfel(9)
    if p['stern'] and sterne:
        for _ in range(60):
            o += kreis(z.uniform(10, 1910), z.uniform(10, 330), z.choice([1.2, 1.7, 2.3]), p['stern'], 0)
    wind = []
    for _ in range(170):
        x, y, l = z.uniform(-60, 1950), z.uniform(8, grenzen[3]), z.uniform(60, 260)
        wind.append(((x, y + math.sin(x / 210) * 24), (x + l, y + math.sin((x + l) / 210) * 24 + z.uniform(-7, 7)), z.uniform(0.8, 2.6), z.uniform(-0.04, 0.04)))
    o += schnitte(wind, p['strich'], z, 0.5)
    return gruppe('himmel', o, gestirn(p, *mond) if mond else '')


def halme(p, kante, unten, anz, seed, farbe, neigung=0.8, deck=0.8, x0=-20, x1=1940, breite=2.4, frei=None):
    """Grasschnitte, die der Geländelinie folgen. frei(x, y) = True lässt die Stelle leer."""
    z, g, o = wuerfel(seed), zwischen(kante), []
    for _ in range(anz):
        x = z.uniform(x0, x1)
        y = g(x) + 10 + (unten - g(x) - 14) * z.random()
        if y > unten or (frei and frei(x, y)):
            continue
        l = z.uniform(24, 84)
        o.append(((x, y), (x + l, y + (g(x + l) - g(x)) * neigung + z.uniform(-3, 4)), z.uniform(0.9, breite), -0.05))
    return schnitte(o, farbe, z, deck)


def wolken(p):
    def w(x, y, s, seed):
        z = wuerfel(seed)
        b = [(-92, 6, 22), (-62, -8, 32), (-24, -26, 42), (22, -34, 38), (58, -14, 36), (96, 2, 24), (-30, 8, 28), (20, 8, 30), (128, 10, 13)]
        return ballung([(x + a * s, y + c * s, r * s) for a, c, r in b], p['wolke'], z, 0.9, p['wolke2'], 0.4)
    return gruppe('wolken', w(250, 180, 1, 2), w(1690, 130, 0.92, 7), w(1290, 236, 0.5, 11))


BAEUME = {}


def baum_id(p, art, h, seed, k):
    """Baumvorlage einmal zeichnen und mehrfach verwenden (hält die Dateien klein)."""
    key = (art, h, seed, k)
    if key not in BAEUME:
        fn = laubbaum if art == 'laub' else fichte
        i = f'baum-{len(BAEUME) + 1}'
        BAEUME[key] = (i, setze(fn, 0, 0, 1, k, p=p, h=h, seed=seed, name=i))
    return BAEUME[key][0]


def vorlagen():
    """Alle bisher benutzten Baumvorlagen als <defs>; leert die Sammlung."""
    o = '<defs>' + ''.join(s for _, s in BAEUME.values()) + '</defs>'
    BAEUME.clear()
    return o


def mit_vorlagen(*teile):
    """Nur die Baumvorlagen voranstellen, die in den Teilen vorkommen."""
    text = ''.join(teile)
    o = ''.join(s for i, s in BAEUME.values() if f'#{i}"' in text)
    return (f'<defs>{o}</defs>' if o else '') + text


def wald(p, kante, seed, abstand=26, h=(56, 84), laub=0.25, k=0.8):
    """Waldsaum entlang einer Linie; kante = (von, bis, Bodenhöhe(x))."""
    z = wuerfel(seed)
    x, ende, o = kante[0], kante[1], []
    while x < ende:
        y = kante[2](x) + z.uniform(-5, 9)
        art = 'laub' if z.random() < laub else 'fichte'
        hh = round((h[0] + (h[1] - h[0]) * z.random()) / 14) * 14
        o.append((y, f'<use href="#{baum_id(p, art, hh, z.randint(1, 3), k)}" x="{n(x)}" y="{n(y)}"/>'))
        x += abstand * z.uniform(0.6, 1.4)
    return ''.join(s for _, s in sorted(o, key=lambda t: t[0]))


def zwischen(pts):
    """Lineare Interpolation einer Geländelinie."""
    def f(x):
        for (a, b), (c, d) in zip(pts, pts[1:]):
            if a <= x <= c:
                t = (x - a) / (c - a)
                t = t * t * (3 - 2 * t)
                return b + (d - b) * t
        return pts[-1][1] if x > pts[-1][0] else pts[0][1]
    return f


def maar(p, cx, cy, b, h):
    """Maar in Herzform, perspektivisch gestaucht, mit Spiegelung der Glut."""
    def herz(f, dy=0):
        pts = []
        for i in range(40):
            t = 2 * math.pi * i / 40
            x = 16 * math.sin(t) ** 3
            y = -(13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t))
            v = 1 + 0.035 * math.sin(i * 2.1) * math.sin(i * 0.7 + 1) if i % 20 else 1
            pts.append((cx + x / 16 * b / 2 * f * v, cy + dy + (y - 2) / 15 * h / 2 * f * v))
        return rund(pts, True)
    z = wuerfel(3)
    ufer, see = herz(1.1, 3), herz(1)
    o = pfad(ufer, p['weg']) + pfad(see, p['wasser'], 0)
    wellen = ''
    for x, y, w in ((60, -30, 90), (120, 0, 120), (-10, 26, 80), (160, -50, 60), (40, 52, 60), (-60, 60, 34)):
        wellen += pfad(f'M{cx + x} {cy + y}q{w / 4} -7 {w / 2} 0t{w / 2} 0', 'none', 1, linie=p['wasser2'])
    zz, spiegel = wuerfel(17), []
    for _ in range(90):
        x, y, l = cx + zz.uniform(-b / 2, b / 2), cy + zz.uniform(-h / 2, h / 2), zz.uniform(20, 90)
        spiegel.append(((x, y), (x + l, y + zz.uniform(-2, 2)), zz.uniform(0.7, 1.7), 0))
    glanz = [((cx + 60 - w, cy - h * 0.42 + i * 5.4), (cx + 60 + w, cy - h * 0.42 + i * 5.4), zz.uniform(1.4, 3), 0) for i in range(28) for w in (zz.uniform(12, 34) + i * 0.5,)]
    wellen += schnitte(spiegel, p['wasser2'], zz, 0.6) + schnitte(glanz, p['mond'], zz)
    o += maske(see, wellen) + pfad(see)
    # Schilf und Steine am Ufer
    for x, y in ((cx + 236, cy + 6), (cx + 206, cy + 26), (cx - 70, cy + 72), (cx - 104, cy + 60), (cx + 92, cy + 66)):
        for i in range(5):
            xx, hh, v = x + i * 6 - 12, z.uniform(24, 40), z.uniform(-7, 7)
            o += pfad(f'M{n(xx)} {n(y + 4)}Q{n(xx)} {n(y - hh * 0.6)} {n(xx + v)} {n(y - hh)}', 'none', 1.5, linie=p['laub2'])
            if i % 2:
                o += pfad(f'M{n(xx + v)} {n(y - hh + 2)}l{n(v * 0.2)} -10', 'none', 1.7, linie=p['stamm'])
    for x, y, g in ((cx - 40, cy + 88, 9), (cx - 22, cy + 95, 6), (cx + 150, cy + 58, 8), (cx + 262, cy - 28, 7)):
        o += poly([(x - g, y + g * 0.4), (x - g * 0.6, y - g * 0.6), (x + g * 0.4, y - g * 0.7), (x + g, y + g * 0.3), (x, y + g * 0.6)], p['basaltkopf'], 0.7)
    return o


def gekappt(pts, y_max):
    """Lauf oberhalb der Baumwipfel beenden, damit keine Glut über Wald und Dächern liegt."""
    aus = []
    for a, b in zip(pts, pts[1:]):
        if a[1] >= y_max:
            break
        aus.append(a)
        if b[1] > y_max:
            t = (y_max - a[1]) / (b[1] - a[1])
            aus.append((a[0] + (b[0] - a[0]) * t, y_max))
            break
    else:
        # frei auslaufender Strom: vor der dünnen Spitze aufhören
        aus.append(tuple(u + (v - u) * 0.4 for u, v in zip(pts[-2], pts[-1])))
    return aus


def vulkaneifel(p, ebenen=False):
    """Ganze Szene als Text oder, mit ebenen=True, als dict getrennter Ebenen (bewegte mit Animation)."""
    BAEUME.clear()
    nacht = bool(p['stern'])
    fern = gruppe(
        'huegel-fern',
        flaeche([(-20, 590), (120, 548), (330, 572), (560, 540), (900, 566), (1200, 530), (1480, 560), (1720, 520), (1940, 556)], 1080, p['fern'], 0.7),
    )
    neben = [(1060, 640), (1250, 580), (1430, 474), (1520, 446), (1600, 470), (1760, 566), (1940, 606)]
    ley = flaeche(neben, 1080, p['fern2'], 0.8)
    f = zwischen(neben)
    turm = setze(aussichtsturm, 1520, 462, 0.74, 0.8, name='aussichtsturm', p=p)
    ley += turm + wald(p, (1180, 1930, f), 5, 23, (44, 64), 0.15) + ''.join(
        wald(p, (1130 if i > 1 else 1160, 1935, lambda x, i=i: f(x) + 34 * i), 5 + i, 25, (46 + i * 3, 66 + i * 4), 0.28) for i in range(1, 8)
    )
    fern += gruppe('basaltkuppe', setze(basaltkuppe, 70, 668, 0.62, 0.8, p=p))
    fern += gruppe('vulkan-mittel', setze(vulkan_mittel, 1090, 668, 0.86, 0.8, p=p)) + gruppe('vulkan-klein', setze(vulkan_klein, 292, 650, 0.86, 0.75, p=p))
    vx, vy, vs = 690, 706, 0.86
    LINIEN.clear()
    v = setze(vulkan, vx, vy, vs, name='vulkankegel', p=p, offen=True)
    linien = LINIEN[:-1]
    mitte, breite = HAUPTLAUF
    aus = setze(ausbruch, vx, vy - 420 * vs, 0.82, name='ausbruch', p=p)
    hz = setze(herzen, vx, vy - 440 * vs, 0.92, name='herzen')
    kante = [(-20, 640), (180, 668), (420, 690), (700, 706), (1000, 688), (1260, 660), (1600, 676), (1940, 650)]
    g = zwischen(kante)
    guertel = gruppe('waldguertel', wald(p, (-10, 560, lambda x: g(x) + 6), 11, 25, (58, 92), 0.3), wald(p, (680, 1200, lambda x: g(x) + 8), 12, 25, (58, 92), 0.3))
    boden = flaeche(kante, 1080, p['wiese2'])
    boden += halme(p, kante, 900, 240, 31, mische(p['wiese2'], p['mond'], 0.32))
    boden += pfad(rund([(-20, 760), (140, 716), (330, 726), (420, 770), (250, 812), (-20, 830)]) + 'Z', p['acker'], 0.8)
    for i in range(6):
        boden += pfad(rund([(-20, 772 + i * 10), (150, 730 + i * 13), (300 + i * 8, 740 + i * 11)]), 'none', 0.6, linie=p['acker2'])
    boden += pfad(rund([(1420, 712), (1600, 686), (1940, 694), (1940, 752), (1700, 764), (1520, 756)], True), p['raps'], 0.8)
    # Der Hauptlauf setzt sich ohne Knick über die Wiese bis ins Maar fort
    lauf = [(vx + x * vs, vy + y * vs) for x, y in mitte]
    b = [w * vs for w in breite]
    m = len(lauf)
    x, y = lauf[-1]
    lauf += [(x + 8, y + 34), (x + 74, y + 72), (x + 176, y + 92), (x + 276, y + 80), (x + 350, y + 96), (936, 806)]
    b += [50, 50, 42, 40, 32, 28]
    kern = [w * (0.42 if i % 3 else 0.3) for i, w in enumerate(b)]
    lava = fluss(lauf, b, LAVA, 0.8, ab=m - 4) + fluss(lauf[:-1], kern[:-2] + [4], GLUT, 0, ab=m - 6)
    dampf = [(934, 800, 17), (958, 806, 16), (980, 798, 14), (944, 778, 18), (970, 774, 17), (958, 752, 14), (974, 734, 10), (984, 718, 6)]
    see = gruppe('maar', maar(p, 1150, 812, 560, 170)) + gruppe('lavafluss', lava)
    wolke = gruppe('dampf', teil('dampf', ballung(dampf, p['dampf'], wuerfel(6), 0.9, None, 0.4)))
    dorf = gruppe(
        'dorf',
        setze(kirche, 318, 742, 0.86, 0.85, p=p), setze(haus, 176, 748, 0.62, 0.85, p=p), setze(haus, 492, 754, 0.6, 0.85, p=p, spiegeln=True),
        setze(haus, 222, 790, 0.72, 0.9, p=p, tuer=False, rauch=True), setze(haus, 418, 798, 0.74, 0.9, p=p), setze(laubbaum, 112, 776, 0.7, 0.9, p=p, seed=8),
        setze(laubbaum, 322, 806, 0.5, 0.9, p=p, seed=4),
    )
    kap = gruppe('kapelle', setze(laubbaum, 1470, 790, 0.95, 0.95, p=p, seed=21), setze(kapelle, 1560, 806, 0.86, 0.95, p=p), setze(laubbaum, 1680, 812, 0.8, 0.95, p=p, seed=15))
    vorn = [(-20, 890), (250, 868), (600, 906), (1000, 934), (1400, 912), (1700, 874), (1940, 858)]
    wiese = flaeche(vorn, 1080, p['wiese']) + halme(p, vorn, 1078, 260, 32, mische(p['wiese'], p['mond'], 0.32), 0.8, 0.85, breite=3.2)
    weg = rund([(912, 928), (890, 954), (926, 994), (820, 1090)]) + 'L1160 1090' + rund([(1160, 1090), (1064, 1008), (956, 962), (950, 931)]).replace('M', 'L', 1) + 'Z'
    wiese += pfad(weg, p['weg'], 0.9)
    z = wuerfel(2)
    for _ in range(34):
        x, y = z.uniform(20, 1880), z.uniform(950, 1064)
        if not 760 < x < 1180:
            wiese += pfad(f'M{n(x - 9)} {n(y - 12)}L{n(x)} {n(y)}L{n(x + 2)} {n(y - 17)}M{n(x)} {n(y)}L{n(x + 11)} {n(y - 10)}', 'none', 0.7)
    for _ in range(26):
        x, y = z.uniform(20, 1500), z.uniform(960, 1066)
        if not 760 < x < 1180:
            wiese += pfad(f'M{n(x)} {n(y)}q-1 -8 1 -14', 'none', 0.6) + kreis(x + 1, y - 16, 3.6, z.choice(('#FBF6E9', ROSA, GOLD)), 0.55)
    vg = gruppe(
        'vordergrund', wiese,
        gruppe('basaltorgel', setze(basaltsaeulen, 1742, 1064, 0.96, p=p), setze(felsbrocken, 1548, 1058, 0.8, p=p), setze(felsbrocken, 1604, 1076, 0.5, p=p, spiegeln=True)),
        gruppe('ginster', setze(ginster, 116, 1010, 1.1, p=p), setze(ginster, 300, 1052, 0.85, p=p, seed=7), setze(ginster, 1424, 1060, 0.7, p=p, seed=12)),
    )
    hinten = [himmel(p, mond=(1262, 214, 86)), milane(((1060, 170, 0.9), (1424, 118, 0.6))), '' if nacht else wolken(p), fern, gruppe('steineberger-ley', ley)]
    if not ebenen:
        return mit_vorlagen(*hinten, gruppe('vulkan', aus, v, hz), guertel, gruppe('wiesen', boden), see, wolke, dorf, kap, vg)
    glut = setze(lambda: glutfluss([gekappt(a[1:], -118) for a in linien]), vx, vy, vs) + glutfluss([lauf[1:]], 1.6)
    return {
        '1-hintergrund': mit_vorlagen(*hinten),
        '2-ausbruch': stil() + aus,
        '3-landschaft': mit_vorlagen(gruppe('vulkan', v), guertel, gruppe('wiesen', boden), see, dorf, kap, vg),
        '4-lava-herzen': stil() + gruppe('glut', glut) + wolke + hz,
    }


LAMPEN = ((520, -20, ROSA), (680, -10, GOLD), (840, 8, '#A45BFF'), (1080, -8, '#A45BFF'), (1240, 10, GOLD), (1400, 20, ROSA))


def strahl(x, y, w, laenge, b, farbe, deck):
    a = math.radians(w)
    ex, ey = x - math.sin(a) * laenge, y + math.cos(a) * laenge
    qx, qy = math.cos(a) * b, math.sin(a) * b
    return f'<path fill="{farbe}" fill-opacity="{deck}" d="M{n(x - 12)} {n(y)}L{n(ex - qx)} {n(ey - qy)}L{n(ex + qx)} {n(ey + qy)}L{n(x + 12)} {n(y)}Z"/>'


def wortmarke(x, y, b):
    t = (MARKE / 'logos' / 'wortmarke-weiss.svg').read_text()
    innen = re.sub(r'^.*?<svg[^>]*>|</svg>\s*$', '', t, flags=re.S)
    innen = re.sub(r'\s(id|data-name)="[^"]*"', '', innen)
    s = b / 375.57
    return f'<g id="wortmarke" transform="translate({n(x - b / 2)} {n(y)}) scale({s:.4f})">{innen}</g>'


def lichtkegel(p):
    o = ''
    for i, (x, w, f) in enumerate(LAMPEN):
        o += teil('licht', strahl(x, 392, w, 440, 74, f, 0.3 if p['stern'] else 0.16), i * 1)
    return gruppe('lichtkegel', o)


def buehne_hinten(p, licht=True):
    """Alles hinter der Band: schwarzer Aushang an Rückwand und Seiten, Licht, Boden."""
    o = ''
    for s in (-1, 1):
        x = lambda v: 960 + s * v
        o += poly([(x(580), 340), (x(690), 330), (x(690), 858), (x(588), 702)], '#0E1416')
        o += schn([((x(590 + i * 19), 352), (x(598 + i * 17), 700 + i * 24), 5, 0.02) for i in range(1, 5)], '#1F2A2D')
    o = gruppe('seitenaushang', o)
    falten = ''.join(schn([((x, 344), (x + 5 * (-1) ** (x // 58), 698), 9 if x // 58 % 3 else 15, 0.015)], '#2A2140') for x in range(410, 1530, 58))
    wand = 'M380 330H1540V704H380Z'
    o += gruppe('rueckwand', fl(wand, '#171226'), falten, zug(wand, 1))
    boden = poly([(372, 702), (1548, 702), (1640, 856), (280, 856)], HOLZ)
    for i in range(1, 16):
        boden += poly([(372 + i * 73.5, 702), (280 + i * 85, 856)], 'none', 0.6, zu=False)
    o += gruppe('buehnenboden', boden)
    return o + (lichtkegel(p) if licht else '')


def mast(x, y1, y2, b=40):
    """Stehende Traverse mit Fußplatte."""
    m = round((y2 - y1) / 36)
    f = (y2 - y1) / m
    o = stange([(x + (b / 2 - 3) * (-1) ** i, y1 + i * f) for i in range(m + 1)], 3.6, GUSS, GUSS_L)
    o += ''.join(stange([(x + s * b / 2, y1), (x + s * b / 2, y2)], 6.5, GUSS, STAHL_L if s < 0 else GUSS_L) for s in (-1, 1))
    return o + stueck(viereck(x - b * 0.8, y2 - 5, b * 1.6, 13), GUSS, GUSS_L, 1, 3)


def sidewing(p):
    """Bedruckte Plane im Gerüstrahmen neben der Bühne: eine Abbildung unseres Vulkans. Nullpunkt = Mitte am Boden."""
    b, o, u = 156, -604, -64
    ecken = [(-b, o), (b, o), (b, u), (-b, u)]
    g = stange([(-b - 14, u - 40), (b + 14, -8)], 5, GUSS, GUSS_L) + stange([(b + 14, u - 40), (-b - 14, -8)], 5, GUSS, GUSS_L)
    for x in (-b - 14, b + 14):
        g += stange([(x, o - 26), (x, 0)], 8, GUSS, STAHL_L) + stueck(viereck(x - 17, -5, 34, 9), GUSS, GUSS_L, 1, 2)
    for y in (o - 15, u + 15):
        g += stange([(-b - 24, y), (b + 24, y)], 7, GUSS, STAHL_L)
    # Kabelbinder zwischen Öse und Rohr
    oesen = [(-b + 10 + i * (2 * b - 20) / 6, y, 0, s) for i in range(7) for y, s in ((o + 9, -1), (u - 9, 1))]
    oesen += [(s * (b - 9), o + 9 + i * (u - o - 18) / 9, s, 0) for i in range(1, 9) for s in (-1, 1)]
    g += ''.join(stange([(x, y), (x + dx * 23, y + dy * 24)], 1.6, LEINEN, None, 0.7) for x, y, dx, dy in oesen)
    plane = rau(ecken, 1.6, 60)
    druck = fl(plane, CI_GRUEN) + f'<circle cx="0" cy="-392" r="176" fill="{CI_GOLD}" fill-opacity=".16"/><circle cx="0" cy="-392" r="118" fill="{CI_GOLD}" fill-opacity=".2"/>'
    # Der Druck steht still: bewegliche Teile des Ausbruchs ohne ihre Bewegung
    druck += re.sub(r' class="[a-z]+" style="[^"]*"', '', setze(vulkan_ausbruch, 0, -96, 0.6, p=p))
    druck += fl(viereck(-b, -100, 2 * b, 40), CI_GRUEN)
    # Falten der gespannten Plane
    falten = schn([((-b, o + 60), (-b + 74, o + 6), 5, 0.1), ((b, o + 84), (b - 90, o + 8), 5, -0.1), ((-b, u - 70), (-b + 60, u - 4), 4, -0.1), ((b, u - 90), (b - 70, u - 6), 5, 0.1),
                   ((-70, o + 4), (-52, o + 130), 4, 0.05), ((64, u - 4), (50, u - 120), 4, 0.05)], '#FFFFFF', 0.14)
    falten += schn([((-b, o + 72), (-b + 88, o + 6), 5, 0.1), ((b, o + 98), (b - 104, o + 8), 5, -0.1), ((-60, o + 4), (-42, o + 120), 5, 0.05), ((74, u - 4), (60, u - 110), 5, 0.05)], LINIE, 0.4)
    rahmen = f'<path fill="none" stroke="{LEINEN}" stroke-width="9" d="{plane}"/>'
    return g + maske(plane, druck + falten + rahmen) + zug(plane, 1.1) + ''.join(niete(x, y, 2.6) for x, y, _, _ in oesen)


def sidewings(p):
    return ''.join(gruppe(f'sidewing-{name}', setze(sidewing, x, 958, 1, p=p)) for name, x in (('links', -26), ('rechts', 1946)))


def buehnendach():
    """Flaches Bogendach aus dunkler Plane, vorn mit Wortmarke."""
    def bogen_(y, h, b):
        return [(960 + b * (i / 12 - 1) , y - h * (1 - (i / 12 - 1) ** 2)) for i in range(25)]
    aussen, innen = bogen_(344, 176, 760), bogen_(352, 22, 748)
    d = 'M' + 'L'.join(f'{n(x)} {n(y)}' for x, y in aussen + innen[::-1]) + 'Z'
    o = stueck(d, '#2A4238', None, 1.1, 8, 0.8)
    naht = [((960 + x, 344 - 176 * (1 - (x / 760) ** 2) + 5), (960 + x * 0.985, 330 + 6 * (abs(x) / 760)), 2.6, 0) for x in range(-640, 641, 160) if abs(x) > 200]
    o += schn(naht, LINIE) + schn([((a[0] + 5, a[1] + 5), (e[0] + 5, e[1] - 20), 2.2, 0) for a, e, _, _ in naht], '#46584F')
    o += schn([(aussen[i], aussen[i + 1], 5, 0) for i in range(3, 20)], '#5C7268', 0.7)
    return o + wortmarke(960, 194, 350)


def buehne_vorn(p):
    """Dach, Masten, Sidewings, Boxen, Front und Treppe."""
    masten = gruppe('masten', ''.join(mast(x, 350, 950) for x in (252, 1668)))
    dach = gruppe('dach', buehnendach())
    tr = traverse(132, 1788, 344, 30)
    lampen = ''
    for x, w, f in LAMPEN:
        lampen += setze(scheinwerfer, x, 400, 1, farbe=f, w=w)
    boxen = setze(linearray, 184, 424, 0.96) + setze(linearray, 1736, 424, 0.96)
    # Molton vor dem Unterbau, darüber die Bühnenkante
    front = rechteck(280, 856, 1360, 92, SCHWARZ)
    front += schn([((x, 868), (x + 3 * (-1) ** (x // 34), 944), 6 if x // 34 % 3 else 10, 0.02) for x in range(398, 1630, 34)], '#26302F')
    front += rechteck(270, 850, 1380, 16, HOLZ2)
    mon = ''.join(setze(monitorbox, x, 850, 1) for x in (560, 800, 1120, 1360))
    subs = ''.join(setze(bassbox, x, y, 1) for x, y in ((168, 966), (168, 882), (1752, 966), (1752, 882)))
    # Treppe links
    tp = ''
    for i in range(5):
        tp += rechteck(278, 858 + i * 20, 104, 20, HOLZ if i % 2 == 0 else HOLZ2)
    tp += ''.join(poly([(x, 960), (x, 890), (x, 792)], 'none', 2.4, zu=False) + poly([(x, 960), (x, 792)], 'none', 1.1, zu=False, linie=METALL) for x in (276, 384))
    return ''.join([gruppe('sidewings', sidewings(p)), masten, dach, gruppe('traverse', tr, lampen), gruppe('lautsprecher', boxen, subs), gruppe('front', front, mon), gruppe('treppe', tp)])


def band_bild(x, y, b):
    """Nur für die Vorschau: Band aus shared/brand/figuren einblenden."""
    pfad_ = (MARKE / 'figuren' / 'band' / 'band_buehne.svg').as_uri()
    h = b * 1600 / 3227
    return f'<image href="{pfad_}" x="{n(x - b / 2)}" y="{n(y - h * 0.975)}" width="{n(b)}" height="{n(h)}"/>'


def beleuchtet(treffer, licht, versatz):
    """Teil einer Bandfigur mit Schatten und Lichtrand aus band-licht.json (tools/figuren/band-licht.mjs)."""
    name = treffer.group(1)
    if name not in licht:
        return treffer.group(0)
    e = licht[name]
    toene = licht['toene']
    def flaeche_(d, farbe, deckung):
        return f'<path fill="{farbe}" opacity="{deckung}" d="{d}"/>' if d else ''
    dunkel = toene['schatten']['farbe'], toene['schatten']['deckung']
    o = treffer.group(0) + flaeche_(e['schatten'], *dunkel) + flaeche_(e['rand'], e['farbe'], toene['rand'])
    return flaeche_(e['wurf'], *dunkel) + (teil('nicken', o, versatz) if name.endswith('-kopf') else o)


# Standlinie je Figur und Neigung des Schattens, weg vom Licht über der Bühnenmitte
STAND = {'schlagzeuger': (1070, 0.02), 'gitarrist': (1290, -0.2), 'saengerin': (1235, -0.08), 'bassistin': (1440, 0.2)}


# Gezeichnete Höhe im Stehen (Motive in shared/brand/figuren/<figur>/svg) und feste Mitte in band_buehne.svg; der Gitarrist wächst
# nach links, damit die Gitarre die Sängerin nicht berührt
GEZEICHNET = {'schlagzeuger': (1491, 636), 'gitarrist': (1439, 900), 'saengerin': (1305, 330), 'bassistin': (1502, 472)}


def in_koerpergroesse(figur):
    """Figur um ihre Standlinie auf die Körpergröße aus rigs/groessen.js bringen."""
    name = re.match(r'<g id="(\w+)"', figur).group(1)
    werte = dict(re.findall(r'^  (\w+): ([\d.]+),', (MARKE / 'figuren' / 'rigs' / 'groessen.js').read_text(), re.M))
    hoehe, x = GEZEICHNET[name]
    # 1385: gezeichnete Höhe, die dem Wert 1 entspricht; so bleibt die Band im Ganzen so groß wie bisher
    s, y = float(werte[name]) * 1385 / hoehe, STAND[name][0]
    return re.sub(r'transform="([^"]+)"', lambda m: f'transform="{m[1]} translate({n(x * (1 - s))} {n(y * (1 - s))}) scale({s:.3f})"', figur, count=1)


def bodenschatten(figur, licht):
    name, lage = re.match(r'<g id="(\w+)" transform="([^"]+)"', figur).groups()
    y, schraeg = STAND[name]
    return (f'<g transform="{lage}"><path fill="#080D12" opacity=".4" transform="matrix(1 0 {-schraeg} -.13 {n(schraeg * y)} {n(y * 1.13)})" '
            f'd="{licht[name]["umriss"]}"/></g>')


def band_ebene():
    """Band aus shared/brand/figuren als bewegte Ebene: Köpfe nicken, Körper wippen im Takt (120 BPM)."""
    roh = (MARKE / 'figuren' / 'band' / 'band_buehne.svg').read_text()
    inhalt = re.search(r'</title>(.*)</svg>', roh, re.S).group(1)
    teile = re.split(r'(?=<g id="(?:schlagzeuger|gitarrist|bassistin|saengerin)" )', inhalt)
    teile[1:] = [in_koerpergroesse(figur) for figur in teile[1:]]
    licht = json.loads((Path(__file__).parent / 'band-licht.json').read_text())
    o = teile[0] + ''.join(bodenschatten(figur, licht) for figur in teile[1:])
    for i, figur in enumerate(teile[1:]):
        figur = re.sub(r'<g id="(\w+-\w+)".*?</g>', lambda m: beleuchtet(m, licht, i * 0.04), figur, flags=re.S)
        o += figur if 'id="schlagzeuger"' in figur else teil('wippen', figur, i * 0.04)
    b = 800
    band = f'<svg x="{960 - b / 2:g}" y="{n(842 - b * 1600 / 3227 * 0.975)}" width="{b}" height="{n(b * 1600 / 3227)}" viewBox="-30 -30 3227 1600" overflow="visible">{o}</svg>'
    return stil() + setze(lambda: band, 178, 171, 0.815, name='band')


def buehne(p, band=False, ebenen=False):
    BAEUME.clear()
    kante = [(-20, 700), (300, 664), (700, 690), (1200, 676), (1600, 660), (1940, 706)]
    g = zwischen(kante)
    hin = gruppe('huegel-fern', flaeche([(-20, 610), (160, 560), (420, 600), (900, 560), (1400, 604), (1740, 548), (1940, 590)], 1080, p['fern'], 0.7))
    wd = gruppe('wald', flaeche(kante, 1080, p['wiese2'], 0.8), wald(p, (-10, 480, lambda x: g(x) + 6), 31, 27, (90, 140), 0.35), wald(p, (1440, 1935, lambda x: g(x) + 6), 33, 27, (90, 140), 0.35))
    acker = flaeche([(-20, 800), (400, 780), (960, 790), (1500, 780), (1940, 804)], 1080, p['wiese'])
    feld = flaeche([(-20, 964), (400, 958), (960, 962), (1500, 958), (1940, 966)], 1080, p['wiese'], 0.9)
    feld += ''.join(setze(grasbueschel, x, y, 1, orte=(0, 16), h=24) for x, y in ((96, 1022), (412, 1056), (655, 1008), (1010, 1050), (1290, 1014), (1575, 1060), (1822, 1020)))

    hinten = [himmel(p, mond=(1530, 190, 84)), milane(((560, 158, 0.9), (1716, 316, 0.6))), '' if p['stern'] else wolken(p), hin, wd, gruppe('acker', acker)]
    vorne = [gruppe('feld', feld)]

    # Bühne etwas kleiner setzen, damit die Sidewings ganz ins Bild passen
    def platz(fn, name):
        return setze(fn, 178, 171, 0.815, name=name)
    if not ebenen:
        return mit_vorlagen(*hinten, platz(lambda: ''.join([
            gruppe('buehne-hinten', buehne_hinten(p)), band_bild(960, 842, 800) if band else '', gruppe('buehne-vorn', buehne_vorn(p))]), 'buehne'), *vorne)
    return {
        '1-hintergrund': mit_vorlagen(*hinten),
        '2-buehne-hinten': platz(lambda: buehne_hinten(p, False), 'buehne-hinten'),
        '3-licht': stil() + platz(lambda: lichtkegel(p), 'licht'),
        # Dazwischen steht die Band (ebenen/band.svg)
        '4-buehne-vorn': platz(lambda: buehne_vorn(p), 'buehne-vorn') + ''.join(vorne),
    }
