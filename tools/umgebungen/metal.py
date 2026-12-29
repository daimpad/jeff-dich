"""Stil „Metal-Plattencover“: Schatten sind schwarze Flächen, Licht wird in Keilen herausgeschnitten.

Farben kommen aus den Paletten MNACHT und MTAG (Gewitterabend). Glut ist der einzige laute Ton und bleibt sparsam.
Körper entstehen mit `koerper`: Form, schwarzer Schattenrand auf der lichtfernen Seite, Schnitte auf der Lichtseite.
"""

import math
import random
import re
from pathlib import Path

from bewegung import teil
from tusche import federn, linienzug, tusche
from zeichnen import SCHATTEN, n, neue_id, pt, rund, strom

K = '#0A0D0D'
MNACHT = dict(
    zeit='nacht', himmel=['#0B1113', '#13211F', '#20372F', '#35523F'], strich='#3B5A4C', gestirn='#D8CC9E', gestirn2='#B5A777',
    fern='#16211F', fernl='#4A6B5A', wald=['#1A342B', '#122620', '#0B1A16'], waldl='#3F6B55', hang='#101C17', hangl='#3E5C43', wiese='#16281C', wiesel='#4C7048',
    see='#0F2429', seel='#4B7F7C', nebel='#8FA79C', tier='#33214F', tierl='#8A5FBF', horn='#E6DDC2', auge='#FFB92E', holz='#241A14', holzl='#7C5636',
    rinde='#27312F', rindel='#7D8F86', stein='#1E2729', steinl='#5F7476', kopf='#33403F', kopf2='#2A3534', moos='#2A4630', vorn='#070B0B', vornl='#32473F',
    putz='#8E9385', dach='#1A2326', weg='#5E5B45', fenster='#F28A1D', glut='#D8431A', glut2='#F28A1D', metall='#59676A', rauch='#1B2422', rauchl='#7C5A45', boden='#1B1D16', bodenl='#4F4A32',
    lack='#A5301B', petrol='#1F5A60', messing='#B08A3C',
)
MTAG = dict(
    MNACHT, zeit='tag', himmel=['#1C2630', '#3A3D48', '#74575A', '#BC9068'], strich='#8A7470', gestirn='#EBCF9A', gestirn2='#CFA972',
    fern='#34343C', fernl='#8F7A70', wald=['#3A3F33', '#28302A', '#1A211D'], waldl='#7D7A4C', hang='#2B321F', hangl='#8A8648', wiese='#363D22', wiesel='#9A9450',
    see='#2C3A3D', seel='#A58E68', nebel='#CDB08C', tier='#46306B', tierl='#A583CF', holz='#35241A', holzl='#A8764A',
    rinde='#4A4B44', rindel='#B0A68A', stein='#34383B', steinl='#93907F', kopf='#575A55', kopf2='#484B47', moos='#4C5A2C', vorn='#12110F', vornl='#5E573C',
    putz='#C2B594', dach='#2B2B30', weg='#8F7A55', metall='#7D8484', rauch='#2A2A31', rauchl='#A87F68', boden='#33281C', bodenl='#8A6A3C', petrol='#2C6E72', messing='#C79A45',
)
_z = [random.Random(1)]


def wuerfeln(seed):
    _z[0] = random.Random(seed)
    return _z[0]


def U(a, b):
    return _z[0].uniform(a, b)


# --- Grundformen -----------------------------------------------------------

def P(d, f, op=1):
    return f'<path fill="{f}"' + (f' fill-opacity="{op}"' if op != 1 else '') + f' d="{d}"/>' if d else ''


def L(pts, zu=True):
    return 'M' + 'L'.join(pt(p) for p in pts) + ('Z' if zu else '')


def kante(pts, a=3, schritt=24):
    """Linienzug aufrauen: zusätzliche, versetzte Punkte."""
    o = []
    for p, q in zip(pts, pts[1:]):
        m = max(1, int(math.dist(p, q) / schritt))
        for i in range(m):
            t = i / m
            o.append((p[0] + (q[0] - p[0]) * t + U(-a, a) * 0.5, p[1] + (q[1] - p[1]) * t + U(-a, a)))
    return o + [pts[-1]]


def rau(d, a=1.2, schritt=15):
    """Beliebigen geschlossenen Pfad in eine rau geschnittene Kante umwandeln."""
    o = ''
    for pts, _ in linienzug(d):
        q, rest = [], 0
        for u, v in zip(pts, pts[1:] + pts[:1]):
            l = math.dist(u, v)
            if l > schritt * 1.6 or l + rest > schritt:
                q.append((u[0] + U(-a, a), u[1] + U(-a, a)))
                m = int(l / schritt)
                q += [(u[0] + (v[0] - u[0]) * i / m + U(-a, a), u[1] + (v[1] - u[1]) * i / m + U(-a, a)) for i in range(1, m)]
                rest = 0
            else:
                rest += l
        if len(q) > 2:
            o += L(q)
    return o


def keil(a, b, w, bieg=0.0):
    """Schnitt wie mit dem Hohleisen: in der Mitte breit, an den Enden spitz."""
    dx, dy = b[0] - a[0], b[1] - a[1]
    l = math.hypot(dx, dy) or 1
    nx, ny, t = -dy / l, dx / l, U(0.3, 0.6)
    mx, my = a[0] + dx * t + nx * bieg * l, a[1] + dy * t + ny * bieg * l
    return f'M{pt(a)}Q{pt((mx + nx * w, my + ny * w))} {pt(b)}Q{pt((mx - nx * w, my - ny * w))} {pt(a)}Z'


def bogenkeil(cx, cy, r, w0, w1, d):
    k = max(3, int((w1 - w0) * r / 40))
    a, b = [], []
    for i in range(k + 1):
        w, h = w0 + (w1 - w0) * i / k, d * math.sin(math.pi * i / k) * U(0.8, 1.2) / 2
        a.append((cx + math.cos(w) * (r + h), cy + math.sin(w) * (r + h)))
        b.append((cx + math.cos(w) * (r - h), cy + math.sin(w) * (r - h)))
    return rund(a) + 'L' + rund(b[::-1])[1:] + 'Z'


def form(d, f, k=4.0, linie=K, e=1.0):
    """Fläche mit Tuschekontur."""
    return P(d, f) + (P(tusche(d, k, e), linie) if k else '')


def koerper(d, f, hell=None, k=4.0, licht=(0.6, -0.8), schatten=9, e=1.0, dicht=1.0, breite=1.7):
    """Form mit Schattenrand im dunkleren Ton des Materials, Übergangsschraffur und Lichtschnitten; e = Größe eines Bildpunkts."""
    i = neue_id('clip')
    s = schatten * e
    o = f'<clipPath id="{i}"><path d="{d}"/></clipPath>' + P(d, f) + P(d, K, SCHATTEN)
    innen = f'<path transform="translate({n(licht[0] * s)} {n(licht[1] * s)})" fill="{f}" d="{d}"/>'
    innen += P(federn(d, breite * 2 * e, e, dicht * 0.5, licht), K, SCHATTEN)
    if hell:
        innen += P(federn(d, breite * e, e, dicht * 0.9, (-licht[0], -licht[1])), hell)
    return o + f'<g clip-path="url(#{i})">{innen}</g>' + (P(tusche(d, k * e, e), K) if k else '')


def bei(x, y, inhalt, s=1.0, w=0, spiegeln=False, name=None, klasse=None):
    t = f'translate({n(x)} {n(y)})' + (f' rotate({n(w)})' if w else '') + (f' scale({-s if spiegeln else s:.3g} {s:.3g})' if s != 1 or spiegeln else '')
    return '<g' + (f' id="{name}"' if name else '') + (f' class="{klasse}"' if klasse else '') + f' transform="{t}">{inhalt}</g>'


def linie(pts):
    """Weiche Höhenlinie als Funktion von x."""
    def f(x):
        for (a, b), (c, d) in zip(pts, pts[1:]):
            if a <= x <= c:
                t = (x - a) / (c - a)
                return b + (d - b) * t * t * (3 - 2 * t)
        return pts[-1][1] if x > pts[-1][0] else pts[0][1]
    return f


def schein(x, y, r, farbe, deck=0.13):
    return ''.join(f'<circle cx="{n(x)}" cy="{n(y)}" r="{n(r * q)}" fill="{farbe}" fill-opacity="{deck}"/>' for q in (1, 0.63, 0.36))


# --- Himmel und Gelände ----------------------------------------------------

def himmel(p, gx, gy, gr=98, tief=420):
    """Wolkenbänke, Wind und Mond oder tief stehende Sonne."""
    h = p['himmel']
    o = f'<rect width="1920" height="1080" fill="{h[0]}"/>'
    for f, y0, a, sd in ((h[1], 0.36, 60, 1), (h[2], 0.69, 46, 2), (h[3], 0.93, 30, 3)):
        pts = [(x, y0 * tief + math.sin(x / 210 + sd * 2) * a + math.sin(x / 77 + sd) * a * 0.35 + U(-9, 9)) for x in range(-40, 2000, 46)]
        o += P(rund(pts) + 'L2000 1080L-40 1080Z', f)
    wind = ''
    for _ in range(210):
        x, y, l = U(-60, 1950), U(6, tief), U(60, 260)
        wind += keil((x, y + math.sin(x / 210) * 26), (x + l, y + math.sin((x + l) / 210) * 26 + U(-8, 8)), U(0.8, 2.6), U(-0.04, 0.04))
    wind = P(wind, p['strich'], 0.55)
    s = ''.join(f'<circle cx="{gx}" cy="{gy}" r="{n(gr * r)}" fill="{p["gestirn"]}" fill-opacity="{q}"/>' for r, q in ((3.35, 0.05), (2.35, 0.07), (1.63, 0.1)))
    s += P(rund([(gx + math.cos(i * 0.2244) * gr * U(0.985, 1.012), gy + math.sin(i * 0.2244) * gr * U(0.985, 1.012)) for i in range(28)], True), p['gestirn'])
    kr = ''
    for _ in range(40):
        w, r = U(0, 6.28), U(0.2, 0.8) * gr
        x, y = gx + math.cos(w) * r, gy + math.sin(w) * r
        if math.dist((x + 14, y + 10), (gx, gy)) < gr * 0.84:
            a = math.atan2(y - gy + 60, x - gx + 60)
            kr += bogenkeil(gx - 60, gy - 60, math.dist((x, y), (gx - 60, gy - 60)), a, a + U(0.1, 0.3), U(3, 7))
    return f'<g id="himmel">{o}<g id="wind">{wind}</g></g><g id="gestirn">{s}{P(kr, p["gestirn2"])}</g>'


def milane(lage):
    """Rotmilane im Segelflug, kenntlich am gegabelten Schwanz. lage: (x, y, Größe)."""
    o = ''
    for i, (x, y, g) in enumerate(lage):
        d, rumpf = '', ''
        a = math.radians((-14, 9, -6, 16, 4)[i % 5])

        def q(u, v):
            return pt((x + (u * math.cos(a) - v * math.sin(a)) * g, y + (u * math.sin(a) + v * math.cos(a)) * g))
        for t in (-1, 1):
            # langer, im Bug gewinkelter Flügel, gerade Hinterkante, gespreizte Handschwingen
            d += f'M{q(0, -7)}Q{q(t * 14, -13)} {q(t * 26, -12)}Q{q(t * 42, -9)} {q(t * 60, -1)}L{q(t * 47, -4)}L{q(t * 61, 4)}L{q(t * 45, -1)}L{q(t * 57, 8)}L{q(t * 41, 1)}Q{q(t * 24, 1)} {q(0, 4)}Z'
            d += f'M{q(0, 0)}L{q(t * 3, 14)}L{q(t * 9, 27)}L{q(0, 21)}Z'
        rumpf += f'M{q(-4, 6)}Q{q(-5, -10)} {q(0, -15)}Q{q(5, -10)} {q(4, 6)}Z'
        o += teil('gleiten', P(d + rumpf, K), i * 2.7, x=g * 34, h=g * 11, name='milan')
    return f'<g id="milane">{o}</g>'


def laubreste(p, enden, anz=60, g=9):
    """Einzelne Blätter an Zweigenden, damit Bäume knorrig, aber nicht tot wirken."""
    a, b = '', ''
    for ex, ey in _z[0].sample(enden, min(anz, len(enden))):
        for _ in range(3):
            w, l = U(0, 6.28), U(0.7, 1.4) * g
            x, y = ex + U(-g, g), ey + U(-g, g)
            t = strom([(x, y), (x + math.cos(w) * l * 0.5, y + math.sin(w) * l * 0.5), (x + math.cos(w) * l, y + math.sin(w) * l)], [1, l * 0.5, 0.5])
            if U(0, 1) < 0.6:
                a += t
            else:
                b += t
    return P(a, p['wald'][0]) + P(b, p['wiesel'])


def gelaende(pts, unten, f, hell, dichte=200, xb=None, w=1.0, op=1):
    """Hang mit Schnitten, die der Neigung folgen und nach vorn kräftiger werden."""
    g = linie(pts)
    a, b = xb or (pts[0][0], pts[-1][0])
    o = P(L(kante(pts, 3, 22) + [(pts[-1][0], unten), (pts[0][0], unten)]), f)
    s = ''
    for _ in range(dichte):
        x = U(a, b)
        t = U(0, 1) ** 1.2
        y0 = g(x) + 6
        y = y0 + (min(unten, 1080) - y0) * t
        l = U(24, 80) * (0.7 + t * 0.8)
        s += keil((x, y), (x + l, y + (g(min(b, x + l)) - g(x)) * (1 - t * 0.6) + U(-3, 5)), U(0.9, 2.8) * w * (0.6 + t * 0.7), -0.05)
    return o + P(tusche(L(kante(pts, 2, 40), False), 3.4, 1), K) + P(s, hell, op)


def fichte(x, y, h, licht=1):
    """Zerzauste Fichte: (Silhouette, Lichtkanten)."""
    li, re, hell = [], [], ''
    st, nei = max(6, int(h / 13)), U(-0.05, 0.05) * h
    for i in range(1, st + 1):
        t = i / st
        yy, mx = y - h + h * 0.94 * t, x + nei * (1 - t)
        for s, li_ in ((-1, li), (1, re)):
            w = h * 0.25 * t ** 0.85 * U(0.55, 1.2) + 2
            tip = (mx + s * w, yy + h * U(0.0, 0.035))
            li_ += [tip, (mx + s * w * U(0.2, 0.45), yy - h * U(0.0, 0.02))]
            if s == licht and t > 0.12 and U(0, 1) < 0.75:
                hell += keil((mx + s * w * 0.12, yy - h * 0.05), (tip[0] - s * 2, tip[1] - 2), h * 0.011 + 0.5, 0.08 * s)
    return L([(x + nei, y - h - h * 0.05)] + re + [(x + h * 0.03, y), (x - h * 0.03, y)] + li[::-1]), hell


def kahl(x, y, h, w=-math.pi / 2, tiefe=0, b=None, enden=None, max_t=3):
    """Kahler, verkrüppelter Baum als Pfad; Zweigenden werden in `enden` gesammelt."""
    b = b or h * 0.13
    pts, brt, o = [(x, y)], [b * (1.5 if tiefe == 0 else 1)], ''
    for i in range(4):
        w += U(-0.32, 0.32)
        x += math.cos(w) * h * 0.25
        y += math.sin(w) * h * 0.25
        pts.append((x, y))
        brt.append(b * (1 - 0.23 * (i + 1)) if i < 3 else 1)
        if tiefe < max_t and i > (0 if tiefe == 0 else -1):
            for s in ((-1, 1) if U(0, 1) < 0.5 else (_z[0].choice((-1, 1)),)):
                o += kahl(x, y, h * U(0.42, 0.6), w + s * U(0.5, 1.1), tiefe + 1, b * 0.5, enden, max_t)
    if enden is not None:
        enden.append((x, y))
    return strom(pts, brt) + o


def waldsaum(p, f, x0, x1, gx, lagen, grund=None):
    """Fichtenreihen von hinten nach vorn; lagen = (Versatz, kleinste, größte Höhe, Abstand)."""
    o = ''
    for i, (dy, h0, h1, ab) in enumerate(lagen):
        d, hl, x = '', '', x0 - i * 10
        while x < x1:
            a, b = fichte(x, min(grund or 2000, f(x) + dy + U(-6, 12)), U(h0, h1), 1 if x < gx else -1)
            d, hl, x = d + a, hl + b, x + ab * U(0.6, 1.4)
        o += P(d, p['wald'][min(i, 2)]) + P(hl, p['waldl'], (0.9, 0.7, 0.5)[min(i, 2)])
    return o


def nebel(p, name, baenke):
    """Nebel aus gestaffelten Schnitten; je Bank (x, y, Breite, Höhe, Deckkraft, Anzahl)."""
    o = ''
    for i, (cx, cy, b, h, q, k) in enumerate(baenke):
        d = ''
        for _ in range(k):
            v = U(-1, 1)
            bb, x, y = b * math.sqrt(1 - v * v) * U(0.25, 0.75), cx + U(-0.5, 0.5) * b * (1 - abs(v) * 0.6), cy + v * h
            d += keil((x - bb / 2, y), (x + bb / 2, y + U(-4, 4)), U(1.4, 5.5) * h / 26, U(-0.015, 0.015))
        o += teil('treiben', P(d, p['nebel'], q), i * 5 + 1, x=34 if i % 2 else -34, name='nebel')
    return f'<g id="{name}">{o}</g>'


def vulkan_fern(p, x, y, s=1.0):
    """Kleiner, rauchender Vulkan am Horizont; Nullpunkt = Fußmitte."""
    berg = [(-306, 0), (-216, -50), (-126, -118), (-54, -202), (-32, -208), (-2, -200), (30, -208), (52, -198), (126, -114), (214, -50), (324, 0)]
    o = P(L([(-306, 170)] + kante(berg, 3, 20) + [(324, 170)]), p['fern'])
    d = ''
    for _ in range(46):
        u, t0 = U(-1, 1), U(0, 0.6)
        if u > -0.25 or U(0, 1) < 0.2:
            t1 = min(1, t0 + U(0.14, 0.4))
            d += keil((u * (44 + 290 * t0 ** 1.25), -196 + 200 * t0), (u * (44 + 290 * t1 ** 1.25), -196 + 200 * t1), U(1.2, 3.4), U(-0.05, 0.05))
    o += P(d, p['fernl']) + P(strom([(4, -202), (14, -170), (-2, -134), (18, -90), (10, -40)], [30, 13, 12, 8, 2]) + strom([(-22, -202), (-36, -164), (-58, -130)], [14, 7, 1]), p['glut'])
    bl, ra = '', ''
    for i in range(17):
        t = i / 16
        a, b, q = -t * 350 + U(-16, 16), -238 - t * 176 + U(-18, 12), 17 + 58 * t ** 0.8 * U(0.85, 1.15)
        for w in (None, U(3.4, 4.6), U(4.6, 5.8), U(0.6, 2.2)):
            a2, b2, q2 = (a, b, q) if w is None else (a + math.cos(w) * q * 0.72, b + math.sin(w) * q * 0.66, q * U(0.42, 0.62))
            bl += rund([(a2 + math.cos(j * 0.698) * q2 * U(0.88, 1.12), b2 + math.sin(j * 0.698) * q2 * U(0.82, 1.06)) for j in range(9)], True)
        for e, m in ((0.86, 1.0), (0.66, 0.7), (0.44, 0.5)):
            w0 = U(-1.5, -1.1)
            ra += bogenkeil(a, b, q * e, w0, w0 + 1.9 * m, (3 + 5 * t) * m)
    rauch = f'<path d="{bl}" fill="{p["rauch"]}" stroke="{p["strich"]}" stroke-width="4"/>' + P(bl, p['rauch']) + P(ra, p['rauchl'])
    return bei(x, y, teil('rauch', rauch, um=(0, -210), name='rauch') + o + P(strom([(4, -202), (-8, -226), (4, -248), (-12, -272)], [36, 22, 14, 1]), p['glut']), s, name='vulkan-fern')


def gras(p, anz, xb, yb, h=(16, 46), farbe=None):
    s = ''
    for _ in range(anz):
        x, y = U(*xb), U(*yb)
        s += keil((x, y), (x + U(-16, 16), y - U(*h)), U(1.4, 2.8), U(-0.1, 0.1))
    return P(s, farbe or p['vornl'])


def fels(p, b=190, h=104):
    q = [(-b / 2, 0), (-b * 0.41, -h * 0.58), (-b * 0.3, -h * 0.62), (-b * 0.12, -h * 1.02), (b * 0.1, -h * 0.9), (b * 0.2, -h * 0.98), (b * 0.42, -h * 0.4), (b / 2, 0)]
    d = L(kante(q, 3, 20))
    s = ''.join(keil((b * u, -h * (0.92 - abs(u) * 1.1)), (b * u - U(2, 22), -h * U(0.1, 0.45)), U(1.8, 4)) for u in [U(-0.05, 0.42) for _ in range(17)])
    return P(d, p['vorn']) + P(tusche(d[:-1], 2.4, 1), p['vornl']) + P(s, p['vornl'])


def schilf(p, x0, x1, y, h, k):
    ha, hk = '', ''
    for i in range(k):
        x, l = U(x0, x1), h * U(0.45, 1)
        nei = U(-0.25, 0.25) * l
        ha += f'M{n(x - 5)} {y}Q{n(x)} {n(y - l * 0.6)} {n(x + nei)} {n(y - l)}Q{n(x + 9)} {n(y - l * 0.5)} {n(x + 6)} {y}Z'
        if i % 5 == 0:
            ex, ey = x + nei * 0.5, y - l * 1.02
            ha += strom([(x, y), (x + nei * 0.2, y - l * 0.5), (ex, ey)], [5, 4, 3]) + strom([(ex - nei * 0.06, ey + 44), (ex, ey + 20), (ex + nei * 0.03, ey - 10)], [12, 16, 9])
        if U(0, 1) < 0.4:
            hk += keil((x + 2, y - l * 0.15), (x + nei * 0.62, y - l * 0.78), 1.5, nei / l * 0.12)
    return teil('wiegen', P(ha, p['vorn']) + P(hk, p['vornl']), x0 % 60 / 10, um=(x0, y), grad=1.8, name='halme')


# --- Bauten ----------------------------------------------------------------

def spitzfenster(p, x, y, b, h, licht=True):
    o = f'<ellipse cx="{x}" cy="{n(y - h / 2)}" rx="{n(b * 1.4)}" ry="{n(h * 0.68)}" fill="{p["fenster"]}" fill-opacity=".16"/>' if licht else ''
    return (teil('glimmen', o, x % 30 / 10, name='fenster') if o else '') + form(L([(x - b / 2, y), (x - b / 2, y - h * 0.68), (x, y - h), (x + b / 2, y - h * 0.7), (x + b / 2, y - 1)]), p['fenster'], 3) + P(L([(x - 1, y - h), (x + 1, y - h), (x + 1, y), (x - 1, y)]) + L([(x - b / 2, y - h * 0.5), (x + b / 2, y - h * 0.5), (x + b / 2, y - h * 0.46), (x - b / 2, y - h * 0.46)]), K)


def kreuz(h):
    return L([(-3, 4), (-2.6, -h * 0.58), (-h * 0.32, -h * 0.58), (-h * 0.32, -h * 0.74), (-2.6, -h * 0.74), (-2.4, -h), (2.4, -h), (2.6, -h * 0.74), (h * 0.32, -h * 0.74), (h * 0.32, -h * 0.58), (2.6, -h * 0.58), (3, 4)])


def kapelle(p):
    """Kapelle am Maar, windschief; Nullpunkt = Türschwelle."""
    o = form(L(kante([(34, 0), (32, -78), (152, -84), (156, 6)], 1, 30)), p['stein'], 4) + form(L([(-32, -2), (-36, -78), (-2, -140), (32, -80), (34, 0)]), p['putz'], 4)
    o += form(L(kante([(-8, -152), (122, -158), (168, -78), (32, -72)], 1.4, 26)), p['dach'], 3)
    o += P(L([(-2, -162), (-46, -74), (-34, -70), (-2, -134), (32, -74), (44, -76)]), K)
    o += form(L([(-20, -162), (-18, -200), (16, -201), (17, -162)]), p['putz'], 3.4) + P(L([(-28, -198), (-3, -274), (26, -200)]), K) + P(L([(-5, -270), (-4, -306), (0, -306), (1, -270)]) + L([(-13, -296), (9, -296), (9, -291), (-13, -291)]), K)
    o += P(''.join(keil((x, y), (x + U(4, 12), y + U(10, 26)), U(0.8, 1.8)) for x, y in [(U(6, 146), U(-150, -84)) for _ in range(26)]), p['hangl'])
    o += P(''.join(keil((-36 + U(0, 5), -70 + i * 5.5), (-36 + U(12, 34), -72 + i * 5.5 + U(-3, 3)), 1.9) for i in range(13)), K)
    o += P('M-14 0L-15 -30Q0 -50 14 -31L15 0Z', K) + P('M-7 -162V-180Q-1 -188 5 -180V-162Z', K)
    o += ''.join(spitzfenster(p, x, -14, 18, 50) for x in (52, 88, 124))
    return o + form(L([(-10, -92), (-1, -110), (8, -92), (-1, -78)]), p['fenster'], 2.4)


def dorfkirche(p):
    """Dorfkirche mit spitzem Helm, als dunkler Körper mit Fensterlicht; 270 hoch."""
    o = form(L(kante([(22, 0), (22, -70), (150, -70), (150, 0)], 1, 26)), p['stein'], 3.6) + form(L(kante([(16, -68), (38, -124), (146, -122), (164, -68)], 1.4, 24)), p['dach'], 3)
    o += form(L(kante([(-30, 0), (-30, -148), (30, -148), (30, 0), (-30, 0)], 1, 30)), p['putz'], 4) + P(L([(-30, 0), (-30, -148), (-14, -148), (-8, 0)]), K)
    o += P(''.join(keil((-14, -140 + i * 9), (U(-2, 14), -142 + i * 9), 2) for i in range(16)), K) + P(L([(-40, -144), (-20, -172), (0, -272), (20, -172), (40, -146)]), K)
    o += P(''.join(keil((4 + i * 3, -236 + i * 16), (8 + i * 5, -186 + i * 8), 1.4) for i in range(5)) + ''.join(keil((x, -118), (x + 5, -76), 1.3) for x in range(48, 150, 9)), p['hangl'])
    o += bei(0, -268, P(kreuz(34), K)) + ''.join(spitzfenster(p, x, -16, 14, 38) for x in (52, 86, 120)) + spitzfenster(p, 6, -98, 14, 30)
    return o + P('M-9 0L-9 -26Q2 -42 14 -26L14 0Z', K)


def laterne(p, s=1.0, hof=120):
    return bei(0, 0, teil('pendeln', teil('glimmen', schein(0, 24, hof, p['fenster']), name='schein') + form('M-19 2L19 0L15 52L-13 53Z', p['fenster'], 5) + P('M-25 4L0 -20L26 1ZM-21 52L23 52V59L-21 61ZM-1.5 0H1.5V52H-1.5ZM-16 24H18V27H-16Z', K), um=(0, -20), grad=3.5, name='laterne'), s)


# --- Rock ------------------------------------------------------------------

def monogramm(f, x, y, b):
    """Jeff-Dich-Monogramm aus shared/brand/logos, mittig auf (x, y), b breit."""
    t = (Path(__file__).resolve().parents[2] / 'shared/brand/logos/monogramm-weiss.svg').read_text()
    g = b / 218
    return f'<g class="logo" transform="translate({n(x - 140 * g)} {n(y - 142 * g)}) scale({g:.4g})">' + ''.join(P(d, f) for d in re.findall(r' d="([^"]+)"', t)) + '</g>'


def nieten(p, pts, g=1.0):
    return ''.join(form(L([(x - 7 * g, y + 5 * g), (x + 7 * g, y + 5 * g), (x + 1.5 * g, y - 17 * g)]), p['horn'], 2 * g) for x, y in pts)


def boxenturm(p, b=142, h=140, kopf=True):
    """Verstärker auf Box; Nullpunkt = linke untere Ecke."""
    def kasten(y, h_):
        # Blick leicht von oben: Deckel und Seite fliehen parallel nach hinten, die Front steht senkrecht
        t, v = b * 0.2, b * 0.13
        deckel = form(L([(0, y - h_), (b, y - h_), (b + t, y - h_ - v), (t, y - h_ - v)]), '#2A2F31', 2.6)
        seite = form(L([(b, y), (b + t, y - v), (b + t, y - h_ - v), (b, y - h_)]), '#0E1112', 2.6)
        s = P(''.join(keil((b + t * q, y - v * q - 5), (b + t * q, y - v * q - h_ * 0.7), 1) for q in (0.35, 0.6, 0.85)), p['steinl'], 0.5)
        return deckel + seite + s + form(L(kante([(0, y), (b, y), (b, y - h_), (0, y - h_), (0, y)], 0.7, 40)), '#15181A', 3.4) + f'<path d="M1 {n(y - h_)}H{b}L{n(b + t)} {n(y - h_ - v)}" fill="none" stroke="{p["holzl"]}" stroke-width="1.4"/>'
    o = kasten(0, h)
    r = b * 0.2
    for a, e in ((0.28, 0.73), (0.74, 0.73), (0.28, 0.27), (0.74, 0.27)):
        cx, cy = b * a, -h * e - 2
        o += f'<circle cx="{n(cx)}" cy="{n(cy)}" r="{n(r)}" fill="{K}" stroke="{p["holzl"]}" stroke-width="2.4"/>' + teil('puls', P(''.join(bogenkeil(cx, cy, r * q, -1.9, U(0.3, 1), 3) for q in (0.75, 0.5)), p['holzl']) + f'<circle cx="{n(cx)}" cy="{n(cy)}" r="{n(r * 0.27)}" fill="{p["holzl"]}"/>', um=(cx, cy), s=1.14, name='membran')
    if kopf:
        y, hk = -h, 0.4 * b
        o += kasten(y, hk) + form(L([(8, y - 7), (b - 8, y - 7), (b - 8, y - hk * 0.42), (8, y - hk * 0.42)]), p['messing'], 2)
        o += ''.join(f'<circle cx="{n(b * (0.13 + i * 0.12))}" cy="{n(y - 3.5 - hk * 0.21)}" r="{n(hk * 0.075)}" fill="{K}"/>' for i in range(6)) + teil('glimmen', f'<circle cx="{n(b * 0.87)}" cy="{n(y - 3.5 - hk * 0.21)}" r="{n(hk * 0.085)}" fill="{p["auge"]}"/>', d=1, name='lampe')
        o += P(''.join(keil((14 + i * 9, y - hk + 7), (12 + i * 9, y - hk * 0.42 - 5), 1.5) for i in range(int((b - 20) / 9))), p['holzl'])
    return o


def griffbrett(p, y0, y1, b0, b1, buende=15, saiten=6, steg=0):
    """Hals mit Ebenholz, Einfassung, Bünden in echter Teilung und Reißzahn-Einlagen; y0 = Sattel, steg = Ende der Saiten."""
    def b(y):
        return b0 + (b1 - b0) * (y - y0) / (y1 - y0)
    o = form(L([(-b0 - 1.6, y0), (b0 + 1.6, y0), (b1 + 1.6, y1), (-b1 - 1.6, y1)]), p['horn'], 3) + P(L([(-b0, y0), (b0, y0), (b1, y1), (-b1, y1)]), '#1C1412')
    ys = [y0 + (steg - y0) * (1 - 2 ** (-i / 12)) for i in range(buende + 1)]
    ys = [y for y in ys if y < y1 - 1]
    o += P(''.join(L([(-b(y), y - 0.5), (b(y), y - 0.5), (b(y), y + 0.6), (-b(y), y + 0.6)]) for y in ys[1:]), p['metall'])
    zahn = ''
    for i in (3, 5, 7, 9, 12, 15):
        if i < len(ys):
            m, h, w = (ys[i - 1] + ys[i]) / 2, (ys[i] - ys[i - 1]) * 0.34, b(ys[i]) * 0.62
            zahn += L([(-w, m - h), (w, m - h * 0.4), (-w * 0.3, m + h)])
    o += P(zahn, p['horn']) + form(L([(-b0 - 1.4, y0 - 2), (b0 + 1.4, y0 - 2), (b0 + 1.4, y0 + 1.4), (-b0 - 1.4, y0 + 1.4)]), p['horn'], 1.2)
    sd = ''.join(f'M{n((t - 0.5) * 1.6 * b0)} {y0}L{n((t - 0.5) * 1.7 * b1)} {steg}' for t in (i / (saiten - 1) for i in range(saiten)))
    return o, f'<path d="{sd}" fill="none" stroke="{p["horn"]}" stroke-width=".7" stroke-opacity=".9"/>'


def tonabnehmer(p, y, b, h=11, pole=6):
    o = form(L([(-b - 2, y - h / 2 - 1.4), (b + 2, y - h / 2 - 1.4), (b + 2, y + h / 2 + 1.4), (-b - 2, y + h / 2 + 1.4)]), p['metall'], 2) + P(L([(-b, y - h / 2), (b, y - h / 2), (b, y + h / 2), (-b, y + h / 2)]), '#15181A')
    return o + ''.join(f'<circle cx="{n((i / (pole - 1) - 0.5) * 1.6 * b)}" cy="{n(y + d)}" r=".9" fill="{p["horn"]}"/>' for i in range(pole) for d in (-h * 0.24, h * 0.24))


def drehknopf(p, x, y, r=3.6):
    return f'<circle cx="{x}" cy="{y}" r="{r + 1.3}" fill="{K}"/><circle cx="{x}" cy="{y}" r="{r}" fill="{p["messing"]}"/><circle cx="{x}" cy="{y}" r="{n(r * 0.55)}" fill="{K}"/><path d="M{x} {y}L{n(x + r * 0.7)} {n(y - r * 0.7)}" stroke="{p["horn"]}" stroke-width="1"/>'


def mechanik(p, x, y, s):
    """Stimmmechanik: Wickelstift auf der Kopfplatte, Flügel ragt seitlich heraus (s = Seite)."""
    return form(rund([(x + s * 5, y - 1.6), (x + s * 9, y - 3.6), (x + s * 13, y - 1.4), (x + s * 12.4, y + 2.4), (x + s * 8, y + 2.8), (x + s * 5, y + 1.4)], True), p['metall'], 1.8)


def gitarre_v(p, farbe=None):
    """V-Gitarre, 300 hoch; Nullpunkt in der Mitte des Korpus, Hals nach oben."""
    f = farbe or p['lack']
    d = 'M-15 -64L-8 -72L8 -72L15 -64Q26 -28 71 42Q62 58 42 63Q26 36 3 18Q-22 38 -38 66Q-58 63 -71 47Q-28 -26 -15 -64Z'
    o = koerper(d, f, None, 4.6, (0.6, -0.8), 7, 1, 1.2, 1.3)
    # Fase und Zierlinie folgen der Außenkante, dazu Lichtschnitte im Lack
    innen = 'M-10 -58Q-20 -22 -61 45Q-52 53 -41 56Q-24 28 3 9Q28 28 44 53Q54 50 61 41Q20 -24 10 -58'
    o += f'<path d="{innen}" fill="none" stroke="{p["horn"]}" stroke-width="1.5" stroke-linejoin="round"/>'
    o += P(''.join(keil((23 + i * 5.4, -12 + i * 8.4), (13 + i * 5.6, -3 + i * 8.2), 1.5) for i in range(7)), p['holzl']) + P(''.join(keil((-24 - i * 5, 2 + i * 7.6), (-15 - i * 4.6, 6 + i * 7.4), 1.7) for i in range(6)), K)
    # Schlagbrett
    o += form('M12 -46Q18 -16 47 34L37 36Q20 10 6 2L6 -46Z', '#14181A', 1.8, p['horn'])
    # Kopfplatte: Pfeilspitze mit sechs Mechaniken
    for i, y in enumerate((-206, -217, -228)):
        o += mechanik(p, -8 - i * 3.4, y, -1) + mechanik(p, 8 + i * 3.4, y, 1)
    o += form('M-7 -194L-13 -203L-25 -244L0 -226L25 -246L13 -203L7 -194Z', '#15181A', 3.4) + f'<path d="M-10 -204L-20 -236L0 -221L20 -238L10 -204" fill="none" stroke="{p["horn"]}" stroke-width="1.1"/>'
    brett, saiten = griffbrett(p, -194, -48, 5, 7, 22, 6, -2)
    o += brett + tonabnehmer(p, -39, 10) + tonabnehmer(p, -18, 10)
    o += form(L([(-13, -5), (13, -5), (13, 1), (-13, 1)]), p['metall'], 1.8) + teil('zittern', saiten, name='saiten') + P(''.join(L([(x - 1, -4.4), (x + 1, -4.4), (x + 1, 0.4), (x - 1, 0.4)]) for x in (-5.9, -3.5, -1.2, 1.2, 3.5, 5.9)), K)
    # Saiten laufen über den Sattel zu den Wickelstiften
    st = [(s * (6 + i * 3.4), y) for s in (-1, 1) for i, y in enumerate((-206, -217, -228))]
    o += '<path d="' + ''.join(f'M{n(x0)} -194L{n(x)} {y}' for x0, (x, y) in zip((-4, -2.4, -0.8, 4, 2.4, 0.8), st)) + f'" fill="none" stroke="{p["horn"]}" stroke-width=".7"/>'
    o += ''.join(f'<circle cx="{n(x)}" cy="{y}" r="2" fill="{p["metall"]}"/><circle cx="{n(x)}" cy="{y}" r=".8" fill="{K}"/>' for x, y in st)
    o += ''.join(drehknopf(p, x, y) for x, y in ((24, 10), (32, 23), (40, 36))) + drehknopf(p, 0, -78, 1.8)
    return o + f'<circle cx="55" cy="46" r="3" fill="{K}"/><circle cx="55" cy="46" r="1.5" fill="{p["metall"]}"/>'


def auge(p, x, y, g=1.0, spiegeln=False):
    """Schlitzauge unter schwerer Braue."""
    return bei(x, y, form('M-26 -6Q-6 2 26 -2Q20 18 -2 20Q-20 16 -26 -6Z', p['auge'], 4) + P('M2 0L10 0L7 18L1 17Z', K) + P('M-42 -20L-10 -26L36 -4L32 -14L-2 -34L-32 -34Z', K), g, spiegeln=spiegeln)
