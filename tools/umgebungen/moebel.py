"""Einrichtung und Kleinteile der Gemeinschaftsräume. Nullpunkt = Standpunkt (unten Mitte) oder Aufhängung."""

import math

from bewegung import lebt, nur_bewegt, rege
from freihand import bogen_d, eck, eck_d, kasten, schrift, stab, strich
from motive import BLUT, BLUT2, EISEN, CI_GOLD, CI_GRUEN, KNOCHEN, anarchie, bus, dampffahne, distel, funken, geweih, kerze, logo, plektrum, regenbogenflagge, riss, spiegelplektrum, spitz
from objekte import DUNKEL, GLUT, GOLD, HOLZ, HOLZ2, LAVA, METALL, METALL2, ROSA, ROT, SCHWARZ, fichte, laubbaum
from vulkane import vulkan as schichtvulkan
from zeichnen import ballen, flaeche, herz_d, kreis, maske, pfad, rund, setze, strom, wolke_d, wuerfel

CREME, CREME2 = '#FBF6E9', '#E0D6BE'
SAMT, SAMT2 = '#A01F30', '#5E1220'
LILA, LILA2 = '#7B3FA8', '#54297A'
TUERKIS, TUERKIS2 = '#1C6A75', '#124650'
TEIG, TEIG2 = '#D9974A', '#B0702C'
BLAU = '#2C5FA8'
BUNT = (BLUT, KNOCHEN, TUERKIS, SCHWARZ, BLUT)
FAHNEN = ('#1B1A1D', '#7E1A20', '#1B1A1D', '#5E5A4C')


# --- Allgemein ------------------------------------------------------------

def berg_d(b, h, seed=1):
    """Natürlicher Vulkankegel mit ungleichen Flanken und schiefem Krater, Fuß bei 0/0."""
    z = wuerfel(seed)
    li = [(-0.5, 0), (-0.4, -0.1), (-0.31, -0.25), (-0.235, -0.44), (-0.175, -0.62), (-0.12, -0.83), (-0.085, -0.96)]
    kr = [(-0.05, -1.0), (-0.015, -0.93), (0.03, -0.95), (0.07, -0.9)]
    re = [(0.1, -0.8), (0.15, -0.62), (0.2, -0.5), (0.27, -0.33), (0.35, -0.16), (0.43, -0.07), (0.52, 0)]
    w = [(x * b + z.uniform(-1, 1) * b * 0.008, y * h + (z.uniform(-1, 1) * h * 0.018 if y else 0)) for x, y in li + kr + re]
    return rund(w) + 'Z'


def berg(b, h, fels, fels2, seed=1, lava=True):
    """Kleiner Vulkan für Bilder, Kuchen, Öfen: Schattenflanke, Krater, zwei Lavaläufe."""
    d = berg_d(b, h, seed)
    i = pfad(rund([(b * 0.02, -h * 1.1), (b * 0.06, -h * 0.7), (b * 0.03, -h * 0.5), (b * 0.16, -h * 0.3), (b * 0.2, 20), (b, 20), (b, -h)]) + 'Z', fels2, 0)
    if lava:
        i += pfad(strom([(b * x, h * y) for x, y in ((-0.03, -1), (-0.045, -0.75), (0.0, -0.56), (-0.06, -0.36), (-0.03, -0.14))], [b * v for v in (0.08, 0.055, 0.06, 0.04, 0.008)]), LAVA, 0.6)
        i += pfad(strom([(b * x, h * y) for x, y in ((0.05, -1), (0.075, -0.75), (0.13, -0.55), (0.15, -0.4))], [b * v for v in (0.06, 0.04, 0.03, 0.006)]), LAVA, 0.6)
        i += pfad(rund([(b * x, h * y) for x, y in ((-0.2, -1.1), (-0.11, -0.84), (-0.08, -0.76), (-0.05, -0.85), (-0.02, -0.74), (0.02, -0.84), (0.05, -0.75), (0.085, -0.82), (0.14, -1.1))]) + 'Z', LAVA, 0.6)
    return pfad(d, fels, 0) + maske(d, i) + pfad(d)


def ausblick(p, d, x, y, b, h, seed=1, vulkan=True):
    """Blick aus dem Fenster in die Eifel, begrenzt auf die Form d."""
    i = kreis(x + b / 2, y + h / 2, b + h, p['himmel'][1], 0)
    i += flaeche([(x - 9, y + h * 0.36), (x + b * 0.4, y + h * 0.3), (x + b + 9, y + h * 0.38)], y + h + 9, p['himmel'][2], 0)
    if p['stern']:
        z = wuerfel(seed)
        i += ''.join(kreis(x + z.random() * b, y + z.random() * h * 0.4, z.choice((1.6, 2.2)), p['stern'], 0) for _ in range(int(b * h / 2600)))
    if vulkan:
        i += setze(schichtvulkan, x + b * 0.55, y + h * 0.8, max(b, h * 0.8) / 1010, 0.75, p=p)
    i += flaeche([(x - 9, y + h * 0.72), (x + b * 0.3, y + h * 0.68), (x + b * 0.7, y + h * 0.74), (x + b + 9, y + h * 0.7)], y + h + 9, p['wiese2'], 0.7)
    for t, s in ((0.16, 0.26), (0.86, 0.3)):
        i += setze(fichte if seed % 2 else laubbaum, x + b * t, y + h * 0.84, 1, 0.8, p=p, h=h * s)
    i += flaeche([(x - 9, y + h * 0.86), (x + b * 0.5, y + h * 0.83), (x + b + 9, y + h * 0.88)], y + h + 9, p['wiese'], 0.7)
    return maske(d, i)


def fenster_blick(p, x, y, b, h, seed=1, rahmen=HOLZ2, vulkan=True):
    """Holzfenster mit Kreuz und Landschaft; x/y = oben links."""
    d = eck_d([(x, y), (x + b, y), (x + b, y + h), (x, y + h)], 5, 3)
    o = ausblick(p, d, x, y, b, h, seed, vulkan) + pfad(d)
    o += stab([(x + b * 0.5, y), (x + b * 0.5, y + h)], 6, rahmen, 0.8, 2) + stab([(x, y + h * 0.34), (x + b, y + h * 0.34)], 6, rahmen, 0.8, 2)
    return o + stab([(x, y), (x + b, y), (x + b, y + h), (x, y + h), (x, y)], 10, rahmen, 0.9, 2) + kasten(x - 14, y + h, b + 28, 12, rahmen, 1, 4)


def lichterkette(pts, an=True, farben=(GOLD,), schritt=44, r=6.5):
    """Durchhängende Kette mit Birnen; pts = Aufhängepunkte."""
    o, birnen, j = '', '', 0
    for a, b in zip(pts, pts[1:]):
        q = math.dist(a, b)
        hang = q * 0.13
        linie = [(a[0] + (b[0] - a[0]) * t / 12, a[1] + (b[1] - a[1]) * t / 12 + hang * 4 * (t / 12) * (1 - t / 12)) for t in range(13)]
        o += pfad(rund(linie), 'none', 0.9)
        m = max(2, round(q / schritt))
        for i in range(1, m):
            t = i / m
            x, y = a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + hang * 4 * t * (1 - t)
            f = farben[j % len(farben)]
            j += 1
            if an:
                birnen += rege('glimmen', f'<circle cx="{x:.1f}" cy="{y + r * 1.5:.1f}" r="{r * 2.5:.1f}" fill="{f}" fill-opacity=".25"/>', j * 0.83, d=4, name='lampen')
            birnen += pfad(rund([(x - r * 0.35, y), (x - r, y + r * 1.5), (x, y + r * 2.7), (x + r, y + r * 1.5), (x + r * 0.35, y)]) + 'Z', f if an else CREME, 0.7)
    return o + birnen


def wimpelkette(pts, farben=FAHNEN, schritt=58, g=46):
    """Schwarze und blutrote Fahnen mit ausgerissenem Saum."""
    o, w, j = '', '', 0
    for a, b in zip(pts, pts[1:]):
        q = math.dist(a, b)

        def auf(t):
            return a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + q * 0.4 * t * (1 - t)
        m = max(2, round(q / schritt))
        o += pfad(rund([auf(i / 12) for i in range(13)]), 'none', 1)
        for i in range(m):
            (x1, y1), (x2, y2) = auf((i + 0.12) / m), auf((i + 0.88) / m)
            f = farben[j % len(farben)]
            j += 1
            mx = (x1 + x2) / 2 + (3 if j % 2 else -3)
            my = (y1 + y2) / 2
            v = (j * 7) % 5 - 2
            tuch = pfad(spitz([(x1, y1), (x2, y2), (x2 - 6, y2 + g * 0.42), (x2 - 12, y2 + g * 0.36), (mx + 5, my + g * 0.74), (mx + 2, my + g * 0.66),
                             (mx - 2, my + g + v * 3), (mx - 8, my + g * 0.6), (x1 + 11, y1 + g * 0.55 + v), (x1 + 6, y1 + g * 0.3)]), f, 0.8)
            w += rege('wiegen', tuch, 12 - j * 0.4, um=(mx, my), grad=4, name='wimpel')
    return w + o


def schein(x, y, r, farbe=GOLD, deck=0.16):
    """Weicher Lichthof aus zwei Flächen, wie die Lichtkegel der Bühne."""
    return ''.join(f'<circle cx="{x:g}" cy="{y:g}" r="{r * f:g}" fill="{farbe}" fill-opacity="{deck}"/>' for f in (1, 0.62))


def rollstuhlzeichen(x, y, s=1.0, farbe=CREME, grund=BLAU):
    def z():
        o = kasten(-23, -25, 46, 50, grund, 0.8, 6, 2) if grund else ''
        o += kreis(-3, -17, 4.2, farbe, 0) + pfad('M-3 -10V3H8L13 16', 'none', 1.5, linie=farbe) + pfad('M-3 -4H6', 'none', 1.2, linie=farbe)
        return o + pfad('M-7 -1A11 11 0 1 0 8 11', 'none', 1.2, linie=farbe)
    return setze(z, x, y, s)


def rauch(p, seed=3, hoch=170, b=46):
    """Rauchfahne aus Ballen, unten schmal, oben breit."""
    z = wuerfel(seed)
    o = ''
    for i, t in enumerate((1.0, 0.68, 0.38, 0.12)):
        o += rege('rauch', pfad(wolke_d(ballen(math.sin(i * 1.7 + seed) * b * 0.5 * t, -hoch * t, b * (0.35 + 0.65 * t), b * (0.28 + 0.4 * t), 8, z)), p['dampf'], 0.8), i * 1.4, name='rauch')
    return o


# --- Kino -----------------------------------------------------------------

def kinosessel(farbe=SAMT, dunkel=SAMT2, nr=None):
    """Sessel von hinten, Lehne mit zwei Hornspitzen und Nietenrand. 120 breit, 160 hoch."""
    o = kasten(-58, -72, 18, 60, HOLZ2, 1, 5) + kasten(40, -72, 18, 60, HOLZ2, 1, 5)
    o += kasten(-34, -16, 14, 16, SCHWARZ) + kasten(20, -16, 14, 16, SCHWARZ)
    d = ('M-41 -12C-47 -50 -52 -84 -50 -112C-49 -132 -53 -146 -61 -161C-44 -155 -33 -146 -22 -134'
         'C-8 -139 10 -139 23 -134C33 -146 45 -155 61 -162C53 -146 49 -132 50 -112C52 -84 46 -48 42 -12C16 -7 -16 -7 -41 -12Z')
    i = pfad('M30 -170C36 -120 32 -50 20 0H72V-170Z', dunkel, 0) + pfad('M-50 -34C-20 -27 20 -27 50 -34', 'none', 0.7)
    i += pfad('M-26 -128L-31 -40M0 -132L0 -34M27 -128L30 -40', 'none', 0.6)
    o += pfad(d, farbe, 0) + maske(d, i) + pfad(d)
    o += ''.join(kreis(x, -123 + abs(x) * 0.06, 3.2, METALL2, 0.6) for x in (-36, -24, -12, 0, 12, 24, 36))
    if nr:
        o += eck([(-13, -99), (13, -99), (13, -76), (-13, -76)], '#A98432', 0.8, 3, 1) + schrift(str(nr), 0, -82, 15, SCHWARZ)
    return o


def lavalampe(an=True):
    """Wandleuchte: Glaskolben mit steigender Lava. 60 breit, 150 hoch, Nullpunkt = Wandhalter unten."""
    o = rege('glimmen', schein(0, -78, 92, GLUT, 0.13), d=6, name='schein') if an else ''
    glas = 'M-22 -28C-31 -66 -21 -104 -13 -128H13C22 -104 31 -64 22 -28Z'
    i = nur_bewegt(rege('schweben', kreis(17, -40, 4.5, LAVA, 0.6), 1, d=6, h=42, name='tropfen'))
    i += pfad('M-34 -22C-27 -48 -13 -43 -8 -56C-3 -68 10 -64 12 -50C15 -40 26 -44 34 -22Z', LAVA, 0.6)
    i += rege('schweben', pfad(rund([(-4, -90), (8, -84), (10, -72), (-2, -70), (-11, -78)], True), LAVA, 0.6), d=12, h=9, name='lava')
    i += rege('tauchen', kreis(3, -110, 6, GLUT, 0.6), 2, h=13, name='tropfen')
    o += pfad(glas, GOLD if an else CREME2, 0) + maske(glas, i) + pfad(glas)
    o += eck([(-15, -128), (15, -128), (10, -148), (-11, -147)], METALL2) + eck([(-24, -28), (24, -28), (16, 0), (-15, 0)], METALL2)
    return o


def popcorn(x, y, s=1.0):
    def k():
        return pfad(wolke_d([(-11, 3), (-8, -8), (2, -12), (11, -5), (10, 6), (0, 10)]), CREME) + pfad('M-6 -3L-1 0L-3 5M4 -5L6 1', 'none', 0.5)
    return setze(k, x, y, s, 0.8)


def popcornwagen():
    """Popcornmaschine, in der ein kleiner Vulkan Popcorn spuckt. 210 breit, 360 hoch."""
    z = wuerfel(6)
    o = kreis(-62, -30, 30, SCHWARZ) + kreis(-62, -30, 19, GOLD, 0.8) + kreis(-62, -30, 5, SCHWARZ, 0)
    o += kreis(70, -30, 30, SCHWARZ) + kreis(70, -30, 19, GOLD, 0.8) + kreis(70, -30, 5, SCHWARZ, 0)
    o += eck([(-96, -128), (98, -126), (90, -34), (-90, -34)], SAMT, 1, 8, schatten=[([(52, -130), (110, -130), (110, -20), (44, -20)], SAMT2)])
    o += schrift('Popcorn', -4, -72, 38, CREME)
    glas = eck_d([(-88, -298), (88, -300), (92, -126), (-92, -128)], 6)
    i = pfad(glas, '#FFE3A0', 0) + setze(berg, 0, -150, 1, b=190, h=92, fels='#4A4F52', fels2='#2E3236', seed=5)
    for j, (x, y) in enumerate(((-6, -262), (-34, -276), (28, -272), (-58, -248), (54, -250), (-10, -290), (72, -222), (-76, -214), (14, -244))):
        i += rege('schweben', popcorn(x, y, 0.8), j * 0.37, d=(1.5, 2, 3)[j % 3], h=-(18 + j * 7 % 22), name='popcorn')
    for _ in range(3):
        i += ''.join(popcorn(x + z.uniform(-6, 6), -134 - z.uniform(0, 22), 0.95) for x in range(-86, 90, 21))
    o += maske(glas, i) + pfad(glas)
    o += eck([(-108, -296), (-78, -344), (80, -346), (110, -296)], SAMT, 1, 7, schatten=[([(50, -350), (120, -350), (120, -290), (62, -290)], SAMT2)])
    borte = 'M-110 -300' + ''.join(f'q{13 + (i % 2)} {30 - i % 3 * 3} 27.6 0' for i in range(8)) + 'Z'
    return o + pfad(borte, GOLD) + popcorn(-22, -354, 1.2) + popcorn(8, -362, 1.35) + popcorn(34, -352, 1.1)


# --- Dorfgemeinschaftshaus ------------------------------------------------

def stuhl(farbe=TUERKIS, dunkel=TUERKIS2):
    """Stapelstuhl von vorn, 74 breit, 120 hoch."""
    o = ''.join(stab([(x, -56), (x * 1.18, 0)], 5, METALL, 0.8, 2) for x in (-27, 27))
    o += ''.join(stab([(x, -58), (x * 0.94, -118)], 5, METALL, 0.8, 2) for x in (-27, 27))
    o += eck([(-30, -118), (30, -120), (32, -80), (-31, -79)], farbe, 1, 9)
    return o + eck([(-29, -64), (29, -64), (37, -46), (-37, -46)], dunkel, 1, 7)


def stuhlstapel(anz=5):
    """Gestapelte Stühle, wie sie in jedem Gemeinschaftssaal am Rand stehen."""
    o = ''.join(stab([(x, -56), (x * 1.18, 0)], 5, METALL, 0.8, 2) for x in (-27, 27))
    for i in range(anz):
        f, d = ((TUERKIS, TUERKIS2), (BLUT, BLUT2), (DUNKEL, SCHWARZ))[i % 3]
        y, x = -i * 17, (i % 2) * 3 - 1
        if i == anz - 1:
            o += ''.join(stab([(x + q, y - 58), (x + q * 0.94, y - 116)], 5, METALL, 0.8, 2) for q in (-27, 27))
            o += eck([(x - 30, y - 118), (x + 30, y - 120), (x + 32, y - 80), (x - 31, y - 79)], f, 1, 9)
        o += eck([(x - 29, y - 64), (x + 29, y - 64), (x + 37, y - 46), (x - 37, y - 46)], d, 1, 7)
    return o


def tafel(b=420, tuch=CREME, tuch2=CREME2):
    """Lange Tafel mit Tischdecke, Höhe 86."""
    o = ''.join(stab([(x, -40), (x, 0)], 8, HOLZ2, 0.9, 2) for x in (-b / 2 + 30, b / 2 - 30))
    d = f'M{-b / 2} -86L{b / 2} -87L{b / 2 + 7} -34' + ''.join(f'q{-b / 28:.1f} {13 if i % 2 else -7} {-(b + 14) / 14:.1f} 0' for i in range(14)) + 'Z'
    o += pfad(d, tuch2, 0) + maske(d, pfad(f'M{-b / 2 - 9} -90H{b / 2 + 9}V-70Q0 -64 {-b / 2 - 9} -71Z', tuch, 0))
    for i in range(1, 7):
        x = -b / 2 + i * b / 7
        o += strich([(x, -66), (x + (4 if i % 2 else -5), -38)], 0.6)
    return o + pfad(d)


def vulkankuchen():
    """Schokokuchen als Vulkan mit Erdbeerlava auf Tortenplatte. 130 breit."""
    o = eck([(-14, 0), (14, 0), (9, -14), (-9, -14)], METALL) + kreis(0, -16, 66, METALL, 1, ry=9)
    o += setze(berg, 0, -18, 1, b=122, h=84, fels='#7A4E2B', fels2='#5B3719', seed=8)
    return o + f'<g transform="translate(-3 -98)">{kerze(20, True, 8)}</g>'


def kuchen(farbe=BLUT):
    o = eck([(-12, 0), (12, 0), (8, -12), (-8, -12)], METALL) + kreis(0, -14, 50, METALL, 1, ry=8)
    o += eck([(-38, -18), (38, -18), (36, -52), (-36, -51)], TEIG, 1, 6) + strich([(-37, -34), (37, -35)], 0.8)
    d = 'M-39 -46C-41 -62 -20 -64 0 -63C22 -64 41 -61 39 -46q-6 12 -12 0q-6 8 -13 1q-7 12 -14 1q-7 7 -13 0q-6 10 -13 -1q-7 8 -13 -1Z'
    return o + pfad(d, farbe) + ''.join(kreis(x, y, 6, ROT, 0.8) for x, y in ((-22, -67), (1, -70), (23, -66)))


def kaffeekanne(farbe=TUERKIS):
    o = pfad('M22 -56C48 -58 46 -20 20 -18', 'none', 3.4) + pfad('M22 -56C48 -58 46 -20 20 -18', 'none', 1.4, linie=farbe)
    o += eck([(-20, -44), (-46, -62), (-40, -66), (-16, -56)], farbe, 1, 3) + dampffahne(-45, -68, 36, 5, 6)
    return o + pfad(rund([(-19, 0), (-26, -22), (-20, -50), (-13, -66), (13, -66), (21, -50), (26, -22), (19, 0)]) + 'Z', farbe) + pfad('M-14 -66C-12 -78 12 -78 14 -66Z', farbe) + kreis(0, -79, 4.5, GOLD, 0.8)


def tasse(farbe=CREME, heiss=True):
    return kreis(13, -11, 7, 'none', 1.1) + pfad('M-13 -22C-13 -4 -9 0 0 0C9 0 13 -4 13 -22Z', farbe) + kreis(0, -22, 13, '#5B3719', 0.8, ry=4) + (dampffahne(0, -28, 38) if heiss else '')


def pinnwand():
    """Schwarzes Brett mit Aushängen, 190 × 140, Nullpunkt = Mitte."""
    o = kasten(-95, -70, 190, 140, TEIG2, 1.6, 6)
    zettel = [(-80, -58, 46, 58, CREME, -3), (-24, -54, 50, 38, KNOCHEN, 3), (36, -58, 44, 56, BLUT, 2), (-76, 12, 54, 42, CREME2, 2),
              (-12, -4, 40, 58, CREME, -2), (38, 10, 44, 44, KNOCHEN, -4)]
    for k, (x, y, b, h, f, w) in enumerate(zettel):
        blatt = kasten(x, y, b, h, f, 0.8, 2, 2)
        blatt += ''.join(strich([(x + 8, y + h * t), (x + b - 9 - 8 * j % 13, y + h * t)], 0.6) for j, t in enumerate((0.5, 0.66, 0.82)))
        blatt += kreis(x + b / 2, y + 7, 3.5, ROT, 0.6) + (nur_bewegt(setze(logo, 58, -34, 1, b=28, farbe=CREME)) if k == 2 else '')
        o += f'<g transform="rotate({w} {x + b / 2} {y + h / 2})">' + rege('pendeln', blatt, k * 1.7, um=(x + b / 2, y + 7), grad=1.4, name='zettel') + '</g>'
    return o + ('' if lebt() else setze(logo, 58, -34, 1, b=28, farbe=CREME))


# --- Bäume als Bauteile ---------------------------------------------------

def vorhangbahn(x1, x2, y1, y2, innen, farbe=SAMT, dunkel=SAMT2, falten=4):
    """Vorhang; innen = um wie viel die lose Kante zur Mitte hin gerafft ist (Vorzeichen = Richtung)."""
    h = y2 - y1
    d = f'M{x1} {y1}L{x2} {y1}C{x2 - innen * 0.1} {y1 + h * 0.3} {x2 - innen} {y1 + h * 0.48} {x2 - innen} {y1 + h * 0.62}C{x2 - innen * 0.95} {y1 + h * 0.8} {x2 - innen * 0.7} {y1 + h * 0.9} {x2 - innen * 0.6} {y2}'
    m = falten * 2
    s = (x1 - (x2 - innen * 0.6)) / m
    d += ''.join(f'q{s / 2:.1f} {9 if i % 2 else -4} {s:.1f} 0' for i in range(m)) + 'Z'
    i = ''
    for j in range(falten):
        t, t2 = (j + 0.5) / falten, (j + 0.86) / falten

        def xx(t, f):
            return x1 + (x2 - innen * f - x1) * t
        i += pfad(rund([(xx(t, 0), y1), (xx(t, 0.55), y1 + h * 0.36), (xx(t, 0.98), y1 + h * 0.62), (xx(t, 0.6), y2 + 12)])
                  + 'L' + rund([(xx(t2, 0.6), y2 + 12), (xx(t2, 0.98), y1 + h * 0.62), (xx(t2, 0.5), y1 + h * 0.36), (xx(t2, 0), y1)])[1:] + 'Z', dunkel, 0)
    return pfad(d, farbe, 0) + maske(d, i) + pfad(d)


# --- Kneipe ---------------------------------------------------------------

def flasche(farbe=TUERKIS, form=0):
    if form == 0:
        d = 'M-12 0C-14 -20 -13 -36 -11 -44C-9 -52 -5 -52 -5 -60V-76H5V-60C5 -52 9 -52 11 -44C13 -34 13 -18 12 0Z'
    elif form == 1:
        d = 'M-13 0C-18 -12 -18 -30 -9 -40C-5 -45 -5 -50 -5 -68H5C5 -50 5 -45 9 -40C18 -30 17 -12 13 0Z'
    else:
        d = 'M-10 0L-11 -56C-10 -64 -4 -62 -4 -70V-86H4V-70C4 -62 10 -64 11 -56L10 0Z'
    oben = {0: -76, 1: -68, 2: -86}[form]
    return pfad(d, farbe, 0.8) + kasten(-9, -32, 18, 16, CREME, 0.5, 2, 1) + kasten(-6, oben - 5, 12, 7, GOLD, 0.6, 2, 1)


def bierkrug():
    o = pfad('M17 -46C38 -48 38 -12 16 -14', 'none', 3) + pfad('M17 -46C38 -48 38 -12 16 -14', 'none', 1.2, linie=CREME)
    o += eck([(-19, -52), (19, -52), (17, 0), (-17, 0)], GOLD, 1, 5) + strich([(-7, -40), (-6, -10)], 0.7) + strich([(6, -40), (5, -10)], 0.7)
    o += nur_bewegt(''.join(rege('steigen', kreis(x, -26, r, CREME, 0.35), i * 0.7, d=(2, 3)[i % 2], h=34, x=1.5, name='bläschen') for i, (x, r) in enumerate(((-11, 1.8), (-1, 2.3), (10, 1.7), (3, 1.4)))), 'bläschen')
    return o + pfad(wolke_d([(-21, -50), (-20, -60), (-8, -66), (6, -65), (19, -60), (22, -50), (8, -44), (-8, -45)]), CREME, 0.9)


def zapfanlage(p):
    """Zapfsäule aus Basalt: Jede Säule hat einen eigenen Hahn."""
    hoehen = (92, 128, 158, 138, 104)
    o = ''
    for i, h in enumerate(hoehen):
        x = -100 + i * 40
        o += eck([(x, 0), (x, -h), (x + 40, -h), (x + 40, 0)], p['basalt'], 1, 2, 3, schatten=[([(x - 3, 9), (x - 3, -h - 9), (x + 13, -h - 9), (x + 13, 9)], p['basalt2'])])
        o += eck([(x, -h), (x + 12, -h - 9), (x + 30, -h - 9), (x + 40, -h), (x + 28, -h + 8), (x + 10, -h + 8)], (GOLD, GLUT)[i % 2], 0.9, 2, 2)
        y = -h + 38
        o += stab([(x + 20, y), (x + 20, y + 16)], 6, GOLD, 0.8, 1) + eck([(x + 13, y - 24), (x + 27, y - 24), (x + 24, y), (x + 16, y)], BUNT[i], 0.8, 5) + kreis(x + 20, y, 6, GOLD, 0.8)
    return o + kasten(-112, -9, 224, 10, METALL, 0.9, 4)


def brezel(w=0):
    d = 'M-4 -6C-46 -10 -44 -60 -10 -54C14 -48 18 -20 -22 -4M4 -6C46 -10 44 -60 10 -54C-14 -48 -18 -20 22 -4'
    s = ''.join(kreis(x, y, 1.8, CREME, 0) for x, y in ((-34, -34), (-22, -52), (22, -52), (34, -32), (-20, -14), (20, -14)))
    return pfad(d, 'none', 4.8) + pfad(d, 'none', 2.9, linie=TEIG2) + s


def brezelstaender():
    o = kasten(-34, -8, 68, 9, HOLZ2, 1, 4) + stab([(0, -8), (0, -140)], 6, HOLZ2, 0.9) + stab([(-32, -130), (32, -131)], 5, HOLZ2, 0.9)
    return o + setze(brezel, -24, -76, 0.72) + setze(brezel, 26, -74, 0.72) + kreis(0, -146, 6, GOLD, 0.8)


def barhocker(farbe=BLUT):
    o = ''.join(stab([(x * 0.6, -120), (x, 0)], 8, HOLZ2, 1) for x in (-32, 32)) + stab([(-26, -44), (26, -45)], 6, HOLZ2, 0.9) + stab([(0, -120), (1, -6)], 8, HOLZ, 1)
    return o + pfad('M-37 -128C-38 -112 38 -112 37 -128Z', farbe) + kreis(0, -128, 37, farbe, 1, ry=10)


def geweihleuchter(an=True):
    """Kronleuchter aus Geweihstangen mit Tropfkerzen, Nullpunkt = Aufhängung."""
    o = ''.join(kreis(0, 7 + j * 12, 4 if j % 2 else 6, 'none', 0.9, ry=8) for j in range(8))
    for s in (-1, 1):
        for q, b in (([(0, 106), (s * 52, 122), (s * 98, 106), (s * 128, 58)], [15, 14, 12, 2]), ([(s * 50, 122), (s * 66, 96), (s * 62, 66)], [11, 9, 2]),
                     ([(s * 92, 110), (s * 122, 108), (s * 150, 88)], [10, 7, 2]), ([(s * 24, 114), (s * 40, 134), (s * 64, 146)], [10, 7, 2])):
            o += pfad(strom(q, b), '#8A7A5A')
        for x, y in ((36, 112), (100, 100)):
            o += f'<g transform="translate({s * x} {y})">{kerze(30, an, 12, x * 0.013 + s * 0.31)}</g>'
    return rege('pendeln', o + kreis(0, 108, 10, EISEN, 1), um=(0, 0), d=6, grad=1.5, name='leuchter')


def feuer():
    """Lagerfeuer ohne Holz, 110 breit, 110 hoch."""
    o = rege('flackern', pfad('M-46 0C-66 -28 -44 -50 -40 -78C-24 -66 -22 -56 -20 -48C-14 -70 -6 -92 8 -112C16 -88 22 -74 24 -56C32 -62 34 -72 36 -82C54 -56 62 -26 44 0Z', LAVA), name='flammen')
    o += rege('flackern', pfad('M-32 0C-42 -20 -28 -34 -24 -50C-14 -42 -12 -32 -8 -28C-4 -44 2 -58 10 -70C18 -50 20 -40 20 -30C26 -34 27 -40 29 -46C40 -28 40 -14 30 0Z', GLUT, 0), 0.6, name='flammen')
    o += rege('flackern', pfad('M-16 0C-22 -14 -10 -22 -4 -36C4 -26 8 -20 10 -14C14 -16 15 -20 16 -24C22 -14 20 -6 14 0Z', GOLD, 0), 1.1, d=1, name='flammen')
    f = ((-30, -84, 0), (4, -96, 1.2), (30, -80, 2.1), (-12, -74, 2.9), (18, -100, 3.4))
    return o + nur_bewegt(''.join(rege('steigen', pfad(spitz([(x, y), (x + 1.7, y + 5), (x + 1, y + 13), (x - 1.2, y + 6)]), GOLD, 0.3), v, d=4, h=54, x=9, name='funken') for x, y, v in f))


def vulkanofen():
    """Kachelofen in Vulkanform mit Feuerklappe und Ofenbank. 300 breit, 400 hoch."""
    d = rund([(-128, -70), (-116, -180), (-86, -270), (-58, -340), (-48, -384)]) + rund([(-48, -384), (-16, -394), (18, -382), (46, -392)]).replace('M', 'L', 1) + rund([(46, -392), (62, -330), (92, -262), (118, -170), (130, -70)]).replace('M', 'L', 1) + 'Z'
    i = pfad(rund([(30, -400), (44, -300), (72, -200), (70, -60), (160, -60), (160, -400)]) + 'Z', TUERKIS2, 0)
    for r, y in enumerate((-120, -170, -220, -270, -318)):
        i += strich([(-140, y), (0, y + 4), (140, y)], 0.7)
        i += ''.join(strich([(x + (r % 2) * 26, y), (x + (r % 2) * 25, y - 50)], 0.7) for x in range(-130, 140, 52))
    i += pfad(rund([(-70, -410), (-60, -350), (-42, -322), (-24, -350), (-4, -304), (16, -350), (36, -326), (58, -352), (70, -410)]) + 'Z', LAVA)
    i += nur_bewegt(rege('glimmen', pfad(rund([(-60, -410), (-52, -362), (-40, -338), (-24, -368), (-5, -322), (15, -368), (34, -342), (50, -366), (60, -410)]) + 'Z', GLUT, 0), name='glut'))
    o = stab([(0, -386), (0, -670)], 44, METALL2, 1) + pfad(d, TUERKIS, 0) + maske(d, i) + pfad(d)
    t = bogen_d(-50, -206, 100, 106)
    o += pfad(bogen_d(-64, -222, 128, 124), METALL2) + pfad(t, '#4A140C', 0) + maske(t, setze(feuer, 0, -100, 0.95)) + pfad(t)
    o += eck([(-168, -74), (170, -74), (174, -48), (-172, -48)], HOLZ, 1.1, 8) + eck([(-150, -48), (152, -48), (148, 0), (-146, 0)], TUERKIS2, 1, 5)
    return o + ''.join(strich([(x, -46), (x + 1, -2)], 0.7) for x in (-90, -30, 30, 92))


def stammtisch():
    """Runder Tisch mit gedrechseltem Fuß und Schild. 330 breit, 125 hoch."""
    o = pfad(rund([(-26, -110), (-18, -78), (-30, -54), (-22, -28), (-78, 0)]) + 'L' + rund([(78, 0), (24, -28), (30, -54), (18, -78), (26, -110)])[1:] + 'Z', HOLZ2)
    o += pfad('M-165 -124C-166 -88 166 -88 165 -124Z', HOLZ2) + kreis(0, -124, 165, HOLZ, 1.1, ry=27)
    return o + strich([(-120, -128), (-20, -140)], 0.6) + strich([(10, -108), (120, -118)], 0.6)


# --- Draußen --------------------------------------------------------------

def wurst(w=0):
    o = pfad('M-24 2C-30 -12 -14 -13 0 -9C14 -6 24 -12 28 -4C30 8 12 8 0 5C-10 3 -20 11 -24 2Z', '#B5482A')
    o += ''.join(strich([(x, -6), (x + 5, 2)], 0.7) for x in (-12, 0, 12))
    return f'<g transform="rotate({w})">{o}</g>'


def baumbank():
    """Bank aus halbiertem Stamm. 300 breit, 80 hoch."""
    o = ''
    for x in (-96, 96):
        o += eck([(x - 30, -46), (x + 30, -46), (x + 34, 0), (x - 34, 0)], '#7A4E2B', 1.1, 9) + kreis(x, -20, 14, TEIG, 0.8, ry=13) + kreis(x, -20, 6, 'none', 0.6)
    d = 'M-150 -72C-158 -40 -140 -34 -120 -36C-40 -30 60 -32 128 -36C152 -36 154 -58 148 -74Z'
    o += pfad(d, '#7A4E2B') + eck([(-156, -84), (152, -86), (150, -66), (-152, -66)], TEIG, 1.1, 8)
    return o + strich([(-120, -76), (-10, -74)], 0.6) + strich([(30, -78), (110, -76)], 0.6)


def holzstapel():
    """Gestapelte Scheite, 230 breit, 150 hoch."""
    z = wuerfel(5)
    o = ''
    for r, m in enumerate((5, 5, 4)):
        for i in range(m):
            x, y = -92 + i * 46 + (r % 2) * 10 + (24 if r == 2 else 0) + z.uniform(-3, 3), -24 - r * 41
            q = 22 + z.uniform(-1, 2)
            o += pfad(rund([(x + math.cos(w) * q * z.uniform(0.9, 1.08), y + math.sin(w) * q * z.uniform(0.9, 1.06)) for w in [j * math.pi / 4 for j in range(8)]], True), '#7A4E2B')
            o += pfad(rund([(x + math.cos(w) * q * 0.72 * z.uniform(0.92, 1.06), y + math.sin(w) * q * 0.72) for w in [j * math.pi / 3 for j in range(6)]], True), TEIG, 0.7) + kreis(x + 1, y, 6, 'none', 0.6)
    return o


def brot(art=0):
    """Eifeler Landbrot (0) oder Kastenbrot (1)."""
    if art:
        o = eck([(-44, 0), (-46, -36), (-28, -50), (28, -51), (46, -36), (44, 0)], TEIG, 1, 12)
        return o + ''.join(strich([(x, -44), (x + 7, -26)], 0.9) for x in (-24, -4, 16))
    d = 'M-48 0C-62 -28 -34 -52 0 -52C34 -52 62 -28 48 0C20 6 -20 6 -48 0Z'
    o = pfad(d, TEIG, 0) + maske(d, pfad('M20 -60C40 -30 30 0 10 10H70V-60Z', TEIG2, 0)) + pfad(d)
    return o + ''.join(pfad(q, CREME, 0.7) for q in ('M-30 -24C-24 -36 -16 -40 -10 -42C-12 -32 -20 -24 -30 -24Z', 'M-6 -20C0 -34 8 -40 16 -42C14 -30 6 -22 -6 -20Z', 'M18 -16C24 -28 30 -32 38 -34C38 -24 30 -16 18 -16Z'))


def brottisch():
    """Langer Holztisch für Brote, 400 breit; Platte bei -86."""
    o = ''.join(stab([(x, -80), (x * 1.03, 0)], 13, HOLZ2, 1) for x in (-176, 176)) + stab([(-172, -28), (172, -30)], 9, HOLZ2, 1)
    return o + eck([(-204, -88), (204, -90), (206, -66), (-206, -64)], HOLZ, 1.1, 7)


def haltestellenschild():
    """Haltestellenmast mit H-Zeichen und Notenfahrplan. 90 breit, 400 hoch."""
    o = stab([(0, 0), (1, -330)], 9, METALL, 1.1) + kreis(0, -352, 46, CI_GRUEN, 1.2) + kreis(0, -352, 38, CI_GOLD, 0) + schrift('H', 0, -331, 60, CI_GRUEN)
    o += kasten(-36, -270, 72, 104, CREME, 1.1, 5, 2) + kasten(-36, -270, 72, 20, '#2F7A3E', 0.9, 4, 1)
    for i in range(5):
        o += strich([(-28, -238 + i * 9), (28, -238 + i * 9)], 0.45, amp=1)
    for x, y in ((-18, -210), (2, -222), (20, -214)):
        o += kreis(x, y, 5.5, SCHWARZ, 0, ry=4.5) + strich([(x + 5, y), (x + 5, y - 20)], 0.8, amp=0)
    return o + strich([(-22, -186), (20, -186)], 0.6) + strich([(-22, -178), (8, -178)], 0.6) + eck([(-26, 0), (26, 0), (18, -14), (-18, -14)], METALL2, 1, 4)


def mikrofon():
    o = kreis(0, -4, 26, SCHWARZ, 1, ry=7) + stab([(0, -6), (0, -150)], 5, METALL, 0.9)
    return o + stab([(0, -150), (-12, -164)], 5, SCHWARZ, 0.9) + kreis(-18, -172, 13, METALL2) + strich([(-28, -178), (-10, -164)], 0.6) + strich([(-27, -166), (-12, -182)], 0.6)


# name: (Funktion, viewBox[, viewBox der bewegten Fassung]); alle auch einzeln als Datei
MOEBEL = dict(
    kinosessel=(lambda p: kinosessel(), (-75, -178, 150, 193)), lavalampe=(lambda p: lavalampe(p['stern'] or lebt()), (-100, -180, 200, 200)),
    popcornwagen=(lambda p: popcornwagen(), (-130, -395, 260, 410)), stuhl=(lambda p: stuhl(), (-55, -135, 110, 150)),
    stuhlstapel=(lambda p: rege('schaukeln', stuhlstapel(), grad=0.8, name='stapel'), (-60, -205, 120, 220)), kuchentafel=(lambda p: tafel(), (-230, -105, 460, 120)),
    regenbogenflagge=(lambda p: regenbogenflagge(), (-70, -50, 140, 100)), anarchie=(lambda p: anarchie(), (-65, -65, 130, 130)),
    vulkankuchen=(lambda p: vulkankuchen(), (-80, -180, 160, 195)), kuchen=(lambda p: kuchen(), (-65, -90, 130, 105)),
    kaffeekanne=(lambda p: kaffeekanne(), (-65, -100, 130, 115), (-68, -126, 133, 141)), tasse=(lambda p: tasse(), (-25, -38, 60, 50), (-30, -78, 65, 90)),
    spiegelplektrum=(lambda p: spiegelplektrum(), (-80, -10, 160, 215)), pinnwand=(lambda p: pinnwand(), (-110, -85, 220, 170)),
    bierkrug=(lambda p: bierkrug(), (-35, -80, 85, 95)), zapfanlage=(zapfanlage, (-130, -185, 260, 205)), brezel=(lambda p: brezel(), (-60, -75, 120, 90)),
    barhocker=(lambda p: barhocker(), (-55, -155, 110, 170)), geweih=(lambda p: geweih(), (-190, -235, 380, 250)),
    plektrum=(lambda p: plektrum(), (-65, -122, 130, 135)), kerze=(lambda p: kerze(46, p['stern'] or lebt()), (-45, -105, 90, 115)),
    geweihleuchter=(lambda p: geweihleuchter(p['stern'] or lebt()), (-175, -10, 350, 175)), feuer=(lambda p: feuer(), (-75, -128, 150, 143), (-75, -140, 150, 155)),
    vulkanofen=(lambda p: vulkanofen(), (-195, -706, 390, 726)), stammtisch=(lambda p: stammtisch(), (-185, -170, 370, 185)),
    distel=(lambda p: distel(), (-65, -180, 130, 195)), baumbank=(lambda p: baumbank(), (-175, -105, 350, 120)),
    holzstapel=(lambda p: holzstapel(), (-135, -150, 270, 165)), wurst=(lambda p: wurst(), (-38, -24, 76, 44)), brot=(lambda p: brot(), (-68, -66, 136, 82)),
    haltestellenschild=(lambda p: haltestellenschild(), (-65, -415, 130, 430)), bus=(lambda p: bus(bool(p['stern'])), (-120, -225, 240, 242)),
    mikrofon=(lambda p: mikrofon(), (-50, -200, 100, 215)),
)

__all__ = [k for k in dir() if not k.startswith('_')]
