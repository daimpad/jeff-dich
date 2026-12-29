"""Einrichtung der Räume, rau und mit wenigen großen Texturen (siehe fein.py). Nullpunkt = Standfläche, vier Einheiten = eine Einheit der Szene."""

import math
import re
from pathlib import Path

import metal as m
from bewegung import nur_bewegt, rege
from fein import band, eckig, ellipse, fl, glatt, maske, punkte, schnitte, sichtbar, stoff, strang, weich, zitter, zufall, zug
from freihand import schrift
from zeichnen import LINIE, mischton, n, rund

FARBEN = set(re.findall(r"#[0-9A-F]{6}", Path(__file__).read_text()))  # fertig abgestimmt, siehe stimmung.py
LEUCHTET = {'#D9431B', '#F08A20', '#F5C04C', '#E9A92F', '#FBE3A0', '#A92C14'}  # Feuer und Licht, nachts gleich hell

HOLZ, HOLZ2, HOLZ3, HOLZ_L = '#705030', '#4C341E', '#312012', '#A47E4F'
HIRN, HIRN2, HIRN3 = '#B78E58', '#8A6439', '#5F4124'
RINDE, RINDE2, RINDE_L = '#4F3A28', '#33251A', '#7D6148'
STAHL, STAHL2, STAHL_L = '#84908D', '#566160', '#CDD5CA'
EISEN, EISEN2, EISEN_L = '#2E3437', '#1B2023', '#74807F'
GOLD, GOLD2, GOLD_L = '#B98C38', '#80601F', '#F0D693'
PAPIER, PAPIER2, PAPIER_L = '#D8CDB0', '#AEA182', '#EFE7D0'
GLUT, GLUT2, FEUER, FEUER_L, GELB = '#D9431B', '#A92C14', '#F08A20', '#F5C04C', '#FBE3A0'
# Stoffe und Lacke: Grundton, Schatten, tiefer Schatten, Licht
STOFFE = dict(rot=('#7E2430', '#541520', '#350C14', '#B75A5E'), petrol=('#275A62', '#193D44', '#0F282D', '#6FA3A3'),
              schwarz=('#34393D', '#1F2427', '#121517', '#717C7F'), wein=('#5A1D26', '#3B1118', '#26090E', '#94474D'))


def rohr(pts, b, f=(STAHL, STAHL2, STAHL_L), k=0.9, m_=6, licht=0.5):
    """Rohr, Stange oder Bein mit einem langen Lichtstrich."""
    q, d = strang(pts, [b] * len(pts), m_)
    i = ''
    if f[2] and len(q) > 3:
        a, c = q[max(1, int(len(q) * 0.12))], q[int(len(q) * (0.12 + licht))]
        i = schnitte([((a[0] - b * 0.2, a[1] - b * 0.14), (c[0] - b * 0.2, c[1] - b * 0.14), max(2.2, b * 0.09), 0)], f[2])
    return stoff(rund(d, True), f[0], f[1], None, b * 0.3, k, innen=i, dicht=0)


def brett(pts, f=(HOLZ, HOLZ2, HOLZ3, HOLZ_L), s=10, maser=3, seed=1, k=1.0):
    """Behauenes Brett (Vieleck im Uhrzeigersinn ab links oben) mit wenigen langen Maserstrichen."""
    z = zufall(seed, len(pts), pts[0])
    xs, ys = [p[0] for p in pts], [p[1] for p in pts]
    b, h = max(xs) - min(xs), max(ys) - min(ys)
    st = []
    for j in range(maser):
        t = (j + 0.6 + z.uniform(-0.15, 0.15)) / (maser + 0.2)
        if b > h:
            x, l = min(xs) + b * z.uniform(0.06, 0.4), b * z.uniform(0.3, 0.55)
            y = min(ys) + h * t
            st.append(((x, y), (min(max(xs) - 6, x + l), y + z.uniform(-3, 3)), z.uniform(2.4, 3.6), z.uniform(-0.01, 0.01)))
        else:
            y, l = min(ys) + h * z.uniform(0.06, 0.4), h * z.uniform(0.3, 0.55)
            x = min(xs) + b * t
            st.append(((x, y), (x + z.uniform(-3, 3), min(max(ys) - 6, y + l)), z.uniform(2.4, 3.6), z.uniform(-0.01, 0.01)))
    return stoff(eckig(pts), f[0], f[1], None, s, k, tief=f[2], innen=schnitte(st, f[2]) + schnitte([((a[0], a[1] - 7) if b > h else (a[0] - 7, a[1]), (a[0] + b * 0.16, a[1] - 7) if b > h else (a[0] - 7, a[1] + h * 0.16), 2.4, 0) for a, *_ in st[:2]], f[3]), dicht=0.5)


def hirnholz(x, y, r, seed=1, rx=1.0):
    """Schnittfläche eines Stammes: Rinde, zwei unruhige Jahresringe, ein Riss."""
    z = zufall(seed, x, y)
    rinde = weich(ellipse(x, y, r * rx, r, m=11, a=r * 0.05, seed=seed))
    holz = weich(ellipse(x - r * 0.03, y - r * 0.03, r * 0.8 * rx, r * 0.8, m=10, a=r * 0.05, seed=seed + 1))
    o = stoff(rinde, RINDE, RINDE2, None, r * 0.16, 1.0, dicht=0.3, roh=0) + stoff(holz, HIRN, HIRN2, None, r * 0.12, 0.6, dicht=0, roh=0)
    w = z.uniform(0, 6)
    for q, l in ((0.54, 4.6), (0.26, 5.2)):
        o += zug(rund(ellipse(x, y, r * q * rx, r * q, w, w + l, 9, a=r * 0.03, seed=seed)), 0.42, HIRN3)
        w += 2
    a = z.uniform(0, 6.3)
    return o + schnitte([((x, y), (x + math.cos(a) * r * 0.74 * rx, y + math.sin(a) * r * 0.74), 3, 0.05)], HIRN3)


def niete(x, y, r=8, f=(STAHL, STAHL2, STAHL_L)):
    d = weich(ellipse(x, y, r, r, m=8, a=r * 0.08))
    return stoff(d, f[0], f[1], None, r * 0.4, 0.5, innen=fl(weich(ellipse(x - r * 0.3, y - r * 0.35, r * 0.3, r * 0.26, m=6)), f[2]) if sichtbar(r * 0.3) else '', dicht=0, roh=0)


# --- Sitzen ----------------------------------------------------------------

def sessel(stoff_='rot', nr=None):
    """Kinosessel von hinten, Lehne mit zwei Spitzen, Nieten und Platznummer. 480 breit, 640 hoch."""
    f, f2, f3, f4 = STOFFE[stoff_]
    o = ''
    for x in (-1, 1):
        o += brett([(x * 200 - 34, -290), (x * 200 + 34, -288), (x * 196 + 30, -50), (x * 196 - 30, -52)], maser=1, seed=x + 3)
        o += stoff(eckig([(x * 108 - 30, -70), (x * 108 + 30, -70), (x * 108 + 24, 0), (x * 108 - 24, 0)]), EISEN, EISEN2, None, 7, 0.9, dicht=0)
    d = rund([(-162, -46), (-182, -170), (-198, -310), (-200, -450), (-212, -560), (-242, -642)]) + rund([(-242, -642), (-170, -604), (-92, -540), (0, -556), (92, -540), (170, -606), (242, -648)]).replace('M', 'L', 1)
    d += rund([(242, -648), (212, -562), (200, -450), (198, -310), (182, -170), (162, -46)]).replace('M', 'L', 1) + rund([(162, -46), (60, -28), (-60, -28), (-162, -46)]).replace('M', 'L', 1) + 'Z'
    i = fl(rund([(112, -680), (128, -480), (118, -200), (84, 10), (280, 10), (280, -680)], True), f2)
    for x in (-108, 0, 108):
        i += zug(rund([(x, -500), (x * 1.08, -330), (x * 1.0, -150)]), 0.62, f3)
        i += schnitte([((x - 26, -470), (x * 1.06 - 30, -300), 5, 0.02)], f4) if x < 100 else ''
    i += zug(rund([(-190, -128), (0, -104), (190, -128)]), 0.7, f3)
    i += schnitte([((-216, -596), (-190, -470), 5, 0.05), ((-178, -290), (-160, -170), 4, 0.02)], f4)
    o += stoff(d, f, f2, None, 16, tief=f3, innen=i, dicht=0.7)
    o += ''.join(niete(x, -508 + abs(x) * 0.1 - (18 if not x else 0), 12) for x in (-136, -68, 0, 68, 136))
    if nr:
        o += stoff(eckig([(-54, -400), (54, -402), (54, -304), (-54, -302)]), GOLD, GOLD2, None, 8, 0.8, dicht=0) + schrift(str(nr), 0, -326, 66, LINIE)
    return o


def hocker(f='wein'):
    """Barhocker mit Lederpolster, gedrechselten Beinen und Fußring. 300 breit, 580 hoch."""
    o = ''
    for x0, x1, h in ((40, 62, 1), (-40, -62, 1), (-92, -132, 0), (92, 132, 0)):
        d = weich([(x0 - 15, -480), (x0 + 15, -480), (x0 * 0.75 + x1 * 0.25 + 21, -370), (x0 * 0.5 + x1 * 0.5 + 14, -300), (x1 + 17, -120), (x1 + 11, 0), (x1 - 11, 0), (x1 - 17, -120), (x0 * 0.5 + x1 * 0.5 - 14, -300), (x0 * 0.75 + x1 * 0.25 - 21, -370)], 1, x0)
        o += stoff(d, HOLZ2 if h else HOLZ, HOLZ3 if h else HOLZ2, None, 9, 0.95, innen='' if h else schnitte([((x0 * 0.7 + x1 * 0.3 - 8, -360), (x1 - 6, -130), 4, 0)], HOLZ_L), dicht=0.4)
    _, ring = strang([(-118, -178), (-70, -156), (0, -148), (70, -156), (118, -178)], [17, 19, 20, 19, 17])
    o += stoff(rund(ring, True), STAHL, STAHL2, None, 5, 0.9, innen=schnitte([((-84, -163), (-10, -154), 3.4, -0.02)], STAHL_L), dicht=0)
    g = STOFFE[f]
    d = weich([(-146, -516), (-120, -548), (0, -562), (120, -548), (146, -516), (142, -478), (60, -462), (-60, -462), (-142, -478)], 1.5)
    o += stoff(d, g[0], g[1], None, 15, tief=g[2], innen=fl(weich(ellipse(-6, -524, 118, 26, m=14, a=2)), g[0]) + schnitte([((-104, -526), (-30, -544), 6, 0.05)], g[3]), dicht=0.6)
    return o + ''.join(niete(x, -484 + (1 - abs(x) / 130) * 12, 9, (GOLD, GOLD2, GOLD_L)) for x in (-112, -56, 0, 56, 112))


def bank():
    """Bank aus einem halbierten Stamm auf zwei Klötzen. 1240 breit, 340 hoch."""
    o = ''
    for x in (-390, 390):
        d = eckig([(x - 118, -190), (x + 118, -190), (x + 136, 0), (x - 136, 0)])
        o += stoff(d, RINDE, RINDE2, None, 16, innen=schnitte([((x - 88, -150), (x - 98, -40), 6), ((x + 92, -140), (x + 98, -60), 5)], RINDE2), dicht=0.4) + hirnholz(x, -84, 60, 4 if x < 0 else 9)
    d = weich([(-612, -300), (-622, -226), (-560, -162), (-420, -146), (-100, -136), (240, -142), (480, -150), (590, -176), (616, -236), (606, -300), (300, -310), (0, -306), (-300, -310)], 3)
    st = [((x, -262 + (x // 7) % 5 * 8), (x + 140, -250 + (x // 5) % 4 * 14), 6, 0.02) for x in (-540, -330, -60, 170, 400)]
    o += stoff(d, RINDE, RINDE2, None, 26, innen=schnitte(st, RINDE2) + schnitte([((-560, -230), (-470, -206), 5), ((60, -190), (170, -186), 5)], RINDE_L), dicht=0.5)
    oben = weich([(-628, -300), (-600, -342), (-300, -350), (100, -346), (420, -352), (596, -346), (620, -306), (560, -278), (200, -270), (-200, -272), (-560, -276)], 3, 2)
    st = [((-520, -318), (-150, -324), 5, 0.01), ((-60, -300), (300, -304), 5, -0.01), ((250, -328), (520, -322), 4.5, 0.01), ((-420, -296), (-240, -294), 4)]
    return o + stoff(oben, HIRN, HIRN2, None, 11, innen=schnitte(st, HIRN3) + zug(rund(ellipse(-130, -308, 34, 9, 0, 5.4, 10)), 0.5, HIRN3), dicht=0.4)


# --- Tische und Wand -------------------------------------------------------

def tischrund():
    """Runder Stammtisch mit gedrechseltem Fuß. 1340 breit, 620 hoch."""
    fuss = [(-96, -450), (-66, -380), (-60, -330), (-104, -270), (-116, -210), (-84, -150), (-92, -112), (-210, -58), (-312, 0), (-180, 2), (-70, -34), (0, -42), (70, -34), (180, 2), (312, 0), (210, -58), (92, -112), (84, -150), (116, -210), (104, -270), (60, -330), (66, -380), (96, -450)]
    i = schnitte([((-52, -430), (-40, -350), 7), ((-84, -250), (-80, -180), 8, -0.05), ((-190, -52), (-90, -98), 7, 0.05)], HOLZ_L) + schnitte([((30, -440), (24, -340), 6), ((50, -270), (56, -170), 8, 0.05), ((90, -90), (200, -40), 6, 0.05)], HOLZ3)
    o = stoff(weich(fuss, 1.5), HOLZ, HOLZ2, None, 22, tief=HOLZ3, innen=i, dicht=0.4)
    o += ''.join(zug(rund([(-w, y), (0, y + 12), (w, y)]), 0.7) for y, w in ((-372, 66), (-146, 84)))
    rand = eckig([(-664, -500)] + ellipse(0, -500, 664, 112, 0, math.pi, 24)[::-1] + [(664, -500)] + [(x, y + 38) for x, y in ellipse(0, -500, 660, 112, 0, math.pi, 24)])
    o += stoff(rand, HOLZ2, HOLZ3, None, 10, 1.1, dicht=0.4)
    platte = weich(ellipse(0, -500, 664, 112, m=30, a=2))
    i = ''
    for x0, x1, y, w in ((-500, -60, -548, 6), (-560, -250, -500, 7), (-120, 380, -520, 7), (120, 520, -470, 7), (-420, 40, -446, 6), (200, 470, -560, 5)):
        i += schnitte([((x0, y), (x1, y + 6), w, 0.012)], HOLZ2)
    i += schnitte([((-470, -532), (-240, -560), 6, 0.03), ((-560, -474), (-430, -448), 5, -0.03)], HOLZ_L) + zug(rund(ellipse(-150, -484, 54, 11, 0.4, 5.6, 10)), 0.6, HOLZ3)
    return o + stoff(platte, HOLZ, HOLZ2, None, 13, 1.1, innen=i, dicht=0.4)


def brettwand():
    """Schwarzes Brett aus Kork mit Holzrahmen und sechs Zetteln, Nullpunkt = Mitte. 760 × 560."""
    kork, kork2 = '#94683C', '#6C4826'
    o = stoff(eckig([(-340, -240), (340, -240), (340, 240), (-340, 240)]), kork, kork2, None, 22, 0.6, innen=punkte('', (-330, -230, 660, 460), 60, (4, 8), kork2, 4), dicht=0.4)
    for j, p in enumerate((((-384, -284), (384, -286), (346, -240), (-344, -238)), ((346, -240), (384, -286), (386, 284), (344, 238)), ((-344, 240), (344, 238), (386, 284), (-384, 284)), ((-384, -284), (-344, -238), (-344, 240), (-384, 284)))):
        o += brett(list(p), maser=1, seed=j + 1, s=9)
    zettel = [(-318, -224, 180, 226, PAPIER, -3), (-96, -210, 196, 146, PAPIER2, 3), (146, -224, 172, 218, '#7E2430', 2), (-300, 48, 210, 160, PAPIER2, 2),
              (-46, -20, 158, 226, PAPIER, -2), (154, 40, 172, 170, PAPIER2, -4)]
    for k, (x, y, b, h, f, w) in enumerate(zettel):
        f2 = '#541520' if k == 2 else '#8D8164' if f == PAPIER2 else PAPIER2
        ecke = eckig([(x + b - 34, y + h), (x + b, y + h - 34), (x + b - 30, y + h - 28)])
        d = eckig(zitter([(x, y), (x + b, y - 2), (x + b, y + h - 34), (x + b - 34, y + h), (x + 2, y + h + 2)], 2, k))
        i = '' if k == 2 else schnitte([((x + 26, y + h * t), (x + b - 36 - 30 * j % 48, y + h * t + 2), 4.5, 0.004) for j, t in enumerate((0.42, 0.6, 0.78))], '#4A4636')
        blatt = stoff(d, f, f2, None, 7, 0.7, innen=i, dicht=0.2) + fl(ecke, f2) + zug(ecke, 0.45) + (m.monogramm(PAPIER_L, x + b / 2, y + h * 0.55, 104) if k == 2 else '')
        blatt += niete(x + b / 2, y + 20, 13, ('#C62A3C', '#861523', '#F2A09A'))
        o += f'<g transform="rotate({w} {n(x + b / 2)} {n(y + h / 2)})">' + rege('pendeln', blatt, k * 1.7, um=(x + b / 2, y + 20), grad=1.4, name='zettel') + '</g>'
    return o


# --- Licht und Feuer -------------------------------------------------------

def tropfkerze(h=230, an=True, b=70, v=0.0):
    """Tropfkerze mit Wachsnasen; v = Versatz der Flamme in Sekunden."""
    r = b / 2
    w, w2, w3, wl = '#CFC29A', '#9F9169', '#6F6343', '#EFE6C6'
    d = weich([(-r, 0), (-r - 3, -h * 0.4), (-r - 12, -h * 0.52), (-r - 9, -h * 0.68), (-r + 2, -h * 0.8), (-r + 4, -h), (-r * 0.2, -h - 9), (r * 0.5, -h - 2), (r - 3, -h + 6), (r + 3, -h * 0.72), (r + 13, -h * 0.5), (r + 11, -h * 0.36), (r + 1, -h * 0.26), (r + 2, 0), (0, 5)], 1, h)
    i = schnitte([((-r * 0.5, -h * 0.9), (-r * 0.56, -h * 0.35), max(3, b * 0.06), 0.02)], wl) + zug(rund([(r * 0.3, -h + 4), (r * 0.12, -h * 0.72), (r * 0.42, -h * 0.55), (r * 0.36, -h * 0.4)]), 0.5, w3)
    o = zug(rund([(0, -h - 2), (3, -h - 18), (1, -h - 34)]), 1.0) + stoff(d, w, w2, None, b * 0.16, 0.95, tief=w3, innen=i, dicht=0.4)
    if an:
        y = -h - 26
        k = b / 70
        flamme = weich([(-26 * k, y), (-30 * k, y - 34 * k), (-10 * k, y - 78 * k), (6 * k, y - 136 * k), (14 * k, y - 92 * k), (33 * k, y - 46 * k), (30 * k, y - 8 * k), (4 * k, y + 8 * k)], 1)
        kern = weich([(-13 * k, y - 2), (-14 * k, y - 26 * k), (2 * k, y - 70 * k), (17 * k, y - 30 * k), (15 * k, y - 4 * k), (2 * k, y + 3 * k)], 1)
        o += rege('flackern', fl(flamme, FEUER) + fl(weich([(-19 * k, y), (-21 * k, y - 32 * k), (3 * k, y - 104 * k), (24 * k, y - 42 * k), (22 * k, y - 6 * k), (3 * k, y + 5 * k)], 1), FEUER_L) + fl(kern, GELB) + zug(flamme, 0.7), v, name='flamme')
    return o


def leuchter(an=True):
    """Kronleuchter aus Geweihstangen, Nullpunkt = Aufhängung. 1240 breit, 620 hoch. Die Kerzen setzt moebel.py."""
    o = ''
    for j in range(7):
        y = 22 + j * 50
        o += zug(rund(ellipse(0, y, 24 if j % 2 else 11, 32, 0, 6.1, 12)), 1.5) + zug(rund(ellipse(0, y, 24 if j % 2 else 11, 32, 0, 6.1, 12)), 0.6, EISEN_L)
    for s in (-1, 1):
        for pts, b in (([(s * 200, 486), (s * 268, 390), (s * 250, 264)], [40, 34, 6]), ([(s * 368, 442), (s * 490, 434), (s * 606, 352)], [40, 28, 6]), ([(s * 96, 456), (s * 160, 536), (s * 258, 586)], [40, 28, 6]),
                       ([(0, 428), (s * 110, 478), (s * 210, 490), (s * 392, 424), (s * 470, 340), (s * 514, 230)], [56, 56, 54, 46, 34, 6])):
            _, d = strang(pts, b)
            o += geweihstueck(d, pts, s)
    return o + niete(0, 430, 42, (EISEN, EISEN2, EISEN_L))


HORN, HORN2, HORN3, HORN_L = '#8F8161', '#655A41', '#443B29', '#CBBE98'


def geweihstueck(d, pts, s=1):
    q = glatt(pts, 6)
    i = schnitte([((q[1][0] - 8, q[1][1] - 6), (q[len(q) // 2][0] - 6, q[len(q) // 2][1] - 6), 4.5, 0)], HORN_L)
    if len(q) > 14:
        i += schnitte([((q[4][0] + 6, q[4][1] + 9), (q[10][0] + 6, q[10][1] + 9), 4, 0), ((q[12][0], q[12][1] + 6), (q[-6][0] + 4, q[-6][1] + 4), 3, 0)], HORN3)
    return stoff(rund(d, True), HORN, HORN2, None, 9, 0.95, innen=i, dicht=0.4)


def fratze():
    """Freundliches Fantasiewesen auf dem Schild: drei verschieden große Augen, schiefes breites Maul. Kein Tier, kein Mensch."""
    zunge, tief = STOFFE['rot'][3], STOFFE['rot'][0]
    fell, fell3 = STOFFE['petrol'][0], STOFFE['petrol'][2]
    # Maul über die ganze Breite, schief, mit vier ungleichen Zähnen und heraushängender Zunge
    maul = weich([(-134, -178), (-70, -146), (0, -140), (70, -158), (138, -206), (122, -126), (66, -72), (-10, -56), (-84, -92)], 1.5, 4)
    o = stoff(maul, fell3, fell3, None, 4, 0.85, dicht=0)
    o += stoff(weich([(-6, -86), (58, -104), (80, -64), (66, -18), (32, -10), (2, -34)], 1.5, 5), zunge, tief, None, 9, 0.7, innen=schnitte([((34, -90), (36, -38), 5)], tief), dicht=0)
    for q in ([(-104, -164), (-72, -148), (-84, -112)], [(-50, -146), (-14, -142), (-20, -104), (-44, -108)], [(34, -150), (62, -156), (54, -122)], [(82, -164), (116, -188), (110, -140), (92, -134)]):
        o += stoff(eckig(q), PAPIER, PAPIER2, None, 6, 0.65, dicht=0)
    # Augen: groß links, klein und müde rechts, das dritte sitzt oben und schaut weg
    for x, y, rx, ry, px, py, lid in ((-66, -252, 62, 64, 20, 18, 0.0), (82, -258, 44, 42, -12, 10, 0.55), (28, -360, 32, 32, 10, -10, 0.0)):
        innen = fl(weich(ellipse(x + px, y + py, rx * 0.32, ry * 0.36, m=10)), LINIE)
        if lid:
            innen += fl(eckig([(x - rx - 9, y - ry - 9), (x + rx + 9, y - ry - 9), (x + rx + 9, y - ry * 0.35), (x - rx - 9, y + ry * 0.05)]), fell)
        o += stoff(weich(ellipse(x, y, rx, ry, m=12), 1.5, 7), PAPIER, PAPIER2, None, 9, 0.85, innen=innen, dicht=0)
        if lid:
            o += zug(f'M{x - rx} {y + ry * 0.02:.0f}L{x + rx} {y - ry * 0.35:.0f}', 0.7)
    return o


def geweihschild(hoerer=True):
    """Geweih auf einem Schild mit aufgemaltem Fantasiegesicht und Kopfhörern, Nullpunkt = Schildspitze unten. 1460 breit, 900 hoch."""
    o = ''
    for s in (-1, 1):
        haupt = [(s * 84, -388), (s * 160, -470), (s * 300, -500), (s * 440, -540), (s * 560, -640), (s * 640, -760), (s * 700, -880)]
        for pts, b in (([(s * 150, -462), (s * 118, -560), (s * 84, -660)], [42, 34, 6]), ([(s * 268, -494), (s * 262, -620), (s * 212, -760)], [42, 34, 6]), ([(s * 440, -540), (s * 462, -680), (s * 436, -820)], [42, 34, 6]),
                       ([(s * 560, -636), (s * 630, -640), (s * 716, -700)], [36, 28, 6]), (haupt, [58, 56, 54, 50, 42, 30, 6])):
            _, d = strang(pts, b)
            o += geweihstueck(d, pts, s)
    schild = weich([(0, 0), (-96, -58), (-160, -170), (-176, -300), (-150, -412), (-90, -396), (0, -440), (90, -396), (150, -412), (176, -300), (160, -170), (96, -58)], 2)
    f = STOFFE['petrol']
    i = schnitte([((-140, -330), (-126, -200), 6, 0.03), ((-96, -372), (-70, -344), 6, 0.02), ((120, -372), (104, -330), 6, -0.02), ((-104, -76), (-70, -56), 5, 0.02)], f[3])
    o += stoff(schild, f[0], f[1], None, 18, tief=f[2], innen=i, dicht=0.5) + maske(schild, fratze())
    if hoerer:
        f = STOFFE['rot']
        _, b = strang([(-204, -240), (-206, -360), (-130, -470), (0, -500), (130, -470), (206, -360), (204, -240)], [26, 30, 34, 36, 34, 30, 26])
        k = stoff(rund(b, True), f[0], f[1], None, 9, 0.95, innen=schnitte([((-160, -430), (-50, -494), 5, 0.06)], f[3]), dicht=0.3)
        for x in (-1, 1):
            k += stoff(weich([(x * 164, -312), (x * 238, -318), (x * 254, -230), (x * 238, -146), (x * 164, -150), (x * 156, -230)], 1.5, x + 2), f[0], f[1], None, 11, tief=f[2], innen=schnitte([((x * 200 - 28, -290), (x * 200 - 30, -200), 5)], f[3]), dicht=0.4)
        o += rege('pendeln', k, um=(0, -430), grad=2, name='kopfhörer')
    return o


def lampe(an=True):
    """Lavalampe als Wandleuchte. 200 breit, 600 hoch, Nullpunkt = Halter unten."""
    glas = weich([(-88, -112), (-108, -190), (-104, -290), (-78, -420), (-54, -520), (54, -520), (78, -420), (104, -290), (108, -190), (88, -112)], 1)
    innen = fl(glas, '#E9A92F' if an else '#8D7B4A') + fl(weich([(40, -540), (62, -400), (74, -240), (50, -100), (140, -100), (140, -540)], 2), FEUER if an else '#6F603A')
    innen += nur_bewegt(rege('schweben', fl(weich(ellipse(62, -170, 17, 18, m=9, a=2)), GLUT), 1, d=6, h=168, name='tropfen'))
    sockel = weich([(-140, -80), (-116, -170), (-72, -178), (-38, -224), (-26, -262), (18, -268), (44, -232), (50, -190), (90, -172), (140, -80)], 2)
    innen += stoff(sockel, GLUT, GLUT2, None, 11, 0.7, dicht=0, roh=0)
    innen += rege('schweben', stoff(weich([(-18, -364), (30, -340), (42, -296), (-4, -280), (-46, -310)], 2), GLUT, GLUT2, None, 9, 0.7, dicht=0, roh=0), d=12, h=36, name='lava')
    innen += rege('tauchen', stoff(weich(ellipse(12, -442, 25, 27, m=10, a=2)), FEUER, GLUT, None, 6, 0.6, dicht=0, roh=0), 2, h=52, name='tropfen')
    innen += fl(weich([(-82, -200), (-70, -330), (-46, -470), (-36, -470), (-54, -330), (-64, -200)], 1), mischton('#E9A92F' if an else '#8D7B4A', GELB, 0.75))
    o = maske(glas, innen) + zug(glas)
    for d in (weich([(-60, -512), (60, -512), (42, -592), (0, -600), (-44, -590)], 1), eckig([(-98, -112), (98, -112), (66, 0), (-62, 0)])):
        o += stoff(d, STAHL, STAHL2, None, 12, tief='#38403F', innen=schnitte([((-44, -580), (-52, -526), 5), ((-78, -100), (-54, -14), 6)], STAHL_L), dicht=0.4)
    return o


def flammen():
    """Lagerfeuer ohne Holz in drei Lagen. 460 breit, 480 hoch."""
    def zunge(pts, f, k=0, v=0.0, d=None, s=1):
        q = weich(pts, 2.5, s)
        return rege('flackern', fl(q, f) + (zug(q, 1.1) if k else ''), v, name='flammen', **({'d': d} if d else {}))
    o = zunge([(-186, 0), (-226, -84), (-206, -170), (-172, -232), (-166, -318), (-128, -270), (-104, -204), (-84, -262), (-44, -350), (14, -400), (30, -486), (76, -392), (92, -300), (100, -240), (134, -276), (148, -350), (188, -270), (214, -170), (212, -80), (176, 0), (0, 10)], GLUT, 1, 0, s=3)
    o += zunge([(-146, -4), (-172, -80), (-146, -154), (-120, -206), (-88, -160), (-62, -114), (-36, -190), (12, -268), (32, -318), (62, -232), (74, -138), (104, -168), (122, -204), (152, -130), (150, -60), (118, -4), (0, 4)], FEUER, 0, 0.6, s=4)
    o += zunge([(-90, -6), (-104, -56), (-74, -100), (-50, -128), (-26, -84), (-8, -116), (14, -178), (38, -110), (50, -62), (70, -88), (88, -48), (74, -6), (0, 0)], FEUER_L, 0, 1.1, 1, s=5)
    o += zunge([(-40, -6), (-44, -36), (-16, -60), (8, -92), (26, -40), (34, -6), (0, -2)], GELB, 0, 0.3, 1, s=6)
    f = ((-120, -336, 0), (16, -384, 1.2), (120, -320, 2.1), (-48, -296, 2.9), (72, -400, 3.4))
    return o + nur_bewegt(''.join(rege('steigen', fl(eckig([(x, y - 14), (x + 8, y), (x + 1, y + 16), (x - 7, y + 2)]), FEUER_L), v, d=4, h=216, x=36, name='funken') for x, y, v in f))


def ofen():
    """Kachelofen in Form des Vulkans mit Feuerklappe und Ofenbank. 1400 breit, 2680 hoch mit Rohr."""
    f, f2, f3, fh = '#2E5A60', '#1D3D43', '#11282C', '#6E9A98'
    o = rohr([(0, -1500), (2, -2100), (0, -2690)], 172, (STAHL, STAHL2, STAHL_L), 1.1, 3)
    d = rund([(-516, -270), (-476, -700), (-366, -1080), (-262, -1340), (-206, -1536)]) + rund([(-206, -1536), (-80, -1560), (70, -1536), (196, -1560)]).replace('M', 'L', 1) + rund([(196, -1560), (254, -1330), (374, -1050), (478, -680), (524, -270)]).replace('M', 'L', 1) + 'Z'
    i = fl(rund([(120, -1600), (190, -1240), (300, -820), (300, -240), (640, -240), (640, -1600)], True), f2)
    z = zufall(8)
    reihen = (-480, -700, -920, -1140, -1330)
    for r, y in enumerate(reihen):
        i += zug(rund([(-560, y + z.uniform(-8, 8)), (0, y + 16 + z.uniform(-8, 8)), (560, y + z.uniform(-8, 8))]), 1.0)
        oben = (reihen + (-1500,))[r + 1] if r < 4 else -1500
        for x in range(-470 + (r % 2) * 130, 560, 262):
            i += zug(rund([(x, y), (x + z.uniform(-10, 10), (y + oben) / 2), (x + z.uniform(-6, 6), oben)]), 0.9)
            if (x // 131 + r) % 3 == 0 and x < 240:
                i += schnitte([((x + 34, oben + 44), (x + 130, oben + 38), 9, 0.02), ((x + 32, oben + 60), (x + 30, oben + 130), 7, 0.02)], fh)
    o += stoff(d, f, f2, None, 34, 1.4, tief=f3, innen=i, dicht=0.3)
    # Der Guss läuft vorn über den Kraterrand, dort bleibt die Kante offen
    lava = weich([(-210, -1540), (-90, -1566), (60, -1548), (200, -1566), (232, -1430), (262, -1290), (226, -1262), (186, -1350), (150, -1390), (112, -1240), (70, -1170), (32, -1250), (0, -1350), (-44, -1300), (-70, -1200), (-112, -1180), (-140, -1290), (-172, -1350), (-226, -1262), (-262, -1290), (-236, -1420)], 5)
    o += stoff(lava, GLUT, GLUT2, None, 20, 1.2, innen=schnitte([((-150, -1500), (-190, -1340), 16, 0.03), ((-40, -1500), (-90, -1250), 18, -0.02), ((60, -1500), (68, -1230), 18), ((160, -1500), (214, -1330), 14, -0.04)], FEUER_L), dicht=0.2)
    o += nur_bewegt(rege('glimmen', schnitte([((-90, -1520), (-110, -1260), 22, 0.02), ((90, -1520), (84, -1230), 22)], FEUER), name='glut'))
    # Feuerklappe mit gemauertem Bogen
    def bogen(b, h, y0=-396):
        return [(-b, y0), (-b, y0 - h * 0.5)] + [(-math.cos(w) * b, y0 - h * 0.5 - math.sin(w) * h * 0.5) for w in (j / 10 * math.pi for j in range(1, 10))] + [(b, y0 - h * 0.5), (b, y0)]
    aussen, tuer = eckig(bogen(262, 500)), eckig(bogen(190, 400))
    o += stoff(aussen, STAHL, STAHL2, None, 16, 1.2, dicht=0)
    for j in range(1, 8):
        w = j / 8 * math.pi
        o += zug(f'M{n(-math.cos(w) * 194)} {n(-596 - math.sin(w) * 204)}L{n(-math.cos(w) * 258)} {n(-646 - math.sin(w) * 246)}', 0.8)
    o += fl(tuer, '#3A130C') + maske(tuer, f'<g transform="translate(0 -400) scale(.86)">{flammen()}</g>') + zug(tuer, 1.1)
    o += stoff(eckig([(-600, -194), (608, -194), (590, 0), (-584, 0)]), f2, f3, None, 20, 1.2, innen=''.join(zug(rund([(x, -190), (x + 5, 0)]), 0.9) for x in (-360, -110, 140, 390)), dicht=0.3)
    return o + brett([(-680, -302), (684, -302), (700, -190), (-692, -190)], maser=3, s=20, k=1.3)


# --- Holz, Schilder, Bad ---------------------------------------------------

def scheite():
    """Gestapeltes Brennholz: runde Stämme und gespaltene Scheite. 960 breit, 560 hoch."""
    z = zufall(5)
    o = ''
    for r, anz in enumerate((5, 5, 4)):
        for i in range(anz):
            x, y = -370 + i * 186 + (r % 2) * 44 + (98 if r == 2 else 0) + z.uniform(-10, 10), -92 - r * 160
            if (i + r * 2) % 4 == 2:  # gespalten: Viertelstück
                w = z.uniform(-0.25, 0.25)
                q = [(x + math.cos(w + a) * l, y + 14 + math.sin(w + a) * l) for a, l in ((2.6, 104), (3.5, 92), (4.2, 88), (4.9, 90), (5.7, 94), (0.5, 104))]
                o += stoff(weich(q, 2, i), RINDE, RINDE2, None, 14, 1.0, dicht=0.3)
                q = [(x + (a - x) * 0.82, y + 12 + (b - y - 14) * 0.8) for a, b in q]
                o += stoff(eckig(q), HIRN, HIRN2, None, 11, 0.6, innen=schnitte([((x - 40, y + 24), (x - 20, y - 46), 4.5, 0.05), ((x + 6, y + 28), (x + 16, y - 54), 4.5, 0.03), ((x + 44, y + 26), (x + 50, y - 20), 4)], HIRN3), dicht=0)
            else:
                o += hirnholz(x, y, 92 + z.uniform(-5, 6), i + r * 7)
    return o


def haltestelle():
    """Haltestellenmast mit H und Notenfahrplan. 380 breit, 1600 hoch."""
    g, g2 = '#002808', '#001503'
    o = rohr([(2, 0), (0, -700), (4, -1330)], 38) + stoff(weich([(-110, 0), (-78, -52), (0, -62), (78, -52), (110, 0), (0, 10)], 2), EISEN, EISEN2, None, 12, dicht=0)
    scheibe = weich(ellipse(0, -1408, 184, 184, m=26, a=3))
    ring = weich(ellipse(0, -1408, 146, 146, m=24, a=3))
    o += stoff(scheibe, g, g2, None, 16, 1.1, dicht=0) + fl(ring, '#E9B628') + maske(ring, fl(weich([(40, -1570), (110, -1440), (60, -1260), (190, -1250), (190, -1570)], 3), '#BE9120')) + zug(ring, 0.7) + schrift('H', 2, -1322, 244, g)
    d = eckig([(-146, -1082), (146, -1084), (144, -664), (-144, -662)])
    kopf = eckig([(-146, -1082), (146, -1084), (146, -1002), (-146, -1000)])
    i = fl(kopf, g) + zug('M-146 -1000L146 -1002', 0.7) + schrift('Fahrplan', 0, -1022, 58, '#E9B628')
    i += ''.join(zug(rund([(-116, -956 + j * 36), (116, -957 + j * 36)]), 0.4, '#5B5742') for j in range(5))
    for x, y in ((-72, -846), (4, -900), (78, -864)):
        i += fl(weich(ellipse(x, y, 24, 18, m=9, a=1)), LINIE) + zug(f'M{x + 22} {y}L{x + 23} {y - 84}', 0.8)
    i += schnitte([((-106, -756), (90, -758), 6, 0), ((-106, -720), (30, -722), 6, 0)], '#5B5742')
    return o + stoff(d, PAPIER, PAPIER2, None, 12, 1.0, innen=i, dicht=0)


def mikro():
    """Mikrofon auf Stativ mit Kabel. 260 breit, 760 hoch."""
    o = stoff(weich([(-112, -4), (-104, -30), (0, -46), (104, -30), (112, -4), (0, 14)], 1), EISEN, EISEN2, None, 9, innen=schnitte([((-84, -24), (-20, -36), 4.5, 0.02)], EISEN_L), dicht=0)
    kabel = rund([(-58, -628), (-104, -520), (-40, -380), (30, -250), (14, -120), (60, -20), (150, 0)])
    o += rohr([(0, -30), (1, -320), (0, -610)], 21) + stoff(weich([(-17, -330), (17, -330), (15, -286), (-15, -286)], 1), EISEN, EISEN2, None, 5, 0.8, dicht=0)
    o += zug(kabel, 1.7) + zug(kabel, 0.5, EISEN_L)
    griff = eckig(band([(-6, -596), (-40, -640), (-62, -668)], [30, 34, 44]))
    o += stoff(griff, EISEN, EISEN2, None, 7, innen=schnitte([((-18, -604), (-58, -656), 3.6)], EISEN_L), dicht=0)
    korb = weich(ellipse(-84, -700, 56, 56, m=16, a=1.5))
    gitter = ''.join(zug(f'M{n(-140 + j * 30)} -760L{n(-90 + j * 30)} -640', 0.42) + zug(f'M{n(-150)} {n(-740 + j * 30)}L-20 {n(-762 + j * 30)}', 0.42) for j in range(4))
    return o + stoff(korb, STAHL, STAHL2, None, 15, tief='#38403F', innen=gitter + schnitte([((-120, -716), (-96, -740), 7, 0.1)], STAHL_L), dicht=0) + zug(rund([(-110, -652), (-74, -648), (-40, -672)]), 1.3)


def wanne():
    """Freistehende Wanne mit Löwenfüßen und abgeplatzter Emaille. 980 breit, 640 hoch."""
    e, e2, e3, el = '#C9CABB', '#98A096', '#6A726B', '#ECEBDC'
    o = ''
    for s in (-1, 1):
        d = weich([(s * 236, -130), (s * 330, -124), (s * 366, -84), (s * 338, -40), (s * 372, -14), (s * 366, 4), (s * 270, 4), (s * 262, -20), (s * 286, -56), (s * 262, -88), (s * 216, -96)], 1.5, s + 4)
        o += stoff(d, GOLD, GOLD2, None, 11, innen=schnitte([((s * 280 - 16, -114), (s * 330 - 16, -92), 4.5, 0.05)], GOLD_L), dicht=0.3)
    _, hahn = strang([(334, -420), (336, -520), (322, -574), (268, -580)], [44, 42, 42, 50])
    o += stoff(rund(hahn, True), GOLD, GOLD2, None, 11, innen=schnitte([((324, -440), (324, -530), 4.5)], GOLD_L), dicht=0) + stoff(eckig([(312, -612), (406, -618), (408, -588), (314, -584)]), GOLD, GOLD2, None, 7, 0.9, dicht=0)
    d = weich([(-440, -390), (-420, -260), (-360, -150), (-262, -92), (-90, -66), (90, -66), (262, -92), (360, -150), (420, -260), (440, -390), (0, -372)], 2)
    i = fl(weich([(250, -420), (270, -250), (190, -120), (60, -40), (480, -40), (480, -420)], 3), e2) + schnitte([((-376, -330), (-300, -166), 10, -0.08), ((-330, -330), (-296, -240), 6, -0.05)], el)
    for x, y, q in ((-190, -196, 26), (40, -120, 20), (286, -250, 24), (120, -300, 14)):
        p = zitter(ellipse(x, y, q * 1.3, q, m=8), q * 0.3, x)
        i += fl(eckig([(a + (a - x) * 0.32, b + (b - y) * 0.32) for a, b in p]), e3) + fl(eckig(p), '#3B3632')
    o += stoff(d, e, e2, None, 24, 1.1, tief=e3, innen=i, dicht=0.6)
    rand = weich([(-478, -428), (-300, -412), (0, -404), (300, -412), (478, -428), (496, -396), (462, -362), (200, -346), (0, -342), (-200, -346), (-462, -362), (-496, -396)], 2)
    return o + stoff(rand, el, e2, None, 12, 1.05, innen=schnitte([((-420, -378), (-200, -364), 5, -0.02)], '#FFFDF2'), dicht=0)


GLAS = dict(petrol=('#1F5058', '#12343A', '#78ABA8'), braun=('#6B4320', '#432811', '#B98B53'), gruen=('#35582F', '#203A1E', '#84A575'), rot=('#7A2531', '#4C131D', '#BD6B70'),
            klar=('#A9A78F', '#7C7A66', '#E2DFC8'), schwarz=('#23292B', '#141819', '#69757A'), bernstein=('#B9571C', '#7E3611', '#EBA35A'), rum=('#51301A', '#31190B', '#9A6C42'))
FLASCHE = (([(-48, 0), (-54, -80), (-50, -170), (-26, -220), (-21, -304), (21, -304), (26, -220), (50, -170), (54, -80), (48, 0)], -304),
           ([(-52, 0), (-70, -56), (-62, -130), (-34, -176), (-20, -210), (-20, -274), (20, -274), (20, -210), (34, -176), (62, -130), (70, -56), (52, 0)], -274),
           ([(-40, 0), (-44, -120), (-44, -226), (-20, -262), (-17, -344), (17, -344), (20, -262), (44, -226), (44, -120), (40, 0)], -344))


ETIKETT = dict(petrol='#A67A22', braun='#7E2430', gruen='#7E2430', rot='#B58A2C', klar='#2E5A4C', schwarz='#A67A22', bernstein='#35582F', rum='#A67A22')


# Glas über dem Füllstand, zwischen Grundton und Licht
GLAS_LUFT = {f: "#%02X%02X%02X" % tuple(round(int(g[i:i + 2], 16) * 0.7 + int(l[i:i + 2], 16) * 0.3) for i in (1, 3, 5)) for f, (g, _, l) in GLAS.items()}


def glasflasche(f='petrol', form=0):
    """Flasche mit Füllstand, Etikett, Halsring und Korken. 110 breit, 280 bis 350 hoch."""
    pts, oben = FLASCHE[form]
    g, g2, gl = GLAS[f]
    d = rund(pts, True) if form != 2 else weich(pts, 0.4, form)
    b, hals, schulter = abs(pts[2][0]), abs(pts[4][0]), pts[3][1]
    # Korken steckt im Hals, davor der verdickte Rand der Mündung
    o = stoff(eckig([(-12, oben - 24), (13, oben - 25), (14, oben + 4), (-13, oben + 4)]), GOLD, GOLD2, None, 4, 0.5, innen=schnitte([((-6, oben - 18), (2, oben - 18), 2, 0), ((-2, oben - 11), (8, oben - 12), 2, 0)], GOLD2), dicht=0)
    # Glas: Luft über dem Füllstand heller, Lichtkante links, Spiegelung rechts, dicker Boden
    spiegel = schulter + 26
    i = fl(eckig([(-90, oben - 10), (90, oben - 10), (90, spiegel - 2), (-90, spiegel + 3)]), GLAS_LUFT[f])
    i += fl(eckig([(b * 0.56, spiegel), (90, spiegel), (90, 6), (b * 0.62, 6), (b * 0.7, -70)]), g2)
    i += fl(eckig([(-90, -11), (90, -13), (90, 8), (-90, 8)]), g2) + schnitte([((-b * 0.6, -7), (b * 0.2, -8), 3, 0.02)], gl)
    i += schnitte([((-90 + 90 - b * 0.99, spiegel + 1), (b * 0.99, spiegel - 1), 2.6, 0.015)], gl)
    i += schnitte([((-b * 0.74, spiegel + 22), (-b * 0.76, -26), 7, 0.01), ((-b * 0.52, spiegel + 30), (-b * 0.53, -134), 3, 0), ((b * 0.82, -128), (b * 0.8, -40), 3.4, 0)], gl)
    i += schnitte([((-hals * 0.52, oben + 26), (-hals * 0.5, schulter - 10), 4.6, 0.02), ((-hals * 0.6, schulter + 2), (-b * 0.66, spiegel + 12), 4, -0.12)], gl)
    o += stoff(d, g, g2, None, 6, 0.55, innen=i, dicht=0, roh=0)
    o += stoff(eckig([(-hals - 3, oben - 3), (hals + 3, oben - 4), (hals + 3, oben + 11), (-hals - 3, oben + 12)]), g, g2, None, 4, 0.5, innen=schnitte([((-hals * 0.7, oben + 4), (hals * 0.1, oben + 3), 3, 0)], gl), dicht=0, roh=0)
    # Etikett liegt um die Rundung: Ober- und Unterkante gebogen, rechts im Schatten
    farbe, e = ETIKETT[f], b * 0.93
    schild = rund([(-e, -126), (0, -119), (e, -126), (e * 1.01, -90), (e, -54), (0, -46), (-e, -54), (-e * 1.01, -90)], True)
    i = fl(eckig([(e * 0.62, -140), (90, -140), (90, -30), (e * 0.62, -30)]), PAPIER2)
    i += fl(eckig([(-90, -64), (0, -57), (90, -64), (90, -30), (-90, -30)]), farbe) + zug(rund([(-e, -112), (0, -105), (e, -112)]), 0.2, farbe)
    i += fl(weich(ellipse(0, -87, 11, 11, m=9, a=0.6)), farbe) + schnitte([((-5, -89), (4, -91), 3, 0.05)], PAPIER)
    i += schnitte([((-e * 0.7, -88), (-e * 0.34, -86), 2.6, 0), ((e * 0.34, -86), (e * 0.7, -88), 2.6, 0), ((-e * 0.6, -79), (-e * 0.36, -78), 2, 0), ((e * 0.36, -78), (e * 0.6, -79), 2, 0)], '#5B5742')
    return o + stoff(schild, PAPIER, PAPIER2, None, 3, 0.42, innen=i, dicht=0, roh=0)


def staender():
    """Hölzerner Ständer mit Fuß, Mast, Querarm und Knauf. 280 breit, 600 hoch."""
    o = rohr([(0, -30), (1, -300), (0, -572)], 30, (HOLZ, HOLZ2, HOLZ_L))
    o += brett([(-138, -538), (138, -544), (140, -512), (-140, -508)], maser=1, s=7) + stoff(weich([(-138, -4), (-128, -34), (-60, -48), (60, -48), (128, -34), (138, -4), (0, 8)], 1), HOLZ2, HOLZ3, None, 9, innen=schnitte([((-100, -28), (-20, -38), 4.5, 0.01)], HOLZ_L), dicht=0.3)
    return o + niete(0, -588, 26, (GOLD, GOLD2, GOLD_L))


def werktisch():
    """Langer Holztisch für Brote, Platte bei -344. 1640 breit."""
    o = brett([(-690, -136), (690, -142), (690, -100), (-690, -96)], (HOLZ2, HOLZ3, HOLZ3, HOLZ), maser=1)
    for x in (-704, 704):
        o += brett([(x - 32, -300), (x + 32, -300), (x * 1.03 + 26, 0), (x * 1.03 - 26, 0)], maser=1, seed=int(x) % 7)
    o += brett([(-800, -276), (800, -278), (796, -226), (-796, -224)], (HOLZ2, HOLZ3, HOLZ3, HOLZ), maser=1, seed=5)
    return o + brett([(-820, -350), (820, -356), (828, -268), (-826, -262)], maser=3, s=15, k=1.1, seed=6)
