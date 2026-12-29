"""Objekte für Festival, Teilhabe und Eifel. Nullpunkt ist der Standpunkt (unten Mitte)."""

import math

from objekte import hublift
from zeichnen import ballung, hand, herz_d, kreis, maske, n, pfad, poly, rechteck, rund, strom, technik, wuerfel

LAVA, GLUT, GOLD, ROT, ROSA = '#E33E12', '#F7871D', '#FFB92E', '#E42441', '#F2607A'
HOLZ, HOLZ2, HELL = '#A8682F', '#85501F', '#FBF6E9'
METALL, METALL2, DUNKEL, SCHWARZ = '#C9CED2', '#9AA1A8', '#3A3F47', '#24272D'
LILA, PETROL, BLAU = '#8A4FB0', '#1E8A98', '#2C5FA8'


def rohr(d, k=2.6, farbe=METALL):
    """Rohr oder Seil mit Kontur."""
    return pfad(d, 'none', k) + pfad(d, 'none', k * 0.45, linie=farbe)


def maserung(x1, x2, y, z, anz=3):
    return ''.join(pfad(f'M{n(x)} {n(y + z.uniform(-1, 1))}q{n(l / 2)} {n(z.uniform(-2, 2))} {n(l)} 0', 'none', 0.45)
                   for x, l in ((z.uniform(x1, x2 - 34), z.uniform(14, 32)) for _ in range(anz)))


def rollstuhlzeichen(x, y, g):
    """Weißes Rollstuhlzeichen auf blauem Schild, Mitte bei x/y, Kantenlänge g."""
    s = g / 50
    o = rechteck(x - g / 2, y - g / 2, g, g, BLAU, 0.8, 5 * s)
    o += f'<g transform="translate({n(x)} {n(y)}) scale({s:.3f})" fill="none" stroke="{HELL}" stroke-width="5">'
    o += f'<circle cx="-3" cy="-17" r="4.6" fill="{HELL}" stroke="none"/><path d="M-3 -10V3H8L13 16M-3 -4H6M-7 -1A11 11 0 1 0 8 11"/></g>'
    return o


# --- Festival ---------------------------------------------------------------

def biergarnitur(p):
    """Biertisch mit zwei Bänken, Krügen und Blumen in der Dose."""
    z, o = wuerfel(2), ''
    for x in (-84, 84):
        o += rohr(f'M{x - 16} -40L{x + 14} -1M{x + 16} -40L{x - 14} -1', 2.2, '#4E7F5B')
    o += poly([(-128, -42), (124, -43), (128, -35), (-124, -34)], '#C98A45') + maserung(-116, 110, -38, z)
    for x in (-84, 84):
        o += rohr(f'M{x - 20} -76L{x + 16} -2M{x + 20} -76L{x - 16} -2', 2.4, '#4E7F5B')
    o += poly([(-136, -84), (134, -85), (138, -74), (-138, -73)], '#DDA055') + maserung(-126, 120, -79, z, 5)
    o += rohr('M-104 -24L-92 0M-72 -24L-84 0M72 -24L84 0M104 -24L92 0', 2.2, '#4E7F5B')
    o += poly([(-142, -32), (138, -33), (144, -23), (-140, -22)], '#C98A45') + maserung(-130, 126, -27, z, 5)
    for x, f in ((-66, GOLD), (38, GOLD), (66, ROSA)):
        o += pfad(f'M{x + 10} -101q11 0 10 8q-1 7 -10 6', 'none', 1.7) + pfad(f'M{x - 10} -108L{x - 9} -85H{x + 9}L{x + 10} -108Z', f, 0.9)
        o += pfad(f'M{x - 4} -103V-90M{x + 3} -103V-90', 'none', 0.5) + ballung([(x - 7, -109, 5), (x, -112, 6), (x + 7, -109, 5)], HELL, z, 0.8, None, 0)
    o += pfad('M-22 -106q-3 -16 -10 -22M-16 -106q0 -18 2 -28M-11 -106q3 -12 12 -20', 'none', 0.9)
    o += kreis(-33, -130, 6, ROSA, 0.7) + kreis(-14, -137, 7, HELL, 0.7) + kreis(2, -128, 6, ROT, 0.7) + kreis(-33, -130, 2, GOLD, 0) + kreis(-14, -137, 2.4, GOLD, 0) + kreis(2, -128, 2, GOLD, 0)
    return o + rechteck(-27, -107, 20, 22, METALL, 0.9, 2) + pfad(herz_d(-17, -96, 9), ROT, 0.5)


def foodtruck(p):
    """Foodtruck, dessen Schornstein wie ein kleiner Vulkan raucht."""
    z = wuerfel(3)
    o = ballung([(92, -236, 12), (104, -252, 16), (124, -262, 19), (150, -266, 14)], GLUT, z, 0.9, None, 0.4)
    o += pfad(herz_d(66, -262, 18, -14), ROT, 0.8) + pfad(herz_d(176, -238, 14, 16), ROSA, 0.8)
    o += pfad('M66 -196Q80 -208 82 -228Q92 -224 100 -229Q104 -208 120 -196Z', p['fels']) + pfad('M81 -229Q84 -216 88 -221Q92 -210 95 -220Q99 -216 101 -229Q92 -224 81 -229Z', LAVA, 0.7)
    karosserie = 'M-168 -34Q-172 -80 -164 -94Q-150 -128 -134 -140Q-124 -146 -98 -146L-98 -186Q-97 -198 -84 -199Q30 -203 150 -198Q162 -197 163 -184Q167 -110 163 -34Q0 -29 -168 -34Z'
    o += pfad(karosserie, PETROL, 0) + maske(karosserie, pfad('M-180 -66Q0 -58 180 -66V0H-180Z', GOLD, 0.8) + pfad('M140 -210Q150 -120 140 -20H180V-210Z', '#156873', 0)) + pfad(karosserie)
    o += pfad('M-98 -146V-34', 'none', 0.8) + pfad('M-154 -92Q-144 -122 -130 -130L-107 -131L-106 -91Q-130 -88 -154 -92Z', p['fenster']) + pfad('M-138 -98L-122 -124', 'none', 0.7, linie=HELL)
    o += rechteck(-124, -80, 13, 5, METALL, 0.7, 2)
    # Ausgabe mit Markise und Theke
    o += rechteck(-74, -158, 176, 72, SCHWARZ if not p['stern'] else GOLD, 1)
    o += rechteck(-62, -114, 34, 28, METALL2, 0.8, 3) + kreis(-45, -100, 6, DUNKEL, 0.6)
    for i, x in enumerate((-8, 10, 28)):
        o += pfad(f'M{x - 6} -86L{x - 5} -103q5 -5 10 0L{x + 6} -86Z', (ROT, GOLD, '#4E7F5B')[i], 0.7) + rechteck(x - 2, -112, 4, 6, HELL, 0.5)
    o += pfad('M58 -86V-98Q60 -112 76 -112Q92 -111 93 -98V-86Z', '#DDA055', 0.8) + pfad('M56 -98Q76 -92 95 -98', 'none', 1.4, linie='#4E7F5B')
    streifen = ''
    for i in range(8):
        a, b = -84 + i * 24.5, -80 + (i + 1) * 24.5 - 4
        a2, b2 = -96 + i * 27.5, -96 + (i + 1) * 27.5
        streifen += pfad(f'M{n(a)} -168L{n(b)} -168L{n(b2)} -140Q{n((a2 + b2) / 2)} -128 {n(a2)} -140Z', HELL if i % 2 else ROT, 0.8)
    o += streifen + poly([(-84, -90), (112, -90), (116, -80), (-88, -80)], HOLZ)
    # Lichterkette
    o += pfad('M-92 -194Q-40 -176 14 -192Q80 -176 156 -192', 'none', 0.6) + ''.join(kreis(x, y, 3.6, f, 0.5) for x, y, f in (
        (-68, -183, GOLD), (-38, -180, ROSA), (-10, -183, GOLD), (34, -186, GLUT), (62, -183, GOLD), (96, -183, ROSA), (128, -186, GOLD)))
    o += pfad(herz_d(130, -114, 34, 8), ROT) + pfad('M-172 -34Q0 -26 168 -34L167 -24Q0 -18 -172 -24Z', DUNKEL) + kreis(-166, -64, 7, GOLD if p['stern'] else HELL, 0.9)
    for x in (-112, 104):
        o += pfad(f'M{x - 32} -28Q{x - 29} -60 {x} -61Q{x + 29} -60 {x + 32} -28Z', SCHWARZ, 0.8) + kreis(x, -24, 25, SCHWARZ) + kreis(x, -24, 14, METALL) + kreis(x, -24, 5, METALL2, 0.7)
        o += ''.join(kreis(x + math.cos(a) * 9.5, -24 + math.sin(a) * 9.5, 1.4, DUNKEL, 0) for a in (i * math.pi / 2.5 for i in range(5)))
    return o


def wimpelkette(p, b=420):
    """Durchhängende Wimpelkette zwischen zwei Holzpfosten."""
    z, o = wuerfel(4), ''
    for s in (-1, 1):
        x = s * b / 2
        o += poly([(x - 5, 0), (x - 4, -190), (x + 4, -191), (x + 6, 0)], HOLZ) + pfad(f'M{n(x - 1)} -30q2 -14 0 -30M{n(x + 1)} -100q-2 -16 0 -34', 'none', 0.45) + kreis(x, -194, 7, GOLD)

    def seil(t):
        return (-b / 2 + b * t, -180 + 58 * 4 * t * (1 - t))
    farben = (ROT, GOLD, PETROL, LILA, GLUT, '#77BB3A')
    m = 13
    for i in range(m):
        t1, t2 = 0.03 + i * 0.94 / m, 0.03 + (i + 0.86) * 0.94 / m
        a, c, w = seil(t1), seil(t2), z.uniform(-7, 9)
        mx, my = (a[0] + c[0]) / 2 + w, (a[1] + c[1]) / 2 + z.uniform(33, 39)
        o += pfad(f'M{n(a[0])} {n(a[1])}L{n(c[0])} {n(c[1])}Q{n(c[0] - 2 + w * 0.7)} {n(c[1] + 17)} {n(mx)} {n(my)}Q{n(a[0] + 2 + w * 0.7)} {n(a[1] + 18)} {n(a[0])} {n(a[1])}Z', farben[i % 6], 0.9)
        if i % 4 == 1:
            o += pfad(herz_d((a[0] + c[0]) / 2 + w * 0.3, (a[1] + c[1]) / 2 + 13, 11), HELL, 0.5)
    return o + pfad(rund([seil(i / 12) for i in range(13)]), 'none', 1.1)


def wegweiser(p):
    """Wegweiser mit Bildzeichen statt Text, damit er in jeder Sprache funktioniert."""
    o = poly([(-8, 2), (-6, -120), (-7, -228), (6, -230), (7, -110), (9, 2)], HOLZ) + pfad('M-1 -14q3 -18 0 -36M2 -214q-3 9 0 18', 'none', 0.45)

    def schild(y, s, l, farbe, w):
        pts = [(-s * 24, y - 15), (s * l, y - 17), (s * (l + 20), y), (s * l, y + 15), (-s * 22, y + 16)]
        return f'<g transform="rotate({w} 0 {y})">' + poly(pts, farbe) + kreis(-3, y - 8, 1.6, METALL, 0.4) + kreis(3, y + 8, 1.6, METALL, 0.4)
    # Musik, Zelt, Essen, Teilhabe
    o += schild(-204, 1, 78, ROT, -4) + pfad('M34 -198V-216L54 -219V-201', 'none', 1, linie=HELL) + kreis(30, -197, 5, HELL, 0) + kreis(50, -200, 5, HELL, 0) + '</g>'
    o += schild(-163, -1, 74, GOLD, 3) + pfad('M-66 -153L-48 -174L-30 -153Z', '#77BB3A', 0.8) + pfad('M-53 -153L-48 -165L-43 -153Z', SCHWARZ, 0.6) + '</g>'
    o += schild(-122, 1, 66, PETROL, 2) + pfad('M28 -114V-122M23 -132V-126Q23 -121 28 -121Q33 -121 33 -126V-132M28 -132V-121M50 -114V-132Q58 -126 51 -121', 'none', 0.95, linie=HELL) + '</g>'
    o += schild(-81, -1, 62, BLAU, -3) + rollstuhlzeichen(-42, -81, 27) + '</g>'
    o += pfad(herz_d(0, -246, 32, -6), ROT)
    for x, s in ((-12, -1), (-5, -1), (9, 1), (14, 1)):
        o += pfad(f'M{x} 4q{s} -9 {s * 6} -15', 'none', 0.8)
    return o


def kuppelzelt(p, farbe='#77BB3A', dunkel='#558C27'):
    """Kuppelzelt mit gekreuzten Stangen und offenem Eingang."""
    d = 'M-86 0Q-80 -62 -26 -80Q12 -90 50 -70Q88 -48 94 0Q0 7 -86 0Z'
    o = pfad('M-50 -64L-104 -4M66 -58L112 -3', 'none', 0.7) + pfad('M-107 2l5 -9M109 3l5 -9', 'none', 1.4)
    innen = pfad('M20 -90Q56 -56 52 10H110V-90Z', dunkel, 0) + pfad('M-26 -80Q48 -56 60 6M50 -70Q-50 -62 -62 6', 'none', 0.8) + pfad('M-90 -12Q0 -4 96 -12', 'none', 0.6)
    o += pfad(d, farbe, 0) + maske(d, innen) + pfad(d)
    o += pfad('M-34 3Q-32 -40 -4 -50Q22 -40 26 3Z', p['fenster'] if p['stern'] else SCHWARZ, 0.9) + pfad('M26 3Q22 -40 -4 -50Q14 -26 34 -16Q34 -4 26 3Z', farbe, 0.8)
    return o + pfad('M-48 -82Q12 -106 68 -76L52 -66Q10 -86 -36 -70Z', GOLD, 0.9)


# --- Teilhabe ---------------------------------------------------------------

@technik
def rampe(p):
    """Rampe mit sechs Prozent Steigung, Radabweisern, zwei Handläufen und Podest oben."""
    h, l = 34, 560
    x0, x1 = -330, -330 + l
    def y(x):
        return -h * min(1, max(0, (x - x0) / l))
    o = poly([(x0, 0), (x1, -h), (330, -h), (330, 0)], HOLZ2)
    o += ''.join(poly([(x, 0), (x, y(x) + 4)], 'none', 0.7, zu=False) for x in range(-190, 330, 74))
    o += poly([(x0 - 6, 0), (x0, -7), (x1, -h - 7), (332, -h - 7), (332, -h + 2), (x1, -h + 2)], HOLZ)
    o += pfad(''.join(f'M{x} {n(y(x) - 6)}v7' for x in range(-310, 330, 20)), 'none', 0.45)
    for x in range(-314, 330, 80):
        o += rohr(f'M{x} {n(y(x) - 6)}V{n(y(x) - 80)}', 2.2)
    for dy, k in ((-82, 2.6), (-54, 2.0)):
        o += rohr(f'M{x0 + 4} {dy}L{x1} {-h + dy}H326', k)
    return o + rollstuhlzeichen(274, -h - 58, 40) + pfad(herz_d(-314, -92, 15), ROT, 0.7)


@technik
def rollstuhlpodest(p):
    """Podest mit freier Sicht zur Bühne: Geländer, Sonnendach, Sitzbank für Begleitpersonen, Hublift."""
    o = ''
    for x in range(-160, 161, 64):
        o += rohr(f'M{x} -62V-4', 2.6, METALL2)
    o += rohr('M-160 -58L-96 -6M-96 -58L-32 -6M32 -58L96 -6M96 -58L160 -6', 1.8, METALL2)
    o += poly([(-172, -76), (172, -76), (172, -62), (-172, -62)], HOLZ) + pfad(''.join(f'M{x} -75V-63' for x in range(-150, 170, 27)), 'none', 0.5)
    for x in range(-166, 167, 83):
        o += rohr(f'M{x} -76V-138', 2.4)
    o += rohr('M-168 -138H168', 2.8) + rohr('M-168 -108H168', 2)
    # Banner mit Herz, Sitzbank für Begleitpersonen
    o += rohr('M112 -76V-98M150 -76V-98', 1.8) + poly([(102, -104), (160, -104), (160, -96), (102, -96)], '#DDA055')
    o += pfad('M-122 -134Q-60 -128 -40 -134L-42 -100Q-82 -94 -120 -100Z', LILA) + pfad(herz_d(-81, -115, 22), GOLD, 0.8)
    # Sonnendach
    o += rohr('M-166 -138V-232M166 -138V-232', 2.6) + pfad('M-186 -226Q-90 -254 0 -266Q90 -254 186 -226Q160 -212 140 -224Q120 -212 94 -224Q70 -212 47 -224Q24 -212 0 -224Q-24 -212 -47 -224Q-70 -212 -94 -224Q-120 -212 -140 -224Q-160 -212 -186 -226Z', GOLD)
    o += pfad('M-94 -224Q-60 -250 0 -266Q60 -250 94 -224M-47 -224Q-28 -250 0 -266Q28 -250 47 -224', 'none', 0.6)
    o += rollstuhlzeichen(0, -34, 40)
    # Rampenansatz im Verlauf
    # Zugang ohne steile Rampe: Hublift bis auf Podesthöhe
    return o + f'<g transform="translate(238 0)">{hublift()}</g>'


@technik
def rollstuhl(p):
    """Sportlicher Rollstuhl mit bunten Speichen und Bandaufkleber."""
    o = rohr('M-4 -58H-40L-52 -14H-66', 2.6, ROT) + rohr('M-38 -52L-34 -12', 2, METALL2) + kreis(-34, -9, 9, SCHWARZ) + kreis(-34, -9, 4, METALL, 0.6)
    o += rohr('M20 -56L30 -108H42', 2.6, METALL2) + pfad('M16 -62Q24 -88 27 -106L36 -104Q33 -82 26 -58Z', LILA) + poly([(-40, -64), (22, -63), (22, -54), (-40, -55)], LILA)
    o += rohr('M-8 -62Q-8 -84 16 -84', 2.4, METALL2) + kreis(8, -32, 33, 'none', 2.4) + kreis(8, -32, 33, 'none', 0.9, linie=METALL)
    o += kreis(8, -32, 26, 'none', 0.5) + ''.join(pfad(f'M8 -32L{n(8 + math.cos(a) * 30)} {n(-32 + math.sin(a) * 30)}', 'none', 0.8, linie=(GOLD, ROSA, PETROL)[i % 3]) for i, a in enumerate(j * math.pi / 6 for j in range(12)))
    return o + pfad(herz_d(8, -31, 19, 0), ROT, 0.8)


def ruhezelt(p):
    """Ruhezelt: helle Pagode mit Vorhang, Kissen, Laterne und Mondfahne. Gedämpfte Farben."""
    o = poly([(-2, -196), (-2, -238), (2, -238), (2, -196)], HOLZ) + pfad('M2 -238Q22 -246 42 -236Q36 -226 42 -216Q22 -224 2 -216Z', '#7E9CC4') + pfad('M22 -235a8 8 0 1 0 5 12a7 7 0 0 1 -5 -12Z', HELL, 0.6)
    wand = 'M-112 0Q-108 -60 -112 -112L112 -112Q108 -56 112 0Z'
    o += pfad(wand, '#DDE6EE', 0) + maske(wand, pfad('M64 -112Q74 -50 66 0H130V-112Z', '#B9C8D8', 0) + pfad('M-88 -112Q-82 -60 -88 0M-66 -112Q-72 -60 -66 0M66 -112Q74 -60 66 0M90 -112Q84 -60 92 0', 'none', 0.55)) + pfad(wand)
    o += pfad('M-48 0Q-50 -72 0 -110Q50 -72 48 0Z', '#5B6E94' if not p['stern'] else GOLD)
    o += pfad('M-28 -6Q-34 -26 -14 -28Q12 -32 18 -18Q22 -4 12 -2Q-14 2 -28 -6Z', LILA, 0.9) + pfad('M-2 -4Q-4 -20 14 -20Q34 -22 36 -10Q36 0 24 1Q6 2 -2 -4Z', PETROL, 0.9)
    o += pfad('M-48 1Q-52 -72 0 -111Q-18 -70 -34 -54Q-28 -20 -32 1Z', HELL) + pfad('M48 1Q52 -72 0 -111Q18 -70 34 -54Q28 -20 32 1Z', HELL) + pfad('M-37 -56l-9 3M37 -56l9 3', 'none', 1.6, linie=GOLD)
    o += pfad('M-130 -108Q-60 -132 -28 -164Q-10 -182 0 -202Q10 -182 28 -164Q60 -132 130 -108Q112 -92 98 -106Q80 -92 65 -106Q48 -92 33 -106Q16 -92 0 -106Q-16 -92 -33 -106Q-48 -92 -65 -106Q-80 -92 -98 -106Q-112 -92 -130 -108Z', '#7E9CC4')
    o += pfad('M0 -202Q10 -160 33 -106M0 -202Q-10 -160 -33 -106M28 -164Q66 -130 98 -106M-28 -164Q-66 -130 -98 -106', 'none', 0.6)
    o += pfad('M-112 -112L-146 -2M112 -112L146 -2', 'none', 0.7)
    # Laterne
    o += pfad('M82 -28Q90 -42 98 -28', 'none', 0.8) + rechteck(80, -28, 20, 28, GOLD, 0.9, 3) + rechteck(77, -31, 26, 6, DUNKEL, 0.7, 2) + rechteck(77, -4, 26, 6, DUNKEL, 0.7, 2)
    return o


# --- Eifel --------------------------------------------------------------------

def traktor(p):
    """Alter Traktor, fährt nach links; aus dem Auspuff kommen Herzen."""
    z = wuerfel(9)
    o = ballung([(-62, -166, 8), (-54, -180, 11), (-38, -190, 13)], p['dampf'], z, 0.8, None, 0.3) + pfad(herz_d(-76, -198, 20, -12), ROT, 0.9) + pfad(herz_d(-10, -206, 14, 14), ROSA, 0.8)
    o += pfad('M-68 -112L-67 -154Q-66 -160 -58 -159L-57 -112Z', DUNKEL)
    # Dach und Sitz
    o += rohr('M18 -92L26 -168M92 -100L86 -168', 2.4, DUNKEL) + pfad('M8 -168Q54 -182 106 -167L104 -158Q54 -170 10 -159Z', '#4E7F5B')
    o += pfad('M58 -88Q54 -98 66 -98H84Q88 -124 96 -123Q102 -120 96 -88Z', SCHWARZ) + rohr('M22 -88L38 -116', 2) + pfad('M26 -122L50 -110', 'none', 2.6)
    # Haube
    haube = 'M-134 -58Q-140 -92 -130 -108Q-126 -116 -110 -116Q-40 -116 18 -104Q26 -80 20 -52Q-60 -48 -134 -58Z'
    o += pfad(haube, '#4E7F5B', 0) + maske(haube, pfad('M-150 -72Q-60 -62 30 -70V-40H-150Z', '#38604A', 0) + pfad('M-116 -118V-50M-96 -100H-34M-96 -91H-34M-96 -82H-34', 'none', 0.7)) + pfad(haube)
    o += pfad('M-126 -104V-66', 'none', 0.6) + kreis(-128, -86, 8.5, GOLD) + pfad(herz_d(-8, -86, 20, 6), ROT, 0.8)
    o += pfad('M-120 -54Q0 -46 88 -54L84 -36Q0 -32 -112 -40Z', DUNKEL)
    # Kotflügel und Räder
    def rad(x, r, m):
        d = ''
        for i in range(m * 2):
            a, rr = math.pi * i / m, r if i % 2 else r * 0.92
            a2 = a + math.pi / m * 0.8
            d += f'{"L" if d else "M"}{n(x + math.cos(a) * rr)} {n(-r + math.sin(a) * rr)}L{n(x + math.cos(a2) * rr)} {n(-r + math.sin(a2) * rr)}'
        s = pfad(d + 'Z', SCHWARZ) + kreis(x, -r, r * 0.62, ROT) + kreis(x, -r, r * 0.42, '#B71C33', 0.6) + kreis(x, -r, r * 0.16, METALL, 0.8)
        return s + ''.join(kreis(x + math.cos(a) * r * 0.3, -r + math.sin(a) * r * 0.3, r * 0.04 + 1, DUNKEL, 0) for a in (i * math.pi / 3 for i in range(6)))
    o += rad(66, 52, 15) + pfad('M8 -58Q12 -114 66 -117Q104 -116 122 -86L112 -80Q96 -104 66 -105Q24 -102 20 -54Z', '#4E7F5B')
    o += rad(-94, 30, 12)
    return o + pfad('M-60 -4q-6 -3 -12 2M118 -3q8 -4 14 2', 'none', 0.8)


def strohballen(p):
    """Rundballen, von schräg vorn: Spirale, Netz und lose Halme."""
    z = wuerfel(6)
    o = pfad('M-34 -104Q40 -112 66 -106Q104 -92 106 -52Q104 -10 70 2L-34 1Z', '#C9973A')
    o += pfad('M-4 -106Q30 -80 28 -50Q28 -20 2 2M28 -108Q62 -84 60 -52Q60 -20 36 2M56 -107Q88 -84 86 -52Q86 -22 64 2', 'none', 0.55)
    o += pfad(rund([(-34 + math.cos(a) * 52 * (1 + z.uniform(-0.025, 0.025)), -52 + math.sin(a) * 53 * (1 + z.uniform(-0.025, 0.025))) for a in (i * math.pi / 8 for i in range(16))], True), '#E9C15B')
    sp = [(-34 + math.cos(a) * (4 + a * 2.15), -52 + math.sin(a) * (4 + a * 2.2)) for a in (i * 0.55 for i in range(36))]
    o += pfad(rund(sp), 'none', 0.65, linie='#8F6420')
    for _ in range(26):
        a, r = z.uniform(0, 2 * math.pi), z.uniform(14, 46)
        x, y = -34 + math.cos(a) * r, -52 + math.sin(a) * r
        o += pfad(f'M{n(x)} {n(y)}q{n(-math.sin(a) * 6)} {n(math.cos(a) * 6)} {n(-math.sin(a) * 11 + z.uniform(-3, 3))} {n(math.cos(a) * 11)}', 'none', 0.5, linie='#8F6420')
    for x, y, a, b in ((-84, -20, -13, 4), (-74, -88, -10, -8), (-20, -106, 3, -11), (74, -103, 9, -9), (104, -30, 11, 5), (-60, 0, -12, 6), (50, 2, 10, 6), (84, -2, 14, 4)):
        o += pfad(f'M{x} {y}q{a * 0.4} {b * 0.9} {a} {b}', 'none', 1.5) + pfad(f'M{x} {y}q{a * 0.4} {b * 0.9} {a} {b}', 'none', 0.6, linie='#E9C15B')
    return o


def kuh(p):
    """Kuh mit Kopfhörern, blickt nach links und hört Musik."""
    fell, fleck = p['putz'], '#7A3F2A'

    def bein(x, s, farbe):
        q = [(x - 11, -60), (x - 7, -34), (x - 6 + s, -22), (x - 6, -7), (x + 7, -7), (x + 6 + s, -22), (x + 7, -36), (x + 13, -60)]
        return pfad(hand(q), farbe) + pfad(f'M{x - 7} -8L{x - 9} 1H{x + 9}L{x + 8} -8Z', DUNKEL, 0.9)
    o = bein(-50, 1, p['putz2']) + bein(74, -2, p['putz2'])
    schwanz = 'M90 -104Q112 -98 108 -70Q106 -56 111 -46'
    o += pfad(schwanz, 'none', 2.8) + pfad(schwanz, 'none', 1.2, linie=fell) + pfad('M107 -50Q98 -36 106 -24Q110 -30 113 -22Q122 -34 115 -50Z', fleck)
    o += pfad('M30 -46Q30 -26 44 -26Q60 -26 62 -46Z', ROSA) + pfad('M39 -28v7M50 -28v7', 'none', 1.5)
    rumpf = rund([(-100, -134), (-78, -118), (-48, -112), (0, -109), (48, -114), (82, -112), (95, -96), (94, -68), (78, -48), (40, -42), (-6, -36), (-44, -40), (-74, -52), (-92, -74), (-108, -98)], True)
    innen = pfad(rund([(-40, -120), (-8, -118), (10, -96), (0, -72), (-24, -66), (-46, -82), (-52, -104)], True), fleck, 0.8)
    innen += pfad(rund([(46, -120), (100, -120), (104, -78), (80, -70), (66, -86), (48, -92)], True), fleck, 0.8) + pfad(rund([(12, -56), (32, -62), (44, -46), (26, -34), (8, -40)], True), fleck, 0.8)
    innen += pfad('M-92 -108Q-84 -92 -88 -76M-66 -58Q-58 -66 -60 -80M74 -50Q66 -62 72 -76', 'none', 0.6)
    o += bein(-66, 0, fell) + bein(60, 0, fell) + pfad(rumpf, fell, 0) + maske(rumpf, innen) + pfad(rumpf)
    # Kopf
    o += pfad('M-104 -146Q-104 -160 -94 -164Q-98 -152 -94 -143Z', '#EADBBC', 0.9)
    kopf = rund([(-90, -140), (-106, -149), (-122, -142), (-134, -122), (-146, -104), (-148, -90), (-138, -82), (-122, -84), (-106, -94), (-92, -108), (-86, -124)], True)
    ki = pfad(rund([(-128, -152), (-114, -128), (-104, -108), (-88, -98), (-76, -130), (-96, -156)], True), fleck, 0.8)
    ki += pfad(rund([(-140, -114), (-128, -106), (-122, -92), (-122, -76), (-160, -76), (-160, -110)], True), '#E9A9A0', 0.8)
    o += pfad(kopf, fell, 0) + maske(kopf, ki) + pfad(kopf)
    o += kreis(-121, -124, 5.4, '#FBF6E9', 0.8) + kreis(-122.5, -123, 2.6, SCHWARZ, 0) + pfad('M-128 -130Q-121 -134 -114 -128', 'none', 0.9)
    o += kreis(-140, -97, 2.4, SCHWARZ, 0) + pfad('M-143 -88Q-132 -84 -126 -90', 'none', 0.8)
    # Kopfhörer
    b = 'M-98 -124Q-92 -154 -110 -156Q-122 -156 -124 -147'
    o += pfad(b, 'none', 3.6) + pfad(b, 'none', 2, linie=ROT) + kreis(-98, -121, 13.5, ROT) + kreis(-98, -121, 7.5, SCHWARZ, 0.7) + pfad(herz_d(-98, -120.5, 8), GOLD, 0)
    # Glocke und Musik
    o += pfad('M-105 -100Q-92 -78 -66 -90', 'none', 2.6) + pfad('M-105 -100Q-92 -78 -66 -90', 'none', 1.3, linie=HOLZ) + pfad('M-97 -86L-101 -70Q-91 -65 -82 -70L-86 -86Z', GOLD, 0.9) + kreis(-91, -66, 2.8, DUNKEL, 0.5)
    o += pfad('M-160 -150V-172L-144 -176V-155', 'none', 1.2) + kreis(-164, -149, 5, SCHWARZ, 0, ry=4) + kreis(-148, -154, 5, SCHWARZ, 0, ry=4)
    o += pfad(herz_d(-176, -120, 14, -12), ROSA, 0.8)
    return o + pfad('M-92 4q-1 -8 -6 -13M-88 4q2 -8 7 -12M36 4q-1 -8 -5 -12M40 4q2 -8 6 -12', 'none', 0.8)




def lavabrocken(p):
    """Erkalteter Lavabrocken mit Poren; in den Rissen glüht es noch."""
    d = hand([(-58, 2), (-68, -14), (-62, -34), (-46, -42), (-38, -60), (-16, -72), (6, -68), (22, -74), (42, -58), (50, -40), (64, -28), (66, -8), (56, 3), (10, 1)])
    innen = pfad(hand([(22, -80), (16, -52), (30, -30), (20, 8), (80, 8), (80, -80)]), p['fels2'], 0)
    risse = ([(-66, -22), (-44, -26), (-30, -14), (-12, -20), (4, -8), (20, 6)], [(-30, -14), (-34, 4)], [(-14, -72), (-8, -50), (10, -42), (18, -24), (42, -20), (68, -26)], [(10, -42), (4, -24), (-12, -20)])
    # Erst alle Konturen, dann Lava, dann Glut: So laufen die Risse ohne Naht ineinander
    def riss(a, breite):
        m = len(a) - 1
        return strom(a, [breite * (0.55 + 0.75 * math.sin(math.pi * (i + 0.4) / (m + 0.8))) for i in range(m + 1)])
    innen += ''.join(pfad(riss(a, 8), LAVA, 1.4) for a in risse) + ''.join(pfad(riss(a, 8), LAVA, 0) for a in risse)
    innen += ''.join(pfad(riss(a, 3.2), GOLD, 0) for a in risse)
    z = wuerfel(8)
    for x, y in ((-46, -14), (-26, -40), (-10, -36), (-30, -54), (34, -48), (48, -8), (30, -8), (2, -58), (-16, -6), (26, -62)):
        innen += kreis(x, y, z.uniform(2, 4.4), p['fels2'], 0.55, ry=z.uniform(1.6, 3))
    o = pfad(d, p['fels'], 0) + maske(d, innen) + pfad(d)
    return o + pfad('M-22 -82q-6 -8 0 -15t0 -14M8 -80q-6 -8 0 -15t0 -16M34 -78q-5 -7 0 -13', 'none', 0.8, linie=GLUT)


OBJEKTE_FESTIVAL = dict(
    biergarnitur=(biergarnitur, (-155, -155, 310, 165)), foodtruck=(foodtruck, (-190, -290, 390, 300)),
    wimpelkette=(wimpelkette, (-230, -210, 460, 220)), wegweiser=(wegweiser, (-115, -275, 230, 290)),
    kuppelzelt=(kuppelzelt, (-118, -105, 242, 120)),
    rampe=(rampe, (-350, -135, 700, 145)), rollstuhlpodest=(rollstuhlpodest, (-200, -280, 515, 290)),
    rollstuhl=(rollstuhl, (-80, -120, 135, 132)), ruhezelt=(ruhezelt, (-158, -255, 316, 268)),
    traktor=(traktor, (-150, -225, 295, 235)), strohballen=(strohballen, (-105, -125, 225, 140)),
    kuh=(kuh, (-195, -190, 325, 203)), lavabrocken=(lavabrocken, (-80, -120, 160, 130)),
)
