"""Dinge vom Bau der ersten kleinen Buehne: was eben da war. Nullpunkt = Standpunkt, Farben aus der Palette p."""

import math

import metal as m
from metal import K, P, U, form, keil, koerper


def _kreis(r, x=0, y=0, ry=None, zittern=0.012, punkte=26):
    q = [(x + math.cos(i / punkte * math.tau) * r * (1 + U(-zittern, zittern)), y + math.sin(i / punkte * math.tau) * (ry or r) * (1 + U(-zittern, zittern))) for i in range(punkte)]
    return m.L(q)


def badewanne(p):
    """Freistehende Wanne mit Loewenfuessen, Emaille mit abgeplatzten Stellen."""
    o = ''.join(form(f'M{s * 62} -24Q{s * 88} -22 {s * 84} -6L{s * 92} 0L{s * 66} 0Q{s * 70} -12 {s * 54} -18Z', p['messing'], 3.6) for s in (-1, 1))
    o += koerper('M-108 -96Q-104 -34 -66 -20Q0 -12 66 -20Q104 -34 108 -96Z', '#B9BDB2', '#E4E3D4', 5, schatten=16)
    o += form('M-118 -106Q0 -98 118 -106Q124 -98 116 -90Q0 -82 -116 -90Q-124 -98 -118 -106Z', '#D8D8CA', 4.4)
    o += P(''.join(keil((x, y), (x + U(5, 13), y + U(-3, 5)), U(3, 6)) for x, y in ((-70, -62), (-34, -36), (24, -50), (58, -66), (74, -44))), '#5C5F58')
    return o + form('M88 -106L88 -132Q88 -146 74 -146L66 -146L66 -136L74 -136Q78 -136 78 -130L78 -106Z', p['messing'], 3.6) + form('M80 -152L102 -154L102 -146L80 -144Z', p['messing'], 3)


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


def banane(p):
    """Reife Banane, liegt mit der Woelbung nach unten."""
    o = koerper('M-84 -44Q-72 -4 0 0Q66 0 88 -46L78 -56Q52 -30 2 -32Q-48 -32 -72 -54Z', '#D9A92C', '#F0CE63', 5, schatten=8)
    o += form('M88 -46L100 -66L90 -70L78 -56Z', '#6E5A22', 3.6) + form('M-84 -44L-90 -52L-80 -60L-72 -54Z', K, 2)
    return o + P(''.join(keil((x, y), (x + U(4, 11), y + U(-1, 2)), U(1.6, 3)) for x, y in ((-40, -16), (-22, -10), (8, -14), (30, -10), (48, -20))), '#5B4312')


def bassdrum(p):
    """Bassdrum von vorn mit dem Monogramm auf dem Fell, ohne Pedal."""
    r = 84
    o = ''.join(form(m.L([(s * 58, -46), (s * 66, -50), (s * 100, -3), (s * 91, 0)]), p['metall'], 3.4) for s in (-1, 1))
    o += koerper(_kreis(r, 0, -r, zittern=0.006, punkte=40), p['lack'], None, 5, schatten=10)
    o += form(_kreis(r - 12, 0, -r, zittern=0.005, punkte=40), p['horn'], 4)
    o += ''.join(form(m.L([(math.cos(w + a) * q, -r + math.sin(w + a) * q) for a, q in ((-0.06, r - 17), (-0.06, r + 4), (0.06, r + 4), (0.06, r - 17))]), p['metall'], 2.8) for w in (i / 8 * math.tau + 0.39 for i in range(8)))
    return o + m.monogramm(K, 0, -r, 86)
