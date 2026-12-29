"""Bewegung als CSS in den SVGs. Alle Schleifen gehen in 12 Sekunden auf.

Zeitpunkt festhalten (z. B. für einzelne Filmbilder): am <svg> `--t: 2.5s; --lauf: paused` setzen.
"""

from zeichnen import n, pfad, rund

DAUER = 12

CSS = """
.rauch,.funke,.fontaene,.herz,.fluss,.dampf,.pegel,.licht,.nicken,.wippen,.kopf,.schwanz,.ohr,.glocke,.rad,.tuckern,.dreck{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}
.rauch,.fontaene,.funke,.herz,.dampf,.pegel,.nicken,.wippen,.dreck{transform-box:fill-box}
.rauch{transform-origin:35% 100%;animation-name:rauch;animation-duration:6s;animation-timing-function:ease-in-out}
.fontaene{transform-origin:50% 100%;animation-name:fontaene;animation-duration:1.5s;animation-timing-function:ease-in-out}
.funke{transform-origin:50% 50%;animation-name:funke;animation-duration:3s}
.herz{transform-origin:50% 50%;animation-name:herz;animation-duration:6s}
.fluss{animation-name:fluss;animation-duration:2s}
.dampf{transform-origin:40% 100%;animation-name:dampf;animation-duration:4s;animation-timing-function:ease-in-out}
.pegel{transform-origin:50% 100%;animation-name:pegel;animation-duration:1.5s;animation-timing-function:ease-in-out}
.licht{animation-name:licht;animation-duration:6s;animation-timing-function:ease-in-out}
.nicken{transform-origin:50% 88%;animation-name:nicken;animation-duration:1s}
.wippen{transform-origin:50% 100%;animation-name:wippen;animation-duration:1s}
.kopf{animation-name:kopf;animation-duration:1s}
.schwanz{animation-name:schwanz;animation-duration:3s;animation-timing-function:ease-in-out}
.ohr{animation-name:ohr;animation-duration:4s}
.glocke{animation-name:glocke;animation-duration:1s;animation-timing-function:ease-in-out}
.rad{animation-name:rad;animation-duration:var(--d,4s)}
.tuckern{animation-name:tuckern;animation-duration:.5s;animation-timing-function:ease-in-out}
.dreck{transform-origin:50% 50%;animation-name:dreck;animation-duration:1s}
@keyframes kopf{0%,100%{transform:rotate(1.5deg);animation-timing-function:cubic-bezier(.5,0,.8,.6)}35%{transform:translateY(5px) rotate(-9deg);animation-timing-function:cubic-bezier(.2,.5,.5,1)}}
@keyframes schwanz{0%,100%{transform:rotate(3deg)}30%{transform:rotate(-9deg)}55%{transform:rotate(1deg)}75%{transform:rotate(-5deg)}}
@keyframes ohr{0%,70%,100%{transform:none}76%{transform:rotate(-14deg)}82%{transform:rotate(5deg)}88%{transform:rotate(-8deg)}}
@keyframes glocke{0%,100%{transform:rotate(-9deg)}50%{transform:rotate(9deg)}}
@keyframes rad{to{transform:rotate(-360deg)}}
@keyframes tuckern{0%,100%{transform:none}30%{transform:translateY(-3.5px) rotate(.35deg)}65%{transform:translateY(1.5px) rotate(-.25deg)}}
@keyframes dreck{0%{transform:none;opacity:0;animation-timing-function:cubic-bezier(.2,.6,.6,1)}8%{opacity:1}50%{transform:translate(calc(var(--w)*.55),var(--y)) rotate(160deg);animation-timing-function:cubic-bezier(.5,0,.9,.6)}92%{opacity:1}100%{transform:translate(var(--w),0) rotate(320deg);opacity:0}}
@keyframes nicken{0%,100%{transform:rotate(-2deg);animation-timing-function:cubic-bezier(.5,0,.8,.6)}35%{transform:translateY(7px) rotate(4deg);animation-timing-function:cubic-bezier(.2,.5,.5,1)}}
@keyframes wippen{0%,100%{transform:none;animation-timing-function:cubic-bezier(.5,0,.8,.6)}35%{transform:scaleY(.982);animation-timing-function:cubic-bezier(.2,.5,.5,1)}}
@keyframes rauch{0%,100%{transform:none}30%{transform:translate(5px,-3px) scale(1.035,1.05)}65%{transform:translate(-3px,1px) scale(.985,1.02)}}
@keyframes fontaene{0%,100%{transform:none}35%{transform:scale(.95,1.12)}70%{transform:scale(1.04,.93)}}
@keyframes funke{0%{transform:translate(var(--x),60px) scale(.3);opacity:0}12%{opacity:1}45%{transform:translate(0,0) rotate(120deg);animation-timing-function:ease-in}90%{opacity:1}100%{transform:translate(var(--w),110px) rotate(260deg);opacity:0}}
@keyframes herz{0%{transform:translate(var(--x),var(--y)) scale(.12);opacity:0;animation-timing-function:cubic-bezier(.2,.7,.4,1)}8%{opacity:1}55%{transform:none;animation-timing-function:ease-in}80%{opacity:1}100%{transform:translate(var(--w),-70px) rotate(14deg) scale(.9);opacity:0}}
@keyframes fluss{to{stroke-dashoffset:-60}}
@keyframes dampf{0%,100%{transform:none}50%{transform:translate(3px,-5px) scale(1.07,1.1)}}
@keyframes pegel{0%,100%{transform:none}25%{transform:scaleY(.45)}50%{transform:scaleY(.9)}75%{transform:scaleY(.6)}}
@keyframes licht{0%,100%{opacity:1}50%{opacity:.45}}
@media (prefers-reduced-motion:reduce){.rauch,.funke,.fontaene,.herz,.fluss,.dampf,.pegel,.licht,.nicken,.wippen,.kopf,.schwanz,.ohr,.glocke,.rad,.tuckern,.dreck{animation:none}.dreck{opacity:0}}
"""


def stil():
    return f'<style>{CSS}</style>'


def teil(klasse, inhalt, v=0.0, um=None, d=None, **werte):
    """Bewegliche Gruppe; v = Versatz in Sekunden (negativ, damit alles sofort läuft), um = Drehpunkt, d = Dauer."""
    s = f'--v:{n(-abs(v)) if v else 0}s' + ''.join(f';--{k}:{n(w)}px' for k, w in werte.items())
    s += (f';transform-origin:{n(um[0])}px {n(um[1])}px' if um else '') + (f';--d:{d}s' if d else '')
    return f'<g class="{klasse}" style="{s}">{inhalt}</g>'


def glutfluss(linien, k=1.15, farbe='#FFD774'):
    """Helle Glutstücke, die in den Lavaströmen nach unten wandern (Muster 60 Einheiten lang)."""
    o = ''
    for i, pts in enumerate(linien):
        if len(pts) < 2:
            continue
        d = pfad(rund(pts), 'none', k, linie=farbe, extra=' stroke-dasharray="13 19 4 24"')
        o += teil('fluss', d, i * 0.37)
    return o
