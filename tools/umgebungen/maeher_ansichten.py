"""Der Aufsitzmäher aus steiningen.py von vorn und von hinten. Maße, Farben und Augen wie in der Seitenansicht, Standlinie y = 0."""

import functools
import math

from metal import K, L, P, U, form, keil, rund
from steiningen import AUGE, STAHL, _eigener_wurf, _lack, _rohr, _schraube, maeherauge


def _farben(p):
    tag = p['zeit'] == 'tag'
    return {
        'glanz': '#F0A07E' if tag else '#C9694C', 'dunkelrot': '#4E150B' if tag else '#300D08', 'rost': '#B4602A' if tag else '#6E3A1C',
        'leder': ('#2B3132', '#566062', '#171B1C') if tag else ('#222829', '#434D4F', '#121617'), 'zahntief': '#A89C78' if tag else '#77704F',
        'profil': ('#1A1F20', '#262D2E', '#59625F') if tag else ('#14181A', '#20272A', '#424C4C'), 'licht': '#F2CF72' if tag else '#C79A45',
    }


def _reifen(x, b, h, profil):
    """Ackerreifen in Fahrtrichtung: Stollen stehen seitlich vor und laufen als Pfeile zur Mitte; b breit, h hoch, steht auf y = 0."""
    gummi, stollen, licht = profil
    o, r = '', b / 2
    zahl = round(h / 6.4)
    for i in range(zahl):
        y = -h * (0.09 + 0.86 * i / (zahl - 1))
        for s in (-1, 1):
            o += form(L([(x + s * r * 0.7, y - 2), (x + s * r * 1.16, y - 0.6), (x + s * r * 1.14, y + 2.4), (x + s * r * 0.7, y + 1.8)]), stollen, 1)
    o += form(rund([(x - r * 0.7, -0.6), (x - r * 0.98, -h * 0.13), (x - r, -h * 0.5), (x - r * 0.95, -h * 0.87), (x - r * 0.62, -h), (x + r * 0.62, -h), (x + r * 0.95, -h * 0.87), (x + r, -h * 0.5), (x + r * 0.98, -h * 0.13), (x + r * 0.7, -0.6)], True), gummi, 1.7)
    for i in range(zahl):
        y = -h * (0.09 + 0.84 * i / (zahl - 1))
        for s in (-1, 1):
            o += P(L([(x + s * r * 0.84, y - 1.5), (x + s * r * 0.08, y + 1.5 + s * 0.7), (x + s * r * 0.1, y + 3.3 + s * 0.7), (x + s * r * 0.84, y + 1)]), stollen) + P(keil((x + s * r * 0.8, y - 1.3), (x + s * r * 0.14, y + 1.3 + s * 0.7), 0.5), licht)
    return o


def _maehwerk(p, f, b):
    """Mähwerk mit Zähnen, halbe Breite b."""
    rot, hell, tief = _lack(p)
    xs = [-b + 2.4 + i * (2 * b - 5) / 11 for i in range(12)]
    o = P(''.join(L([(x - 0.6, -6.2), (x + 4.6, -6), (x + 2 + U(-0.5, 0.5), 0.6 + U(-0.7, 0.4))]) for x in xs[:-1]), K) + P(''.join(L([(x + 0.3, -6.2), (x + 3.9, -6), (x + 2, -0.5)]) for x in xs[:-1]), p['horn'])
    o += P(''.join(L([(x + 2.6, -6), (x + 3.9, -6), (x + 2, -0.9)]) for x in xs[:-1]), f['zahntief'])
    o += form(f'M{-b} -5L{-b + 3} -14.6Q0 -18.4 {b - 3} -14.4L{b} -5Q0 -2.6 {-b} -5Z', rot, 1.7) + P(f'M{-b + 0.6} -5.2L{-b + 1.5} -8.6Q0 -5.8 {b - 1.5} -8.6L{b - 0.4} -5Q0 -2.6 {-b + 0.6} -5.2Z', tief)
    o += P(keil((-b + 5, -13.4), (b - 10, -14.2), 0.9, -0.03), hell) + ''.join(_schraube(s * (b - 5), -10.6, 0.8) for s in (-1, 1))
    return o + P(''.join(keil((x, -6), (x + U(-3, 3), 0.8), 0.7, 0.1) for x in (-b + 5, -8, 11, b - 7)), p['wiesel'])


def _kotfluegel(p, f, s):
    """Blech über einem Hinterrad; s = Seite."""
    rot, hell, tief = _lack(p)
    q = lambda *pkte: [(s * x, y) for x, y in pkte]
    o = form(rund(q((14, -57), (28, -59.6), (41, -57.6), (45.4, -49), (45, -30))) + 'L' + rund(q((41.4, -30), (41.6, -47), (38, -52.4), (24, -53.4), (15, -51)))[1:] + 'Z', rot, 1.9)
    o += P(L(q((24, -53.2), (38, -52.2), (41.6, -46.8), (41.4, -30.4), (42.6, -30.4), (43, -47.6), (39, -53.8), (24, -54.8))), f['dunkelrot'])
    if s > 0:
        o += P(L([(41, -56.6), (45, -49), (44.6, -31), (43.4, -31), (43.4, -47)]), tief)
    return o + P(keil((s * 18, -57), (s * 37, -57.4), 1.4, 0.04 * s), hell) + (P(keil((-41.6, -55), (-44, -44), 0.9), f['glanz']) if s < 0 else '')


def _sitz(p, f, hinten=False):
    leder, licht, dunkel = f['leder']
    o = form('M-15 -58Q-19 -80 -16.4 -96Q-14 -104.4 0 -104.8Q14 -104.4 16.4 -96Q19 -80 15 -58Z', leder, 2)
    o += P('M7 -103.6Q15 -102 16 -96Q18.4 -80 14.6 -58.6L8 -58.6Q12.6 -80 7 -103.6Z', dunkel) + P(keil((-11, -101), (5, -102.4), 1.2, -0.08) + keil((-14.6, -94), (-15.4, -76), 0.9), licht)
    if hinten:  # Rückseite: Blechschale mit Schrauben, Bezug umgeschlagen
        stahl, stahlhell, stahltief = STAHL[p['zeit']]
        o += form('M-10.4 -61Q-13.4 -80 -11.4 -93Q-9.6 -98.4 0 -98.6Q9.6 -98.4 11.4 -93Q13.4 -80 10.4 -61Z', stahltief, 1.3) + P('M4 -97.6Q9.8 -97 10.6 -92.6Q12.6 -80 9.8 -61.8L5.4 -61.8Q8.6 -80 4 -97.6Z', dunkel)
        o += P(keil((-8.6, -94), (-10, -72), 1), stahl) + ''.join(_schraube(x, y, 0.9, stahlhell) for x, y in ((-7.4, -92), (7.4, -92), (-7.4, -66), (7.4, -66)))
        return o + P(keil((-6.6, -84), (6.6, -83.4), 1.1, 0.04) + keil((-7, -76), (7, -75.6), 1.1, 0.04), K)
    o += P(keil((-13.6, -88), (12.6, -87.4), 0.9, 0.05) + keil((-14, -74), (13, -73.6), 0.9, 0.05), K) + P(keil((-13, -89.4), (6, -89), 0.6, 0.05) + keil((-13.4, -75.4), (6, -75), 0.6, 0.05), licht)
    o += form('M-17.4 -55Q-19 -62.6 -11 -65.4Q0 -67.4 11 -65.4Q19 -62.6 17.4 -55Z', leder, 1.8) + P(keil((-12, -63.6), (8, -64.4), 1.1, -0.04), licht)
    return o


def _lenkrad(p, f):
    leder, licht, _ = f['leder']
    _, stahlhell, _ = STAHL[p['zeit']]
    d = [(math.cos(i * math.tau / 14) * 17, -73 + math.sin(i * math.tau / 14) * 9.4) for i in range(14)]
    o = _rohr([(0, -54), (0, -72)], 3.2, stahlhell) + f'<path d="{rund(d, True)}" fill="none" stroke="{K}" stroke-width="5.4"/><path d="{rund(d, True)}" fill="none" stroke="{leder}" stroke-width="2.8"/>'
    o += ''.join(_rohr([(0, -73), (x, y)], 2.6, stahlhell) for x, y in ((-15, -74.6), (15, -74.6), (0, -65)))
    return o + P(keil((-11, -80.2), (4, -82.4), 0.7, -0.08), licht) + form(rund([(-3, -73), (0, -75.6), (3, -73), (0, -70.6)], True), p['messing'], 0.9)


def _auspuff(p, f, x):
    stahl, stahlhell, stahltief = STAHL[p['zeit']]
    o = form(L([(x - 4, -48), (x - 3.4, -53), (x + 3.4, -53), (x + 4, -48)]), stahltief, 1.2) + _rohr([(x, -51), (x, -74)], 4.8, stahlhell)
    o += form(rund([(x - 3.2, -66.4), (x + 3.2, -66.4), (x + 3.4, -55.4), (x - 3.4, -55.4)], True), stahl, 1.2) + P(keil((x - 1.8, -64.6), (x - 2, -57), 0.9), stahlhell) + P(''.join(keil((x + 0.4, y), (x + 2.4, y + 0.3), 0.9) for y in (-63.4, -60.8, -58.2)), K)
    return o + P(rund([(x - 3, -55.8), (x - 2, -58), (x, -57), (x + 1.6, -58.4), (x + 3, -55.8)], True), f['rost']) + form(rund([(x - 3.4, -76), (x, -78.4), (x + 3.4, -76), (x, -74)], True), stahl, 1.1)


def _hebel(p, x):
    rot, *_ = _lack(p)
    return _rohr([(x, -54), (x - 2, -61)], 1.7, STAHL[p['zeit']][1]) + form(rund([(x - 2, -64.4), (x + 0.2, -62.4), (x - 1.4, -59.8), (x - 4, -61)], True), rot, 0.9)


@_eigener_wurf(23)
def maeher_vorn(p, blick='müde'):
    """Aufsitzmäher von vorn, rund 95 breit; blick wie in der Seitenansicht."""
    rot, hell, tief = _lack(p)
    f, (stahl, stahlhell, stahltief) = _farben(p), STAHL[p['zeit']]
    schraube = functools.partial(_schraube, hell=stahlhell)
    o = _sitz(p, f) + ''.join(_reifen(s * 34, 14, 50, f['profil']) + _kotfluegel(p, f, s) for s in (-1, 1))
    # Trittbretter, Armaturenbrett, Lenkrad, Hebel, Auspuff
    o += ''.join(form(L([(s * 14, -26), (s * 28, -25.4), (s * 28, -21.4), (s * 14, -21.6)]), stahltief, 1.3) + P(''.join(keil((s * x, -25), (s * x + 1.6, -22.4), 0.7) for x in (17, 21, 25)), stahlhell) for s in (-1, 1))
    o += _lenkrad(p, f) + form(L([(-11, -48), (-9, -58), (9, -58), (11, -48)]), f['leder'][0], 1.4) + P(keil((-7, -56.4), (6, -56.8), 0.8), f['leder'][1]) + _hebel(p, 14) + _auspuff(p, f, -9.6)
    o += _maehwerk(p, f, 31)
    # Achse und Vorderräder
    o += form(L([(-24, -18), (24, -18), (24, -13.4), (-24, -13.4)]), stahltief, 1.4) + P(keil((-20, -16.8), (16, -16.8), 0.8), stahl)
    o += ''.join(_reifen(s * 24, 10.4, 27, f['profil']) for s in (-1, 1))
    # Haube: Wölbung, Mittelgrat mit Zierleiste, Schattenseite
    o += form('M-21.6 -26Q-24.4 -40 -21 -50.6Q-15.6 -57.4 0 -57.8Q15.6 -57.4 21 -50.6Q24.4 -40 21.6 -26Q0 -22.4 -21.6 -26Z', rot, 2.1)
    o += P('M14 -55.6Q19 -54 20.6 -50Q23.6 -40 21 -26.6L15 -25.6Q19.6 -40 14 -55.6Z', tief) + P('M-19.6 -50.4Q-14 -56 -3.4 -56.6L-3.6 -54.4Q-13 -53.6 -18.6 -47.8Z', hell) + P(keil((-15, -53), (-6, -55), 0.8, -0.05), f['glanz'])
    o += form('M-1.9 -57.4L1.9 -57.4L1.5 -37L-1.5 -37Z', p['messing'], 1) + P(keil((-0.8, -56), (-0.6, -40), 0.6), f['licht']) + ''.join(schraube(s * 4.6, -53.8, 0.6) for s in (-1, 1))
    # Augen: dieselben Scheinwerfer wie von der Seite, das innere Ende des Lids zeigt zur Nase
    o += ''.join(f'<g transform="translate({x} -42.4) scale({k} 0.96) translate({-AUGE[0]} {-AUGE[1]})">{maeherauge(p, blick)}</g>' for x, k in ((-11.2, 0.96), (11.2, -0.96)))
    # Schmollmund: Kühlergrill mit Blechlippe und schiefen Zähnen
    o += form('M-17.4 -32Q0 -35.4 17.4 -32L15.8 -22.4Q0 -25.6 -15.8 -22.4Z', '#120E0C', 1.2) + P(''.join(keil((x, -31.6), (x, -24.6), 0.7) for x in (-10.4, -5.2, 0, 5.2, 10.4)), stahltief)
    for i, (x, h) in enumerate(((-14.8, 5.6), (-9.6, 7), (-4.4, 5.8), (1, 7.2), (6.2, 6), (11.4, 6.6))):
        b, c = -33.4 + abs(x + 1.6) * 0.09, 3.3 + U(-0.2, 0.2)
        o += form(f'M{x} {b:.1f}L{x + c:.1f} {b:.1f}L{x + c - 0.3:.1f} {b + h - 1:.1f}Q{x + c * 0.5:.1f} {b + h + 0.8:.1f} {x + 0.3} {b + h - 1:.1f}Z', p['horn'], 0.6) + P(L([(x + c - 1, b + 0.5), (x + c - 0.3, b + 0.5), (x + c - 0.5, b + h - 1), (x + c * 0.6, b + h - 0.4)]), f['zahntief'])
    o += form('M-18.8 -31.4Q0 -38 18.8 -31.4L18.2 -29.4Q0 -35 -18.2 -29.4Z', rot, 1.2) + P(keil((-14, -33), (9, -34.6), 0.7, -0.06), hell)
    # Rammbügel mit hochgezogenen Enden
    return o + _rohr([(-24.6, -25.4), (-23, -20.6), (-12, -19.4), (12, -19.4), (23, -20.6), (24.6, -25.4)], 3.4, stahlhell) + ''.join(_rohr([(s * 9, -19.6), (s * 9, -23.4)], 2.4, stahl) for s in (-1, 1))


@_eigener_wurf(23)
def maeher_hinten(p):
    """Aufsitzmäher von hinten: Sitzschale, Heckblech mit Tank, Rückleuchten, Anhängerkupplung."""
    rot, hell, tief = _lack(p)
    f, (stahl, stahlhell, stahltief) = _farben(p), STAHL[p['zeit']]
    schraube = functools.partial(_schraube, hell=stahlhell)
    o = _auspuff(p, f, 9.6) + _hebel(p, -14) + _lenkrad(p, f)
    o += ''.join(_reifen(s * 22, 10.4, 24, f['profil']) for s in (-1, 1)) + _maehwerk(p, f, 27)
    # Achse, Heckblech mit Falz, Tankdeckel, Kühlschlitze, Kennzeichen
    o += form(L([(-30, -29), (30, -29), (30, -22.6), (-30, -22.6)]), stahltief, 1.4) + P(keil((-26, -27.4), (22, -27.4), 0.9), stahl)
    o += form('M-24 -56Q0 -60 24 -56L22 -27Q0 -23.6 -22 -27Z', rot, 2) + P('M15 -57.4L23.4 -55.6L21.4 -27.6L13 -26.4Q17 -42 15 -57.4Z', tief) + P(keil((-20, -55.4), (10, -57.2), 1.4, -0.03) + keil((-21.4, -52), (-20, -34), 1), hell) + P(keil((-15, -53.6), (-4, -54.6), 0.7), f['glanz'])
    o += P(''.join(L([(x, -49.6), (x + 2.4, -49.8), (x + 2, -41.4), (x - 0.2, -41.2)]) for x in (2, 6.4, 10.8)), K) + P(''.join(keil((x + 3, -49.2), (x + 2.6, -42), 0.5) for x in (2, 6.4, 10.8)), hell)
    o += form(rund([(-10 + math.cos(i * 0.785) * 5, -45.6 + math.sin(i * 0.785) * 5) for i in range(8)], True), stahl, 1.4) + P(keil((-13.4, -47), (-9, -49.4), 0.9, -0.1), stahlhell) + P(keil((-13, -44.4), (-7, -46.6), 1.4), K)
    o += form(L([(-9, -37.4), (9.6, -38), (9.4, -30.4), (-9, -29.8)]), p['horn'], 1.2) + P(L([(9, -37.4), (9.2, -30.8), (-8.6, -30.2), (-8.6, -31.4), (8, -31.8)]), f['zahntief'])
    o += ''.join(f'<path d="{d}" fill="none" stroke="{K}" stroke-width="1.3" stroke-linecap="round"/>' for d in ('M-4 -36L-4 -32.8Q-4.4 -31.6 -6.4 -32.4', 'M0 -36L0 -32.2Q4.6 -32.4 4.4 -34.2Q4.2 -36.2 0 -36'))
    o += ''.join(schraube(s * 19, y, 0.9) for s in (-1, 1) for y in (-52, -31)) + P(rund([(-18, -34), (-15.4, -35), (-14.6, -32.6), (-17, -31.4)], True), f['dunkelrot']) + P(rund([(-17.4, -33.6), (-15.6, -34.4), (-15.2, -32.8), (-16.8, -32)], True), f['rost'])
    # Räder und Kotflügel mit Rückleuchten
    for s in (-1, 1):
        o += _reifen(s * 34, 14, 50, f['profil']) + _kotfluegel(p, f, s)
        o += form(rund([(s * 30, -56), (s * 36.4, -56.4), (s * 37, -51.4), (s * 33.4, -49.6), (s * 29.8, -51.4)], True), f['licht'], 1.2) + P(keil((s * 33 - 2, -54.6), (s * 33 + 1.4, -54.8), 0.8), p['horn'])
    # Federn und Sitzschale, Kupplung
    for x in (-9, 9):
        o += P(''.join(keil((x - 4.4, y), (x + 4.4, y - 1.4), 1.5) for y in (-57, -59.8)), K) + P(''.join(keil((x - 3.6, y - 0.1), (x + 3.6, y - 1.3), 0.7) for y in (-57, -59.8)), stahlhell)
    o += _sitz(p, f, True)
    o += form(L([(-4, -27), (4, -27), (3, -19.4), (-3, -19.4)]), stahltief, 1.3) + form(rund([(math.cos(i * 0.785) * 3.6, -17.6 + math.sin(i * 0.785) * 3.6) for i in range(8)], True), stahl, 1.3)
    return o + P(keil((-2, -18.8), (0.4, -20), 0.8), stahlhell)
