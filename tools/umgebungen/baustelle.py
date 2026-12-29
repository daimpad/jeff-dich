"""Dinge vom Bau der ersten kleinen Buehne: was eben da war. Nullpunkt = Standpunkt, Farben aus der Palette p."""

import math

import metal as m
from metal import K, P, U, form, keil, koerper


def _kreis(r, x=0, y=0, ry=None, zittern=0.012, punkte=26):
    q = [(x + math.cos(i / punkte * math.tau) * r * (1 + U(-zittern, zittern)), y + math.sin(i / punkte * math.tau) * (ry or r) * (1 + U(-zittern, zittern))) for i in range(punkte)]
    return m.L(q)


def treckerreifen(p):
    """Hinterrad vom Traktor, von der Seite, grobe Stollen."""
    r, s = 74, []
    for i in range(20):
        w = i / 20 * math.tau
        s.append(m.L([(math.cos(w + a) * q, -r + math.sin(w + a) * q) for a, q in ((-0.1, r - 9), (-0.05, r + 1), (0.11, r + 1), (0.1, r - 9))]))
    o = form(''.join(s), '#1D2123', 2) + koerper(_kreis(r - 6, 0, -r), '#262B2D', '#596063', 2.4, schatten=11)
    o += P(''.join(keil((math.cos(w) * 46, -r + math.sin(w) * 46), (math.cos(w + 0.16) * 62, -r + math.sin(w + 0.16) * 62), 3.2) for w in (i / 16 * math.tau for i in range(16))), K)
    o += koerper(_kreis(35, 0, -r), p['lack'], None, 2.4, schatten=8) + form(_kreis(13, 0, -r), '#8E938C', 2)
    return o + P(''.join(_kreis(3.4, math.cos(w) * 23, -r + math.sin(w) * 23, punkte=8) for w in (i / 6 * math.tau for i in range(6))), K)


def _ton(a, b, t):
    """Mischton aus zwei Farben, deckend: t = Anteil von b."""
    x, y = ([int(f[i:i + 2], 16) for i in (1, 3, 5)] for f in (a, b))
    return '#' + ''.join(f'{round(u + (v - u) * t):02X}' for u, v in zip(x, y))


def _ringstueck(cy, r0, r1, a, b, mitte=0.5):
    """Sichel zwischen zwei Winkeln (Grad, 0 = rechts, im Uhrzeigersinn): außen auf r1, innen zur Mitte hin bis r0."""
    w = [math.radians(a + (b - a) * i / 24) for i in range(25)]
    innen = [r1 - (r1 - r0) * math.sin(math.pi * (i / 24) ** (math.log(0.5) / math.log(mitte))) for i in range(25)]
    return m.L([(math.cos(q) * r1, cy + math.sin(q) * r1) for q in w] + [(math.cos(q) * k, cy + math.sin(q) * k) for q, k in reversed(list(zip(w, innen)))])


def bassdrum(p):
    """Bassdrum von vorn, leicht von oben: Kessel hinter dem Spannreifen, Spannböcke mit Flügelschrauben, Fell mit Monogramm, ohne Pedal."""
    r, lack, metall, horn = 84, p['lack'], p['metall'], p['horn']
    dunkel, tief, hell = _ton(lack, K, 0.42), _ton(lack, K, 0.66), _ton(lack, horn, 0.3)
    stahl, glanz = _ton(metall, K, 0.45), _ton(metall, horn, 0.55)
    o = ''
    # Beine: Rohr mit Auszug, Schelle am Kessel, Gummifuß
    for s in (-1, 1):
        o += form(m.L([(s * 60, -50), (s * 65, -53), (s * 85, -25), (s * 80, -21)]), metall, 1.3)
        o += form(m.L([(s * 80, -22.5), (s * 83.5, -25), (s * 97, -5), (s * 93.6, -3)]), glanz, 1.1)
        o += form(m.L([(s * 77, -23), (s * 84, -28), (s * 87, -23.6), (s * 80, -18.6)]), stahl, 1.1)
        o += form(m.L([(s * 92, -6), (s * 97.4, -9), (s * 102, -1.4), (s * 99, 0), (s * 93.6, 0)]), K, 0.8)
        o += P(keil((s * 64.6, -48.5), (s * 80.6, -26), 0.8), glanz)
    # Kessel: der obere Rand schaut hinter dem Reifen hervor
    o += form(_kreis(r - 2.5, 0, -r - 7, zittern=0.002, punkte=64), tief, 1.5)
    o += P(_ringstueck(-r - 7, r - 8, r - 4, 212, 322), lack)
    for w in (-113, -90, -67):
        q = math.radians(w)
        o += form(m.L([(math.cos(q + a) * k, -r - 7 + math.sin(q + a) * k) for a, k in ((-0.05, r - 9), (-0.045, r - 0.5), (0.045, r - 0.5), (0.05, r - 9))]), metall, 1)
    # Spannreifen: Holz, lackiert, mit Schattenseite, Lichtkante und innerer Fase
    o += form(_kreis(r, 0, -r, zittern=0.002, punkte=72), lack, 1.9)
    o += P(_ringstueck(-r, r - 11, r - 1, 62, 206, 0.5), dunkel)
    o += P(_ringstueck(-r, r - 5.4, r - 2.6, 232, 342, 0.6), hell)
    o += P(''.join(keil((math.cos(a) * k, -r + math.sin(a) * k), (math.cos(b) * (k + 0.6), -r + math.sin(b) * (k + 0.6)), 0.55, 0.05)
                   for a, b, k in ((0.1, 0.32, 78), (1.0, 1.2, 80), (1.75, 1.98, 77.5), (2.6, 2.84, 80), (3.55, 3.75, 78), (5.0, 5.2, 78.5))), tief)
    o += form(_kreis(r - 9.5, 0, -r, zittern=0.002, punkte=72), tief, 1)
    # Fell: Schattensichel unter dem Reifen, Dämpfungsring, Spielspuren
    fell = r - 12
    o += form(_kreis(fell, 0, -r, zittern=0.002, punkte=72), horn, 0.9)
    o += P(_ringstueck(-r, fell - 5.5, fell - 0.4, 178, 356, 0.42), _ton(horn, K, 0.3))
    ring = _ton(horn, K, 0.14)
    o += P(''.join(_ringstueck(-r, fell - 9.6, fell - 8.4, a, b) for a, b in ((12, 96), (104, 171), (186, 262), (270, 351))), ring)
    o += P(''.join(keil(a, b, w, 0.1) for a, b, w in (((-46, -48), (-35, -39), 0.9), ((-41, -50), (-33, -43.5), 0.6), ((38, -36), (48, -46), 0.8), ((25, -27), (31, -31), 0.6), ((-20, -141), (-9, -144), 0.7))), ring)
    # Spannböcke: Kralle greift über den Reifen, darauf die Flügelschraube
    for i in range(8):
        w = i / 8 * math.tau + math.tau / 16
        c, s = math.cos(w), math.sin(w)
        ort = lambda u, v: (c * u - s * v, -r + s * u + c * v)
        z = lambda pts: m.L([ort(u, v) for u, v in pts])
        o += form(z([(r - 14.5, -2.6), (r - 12, -4.4), (r + 1, -5), (r + 3.4, -3.2), (r + 3.4, 3.2), (r + 1, 5), (r - 12, 4.4), (r - 14.5, 2.6)]), metall, 1.2)
        seite = 1 if c - s < 0 else -1
        o += P(z([(r - 13, seite * 1.6), (r + 2, seite * 1.9), (r + 2, seite * 3.4), (r - 12, seite * 3.4)]), stahl if s > -0.2 else glanz)
        o += form(z([(r - 6.4, -7.4), (r - 3.4, -7.8), (r - 2.8, -2), (r - 2.8, 2), (r - 3.4, 7.8), (r - 6.4, 7.4), (r - 7, 2), (r - 7, -2)]), glanz, 0.9)
        o += P(_kreis(1.5, *ort(r - 4.9, 0), punkte=10), stahl)
    return o + m.monogramm(K, 0, -r, 86)
