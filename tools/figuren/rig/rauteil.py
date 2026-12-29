"""Zeichenflaeche fuer Tiere und Wesen: gleiche Befehle wie form.Teil, aber mit der Linie von Kuh und Maarungeheuer.
Die Kontur ist ein an- und abschwellender Tuschestrich, freie Enden laufen spitz aus, Fellflecken sind kantig geschnitten und
Schatten bekommen ein paar grosse Striche. Die Figuren des Menschengeruests bleiben bei form.Teil."""
import math,random,sys,zlib
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[2]/'umgebungen'))
from tusche import keile,linienzug,tusche
from zeichnen import neue_id
from form import WK,WI,Teil,abtasten,kurve,sichel
def verzug(x,y,a=1.1):
    """Ruhiges Zittern, das nur vom Ort abhaengt: Flaechen, Flecken und Konturen an derselben Stelle verziehen sich gemeinsam"""
    return x+a*(math.sin(x*.071+y*.113)+.6*math.sin(y*.19-x*.047)),y+a*(math.sin(y*.083-x*.097+2)+.6*math.sin(x*.17+y*.061))
def zuege(d,schritt=9):
    """Pfad in dicht abgetastete, verzogene Linienzuege"""
    o=[]
    for p,zu in linienzug(d):
        q=[p[0]]
        for u,v in zip(p,p[1:]+([p[0]] if zu else [])):
            n=max(1,round(math.dist(u,v)/schritt)); q+=[(u[0]+(v[0]-u[0])*i/n,u[1]+(v[1]-u[1])*i/n) for i in range(1,n+1)]
        o.append(([verzug(*c) for c in (q[:-1] if zu else q)],zu))
    return o
def text(zg): return ''.join('M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in p)+('Z' if zu else '') for p,zu in zg)
def mass(p): return min(max(c[i] for c in p)-min(c[i] for c in p) for i in(0,1))
def kantig(p,z):
    """Fleck wie mit dem Messer geschnitten: gerade, ungleich lange Kanten, die abwechselnd vor- und zurueckspringen"""
    o=[]; weg=0; ziel=0; h=min(9,mass(p)*.11); r=1
    for a,b in zip(p,p[1:]+p[:1]):
        l=math.dist(a,b)+1e-9
        if weg>=ziel: v=r*h*z.uniform(.35,1); o.append((a[0]+(b[1]-a[1])/l*v,a[1]-(b[0]-a[0])/l*v)); ziel=weg+h*z.uniform(1.5,3.6); r=-r
        weg+=l
    return o
class Rau(Teil):
    form=None
    def _w(s,w): return (w*2.1 if w>=WK else w*1.75)*s.pal.get('strich',1)
    def _kontur(s,d,w): s.o.append(f'<path fill="{s.pal["linie"]}" d="{tusche(d,s._w(w),1.5,1.15)}"/>'); return s
    def f(s,farbe,p,d=None):
        zg=zuege(d or kurve(p,True)); z=random.Random(zlib.crc32(repr(p).encode()))
        gross=s.form and mass(zg[0][0])>30
        t=f'<path data-farbe="{farbe}" fill="{s.pal[farbe]}" d="{text([(kantig(q,z),zu) for q,zu in zg] if gross else zg)}"/>'
        if gross: i=neue_id('clip'); t=f'<clipPath id="{i}"><path d="{s.form}"/></clipPath><g clip-path="url(#{i})">{t}</g>'
        s.o.append(t); return s
    def fl(s,farbe,p,w=WK):
        s.form=text(zuege(kurve(p,True))); s.o.append(f'<path data-farbe="{farbe}" fill="{s.pal[farbe]}" d="{s.form}"/>'); return s._kontur(s.form,w)
    def l(s,p,w=WI,zu=False): return s._kontur(text(zuege(kurve(p,zu),6)),w)
    def ls(s,liste,w=WI):
        for p in liste: s.l(p,w)
        return s
    def s(s,farbe,l,w=WI): s.o.append(f'<path data-farbe="{farbe}" fill="{s.pal[farbe]}" d="{"".join(tusche(text(zuege(kurve(p))),w*1.7,1.5) for p in l)}"/>'); return s
    def sch(s,farbe,*l):
        """Schatten mit ruhiger Kante, von der Kontur her mit einigen kraeftigen Strichen gezeichnet"""
        s.o.append(f'<path data-farbe="{farbe}" fill="{s.pal[farbe]}" d="{text(zuege("".join(sichel(p,b*1.25) for p,b in l)))}"/>'); q=[]
        z=random.Random(zlib.crc32(repr(l).encode()))
        for p,b in l:
            if abs(b)<6: continue
            c=[verzug(*u) for u in abtasten(p,10)]; g=1 if b>0 else -1; weg=0; ziel=z.uniform(6,14)
            for u,v in zip(c,c[1:]):
                e=math.dist(u,v)+1e-9; weg+=e
                if weg<ziel: continue
                ziel=weg+z.uniform(9,21); tx,ty=(v[0]-u[0])/e,(v[1]-u[1])/e; h=min(34,abs(b)*z.uniform(1,2.7)); n=(-ty*g+tx*.45,tx*g+ty*.45)
                q.append(((v[0]-n[0]*3,v[1]-n[1]*3),(v[0]+n[0]*h,v[1]+n[1]*h),z.uniform(1.7,3.1)*s.pal.get('strich',1),.05))
        if q: s.o.append(f'<path fill="{s.pal["linie"]}" d="{keile(q,z)}"/>')
        return s
    def fell(s,farbe,striche,w=3):
        """wenige grosse Fellstriche: Anfang, Ende als 'x,y x,y'"""
        q=[[verzug(*map(float,c.split(','))) for c in t.split()] for t in striche]; z=random.Random(len(q))
        s.o.append(f'<path data-farbe="{farbe}" fill="{s.pal[farbe]}" d="{keile([(a,b,w*z.uniform(.8,1.3),.07) for a,b in q],z)}"/>'); return s
    def k(s,farbe,x,y,r,w=WI,ry=None):
        if w and r>5:
            x,y=verzug(x,y); q=ry or r; p='M'+'L'.join(f'{x+math.cos(a)*r:.1f} {y+math.sin(a)*q:.1f}' for a in(i*math.tau/18 for i in range(18)))+'Z'
            s.o.append(f'<path data-farbe="{farbe}" fill="{s.pal[farbe]}" d="{p}"/>'); return s._kontur(p,w)
        return super().k(farbe,*verzug(x,y),r,w,ry)
