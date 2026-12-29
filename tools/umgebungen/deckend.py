"""Durchscheinende Flächen in deckende, klar abgesetzte Farbtöne umrechnen (REGELN.md, Abschnitt 3).

`deckend(bild)` tastet ab, welche Form unter einer durchscheinenden Fläche liegt. Lichtschnitte und Striche bekommen einen festen
Mischton. Schatten und zarte Lichtflächen über mehreren Materialien bekommen je Material einen eigenen Ton, der direkt auf dem
Material liegt, sodass Kontur und Zeichnung darüber stehen bleiben. Die Farben müssen schon auf die Tageszeit abgestimmt sein.
Ausgenommen sind die Lichtkegel der Bühne.
"""

import math
import re
import xml.etree.ElementTree as ET
from functools import lru_cache

from bewegung import MARKE
from ebenen import kinder
from stimmung import faerben
from zeichnen import mische

STAERKE = 1.35
FORMEN = ('path', 'circle', 'ellipse', 'rect')
XLINK = '{http://www.w3.org/1999/xlink}href'
TUSCHE = 0.075
EINS = (1, 0, 0, 1, 0, 0)
ANZAHL = {'M': 2, 'L': 2, 'H': 1, 'V': 1, 'C': 6, 'S': 4, 'Q': 4, 'T': 2, 'A': 7, 'Z': 0}
_ZEICHEN = re.compile(r'([MLHVCSQTAZmlhvcsqtaz])|(-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?)')
ET.register_namespace('xlink', 'http://www.w3.org/1999/xlink')


def _mal(m, k):
    return (m[0] * k[0] + m[2] * k[1], m[1] * k[0] + m[3] * k[1], m[0] * k[2] + m[2] * k[3], m[1] * k[2] + m[3] * k[3],
            m[0] * k[4] + m[2] * k[5] + m[4], m[1] * k[4] + m[3] * k[5] + m[5])


def _punkt(m, x, y):
    return m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]


def _umkehr(m):
    d = m[0] * m[3] - m[1] * m[2]
    if abs(d) < 1e-9:
        return None
    a, b, c, e = m[3] / d, -m[1] / d, -m[2] / d, m[0] / d
    return a, b, c, e, -(a * m[4] + c * m[5]), -(b * m[4] + e * m[5])


@lru_cache(4096)
def _lage(text):
    m = EINS
    for name, werte in re.findall(r'(\w+)\(([^)]*)\)', text or ''):
        w = [float(v) for v in re.findall(r'-?[\d.]+(?:e-?\d+)?', werte)]
        if name == 'translate':
            k = (1, 0, 0, 1, w[0], w[1] if len(w) > 1 else 0)
        elif name == 'scale':
            k = (w[0], 0, 0, w[-1], 0, 0)
        elif name == 'rotate':
            c, s = math.cos(math.radians(w[0])), math.sin(math.radians(w[0]))
            k = (c, s, -s, c, 0, 0)
            if len(w) > 2:
                k = _mal(_mal((1, 0, 0, 1, w[1], w[2]), k), (1, 0, 0, 1, -w[1], -w[2]))
        elif name in ('skewX', 'skewY'):
            s = math.tan(math.radians(w[0]))
            k = (1, 0, s, 1, 0, 0) if name == 'skewX' else (1, s, 0, 1, 0, 0)
        else:
            k = tuple(w)
        m = _mal(m, k)
    return m


def _bogen(x0, y0, rx, ry, phi, gross, dreh, x, y):
    """Punkte auf einem Ellipsenbogen (Umrechnung nach SVG-Anhang F.6)."""
    if not rx or not ry or (x0, y0) == (x, y):
        return [(x, y)]
    c, s = math.cos(math.radians(phi)), math.sin(math.radians(phi))
    u, v = c * (x0 - x) / 2 + s * (y0 - y) / 2, -s * (x0 - x) / 2 + c * (y0 - y) / 2
    rx, ry = abs(rx), abs(ry)
    q = (u / rx) ** 2 + (v / ry) ** 2
    if q > 1:
        rx, ry, q = rx * math.sqrt(q), ry * math.sqrt(q), 1
    k = math.sqrt(max(0, 1 / q - 1)) * (-1 if gross == dreh else 1)
    a, b = k * rx * v / ry, -k * ry * u / rx
    mx, my = c * a - s * b + (x0 + x) / 2, s * a + c * b + (y0 + y) / 2
    t0, t1 = math.atan2((v - b) / ry, (u - a) / rx), math.atan2((-v - b) / ry, (-u - a) / rx)
    d = t1 - t0
    if dreh and d < 0:
        d += math.tau
    elif not dreh and d > 0:
        d -= math.tau
    return [(mx + c * rx * math.cos(t) - s * ry * math.sin(t), my + s * rx * math.cos(t) + c * ry * math.sin(t))
            for t in (t0 + d * i / 10 for i in range(1, 11))]


@lru_cache(None)
def _umriss(d):
    """Pfad als Liste von Vielecken."""
    alle, pts, werte, befehl = [], [], [], None
    x = y = sx = sy = kx = ky = 0
    for b, zahl in _ZEICHEN.findall(d):
        if b:
            befehl, werte = b, []
            if b in 'Zz':
                x, y = sx, sy
                if len(pts) > 2:
                    alle.append(pts)
                pts = [(x, y)]
            continue
        werte.append(float(zahl))
        g = befehl.upper()
        if len(werte) < ANZAHL[g]:
            continue
        w, werte = werte, []
        if befehl.islower():
            if g == 'A':
                w[5:] = w[5] + x, w[6] + y
            elif g == 'V':
                w[0] += y
            else:
                w = [v + (y if i % 2 else x) for i, v in enumerate(w)]
        if g == 'M':
            if len(pts) > 2:
                alle.append(pts)
            x, y = sx, sy = w
            pts = [(x, y)]
            befehl = 'l' if befehl == 'm' else 'L'
            continue
        if g in 'LHV':
            x, y = (w[0], y) if g == 'H' else (x, w[0]) if g == 'V' else w
            pts.append((x, y))
        elif g in 'QTCS':
            if g == 'T':
                w = [2 * x - kx, 2 * y - ky, *w]
            elif g == 'S':
                w = [2 * x - kx, 2 * y - ky, *w]
            if g in 'QT':
                a, b_, c, e = w
                pts += [((1 - t) ** 2 * x + 2 * t * (1 - t) * a + t * t * c, (1 - t) ** 2 * y + 2 * t * (1 - t) * b_ + t * t * e) for t in (0.25, 0.5, 0.75, 1)]
            else:
                a, b_, c, e, f, h = w
                pts += [((1 - t) ** 3 * x + 3 * t * (1 - t) ** 2 * a + 3 * t * t * (1 - t) * c + t ** 3 * f,
                         (1 - t) ** 3 * y + 3 * t * (1 - t) ** 2 * b_ + 3 * t * t * (1 - t) * e + t ** 3 * h) for t in (0.2, 0.4, 0.6, 0.8, 1)]
            kx, ky = w[-4:-2]
            x, y = w[-2:]
            continue
        else:
            pts += _bogen(x, y, *w)
            x, y = w[-2:]
        kx, ky = x, y
    if len(pts) > 2:
        alle.append(pts)
    return alle


def _vielecke(e):
    w = lambda k, sonst=0: float(e.get(k, sonst))  # noqa: E731
    if e.tag == 'path':
        return _umriss(e.get('d', ''))
    if e.tag == 'rect':
        x, y, b, h = w('x'), w('y'), w('width'), w('height')
        return [[(x, y), (x + b, y), (x + b, y + h), (x, y + h)]]
    rx, ry = (w('r'), w('r')) if e.tag == 'circle' else (w('rx'), w('ry'))
    return [[(w('cx') + math.cos(i * math.tau / 24) * rx, w('cy') + math.sin(i * math.tau / 24) * ry) for i in range(24)]]


class Form:
    """Gezeichnete Form an ihrem Platz im Bild; ausschnitte = Formen der Ausschnitte, in denen sie liegt."""

    def __init__(self, e, m, eltern, ausschnitte, fest, farbe):
        self.e, self.m, self.eltern, self.ausschnitte, self.fest, self.farbe = e, m, eltern, ausschnitte, fest, farbe
        self.teile = []
        for q in _vielecke(e):
            q = [_punkt(m, x, y) for x, y in q]
            xs, ys = [p[0] for p in q], [p[1] for p in q]
            self.teile.append((min(xs), min(ys), max(xs), max(ys), q))
        t = self.teile
        self.box = (min(a[0] for a in t), min(a[1] for a in t), max(a[2] for a in t), max(a[3] for a in t)) if t else (0, 0, -1, -1)
        self.durch = 0 <= _wert(e) < 1
        self.gerade = e.get('fill-rule') == 'evenodd' or e.get('clip-rule') == 'evenodd'

    def in_form(self, x, y):
        a = self.box
        if x < a[0] or y < a[1] or x > a[2] or y > a[3]:
            return False
        w = 0
        for x0, y0, x1, y1, q in self.teile:
            if x < x0 or y < y0 or x > x1 or y > y1:
                continue
            ax, ay = q[-1]
            for bx, by in q:
                if (ay <= y) != (by <= y) and ax + (y - ay) * (bx - ax) / (by - ay) > x:
                    w += 1 if by > ay else -1
                ax, ay = bx, by
        return bool(w % 2 if self.gerade else w)

    def trifft(self, x, y):
        return self.in_form(x, y) and all(any(f.in_form(x, y) for f in a) for a in self.ausschnitte)

    def punkte(self):
        """Stichproben im Inneren: Mitten der einzelnen Striche, bei wenigen großen Flächen ein Raster."""
        o = []
        if len(self.teile) > 8:
            schritt = max(1, len(self.teile) // 90)
            for *_, q in self.teile[::schritt]:
                o.append((sum(p[0] for p in q) / len(q), sum(p[1] for p in q) / len(q)))
        else:
            x0, y0, x1, y1 = self.box
            for i in range(18):
                for j in range(18):
                    o.append((x0 + (x1 - x0) * (i + 0.5) / 18, y0 + (y1 - y0) * (j + 0.5) / 18))
            # Schmale Formen fallen durch das Raster
            if sum(self.in_form(*p) for p in o) < 12:
                for *_, q in self.teile:
                    k = len(q)
                    o += [((q[i][0] + q[-1 - i][0]) / 2, (q[i][1] + q[-1 - i][1]) / 2) for i in range(k // 2)]
        return [p for p in o if self.trifft(*p)]


def _hell(f):
    return sum(int(f[i:i + 2], 16) * g for i, g in ((1, 0.3), (3, 0.59), (5, 0.11))) / 255


def _farbe(f):
    f = (f or '').replace('fertig:', '')
    if re.fullmatch('#[0-9A-Fa-f]{3}', f):
        f = '#' + ''.join(c * 2 for c in f[1:])
    return f if re.fullmatch('#[0-9A-Fa-f]{6}', f) else None


def _wert(e):
    return float(e.get('opacity', 1)) * float(e.get('fill-opacity', 1))


def _buehnenlicht(e):
    return e.get('id') in ('lichtkegel', 'licht') or e.get('data-teil') == 'strahl' or 'licht' in e.get('class', '').split()


def _gruppen(wurzel):
    """Deckkraft ganzer Gruppen: Tücher werden deckend, schwache Gruppen geben ihren Wert an die Formen weiter."""
    for g in wurzel.iter('g'):
        w = float(g.get('opacity', 0))
        if not 0 < w < 1 or g.get('class') or _buehnenlicht(g):
            continue
        del g.attrib['opacity']
        if w < 0.7:
            for e in g.iter():
                if e.tag in FORMEN and e.get('fill') != 'none':
                    e.set('fill-opacity', f'{w * float(e.get("fill-opacity", 1)):g}')


def _sammeln(wurzel):
    """Alle Formen in Zeichenreihenfolge."""
    ids = {e.get('id'): e for e in wurzel.iter() if e.get('id')}
    formen = []

    def ausschnitt(name, m):
        c = ids.get(name)
        return [Form(e, _mal(m, _lage(e.get('transform'))), c, (), True, None) for e in c if e.tag in FORMEN] if c is not None else []

    def lauf(e, m, clips, fest, licht, fuell):
        for k in e:
            if k.tag in ('clipPath', 'defs', 'style', 'mask', 'title'):
                continue
            mk = _mal(m, _lage(k.get('transform')))
            c = clips
            if k.get('clip-path'):
                c = (*clips, ausschnitt(k.get('clip-path')[5:-1], mk))
            f = k.get('fill', fuell)
            if k.tag in FORMEN:
                if f != 'none':
                    formen.append((Form(k, mk, e, c, fest, _farbe(f)), licht))
            elif k.tag == 'use':
                ziel = ids.get((k.get(XLINK) or k.get('href') or '#')[1:])
                if ziel is not None:
                    huelle = ET.Element('g')
                    huelle.append(ziel)
                    lauf(huelle, _mal(mk, (1, 0, 0, 1, float(k.get('x', 0)), float(k.get('y', 0)))), c, False, licht, f)
            else:
                lauf(k, mk, c, fest, licht or _buehnenlicht(k), f)
    lauf(wurzel, EINS, (), True, False, '#000000')
    return formen


def gemeinsam(teile, zeit):
    """Teile eines Bildes zusammen umrechnen, damit jede Fläche ihren Untergrund findet; die Farben sind danach abgestimmt."""
    fertig = deckend(faerben(''.join(f'<g>{t}</g>' for t in teile), zeit))
    return [t[3:-4] if t.startswith('<g>') else '' for t in kinder(fertig)]


def deckend(bild):
    if not re.search(r'opacity="0?\.\d', bild):
        return bild
    wurzel = ET.fromstring(f'<svg xmlns:xlink="http://www.w3.org/1999/xlink">{bild}</svg>')
    _gruppen(wurzel)
    for e in wurzel.iter():
        e.attrib.pop('stroke-opacity', None)
    formen = _sammeln(wurzel)
    erledigt, einsaetze, weg = set(), [], []
    for nr, (f, licht) in enumerate(formen):
        e = f.e
        w = _wert(e)
        if licht or not 0 < w < 1 or id(e) in erledigt or not f.farbe:
            continue
        erledigt.add(id(e))
        treffer = {}
        pts = f.punkte()
        for x, y in pts:
            for u, _ in reversed(formen[:nr]):
                if u.farbe and u.e is not e and not u.durch and u.trifft(x, y):
                    treffer[id(u)] = (treffer.get(id(u), (0,))[0] + 1, u)
                    break
        klar = {k: v for k, v in e.attrib.items() if k not in ('opacity', 'fill-opacity')}
        e.attrib.clear()
        e.attrib.update(klar)
        rang = sorted(treffer.values(), key=lambda t: -t[0])
        summe = sum(k for k, _ in rang)
        if not summe:
            continue
        dunkel = _hell(f.farbe) < 0.12
        t = min(0.62 if dunkel else 0.92, w * STAERKE)
        # Kontur ist keine Fläche: für den Ton zählt das größte Material, das heller ist als Tusche
        material = [(k, u) for k, u in rang if _hell(u.farbe) > TUSCHE]
        einzeln = (not dunkel and w >= 0.25) or not material or rang[0][0] / summe > 0.88 or len(f.teile) > 8 or not f.fest
        if einzeln:
            e.set('fill', mische((material or rang)[0][1].farbe, f.farbe, t))
            continue
        weg.append((f.eltern, e))
        for k, u in material:
            if k / summe >= 0.03 and u.fest:
                einsaetze.append((u, f, mische(u.farbe, f.farbe, t)))
    for eltern, e in weg:
        eltern.remove(e)
    dahinter = {}
    for i, (u, f, ton) in enumerate(einsaetze):
        r = _umkehr(u.m)
        if not r:
            continue
        g = ET.Element('g', {'clip-path': f'url(#clip-t{i})'})
        c = ET.SubElement(g, 'clipPath', {'id': f'clip-t{i}'})
        if u.e.get('transform'):
            g.set('transform', u.e.get('transform'))
        ET.SubElement(c, u.e.tag, {k: v for k, v in u.e.attrib.items() if k in ('d', 'x', 'y', 'width', 'height', 'cx', 'cy', 'r', 'rx', 'ry', 'clip-rule')})
        s = ET.SubElement(g, f.e.tag, {k: v for k, v in f.e.attrib.items() if k not in ('id', 'transform', 'clip-path')})
        s.set('fill', ton)
        m = _mal(r, f.m)
        if any(abs(a - b) > 1e-4 for a, b in zip(m, EINS)):
            s.set('transform', 'matrix(' + ' '.join(f'{v:.4f}'.rstrip('0').rstrip('.') for v in m) + ')')
        nach = dahinter.get(id(u.e), u.e)
        kinder = list(u.eltern)
        if nach in kinder:
            u.eltern.insert(kinder.index(nach) + 1, g)
            dahinter[id(u.e)] = g
    text = ET.tostring(wurzel, encoding='unicode', short_empty_elements=True).replace(' />', '/>').replace(MARKE.replace('></style>', '/>'), MARKE)
    return text[text.index('>') + 1:text.rindex('</svg>')] if text.endswith('</svg>') else ''
