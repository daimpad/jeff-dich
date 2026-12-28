import sys
from einbau import *
from schnitt import loeschen
from merk import kacheln
from ref import K
import merk
k=kacheln(K['schlagzeuger'],520)
def q(n,ps): x,y,x0,y0,s=k[n]; return [[((a-x)*s+x0),((b-y)*s+y0)] for a,b in ps]
HORN={'9pmvzd':[[(415,55),(462,40),(478,120),(525,195),(515,245),(455,225),(420,150)],[(675,40),(722,95),(712,180),(662,238),(608,212),(618,160),(668,130)]],
'c8ctl1':[[(925,45),(968,135),(998,182),(990,222),(935,215),(922,150)],[(1150,30),(1198,90),(1192,155),(1152,218),(1088,194),(1100,145),(1146,118)]],
'rh1gbw':[[(1328,20),(1360,20),(1382,95),(1408,140),(1402,190),(1345,172),(1326,100)],[(1565,20),(1612,28),(1612,95),(1570,190),(1508,158),(1514,108),(1565,88)]],
'lil80r':[[(840,645),(902,640),(902,735),(952,785),(932,842),(865,810),(835,730)],[(1135,630),(1192,685),(1208,765),(1170,825),(1102,820),(1092,760),(1140,728)]],
'drums':[[(1830,180),(1870,92),(1900,185),(1932,240),(1895,270),(1836,225)],[(2064,215),(2105,85),(2130,175),(2160,232),(2124,282),(2074,268)]],
'i8ga6x':[[(0,635),(38,645),(60,725),(100,768),(64,808),(4,775)],[(240,750),(272,615),(300,695),(340,760),(314,818),(250,808)]]}
OHR={n:q(n,p) for n,p in {'9pmvzd':[(434,238),(452,238),(490,262),(504,300),(502,352),(470,312),(445,272)],'c8ctl1':[(928,212),(945,220),(978,244),(988,270),(994,342),(960,292),(928,242)],'rh1gbw':[(1344,168),(1365,178),(1398,222),(1403,300),(1385,285),(1360,225)]}.items()}
HP={n:[q(n,p) for p in l] for n,l in HORN.items()}
sift=cv2.SIFT_create(4000,contrastThreshold=.01)
BP='verschraenkt_dreiviertel_ohne'; A_=json.load(open(W+'schlagzeuger/anim.json')); tB=open(f'{W}schlagzeuger/svg/{BP}.svg').read(); MB_=np.array(R['schlagzeuger/'+BP]['M'])
def kbox(A,ex=0):
    q=np.array(A['head_poly']+A['hair']['poly']); hh=np.ptp(np.array(A['head_poly'])[:,1]); return [int(q[:,0].min()-60),int(q[:,1].min()-60),int(q[:,0].max()+60),int(q[:,1].max()+60+.25*hh)]
def material(r,C,names): return np.isin(labels(r,C),[i for i,c in enumerate(C) if min(np.abs(hx(c).astype(int)-hx(d).astype(int)).max() for d in names)<9])
def haartrafo(p):
    """Band-Haar -> Pose (svg-Koordinaten) ueber die flachen Haare beider Fassungen"""
    def feat(t,A):
        b=kbox(A); r=rast(t,b,1.6); m=material(r,farben(t),MAT['schlagzeuger']['haar']); m=cv2.dilate(m.astype(np.uint8)*255,np.ones((9,9))); al=r[...,3:]/255.; g=(r[...,:3]*al+255*(1-al)).astype(np.uint8); K_,D_=sift.detectAndCompute(cv2.cvtColor(g,cv2.COLOR_BGR2GRAY),m); return np.float32([[z.pt[0]/1.6+b[0],z.pt[1]/1.6+b[1]] for z in K_]),D_
    P1,D1=feat(tB,A_[BP]); P2,D2=feat(open(f'{W}schlagzeuger/svg/{p}.svg').read(),A_[p]); mm=[a for a,b in cv2.BFMatcher().knnMatch(D1,D2,k=2) if a.distance<.8*b.distance]
    T,i=cv2.estimateAffine2D(P1[[a.queryIdx for a in mm]],P2[[a.trainIdx for a in mm]],ransacReprojThreshold=4,maxIters=20000); return T,int(i.sum())

KP={'Band':[(482,22),(342,66),(555,56),(412,212),(652,178)],'verschraenkt_frontal_ohne':[(502,23),(343,98),(588,80),(472,212),(662,190)]}
_H=None
def bandhaar():
    """Haar aus Band.png nach Farbe freigestellt (gelb gegen rot), mit vollstaendiger Tintenkontur: BGR, Maske vorn, Maske hinten, Ausschnitt"""
    global _H
    if _H is None:
        box=[250,-20,720,470]; g=glatt(warp_fein('Band',MB_,box)); L=cv2.cvtColor(g,cv2.COLOR_BGR2LAB).astype(int); l,a,b=L[...,0],L[...,1],L[...,2]; h,w=l.shape
        E=lambda k:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(k,k)); P=lambda q:cv2.fillPoly(np.zeros((h,w),np.uint8),[np.int32(q)],1)>0
        hell=(l>188)&(np.hypot(a-128,b-128)<14); n,lb,st,_=cv2.connectedComponentsWithStats(hell.astype(np.uint8),connectivity=4); bg=np.isin(lb,[i for i in range(1,n) if st[i,4]>400 and (st[i,0]==0 or st[i,1]==0)])
        sperre=P([(290,560),(350,560),(420,606),(480,572),(560,536),(640,522),(666,540),(674,600),(700,650),(700,790),(730,900),(760,930),(745,1060),(700,1225),(330,1225),(290,1060),(262,900),(235,690),(262,600)])
        gelb=(b>150)&(a<151)&(l>62)&~sperre; gelb=cv2.morphologyEx(gelb.astype(np.uint8),cv2.MORPH_OPEN,E(3)); n,lb,st,_=cv2.connectedComponentsWithStats(cv2.dilate(gelb,E(9))); gelb=(gelb>0)&np.isin(lb,[i for i in range(1,n) if st[i,4]>1500])
        haar=(cv2.morphologyEx(gelb.astype(np.uint8),cv2.MORPH_CLOSE,E(15))>0)&~bg&~((a>158)&(l>60))
        nah=cv2.dilate(haar.astype(np.uint8),E(61))>0; tinte=(l<120)&~((a>146)&(l>45))&~((b<124)&(l>45))&nah&~sperre&~P([(720,1010),(860,1010),(960,1080),(960,1225),(720,1225)])&~P([(0,1070),(330,1070),(330,1225),(0,1225)])
        ohr=P([(730,790),(745,735),(780,690),(850,640),(945,606),(965,622),(935,720),(860,850),(770,925),(715,890)])|P([(98,600),(118,612),(200,672),(245,690),(262,900),(200,800)])
        m=haar|(tinte&~ohr); m=(cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_CLOSE,E(5))>0)&~bg; n,lb,st,_=cv2.connectedComponentsWithStats(m.astype(np.uint8)); m=np.isin(lb,[i for i in range(1,n) if st[i,4]>1500])
        vorn=m&(P([(0,0),(w,0),(w,606),(945,606),(850,640),(780,690),(745,735),(730,795),(690,795),(640,690),(0,690)]))
        _H=(g,vorn,m&~vorn,box)
    return _H
def tonfeld(g,ok):
    r=np.ones(g.shape,np.float32)*np.median(g[ok>.5],0)
    for sg in(60,25,12):
        w=cv2.GaussianBlur(ok,(0,0),sg*F/2.5); z=np.dstack([cv2.GaussianBlur(g[...,i].astype(np.float32)*ok,(0,0),sg*F/2.5) for i in range(3)])/np.maximum(w,1e-6)[...,None]; a=np.clip(w/.04,0,1)[...,None]; r=z*a+r*(1-a)
    return np.clip(r,0,255)
def drum(p,patch=None):
    A=A_[p]; t=open(f'{W}schlagzeuger/svg/{p}.svg').read(); src=R['schlagzeuger/'+p]['src']; M=np.array(R['schlagzeuger/'+p]['M'])
    if p==BP: return pose('schlagzeuger',p,A)
    box=kbox(A); box[1]-=30; box[0]-=30; box[2]+=30
    m,r=kopfmaske('schlagzeuger',t,A,box,k=34); C=farben(t); mp=umfaerben(t,src,M)
    g=warp_fein(src,M,box); g=ausbessern(g,polys('schlagzeuger',src,M,SF,True),box); g=flicken('schlagzeuger',g,src,M,box,patch) if patch else g
    if p in('verschraenkt_frontal_sticks','vor_schlagzeug_sticks'):
        J=np.linalg.inv(np.vstack([M,[0,0,1]]))@np.vstack([np.array(R['schlagzeuger/verschraenkt_frontal_ohne']['M']),[0,0,1]]); KP[p]=(np.c_[np.array(KP['verschraenkt_frontal_ohne'],float),np.ones(5)]@J.T)[:,:2].tolist()
    if p in KP: T=np.linalg.lstsq(np.c_[np.array(KP['Band'],float),np.ones(len(KP[p]))],np.array(KP[p],float),rcond=None)[0].T
    else: T=haartrafo(p)[0]
    H,vo,hi,hb=bandhaar(); D=np.array([[1/F,0,hb[0]],[0,1/F,hb[1]],[0,0,1]]); Z=np.array([[F,0,-box[0]*F],[0,F,-box[1]*F],[0,0,1]]); Q=(Z@np.vstack([T,[0,0,1]])@D)[:2]; sz=(g.shape[1],g.shape[0])
    h=cv2.warpAffine(H,Q,sz,flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE); V=cv2.warpAffine(vo.astype(np.float32),Q,sz)>.5; B_=cv2.warpAffine(hi.astype(np.float32),Q,sz)>.5
    hm=np.zeros(m.shape,bool)
    if src in HP:
        I=np.linalg.inv(np.vstack([M,[0,0,1]])); hm=pmask([(np.c_[np.array(z),np.ones(len(z))]@I.T)[:,:2] for z in HP[src]],box,g.shape)
    haar=material(r,C,MAT['schlagzeuger']['haar']); haut=material(r,C,MAT['schlagzeuger']['haut']); al=r[...,3]>128
    el=lambda u:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(int(2*u*F)|1,)*2); dil=lambda q,u:cv2.dilate(q.astype(np.uint8),el(u))>0; ero=lambda q,u:cv2.erode(q.astype(np.uint8),el(u))>0
    kern=(cv2.morphologyEx((haut&m).astype(np.uint8),cv2.MORPH_OPEN,el(1.5))>0); n,lb,st,_=cv2.connectedComponentsWithStats(cv2.dilate(kern.astype(np.uint8),el(9))); gr=st[1:,4].max(); kern&=np.isin(lb,[i for i in range(1,n) if st[i,4]>.03*gr])
    zu=cv2.morphologyEx(kern.astype(np.uint8),cv2.MORPH_CLOSE,el(7))>0; n,lb,st,_=cv2.connectedComponentsWithStats((~zu).astype(np.uint8),connectivity=4); rd=set(np.unique(np.concatenate([lb[0],lb[-1],lb[:,0],lb[:,-1]]))); zu|=~np.isin(lb,list(rd)); mb=polys('schlagzeuger',src,M)
    for q_ in mb: zu|=pmask([q_],box,m.shape)&dil(kern,10)
    kl=material(r,C,['16283c','264a68','c9b99a','efe3c8'])&~dil(pmask(mb,box,m.shape),3); haut_m=zu&~(haar&~dil(kern,1))&~ero(kl,1)
    if src in OHR:
        I=np.linalg.inv(np.vstack([M,[0,0,1]])); oh=pmask([(np.c_[np.array(OHR[src]),np.ones(len(OHR[src]))]@I.T)[:,:2]],box,g.shape); lg=cv2.cvtColor(g,cv2.COLOR_BGR2LAB).astype(int); hgr=((lg[...,2]<124)&(lg[...,0]>40)) if src=='rh1gbw' else (lg[...,0]>150)&(np.abs(lg[...,1]-128)<16)
        oh&=~dil(hgr,.8); n,lb,st,_=cv2.connectedComponentsWithStats((oh|haut_m).astype(np.uint8)); haut_m=haut_m|(oh&np.isin(lb,[i for i in range(1,n) if st[i,4]>4000]))
    B2=B_&~haut_m; n,lb,st,_=cv2.connectedComponentsWithStats(cv2.morphologyEx(B2.astype(np.uint8),cv2.MORPH_OPEN,el(1.5))); B2=np.isin(lb,[i for i in range(1,n) if st[i,4]>700*(F/2.5)**2])
    stirn=(cv2.morphologyEx((V|haut_m).astype(np.uint8),cv2.MORPH_CLOSE,el(26))>0)&~V&~haut_m&~B2&(m|dil(haut_m,8))&~kl; unterV=np.maximum.accumulate(ero(V,2).astype(np.uint8),axis=0)>0; stirn&=unterV
    yy=np.arange(m.shape[0])[:,None]*np.ones(m.shape); ys=np.where(mb and pmask(mb[:2],box,m.shape))[0]; stirn&=yy<ys.max()
    # Hautton aus der Umgebung fuer Hornansatz und Stirnrand
    Lg=cv2.cvtColor(g,cv2.COLOR_BGR2LAB).astype(int); ok=(ero(kern,2)&~dil(hm,4)&(Lg[...,1]>150)&(Lg[...,0]>50)).astype(np.float32)
    ton=np.dstack([cv2.GaussianBlur(g[...,i].astype(np.float32)*ok,(0,0),14*F/2.5) for i in range(3)])/np.maximum(cv2.GaussianBlur(ok,(0,0),14*F/2.5),1e-4)[...,None]; ton=np.clip(ton,0,255)
    gelb=np.zeros(m.shape,bool)
    if src in('i8ga6x','drums'): gelb=dil((Lg[...,2]>(192 if src=='i8ga6x' else 196))&(Lg[...,0]>105)&(yy<np.where(pmask(mb[:2],box,m.shape))[0].min())&haut_m,2)&haut_m
    ok*=~dil(gelb,3); ton=tonfeld(g,ok)
    fuell=stirn|((hm|haar)&haut_m)|gelb; fa=cv2.GaussianBlur(fuell.astype(np.float32),(0,0),2.5)[...,None]; fa=np.maximum(fa,fuell[...,None].astype(np.float32)); o=(ton*fa+g*(1-fa)).astype(np.uint8)
    vb=V|B2|haut_m|stirn; zusatz=(cv2.morphologyEx(vb.astype(np.uint8),cv2.MORPH_CLOSE,el(24))>0)&~vb&(yy<ys.max()+25*F)&(m|dil(haut_m,9)); hz=cv2.morphologyEx((V|B_).astype(np.uint8),cv2.MORPH_CLOSE,el(5))>0; zusatz&=(dil(haut_m,16)&~dil(~(m|V|B_),5))&((yy>ys.min()-75*F)|hz)&(hz|dil(haut_m,16)); luft=~hz&zusatz&~(cv2.morphologyEx((haut_m|stirn).astype(np.uint8),cv2.MORPH_CLOSE,el(22))>0); zusatz&=~luft; zusatz&=unterV; o=np.where((zusatz&~hz)[...,None],ton,o).astype(np.uint8); o=np.where((zusatz&hz)[...,None],h,o).astype(np.uint8); stirn=stirn|zusatz
    o[B2]=h[B2]; o=np.where(V[...,None],h,o).astype(np.uint8); o=glatt(o)
    ges=haut_m|V|B2|stirn; ges=cv2.morphologyEx(ges.astype(np.uint8),cv2.MORPH_CLOSE,el(1.5))>0; ges=(cv2.morphologyEx(ges.astype(np.uint8),cv2.MORPH_OPEN,el(1))>0)|V|B2
    n,lb,st,_=cv2.connectedComponentsWithStats(cv2.dilate(ges.astype(np.uint8),el(4))); ges&=lb==1+st[1:,4].argmax()
    # rote Reste zwischen den Haarspitzen
    rs=ges&~V&~B2; n,lb,st,_=cv2.connectedComponentsWithStats(cv2.morphologyEx(rs.astype(np.uint8),cv2.MORPH_OPEN,el(1.5)),connectivity=4); hp=np.isin(lb,[i for i in range(1,n) if st[i,4]>=.06*st[1:,4].max()]); ges&=~(rs&~dil(hp,2.5))|V|B2
    lay,n=spur(o,ges,box,k=36,fein=mb)
    weg=dil(haar&m,24)&~kl&~material(r,C,['c2c7c5','8d9494']); weg&=~dil(kl,2.5); arm=(haut|haar)&~dil(m,3); weg&=~dil(arm,5); weg&=~(dil(kern,3.5)&~dil(V,4))&~((yy>ys.max()+30*F)&dil(kern,16)&~dil(haar,10))
    unter=(dil(ges,1.2)|(dil(haut_m,4.2)&~dil(V|B2,6))|(weg&dil(kl,9)&dil(ges,14)))&~ero(kl,3)
    # frei schwebende Tintenreste der alten Haarspitzen mitnehmen
    rest=al&~weg; n,lb,st,_=cv2.connectedComponentsWithStats((rest|dil(ges,3)).astype(np.uint8)); hk=lb[ges]; hk=np.bincount(hk).argmax()
    for i in range(1,n):
        if i!=hk and st[i,4]<2500*(F/2.5)**2: weg|=dil(lb==i,2)
    t2,w=loeschen(t,weg,box); t2=re.sub(r'(fill|stroke)="#([0-9A-Fa-f]{6})"',lambda z:f'{z[1]}="#{mp.get(z[2].lower(),z[2])}"',t2)
    from schnitt import maskgeom,pfad
    um=f'<path id="kopfkontur" d="{pfad(maskgeom(cv2.GaussianBlur(unter.astype(np.float32),(0,0),1.6)>.5,box))}" fill="#0c0d0f" fill-rule="evenodd"/>'
    # Reste der alten Haarkontur und Luecken zwischen Haar, Hals und Kragen
    r2=rast(t2,box); a2=r2[...,3]>128; C2=farben(t2); fest=material(r2,C2,[mp.get(c,c) for c in ['16283c','264a68','c2c7c5','8d9494','c9b99a','efe3c8']+MAT['schlagzeuger']['haut']]); fest=cv2.morphologyEx(fest.astype(np.uint8),cv2.MORPH_OPEN,el(1.2))>0
    kr=a2&~dil(fest,7)&dil(ges,26)&(yy>np.where(pmask(mb[:2],box,m.shape))[0].min()-20*F); weg2=dil(kr,1.2)&~dil(fest,3)
    if kr.sum()>40: t2,_=loeschen(t2,weg2,box); r2=rast(t2,box); a2=r2[...,3]>128
    zus=a2|ges|unter; auge=np.where(pmask(mb[:2],box,m.shape))[0].max(); X=cv2.morphologyEx(cv2.copyMakeBorder(zus.astype(np.uint8),60,60,60,60,cv2.BORDER_CONSTANT),cv2.MORPH_CLOSE,el(15))[60:-60,60:-60]>0
    lk=X&~zus&(yy>auge)&dil(haut_m|(ges&~V),22); nb=cv2.connectedComponentsWithStats((~zus).astype(np.uint8),connectivity=4); ge=np.isin(nb[1],[i for i in range(1,nb[0]) if nb[2][i,4]<9000*(F/2.5)**2])&(yy>auge-60*F); zus=zus|lk|ge; nb=cv2.connectedComponentsWithStats((~zus).astype(np.uint8),connectivity=4); g2=np.isin(nb[1],[i for i in range(1,nb[0]) if nb[2][i,4]<14000*(F/2.5)**2])&(yy>auge-60*F); unter=unter|dil(lk|ge|g2,1)
    um=f'<path id="kopfkontur" d="{pfad(maskgeom(cv2.GaussianBlur(unter.astype(np.float32),(0,0),1.6)>.5,box))}" fill="#0c0d0f" fill-rule="evenodd"/>'
    i=t2.index('>',t2.index('<svg'))+1; return t2.replace('</svg>',um+lay+'</svg>'),n,w,mp,ges,box
if __name__=='__main__':
    for p in sys.argv[1:]:
        t,n,w,mp,m,b=drum(p); open(f'out/schlagzeuger_{p}.svg','w').write(t); print(p,n,w,len(t)//1024,'KB',flush=True)
