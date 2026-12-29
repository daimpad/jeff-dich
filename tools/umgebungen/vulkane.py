"""Vulkane mit natürlichem Relief: Grate, Rinnen, Geröll und ausgefranster Kraterrand.

Ein Berg entsteht aus zwei unregelmäßigen Flanken. Alles auf der Fläche (Grate, Schatten, Lava) wird in
Bergkoordinaten beschrieben: u = -1 … 1 von links nach rechts, t = 0 … 1 vom Krater zum Fuß.
"""

import math

from bewegung import glutfluss, nur_bewegt, rege, teil
from zeichnen import ballung, herz_d, klecks, maske, pfad, poly, pt, rund, setze, strom, wuerfel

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

    def flanken(self):
        """Kontur ohne Kraterrand: rechte Flanke, Fuß, linke Flanke. Vorn läuft die Lava ohne Kante über."""
        return rund(self.re) + rund(self.li[::-1]).replace('M', 'L', 1)

    def linie(self, u0, u1, t0, t1, schritte=11, welle=0.05):
        r = rauschen(self.z, schritte, 4, welle)
        return [self.p(u0 + (u1 - u0) * i / (schritte - 1) + r[i], t0 + (t1 - t0) * i / (schritte - 1)) for i in range(schritte)]


def ueberlauf(b, rand, tiefe):
    """Goldene Glut, die ohne Kante aus dem Krater in ungleichen Zungen über den Rand fließt."""
    m = 14
    unten = []
    for i in range(m + 1):
        x, y = b.p(-0.93 + 1.86 * i / m, 0)
        j = i / m * (len(rand) - 1)
        q = min(len(rand) - 2, int(j))
        y = rand[q][1] + (rand[q + 1][1] - rand[q][1]) * (j - q)
        unten.append((x, y + tiefe * (b.z.uniform(0.75, 1.35) if i % 2 else b.z.uniform(0.12, 0.3)) * (1 if 0 < i < m else 0)))
    kopf = [(x, y - 14) for x, y in (rand[-1], rand[0])]
    return pfad(rund(unten) + 'L' + 'L'.join(pt(q) for q in kopf) + 'Z', GOLD, 0)


def naht(rand):
    """Schmaler goldener Streifen über der Kraterkante, damit zwischen Schlund und Überlauf keine Haarlinie bleibt."""
    innen = rand[1:-1]
    return pfad(rund([rand[0]] + [(x, y - 3) for x, y in innen] + [rand[-1]]) + rund([(x, y + 3) for x, y in innen[::-1]]).replace('M', 'L', 1) + 'Z', GOLD, 0)


def schultern(hinten):
    """Kraterrand nur links und rechts neben der Feuersäule."""
    (a, b), (c, d) = hinten[:2], hinten[-2:]
    return pfad(f'M{pt(a)}L{pt(b)}M{pt(c)}L{pt(d)}', 'none')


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


def zeichne(b, p, grate, laeufe=(), scharten=(), gruen=0.74, krone=True, haupt=None, steine=22, farbe='wiese2', offen=False):
    ab = len(LINIEN)
    rand = b.rand(scharten)
    form = b.umriss(rand)
    k = b.kr
    # Hinterer Kraterrand und glühender Schlund
    r = rauschen(b.z, 9, 5, 4)
    hinten = [(b.li[0][0] + (b.re[0][0] - b.li[0][0]) * i / 8, b.li[0][1] + (b.re[0][1] - b.li[0][1]) * i / 8
               - math.sin(math.pi * i / 8) * k * 0.12 - abs(r[i])) for i in range(9)]
    schlund = rund(hinten) + rund(rand[::-1]).replace('M', 'L', 1) + 'Z'
    o = (pfad(schlund, GOLD, 0) + schultern(hinten) if offen else pfad(schlund, p['fels2'], 0) + pfad(rund(hinten), 'none')) if krone else pfad(schlund, p['fels2'])
    if krone:
        glut = [(x, y + k * 0.1) for x, y in hinten[1:-1]]
        o += pfad(rund(glut) + rund([(x, y + 3) for x, y in rand[-2:0:-1]]).replace('M', 'L', 1) + 'Z', GOLD, 0)
    o += pfad(form, p['fels'], 0)
    innen = relief(b, p, grate) + geroell(b, steine) + risse(b, 10 + int(b.h / 9), 0.6)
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
    if krone:
        innen += ueberlauf(b, rand, k * 0.13)
    innen += nur_bewegt(glutfluss(LINIEN[ab:], 0.4 + b.h / 400))
    return o + maske(form, innen) + (naht(rand) if krone else '') + pfad(b.flanken() if krone else form, 'none')


# --- Vulkantypen ------------------------------------------------------------

def risse(b, anz, k=0.7, t0=0.12, t1=0.97, lang=0.13):
    """Kurze, spitz auslaufende Tuschestriche entlang der Falllinien."""
    d = ''
    for _ in range(anz):
        u = b.z.uniform(-0.93, 0.93)
        t = t0 + (t1 - t0) * b.z.random() ** 0.8
        l = lang * b.z.uniform(0.35, 1.2)
        q = b.z.uniform(-0.02, 0.02)
        d += rund([b.p(u, t), b.p(u + q, t + l * 0.5), b.p(u + q * 0.4 + b.z.uniform(-0.012, 0.012), min(0.995, t + l))])
    return pfad(d, 'none', k)


def pinsel(b, u, t0, t1, breite, farbe, zacken=4):
    """Farbfläche wie mit trockenem Pinsel hangabwärts gezogen, Enden ausgefranst."""
    z = b.z
    oben, unten = [], []
    for i in range(zacken * 2 + 1):
        uu = u + breite * (i / zacken - 1)
        rand = 1 - abs(i / zacken - 1)
        oben.append(b.p(uu, t0 + (0.1 if i % 2 else 0) * (t1 - t0) + z.uniform(0, 0.16) * (t1 - t0) + 0.2 * (1 - rand) * (t1 - t0)))
        unten.append(b.p(uu + z.uniform(-0.01, 0.01), t1 - (0.3 if i % 2 else 0) * (t1 - t0) - z.uniform(0, 0.18) * (t1 - t0) - 0.25 * (1 - rand) * (t1 - t0)))
    return pfad('M' + 'L'.join(pt(q) for q in oben) + 'L' + 'L'.join(pt(q) for q in unten[::-1]) + 'Z', farbe, 0)


def ader(b, u, t0, t1, w, kopf=0.0, du=0.0, welle=0.035, astende=False):
    """Lavaader: am Krater breit (kopf), dann schmal, unten spitz. Rückgabe: Punkte und Breiten."""
    s = max(6, int(16 * (t1 - t0)) + 4)
    r, rb = rauschen(b.z, s, max(2, s // 3), welle), rauschen(b.z, s, max(3, s // 2), 0.24)
    pts, ws = [], []
    for i in range(s):
        f = i / (s - 1)
        t = t0 + (t1 - t0) * f
        pts.append(b.p(u + du * f ** 0.8 + r[i] * min(1, f * 4), t))
        auf = min(1, f * 3.5) if t0 > 0.3 and not kopf and not astende else 1
        ws.append(max(0.8, auf * (kopf * math.exp(-(t - t0) / 0.05) + w * (1 - f ** 2.6)) * (1 + rb[i])))
    return pts, ws


def adern(b, plan):
    """Verästelte Lava: erst alle Konturen, dann alle Füllungen, so verschmelzen die Äste."""
    alle = []
    for a in plan:
        a = dict(a)
        aeste = a.pop('aeste', ())
        haupt = ader(b, **a)
        alle.append(haupt)
        LINIEN.append(haupt[0])
        for f, du, t1, w in aeste:
            i = int(f * (len(haupt[0]) - 1))
            t = a['t0'] + (a['t1'] - a['t0']) * i / (len(haupt[0]) - 1)
            x, y = haupt[0][i]
            l, r = b.p(-1, t)[0], b.p(1, t)[0]
            alle.append(ader(b, (x - l) / (r - l) * 2 - 1, t, t1, w, du=du, welle=0.02, astende=True))
            LINIEN.append(alle[-1][0])
    formen = [strom(*x) for x in alle]
    o = ''.join(pfad(d, 'none', 1.5) for d in formen) + ''.join(rege('glimmen', pfad(d, LAVA, 0), i * 0.7, d=6, name='adern') for i, d in enumerate(formen))
    glut = ''
    for pts, ws in alle:
        i = 0
        while i < len(pts) - 3:
            m = min(len(pts) - 1, i + b.z.randint(3, 6))
            if max(ws[i:m]) > 4:
                glut += pfad(strom([(x - w * 0.1, y) for (x, y), w in zip(pts[i:m], ws[i:m])],
                                   [0.6] + [w * b.z.uniform(0.25, 0.45) for w in ws[i + 1:m - 1]] + [0.6]), GLUT, 0)
            i = m
    return o + glut


def markenvulkan(p, seed, h, breit, krater, strang, fein, haupt=None, offen=False):
    """Symmetrischer Kegel nach dem Vulkan der Marke (szenen/vulkan.svg): sanfte Flanken, verästelte Lavaadern."""
    ab = len(LINIEN)
    b = Berg(seed, h, (breit - krater) / 2, (breit - krater) / 2, krater, steil=0.42, rau=3 + h / 130, potenz=2.05)
    z = b.z
    m = 11
    r = rauschen(z, m, 5, krater * 0.03)
    rand = [b.li[0]] + [(b.p(-1 + 2 * i / (m - 1), 0)[0], -h + math.sin(math.pi * i / (m - 1)) * krater * 0.09 + r[i]) for i in range(1, m - 1)] + [b.re[0]]
    form = b.umriss(rand)
    hinten = [(b.li[0][0] + krater * i / 8, -h - math.sin(math.pi * i / 8) * krater * 0.11 - abs(r[i])) for i in range(9)]
    # offen: Der Ausbruch steht im Krater, dann ist auch der hintere Rand verdeckt
    o = pfad(rund(hinten) + rund(rand[::-1]).replace('M', 'L', 1) + 'Z', GOLD, 0) + (schultern(hinten) if offen else pfad(rund(hinten), 'none'))
    innen = ''
    # Farbflächen: unten wärmer, rechts und oben dunkler
    for _ in range(fein // 5):
        u = z.uniform(-0.9, 0.9)
        t = z.uniform(0.35, 0.75)
        innen += pinsel(b, u, t, t + z.uniform(0.2, 0.45), z.uniform(0.05, 0.13), p['fels4'] if t > 0.5 else p['fels3'], 3)
    for _ in range(fein // 6):
        u, t = z.uniform(-0.3, 0.95), z.uniform(0.02, 0.6)
        innen += pinsel(b, u, t, t + z.uniform(0.2, 0.42), z.uniform(0.04, 0.11), p['fels2'], 3)
    innen += pinsel(b, 0.86, 0.05, 1.05, 0.13, p['fels2'], 4)
    # Verkohlter Saum unter der Krone
    zahn, k = [], 22
    for i in range(k + 1):
        zahn.append(b.p(-1.02 + 2.04 * i / k, (z.uniform(0.2, 0.31) if i % 2 else z.uniform(0.07, 0.13))))
    innen += pfad('M' + pt((zahn[0][0] - 20, -h - 30)) + 'L' + 'L'.join(pt(q) for q in zahn) + 'L' + pt((zahn[-1][0] + 20, -h - 30)) + 'Z', p['kohle'], 0)
    innen += risse(b, fein, 0.75, lang=0.15) + risse(b, fein, 0.45, lang=0.09)
    plan = [dict(s) for s in strang]
    if haupt:
        pts, ws = ader(b, haupt['u'], 0, 1.04, haupt['w'], kopf=haupt['kopf'], du=haupt['du'], welle=0.05)
        ws = [max(w, haupt['w'] * (0.62 + 0.5 * i / len(ws))) for i, w in enumerate(ws)]
        innen += adern(b, plan)
        LINIEN.append(pts)
        HAUPTLAUF[:] = [pts, ws]
        d = strom(pts, ws)
        innen += pfad(d, LAVA, 0.8) + pfad(strom([(x - w * 0.08, y) for (x, y), w in zip(pts, ws)], [w * z.uniform(0.26, 0.44) for w in ws]), GLUT, 0)
        # Krone über dem Ansatz schließen
    else:
        innen += adern(b, plan)
    saum = [b.p(-1.04 + 2.08 * i / 16, (0.035 if i % 2 else 0.012) * 430 / h + z.uniform(0, 0.012)) for i in range(17)]
    innen += pfad('M' + pt((saum[0][0] - 9, -h - 30)) + rund(saum).replace('M', 'L', 1) + 'L' + pt((saum[-1][0] + 9, -h - 30)) + 'Z', LAVA, 0)
    innen += ueberlauf(b, rand, krater * 0.16) + nur_bewegt(glutfluss(LINIEN[ab:], 0.4 + h / 560))
    return o + pfad(form, p['fels'], 0) + maske(form, innen) + naht(rand) + pfad(b.flanken(), 'none', 1.15)


def _straenge(w, kopf, dicht=True):
    s = [
        dict(u=-0.86, t0=0, t1=0.5, w=w * 0.6, kopf=kopf, du=0.0), dict(u=0.86, t0=0, t1=0.62, w=w * 0.6, kopf=kopf, du=-0.02, aeste=((0.5, 0.1, 0.8, w * 0.4),)),
        dict(u=-0.56, t0=0, t1=0.86, w=w * 0.9, kopf=kopf, du=-0.03, aeste=((0.34, -0.13, 0.62, w * 0.55), (0.6, 0.12, 0.93, w * 0.5))),
        dict(u=0.56, t0=0, t1=0.92, w=w, kopf=kopf, du=0.04, aeste=((0.3, 0.13, 0.7, w * 0.6), (0.55, -0.11, 0.84, w * 0.5))),
        dict(u=0.02, t0=0, t1=0.42, w=w * 0.62, kopf=kopf, du=0.05, aeste=((0.5, -0.1, 0.5, w * 0.4),)),
    ]
    if dicht:
        s += [dict(u=-0.32, t0=0, t1=0.36, w=w * 0.5, kopf=kopf * 0.8), dict(u=0.3, t0=0, t1=0.98, w=w * 1.15, kopf=kopf, du=0.0, aeste=((0.42, -0.1, 0.7, w * 0.5), (0.62, 0.1, 1.0, w * 0.6))),
              dict(u=-0.8, t0=0.62, t1=0.95, w=w * 0.5), dict(u=0.1, t0=0.6, t1=0.93, w=w * 0.5, du=0.03), dict(u=0.78, t0=0.7, t1=0.97, w=w * 0.45)]
    return s


def vulkan(p, offen=False):
    """Großer Marken-Vulkan mit Strom bis zum Fuß. Etwa 900 breit, 420 hoch."""
    return markenvulkan(p, 17, 420, 900, 128, _straenge(17, 15), 90, dict(u=-0.2, w=30, kopf=14, du=-0.08), offen)


def vulkan_mittel(p):
    """Mittlerer Bruder. Etwa 560 breit, 260 hoch."""
    return markenvulkan(p, 29, 260, 560, 92, _straenge(12, 11), 48)


def vulkan_klein(p):
    """Kleiner Bruder für den Hintergrund. Etwa 330 breit, 150 hoch."""
    return markenvulkan(p, 34, 150, 330, 62, _straenge(8, 7, False), 22)


def schlackenkegel(p):
    """Junger Schlackenkegel mit aufgebrochenem Krater, aus der Bresche fließt Lava. Etwa 640 breit, 250 hoch."""
    q = dict(p, fels=p['schlacke'], fels2=p['schlacke2'], fels3=p['schlacke3'])
    b = Berg(8, 250, 220, 250, 170, neigung=14, steil=0.62, rau=6, potenz=2.2)
    return zeichne(b, q, [-0.8, -0.55, -0.3, 0.36, 0.6, 0.82], [
        dict(u0=0.06, u1=0.2, t0=0.12, t1=1.05, w0=62, w1=74, welle=0.07, zunge=False)], [(0.04, 0.42, 58)], gruen=0.62, steine=14)


def zwillingsvulkan(p):
    """Zwei verwachsene Kegel, der vordere noch tätig. Etwa 900 breit, 400 hoch."""
    a = Berg(23, 400, 300, 300, 100, neigung=3, steil=0.45, rau=6)
    b = Berg(31, 285, 220, 250, 104, neigung=-3, steil=0.5, rau=5)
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

def flamme(z, breit, hoch, faecher, zungen, tief=0.72):
    """Feuertrichter: unten schmal, nach oben aufgefächert, mit geschwungenen Flammenspitzen."""
    def ort(a, f):
        w = math.radians(a) * f ** 0.7
        return (breit * (a / faecher) * (1 - f) + math.sin(w) * hoch * f, 24 - f * hoch * (0.72 + 0.28 * math.cos(w)))
    d = 'M' + pt((-breit, 26)) + f'Q{pt(ort(-faecher * 0.55, 0.3))} {pt(ort(-faecher, tief * 0.8))}'
    for i in range(zungen):
        a0, a1 = (-faecher + 2 * faecher * (i + k) / zungen for k in (0, 1))
        mi = (a0 + a1) / 2
        spitze = ort(mi + z.uniform(-4, 4) + mi * 0.12, z.uniform(0.84, 1.12))
        tal = ort(a1 + z.uniform(-3, 3) * (i < zungen - 1), tief * (0.8 if i == zungen - 1 else z.uniform(0.86, 1.1)))
        d += f'Q{pt(ort(a0 - 2, tief * 1.22))} {pt(spitze)}Q{pt(ort(a1 - 1, tief * 1.2))} {pt(tal)}'
    d += f'Q{pt(ort(faecher * 0.55, 0.3))} {pt((breit, 26))}Z'
    linien = ''
    for i in range(zungen * 2 - 1):
        a = faecher * (-0.8 + 1.6 * (i + z.uniform(-0.25, 0.25)) / (zungen * 2 - 2))
        f0, f1 = z.uniform(0.12, 0.3), z.uniform(0.55, 0.85)
        linien += rund([ort(a, f0), ort(a * 1.03, (f0 + f1) / 2), ort(a * 0.97, f1)])
    return d, linien


def ausbruch(p):
    """Glühender Pilz über dem Krater, Feuertrichter und Lavabrocken. Nullpunkt = Krater."""
    z = wuerfel(14)

    def pilz(rx, ry, cy, m, r):
        """Ballen auf einem breiten Schirm, unten zum Stiel hin eingezogen."""
        out = [(0, cy + ry * 0.5, r * 1.1), (0, cy, r * 1.3)]
        for i in range(m):
            w = math.pi * 2 * i / m + z.uniform(-0.12, 0.12)
            x, y = math.cos(w) * rx, math.sin(w) * ry
            if y > 0:
                x *= 0.72
            out.append((x, cy + y, r * z.uniform(0.75, 1.15)))
            out.append((x * 0.55, cy + y * 0.5, r * 1.15))
        return out

    def wirbel(rx, ry, cy, m):
        """Geschwungene Tuschelinien im Rauch."""
        d = ''
        for _ in range(m):
            x, y, s = z.uniform(-rx, rx) * 0.8, cy + z.uniform(-ry, ry) * 0.75, z.uniform(16, 32)
            q = 1 if x > 0 else -1
            d += rund([(x, y + s), (x + q * s * 0.42, y + s * 0.3), (x + q * s * 0.2, y - s * 0.45), (x + q * s * 0.75, y - s * 0.9)])
        return pfad(d, 'none', 0.7)
    o = teil('rauch', ballung(pilz(236, 62, -196, 13, 46), p['rauch'], z, 1, None, 0.1, LAVA) + wirbel(236, 62, -196, 9))
    o += teil('rauch', ballung(pilz(166, 52, -164, 11, 40), p['rauch2'], z, 0.9, None, 0.1, GLUT) + wirbel(166, 52, -164, 7), 2)
    o += teil('rauch', ballung(pilz(104, 44, -128, 9, 34), LAVA, z, 0.9, None, 0.1, GOLD), 4)
    d, linien = flamme(z, 52, 172, 48, 7, 0.8)
    strahl = pfad(d, GOLD) + pfad(linien, 'none', 0.8, linie=LAVA)
    d, linien = flamme(z, 34, 104, 34, 4)
    strahl += pfad(d, '#FFD774', 0)
    o += teil('fontaene', strahl)
    for i, (x, y, g) in enumerate(((-104, -52, 9), (-134, -86, 7), (-88, -20, 6), (108, -46, 9), (138, -80, 7), (92, -12, 6), (-150, -40, 5), (152, -34, 6))):
        stein = pfad(klecks(x, y, g, z, 6, 0.28), LAVA, 0.7)
        o += teil('funke', stein, i * 0.37, x=-x * 0.8, w=x * 0.5)
    return o


def vulkan_ausbruch(p):
    """Großer Vulkan mitten im Ausbruch: Feuer und Lava gehen am Krater ohne Kante ineinander über."""
    return setze(ausbruch, 0, -420, 0.95, p=p) + vulkan(p, offen=True)


HERZEN = [(-196, -70, 56, -18, ROT), (-262, -160, 36, 14, GLUT), (-136, -10, 30, 12, ROSA), (-360, -100, 46, -24, ROSA),
          (-300, -10, 24, 10, ROT), (170, -60, 50, 16, GLUT), (270, -96, 34, -12, ROT), (130, 8, 26, -14, GOLD),
          (390, -130, 46, 22, ROT), (330, -20, 24, -8, ROSA), (-450, -190, 28, 10, GLUT), (480, -200, 32, 18, ROSA), (56, -214, 66, 6, GOLD),
          (-60, -226, 36, -14, ROSA), (470, -60, 22, -12, GLUT)]


def herzen(p=None, auswahl=HERZEN):
    return ''.join(teil('herz', pfad(herz_d(x, y, g, w), f), (i * 7 % 15) * 0.4, x=-x, y=-y - 10, w=x * 0.12) for i, (x, y, g, w, f) in enumerate(auswahl))
