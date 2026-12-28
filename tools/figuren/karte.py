"""Etikettenkarte je Motiv: jedes Pixel genau ein Material, dazu eine Linienmaske -> Vektorebenen"""
from flach import *
NAME=['','haut','haar','jeans','shirt','schwarz','top','lippen','weiss','iris','mund','zunge','metall','rot','creme','holz','orange','messing','flamme','flamme2']
NR={k:i for i,k in enumerate(NAME)}
FEST=dict(top='#24272D',schwarz='#3A3F47',metall='#C9CED2',weiss='#FBF6E9',mund='#5A1518',zunge='#C9574A',rot='#B3241A',creme='#F0E2C0',holz='#A8682F',orange='#E37B1E',messing='#D8A234',flamme='#F08A1C',flamme2='#F8CB45')
FARBE={'saengerin':dict(haut='#77BB3A',haar='#CC3F22',jeans='#3F6A87',shirt='#F2BA2B',lippen='#3F7F2B',iris='#2F8272'),
'gitarrist':dict(haut='#8A4FB0',haar='#E5702A',lippen='#5C2F80',iris='#F2B531'),
'bassistin':dict(haut='#6DBB44',haar='#1E8A98',lippen='#2F7E4A',iris='#2F8272'),
'schlagzeuger':dict(haut='#D93A1E',haar='#F4C544',jeans='#3F6A87',shirt='#EADBBC',lippen='#9A2212',iris='#FBF6E9')}
def rund(P,n=14):
    """geschlossene, glatte Kurve durch die Punkte"""
    P=np.array(P,float); o=[]
    for i in range(len(P)):
        a,b,c,d=P[i-1],P[i],P[(i+1)%len(P)],P[(i+2)%len(P)]
        for t in np.linspace(0,1,n,endpoint=False): o.append(.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t**3))
    return o
def farbe(fig,k): return FARBE.get(fig,{}).get(k) or FEST[k]
def poly(form,p,s,off=(0,0)):
    m=np.zeros(form,np.uint8); cv2.fillPoly(m,[np.int32([((x-off[0])*s,(y-off[1])*s) for x,y in p])],1); return m>0
def karte(fig,g,A,s,fein=(),unten=None,regeln=(),iris=(),lippen=(),ink=(170,9),nase=None):
    """fein: [Auge,Auge,Mund,Ohrring?] in Einheiten; regeln: (von|'*',nach,Polygon); -> Etiketten, Linien"""
    M,l,a,b,c,h=materialien(fig,g,s); form=A.shape; P=[(v,n,poly(form,p,s)) for v,n,p in regeln if v not in('linie','ok','strich','zahn')]; OK=np.zeros(form,bool)
    for v,n,p in regeln:
        if v=='ok': OK|=poly(form,p,s)
    if unten is not None:
        for k in('haar','jeans','shirt'):
            if k in M: x=M[k].copy(); x[:int(unten*s)]=False; M[k]&=~x; M['schwarz']|=x
    for v,n,p in P:
        if n in M or n in NR:
            q=np.zeros(form,bool)
            for k in(M if v=='*' else v.split('+')):
                if k in M: x=M[k]&p; M[k]&=~x; q|=x
            M[n]=M.get(n,np.zeros(form,bool))|q
    AU=np.zeros(form,bool); BR=AU.copy(); MU=AU.copy(); FR=AU.copy()
    for i,q in enumerate(fein):
        x0,y0,x1,y1=[int(v*s) for v in q]; hh=y1-y0
        if i<2: AU[y0:y1,x0:x1]=True; BR[max(0,y0-int(1.1*hh)):y1+int(.5*hh),max(0,x0-int(.25*hh)):x1+int(.25*hh)]=True
        elif i==2: MU[y0-int(.12*hh):y1+int(.12*hh),x0-int(.08*hh):x1+int(.08*hh)]=True
        else: FR[y0:y1,x0:x1]=True
    BR|=MU; GS=np.zeros(form,bool); NA=GS.copy()
    if fein:
        f=np.array(fein[:3]); d=16; GS[max(0,int((f[:,1].min()-d*1.4)*s)):int((f[:,3].max()+d*.4)*s),max(0,int((f[:,0].min()-d*.6)*s)):int((f[:,2].max()+d*.6)*s)]=True
        NA[int((f[:2,3].mean())*s):int((f[2,1]-1)*s) if len(f)>2 else 0,int((f[:2,0].min()+f[:2,2].min())/2*s):int((f[:2,0].max()+f[:2,2].max())/2*s)]=True
    for k in('schwarz','metall','jeans'):
        if k in M: M[k]&=~(BR|GS if k=='schwarz' else BR)
    belegt=np.zeros(form,bool)
    for m in M.values(): belegt|=m
    hell=cv2.morphologyEx(cv2.GaussianBlur(l,(0,0),.8*s),cv2.MORPH_CLOSE,el(4.5*s)); tief=(hell-l>30)&(l<.6*hell)&(l<72)
    tinte=A&((~belegt)|tief); tinte&=~(BR&~belegt&(l>66))
    if nase or fig in('saengerin','bassistin'): nd,nf=nase or(24,.64); tinte|=NA&(hell-l>nd)&(l<nf*hell)
    gr=auf(tinte&~BR&~GS,7*s); gr=dil(gr,2)&tinte&~BR&~GS; tinte&=~auf(gr,5*s)
    namen=[k for k in M if k!='metall']; maps=[]
    for k in namen:
        m=M[k]&A&~tinte
        if k=='schwarz': m|=auf(gr,5*s)
        maps.append(gross(auf(m,.8*s),(160 if k=='haut' else 220)*s*s))
    T=naechste(maps,A); L=np.zeros(form,np.uint8)
    for j,k in enumerate(namen):
        m=(T==j); L[m]=NR[k]
    # kleine Inseln der Nachbarflaeche zuschlagen, Raender glaetten
    st=np.stack([cv2.GaussianBlur((L==NR[k]).astype(np.float32),(0,0),2.2*s) for k in namen]+[np.full(form,1e-6,np.float32)]); q=st.argmax(0); nm=np.array([NR[k] for k in namen]+[0],np.uint8); L=np.where(A,nm[q],0).astype(np.uint8)
    for k in namen:
        m=L==NR[k]; kl=m&~gross(m,200*s*s)
        if kl.any(): rest=[L==NR[x] for x in namen]; rest=[r&~kl for r in rest]; t=naechste(rest,kl); L[kl]=nm[t[kl]]
    for v,n,p in P: # Regeln gelten auch fuer nachtraeglich zugeschlagene Flaechen
        if n in NR:
            for k in(NAME[1:7] if v=='*' else v.split('+')): L[(L==NR[k])&p]=NR[n]
    hh_=cv2.GaussianBlur((L==2).astype(np.float32),(0,0),3.6*s); ss_=cv2.GaussianBlur((L==1).astype(np.float32),(0,0),3.6*s); zw=((L==1)|(L==2))&dil(L==1,4*s)&dil(L==2,4*s)&~dil(tinte,1.5*s); L[zw]=np.where(hh_>ss_,2,1)[zw]
    # Metall: nur Teile mit Umrisslinie
    if 'metall' in M:
        me=M['metall']&A&~tinte; me=gross(me,24*s*s)|gross(me&FR,8*s*s); n,lb,sta,_=cv2.connectedComponentsWithStats(me.astype(np.uint8))
        for i in range(1,n):
            x,y,w,hh=sta[i,:4]; q=(slice(max(0,y-9),y+hh+9),slice(max(0,x-9),x+w+9)); o=lb[q]==i; r=dil(o,2.2*s)&~o
            if ((tinte[q]&r).sum()<.42*r.sum() or (~A[q]&r).sum()>.5*r.sum()) and not OK[q][o].mean()>.5: me[q]&=~o
        L[weich(dil(me,.6*s),.8*s)&A]=NR['metall']
    # Augen: jede von Linien umschlossene Oeffnung mit hellem oder bernsteinfarbenem Kern ist ganz Auge
    ti=weich(tinte|(BR&A&(l<34)),.6*s); hellk=(l>118)&(c<34)|((fig=='gitarrist')&(c>30)&(h>50)&(h<100)&(l>110))
    n,lb,sta,_=cv2.connectedComponentsWithStats((BR&~MU&~ti).astype(np.uint8),connectivity=4)
    for i in range(1,n):
        x,y,w,hh,ar=sta[i]; o=lb==i
        if ar<1500*s*s and AU[o].mean()>.6 and (hellk[o].mean()>.18): L[dil(o,.9*s)&(ti|o)&A&~MU]=NR['iris' if fig=='gitarrist' else 'weiss']
    we=L==NR['weiss']
    yy,xx=np.mgrid[:form[0],:form[1]].astype(np.float32)
    for x,y,r in iris:
        d=np.hypot(xx/s-x,yy/s-y); L[we&(d<r)]=NR['iris']; tinte&=~(dil(we,.5*s)&(d<r*1.02)&ero(dil(we,.5*s),1)); tinte|=we&(d<.5*r); hl=np.hypot(xx/s-x+.33*r,yy/s-y+.36*r)<.2*r; tinte&=~(hl&we); L[hl&we]=NR['weiss']
    # Zaehne und Lippen
    if len(fein)>2:
        for v,n,p in regeln:
            if v=='zahn': z=gross(poly(form,p,s)&(l>118)&(c<40)&~ti,10*s*s); L[dil(z,.8*s)&poly(form,p,s)]=NR['weiss']
        if len(lippen):
            lp=poly(form,rund(lippen),s); L[lp&(L==1)]=NR['lippen']
    for v,n,p in [(v,n,poly(form,p,s)) for v,n,p in regeln if v=='linie']: tinte&=~p
    # fehlende Trennlinien zwischen Materialien ergaenzen (nicht am Haaransatz und nicht im Gesicht)
    k3=np.ones((3,3),np.uint8); gross_=np.where(np.isin(L,[1,2,3,4,5,6]),L,0); X=gross_.copy(); X[X==2]=1; g1=(cv2.dilate(X,k3)!=cv2.erode(np.where(X==0,99,X).astype(np.uint8),k3))&(X>0); g1&=ero(A,2)&~dil(BR,2); ex=np.isin(L,[7,8,9,12]); g1&=~dil(ex,1.5*s); lin=dil(g1,1.1*s)&A; tinte|=lin
    ik=gross(tinte,ink[0]*s*s)|(gross(tinte,ink[1]*s*s)&(gross(tinte&BR,ink[1]*s*s)|gross(tinte&GS,22*s*s)));
    for v,n,p in regeln:
        if v=='strich': q=np.zeros(form,np.uint8); cv2.polylines(q,[np.int32([(x*s,y*s) for x,y in p])],False,1,int(round(n*s)),cv2.LINE_8); ik|=(q>0)&A
    rand=A&~ero(A,2.4*s); ik=weich(ik|rand,.75*s)&dil(A,1)
    return L,ik
EBENEN=['schwarz','top','haut','jeans','shirt','haar','rot','orange','holz','creme','messing','flamme','flamme2','lippen','mund','zunge','weiss','iris','metall']
def ebenen(fig,L,I,s,ox=0,oy=0,maske=None):
    """-> SVG-Pfade; jede Flaeche reicht unter die Linien, dadurch keine Fugen"""
    A=L>0; inn=ero(A,1.2*s) if maske is None else A; o=[]
    vor=[k for k in EBENEN if (L==NR[k]).any()]
    for i,k in enumerate(vor):
        m=L==NR[k]; fein=k in('weiss','iris','metall','lippen','mund','zunge'); m=weich(m,(.6 if fein else 1.2)*s)
        m=(dil(m,.35*s) if fein else dil(m,1.3*s))&inn
        d=pfad(m,s,ox,oy,turd=int((4 if fein else 30)*s*s),opt=.5 if fein else .9,alpha=1.15)
        if d: o.append(f'<path id="{k}" fill="{farbe(fig,k)}" d="{d}"/>')
    d=pfad(I,s,ox,oy,turd=int(6*s*s),opt=.5,alpha=1.0); o.append(f'<path id="linien" fill="{TINTE}" d="{d}"/>'); return ''.join(o)
