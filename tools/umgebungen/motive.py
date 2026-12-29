"""Motive für den Stil „Metal-Plattencover“: Schädel, Kerzen, Funken, Dornen, Tourbus. Keine Gesichter an Dingen."""

import math

from freihand import eck, eck_d, kasten, schrift, stab, strich
from zeichnen import kreis, maske, pfad, rund, schraffur, setze, strom, wuerfel

SCHWARZ, RUSS, EISEN, EISEN2 = '#131211', '#24272D', '#4A4F52', '#2E3236'
KNOCHEN, KNOCHEN2 = '#D8CDAE', '#9C8F70'
BLUT, BLUT2 = '#7E1A20', '#4C1014'
GLUT, LAVA, GOLD = '#F7871D', '#E33E12', '#FFB92E'
HORN, HORN2 = '#8A7A5A', '#5A4E39'
DORN = '#3B2A1E'


def spitz(pts, zu=True):
    """Vieleck mit harten Ecken: für Blitze, Splitter, Nieten."""
    return 'M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in pts) + ('Z' if zu else '')


def blitz_d(x, y, g, w=0.0):
    c, s = math.cos(math.radians(w)), math.sin(math.radians(w))
    q = [(0.12, -0.5), (-0.3, 0.06), (-0.04, 0.04), (-0.2, 0.52), (0.3, -0.12), (0.04, -0.08), (0.3, -0.5)]
    return spitz([(x + g * (a * c - b * s), y + g * (a * s + b * c)) for a, b in q])


def funken(x, y, b, h, anz=16, seed=1):
    """Funkenflug: nach oben dünner und kleiner, als kurze Splitter statt Herzen."""
    z = wuerfel(seed)
    o = ''
    for i in range(anz):
        t = (i + z.random()) / anz
        px = x + z.uniform(-1, 1) * b * (0.25 + 0.75 * t)
        py = y - h * t
        l = z.uniform(9, 20) * (1.15 - 0.6 * t)
        w = z.uniform(-0.7, 0.7) + (px - x) / b * 0.6
        dx, dy = math.sin(w) * l, -math.cos(w) * l
        q = l * 0.24
        o += pfad(spitz([(px, py), (px + dx * 0.4 - dy / l * q, py + dy * 0.4 + dx / l * q), (px + dx, py + dy), (px + dx * 0.4 + dy / l * q, py + dy * 0.4 - dx / l * q)]),
                  (LAVA, GLUT, GOLD)[z.randrange(3)], 0.5)
    return o


def riss(x, y, l, w=90, seed=1, k=0.8):
    """Sprung in Glas, Putz oder Holz."""
    z = wuerfel(seed)
    a, pts, o = math.radians(w), [(x, y)], ''
    for i in range(5):
        a2 = a + z.uniform(-0.8, 0.8)
        x, y = x + math.cos(a2) * l / 5, y + math.sin(a2) * l / 5
        pts.append((x, y))
        if i in (1, 3):
            a3 = a2 + z.choice((-1, 1)) * z.uniform(0.6, 1.1)
            o += pfad(spitz([(x, y), (x + math.cos(a3) * l * 0.16, y + math.sin(a3) * l * 0.16)], False), 'none', k * 0.8)
    return pfad(spitz(pts, False), 'none', k) + o


def kerze(h=46, an=True, b=14):
    """Tropfkerze mit Wachsnasen; Nullpunkt = Fuß."""
    o = ''
    if an:
        o += ''.join(f'<circle cx="0" cy="{-h - 14}" r="{r}" fill="{GLUT}" fill-opacity=".14"/>' for r in (40, 24))
    r = b / 2
    d = f'M{-r} 0L{-r - 1} {-h * 0.45}Q{-r - 5} {-h * 0.6} {-r} {-h * 0.72}L{-r + 1} {-h}Q0 {-h - 4} {r} {-h + 2}L{r + 1} {-h * 0.62}Q{r + 6} {-h * 0.44} {r} {-h * 0.3}L{r + 1} 0Z'
    o += pfad(d, KNOCHEN) + pfad(f'M{-r * 0.2} {-h + 4}Q{-r * 0.6} {-h * 0.7} {-r * 0.1} {-h * 0.55}M{r * 0.5} {-h * 0.3}V-3', 'none', 0.6) + strich([(0, -h - 1), (1, -h - 7)], 0.9)
    if an:
        o += pfad(f'M-5 {-h - 7}Q-8 {-h - 17} 2 {-h - 32}Q2 {-h - 22} 7 {-h - 15}Q8 {-h - 7} 1 {-h - 5}Q-3 {-h - 5} -5 {-h - 7}Z', GOLD, 0.8)
    return o


def _geweihstange(s):
    haupt = [(s * 17, -96), (s * 44, -122), (s * 84, -134), (s * 122, -160), (s * 142, -208)]
    o = ''
    for q, b in (([(s * 48, -122), (s * 46, -150), (s * 60, -182)], [11, 9, 1.5]), ([(s * 88, -134), (s * 86, -166), (s * 100, -200)], [11, 9, 1.5]),
                 ([(s * 120, -158), (s * 146, -164), (s * 170, -188)], [10, 7, 1.5]), ([(s * 26, -104), (s * 22, -124), (s * 34, -146)], [9, 6, 1.5])):
        o += pfad(strom(q, b), HORN)
    d = strom(haupt, [15, 14, 13, 10, 1.5])
    return o + pfad(d, HORN, 0) + maske(d, pfad(strom([(a, b + 6) for a, b in haupt], [9, 8, 7, 5, 1]), HORN2, 0)) + pfad(d)


def hirschschaedel(an=True, hoerer=True):
    """Hirschschädel mit Kerzen im Geweih und Kopfhörern. Nullpunkt = Kiefer unten."""
    o = _geweihstange(-1) + _geweihstange(1)
    for x, y in ((-84, -134), (84, -134), (-122, -160), (122, -160)):
        o += f'<g transform="translate({x} {y - 3})">{kerze(24, an, 11)}</g>'
    d = ('M-15 0L-19 -26Q-24 -44 -27 -54L-41 -62Q-46 -76 -36 -88Q-24 -104 0 -105Q24 -104 36 -88Q46 -76 41 -62L27 -54Q24 -44 19 -26L15 0L6 -6L0 2L-6 -6Z')
    i = pfad('M12 -108Q24 -80 14 -54Q20 -30 8 4H50V-108Z', KNOCHEN2, 0) + pfad('M0 -103L-3 -90L3 -80L-1 -68', 'none', 0.7)
    i += pfad('M-9 -46L-6 -22M9 -46L6 -22', 'none', 0.7)
    o += pfad(d, KNOCHEN, 0) + maske(d, i) + pfad(d, 'none', 1.1)
    o += ''.join(pfad(f'M{s * 13} -72Q{s * 20} -84 {s * 33} -78Q{s * 34} -64 {s * 24} -59Q{s * 14} -60 {s * 13} -72Z', SCHWARZ) for s in (-1, 1))
    o += pfad('M-2 -34L-10 -15Q-6 -9 -2 -14ZM2 -34L10 -15Q6 -9 2 -14Z', SCHWARZ, 0.6)
    if hoerer:
        b = 'M-43 -68C-50 -126 50 -126 43 -68'
        o += pfad(b, 'none', 3.6) + pfad(b, 'none', 1.8, linie=BLUT)
        o += ''.join(kasten(x, -86, 18, 38, BLUT, 1, 7, 2) + pfad(blitz_d(x + 9, -67, 20), GOLD, 0) for x in (-54, 36))
    return o


def rinderschaedel():
    """Rinderschädel für Giebel und Kühler. 150 breit, 110 hoch, Nullpunkt = Schnauze."""
    o = ''
    for s in (-1, 1):
        q = [(s * 24, -76), (s * 50, -84), (s * 72, -98), (s * 74, -126)]
        d = strom(q, [19, 17, 12, 1.5])
        o += pfad(d, HORN, 0) + maske(d, pfad(strom([(a, b + 7) for a, b in q], [10, 9, 6, 1]), HORN2, 0)) + pfad(d)
    d = 'M-12 0L-18 -22Q-17 -40 -25 -50L-35 -58Q-36 -76 -24 -86Q0 -94 24 -86Q36 -76 35 -58L25 -50Q17 -40 18 -22L12 0L4 -5L-4 -5Z'
    o += pfad(d, KNOCHEN, 0) + maske(d, pfad('M10 -96Q20 -66 10 -46Q16 -20 6 4H44V-96Z', KNOCHEN2, 0) + pfad('M2 -90L-3 -76L3 -66', 'none', 0.7)) + pfad(d)
    o += ''.join(pfad(f'M{s * 11} -62Q{s * 17} -72 {s * 28} -67Q{s * 28} -55 {s * 19} -52Q{s * 11} -54 {s * 11} -62Z', SCHWARZ, 0.8) for s in (-1, 1))
    return o + pfad('M-2 -28L-9 -11Q-5 -7 -2 -11ZM2 -28L9 -11Q5 -7 2 -11Z', SCHWARZ, 0.6)


def schaedel_d(x, y, g):
    """Umriss eines Menschenschädels von vorn, Höhe g, Mitte bei x/y."""
    q = [(0, -0.5), (0.24, -0.46), (0.4, -0.29), (0.43, -0.06), (0.37, 0.1), (0.35, 0.2), (0.23, 0.26), (0.22, 0.44), (0.1, 0.5), (0, 0.49)]
    r = q + [(-a, b) for a, b in q[-2:0:-1]]
    return rund([(x + a * g, y + b * g) for a, b in r], True)


def spiegelschaedel(g=128):
    """Discokugel als Schädel, hängt an einer Kette (Nullpunkt = Aufhängung)."""
    my = 58 + g / 2
    d = schaedel_d(0, my, g)
    z, i = wuerfel(3), ''
    farben = ('#7C878C', '#A9B2B4', '#55606A', '#3B434C', '#D8CDAE', '#8E979B', '#5B4A78')
    m = 9
    for r in range(m):
        for s in range(m):
            w, w2 = (math.sin((t / m - 0.5) * math.pi) * g * 0.46 for t in (s, s + 1))
            y = 58 + r * g / m
            i += eck([(w, y + 1), (w2, y + 1), (w2, y + g / m + 1), (w, y + g / m + 1)], z.choice(farben[:4] if s > 5 else farben), 0.45, 1, 2)
    i += ''.join(pfad(rund([(s * g * a, my + g * b) for a, b in ((0.07, 0.0), (0.12, -0.1), (0.25, -0.13), (0.33, -0.03), (0.28, 0.09), (0.14, 0.1))], True), SCHWARZ) for s in (-1, 1))
    i += pfad(spitz([(0, my + g * 0.08), (g * 0.075, my + g * 0.22), (g * 0.02, my + g * 0.2), (-g * 0.02, my + g * 0.2), (-g * 0.075, my + g * 0.22)]), SCHWARZ)
    i += ''.join(strich([(g * a, my + g * 0.33), (g * a * 1.05, my + g * 0.5)], 1.1) for a in (-0.15, -0.09, -0.03, 0.03, 0.09, 0.15)) + strich([(-g * 0.24, my + g * 0.34), (g * 0.24, my + g * 0.34)], 1)
    kette = ''.join(kreis(0, 6 + j * 11, 4 if j % 2 else 6, 'none', 0.9, ry=7) for j in range(5))
    return kette + maske(d, i) + pfad(d, 'none', 1.2)


def dornranke(pts, seed=1, dicke=9, farbe=DORN):
    """Kahler, dorniger Trieb, der sich um Balken windet."""
    z = wuerfel(seed)
    o = ''
    for i, ((a, b), (c, d)) in enumerate(zip(pts, pts[1:])):
        l = math.dist((a, b), (c, d)) or 1
        for t in (0.3, 0.7):
            x, y, s = a + (c - a) * t, b + (d - b) * t, 1 if (i + (t > 0.5)) % 2 else -1
            nx, ny, h = -(d - b) / l * s, (c - a) / l * s, z.uniform(11, 19)
            tx, ty = (c - a) / l * 4.5, (d - b) / l * 4.5
            o += pfad(spitz([(x - tx, y - ty), (x + nx * h + tx, y + ny * h + ty), (x + tx, y + ty)]), farbe, 0.7)
    return o + pfad(strom(pts, [dicke * (1 - 0.8 * i / (len(pts) - 1)) for i in range(len(pts))]), farbe)


def distel():
    """Vertrocknete Disteln in einer verbeulten Farbtonne. 100 breit, 140 hoch."""
    o = ''
    for x, y, w in ((-26, -108, -18), (4, -134, 3), (30, -100, 22)):
        o += pfad(strom([(x * 0.3, -44), (x * 0.55, -74), (x, y)], [6, 5, 4]), '#39422F')
        o += ''.join(pfad(spitz([(x * 0.5, q), (x * 0.5 + s * 19, q - 15), (x * 0.55, q - 9)]), '#39422F', 0.7) for q, s in ((-62, -1), (-74, 1), (-86, -1)))
        kopf = ''.join(f'M{a * 0.5} 0L{a * 1.7} -23' for a in (-9, -5, 0, 5, 9))
        o += f'<g transform="translate({x} {y}) rotate({w})">' + pfad(spitz([(-8, -6), (-16, -24), (-8, -18), (-5, -29), (0, -19), (6, -29), (8, -18), (16, -23), (8, -6)]), '#5B2F6B', 0.8)
        o += pfad(kopf, 'none', 0.5) + kreis(0, 0, 10, '#39422F', 0.9, ry=9) + '</g>'
    t = eck_d([(-27, -48), (27, -48), (24, 0), (-24, 0)], 3)
    o += pfad(t, EISEN, 0) + maske(t, pfad('M8 -50Q14 -24 6 4H40V-50Z', EISEN2, 0) + pfad(spitz([(-30, -8), (-18, -16), (-10, -8), (2, -13), (6, 4), (-30, 4)]), '#6A3A22', 0)) + pfad(t)
    return o + strich([(-26, -33), (26, -32)], 0.9) + kasten(-30, -52, 60, 8, EISEN, 1, 3, 2)


def bus(an=False):
    """Alter Linienbus als Tourbus: Rammbügel, Rinderschädel am Kühler, gesprungene Scheibe, Boxen auf dem Dach."""
    o = ''.join(kasten(x, -28, 32, 30, SCHWARZ, 1, 5) for x in (-74, 42))
    o += ''.join(stab([(s * 80, -148), (s * 100, -138)], 5, SCHWARZ, 0.5) + kasten(s * 100 - 8, -142, 16, 36, SCHWARZ, 1, 4, 2) for s in (-1, 1))
    # Dachlast
    o += kasten(-58, -206, 44, 32, RUSS, 1, 3) + kreis(-36, -190, 11, EISEN, 0.8) + kreis(-36, -190, 4, SCHWARZ, 0) + kasten(-10, -200, 62, 26, '#3A2A1E', 1, 3) + strich([(6, -200), (6, -174)], 0.8) + strich([(36, -200), (36, -174)], 0.8)
    k = [(-80, -166), (-68, -178), (68, -178), (80, -166), (86, -22), (-86, -22)]
    kd = eck_d(k, 6)
    o += pfad(kd, BLUT, 0) + maske(kd, pfad('M48 -190Q62 -90 52 0H110V-190Z', BLUT2, 0) + pfad(spitz([(-90, -40), (-70, -52), (-58, -38), (-40, -46), (-30, -20), (-90, -10)]), '#5A3220', 0.6) + schraffur(kd, 0.8)) + pfad(kd, 'none', 1.2)
    o += kasten(-50, -174, 100, 22, SCHWARZ, 0.9, 3, 2) + schrift('Dorfmitte', 0, -157, 18, GOLD if an else KNOCHEN)
    for s in (-1, 1):
        q = eck_d([(s * 4, -144), (s * 66, -141), (s * 71, -86), (s * 4, -86)], 4)
        o += pfad(q, '#E08A24' if an else '#2B3E42', 0) + maske(q, pfad(spitz([(s * 14, -80), (s * 36, -150), (s * 48, -150), (s * 26, -80)]), '#F0B04A' if an else '#4F6A6C', 0)) + pfad(q)
        o += strich([(s * 12, -84), (s * 46, -112)], 1.3)
    o += riss(44, -140, 40, 105, 4, 0.7)
    # Kühler, Lampen, Bügel
    o += kasten(-34, -78, 68, 46, SCHWARZ, 1, 4) + ''.join(strich([(x, -74), (x, -36)], 0.9, linie=EISEN) for x in range(-27, 33, 9))
    for x in (-60, 60):
        hell = an or x < 0
        o += (''.join(f'<circle cx="{x}" cy="-54" r="{r}" fill="{GOLD}" fill-opacity=".2"/>' for r in (36, 22)) if an else '') + kreis(x, -54, 14, EISEN) + kreis(x, -54, 9.5, GOLD if hell else '#8E8868', 0.8)
    o += riss(54, -60, 14, 50, 9, 0.6) + setze(rinderschaedel, 0, -34, 0.44)
    o += stab([(-82, -26), (82, -26)], 9, EISEN, 1) + ''.join(pfad(spitz([(x - 6, -31), (x, -44), (x + 6, -31)]), KNOCHEN, 0.7) for x in (-70, -48, 48, 70))
    return o
