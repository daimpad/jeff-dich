// Erzeugt von tools/umgebungen/bauen.py aus bewegung.py, nicht von Hand ändern.
export const BEWEGUNGEN = {
  "rauch": {
    "titel": "Rauch quillt",
    "aussen": false,
    "css": ".rauch{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.rauch{--d:6s;transform-box:fill-box;transform-origin:35% 100%;animation-name:rauch;animation-duration:var(--d);animation-timing-function:ease-in-out}\n@keyframes rauch{0%,100%{transform:none}30%{transform:translate(5px,-3px) scale(1.035,1.05)}65%{transform:translate(-3px,1px) scale(.985,1.02)}}\n@media (prefers-reduced-motion:reduce){.rauch{animation:none}}\n"
  },
  "fontaene": {
    "titel": "Lava sprudelt",
    "aussen": false,
    "css": ".fontaene{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.fontaene{--d:1.5s;transform-box:fill-box;transform-origin:50% 100%;animation-name:fontaene;animation-duration:var(--d);animation-timing-function:ease-in-out}\n@keyframes fontaene{0%,100%{transform:none}35%{transform:scale(.95,1.12)}70%{transform:scale(1.04,.93)}}\n@media (prefers-reduced-motion:reduce){.fontaene{animation:none}}\n"
  },
  "funke": {
    "titel": "Funke fliegt im Bogen",
    "aussen": false,
    "css": ".funke{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.funke{--d:3s;transform-box:fill-box;transform-origin:50% 50%;animation-name:funke;animation-duration:var(--d)}\n@keyframes funke{0%{transform:translate(var(--x),60px) scale(.3);opacity:0}12%{opacity:1}45%{transform:translate(0,0) rotate(120deg);animation-timing-function:ease-in}90%{opacity:1}100%{transform:translate(var(--w),110px) rotate(260deg);opacity:0}}\n@media (prefers-reduced-motion:reduce){.funke{animation:none}}\n"
  },
  "herz": {
    "titel": "Herz steigt auf",
    "aussen": false,
    "css": ".herz{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.herz{--d:6s;transform-box:fill-box;transform-origin:50% 50%;animation-name:herz;animation-duration:var(--d)}\n@keyframes herz{0%{transform:translate(var(--x),var(--y)) scale(.12);opacity:0;animation-timing-function:cubic-bezier(.2,.7,.4,1)}8%{opacity:1}55%{transform:none;animation-timing-function:ease-in}80%{opacity:1}100%{transform:translate(var(--w),-70px) rotate(14deg) scale(.9);opacity:0}}\n@media (prefers-reduced-motion:reduce){.herz{animation:none}}\n"
  },
  "fluss": {
    "titel": "Glut fließt an einer Linie entlang",
    "aussen": false,
    "css": ".fluss{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.fluss{--d:2s;animation-name:fluss;animation-duration:var(--d)}\n@keyframes fluss{to{stroke-dashoffset:-60}}\n@media (prefers-reduced-motion:reduce){.fluss{animation:none}}\n"
  },
  "dampf": {
    "titel": "Dampf steigt",
    "aussen": false,
    "css": ".dampf{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.dampf{--d:4s;transform-box:fill-box;transform-origin:40% 100%;animation-name:dampf;animation-duration:var(--d);animation-timing-function:ease-in-out}\n@keyframes dampf{0%,100%{transform:none}50%{transform:translate(3px,-5px) scale(1.07,1.1)}}\n@media (prefers-reduced-motion:reduce){.dampf{animation:none}}\n"
  },
  "pegel": {
    "titel": "Balken schlägt im Takt aus",
    "aussen": false,
    "css": ".pegel{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.pegel{--d:1.5s;transform-box:fill-box;transform-origin:50% 100%;animation-name:pegel;animation-duration:var(--d);animation-timing-function:ease-in-out}\n@keyframes pegel{0%,100%{transform:none}25%{transform:scaleY(.45)}50%{transform:scaleY(.9)}75%{transform:scaleY(.6)}}\n@media (prefers-reduced-motion:reduce){.pegel{animation:none}}\n"
  },
  "licht": {
    "titel": "Licht wird schwächer und stärker",
    "aussen": false,
    "css": ".licht{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.licht{--d:6s;animation-name:licht;animation-duration:var(--d);animation-timing-function:ease-in-out}\n@keyframes licht{0%,100%{opacity:1}50%{opacity:.45}}\n@media (prefers-reduced-motion:reduce){.licht{animation:none}}\n"
  },
  "nicken": {
    "titel": "Kopf nickt im Takt, Drehpunkt am Hals",
    "aussen": true,
    "css": ".nicken{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.nicken{--d:1s;transform-box:fill-box;transform-origin:50% 88%;animation-name:nicken;animation-duration:var(--d)}\n@keyframes nicken{0%,100%{transform:rotate(-2deg);animation-timing-function:cubic-bezier(.5,0,.8,.6)}35%{transform:translateY(7px) rotate(4deg);animation-timing-function:cubic-bezier(.2,.5,.5,1)}}\n@media (prefers-reduced-motion:reduce){.nicken{animation:none}}\n"
  },
  "wippen": {
    "titel": "federt im Takt in den Knien",
    "aussen": true,
    "css": ".wippen{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.wippen{--d:1s;transform-box:fill-box;transform-origin:50% 100%;animation-name:wippen;animation-duration:var(--d)}\n@keyframes wippen{0%,100%{transform:none;animation-timing-function:cubic-bezier(.5,0,.8,.6)}35%{transform:scaleY(.982);animation-timing-function:cubic-bezier(.2,.5,.5,1)}}\n@media (prefers-reduced-motion:reduce){.wippen{animation:none}}\n"
  },
  "kopf": {
    "titel": "Kopf nickt um einen festen Drehpunkt",
    "aussen": false,
    "css": ".kopf{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.kopf{--d:1s;animation-name:kopf;animation-duration:var(--d)}\n@keyframes kopf{0%,100%{transform:rotate(1.5deg);animation-timing-function:cubic-bezier(.5,0,.8,.6)}35%{transform:translateY(5px) rotate(-9deg);animation-timing-function:cubic-bezier(.2,.5,.5,1)}}\n@media (prefers-reduced-motion:reduce){.kopf{animation:none}}\n"
  },
  "schwanz": {
    "titel": "Schwanz schlägt",
    "aussen": false,
    "css": ".schwanz{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.schwanz{--d:3s;animation-name:schwanz;animation-duration:var(--d);animation-timing-function:ease-in-out}\n@keyframes schwanz{0%,100%{transform:rotate(3deg)}30%{transform:rotate(-9deg)}55%{transform:rotate(1deg)}75%{transform:rotate(-5deg)}}\n@media (prefers-reduced-motion:reduce){.schwanz{animation:none}}\n"
  },
  "ohr": {
    "titel": "Ohr zuckt",
    "aussen": false,
    "css": ".ohr{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.ohr{--d:4s;animation-name:ohr;animation-duration:var(--d)}\n@keyframes ohr{0%,70%,100%{transform:none}76%{transform:rotate(-14deg)}82%{transform:rotate(5deg)}88%{transform:rotate(-8deg)}}\n@media (prefers-reduced-motion:reduce){.ohr{animation:none}}\n"
  },
  "ohr_leise": {
    "titel": "Ohren drehen sich kurz",
    "aussen": false,
    "css": ".ohr_leise{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.ohr_leise{--d:6s;animation-name:ohr_leise;animation-duration:var(--d)}\n@keyframes ohr_leise{0%,78%,100%{transform:none}83%{transform:rotate(-3deg)}88%{transform:rotate(2deg)}}\n@media (prefers-reduced-motion:reduce){.ohr_leise{animation:none}}\n"
  },
  "tropfen": {
    "titel": "Tropfen sammelt sich und fällt",
    "aussen": false,
    "css": ".tropfen{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.tropfen{--d:3s;transform-box:fill-box;transform-origin:50% 0%;animation-name:tropfen;animation-duration:var(--d)}\n@keyframes tropfen{0%{transform:scale(.2);opacity:0}15%{opacity:1}60%{transform:none;opacity:1;animation-timing-function:cubic-bezier(.5,0,.9,.6)}92%{opacity:1}100%{transform:translateY(330px);opacity:0}}\n@media (prefers-reduced-motion:reduce){.tropfen{animation:none}}\n"
  },
  "glocke": {
    "titel": "schwingt im Takt",
    "aussen": false,
    "css": ".glocke{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.glocke{--d:1s;animation-name:glocke;animation-duration:var(--d);animation-timing-function:ease-in-out}\n@keyframes glocke{0%,100%{transform:rotate(-9deg)}50%{transform:rotate(9deg)}}\n@media (prefers-reduced-motion:reduce){.glocke{animation:none}}\n"
  },
  "rad": {
    "titel": "Rad rollt",
    "aussen": false,
    "css": ".rad{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.rad{--d:4s;animation-name:rad;animation-duration:var(--d)}\n@keyframes rad{to{transform:rotate(-360deg)}}\n@media (prefers-reduced-motion:reduce){.rad{animation:none}}\n"
  },
  "tuckern": {
    "titel": "Motor rüttelt",
    "aussen": true,
    "css": ".tuckern{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.tuckern{--d:.5s;animation-name:tuckern;animation-duration:var(--d);animation-timing-function:ease-in-out}\n@keyframes tuckern{0%,100%{transform:none}30%{transform:translateY(-3.5px) rotate(.35deg)}65%{transform:translateY(1.5px) rotate(-.25deg)}}\n@media (prefers-reduced-motion:reduce){.tuckern{animation:none}}\n"
  },
  "dreck": {
    "titel": "Dreck spritzt",
    "aussen": false,
    "css": ".dreck{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.dreck{--d:1s;transform-box:fill-box;transform-origin:50% 50%;animation-name:dreck;animation-duration:var(--d)}\n@keyframes dreck{0%{transform:none;opacity:0;animation-timing-function:cubic-bezier(.2,.6,.6,1)}8%{opacity:1}50%{transform:translate(calc(var(--w)*.55),var(--y)) rotate(160deg);animation-timing-function:cubic-bezier(.5,0,.9,.6)}92%{opacity:1}100%{transform:translate(var(--w),0) rotate(320deg);opacity:0}}\n@media (prefers-reduced-motion:reduce){.dreck{animation:none}.dreck{opacity:0}}\n"
  },
  "pendeln": {
    "titel": "hängt und schwingt",
    "aussen": true,
    "css": ".pendeln{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.pendeln{--d:4s;--a:4deg;transform-box:fill-box;transform-origin:50% 0%;animation-name:pendeln;animation-duration:var(--d);animation-timing-function:ease-in-out}\n@keyframes pendeln{0%,100%{transform:rotate(var(--a))}50%{transform:rotate(calc(var(--a)*-1))}}\n@media (prefers-reduced-motion:reduce){.pendeln{animation:none}}\n"
  },
  "schaukeln": {
    "titel": "steht und neigt sich hin und her",
    "aussen": true,
    "css": ".schaukeln{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.schaukeln{--d:4s;--a:2deg;transform-box:fill-box;transform-origin:50% 100%;animation-name:schaukeln;animation-duration:var(--d);animation-timing-function:ease-in-out}\n@keyframes schaukeln{0%,100%{transform:rotate(calc(var(--a)*-1))}50%{transform:rotate(var(--a))}}\n@media (prefers-reduced-motion:reduce){.schaukeln{animation:none}}\n"
  },
  "wiegen": {
    "titel": "biegt sich im Wind, der Fuß bleibt stehen",
    "aussen": true,
    "css": ".wiegen{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.wiegen{--d:6s;--a:2deg;transform-box:fill-box;transform-origin:50% 100%;animation-name:wiegen;animation-duration:var(--d);animation-timing-function:ease-in-out}\n@keyframes wiegen{0%,100%{transform:none}30%{transform:skewX(calc(var(--a)*-1))}55%{transform:skewX(calc(var(--a)*-.35))}75%{transform:skewX(calc(var(--a)*-.8))}}\n@media (prefers-reduced-motion:reduce){.wiegen{animation:none}}\n"
  },
  "schweben": {
    "titel": "schwebt auf und ab",
    "aussen": true,
    "css": ".schweben{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.schweben{--d:4s;--h:8px;transform-box:fill-box;transform-origin:50% 50%;animation-name:schweben;animation-duration:var(--d);animation-timing-function:ease-in-out}\n@keyframes schweben{0%,100%{transform:none}50%{transform:translateY(calc(var(--h)*-1))}}\n@media (prefers-reduced-motion:reduce){.schweben{animation:none}}\n"
  },
  "treiben": {
    "titel": "zieht langsam hin und her",
    "aussen": true,
    "css": ".treiben{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.treiben{--d:12s;--x:20px;transform-box:fill-box;transform-origin:50% 50%;animation-name:treiben;animation-duration:var(--d);animation-timing-function:ease-in-out}\n@keyframes treiben{0%,100%{transform:none}25%{transform:translateX(var(--x))}75%{transform:translateX(calc(var(--x)*-1))}}\n@media (prefers-reduced-motion:reduce){.treiben{animation:none}}\n"
  },
  "drehen": {
    "titel": "dreht sich um die Mitte",
    "aussen": true,
    "css": ".drehen{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.drehen{--d:12s;transform-box:fill-box;transform-origin:50% 50%;animation-name:drehen;animation-duration:var(--d)}\n@keyframes drehen{to{transform:rotate(360deg)}}\n@media (prefers-reduced-motion:reduce){.drehen{animation:none}}\n"
  },
  "puls": {
    "titel": "schlägt im Takt",
    "aussen": true,
    "css": ".puls{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.puls{--d:1s;--s:1.06;transform-box:fill-box;transform-origin:50% 50%;animation-name:puls;animation-duration:var(--d)}\n@keyframes puls{0%,100%{transform:none;animation-timing-function:cubic-bezier(.1,.7,.4,1)}18%{transform:scale(var(--s));animation-timing-function:ease-in-out}}\n@media (prefers-reduced-motion:reduce){.puls{animation:none}}\n"
  },
  "atmen": {
    "titel": "atmet ruhig",
    "aussen": true,
    "css": ".atmen{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.atmen{--d:4s;transform-box:fill-box;transform-origin:50% 100%;animation-name:atmen;animation-duration:var(--d);animation-timing-function:ease-in-out}\n@keyframes atmen{0%,100%{transform:none}45%{transform:scale(1.012,1.022)}}\n@media (prefers-reduced-motion:reduce){.atmen{animation:none}}\n"
  },
  "zittern": {
    "titel": "schwirrt wie eine Saite",
    "aussen": false,
    "css": ".zittern{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.zittern{--d:.25s;--x:.6px;transform-box:fill-box;transform-origin:50% 50%;animation-name:zittern;animation-duration:var(--d)}\n@keyframes zittern{0%,100%{transform:translateX(var(--x))}50%{transform:translateX(calc(var(--x)*-1))}}\n@media (prefers-reduced-motion:reduce){.zittern{animation:none}}\n"
  },
  "glimmen": {
    "titel": "Glut oder Kerzenlicht",
    "aussen": false,
    "css": ".glimmen{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.glimmen{--d:3s;animation-name:glimmen;animation-duration:var(--d);animation-timing-function:ease-in-out}\n@keyframes glimmen{0%,100%{opacity:1}20%{opacity:.78}35%{opacity:.95}60%{opacity:.62}80%{opacity:.9}}\n@media (prefers-reduced-motion:reduce){.glimmen{animation:none}}\n"
  },
  "funkeln": {
    "titel": "blitzt kurz auf",
    "aussen": false,
    "css": ".funkeln{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.funkeln{--d:3s;transform-box:fill-box;transform-origin:50% 50%;animation-name:funkeln;animation-duration:var(--d);animation-timing-function:ease-in-out}\n@keyframes funkeln{0%,60%,100%{transform:scale(.3);opacity:0}80%{transform:none;opacity:1}}\n@media (prefers-reduced-motion:reduce){.funkeln{animation:none}}\n"
  },
  "flackern": {
    "titel": "Flamme flackert",
    "aussen": false,
    "css": ".flackern{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.flackern{--d:1.5s;transform-box:fill-box;transform-origin:50% 100%;animation-name:flackern;animation-duration:var(--d);animation-timing-function:ease-in-out}\n@keyframes flackern{0%,100%{transform:none}22%{transform:scale(.93,1.12) skewX(-3deg)}45%{transform:scale(1.05,.92) skewX(2deg)}70%{transform:scale(.96,1.07) skewX(4deg)}}\n@media (prefers-reduced-motion:reduce){.flackern{animation:none}}\n"
  },
  "lid": {
    "titel": "Augenlid schließt sich kurz",
    "aussen": false,
    "css": ".lid{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.lid{--d:6s;transform-box:fill-box;transform-origin:50% 0%;animation-name:lid;animation-duration:var(--d)}\n@keyframes lid{0%,94%{opacity:0;transform:scaleY(.2)}94.5%{opacity:1;transform:scaleY(.2)}96%,97.5%{opacity:1;transform:none}99.4%{opacity:1;transform:scaleY(.2)}100%{opacity:0;transform:scaleY(.2)}}\n@media (prefers-reduced-motion:reduce){.lid{animation:none}}\n"
  },
  "tauchen": {
    "titel": "hebt und senkt sich im Wasser",
    "aussen": false,
    "css": ".tauchen{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.tauchen{--d:6s;--h:10px;transform-box:fill-box;transform-origin:50% 100%;animation-name:tauchen;animation-duration:var(--d);animation-timing-function:ease-in-out}\n@keyframes tauchen{0%,100%{transform:none}50%{transform:translateY(var(--h))}}\n@media (prefers-reduced-motion:reduce){.tauchen{animation:none}}\n"
  },
  "knicksen": {
    "titel": "knickst zweimal kurz",
    "aussen": false,
    "css": ".knicksen{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.knicksen{--d:6s;--h:5px;transform-box:fill-box;transform-origin:50% 100%;animation-name:knicksen;animation-duration:var(--d);animation-timing-function:ease-in-out}\n@keyframes knicksen{0%,56%,66%,76%,100%{transform:none}61%,71%{transform:translateY(var(--h)) scaleY(.94)}}\n@media (prefers-reduced-motion:reduce){.knicksen{animation:none}}\n"
  },
  "wittern": {
    "titel": "hebt den Kopf und lauscht",
    "aussen": false,
    "css": ".wittern{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.wittern{--d:12s;--a:5deg;animation-name:wittern;animation-duration:var(--d);animation-timing-function:ease-in-out}\n@keyframes wittern{0%,18%,100%{transform:none}28%,52%{transform:rotate(var(--a))}62%,84%{transform:rotate(calc(var(--a)*-.6))}}\n@media (prefers-reduced-motion:reduce){.wittern{animation:none}}\n"
  },
  "hub": {
    "titel": "fährt nach unten, wartet und fährt wieder hoch",
    "aussen": false,
    "css": ".hub{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.hub{--d:12s;--h:14px;animation-name:hub;animation-duration:var(--d);animation-timing-function:ease-in-out}\n@keyframes hub{0%,12%,88%,100%{transform:none}40%,60%{transform:translateY(var(--h))}}\n@media (prefers-reduced-motion:reduce){.hub{animation:none}}\n"
  },
  "schere": {
    "titel": "Schere unter der Plattform faltet sich zusammen",
    "aussen": false,
    "css": ".schere{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.schere{--d:12s;--s:.5;animation-name:schere;animation-duration:var(--d);animation-timing-function:ease-in-out}\n@keyframes schere{0%,12%,88%,100%{transform:none}40%,60%{transform:scaleY(var(--s))}}\n@media (prefers-reduced-motion:reduce){.schere{animation:none}}\n"
  },
  "flattern": {
    "titel": "schneller Flügelschlag",
    "aussen": false,
    "css": ".flattern{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.flattern{--d:.25s;transform-box:fill-box;transform-origin:50% 100%;animation-name:flattern;animation-duration:var(--d)}\n@keyframes flattern{0%,100%{transform:none}50%{transform:scaleY(.45) skewX(8deg)}}\n@media (prefers-reduced-motion:reduce){.flattern{animation:none}}\n"
  },
  "schwirren": {
    "titel": "fliegt eine kleine Acht",
    "aussen": false,
    "css": ".schwirren{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.schwirren{--d:6s;--x:18px;--h:12px;transform-box:fill-box;transform-origin:50% 50%;animation-name:schwirren;animation-duration:var(--d);animation-timing-function:ease-in-out}\n@keyframes schwirren{0%,100%{transform:none}12%{transform:translate(var(--x),calc(var(--h)*-1)) rotate(-6deg)}25%{transform:translate(calc(var(--x)*1.5),0) rotate(5deg)}38%{transform:translate(var(--x),var(--h)) rotate(8deg)}62%{transform:translate(calc(var(--x)*-1),calc(var(--h)*-1)) rotate(-4deg)}75%{transform:translate(calc(var(--x)*-1.5),0) rotate(3deg)}88%{transform:translate(calc(var(--x)*-1),var(--h)) rotate(-5deg)}}\n@media (prefers-reduced-motion:reduce){.schwirren{animation:none}}\n"
  },
  "gleiten": {
    "titel": "segelt in weitem Bogen",
    "aussen": false,
    "css": ".gleiten{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.gleiten{--d:12s;--x:40px;--h:10px;transform-box:fill-box;transform-origin:50% 50%;animation-name:gleiten;animation-duration:var(--d);animation-timing-function:ease-in-out}\n@keyframes gleiten{0%,100%{transform:none}25%{transform:translate(var(--x),calc(var(--h)*-1)) rotate(-7deg)}50%{transform:translate(calc(var(--x)*1.6),var(--h)) rotate(4deg)}75%{transform:translate(calc(var(--x)*.5),calc(var(--h)*1.5)) rotate(9deg)}}\n@media (prefers-reduced-motion:reduce){.gleiten{animation:none}}\n"
  },
  "herzschlag": {
    "titel": "doppelter Herzschlag",
    "aussen": false,
    "css": ".herzschlag{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.herzschlag{--d:2s;--s:1.06;transform-box:fill-box;transform-origin:50% 50%;animation-name:herzschlag;animation-duration:var(--d);animation-timing-function:ease-out}\n@keyframes herzschlag{0%,42%,100%{transform:none}10%{transform:scale(var(--s))}20%{transform:scale(1.01)}28%{transform:scale(calc(1 + (var(--s) - 1)*.6))}}\n@media (prefers-reduced-motion:reduce){.herzschlag{animation:none}}\n"
  },
  "fallen": {
    "titel": "Blatt fällt und wird vom Wind getragen",
    "aussen": false,
    "css": ".fallen{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.fallen{--d:12s;--h:160px;--x:40px;transform-box:fill-box;transform-origin:50% 50%;animation-name:fallen;animation-duration:var(--d)}\n@keyframes fallen{0%{transform:translate(0,calc(var(--h)*-.5));opacity:0}8%{opacity:1}30%{transform:translate(var(--x),calc(var(--h)*-.2)) rotate(70deg)}60%{transform:translate(calc(var(--x)*.3),calc(var(--h)*.15)) rotate(150deg)}92%{opacity:1}100%{transform:translate(calc(var(--x)*1.4),calc(var(--h)*.5)) rotate(260deg);opacity:0}}\n@media (prefers-reduced-motion:reduce){.fallen{animation:none}}\n"
  },
  "steigen": {
    "titel": "Leuchtpunkt steigt langsam auf",
    "aussen": false,
    "css": ".steigen{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.steigen{--d:12s;--h:120px;--x:16px;transform-box:fill-box;transform-origin:50% 50%;animation-name:steigen;animation-duration:var(--d)}\n@keyframes steigen{0%{transform:translate(0,calc(var(--h)*.5));opacity:0}15%{opacity:1}35%{transform:translate(var(--x),calc(var(--h)*.15))}65%{transform:translate(calc(var(--x)*-1),calc(var(--h)*-.15))}85%{opacity:1}100%{transform:translate(0,calc(var(--h)*-.5));opacity:0}}\n@media (prefers-reduced-motion:reduce){.steigen{animation:none}}\n"
  },
  "welle": {
    "titel": "Stoffbahn einer Flagge, je Bahn versetzt",
    "aussen": false,
    "css": ".welle{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.welle{--d:2s;transform-box:view-box;transform-origin:0 0;animation-name:welle;animation-duration:var(--d)}\n@keyframes welle{0%{transform:translateY(calc(var(--h)*0)) skewY(calc(var(--a)*1))}12.5%{transform:translateY(calc(var(--h)*0.707)) skewY(calc(var(--a)*0.707))}25%{transform:translateY(calc(var(--h)*1)) skewY(calc(var(--a)*0))}37.5%{transform:translateY(calc(var(--h)*0.707)) skewY(calc(var(--a)*-0.707))}50%{transform:translateY(calc(var(--h)*0)) skewY(calc(var(--a)*-1))}62.5%{transform:translateY(calc(var(--h)*-0.707)) skewY(calc(var(--a)*-0.707))}75%{transform:translateY(calc(var(--h)*-1)) skewY(calc(var(--a)*0))}87.5%{transform:translateY(calc(var(--h)*-0.707)) skewY(calc(var(--a)*0.707))}100%{transform:translateY(calc(var(--h)*0)) skewY(calc(var(--a)*1))}}\n@media (prefers-reduced-motion:reduce){.welle{animation:none}}\n"
  },
  "falte": {
    "titel": "Schatten in der Stofffalte",
    "aussen": false,
    "css": ".falte{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.falte{--d:2s;animation-name:falte;animation-duration:var(--d)}\n@keyframes falte{0%,100%{opacity:.05}50%{opacity:.3}}\n@media (prefers-reduced-motion:reduce){.falte{animation:none}}\n"
  },
  "meridian": {
    "titel": "Längskante einer sich drehenden Kugel",
    "aussen": false,
    "css": ".meridian{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.meridian{--d:6s;transform-box:view-box;transform-origin:0 0;animation-name:meridian;animation-duration:var(--d)}\n@keyframes meridian{0%{transform:scaleX(-1)}12.5%{transform:scaleX(-0.924)}25%{transform:scaleX(-0.707)}37.5%{transform:scaleX(-0.383)}50%{transform:scaleX(0)}62.5%{transform:scaleX(0.383)}75%{transform:scaleX(0.707)}87.5%{transform:scaleX(0.924)}100%{transform:scaleX(1)}}\n@media (prefers-reduced-motion:reduce){.meridian{animation:none}}\n"
  },
  "facette": {
    "titel": "Spiegelplättchen auf einer sich drehenden Kugel",
    "aussen": false,
    "css": ".facette{animation:0s linear infinite;animation-play-state:var(--lauf,running);animation-delay:calc(var(--v,0s) - var(--t,0s))}\n.facette{--d:6s;transform-box:view-box;transform-origin:0 0;animation-name:facette;animation-duration:var(--d)}\n@keyframes facette{0%{transform:translateX(calc(var(--r)*-1)) scaleX(6.12e-17)}12.5%{transform:translateX(calc(var(--r)*-0.924)) scaleX(0.383)}25%{transform:translateX(calc(var(--r)*-0.707)) scaleX(0.707)}37.5%{transform:translateX(calc(var(--r)*-0.383)) scaleX(0.924)}50%{transform:translateX(calc(var(--r)*0)) scaleX(1)}62.5%{transform:translateX(calc(var(--r)*0.383)) scaleX(0.924)}75%{transform:translateX(calc(var(--r)*0.707)) scaleX(0.707)}87.5%{transform:translateX(calc(var(--r)*0.924)) scaleX(0.383)}100%{transform:translateX(calc(var(--r)*1)) scaleX(6.12e-17)}}\n@media (prefers-reduced-motion:reduce){.facette{animation:none}}\n"
  }
};
