"""Linde, Wacholder, Schilf und Fels für die Landschaften. Nullpunkt ist der Standpunkt (unten Mitte), h die Höhe.

Gleiche Zeichenweise wie `baeume.py`: Blatt neben Blatt am Rand, drei bis vier deckende Töne je Material, Licht von links oben,
schlanke Kontur. Die Palette ist die der Landschaften (`metal.py`). Kleine, ferne Pflanzen bekommen weniger Einzelheiten.
"""

import math

import metal
from baeume import _blatt, _klein, _laubrand, _rand
from bewegung import teil
from metal import U, wuerfeln
from rock import ein, fl, lw, schn, zug
from zeichnen import LINIE, maske, mische, pt, strom


def _laubtoene(p, fern):
    """Schatten, Grundton, Licht und Kante des Laubs."""
    grund = mische(p['wald'][0], p['wiesel'], 0.2)
    return mische(p['wald'][1], p['moos'], 0.2 + 0.25 * fern), mische(grund, p['moos'], 0.35), mische(p['moos'], p['wiesel'], 0.34), mische(p['moos'], p['wiesel'], 0.8)


# Büschel der Linde: (x, y, Halbachsen) von hinten nach vorn. Hohe, geschlossene Kuppel, unten am breitesten und leicht hängend.
KRONE = [
    (0.0, -0.86, 0.13, 0.085), (-0.15, -0.77, 0.13, 0.1), (0.16, -0.78, 0.125, 0.1), (-0.27, -0.6, 0.12, 0.1), (0.275, -0.61, 0.115, 0.1),
    (0.03, -0.72, 0.17, 0.12), (-0.25, -0.44, 0.13, 0.085), (0.25, -0.44, 0.135, 0.085), (-0.12, -0.58, 0.15, 0.115), (0.15, -0.57, 0.14, 0.115), (0.0, -0.42, 0.15, 0.085),
]


def linde(p, h=200, seed=3):
    """Dorflinde: gerader Stamm, dichte, hohe Kuppel aus Laubbüscheln, im Licht einzelne herzförmige Blätter."""
    z, e = wuerfeln(seed), ein()
    fein, fern = h / e > 130, _klein(h)
    m = 21 if fein else 13
    schatten, grund, hell, kante = _laubtoene(p, fern)
    holz = mische(p['rinde'], p['holz'], 0.55)
    holz2, holz3 = mische(holz, LINIE, 0.42), mische(holz, p['rindel'], 0.42)
    nei = z.uniform(-0.02, 0.02) * h
    stamm = strom([(0, h * 0.012), (-h * 0.006, -h * 0.08), (h * 0.006, -h * 0.2), (nei, -h * 0.42)], [h * 0.105, h * 0.068, h * 0.06, h * 0.05])
    wurzeln = ''.join(strom([(a * h * 0.25, -h * 0.045), (a * h * 0.6, -h * 0.01), (a * h, h * b)], [h * 0.036, h * 0.024, h * 0.004]) for a, b in ((-0.105, 0.012), (0.115, 0.01), (0.045, 0.02)))
    aeste = ''.join(strom([(nei * 0.5, -h * y0), (x * h * 0.5, -h * (y0 + 0.1)), (x * h, -h * (y0 + 0.2))], [h * 0.036, h * 0.026, h * 0.012]) for x, y0 in ((-0.2, 0.22), (0.2, 0.24), (-0.08, 0.28)))
    alles = aeste + wurzeln + stamm
    o = zug(alles, 1.1 - 0.5 * fern) + fl(alles, holz)
    o += maske(stamm + wurzeln, fl(strom([(h * 0.045, h * 0.012), (h * 0.024, -h * 0.08), (h * 0.034, -h * 0.2), (nei + h * 0.024, -h * 0.42)], [h * 0.06, h * 0.03, h * 0.026, h * 0.024]), holz2))
    o += schn([((h * x, -h * y), (h * (x + 0.004), -h * (y + l)), h * 0.006, 0.05) for x, y, l in (((-0.026, 0.01, 0.13), (-0.012, 0.09, 0.14), (-0.02, 0.19, 0.1)) if fein else ((-0.016, 0.03, 0.2),))], holz3)
    kr = ''
    for i, (x, y, rx, ry) in enumerate(KRONE):
        x, y, rx, ry = (h * (v + z.uniform(-0.014, 0.014)) for v in (x, y, rx, ry))
        hinten = i < 5
        b = _rand(_laubrand(x, y, rx, ry, z, m), schatten, 0.8 - 0.45 * fern)
        b += fl(_laubrand(x - rx * 0.08, y - ry * 0.15, rx * 0.84, ry * 0.78, z, round(m * 0.85)), mische(grund, schatten, 0.4) if hinten else grund)
        if fein or not hinten:
            b += fl(_laubrand(x - rx * 0.24, y - ry * 0.36, rx * 0.5, ry * 0.4, z, round(m * 0.6)), mische(hell, grund, 0.5) if hinten else hell)
        d, l = '', ''
        for _ in range(4 if fein else 1):
            w, r = z.uniform(3.3, 5.2), z.uniform(0.25, 0.8)
            l += _blatt(x + math.cos(w) * rx * r, y + math.sin(w) * ry * r, z.uniform(0.4, 1.8), h * z.uniform(0.016, 0.024))
            w, r = z.uniform(-0.3, 1.9), z.uniform(0.2, 0.7)
            d += _blatt(x + math.cos(w) * rx * r, y + math.sin(w) * ry * r, z.uniform(0.6, 2.2), h * z.uniform(0.018, 0.026))
        kr += b + fl(d, schatten) + fl(l, mische(kante, grund, 0.35) if hinten else kante)
    return o + teil('wiegen', kr, seed, um=(0, 0), grad=0.7, name='krone')


def _schopf(x, y, b, h, nei, z, m):
    """Umriss eines aufrechten Nadelschopfs wie eine Flamme: Nadelspitzen stehen am Rand schräg nach oben ab, der Gipfel ist spitz."""
    def breit(t):
        return b * (0.55 + 1.5 * t) * (1 - t) ** 0.95 * (1.25 if t < 0.5 else 1.1)

    def seite(s):
        q = []
        for i in range(m):
            t, t2 = i / m, (i + z.uniform(0.95, 1.35)) / m
            q.append((x + nei * t + s * breit(t) * 0.88, y - h * t))
            q.append((x + nei * min(t2, 1) + s * (breit(min(t2, 0.97)) + b * z.uniform(0.16, 0.34) * (1 - 0.6 * t)), y - h * min(t2, 0.96)))
        return q

    links, rechts = seite(-1), seite(1)
    o = f'M{pt((x, y + h * 0.02))}L{pt(links[0])}'
    for i in range(m):
        spitze = links[2 * i + 1]
        innen = links[2 * i + 2] if i < m - 1 else (x + nei * 0.95 - b * 0.13, y - h * 0.91)
        o += f'Q{pt((links[2 * i][0] - b * 0.24, links[2 * i][1] - h * 0.3 / m))} {pt(spitze)}L{pt(innen)}'
    o += f'L{pt((x + nei * 1.05, y - h * 1.08))}L{pt((x + nei * 0.95 + b * 0.13, y - h * 0.91))}'
    for i in range(m - 1, -1, -1):
        fuss = rechts[2 * i]
        o += f'L{pt(rechts[2 * i + 1])}Q{pt((fuss[0] + b * 0.24, fuss[1] - h * 0.3 / m))} {pt(fuss)}'
    return o + 'Z'


def wacholder(p, h):
    """Wacholder, wie er auf den Heiden der Eifel steht: schmale Säule aus aufrechten Nadelschöpfen, dazwischen blaue Beeren."""
    vorher = metal._z[0]  # eigener Zufall: die umgebende Szene läuft unverändert weiter
    z, e = wuerfeln(f'wacholder{round(h, 1)}'), ein()
    fein, fern = h / e > 90, _klein(h)
    schatten, grund, hell, kante = _laubtoene(p, fern)
    blau = mische(p['petrol'], '#8FA3C4', 0.45)
    o = fl(strom([(0, 4), (0, -h * 0.12)], [h * 0.09, h * 0.05]), mische(p['holz'], p['holzl'], 0.25))
    # Schöpfe: (x, y, halbe Breite, Höhe, Neigung) von hinten nach vorn
    plan = [(0.015, 0.2, 0.1, 0.78, 0.0), (-0.08, 0.13, 0.09, 0.62, -0.02), (0.09, 0.12, 0.085, 0.56, 0.03), (0.0, 0.06, 0.115, 0.68, -0.01), (-0.11, 0.02, 0.085, 0.42, -0.03), (0.115, 0.02, 0.085, 0.37, 0.035), (0.01, 0.0, 0.1, 0.44, 0.01)]
    for i, (x, y, b, l, nei) in enumerate(plan if fein else plan[:1] + plan[3:]):
        x, y, b, l, nei = x * h, 2 - y * h, b * h * z.uniform(0.94, 1.08), l * h * z.uniform(0.95, 1.04), nei * h
        m = 7 if fein else 4
        o += _rand(_schopf(x, y, b, l, nei, z, m), schatten, 0.45 - 0.2 * fern)
        o += fl(_schopf(x - b * 0.14, y - l * 0.07, b * 0.74, l * 0.85, nei, z, m), mische(grund, schatten, 0.35) if i < 3 else grund)
        nadeln = [((x - b * u, y - l * t), (x - b * (u + 0.12) + nei * 0.2, y - l * (t + 0.15)), h * 0.014, -0.08) for u, t in (((0.5, 0.18), (0.1, 0.3), (0.42, 0.42), (0.08, 0.56)) if fein else ((0.3, 0.3),))]
        o += schn(nadeln, hell) + schn([((x - b * 0.62, y - l * 0.3), (x - b * 0.6 + nei * 0.3, y - l * 0.52), h * 0.012, -0.1)], kante)
        if fein and i > 2:
            for u, t in ((0.4, 0.2), (0.12, 0.44)):
                bx, by, r = x + b * u, y - l * t, h * 0.0125
                o += f'<circle cx="{bx:.1f}" cy="{by:.1f}" r="{r:.1f}" fill="{blau}" stroke="{LINIE}" stroke-width="{lw(0.25)}"/>'
    metal._z[0] = vorher
    return teil('wiegen', o, h * 0.13 % 6, um=(0, 4), grad=1.5, name='zweige')


def _halm(x, y, b, l, nei, knick=0.0):
    """Ein Schilfblatt: aus dem Boden aufsteigend, zur Spitze hin schmal; knick lässt die Spitze überhängen."""
    sp = (x + nei * (1 + knick), y - l * (1 - 0.22 * knick))
    return f'M{pt((x - b, y))}C{pt((x - b * 0.8, y - l * 0.45))} {pt((x + nei * 0.45 - b * 0.7, y - l * 0.85))} {pt(sp)}C{pt((x + nei * 0.5 + b * 0.75, y - l * 0.74))} {pt((x + b, y - l * 0.4))} {pt((x + b, y))}Q{pt((x, y + b * 0.8))} {pt((x - b, y))}Z'


def schilf(p, x0, x1, y, h, k):
    """Schilf mit Rohrkolben: hinten dunkle, vorn hellere Blätter mit Lichtkante, dazwischen braune Kolben."""
    vorher = metal._z[0]
    z = wuerfeln(f'schilf{x0}{y}{h}')
    hinten = mische(p['wald'][1], p['moos'], 0.25)
    mitte, vorn = mische(p['moos'], p['wald'][1], 0.35), mische(p['moos'], p['wiesel'], 0.22)
    kante, braun, braun2, stiel = mische(p['moos'], p['wiesel'], 0.72), mische(p['holz'], p['holzl'], 0.42), mische(p['holz'], p['holzl'], 0.05), mische(p['moos'], p['holzl'], 0.4)
    s, br = min(1.0, h / 240) ** 0.5, x1 - x0
    o = ''
    kolben = max(1, round(k / 5))
    for lage, (f, anz, lang, kl) in enumerate(((hinten, round(k * 0.45), (0.7, 0.98), 0.5), (mitte, round(k * 0.4), (0.5, 0.86), 0.6), (vorn, round(k * 0.35), (0.3, 0.66), 0.6))):
        if lage == 1:
            for i in range(kolben):  # Rohrkolben stehen vor der hinteren Lage
                x = x0 + br * (i + z.uniform(0.3, 0.7)) / kolben
                l, nei = h * z.uniform(0.74, 0.96), z.uniform(-0.07, 0.07) * h
                ex, ey, d = x + nei, y - l, h * 0.03 * (1.15 if h < 200 else 1)
                o += zug(strom([(x, y), (x + nei * 0.4, y - l * 0.5), (ex, ey)], [5 * s, 4 * s, 2.4 * s]), 0.5) + fl(strom([(x, y), (x + nei * 0.4, y - l * 0.5), (ex, ey)], [5 * s, 4 * s, 2.4 * s]), stiel)
                t = nei / l
                kopf = [(ex - t * h * 0.24, ey + h * 0.24), (ex - t * h * 0.225, ey + h * 0.222), (ex - t * h * 0.15, ey + h * 0.14), (ex - t * h * 0.075, ey + h * 0.07), (ex - t * h * 0.06, ey + h * 0.055)]
                o += _rand(strom(kopf, [d * 0.7, d * 1.8, d * 2.05, d * 1.8, d * 0.7]), braun, 0.7)
                o += fl(strom([(a + d * 0.48, b) for a, b in kopf[1:4]], [d * 0.3, d * 0.72, d * 0.3]), braun2) + schn([((kopf[1][0] - d * 0.42, kopf[1][1] - h * 0.012), (kopf[3][0] - d * 0.42, kopf[3][1] + h * 0.018), d * 0.32, 0.02)], p['holzl'])
        blaetter, licht = '', []
        for i in range(anz):
            x = x0 + br * (0.03 + 0.94 * (i + z.uniform(0.1, 0.9)) / anz)
            fuss = y - h * 0.012 * (2 - lage) + z.uniform(-0.012, 0.012) * h
            l, b = h * z.uniform(*lang), z.uniform(4.2, 6.4) * s * (1 + 0.12 * lage)
            rand_ = (x - (x0 + x1) / 2) / br  # außen neigen sich die Blätter nach außen
            nei = (rand_ * 0.2 + z.uniform(-0.08, 0.08) * (1 - abs(rand_))) * l
            blaetter += _rand(_halm(x, fuss, b, l, nei, z.uniform(0.3, 0.9) if i % 4 == 1 else 0), f, kl)
            if lage:
                licht.append(((x - b * 0.3, y - l * 0.1), (x + nei * 0.42 - b * 0.3, y - l * 0.7), 1.9 * s, 0.03 * (1 if nei < 0 else -1)))
        o += blaetter + schn(licht, kante if lage == 2 else mische(kante, mitte, 0.5))
    metal._z[0] = vorher
    return teil('wiegen', o, x0 % 60 / 10, um=(x0, y), grad=1.8, name='halme')


def fels(p, b=190, h=104):
    """Basaltfels: wenige große Bruchflächen in ruhigen Tönen, zwei Spalten, Moos auf den Schultern."""
    vorher = metal._z[0]
    z = wuerfeln(f'fels{b}{h}')
    w = lambda x, y, a=0.012: (b * (x + z.uniform(-a, a)), -h * (y + z.uniform(-a, a)))
    stein = p['stein']
    hell, licht, dunkel, tief = mische(stein, p['steinl'], 0.3), mische(stein, p['steinl'], 0.62), mische(stein, LINIE, 0.3), mische(stein, LINIE, 0.58)
    moos, moosl = mische(p['moos'], p['wald'][1], 0.15), mische(p['moos'], p['wiesel'], 0.5)
    # Umriss von links unten über den Grat nach rechts unten
    u = [w(-0.5, -0.0, 0.004), w(-0.475, 0.2), w(-0.41, 0.54), w(-0.3, 0.63), w(-0.215, 0.82), w(-0.12, 1.0), w(0.02, 0.93), w(0.09, 0.86), w(0.19, 0.97), w(0.29, 0.75), w(0.4, 0.45), w(0.47, 0.22), w(0.5, 0.0, 0.004)]
    k1, k2, k3, k4, k5 = w(-0.24, 0.42), w(-0.05, 0.58), w(0.1, 0.5), w(0.27, 0.36), w(-0.1, 0.24)
    f1, f2, f3, f4 = (-b * 0.27, 0), (-b * 0.02, 0), (b * 0.19, 0), (b * 0.36, 0)

    def eck(q):
        """Bruchkante: jede Seite bekommt einen Knick, gleiche Seiten den gleichen."""
        o = []
        for a, c in zip(q, q[1:] + q[:1]):
            s = math.sin(a[0] * 1.7 + a[1] * 2.3 + c[0] * 1.7 + c[1] * 2.3) * 0.045 * (1 if a < c else -1)
            t = 0.5 + 0.12 * math.cos(a[0] + c[0])
            t = t if a < c else 1 - t
            o += [a, (a[0] + (c[0] - a[0]) * t - (c[1] - a[1]) * s, a[1] + (c[1] - a[1]) * t + (c[0] - a[0]) * s)]
        return 'M' + 'L'.join(pt(v) for v in o) + 'Z'

    umriss = eck(u)
    flaechen = ((u[:4] + [k1, f1], stein), ([u[3], u[4], u[5], k2, k1], hell), ([u[5], u[6], u[7], k3, k2], stein), ([k1, k2, k5, f1], stein), ([k2, k3, f3, f2, k5], dunkel), ([k5, f2, f1], dunkel), ([u[7], u[8], k4, k3], hell), ([u[8], u[9], u[10], k4], dunkel), ([k3, k4, f4, f3], dunkel), ([k4, u[10], u[11], u[12], f4], tief))
    innen = fl(umriss, dunkel) + ''.join(fl(eck(q), f) for q, f in flaechen)
    # Moos liegt oben auf und läuft in kurzen Zungen aus
    for a, c, m in ((u[2], u[4], 5), (u[5], u[7], 5), (u[8], u[9], 3)):
        q = [(a[0] - b * 0.03, a[1] - h * 0.12), (c[0] + b * 0.02, c[1] - h * 0.2), (c[0] + b * 0.01, c[1] + h * 0.03)]
        for i in range(2 * m - 1, 0, -1):
            t = i / (2 * m)
            q.append((a[0] + (c[0] - a[0]) * t, a[1] + (c[1] - a[1]) * t + h * (z.uniform(0.13, 0.2) if i % 2 else z.uniform(0.03, 0.07))))
        q.append((a[0] - b * 0.02, a[1] + h * 0.05))
        innen += fl('M' + 'L'.join(pt(v) for v in q) + 'Z', moos)
        innen += schn([((a[0] + (c[0] - a[0]) * t, a[1] + (c[1] - a[1]) * t + h * 0.035), (a[0] + (c[0] - a[0]) * t + b * 0.012, a[1] + (c[1] - a[1]) * t + h * 0.1), b * 0.007) for t in (0.2, 0.5, 0.8)], moosl)
    # Spalten, dazu Lichtkanten an den Graten
    innen += schn([(u[3], k1, h * 0.035), (k1, f1, h * 0.045), (u[7], k3, h * 0.05), (k3, f3, h * 0.03), (k2, k5, h * 0.02)], LINIE)
    innen += schn([(k1, k2, h * 0.02), (k3, k4, h * 0.018), ((u[1][0] + b * 0.02, u[1][1]), (u[2][0] + b * 0.02, u[2][1]), h * 0.022), (w(-0.2, 0.62), w(-0.12, 0.76), h * 0.016), (w(-0.4, 0.2), w(-0.34, 0.34), h * 0.014), (w(0.15, 0.62), w(0.2, 0.74), h * 0.014)], licht)
    o = maske(umriss, innen) + zug(umriss, 1.1)
    fuss = [((x, 2), (x + U(-5, 5) * b / 190, -h * U(0.07, 0.17)), b * 0.012, U(-0.1, 0.1)) for x in [b * v for v in (-0.49, -0.46, -0.42, -0.29, -0.26, 0.02, 0.05, 0.34, 0.38, 0.44, 0.48)]]
    metal._z[0] = vorher
    return o + schn(fuss, moos)
