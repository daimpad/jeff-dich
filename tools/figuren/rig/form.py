"""Zeichenhilfen: geschlossene Splines mit einheitlicher Strichstaerke.
Punkte als Text 'x,y x,y! ...'; das Ausrufezeichen markiert eine Ecke."""
import math
WK,WI=3.0,2.0 # Kontur, Innenlinie
def pts(s):
    if not isinstance(s,str): return [(q[0],q[1],len(q)>2 and bool(q[2])) for q in s]
    return [(float(a.rstrip('!').split(',')[0]),float(a.rstrip('!').split(',')[1]),a.endswith('!')) for a in s.split()]
def _seg(p,t0=None,t1=None):
    """offener Spline durch p, ohne Startpunkt"""
    n=len(p); o=[]
    def tan(i):
        if i==0: v=(p[1][0]-p[0][0],p[1][1]-p[0][1]) if n<3 else _end(p[0],p[1],p[2])
        elif i==n-1: v=(p[-1][0]-p[-2][0],p[-1][1]-p[-2][1]) if n<3 else tuple(-c for c in _end(p[-1],p[-2],p[-3]))
        else:
            a,b,c=p[i-1],p[i],p[i+1]; d1=math.dist(a[:2],b[:2])+1e-9; d2=math.dist(b[:2],c[:2])+1e-9
            v=((b[0]-a[0])/d1*d2+(c[0]-b[0])/d2*d1,(b[1]-a[1])/d1*d2+(c[1]-b[1])/d2*d1)
        l=math.hypot(*v)+1e-9; return v[0]/l,v[1]/l
    T=[tan(i) for i in range(n)]
    if t0: T[0]=t0
    if t1: T[-1]=t1
    for i in range(n-1):
        L=math.dist(p[i][:2],p[i+1][:2])*.385; a,b=p[i],p[i+1]; u,v=T[i],T[i+1]
        o.append((a[0]+u[0]*L,a[1]+u[1]*L,b[0]-v[0]*L,b[1]-v[1]*L,b[0],b[1]))
    return o
def _end(a,b,c):
    """Anfangsrichtung: Sehne gespiegelt um die naechste Tangente"""
    s=(b[0]-a[0],b[1]-a[1]); l=math.hypot(*s)+1e-9; s=(s[0]/l,s[1]/l); d=(c[0]-b[0],c[1]-b[1]); m=math.hypot(*d)+1e-9; d=(d[0]/m,d[1]/m)
    v=(s[0]*1.5-d[0]*.5,s[1]*1.5-d[1]*.5); return v
def kurve(s,zu=False):
    p=pts(s); n=len(p); ecken=[i for i,q in enumerate(p) if q[2]]
    if zu:
        if not ecken: # rundum glatt: Tangenten zyklisch
            q=p[-2:]+p+p[:3]; S=_seg(q)[2:2+n]; start=p[0]
        else:
            k=ecken[0]; p=p[k:]+p[:k]+[p[k]]; ecken=[i for i,q in enumerate(p) if q[2]]; S=[]; start=p[0]
            for a,b in zip(ecken,ecken[1:]): S+=_seg(p[a:b+1])
    else:
        e=sorted({0,n-1,*ecken}); S=[]; start=p[0]
        for a,b in zip(e,e[1:]): S+=_seg(p[a:b+1])
    f=lambda v:f'{v:.1f}'.rstrip('0').rstrip('.') if '.' in f'{v:.1f}' else f'{v:.1f}'
    return 'M'+' '.join(map(f,start[:2]))+''.join('C'+' '.join(map(f,c)) for c in S)+('Z' if zu else '')
def abtasten(s,n=6):
    """Punkte entlang des offenen Splines"""
    p=pts(s); o=[p[0][:2]]; a=p[0]
    e=sorted({0,len(p)-1,*[i for i,q in enumerate(p) if q[2]]}); S=[]
    for i,j in zip(e,e[1:]): S+=_seg(p[i:j+1])
    for c in S:
        for k in range(1,n+1):
            t=k/n; u=1-t; o.append((u**3*a[0]+3*u*u*t*c[0]+3*u*t*t*c[2]+t**3*c[4],u**3*a[1]+3*u*u*t*c[1]+3*u*t*t*c[3]+t**3*c[5]))
        a=(c[4],c[5])
    return o
def bogen(cx,cy,r,a0,a1,n=9):
    """Kreisbogen in Grad (0 rechts, 90 unten) als Punktliste"""
    return [(cx+r*math.cos(math.radians(a0+(a1-a0)*i/(n-1))),cy+r*math.sin(math.radians(a0+(a1-a0)*i/(n-1)))) for i in range(n)]
class Teil:
    def __init__(s,pal): s.o=[]; s.pal=pal
    def f(s,farbe,p,d=None): s.o.append(f'<path data-farbe="{farbe}" fill="{s.pal[farbe]}" d="{d or kurve(p,True)}"/>'); return s
    def fl(s,farbe,p,w=WK): s.o.append(f'<path data-farbe="{farbe}" fill="{s.pal[farbe]}" stroke="{s.pal["linie"]}" stroke-width="{w:g}" d="{kurve(p,True)}"/>'); return s
    def l(s,p,w=WI,zu=False): s.o.append(f'<path fill="none" stroke="{s.pal["linie"]}" stroke-width="{w:g}" d="{kurve(p,zu)}"/>'); return s
    def ls(s,liste,w=WI): s.o.append(f'<path fill="none" stroke="{s.pal["linie"]}" stroke-width="{w:g}" d="{"".join(kurve(p) for p in liste)}"/>'); return s
    def k(s,farbe,x,y,r,w=WI,ry=None):
        st=f' stroke="{s.pal["linie"]}" stroke-width="{w:g}"' if w else ''
        s.o.append(f'<ellipse data-farbe="{farbe}" fill="{s.pal[farbe]}"{st} cx="{x:.1f}" cy="{y:.1f}" rx="{r:g}" ry="{ry or r:g}"/>'); return s
    def roh(s,t): s.o.append(t); return s
    def __str__(s): return ''.join(s.o)
