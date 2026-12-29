"""Pfade beim Schreiben verkleinern: relative Koordinaten in Zehnteln, ohne überflüssige Trennzeichen."""

import re

_TEIL = re.compile(r'([A-Za-z])|(-?(?:\d+\.?\d*|\.\d+))')
_ANZAHL = {'M': 2, 'L': 2, 'Q': 4, 'C': 6, 'Z': 0}


def _zahl(v):
    s = f'{"-" if v < 0 else ""}{abs(v) // 10 or ""}'
    s += f'.{abs(v) % 10}' if v % 10 else ''
    return s if s not in ('', '-') else '0'


def pfad_kompakt(d):
    """Nur Pfade aus M, L, Q, C und Z (auch relativ) umschreiben, alle anderen bleiben, wie sie sind."""
    if len(d) < 60 or re.search(r'[^MLQCZmlqcz\d\s.,-]', d):
        return d
    x = y = sx = sy = 0
    aus, befehl, werte = [], None, []
    letzter = vorige = ''
    relativ = False
    for m in _TEIL.finditer(d):
        if m[1]:
            if werte:
                return d
            befehl, relativ = m[1].upper(), m[1].islower()
            if befehl == 'Z':
                aus.append('z')
                x, y, letzter = sx, sy, 'z'
            continue
        werte.append(round(float(m[2]) * 10))
        if not befehl or befehl == 'Z':
            return d
        if len(werte) < _ANZAHL[befehl]:
            continue
        if relativ:
            rel = werte
            x, y = x + rel[-2], y + rel[-1]
        else:
            rel = [w - (x if i % 2 == 0 else y) for i, w in enumerate(werte)]
            x, y = werte[-2:]
        werte = []
        if befehl == 'M':
            sx, sy = x, y
        zeichen = befehl.lower()
        # Nach m gelten weitere Paare als Linien, gleiche Befehle brauchen keinen Buchstaben
        neu = zeichen == 'm' or not (zeichen == letzter or (letzter == 'm' and zeichen == 'l'))
        if neu:
            aus.append(zeichen)
        for i, r in enumerate(rel):
            s = _zahl(r)
            if not (neu and i == 0) and not s.startswith('-') and not (s.startswith('.') and '.' in vorige):
                aus.append(' ')
            aus.append(s)
            vorige = s
        letzter = zeichen
        if befehl == 'M':
            befehl = 'L'
    return ''.join(aus) if aus and aus[0] == 'm' and not werte else d


def kompakt(text):
    return re.sub(r'(?<= d=")[^"]+(?=")', lambda m: pfad_kompakt(m.group(0)), text)
