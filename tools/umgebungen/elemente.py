"""Bewegliche Elemente der Landschaften: Tiere, Pilze, Instrumente, Technik.

Jede Funktion zeichnet ein Element um seinen Nullpunkt, meist den Standpunkt. Bewegliche Teile stehen in `teil()` und tragen
einen Namen. Ohne das CSS aus bewegung.py bleibt das Bild ruhig stehen, deshalb nutzen Landschaften und Bibliothek dieselbe Zeichnung.
"""

import math

from bewegung import teil
from metal import K, L, P, U, bei, drehknopf, federn, form, gitarre_v, griffbrett, kante, keil, koerper, mechanik, monogramm, n, nieten, rau, rund, schein, strom, tonabnehmer, tusche, wuerfeln
from motive import REGENBOGEN
from zeichnen import herz_d, neue_id


def lid(d, farbe, v=0.0, linie=2.4):
    """Augenlid über einer Augenform `d`: unsichtbar, bis die Bewegung es kurz schließt."""
    return teil('lid', form(d, farbe, linie), v, name='lid', ruhe=' opacity="0"')


def tuch(b, h, hub=5.0, bahnen=12, wellen=1.15):
    """Wehende Regenbogenflagge aus senkrechten Bahnen; Nullpunkt = obere Ecke am Mast, sie weht nach rechts."""
    o, w = '', b / bahnen
    for i in range(bahnen):
        t = (i + 0.5) / bahnen
        a, ph = hub * min(1, 0.25 + t * 1.1), i / bahnen * wellen  # am Mast ruhiger als am freien Ende
        grad = math.degrees(math.atan(a * math.tau * wellen / b))
        rand = w * 0.75 if i == bahnen - 1 else w + 0.7
        q = [(rand - (k % 2) * w * 0.35, h * k / 12) for k in range(13)] if i == bahnen - 1 else [(rand, 0), (rand, h)]
        i_ = neue_id('clip')
        streifen = ''.join(P(L([(0, h * k / 6), (w + 1, h * k / 6), (w + 1, h * (k + 1) / 6 + (0.6 if k < 5 else 0)), (0, h * (k + 1) / 6 + (0.6 if k < 5 else 0))]), c) for k, c in enumerate(REGENBOGEN))
        if i == bahnen - 1:
            umriss = L([(0, 0)] + q + [(0, h)])
            streifen = f'<clipPath id="{i_}"><path d="{umriss}"/></clipPath><g clip-path="url(#{i_})">{streifen}</g><path d="{L(q, False)}" fill="none" stroke="{K}" stroke-width="3"/>'
        streifen += teil('falte', P(L([(0, 0), (rand, 0), (rand, h), (0, h)]), K), 2 - ph % 1 * 2, ruhe=f' opacity="{0.175 - 0.125 * math.cos(math.tau * ph):.2f}"')
        streifen += f'<path d="M0 0H{n(rand)}M0 {n(h)}H{n(rand)}" fill="none" stroke="{K}" stroke-width="3" stroke-linecap="butt"/>'
        ruhe = f' transform="translate(0 {n(-a * math.sin(math.tau * ph))}) skewY({-grad * math.cos(math.tau * ph):.1f})"'
        o += f'<g transform="translate({n(i * w)} 0)">' + teil('welle', streifen, 2 - ph % 1 * 2, h=a, grad=-round(grad, 1), ruhe=ruhe) + '</g>'
    return o


def fahne(p, x, y, h, b=110, links=False):
    """Regenbogenflagge am Holzmast; (x, y) = Fuß, h = Masthöhe."""
    o = form(L(kante([(-4, 2), (4, 2), (3, -h), (-3, -h), (-4, 2)], 0.8, 30)), p['holz'], 3) + P(''.join(keil((1, -t), (1, -t - 22), 1.3) for t in range(8, int(h) - 24, 30)), p['holzl'])
    t = f'<g transform="translate({-3 if links else 3} {n(-h + 6)})' + (' scale(-1 1)' if links else '') + f'" opacity="{0.94 if p["zeit"] == "tag" else 0.84}" data-teil="tuch">{tuch(b, b * 0.6, b * 0.045)}</g>'
    return bei(x, y, t + o + f'<circle cx="0" cy="{-h - 4}" r="5" fill="{p["messing"]}" stroke="{K}" stroke-width="2.4"/>', klasse='fahne')


def ungeheuer(p):
    """Bewohner des Maars mit Nietenhalsband; Nullpunkt = Wasserlinie unter dem Hals.

    Hals mit Kopf, zwei Buckel und Schwanz heben und senken sich nacheinander, unterhalb der Wasserlinie ist alles abgeschnitten.
    """
    hals = strom([(-10, 60), (-26, -30), (-58, -110), (-52, -196), (-2, -262), (30, -286)], [158, 128, 92, 76, 78, 70])
    kopf = 'M-22 -300Q-6 -346 48 -350L84 -338Q104 -322 128 -322Q168 -330 192 -306Q204 -290 196 -272L92 -256L150 -238Q176 -232 178 -214Q160 -196 116 -200Q70 -202 40 -216Q-2 -230 -22 -262Z'
    r1, r2 = 'M120 60Q136 -44 214 -76Q290 -92 336 -20Q352 14 356 60Z', 'M392 60Q400 0 440 -18Q486 -22 506 60Z'
    schw = strom([(548, 60), (566, -10), (602, -62), (590, -118), (560, -140)], [44, 34, 26, 16, 3]) + L([(566, -128), (530, -176), (566, -158), (580, -190), (592, -150), (626, -160), (598, -120)])
    st, st1, st2 = '', '', ''
    for x, y, w, l in ((-112, -44, -76, 44), (-110, -92, -72, 54), (-104, -140, -84, 60), (-94, -188, -78, 62), (-74, -234, -60, 66), (-48, -274, -48, 74), (-22, -306, -36, 86), (8, -330, -22, 84), (36, -342, -8, 64)):
        a = math.radians(w)
        c, s = math.cos(a), math.sin(a)
        st += f'M{n(x - c * 17)} {n(y - s * 17)}Q{n(x + s * l * 0.5 - 6)} {n(y - c * l * 0.55)} {n(x + s * l)} {n(y - c * l)}Q{n(x + s * l * 0.3 + 12)} {n(y - c * l * 0.35)} {n(x + c * 19)} {n(y + s * 19)}Z'
    for x, y, l in ((158, -50, 44), (196, -72, 58), (238, -84, 64), (280, -74, 54), (316, -44, 40), (424, -12, 34), (456, -20, 40), (486, -2, 26)):
        z = f'M{x - 18} {y + 16}Q{x - 16} {y - l * 0.5} {x - 24} {y - l}Q{x + 8} {y - l * 0.4} {x + 20} {y + 18}Z'
        st1, st2 = (st1 + z, st2) if x < 400 else (st1, st2 + z)
    f, h = p['tier'], p['tierl']

    def koerperteil(d, zacken, dunkel, licht):
        return (form(zacken, p['glut'], 5) + P(federn(zacken, 2, 0.8, 1.2, (1, -0.2)), K) if zacken else '') + form(d, f, 7) + P(dunkel, K) + P(licht, h)
    z = ''
    for i, x in enumerate(range(74, 192, 15)):
        yo = -270 - (x - 74) * 0.055
        z += L([(x, yo), (x + 14, yo - 1), (x + 6 + U(-2, 2), yo + (24 if i in (1, 6) else 15))])
        if 82 < x < 172:
            yu = -226 + (x - 80) * 0.03
            z += L([(x - 4, yu), (x + 9, yu + 1), (x + 3, yu - (20 if i == 4 else 12))])
    sh = strom([(-66, 60), (-82, -30), (-98, -110), (-84, -190), (-40, -252)], [60, 50, 34, 26, 4]) + 'M-18 -258Q20 -226 60 -214Q110 -200 160 -204Q120 -192 70 -198Q10 -206 -18 -230Z'
    for i in range(30):
        t = i / 30
        y, x = 50 - t * 290, -60 - 36 * math.sin(t * 2.6) + 96 * max(0, t - 0.62)
        sh += keil((x - 14, y), (x + U(18, 46) * (1 - t * 0.4), y - U(4, 14)), U(2.4, 4))
    li = ''
    for i in range(34):
        t = i / 33
        y, x = 48 - t * 300, 62 - 62 * math.sin(t * 2.3) - 8 * t + 150 * max(0, t - 0.72)
        li += keil((x - U(14, 40) * (1 - t * 0.35), y - 8), (x, y), U(2, 3.8), 0.08)
    li1 = ''
    for i in range(20):
        t = i / 19
        x, y = 216 + t * 122, -68 + t ** 2 * 74
        li1 += keil((x, y), (x - U(4, 18), y + U(24, 58)), U(2, 3.6), 0.06)
    li2 = ''.join(keil((452 + i * 6, -8 + i * i * 0.9), (448 + i * 6, 20 + i * 5), 2.4) for i in range(8))
    li += ''.join(keil((100 + i * 7.6, -316 + abs(i - 7) * 0.6), (94 + i * 7.6, -300 + U(-2, 8)), 2) for i in range(13))
    li += ''.join(keil((6 + i * 7, -334 - i * 1.4), (i * 7, -308 + U(-4, 8)), 2) for i in range(9)) + ''.join(keil((94 + i * 9, -226 + i), (90 + i * 9, -212 + i * 0.6), 1.7) for i in range(9))
    o = form(st, p['glut'], 5) + P(federn(st, 2, 0.8, 1.2, (1, -0.2)), K) + form(hals, f, 7) + form(kopf, f, 7) + P(hals, f) + P(sh, K) + P(li, h)
    o += form('M46 -308Q66 -300 98 -304Q92 -282 70 -282Q52 -286 46 -308Z', p['auge'], 4) + P('M74 -302L82 -302L79 -284L73 -285Z', K) + lid('M44 -310Q66 -304 100 -307Q94 -279 70 -279Q50 -284 44 -310Z', f, 1.5) + P('M30 -322L62 -318L108 -304L104 -314L70 -332L40 -334ZM176 -300q8 -6 12 2q-6 4 -12 -2Z', K)
    # Das offene Maul ist ausgespart: zwischen den Zähnen sieht man die Landschaft
    i = neue_id('clip')
    o = f'<mask id="{i}" maskUnits="userSpaceOnUse" x="-300" y="-500" width="1100" height="700"><path fill="#FFF" d="M-300 -500H800V200H-300Z"/><path fill="#000" d="M56 -262Q120 -276 214 -275L214 -227L178 -226Q110 -214 62 -236Z"/></mask><g mask="url(#{i})">{o}</g>'
    o += P(tusche('M196 -275Q120 -276 56 -262L62 -236Q110 -214 178 -226', 5, 1), K) + form(z, p['horn'], 2)
    o += ''.join(f'<path d="M182 -286a11 11 0 1 0 13 -2" fill="none" stroke="{f_}" stroke-width="{b}"/>' for f_, b in ((K, 9), (p['horn'], 4.5)))
    o += P('M-102 -150Q-58 -126 -10 -146L-10 -118Q-58 -98 -104 -122Z', K) + nieten(p, [(-92 + i * 15.6, -132 + math.sin(i / 5 * 3.14) * 9) for i in range(6)])
    b1 = koerperteil(r1, st1, 'M128 60Q144 -30 200 -56Q176 0 190 60Z', li1)
    b2 = koerperteil(r2, st2, 'M396 60Q404 14 430 -4Q420 24 428 60Z', li2)
    bild = teil('tauchen', teil('schwanz', form(schw, f, 7), um=(556, 60), d=6), 1.5, h=12, name='schwanz') + teil('tauchen', b2, 1, h=14, name='buckel-hinten')
    bild += teil('tauchen', b1, 0.5, h=14, name='buckel-vorn') + teil('tauchen', teil('schaukeln', o, 1.5, um=(-10, 60), d=6, grad=1.4, name='kopf'), h=9, name='hals')
    i = neue_id('clip')
    return f'<clipPath id="{i}"><path d="M-300 -560H800V11H-300Z"/></clipPath><g clip-path="url(#{i})">{bild}</g>'


def wacholder(p, h):
    """Wacholder, wie er auf den Heiden der Eifel steht: schmale, zottige Säule."""
    d, l = strom([(0, 4), (-h * 0.03, -h * 0.4), (h * 0.02, -h)], [h * 0.36, h * 0.34, 2]), ''
    for _ in range(int(h * 1.1)):
        t = U(0, 0.94)
        x, y = U(-0.19, 0.19) * h * (1 - t * 0.8), -h * t
        q = keil((x, y), (x * 1.5 + U(-2, 2), y - h * U(0.08, 0.2)), h * 0.045)
        if x > 0 and U(0, 1) < 0.5:
            l += q
        else:
            d += q
    return teil('wiegen', P(d, K) + P(l, p['waldl']), h * 0.13 % 6, um=(0, 4), grad=1.5, name='zweige')


def spiegelkugel(p):
    """Discokugel an der Kette, dreht sich; Nullpunkt = Aufhängung."""
    o = ''
    for i in range(8):
        o += f'<ellipse cx="{(i % 2) * 1.6 - 0.8}" cy="{i * 9.6 + 4}" rx="{4.6 if i % 2 else 2.4}" ry="6.6" fill="none" stroke="{K}" stroke-width="5"/><ellipse cx="{(i % 2) * 1.6 - 0.8}" cy="{i * 9.6 + 4}" rx="{4.6 if i % 2 else 2.4}" ry="6.6" fill="none" stroke="{p["metall"]}" stroke-width="2"/>'
    r, cy = 50, 134
    o += form(L([(-9, 78), (9, 78), (12, 90), (-12, 90)]), p['metall'], 3) + f'<circle cx="0" cy="{cy}" r="{r + 3}" fill="{K}"/>'
    breiten = [math.radians(-90 + 20 * k) for k in range(10)]

    def platte(a0, a1, b0, b1):
        return L([(math.sin(b) * math.cos(a) * r, cy + math.sin(a) * r) for a, b in ((a0, b0), (a0, b1), (a1, b1), (a1, b0))])
    # Das Licht steht still (von links oben), darüber wandern Fugen und einzelne Spiegel
    f = {}
    for a0, a1 in zip(breiten, breiten[1:]):
        for j in range(10):
            b0, b1 = (math.radians(-90 + 18 * k) for k in (j, j + 1))
            am, bm = (a0 + a1) / 2, (b0 + b1) / 2
            h = -0.5 * math.sin(bm) * math.cos(am) - 0.65 * math.sin(am) + 0.57 * math.cos(am) * math.cos(bm) + U(-0.12, 0.12)
            farbe = p['horn'] if h > 0.92 else p['metall'] if h > 0.5 else p['steinl'] if h > 0.2 else p['stein']
            f[farbe] = f.get(farbe, '') + platte(a0, a1 + 0.01, b0, b1 + 0.01)
    o += ''.join(P(d, c) for c, d in f.items())
    kugel, dauer = '', 6
    for k in range(34):
        i, j = k % 7 + 1, (k * 7 + k // 7 * 3) % 20
        a0, a1 = breiten[i] + 0.03, breiten[i + 1] - 0.03
        farbe, deck = ((p['glut2'], 1), (p['horn'], 0.9), (p['stein'], 0.75), (p['metall'], 0.9), (K, 0.45))[k % 5]
        hb = math.radians(9) * r
        d = L([(-hb * math.cos(a0), cy + math.sin(a0) * r), (hb * math.cos(a0), cy + math.sin(a0) * r), (hb * math.cos(a1), cy + math.sin(a1) * r), (-hb * math.cos(a1), cy + math.sin(a1) * r)])
        w = math.radians(-90 + 9 * (j % 20) + 4.5)
        rr = r * math.cos((a0 + a1) / 2)
        kugel += teil('facette', P(d, farbe, deck), (j % 20 + 0.5) / 20 * dauer, r=rr, ruhe=f' transform="translate({n(rr * math.sin(w))} 0) scale({math.cos(w):.3f} 1)"')
    for j in range(10):
        w = math.radians(-90 + 18 * j + 9)
        kugel += f'<g transform="translate(0 {cy})">' + teil('meridian', f'<path d="M0 {-r}A{r} {r} 0 0 1 0 {r}" fill="none" stroke="{K}" stroke-width="1.8" vector-effect="non-scaling-stroke"/>', (j + 0.5) / 10 * dauer, ruhe=f' transform="scale({math.sin(w):.3f} 1)"') + '</g>'
    kugel += '<path d="' + ''.join(f'M{n(-r * math.cos(a))} {n(cy + r * math.sin(a))}H{n(r * math.cos(a))}' for a in breiten[1:-1]) + f'" stroke="{K}" stroke-width="1.8"/>'
    i = neue_id('clip')
    o += f'<clipPath id="{i}"><circle cx="0" cy="{cy}" r="{r + 0.5}"/></clipPath><g clip-path="url(#{i})" data-teil="kugel">{kugel}</g>'
    for k, (x, y, l) in enumerate(((-20, 110, 17), (24, 142, 10), (6, 98, 8), (-28, 150, 9))):
        o += teil('funkeln', P(keil((x - l, y), (x + l, y), 3.4) + keil((x, y - l), (x, y + l), 3.4), p['horn']), 0.6 + k * 0.8, name='glanz', ruhe='' if k < 2 else ' opacity="0"')
    return o


def grubenkran(p):
    """Alter Grubenkran, wie er in den Mayener und Mendiger Lavabrüchen stand."""
    hz, hl = p['holz'], p['holzl']

    def balken(a, b, w):
        dx, dy = b[0] - a[0], b[1] - a[1]
        l = math.hypot(dx, dy)
        nx, ny = -dy / l * w / 2, dx / l * w / 2
        d = L(kante([(a[0] + nx, a[1] + ny), (b[0] + nx, b[1] + ny), (b[0] - nx, b[1] - ny), (a[0] - nx, a[1] - ny), (a[0] + nx, a[1] + ny)], 1.5, 30))
        s = ''.join(keil((a[0] + dx * t - nx * q, a[1] + dy * t - ny * q), (a[0] + dx * min(1, t + 0.13) - nx * q, a[1] + dy * min(1, t + 0.13) - ny * q), 1.5) for t, q in [(U(0, 0.88), U(-0.1, 0.8)) for _ in range(int(l / 13))])
        return form(d, hz, 4.4) + P(s, hl)
    o = balken((42, 0), (-4, -262), 20) + balken((-46, 0), (6, -262), 22)
    for y, a in ((-60, 44), (-125, 32), (-190, 20)):
        o += balken((-a - 6, y + 3), (a + 8, y - 3), 13) + ''.join(f'<circle cx="{x}" cy="{y}" r="3" fill="{hl}"/>' for x in (-a + 4, a - 4))
    o += balken((4, -240), (8, -304), 15) + balken((-108, -202), (272, -324), 17)
    o += f'<path d="M9 -300L262 -326M9 -300L-96 -208" fill="none" stroke="{K}" stroke-width="4"/><path d="M9 -300L262 -326M9 -300L-96 -208" fill="none" stroke="{p["metall"]}" stroke-width="1.4"/>'
    o += koerper(L(kante([(-134, -214), (-92, -222), (-80, -172), (-122, -160), (-134, -214)], 2, 18)), p['stein'], p['steinl'], 4)
    return o + teil('pendeln', bei(260, -318, spiegelkugel(p), 0.86), um=(260, -318), d=6, grad=1.6, name='spiegelkugel') + ''.join(form(f'M{x - 9} {y}a9 9 0 1 0 18 0a9 9 0 1 0 -18 0Z', p['metall'], 3) for x, y in ((9, -300), (260, -322)))


def uhu(p):
    """Uhu mit Federohren und schlechter Laune; brütet in Eifeler Steinbrüchen. 110 hoch."""
    f, h = p['holz'], p['holzl']
    o = ''.join(teil('ohr', form(f'M{s * 24} -70Q{s * 40} -92 {s * 46} -118Q{s * 18} -100 {s * 6} -80Z', f, 4), 1 + s, um=(s * 16, -76), name='federohr') for s in (-1, 1))
    o += koerper(rund([(-28, 0), (-40, -34), (-34, -74), (0, -88), (34, -74), (40, -34), (28, 0), (0, 8)], True), f, h, 4.5, (0.6, -0.8), 8, dicht=1.5)
    o += P(''.join(keil((x, y), (x + U(-3, 3), y + 12), 2) for x, y in [(-14 + (i % 5) * 7 + U(-1, 1), -42 + (i // 5) * 11) for i in range(18)]), h)
    for s in (-1, 1):
        o += form(f'M{s * 4} -60Q{s * 12} -70 {s * 28} -72Q{s * 28} -52 {s * 14} -50Q{s * 5} -52 {s * 4} -60Z', p['auge'], 3.6) + f'<circle cx="{s * 15}" cy="-61" r="4.6" fill="{K}"/>' + lid(f'M{s * 4} -61Q{s * 12} -71 {s * 28} -73Q{s * 28} -51 {s * 14} -49Q{s * 5} -51 {s * 4} -61Z', h) + P(f'M{s * 2} -60L{s * 34} -80L{s * 30} -70L{s * 4} -54Z', K)
        o += P(''.join(f'M{s * (8 + i * 6)} 2l-3 13l6 0Z' for i in range(3)), p['horn'])
    return teil('atmen', o + form('M-6 -56L6 -56L1 -38Z', p['horn'], 3), um=(0, 8), name='koerper')


def fackel(p, x, y, h=74):
    o = P(L(kante([(x - 3, y), (x - 4, y - h), (x + 4, y - h), (x + 4, y)], 1, 20)), K) + P(keil((x + 1, y - 4), (x + 1, y - h + 4), 1), p['holzl'])
    v = (x * 7 + y) % 30 / 10
    o += teil('glimmen', schein(x, y - h - 18, 74, p['fenster'], 0.1), v, name='schein') + form(L([(x - 9, y - h - 4), (x + 9, y - h - 4), (x + 6, y - h + 14), (x - 6, y - h + 14)]), p['metall'], 2.6)
    b = y - h - 4
    return o + teil('flackern', f'{P(f"M{x - 10} {b}Q{x - 15} {b - 18} {x - 4} {b - 30}Q{x - 3} {b - 20} {x + 2} {b - 23}Q{x} {b - 38} {x + 8} {b - 48}Q{x + 7} {b - 30} {x + 13} {b - 22}Q{x + 15} {b - 8} {x + 9} {b}Z", p["glut"]) + P(f"M{x - 5} {b}Q{x - 8} {b - 12} {x} {b - 18}Q{x + 4} {b - 14} {x + 6} {b - 22}Q{x + 10} {b - 8} {x + 5} {b}Z", p["auge"])}', v, um=(x, b), name='flamme')


def riss(x, y, a, l, b):
    """Riss im Stein: unregelmäßiger Verlauf mit Seitenästen, läuft spitz aus. Bewusst kein Zickzack wie bei einem Blitz."""
    li, re, o, k, q = [], [], '', max(4, int(l / 13)), 0
    for i in range(k + 1):
        t = i / k
        q, w = 0 if i == 0 else q + U(-5, 5) - q * 0.15, b * (1 - t) ** 0.8 / 2 * U(0.75, 1.2)
        cx, cy = x + math.cos(a) * l * t - math.sin(a) * q, y + math.sin(a) * l * t * 0.86 + math.cos(a) * q
        li.append((cx - math.sin(a) * w, cy + math.cos(a) * w))
        re.append((cx + math.sin(a) * w, cy - math.cos(a) * w))
        if 1 < i < k and U(0, 1) < 0.42:
            v = a + (1 if U(0, 1) < 0.5 else -1) * U(0.4, 0.9)
            o += keil((cx, cy), (cx + math.cos(v) * l * 0.24, cy + math.sin(v) * l * 0.24), w * 1.3)
    return L(li + re[::-1]) + o


def glutherz(p):
    """Riss im Basalt, dahinter Glut; die Herzform ergibt sich aus dem Bruch. Nullpunkt = Mitte."""
    hx, hy = 0, 0
    ri = ''
    for w, l in ((-168, 120), (-139, 74), (-112, 46), (-66, 58), (-34, 96), (-6, 150), (24, 70), (52, 112), (88, 150), (124, 84), (158, 60)):
        ri += riss(hx + math.cos(math.radians(w)) * 44, hy + math.sin(math.radians(w)) * 40, math.radians(w), l + 30, 15)
    herz = rau(herz_d(hx, hy, 160, -4), 5, 13)
    kern = rau(herz_d(hx + 3, hy + 2, 116, 2), 5, 13)
    o = teil('glimmen', schein(hx, hy, 210, p['glut'], 0.09), d=2, name='schein') + P(tusche(ri, 4, 1), K) + teil('glimmen', P(ri, p['glut']), 1, d=4, name='risse')
    return o + form(herz, p['glut'], 8) + teil('herzschlag', P(kern, p['glut2']) + P(federn(kern, 3, 1, 1.4, (0.3, -0.9)), K), s=1.09, name='kern')


def stiel(p, l=84):
    """Seil zum Ast, l = Länge über dem Instrument."""
    return P(strom([(0, 6), (-3, -l * 0.4), (2, -l)], [9, 9, 8]), K) + P(strom([(0, 4), (-3, -l * 0.4), (2, 3 - l)], [3.4, 3.4, 3]), p['holzl'])


def bass(p):
    """Bass mit Sternkorpus, hängt am Kopf; 250 hoch."""
    o = koerper('M-10 116L-6 110L6 110L10 116L22 146L62 134L38 178L58 232L6 208L-44 244L-32 186L-62 150L-22 148Z', p['petrol'], None, 4.6, (0.6, -0.8), 7, 1, 1.2, 1.3)
    o += f'<path d="M-9 122L-17 154L-48 155L-25 184L-34 230L6 200L46 219L30 176L49 145L18 153L9 122" fill="none" stroke="{p["horn"]}" stroke-width="1.5" stroke-linejoin="round"/>'
    o += P(''.join(keil((44 - i * 3, 150 + i * 6), (32 - i * 2, 155 + i * 6), 1.5) for i in range(5)) + ''.join(keil((38 + i * 3, 198 + i * 5), (26 + i * 3, 198 + i * 5), 1.5) for i in range(4)), p['seel'])
    for x, y, s in ((-9, 9, -1), (-9, 22, -1), (10, 6, 1), (10, 19, 1)):
        o += mechanik(p, x, y, s)
    o += form('M-7 36L-12 28L-14 2Q-4 6 2 -4Q10 -2 17 0L12 28L7 36Z', '#15181A', 3.4) + f'<path d="M-9 27L-10 7Q-2 8 3 1L12 4L9 27" fill="none" stroke="{p["horn"]}" stroke-width="1.1"/>'
    brett, saiten = griffbrett(p, 36, 146, 5, 7, 20, 4, 196)
    o += brett + tonabnehmer(p, 158, 10, 9, 4) + tonabnehmer(p, 177, 10, 9, 4) + form(L([(-12, 191), (12, 191), (12, 199), (-12, 199)]), p['metall'], 1.8) + teil('zittern', saiten, name='saiten')
    st = ((-7, 22), (-8, 9), (8, 19), (9, 6))
    o += '<path d="' + ''.join(f'M{x0} 36L{x} {y}' for x0, (x, y) in zip((-3.6, -1.2, 3.6, 1.2), st)) + f'" fill="none" stroke="{p["horn"]}" stroke-width=".8"/>'
    o += ''.join(f'<circle cx="{x}" cy="{y}" r="2.2" fill="{p["metall"]}"/><circle cx="{x}" cy="{y}" r=".9" fill="{K}"/>' for x, y in st)
    return o + drehknopf(p, 24, 188) + drehknopf(p, 32, 201)


def v_haengend(p, farbe=None):
    return f'<g transform="translate(0 238)">{gitarre_v(p, farbe)}</g>'


def trommel(p):
    """Trommel mit dem Jeff-Dich-Monogramm auf dem Kessel."""
    d = 'M-50 34L-46 100Q0 122 46 100L50 34Z'
    o = f'<path d="M-46 30Q-30 -2 0 0Q30 -2 46 30" fill="none" stroke="{K}" stroke-width="4"/>' + koerper(d, p['lack'], None, 5) + form('M-52 34Q0 56 52 34Q50 14 0 14Q-50 14 -52 34Z', p['horn'], 4)
    o += P(''.join(keil((-30 + i * 9, 26 + U(-3, 3)), (-16 + i * 9, 32 + U(-3, 3)), 1.3) for i in range(6)), K)
    o += monogramm(p['horn'], 1, 76, 58)
    return o + P(''.join(L([(x, 36), (x + 4, 36), (x + 3, 104), (x, 104)]) for x in (-40, 34)), p['metall'])


def trompete(p):
    o = form(strom([(0, 2), (0, 40), (0, 104), (0, 128)], [9, 9, 11, 24]), p['messing'], 4) + koerper('M-9 122Q-12 146 -42 168Q0 180 42 168Q12 146 9 122Z', p['messing'], p['horn'], 4.4, schatten=8)
    o += ''.join(f'<path d="M4 44C48 36 48 110 4 102" fill="none" stroke="{f}" stroke-width="{b}"/>' for f, b in ((K, 13), (p['messing'], 6.5)))
    return o + ''.join(form(f'M10 {y}L36 {y - 2}L36 {y + 8}L10 {y + 9}Z', p['messing'], 3) for y in (56, 71, 86))


def mikro(p):
    o = form('M-6 0L6 0L13 84L-13 84Z', '#1A1E20', 4) + P(keil((4, 8), (8, 78), 2), p['metall']) + form('M-17 82H17V92H-17Z', p['messing'], 3)
    return o + koerper(rund([(-17, 92), (-27, 108), (-23, 130), (0, 142), (23, 130), (27, 108), (17, 92)], True), p['metall'], p['horn'], 4.4, schatten=9) + P(''.join(keil((x, 96), (x * 0.9 + 7, 136), 1) for x in range(-20, 22, 7)) + ''.join(keil((-24, y), (24, y - 5), 1) for y in range(102, 136, 8)), K)


def becken(p):
    d = 'M-66 30Q-20 12 0 8Q20 12 66 40Q10 48 -66 30Z'
    return koerper(d, p['messing'], p['horn'], 4, schatten=6) + P(''.join(keil((-52 + i * 12, 30 + i * 0.8), (-24 + i * 8, 22 + i * 1.2), 1) for i in range(8)), K) + form('M-9 12Q0 -4 10 14Z', p['messing'], 3)


def steinkauz(p):
    """Steinkauz, Charaktervogel der Streuobstwiesen; schaut aus der Höhle. Nullpunkt = Unterkante."""
    o = koerper('M-19 0Q-24 -22 -17 -34Q0 -46 17 -34Q24 -22 19 0Z', p['holzl'], p['horn'], 3, (0.5, -0.8), 4)
    o += P(''.join(keil((x, y), (x, y + 6), 2.4) for x, y in ((-10, -10), (-3, -12), (5, -10), (12, -12), (-6, -5), (8, -5))), p['horn'])
    for t in (-1, 1):
        o += f'<circle cx="{t * 8}" cy="-24" r="7.4" fill="{p["horn"]}"/><circle cx="{t * 8}" cy="-23.5" r="5" fill="{p["auge"]}"/><circle cx="{t * 8 + 1}" cy="-23" r="2.6" fill="{K}"/>' + teil('lid', f'<circle cx="{t * 8}" cy="-24" r="7.6" fill="{p["holzl"]}"/><path d="M{t * 8 - 6} -20q6 4 12 0" fill="none" stroke="{K}" stroke-width="1.6"/>', 2, name='lid', ruhe=' opacity="0"') + P(f'M{t * 1} -27L{t * 17} -34L{t * 16} -29L{t * 3} -24Z', K)
    return teil('knicksen', o + form('M-2.6 -21L2.6 -21L0 -14Z', p['horn'], 1.2), um=(0, 0), h=6, name='koerper')


def bock(p, seed):
    """Zottiger Eifelbock mit gedrehten Hörnern und Irokesen. Etwa 190 breit, Blick nach rechts."""
    wuerfeln(seed)
    o = form(''.join(L([(x, -46), (x + 14, -46), (x + 11, 0), (x + 2, 0)]) for x in (-54, -34, 18, 38)), K, 2)
    zott = []
    for i in range(34):
        a = i * math.tau / 34
        q = 1 + (0.16 if i % 2 else -0.05) + U(-0.04, 0.05)
        zott.append((math.cos(a) * 78 * q - 4, -72 + math.sin(a) * 42 * q + (10 if i % 2 and math.sin(a) > 0 else 0)))
    o += koerper(L(zott), p['kopf'], None, 5, (0.4, -0.9), 14)
    li = ''
    for _ in range(80):
        a, q = U(0, 6.28), U(0.1, 0.9)
        x, y = math.cos(a) * 72 * q, -76 + math.sin(a) * 36 * q
        li += keil((x, y), (x + U(-14, 4), y + U(12, 24)), U(1.2, 2.8), 0.16)
    o += P(li, p['nebel'], 0.75)
    rumpf, o = o, ''
    o += form('M56 -112L84 -128L104 -116L132 -76L128 -62L108 -58L86 -72L62 -70Z', '#15181A', 5) + P(''.join(keil((92 + i * 7, -112 + i * 9), (86 + i * 7, -96 + i * 8), 1.6) for i in range(5)), p['kopf'])
    for i, (w, l) in enumerate(((-46, 34), (-28, 46), (-10, 50), (8, 40))):
        o += bei(58 + i * 9, -114 - i * 3, form(f'M-7 6Q-5 {-l * 0.5} 4 {-l}Q8 {-l * 0.4} 8 6Z', p['glut'], 3), 1, w)
    horn = strom([(88, -118), (70, -146), (36, -142), (26, -112), (44, -94), (62, -104)], [22, 20, 17, 13, 9, 2])
    o += form(horn, p['horn'], 4.4) + P(''.join(keil((x - 4, y - 9), (x + 5, y + 8), 1.8) for x, y in ((80, -132), (68, -143), (54, -146), (40, -140), (29, -126), (28, -110), (38, -97))), K)
    o += form('M88 -102L108 -96L102 -84L90 -90Z', p['auge'], 3) + P('M97 -98L100 -97L98 -87L95 -88Z', K) + lid('M87 -103L109 -97L102 -83L89 -89Z', '#15181A', seed * 0.7) + P('M82 -110L114 -98L110 -92Z', K)
    o += teil('pendeln', ''.join(f'<path d="M124 -68a8 8 0 1 0 9 1" fill="none" stroke="{f}" stroke-width="{b}"/>' for f, b in ((K, 6.5), (p['horn'], 3))), um=(127, -68), d=1, grad=7, name='ring')
    return teil('atmen', rumpf, seed * 0.4, um=(0, 0), name='fell') + teil('kopf', o, seed * 0.06, um=(58, -88), name='kopf')


def bienenkasten(p):
    """Verstärker als Bienenkasten: Waben statt Lautsprecher."""
    o = P('M-60 0L-56 -20L-44 -20L-46 0ZM60 0L56 -20L44 -20L46 0Z', K) + form(L(kante([(-66, -16), (66, -18), (64, -152), (-65, -150), (-66, -16)], 1, 36)), '#15181A', 5)
    w = ''
    for i in range(5):
        spalte = ''
        for j in range(4):
            x, y = -44 + i * 21 + (j % 2) * 10, -38 - j * 18
            spalte += form(L([(x + math.cos(math.radians(30 + 60 * k)) * 11, y + math.sin(math.radians(30 + 60 * k)) * 11) for k in range(6)]), p['messing'] if (i * 3 + j) % 4 else K, 2.4, p['holzl'] if not (i * 3 + j) % 4 else K)
        w += teil('glimmen', spalte, i * 0.8, d=1.5, name='waben')
    o += w + form(L([(-54, -122), (54, -123), (54, -142), (-54, -141)]), p['messing'], 2.6) + ''.join(f'<circle cx="{x}" cy="-132" r="5" fill="{K}"/>' for x in (-42, -26, -10, 6)) + teil('glimmen', f'<circle cx="40" cy="-132" r="5.5" fill="{p["glut2"]}"/>', d=1, name='lampe')
    return o + form('M-76 -146L-60 -166L62 -168L76 -148Z', p['dach'], 4) + P(''.join(keil((-52 + i * 13, -163), (-58 + i * 14, -150), 1.3) for i in range(9)), p['steinl'])


def biene(p, x, y, g=1.0):
    o = teil('flattern', P('M-2 -5Q-16 -26 -6 -30Q6 -24 2 -5ZM4 -5Q10 -28 20 -22Q20 -10 6 -4Z', p['nebel'], 0.55), um=(2, -5), name='fluegel') + form('M-20 1L-10 -9L8 -9L17 0L8 9L-10 9Z', p['messing'], 2.6) + P('M-9 -8H-4V8H-9ZM1 -9H6V9H1ZM-20 1L-29 3L-18 5Z', K)
    return bei(x, y, teil('schwirren', o, (x + y) % 60 / 10, name='biene'), g)


def leiter(p, h=300):
    o = ''
    for i in range(8):
        y = -22 - i * 35
        o += form(L([(-26 + i, y + U(-4, 4)), (26 - i, y + U(-4, 4)), (26 - i, y + 8), (-26 + i, y + 8)]), p['holz'], 3) + P(keil((-18, y + 3), (18, y + 2), 1.4), p['holzl'])
    return o + ''.join(form(L(kante([(s * 30 - 5, 2), (s * 30 + 5, 2), (s * 19 + 4, -h), (s * 19 - 4, -h), (s * 30 - 5, 2)], 1, 34)), p['holz'], 4) + P(''.join(keil((s * 29, -y), (s * 27, -y - 30), 1.4) for y in range(6, h - 40, 26)), p['holzl']) for s in (-1, 1))


def kiste(p):
    """Erntekiste mit gepflückten Instrumenten."""
    o = bei(-40, -62, gitarre_v(p, p['petrol']), 0.72, -14) + bei(48, -200, trompete(p), 0.9, 18) + bei(8, -34, mikro(p), 0.82, 176) + bei(-8, -36, mikro(p), 0.72, 158)
    for y in (-74, -48, -22):
        o += form(L(kante([(-84, y), (84, y - 2), (82, y + 21), (-82, y + 23), (-84, y)], 1, 40)), p['holz'], 4) + P(''.join(keil((x, y + U(4, 18)), (x + U(24, 56), y + U(4, 18)), 1.4) for x in range(-78, 40, 17)), p['holzl'])
    return o + ''.join(form(L([(x, -78), (x + 13, -78), (x + 13, 4), (x, 4)]), p['holz'], 4) + ''.join(f'<circle cx="{x + 6.5}" cy="{y}" r="2.2" fill="{p["metall"]}"/>' for y in (-62, -36, -10)) for x in (-84, 71))


def leuchtpilz(p, farbe, hell, seed, h=150):
    """Leuchtpilz, leicht von unten gesehen: ruhige Kuppel, glimmende Lamellen; größere haben ein müdes Gesicht."""
    wuerfeln(seed)
    b, nei, e = h * U(0.4, 0.47), U(-0.1, 0.1) * h, max(0.4, h / 210)
    y, ry = -h * 0.66, b * 0.2

    def el(rx, r2, dy=0.0, k=16):
        return rund([(nei + math.cos(i * math.tau / k) * rx, y + dy + math.sin(i * math.tau / k) * r2) for i in range(k)], True)
    ho = b * U(0.92, 1.05)
    kuppe = [(nei - b, y), (nei - b * 0.97, y - ho * 0.34), (nei - b * 0.72, y - ho * 0.76), (nei - b * 0.3, y - ho * 0.98), (nei + b * 0.12, y - ho), (nei + b * 0.6, y - ho * 0.82), (nei + b * 0.93, y - ho * 0.42), (nei + b, y)]
    d = rund(kuppe) + f'Q{n(nei + b * 0.9)} {n(y + ry * 0.9)} {n(nei)} {n(y + ry)}Q{n(nei - b * 0.9)} {n(y + ry * 0.9)} {n(nei - b)} {n(y)}Z'
    o = koerper(d, farbe, hell, 4.6, (0.5, -0.85), 11, e, 1.1, 1.3)
    # Warzen: flache Tupfen, zum Rand hin schmaler
    wz = ''
    for w, t, g in ((-62, 0.5, 0.8), (-38, 0.8, 1), (-6, 0.9, 1.1), (30, 0.84, 0.9), (58, 0.55, 1), (-78, 0.24, 0.6), (76, 0.26, 0.7), (6, 0.66, 0.6)):
        if h >= 120 and abs(w) < 30 and t < 0.8:
            continue
        x, yy, q = nei + math.sin(math.radians(w)) * b * math.sqrt(1 - (t * 0.93) ** 2 * 0.9) * 1.02, y - ho * t, b * 0.085 * g
        wz += rund([(x + math.cos(i * 0.785) * q * (0.55 + 0.6 * math.cos(math.radians(w))) * U(0.92, 1.08), yy + math.sin(i * 0.785) * q * 0.72 * U(0.92, 1.08)) for i in range(8)], True)
    o += form(wz, p['horn'], 2.2, e=e)
    # Lamellen als Lichtquelle
    o += P(el(b * 0.97, ry * 0.9), K) + P(el(b * 0.9, ry * 0.74), farbe) + P(el(b * 0.9, ry * 0.74), K, 0.45)
    la = ''
    for i in range(40):
        w = i * math.tau / 40
        c, s = math.cos(w), math.sin(w)
        la += keil((nei + c * b * 0.88, y + s * ry * 0.72), (nei + c * b * 0.24, y + s * ry * 0.2), 1.5 * e)
    o += teil('glimmen', P(la, hell), seed * 0.7 % 3, name='lamellen')
    # Stiel mit Manschette und Knolle
    st = strom([(0, 4), (nei * 0.05, -h * 0.05), (nei * 0.35, -h * 0.26), (nei * 0.85, -h * 0.48), (nei, y + ry * 0.1)], [h * 0.17, h * 0.2, h * 0.105, h * 0.09, h * 0.11])
    o += koerper(st, p['nebel'], p['horn'], 4, (0.6, -0.4), 7, e, 0.8, 1)
    o += P(''.join(keil((nei * 0.4 + t * h * 0.03, -h * 0.3), (nei * 0.1 + t * h * 0.055, -h * 0.06), 1.1 * e) for t in (-0.4, 0.3, 1)), K, 0.55)
    mx, my = nei * 0.82, -h * 0.47
    o += form(rund([(mx - h * 0.05, my - h * 0.03), (mx + h * 0.05, my - h * 0.03), (mx + h * 0.1, my + h * 0.035), (mx + h * 0.05, my + h * 0.05), (mx, my + h * 0.038), (mx - h * 0.05, my + h * 0.052), (mx - h * 0.1, my + h * 0.032)], True), p['horn'], 2.8, e=e)
    if h < 100:
        return teil('schaukeln', o, seed * 0.9 % 4, um=(0, 0), grad=1.2, name='pilz')
    # Gesicht: schwere Lider, Blick zur Seite, schmales Lächeln
    blick, g = 1 if seed % 2 else -1, b * 0.165
    for s in (-1, 1):
        ex, ey = nei + s * b * 0.33 + blick * b * 0.05, y - ho * 0.5
        auge_d = f'M{n(ex - g)} {n(ey)}Q{n(ex - g * 0.7)} {n(ey - g * 0.85)} {n(ex)} {n(ey - g * 0.88)}Q{n(ex + g * 0.7)} {n(ey - g * 0.85)} {n(ex + g)} {n(ey)}Q{n(ex + g * 0.6)} {n(ey + g * 0.72)} {n(ex)} {n(ey + g * 0.74)}Q{n(ex - g * 0.6)} {n(ey + g * 0.72)} {n(ex - g)} {n(ey)}Z'
        px = ex + blick * g * 0.24
        o += P(auge_d, p['horn']) + f'<circle cx="{n(px)}" cy="{n(ey + g * 0.12)}" r="{n(g * 0.5)}" fill="{farbe}"/><circle cx="{n(px)}" cy="{n(ey + g * 0.12)}" r="{n(g * 0.27)}" fill="{K}"/><circle cx="{n(px + g * 0.16)}" cy="{n(ey + g * 0.24)}" r="{n(g * 0.09)}" fill="{p["horn"]}"/>'
        lid = 0.02 if (seed + s) % 4 else 0.2
        o += P(f'M{n(ex - g)} {n(ey)}Q{n(ex - g * 0.7)} {n(ey - g * 0.85)} {n(ex)} {n(ey - g * 0.88)}Q{n(ex + g * 0.7)} {n(ey - g * 0.85)} {n(ex + g)} {n(ey)}Q{n(ex)} {n(ey + g * (lid - 0.24))} {n(ex - g)} {n(ey)}Z', farbe)
        o += P(tusche(auge_d, 2.8 * e, e), K) + P(keil((ex - g * 1.12, ey + g * 0.04), (ex + g * 1.12, ey + g * 0.04), 2.2 * e, 0.07 - lid * 0.5), K)
        o += teil('lid', P(auge_d, farbe) + P(keil((ex - g * 1.1, ey + g * 0.5), (ex + g * 1.1, ey + g * 0.5), 2.6 * e, -0.12) + tusche(auge_d, 2.8 * e, e), K), seed * 1.7 % 6, name='lid', ruhe=' opacity="0"')
        o += P(keil((ex - g * 0.8, ey - g * 1.2), (ex + g * 0.8, ey - g * 1.2), 1.8 * e, -0.14), K)
    mu = y - ho * 0.245
    o += P(strom([(nei - b * 0.17 + blick * b * 0.05, mu - b * 0.015), (nei + blick * b * 0.05, mu + b * 0.035), (nei + b * 0.19 + blick * b * 0.05, mu - b * 0.05)], [1 * e, 3.6 * e, 1.2 * e]), K)
    return teil('schaukeln', o + P(keil((nei + b * 0.16 + blick * b * 0.05, mu - b * 0.09), (nei + b * 0.22 + blick * b * 0.05, mu - b * 0.02), 2 * e), K), seed * 0.9 % 4, um=(0, 0), grad=1.2, name='pilz')


def farnbusch(p, seed, h=100):
    wuerfeln(seed)
    d, l = '', ''
    for w in (-78, -54, -30, -8, 16, 38, 60, 82):
        a, r = math.radians(w + U(-6, 6)), h * U(0.8, 1.15)
        ex, ey, cx, cy = math.sin(a) * r * 1.1, -math.cos(a) * r * 0.7 - 4, math.sin(a) * r * 0.35, -r * 0.8
        for j in range(1, 13):
            t = j / 13
            x, y = 2 * t * (1 - t) * cx + t * t * ex, 2 * t * (1 - t) * cy + t * t * ey
            tx, ty = 2 * (1 - 2 * t) * cx + 2 * t * ex, 2 * (1 - 2 * t) * cy + 2 * t * ey
            r2 = math.atan2(ty, tx)
            q = h * 0.2 * (1 - t * 0.8) * min(1, t * 4)
            for s in (-1, 1):
                k = keil((x, y), (x + math.cos(r2 + s * 0.95) * q, y + math.sin(r2 + s * 0.95) * q), h * 0.026)
                if s * math.sin(a) < 0 and U(0, 1) < 0.55:
                    l += k
                else:
                    d += k
        d += strom([(2 * t * (1 - t) * cx + t * t * ex, 2 * t * (1 - t) * cy + t * t * ey) for t in (0.04, 0.3, 0.6, 1)], [2, 1.8, 1.4, 0.4])
    return teil('wiegen', P(d, p['vorn']) + P(l, p['wiesel'], 0.85), seed * 0.9, um=(0, 0), grad=1.6, name='wedel')


def hirsch(p):
    """Rothirsch, der zwischen den Stämmen verhofft; Nullpunkt zwischen den Läufen, 190 hoch."""
    d = strom([(48, -72), (18, -80), (-20, -82), (-40, -92)], [38, 42, 46, 30])
    kopf = strom([(-34, -84), (-48, -106), (-52, -128)], [38, 25, 17]) + strom([(-46, -128), (-62, -126), (-78, -119)], [17, 14, 7])
    ohr = strom([(-46, -131), (-34, -140), (-26, -140)], [7, 7, 1])
    d += strom([(50, -84), (60, -76), (60, -66)], [8, 8, 1])
    for x, k in ((-30, 0), (-18, 5), (38, 0), (50, 6)):
        d += strom([(x, -70), (x + (3 if x < 0 else 5), -36), (x + (0 if x < 0 else -1), -18), (x + k * 0.4, 2)], [15, 8, 5, 6])
    for m in (-1, 1):
        a = [(-52, -134), (-52 + m * 13, -152), (-52 + m * 26, -168), (-52 + m * 25, -194)]
        kopf += strom(a, [5, 4.6, 4, 1])
        for (x, y), (u, v) in zip(((-52 + m * 8, -146), (-52 + m * 19, -160), (-52 + m * 26, -174)), ((m * 4 - 8, -20), (m * 8 - 4, -22), (m * 14, -14))):
            kopf += strom([(x, y), (x + u * 0.7, y + v * 0.4), (x + u, y + v)], [3.6, 3, 0.8])
    li = ''.join(keil((x, -100 + abs(x) * 0.1), (x - 9, -94 + abs(x) * 0.1), 1.6) for x in range(-24, 50, 8))
    lk = ''.join(keil((-40 + i * 3, -122 + i * 7), (-48 + i * 3, -114 + i * 7), 1.6) for i in range(4))
    return P(d, K) + P(li, p['waldl']) + teil('wittern', P(kopf, K) + P(lk, p['waldl']) + teil('ohr', P(ohr, K), 1, um=(-45, -132), name='ohr'), um=(-34, -90), name='kopf')
