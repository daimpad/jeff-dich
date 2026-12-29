"""Nachtwiese des Muffs in fünf Ebenen je Format: python3 tools/umgebungen/nachtwiese.py

Schreibt shared/brand/umgebungen/nachtwiese/<ebene>_<format>.svg (quer 1920 × 1080, hoch 1080 × 1920). Eine Datei wird nur
angefasst, wenn sich ihre Zeichnung ändert; Herkunftsangaben (c2pa) in den Dateien bleiben sonst erhalten.
"""

import math
import sys
from pathlib import Path

WURZEL = Path(__file__).resolve().parents[2]
sys.path[:0] = [str(WURZEL / 'tools/umgebungen'), str(WURZEL / 'tools/figuren')]
from metal import MNACHT, L, P, U, bei, gelaende, keil, linie, waldsaum, wuerfeln  # noqa: E402
from muff import innen, wellig  # noqa: E402
from tusche import tusche  # noqa: E402
from zeichnen import neue_id, rund, zurueck  # noqa: E402

ZIEL = WURZEL / 'shared/brand/umgebungen/nachtwiese'
UMRISS = [(-168, -40), (-176, -112), (-138, -186), (-78, -232), (4, -240), (82, -226), (142, -178), (172, -104), (160, -36), (112, 20), (-142, 20)]
# hor: Waldrand, boden: Standlinie des Muffs, gross: Skala und Fußpunkt der bedrohlichen Form im Himmel
FORMATE = {
    'quer': dict(b=1920, h=1080, hor=700, mitte=960, boden=960, gross=(3.6, 880), groesse=1.2, wald=1.0),
    'hoch': dict(b=1080, h=1920, hor=1230, mitte=540, boden=1560, gross=(3.05, 1400), groesse=1.35, wald=1.25),
}


def muff_gross(s, x, y):
    """Umriss des Muffs, riesig und fahl zwischen Himmel und Wald."""
    wuerfeln(5)
    q = wellig([(a * s + x, b * s + y) for a, b in UMRISS], 9, 20)
    d = L(q)
    xs, ys = [a for a, _ in q], [b for _, b in q]
    hell, dunkel, k = '', '', 0
    while k < 420:
        a, b = U(min(xs), max(xs)), U(min(ys), max(ys))
        if not innen(q, a, b):
            continue
        k += 1
        l = U(40, 150)
        strich = keil((a - l / 2, b), (a + l / 2, b + U(-6, 6)), U(1.4, 3.6), U(-0.05, 0.05))
        if b < (min(ys) + max(ys)) / 2 + U(-160, 160):
            hell += strich
        else:
            dunkel += strich
    i = neue_id('f')
    innenbild = P(d, '#46524C') + P(hell, '#7E8A81', 0.75) + P(dunkel, '#1E2926', 0.8)
    return f'<clipPath id="{i}"><path d="{d}"/></clipPath><g clip-path="url(#{i})">{innenbild}</g>' + P(tusche(rund(q, True), 5, 1), '#6F7C73', 0.7)


def ebenen(b, h, hor, mitte, boden, gross, groesse, wald):
    """Ebenen von hinten nach vorn; die Reihenfolge bestimmt auch den Zufall."""
    p = MNACHT
    o = {}
    wuerfeln(65)
    w = ''
    for _ in range(int(120 * b * hor / 720000) + 40):
        x, y, l = U(-60, b), U(6, hor), U(60, 260)
        w += keil((x, y), (x + l, y + U(-10, 10)), U(0.8, 2.4), U(-0.04, 0.04))
    o['himmel'] = f'<rect width="{b}" height="{h}" fill="#0B1113"/>{P(w, p["strich"], 0.5)}'
    o['muff-gross'] = muff_gross(gross[0], mitte, gross[1])
    wuerfeln(68)
    f = linie([(-20, hor), (b * 0.27, hor - 30), (b * 0.6, hor + 4), (b + 20, hor - 40)])
    o['wald'] = waldsaum(p, f, -30, b + 30, mitte, ((0, 46 * wald, 92 * wald, 26 * wald), (26, 50 * wald, 104 * wald, 24 * wald)), None)
    kante = [(x, y - (h - 1080)) for x, y in ((-20, hor + 50), (b * 0.27, hor + 22), (b * 0.6, hor + 48), (b + 20, hor + 12))]
    o['wiese'] = bei(0, h - 1080, gelaende(kante, 1090, p['wiese'], p['wiesel'], int(260 * b * (h - hor) / 360000), (-20, b + 20)))
    s = groesse / 1.12
    q = mitte + 460 * min(1, b / 1200)
    halme = ''
    for _ in range(150):
        v = U(-1, 1)
        breite = 330 * s * math.sqrt(1 - v * v)
        x, y = mitte + U(-0.8, 0.8) * breite, boden - 6 + v * 38 * s
        halme += keil((x - U(20, 70) * s, y), (x + U(20, 70) * s, y + U(-3, 3)), U(1.4, 3.4), 0)
    kegel = ''
    for l, r, links, rechts, tief in ((40, 40, 290, 290, 24), (20, 22, 200, 210, 20)):
        fuss = f'{boden + tief * s:.0f}'
        kegel += f'<path d="M{q - l:.0f} -20L{q + r:.0f} -20L{mitte + rechts * s:.0f} {fuss}L{mitte - links * s:.0f} {fuss}Z" fill="#D8CC9E" fill-opacity=".10"/>'
    fleck = f'<ellipse cx="{mitte}" cy="{boden - 6:.0f}" rx="{340 * s:.0f}" ry="{46 * s:.0f}" fill="{gemischt(p['wiese'], '#5C6A3E', 0.55)}"/>'
    o['scheinwerfer'] = kegel + fleck + P(halme, '#B9B57E', 0.6)
    return o


def gemischt(a, b, t):
    """Deckender Ton zwischen a und b."""
    return '#' + ''.join(f'{round(int(a[i:i + 2], 16) * (1 - t) + int(b[i:i + 2], 16) * t):02X}' for i in (1, 3, 5))


def schreibe(ebene, form, inhalt, b, h):
    datei = ZIEL / f'{ebene}_{form}.svg'
    gruppe = f'<g id="{ebene}">{inhalt}</g>'
    if datei.exists() and gruppe in datei.read_text():
        return
    datei.parent.mkdir(parents=True, exist_ok=True)
    datei.write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {b} {h}">{gruppe}</svg>\n')
    print('geschrieben:', datei.relative_to(WURZEL))


if __name__ == '__main__':
    # feste Startwerte der Kennungen, damit jeder Lauf dieselben Dateien ergibt
    for start, (form, masse) in zip((39000, 41000), FORMATE.items()):
        zurueck(start)
        for ebene, inhalt in ebenen(**masse).items():
            schreibe(ebene, form, inhalt, masse['b'], masse['h'])
