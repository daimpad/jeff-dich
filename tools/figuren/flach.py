"""Vereinfachte Comicfassung: je Material genau eine Grundfarbe und hoechstens ein Schatten, Linien als eigene Ebene"""
import sys,os,re,subprocess,json,cv2,numpy as np
sys.path.insert(0,'/home/claude/work/kopf')
PAL={ # verbindliche Farben: Grund, Schatten
'saengerin':dict(haut=('#77BB3A','#4A8A2B'),haar=('#CC3F22','#8A2415'),jeans=('#3F6A87','#28475E'),shirt=('#F2BA2B','#C28A1C')),
'gitarrist':dict(haut=('#8A4FB0','#5C2F80'),haar=('#E5702A','#A5401A')),
'bassistin':dict(haut=('#6DBB44','#3F8A35'),haar=('#1E8A98','#0F5363')),
'schlagzeuger':dict(haut=('#D93A1E','#9A2212'),haar=('#F4C544','#C48626'),jeans=('#3F6A87','#28475E'),shirt=('#EADBBC','#C4B08C'))}
ALLG=dict(schwarz=('#3A3F47','#20232A'),metall=('#C6CCD0','#8A9298'),weiss=('#FBF6E9','#FBF6E9'),iris=('#F0B12E','#F0B12E'),mund=('#5A1A16','#5A1A16'),zunge=('#C2573F','#C2573F'),rot=('#B32C22','#7D1B14'))
TINTE='#131211'
el=lambda k:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*int(round(k))+1,)*2)
dil=lambda m,k:cv2.dilate(m.astype(np.uint8),el(k))>0 if k>=.5 else m
ero=lambda m,k:cv2.erode(m.astype(np.uint8),el(k))>0 if k>=.5 else m
auf=lambda m,k:cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_OPEN,el(k))>0
zu=lambda m,k:cv2.morphologyEx(cv2.copyMakeBorder(m.astype(np.uint8),40,40,40,40,cv2.BORDER_CONSTANT),cv2.MORPH_CLOSE,el(k))[40:-40,40:-40]>0
def gross(m,a,verb=8):
    n,l,s,_=cv2.connectedComponentsWithStats(m.astype(np.uint8),connectivity=verb); return np.isin(l,np.flatnonzero(s[:,4]>=a)[np.flatnonzero(s[:,4]>=a)>0])
def weich(m,s): return cv2.GaussianBlur(m.astype(np.float32),(0,0),s)>.5
SKIN={'saengerin':'green','bassistin':'green','gitarrist':'purple','schlagzeuger':'red'}
def materialien(fig,g,s):
    """Zuordnung je Pixel; s = Pixel je Zeicheneinheit (Figurhoehe ~2300)"""
    G=g
    for _ in range(3): G=cv2.bilateralFilter(G,9,30,5*s)
    L=cv2.cvtColor(G,cv2.COLOR_BGR2LAB).astype(np.float32); l,a,b=L[...,0],L[...,1]-128,L[...,2]-128; c=np.hypot(a,b); h=np.degrees(np.arctan2(b,a))%360
    bl=cv2.GaussianBlur(np.where(l>40,((h>200)&(h<285)&(c>8.5)).astype(np.float32),.0),(0,0),5*s)/np.maximum(cv2.GaussianBlur((l>40).astype(np.float32),(0,0),5*s),.05)
    M={}; bunt=c>13
    if fig in('saengerin','bassistin'): M['haut']=bunt&(h>98)&(h<(172 if fig=='bassistin' else 180))&(l>45)
    if fig=='saengerin': M['haar']=(c>15)&((h<58)|(h>330))&(l>42)&(a>14); M['shirt']=(c>22)&(h>=58)&(h<98)&(l>70)
    if fig=='bassistin': M['haar']=(c>8)&(h>=172)&(h<262)&(l>34); M['haut']|=(c>25)&(h>30)&(h<=98)&(l>90)
    if fig=='gitarrist': M['haut']=(c>11)&(h>285)&(h<345)&(l>42); M['haar']=(c>18)&((h<80)|(h>350))&(l>45)
    if fig=='schlagzeuger': M['haut']=(c>22)&((h<60)|(h>345))&(a>18)&(l>38); M['haar']=(c>30)&(h>=60)&(h<98)&(l>80)&~M['haut']; M['shirt']=(c>5)&(c<=30)&(h>40)&(h<105)&(l>125)
    belegt=np.zeros(l.shape,bool)
    for k in M: M[k]&=~belegt; belegt|=M[k]
    if fig in('saengerin','schlagzeuger'): M['jeans']=~belegt&(l>40)&(l<175)&(bl>.42)&(c>4); belegt|=M['jeans']
    M['metall']=~belegt&(l>118)&(c<=16); belegt|=M['metall']
    M['schwarz']=~belegt&(l>=30); belegt|=M['schwarz']
    return M,l,a,b,c,h
import potrace
def pfad(m,s,ox=0,oy=0,turd=2,opt=.6,alpha=1.05):
    """Binaermaske -> ein zusammengesetzter Pfad in Zeicheneinheiten"""
    if not m.any(): return ''
    b=np.pad(np.asarray(m,bool),1); pl=potrace.Bitmap(~b).trace(turdsize=turd,turnpolicy=potrace.POTRACE_TURNPOLICY_MINORITY,alphamax=alpha,opticurve=1,opttolerance=opt); f=lambda p:f'{(p.x-1)/s+ox:.1f} {(p.y-1)/s+oy:.1f}'; o=[]
    for c in pl:
        d='M'+f(c.start_point)
        for q in c.segments: d+=('L'+f(q.c)+' '+f(q.end_point)) if q.is_corner else ('C'+f(q.c1)+' '+f(q.c2)+' '+f(q.end_point))
        o.append(d+'Z')
    return ''.join(o)
def naechste(maps,ziel):
    """jedem Pixel in ziel das naechste Material zuweisen -> Index"""
    D=np.stack([cv2.distanceTransform((~m).astype(np.uint8),cv2.DIST_L2,5) for m in maps]); return np.where(ziel,D.argmin(0),-1)
WEISS={'saengerin':(118,30),'bassistin':(118,30),'gitarrist':(135,34),'schlagzeuger':(135,34)}
def zerlege(fig,g,A,s,stufe=2,fein=(),unten=None):
    """-> geordnete Ebenen [(name,farbe,maske)]; fein: Rechtecke (Augen, Mund, Ohrring) in Pixeln, in denen Kleines erhalten bleibt"""
    st=dict(schatten=stufe>=2,ink={1:240,2:130,3:60}[stufe]*s*s,sch={1:0,2:900,3:300}[stufe]*s*s,sg={1:4,2:3.2,3:2}[stufe]*s)
    M,l,a,b,c,h=materialien(fig,g,s)
    if unten is not None: # unter dem Guertel gibt es nur Hose, Leder, Haut, Metall (Streiflicht zaehlt zur Hose)
        for k in('haar','jeans','shirt'):
            if k in M: x=M[k].copy(); x[:unten]=False; M[k]&=~x; M['schwarz']|=x
    F=np.zeros(A.shape,bool); BR=F.copy(); MU=F.copy()
    for i,q in enumerate(fein[:3]):
        x0,y0,x1,y1=[int(v) for v in q]; hh=y1-y0; F[max(0,y0):y1,max(0,x0):x1]=True
        if i<2: BR[max(0,y0-int(1.1*hh)):y1+int(.5*hh),max(0,x0-int(.25*hh)):x1+int(.25*hh)]=True
        else: MU[max(0,y0):y1,max(0,x0):x1]=True
    BR|=F
    for k in('schwarz','metall','jeans'):
        if k in M: M[k]&=~BR
    FR=np.zeros(A.shape,bool)
    for q in fein: FR[max(0,int(q[1])):int(q[3]),max(0,int(q[0])):int(q[2])]=True
    weiss=F&(l>WEISS[fig][0])&(c<WEISS[fig][1]); amber=F&(fig=='gitarrist')&(c>30)&(h>50)&(h<100)&(l>110) if fig=='gitarrist' else np.zeros(A.shape,bool); weiss&=~amber; weiss=gross(weiss,14*s*s); amber=gross(amber,14*s*s)
    hell=cv2.morphologyEx(cv2.GaussianBlur(l,(0,0),.8*s),cv2.MORPH_CLOSE,el(4.5*s)); tief=(hell-l>30)&(l<.6*hell)&(l<72)
    belegt=np.zeros(A.shape,bool)
    for m in M.values(): belegt|=m
    tinte=A&((~belegt)|tief)
    dunkel=BR&~belegt&(l>66); tinte&=~dunkel; gr=auf(tinte&A,7*s); gr=dil(gr,2)&tinte; tinte&=~auf(gr,5*s); tinte=dil(tinte,0)
    namen=[k for k in M]; maps=[]
    for k in namen:
        m=M[k]&A&~tinte
        if k=='schwarz': m|=auf(gr,5*s)
        if k=='metall': m=gross(m&~F,26*s*s)|gross(m&FR,8*s*s)
        else: m=gross(auf(m,.8*s),(220 if k!='haut' else 160)*s*s)
        maps.append(m)
    rest=[i for i,k in enumerate(namen) if k!='metall']; T=naechste([maps[i] for i in rest],A); metall=maps[namen.index('metall')] if 'metall' in namen else np.zeros(A.shape,bool)
    innen=ero(A,1.2*s); E=[]
    for j,i in enumerate(rest):
        k=namen[i]; fl=weich((T==j),2.2*s)&A; fl=gross(fl,200*s*s); farbe=PAL[fig].get(k) or ALLG[k]; E.append((k,farbe[0],(dil(fl,1.2*s))&innen))
        if st['schatten']:
            z=(T==j)&~tinte&A; v=l[z&~tief]; 
            if len(v)<500*s*s: continue
            t,_=cv2.threshold(v.reshape(-1,1).astype(np.uint8),0,255,cv2.THRESH_BINARY+cv2.THRESH_OTSU); hi=np.median(v[v>t]) if (v>t).any() else t; t=min(t,.86*hi)
            if k=='schwarz': t=min(t,48)
            d=np.where(z,(l<t).astype(np.float32),0); gw=cv2.GaussianBlur(z.astype(np.float32),(0,0),st['sg']); sch=(cv2.GaussianBlur(d,(0,0),st['sg'])/np.maximum(gw,.02)>.5)&(T==j)&A; sch=gross(zu(auf(sch,1.6*s),1.6*s),st['sch']); loch=(T==j)&~sch; sch|=(T==j)&~gross(loch,st['sch']*.5)&A
            if sch.any(): E.append((k+'-schatten',farbe[1],sch&innen))
    if weiss.any(): E.append(('weiss',ALLG['weiss'][0],dil(weiss,.8*s)&F))
    if amber.any(): E.append(('iris',ALLG['iris'][0],dil(amber,.8*s)&F))
    if metall.any(): # Glanzlichter ohne Umrisslinie sind kein Metall
        n,lb,sta,_=cv2.connectedComponentsWithStats(metall.astype(np.uint8)); td=dil(tinte,2.5*s); 
        for i in range(1,n):
            x,y,w,hh=sta[i,:4]; q=(slice(max(0,y-9),y+hh+9),slice(max(0,x-9),x+w+9)); o=lb[q]==i; r=dil(o,3)&~o
            if (tinte[q]&dil(o,2.2*s)&~o).sum()<.42*(dil(o,2.2*s)&~o).sum() or (~A[q]&r).sum()>.5*r.sum(): metall[q]&=~o
    if metall.any(): E.append(('metall',ALLG['metall'][0],weich(dil(metall,.6*s),.8*s)&A))
    ink=gross(tinte&~BR,st['ink'])|gross(tinte&BR,9*s*s); rand=A&~ero(A,2.2*s); ink=weich(ink|rand,.75*s)&dil(A,1); E.append(('linien',TINTE,ink)); return E
def svg(E,s,ox,oy,titel=''):
    o=[]
    for k,f,m in E:
        d=pfad(m,s,ox,oy,turd=int(6*s*s),opt=.5 if k=='linien' else .9,alpha=1.0 if k=='linien' else 1.25)
        if d: o.append(f'<path id="{k}" fill="{f}" d="{d}"/>')
    return ''.join(o)
def freistellen(g,s,tol=14):
    """weisser Hintergrund und Bodenschatten -> Maske"""
    L=cv2.cvtColor(g,cv2.COLOR_BGR2LAB).astype(int); l=L[...,0]; c=np.hypot(L[...,1]-128,L[...,2]-128); w=((l>232)&(c<9))|((l>150)&(c<17)&(L[...,2]<130)&(L[...,1]>126)); n,lb,st,_=cv2.connectedComponentsWithStats(w.astype(np.uint8),connectivity=4); rd=set(np.unique(np.concatenate([lb[0],lb[-1],lb[:,0],lb[:,-1]]))); hint=np.isin(lb,[i for i in range(1,n) if i in rd or st[i,4]>1500*s*s and (l[lb==i].mean()>236)]); A=~dil(hint,.6*s); A=auf(A,1.2*s); return gross(A,3000*s*s)
