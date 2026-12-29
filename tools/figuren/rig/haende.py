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
    h.fl(OFFEN); h.li('-11.4,81 -11,66 -9.5,53','2.2,82 2.3,66 1.5,53','14.6,72 13.8,60 11.8,49',w=WK) # so stark wie der Umriss, damit die Fingerspalten ohne Absatz weiterlaufen
    if fern: h.li('-21,42.5 -13,33 -5,24 -3,14')
    else: h.li('-21,42.5 -19.5,34 -15,26')
    return h
def faust(h,fern=False):
    if fern: # vier eingerollte Finger, der Daumen liegt quer darueber
        h.fl(FAUST_FERN)
        h.li(f'{FK[0][0]:.1f},{FK[0][1]:.1f} -8.8,58 -8,50',f'{FK[1][0]:.1f},{FK[1][1]:.1f} 6.4,50 4.5,36 -1.5,30 -8,32',f'{FK[2][0]:.1f},{FK[2][1]:.1f} 19,46 16.5,33 10.5,27.5 4,32','18.7,42 22.5,33 28,33')
        h.T.f('haut',h.pp('-26,26! -15,22! -14,30 -8,35.5 0,37 6,40.5 7,47 2,52 -8,53 -19,51 -28,46!')); h.li('-13,20 -14,29 -8,35.5 0,37 6,40.5 7,47 2,52 -8,53 -19,51 -28.5,44',w=WK); return h
    h.fl(FAUST_NAH); 
    h.li(f'{NK[0][0]:.1f},{NK[0][1]:.1f} -10,54 -8.6,45! -13,39.5 -19,40.5 -23,46',f'{NK[1][0]:.1f},{NK[1][1]:.1f} 4.2,54 3.7,44! -1.5,38 -7,39.5 -8.6,45',f'{NK[2][0]:.1f},{NK[2][1]:.1f} 16.2,52 15,43! 11,37.5 6,38.5 3.7,44','15,43 18.5,37.5 23,37.5 26.8,42','-24.7,51 -24.6,45 -22,36 -16,28')
    return h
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
