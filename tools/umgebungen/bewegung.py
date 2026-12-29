"""Bewegung als CSS in den SVGs. Alle Schleifen gehen in 12 Sekunden auf.

Zeitpunkt festhalten (z. B. für einzelne Filmbilder): am <svg> `--t: 2.5s; --lauf: paused` setzen.

`teil()` macht aus einer Zeichnung ein bewegliches Teil. `stil()` markiert die Stelle für das CSS; beim Schreiben kommt
dort nur hinein, was das Bild braucht.
Neue Bewegung: Zeile in BEWEGUNGEN ergänzen. Die Dauer muss ein Teiler von 12 Sekunden sein.
"""

import re
from contextlib import contextmanager

from zeichnen import n, pfad, rund

DAUER = 12

# Name: (Dauer, Verlauf, Drehpunkt in der eigenen Form oder None für Koordinaten über `um`, Beschreibung, Keyframes)
# Stellgrößen: --a Winkel, --h Hub, --x/--y/--w Wege, --d Dauer, --v Versatz
BEWEGUNGEN = {
    'rauch': ('6s', 'ease-in-out', '35% 100%', 'Rauch quillt',
        '0%,100%{transform:none}30%{transform:translate(5px,-3px) scale(1.035,1.05)}65%{transform:translate(-3px,1px) scale(.985,1.02)}'),
    'fontaene': ('1.5s', 'ease-in-out', '50% 100%', 'Lava sprudelt',
        '0%,100%{transform:none}35%{transform:scale(.95,1.12)}70%{transform:scale(1.04,.93)}'),
    'funke': ('3s', 'linear', '50% 50%', 'Funke fliegt im Bogen',
        '0%{transform:translate(var(--x),60px) scale(.3);opacity:0}12%{opacity:1}45%{transform:translate(0,0) rotate(120deg);animation-timing-function:ease-in}90%{opacity:1}100%{transform:translate(var(--w),110px) rotate(260deg);opacity:0}'),
    'herz': ('6s', 'linear', '50% 50%', 'Herz steigt auf',
        '0%{transform:translate(var(--x),var(--y)) scale(.12);opacity:0;animation-timing-function:cubic-bezier(.2,.7,.4,1)}8%{opacity:1}55%{transform:none;animation-timing-function:ease-in}80%{opacity:1}100%{transform:translate(var(--w),-70px) rotate(14deg) scale(.9);opacity:0}'),
    'fluss': ('2s', 'linear', None, 'Glut fließt an einer Linie entlang',
        'to{stroke-dashoffset:-60}'),
    'dampf': ('4s', 'ease-in-out', '40% 100%', 'Dampf steigt',
        '0%,100%{transform:none}50%{transform:translate(3px,-5px) scale(1.07,1.1)}'),
    'pegel': ('1.5s', 'ease-in-out', '50% 100%', 'Balken schlägt im Takt aus',
        '0%,100%{transform:none}25%{transform:scaleY(.45)}50%{transform:scaleY(.9)}75%{transform:scaleY(.6)}'),
    'licht': ('6s', 'ease-in-out', None, 'Licht wird schwächer und stärker',
        '0%,100%{opacity:1}50%{opacity:.45}'),
    'nicken': ('1s', 'linear', '50% 88%', 'Kopf nickt im Takt, Drehpunkt am Hals',
        '0%,100%{transform:rotate(-2deg);animation-timing-function:cubic-bezier(.5,0,.8,.6)}35%{transform:translateY(7px) rotate(4deg);animation-timing-function:cubic-bezier(.2,.5,.5,1)}'),
    'wippen': ('1s', 'linear', '50% 100%', 'federt im Takt in den Knien',
        '0%,100%{transform:none;animation-timing-function:cubic-bezier(.5,0,.8,.6)}35%{transform:scaleY(.982);animation-timing-function:cubic-bezier(.2,.5,.5,1)}'),
    'kopf': ('1s', 'linear', None, 'Kopf nickt um einen festen Drehpunkt',
        '0%,100%{transform:rotate(1.5deg);animation-timing-function:cubic-bezier(.5,0,.8,.6)}35%{transform:translateY(5px) rotate(-9deg);animation-timing-function:cubic-bezier(.2,.5,.5,1)}'),
    'schwanz': ('3s', 'ease-in-out', None, 'Schwanz schlägt',
        '0%,100%{transform:rotate(3deg)}30%{transform:rotate(-9deg)}55%{transform:rotate(1deg)}75%{transform:rotate(-5deg)}'),
    'ohr': ('4s', 'linear', None, 'Ohr zuckt',
        '0%,70%,100%{transform:none}76%{transform:rotate(-14deg)}82%{transform:rotate(5deg)}88%{transform:rotate(-8deg)}'),
    'ohr_leise': ('6s', 'linear', None, 'Ohren drehen sich kurz',
        '0%,78%,100%{transform:none}83%{transform:rotate(-3deg)}88%{transform:rotate(2deg)}'),
    'tropfen': ('3s', 'linear', '50% 0%', 'Tropfen sammelt sich und fällt',
        '0%{transform:scale(.2);opacity:0}15%{opacity:1}60%{transform:none;opacity:1;animation-timing-function:cubic-bezier(.5,0,.9,.6)}92%{opacity:1}100%{transform:translateY(330px);opacity:0}'),
    'glocke': ('1s', 'ease-in-out', None, 'schwingt im Takt',
        '0%,100%{transform:rotate(-9deg)}50%{transform:rotate(9deg)}'),
    'rad': ('4s', 'linear', None, 'Rad rollt',
        'to{transform:rotate(-360deg)}'),
    'tuckern': ('.5s', 'ease-in-out', None, 'Motor rüttelt',
        '0%,100%{transform:none}30%{transform:translateY(-3.5px) rotate(.35deg)}65%{transform:translateY(1.5px) rotate(-.25deg)}'),
    'dreck': ('1s', 'linear', '50% 50%', 'Dreck spritzt',
        '0%{transform:none;opacity:0;animation-timing-function:cubic-bezier(.2,.6,.6,1)}8%{opacity:1}50%{transform:translate(calc(var(--w)*.55),var(--y)) rotate(160deg);animation-timing-function:cubic-bezier(.5,0,.9,.6)}92%{opacity:1}100%{transform:translate(var(--w),0) rotate(320deg);opacity:0}'),
    # Allgemeine Bewegungen, auch für ein ganzes Element von außen
    'pendeln': ('4s', 'ease-in-out', '50% 0%', 'hängt und schwingt', '0%,100%{transform:rotate(var(--a,4deg))}50%{transform:rotate(calc(var(--a,4deg)*-1))}'),
    'schaukeln': ('4s', 'ease-in-out', '50% 100%', 'steht und neigt sich hin und her', '0%,100%{transform:rotate(calc(var(--a,2deg)*-1))}50%{transform:rotate(var(--a,2deg))}'),
    'wiegen': ('6s', 'ease-in-out', '50% 100%', 'biegt sich im Wind, der Fuß bleibt stehen', '0%,100%{transform:none}30%{transform:skewX(calc(var(--a,2deg)*-1))}55%{transform:skewX(calc(var(--a,2deg)*-.35))}75%{transform:skewX(calc(var(--a,2deg)*-.8))}'),
    'schweben': ('4s', 'ease-in-out', '50% 50%', 'schwebt auf und ab', '0%,100%{transform:none}50%{transform:translateY(calc(var(--h,8px)*-1))}'),
    'treiben': ('12s', 'ease-in-out', '50% 50%', 'zieht langsam hin und her', '0%,100%{transform:none}25%{transform:translateX(var(--x,20px))}75%{transform:translateX(calc(var(--x,20px)*-1))}'),
    'drehen': ('12s', 'linear', '50% 50%', 'dreht sich um die Mitte', 'to{transform:rotate(360deg)}'),
    'puls': ('1s', 'linear', '50% 50%', 'schlägt im Takt', '0%,100%{transform:none;animation-timing-function:cubic-bezier(.1,.7,.4,1)}18%{transform:scale(var(--s,1.06));animation-timing-function:ease-in-out}'),
    'atmen': ('4s', 'ease-in-out', '50% 100%', 'atmet ruhig', '0%,100%{transform:none}45%{transform:scale(1.012,1.022)}'),
    'zittern': ('.25s', 'linear', '50% 50%', 'schwirrt wie eine Saite', '0%,100%{transform:translateX(var(--x,.6px))}50%{transform:translateX(calc(var(--x,.6px)*-1))}'),
    'glimmen': ('3s', 'ease-in-out', None, 'Glut oder Kerzenlicht', '0%,100%{opacity:1}20%{opacity:.78}35%{opacity:.95}60%{opacity:.62}80%{opacity:.9}'),
    'funkeln': ('3s', 'ease-in-out', '50% 50%', 'blitzt kurz auf', '0%,60%,100%{transform:scale(.3);opacity:0}80%{transform:none;opacity:1}'),
    # Bewegungen einzelner Teile
    'flackern': ('1.5s', 'ease-in-out', '50% 100%', 'Flamme flackert', '0%,100%{transform:none}22%{transform:scale(.93,1.12) skewX(-3deg)}45%{transform:scale(1.05,.92) skewX(2deg)}70%{transform:scale(.96,1.07) skewX(4deg)}'),
    'lid': ('6s', 'linear', '50% 0%', 'Augenlid schließt sich kurz', '0%,94%{opacity:0;transform:scaleY(.2)}94.5%{opacity:1;transform:scaleY(.2)}96%,97.5%{opacity:1;transform:none}99.4%{opacity:1;transform:scaleY(.2)}100%{opacity:0;transform:scaleY(.2)}'),
    'tauchen': ('6s', 'ease-in-out', '50% 100%', 'hebt und senkt sich im Wasser', '0%,100%{transform:none}50%{transform:translateY(var(--h,10px))}'),
    'knicksen': ('6s', 'ease-in-out', '50% 100%', 'knickst zweimal kurz', '0%,56%,66%,76%,100%{transform:none}61%,71%{transform:translateY(var(--h,5px)) scaleY(.94)}'),
    'wittern': ('12s', 'ease-in-out', None, 'hebt den Kopf und lauscht', '0%,18%,100%{transform:none}28%,52%{transform:rotate(var(--a,5deg))}62%,84%{transform:rotate(calc(var(--a,5deg)*-.6))}'),
    'hub': ('12s', 'ease-in-out', None, 'fährt nach unten, wartet und fährt wieder hoch', '0%,12%,88%,100%{transform:none}40%,60%{transform:translateY(var(--h,14px))}'),
    'schere': ('12s', 'ease-in-out', None, 'Schere unter der Plattform faltet sich zusammen', '0%,12%,88%,100%{transform:none}40%,60%{transform:scaleY(var(--s,.5))}'),
    'flattern': ('.25s', 'linear', '50% 100%', 'schneller Flügelschlag', '0%,100%{transform:none}50%{transform:scaleY(.45) skewX(8deg)}'),
    'schwirren': ('6s', 'ease-in-out', '50% 50%', 'fliegt eine kleine Acht', '0%,100%{transform:none}12%{transform:translate(var(--x,18px),calc(var(--h,12px)*-1)) rotate(-6deg)}25%{transform:translate(calc(var(--x,18px)*1.5),0) rotate(5deg)}38%{transform:translate(var(--x,18px),var(--h,12px)) rotate(8deg)}62%{transform:translate(calc(var(--x,18px)*-1),calc(var(--h,12px)*-1)) rotate(-4deg)}75%{transform:translate(calc(var(--x,18px)*-1.5),0) rotate(3deg)}88%{transform:translate(calc(var(--x,18px)*-1),var(--h,12px)) rotate(-5deg)}'),
    'gleiten': ('12s', 'ease-in-out', '50% 50%', 'segelt in weitem Bogen', '0%,100%{transform:none}25%{transform:translate(var(--x,40px),calc(var(--h,10px)*-1)) rotate(-7deg)}50%{transform:translate(calc(var(--x,40px)*1.6),var(--h,10px)) rotate(4deg)}75%{transform:translate(calc(var(--x,40px)*.5),calc(var(--h,10px)*1.5)) rotate(9deg)}'),
    'herzschlag': ('2s', 'ease-out', '50% 50%', 'doppelter Herzschlag', '0%,42%,100%{transform:none}10%{transform:scale(var(--s,1.06))}20%{transform:scale(1.01)}28%{transform:scale(calc(1 + (var(--s,1.06) - 1)*.6))}'),
    'fallen': ('12s', 'linear', '50% 50%', 'Blatt fällt und wird vom Wind getragen', '0%{transform:translate(0,calc(var(--h,160px)*-.5));opacity:0}8%{opacity:1}30%{transform:translate(var(--x,40px),calc(var(--h,160px)*-.2)) rotate(70deg)}60%{transform:translate(calc(var(--x,40px)*.3),calc(var(--h,160px)*.15)) rotate(150deg)}92%{opacity:1}100%{transform:translate(calc(var(--x,40px)*1.4),calc(var(--h,160px)*.5)) rotate(260deg);opacity:0}'),
    'steigen': ('12s', 'linear', '50% 50%', 'Leuchtpunkt steigt langsam auf', '0%{transform:translate(0,calc(var(--h,120px)*.5));opacity:0}15%{opacity:1}35%{transform:translate(var(--x,16px),calc(var(--h,120px)*.15))}65%{transform:translate(calc(var(--x,16px)*-1),calc(var(--h,120px)*-.15))}85%{opacity:1}100%{transform:translate(0,calc(var(--h,120px)*-.5));opacity:0}'),
    'welle': ('2s', 'linear', '0 0', 'Stoffbahn einer Flagge, je Bahn versetzt', '0%{transform:translateY(calc(var(--h)*0)) skewY(calc(var(--a)*1))}12.5%{transform:translateY(calc(var(--h)*0.707)) skewY(calc(var(--a)*0.707))}25%{transform:translateY(calc(var(--h)*1)) skewY(calc(var(--a)*0))}37.5%{transform:translateY(calc(var(--h)*0.707)) skewY(calc(var(--a)*-0.707))}50%{transform:translateY(calc(var(--h)*0)) skewY(calc(var(--a)*-1))}62.5%{transform:translateY(calc(var(--h)*-0.707)) skewY(calc(var(--a)*-0.707))}75%{transform:translateY(calc(var(--h)*-1)) skewY(calc(var(--a)*0))}87.5%{transform:translateY(calc(var(--h)*-0.707)) skewY(calc(var(--a)*0.707))}100%{transform:translateY(calc(var(--h)*0)) skewY(calc(var(--a)*1))}'),
    'falte': ('2s', 'linear', None, 'Schatten in der Stofffalte', '0%,100%{opacity:.05}50%{opacity:.3}'),
    'meridian': ('6s', 'linear', '0 0', 'Längskante einer sich drehenden Kugel', '0%{transform:scaleX(-1)}12.5%{transform:scaleX(-0.924)}25%{transform:scaleX(-0.707)}37.5%{transform:scaleX(-0.383)}50%{transform:scaleX(0)}62.5%{transform:scaleX(0.383)}75%{transform:scaleX(0.707)}87.5%{transform:scaleX(0.924)}100%{transform:scaleX(1)}'),
    'facette': ('6s', 'linear', '0 0', 'Spiegelplättchen auf einer sich drehenden Kugel', '0%{transform:translateX(calc(var(--r)*-1)) scaleX(6.12e-17)}12.5%{transform:translateX(calc(var(--r)*-0.924)) scaleX(0.383)}25%{transform:translateX(calc(var(--r)*-0.707)) scaleX(0.707)}37.5%{transform:translateX(calc(var(--r)*-0.383)) scaleX(0.924)}50%{transform:translateX(calc(var(--r)*0)) scaleX(1)}62.5%{transform:translateX(calc(var(--r)*0.383)) scaleX(0.924)}75%{transform:translateX(calc(var(--r)*0.707)) scaleX(0.707)}87.5%{transform:translateX(calc(var(--r)*0.924)) scaleX(0.383)}100%{transform:translateX(calc(var(--r)*1)) scaleX(6.12e-17)}'),
}
AUSSEN = ('pendeln', 'schaukeln', 'wiegen', 'schweben', 'treiben', 'drehen', 'puls', 'atmen', 'wippen', 'nicken', 'tuckern')


def css(namen):
    """CSS für die genannten Bewegungen, in fester Reihenfolge."""
    namen = [b for b in BEWEGUNGEN if b in namen]
    if not namen:
        return ''
    alle = ','.join(f'.{b}' for b in namen)
    o = f'{alle}{{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}}\n'
    for b in namen:
        dauer, verlauf, um, _, bilder = BEWEGUNGEN[b]
        # Vorgaben als eigene Werte setzen, sonst erben Teile im Teil die Werte des äußeren
        vorgabe = {'--d': dauer, **dict(re.findall(r'var\((--\w+),([^()]+)\)', bilder))}
        o += f'.{b}{{' + ';'.join(f'{k}:{w}' for k, w in vorgabe.items()) + ';'
        # '0 0' ist der Nullpunkt der Gruppe, Prozente beziehen sich auf die eigene Form
        o += (f'transform-box:{"view-box" if um == "0 0" else "fill-box"};transform-origin:{um};' if um else '')
        o += f'animation-name:{b};animation-duration:var(--d)' + (f';animation-timing-function:{verlauf}' if verlauf != 'linear' else '') + '}\n'
        o += f'@keyframes {b}{{{re.sub(r"(var\(--\w+),[^()]+\)", r"\1)", bilder)}}}\n'
    return o + f'@media (prefers-reduced-motion:reduce){{{alle}{{animation:none}}' + ('.dreck{opacity:0}' if 'dreck' in namen else '') + '}\n'


def benutzt(inhalt):
    """Namen der Bewegungen, die in einem SVG-Text vorkommen."""
    return {k for q in re.findall(r'class="([^"]+)"', inhalt) for k in q.split()} & BEWEGUNGEN.keys()


MARKE = '<style data-bewegung=""></style>'


def stil():
    """Platzhalter für das CSS; `mit_stil()` setzt beim Schreiben nur die benutzten Bewegungen ein."""
    return MARKE


def mit_stil(text):
    return text.replace(MARKE, f'<style>{css(benutzt(text))}</style>')


def teil(klasse, inhalt, v=0.0, um=None, d=None, name=None, grad=None, ruhe='', **werte):
    """Bewegliche Gruppe.

    klasse = Bewegung, v = Versatz in Sekunden (wird negativ gesetzt, damit alles sofort läuft), um = Drehpunkt (x, y),
    d = Dauer in Sekunden, name = Name des Teils für Katalog und Skripte, grad = Winkel, ruhe = Attribute für das stehende Bild.
    Weitere Werte werden zu CSS-Variablen in Pixeln, etwa h=8 für den Hub; `s` ist ein Faktor ohne Einheit.
    """
    # Flaggenbahnen brauchen einen genauen Versatz, sonst entstehen Stufen im Tuch
    versatz = f'{-abs(v):.3g}' if v and klasse in ('welle', 'falte') else n(-abs(v)) if v else 0
    s = f'--v:{versatz}s' + ''.join(f';--{k}:{f"{w:g}" if k == "s" else n(w) + "px"}' for k, w in werte.items())
    s += f';--a:{grad:g}deg' if grad is not None else ''
    s += (f';transform-box:view-box;transform-origin:{n(um[0])}px {n(um[1])}px' if um else '') + (f';--d:{d:g}s' if d else '')
    return f'<g class="{klasse}"' + (f' data-teil="{name}"' if name else '') + f' style="{s}"{ruhe}>{inhalt}</g>'


# Gegenstände stehen in Einzelbildern still und bewegen sich nur in der Bibliothek und in bewegten Räumen. Deshalb gibt es ihre Teile nur in `lebendig()`.
_lebendig = [None]


@contextmanager
def lebendig(ohne=()):
    """In diesem Block gezeichnete Gegenstände bekommen ihre beweglichen Teile; ohne = Namen von Teilen, die trotzdem ruhen."""
    _lebendig.append(frozenset(ohne))
    try:
        yield
    finally:
        _lebendig.pop()


def lebt(name=None):
    return _lebendig[-1] is not None and name not in _lebendig[-1]


def rege(klasse, inhalt, *a, unter='', **kw):
    """Wie `teil()`, aber nur in der bewegten Fassung; sonst bleibt es bei der Zeichnung.

    unter = Fläche, die beim Glimmen durchscheint, damit deckende Stellen nicht durchsichtig werden.
    """
    return unter + teil(klasse, inhalt, *a, **kw) if lebt(kw.get('name')) else inhalt


def nur_bewegt(inhalt, name=None):
    """Zutaten wie Funken oder Dampf, die im stehenden Bild fehlen, auch bei `prefers-reduced-motion`."""
    return re.sub(r'(<g class="(?:steigen|funkeln|falte)"[^>]*)>', r'\1 opacity="0">', inhalt) if lebt(name) else ''


def glutfluss(linien, k=1.15, farbe='#FFD774'):
    """Helle Glutstücke, die in den Lavaströmen nach unten wandern (Muster 60 Einheiten lang)."""
    o = ''
    for i, pts in enumerate(linien):
        if len(pts) < 2:
            continue
        d = pfad(rund(pts), 'none', k, linie=farbe, extra=' stroke-dasharray="13 19 4 24"')
        o += teil('fluss', d, i * 0.37)
    return o
