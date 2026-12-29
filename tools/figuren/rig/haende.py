"""Haende in einem gemeinsamen Mass: Handgelenk (0,0), Mittelfingerspitze (0,100), Daumen bei -x.
nah = linke Hand, man sieht den Handruecken; fern = rechte Hand, man sieht die Handflaeche.
Jede Hand ist eine einzige geschlossene Kontur; Fingertrennungen sind Innenlinien, die an der Kontur beginnen."""
import math
from form import Teil,pts,WK,WI
class Hand:
    """rechnet Handmass in Bildpunkte um; dick streckt nur die Breite"""
    def __init__(s,pal,mitte,winkel,laenge,dick): s.T=Teil(pal); s.m=mitte; a=math.radians(winkel); s.c,s.s=math.cos(a),math.sin(a); s.l=laenge/100; s.d=dick
    def p(s,q): x,y=q[0]*s.l*s.d,q[1]*s.l; return (s.m[0]+x*s.c-y*s.s,s.m[1]+x*s.s+y*s.c,len(q)>2 and q[2])
    def pp(s,l): return [s.p(q) for q in pts(l)]
    def fl(s,l,farbe='haut',w=WK): s.T.fl(farbe,s.pp(l),w); return s
    def li(s,*l,w=WI): s.T.ls([s.pp(q) for q in l],w); return s
def ku(x,y,r,a=90,k=1.0,ang=85):
    """runde Fingerkuppe um (x,y), a = Fingerrichtung in Grad, 90 zeigt nach unten; laeuft von der Daumenseite zur Aussenseite"""
    return ' '.join(f'{x+r*math.cos(math.radians(a+t)):.2f},{y+r*k*math.sin(math.radians(a+t)):.2f}' for t in(ang,ang*.53,0,-ang*.53,-ang))
OFFEN=f'-13,-9! -17,6 -26,21 -35,37 -40,50 {ku(-37,62.5,4.8,100)} -29,52 -21,42.5! -22.5,60 -23.8,78 {ku(-18,89,6)} -11.5,81! -11,88 {ku(-4.7,95,6.4)} 2.2,82! {ku(9.2,89.5,5.8)} 14.6,72! {ku(21,77,5.4,80)} 27,60 25.5,38 20.5,14 15,-9!'
def reihe(k,a0,a1):
    """Fingerkuppen einer Faust: Kreise (x,y,r) nebeneinander, die Kontur wechselt genau in den Schnittpunkten (Ecken)"""
    w=lambda c,p:math.degrees(math.atan2(p[1]-c[1],p[0]-c[0])); P=[]
    for c,d in zip(k,k[1:]):
        l=math.dist(c[:2],d[:2]); m=(l*l+c[2]**2-d[2]**2)/(2*l); h=math.sqrt(max(c[2]**2-m*m,0)); e=((d[0]-c[0])/l,(d[1]-c[1])/l); P.append((c[0]+e[0]*m-e[1]*h,c[1]+e[1]*m+e[0]*h))
    o=[]
    for i,c in enumerate(k):
        u=a0 if i==0 else w(c,P[i-1]); v=a1 if i==len(k)-1 else w(c,P[i])
        if i and u<v: u+=360
        n=max(3,round(abs(u-v)/38)+1); q=[(c[0]+c[2]*math.cos(math.radians(u+(v-u)*j/(n-1))),c[1]+c[2]*math.sin(math.radians(u+(v-u)*j/(n-1)))) for j in range(n)]
        o+=[f'{x:.2f},{y:.2f}'+('!' if i and j==0 else '') for j,(x,y) in enumerate(q) if not(j==n-1 and i<len(k)-1)]
    return ' '.join(o),P
_n,NK=reihe([(-17.2,59.5,7.8),(-3,62.8,7.9),(10.3,61,7.4),(21.6,53.6,7)],170,10)
FAUST_NAH=f'-13,-9! -17,5 -24,15 -31,25 -35.5,36 -36.3,45 {ku(-30.7,50.5,5.4,110,ang=72)} -24.7,51! {_n} 27.6,40 25.3,25 20,8 15,-9!'
_f,FK=reihe([(-18,59.5,9),(-1.2,62.8,8.4),(13,61,7.8),(22.8,51.5,7)],172,5)
FAUST_FERN=f'-13,-9! -17.5,5 -24,17 -28,30 -29,43 {_f} 28.8,40 26,24 20.5,7 15,-9!'
def offen(h,fern=False):
    h.fl(OFFEN)
    if 'haut_s' in h.T.pal: g=1 if h.d>0 else -1; h.T.sch('haut_s',(h.pp('26.6,66 25.8,42 21.5,21'),-6*h.l*g),(h.pp('-22.5,60 -23.8,78 -22,88'),-3.4*h.l*g))
    h.li('-11.4,81 -11,66 -9.5,53','2.2,82 2.3,66 1.5,53','14.6,72 13.8,60 11.8,49',w=WK) # so stark wie der Umriss, damit die Fingerspalten ohne Absatz weiterlaufen
    if fern: h.li('-21,42.5 -13,33 -5,24 -3,14')
    else: h.li('-21,42.5 -19.5,34 -15,26')
    return h
RUND=15.3 # Halbmesser des Handgelenks im Handmass
def rund(o):
    """ersetzt das gerade Ende am Handgelenk durch den Gelenkkreis"""
    if not isinstance(o,str): o=' '.join(f'{x:.2f},{y:.2f}'+('!' if e else '') for x,y,e in o)
    q=o.split()[1:-1]; k=' '.join(f'{RUND*math.cos(math.radians(a)):.2f},{RUND*math.sin(math.radians(a)):.2f}' for a in range(0,-181,-20)); return k+' '+' '.join(q)
def deckel(h,o):
    """Flicken ohne Linie ueber dem Gelenkkreis: die Kappe des Unterarms verschwindet bei jedem Winkel"""
    from form import abtasten
    q=h.pp(rund(o)); p=abtasten(q+[q[0]],6)[:-1]; m=h.m; ux,uy=-h.s,h.c; g=RUND*h.l*max(1,abs(h.d))+2.6; z=lambda q:(q[0]-m[0])*ux+(q[1]-m[1])*uy; mx=sum(a[0] for a in p)/len(p)
    rein=[]
    for x,y in p:
        t=z((x,y)); ax,ay=m[0]+ux*t,m[1]+uy*t; d=math.dist((x,y),(ax,ay)); k=max(0,1-1.6/d) if d>.01 else 1; rein.append((ax+(x-ax)*k,ay+(y-ay)*k,z((x,y))))
    o=[]
    for a,b in zip(rein,rein[1:]+rein[:1]):
        if a[2]<=g: o.append(a[:2])
        if (a[2]<=g)!=(b[2]<=g): t=(g-a[2])/(b[2]-a[2]); o.append((a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t))
    r=(RUND*h.l-1.6)
    return f'<path data-farbe="haut" fill="{h.T.pal["haut"]}" d="M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in o)+'Z"/>'
def ringe(h,*q):
    """Ringe mit Stein fuer Paletten mit 'ring': je Finger x von, x bis, y im Handmass"""
    if 'ring' not in h.T.pal: return h
    for i,(a,b,y) in enumerate(q):
        h.fl(f'{a},{y-3}! {(a+b)/2},{y-1.6} {b},{y-3}! {b},{y+3}! {(a+b)/2},{y+4.4} {a},{y+3}!','ring',1.6); x,z=h.p(((a+b)/2,y+.6))[:2]; h.T.k('stein' if i%2 else 'stein2',x,z,round(5*h.l,1),1.4)
    return h
def offen_fein(h,fern=False):
    """offene Hand der Teamfiguren: Schatten an der Aussenseite, Fingernaegel oder Handlinien"""
    h.fl(rund(OFFEN)); g=1 if h.d>0 else -1
    h.T.sch('haut_s',(h.pp('26.6,66 25.8,42 21.5,21'),-6*h.l*g),(h.pp('-22.5,60 -23.8,78 -22,88'),-3.4*h.l*g))
    h.li('-11.4,81 -11,66 -9.5,53','2.2,82 2.3,66 1.5,53','14.6,72 13.8,60 11.8,49',w=2.4)
    if fern: h.li('-21,42.5 -14,35 -9,28.5'); h.li('-19,49 -9,45 4,44.5 15,40','10,36 14,30 15,23',w=1.3)
    else:
        h.li('-21,42.5 -19.5,34 -15,26'); h.li('-21.5,91 -20.6,86.5 -16.6,86 -14.8,90','-8.6,97 -7.8,92 -2.6,92 -1,96.5','5.8,91.5 6.6,87 11,86.6 12.6,90','18,79 18.4,75 22,74 24.4,76.6',w=1.2)
        h.li('-14.5,55 -12.5,52.6 -10.5,53.6','-5.6,52 -3.6,50 -1.4,51','6,50 8,48 10,49',w=1.2)
    return ringe(h,(-22.4,-10.8,63),(2.4,14,65),(-10.8,2,72))
def faust_fein(h,fern=False):
    global FAUST_FERN,FAUST_NAH
    a,b=FAUST_FERN,FAUST_NAH; FAUST_FERN,FAUST_NAH=rund(a),rund(b)
    try: faust(h,fern)
    finally: FAUST_FERN,FAUST_NAH=a,b
    if not fern: h.T.sch('haut_s',(h.pp('27.8,46 26,30 22,20'),-6*h.l*(1 if h.d>0 else -1)))
    return ringe(h,(5.8,18.6,52)) if fern else ringe(h,(-24.6,-10,52.5),(4.2,16.2,53))
def faust(h,fern=False):
    if fern: # vier eingerollte Finger, der Daumen liegt quer darueber
        h.fl(FAUST_FERN)
        h.li(f'{FK[0][0]:.1f},{FK[0][1]:.1f} -8.8,58 -8,50',f'{FK[1][0]:.1f},{FK[1][1]:.1f} 6.4,50 4.5,36 -1.5,30 -8,32',f'{FK[2][0]:.1f},{FK[2][1]:.1f} 19,46 16.5,33 10.5,27.5 4,32','18.7,42 22.5,33 28,33')
        h.T.f('haut',h.pp('-26,26! -15,22! -14,30 -8,35.5 0,37 6,40.5 7,47 2,52 -8,53 -19,51 -28,46!')); h.li('-13,20 -14,29 -8,35.5 0,37 6,40.5 7,47 2,52 -8,53 -19,51 -28.5,44',w=WK); return h
    h.fl(FAUST_NAH)
    if 'haut_s' in h.T.pal and FAUST_NAH[:3]=='-13': h.T.sch('haut_s',(h.pp('27.8,46 26,30 22,20'),-6*h.l*(1 if h.d>0 else -1)))
    h.li(f'{NK[0][0]:.1f},{NK[0][1]:.1f} -10,54 -8.6,45! -13,39.5 -19,40.5 -23,46',f'{NK[1][0]:.1f},{NK[1][1]:.1f} 4.2,54 3.7,44! -1.5,38 -7,39.5 -8.6,45',f'{NK[2][0]:.1f},{NK[2][1]:.1f} 16.2,52 15,43! 11,37.5 6,38.5 3.7,44','15,43 18.5,37.5 23,37.5 26.8,42','-24.7,51 -24.6,45 -22,36 -16,28')
    return h
# ---------------------------------------------------------------- Zeichen mit der Hand: einzelne Finger gestreckt, die uebrigen eingerollt
# Grundglied je Finger bei der Faust: x, y, Halbmesser; danach Richtung (90 = gerade) und Laenge des gestreckten Fingers
KN=dict(nah=[(-17.2,59.5,7.8),(-3,62.8,7.9),(10.3,61,7.4),(21.6,53.6,7)],fern=[(-18,59.5,9),(-1.2,62.8,8.4),(13,61,7.8),(22.8,51.5,7)])
STRECK={'rock':{0:(94,91),3:(80,82)},'peace':{0:(103,92),1:(83,97)},'zeigen':{0:(92,94)},'daumen':{}}
def zeichen(name,seite):
    """Umriss und Innenlinien einer Handform; seite: nah = Handruecken, fern = Handflaeche"""
    K=KN[seite]; S=STRECK[name]; fern=seite=='fern'; F=[]
    for i,(x,y,r) in enumerate(K):
        if i not in S: F.append(None); continue
        w,l=S[i]; a=math.radians(w); ux,uy=math.cos(a),math.sin(a); h=6.3 if i<3 else 5.7; y0=44; t=(l-y0)/uy # Achse vom Grundgelenk zur Kuppe
        F.append(dict(o=(x,y0),u=(ux,uy),n=(-uy,ux),h=h,t=t,w=w)) # n zeigt zur Daumenseite
    def kante(f,s,t): h=f['h']*(1-.09*t/f['t']); return f['o'][0]+f['u'][0]*t+s*f['n'][0]*h,f['o'][1]+f['u'][1]*t+s*f['n'][1]*h
    def schnitt(f,s,c):
        """wo die Fingerkante aus dem Kreis des eingerollten Nachbarn tritt"""
        for j in range(400,0,-1):
            p=kante(f,s,f['t']*j/400)
            if math.dist(p,c[:2])<=c[2]: return p
        return kante(f,s,f['t']*.25)
    P=[] # Schnittpunkt zwischen Finger i und i+1
    for i in range(3):
        a,b=F[i],F[i+1]
        if a and b: # Gabel zwischen zwei gestreckten Fingern
            p=min(((math.dist(kante(a,-1,a['t']*j/200),kante(b,1,b['t']*j/200)),j) for j in range(1,200)),key=lambda q:abs(q[0]-3.4)); u,v=kante(a,-1,a['t']*p[1]/200),kante(b,1,b['t']*p[1]/200); P.append(((u[0]+v[0])/2,(u[1]+v[1])/2))
        elif a: P.append(schnitt(a,-1,K[i+1]))
        elif b: P.append(schnitt(b,1,K[i]))
        else: P.append((NK if not fern else FK)[i])
    o=[]
    for i,(x,y,r) in enumerate(K):
        f=F[i]
        if i: o.append((*P[i-1],True))
        if f:
            t=f['t']; ab=lambda p:(p[0]-f['o'][0])*f['u'][0]+(p[1]-f['o'][1])*f['u'][1]
            a=ab(P[i-1]) if i else t*.12; b=ab(P[i]) if i<3 else t*.12
            if i==0: o.append((*kante(f,1,a),True))
            o+=[(*kante(f,1,a+(t-a)*q),False) for q in(.45,.86)]
            o+=[(*[float(v) for v in q.split(',')],False) for q in ku(f['o'][0]+f['u'][0]*t,f['o'][1]+f['u'][1]*t,f['h']*.91,f['w']).split()]
            o+=[(*kante(f,-1,b+(t-b)*q),False) for q in(.86,.45)]
            if i==3: o.append((*kante(f,-1,b),False))
        else:
            c=lambda p:math.degrees(math.atan2(p[1]-y,p[0]-x)); u=c(P[i-1]) if i else 172; v=c(P[i]) if i<3 else 8
            if i and u<v: u+=360
            n=max(3,round(abs(u-v)/38)+1); o+=[(x+r*math.cos(math.radians(u+(v-u)*j/(n-1))),y+r*math.sin(math.radians(u+(v-u)*j/(n-1))),False) for j in range(1 if i else 0,n-1 if i<3 else n)]
    if name=='daumen': d='-13,-9! -16,4 -22,13 -33,17 -46,17.5 '+ku(-55,24.5,6.6,186,ang=80)+' -46,33.5 -36,37 -28.5,43!'
    elif fern: d='-13,-9! -17.5,5 -24,17 -28,30 -28,42'
    else: d=f'-13,-9! -17,5 -24,15 -31,25 -35.5,36 -36.3,45 {ku(-30.7,50.5,5.4,110,ang=72)} -24.7,51!'
    return pts(d)+o+pts('28.8,40 26,24 20.5,7 15,-9!' if fern else '27.6,40 25.3,25 20,8 15,-9!'),P,F
def umriss_von(name,fern): return {'offen':OFFEN,'faust':FAUST_FERN if fern else FAUST_NAH}.get(name) or zeichen(name,'fern' if fern else 'nah')[0]
def geste(h,name,fern=False,fein=False):
    """Handform aus STRECK zeichnen; fein: runder Ansatz am Handgelenk und feinere Linien wie bei den Teamfiguren"""
    U,P,F=zeichen(name,'fern' if fern else 'nah'); g=1 if h.d>0 else -1; W=lambda *l:' '.join(f'{x:.2f},{y:.2f}' for x,y in l)
    h.fl(rund(U) if fein else U)
    if 'haut_s' in h.T.pal and not(F[3] and fern): h.T.sch('haut_s',(h.pp('27.8,46 26,30 22,20') if not fern else h.pp('28.6,42 26,28 22,16'),-6*h.l*g))
    if fern:
        S=[f'{W(P[0])} -8.8,55 -8,48'] if not(F[0] and F[1]) else []
        if not F[1]: S.append(f'{W(P[1])} 6.4,50 4.5,36 -1.5,30 -8,32')
        elif not F[2]: S.append(f'{W(P[1])} 5.4,53 5.2,49')
        if not F[2]: S.append(f'{W(P[2])} 19,46 16.5,33 10.5,27.5 4,32')
        if not F[3]: S.append('18.7,42 22.5,33 28,33')
        if name=='daumen': S+=['-8,48 -9.5,34 -16,29 -23.5,33','-28.5,43 -25,35 -16,24 -13,14']; S[0]=f'{W(P[0])} -8.8,56 -8,48'
        h.li(*S)
        if name!='daumen': # Daumen liegt quer ueber den eingerollten Fingern
            m=5 if name=='peace' else 0; D=f'-26.5,24 -28.6,34 -28.8,46! -19,51 -8,53 {2+m},52 {7+m},47 {6+m},40.5 {0+m},37 -8,35.5 -14,29 -13,20'
            h.T.f('haut',h.pp(f'-26,26! -15,22! -14,30 -8,35.5 {0+m},37 {6+m},40.5 {7+m},47 {2+m},52 -8,53 -19,51 -28,46!')); h.li(D,w=WK)
        return ringe(h,(5.8,18.6,52)) if fein else h
    B=[(-23,46,-19,40.5,-13,39.5,-8.6,45),(-8.6,45,-7,39.5,-1.5,38,3.7,44),(3.7,44,6,38.5,11,37.5,15,43),(15,43,18.5,37.5,23,37.5,26.8,42)]; E=[(-10,54,-8.6,45),(4.2,54,3.7,44),(16.2,52,15,43)]
    h.li(*[f'{W(P[i])} {a},{b} {c},{d}' for i,(a,b,c,d) in enumerate(E) if not(F[i] and F[i+1])],w=WK if fein is False else 2.4)
    h.li(*[' '.join(f'{b[k]},{b[k+1]}' for k in range(0,8,2)) for i,b in enumerate(B) if not F[i]])
    if name!='daumen': h.li('-24.7,51 -24.6,45 -22,36 -16,28')
    else: h.li('-28.5,43 -23,36 -18,27')
    if fein: # Naegel auf den gestreckten Fingern
        for f in F:
            if f: q=lambda a,b:(f['o'][0]+f['u'][0]*a+f['n'][0]*b,f['o'][1]+f['u'][1]*a+f['n'][1]*b); t=f['t']; h.li(W(q(t+1.5,3.3),q(t-3,2.4),q(t-3,-2.4),q(t+1.5,-3.3)),w=1.2)
        if name=='daumen': h.li('-56.5,28.5 -51.5,27.4 -51.5,21.6 -56.5,20.4',w=1.2)
    return ringe(h,(4.2,16.2,53)) if fein else h
FORMEN=('offen','faust',*STRECK); GEBALLT=' '.join(FORMEN[1:]) # am Handgelenk sind alle ausser der offenen Hand gleich
def mikro(h):
    """Mikrofon quer durch die Faust, Kopf auf der Daumenseite"""
    x=1/abs(h.d); g=lambda s:' '.join(f'{(float(a.split(",")[0]))*x:.2f},{a.split(",")[1]}' for a in s.split())
    h.fl(g('-40,47! 56,53! 56,63! -40,62!'),'schwarz'); h.li(g('46,53 46,62')); h.fl(g('-47,43! -38,44! -38,65! -47,66!'),'schwarz')
    c=h.p((-59*x,54.5)); r=15.5*h.l; h.T.k('metall',*c[:2],r,WK)
    q=lambda a,b:(c[0]+r*a,c[1]+r*b); h.T.ls([[q(-.95,-.3),q(0,-.12),q(.95,-.3)],[q(-.92,.38),q(0,.5),q(.92,.38)],[q(-.3,-.95),q(-.12,0),q(-.3,.95)],[q(.38,-.92),q(.5,0),q(.38,.92)]],1.5); return h
def stick(h):
    """Trommelstock schraeg durch die Faust, Spitze auf der Daumenseite"""
    x=1/abs(h.d); w=math.radians(18); f=1/h.l
    def r(a,b,k=False): u,v=a*math.cos(w)+b*math.sin(w),-a*math.sin(w)+b*math.cos(w); return (u*f*x,54+v*f,k)
    h.T.fl('holz',[h.p(q) for q in(r(46,-4.2,1),r(-100,-3.4,1),r(-107,-4.8),r(-115,-4),r(-118,0),r(-115,4),r(-107,4.8),r(-100,3.4,1),r(46,4.2,1),r(48.5,0))]); return h
