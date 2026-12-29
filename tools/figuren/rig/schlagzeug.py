"""Schlagzeug fuer die beweglichen Figuren: ein raeumliches Modell, aus dem jede Ansicht gerechnet wird.
Achsen: x zur linken Seite der Figur, y nach unten (Boden bei 1000), z nach vorn; Ursprung unter dem Hocker. Aufbau und Farben
wie im Motiv instrumente/schlagzeug.svg (rechtshaendig): Hi-Hat links, Tom ueber der Basstrommel, Standtom und Ride rechts."""
import json,math
from form import Teil,WK
FARBEN=dict(kessel='#B3241A',kessel_s='#85190F',fell='#F0E2C0',fell_s='#D2C096',messing='#D8A234',messing_s='#A87A1E',flamme='#F08A1C',reifen='#A8682F',metall_s='#9BA1A7',schwarz_s='#2A2E35')
BODEN,E=1000,.16 # Boden; so viel tiefer erscheint, was naeher am Betrachter steht (Blick leicht von oben)
def norm(v): l=math.sqrt(sum(a*a for a in v)); return tuple(a/l for a in v)
def kreuz(a,b): return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def plus(a,b,k=1): return tuple(p+q*k for p,q in zip(a,b))
def huelle(P):
    """kleinste umschliessende Form, im Uhrzeigersinn"""
    P=sorted(set((round(x,2),round(y,2)) for x,y in P)); o=[]
    for Q in(P,P[::-1]):
        h=[]
        for p in Q:
            while len(h)>1 and (h[-1][0]-h[-2][0])*(p[1]-h[-2][1])-(h[-1][1]-h[-2][1])*(p[0]-h[-2][0])<=0: h.pop()
            h.append(p)
        o+=h[:-1]
    return o
class Sicht:
    """vorn, hinten, links, rechts (rechts wird gespiegelt eingesetzt, die Figur blickt auch dort nach links)"""
    def __init__(s,name,pal,mitte=0): s.n,s.pal,s.m=name,pal,mitte; s.v={'vorn':(0,-E,1),'hinten':(0,-E,-1),'links':(1,-E,0),'rechts':(-1,-E,0)}[name]
    def p(s,q): x,y,z=q; return {'vorn':(x,y+E*z),'hinten':(-x,y-E*z),'links':(s.m-z,y+E*x),'rechts':(s.m-z,y-E*x)}[s.n]
    def tiefe(s,q): return sum(a*b for a,b in zip(q,s.v))
    def basis(s,a):
        a=norm(a); u=norm(kreuz(a,(0,0,1) if abs(a[2])<.9 else (0,1,0))); return u,kreuz(a,u)
    def kreis(s,c,a,r,n=40,w0=0,w1=360,xyz=False):
        u,w=s.basis(a); o=[]
        for i in range(n if w1-w0==360 else n+1):
            t=math.radians(w0+(w1-w0)*i/n); q=plus(plus(c,u,r*math.cos(t)),w,r*math.sin(t)); o.append(q if xyz else s.p(q))
        return o
    def zu_mir(s,a): return sum(p*q for p,q in zip(a,s.v))>0
def eck(P): return 'M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in P)+'Z'
def fl(T,farbe,P,w=WK): L=T.pal['linie']; T.roh(f'<path data-farbe="{farbe}" fill="{T.pal[farbe]}"'+(f' stroke="{L}" stroke-width="{w:g}"' if w else '')+f' d="{eck(P)}"/>')
def rohr(T,S,*l,b=7,farbe='metall'):
    """Rohr mit gleichmaessiger Aussenlinie, Glanz bleibt weg, Schatten an einer Seite"""
    P=[S.p(q) for q in l]; d='M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in P)
    for f,w in(('linie',b+5),(farbe,b)): T.roh(f'<path data-farbe="{f}" fill="none" stroke="{T.pal[f]}" stroke-width="{w:g}" d="{d}"/>')
def trommel(T,S,c0,c1,r,boeckchen=8,reif='metall',breit=9,dreh=11):
    """Kessel zwischen c0 und c1 mit Spannreifen, Boeckchen und den sichtbaren Fellen"""
    a=norm(plus(c1,c0,-1)); L=math.dist(c0,c1); u,w=S.basis(a); K=lambda t,r_=r:S.kreis(plus(c0,a,t),a,r_)
    fl(T,'kessel',huelle(K(0)+K(L)))
    # Schatten: Streifen der Mantelflaeche auf der unteren, im Bild rechten Seite
    n=lambda t:tuple(u[i]*math.cos(t)+w[i]*math.sin(t) for i in range(3)); W=[math.radians(3*i) for i in range(120)]
    licht=lambda t:(lambda q,m:(q[0]-m[0])*.8+(q[1]-m[1])*.6)(S.p(plus(c0,n(t),r)),S.p(c0)); sicht=[t for t in W if S.zu_mir(n(t))]; gross=max(map(licht,sicht)); dunkel=[t for t in sicht if licht(t)>gross*.62]
    if dunkel: # zusammenhaengend sortieren
        i=max(range(len(dunkel)),key=lambda j:(dunkel[j]-dunkel[j-1])%(2*math.pi)); dunkel=dunkel[i:]+dunkel[:i]; q=lambda t,z:S.p(plus(plus(c0,n(t),r-1.2),a,z)); fl(T,'kessel_s',[q(t,2) for t in dunkel]+[q(t,L-2) for t in dunkel[::-1]],0)
    sichtbar=lambda:(lambda i:sicht[i:]+sicht[:i])(max(range(len(sicht)),key=lambda j:(sicht[j]-sicht[j-1])%(2*math.pi)))
    band=lambda t0:(lambda w_:[S.p(plus(plus(c0,n(t),r+2.5),a,t0)) for t in w_]+[S.p(plus(plus(c0,n(t),r+2.5),a,t0+breit)) for t in w_[::-1]])(sichtbar()) # nur der sichtbare Streifen des Reifens
    for i in range(boeckchen):
        t=math.radians(dreh+i*360/boeckchen)
        if sum(p*q for p,q in zip(n(t),S.v))<.12: continue
        q=lambda z:plus(plus(c0,n(t),r+2),a,z); rohr(T,S,q(breit*.6),q(L-breit*.6),b=1.6); m=L*.5
        for z in((L*.3,L*.7) if L>70 else (m,)): rohr(T,S,q(z-5),q(z+5),b=5)
    for t0,vor in((0,not S.zu_mir(plus((0,0,0),a,-1))),(L-breit,not S.zu_mir(a))): fl(T,reif,band(t0),2.4)
    for t,ax in((0,plus((0,0,0),a,-1)),(L,a)):
        if S.zu_mir(ax): fl(T,reif,K(t,r+2.5),2.4); fl(T,'fell',K(t,r-3.5),1.8)
def flammen(S,c,r,k=1):
    """Flammen auf dem vorderen Fell, Zeichnung wie im Motiv"""
    l=[(-82,40),(-80,0),(-66,-34),(-58,-52),(-54,-30),(-46,-20),(-36,-44),(-38,-66),(-22,-56),(-16,-74),(2,-112),(4,-86),(14,-62),(24,-44),(34,-58),(33,-40),(44,-26),(54,-44),(60,-24),(74,-6),(82,30),(76,58),(54,84),(20,98),(-20,98),(-56,80)]
    ecken={3,5,7,8,10,13,14,17,19}; return [(*S.p((c[0]+x*r/120*k,c[1]+y*r/120,c[2])),i in ecken) for i,(x,y) in enumerate(l)]
def becken(T,S,name,c,a,r,kuppel=.2,flach=False):
    """Becken mit Kuppe und Filz; die Gruppe laesst sich zum Nachschwingen drehen"""
    x,y=S.p(c); T.roh(f'<g data-becken="{name}" data-px="{x:.1f}" data-py="{y:.1f}">'); a=norm(a); b=plus(c,a,r*.12)
    rand=huelle(S.kreis(c,a,r)+S.kreis(plus(c,a,-3),a,r)); fl(T,'messing',huelle(rand+S.kreis(b,a,r*kuppel*1.5)),2.6)
    P=S.kreis(c,a,r*.97); k=S.kreis(b,a,r*kuppel*1.6); h=len(P); u=sorted(P,key=lambda q:q[0]*.4+q[1])[-h//3:]
    mitte=S.p(c); u=[q for q in P if (q[0]-mitte[0])*.5+(q[1]-mitte[1])*2.2>r*.34]
    if len(u)>3:
        i=max(range(len(u)),key=lambda j:math.dist(u[j],u[j-1])); u=u[i:]+u[:i]; fl(T,'messing_s',u+[(mitte[0]+(q[0]-mitte[0])*.82,mitte[1]+(q[1]-mitte[1])*.62) for q in u[::-1]],0)
    fl(T,'messing',huelle(S.kreis(plus(c,a,r*.05),a,r*kuppel)+S.kreis(b,a,r*kuppel*.6)),1.8)
    if not flach: rohr(T,S,plus(c,a,r*.1),plus(c,a,r*.1+11),b=7,farbe='schwarz')
    T.roh('</g>')
def dreibein(T,S,x,z,hoch,weit=62,w0=30,oben=None):
    """Staender: drei Beine, Streben, Rohr bis oben, Gummifuesse"""
    m=(x,hoch,z); B=[(x+weit*math.cos(math.radians(w0+i*120)),BODEN-3,z+weit*math.sin(math.radians(w0+i*120))) for i in range(3)]; k=BODEN-weit*1.25
    for q in sorted(B,key=S.tiefe):
        rohr(T,S,(x,k,z),q,b=5); rohr(T,S,(x,BODEN-weit*.42,z),(x+(q[0]-x)*.55,BODEN-weit*.6,z+(q[2]-z)*.55),b=3); rohr(T,S,(x+(q[0]-x)*.93,q[1]-6,z+(q[2]-z)*.93),q,b=9,farbe='schwarz')
    rohr(T,S,(x,BODEN-weit*.36,z),m,b=7)
    for y in(k,(k+hoch)/2): rohr(T,S,(x,y-6,z),(x,y+6,z),b=11)
# ---------------------------------------------------------------- Aufbau
SNARE=((66,656,170),(0,-1,.05),80,56); TOM=((-38,576,306),(0,-.93,-.36),70,88); STAND=((-222,664,128),(0,-1,0),88,176); BASS=((-62,862,286),(-62,862,424),136)
HIHAT=((214,600,206),(0,-1,-.03),78); CRASH=((-168,424,330),(.12,-.97,-.07),98); RIDE=((-292,478,226),(.2,-.97,-.04),106); CRASH2=((206,404,352),(-.14,-.97,-.07),92)
HOCKER=(0,714,-6)
def auf(c,a,dx,dz): a=norm(a); return (c[0]+dx,c[1]+(a[0]*dx+a[2]*dz)/-a[1]*1,c[2]+dz) # Punkt auf der Flaeche, versetzt nach x und z
ZIELE=dict(snare=auf(*SNARE[:2],0,-8),tom=auf(*TOM[:2],0,-16),stand=auf(*STAND[:2],22,-6),hihat=auf(*HIHAT[:2],-24,-26),crash=auf(*CRASH[:2],14,-52),ride=auf(*RIDE[:2],38,-20),crash2=auf(*CRASH2[:2],-14,-52))
def teile(S):
    """[(Name, Ort fuer die Reihenfolge, zeichnen)]"""
    T=lambda:Teil(S.pal); o=[]
    def dazu(name,ort,f): t=T(); f(t); o.append((name,S.tiefe(ort),str(t)))
    def tr(d): c,a,r,h=d; a=norm(a); return plus(c,a,-h),c,r # Schlagfell oben
    def snare(t):
        u,c,r=tr(SNARE); dreibein(t,S,c[0],c[2],u[1]+30,56,90)
        for w in(20,140,260): q=(c[0]+(r-6)*math.cos(math.radians(w)),u[1]+4,c[2]+(r-6)*math.sin(math.radians(w))); rohr(t,S,(c[0],u[1]+34,c[2]),q,b=5)
        trommel(t,S,u,c,r)
    def tom(t):
        u,c,r=tr(TOM); trommel(t,S,u,c,r,6,dreh=25)
        if S.n=='vorn':
            m=S.p(plus(plus(u,c),(0,0,0))); q=S.p(tuple((a+b)/2 for a,b in zip(u,c))); fl_=[(-34,14),(-34,-2),(-26,-14),(-24,-2),(-12,4),(-8,-12),(2,-22),(4,-8),(14,-2),(20,-16),(28,-20),(28,-4),(34,14)]; t.f('flamme',[(q[0]-8+x*1.05,q[1]+x*0+y+4,i in(0,2,4,6,8,10,12)) for i,(x,y) in enumerate(fl_)])
    def stand(t):
        u,c,r=tr(STAND)
        W=[25,145,265]
        def bein(w,): q=lambda k,y:(c[0]+(r+k)*math.cos(math.radians(w)),y,c[2]+(r+k)*math.sin(math.radians(w))); rohr(t,S,q(7,c[1]+62),q(7,BODEN-30),q(12,BODEN-4),b=6); rohr(t,S,q(11,BODEN-12),q(12,BODEN-3),b=10,farbe='schwarz')
        vor=lambda w:S.zu_mir((math.cos(math.radians(w)),0,math.sin(math.radians(w))))
        [bein(w) for w in W if not vor(w)]; trommel(t,S,u,c,r); [bein(w) for w in W if vor(w)]
    def bass(t):
        c0,c1,r=BASS
        spitz=lambda s:rohr(t,S,(c0[0]+s*(r-8),c0[1]+44,c1[2]-34),(c0[0]+s*(r+34),BODEN-4,c1[2]+6),b=7)
        [spitz(s) for s in(-1,1) if S.n=='hinten' or (S.n in('links','rechts') and s*S.v[0]<0)]
        trommel(t,S,c0,c1,r,8,'reifen',13,22)
        if S.n=='vorn': t.f('flamme',flammen(S,c1,r)); x,y=S.p((c1[0]+62,c1[1]+62,c1[2])); t.k('schwarz',x,y,25,2)
        [spitz(s) for s in(-1,1) if S.n=='vorn' or (S.n in('links','rechts') and s*S.v[0]>0)]
    def tomhalter(t): c=TOM[0]; rohr(t,S,(BASS[0][0]+24,BASS[0][1]-120,318),(BASS[0][0]+24,650,318),(c[0]-10,632,312),b=9)
    def pedal(t):
        x=-96; z0,z1=150,262
        t.fl('metall',[(*S.p(q),True) for q in((x-19,BODEN-4,z0),(x+19,BODEN-4,z0),(x+17,BODEN-30,z1),(x-17,BODEN-30,z1))],2.4)
        for s in(-1,1): rohr(t,S,(x+s*24,BODEN-3,z1+4),(x+s*24,BODEN-84,z1+4),b=6)
        rohr(t,S,(x-26,BODEN-82,z1+4),(x+26,BODEN-82,z1+4),b=6); rohr(t,S,(x+6,BODEN-82,z1+4),(x+8,BODEN-146,z1-22),b=4); q=(x+8,BODEN-150,z1-22); fl(t,'fell',huelle(S.kreis(q,(0,0,1),13)+S.kreis(plus(q,(0,0,14)),(0,0,1),13)),2.4)
    def hihatfuss(t):
        c=HIHAT[0]; dreibein(t,S,c[0],c[2],c[1]+20,66,30)
        x,z0,z1=118,128,236; t.fl('metall',[(*S.p(q),True) for q in((x-17,BODEN-4,z0),(x+17,BODEN-4,z0),(x+60,BODEN-26,z1-20),(x+32,BODEN-26,z1-8))],2.4)
    def hihat(t):
        c,a,r=HIHAT; rohr(t,S,plus(c,(0,1,0),26),plus(c,(0,1,0),6),b=12,farbe='schwarz')
        P=huelle(S.kreis(plus(c,a,-6),a,r)+S.kreis(plus(c,a,-15),a,r*.4)); fl(t,'messing_s',P,2.6); rohr(t,S,c,plus(c,(0,-1,0),62),b=4)
        becken(t,S,'hihat',c,a,r,.24); 
    def galgen(d,fuss,gelenk):
        c,a,r=d; a=norm(a)
        def f(t): dreibein(t,S,fuss[0],fuss[1],gelenk,70,50); rohr(t,S,(fuss[0],gelenk+4,fuss[1]),plus(c,a,-8),b=6); g_=S.p((fuss[0],gelenk+4,fuss[1])); t.k('metall',*g_,7,2); t.k('schwarz',*S.p(plus(c,a,-6)),6,2)
        return f
    def hocker(t):
        x,y,z=HOCKER; g=1.5 if S.n=='hinten' else 1; y+=20 if g>1 else 0; dreibein(t,S,x,z,y+30,72,90); fl(t,'schwarz',huelle(sum((S.kreis((x,y+h,z),(0,1,0),r*g) for h,r in((0,66),(3,71.5),(8,75),(15,76),(22,75),(27,71.5),(30,66))),[])))
    dazu('hocker',HOCKER,hocker); dazu('snare',SNARE[0],snare); dazu('tomhalter',plus(TOM[0],S.v,-1) if S.n in('vorn','hinten') else TOM[0],tomhalter); dazu('tom',TOM[0],tom); dazu('stand',STAND[0],stand); dazu('bass',(BASS[0][0],800,350),bass); dazu('pedal',(-96,950,200),pedal); dazu('hihatfuss',(HIHAT[0][0],900,HIHAT[0][2]),hihatfuss)
    dazu('hihat',HIHAT[0],hihat)
    for n,d,fuss,gel in(('crash',CRASH,(-190,300),520),('ride',RIDE,(-318,216),560),('crash2',CRASH2,(222,330),500)): dazu(n+'fuss',(fuss[0],800,fuss[1]),galgen(d,fuss,gel)); dazu(n,d[0],lambda t,n=n,d=d:becken(t,S,n,*d))
    return o
def bild(S,namen=None,ohne=()):
    """Teile von hinten nach vorn; namen waehlt aus"""
    return ''.join(q for n,t,q in sorted(teile(S),key=lambda x:x[1]) if (namen is None or n in namen) and n not in ohne)
# ---------------------------------------------------------------- Einbau in die Figuren
STOCK=dict(vorn=112,hinten=34) # Laenge des Stocks vor und hinter der Faust
def masse(name,**k): return json.dumps(dict(name=name,raum=True,**k),separators=(',',':'))
def aufbau(S,tief,m):
    """Schlagzeug in Lagen: hinter der Figur, zwischen den Beinen, davor und die Becken ueber den Armen; m sind die Masse fuer raum.js"""
    lage=lambda t,**k:f'<g data-spielteil="" display="none"><g transform="translate(0 {-tief})">{t}</g></g>'; o={}; TT=teile(S); x=lambda *n:''.join(q for a,t,q in sorted(TT,key=lambda z:z[1]) if a in n)
    alle=[a for a,t,q in TT if a!='hocker']; ueber=['tom','crash','ride','crash2'] if S.n=='vorn' else ['crash','ride','crash2']
    if S.n=='vorn': o=dict(hinten=x('hocker'),vorn=x(*[a for a in alle if a not in ueber]),oben=x(*ueber))
    elif S.n=='hinten': o=dict(hinten=x(*alle),hocker=x('hocker'))
    else:
        nah=['hihat','hihatfuss','crash2','crash2fuss'] if S.n=='links' else ['stand','ride','ridefuss','crash','crashfuss']; fern=[a for a in alle if a not in nah and a in('hihat','hihatfuss','crash2','crash2fuss','stand','ride','ridefuss','crash','crashfuss')]
        o=dict(hinten=x(*fern),mitte=x('hocker',*[a for a in alle if a not in nah+fern]),vorn=x(*[a for a in nah if a not in ueber]),oben=x(*[a for a in nah if a in ueber]))
    mess=masse('schlagzeug',tief=tief,ansicht=S.n,mitte=S.m,neigung=E,stock=[STOCK['vorn'],STOCK['hinten']],ziele={k:[round(v,1) for v in q] for k,q in ZIELE.items()},**m)
    o={k:lage(t) for k,t in o.items()}; o['mass']=f"<g data-spiel='{mess}' data-name=\"schlagzeug\" display=\"none\"></g>"; return o
def stock(pal,mehr=''):
    """Trommelstock; raum.js zeichnet ihn von der Faust zur Spitze. Die obere Lage liegt ueber den Becken"""
    return f'<path data-stock=""{mehr} data-farbe="holz" fill="{pal["holz"]}" stroke="{pal["linie"]}" stroke-width="{WK:g}" d=""/>'
