"""Szene in ruhende und bewegte Ebenen teilen, damit der Browser je Bild nur das Nötigste neu zeichnet.

`schichten(bild)` liefert die Ebenen von hinten nach vorn als [(bewegt, inhalt)]. Übereinander ergeben sie genau das Bild.
"""

import re

from bewegung import BEWEGUNGEN, benutzt

# Kleinere ruhende Stücke zwischen zwei bewegten bleiben bei den bewegten, sonst entstehen zu viele Ebenen
KLEIN = 45_000
MARKE = re.compile(r'<(/?)([\w:]+)[^>]*?(/?)>')


def kinder(text):
    """Oberste Elemente eines SVG-Texts."""
    o, tief, start = [], 0, 0
    for m in MARKE.finditer(text):
        if not tief and not m[1]:
            start = m.start()
        tief += -1 if m[1] else not m[3]
        if not tief:
            o.append(text[start:m.end()])
    return o


def _teilbar(kopf):
    """Nur reine Ordnungsgruppen lassen sich auftrennen, ohne dass sich das Bild ändert."""
    if not kopf.startswith('<g') or re.search(r'\s(opacity|clip-path|mask|filter|style)=', kopf):
        return False
    klasse = re.search(r'class="([^"]+)"', kopf)
    return not (klasse and set(klasse[1].split()) & BEWEGUNGEN.keys())


def _stuecke(text):
    for k in kinder(text):
        kopf = MARKE.match(k)[0]
        if benutzt(k) and _teilbar(kopf):
            for bewegt, inhalt in _stuecke(k[len(kopf):-4]):
                yield bewegt, (kopf, inhalt)
        else:
            yield bool(benutzt(k)), k


def _text(stuecke):
    """Stücke wieder zusammensetzen; benachbarte mit derselben Hülle kommen in eine Gruppe."""
    o, i = '', 0
    while i < len(stuecke):
        if isinstance(stuecke[i], str):
            o += stuecke[i]
            i += 1
            continue
        kopf, innen = stuecke[i][0], []
        while i < len(stuecke) and not isinstance(stuecke[i], str) and stuecke[i][0] == kopf:
            innen.append(stuecke[i][1])
            i += 1
        o += kopf + _text(innen) + '</g>'
    return o


def _laenge(stueck):
    return len(stueck) if isinstance(stueck, str) else _laenge(stueck[1])


def schichten(bild, klein=KLEIN):
    laeufe = []
    for bewegt, s in _stuecke(bild):
        if laeufe and laeufe[-1][0] == bewegt:
            laeufe[-1][1].append(s)
        else:
            laeufe.append([bewegt, [s]])
    o = []
    for i, (bewegt, s) in enumerate(laeufe):
        zwischen = 0 < i < len(laeufe) - 1 or i == len(laeufe) - 1 > 0
        if not bewegt and zwischen and sum(map(_laenge, s)) < klein:
            bewegt = True
        if o and o[-1][0] == bewegt:
            o[-1][1].extend(s)
        else:
            o.append([bewegt, list(s)])
    # Ausschnittformen gehören in jede Ebene, die sie benutzt
    formen = {re.search(r'id="([^"]+)"', f)[1]: f for f in re.findall(r'<clipPath .*?</clipPath>', bild, re.S)}
    fertig = []
    for bewegt, s in o:
        t = _text(s)
        fehlt = [i for i in dict.fromkeys(re.findall(r'url\(#([^)]+)\)', t)) if f'id="{i}"' not in t]
        fertig.append((bewegt, ''.join(formen[i] for i in fehlt) + t))
    return fertig
