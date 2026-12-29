"""Der Muff (Wollmaus): alle Blickwinkel, Ausdrücke und Mundformen, je bei Tag und Nacht.

    python3 tools/figuren/muff.py    schreibt shared/brand/figuren/muff/ (Nacht) und .../muff/tag/

Alle Merkmale sitzen auf einem gedachten Ellipsoid. Jede Ansicht dreht dieselben Merkmale (Gier- und Nickwinkel) und projiziert
sie neu. Form und Fasern hängen nur an der Saat der Ansicht: Tag und Nacht unterscheiden sich allein in den Farben.
"""

import math
import sys
from pathlib import Path

WURZEL = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(WURZEL / 'tools/umgebungen'))
from metal import K, L, P, U, keil, wuerfeln  # noqa: E402
from tusche import linienzug, tusche  # noqa: E402
from zeichnen import n, neue_id, rund, zurueck  # noqa: E402

ZIEL = WURZEL / 'shared/brand/figuren/muff'
BOX = (-260, -300, 520, 330)

# schatten: drei Stufen vom Licht zum Boden hin; strich: dunkelste Fasern. Schwarz bleibt der Kontur vorbehalten.
FARBEN = {
    'nacht': dict(grau='#A0A29A', hell='#C6C6BA', matt='#80837B', tief='#5F635D', strich='#4B4F4A', schatten=('#868982', '#6E716B', '#585C57'), auge='#B9B7A4', metall='#C8CCC4', blech='#7E8683'),
    'tag': dict(grau='#B9B4A8', hell='#DED8C8', matt='#9A958A', tief='#77726A', strich='#615D57', schatten=('#A09B90', '#88837A', '#716D67'), auge='#D6D0BC', metall='#DAD8CC', blech='#949487'),
}
F = dict(FARBEN['nacht'])


# --- Hülle und Fasern -----------------------------------------------------

def innen(pts, x, y):
    c = False
    for (x1, y1), (x2, y2) in zip(pts, pts[1:] + pts[:1]):
        if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1:
            c = not c
    return c


def wellig(pts, a, schritt=9):
    """Glatte Hülle abtasten und fusselig machen."""
    q = linienzug(rund(pts, True))[0][0]
    o, rest = [], 0
    for u, v in zip(q, q[1:] + q[:1]):
        l = math.dist(u, v)
        if not l:
            continue
        while rest < l:
            t = rest / l
            nx, ny = (v[1] - u[1]) / l, -(v[0] - u[0]) / l
            h = U(-a, a)
            o.append((u[0] + (v[0] - u[0]) * t + nx * h, u[1] + (v[1] - u[1]) * t + ny * h))
            rest += schritt * U(0.6, 1.4)
        rest -= l
    return o


def fasern(huelle, anz, feld, licht, lang=(10, 30), breit=(0.8, 2.2)):
    """Kurze Filzfasern; feld(x, y) = Richtung, licht(x, y) = 0 dunkel bis 1 hell."""
    xs, ys = [p[0] for p in huelle], [p[1] for p in huelle]
    out, k = {'hell': '', 'matt': '', 'tief': '', 'strich': ''}, 0
    while k < anz:
        x, y = U(min(xs), max(xs)), U(min(ys), max(ys))
        if not innen(huelle, x, y):
            continue
        k += 1
        w = feld(x, y) + U(-0.35, 0.35)
        l = U(*lang)
        a = (x - math.cos(w) * l / 2, y - math.sin(w) * l / 2)
        b = (x + math.cos(w) * l / 2, y + math.sin(w) * l / 2)
        h = licht(x, y) + U(-0.22, 0.22)
        f = 'hell' if h > 0.72 else 'matt' if h > 0.5 else 'tief' if h > 0.27 else 'strich'
        if f == 'matt' and U(0, 1) < 0.35:
            continue
        out[f] += keil(a, b, U(*breit) * (1.5 if f == 'strich' else 1), U(-0.16, 0.16))
    return ''.join(P(d, F[f]) for f, d in out.items())


def haare(huelle, anz, lang, cx=0, cy=0):
    """Abstehende Fussel am Rand, nicht zum Boden hin."""
    d = ''
    for _ in range(anz):
        x, y = huelle[int(U(0, len(huelle) - 0.01))]
        if y > -14:
            continue
        w = math.atan2(y - cy, x - cx) + U(-0.8, 0.8)
        l = U(*lang)
        d += keil((x - math.cos(w) * 6, y - math.sin(w) * 6), (x + math.cos(w) * l, y + math.sin(w) * l), U(0.9, 1.9), U(-0.3, 0.3))
    return P(d, F['grau'])


def faden(pts, f, b):
    return P(tusche(rund(pts), b + 3, 1, 0.6), K) + P(tusche(rund(pts), b, 1, 0.6), F[f])


def leib(huelle, feld, licht, schatten, falten):
    """Körper: graue Fläche, der Schatten in drei ruhigen Stufen, darüber Fasern und Falten."""
    d, i = L(huelle), neue_id('m')
    stufen = ''.join(P(rund([(x + dx, y + dy) for x, y in schatten], True), f) for (dx, dy), f in zip(((26, -22), (4, -3), (-18, 13)), F['schatten']))
    t = P(d, F['grau']) + stufen + fasern(huelle, 900, feld, licht) + falten
    return f'<clipPath id="{i}"><path d="{d}"/></clipPath>' + P(d, K) + f'<g clip-path="url(#{i})">{t}</g>' + P(tusche(rund(huelle, True), 4.6, 1), K)


# --- Drehen und Projizieren -------------------------------------------------

RX, RY, RZ, CY = 176, 124, 150, -118


class Blick:
    def __init__(s, gier=0, nick=0):
        s.g, s.k = math.radians(gier), math.radians(nick)

    def raum(s, x, y, hinten=False):
        X, Y = x, -(y - CY)
        q = 1 - (X / RX) ** 2 - (Y / RY) ** 2
        return X, Y, math.sqrt(max(0, q)) * RZ * (-1 if hinten else 1)

    def dreh(s, X, Y, Z):
        x, z = X * math.cos(s.g) + Z * math.sin(s.g), -X * math.sin(s.g) + Z * math.cos(s.g)
        return x, Y * math.cos(s.k) - z * math.sin(s.k), Y * math.sin(s.k) + z * math.cos(s.k)

    def f(s, x, y, hinten=False):
        a, b, _ = s.dreh(*s.raum(x, y, hinten))
        return a, CY - b

    def tiefe(s, x, y, hinten=False):
        """Neigung der Oberfläche zum Blick: 1 = frontal, unter 0 = abgewandt."""
        X, Y, Z = s.raum(x, y, hinten)
        nx, ny, nz = X / RX ** 2, Y / RY ** 2, Z / RZ ** 2
        l = math.sqrt(nx * nx + ny * ny + nz * nz) or 1
        return s.dreh(nx / l, ny / l, nz / l)[2]

    def zug(s, pts, hinten=False):
        """Sichtbare Teilstücke eines Linienzugs auf der Oberfläche, ohne Reste am Rand."""
        o, akt = [], []
        for p in linienzug(rund(pts))[0][0]:
            if s.tiefe(*p, hinten) > 0.06:
                akt.append(s.f(*p, hinten))
            else:
                if len(akt) > 3:
                    o.append(akt)
                akt = []
        if len(akt) > 3:
            o.append(akt)
        return [q for q in o if sum(math.dist(a, b) for a, b in zip(q, q[1:])) > 20]

    def auf(s, x, y, inhalt, grenze=0.27, hinten=False):
        """Inhalt (um 0/0 gezeichnet) auf die Oberfläche kleben."""
        if s.tiefe(x, y, hinten) < grenze:
            return ''
        a, e = s.f(x, y, hinten), 4
        u, w = s.f(x + e, y, hinten), s.f(x - e, y, hinten)
        v, t = s.f(x, y + e, hinten), s.f(x, y - e, hinten)
        m = [(u[0] - w[0]) / 2 / e, (u[1] - w[1]) / 2 / e, (v[0] - t[0]) / 2 / e, (v[1] - t[1]) / 2 / e]
        return f'<g transform="matrix({" ".join(f"{q:.3f}" for q in m)} {n(a[0])} {n(a[1])})">{inhalt}</g>'


VORN = [(-168, -40), (-176, -112), (-138, -186), (-78, -232), (4, -240), (82, -226), (142, -178), (172, -104), (160, -36), (112, -6), (20, 2), (-84, 0), (-142, -10)]
ANSICHT = {  # Gier, Nick, Umriss, Saat
    'vorn': (0, 0, VORN, 4),
    'halb_rechts': (28, 0, [(-160, -36), (-172, -104), (-142, -180), (-88, -226), (-6, -240), (76, -230), (136, -186), (170, -116), (166, -44), (118, -8), (20, 2), (-80, 0), (-136, -10)], 41),
    'halb_links': (-46, 0, [(-164, -44), (-172, -118), (-132, -190), (-66, -236), (14, -238), (90, -220), (146, -172), (168, -100), (154, -34), (106, -4), (16, 2), (-90, 0), (-144, -12)], 42),
    'seite_rechts': (60, 0, [(-146, -34), (-160, -100), (-134, -172), (-84, -222), (-8, -240), (70, -232), (126, -192), (158, -128), (156, -52), (110, -8), (20, 2), (-76, 0), (-124, -10)], 43),
    'seite_links': (-74, 0, [(-154, -50), (-160, -126), (-124, -192), (-64, -234), (12, -240), (86, -222), (136, -170), (158, -98), (146, -32), (102, -4), (16, 2), (-86, 0), (-134, -12)], 44),
    'hinten': (180, 0, [(-x, y) for x, y in VORN][::-1], 45),
    'oben': (4, 27, [(-170, -70), (-178, -136), (-144, -206), (-84, -250), (0, -262), (84, -250), (146, -204), (176, -132), (166, -64), (118, -12), (30, 8), (-70, 6), (-138, -20)], 46),
    'unten': (6, -20, [(-184, -30), (-180, -100), (-138, -182), (-74, -232), (6, -246), (80, -230), (140, -180), (178, -98), (178, -26), (124, 4), (20, 12), (-90, 10), (-156, 0)], 47),
}
SCHATTEN = {
    '': [(-200, -150), (-150, -150), (-128, -96), (-96, -52), (-30, -26), (60, -20), (150, -30), (190, 20), (-200, 20)],
    'links': [(-230, -130), (-182, -126), (-160, -74), (-122, -36), (-40, -16), (60, -12), (150, -26), (190, 20), (-230, 20)],
    'oben': [(-210, -190), (-160, -180), (-142, -110), (-108, -54), (-40, -14), (50, -4), (120, -14), (170, 40), (-210, 40)],
}
FALTEN = [[(-120, -150), (-86, -196), (-30, -176), (-60, -130), (-104, -146)], [(40, -60), (92, -92), (134, -62), (96, -34), (50, -44)], [(20, -200), (70, -206), (104, -170), (70, -160)]]
FALTEN_HINTEN = [[(-90, -90), (-40, -130), (10, -96), (-30, -60), (-80, -74)], [(40, -176), (86, -196), (120, -150), (84, -128)], [(-40, -206), (-90, -196), (-124, -156)], [(60, -70), (110, -96), (130, -60)]]


# --- Was im Fell hängen bleibt ----------------------------------------------

def klammer():
    d = 'M-22 -6L16 -6A8 8 0 0 1 16 10L-16 10A5 5 0 0 1 -16 0L12 0'
    return f'<g transform="rotate(-24)">{P(tusche(d, 5.6, 1, 0.3), K)}{P(tusche(d, 2.6, 1, 0.3), F["metall"])}</g>'


def kronkorken():
    r = [(math.cos(i * math.pi / 18) * (18.4 if i % 2 else 16.6), math.sin(i * math.pi / 18) * (18.4 if i % 2 else 16.6)) for i in range(36)]
    ring = lambda g, m, w: rund([(g * math.cos(i * w), g * math.sin(i * w)) for i in range(m)], True)
    return P(tusche(ring(18.6, 8, 0.7854), 4.4, 1, 0.4), K) + P(L(r), F['blech']) + P(tusche(ring(11, 6, 1), 2, 1, 0.4), K) + P(keil((-9, -6), (4, -11), 2, -0.1), F['hell'])


# --- Gesicht ----------------------------------------------------------------

def auge(offen=0.5, blick=(0, 0), schraeg=0, b=40, zu=False, seite=1):
    """offen 0 bis 1; schraeg > 0: Lid fällt zur Mitte; seite = -1 linkes, 1 rechtes Auge im Bild."""
    h, r = 11 + 15 * max(0, offen - 0.5) * 2, b / 2
    lid = lambda x: schraeg * x * -seite
    if zu:
        o = P(rund([(-r * 1.1, 0), (-r * 0.8, -10), (0, -14), (r * 0.8, -10), (r * 1.1, 0), (r * 0.7, 6), (0, 8), (-r * 0.7, 6)], True), F['matt'])
        return o + P(keil((-r * 1.25, -1), (r * 1.25, 0), 4.4, 0.1), K) + P(keil((-r * 0.7, 13), (r * 0.7, 13), 2.2, 0.12), F['tief'])
    auf = max(0, offen - 0.5) * 2  # über 0,5 öffnet sich das Oberlid
    bogen = lambda x: math.sqrt(max(0, 1 - (x / (r * 1.02)) ** 2))
    top = lambda x: lid(x) - auf * 17 * bogen(x)
    unt = h * (0.55 + min(offen, 0.5) * 0.9)
    xs = [-r, -r * 0.8, -r * 0.4, 0, r * 0.4, r * 0.8, r]
    hh = 16.5 + auf * 13
    haut = [(-r * 1.12, 1 + lid(-r)), (-r * 0.98, -hh * 0.5 + lid(-r) * 0.8), (-r * 0.58, -hh * 0.9 + lid(-r) * 0.4), (0, -hh * 1.05), (r * 0.58, -hh * 0.88 + lid(r) * 0.4), (r * 0.98, -hh * 0.48 + lid(r) * 0.8), (r * 1.12, 1 + lid(r))]
    o = P(rund(haut, True), F['matt']) + P(tusche(rund(haut), 2.2, 1), K)
    i = neue_id('auge')
    o += P(rund([(x, top(x)) for x in xs] + [(x, max(top(x) + 1, unt * bogen(x))) for x in xs[::-1]], True), K)
    weiss = rund([(x * 0.8, top(x) * 0.82 + 1.6) for x in xs] + [(x * 0.8, max(top(x) * 0.82 + 2, unt * bogen(x) * 0.72)) for x in xs[::-1]], True)
    o += f'<clipPath id="{i}"><path d="{weiss}"/></clipPath>' + P(weiss, F['auge'])
    px, py = blick
    pr, yy = 4.2 - auf * 0.6, unt * 0.28 - auf * 3 + py
    o += f'<g clip-path="url(#{i})">' + P(rund([(px + math.cos(q * 0.785) * pr * 0.95, yy + math.sin(q * 0.785) * pr * 1.25) for q in range(8)], True), K) + '</g>'
    o += P(rund([(x * 1.3, top(x) - 1.8 + (0 if abs(x) < r else 0.5)) for x in xs]) + 'L' + rund([(x * 1.3, top(x) + 1.6) for x in xs[::-1]])[1:] + 'Z', K)
    return o + P(keil((-r * 0.72, unt + 10), (r * 0.72, unt + 10), 2.2, 0.12), F['tief'])


def lippe(oben, unten, rand=3.4, zunge=True):
    """Offener Mund: Ober- und Unterkante als Punktlisten von links nach rechts."""
    d = rund(oben + unten[::-1], True)
    o = P(d, K)
    y1 = max(b for _, b in unten)
    if zunge:
        q = [(x * 0.62, y * 0.5 + y1 * 0.42) for x, y in unten]
        o += P(rund(q + [(q[-1][0] * 0.7, q[-1][1] + 5), (q[0][0] * 0.7, q[0][1] + 5)], True), F['tief'])
    o += P(tusche(d, rand, 1), K)
    x0, x1 = min(a for a, _ in unten), max(a for a, _ in unten)
    return o + P(keil((x0 * 0.55, y1 + 8), (x1 * 0.55, y1 + 8), 2.2, 0.12), F['tief'])


MUND = {
    'zu': lambda: P(keil((-27, 0), (27, 2), 3.6, 0.02), K),
    'u': lambda: lippe([(-13, -7), (-6, -13), (6, -13), (13, -7)], [(-13, 4), (-6, 13), (6, 13), (13, 4)]),
    'n': lambda: lippe([(-22, -1), (-8, -4), (8, -4), (22, 0)], [(-20, 2), (-8, 5), (8, 5), (20, 3)], 2.6, False),
    'i': lambda: lippe([(-34, -5), (-14, -8), (14, -8), (34, -4)], [(-30, 3), (-12, 10), (12, 10), (30, 4)]),
    'ch': lambda: lippe([(-20, -4), (-7, -8), (7, -8), (20, -3)], [(-18, 3), (-7, 8), (7, 8), (18, 4)], 3, False),
    'beleidigt': lambda: P(tusche(rund([(-30, 9), (-16, -3), (0, -6), (16, -3), (30, 10)]), 6, 1), K) + P(keil((-13, 10), (13, 10), 3, 0.2), F['tief']),
    'grinst': lambda: P(tusche(rund([(-28, 1), (-8, 5), (14, 3), (32, -10)]), 5.4, 1), K) + P(keil((30, -18), (39, -4), 3, -0.2), K),
    'welle': lambda: P(tusche(rund([(-30, 2), (-18, -5), (-6, 3), (6, -4), (18, 3), (30, -3)]), 5, 1), K),
    'schief': lambda: P(tusche(rund([(-28, 5), (-10, -1), (10, -1), (30, 6)]), 5, 1), K),
    'oh': lambda: lippe([(-9, -5), (-4, -10), (4, -10), (9, -5)], [(-9, 3), (-4, 9), (4, 9), (9, 3)], 3, False),
    'o': lambda: lippe([(-17, -8), (-8, -16), (8, -16), (17, -8)], [(-17, 9), (-8, 19), (8, 19), (17, 9)]),
    'meckert': lambda: lippe([(-32, -2), (-16, -15), (14, -16), (32, -4)], [(-36, 14), (-14, 20), (14, 20), (35, 12)]),
}
AUSDRUCK = {  # Auge, Mund
    'gelangweilt': ({}, 'zu'),
    'und_ich': (dict(offen=0.62, blick=(0, -1)), 'u'),
    'beleidigt': (dict(offen=0.45, schraeg=0.26, blick=(-6, 0)), 'beleidigt'),
    'meckert': (dict(offen=0.5, schraeg=0.34), 'meckert'),
    'selbstzufrieden': (dict(offen=0.25, blick=(7, 0)), 'grinst'),
    'ertappt': (dict(offen=1.0), 'oh'),
    'ratlos': (dict(offen=0.7, blick=(7, -7)), 'welle'),
    'eingenickt': (dict(zu=True), 'zu'),
}


def gesicht(b, ausdruck, mund=None):
    a, m = AUSDRUCK[ausdruck]
    m = mund or m
    if m == 'welle' and abs(math.cos(b.g)) < 0.6:  # von der Seite gestaucht würde die Welle zur Zacke
        m = 'schief'
    o = b.auf(10, -138, f'<g data-teil="auge-links">{auge(**a, seite=-1)}</g>') + b.auf(66, -136, f'<g data-teil="auge-rechts">{auge(**a, seite=1)}</g>')
    o += b.auf(40, -98, f'<g data-teil="mund" data-mund="{m}">{MUND[m]()}</g>')
    return f'<g data-teil="gesicht" data-ausdruck="{ausdruck}">{o}</g>'


# --- Ganze Figur --------------------------------------------------------------

def muff(ansicht='vorn', ausdruck='gelangweilt', mund=None):
    gier, nick, pts, saat = ANSICHT[ansicht]
    b = Blick(gier, nick)
    wuerfeln(saat)
    h = wellig(pts, 5, 10)
    feld = lambda x, y: math.atan2(y + 115, x) + math.pi / 2 + 0.5 * math.sin(x / 38) + 0.5 * math.cos(y / 31)
    gx, gy = b.f(38, -122)
    ruhig = 0 if ansicht in ('vorn', 'hinten') else 0.34  # weniger Fasern rund um das Gesicht
    licht = lambda x, y: 0.56 + (x * 0.42 - (y + 118) * 0.62) / 230 + ruhig * math.exp(-((x - gx) ** 2 + (y - gy) ** 2) / 62 ** 2)
    schatten = SCHATTEN['oben' if ansicht == 'oben' else 'links' if ansicht.endswith('links') else '']
    falten = ''
    for liste, hinten in ((FALTEN, False), (FALTEN_HINTEN, True)):
        for pp in liste:
            for q in b.zug(pp, hinten):
                falten += P(tusche(rund(q), 3.2, 1), K) + P(tusche(rund([(x + 3, y - 3) for x, y in q]), 1.8, 1), F['hell'])
    o = haare(h, 120, (12, 44), 0, -100)
    c = math.cos(b.g) * 0.75 + (0.25 if math.cos(b.g) >= 0 else -0.25)
    dy = 0 if not nick else -12 if nick > 0 else 2
    for pp in ([(-150, -150), (-196, -196), (-232, -176), (-214, -142), (-180, -160)], [(96, -214), (128, -268), (170, -262), (160, -226)]):
        o += faden([(x * c, y + dy) for x, y in pp], 'hell', 2.6)
    o += leib(h, feld, licht, schatten, falten)
    o += b.auf(-104, -66, klammer(), 0.45) + b.auf(70, -104, kronkorken(), 0.2, True)
    vorn = faden([(120 * c, -60), (160 * c, -20), (206 * c, -28), (228 * c, -4)], 'grau', 2)
    return f'<g data-teil="koerper">{o}</g>{gesicht(b, ausdruck, mund) if ansicht != "hinten" else ""}<g data-teil="faden">{vorn}</g>'


MIT_AUSDRUCK = ('vorn', 'halb_links', 'halb_rechts', 'seite_links', 'seite_rechts')


def bilder():
    """Dateiname -> Angaben für muff()."""
    alle = {f'{a}_{v}': (v, a) for a in AUSDRUCK for v in MIT_AUSDRUCK}
    alle |= {'hinten': ('hinten',), 'gelangweilt_oben': ('oben',), 'gelangweilt_unten': ('unten',)}
    alle |= {f'mund_{m}': ('vorn', 'und_ich', m) for m in ('zu', 'u', 'n', 'i', 'ch')}
    # Laute mit aufgerissenen Augen, für Clips
    return alle | {f'laut_{n}': ('vorn', 'ertappt', m) for n, m in (('e', 'i'), ('o', 'o'), ('a', 'meckert'))}


def baue():
    for zeit, ordner in (('nacht', ZIEL), ('tag', ZIEL / 'tag')):
        F.update(FARBEN[zeit])
        ordner.mkdir(parents=True, exist_ok=True)
        for i, (name, angaben) in enumerate(bilder().items(), 1):
            zurueck(i * 1000)
            (ordner / f'{name}.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{" ".join(map(str, BOX))}">{muff(*angaben)}</svg>\n')
    return len(bilder())


if __name__ == '__main__':
    print(baue(), 'Bilder je Tageszeit')
