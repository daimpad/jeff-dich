"""Einrichtung und Kleinteile der Gemeinschaftsräume. Nullpunkt = Standpunkt (unten Mitte) oder Aufhängung."""

import math

import speisen
from bewegung import lebt, rege
import einrichtung as ein
from fein import einzeln, inszene
from freihand import eck, eck_d, kasten, stab
from motive import BLUT, BLUT2, KNOCHEN, anarchie, bus, dampffahne, distel, geweih, kerze, plektrum, regenbogenflagge, spiegelplektrum, spitz
from objekte import DUNKEL, GLUT, GOLD, HOLZ2, LAVA, METALL, SCHWARZ, fichte, laubbaum
from vulkane import vulkan as schichtvulkan
from zeichnen import ballen, flaeche, kreis, maske, pfad, rund, setze, strom, wolke_d, wuerfel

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

STOFF = {SAMT: 'rot', BLUT: 'rot', SAMT2: 'wein', TUERKIS: 'petrol', DUNKEL: 'schwarz'}


def kinosessel(farbe=SAMT, nr=None, setzer=inszene):
    """Sessel von hinten, Lehne mit zwei Spitzen und Nieten. 120 breit, 160 hoch."""
    return setzer(ein.sessel, 0.25, stoff_=STOFF[farbe], nr=nr)


def lavalampe(an=True, setzer=inszene):
    """Wandleuchte: Glaskolben mit steigender Lava. 60 breit, 150 hoch, Nullpunkt = Wandhalter unten."""
    return (rege('glimmen', schein(0, -78, 92, GLUT, 0.13), d=6, name='schein') if an else '') + setzer(ein.lampe, 0.25, an=an)


def popcornwagen(setzer=inszene):
    """Popcornwagen, in dem ein kleiner Vulkan Popcorn spuckt. 250 breit, 370 hoch."""
    return setzer(speisen.popcornkarren, 0.4)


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


def tafel(b=420, setzer=inszene):
    """Lange Tafel mit Leinentuch, Höhe 86."""
    return setzer(speisen.tischtuch, 0.4, b=b / 0.4)


def kuchentafel():
    """Gedeckte Tafel für die Bibliothek: Kuchen, Kanne und Becher auf dem Leinentuch."""
    o = setze(tafel, 0, 0, setzer=einzeln)
    for fn, x, y, s, kw in ((kaffeekanne, -168, -86, 0.92, {}), (kuchen, -88, -86, 0.84, {}), (vulkankuchen, 22, -84, 1, {}), (kuchen, 128, -86, 0.84, dict(farbe=CREME)),
                            (tasse, -132, -80, 1, {}), (tasse, 76, -80, 1, dict(farbe=BLUT)), (tasse, 184, -82, 1, dict(farbe=TUERKIS2))):
        o += setze(fn, x, y, s, setzer=einzeln, **kw)
    return o


def vulkankuchen(setzer=inszene):
    """Schokokuchen als Vulkan mit Beerenguss auf Tortenplatte. 140 breit."""
    return setzer(speisen.vulkantorte, 0.2) + setze(kerze, -1, -100, h=20, b=8, setzer=setzer)


def kuchen(farbe=BLUT, setzer=inszene):
    """Angeschnittene Torte, mit Beerenguss oder (CREME) Vanilleguss."""
    return setzer(speisen.torte, 0.2, art=int(farbe == CREME))


def kaffeekanne(setzer=inszene):
    return dampffahne(-47, -68, 36, 5, 6) + setzer(speisen.emaillekanne, 0.2)


def tasse(farbe=CREME, heiss=True, setzer=inszene):
    f, zeichen = speisen.BECHER[{SCHWARZ: 'schwarz', TUERKIS2: 'petrol', BLUT: 'rot'}.get(farbe, 'hell')]
    return setzer(speisen.emaillebecher, 0.1, farbe=f, zeichen=zeichen) + (dampffahne(0, -28, 38) if heiss else '')


def pinnwand(setzer=inszene):
    """Schwarzes Brett mit Aushängen, 190 × 140, Nullpunkt = Mitte."""
    return setzer(ein.brettwand, 0.25)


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

def flasche(farbe='petrol', form=0, setzer=inszene):
    """Flasche, Farben siehe einrichtung.GLAS, drei Formen (0 bis 2)."""
    return setzer(ein.glasflasche, 0.25, f=farbe, form=form)


def bierkrug(setzer=inszene):
    return setzer(speisen.masskrug, 0.2)


def zapfanlage(p, setzer=inszene):
    """Zapfsäule aus Basalt: Jede Säule hat einen eigenen Hahn."""
    return setzer(speisen.basaltzapfe, 0.4, p=p)


def brezel(setzer=inszene):
    return setzer(speisen.laugenbrezel, 0.25)


def brezelstaender(setzer=inszene):
    return setzer(ein.staender, 0.25) + ''.join(setze(brezel, x, y, 0.72, setzer=setzer) for x, y in ((-24, -76), (26, -74)))


def barhocker(farbe=SAMT2, setzer=inszene):
    """Barhocker mit Lederpolster, 74 breit, 140 hoch."""
    return setzer(ein.hocker, 0.25, f=STOFF[farbe])


def geweihleuchter(an=True, setzer=inszene):
    """Kronleuchter aus Geweihstangen mit Tropfkerzen, Nullpunkt = Aufhängung."""
    o = setzer(ein.leuchter, 0.25)
    for x, y in ((-100, 106), (-36, 121), (36, 121), (100, 106)):
        o += f'<g transform="translate({x} {y})">{kerze(30, an, 12, abs(x) * 0.013 + (x > 0) * 0.31, setzer)}</g>'
    return rege('pendeln', o, um=(0, 0), d=6, grad=1.5, name='leuchter')


def feuer(setzer=inszene):
    """Lagerfeuer ohne Holz, 110 breit, 110 hoch."""
    return setzer(ein.flammen, 0.25)


def vulkanofen(setzer=inszene):
    """Kachelofen in Vulkanform mit Feuerklappe und Ofenbank. 300 breit, 400 hoch, mit Rohr 670."""
    return setzer(ein.ofen, 0.25)


def stammtisch(setzer=inszene):
    """Runder Tisch mit gedrechseltem Fuß. 330 breit, 125 hoch."""
    return setzer(ein.tischrund, 0.25)


# --- Draußen --------------------------------------------------------------

def wurst(w=0, setzer=inszene):
    return f'<g transform="rotate({w})">{setzer(speisen.bratwurst, 0.125)}</g>'


def banane(setzer=inszene):
    """Reife Banane, liegt mit der Wölbung nach unten."""
    return setzer(speisen.banane, 0.4)


def baumbank(setzer=inszene):
    """Bank aus halbiertem Stamm. 300 breit, 85 hoch."""
    return setzer(ein.bank, 0.25)


def holzstapel(setzer=inszene):
    """Gestapelte Scheite, 230 breit, 140 hoch."""
    return setzer(ein.scheite, 0.25)


def brot(art=0, setzer=inszene):
    """Eifeler Landbrot (0) oder Kastenbrot (1)."""
    return setzer(speisen.kastenbrot if art else speisen.landbrot, 0.2)


def badewanne(setzer=inszene):
    """Freistehende Wanne mit Löwenfüßen, Emaille mit abgeplatzten Stellen. 245 breit."""
    return setzer(ein.wanne, 0.25)


def brottisch(setzer=inszene):
    """Langer Holztisch für Brote, 400 breit; Platte bei -86."""
    return setzer(ein.werktisch, 0.25)


def haltestellenschild(setzer=inszene):
    """Haltestellenmast mit H-Zeichen und Notenfahrplan. 90 breit, 400 hoch."""
    return setzer(ein.haltestelle, 0.25)


def mikrofon(setzer=inszene):
    """Mikrofon auf Stativ, 65 breit, 190 hoch."""
    return setzer(ein.mikro, 0.25)


# name: (Funktion, viewBox[, viewBox der bewegten Fassung]); alle auch einzeln als Datei
MOEBEL = dict(
    kinosessel=(lambda p: kinosessel(setzer=einzeln), (-75, -178, 150, 193)), lavalampe=(lambda p: lavalampe(p['stern'] or lebt(), einzeln), (-100, -180, 200, 200)),
    popcornwagen=(lambda p: popcornwagen(einzeln), (-130, -395, 260, 410)), stuhl=(lambda p: stuhl(), (-55, -135, 110, 150)),
    stuhlstapel=(lambda p: rege('schaukeln', stuhlstapel(), grad=0.8, name='stapel'), (-60, -205, 120, 220)), kuchentafel=(lambda p: kuchentafel(), (-230, -262, 460, 277)),
    regenbogenflagge=(lambda p: regenbogenflagge(), (-70, -50, 140, 100)), anarchie=(lambda p: anarchie(), (-65, -65, 130, 130)),
    vulkankuchen=(lambda p: vulkankuchen(einzeln), (-80, -180, 160, 195)), kuchen=(lambda p: kuchen(setzer=einzeln), (-65, -90, 130, 105)),
    kaffeekanne=(lambda p: kaffeekanne(einzeln), (-65, -100, 130, 115), (-68, -126, 133, 141)), tasse=(lambda p: tasse(setzer=einzeln), (-25, -38, 60, 50), (-30, -78, 65, 90)),
    spiegelplektrum=(lambda p: spiegelplektrum(), (-80, -10, 160, 215)), pinnwand=(lambda p: pinnwand(einzeln), (-110, -85, 220, 170)),
    bierkrug=(lambda p: bierkrug(einzeln), (-35, -80, 85, 95)), zapfanlage=(lambda p: zapfanlage(p, einzeln), (-130, -185, 260, 205)), brezel=(lambda p: brezel(einzeln), (-60, -75, 120, 90)),
    barhocker=(lambda p: barhocker(setzer=einzeln), (-55, -155, 110, 170)), geweih=(lambda p: geweih(setzer=einzeln), (-190, -235, 380, 250)),
    plektrum=(lambda p: plektrum(), (-65, -122, 130, 135)), kerze=(lambda p: kerze(46, p['stern'] or lebt(), setzer=einzeln), (-45, -105, 90, 115)),
    geweihleuchter=(lambda p: geweihleuchter(p['stern'] or lebt(), einzeln), (-175, -10, 350, 175)), feuer=(lambda p: feuer(einzeln), (-75, -128, 150, 143), (-75, -140, 150, 155)),
    vulkanofen=(lambda p: vulkanofen(einzeln), (-195, -706, 390, 726)), stammtisch=(lambda p: stammtisch(einzeln), (-185, -170, 370, 185)),
    distel=(lambda p: distel(), (-65, -180, 130, 195)), baumbank=(lambda p: baumbank(einzeln), (-175, -105, 350, 120)),
    holzstapel=(lambda p: holzstapel(einzeln), (-135, -150, 270, 165)), wurst=(lambda p: wurst(setzer=einzeln), (-38, -24, 76, 44)), brot=(lambda p: brot(setzer=einzeln), (-68, -66, 136, 82)),
    banane=(lambda p: banane(einzeln), (-100, -95, 215, 105)), haltestellenschild=(lambda p: haltestellenschild(einzeln), (-65, -415, 130, 430)), bus=(lambda p: bus(bool(p['stern'])), (-120, -225, 240, 242)),
    badewanne=(lambda p: badewanne(einzeln), (-130, -162, 260, 172)), mikrofon=(lambda p: mikrofon(einzeln), (-50, -200, 100, 215)),
)

__all__ = [k for k in dir() if not k.startswith('_')]
