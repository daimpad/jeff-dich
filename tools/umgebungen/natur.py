"""Organische Bausteine für die Landschaften: nichts exakt gerade, nichts exakt gleich."""

import math

from zeichnen import GRUND, _lw, kreis, n, neue_id, pfad, poly, pt, rund, strom, wuerfel

GOLD, GLUT, LAVA, ROT, ROSA, LILA, TUERKIS = '#FFB92E', '#F7871D', '#E33E12', '#E42441', '#F2607A', '#A45BFF', '#1E8A98'
CREME = '#FBF6E9'


def weiter(d):
    """Teilpfad an einen begonnenen Pfad anhängen."""
    return 'L' + d[1:]


def vereint(formen, k=1.0):
    """Mehrere (Pfad, Farbe) als eine Figur: Kontur nur außen, innen ohne Nähte."""
    return ''.join(pfad(d, f, 2 * k) for d, f in formen) + ''.join(pfad(d, f, 0) for d, f in formen)


def laub_d(cx, cy, rx, ry, z, anz=11):
    """Laubmasse mit ungleich großen Büscheln."""
    gew = [z.uniform(0.55, 1.5) for _ in range(anz)]
    w, pts = z.uniform(0, 6), []
    for g in gew:
        w += 2 * math.pi * g / sum(gew)
        f = z.uniform(0.86, 1.1)
        pts.append((cx + math.cos(w) * rx * f, cy + math.sin(w) * ry * f))
    d = 'M' + pt(pts[0])
    for i, a in enumerate(pts):
        b = pts[(i + 1) % anz]
        q = math.dist(a, b) * z.uniform(0.52, 0.66)
        d += f'A{n(q)} {n(q * z.uniform(0.85, 1))} {n(math.degrees(math.atan2(b[1] - a[1], b[0] - a[0])))} 0 1 {pt(b)}'
    return d + 'Z'


def blattbogen(cx, cy, rx, ry, z, anz, linie, k=0.7):
    """Kurze Bögen im Laub, deuten Büschel an."""
    o = ''
    for _ in range(anz):
        w, r = z.uniform(0, 6.28), z.uniform(0.1, 0.72)
        x, y, g = cx + math.cos(w) * rx * r, cy + math.sin(w) * ry * r, z.uniform(0.1, 0.19) * rx
        o += f'M{n(x - g)} {n(y)}q{n(g * 0.3)} {n(-g)} {n(g)} {n(-g * 0.7)}t{n(g * 0.9)} {n(g * 0.8)}'
    return pfad(o, 'none', k, linie=linie)


def fichte(p, h=100, seed=1):
    """Fichte mit hängenden, unregelmäßigen Ästen und leicht geneigter Spitze."""
    z = wuerfel(seed)
    st, b, nei = z.randint(5, 6), h * z.uniform(0.2, 0.26), z.uniform(-0.03, 0.03) * h
    seiten = []
    for s in (1, -1):
        d, innen = [], (nei, -h)
        for i in range(1, st + 1):
            t = i / st
            y = -h + h * 0.9 * t ** 0.92 + z.uniform(-0.02, 0.02) * h
            w = b * (0.2 + 0.8 * t) * z.uniform(0.82, 1.12)
            mx = nei * (1 - t)
            tip = (mx + s * w, y)
            c1 = (innen[0] + s * w * 0.25, (innen[1] + y) / 2 + h * 0.02)
            nach = (mx + s * w * z.uniform(0.38, 0.52), y - h * z.uniform(0.02, 0.045))
            d.append((c1, tip, nach))
            innen = nach
        seiten.append(d)
    re = 'M' + pt((nei, -h)) + ''.join(f'Q{pt(c)} {pt(t)}Q{pt(((t[0] + i[0]) / 2, t[1] + h * 0.012))} {pt(i)}' for c, t, i in seiten[0])
    li = 'M' + pt((nei, -h)) + ''.join(f'Q{pt(c)} {pt(t)}Q{pt(((t[0] + i[0]) / 2, t[1] + h * 0.012))} {pt(i)}' for c, t, i in seiten[1])
    mitte = f'L{n(nei * 0.3)} {n(-h * 0.1)}Q{n(h * 0.035)} {n(-h * 0.4)} {pt((nei, -h))}Z'
    o = pfad(f'M{n(-h * 0.03)} 0L{n(-h * 0.02)} {n(-h * 0.2)}H{n(h * 0.025)}L{n(h * 0.035)} 0Z', p['stamm'], 0.9)
    o += pfad(re + mitte, p['wald2'], 1.6) + pfad(li + mitte, p['wald'], 1.6)
    return o + pfad(li + mitte, p['wald'], 0) + pfad(re + mitte, p['wald2'], 0)


def laubbaum(p, h=100, seed=1, hell=None, dunkel=None):
    """Laubbaum mit gebogenem Stamm und zwei bis drei Laubmassen."""
    z = wuerfel(seed)
    hell, dunkel = hell or p['laub'], dunkel or p['laub2']
    x = z.uniform(-0.05, 0.05) * h
    o = pfad(strom([(0, 2), (x * 0.4, -h * 0.2), (x, -h * 0.5)], [h * 0.12, h * 0.07, h * 0.06]), p['stamm'])
    massen = [(x + h * 0.02, -h * 0.66, h * 0.3, h * 0.29), (x - h * z.uniform(0.12, 0.2), -h * 0.5, h * 0.2, h * 0.15),
              (x + h * z.uniform(0.12, 0.2), -h * 0.48, h * 0.19, h * 0.16)]
    formen = [laub_d(a, b, c, d, z, 9 if i else 11) for i, (a, b, c, d) in enumerate(massen)]
    o += vereint([(formen[0], hell), (formen[1], hell), (formen[2], dunkel)])
    o += pfad(rund([(x + h * 0.2, -h * 0.84), (x + h * 0.1, -h * 0.66), (x + h * 0.14, -h * 0.5), (x, -h * 0.4), (x + h * 0.2, -h * 0.42), (x + h * 0.29, -h * 0.62)], True), dunkel, 0)
    return o + blattbogen(x - h * 0.05, -h * 0.64, h * 0.26, h * 0.24, z, 5, dunkel)


def busch(p, b=100, seed=1, hell=None, dunkel=None):
    z = wuerfel(seed)
    hell, dunkel = hell or p['laub'], dunkel or p['laub2']
    o = vereint([(laub_d(-b * 0.22, -b * 0.2, b * 0.28, b * 0.22, z, 8), hell), (laub_d(b * 0.2, -b * 0.16, b * 0.3, b * 0.19, z, 8), dunkel),
                 (laub_d(0, -b * 0.28, b * 0.3, b * 0.26, z, 9), hell)])
    return o + blattbogen(-b * 0.05, -b * 0.26, b * 0.36, b * 0.2, z, 6, dunkel)


def gras(p, x, y, z, g=16, farbe=None):
    """Grasbüschel aus gebogenen Halmen."""
    d = ''
    for _ in range(z.randint(3, 5)):
        dx = z.uniform(-0.8, 0.8) * g
        d += f'M{n(x + dx * 0.25)} {n(y)}q{n(dx * 0.1)} {n(-g * 0.6)} {n(dx)} {n(-g * z.uniform(0.7, 1.2))}'
    return pfad(d, 'none', 0.7, linie=farbe or '#131211')


def bluete(x, y, r, farbe, mitte=GOLD, z=None):
    w0 = z.uniform(0, 1) if z else 0
    pts = [(x + math.cos(w0 + i * 1.2566) * r, y + math.sin(w0 + i * 1.2566) * r * 0.85) for i in range(5)]
    d = 'M' + pt(pts[0]) + ''.join(f'A{n(r * 0.66)} {n(r * 0.66)} 0 0 1 {pt(pts[(i + 1) % 5])}' for i in range(5)) + 'Z'
    return pfad(d, farbe, 0.6) + kreis(x, y, r * 0.34, mitte, 0)


def fels(p, b=120, h=70, seed=1, moos=True):
    """Lavabrocken: kantig, aber mit gebrochenen, ungleichen Kanten."""
    z = wuerfel(seed)
    def j(a):
        return z.uniform(-a, a)
    ob = [(-b * 0.5, 0), (-b * (0.47 + j(0.03)), -h * (0.4 + j(0.1))), (-b * (0.28 + j(0.05)), -h * (0.84 + j(0.08))), (-b * j(0.1), -h),
          (b * (0.26 + j(0.05)), -h * (0.8 + j(0.1))), (b * (0.45 + j(0.03)), -h * (0.36 + j(0.08))), (b * 0.5, 0)]
    m = (b * (0.06 + j(0.05)), -h * (0.55 + j(0.07)))
    d = rund(ob, spannung=16) + 'Z'
    o = pfad(d, p['basalt'], 0) + poly([ob[4], ob[5], ob[6], (b * 0.12, 0), m], p['basalt2'], 0)
    if moos:
        o += pfad(rund([ob[2], (-b * 0.16, -h * 0.72), (-b * 0.02, -h * 0.8), (b * 0.1, -h * 0.68), ob[4], ob[3]], True), p['laub2'], 0)
    o += poly([m, (b * 0.12, 0)], 'none', 0.7, zu=False) + poly([ob[1], (-b * 0.2, -h * 0.5), m, ob[4]], 'none', 0.7, zu=False)
    return o + pfad(d)


def schilf(p, seed=1, h=120, anz=9):
    z, o = wuerfel(seed), ''
    for i in range(anz):
        x, hh, nei = (i - anz / 2) * h * 0.075, h * z.uniform(0.6, 1), z.uniform(-0.16, 0.16) * h
        if i % 3 == 1:
            o += pfad(f'M{n(x)} 0Q{n(x)} {n(-hh * 0.6)} {n(x + nei)} {n(-hh)}', 'none', 1.3)
            o += pfad(strom([(x + nei * 0.66, -hh * 0.8), (x + nei * 0.8, -hh * 0.89), (x + nei * 0.94, -hh * 0.98)], [h * 0.05, h * 0.065, h * 0.045]), p['stamm'], 0.8)
        else:
            o += pfad(f'M{n(x - h * 0.02)} 0Q{n(x - 2)} {n(-hh * 0.6)} {n(x + nei * 1.6)} {n(-hh)}Q{n(x + h * 0.04)} {n(-hh * 0.5)} {n(x + h * 0.025)} 0Z', p['laub' if i % 2 else 'laub2'], 0.7)
    return o


def farn(p, seed=1, h=90):
    """Farnbüschel: gebogene Wedel mit Fiedern."""
    z, o = wuerfel(seed), ''
    for i, w in enumerate((-72, 70, -46, 44, -18, 16)):
        l = h * z.uniform(0.85, 1.1)
        a = math.radians(w + z.uniform(-6, 6))
        e = (math.sin(a) * l * 1.05, -math.cos(a) * l * 0.75 - h * 0.05)
        c = (math.sin(a) * l * 0.35, -l * 0.8)
        def q(t):
            return ((2 * t * (1 - t)) * c[0] + t * t * e[0], (2 * t * (1 - t)) * c[1] + t * t * e[1])
        li, re = [], []
        for j in range(1, 9):
            t = j / 9
            x, y = q(t)
            x2, y2 = q(t + 0.03)
            r = math.atan2(y2 - y, x2 - x)
            br = h * 0.2 * (1 - t * 0.85) * min(1, t * 4)
            for s, li_ in ((1, li), (-1, re)):
                li_.append((x + math.cos(r + s * 1.05) * br, y + math.sin(r + s * 1.05) * br))
                li_.append(q(min(1, t + 0.055)))
        d = 'M0 0' + 'L'.join([''] + [pt(v) for v in li]) + 'L' + pt(e) + 'L'.join([''] + [pt(v) for v in re[::-1]]) + 'Z'
        o += pfad(d, p['laub' if i % 2 else 'laub2'], 0.5) + pfad(f'M0 0Q{pt(c)} {pt(e)}', 'none', 0.4)
    return o


def wegband(pts, breiten):
    """Weg, der nach vorn breiter wird; Breiten waagerecht gemessen, damit Anfang und Ende flach liegen."""
    li = [(x - b / 2, y) for (x, y), b in zip(pts, breiten)]
    re = [(x + b / 2, y) for (x, y), b in zip(pts, breiten)]
    return rund(li) + weiter(rund(re[::-1])) + 'Z'


class Vorrat:
    """Wenige gezeichnete Varianten, viele Verwendungen (<use>): hält Wälder im Web klein."""

    def __init__(self, praefix):
        self.praefix, self.defs, self.arten = praefix, '', {}

    def art(self, name, fn, seeds, s=1.0, k=0.8, **kw):
        ids = []
        for i in seeds:
            nr = neue_id('baum-' + name)
            _lw.append(GRUND * k / s)
            self.defs += f'<g id="{nr}">{fn(seed=i, **kw)}</g>'
            _lw.pop()
            ids.append(nr)
        self.arten[name] = ids

    def setze(self, name, x, y, s, z, spiegeln=None):
        sp = z.random() < 0.5 if spiegeln is None else spiegeln
        return f'<use href="#{z.choice(self.arten[name])}" transform="translate({n(x)} {n(y)}) scale({-s if sp else s:.3g} {s * z.uniform(0.94, 1.08):.3g})"/>'

    def aus(self):
        return f'<defs>{self.defs}</defs>'


def saum(v, arten, x0, x1, kante, z, abstand, s):
    """Lockerer Waldsaum: Gruppen und Lücken statt gleicher Abstände."""
    x, o = x0, []
    while x < x1:
        y = kante(x) + z.uniform(-5, 9)
        o.append((y, v.setze(z.choice(arten), x, y, z.uniform(*s), z)))
        x += abstand * z.choice([0.45, 0.7, 0.9, 1.1, 1.5])
    return ''.join(t for _, t in sorted(o, key=lambda a: a[0]))


def lichterkette(a, b, durchhang, anz, nacht, farben=(GOLD, ROSA, TUERKIS, GLUT, LILA), g=1.0):
    def q(t):
        return a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + durchhang * 4 * t * (1 - t)
    o = pfad(rund([q(i / 10) for i in range(11)]), 'none', 0.8)
    for i in range(anz):
        x, y = q((i + 0.5) / anz)
        f = farben[i % len(farben)]
        if nacht:
            o += f'<circle cx="{n(x)}" cy="{n(y + 10 * g)}" r="{n(24 * g)}" fill="{f}" fill-opacity=".22"/>'
        o += pfad(f'M{n(x - 3 * g)} {n(y + 3 * g)}C{n(x - 11 * g)} {n(y + 11 * g)} {n(x - 6 * g)} {n(y + 21 * g)} {n(x)} {n(y + 21 * g)}S{n(x + 11 * g)} {n(y + 11 * g)} {n(x + 3 * g)} {n(y + 3 * g)}Z', f, 0.7)
        o += pfad(f'M{n(x - 3 * g)} {n(y)}h{n(6 * g)}v{n(4 * g)}h{n(-6 * g)}Z', '#3A3F47', 0.5)
    return o


def schein(x, y, r, farbe, deck=0.16):
    """Lichthof in zwei flachen Stufen statt Verlauf."""
    return ''.join(f'<circle cx="{n(x)}" cy="{n(y)}" r="{n(r * f)}" fill="{farbe}" fill-opacity="{deck}"/>' for f in (1, 0.6))
