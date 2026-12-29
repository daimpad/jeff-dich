"""Handformen, Kette, Instrumente und Dinge fuer die Rigs"""
import json,sys; import motive,koerper as K_; from motive import *; from rigbau import svgteil; from kopfteil import BX,MB; from instrumente import gitarre,bass,mikro,glatt_pfad
from karte import *
F4=('saengerin','gitarrist','bassistin','schlagzeuger')
def kap(P): return 'M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in P) if len(P)<3 else glatt_pfad(P,zu=False)
class Hand:
    """Haende im lokalen Rahmen: Handgelenk (0,0), Finger zeigen nach +y, Daumen bei +x; Bezug: Handgelenk-Radius 25"""
    def __init__(s,haut,k,ink=4.4): s.h,s.k,s.i,s.o=haut,k,ink/k,[]
    def lage(s,flaechen,finger): # gemeinsame Tinte, dann gemeinsame Haut -> verschmolzen
        for f,b in((TINTE,2*s.i),(s.h,0)):
            for p in flaechen: s.o.append(f'<path d="{p}" fill="{f}"'+(f' stroke="{f}" stroke-width="{b:.1f}" stroke-linejoin="round"' if b else '')+'/>')
            for P,w in finger: s.o.append(f'<path d="{kap(P)}" fill="none" stroke="{f}" stroke-width="{w+b:.1f}" stroke-linecap="round" stroke-linejoin="round"/>')
    def strich(s,P,w=2.6): s.o.append(f'<path d="{kap(P)}" fill="none" stroke="{TINTE}" stroke-width="{w:.1f}" stroke-linecap="round"/>')
    def svg(s): return f'<g transform="scale({s.k:.3f})">{"".join(s.o)}</g>'
def kegel(P,R):
    """Finger: Huelle um Kreise entlang der Punkte, nach vorn schmaler"""
    o=''
    for (a,ra),(b,rb) in zip(zip(P,R),list(zip(P,R))[1:]):
        pts=np.array([[c[0]+q*np.cos(t),c[1]+q*np.sin(t)] for c,q in((a,ra),(b,rb)) for t in np.linspace(0,2*np.pi,28,endpoint=False)],np.float32); h=cv2.convexHull(pts)[:,0]; o+='M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in h)+'Z'
    return o
BALLEN=glatt_pfad([(-21,-14),(-23,6),(-29,24),(-32,42),(-25,54),(0,56),(24,55),(35,44),(36,28),(27,10),(21,-14)],ecken=(0,10))
X=(24,8.4,-8,-23.4)  # Zeige-, Mittel-, Ring-, kleiner Finger
def krumm(h,i,y=45): h.lage([kegel([(X[i],y),(X[i]*.97,y+20-(4 if i==3 else 0))],[8.6,7.4])],[])
def daumen(h,bis=(-4,54)):
    h.lage([kegel([(30,26),(27,43),bis],[10,8.8,6.8])],[]); h.o.append(f'<path d="M20 4L31 12L36 27L33 36L17 33Z" fill="{h.h}"/>'); h.strich([(13,37),(18,35)],2.2)
def hand(art,haut,k):
    h=Hand(haut,k)
    if art=='faust':
        h.lage([BALLEN],[])
        for i in(3,2,1,0): krumm(h,i)
        daumen(h)
    if art=='rock':
        h.lage([BALLEN,kegel([(24,46),(29,80),(31,110)],[8.8,8,6]),kegel([(-23,44),(-30,74),(-36,98)],[8.2,7.2,5.4])],[])
        for i in(2,1): krumm(h,i,43)
        daumen(h,(-8,57))
    if art=='peace':
        h.lage([BALLEN,kegel([(23,46),(32,82),(38,114)],[8.8,8,6]),kegel([(7,48),(3,86),(-1,120)],[8.8,8,6])],[])
        for i in(3,2): krumm(h,i,43)
        daumen(h,(-12,55))
    if art=='zeigen':
        h.lage([BALLEN,kegel([(24,46),(27,84),(28,118)],[8.8,8,6])],[])
        for i in(3,2,1): krumm(h,i,43)
        daumen(h,(0,54))
    if art=='daumen':
        h.lage([BALLEN,kegel([(24,28),(46,26),(80,16)],[13,9.4,7.6])],[])
        for i in(3,2,1,0): krumm(h,i)
    if art=='ballen': h.lage([kegel([(0,2),(-1,40)],[21,30])],[])
    if art=='finger':
        for i in(3,2,1,0): krumm(h,i,36)
    return h.svg()
def offen():
    """offene Hand aus der Originalpose (Sprung), im lokalen Rahmen"""
    L,I,TU,g=K_.koerper('saengerin','sprung_mikro'); I=K_.kontur(L,I,3); I=K_.putz(L,I,3); m=poly(L.shape,[(92,20),(222,20),(222,128),(176,160),(100,160)],3)&(L==1); M=gross(dil(m,3.4*3)&(L>0)&poly(L.shape,[(92,20),(224,20),(224,130),(176,166),(97,166)],3),500); I=I&M; I|=M&~ero(M,3.4*3)&poly(L.shape,Q(0,0,400,156),3); L=np.where(M,np.where(L==0,1,1),0).astype(np.uint8); return L,I,M
def kette(P,n):
    """Kettenglieder entlang einer Kurve"""
    t=np.linspace(0,1,400); a,b,c=map(np.array,P); C=((1-t)**2)[:,None]*a+(2*t*(1-t))[:,None]*b+(t**2)[:,None]*c; s=np.r_[0,np.cumsum(np.hypot(*np.diff(C,axis=0).T))]; o=''
    for i in range(n):
        q=(i+.5)/n*s[-1]; j=np.searchsorted(s,q); j=min(max(j,1),398); d=C[j+1]-C[j-1]; w=np.degrees(np.arctan2(d[1],d[0])); l=s[-1]/n
        o+=f'<g transform="translate({C[j][0]:.1f} {C[j][1]:.1f}) rotate({w:.0f})">'+(f'<rect x="{-l*.68:.1f}" y="-5.4" width="{l*1.36:.1f}" height="10.8" rx="5.4" fill="none" stroke="{TINTE}" stroke-width="6.4"/><rect x="{-l*.68:.1f}" y="-5.4" width="{l*1.36:.1f}" height="10.8" rx="5.4" fill="none" stroke="{FEST["metall"]}" stroke-width="2.8"/>' if i%2==0 else f'<path d="M{-l*.7:.1f} 0H{l*.7:.1f}" stroke="{TINTE}" stroke-width="8" stroke-linecap="round"/><path d="M{-l*.7:.1f} 0H{l*.7:.1f}" stroke="{FEST["metall"]}" stroke-width="3.4" stroke-linecap="round"/>')+'</g>'
    return o
def gurt(P,b=20): d=kap(P); return f'<path d="{d}" fill="none" stroke="{TINTE}" stroke-width="{b+8}"/><path d="{d}" fill="none" stroke="{FEST["schwarz"]}" stroke-width="{b}"/>'
def stick(): return f'<path d="M-60 -5.4L176 -7.4L187 -4.6C196 -7 210 -6 213 0C210 6 196 7 187 4.6L176 7.4L-60 5.4C-64 3 -64 -3 -60 -5.4Z" fill="{FEST["holz"]}" stroke="{TINTE}" stroke-width="6.4" stroke-linejoin="round"/>'
if __name__=='__main__':
    R={f:json.load(open(f'rig/{f}.json')) for f in F4}; H={}; L,I,M=offen()
    for f in F4:
        r=R[f]['vorne']['gelenke']['armr'][2]; k=r/25; H[f]={a:dict(svg=hand(a,farbe(f,'haut'),k)) for a in('faust','rock','peace','zeigen','daumen','ballen','finger')}
        t=svgteil(f,L,I,M); u=k*25/30; H[f]['offen']=dict(svg=f'<g transform="matrix({-u:.3f} 0 0 {-u:.3f} {135*u:.2f} {160*u:.2f})">{t}</g>')
    json.dump(H,open('rig/haende.json','w'))
    # Dinge in der Hand: Griffpunkt liegt im Ursprung, Spitze zeigt nach +x
    D=dict(mikro=dict(svg=f'<g transform="scale(-.92 .92) translate(-84 0)">{mikro()}</g>',spitze=[77,0]),stick=dict(svg=stick(),spitze=[205,0]))
    kit=re.sub(r' id="[^"]+"','',open('instr/schlagzeug.svg').read()); kb=[float(v) for v in re.search(r'viewBox="([^"]+)"',kit)[1].split()]; kit=kit[kit.index('>')+1:kit.rindex('</svg>')]
    from rigplan import P; from rigbild import lade
    J=dict(dinge=D)
    for f in F4:
        c=P[(f,'vorne')]; g=R[f]['vorne']['gelenke']; a=g['arm']; q=(np.hypot(a[1][0]-a[0][0],a[1][1]-a[0][1])+np.hypot(a[2][0]-a[1][0],a[2][1]-a[1][1])); k=float(np.clip(q/360,.86,1.04)); cx=g['cx']; hy=c['schnitt'][1][1]; L,I=lade(f,'vorne')
        xs=2*cx-(a[0][0]+(24 if f!='gitarrist' else 34)); col=np.where(L[:,int(xs*3)]>0)[0]; ys=col[0]/3+9
        def gur(mitte,ziel,horn,svg,griffe,z):
            M=[z,0,0,z,ziel[0]-mitte[0]*z,ziel[1]-mitte[1]*z]; e=((xs-M[4])/z,(ys-M[5])/z); d=[(horn[0],horn[1]),((horn[0]+e[0])/2+8,(horn[1]+e[1])/2),e]
            return dict(svg=gurt(d,18)+svg,lage=dict(vorne=M,hinten=[-z,0,0,z,2*cx-M[4],M[5]]),halten=griffe,mitte=mitte)
        J[f]=dict(gitarre=gur((314,770),(cx-30,hy-58),(478,548),gitarre(),dict(l=dict(p=[286,662],w=-78,hand='faust',weg=[14,34]),r=dict(p=[640,628],w=212,innen=True,kurz=.8,hand='ballen',finger='finger',weg=[-104,63])),k),
         bass=gur((158,854),(cx-38,hy-52),(282,668),bass(),dict(l=dict(p=[108,772],w=-52,hand='offen',weg=[10,30]),r=dict(p=[545,690],w=209,innen=True,kurz=.84,hand='ballen',finger='finger',weg=[-120,67])),k*(1 if f=='bassistin' else .97)),
         schlagzeug=dict(svg=kit,welt=True,lage=dict(vorne=[.8,0,0,.8,cx-.605*kb[2]*.8,g['boden']-kb[3]*.8+8]),halten=None))
        m=MB[(f,'Band')][2]; J[f]['_mund']=[(m[0]+m[2])/2-BX[f][0]+(10 if f=='schlagzeuger' else 0),(m[1]+m[3])/2-BX[f][1]]
    json.dump(J,open('rig/dinge.json','w'))
    # Kette der Saengerin (haengt an ihrer linken Seite)
    json.dump(dict(vorne=kette([(322,652),(330,792),(374,722)],12),hinten=kette([(210,612),(196,760),(108,690)],13),seite=kette([(126,640),(170,822),(248,632)],15)),open('rig/kette.json','w'))
    cv=[]
    for j,f in enumerate(F4):
        for i,a in enumerate(H[f]): cv.append(f'<g transform="translate({110+i*200} {60+j*260})">{H[f][a]["svg"]}<circle r="3" fill="blue"/></g>')
    open('rig/h.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1240 1080"><rect width="1240" height="1080" fill="#fff"/>{"".join(cv)}</svg>'); subprocess.run(['rsvg-convert','-w','1700','rig/h.svg','-o','rig/h.png'],check=True)
