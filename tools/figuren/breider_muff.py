"""De breide Muff: groß, dick und träge, das Gegenstück zum kleinen Muff. Blickwinkel, Ausdrücke, Mundformen, Tag und Nacht.

    python3 tools/figuren/breider_muff.py    schreibt shared/brand/figuren/breider-muff/ (Nacht) und .../breider-muff/tag/

Technik, Farben und Augen kommen aus muff.py. Eigen sind Körper, Speckfalten, Münder und das, was im Fell hängt.
Gleicher Maßstab wie muff.py: Mit gleichem Faktor eingesetzt stimmt das Größenverhältnis der beiden.
"""

import math

import muff as m
from metal import K, L, P, U, keil, wuerfeln
from muff import F, FARBEN, auge, lippe
from tusche import tusche
from zeichnen import neue_id, rund, zurueck

ZIEL = m.WURZEL / 'shared/brand/figuren/breider-muff'
BOX = (-450, -400, 900, 440)
MASSE = dict(RX=352, RY=172, RZ=238, CY=-158)
MOOS = {'nacht': ('#3F5238', '#5C7349', '#7E9560'), 'tag': ('#5B6E45', '#7D9259', '#A2B476')}
SOCKE = {'nacht': ('#3D6660', '#C9C7B6', '#8F8E80'), 'tag': ('#4E827A', '#EAE3D0', '#B3AC9B')}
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

    def haften(s, x, y, inhalt, dreh=0, hinten=False):
        """Gegenstände bleiben in Form und werden zur Seite hin nur schmaler."""
        t = s.tiefe(x, y, hinten)
        if t < 0.2:
            return ''
        a, b = s.f(x, y, hinten)
        return f'<g transform="translate({a:.1f} {b:.1f}) rotate({dreh + 26 * a / s.w:.1f}) scale({min(1, 0.55 + 0.6 * t):.2f} 1)">{inhalt}</g>'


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
    o = P(tusche(rund(k, True), 4, 1), K) + P(L(k), dunkel)
    o += P(rund([(-b * 0.7, -4), (-b * 0.4, -8), (0, -14), (b * 0.5, -10), (b * 0.8, -3), (b * 0.3, 1), (-b * 0.3, 1)], True), mittel)
    halme = ''
    for _ in range(int(b * 0.8)):
        x, y = U(-b * 0.85, b * 0.85), U(-10, 7)
        halme += keil((x, y), (x + U(-3, 3), y - U(5, 11)), U(1.4, 2.4), U(-0.2, 0.2))
    return o + P(halme, hell)


def socke():
    """Weiße Tennissocke mit zwei Ringeln."""
    streifen, creme, tief = farbe['socke']
    form = [(-17, -56), (0, -59), (17, -56), (17, -20), (19, 4), (36, 14), (50, 26), (46, 41), (28, 46), (4, 38), (-15, 24), (-19, 4), (-16, -22)]
    i = neue_id('s')
    d = rund(form, True)
    o = f'<clipPath id="{i}"><path d="{d}"/></clipPath>' + P(tusche(d, 7, 1), K) + P(d, creme) + f'<g clip-path="url(#{i})">'
    o += P(rund([(-22, -60), (-9, -58), (-9, -10), (-6, 12), (8, 28), (30, 37), (48, 36), (40, 60), (-34, 36)], True), tief)
    for y in (-43, -30):
        o += P(rund([(-26, y), (0, y + 3), (26, y), (26, y + 6), (0, y + 9), (-26, y + 6)], True), streifen)
    return o + '</g>' + P(tusche(d, 2.6, 1), K) + P(keil((14, 6), (0, 17), 2.4, 0.2), K)


# --- Gesicht: schwere Lider, darunter ein breiter, schlaffer Mund ----------------------------

def haengt(tiefe=0, offen=0, breit=92):
    """Breiter Mund mit hängender Unterlippe; offen = Höhe der Öffnung."""
    ob = [(-breit, 5), (-breit * 0.55, -3), (0, -6), (breit * 0.55, -3), (breit, 6)]
    if not offen:
        o = P(tusche(rund([(x, y + tiefe * (abs(x) / breit) ** 2) for x, y in ob]), 5.6, 1), K)
        return o + P(keil((-breit * 0.42, 14), (breit * 0.42, 15), 3.4, 0.14), F['tief'])
    return lippe(ob, [(-breit * 0.94, 8), (-breit * 0.6, offen * 0.8), (0, offen), (breit * 0.6, offen * 0.8), (breit * 0.94, 9)], 4)


MUND = {
    'zu': lambda: haengt(),
    'a': lambda: haengt(offen=38, breit=74),
    'o': lambda: lippe([(-26, -8), (-12, -19), (12, -19), (26, -8)], [(-26, 8), (-12, 22), (12, 22), (26, 8)], 4),
    'u': lambda: lippe([(-17, -5), (-8, -12), (8, -12), (17, -5)], [(-17, 5), (-8, 13), (8, 13), (17, 5)], 4, False),
    'e': lambda: haengt(offen=18, breit=80),
    'm': lambda: haengt(tiefe=3, breit=72),
    'schmollt': lambda: haengt(tiefe=19, breit=82),
    'grinst': lambda: haengt(tiefe=-22, breit=100),
    'schief': lambda: P(tusche(rund([(-60, 8), (-24, 0), (18, 0), (62, 12)]), 5.6, 1), K) + P(keil((-22, 14), (30, 17), 3.4, 0.14), F['tief']),
    'gaehnt': lambda: lippe([(-46, -14), (-24, -34), (24, -34), (46, -14)], [(-50, 18), (-28, 40), (28, 40), (50, 18)], 4.4),
}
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
}


def gesicht(b, ausdruck, mund=None):
    li, re, mu = AUSDRUCK[ausdruck]
    mu = mund or mu
    gross = lambda a, s: f'<g transform="scale(1.35)">{auge(**a, seite=s)}</g>'
    hoch = 16 if mu == 'gaehnt' else 0
    o = b.auf(-52, -196 - hoch, f'<g data-teil="auge-links">{gross(li, -1)}</g>') + b.auf(52, -194 - hoch, f'<g data-teil="auge-rechts">{gross(re, 1)}</g>')
    o += b.auf(2, -124 - hoch * 0.6, f'<g data-teil="mund" data-mund="{mu}">{MUND[mu]()}</g>')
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
    o += b.haften(212, -236, socke(), -44) + b.haften(-150, -150, f'<g transform="scale(1.3)">{m.kronkorken()}</g>', 0, True)
    c = math.cos(b.g)
    vorn = m.faden([(-300 * c, -40), (-352 * c, -8), (-396 * c, -18), (-420 * c, 2)], 'grau', 2.4) if abs(c) > 0.6 else ''
    return f'<g data-teil="koerper">{o}</g>{"" if ansicht == "hinten" else gesicht(b, ausdruck, mund)}<g data-teil="faden">{vorn}</g>'


def bilder():
    alle = {f'{a}_{v}': (v, a) for a in AUSDRUCK for v in ANSICHT if v != 'hinten'} | {'hinten': ('hinten',)}
    return alle | {f'mund_{k}': ('vorn', 'gelangweilt', k) for k in ('zu', 'a', 'e', 'o', 'u', 'm')}


def baue():
    for zeit, ordner in (('nacht', ZIEL), ('tag', ZIEL / 'tag')):
        F.update(FARBEN[zeit])
        farbe.update(moos=MOOS[zeit], socke=SOCKE[zeit])
        ordner.mkdir(parents=True, exist_ok=True)
        for i, (name, angaben) in enumerate(bilder().items(), 1):
            zurueck(i * 1000)
            (ordner / f'{name}.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{" ".join(map(str, BOX))}">{breider_muff(*angaben)}</svg>\n')
    return len(bilder())


if __name__ == '__main__':
    print(baue(), 'Bilder je Tageszeit')
