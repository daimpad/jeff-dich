import sys,json,os,pickle,cv2,numpy as np
sys.path.insert(0,'/home/claude/jeff-dich/tools/figuren')
import flach as FL
from vek import K,BOX
from daten import F,BOOT,BOOT_REF
PAL={'saengerin':dict(haut='#77BB3A',haar='#CC3F22',iris='#2F8272',lippen='#3F7F2B',jeans='#3F6A87',shirt='#F2BA2B'),'gitarrist':dict(haut='#8A4FB0',haar='#E5702A',iris='#F2B531'),'bassistin':dict(haut='#6DBB44',haar='#1E8A98',iris='#2F8272',lippen='#2F7E4A',top='#24272D'),'schlagzeuger':dict(haut='#D93A1E',haar='#F4C544',jeans='#3F6A87',shirt='#EADBBC',iris='#131211')}
ALLG=dict(schwarz='#3A3F47',metall='#C9CED2',weiss='#FBF6E9',mund='#5A1518',zunge='#C9574A',linie='#131211',holz='#A8682F')
W=2.1; PAD=60 # Linienstaerke, Rand
def spl(p,zu=True,n=10):
    p=np.asarray(p,float); N=len(p); o=[]
    for i in range(N if zu else N-1):
        a,b,c,d=(p[(i-1)%N],p[i],p[(i+1)%N],p[(i+2)%N]) if zu else (p[max(i-1,0)],p[i],p[i+1],p[min(i+2,N-1)])
        for t in np.linspace(0,1,n,endpoint=False): o.append(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    if not zu: o.append(p[-1])
    return np.array(o)
class B:
    """Zeichenflaeche eines Teils: Materialkarte und Linien"""
    H,Wd=0,0
    def __init__(s): s.lab={}; s.ink=np.zeros((B.H,B.Wd),bool)
    def maske(s,p,rund=True):
        m=np.zeros((B.H,B.Wd),np.uint8); q=spl(p) if rund else np.asarray(p,float); cv2.fillPoly(m,[np.round((q+PAD)*K*16).astype(np.int32)],1,shift=4); return m>0
    def kreis(s,x,y,r,ry=None): m=np.zeros((B.H,B.Wd),np.uint8); cv2.ellipse(m,(int((x+PAD)*K*16),int((y+PAD)*K*16)),(int(r*K*16),int((ry or r)*K*16)),0,0,360,1,-1,shift=4); return m>0
    def strich(s,p,w,spitz=True):
        m=np.zeros((B.H,B.Wd),np.uint8); q=spl(p,False,24); n=len(q)
        for i,(x,y) in enumerate(q):
            t=i/(n-1); r=w/2*((.45+.55*min(1,4*t,4*(1-t))) if spitz else 1); cv2.circle(m,(int((x+PAD)*K*16),int((y+PAD)*K*16)),int(r*K*16),1,-1,shift=4)
        return m>0
    def f(s,mat,m):
        for k in s.lab: s.lab[k]&=~m
        s.lab[mat]=s.lab.get(mat,np.zeros_like(m))|m
    def alle(s):
        o=np.zeros((B.H,B.Wd),bool)
        for m in s.lab.values(): o|=m
        return o
    def rand(s,m,w=W): s.ink|=ring(m,w)
dil=lambda m,r:cv2.dilate(m.astype(np.uint8),FL.el(r*K))>0
ero=lambda m,r:cv2.erode(m.astype(np.uint8),FL.el(r*K))>0
def ring(m,w=W): return dil(m,w*.25)&~ero(m,w*.75)
Z=B()
def pad(m): return cv2.copyMakeBorder(m.astype(np.uint8),(PAD-8)*0+PAD*K,PAD*K,PAD*K,PAD*K,cv2.BORDER_CONSTANT)>0
def baue(fig):
    d=F[fig]; A,E=pickle.load(open(fig+'.pkl','rb')); B.H,B.Wd=A.shape[0]+2*PAD*K,A.shape[1]+2*PAD*K
    A=pad(A); L={k:pad(m) for k,c,m in E}; ink=L.pop('linien'); T={}; z=B()
    for k in L: L[k]=L[k].copy()
    hautm=z.maske
    yy,xx=np.mgrid[0:B.H,0:B.Wd]; Y0=yy/K-PAD; X0=xx/K-PAD
    # --- Bein ---
    if fig=='saengerin': # vordere Haarstraehne unter dem Kinn entfaellt
        w=z.maske([(60,189),(87,189),(93,214),(84,221),(60,226)],False); A&=~w; ink&=~w
        for k in L: L[k]&=~w
    ke=z.maske(d['kehle'],False); L['haut']|=ke&A; ink&=~ke
    for k in L:
        if k!='haut': L[k]&=~ke
    if d.get('nackenhaar'):
        w=z.maske(d['nackenhaar'],False)&A
        L['haar']|=z.maske([(163,148),(180,143),(176,166),(163,170)],False)&~A; A|=z.maske([(163,148),(180,143),(176,166),(163,170)],False)
        for k in L:
            if k!='haar': L['haar']|=L[k]&w; L[k]&=~w
    if d.get('ansatz'):
        g0=z.maske([(60,170),(125,170),(125,226),(60,226)],False); w=z.maske(d['ansatz']); L['haut']|=L['haar']&g0&~w&(Y0>176)&(X0<126); L['haar']&=~(g0&~w&(Y0>176)&(X0<126)); L['haar']|=L['haut']&w; L['haut']&=~w; L['haar']|=w&~ink
    if fig=='gitarrist': q=(X0>122)&(X0<136)&(Y0>205)&(Y0<232)&L['metall']; L['metall']&=~q; L['schwarz']|=q
    hx,hy,hr=d['huefte']; kx,ky,kr=d['knie']; ax,ay,ar=d['knoechel']; P=z.maske(d['bein']+[(hx+hr-1,hy+4),(hx+hr*.5,hy-16),(hx-hr*.35,hy-16)])
    if d.get('lasche'): lasche=z.maske(d['lasche'],False)
    yy,xx=np.mgrid[0:B.H,0:B.Wd]; Y=yy/K-PAD; X=xx/K-PAD
    x0,x1,y0,y1=d['boot']; r0,r1,s0,s1=BOOT_REF; bt=lambda p:[((x-r0)/(r1-r0)*(x1-x0)+x0,(y-s0)/(s1-s0)*(y1-y0)+y0) for x,y in p]; bs=(x1-x0)/(r1-r0)
    def innen(b,zone):
        for w,p in d['risse']:
            if w in zone: m=z.maske(p,False); b.f('haut',m); b.ink|=ring(m,1.8)
            if w in zone: # Fransen
                q=np.asarray(p,float); c=q.mean(0)
                for i in range(0,len(q)):
                    v=q[i]-c; v/=np.hypot(*v)+1e-6; b.ink|=z.strich([q[i]-v,q[i]+v*3.2],1.7)
        for w,p,s in d['falten']:
            if w in zone: b.ink|=z.strich(p,s)
    ko=z.kreis(kx,ky,kr); ki=z.kreis(kx,ky,kr-W*.9); hi=z.kreis(hx,hy,hr-W*.9); ho=z.kreis(hx,hy,hr)
    # Oberschenkel
    b=B(); oben=P&(Y<ky); fl=(oben&(Y>hy))|hi|(ki); b.f('schwarz',fl); kont=ring(P)&(Y>hy)&(Y<ky)&~hi&~ki; b.ink|=kont; innen(b,'o'); T['oberschenkel']=b
    b=B(); fl=(P&(Y>ky)&(Y<ay))|ko|z.kreis(ax,ay,ar)&P; b.f('schwarz',fl); b.rand(fl)
    if d.get('lasche'): b.f('schwarz',lasche); b.rand(lasche)
    innen(b,'u'); fu=B()
    ank=z.kreis(ax,ay,ar-W*.9); fl=(P&(Y>ay))|(ank&P); fu.f('schwarz',fl); fu.ink|=ring(P)&(Y>ay)&~z.kreis(ax,ay-ar*.4,ar*.55)
    for q in(b,fu):
        t=B()
        for p,s in BOOT['strokes']: t.ink|=z.strich(bt(p),s*max(1,bs*.95))
        for p in BOOT['schnuer']: t.ink|=z.strich(bt(p),2.0)
        for p in BOOT['schlaufe']: t.ink|=z.strich(bt(p),1.3)
        for x,y in bt(BOOT['profil']): t.ink|=z.strich([(x-1,y-3),(x,y+2)],1.8)
        q.ink|=t.ink&q.alle()
    T['unterschenkel']=b; T['fuss']=fu
    # Becken
    b=B(); m=z.maske(d['becken'],False)|ho; b.f('schwarz',m); b.rand(m); T['becken']=b
    b=B()
    if d.get('guertel'):
        o,u=d['guertel']; gl=lambda p:(lambda q:np.stack([np.linspace(q[0,0],q[-1,0],300),np.interp(np.linspace(q[0,0],q[-1,0],300),q[:,0],q[:,1])],1))(spl(p,False)); so,su=gl(o),gl(u); m=z.maske(np.vstack([so,su[::-1]]),False); b.f('schwarz',m); b.rand(m); n=len(so)
        for t in np.arange(.2,.97,.062 if fig=='saengerin' else .085):
            i=int(t*(n-1)); a,c=so[i],su[i]
            for h in((.3,.68) if fig=='saengerin' else (.5,)):
                q=a+(c-a)*h; r=2.7 if fig=='saengerin' else 2.6; mm=z.maske([q+(-r,-r),q+(r,-r),q+(r,r),q+(-r,r)],False) if fig=='saengerin' else z.kreis(*q,r); b.f('metall',mm)
                if fig!='saengerin': b.ink|=ring(dil(mm,1),1)
        x,y=so[0]; x2,y2=su[0]; bu=z.maske([(x-3,y-2),(x+11,y-3),(x2+11,y2+1),(x2-2,y2+2)],False); inn=z.maske([(x+1,y+3),(x+7,y+2),(x2+7,y2-4),(x2+2,y2-3)],False); b.f('metall',bu); b.f('schwarz',inn); b.rand(bu,1.8); b.ink|=ring(inn,1.4)
        if d.get('kette'):
            q=spl(d['kette'],False,40); s=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))]
            for j,t in enumerate(np.arange(0,s[-1],7.2)):
                i=min(np.searchsorted(s,t),len(q)-2); v=q[i+1]-q[i]; v/=np.hypot(*v); n2=np.array([-v[1],v[0]]); a=1.5 if j%2 else 2.9; g=z.maske([q[i]+v*4.6,q[i]+n2*a,q[i]-v*4.6,q[i]-n2*a]); b.ink|=ring(dil(g,.9),1.2); b.ink&=~g; b.f('metall',dil(g,.5))
                if not j%2: b.ink|=z.maske([q[i]+v*2,q[i]+n2*.9,q[i]-v*2,q[i]-n2*.9])
    T['guertel']=b
    # --- Arm ---
    AR=z.maske(d['arm']); ex,ey,er=d['ellbogen']; eo,ei=z.kreis(ex,ey,er),z.kreis(ex,ey,er-W*.9); BD=z.maske(d['band'],False); AE=z.maske(d['aermel']) if d.get('aermel') else None
    fein=FL.gross(ink&ero(AR,2.6),60)
    if AE is not None: fein[:]=False
    b=B(); fl=(AR&(Y<ey))|(ei); b.f('haut',fl); b.ink|=(ring(AR)&(Y<ey)&~ei)|(fein&fl&(Y<ey))
    if AE is not None: b.f('shirt',AE); b.ink&=~AE; b.rand(AE)
    T['oberarm']=b
    b=B(); fl=(AR&(Y>ey))|eo; b.f('haut',fl); b.rand(fl); b.ink|=fein&fl; b.ink&=~BD; b.f('schwarz',BD); b.rand(BD)
    for x,y in d.get('nieten',[]): m=z.kreis(x,y,2.6); b.f('metall',m); b.ink|=ring(dil(m,1),1)
    for p in d.get('baender',[]): b.ink|=z.strich(p,1.6,False)
    T['unterarm']=b
    n,lb=cv2.connectedComponents(L['haut'].astype(np.uint8)); sx,sy=d['handsaat']; m=lb==lb[int((sy+PAD)*K),int((sx+PAD)*K)]
    gx,gy,gr=d['hand']; hd=FL.weich(FL.zu(m,2.4*K),1.2*K); hd=(hd&(Y>gy-6))|z.kreis(gx,gy,gr*.8); hd=dil(hd,.5); b=B(); b.f('haut',hd); b.rand(hd,2.3); b.ink|=FL.gross(ink&ero(hd,1),50); T['hand']=b
    # Faust (haelt Mikrofon oder Stick)
    q=lambda *p:[(gx+x*gr/15,gy+y*gr/15) for x,y in p]
    b=B(); m=z.maske(q((-9,-4),(9,-3),(17,8),(17,22),(10,33),(-3,35),(-15,31),(-18,20),(-16,8))); b.f('haut',m); b.rand(m,2.3)
    for p in(((-17,14),(-8,15),(-5,18)),((-17,21),(-8,22),(-5,24)),((-14,28),(-7,28),(-4,30))): b.ink|=z.strich(q(*p),1.7)
    b.ink|=z.strich(q((9,5),(3,12),(-5,14),(-6,18),(0,19),(8,16)),1.8); T['faust']=b
    # --- Kopf ---
    x0,y0,x1,y1=[0,0,0,0]
    kinn=z.maske(d['kinn'],False)
    tb=np.interp(X[0],[p[0] for p in d['torso_unten']],[p[1] for p in d['torso_unten']])[None,:]
    haar=FL.gross(L['haar'],300)
    if fig=='gitarrist': haar&=(Y<345)
    hautk=L['haut']&(Y<d['kieferpunkt'][1]+80)
    # Gesicht: alles Hautfarbene oberhalb der Kieferlinie
    KL={'saengerin':[(30,100),(35,200),(66,192),(85,187),(102,177),(110,163),(113,150),(140,150),(170,85),(152,60),(60,60)],'gitarrist':[(40,90),(40,215),(83,214),(108,204),(128,190),(133,165),(143,166),(165,150),(200,95),(100,60)],'bassistin':[(45,180),(45,280),(80,281),(100,273),(116,262),(123,245),(140,246),(158,225),(185,170),(100,160)],'schlagzeuger':[(45,90),(45,225),(85,222),(108,213),(132,199),(139,172),(150,173),(172,150),(205,90),(100,60)]}[fig]
    GK=z.maske(KL,False)&A
    kopf=FL.zu((haar&~ (GK&False))|(GK&(hautk|ink|L['schwarz']|L.get('metall',ink&False))),1.2*K); kopf|=dil(haar,1.4)&ink; kopf=FL.gross(kopf,4000); kopf=~FL.gross(~kopf,9000)
    if fig=='saengerin': pass
    if fig=='gitarrist': u=(Y>195)&(X>140); kopf=np.where(u,FL.weich(kopf,1.6*K),kopf); ink&=~(u&dil(kopf,3)&~ero(kopf,4)); kopf=FL.gross(kopf,4000)
    MF=np.zeros_like(A)
    for q0 in d['felder']: MF|=(X>=q0[0])&(X<=q0[2])&(Y>=q0[1])&(Y<=q0[3])
    kk=B(); gm=kopf; h=haar&kopf&~MF; kk.f('haut',gm); 
    # Haarflaeche unter Haarlinien schliessen
    ha=h|(L.get('jeans',h&False)&kopf&~GK)|(L['schwarz']&kopf&~GK)|(ink&dil(h,1.5)&~dil(L['haut']&GK,1.5)); kk.f('haar',ha)
    me=L['metall']&GK&~MF&(X>120)&(Y>d['kieferpunkt'][1]-13) if 'metall' in L else h&False; kk.f('metall',me)
    ohr=L['schwarz']&GK&~MF&(X>120)&(Y<d['kieferpunkt'][1]+4)
    kk.ink|=(ink&kopf&~MF)|ohr; kk.ink|=ring(gm,W); aussen=dil(~A,4)&~dil(ero(A,4),0); 
    for p in d['nase']: kk.ink|=z.strich(p,1.9)
    # Kiefer
    KM=z.maske(d['kiefer'],False)&gm; KA=dil(KM,1.3)&~(gm&~KM)
    ki=B(); ob=B()
    km=KM|(dil(KM,7)&gm&GK&~dil(z.maske(d['mundhoehle'],False),.1)&(X>d['mundlinie'][-1][0]+3)); ki.f('haut',km); ki.ink|=kk.ink&KA&~z.strich(d['mundlinie'],3); 
    for w,p in d['lippen']:
        if w=='kie': ki.f('lippen',z.maske(p)&gm)
    for p in d.get('kieferlinien',[]): ki.ink|=z.strich(p,1.6)
    ki.ink|=(z.strich([ (x,y+.8) for x,y in d['mundlinie']],1.6))&KM
    T['kiefer']=ki
    cx,cy=d['mundlinie'][-1]; bx,by=d['kieferpunkt']; EX=z.maske([(cx-1,cy-1),(cx+3,cy+7),(cx+14,cy+17),(bx-6,by+16),(bx-6,by)],False)&KM&ero(gm,3)
    kk.ink&=~(KA&~EX)
    for k in list(kk.lab): kk.lab[k]=kk.lab[k]&~(KM&~EX)
    for w,p in d['lippen']:
        if w=='auf': kk.f('lippen',z.maske(p)&gm)
    if d.get('gebiss'): m=z.maske(d['gebiss'],False); kk.f('weiss',m); kk.ink|=ring(m,1.8)
    if d.get('fang'): m=z.maske(d['fang'],False); kk.f('weiss',m); kk.ink|=ring(dil(m,.4),1.5)
    kk.ink|=z.strich(d['mundlinie'],2.2)
    mu=B(); m=(z.maske(d['mundhoehle'],False)|z.maske([(cx-4,cy-1),(cx+8,cy+1),(cx+11,cy+13),(cx-8,cy+14)],False)); m=(m|(dil(m,4)&(KM|EX)))&ero(gm,2.4); mu.f('mund',m); mu.ink|=ring(m,1.4)
    if d['zaehne']: mu.f('weiss',z.maske(d['zaehne'],False)&m)
    T['mund']=mu; T['kopf']=kk
    b=B(); m=z.maske(d['weiss'],False); b.f('weiss',m); x,y,r,ry=d['iris']; i=z.kreis(x,y,r,ry)&m; b.f('iris',i); b.ink|=z.kreis(x-.3,y,r*.45,ry*.5)&m; p,w=d['lid']; b.ink|=z.strich(p,w)|z.strich(d['unten'],1.5); T['auge']=b
    b=B(); b.ink|=z.strich(d['zu'],2.4)|z.strich([d['lid'][0][0],d['lid'][0][1],d['lid'][0][2]],1.1); T['auge_zu']=b
    b=B(); b.ink|=z.maske(d['braue'],False); T['braue']=b
    # --- Oberkoerper ---
    armm=AR|(AE if AE is not None else AR); HD=dil(armm,6)|dil(kopf|haar,3); unten=Y>tb
    b=B(); HA=z.maske(d['hals']); sicht=A&~HD&~unten&(Y>d['hals'][0][1]-2)&~(GK&~HA)
    if fig in('saengerin','schlagzeuger'): L['jeans']|=L['schwarz']&(Y<tb); L['schwarz']&=~(Y<tb); L['jeans']|=L['metall']&(HD|(X>105))&(Y<tb); L['metall']&=~((HD|(X>105))&(Y<tb))
    if fig=='bassistin': L['top']=L['schwarz']&(Y>302); L['schwarz']&=~(Y>302)
    q=L['jeans' if fig!='bassistin' else 'top']&(Y>dict(saengerin=422,schlagzeuger=514,bassistin=504).get(fig,9999))&(Y<tb) if fig!='gitarrist' else A&False
    if q.any(): z1='haut' if fig=='bassistin' else 'shirt'; L[z1]|=q; L['jeans' if fig!='bassistin' else 'top']&=~q
    b.f('haut',HA&~unten)
    hb=HA.copy()
    for mat,p in d['verdeckt']: m=z.maske(p,mat in('jeans','top','schwarz') and False); b.f(mat,m&HD&~unten); hb|=m
    b.ink|=ring(HA)&HD
    T0=(sicht|(hb&(HD|HA)))&~unten; T0=FL.zu(T0,1.5*K); T0=~FL.gross(~T0,4000)
    for k in L: b.f(k,L[k]&sicht)
    s2=b.alle(); rest=T0&~s2
    if rest.any():
        ks=[k for k in b.lab if b.lab[k].any()]; I=FL.naechste([b.lab[k] for k in ks],rest)
        for i,k in enumerate(ks): b.lab[k]|=(I==i)
    b.ink|=ink&sicht; g=np.zeros_like(A)
    for mat,p in d['verdeckt'][-1:]: g=z.maske(p,False); b.ink&=~(HD&g&~dil(sicht,.2)); 
    for x,y in d.get('punkte',[]): m=z.kreis(x,y,2.6); b.f('metall',m); b.ink|=ring(dil(m,1),1)
    b.ink|=ring(T0); b.ink|=ring(hb&~unten&(z.maske(d['verdeckt'][-1][1],False)))&HD&dil(~T0,5)
    b.ink=FL.gross(b.ink,60)
    for p in d['saum']: b.ink|=z.strich(p,2.1,False)&T0; T['oberkoerper']=b
    return T
def svgteil(fig,b,turd=14):
    o=[]; c={**ALLG,**PAL[fig]}
    al=b.alle()|b.ink
    for k,m in b.lab.items():
        if not m.any(): continue
        # Flaeche leicht unter die Linie ziehen, damit keine Spalten entstehen
        g=m|(dil(m,.8)&b.ink); p=FL.pfad(g,K,-PAD,-PAD,turd=turd,opt=.8,alpha=1.15)
        if p: o.append(f'<path data-farbe="{k}" fill="{c[k]}" d="{p}"/>')
    i=cv2.GaussianBlur(b.ink.astype(np.float32),(0,0),.9)>.5; p=FL.pfad(i,K,-PAD,-PAD,turd=turd,opt=.6,alpha=1.1)
    if p: o.append(f'<path data-farbe="linie" fill="{c["linie"]}" d="{p}"/>')
    return ''.join(o)
if __name__=='__main__':
    for fig in(sys.argv[1:] or F):
        T=baue(fig); json.dump({k:svgteil(fig,b) for k,b in T.items()},open(fig+'_teile.json','w')); print(fig,{k:len(svgteil(fig,b))//1000 for k,b in T.items()})
