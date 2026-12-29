"""Freihand-Formen: leicht gebogene Kanten und weiche Ecken statt Lineal und Zirkel.

Der Versatz hängt nur von den Koordinaten ab, das Ergebnis bleibt also reproduzierbar.
"""

import json
import math
import re
from pathlib import Path

from zeichnen import LINIE, lw, maske, n, pfad, pt

GLYPHEN = json.loads((Path(__file__).parent / 'alata-glyphen.json').read_text())


def _rauschen(*w):
    """Pseudozufall in -1..1 aus Koordinaten."""
    s = math.sin(sum(v * f for v, f in zip(w, (12.9898, 78.233, 37.719, 4.581)))) * 43758.5453
    return (s - math.floor(s)) * 2 - 1


def _bogen(a, b, amp):
    """Kontrollpunkt einer leicht durchhängenden Kante; Richtung a-b und b-a biegen gleich."""
    if (a[0], a[1]) > (b[0], b[1]):
        a, b = b, a
    q = math.dist(a, b) or 1
    v = _rauschen(*a, *b) * min(amp, q * 0.03)
    t = 0.5 + _rauschen(b[1], a[0]) * 0.15
    return (a[0] + (b[0] - a[0]) * t - (b[1] - a[1]) / q * v, a[1] + (b[1] - a[1]) * t + (b[0] - a[0]) / q * v)


def eck_d(pts, r=5, amp=5):
    """Geschlossenes Vieleck mit runden Ecken und lebendigen Kanten."""
    m, d = len(pts), ''
    for i in range(m):
        a, b, c = pts[i - 1], pts[i], pts[(i + 1) % m]
        ab, bc = math.dist(a, b) or 1, math.dist(b, c) or 1
        ra, rc = min(r, ab * 0.4), min(r, bc * 0.4)
        ein = (b[0] + (a[0] - b[0]) * ra / ab, b[1] + (a[1] - b[1]) * ra / ab)
        aus = (b[0] + (c[0] - b[0]) * rc / bc, b[1] + (c[1] - b[1]) * rc / bc)
        d += (f'M{pt(ein)}' if i == 0 else f'Q{pt(_bogen(a, b, amp))} {pt(ein)}') + f'Q{pt(b)} {pt(aus)}'
    a, b = pts[-2], pts[-1]
    ab = math.dist(pts[-1], pts[0]) or 1
    ra = min(r, ab * 0.4)
    ende = (pts[0][0] + (b[0] - pts[0][0]) * ra / ab, pts[0][1] + (b[1] - pts[0][1]) * ra / ab)
    return d + f'Q{pt(_bogen(b, pts[0], amp))} {pt(ende)}Z'


def eck(pts, fuell='none', k=1.0, r=5, amp=5, schatten=None, **kw):
    """Vieleck; schatten = Liste (Punkte, Farbe), wird auf die Form begrenzt."""
    d = eck_d(pts, r, amp)
    if not schatten:
        return pfad(d, fuell, k, **kw)
    innen = ''.join(pfad(eck_d(q, 2, amp), f, 0) for q, f in schatten)
    return pfad(d, fuell, 0) + maske(d, innen) + pfad(d, 'none', k)


def kasten(x, y, b, h, fuell='none', k=1.0, r=5, amp=5, **kw):
    return eck([(x, y), (x + b, y), (x + b, y + h), (x, y + h)], fuell, k, r, amp, **kw)


def strich(pts, k=1.0, linie=LINIE, amp=4):
    d = 'M' + pt(pts[0])
    for a, b in zip(pts, pts[1:]):
        d += f'Q{pt(_bogen(a, b, amp))} {pt(b)}'
    return pfad(d, 'none', k, linie=linie)


def stab(pts, dicke, farbe, k=1.0, amp=4):
    """Rohr, Seil oder Ast: farbiger Strich mit Kontur; dicke in Einheiten der Zeichnung."""
    w = lw(k)
    d = 'M' + pt(pts[0]) + ''.join(f'Q{pt(_bogen(a, b, amp))} {pt(b)}' for a, b in zip(pts, pts[1:]))
    return (f'<path fill="none" stroke="{LINIE}" stroke-width="{n(dicke + 2 * w)}" d="{d}"/>'
            f'<path fill="none" stroke="{farbe}" stroke-width="{n(dicke)}" d="{d}"/>')


def bogen_d(x, y, b, h, amp=0.0):
    """Tor- oder Fensterform mit rundem Kopf; x/y = oben links."""
    r = b / 2
    return f'M{n(x)} {n(y + h)}L{n(x + amp)} {n(y + r)}C{n(x + amp)} {n(y + r * 0.4)} {n(x + r * 0.42)} {n(y)} {n(x + r)} {n(y)}' \
           f'C{n(x + r * 1.6)} {n(y)} {n(x + b)} {n(y + r * 0.45)} {n(x + b)} {n(y + r)}L{n(x + b - amp)} {n(y + h)}Z'


def schrift(text, x, y, g, fuell, w=0.0, weite=0.02):
    """Alata als Pfade (keine Schriftdatei nötig), mittig auf x, Grundlinie y, Schriftgröße g."""
    s = g / GLYPHEN['_upm']
    zug = weite * GLYPHEN['_upm']
    breite = sum(GLYPHEN[c][0] + zug for c in text) - zug
    o, cx = '', -breite / 2
    for c in text:
        if GLYPHEN[c][1]:
            o += f'<path transform="translate({cx:.0f} 0)" d="{GLYPHEN[c][1]}"/>'
        cx += GLYPHEN[c][0] + zug
    dreh = f' rotate({n(w)})' if w else ''
    return f'<g fill="{fuell}" transform="translate({n(x)} {n(y)}){dreh} scale({s:.4f} {-s:.4f})">{o}</g>'


def malschrift(text, ecken, fuell, rand=0.12, wild=1.0, weite=0.03, dick=0.0):
    """Von Hand gemalte Schrift, in ein Viereck eingepasst (ecken: links unten, rechts unten, rechts oben, links oben).

    Die Buchstaben tanzen leicht und folgen der Neigung des Schildes. Ein einziger Pfad ohne `transform`,
    damit `krumm.py` Schild und Schrift gemeinsam biegt; `data-fein` hält dort mehr Nachkommastellen. `dick` verstärkt die Striche.
    """
    upm = GLYPHEN['_upm']
    zug = weite * upm
    lauf = sum(GLYPHEN[c][0] + zug for c in text) - zug
    tief = 0.22 * upm if any(c in 'gjpqy' for c in text) else 0
    hoch = 0.74 * upm
    lu, ru, ro, lo = ecken
    b, h = (math.dist(lu, ru) + math.dist(lo, ro)) / 2, (math.dist(lu, lo) + math.dist(ru, ro)) / 2
    luft = rand * h
    s = min((b - 2 * luft) / lauf, (h - 2 * luft) / (hoch + tief))

    def lage(x, y):
        u, v = 0.5 + (x - lauf / 2) * s / b, 0.5 + (y - (hoch - tief) / 2) * s / h
        return [(1 - v) * ((1 - u) * lu[i] + u * ru[i]) + v * ((1 - u) * lo[i] + u * ro[i]) for i in (0, 1)]
    d, cx = '', 0
    for j, c in enumerate(text):
        w, pfad_c = GLYPHEN[c][:2]
        r = [_rauschen(j + 1, ord(c), k) * wild for k in range(4)]
        dreh, gr, auf, eng = r[0] * 0.05, 1 + r[1] * 0.05, r[2] * 0.022 * upm, 1 + r[3] * 0.05
        x = y = 0.0

        def punkt(px, py):
            wx, wy = (math.sin(q / upm * 5.5 + r[k] * 3) * 0.014 * wild * upm for q, k in ((py, 0), (px, 1)))
            qx, qy = (px - w / 2) * eng * gr + wx, py * gr + wy
            q = lage(cx + w / 2 + qx - qy * dreh, qy + qx * dreh + auf)
            return f'{q[0]:.2f} {q[1]:.2f}'
        for b_, rest in re.findall(r'([MLHVQZ])([^MLHVQZ]*)', pfad_c):
            z = [float(v) for v in re.findall(r'-?[\d.]+', rest)]
            if b_ == 'Z':
                d += 'Z'
            elif b_ == 'H':
                for x in z:
                    d += 'L' + punkt(x, y)
            elif b_ == 'V':
                for y in z:
                    d += 'L' + punkt(x, y)
            else:
                for i in range(0, len(z), 4 if b_ == 'Q' else 2):
                    q = z[i:i + (4 if b_ == 'Q' else 2)]
                    d += ('L' if b_ == 'M' and i else b_) + ' '.join(punkt(*q[k:k + 2]) for k in range(0, len(q), 2))
                    x, y = q[-2:]
        cx += w + zug
    strich_ = f' stroke="{fuell}" stroke-width="{n(dick * 10)}" stroke-linejoin="round"' if dick else ''
    return f'<path data-fein="1" fill="{fuell}"{strich_} d="{d}"/>'
