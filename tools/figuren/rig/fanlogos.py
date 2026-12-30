"""Baut fanlogos.json, die Logos der erfundenen Bands auf den Superfans (fans.py): Schrift als Umriss, dazu gezeichnete Dornen.
Schriften unter SIL Open Font License oder Apache 2.0 von Google Fonts, als ttf nicht im Repo: metal-mania, rock-salt, rubik-wet-paint, rubik-distressed,
londrina-solid, permanent-marker, slackey, bangers, finger-paint. Namen am 2026-12-30 mit MusicBrainz und Websuche abgeglichen, keine echte Band.
Aufruf: python3 tools/figuren/rig/fanlogos.py <Ordner mit Schriften> tools/figuren/rig/fanlogos.json; braucht fontTools."""
import sys,json,math,random
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
ORD=sys.argv[1]; FS={}
def font(n):
    if n not in FS: f=TTFont(f'{ORD}/{n}.ttf'); FS[n]=(f,f.getBestCmap(),f.getGlyphSet(),f['head'].unitsPerEm)
    return FS[n]
def zeile(n,text,sp=0):
    """Teilpfade einer Zeile in em-Einheiten, y nach unten, dazu Breite"""
    f,cm,gs,u=font(n); x=0; o=[]; paare={}
    for c in text:
        g=cm[ord(c)]; p=DecomposingRecordingPen(gs); gs[g].draw(p); cur=(0,0); t=[]
        P=lambda q:(x+q[0]/u,-q[1]/u)
        for op,a in p.value:
            if op=='moveTo': t=[('M',P(a[0]))]; cur=a[0]
            elif op=='lineTo': t.append(('L',P(a[0]))); cur=a[0]
            elif op=='curveTo': t.append(('C',P(a[0]),P(a[1]),P(a[2]))); cur=a[2]
            elif op=='qCurveTo':
                q=list(a)
                if q[-1] is None: q=q[:-1]+[((q[0][0]+q[-2][0])/2,(q[0][1]+q[-2][1])/2)]; cur=q[-1]; t=[('M',P(cur))]
                for i in range(len(q)-1):
                    c_=q[i]; e=q[i+1] if i==len(q)-2 else ((q[i][0]+q[i+1][0])/2,(q[i][1]+q[i+1][1])/2)
                    c1=(cur[0]+2/3*(c_[0]-cur[0]),cur[1]+2/3*(c_[1]-cur[1])); c2=(e[0]+2/3*(c_[0]-e[0]),e[1]+2/3*(c_[1]-e[1])); t.append(('C',P(c1),P(c2),P(e))); cur=e
            elif op in('closePath','endPath'): o.append(t)
        x+=gs[g].width/u+sp
    return o
def kasten(o):
    X=[p[0] for t in o for s in t for p in s[1:]]; Y=[p[1] for t in o for s in t for p in s[1:]]; return min(X),min(Y),max(X),max(Y)
def karte(o,fn): return [[(s[0],*[fn(*p) for p in s[1:]]) for s in t] for t in o]
def setzen(o,x,y,b,h=None,bogen=0,keil=0,kipp=0):
    """legt o mittig auf x,y, Breite b (und Hoehe h); bogen woelbt, keil macht die Enden hoeher (positiv) oder flacher"""
    a,c,d,e=kasten(o); k=b/(d-a); kh=h/(e-c) if h else k; mx,my=(a+d)/2,(c+e)/2
    def fn(u,v):
        X,Y=(u-mx)*k,(v-my)*kh; q=X/(b/2); Y*=1+keil*(q*q-.35); Y+=bogen*(q*q-.5)
        return x+X,y+Y+X*math.tan(math.radians(kipp))
    return karte(o,fn)
def dorn(x,y,w,l,b,kr=.35):
    """spitzer, gebogener Dorn von x,y in Richtung w (Grad)"""
    r=math.radians(w); c,s=math.cos(r),math.sin(r); q=lambda u,v:(x+u*c-v*s,y+u*s+v*c); k=l*kr
    return [('M',q(0,-b/2)),('C',q(l*.3,-b*.42),q(l*.7,-b*.2+k*.5),q(l,k)),('C',q(l*.62,k*.55+b*.12),q(l*.3,b*.42),q(0,b/2)),('C',q(-b*.2,b*.2),q(-b*.2,-b*.2),q(0,-b/2))]
def spiegeln(o,x=0): return karte(o,lambda u,v:(2*x-u,v))
def wurzeln(b,h,saat,n=5,l=.34,oben=True):
    """Dornen an beiden Enden und an den Kanten, streng gespiegelt wie bei Metal-Logos"""
    z=random.Random(saat); o=[]
    for i in range(n):
        y=-h*.42+h*.84*i/(n-1); o.append(dorn(b*.485,y,(-38+76*i/(n-1))+z.uniform(-7,7),b*l*(1.05-abs(i-(n-1)/2)*.12)*z.uniform(.75,1.1),h*.13,(-.3 if i<n/2 else .3)*z.uniform(.6,1.2)))
    for i in range(4):
        x=b*(.1+.11*i); o.append(dorn(x,h*.36,90-z.uniform(-12,16),h*z.uniform(.35,.75),h*.1,z.uniform(-.2,.2)))
        if oben: o.append(dorn(x+b*.03,-h*.36,-90+z.uniform(-12,16),h*z.uniform(.25,.55),h*.09,z.uniform(-.2,.2)))
    return o+spiegeln(o)
def flaeche(p): return sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(p,p[1:]+p[:1]))/2
def rdp(p,e):
    if len(p)<3: return p
    (x0,y0),(x1,y1)=p[0],p[-1]; l=math.hypot(x1-x0,y1-y0)
    D=[abs((x-x0)*(y1-y0)-(y-y0)*(x1-x0))/l if l>1e-6 else math.hypot(x-x0,y-y0) for x,y in p]; i=max(range(len(p)),key=D.__getitem__)
    return rdp(p[:i+1],e)[:-1]+rdp(p[i:],e) if D[i]>e else [p[0],p[-1]]
def zug(t,e=.12):
    """Teilpfad als Vieleck, auf das Noetige ausgeduennt"""
    o=[t[0][1]]
    for s in t[1:]:
        if s[0]=='L': o.append(s[1])
        else:
            a=o[-1]; b,c,f=s[1:]
            for i in(1,2,3,4,5): q=i/5; u=1-q; o.append(tuple(u**3*a[k]+3*u*u*q*b[k]+3*u*q*q*c[k]+q**3*f[k] for k in(0,1)))
    if math.dist(o[0],o[-1])<1e-6: o.pop()
    i=max(range(len(o)),key=lambda k:math.dist(o[k],o[0])); return rdp(o[:i+1],e)[:-1]+rdp(o[i:]+[o[0]],e)[:-1]
def d(o,e=.2,klein=1):
    f=lambda v:f'{v:.1f}'.replace('.0','').replace('-0,','0,'); r=''
    for t in o:
        p=zug(t,e)
        if len(p)>2 and abs(flaeche(p))>klein: r+='M'+'L'.join(f'{f(x)} {f(y)}' for x,y in p)+'Z'
    return r
L={}
def logo(name,o,dornen=(),e=.2,klein=1):
    """Schrift und Dornen getrennt, sonst stanzen sich die Flaechen gegenseitig aus"""
    a=kasten(list(o)+list(dornen)); L[name]=dict(box=[round(v,1) for v in a],d=[d(o,e,klein)]+[d([t]) for t in dornen])
Z=zeile
# ---- Metalcore: Breite der Schrift etwa 100
logo('mutti',setzen(Z('metal-mania','BETRAYED'),0,-10,100,24,keil=.5)+setzen(Z('metal-mania','BY'),-40,12,17,13)+setzen(Z('metal-mania','MUTTI'),12,16,72,22,keil=.3),wurzeln(100,30,3,5,.3))
logo('gurke',setzen(Z('metal-mania','GRIMMGURKE'),0,0,100,26,keil=.7),wurzeln(100,24,8,5,.24))
logo('dackel',setzen(Z('rock-salt','My Dying'),-10,-13,66,19,kipp=-5)+setzen(Z('rock-salt','Dackel'),8,10,78,24,kipp=-5))
logo('toast',setzen(Z('rubik-wet-paint','WHEN TEARS'),0,-13,92,13)+setzen(Z('rubik-wet-paint','BURN TOAST'),0,5,100,19))
logo('kuchen',setzen(Z('metal-mania','ASCHE'),0,-11,84,22,bogen=3)+setzen(Z('metal-mania','AUF'),0,5,18,8)+setzen(Z('metal-mania','KUCHEN'),0,20,100,20,bogen=-3),[dorn(*q) for q in((46,-14,-20,30,6),(46,-6,8,24,5),(48,20,-8,30,6),(46,27,22,24,5))]+spiegeln([dorn(*q) for q in((46,-14,-20,30,6),(46,-6,8,24,5),(48,20,-8,30,6),(46,27,22,24,5))]))
logo('dachs',setzen(Z('londrina-solid','BURY YOUR'),0,-13,70,10)+setzen(Z('metal-mania','DACHS'),0,6,100,28,keil=.4))
logo('schmerz',setzen(Z('metal-mania','THIS IS'),0,-17,42,10)+setzen(Z('metal-mania','SCHMERZ'),0,2,100,26,keil=-.5),wurzeln(100,20,21,3,.16,False))
# ---- Punk
logo('hobbyraum',setzen(Z('permanent-marker','ANARCHIE'),0,-14,96,19,kipp=-3)+setzen(Z('permanent-marker','IM'),-38,4,17,11,kipp=-3)+setzen(Z('permanent-marker','HOBBYRAUM'),2,17,100,18,kipp=-3))
logo('pfand',setzen(Z('slackey','PFAND'),0,-11,96,21)+setzen(Z('slackey','FLASCHE'),0,11,100,17))
logo('bier',setzen(Z('bangers','LAUWARMES'),-4,-11,92,17,kipp=-6)+setzen(Z('bangers','BIER'),4,12,84,26,kipp=-6))
logo('akkorde',setzen(Z('finger-paint','ZWEIEINHALB'),0,-12,100,18)+setzen(Z('finger-paint','AKKORDE'),0,11,100,22))
logo('dosen',setzen(Z('londrina-solid','DIE KAPUTTEN'),0,-12,86,15)+setzen(Z('londrina-solid','DOSEN'),0,10,100,30,keil=-.3))
logo('rotz',setzen(Z('permanent-marker','ROTZ'),0,-13,84,24)+setzen(Z('permanent-marker','AM STIEL'),0,11,100,19))
logo('gully',setzen(Z('rubik-distressed','GULLY'),0,-11,94,23)+setzen(Z('rubik-distressed','KINDER'),0,12,100,19),e=.3,klein=2.6)
logo('punx',setzen(Z('bangers','KÜCHENPUNX'),0,0,100,27,kipp=-7))
logo('neu',setzen(Z('londrina-solid','NEU'),0,0,100))
logo('tour',setzen(Z('metal-mania','WELTTOURNEE'),0,-30,100,17)+sum((setzen(Z('londrina-solid',t),0,-12+i*13,b,9) for i,(t,b) in enumerate((('DAUN',27),('MEHREN',38),('NOCHMAL DAUN',74),('MUTTIS KELLER',76)))),[]))
logo('fan',setzen(Z('bangers','SUPERFAN'),0,0,100,26))
json.dump(L,open(sys.argv[2],'w'),ensure_ascii=False,indent=0)
print({k:len(''.join(v['d'])) for k,v in L.items()})
