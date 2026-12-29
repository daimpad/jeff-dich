"""Vulkane mit natürlichem Relief: Grate, Rinnen, Geröll und ausgefranster Kraterrand.

Ein Berg entsteht aus zwei unregelmäßigen Flanken. Alles auf der Fläche (Grate, Schatten, Lava) wird in
Bergkoordinaten beschrieben: u = -1 … 1 von links nach rechts, t = 0 … 1 vom Krater zum Fuß.
"""

import math

from bewegung import teil
from zeichnen import ballung, herz_d, maske, pfad, poly, pt, rund, strom, wuerfel

LAVA, GLUT, GOLD = '#E33E12', '#F7871D', '#FFB92E'
ROT, ROSA = '#E42441', '#F2607A'


def rauschen(z, m, grob=5, staerke=1.0):
    """Glattes Rauschen mit m Werten aus zwei überlagerten Frequenzen."""
    def lage(k):
        s = [z.uniform(-1, 1) for _ in range(k + 2)]
        out = []
        for i in range(m):
            q = i / max(1, m - 1) * k
            j = int(q)
            f = (q - j) ** 2 * (3 - 2 * (q - j))
            out.append(s[j] + (s[j + 1] - s[j]) * f)
        return out
    return [staerke * (a * 0.7 + b * 0.3) for a, b in zip(lage(grob), lage(grob * 3))]


class Berg:
    def __init__(self, seed, h, bl, br, krater, neigung=0, steil=0.42, rau=7, potenz=2.5, kuppe=False):
        self.z = z = wuerfel(seed)
        self.h, self.kr, self.neigung = h, krater, neigung
        self.m = m = 26
        nl, nr = rauschen(z, m, 5, rau), rauschen(z, m, 6, rau)

        def profil(t):
            if kuppe:
                return 0.74 * math.sqrt(1 - (1 - t) ** 2) + 0.26 * t ** 3
            return steil * t + (1 - steil) * t ** potenz
        self.li = [(-krater / 2 - bl * profil(i / (m - 1)) + nl[i] * min(1, i / 3), self._y(i / (m - 1), -1)) for i in range(m)]
        self.re = [(krater / 2 + br * profil(i / (m - 1)) + nr[i] * min(1, i / 3), self._y(i / (m - 1), 1)) for i in range(m)]

    def _y(self, t, u):
        return -self.h * (1 - t) + u * self.neigung * (1 - t) ** 2

    def p(self, u, t):
        q = max(0, t) * (self.m - 1)
        j = min(self.m - 2, int(q))
        f = q - j
        a = [self.li[j][k] + (self.li[j + 1][k] - self.li[j][k]) * f for k in (0, 1)]
        b = [self.re[j][k] + (self.re[j + 1][k] - self.re[j][k]) * f for k in (0, 1)]
        s = (u + 1) / 2
        return (a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s)

    def rand(self, scharten=()):
        """Vorderer Kraterrand von links nach rechts; Scharten: (u, Breite, Tiefe)."""
        out, m = [self.li[0]], 13
        r = rauschen(self.z, m, 6, self.kr * 0.035 + 3)
        for i in range(1, m - 1):
            u = -1 + 2 * i / (m - 1)
            x, y = self.p(u, 0)
            y += (1 - u * u) * self.kr * 0.07 + r[i]
            for su, sb, st in scharten:
                y += st * max(0, 1 - abs(u - su) / sb) ** 0.7
            out.append((x, y))
        return out + [self.re[0]]

    def umriss(self, rand):
        return rund(self.li[::-1]) + rund(rand).replace('M', 'L', 1) + rund(self.re).replace('M', 'L', 1) + 'Z'

    def linie(self, u0, u1, t0, t1, schritte=11, welle=0.05):
        r = rauschen(self.z, schritte, 4, welle)
        return [self.p(u0 + (u1 - u0) * i / (schritte - 1) + r[i], t0 + (t1 - t0) * i / (schritte - 1)) for i in range(schritte)]


def relief(b, p, grate, t1=1.02):
    """Grate mit Licht von links: helle Kante links, Schattenrinne rechts, unterbrochene Linie."""
    z, o, linien = b.z, '', ''
    for i, u in enumerate(grate):
        t0 = z.uniform(0.03, 0.1) if i % 2 else z.uniform(0.14, 0.3)
        te = t1 if i % 3 != 1 else z.uniform(0.7, 0.86)
        s = 12
        r, r2 = rauschen(z, s, 4, 0.05), rauschen(z, s, 5, 0.035)
        breite = z.uniform(0.13, 0.2)
        grat, rinne, hell = [], [], []
        for k in range(s):
            f = k / (s - 1)
            t = t0 + (te - t0) * f
            uu = u * (0.82 + 0.2 * f) + r[k]
            w = breite * math.sin(min(1, f * 1.5 + 0.02) * math.pi / 2) * (1 if te > 1 else 1 - f ** 3)
            grat.append(b.p(uu, t))
            rinne.append(b.p(uu + max(0.004, w + r2[k]), t + 0.02))
            hell.append(b.p(uu - max(0.004, w * 0.42 + r2[k] * 0.6), t))
        o += pfad(rund(grat) + rund(hell[::-1]).replace('M', 'L', 1) + 'Z', p['fels3'], 0)
        o += pfad(rund(grat) + rund(rinne[::-1]).replace('M', 'L', 1) + 'Z', p['fels2'], 0)
        a, c = z.randint(4, 6), z.randint(7, 8)
        linien += pfad(rund(grat[:a]), 'none', 0.75) + pfad(rund(grat[c:]), 'none', 0.75)
        if i % 2:
            linien += pfad(rund(rinne[3:7]), 'none', 0.55)
    return o + linien


def geroell(b, anz, t0=0.55):
    o = ''
    for _ in range(anz):
        x, y = b.p(b.z.uniform(-0.88, 0.88), b.z.uniform(t0, 0.97))
        g = b.z.uniform(3, 7)
        o += pfad(f'M{x - g:.1f} {y:.1f}l{g * 0.7:.1f} {-g * 0.7:.1f}l{g * 0.8:.1f} {g * 0.3:.1f}', 'none', 0.55)
    return o


def bewuchs(b, p, hoch=0.72, farbe='wiese2'):
    """Grün, das in Zungen die unteren Hänge hinaufwächst."""
    z, oben = b.z, []
    m = 34
    r = rauschen(z, m, 8, 0.2)
    for i in range(m):
        u = -1.04 + 2.08 * i / (m - 1)
        oben.append(b.p(u, min(0.98, hoch + r[i] + z.uniform(-0.02, 0.02) + 0.08 * (1 - abs(u)))))
    li, re = b.p(-1.2, 1), b.p(1.2, 1)
    d = rund(oben) + f'L{pt((re[0] + 60, 60))}L{pt((li[0] - 60, 60))}Z'
    o = pfad(d, p[farbe], 0.7)
    for _ in range(int(m * 1.1)):
        x, y = b.p(z.uniform(-0.9, 0.9), z.uniform(hoch + 0.17, 0.99))
        o += pfad(f'M{x - 5:.1f} {y - 6:.1f}l5 6l3 -9', 'none', 0.5)
    return o


LINIEN = []  # Mittellinien aller Ströme seit dem letzten Leeren, für die Bewegung
HAUPTLAUF = []  # Mittellinie und Breiten des letzten Stroms bis zum Fuß, zum Weiterführen in der Szene


def lauf(b, u0, u1, t0, t1, w0, w1, welle=0.09, zunge=True):
    """Lavastrom in einer Rinne: wechselnde Breite, unten eine runde Zunge. Rückgabe: (Rand, Kern)."""
    s = 12
    pts = b.linie(u0, u1, t0, t1, s, welle)
    r = rauschen(b.z, s, 6, 0.22)
    w = [(w0 + (w1 - w0) * i / (s - 1)) * (1 + r[i]) for i in range(s)]
    if t0 > 0.05:
        w[0], w[1] = 2, w[1] * 0.7
    if zunge:
        w[-2] = w1 * 1.25
        w[-1] = w1 * 0.75
        a, c = pts[-2], pts[-1]
        n = math.hypot(c[0] - a[0], c[1] - a[1]) or 1
        pts.append((c[0] + (c[0] - a[0]) / n * w1 * 0.32, c[1] + (c[1] - a[1]) / n * w1 * 0.32))
        w.append(1.5)
    LINIEN.append(pts[:-1])
    if not zunge:
        HAUPTLAUF[:] = [pts, w]
    return pfad(strom(pts, w), LAVA, 0.8), pfad(strom(pts[:-2], [v * (0.42 if i % 3 else 0.3) for i, v in enumerate(w[:-3])] + [1]), GLUT, 0)


def zeichne(b, p, grate, laeufe=(), scharten=(), gruen=0.74, krone=True, haupt=None, steine=22, farbe='wiese2'):
    rand = b.rand(scharten)
    form = b.umriss(rand)
    k = b.kr
    # Hinterer Kraterrand und glühender Schlund
    r = rauschen(b.z, 9, 5, 4)
    hinten = [(b.li[0][0] + (b.re[0][0] - b.li[0][0]) * i / 8, b.li[0][1] + (b.re[0][1] - b.li[0][1]) * i / 8
               - math.sin(math.pi * i / 8) * k * 0.12 - abs(r[i])) for i in range(9)]
    o = pfad(rund(hinten) + rund(rand[::-1]).replace('M', 'L', 1) + 'Z', p['fels2'])
    if krone:
        glut = [(x, y + k * 0.1) for x, y in hinten[1:-1]]
        o += pfad(rund(glut) + rund([(x, y + 3) for x, y in rand[-2:0:-1]]).replace('M', 'L', 1) + 'Z', GOLD, 0.7)
    o += pfad(form, p['fels'], 0)
    innen = relief(b, p, grate) + geroell(b, steine)
    if gruen:
        innen += bewuchs(b, p, gruen, farbe)
    rn, kn = '', ''
    for a in laeufe:
        x, y = lauf(b, **a)
        rn += x
        kn += y
    innen += rn
    if krone:
        # Glut am Rand: läuft in unterschiedlich langen Fingern aus den Scharten
        m = 15
        r = rauschen(b.z, m, 7, 0.022)
        t = [(0.05 + 0.05 * (i % 2) + r[i]) * 60 / max(60, k * 0.5) for i in range(m)]
        unten = [b.p(-1.02 + 2.04 * i / (m - 1), max(0.015, t[i])) for i in range(m)]
        for su, _, tiefe in scharten:
            unten = [(x, y + tiefe * max(0, 1 - abs(-1 + 2 * i / (m - 1) - su) / 0.4)) for i, (x, y) in enumerate(unten)]
        kr = rund([(b.li[0][0] - 30, b.li[0][1] - 40)] + unten + [(b.re[0][0] + 30, b.re[0][1] - 40)]) + 'Z'
        innen += pfad(kr, LAVA, 0.8)
    innen += kn
    return o + maske(form, innen) + pfad(form)


# --- Vulkantypen ------------------------------------------------------------

def vulkan(p):
    """Schichtvulkan: hoch, steil, von Rinnen zerfurcht. Etwa 1010 breit, 540 hoch."""
    b = Berg(17, 540, 400, 470, 128, neigung=-9, steil=0.4, rau=9)
    return zeichne(b, p, [-0.84, -0.6, -0.36, -0.1, 0.2, 0.44, 0.68, 0.86], [
        dict(u0=0.42, u1=0.52, t0=0.0, t1=0.62, w0=26, w1=17), dict(u0=0.46, u1=0.3, t0=0.3, t1=0.55, w0=12, w1=11, welle=0.05),
        dict(u0=-0.62, u1=-0.5, t0=0.0, t1=0.5, w0=22, w1=15),
        dict(u0=-0.02, u1=0.16, t0=0.36, t1=0.76, w0=16, w1=16, welle=0.06),
        dict(u0=-0.1, u1=-0.26, t0=0.0, t1=1.05, w0=34, w1=52, welle=0.1, zunge=False),
    ], [(-0.12, 0.3, 16), (0.45, 0.25, 9)], gruen=0.82)


def schlackenkegel(p):
    """Junger Schlackenkegel mit aufgebrochenem Krater, aus der Bresche fließt Lava. Etwa 640 breit, 250 hoch."""
    q = dict(p, fels=p['schlacke'], fels2=p['schlacke2'], fels3=p['schlacke3'])
    b = Berg(8, 250, 220, 250, 170, neigung=14, steil=0.62, rau=6, potenz=2.2)
    return zeichne(b, q, [-0.8, -0.55, -0.3, 0.36, 0.6, 0.82], [
        dict(u0=0.06, u1=0.2, t0=0.12, t1=1.05, w0=62, w1=74, welle=0.07, zunge=False)], [(0.04, 0.42, 58)], gruen=0.62, steine=14)


def zwillingsvulkan(p):
    """Zwei verwachsene Kegel, der vordere noch tätig. Etwa 900 breit, 400 hoch."""
    a = Berg(23, 400, 300, 300, 100, neigung=10, steil=0.45, rau=8)
    b = Berg(31, 285, 220, 250, 104, neigung=-8, steil=0.5, rau=7)
    o = f'<g transform="translate(-110 0)">{zeichne(a, p, [-0.8, -0.5, -0.2, 0.15, 0.5, 0.8], krone=False, gruen=0.7)}</g>'
    return o + f'<g transform="translate(170 0)">' + zeichne(b, p, [-0.75, -0.42, 0.3, 0.55, 0.82], [
        dict(u0=0.4, u1=0.5, t0=0.0, t1=0.6, w0=18, w1=14), dict(u0=-0.1, u1=-0.2, t0=0.0, t1=0.84, w0=26, w1=26)],
        [(-0.1, 0.3, 12)], gruen=0.7, steine=12) + '</g>'


def caldera(p):
    """Eingestürzter Vulkan: weiter Kessel mit See und kleinem neuem Kegel. Etwa 960 breit, 210 hoch."""
    b = Berg(41, 210, 240, 270, 440, neigung=-10, steil=0.55, rau=7, potenz=2)
    z = b.z
    wand = rund([(-222, -206), (-190, -242), (-130, -252), (-76, -268), (0, -262), (70, -272), (128, -250), (186, -244), (222, -214), (190, -150), (60, -120), (-60, -120), (-190, -140)], True)
    o = pfad(wand, p['fels2'])
    innen = ''.join(pfad(rund([(x, -270), (x + z.uniform(-8, 8), -240), (x + z.uniform(-12, 12), -205)]), 'none', 0.6) for x in range(-190, 200, 34))
    innen += pfad(rund([(-240, -196), (-120, -206), (0, -200), (120, -207), (240, -196), (240, -90), (-240, -90)]) + 'Z', p['wasser'], 0.8)
    innen += pfad('M-150 -184q12 -5 24 0t24 0M96 -186q12 -5 24 0t24 0', 'none', 0.8, linie=p['wasser2'])
    k = Berg(5, 92, 66, 78, 34, neigung=4, steil=0.55, rau=3)
    o += maske(wand, innen) + '<g transform="translate(14 -178)">' + zeichne(
        k, p, [-0.5, 0.3, 0.7], [dict(u0=0, u1=0.1, t0=0, t1=0.9, w0=11, w1=12)], [(0, 0.3, 5)], gruen=0, steine=0) + '</g>'
    o += pfad('M-84 -166C-84 -178 -70 -182 -56 -178C-30 -172 -16 -180 8 -177C34 -173 56 -181 80 -178C98 -176 110 -178 116 -166Z', p['wasser'], 0)
    o += pfad('M-62 -178C-30 -172 -16 -180 8 -177C34 -173 56 -181 96 -177', 'none', 0.8, linie=p['wasser2'])
    return o + zeichne_ohne_schlund(b, p, [-0.86, -0.64, -0.4, -0.14, 0.14, 0.4, 0.62, 0.84])


def zeichne_ohne_schlund(b, p, grate):
    rand = [(x, y + 14 + (1 - (x / 220) ** 2) * 14) if 0 < i < 12 else (x, y) for i, (x, y) in enumerate(b.rand([(0.34, 0.2, 14)]))]
    form = b.umriss(rand)
    return pfad(form, p['fels'], 0) + maske(form, relief(b, p, grate) + geroell(b, 16) + bewuchs(b, p, 0.5)) + pfad(form)


def basaltkuppe(p):
    """Erloschene Kuppe wie viele Berge der Eifel: Wiese, Büsche, freigelegte Basaltwand. Etwa 720 breit, 230 hoch."""
    b = Berg(12, 230, 300, 330, 46, neigung=6, rau=6, kuppe=True)
    z = b.z
    oben = rund(b.li[::-1]) + rund([b.li[0], (-6, -b.h - 5), b.re[0]]).replace('M', 'L', 1) + rund(b.re).replace('M', 'L', 1) + 'Z'
    q = dict(p, fels=p['wiese2'], fels2=p['laub2'], fels3=p['wiese'])
    o = pfad(oben, p['wiese2'], 0)
    innen = relief(b, q, [-0.8, -0.5, 0.45, 0.74])
    x, wand, kopf = -96, '', []
    while x < 74:
        w = z.uniform(13, 21)
        yo = -196 + abs(x + 10) * 0.42 + z.uniform(-9, 9)
        yu = -72 + abs(x + 10) * 0.12 + z.uniform(-10, 12)
        s = [(x, yu), (x + z.uniform(-2, 2), yo + 3), (x + w * 0.4, yo - 5), (x + w, yo + 1), (x + w, yu + 4)]
        wand += poly(s, p['basalt'], 0.8) + poly([(x + w * 0.42, yo), (x + w, yo + 1), (x + w, yu + 3), (x + w * 0.46, yu)], p['basalt2'], 0)
        wand += poly([(x + 2, yo + (yu - yo) * z.uniform(0.3, 0.7)), (x + w, yo + (yu - yo) * z.uniform(0.3, 0.7))], 'none', 0.55, zu=False)
        wand += poly(s, 'none', 0.8)
        kopf.append((x, yu))
        x += w
    schutt = ''.join(poly([(a - 9, c + 13), (a - 6, c + 1), (a + 4, c - 3), (a + 11, c + 5), (a + 9, c + 14)], p['basaltkopf'], 0.7)
                     for a, c in ((xx + z.uniform(-6, 12), yy + z.uniform(0, 16)) for xx, yy in kopf))
    busch = ''
    for u, t, g in ((-0.62, 0.62, 20), (-0.5, 0.75, 26), (0.5, 0.5, 20), (0.62, 0.68, 27), (0.34, 0.86, 22), (-0.2, 0.9, 20), (0.78, 0.84, 20), (-0.8, 0.86, 22)):
        a, c = b.p(u, t)
        busch += ballung([(a - g * 0.7, c, g * 0.7), (a + g * 0.7, c, g * 0.75), (a, c - g * 0.5, g * 0.85)], p['laub'], z, 0.8)
    return o + maske(oben, innen) + pfad(oben) + wand + schutt + busch


# --- Ausbruch ---------------------------------------------------------------

def ausbruch(p):
    """Rauchsäule, die mit dem Wind nach rechts zieht; innen glühend. Nullpunkt = Krater."""
    z = wuerfel(14)

    def saeule(mitte, faktor, dichte):
        out = []
        for (x, y, r), (x2, y2, r2) in zip(mitte, mitte[1:]):
            for i in range(dichte):
                f = i / dichte
                rr = (r + (r2 - r) * f) * faktor
                cx, cy = x + (x2 - x) * f, y + (y2 - y) * f
                for s in (-1, 1):
                    out.append((cx + s * rr * z.uniform(0.35, 0.72), cy + z.uniform(-0.3, 0.3) * rr, rr * z.uniform(0.42, 0.62)))
                out.append((cx, cy, rr * 0.7))
        return out
    bahn = [(0, -52, 50), (4, -100, 74), (22, -156, 108), (66, -200, 122), (150, -222, 104), (244, -236, 78), (320, -240, 44)]
    links = [(8, -150, 90), (-50, -196, 84), (-112, -212, 56), (-150, -206, 30)]
    o = teil('rauch', ballung(saeule(links, 1, 2) + saeule(bahn, 1, 2), ROT, z))
    o += teil('rauch', ballung(saeule([(x * 0.86, y * 0.94 + 8, r) for x, y, r in bahn[1:6]], 0.68, 2) + saeule([(x * 0.7, y * 0.94 + 8, r) for x, y, r in links[:3]], 0.64, 2), '#F0542A', z), 2)
    o += teil('rauch', ballung(saeule([(x * 0.7, y * 0.86 + 6, r) for x, y, r in bahn[:5]], 0.5, 2), GLUT, z), 4)
    # Fontäne
    f = [(-46, 26), (-40, -20), (-50, -60), (-34, -92), (-38, -118), (-18, -106), (-10, -148), (6, -114), (22, -134), (28, -98), (46, -84), (38, -48), (48, -14), (50, 26)]
    strahl = pfad(rund(f) + 'Z', GOLD)
    strahl += ''.join(pfad(rund(a), 'none', 0.7, linie=LAVA) for a in ([(-24, 14), (-22, -30), (-28, -70)], [(-4, 14), (0, -44), (-6, -104)], [(20, 14), (18, -30), (26, -78)]))
    o += teil('fontaene', strahl)
    for i, (x, y, g) in enumerate(((-84, -52, 9), (-104, -96, 7), (-72, -112, 6), (88, -40, 9), (112, -76, 7), (-66, -18, 6), (74, -8, 6))):
        stein = poly([(x - g, y + 2), (x - g * 0.3, y - g), (x + g, y - g * 0.4), (x + g * 0.6, y + g * 0.8), (x - g * 0.5, y + g)], LAVA, 0.7)
        o += teil('funke', stein, i * 0.43, x=-x * 0.8, w=x * 0.5)
    return o


HERZEN = [(-196, -70, 56, -18, ROT), (-262, -160, 36, 14, GLUT), (-136, -10, 30, 12, ROSA), (-360, -100, 46, -24, ROSA),
          (-300, -10, 24, 10, ROT), (170, -60, 50, 16, GLUT), (270, -96, 34, -12, ROT), (130, 8, 26, -14, GOLD),
          (390, -130, 46, 22, ROT), (330, -20, 24, -8, ROSA), (-450, -190, 28, 10, GLUT), (480, -200, 32, 18, ROSA), (56, -214, 66, 6, GOLD),
          (-60, -226, 36, -14, ROSA), (470, -60, 22, -12, GLUT)]


def herzen(p=None, auswahl=HERZEN):
    return ''.join(teil('herz', pfad(herz_d(x, y, g, w), f), (i * 7 % 15) * 0.4, x=-x, y=-y - 10, w=x * 0.12) for i, (x, y, g, w, f) in enumerate(auswahl))
