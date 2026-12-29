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
    o = form(''.join(s), '#1D2123', 3.4) + koerper(_kreis(r - 6, 0, -r), '#262B2D', '#596063', 4.6, schatten=11)
    o += P(''.join(keil((math.cos(w) * 46, -r + math.sin(w) * 46), (math.cos(w + 0.16) * 62, -r + math.sin(w + 0.16) * 62), 3.2) for w in (i / 16 * math.tau for i in range(16))), K)
    o += koerper(_kreis(35, 0, -r), p['lack'], None, 4.4, schatten=8) + form(_kreis(13, 0, -r), '#8E938C', 3.6)
    return o + P(''.join(_kreis(3.4, math.cos(w) * 23, -r + math.sin(w) * 23, punkte=8) for w in (i / 6 * math.tau for i in range(6))), K)


def bassdrum(p):
    """Bassdrum von vorn mit dem Monogramm auf dem Fell, ohne Pedal."""
    r = 84
    o = ''.join(form(m.L([(s * 58, -46), (s * 66, -50), (s * 100, -3), (s * 91, 0)]), p['metall'], 3.4) for s in (-1, 1))
    o += koerper(_kreis(r, 0, -r, zittern=0.006, punkte=40), p['lack'], None, 5, schatten=10)
    o += form(_kreis(r - 12, 0, -r, zittern=0.005, punkte=40), p['horn'], 4)
    o += ''.join(form(m.L([(math.cos(w + a) * q, -r + math.sin(w + a) * q) for a, q in ((-0.06, r - 17), (-0.06, r + 4), (0.06, r + 4), (0.06, r - 17))]), p['metall'], 2.8) for w in (i / 8 * math.tau + 0.39 for i in range(8)))
    return o + m.monogramm(K, 0, -r, 86)
