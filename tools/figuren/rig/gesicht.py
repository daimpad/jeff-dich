"""Bewegliche Gesichter: Masse je Kopf und die Ebene fuer Augen und Mundinneres, gesteuert von rigs/mimik.js.
Der gezeichnete Kopf bleibt unveraendert. Seine Pfade werden nur in feinere Kurvenstuecke geteilt, damit sie sich weich
verschieben lassen. Alle Masse stehen im Koordinatensystem des Kopfes. 'rechts' ist die rechte Seite der Figur, im Bild links.

augen   oben/unten: Rand der Oeffnung von links nach rechts, gleiche Endpunkte. pupille: x,y,rx,ry. iris: rx,ry (fehlt, wenn
        die Oeffnung ganz in Irisfarbe steht). blick: groesster Weg der Pupille. glanz: Versatz und Radius des Lichtpunkts. licht: heller Schein in der Iris, Versatz und Radien.
        aussen: Lidstriche oben und unten um diesen Wert nach aussen, damit die Oeffnung ihre Groesse behaelt.
        zacken: einzelne Wimpern am Oberlid, je x und Laenge; negative Laenge: nach oben gebogen, dritter Wert neigt die Spitze. wimpern/unterlinie: Strichstaerke der Lidraender. schluss: wo sich die Lider treffen, 0 oben, 1 unten.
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
G['bassistin']=dict(
 zone=(130,290,266,440),
 augen=dict(
  rechts=dict(oben=P('146.5,331.4 149,329.2 152,328 155,328.2 159,327.4 163,328.8 166,332 168,336.2'),unten=P('146.5,331.4 148,334.2 151,336.8 156,338.6 160,339.2 164,338.6 168,336.2'),
   pupille=[160,333.2,3,3],iris=[6.5,6.3],glanz=[-1.9,-2.4,1],blick=[4,2],wimpern=2.4,unterlinie=1.4,aussen=[1.2,0.7]),
  links=dict(oben=P('200.5,335.6 204,332 208,329 212,326.8 217,325.8 222,326.4 226,328 229,330'),unten=P('200.5,335.6 203,336.6 209,337 216,337 221,336.4 225,334 229,330'),
   pupille=[217.6,330.2,3.2,3.3],iris=[6.8,6.6],glanz=[-2.2,-2.6,1.1],blick=[6,2],wimpern=3,unterlinie=1.6,aussen=[1.5,0.8])),
 glanzfarbe='weiss',
 schatten=dict(haut=['257,378! 248,396 226,412 202,424 178,427! 200,417 224,401 244,381!','330,304! 318,328 304,350 290,360! 300,342 314,322!'],haar=['304,240! 298,272 284,296 268,318! 290,306 306,290 312,268!','296,398! 304,410 318,420 336,420! 322,426 306,424 296,414!']),
 brauen=dict(rechts=dict(mitte=[153,313],radius=[24,16],innen=1,hub=2.6),links=dict(mitte=[214,307],radius=[42,17],innen=-1,hub=5)),
 mund=dict(linie=P('158,386 164,387.4 170,389 176,390.2 182,390.2 188,389.6 194,388.8 200,388 206,386 212,382.6 217,380'),weite=14,oben=12,unten=38,kinn=[136,258],rand=[12,14],enger=[.8,1]))
G['saengerin']=dict(
 zone=(248,110,374,250),
 augen=dict(
  rechts=dict(oben=P('275,140.4 280,139.6 285,137 290,136.6 294,138 299,141.2 303.5,145'),unten=P('275,140.4 277,143.6 281,146.6 287,148.6 292,148.2 298,146.6 303.5,145'),
   pupille=[288.3,141.8,3.2,3],iris=[7.2,7],glanz=[-2.3,-3.2,.9],glanzhoch=1.6,blick=[6,2],wimpern=3,unterlinie=1.6,aussen=[1.5,0.8]),
  links=dict(oben=P('338.8,145 340,142.8 344,139.6 349,137.8 354,137.4 358,139 362,141.8'),unten=P('338.8,145 341,147 345,148.7 350,149.4 354,148.6 358,145.6 362,141.8'),
   pupille=[349.5,142,3.2,3],iris=[7.2,7],glanz=[-2.4,-3.2,.9],glanzhoch=1.6,blick=[5,2],wimpern=2.8,unterlinie=1.6,aussen=[1.4,0.8])),
 glanzfarbe='weiss',
 schatten=dict(haut=['258,205! 274,219 300,234 322,240 338,232! 320,230 298,221 276,206!','250,146! 249,172 256,198! 261,180 258,158!','271,222! 271,235! 291,251! 306,255.5! 335.5,253.5! 335.5,238!'],haar=['252,212! 257,240 266,262! 256,250 246,226!','214,206! 212,236 220,254! 226,238 222,214!']),
 brauen=dict(rechts=dict(mitte=[297,127],radius=[32,12],innen=1,hub=4.5),links=dict(mitte=[352,125],radius=[22,14],innen=-1,hub=4.5)),
 mund=dict(linie=P('297,202 302,201 308,202 315,201.4 322,200.9 330,200.4 338,200 343,200.4 348,199.8'),weite=15,oben=12,unten=36,kinn=[252,366],rand=[13,11],enger=[1,.7]))
G['schlagzeuger']=dict(
 zone=(214,146,336,300),
 augen=dict(
  rechts=dict(oben=P('228.5,181 230,179.2 232,178.6 234,179 237,180 240,181 243,181.2 246.5,182.8'),unten=P('228.5,181 230,183.6 233,186.2 237,187.2 241,186.6 244,185.2 246.5,182.8'),
   pupille=[238.4,180.4,3.7,3.6],blick=[4.5,2],wimpern=2.6,unterlinie=1.6,aussen=[1.3,0.8]),
  links=dict(oben=P('281,182.4 284,179.6 287,178.2 290,178.6 293,178.2 296,177 300,176.8 303.5,178.7'),unten=P('281,182.4 284,184.8 288,185.8 293,185.7 298,184.2 302,181.4 303.5,178.7'),
   pupille=[293,179.2,3.7,3.9],blick=[6,2],wimpern=2.8,unterlinie=1.8,aussen=[1.4,0.9])),
 schatten=dict(haut=['330,238! 322,252 300,272 284,285 254,284! 278,276 300,259 316,240!','389,152! 378,176 364,196 350,212! 360,190 374,168!'],haar=['405,146! 402,166 388,180! 396,162!','392,196! 380,206 366,212! 376,200!']),
 brauen=dict(rechts=dict(mitte=[236,171],radius=[25,11],innen=1,hub=3),links=dict(mitte=[284,171],radius=[30,13],innen=-1,hub=3.6)),
 mund=dict(linie=P('239.5,240.6 245,238.6 255,238.2 270,238.2 285,238.7 290,240 294,242'),weite=16,oben=12,unten=38,kinn=[222,336],rand=[13,13],enger=[.8,.8]))
# ---------------------------------------------------------------- Seite, Mass der Profile in figuren.py
S={}
S['gitarrist']=dict(zone=(46,108,112,216),grund=False,augfarbe='iris',
 augen=dict(nah=dict(oben=P('78.2,137.6 81,135.9 84.5,135.2 88.5,135.6 92.6,137.8'),unten=P('78.2,137.6 79.8,140.6 83,142.5 87.6,142.2 92.6,137.8'),pupille=[82.6,138.5,2.3,3.4],glanz=[.5,-.7,.8],glanzhoch=1.5,glanzdreh=.5,blick=[-3,1.6],wimpern=3,unterlinie=1.6)),
 brauen=dict(nah=dict(mitte=[84,126],radius=[34,13],innen=-1,hub=4)),
 mund=dict(profil=True,mitte=[67,180],radius=[17,12],vor=4,ecke=[92,172],eckradius=[26,20]))
# lidlinie, unterstrich: die gezeichneten Lidstriche. zu: Lidstrich des geschlossenen Auges. falte: die Falte darunter bleibt beim Lidschlag liegen
S['bassistin']=dict(zone=(54,196,130,284),grund=False,
 augen=dict(nah=dict(oben=P('79,215.5 82,215.1 86,215 90,215.4 93,216'),unten=P('79,215.5 79.4,220 82,223.8 88,220.6 93,216'),pupille=[81.6,219.2,1.35,2.25],iris=[2.7,4.1],blick=[-2.2,1.4],
  zu=P('74.5,217 81,222.4 89,222 99.5,215'),lidlinie=P('74.5,216 80,213.8 90,215 99.5,211.5'),unterstrich=P('79,225.8 84.5,224.2 91,220 96,214.5'),wimpern=3,unterlinie=1.5)),
 brauen=dict(nah=dict(mitte=[84,205],radius=[32,12],innen=-1,hub=4)),
 mund=dict(profil=True,mitte=[69,256],radius=[15,12],vor=4,ecke=[82,255],eckradius=[22,17]))
S['saengerin']=dict(zone=(28,98,114,194),grund=False,
 augen=dict(nah=dict(oben=P('57,117 60,116.6 64,116.5 68,116.6 72,117'),unten=P('57,117 57.6,122 61,126.2 66,123 72,117'),pupille=[60,121,1.35,2.25],iris=[2.7,4.1],blick=[-2.2,1.4],
  zu=P('51,118.6 58,123.6 67,123.6 77,117.2'),lidlinie=P('51,117.4 57,115.4 67,116 77,113.8'),unterstrich=P('57.5,128 62,126.6 69,122.4 74.5,116'),wimpern=3,unterlinie=1.5)),
 brauen=dict(nah=dict(mitte=[62,106],radius=[32,12],innen=-1,hub=4)),
 mund=dict(profil=True,mitte=[46,163],radius=[15,12],vor=4,ecke=[60,163],eckradius=[22,17]))
S['schlagzeuger']=dict(zone=(56,118,122,222),grund=False,
 augen=dict(nah=dict(oben=P('86.5,141 89,140.4 93,140.2 96,140.4 99.5,141'),unten=P('86.5,141 87.5,144 91,146 96,144.4 99.5,141'),pupille=[91,142.8,2.4,2.6],blick=[-2,1],
  zu=P('80,143.5 88,146.4 97,145.2 107,139.8'),lidlinie=P('80,142 88,139.6 97,140 107,138.5'),unterstrich=P('83.5,145.5 89.5,149.6 98,147 104.5,142.5'),falte=1,wimpern=3,unterlinie=1.5)),
 brauen=dict(nah=dict(mitte=[91,128],radius=[34,12],innen=-1,hub=4)),
 mund=dict(profil=True,mitte=[75,190],radius=[14,14],vor=3.4,ecke=[101,174],eckradius=[22,18]))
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
    grund=f'<path data-form="grund" fill="{L}" stroke="{L}" stroke-width="3.4" d=""/>' if d.get('grund',True) else ''
    for n,a in d['augen'].items():
        live+=f'<g data-auge="{n}">{grund}{f(d.get("augfarbe","weiss"),"weiss")}{iris(a) if "iris" in a else ""}{f("iris_h","licht") if "licht" in a else ""}{f(d.get("pupillenfarbe","linie"),"pupille")}{f(d.get("glanzfarbe","iris"),"glanz") if "glanz" in a else ""}{f(lid,"lid")}{f(lid,"unterlid")}{s("unterlinie",a.get("unterlinie"))}{s("wimpern",a.get("wimpern"))}{f("linie","zacken") if "zacken" in a else ""}</g>'
        augen[n]={k:v for k,v in a.items() if k not in('wimpern','unterlinie','irisrand')}
    return live,augen
def kopf(fig,svg,pal):
    """svg: Inhalt eines neutralen Kopfes. Ergebnis: Gruppe mit verformbarer Zeichnung und lebendiger Ebene"""
    d=G[fig]; inhalt=re.sub(r'^.*?<svg[^>]*>','',svg,flags=re.S).rsplit('</svg>',1)[0]; z=d.get('zahn')
    def teil(m):
        if m[1]=='schatten': return '' # aus schattenton.mjs, hier gelten die eigenen Schattenformen unter 'schatten'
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
