"""Bewegliche Gesichter: Masse je Kopf und die Ebene fuer Augen und Mundinneres, gesteuert von rigs/mimik.js.
Der gezeichnete Kopf bleibt unveraendert. Seine Pfade werden nur in feinere Kurvenstuecke geteilt, damit sie sich weich
verschieben lassen. Alle Masse stehen im Koordinatensystem des Kopfes. 'rechts' ist die rechte Seite der Figur, im Bild links.

augen   oben/unten: Rand der Oeffnung von links nach rechts, gleiche Endpunkte. pupille: x,y,rx,ry. iris: rx,ry (fehlt, wenn
        die Oeffnung ganz in Irisfarbe steht). blick: groesster Weg der Pupille. glanz: Versatz und Radius des Lichtpunkts.
        zacken: einzelne Wimpern am Oberlid, je x und Laenge. wimpern/unterlinie: Strichstaerke der Lidraender. schluss: wo sich die Lider treffen, 0 oben, 1 unten.
brauen  mitte, radius: Zone, die sich hebt. innen: 1, wenn das innere Ende rechts liegt, sonst -1. hub: Weg in Einheiten.
mund    linie: Mitte der Mundlinie von links nach rechts. weite: groesste Oeffnung beim Sprechen. oben/unten: wie weit Ober- und
        Unterlippe die Haut mitnehmen. kinn: x-Bereich, in dem der Kiefer mitgeht. rand: wie weit die Mundwinkel links
        und rechts die Haut mitnehmen. enger: wie stark sich die beiden
        Winkel beim Runden bewegen. strich: halbe Strichstaerke, falls Lippen Linien sind."""
import json,pathlib,re
import pfad
from form import kurve
P=lambda s:[[float(v) for v in q.split(',')] for q in s.split()]
G={}
G['gitarrist']=dict(
 zone=(222,146,356,306),
 augen=dict(
  rechts=dict(oben=P('263.5,186.3 267,185.2 271,184.8 276,184.6 281,184.8 285,186.6 288,190 289.6,194.2'),unten=P('263.5,186.3 266,189.6 269.5,192.8 273.5,195.2 278,196.4 282,196.7 286,196.1 289.6,194.2'),
   pupille=[278.8,188.4,5.3,6],glanz=[.3,.2,1.7],glanzhoch=1.75,glanzdreh=.6,zacken=[[269.8,2.6],[273.6,3]],blick=[6,2.6],wimpern=3,unterlinie=1.6),
  links=dict(oben=P('322.6,198.6 324.3,196 327,194 330,193 333.5,192.6 336.5,193.1 338.4,195 338.8,197'),unten=P('322.6,198.6 323.4,200.6 326,201.7 329.5,202 333,201.4 336,200 338,198.4 338.8,197'),
   pupille=[329.6,196.4,3.1,4.2],glanz=[.9,-1.2,.9],glanzdreh=.6,glanzhoch=1.2,blick=[4,2],wimpern=2.6,unterlinie=1.4)),
 augfarbe='iris',
 schatten=dict(haut=['221,214! 226,250 250,274 290,300! 296,295! 264,268 242,247 230,228!','176,140! 192,172 200,205 206,214! 212,200 200,170!'],
  haar=['180,93! 222,99 252,113 284,118! 264,117 240,115 215,105!','172,104! 196,116 212,132 232,136! 214,140 194,128!','160,160! 182,186 190,215 198,238! 186,248 178,218 164,190!','304,60! 322,86 318,130! 330,104 326,76!']),
 brauen=dict(rechts=dict(mitte=[281,167],radius=[46,21],innen=1,hub=5),links=dict(mitte=[333,175],radius=[17,17],innen=-1,hub=3.6)),
 mund=dict(linie=P('268.5,241.7 274,243.9 280,246.2 287,247.6 294,248.6 301,249.7 308,251.7 315,251.7 321,250.9 328,249.6'),weite=15,oben=13,unten=34,kinn=[222,354],rand=[14,9],enger=[1,.3]),
 zahn=dict(bei=(284.6,247.8),box=(278.5,247,291.5,260),linie='M280.9 246.800C281.9 251.500 282.5 257 284.4 259.1C286.4 257.4 287.9 253.6 289.3 249.900L289 247.600Z',weiss='M282.7 249.200L287.500 250.600C287 252.700 286 255.300 284.700 256.200C283.500 255 283 252 282.700 249.200Z'))
# ---------------------------------------------------------------- Seite, Mass der Profile in figuren.py
S={}
S['gitarrist']=dict(zone=(46,108,112,216),grund=False,augfarbe='iris',
 augen=dict(nah=dict(oben=P('78.2,137.6 81,135.9 84.5,135.2 88.5,135.6 92.6,137.8'),unten=P('78.2,137.6 79.8,140.6 83,142.5 87.6,142.2 92.6,137.8'),pupille=[82.6,138.5,2.3,3.4],glanz=[.5,-.7,.8],glanzhoch=1.5,glanzdreh=.5,blick=[-3,1.6],wimpern=3,unterlinie=1.6)),
 brauen=dict(nah=dict(mitte=[84,126],radius=[34,13],innen=-1,hub=4)),
 mund=dict(profil=True,mitte=[67,180],radius=[17,12],vor=4,ecke=[92,172],eckradius=[26,20]))
def ohne_zahn(teile,box):
    """nimmt den Reisszahn aus der Mundlinie, er liegt dann als eigenes Teil darueber und haengt an der Oberlippe"""
    x0,y0,x1,y1=box; o=[]; drin=lambda p:x0<=p[0]<=x1 and y0<=p[1]<=y1
    for t in teile:
        b=pfad.rahmen(t)
        if drin(b[:2]) and drin(b[2:]): continue
        P_=[t['start']]+[k[4:] for k in t['kurven']]
        if any(drin(p) and p[1]>y0+5.2 for p in P_) and b[2]-b[0]<90:
            k=t['kurven']; a=t['start']; neu=[]; luecke=False
            for q in k:
                e=q[4:]
                if drin(e) and e[1]>y0+4.2: luecke=True; continue
                s=neu[-1][4:] if neu else a
                neu.append((s[0]+(e[0]-s[0])/3,s[1]+(e[1]-s[1])/3,s[0]+(e[0]-s[0])*2/3,s[1]+(e[1]-s[1])*2/3,*e) if luecke else q); luecke=False
            t=dict(t,kurven=neu)
        o.append(t)
    return o
def masse(d,augen): return json.dumps(dict(augen=augen,brauen=d.get('brauen',{}),mund=d.get('mund')),separators=(',',':'))
def lebendig(d,pal):
    """Augen als eigene Ebene, mimik.js fuellt die leeren Pfade"""
    L=pal['linie']; live=''; augen={}; lid=d.get('lidfarbe','haut')
    f=lambda farbe,form:f'<path data-form="{form}" data-farbe="{farbe}" fill="{pal[farbe]}" d=""/>'
    s=lambda form,w:f'<path data-form="{form}" fill="none" stroke="{L}" stroke-width="{w:g}" stroke-linecap="round" d=""/>' if w else ''
    iris=lambda a:f(d.get('irisfarbe','iris'),'iris').replace(' d=""',f' stroke="{L}" stroke-width="{a["irisrand"]:.2g}" d=""') if 'irisrand' in a else f(d.get('irisfarbe','iris'),'iris')
    # schwarzer Grund deckt die gezeichnete Oeffnung ganz ab; im Profil unnoetig, dort ruhen die gezeichneten Augen
    grund=f'<path data-form="weiss" fill="{L}" stroke="{L}" stroke-width="3.4" d=""/>' if d.get('grund',True) else ''
    for n,a in d['augen'].items():
        live+=f'<g data-auge="{n}">{grund}{f(d.get("augfarbe","weiss"),"weiss")}{iris(a) if "iris" in a else ""}{f(d.get("pupillenfarbe","linie"),"pupille")}{f(d.get("glanzfarbe","iris"),"glanz") if "glanz" in a else ""}{f(lid,"lid")}{f(lid,"unterlid")}{s("unterlinie",a.get("unterlinie"))}{s("wimpern",a.get("wimpern"))}{f("linie","zacken") if "zacken" in a else ""}</g>'
        augen[n]={k:v for k,v in a.items() if k not in('wimpern','unterlinie','irisrand')}
    return live,augen
def kopf(fig,svg,pal):
    """svg: Inhalt eines neutralen Kopfes. Ergebnis: Gruppe mit verformbarer Zeichnung und lebendiger Ebene"""
    d=G[fig]; inhalt=re.sub(r'^.*?<svg[^>]*>','',svg,flags=re.S).rsplit('</svg>',1)[0]; z=d.get('zahn')
    def teil(m):
        farbe,rest,p=m[1],m[2],pfad.lies(m[3])
        if z: p=ohne_zahn(p,z['box'])
        return f'<path data-farbe="{farbe}"{rest} d="{pfad.text([pfad.feiner(q,d["zone"],7) for q in p])}"/>'+''.join(f'<path data-farbe="{farbe}_s" fill="{pal[farbe+"_s"]}" d="{pfad.text([pfad.feiner(q,d["zone"],7) for q in pfad.lies(kurve(x,True))])}"/>' for x in d.get('schatten',{}).get(farbe,[]))
    basis=re.sub(r'<path id="([^"]*)"([^>]*?) d="([^"]*)"\s*/>',teil,inhalt); L=pal['linie']
    live,augen=lebendig(d,pal)
    mund=''
    if 'mund' in d and not d['mund'].get('profil'): mund=''.join(f'<path data-innen="{n}" data-farbe="{c}" fill="{pal[c]}" d=""/>' for n,c in(('hoehle','mund'),('zunge','zunge'),('zaehne','weiss')))
    zahn=f'<g data-zahn="{z["bei"][0]},{z["bei"][1]}"><path fill="{L}" d="{z["linie"]}"/><path data-farbe="weiss" fill="{pal["weiss"]}" d="{z["weiss"]}"/></g>' if z else ''
    return f"<g data-gesicht='{masse(d,augen)}'><g data-verformbar=\"\">{basis}</g><g data-lebendig=\"\" display=\"none\">{live}{mund}</g>{zahn}</g>"
def seite(fig,kopf_,mund,auge,braue,pal):
    """Kopf der Seitenansicht: gezeichnete Teile verformbar, die gezeichneten Augen ruhen, wenn die lebendigen erscheinen"""
    d=S[fig]; live,augen=lebendig(d,pal); fein=lambda t:re.sub(r'(<path[^>]*? d=")([^"]+)"',lambda m:m[1]+pfad.text([pfad.feiner(q,d['zone'],7) for q in pfad.lies(m[2])])+'"',t)
    return f"<g data-gesicht='{masse(d,augen)}'><g data-verformbar=\"\">{fein(kopf_)}</g>{mund}<g data-ruhend=\"\">{auge}</g><g data-lebendig=\"\" display=\"none\">{d["dazu"](pal)[0] if "dazu" in d else ""}{live}{d["dazu"](pal)[1] if "dazu" in d else ""}</g><g data-verformbar=\"\">{fein(braue)}</g></g>"
