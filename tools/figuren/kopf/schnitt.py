"""Flaechen aus vorhandenen SVG-Pfaden herausschneiden (Boolesche Differenz)"""
import re,cv2,numpy as np
from shapely.geometry import Polygon,MultiPolygon
from shapely.ops import unary_union
from shapely.validation import make_valid
from kopf import F
def subs(d,dx=0,dy=0,n=7):
    """M/L/H/V/C/Q/Z (absolut/relativ) -> Polygonzuege"""
    out=[];cur=None;x=y=0;tk=re.findall(r'[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?',d);i=0;c=None
    def num():
        nonlocal i; v=float(tk[i]); i+=1; return v
    while i<len(tk):
        if re.match('[a-zA-Z]',tk[i]): c=tk[i]; i+=1
        r=c.islower(); X,Y=(x,y) if r else (0,0); C=c.upper()
        if C=='M':
            x,y=X+num(),Y+num(); cur=[(x,y)]; out.append(cur); sx,sy=x,y; c='l' if r else 'L'
        elif C=='L': x,y=X+num(),Y+num(); cur.append((x,y))
        elif C=='H': x=X+num(); cur.append((x,y))
        elif C=='V': y=Y+num(); cur.append((x,y))
        elif C=='C':
            a=[num() for _ in range(6)]; p=[(x,y),(X+a[0],Y+a[1]),(X+a[2],Y+a[3]),(X+a[4],Y+a[5])]
            L=sum(np.hypot(p[k+1][0]-p[k][0],p[k+1][1]-p[k][1]) for k in range(3)); m=max(2,min(n*3,int(L/4)))
            for k in range(1,m+1): t=k/m; u=1-t; cur.append(tuple(u**3*p[0][j]+3*u*u*t*p[1][j]+3*u*t*t*p[2][j]+t**3*p[3][j] for j in(0,1)))
            x,y=p[3]
        elif C=='Q':
            a=[num() for _ in range(4)]; p=[(x,y),(X+a[0],Y+a[1]),(X+a[2],Y+a[3])]
            for k in range(1,n+1): t=k/n; u=1-t; cur.append(tuple(u*u*p[0][j]+2*u*t*p[1][j]+t*t*p[2][j] for j in(0,1)))
            x,y=p[2]
        elif C=='Z': x,y=sx,sy; 
        else: raise ValueError(c)
        if C=='Z' and i<len(tk) and not re.match('[a-zA-Z]',tk[i]): raise ValueError
    return [[(a+dx,b+dy) for a,b in s] for s in out if len(s)>2]
def geom(d,dx,dy):
    g=None
    for s in subs(d,dx,dy):
        p=make_valid(Polygon(s)); g=p if g is None else g.symmetric_difference(p)
    return g
def polys_of(g):
    if g is None or g.is_empty: return []
    if g.geom_type=='Polygon': return [g]
    return [p for q in getattr(g,'geoms',[]) for p in polys_of(q)]
def maskgeom(m,box,f=F):
    c,h=cv2.findContours(m.astype(np.uint8),cv2.RETR_CCOMP,cv2.CHAIN_APPROX_SIMPLE); P=[]
    if h is None: return Polygon()
    for i,k in enumerate(c):
        if h[0][i][3]>=0 or len(k)<3: continue
        ho=[]; j=h[0][i][2]
        while j>=0:
            if len(c[j])>=3: ho.append((c[j][:,0]/f+[box[0],box[1]]).tolist())
            j=h[0][j][0]
        P.append(make_valid(Polygon((k[:,0]/f+[box[0],box[1]]).tolist(),ho)))
    return unary_union(P).simplify(.25)
def pfad(g):
    o=[]
    for p in polys_of(g):
        if p.area<3: continue
        for r in [p.exterior]+list(p.interiors): q=list(r.coords)[:-1]; o.append('M'+' '.join(f'{a:.1f},{b:.1f}' for a,b in q)+'Z')
    return ''.join(o)
def loeschen(t,m,box,E=None,nur=None):
    E=maskgeom(m,box) if E is None else E; bx=E.bounds; n=0
    def neu(z):
        nonlocal n
        p=z[0]; d=re.search(r'\sd="([^"]*)"',p)
        if not d: return p
        tr=re.search(r'translate\(([-\d.]+)[ ,]+([-\d.]+)\)',p); dx,dy=(float(tr[1]),float(tr[2])) if tr else (0,0); f=re.search(r'\sfill="(#[0-9A-Fa-f]{6})"',p); st=re.search(r'\sstroke="',p)
        if nur and f and f[1].lower() not in nur: return p
        try: S=subs(d[1],dx,dy)
        except Exception: return p
        if not S:
            v=np.array([float(a) for a in re.findall(r'-?\d+\.?\d*',d[1])]); v=v[:len(v)//2*2].reshape(-1,2)+[dx,dy]
        else: v=np.array([q for s in S for q in s])
        if not len(v): return ''
        if v[:,0].max()<bx[0] or v[:,0].min()>bx[2] or v[:,1].max()<bx[1] or v[:,1].min()>bx[3]: return p
        if st or not f: 
            c=v.mean(0); from shapely.geometry import Point
            if E.buffer(4).contains(Point(*c)): n+=1; return ''
            return p
        g=geom(d[1],dx,dy)
        try:
            if not g.intersects(E): return p
            D=g.difference(E)
        except Exception:                    # entartete Flaeche: leicht bereinigen und noch einmal
            from shapely import set_precision
            D=set_precision(make_valid(g.buffer(0)),.05).difference(set_precision(E.buffer(0),.05))
        n+=1; q=pfad(D); return f'<path d="{q}" fill="{f[1]}" fill-rule="evenodd"/>' if q else ''
    t=re.sub(r'(<path[^>]*[^/])></path>',r'\1/>',t); return re.sub(r'<path[^>]*/>',neu,t),n
