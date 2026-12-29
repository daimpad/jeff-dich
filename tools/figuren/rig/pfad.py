"""Pfade lesen und umformen: alles wird zu absoluten Kurven (M, C, Z), damit mimik.js jeden Punkt einzeln verschieben kann."""
import re
ZAHL=re.compile(r'[a-zA-Z]|[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?')
def lies(d):
    """Pfadtext -> Liste geschlossener oder offener Teilpfade: dict(start, kurven=[(x1,y1,x2,y2,x,y)], zu)"""
    t=ZAHL.findall(d); i=0; o=[]; x=y=sx=sy=0; b=None; p=None; lc=lq=None
    def zahl():
        nonlocal i; i+=1; return float(t[i-1])
    def teil():
        nonlocal p
        if p is None or p['zu']: p=dict(start=(x,y),kurven=[],zu=False); o.append(p)
        return p['kurven']
    def gerade(u,v):
        nonlocal x,y
        teil().append((x+(u-x)/3,y+(v-y)/3,x+(u-x)*2/3,y+(v-y)*2/3,u,v)); x,y=u,v
    while i<len(t):
        if t[i].isalpha(): b=t[i]; i+=1
        r=b.islower(); B=b.upper(); dx,dy=(x,y) if r else (0,0); alt=(lc,lq); lc=lq=None
        if B=='M': x,y=zahl()+dx,zahl()+dy; sx,sy=x,y; p=dict(start=(x,y),kurven=[],zu=False); o.append(p); b='l' if r else 'L'
        elif B=='Z':
            if p and (abs(x-sx)>.01 or abs(y-sy)>.01): gerade(sx,sy)
            if p: p['zu']=True
            x,y=sx,sy
        elif B=='L': gerade(zahl()+dx,zahl()+dy)
        elif B=='H': gerade(zahl()+dx,y)
        elif B=='V': gerade(x,zahl()+dy)
        elif B in 'CS':
            if B=='C': a=(zahl()+dx,zahl()+dy)
            else: a=(2*x-alt[0][0],2*y-alt[0][1]) if alt[0] else (x,y)
            c=(zahl()+dx,zahl()+dy); e=(zahl()+dx,zahl()+dy); teil().append((*a,*c,*e)); x,y=e; lc=c
        elif B in 'QT':
            if B=='Q': q=(zahl()+dx,zahl()+dy)
            else: q=(2*x-alt[1][0],2*y-alt[1][1]) if alt[1] else (x,y)
            e=(zahl()+dx,zahl()+dy); teil().append((x+(q[0]-x)*2/3,y+(q[1]-y)*2/3,e[0]+(q[0]-e[0])*2/3,e[1]+(q[1]-e[1])*2/3,*e)); x,y=e; lq=q
        else: raise ValueError(f'Befehl {b} wird nicht gelesen')
    return [q for q in o if q['kurven']]
def _halb(a,k):
    m=lambda p,q:((p[0]+q[0])/2,(p[1]+q[1])/2); p1,p2,e=k[:2],k[2:4],k[4:]; u,v,w=m(a,p1),m(p1,p2),m(p2,e); r,s=m(u,v),m(v,w); z=m(r,s); return (*u,*r,*z),(*s,*w,*e)
def feiner(teil,zone,laenge):
    """teilt lange Kurven in der Zone (x0,y0,x1,y1), die Form bleibt genau gleich"""
    x0,y0,x1,y1=zone; a=teil['start']; o=[]
    for k in teil['kurven']:
        L=[k]; p=a
        def teile(p,k,tief=0):
            l=abs(k[4]-p[0])+abs(k[5]-p[1]); drin=max(p[0],k[4])>x0 and min(p[0],k[4])<x1 and max(p[1],k[5])>y0 and min(p[1],k[5])<y1
            if tief<5 and drin and l>laenge: u,v=_halb(p,k); return teile(p,u,tief+1)+teile(u[4:],v,tief+1)
            return [k]
        o+=teile(a,k); a=k[4:]
    return dict(teil,kurven=o)
def rahmen(teil):
    P=[teil['start']]+[k[4:] for k in teil['kurven']]; return min(p[0] for p in P),min(p[1] for p in P),max(p[0] for p in P),max(p[1] for p in P)
def text(teile,n=2):
    f=lambda v:(f'{v:.{n}f}'.rstrip('0').rstrip('.') or '0').replace('-0.','-.') if abs(v)>=10**-n/2 else '0'
    return ''.join('M'+' '.join(map(f,q['start']))+''.join('C'+' '.join(map(f,k)) for k in q['kurven'])+('Z' if q['zu'] else '') for q in teile)
