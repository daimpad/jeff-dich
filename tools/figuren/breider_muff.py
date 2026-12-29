"""De breide Muff: groß, dick und träge, das Gegenstück zum kleinen Muff. Blickwinkel, Ausdrücke, Mundformen, Tag und Nacht.

    python3 tools/figuren/breider_muff.py    schreibt shared/brand/figuren/breider-muff/ (Nacht) und .../breider-muff/tag/

Technik und Augen kommen aus muff.py. Eigen sind Fellfarbe, Körper, Speckfalten, Münder, Sabber und das, was im Fell hängt.
Gleicher Maßstab wie muff.py: Mit gleichem Faktor eingesetzt stimmt das Größenverhältnis der beiden.
"""

import math

import muff as m
from metal import K, L, P, U, keil, wuerfeln
from muff import F, auge
from tusche import tusche
from zeichnen import neue_id, rund, zurueck

ZIEL = m.WURZEL / 'shared/brand/figuren/breider-muff'
BOX = (-450, -400, 900, 440)
MASSE = dict(RX=352, RY=172, RZ=238, CY=-158)
# Muffiges, vergilbtes Oliv wie ein alter Sofabezug. Kein reines Braun, das sähe nach Hautfarbe aus
FELL = {
    'nacht': dict(grau='#8E8752', hell='#B9B07A', matt='#706A40', tief='#565233', strich='#434029', schatten=('#777145', '#625D3A', '#4D492F'), auge='#C6BE9C', metall='#C8CCC4', blech='#7E8683'),
    'tag': dict(grau='#ABA164', hell='#D6CC92', matt='#8B834F', tief='#6D673F', strich='#585334', schatten=('#928A54', '#7B7447', '#645E3A'), auge='#E0D8B8', metall='#DAD8CC', blech='#949487'),
}
SABBER = {'nacht': ('#B9CDB4', '#EEF5E6', '#86A08A'), 'tag': ('#CFE0C6', '#FAFDF2', '#9DB69C')}
MOOS = {'nacht': ('#3F5238', '#5C7349', '#7E9560'), 'tag': ('#5B6E45', '#7D9259', '#A2B476')}
SOCKE = {'nacht': ('#3D6660', '#C9C7B6', '#8F8E80'), 'tag': ('#4E827A', '#EAE3D0', '#B3AC9B')}
# Mundhöhle, Zunge, Zungenlicht, Zahn: warm und gedämpft, damit der offene Mund kein schwarzes Loch ist
RACHEN = {'nacht': ('#2E2219', '#7C4A44', '#96605A', '#BDB387'), 'tag': ('#3A2A1E', '#A3605A', '#BF7C72', '#DDD2A4')}
farbe = {}

# Umriss im Verhältnis zur halben Breite: hängende Flanken, flacher Buckel, unten auseinandergelaufen
UMRISS = [(-0.95, -26), (-1.0, -78), (-0.93, -138), (-0.84, -176), (-0.78, -232), (-0.58, -290), (-0.28, -322), (0.06, -330), (0.38, -314), (0.63, -276), (0.78, -218), (0.86, -166), (0.97, -122), (1.02, -66), (0.94, -18), (0.62, 0), (0.1, 5), (-0.4, 3), (-0.8, -4)]
ANSICHT = {  # Gier, Nick, halbe Breite, Saat
    'vorn': (0, 0, 356, 61),
    'halb_rechts': (30, 0, 330, 62),
    'halb_links': (-34, 0, 330, 63),
    'seite_rechts': (62, 0, 276, 64),
    'seite_links': (-66, 0, 276, 65),
    'hinten': (180, 0, 356, 66),
}
# Große Speckfalten: tief durchhängend, nie als Zacke
FALTEN = [
    [(-318, -150), (-262, -112), (-196, -98), (-132, -108)],
    [(326, -142), (268, -104), (204, -92), (146, -104)],
    [(-186, -48), (-84, -26), (30, -22), (126, -30), (190, -52)],
    [(-84, -76), (-40, -62), (30, -60), (86, -78)],
]
FALTEN_HINTEN = [
    [(-300, -140), (-190, -96), (-60, -86), (40, -96)],
    [(290, -150), (220, -120), (150, -116)],
    [(-150, -236), (-40, -212), (80, -216), (160, -240)],
    [(-120, -40), (20, -24), (150, -42)],
]


def breite(y):
    """Halbe Breite des Umrisses in der Höhe y, im Verhältnis zur größten."""
    links = UMRISS[:8]
    for (x1, y1), (x2, y2) in zip(links, links[1:]):
        if y2 <= y <= y1:
            return -(x1 + (x2 - x1) * (y - y1) / (y2 - y1))
    return 0.95 if y > -26 else 0.1


class Blick(m.Blick):
    """Wie in muff.py, aber die Merkmale folgen dem Umriss statt dem Ellipsoid: oben schmal, unten breit."""

    def __init__(s, gier, nick, w):
        super().__init__(gier, nick)
        s.w, s.e = w, math.hypot(m.RX * math.cos(s.g), m.RZ * math.sin(s.g))

    def f(s, x, y, hinten=False):
        a, y = super().f(x, y, hinten)
        kugel = math.sqrt(max(0.05, 1 - ((y - m.CY) / m.RY) ** 2))
        return a * min(1.35, max(0.6, s.w * breite(y) / s.e / kugel)), y

    def haften(s, x, y, inhalt, dreh=0, hinten=False, gerade=False):
        """Gegenstände bleiben in Form und werden zur Seite hin nur schmaler."""
        t = s.tiefe(x, y, hinten)
        if t < 0.2:
            return ''
        a, b = s.f(x, y, hinten)
        return f'<g transform="translate({a:.1f} {b:.1f}) rotate({0 if gerade else dreh + 26 * a / s.w:.1f}) scale({min(1, 0.55 + 0.6 * t):.2f} 1)">{inhalt}</g>'

    def am_mund(s, x, y, dx, dy):
        """Punkt (dx, dy) eines mit `auf` geklebten Motivs im Bild, dazu die Breite, die ein Faden dort hat."""
        e, (a, b) = 4, s.f(x, y)
        u, w, v, t = s.f(x + e, y), s.f(x - e, y), s.f(x, y + e), s.f(x, y - e)
        q = (u[0] - w[0]) / 2 / e
        return a + q * dx + (v[0] - t[0]) / 2 / e * dy, b + (u[1] - w[1]) / 2 / e * dx + (v[1] - t[1]) / 2 / e * dy, min(1, 0.45 + 0.55 * q)


def leib(huelle, feld, licht, w, links, falten):
    d, i = L(huelle), neue_id('b')
    s = -1 if links else 1
    kante = [(-1.2, -230), (-0.86, -222), (-0.8, -150), (-0.66, -92), (-0.36, -46), (0.1, -26), (0.6, -34), (1.2, -70), (1.2, 40), (-1.2, 40)]
    stufen = ''
    for (dx, dy), f in zip(((34, -26), (4, -2), (-24, 17)), F['schatten']):
        stufen += P(rund([(x * w + dx, y + dy) for x, y in kante], True), f)
    t = P(d, F['grau']) + stufen + falten[0] + m.fasern(huelle, 1250, feld, licht, (14, 42), (1, 3)) + falten[1]
    return f'<clipPath id="{i}"><path d="{d}"/></clipPath>' + P(d, K) + f'<g clip-path="url(#{i})">{t}</g>' + P(tusche(rund(huelle, True), 5, 1), K)


def speck(b):
    """Falten: erst der weiche Schatten darunter, nach den Fasern die Linie mit heller Oberkante."""
    unten = oben = ''
    for liste, hinten in ((FALTEN, False), (FALTEN_HINTEN, True)):
        for pp in liste:
            for q in b.zug(pp, hinten):
                k = len(q) - 1
                bauch = [(x, y + 20 * math.sin(math.pi * j / k)) for j, (x, y) in enumerate(q)]
                unten += P(L(q + bauch[::-1]), F['schatten'][1])
                oben += P(tusche(rund(q[:: max(1, k // 8)] + [q[-1]]), 4.2, 1), K) + P(tusche(rund([(x, y - 5) for x, y in q[:: max(1, k // 8)]]), 2, 1), F['hell'])
    return unten, oben


# --- Was im Fell hängt: Moos, weil er sich nie bewegt, und eine einzelne Socke ------------

def polster(b):
    """Ein Moospolster, b = halbe Breite, unten flach, oben buckelig."""
    dunkel, mittel, hell = farbe['moos']
    kissen = [(-b, 5), (-b * 0.92, -7), (-b * 0.6, -13), (-b * 0.35, -11), (-b * 0.05, -19), (b * 0.3, -14), (b * 0.6, -15), (b * 0.95, -5), (b, 6), (b * 0.5, 11), (0, 9), (-b * 0.5, 12)]
    k = m.wellig(kissen, 1.6, 5)
    # Kontur nur oben: Unten verschwindet das Polster im Fell
    o = P(tusche(rund(kissen[:9]), 5, 1), K) + P(L(k), dunkel)
    o += P(rund([(-b * 0.7, -4), (-b * 0.4, -8), (0, -14), (b * 0.5, -10), (b * 0.8, -3), (b * 0.3, 1), (-b * 0.3, 1)], True), mittel)
    halme = ''
    for _ in range(int(b * 0.8)):
        x, y = U(-b * 0.85, b * 0.85), U(-10, 7)
        halme += keil((x, y), (x + U(-3, 3), y - U(5, 11)), U(1.4, 2.4), U(-0.2, 0.2))
    o += P(halme, hell)
    # Das Fell wächst von unten über das Polster, einzelne Triebe hängen heraus
    triebe = ''.join(keil((x, 6), (x + U(-4, 4), 6 + U(12, 26)), U(2.2, 3.4), U(-0.2, 0.2)) for x in (-b * 0.6, -b * 0.1, b * 0.45))
    return o + P(triebe, mittel) + straehnen(-b, b, 14, int(b * 0.42), hoch=(9, 19))


def straehnen(x0, x1, y, anz, hoch=(14, 26)):
    """Haarbüschel, die von y nach oben über einen Gegenstand greifen: So steckt er im Fell und klebt nicht darauf."""
    lage = {'grau': '', 'matt': ''}
    for i in range(anz):
        x = x0 + (x1 - x0) * (i + U(0.1, 0.9)) / anz
        lage['matt' if i % 3 == 2 else 'grau'] += keil((x, y + U(0, 5)), (x + U(-6, 6), y - U(*hoch)), U(3.4, 5.4), U(-0.2, 0.2))
    return ''.join(P(d, F[f]) for f, d in lage.items())


def socke():
    """Weiße Tennissocke mit zwei Ringeln. Nullpunkt = Bund: Dort hält das Fell sie fest, darunter hängt sie frei."""
    streifen, creme, tief = farbe['socke']
    form = [(-17, -56), (0, -59), (17, -56), (17, -20), (19, 4), (36, 14), (50, 26), (46, 41), (28, 46), (4, 38), (-15, 24), (-19, 4), (-16, -22)]
    i = neue_id('s')
    d = rund(form, True)
    rand = rund(form[2:] + form[:1])  # oben offen, dort greift das Fell über den Bund
    o = f'<clipPath id="{i}"><path d="{d}"/></clipPath>' + P(tusche(rand, 7, 1), K) + P(d, creme) + f'<g clip-path="url(#{i})">'
    o += P(rund([(-22, -60), (-9, -58), (-9, -10), (-6, 12), (8, 28), (30, 37), (48, 36), (40, 60), (-34, 36)], True), tief)
    for y in (-43, -30):
        o += P(rund([(-26, y), (0, y + 3), (26, y), (26, y + 6), (0, y + 9), (-26, y + 6)], True), streifen)
    o += '</g>' + P(tusche(rand, 2.6, 1), K) + P(keil((14, 6), (0, 17), 2.4, 0.2), K)
    schatten = P(rund([(x + 11, y + 9) for x, y in form], True), F['schatten'][1])
    # Oben greift das Fell von beiden Seiten über den Bund
    bueschel = ''
    for i in range(11):
        x = -21 + i * 4.2
        bueschel += P(keil((x + U(-3, 3), U(-19, -11)), (x + U(-5, 5), U(10, 24)), U(5.5, 7.5), U(-0.25, 0.25)), F[('grau', 'grau', 'hell', 'grau', 'matt')[i % 5]])
    return f'<g data-teil="socke"><g transform="translate(0 56)">{schatten}{o}</g></g>{bueschel}'


# --- Gesicht: schwere Lider, darunter ein breiter, schlaffer Mund ----------------------------

def maul(oben, unten, rand=4, zunge=True, zaehne=()):
    """Offener Mund mit Mundhöhle, Zunge und einzelnen schiefen Zähnen; zaehne = (Lage -1 bis 1, Breite, Höhe) am Oberkiefer."""
    hoehle, fleisch, glanz, zahn = farbe['rachen']
    d, i = rund(oben + unten[::-1], True), neue_id('maul')
    x0, x1 = min(a for a, _ in unten), max(a for a, _ in unten)
    y1 = max(b for _, b in unten)
    y0 = min(b for _, b in oben)
    h, w = y1 - y0, (x1 - x0) / 2
    o = ''
    if zunge:
        ruecken = [(-w * 0.72, y1 + 8), (-w * 0.62, y1 - h * 0.24), (-w * 0.26, y1 - h * 0.42), (w * 0.02, y1 - h * 0.34), (w * 0.3, y1 - h * 0.44), (w * 0.64, y1 - h * 0.22), (w * 0.72, y1 + 8)]
        o += P(rund(ruecken, True), fleisch) + P(tusche(rund(ruecken[:-1]), 2.4, 1), K)
        o += P(keil((-w * 0.44, y1 - h * 0.24), (-w * 0.12, y1 - h * 0.31), 4.4, -0.16), glanz) + P(keil((w * 0.03, y1 - h * 0.28), (w * 0.02, y1), 2.6, 0.06), hoehle)
    for lage, b, l in zaehne:
        x = lage * w
        y = min((abs(px - x), py) for px, py in oben)[1] - 7
        z = [(x - b / 2, y), (x + b / 2, y), (x + b * 0.44, y + 7 + l * 0.7), (x + b * 0.12, y + 7 + l), (x - b * 0.4, y + 7 + l * 0.84)]
        o += P(rund(z, True, 9), zahn) + P(tusche(rund(z, True, 9), 2.4, 1), K)
    o = f'<clipPath id="{i}"><path d="{d}"/></clipPath>' + P(d, hoehle) + f'<g clip-path="url(#{i})">{o}</g>' + P(tusche(d, rand + 1.2, 1), K)
    return o + P(keil((x0 * 0.55, y1 + 8), (x1 * 0.55, y1 + 8), 2.2, 0.12), F['tief'])


def haengt(tiefe=0, offen=0, breit=92):
    """Breiter Mund mit hängender Unterlippe; offen = Höhe der Öffnung."""
    ob = [(-breit, 5), (-breit * 0.55, -3), (0, -6), (breit * 0.55, -3), (breit, 6)]
    if not offen:
        o = P(tusche(rund([(x, y + tiefe * (abs(x) / breit) ** 2) for x, y in ob]), 5.6, 1), K)
        return o + P(keil((-breit * 0.42, 14), (breit * 0.42, 15), 3.4, 0.14), F['tief'])
    return maul(ob, [(-breit * 0.94, 8), (-breit * 0.6, offen * 0.8), (0, offen), (breit * 0.6, offen * 0.8), (breit * 0.94, 9)], 4, zaehne=((-0.34, 13, 11), (0.42, 10, 8)) if offen > 30 else ((-0.34, 12, 5),))


MUND = {
    'zu': lambda: haengt(),
    'a': lambda: haengt(offen=38, breit=74),
    'o': lambda: maul([(-26, -8), (-12, -19), (12, -19), (26, -8)], [(-26, 8), (-12, 22), (12, 22), (26, 8)], 4, zaehne=((-0.2, 11, 8),)),
    'u': lambda: maul([(-17, -5), (-8, -12), (8, -12), (17, -5)], [(-17, 5), (-8, 13), (8, 13), (17, 5)], 4, False),
    'e': lambda: haengt(offen=18, breit=80),
    'm': lambda: haengt(tiefe=3, breit=72),
    'schmollt': lambda: haengt(tiefe=19, breit=82),
    'grinst': lambda: haengt(tiefe=-22, breit=100),
    'schief': lambda: P(tusche(rund([(-60, 8), (-24, 0), (18, 0), (62, 12)]), 5.6, 1), K) + P(keil((-22, 14), (30, 17), 3.4, 0.14), F['tief']),
    'gaehnt': lambda: maul([(-46, -14), (-24, -34), (24, -34), (46, -14)], [(-50, 18), (-28, 40), (28, 40), (50, 18)], 4.4, zaehne=((-0.3, 14, 13), (0.44, 11, 9))),
    'schrei': lambda: maul([(-50, -8), (-34, -34), (0, -42), (34, -34), (50, -8)], [(-58, 26), (-38, 50), (0, 58), (38, 50), (58, 26)], 4.6, zaehne=((-0.26, 15, 14), (0.36, 12, 10))),
}
# Unterlippe je Mund (links nach rechts, in den Maßen des Munds): hier löst sich der Sabber, nie im Mund oder darüber
def _offen(offen, breit):
    return [(-breit * 0.94, 8), (-breit * 0.6, offen * 0.8), (0, offen), (breit * 0.6, offen * 0.8), (breit * 0.94, 9)]


def _zu(breit=92, tiefe=0):
    return [(x, y + tiefe * (abs(x) / breit) ** 2) for x, y in [(-breit, 5), (-breit * 0.55, -3), (0, -6), (breit * 0.55, -3), (breit, 6)]]


UNTERLIPPE = {
    'zu': _zu(), 'm': _zu(72, 3), 'schmollt': _zu(82, 19), 'grinst': _zu(100, -22), 'schief': [(-60, 8), (-24, 0), (18, 0), (62, 12)],
    'a': _offen(38, 74), 'e': _offen(18, 80), 'o': [(-26, 8), (-12, 22), (12, 22), (26, 8)], 'u': [(-17, 5), (-8, 13), (8, 13), (17, 5)],
    'gaehnt': [(-50, 18), (-28, 40), (28, 40), (50, 18)], 'schrei': [(-58, 26), (-38, 50), (0, 58), (38, 50), (58, 26)],
}
# Langer Faden und kurzer daneben: Abstand von der Mundmitte, Länge des langen
SABBER_AN = {
    'zu': (70, 50, 62), 'm': (54, 34, 48), 'schief': (48, 28, 58), 'grinst': (78, 58, 64), 'schmollt': (66, 46, 46), 'e': (52, 32, 56),
    'a': (46, 25, 50), 'o': (9, -9, 48), 'u': (6, -7, 44), 'gaehnt': (28, 8, 52), 'schrei': (38, 17, 50),
}


def lippe_y(mund, x):
    """Höhe der Unterlippe an der Stelle x."""
    pts = UNTERLIPPE[mund]
    for (x1, y1), (x2, y2) in zip(pts, pts[1:]):
        if x <= x2:
            return y1 + (y2 - y1) * (x - x1) / (x2 - x1)
    return pts[-1][1]


def faden(l, kurz=False):
    """Zäher Faden mit dickem Tropfen am Ende, oben breit an der Lippe; kurz = der zweite ohne eigenen Tropfen."""
    voll, glanz, tief = farbe['sabber']
    form = [(-9, -3), (0, -4), (9, -3), (6, l * 0.22), (4, l * 0.5), (5, l * 0.68), (10, l * 0.84), (9, l * 0.98), (1, l * 1.06), (-7, l * 0.98), (-8, l * 0.84), (-3, l * 0.68), (-2, l * 0.45), (-5, l * 0.2)]
    if kurz:
        form = [(-7, -3), (0, -4), (7, -3), (4, 6), (5, 14), (1, 20), (-4, 14), (-4, 6)]
    o = P(tusche(rund(form, True), 5, 1), K) + P(rund(form, True), voll)
    if kurz:
        return o
    o += P(rund([(5, l * 0.72), (9, l * 0.84), (8, l * 0.97), (1, l * 1.03), (-3, l * 1.01), (4, l * 0.92)], True), tief)
    return o + P(keil((-1, 1), (0, l * 0.5), 2.6, 0.04), glanz) + P(rund([(-5, l * 0.82), (-2, l * 0.77), (0, l * 0.83), (-2, l * 0.9), (-5, l * 0.89)], True), glanz)


def sabber(b, mund, y0, mehr=1):
    """Beide Fäden hängen senkrecht an der Unterlippe; von rechts gesehen im näheren, linken Mundwinkel."""
    lang, kurz, l = SABBER_AN[mund]
    s = -1 if math.sin(b.g) > 0.8 else 1
    o = ''
    for x, inhalt in ((kurz * s, faden(0, True)), (lang * s, faden(l * mehr))):
        a, y, w = b.am_mund(2, y0, x, lippe_y(mund, x))
        o += f'<g transform="translate({a:.1f} {y:.1f}) scale({w:.2f} 1)"><g data-teil="tropfen">{inhalt}</g></g>'
    return f'<g data-teil="sabber">{o}</g>'


AUSDRUCK = {  # linkes Auge, rechtes Auge, Mund
    'gelangweilt': (dict(offen=0.34), dict(offen=0.22), 'zu'),
    'stimmt_zu': (dict(offen=0.42, blick=(-7, 0)), dict(offen=0.34, blick=(-7, 0)), 'm'),
    'gaehnt': (dict(zu=True), dict(zu=True), 'gaehnt'),
    'beleidigt': (dict(offen=0.4, schraeg=0.2), dict(offen=0.32, schraeg=0.2), 'schmollt'),
    'meckert': (dict(offen=0.45, schraeg=0.26), dict(offen=0.4, schraeg=0.26), 'a'),
    'selbstzufrieden': (dict(offen=0.24), dict(offen=0.16), 'grinst'),
    'ertappt': (dict(offen=0.95), dict(offen=0.7), 'u'),
    'ratlos': (dict(offen=0.62, blick=(5, -5)), dict(offen=0.36, blick=(5, 0)), 'schief'),
    'eingenickt': (dict(zu=True), dict(zu=True), 'zu'),
    'panik': (dict(offen=1.22, b=50, schraeg=-0.16), dict(offen=1.12, b=46, schraeg=-0.16), 'schrei'),
}


def gesicht(b, ausdruck, mund=None):
    li, re, mu = AUSDRUCK[ausdruck]
    mu = mund or mu
    gross = lambda a, s: f'<g transform="scale(1.35)">{auge(**a, seite=s)}</g>'
    # Weit offene Münder brauchen Platz: Die Augen rücken nach oben, der Mund nach unten, damit nichts zusammenstößt
    hoch, runter = {'gaehnt': (16, -9.6), 'schrei': (34, 20)}.get(mu, (0, 0))
    if mu == 'schrei' and abs(math.sin(b.g)) > 0.8:
        hoch = 20  # höher säße das hintere Auge schon jenseits der Kante
    o = b.auf(-52, -196 - hoch, f'<g data-teil="auge-links">{gross(li, -1)}</g>') + b.auf(52, -194 - hoch, f'<g data-teil="auge-rechts">{gross(re, 1)}</g>')
    o += b.auf(2, -124 + runter, f'<g data-teil="mund" data-mund="{mu}">{MUND[mu]()}</g>')
    o += sabber(b, mu, -124 + runter, 1.45 if ausdruck == 'eingenickt' else 1)
    return f'<g data-teil="gesicht" data-ausdruck="{ausdruck}">{o}</g>'


def breider_muff(ansicht='vorn', ausdruck='gelangweilt', mund=None):
    for k, v in MASSE.items():
        setattr(m, k, v)
    gier, nick, w, saat = ANSICHT[ansicht]
    b = Blick(gier, nick, w)
    wuerfeln(saat)
    sp = -1 if ansicht == 'hinten' else 1
    pts = [(x * w * sp, y) for x, y in UMRISS][::sp]
    h = m.wellig(pts, 4.5, 11)
    # Fasern hängen nach unten und laufen zu den Seiten aus
    feld = lambda x, y: math.pi / 2 - 0.95 * (x / w) + 0.35 * math.sin(x / 60) + 0.25 * math.cos(y / 37)
    gx, gy = b.f(0, -160)
    licht = lambda x, y: 0.55 + (x * 0.3 - (y + 160) * 0.62) / 330 + 0.3 * math.exp(-(((x - gx) / 1.35) ** 2 + (y - gy) ** 2) / 78 ** 2)
    o = m.haare(h, 130, (10, 34), 0, -90)
    o += leib(h, feld, licht, w, False, speck(b))
    for x, y, gr in ((-196, -262, 30), (-138, -290, 44), (-232, -214, 19)):
        o += b.haften(x, y, polster(gr), -8)
    o += b.haften(206, -262, socke(), 0, gerade=True) + b.haften(-150, -150, f'<g transform="scale(1.3)">{m.kronkorken()}</g>', 0, True)
    c = math.cos(b.g)
    vorn = m.faden([(-300 * c, -40), (-352 * c, -8), (-396 * c, -18), (-420 * c, 2)], 'grau', 2.4) if abs(c) > 0.6 else ''
    return f'<g data-teil="koerper">{o}</g>{"" if ansicht == "hinten" else gesicht(b, ausdruck, mund)}<g data-teil="faden">{vorn}</g>'


def bilder():
    von = lambda namen: {f'{a}_{v}': (v, a) for a in namen for v in ANSICHT if v != 'hinten'}
    alle = von([a for a in AUSDRUCK if a != 'panik']) | {'hinten': ('hinten',)}
    # Panik kam später dazu und steht am Ende, damit die übrigen Bilder ihren Startwert behalten
    return alle | {f'mund_{k}': ('vorn', 'gelangweilt', k) for k in ('zu', 'a', 'e', 'o', 'u', 'm')} | von(['panik'])


def baue():
    for zeit, ordner in (('nacht', ZIEL), ('tag', ZIEL / 'tag')):
        F.update(FELL[zeit])
        farbe.update(moos=MOOS[zeit], socke=SOCKE[zeit], sabber=SABBER[zeit], rachen=RACHEN[zeit])
        ordner.mkdir(parents=True, exist_ok=True)
        for i, (name, angaben) in enumerate(bilder().items(), 1):
            zurueck(i * 1000)
            (ordner / f'{name}.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{" ".join(map(str, BOX))}">{breider_muff(*angaben)}</svg>\n')
    return len(bilder())


if __name__ == '__main__':
    print(baue(), 'Bilder je Tageszeit')
