"""Szenen aus Ebenen; jede Ebene ist eine Gruppe mit eigener id."""

import math
import re
from pathlib import Path

from objekte import *  # noqa: F403
from zeichnen import *  # noqa: F403

MARKE = Path(__file__).resolve().parents[2] / 'shared' / 'brand'


def himmel(p, grenzen=(0, 210, 380, 520), sterne=True):
    o = rechteck(0, 0, 1920, 1080, p['himmel'][0], 0)
    for i in range(1, 4):
        y = grenzen[i]
        o += flaeche([(-20, y), (300, y - 22), (700, y + 14), (1150, y - 18), (1560, y + 12), (1940, y - 10)], 1080, p['himmel'][i], 0)
    if p['stern'] and sterne:
        z = wuerfel(9)
        for _ in range(70):
            o += kreis(z.uniform(10, 1910), z.uniform(10, 400), z.choice([1.4, 2, 2.8]), p['stern'], 0)
    return gruppe('himmel', o)


def wolken(p):
    def w(pts):
        return pfad(wolke_d(pts), p['wolke'], 0.9)
    a = [(150, 210), (168, 170), (220, 142), (285, 148), (330, 172), (372, 210), (300, 222), (225, 222)]
    b = [(1560, 150), (1590, 116), (1646, 96), (1700, 110), (1748, 128), (1776, 160), (1710, 170), (1630, 168)]
    return gruppe('wolken', w(a), w(b))


def wald(p, kante, seed, abstand=26, h=(56, 84), laub=0.25, k=0.8):
    """Waldsaum entlang einer Linie; kante(x) liefert die Bodenhöhe."""
    z = wuerfel(seed)
    x, ende, o = kante[0], kante[1], []
    while x < ende:
        y = kante[2](x) + z.uniform(-4, 8)
        hh = z.uniform(*h)
        if z.random() < laub:
            o.append((y, setze(laubbaum, x, y, 1, k, p=p, h=hh * 0.95, seed=z.randint(1, 99))))
        else:
            o.append((y, setze(fichte, x, y, 1, k, p=p, h=hh)))
        x += abstand * z.uniform(0.75, 1.25)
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
            pts.append((cx + x / 16 * b / 2 * f, cy + dy + (y - 2) / 15 * h / 2 * f))
        return rund(pts, True)
    ufer, see = herz(1.1, 3), herz(1)
    o = pfad(ufer, p['weg']) + pfad(see, p['wasser'], 0)
    wellen = ''
    for x, y, w in ((60, -30, 90), (120, 0, 120), (-10, 26, 80), (160, -50, 60), (40, 52, 60), (-60, 60, 34)):
        wellen += pfad(f'M{cx + x} {cy + y}q{w / 4} -7 {w / 2} 0t{w / 2} 0', 'none', 1, linie=p['wasser2'])
    return o + maske(see, wellen) + pfad(see)


def vulkaneifel(p):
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
    v = setze(ausbruch, 700, 276, 0.75, name='ausbruch', p=p) + setze(vulkan, 700, 690, 0.9, name='vulkankegel', p=p)
    hz = setze(herzen, 700, 290, 0.9, name='herzen')
    kante = [(-20, 640), (180, 668), (420, 690), (700, 706), (1000, 688), (1260, 660), (1600, 676), (1940, 650)]
    g = zwischen(kante)
    guertel = gruppe('waldguertel', wald(p, (-10, 560, lambda x: g(x) + 6), 11, 25, (58, 92), 0.3), wald(p, (680, 1200, lambda x: g(x) + 8), 12, 25, (58, 92), 0.3))
    boden = flaeche(kante, 1080, p['wiese2'])
    boden += pfad(rund([(-20, 760), (140, 716), (330, 726), (420, 770), (250, 812), (-20, 830)]) + 'Z', p['acker'], 0.8)
    for i in range(6):
        boden += pfad(rund([(-20, 772 + i * 10), (150, 730 + i * 13), (300 + i * 8, 740 + i * 11)]), 'none', 0.6, linie=p['acker2'])
    boden += pfad(rund([(1420, 712), (1600, 686), (1940, 694), (1940, 752), (1700, 764), (1520, 756)], True), p['raps'], 0.8)
    # Der Hauptlauf (Kegel, Maßstab 0,9) setzt sich über die Wiese bis ins Maar fort
    lauf = [(669, 528), (614, 591), (637, 654), (592, 717), (604, 760), (680, 790), (790, 804), (880, 794), (938, 800)]
    lava = fluss(lauf, [36, 31, 43, 54, 50, 44, 38, 32, 26], LAVA, ab=1) + fluss(lauf[:-1], [13, 11, 15.5, 19, 18, 15, 12, 5], GLUT, 0, ab=1)
    dampf = [(920, 806), (914, 780), (934, 756), (962, 748), (990, 762), (1004, 786), (986, 806), (952, 814)]
    see = gruppe('maar', maar(p, 1150, 812, 560, 170)) + gruppe('lavafluss', lava, pfad(wolke_d(dampf), p['dampf'], 0.9))
    dorf = gruppe(
        'dorf',
        setze(kirche, 318, 742, 0.86, 0.85, p=p), setze(haus, 176, 748, 0.62, 0.85, p=p), setze(haus, 492, 754, 0.6, 0.85, p=p, spiegeln=True),
        setze(haus, 222, 790, 0.72, 0.9, p=p, tuer=False), setze(haus, 418, 798, 0.74, 0.9, p=p), setze(laubbaum, 112, 776, 0.7, 0.9, p=p, seed=8),
        setze(laubbaum, 322, 806, 0.5, 0.9, p=p, seed=4), setze(laubbaum, 534, 790, 0.6, 0.9, p=p, seed=6),
    )
    kap = gruppe('kapelle', setze(laubbaum, 1470, 790, 0.95, 0.95, p=p, seed=21), setze(kapelle, 1560, 806, 0.86, 0.95, p=p), setze(laubbaum, 1680, 812, 0.8, 0.95, p=p, seed=15))
    vorn = [(-20, 890), (250, 868), (600, 906), (1000, 934), (1400, 912), (1700, 874), (1940, 858)]
    wiese = flaeche(vorn, 1080, p['wiese'])
    weg = rund([(912, 928), (890, 954), (926, 994), (820, 1090)]) + 'L1160 1090' + rund([(1160, 1090), (1064, 1008), (956, 962), (950, 931)]).replace('M', 'L', 1) + 'Z'
    wiese += pfad(weg, p['weg'], 0.9)
    z = wuerfel(2)
    for _ in range(34):
        x, y = z.uniform(20, 1880), z.uniform(950, 1064)
        if not 760 < x < 1180:
            wiese += pfad(f'M{n(x - 9)} {n(y - 12)}L{n(x)} {n(y)}L{n(x + 2)} {n(y - 17)}M{n(x)} {n(y)}L{n(x + 11)} {n(y - 10)}', 'none', 0.7)
    vg = gruppe(
        'vordergrund', wiese,
        gruppe('basaltorgel', setze(basaltsaeulen, 1762, 1064, 1.0, p=p), setze(felsbrocken, 1580, 1052, 0.8, p=p), setze(felsbrocken, 1640, 1074, 0.55, p=p, spiegeln=True)),
        gruppe('ginster', setze(ginster, 116, 1010, 1.1, p=p), setze(ginster, 300, 1052, 0.85, p=p, seed=7), setze(ginster, 1462, 1062, 0.7, p=p, seed=12)),
    )
    return ''.join([himmel(p), '' if nacht else wolken(p), fern, gruppe('steineberger-ley', ley), gruppe('vulkan', v, hz), guertel,
                    gruppe('wiesen', boden), see, dorf, kap, vg])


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


def buehne_hinten(p):
    """Alles hinter der Band: Portal, Rückwand, Licht, Boden."""
    nacht = bool(p['stern'])
    o = rechteck(380, 330, 1160, 372, '#1B1430', 1)
    strahlen = ''
    for i in range(18):
        a, b = math.radians(180 + i * 10), math.radians(185 + i * 10)
        strahlen += poly([(960, 660), (960 + math.cos(a) * 900, 660 + math.sin(a) * 900), (960 + math.cos(b) * 900, 660 + math.sin(b) * 900)], '#3B1A66', 0)
    wand = 'M380 330H1540V702H380Z'
    berg = rund([(500, 712), (680, 650), (820, 580), (890, 510)]) + 'L920 502L960 510L1000 500L1030 510' + rund([(1030, 510), (1100, 580), (1240, 650), (1420, 712)]).replace('M', 'L', 1) + 'Z'
    glut = pfad(strom([(960, 480), (940, 540), (985, 600), (950, 660), (970, 730)], [60, 36, 34, 34, 56]), LAVA, 0.8)
    glut += pfad(strom([(908, 490), (880, 560), (820, 620)], [24, 16, 3]), LAVA, 0.8) + pfad(strom([(1012, 488), (1046, 570), (1110, 630)], [24, 16, 3]), LAVA, 0.8)
    glut += pfad(rund([(880, 496), (878, 530), (900, 560), (918, 538), (940, 572), (962, 540), (984, 570), (1004, 538), (1024, 558), (1042, 530), (1040, 496)], True), LAVA, 0.8)
    o += gruppe('rueckwand', maske(wand, strahlen + pfad(berg, '#5B2A8F') + maske(berg, glut) + pfad(berg) + pfad(herz_d(960, 455, 88), ROT)), pfad(wand))
    vorh = ''
    for s in (-1, 1):
        x = 960 + s * 580
        pts = [(x, 330), (x - s * 120, 330), (x - s * 104, 450), (x - s * 70, 570), (x - s * 84, 712), (x, 712)]
        vorh += poly(pts, '#7A1230') + ''.join(poly([(x - s * (22 + i * 24), 332), (x - s * (18 + i * 17), 540), (x - s * (18 + i * 18), 708)], 'none', 0.7, zu=False) for i in range(4))
    o += gruppe('vorhang', vorh)
    boden = poly([(372, 702), (1548, 702), (1640, 856), (280, 856)], HOLZ)
    for i in range(1, 16):
        boden += poly([(372 + i * 73.5, 702), (280 + i * 85, 856)], 'none', 0.6, zu=False)
    o += gruppe('buehnenboden', boden)
    licht = ''
    for x, w, f in ((520, -20, ROSA), (680, -10, GOLD), (840, 8, '#A45BFF'), (1080, -8, '#A45BFF'), (1240, 10, GOLD), (1400, 20, ROSA)):
        licht += strahl(x, 392, w, 440, 74, f, 0.3 if nacht else 0.16)
    return o + gruppe('lichtkegel', licht)


def buehne_vorn(p):
    """Dach, Pfeiler, Boxen, Front, Zugänge."""
    o = ''
    for s in (-1, 1):
        o += setze(basaltsaeulen, 960 + s * 640, 862, 1.0, p=p, spiegeln=s > 0, hoehen=(496, 500, 498, 500), glut=False)
    saeulen = gruppe('basaltpfeiler', o)
    dl = [(196, 352), (330, 318), (520, 262), (690, 190), (806, 110), (846, 74)]
    rand = [(846, 74), (880, 64), (912, 78), (958, 66), (1000, 78), (1040, 64), (1074, 74)]
    dr = [(1074, 74), (1114, 110), (1230, 190), (1400, 262), (1590, 318), (1724, 352)]
    dach = rund(dl) + rund(rand).replace('M', 'L', 1) + rund(dr).replace('M', 'L', 1) + 'L1690 372L230 372Z'
    innen = pfad(rund([(1010, 60), (1060, 160), (1200, 250), (1330, 330), (1380, 380), (1760, 380), (1700, 60)], True), p['fels2'], 0)
    for a, b in (
        ([(826, 134), (704, 212), (560, 262), (450, 306)], [16, 20, 14, 3]), ([(1094, 134), (1216, 212), (1356, 258), (1476, 306)], [16, 20, 14, 3]),
        ([(870, 70), (820, 140), (740, 196), (700, 250), (600, 296), (560, 340)], [40, 30, 28, 20, 18, 3]),
        ([(1050, 70), (1104, 136), (1172, 190), (1224, 250), (1330, 296), (1372, 344)], [40, 30, 28, 20, 18, 3]),
    ):
        innen += pfad(strom(a, b), LAVA, 0.8) + pfad(strom(a[:-1], [v * 0.36 for v in b[:-1]]), GLUT, 0)
    innen += pfad(rund([(820, 50), (836, 100), (866, 124), (892, 104), (922, 132), (958, 108), (994, 134), (1026, 104), (1056, 124), (1084, 100), (1100, 50)]) + 'Z', LAVA, 0.8)
    d = gruppe('dach', pfad(dach, p['fels'], 0), maske(dach, innen), pfad(dach), wortmarke(960, 128, 450))
    au = gruppe('ausbruch', setze(ausbruch, 960, 82, 0.7, p=p), setze(herzen, 960, 130, 1.05))
    tr = traverse(132, 1788, 366, 28)
    lampen = ''
    for x, w, f in ((520, -20, ROSA), (680, -10, GOLD), (840, 8, '#A45BFF'), (1080, -8, '#A45BFF'), (1240, 10, GOLD), (1400, 20, ROSA)):
        lampen += setze(scheinwerfer, x, 400, 1, farbe=f, w=w)
    boxen = setze(linearray, 180, 424, 0.96) + setze(linearray, 1740, 424, 0.96)
    front = rechteck(280, 856, 1360, 92, SCHWARZ) + rechteck(270, 850, 1380, 16, HOLZ2)
    # Front: Lavaband mit Ausschlägen wie bei einer Pegelanzeige
    pegel = [18, 30, 44, 26, 52, 38, 22, 48, 34, 56, 28, 42, 50, 24, 36, 54, 30, 46, 20]
    for i, h in enumerate(pegel):
        x = 412 + i * 58
        front += rechteck(x, 942 - h, 40, h, GLUT if h < 40 else LAVA, 0.8, 3)
    mon = ''.join(setze(monitorbox, x, 850, 1) for x in (560, 800, 1120, 1360))
    subs = ''.join(setze(bassbox, x, y, 1) for x, y in ((176, 966), (176, 882), (1744, 966), (1744, 882)))
    # Treppe links
    tp = ''
    for i in range(5):
        tp += rechteck(268, 858 + i * 20, 104, 20, HOLZ if i % 2 == 0 else HOLZ2)
    tp += ''.join(poly([(x, 960), (x, 890), (x, 792)], 'none', 2.4, zu=False) + poly([(x, 960), (x, 792)], 'none', 1.1, zu=False, linie=METALL) for x in (264, 376))
    lift = setze(hublift, 1580, 964, 1)
    return ''.join([saeulen, au, d, gruppe('traverse', tr, lampen), gruppe('lautsprecher', boxen, subs), gruppe('front', front, mon), gruppe('treppe', tp), gruppe('hublift', lift)])


def band_bild(x, y, b):
    """Nur für die Vorschau: Band aus shared/brand/figuren einblenden."""
    pfad_ = (MARKE / 'figuren' / 'band' / 'band_buehne.svg').as_uri()
    h = b * 1600 / 3227
    return f'<image href="{pfad_}" x="{n(x - b / 2)}" y="{n(y - h * 0.975)}" width="{n(b)}" height="{n(h)}"/>'


def buehne(p, band=False):
    kante = [(-20, 700), (300, 664), (700, 690), (1200, 676), (1600, 660), (1940, 706)]
    g = zwischen(kante)
    hin = gruppe('huegel-fern', flaeche([(-20, 610), (160, 560), (420, 600), (900, 560), (1400, 604), (1740, 548), (1940, 590)], 1080, p['fern'], 0.7))
    wd = gruppe('wald', flaeche(kante, 1080, p['wiese2'], 0.8), wald(p, (-10, 480, lambda x: g(x) + 6), 31, 27, (90, 140), 0.35), wald(p, (1440, 1935, lambda x: g(x) + 6), 33, 27, (90, 140), 0.35))
    acker = flaeche([(-20, 800), (400, 780), (960, 790), (1500, 780), (1940, 804)], 1080, p['wiese'])
    zelte = gruppe('zelte', setze(zelt, 190, 838, 0.7, 0.95, p=p, farbe='#1E8A98', dunkel='#156873'), setze(zelt, 78, 872, 1, 0.95, p=p), setze(zelt, 1752, 840, 0.7, 0.95, p=p, farbe='#D93A1E', dunkel='#A32A14'), setze(zelt, 1846, 880, 1, 0.95, p=p, spiegeln=True, farbe='#8A4FB0', dunkel='#633481'))
    feld = flaeche([(-20, 962), (400, 956), (960, 960), (1500, 956), (1940, 964)], 1080, p['wiese'], 0.9)
    gitter = gruppe('absperrung', ''.join(setze(absperrung, 120 + i * 168, 1050, 1.08) for i in range(11)))

    # Bühne etwas kleiner setzen, damit der Ausbruch ganz ins Bild passt
    def bau():
        teile = [gruppe('buehne-hinten', buehne_hinten(p))]
        if band:
            teile.append(band_bild(960, 842, 800))
        return ''.join(teile + [gruppe('buehne-vorn', buehne_vorn(p))])
    return ''.join([himmel(p), '' if p['stern'] else wolken(p), hin, wd, gruppe('acker', acker), zelte, setze(bau, 154, 154, 0.84, name='buehne'), gruppe('feld', feld), gitter])
