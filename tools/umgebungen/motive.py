"""Motive für den Stil „Metal-Plattencover“: Plektren, Geweih, Kerzen, Funken, Hopfen, Tourbus sowie die Zeichen des Festivals.

Zeichen: logo(), regenbogenflagge(), anarchie(). Keine Waffen, nichts nach Halloween, keine gezackten Blitze.
"""

import math

from bewegung import lebt, nur_bewegt, rege, teil
from freihand import eck, eck_d, kasten, schrift, stab, strich
from metal import monogramm
from rock import CI_GOLD, CI_GRUEN
from zeichnen import kreis, maske, pfad, rund, schraffur, setze, strom, wuerfel

SCHWARZ, RUSS, EISEN, EISEN2 = '#131211', '#24272D', '#4A4F52', '#2E3236'
KNOCHEN, KNOCHEN2 = '#D8CDAE', '#9C8F70'
BLUT, BLUT2 = '#7E1A20', '#4C1014'
GLUT, LAVA, GOLD = '#F7871D', '#E33E12', '#FFB92E'
HORN, HORN2 = '#8A7A5A', '#5A4E39'
DORN = '#3B2A1E'
# Lila nur als Licht: rgb() bleibt beim Umfärben unverändert
CI_LILA = 'rgb(131,0,233)'
REGENBOGEN = ('#E42441', '#F7871D', '#FFD23E', '#3E9B4F', '#2F6FC4', '#8300E9')


def spitz(pts, zu=True):
    """Vieleck mit harten Ecken: für Splitter und Nieten."""
    return 'M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in pts) + ('Z' if zu else '')


def logo(b=100, farbe=KNOCHEN):
    """Jeff-Dich-Monogramm, Mitte bei 0/0, Breite b."""
    return monogramm(farbe, 0, 0, b)


def regenbogenflagge(b=120, h=76, welle=5):
    """Regenbogenflagge aus Stoff mit leicht ausgefranstem Rand, Mitte bei 0/0."""
    if lebt('tuch'):
        from elemente import tuch
        return f'<g transform="translate({-b / 2:g} {-h / 2:g})" data-teil="tuch">{tuch(b, h, welle, 18)}<path d="M0 0V{h}" fill="none" stroke="#0D0E0E" stroke-width="3"/></g>'

    def y(x, t):
        return -h / 2 + h * t + math.sin((x / b + 0.5) * math.pi * 2) * welle

    def kante(t, zurueck=False):
        xs = [-b / 2 + b * i / 10 for i in range(11)]
        return ' '.join(f'{x:.1f} {y(x, t):.1f}' for x in (xs[::-1] if zurueck else xs))
    d = 'M' + kante(0) + 'L' + ' '.join(f'{b / 2 - (i % 2) * b * 0.035:.1f} {y(b / 2, i / 8):.1f}' for i in range(1, 8)) + 'L' + kante(1, True) + 'Z'
    i = ''.join(f'<path fill="{f}" d="M{kante(j / 6)}L{kante((j + 1.15) / 6, True)}Z"/>' for j, f in enumerate(REGENBOGEN))
    falten = ''.join(pfad(strom([(x, y(x, 0.04)), (x + b * 0.03, y(x, 0.5)), (x, y(x, 0.96))], [0.6, b * 0.022, 0.6]), SCHWARZ, 0) for x in (-b * 0.22, b * 0.26))
    return maske(d, i + f'<g opacity=".35">{falten}</g>') + pfad(d, 'none', 1)


def anarchie(g=100, farbe=KNOCHEN):
    """Anarchiezeichen wie mit dem Pinsel gemalt, Mitte bei 0/0, Kreisdurchmesser g."""
    r, w = g / 2, g * 0.085
    kreisbahn = [(math.cos(math.radians(a)) * r * (1 + 0.02 * math.sin(a)), math.sin(math.radians(a)) * r) for a in range(-70, 301, 18)]
    o = strom(kreisbahn, [w * (0.5 + 0.6 * min(1, k / 4, (len(kreisbahn) - 1 - k) / 3)) for k in range(len(kreisbahn))])
    o += strom([(r * 0.06, -r * 1.12), (-r * 0.24, -r * 0.3), (-r * 0.72, r * 1.02)], [w * 0.9, w * 1.15, w * 0.5])
    o += strom([(0, -r * 1.1), (r * 0.3, -r * 0.2), (r * 0.7, r * 1.04)], [w * 0.7, w * 1.2, w * 0.6])
    o += strom([(-r * 1.02, r * 0.26), (0, r * 0.2), (r * 1.1, r * 0.24)], [w * 0.6, w * 1.1, w * 0.5])
    return pfad(o, farbe, 0)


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
        o += rege('steigen', pfad(spitz([(px, py), (px + dx * 0.4 - dy / l * q, py + dy * 0.4 + dx / l * q), (px + dx, py + dy), (px + dx * 0.4 + dy / l * q, py + dy * 0.4 - dx / l * q)]),
                                  (LAVA, GLUT, GOLD)[z.randrange(3)], 0.5), i * 0.67, d=6, h=46, x=8, name='funken')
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


def dampffahne(x, y, h=34, anz=6, r=8, farbe='#FBF6E9'):
    """Dampf über heißen Getränken als runde Schwaden; nur in der bewegten Fassung. Keine S-Linien, die erinnern an Runen."""
    if not lebt():
        return ''
    o = ''
    for i in range(anz):
        q = r * (1, 0.75, 1.15, 0.8, 0.95, 0.7)[i % 6]
        ball = rund([(math.cos(w) * q * (1.25 if j % 2 else 1), math.sin(w) * q * (0.8 if j % 3 else 1)) for j, w in enumerate(k * math.pi / 3.5 for k in range(7))], True)
        o += teil('steigen', f'<path fill="{farbe}" d="{ball}" transform="translate({x + (0, -2.5, 1.5, 3, -1)[i % 5]:g} {y - h / 2:g})"/>', i * 4 / anz, d=4, h=h, x=(2.5, -3)[i % 2], name='dampf')
    return nur_bewegt(f'<g opacity=".3">{o}</g>')


def glanz(x, y, r=10, v=0.0, farbe='#FBF6E9'):
    """Kurzes Aufblitzen als vierstrahliger Stern; nur in der bewegten Fassung."""
    d = 'M' + 'L'.join(f'{math.cos(i * math.pi / 4) * q:.1f} {math.sin(i * math.pi / 4) * q:.1f}' for i, q in enumerate([r, r * 0.16] * 4)) + 'Z'
    return nur_bewegt(f'<g transform="translate({x:g} {y:g})">' + teil('funkeln', f'<path fill="{farbe}" d="{d}"/>', v, name='glanz') + '</g>')


def kerze(h=46, an=True, b=14, v=0.0):
    """Tropfkerze mit Wachsnasen; Nullpunkt = Fuß. v = Versatz der Flamme in Sekunden."""
    o = ''
    if an:
        o += rege('glimmen', ''.join(f'<circle cx="0" cy="{-h - 14}" r="{r}" fill="{GLUT}" fill-opacity=".14"/>' for r in (40, 24)), v, name='schein')
    r = b / 2
    d = f'M{-r} 0L{-r - 1} {-h * 0.45}Q{-r - 5} {-h * 0.6} {-r} {-h * 0.72}L{-r + 1} {-h}Q0 {-h - 4} {r} {-h + 2}L{r + 1} {-h * 0.62}Q{r + 6} {-h * 0.44} {r} {-h * 0.3}L{r + 1} 0Z'
    o += pfad(d, KNOCHEN) + pfad(f'M{-r * 0.2} {-h + 4}Q{-r * 0.6} {-h * 0.7} {-r * 0.1} {-h * 0.55}M{r * 0.5} {-h * 0.3}V-3', 'none', 0.6) + strich([(0, -h - 1), (1, -h - 7)], 0.9)
    if an:
        o += rege('flackern', pfad(f'M-5 {-h - 7}Q-8 {-h - 17} 2 {-h - 32}Q2 {-h - 22} 7 {-h - 15}Q8 {-h - 7} 1 {-h - 5}Q-3 {-h - 5} -5 {-h - 7}Z', GOLD, 0.8), v, name='flamme')
    return o


def _geweihstange(s):
    haupt = [(s * 17, -96), (s * 44, -122), (s * 84, -134), (s * 122, -160), (s * 142, -208)]
    o = ''
    for q, b in (([(s * 48, -122), (s * 46, -150), (s * 60, -182)], [11, 9, 1.5]), ([(s * 88, -134), (s * 86, -166), (s * 100, -200)], [11, 9, 1.5]),
                 ([(s * 120, -158), (s * 146, -164), (s * 170, -188)], [10, 7, 1.5]), ([(s * 26, -104), (s * 22, -124), (s * 34, -146)], [9, 6, 1.5])):
        o += pfad(strom(q, b), HORN)
    d = strom(haupt, [15, 14, 13, 10, 1.5])
    return o + pfad(d, HORN, 0) + maske(d, pfad(strom([(a, b + 6) for a, b in haupt], [9, 8, 7, 5, 1]), HORN2, 0)) + pfad(d)


def geweih(hoerer=True):
    """Geweih auf einem Holzschild, daran hängen Kopfhörer. Nullpunkt = Schildspitze unten."""
    o = _geweihstange(-1) + _geweihstange(1)
    d = 'M0 0C-24 -14 -44 -40 -44 -78L-38 -104C-24 -98 -12 -100 0 -110C12 -100 24 -98 38 -104L44 -78C44 -40 24 -14 0 0Z'
    o += pfad(d, '#7A4E2B', 0) + maske(d, pfad('M14 -112C10 -70 12 -30 0 4H60V-112Z', '#5B3719', 0)) + pfad(d, 'none', 1.2)
    o += strich([(-26, -84), (-14, -34)], 0.6) + strich([(24, -86), (13, -36)], 0.6)
    if hoerer:
        b = 'M-49 -62C-54 -128 54 -128 49 -62'
        k = pfad(b, 'none', 3.6) + pfad(b, 'none', 1.8, linie=BLUT)
        o += rege('pendeln', k + ''.join(kasten(x, -78, 20, 42, BLUT, 1, 7, 2) for x in (-61, 41)), um=(0, -108), grad=2, name='kopfhörer')
    return o


def plektrum_d(x, y, g):
    """Umriss eines Plektrums, Höhe g, Mitte bei x/y, Spitze unten."""
    q = [(0, -0.47), (0.3, -0.44), (0.46, -0.32), (0.45, -0.12), (0.3, 0.16), (0.13, 0.4), (0, 0.5)]
    return rund([(x + a * g, y + b * g) for a, b in q + [(-a, b) for a, b in q[-2:0:-1]]], True)


def plektrum(farbe=CI_GRUEN, g=110):
    """Plektrum in Dunkelgrün mit goldener Kante und Jeff-Dich-Monogramm. Nullpunkt = Spitze unten."""
    d = plektrum_d(0, -g / 2, g)
    o = pfad(d, farbe, 0) + maske(d, pfad(f'M{g * 0.14} {-g}Q{g * 0.3} {-g * 0.5} 0 0H{g}V{-g}Z', BLUT2 if farbe == BLUT else RUSS if farbe == EISEN else '#001A05', 0) + schraffur(d, 0.7))
    o += pfad(plektrum_d(0, -g * 0.51, g * 0.86), 'none', 1.05, linie=CI_GOLD)
    return o + pfad(d, 'none', 1.2) + f'<g transform="translate(0 {-g * 0.6:.1f})">{logo(g * 0.5, CI_GOLD)}</g>'


def spiegelplektrum(g=132):
    """Discokugel in Plektrumform, hängt an einer Kette (Nullpunkt = Aufhängung)."""
    my = 58 + g * 0.47
    d = plektrum_d(0, my, g)
    z, i, m = wuerfel(3), '', 9
    farben = ('#7C878C', '#A9B2B4', '#55606A', '#3B434C', '#D8CDAE', '#8E979B', '#5B4A78')
    for r in range(m):
        for s in range(m):
            w, w2 = (math.sin((t / m - 0.5) * math.pi) * g * 0.48 for t in (s, s + 1))
            y = 58 + r * g / m
            i += eck([(w, y + 1), (w2, y + 1), (w2, y + g / m + 1), (w, y + g / m + 1)], z.choice(farben[:4] if s > 5 else farben), 0.45, 1, 2)
    for dx, f in ((2.5, SCHWARZ), (0, CI_GOLD)):
        i += f'<g transform="translate({dx} {my - g * 0.08 + dx:.1f})">{logo(g * 0.52, f)}</g>'
    kette = ''.join(kreis(0, 6 + j * 11, 4 if j % 2 else 6, 'none', 0.9, ry=7) for j in range(5))
    o = kette + maske(d, i) + pfad(d, 'none', 1.2) + ''.join(glanz(g * a, my + g * b, g * r, v) for a, b, r, v in ((-0.26, -0.3, 0.13, 0), (0.22, -0.16, 0.1, 1.1), (-0.12, 0.12, 0.09, 2), (0.3, -0.38, 0.08, 1.6)))
    return rege('pendeln', o, um=(0, 0), d=6, grad=2.5, name='kette')


def ranke(pts, seed=1, dicke=7, farbe=DORN):
    """Hopfenranke, die sich um Balken windet."""
    z = wuerfel(seed)
    o = pfad(strom(pts, [dicke * (1 - 0.8 * i / (len(pts) - 1)) for i in range(len(pts))]), farbe)
    for i, ((a, b), (c, d)) in enumerate(zip(pts, pts[1:])):
        for t in (0.15, 0.5, 0.85):
            x, y, w, g = a + (c - a) * t, b + (d - b) * t, z.uniform(0, 360), z.uniform(0.8, 1.25)
            blatt = pfad(spitz([(0, 0), (-10, -5), (-9, -13), (-4, -13), (0, -23), (4, -13), (9, -13), (10, -5)]), z.choice(('#4F6B3C', '#3F5A35', '#5C7440')), 0.7)
            o += f'<g transform="translate({x:.1f} {y:.1f}) rotate({w:.0f}) scale({g:.2f})">{blatt}</g>'
    return o


def distel():
    """Vertrocknete Disteln in einer verbeulten Farbtonne. 100 breit, 140 hoch."""
    o = ''
    for i, (x, y, w) in enumerate(((-26, -108, -18), (4, -134, 3), (30, -100, 22))):
        s_ = pfad(strom([(x * 0.3, -44), (x * 0.55, -74), (x, y)], [6, 5, 4]), '#39422F')
        s_ += ''.join(pfad(spitz([(x * 0.5, q), (x * 0.5 + s * 19, q - 15), (x * 0.55, q - 9)]), '#39422F', 0.7) for q, s in ((-62, -1), (-74, 1), (-86, -1)))
        kopf = ''.join(f'M{a * 0.5} 0L{a * 1.7} -23' for a in (-9, -5, 0, 5, 9))
        s_ += f'<g transform="translate({x} {y}) rotate({w})">' + pfad(spitz([(-8, -6), (-16, -24), (-8, -18), (-5, -29), (0, -19), (6, -29), (8, -18), (16, -23), (8, -6)]), '#5B2F6B', 0.8)
        s_ += pfad(kopf, 'none', 0.5) + kreis(0, 0, 10, '#39422F', 0.9, ry=9) + '</g>'
        o += rege('schaukeln', s_, i * 1.3, um=(x * 0.3, -44), grad=2.5, name='distel')
    t = eck_d([(-27, -48), (27, -48), (24, 0), (-24, 0)], 3)
    o += pfad(t, EISEN, 0) + maske(t, pfad('M8 -50Q14 -24 6 4H40V-50Z', EISEN2, 0) + pfad(spitz([(-30, -8), (-18, -16), (-10, -8), (2, -13), (6, 4), (-30, 4)]), '#6A3A22', 0)) + pfad(t)
    return o + strich([(-26, -33), (26, -32)], 0.9) + kasten(-30, -52, 60, 8, EISEN, 1, 3, 2)


def bus(an=False):
    """Alter Linienbus als Tourbus: Rammbügel, Rinderschädel am Kühler, gesprungene Scheibe, Boxen auf dem Dach."""
    raeder = ''.join(kasten(x, -28, 32, 30, SCHWARZ, 1, 5) for x in (-74, 42))
    o = ''.join(stab([(s * 80, -148), (s * 100, -138)], 5, SCHWARZ, 0.5) + kasten(s * 100 - 8, -142, 16, 36, SCHWARZ, 1, 4, 2) for s in (-1, 1))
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
        o += (rege('glimmen', ''.join(f'<circle cx="{x}" cy="-54" r="{r}" fill="{GOLD}" fill-opacity=".2"/>' for r in (36, 22)), x / 60, name='scheinwerfer') if an else '') + kreis(x, -54, 14, EISEN) + kreis(x, -54, 9.5, GOLD if hell else '#8E8868', 0.8)
    o += riss(54, -60, 14, 50, 9, 0.6) + setze(plektrum, 0, -33, 0.46)
    o += stab([(-82, -26), (82, -26)], 9, EISEN, 1)
    # Der Motor läuft: Aufbau zittert, die Räder stehen
    return raeder + rege('schweben', o, d=0.5, h=1.4, name='aufbau')
