"""Alter Traktor der Eifel: Flammenlack, Hörner am Kühler, Feuer aus dem Auspuff. Gleiche Machart wie der Aufsitzmäher in steiningen.py.

Fährt nach links, steht auf y = 0, rund 330 breit. Alle Flächen sind deckend. `p` ist eine Palette aus metal.py.
Die Gruppen `hinterrad` und `fernrad` lassen sich im Film ausblenden oder versetzen (film/src/der-reifen/requisiten.jsx).
"""

import math

from bewegung import teil
from metal import K, L, P, U, form, keil, rau, rund
from steiningen import _eigener_wurf, _rohr

HINTEN, VORN = (73, 55), (-90, 33)  # Achse x und Halbmesser


def _farben(tag):
    """Fläche, Licht, Schatten je Material."""
    if tag:
        return dict(lack=('#586B36', '#869A55', '#354322'), stahl=('#737D7D', '#B4BDB6', '#3F4849'), guss=('#3B4344', '#667071', '#22292A'),
                    kupfer=('#A4633A', '#DB9A66', '#643820'), felge=('#8E3324', '#C4604A', '#541B13'), rost=('#A1562A', '#C97F47'), horn=('#D8C79C', '#F2E8C8', '#9A8659'),
                    leder=('#2B3132', '#566062', '#171B1C'), gummi=('#1E2325', '#2E3537', '#5C6663'), glut=('#D8431F', '#F2932E', '#FFD25A'), messing=('#C99632', '#F2CF72', '#7A5312'),
                    qualm=('#45484A', '#63686A', '#2C3032'), erde='#6B4E30')
    return dict(lack=('#3A4A29', '#5F7341', '#222E1A'), stahl=('#475252', '#7F8C88', '#262F30'), guss=('#272F31', '#48524F', '#171D1F'),
                kupfer=('#6E4329', '#A06F4A', '#412617'), felge=('#5E261D', '#8E4838', '#37140F'), rost=('#6C3B20', '#8F5B35'), horn=('#A39771', '#C9BE96', '#6B6044'),
                leder=('#222829', '#434D4F', '#121617'), gummi=('#15191B', '#22292B', '#434D4C'), glut=('#C23C1C', '#E2842A', '#F7C650'), messing=('#8E6B27', '#C79A45', '#4C3410'),
                qualm=('#2A3033', '#434B4D', '#1A1F21'), erde='#3B2D1E')


def _pol(x, y, v, q):
    return x + math.cos(v) * q, y + math.sin(v) * q


def _kreis(x, y, r, a=0.0, punkte=12):
    return rund([_pol(x, y, i * math.tau / punkte, r + U(-a, a)) for i in range(punkte)], True)


def _sichel(x, y, q0, q1, v0, v1, schritte=12):
    ws = [v0 + (v1 - v0) * i / schritte for i in range(schritte + 1)]
    return L([_pol(x, y, v, q0) for v in ws] + [_pol(x, y, v, q0 + (q1 - q0) * math.sin(math.pi * (v - v0) / (v1 - v0))) for v in reversed(ws)])


def _schraube(x, y, f, r=1.6):
    return P(_kreis(x, y, r, punkte=6), K) + P(keil((x - r * 0.5, y - r * 0.2), (x + r * 0.5, y - r * 0.4), r * 0.35), f['stahl'][1])


def _rad(x, r, f, stollen, dauer):
    """Ackerrad: Stollen, Rippen und Speichen drehen sich, Licht und Schatten bleiben stehen."""
    y, (gummi, flanke, kante) = -r, f['gummi']
    felge, hell, tief = f['felge']
    dreht = lambda inhalt: teil('rad', inhalt, um=(x, y), d=dauer)
    d, klotz, rippen, speichen = math.tau / stollen, '', '', ''
    for i in range(stollen):
        v = i * d + U(-0.02, 0.02)
        klotz += form(L([_pol(x, y, v - d * 0.34, r * 0.88), _pol(x, y, v - d * 0.16, r * 1.0), _pol(x, y, v + d * 0.3, r * 1.01), _pol(x, y, v + d * 0.24, r * 0.88)]), gummi, 1.7)
        klotz += P(keil(_pol(x, y, v - d * 0.1, r * 0.965), _pol(x, y, v + d * 0.24, r * 0.97), r * 0.022), kante)
        # Stollen laufen als schräge Rippen auf die Flanke, jede zweite kürzer
        q = 0.7 if i % 2 else 0.76
        rippen += P(L([_pol(x, y, v - d * 0.2, r * 0.91), _pol(x, y, v + d * 0.18, r * 0.91), _pol(x, y, v + d * 0.62, r * q), _pol(x, y, v + d * 0.4, r * q)]), flanke)
        rippen += P(keil(_pol(x, y, v - d * 0.18, r * 0.9), _pol(x, y, v + d * 0.4, r * q), r * 0.016), kante)
    o = dreht(klotz) + form(_kreis(x, y, r * 0.915, r * 0.004, 20), gummi, 2.2) + dreht(rippen)
    o += P(_sichel(x, y, r * 0.915, r * 0.80, 0.1, 2.5), K) + P(_sichel(x, y, r * 0.665, r * 0.625, 3.3, 5.7), kante)
    # Felge: Horn mit Rost, tiefe Schüssel, sechs Speichen mit Licht, Nabe
    o += form(_kreis(x, y, r * 0.6, r * 0.004, 16), felge, 2) + P(_sichel(x, y, r * 0.59, r * 0.52, 0.2, 2.6), tief) + P(_sichel(x, y, r * 0.575, r * 0.525, 3.5, 5.7), hell)
    o += form(_kreis(x, y, r * 0.475, 0, 14), f['guss'][2], 1.4)
    for i in range(6):
        v = i * math.tau / 6 + 0.3
        speichen += form(L([_pol(x, y, v - 0.42, r * 0.17), _pol(x, y, v - 0.17, r * 0.34), _pol(x, y, v - 0.2, r * 0.485), _pol(x, y, v + 0.2, r * 0.485), _pol(x, y, v + 0.17, r * 0.34), _pol(x, y, v + 0.42, r * 0.17)]), felge, 1.2)
        speichen += P(L([_pol(x, y, v + 0.06, r * 0.2), _pol(x, y, v + 0.07, r * 0.48), _pol(x, y, v + 0.19, r * 0.48), _pol(x, y, v + 0.16, r * 0.34), _pol(x, y, v + 0.36, r * 0.19)]), tief)
        speichen += P(keil(_pol(x, y, v - 0.16, r * 0.25), _pol(x, y, v - 0.13, r * 0.45), r * 0.022), hell)
    speichen += P(rau(L([_pol(x, y, 1.1, r * 0.585), _pol(x, y, 1.45, r * 0.59), _pol(x, y, 1.4, r * 0.51), _pol(x, y, 1.2, r * 0.5)]), 0.4, 3), f['rost'][0])
    nabe = form(_kreis(x, y, r * 0.2, 0, 12), f['stahl'][0], 1.6) + ''.join(P(_kreis(*_pol(x, y, i * math.tau / 5, r * 0.135), r * 0.027, punkte=6), K) for i in range(5))
    o += dreht(speichen + nabe) + P(_sichel(x, y, r * 0.185, r * 0.15, 3.5, 5.6), f['stahl'][1]) + form(_kreis(x, y, r * 0.07, 0, 8), f['stahl'][2], 1)
    return o


def _motor(f):
    """Rahmen, Getriebe, Motorblock mit Zylinderkopf, Krümmer, Keilriemen, Leitungen und Batteriekasten."""
    g, gh, gt = f['guss']
    s, sh, st = f['stahl']
    o = form('M-118 -60L-104 -66L44 -58L70 -50L66 -36L22 -36L-60 -44L-116 -46Z', gt, 2) + P(keil((-108, -61), (30, -55), 1.5), g)
    # Getriebe und Kupplungsglocke
    o += form(rund([(0, -86), (28, -88), (56, -82), (64, -62), (56, -42), (26, -36), (2, -42), (-6, -62)], True), g, 2) + P('M3 -44Q28 -40 56 -50Q50 -40 26 -37Q8 -38 3 -44Z', gt)
    o += P(keil((4, -82), (40, -84.4), 1.7, -0.04), gh) + ''.join(_schraube(x, y, f, 1.5) for x, y in ((4, -76), (0, -62), (5, -49), (32, -80), (34, -44)))
    o += P(''.join(keil((14, y), (30, y + 1), 1.1) for y in (-72, -66, -60, -54)), K)
    # Block mit Kühlrippen, unten Ölwanne
    o += form('M-92 -90L-4 -88L-2 -50L-14 -44L-84 -48L-94 -56Z', g, 2) + P('M-94 -57L-3 -53L-2 -50L-14 -44L-84 -48Z', gt)
    o += form('M-78 -48L-20 -45L-26 -32L-70 -34Z', st, 1.7) + P(keil((-72, -45.4), (-28, -42.6), 1.2), s) + _schraube(-48, -36, f, 1.8)
    for y in (-76.4, -71, -65.6, -60.2):
        o += P(L([(-68, y), (-14, y + 1.2), (-14, y + 3.4), (-68, y + 2.4)]), K) + P(L([(-68, y - 1.1), (-14, y + 0.1), (-14, y + 1.1), (-68, y)]), gh)
    # Zylinderkopf mit Krümmer in den Auspuff
    o += form('M-90 -92L-6 -90L-7 -81L-89 -83Z', s, 1.6) + P('M-89.6 -86L-6.6 -84.4L-7 -81L-89 -83Z', st) + P(keil((-86, -90.4), (-20, -89), 1), sh)
    for x in (-60, -42, -24):
        o += _rohr([(x, -84), (x + 3, -73), (x - 5, -65), (x - 17, -64)], 7, f['kupfer'][1]).replace(f'stroke="{K}"', f'stroke="{K}"', 1)
        o += f'<path d="{rund([(x, -84), (x + 3, -73), (x - 5, -65), (x - 17, -64)])}" fill="none" stroke="{f["kupfer"][0]}" stroke-width="4.2" stroke-linecap="round"/>'
        o += P(keil((x + 2, -80), (x + 1.4, -70), 1), f['kupfer'][1]) + form(L([(x - 4, -86), (x + 4.4, -85.8), (x + 4.4, -82), (x - 4, -82.2)]), s, 1)
    o += _rohr([(-34, -62), (-60, -62), (-80, -66)], 9, f['kupfer'][0]) + P(keil((-76, -67.2), (-40, -64), 1.1), f['kupfer'][1])
    # Riemenscheiben und Lüfter vorn
    for a, b in (((-102, -78), (-93, -52)), ((-110, -74), (-105, -50))):
        o += P(keil(a, b, 1.7), K)
    o += form(_kreis(-105, -79, 7.6), s, 1.6) + P(_kreis(-105, -79, 3), K) + form(_kreis(-99, -52, 9.4), s, 1.7) + form(_kreis(-99, -52, 4.6), st, 1) + P(_sichel(-99, -52, 8.6, 6.4, 3.4, 5.6), sh)
    # Batteriekasten mit Riemen, Ölfilter, Schlauch
    o += form(L([(2, -40), (30, -41), (32, -24), (3, -23)]), f['rost'][0], 1.8) + P(L([(3, -29), (31.4, -30), (32, -24), (3, -23)]), f['kupfer'][2]) + P(keil((5, -38), (28, -39), 1.2), f['rost'][1])
    o += form(L([(13, -42), (18, -42.2), (19, -23), (14, -22.8)]), f['leder'][0], 1.1) + form(L([(12.6, -34), (19.4, -34.2), (19.6, -30), (12.8, -29.8)]), f['messing'][0], 0.9)
    o += _rohr([(-8, -52), (-2, -36), (-18, -26), (-34, -30)], 3, f['leder'][1])
    return o


def _auspuff(f):
    s, sh, st = f['stahl']
    q, qh, qt = f['qualm']
    wolke = [(-59, -200), (-52, -212), (-40, -215), (-34, -226), (-18, -231), (-6, -225), (4, -231), (18, -226), (22, -218), (32, -217), (33, -207), (24, -201), (14, -203), (4, -196), (-10, -199), (-22, -193), (-38, -199), (-48, -193)]
    rauch = form(rund(wolke, True, 5), q, 2) + P(rund([(-50, -196), (-38, -203), (-22, -198), (-8, -204), (6, -201), (16, -207), (30, -207), (24, -201.6), (14, -203.6), (4, -197), (-10, -200), (-22, -194), (-38, -200)], True, 5), qt)
    rauch += P(keil((-34, -223), (-14, -229), 2, -0.1) + keil((0, -226), (15, -225), 1.7, -0.12) + keil((-54, -207), (-44, -212), 1.5, -0.1), qh)
    o = teil('rauch', rauch)
    glut, orange, gelb = f['glut']
    flamme = form('M-72 -174Q-84 -188 -74 -204Q-73 -196 -68 -194Q-72 -210 -57 -221Q-61 -206 -53 -200Q-49 -204 -49 -211Q-40 -196 -48 -186Q-50 -178 -54 -174Z', glut, 2)
    flamme += P('M-70 -175Q-77 -187 -71 -194Q-68 -188 -65 -188Q-67 -200 -58 -209Q-59 -198 -53 -193Q-49 -185 -57 -175Z', orange) + P('M-67 -175Q-71 -183 -66 -188Q-64 -184 -62 -184Q-63 -192 -58 -198Q-59 -190 -56 -186Q-54 -180 -60 -175Z', gelb)
    o += teil('fontaene', flamme)
    o += form('M-71 -112L-71.6 -162L-54 -163L-53.4 -112Z', s, 2.2) + P('M-60 -112L-60.4 -162.6L-54.4 -163L-53.8 -112Z', st) + P(keil((-68.4, -158), (-68, -116), 1.6), sh)
    # Hitzeblech mit Schlitzen, Schellen, Mündung mit Ruß
    o += form(rund([(-75, -150), (-62, -152), (-50, -150), (-49, -138), (-50, -124), (-62, -121), (-75, -123), (-76, -137)], True), s, 1.9) + P('M-58 -151Q-50 -150 -49.4 -138Q-49.6 -124 -58 -122Q-55 -136 -58 -151Z', st)
    for y in (-145, -139, -133, -127):
        o += P(keil((-71, y), (-59, y - 0.6), 2, 0.05), K) + P(keil((-71, y + 1.7), (-60, y + 1.2), 0.7), sh)
    o += form(L([(-76, -164), (-49, -165.4), (-50, -173), (-77, -172)]), st, 1.9) + P(keil((-73, -169), (-54, -170), 1.2), s) + form(L([(-74, -117), (-51, -118), (-51, -112), (-74, -111)]), f['rost'][0], 1.6)
    return o + P(rau(L([(-70, -156), (-65, -161), (-62, -155), (-66, -152)]), 0.5, 3), f['rost'][0])


def _platz(f):
    """Überrollbügel, Sitz auf Feder, Lenkrad, Hebel."""
    s, sh, st = f['stahl']
    l, lh, lt = f['leder']
    o = ''
    for d in ('M107 -106L111 -184Q111 -189 106 -190L83 -192Q78 -192 77.6 -187L72 -112',):
        o += f'<path d="{d}" fill="none" stroke="{K}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="{d}" fill="none" stroke="{s}" stroke-width="6.6" stroke-linejoin="round"/>'
    o += P(keil((109.4, -180), (106, -116), 1.6) + keil((76.4, -182), (71.8, -124), 1.6) + keil((84, -193.4), (104, -191.8), 1.4), sh)
    o += form(L([(71, -128), (78, -127.6), (77.4, -121), (70.4, -121.4)]), st, 1.2) + form(rund([(100, -198), (107, -199), (109, -194), (101, -193)], True), f['glut'][1], 1.4)
    # Sitz
    for y in (-109, -112, -115):
        o += P(keil((66, y), (88, y - 1), 2.2), K) + P(keil((68, y - 0.2), (86, y - 1.1), 0.9), sh)
    o += form('M84 -118Q86 -140 94 -154Q100 -160 105 -153Q108 -138 101 -114Z', l, 2.2) + P('M101 -155Q107 -140 101 -114L95 -114Q102 -134 101 -155Z', lt) + P(keil((88, -128), (95, -150), 1.7, 0.08), lh)
    o += form('M52 -116Q51 -124 62 -126Q80 -129 100 -122Q102 -114 97 -112Q72 -110 52 -116Z', l, 2.2) + P('M53 -116.6Q74 -114 100 -117Q101 -113 97 -112Q72 -110 53 -116.6Z', lt) + P(keil((58, -123.4), (84, -125), 1.5, -0.04), lh)
    o += P(keil((92, -149), (97, -122), 1.4), K) + P(''.join(keil((90.6 + i * 1.1, -145 + i * 6), (97.6 + i * 0.6, -146.6 + i * 6), 1.2) for i in range(4)), f['horn'][0])
    # Lenksäule mit Tacho, Lenkrad mit Speichen, Gashebel
    o += _rohr([(22, -104), (30, -124), (37, -139)], 6.4, sh) + form(rund([(14, -112), (24, -118), (33, -112), (31, -103), (17, -102)], True), l, 1.7)
    o += form(_kreis(23, -110, 4.6), f['horn'][1], 1.1) + P(keil((23, -110), (25.4, -113), 0.9), f['glut'][0]) + _rohr([(12, -106), (8, -120)], 2.6, sh) + form(_kreis(7.4, -123, 3.2, punkte=8), f['glut'][0], 1.2)
    o += form('M19 -150Q23 -157 39 -148Q56 -138 57 -130Q52 -124 37 -132Q20 -142 19 -150Z', l, 2.1) + P('M25 -149Q29 -151 39 -145Q50 -138 51.6 -133Q46 -132 37 -137.4Q27 -143.4 25 -149Z', K)
    return o + P(keil((25.6, -148.6), (38, -141), 1.9) + keil((51, -133.4), (38, -141), 1.9) + keil((41, -145.6), (37, -138), 1.6), s) + form(_kreis(38, -141, 3, punkte=8), f['messing'][0], 1) + P(keil((23, -152.6), (38, -146.4), 1.2, -0.08), lh)


def _haube(f):
    c, ch, ct = f['lack']
    glut, orange, gelb = f['glut']
    o = form('M-123 -84L-126 -106Q-126 -119 -114 -122Q-92 -128 -66 -127Q-18 -123 32 -114Q40 -108 39 -100L37 -83Q-40 -88 -123 -84Z', c, 2.6)
    # Lichtband oben, Knick, Schatten unten
    o += P('M-121 -112Q-118 -120 -108 -121.6Q-88 -126 -66 -125Q-18 -121 31 -112.4Q34 -110 35 -107Q-20 -116 -66 -117.4Q-98 -118 -121 -112Z', ch) + P('M-122.6 -88Q-42 -93 37.8 -90L37 -84.4Q-40 -89 -122.8 -85.4Z', ct)
    o += P(keil((-120, -109.6), (33, -105.4), 1.6, -0.03), K) + P(keil((-104, -121.6), (-50, -123), 1.4, -0.03) + keil((-34, -120.6), (0, -116.4), 1.2), f['horn'][1])
    # Flammenlack in drei Tönen, mit dem Pinsel gezogen
    o += form('M-123.6 -108Q-108 -114 -92 -108Q-99 -106 -103 -102Q-86 -109 -66 -105Q-77 -102 -82 -98.6Q-62 -103 -37 -96Q-56 -96.6 -68 -92.4Q-60 -91.4 -54 -87.6Q-90 -88.4 -122.6 -86Z', glut, 1.3)
    o += P('M-123 -104.4Q-110 -109 -99 -106.4Q-106 -103 -109 -98.4Q-93 -104.6 -78 -102.6Q-88 -99 -93 -95.4Q-76 -98.6 -60 -94.6Q-74 -93 -82 -88.4Q-104 -88 -122.4 -87Z', orange)
    o += P('M-122.6 -100Q-114 -103 -108 -102Q-113 -98 -115 -94.4Q-104 -99.4 -93 -98.4Q-101 -95 -104 -91.4Q-96 -93.4 -88 -91.8Q-104 -88.6 -122.2 -88Z', gelb)
    # Lüftungskiemen, Riegel, Scharniere, Beulen, abgeplatzter Lack
    for x in (-24, -15, -6, 3):
        o += P(rund([(x, -104), (x + 5, -103.4), (x + 3, -94), (x - 1, -91.6), (x - 3, -93)], True), K) + P(keil((x + 5.6, -102.4), (x + 3.2, -93.4), 1), ch)
    o += form(L([(14, -96), (22, -95.6), (22, -87), (14.4, -87.4)]), f['stahl'][0], 1.3) + P(keil((15.6, -94), (20.6, -93.8), 0.9), f['stahl'][1]) + form(L([(16, -91), (27, -88), (26, -85.6), (16, -88.4)]), f['stahl'][1], 0.9)
    o += P(rau(L([(26, -86), (28, -93), (33, -91), (36, -96), (37.6, -86)]), 0.6, 3) + rau(L([(-46, -121), (-40, -117), (-34, -118.4), (-29, -115), (-26, -119)]), 0.6, 3), f['rost'][0]) + P(keil((29, -90), (36, -88), 1), f['rost'][1])
    o += P(keil((-44, -112), (-30, -110.6), 1.3, 0.12) + keil((-40, -108.4), (-32, -107.6), 0.9), ct) + ''.join(_schraube(x, y, f, 1.3) for x, y in ((30, -108), (32, -99), (-46, -90.6)))
    return o


def _kuehler(f):
    s, sh, st = f['stahl']
    h, hh, ht = f['horn']
    # Hörner, mit Seil festgezurrt
    o = ''
    for d, d2, licht in (('M-108 -118Q-128 -122 -141 -137Q-147 -147 -144 -160Q-139 -147 -128 -138Q-116 -130 -104 -130Z', 'M-108 -118.6Q-128 -122.4 -141 -137Q-146.4 -146 -144.4 -156Q-140 -142 -128 -132Q-117 -124 -106 -123.6Z', ((-140, -146), (-126, -134))),
                         ('M-102 -120Q-119 -129 -119 -145Q-117 -157 -107 -164Q-110 -150 -102 -140Q-97 -132 -88 -129Z', 'M-102 -120.6Q-118.6 -129.4 -118.6 -145Q-117.6 -152 -113 -158Q-115 -144 -107 -134Q-101 -126 -92 -125.4Z', ((-113, -152), (-104, -138)))):
        o += form(d, h, 2.2) + P(d2, ht) + P(keil(*licht, 1.5, -0.1), hh)
    o += P(keil((-131, -139), (-135, -133), 1.4) + keil((-124, -134), (-127, -127), 1.4) + keil((-114, -143), (-119, -141), 1.3) + keil((-109, -134), (-114, -131), 1.3), K)
    for x in (-113, -109, -105):
        o += f'<path d="M{x} -129L{x - 3} -116" fill="none" stroke="{K}" stroke-width="4.4" stroke-linecap="round"/><path d="M{x} -129L{x - 3} -116" fill="none" stroke="{f["messing"][1]}" stroke-width="2" stroke-linecap="round"/>'
    # Kühlergrill: Rahmen, senkrechte Stäbe, Stoßstange
    o += form('M-120 -121L-133 -117Q-139 -92 -136 -66L-121 -60L-117 -82Z', f['guss'][0], 2.4) + P('M-122 -118L-131 -115Q-136 -92 -133.6 -69L-124 -65L-120.6 -84Z', K)
    for x, a, b in ((-131.6, -112, -70), (-128, -114, -68), (-124.6, -115.6, -67)):
        o += P(keil((x, a), (x - 1.4, b), 1.7), s) + P(keil((x - 0.6, a + 3), (x - 1.8, b - 6), 0.6), sh)
    o += _rohr([(-112, -57), (-128, -56), (-141, -60), (-143, -68)], 6, sh)
    # Scheinwerfer im Chromring, Glas mit Riffeln und Kreuz aus Klebeband
    o += _rohr([(-122, -88), (-130, -90)], 7, s) + form(_kreis(-136, -92, 13.6, 0.2, 14), s, 2.3) + P(_sichel(-136, -92, 13, 10.6, 3.2, 5.9), sh) + P(_sichel(-136, -92, 13, 10.8, 0.1, 2.6), st)
    o += form(_kreis(-136.6, -92, 9.6, 0, 12), f['messing'][1], 1.5) + P(_sichel(-136.6, -92, 9, 4.6, 0.3, 2.7), f['messing'][0])
    o += P(L([(-143, -97), (-141, -99.4), (-130.4, -87), (-132.4, -85)]) + L([(-132, -99), (-130, -96.6), (-141.4, -85.4), (-143, -87.6)]), K) + P(keil((-142, -90), (-138, -98), 1.1, -0.1), f['horn'][1])
    return o


def _kotfluegel(f):
    c, ch, ct = f['lack']
    aussen = 'M1 -56Q2 -100 36 -118Q72 -134 108 -114Q126 -103 131 -84L120 -77'
    o = P(aussen + 'Q110 -99 90 -106Q66 -114 42 -103Q18 -89 15 -54Z', c)
    o += P('M15 -54Q18 -89 42 -103Q66 -114 90 -106Q110 -99 120 -77L117 -76Q107 -95 89 -101.6Q66 -109 44 -98.6Q22 -86 19 -54Z', ct)
    o += P('M4 -66Q8 -99 38 -114.6Q72 -129 106 -111Q100 -112 92 -113.6Q66 -121 42 -109.6Q14 -96 8.4 -64Z', ch) + P(keil((22, -104), (58, -120.6), 1.4, -0.09) + keil((72, -121.6), (96, -114.6), 1.2, -0.05), f['horn'][1])
    o += form(aussen + 'Q110 -99 90 -106Q66 -114 42 -103Q18 -89 15 -54Z', 'none', 2.6)
    o += P(rau(L([(108, -113), (110, -104), (116, -102), (115, -95), (121, -92), (120, -80), (130, -85), (124, -99)]), 0.7, 3), f['rost'][0]) + P(keil((113, -106), (125, -90), 1.4), f['rost'][1]) + P(rau(L([(4, -62), (9, -70), (13, -66), (15, -56), (2, -57)]), 0.6, 3), f['rost'][0])
    o += P(keil((52, -113), (60, -108.6), 1.8, 0.2) + keil((56, -115.4), (63, -112), 1.1, 0.1), ct) + ''.join(_schraube(x, y, f, 1.9) for x, y in ((8.6, -74), (17, -94), (35, -109), (84, -114)))
    # Rückleuchte
    return o + form(rund([(124, -100), (131, -98), (134, -90), (129, -86), (124, -90)], True), f['glut'][0], 1.6) + P(keil((127, -97), (131, -91), 1.2), f['glut'][2])


@_eigener_wurf(41)
def traktor(p):
    """Traktor in Fahrt: Rauch, Flamme, Räder, Rütteln und Dreck als bewegliche Teile."""
    f = _farben(p['zeit'] == 'tag')
    gummi, flanke, kante = f['gummi']
    fern = ''.join(form(L([_pol(x, -r, v - 0.11, r * 0.86), _pol(x, -r, v - 0.06, r), _pol(x, -r, v + 0.11, r), _pol(x, -r, v + 0.1, r * 0.86)]), gummi, 1.4) for x, r in ((84, 53),) for v in (i * math.tau / 18 for i in range(18)))
    fern = f'<g class="fernrad">{fern}{form(_kreis(84, -53, 48), gummi, 2)}{P(_sichel(84, -53, 46, 41, 3.4, 5.8), flanke)}{form(_kreis(84, -53, 29), f["felge"][2], 1.6)}</g>'
    fern += form(_kreis(-80, -32, 29), gummi, 1.8) + form(_kreis(-80, -32, 17), f['felge'][2], 1.4)
    aufbau = _platz(f) + _auspuff(f) + _motor(f) + _haube(f) + _kuehler(f)
    o = fern + teil('tuckern', aufbau, um=(8, -45))
    o += f'<g class="hinterrad">{_rad(*HINTEN, f, 18, 3)}</g>' + teil('tuckern', _kotfluegel(f), um=(8, -45)) + _rad(*VORN, f, 14, 2.4)
    for i, (x, y, w, h) in enumerate(((111, -17, 48, 30), (114, -13, 35, 17), (108, -15, 60, 44), (116, -10, 42, 24), (-67, -7, 30, 12), (-65, -5, 20, 7))):
        o += teil('dreck', form(rund([(x, y), (x + 3, y - 4), (x + 8, y - 2), (x + 7, y + 3), (x + 2, y + 3)], True, 9), f['erde'], 1), i * 0.17, w=w, y=-h)
    return o
