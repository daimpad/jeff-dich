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
def sichel(p,b,ab=1.1,n=8,punkte=False):
    """Schattenflaeche entlang einer Konturlinie p, in der Mitte b breit und an den Enden spitz.
    Das Vorzeichen von b waehlt die Seite: positiv liegt in Laufrichtung rechts"""
    q=abtasten(p,n); L=[0]
    for u,v in zip(q,q[1:]): L.append(L[-1]+math.dist(u,v))
    g=1 if b>0 else -1; A=[]; I=[]
    for i,(x,y) in enumerate(q):
        u,v=q[max(i-1,0)],q[min(i+1,len(q)-1)]; l=math.dist(u,v)+1e-9; nx,ny=-(v[1]-u[1])/l*g,(v[0]-u[0])/l*g
        w=ab+abs(b)*max(0,math.sin(math.pi*L[i]/L[-1]))**.7; A.append((x+nx*ab,y+ny*ab)); I.append((x+nx*w,y+ny*w))
    return A+I[::-1] if punkte else 'M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in A+I[::-1])+'Z'
def straehnen(leit,je=2,saat=1,rand=(.12,.3)):
    """feine Straehnen zwischen Leitlinien: je Paar 'je' Zwischenlinien, Anfang und Ende leicht versetzt"""
    import random
    z=random.Random(saat); o=[]; P=[abtasten(l,12) for l in leit]
    def dazu(p): a,b=round(z.random()*rand[0]*len(p)),round(z.random()*rand[1]*len(p)); q=p[a:len(p)-b]; k=max(1,(len(q)-1)//4); o.append([(x,y,False) for x,y in q[::k]])
    for i,p in enumerate(P):
        dazu(p)
        if i+1<len(P):
            for j in range(1,je+1): t=j/(je+1); dazu([(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t) for a,b in zip(p,P[i+1])])
    return o
def zotte(T,farbe,p,b,w=2.2):
    """einzelne Dreadlock: laeuft entlang der Mittellinie p spitz zu, mit Schattenseite und zwei Faserlinien"""
    q=abtasten(p,6); n=len(q)-1; L=[]; R=[]
    for i,(x,y) in enumerate(q):
        u,v=q[max(i-1,0)],q[min(i+1,n)]; l=math.dist(u,v)+1e-9; h=b/2*(1-.12*i/n-.88*(i/n)**5); nx,ny=-(v[1]-u[1])/l,(v[0]-u[0])/l; L.append((x+nx*h,y+ny*h)); R.append((x-nx*h,y-ny*h))
    s=lambda a:[(*c,i in(0,len(a)-1)) for i,c in enumerate(a)]
    T.fl(farbe,s(L[::2]+([L[-1]] if n%2 else []))+s(R[::-2])[1:],w); u=n*4//5
    T.sch(farbe+'_s',([(*c,False) for c in (L if L[n//2][1]>R[n//2][1] else R)[1:u:2]],(b*.3)*(1 if (L[n//2][1]>R[n//2][1])==False else -1)))
    m=lambda k,a,e:[(x+(X-x)*k,y+(Y-y)*k,False) for (x,y),(X,Y) in list(zip(L,R))[a:e]][::3]
    return T.ls([m(.36,n//8,n*3//5+2),m(.66,n//3,n*4//5+2)],1.1)
def locken(umriss,abstand,saat=1,r=3.4,m=4):
    """kurzes krauses Haar: kleine offene Bogen, unregelmaessig verteilt, mit Abstand m zum Rand"""
    import random
    z=random.Random(saat); p=pts(umriss); u=abtasten(p+[p[0]],5); o=[]; xs=[q[0] for q in u]; ys=[q[1] for q in u]; reihe=0; y=min(ys)
    def innen(x,y):
        d=False
        for (a,b),(c,e) in zip(u,u[1:]):
            if (b>y)!=(e>y) and x<(c-a)*(y-b)/(e-b)+a: d=not d
        return d and min(math.dist((x,y),q) for q in u)>m
    while y<max(ys):
        x=min(xs)+(abstand/2 if reihe%2 else 0)
        while x<max(xs):
            cx,cy=x+z.uniform(-.22,.22)*abstand,y+z.uniform(-.2,.2)*abstand; w=z.uniform(0,360); s=r*z.uniform(.7,1.1); weite=z.uniform(170,265)
            if innen(cx,cy): o.append([(cx+s*math.cos(math.radians(w+weite*i/4)),cy+s*math.sin(math.radians(w+weite*i/4)),False) for i in range(5)])
            x+=abstand
        y+=abstand*.86; reihe+=1
    return o
def wuschel(umriss,n,h,saat=1):
    """zottiger Rand: n kleine Buckel der Hoehe h entlang des geschlossenen Umrisses, als dichte Punktliste"""
    import random
    z=random.Random(saat); p=pts(umriss); u=abtasten(p+[p[0]],14); L=[0]
    for a,b in zip(u,u[1:]): L.append(L[-1]+math.dist(a,b))
    g=1 if sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(u,u[1:]))>0 else -1
    def bei(t):
        t%=L[-1]; j=max(k for k in range(len(u)-1) if L[k]<=t); q=(t-L[j])/max(L[j+1]-L[j],1e-6); return u[j][0]+(u[j+1][0]-u[j][0])*q,u[j][1]+(u[j+1][1]-u[j][1])*q
    k=[L[-1]*(i+z.uniform(-.28,.28))/n for i in range(n)]; o=[]
    for a,b in zip(k,k[1:]+[k[0]+L[-1]]):
        A,B=bei(a),bei(b); l=math.dist(A,B)+1e-9; nx,ny=(B[1]-A[1])/l*g,-(B[0]-A[0])/l*g; H=h*z.uniform(.65,1.25); s_=z.uniform(-.18,.18)
        o+=abtasten([(*A,True),(A[0]+(B[0]-A[0])*(.2+s_/2)+nx*H*.85,A[1]+(B[1]-A[1])*(.2+s_/2)+ny*H*.85),(A[0]+(B[0]-A[0])*(.55+s_)+nx*H*1.15,A[1]+(B[1]-A[1])*(.55+s_)+ny*H*1.15),(A[0]+(B[0]-A[0])*.92+nx*H*.5,A[1]+(B[1]-A[1])*.92+ny*H*.5),(*B,True)],4)[:-1]
    return o
def welle(y,saat=1,a=5,steig=0):
    """unregelmaessige Farbkante bei der Hoehe y als Funktion von x"""
    import random
    z=random.Random(saat); w=[(z.uniform(.05,.09),z.uniform(0,6.3),a),(z.uniform(.13,.2),z.uniform(0,6.3),a*.6),(z.uniform(.28,.4),z.uniform(0,6.3),a*.35)]
    return lambda x:y+steig*x+sum(c*math.sin(f*x+p) for f,p,c in w)
def unterhalb(p,e):
    """Teil des Vielecks p unter der Kante e, mit der Kante als Abschluss"""
    o=[]; d=[q[1]-e(q[0]) for q in p]; n=len(p); offen=None
    for i in range(n):
        a,b=p[i],p[(i+1)%n]; u,v=d[i],d[(i+1)%n]
        if u>=0: o.append(a)
        if (u>=0)!=(v>=0):
            t=u/(u-v); x=a[0]+(b[0]-a[0])*t; o.append((x,e(x),'K'))
    # zwischen zwei Schnittpunkten der Kante folgen
    r=[]; m=len(o)
    for i in range(m):
        a,b=o[i],o[(i+1)%m]; r.append(a[:2])
        if len(a)>2 and len(b)>2: r+=[(a[0]+(b[0]-a[0])*j/24,e(a[0]+(b[0]-a[0])*j/24)) for j in range(1,24)]
    return r
def gedreht(v,w,c,dx=0,dy=0):
    """dreht alle Punkte in v (Text oder verschachtelte Listen) um w Grad um c und verschiebt sie; Zahlen und Farbnamen bleiben"""
    a,b=math.cos(math.radians(w)),math.sin(math.radians(w))
    if isinstance(v,str): return ' '.join(f'{c[0]+(x-c[0])*a-(y-c[1])*b+dx:.1f},{c[1]+(x-c[0])*b+(y-c[1])*a+dy:.1f}'+('!' if e else '') for x,y,e in pts(v)) if ',' in v else v
    return type(v)(gedreht(q,w,c,dx,dy) for q in v) if isinstance(v,(list,tuple)) else v
def breiter(v,s,x0=0,x1=None):
    """streckt alle Punkte in v waagerecht um s; x0 wandert dabei nach x1 (ohne x1 bleibt es stehen)"""
    x1=x0 if x1 is None else x1
    if isinstance(v,str): return ' '.join(f'{x1+(x-x0)*s:.1f},{y:g}'+('!' if e else '') for x,y,e in pts(v)) if ',' in v else v
    return type(v)(breiter(q,s,x0,x1) for q in v) if isinstance(v,(list,tuple)) else v
def groesser(d,s,c,teile=('kiefer','haar','ohr','gesicht')):
    """vergroessert den Kopf einer Seitenansicht um den Faktor s, c bleibt dabei stehen; Strichstaerken bleiben gleich"""
    P=lambda x,y:(c[0]+(x-c[0])*s,c[1]+(y-c[1])*s)
    def w(v):
        if isinstance(v,str): return [(*P(x,y),e) for x,y,e in pts(v)] if ',' in v else v
        if isinstance(v,list) and v and isinstance(v[0],tuple) and len(v[0])==3 and isinstance(v[0][2],bool): return [(*P(x,y),e) for x,y,e in v]
        return type(v)(w(q) for q in v) if isinstance(v,(list,tuple)) else v
    for n in('haar','haarlinien','muetze','gesicht','gesichtlinie','kiefer','kieferlinie','kieferlinien','lippen','oben','unten','nase','braue','weiss','lid','unten_lid','zu','ohr','ohrlinien'):
        if n in d: d[n]=w(d[n])
    for n in('zotten','zotten_hinten'): d[n]=[(w(p),b*s) for p,b in d.get(n,[])]
    for n in('bart','kappenrippen'):
        if n in d: d[n]=w(d[n])
    d['creole']=[P(*q) for q in d.get('creole',[])]; d['creole_s']=s
    x,y,a,b=d['iris']; d['iris']=(*P(x,y),a*s,b*s); d['kieferpunkt']=P(*d['kieferpunkt'])
    for n in teile:
        if n in d['schatten']: d['schatten'][n]=[(f,*[(w(p),b*s) for p,b in l]) for f,*l in d['schatten'][n]]
def dunkler(farbe,k):
    """zweiter Ton einer Farbe: k<1 dunkler, k>1 heller"""
    c=[int(farbe[i:i+2],16) for i in(1,3,5)]; return '#'+''.join(f'{round(v*k if k<=1 else 255-(255-v)*(2-k)):02X}' for v in c)
def innen(p,m=WK/2+.05):
    """Vieleck um m nach innen versetzt (Gehrung an den Ecken)"""
    q=[]
    for u in p:
        if not q or math.hypot(u[0]-q[-1][0],u[1]-q[-1][1])>.05: q.append(u)
    if math.hypot(q[0][0]-q[-1][0],q[0][1]-q[-1][1])<=.05: q.pop()
    g=1 if sum(u[0]*v[1]-v[0]*u[1] for u,v in zip(q,q[1:]+q[:1]))>0 else -1; n=len(q); o=[]
    N=[]
    for u,v in zip(q,q[1:]+q[:1]): l=math.hypot(v[0]-u[0],v[1]-u[1]); N.append((-g*(v[1]-u[1])/l,g*(v[0]-u[0])/l))
    for i in range(n):
        a,b=N[i-1],N[i]; k=m/max(.35,1+a[0]*b[0]+a[1]*b[1]); o.append((q[i][0]+(a[0]+b[0])*k,q[i][1]+(a[1]+b[1])*k))
    return o
class Teil:
    def __init__(s,pal): s.o=[]; s.pal=pal
    def f(s,farbe,p,d=None): s.o.append(f'<path data-farbe="{farbe}" fill="{s.pal[farbe]}" d="{d or kurve(p,True)}"/>'); return s
    def fl(s,farbe,p,w=WK): s.o.append(f'<path data-farbe="{farbe}" fill="{s.pal[farbe]}" stroke="{s.pal["linie"]}" stroke-width="{w:g}" d="{kurve(p,True)}"/>'); return s
    def l(s,p,w=WI,zu=False): s.o.append(f'<path fill="none" stroke="{s.pal["linie"]}" stroke-width="{w:g}" d="{kurve(p,zu)}"/>'); return s
    def ls(s,liste,w=WI): s.o.append(f'<path fill="none" stroke="{s.pal["linie"]}" stroke-width="{w:g}" d="{"".join(kurve(p) for p in liste)}"/>'); return s
    def sch(s,farbe,*l):
        """Schatten entlang von Konturlinien: Paare (Linie, Breite), siehe sichel()"""
        s.o.append(f'<path data-farbe="{farbe}" fill="{s.pal[farbe]}" d="{"".join(sichel(p,b) for p,b in l)}"/>'); return s
    def s(s,farbe,l,w=WI):
        """farbige Linien, zum Beispiel Lichtkanten und Schnuersenkel"""
        s.o.append(f'<path data-farbe="{farbe}" fill="none" stroke="{s.pal[farbe]}" stroke-width="{w:g}" d="{"".join(kurve(p) for p in l)}"/>'); return s
    def k(s,farbe,x,y,r,w=WI,ry=None):
        st=f' stroke="{s.pal["linie"]}" stroke-width="{w:g}"' if w else ''
        s.o.append(f'<ellipse data-farbe="{farbe}" fill="{s.pal[farbe]}"{st} cx="{x:.1f}" cy="{y:.1f}" rx="{r:g}" ry="{ry or r:g}"/>'); return s
    def eck(s,farbe,p,w=0):
        """Vieleck aus dichten Punkten, mit w als Umriss ohne Fuellung wenn farbe leer ist"""
        d='M'+'L'.join(f'{q[0]:.1f} {q[1]:.1f}' for q in p)+'Z'; f=f'data-farbe="{farbe}" fill="{s.pal[farbe]}"' if farbe else 'fill="none"'
        s.o.append(f'<path {f}'+(f' stroke="{s.pal["linie"]}" stroke-width="{w:g}"' if w else '')+f' d="{d}"/>'); return s
    def roh(s,t): s.o.append(t); return s
    def __str__(s): return ''.join(s.o)
