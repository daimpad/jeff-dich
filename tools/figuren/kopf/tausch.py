"""Originalkopf einer Vorlage (Spender) auf den Koerper einer anderen Pose setzen"""
import sys
from einbau import *
from schnitt import loeschen,maskgeom,pfad
from shapely.geometry import Polygon
from shapely.affinity import affine_transform
E_=json.load(open('anker.json')); _A={}
def anker(fig,p):
    if fig not in _A: _A[fig]=json.load(open(W+fig+'/anim.json'))
    return _A[fig].get(p) or E_[fig+'/'+p]
el=lambda u:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(int(2*u*F)|1,)*2)
dil=lambda q,u:cv2.dilate(q.astype(np.uint8),el(u))>0
ero=lambda q,u:cv2.erode(q.astype(np.uint8),el(u))>0
clo=lambda q,u:cv2.morphologyEx(cv2.copyMakeBorder(q.astype(np.uint8),99,99,99,99,cv2.BORDER_CONSTANT),cv2.MORPH_CLOSE,el(u))[99:-99,99:-99]>0
def teile(t):
    """Koerper ohne Kopf, Kopfgruppe, Kontur"""
    g=re.search(r'<g id="kopf".*?</g>',t,re.S); k=re.search(r'<path id="kopfkontur"[^>]*/>',t); u=t.replace(g[0],''); u=u.replace(k[0],'') if k else u; return u,g[0],k[0] if k else ''
def alpha(t,box): return rast(t,box)[...,3]>128
def huelle(vb,inner): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb[0]:g} {vb[1]:g} {vb[2]:g} {vb[3]:g}">{inner}</svg>'
def mat(k=1,dx=0,dy=0,w=0,um=(0,0),auf=(0,0),spiegel=False):
    """um (Spender) -> auf (Ziel), Massstab k, Drehung w Grad, Zusatzversatz"""
    c,s=np.cos(np.radians(w)),np.sin(np.radians(w)); R_=k*np.array([[c,-s],[s,c]])@np.diag([-1 if spiegel else 1,1]); t=np.array(auf)+[dx,dy]-R_@np.array(um); return np.c_[R_,t]
def ton(gr,fig,von,nach):
    """Hauttoene der Kopfgruppe im Lab verschieben (Median Spenderhaut -> Median Zielhaut)"""
    f=lambda h:cv2.cvtColor(np.uint8([[hx(h)]]),cv2.COLOR_BGR2LAB)[0,0].astype(float); d=np.array(nach)-np.array(von); v0=np.array(von)
    hue=lambda z:np.degrees(np.arctan2(z[2]-128,z[1]-128))
    def neu(z):
        c=f(z[1]); s=np.hypot(c[1]-128,c[2]-128)
        if s<9 or abs((hue(c)-hue(v0)+180)%360-180)>32: return z[0]
        g=min(1,s/max(1,np.hypot(v0[1]-128,v0[2]-128)))*min(1,c[0]/max(1,v0[0])); q=np.clip(c+d*[1*g,g,g],0,255).astype(np.uint8); b=cv2.cvtColor(np.uint8([[q]]),cv2.COLOR_LAB2BGR)[0,0]; return 'fill="#%02x%02x%02x"'%tuple(int(a) for a in b[::-1])
    return re.sub(r'fill="#([0-9A-Fa-f]{6})"',neu,gr)
def hautmed(fig,t,box,poly=None):
    r=rast(t,box,1.2); L=cv2.cvtColor(r[...,:3],cv2.COLOR_BGR2LAB).astype(int); a=r[...,3]>200; h=L[...,1]-128; b=L[...,2]-128
    m=a&(L[...,0]>70)&{'saengerin':(h<-16)&(b>14),'bassistin':(h<-16)&(b>14),'gitarrist':(h>14)&(b<-14),'schlagzeuger':(h>38)&(b>24)}[fig]
    return np.median(L[m],0)
KLEID={'saengerin':['16283c','264a68','e5b23a','b57a22','b37921','b47921','8d9494','c2c7c5'],'gitarrist':['16283c','264a68','8d9494','c2c7c5'],'bassistin':['16283c','264a68','8d9494','c2c7c5'],'schlagzeuger':['16283c','264a68','8d9494','c2c7c5','c9b99a','efe3c8']}
def farbmasken(fig,r):
    """Haut / Haar / Kleidung nach Farbton aus einer Rasterung"""
    L=cv2.cvtColor(r[...,:3],cv2.COLOR_BGR2LAB).astype(int); a=r[...,3]>128; l,p,q=L[...,0],L[...,1]-128,L[...,2]-128; c=np.hypot(p,q); h=np.degrees(np.arctan2(q,p))%360
    H={'saengerin':((h>95)&(h<175),((h<62)|(h>340))&(p>14)),'bassistin':((h>95)&(h<172),(h>172)&(h<262)&(l>30)),'gitarrist':((h>270)&(h<342),((h<72)|(h>345))&(p>8)),'schlagzeuger':((h<62)&(p>14),(h>=62)&(h<96)&(c>32))}[fig]
    haut=a&(c>9)&H[0]; haar=a&(c>9)&H[1]; tinte=a&(l<52)&(c<17); bl=(h>200)&(h<300)&(c>5)&(l>24); gr=(c<=9)&(l>=60)
    kl={'saengerin':bl|gr|((h>62)&(h<95)&(c>24)&(l>70)),'gitarrist':((h>200)&(h<268)&(c>4)&(l>30))|gr,'bassistin':((h>262)&(h<300)&(c>5))|gr|((c<8)&(l>=32)),'schlagzeuger':bl|gr|((h>62)&(h<100)&(c<24)&(l>120))}[fig]
    return haut,haar,tinte,a&kl&~haut&~(haar&(c>30))
def groesste(m,naht=2.5,anteil=.02):
    n,lb,st,_=cv2.connectedComponentsWithStats(dil(m,naht).astype(np.uint8)); 
    if n<2: return m
    return m&(lb==1+st[1:,4].argmax())
def lokal(g):
    x,y,k=[float(v) for v in re.search(r'translate\(([-\d.]+) ([-\d.]+)\) scale\(([-\d.]+)\)',g).groups()]; return np.array([[k,0,x],[0,k,y]])
GRENZE={'saengerin':130,'gitarrist':30,'bassistin':12,'schlagzeuger':120}
def tausch(fig,ziel,spender,T=None,body=None,dy=0,dx=0,k=1,w=0,spiegel=False,zwinker=False,tonan=True,hals=True,kleidzone=None,um=None,auf=None,zu=None,alt=None,grenze=None,nohaut=False):
    """ziel: Pose mit Originalkopf (out/) oder body=(svgtext, halspunkt, alte Kopfmaske-Polygone)"""
    sp=open(f'out/{fig}_{spender}.svg').read(); _,g,kk=teile(sp); b=anker(fig,spender.replace('zz_',''))
    if body is None:
        zt=open(f'out/{fig}_{ziel}.svg').read(); a=anker(fig,ziel); bd,gt,kt=teile(zt); auf=auf or a['neck']
    else: bd,auf_,_=body; gt=kt=''; zt=bd; auf=auf or auf_
    um=um or b['neck']; T=mat(k,dx,dy,w,um,auf,spiegel) if T is None else T; vb=vb_of(bd)
    Lk=lokal(g); G3=np.vstack([T,[0,0,1]])@np.vstack([Lk,[0,0,1]]); inner=re.search(r'<g[^>]*>(.*)</g>',g,re.S)[1]; m3=lambda M_:f'matrix({M_[0,0]:.5f} {M_[1,0]:.5f} {M_[0,1]:.5f} {M_[1,1]:.5f} {M_[0,2]:.3f} {M_[1,2]:.3f})'
    grp=f'<g transform="{m3(G3)}">{inner}</g>'
    # Arbeitsfenster
    q=np.array(b['head_poly']+b['hair']['poly']); q=np.c_[q,np.ones(len(q))]@T.T; lo=q.min(0); hi=q.max(0)
    box=[int(lo[0]-160),int(lo[1]-160),int(hi[0]+160),int(hi[1]+190)]
    if body is None: r=np.array(a['head_poly']+a['hair']['poly']); box=[min(box[0],int(r[:,0].min()-80)),min(box[1],int(r[:,1].min()-80)),max(box[2],int(r[:,0].max()+80)),max(box[3],int(r[:,1].max()+160))]
    yy,xx=np.mgrid[:round((box[3]-box[1])*F),:round((box[2]-box[0])*F)]; Y=yy/F+box[1]; X=xx/F+box[0]
    rs=rast(huelle(vb,grp),box); sh,sr_,st_,sk=farbmasken(fig,rs); uz=(np.array([um[0],um[1],1])@T.T); offen=cv2.morphologyEx((sh|sr_).astype(np.uint8),cv2.MORPH_OPEN,el(.8))>0; kern=groesste(offen,1.5)
    KP_=[(np.c_[np.array(z,float),np.ones(len(z))]@T.T).tolist() for z in(b['head_poly'],b['hair']['poly'])]; innen=dil(pmask(KP_,box,X.shape),14)&(Y<uz[1]+25)
    n,lb,sz,_=cv2.connectedComponentsWithStats(offen.astype(np.uint8)); ci=np.bincount(lb[innen],minlength=n); kern|=np.isin(lb,[i for i in range(1,n) if ci[i]>.6*sz[i,4]])
    n,lb,sz,_=cv2.connectedComponentsWithStats((offen&~kern).astype(np.uint8)); nz=(abs(X-uz[0])<85)&(Y>uz[1]-190)&(Y<uz[1]+110); cn=np.bincount(lb[nz],minlength=n); kern|=np.isin(lb,[i for i in range(1,n) if cn[i]>.7*sz[i,4]])
    # Kopf des Spenders: Haut+Haar+eigene Kontur, eingeschlossene Flaechen (Augen, Zaehne)
    fremd=dil(((sh|sr_)&~dil(kern,2)),4)|dil(cv2.morphologyEx(sk.astype(np.uint8),cv2.MORPH_OPEN,el(1.5))>0,2.5); vis=dil(kern,1.5)|(st_&dil(kern,6))|((rs[...,3]>128)&dil(kern,40)&~fremd&(Y<(np.array([um[0],um[1],1])@T.T)[1]-30)); vis=dil(kern,1.5)|(vis&dil(groesste(vis,1),1)); n,lb,sz,_=cv2.connectedComponentsWithStats((~vis).astype(np.uint8),connectivity=4); rd=set(np.unique(np.concatenate([lb[0],lb[-1],lb[:,0],lb[:,-1]]))); vis|=~np.isin(lb,list(rd)); vis|=clo(kern,9)&~dil(cv2.morphologyEx(sk.astype(np.uint8),cv2.MORPH_OPEN,el(3))>0,2.5); vis&=(rs[...,3]>128)&(Y<uz[1]+(GRENZE[fig] if grenze is None else grenze))
    rf=rast(huelle(vb,f'<g transform="{m3(T)}">'+re.sub(r'^.*?<svg[^>]*>|</svg>','',sp,flags=re.S)+'</g>'),box); fh,fr,ft,fk=farbmasken(fig,rf); fremdf=dil((fh|fr)&~dil(kern,3),5)|dil(cv2.morphologyEx(fk.astype(np.uint8),cv2.MORPH_OPEN,el(1.5))>0,3)
    voll=dil(kern,1)|((rf[...,3]>128)&~fremdf&dil(sr_&kern,45)&((Y<uz[1]-150)|dil(kern,9))&(Y<uz[1]-10)); voll=groesste(voll,.6); voll=cv2.morphologyEx(voll.astype(np.uint8),cv2.MORPH_OPEN,el(.8))>0
    # Kleidung des Zielkoerpers bleibt im Halsbereich oben
    rb=rast(bd,box); bh,br,bt,bk=farbmasken(fig,rb); chin=(np.array([um[0],um[1],1])@T.T)[1]
    kl=groesste(cv2.morphologyEx(bk.astype(np.uint8),cv2.MORPH_OPEN,el(1))>0,6) if bk.any() else bk
    unten=Y>(chin-8 if body is None or fig=='gitarrist' else chin-170); vis&=~(unten&dil(kl,3.2)&~(sr_|(st_&dil(sr_,4)&~dil(sh,4)))); vis=vis&~(dil(sh&(Y>uz[1]-16)&(abs(X-uz[0])>40),3)&~dil(sr_,1)) if nohaut else vis; vis=groesste(vis,.5)
    E=maskgeom(~vis&dil(rs[...,3]>128,2),box).union(Polygon([(-9e3,-9e3),(9e3,-9e3),(9e3,9e3),(-9e3,9e3)],[[(box[0]+1,box[1]+1),(box[2]-1,box[1]+1),(box[2]-1,box[3]-1),(box[0]+1,box[3]-1)]])); I=np.linalg.inv(G3); El=affine_transform(E,[I[0,0],I[0,1],I[1,0],I[1,1],I[0,2],I[1,2]]); inner,_=loeschen(inner,None,None,E=El)
    if fig=='saengerin':
        def rosa(z):
            c=cv2.cvtColor(np.uint8([[hx(z[1])]]),cv2.COLOR_BGR2LAB)[0,0].astype(int)
            if c[0]>95 and c[1]>141 and c[2]<150: b_=cv2.cvtColor(np.uint8([[[int(c[0]*.92),min(255,c[1]+10),128+int((c[1]-118)*.85)]]]),cv2.COLOR_LAB2BGR)[0,0]; return 'fill="#%02x%02x%02x"'%tuple(int(v) for v in b_[::-1])
            return z[0]
        inner=re.sub(r'fill="#([0-9A-Fa-f]{6})"',rosa,inner) if 'sprung' in spender else inner
    if tonan: 
        hz=hautmed(fig,huelle(vb,gt),box) if gt else hautmed(fig,re.sub(r'<g id="kopf".*?</g>','',zt,flags=re.S),[vb[0],vb[1]+.18*vb[3],vb[0]+vb[2],vb[1]+.75*vb[3]]); L=cv2.cvtColor(rs[...,:3],cv2.COLOR_BGR2LAB).astype(int); hz=np.where(np.isnan(hz),0,hz); hs=np.median(L[sh&vis&(L[...,0]>70)],0); inner=ton(inner,fig,hs,hs+(hz-hs)*tonan)
    # alten Kopf aus dem Koerper nehmen
    neckT=[]
    if body is None:
        rg=rast(huelle(vb,gt),box); gh,gr_,gti,gk=farbmasken(fig,rg); alt=dil(groesste((gh|gr_),2.5),5)&~(Y>a['neck'][1]+12)&~dil(kl,1); alt|=dil(gr_,4)&~dil(kl,1)&(Y<a['neck'][1]+140); schutz=(dil(kl,3.5)|(dil(kl,14)&~dil(gr_|br,4)))&(Y>a['neck'][1]-170); alt&=~(schutz&~dil(gr_,2)); alt|=dil(rg[...,3]>128,3)&(Y<a['neck'][1]-20)&~schutz; arm=(bh&~dil(rg[...,3]>128,1)); arm=dil(cv2.morphologyEx(arm.astype(np.uint8),cv2.MORPH_OPEN,el(4))>0,9); alt|=dil(rb[...,3]>30,2)&~arm&(Y<a['neck'][1]-45)&~schutz&dil(rg[...,3]>128,18)
        halsz=gh&(Y>chin-70)&~dil(gr_,1)&(abs(X-auf[0])<95); halsz=groesste(halsz,2); hk=(dil(halsz,2.5)&(rg[...,3]>128)&~dil(kl,1))|((rg[...,3]>128)&(Y>a['neck'][1]-10)&~dil(gr_&(Y<a['neck'][1]+130),2.5))
        Lg=lokal(gt); I=np.linalg.inv(np.vstack([Lg,[0,0,1]])); El=affine_transform(maskgeom(~hk&dil(rg[...,3]>128,2),box),[I[0,0],I[0,1],I[1,0],I[1,1],I[0,2],I[1,2]]); gi,_=loeschen(re.search(r'<g[^>]*>(.*)</g>',gt,re.S)[1],None,None,E=El); neckT=f'<g id="hals" transform="{m3(Lg)}">{gi}</g>'
    else: neckT=''; alt=body[2](X,Y,box,farbmasken(fig,rb),kl) if callable(body[2]) else np.zeros(X.shape,bool)
    FB=farben(bd); klei=set(c for c in FB if fmaske(fig,c)); nur=set('#'+c for c in FB if c not in klei)
    bd2,_=loeschen(bd,alt,box,nur=nur) if alt.any() else (bd,0)
    if body is None:
        hf=set('#'+c for c in FB if farbmasken(fig,np.uint8([[list(hx(c))+[255]]]))[1][0,0]); bd2,_=loeschen(bd2,dil(farbmasken(fig,rast(bd2,box))[1],1.5)&(Y<a['neck'][1]+220),box,nur=hf) if hf else (bd2,0)
        ab=rast(bd2,box)[...,3]>128; n,lb,sz,_=cv2.connectedComponentsWithStats(cv2.dilate(ab.astype(np.uint8),np.ones((3,3)))); kr=np.isin(lb,[i for i in range(1,n) if sz[i,4]<6000 and sz[i,0]>2 and sz[i,1]>2 and sz[i,0]+sz[i,2]<ab.shape[1]-2 and sz[i,1]+sz[i,3]<ab.shape[0]-2])
        if kr.any(): bd2,_=loeschen(bd2,dil(kr,1),box)
    kopf=f'<g id="kopf" transform="{m3(G3)}">{inner}</g>'
    # Luecken unterhalb der Ohren mit Tinte schliessen
    t=bd2.replace('</svg>',neckT+kopf+'</svg>'); A_=alpha(t,box)|(voll&~kl); ohr=(np.array([um[0],um[1],1])@T.T)[1]-150
    if kk:
        km=rast(huelle(vb,f'<g transform="{m3(T)}">{kk}</g>'),box)[...,3]>128; voll|=km&dil(sr_&kern,11)&(Y<uz[1]-45); A_|=voll&~kl
    zu={'saengerin':15,'gitarrist':14,'bassistin':6,'schlagzeuger':13}[fig] if zu is None else zu
    lk=clo(A_,zu)&~A_&(Y>ohr)&dil(vis,20)&dil(kl|halsmaske(X,Y,auf),40);
    if fig=='gitarrist': lk&=abs(X-auf[0])<150
    nb=cv2.connectedComponentsWithStats((~(A_|lk)).astype(np.uint8),connectivity=4); lk|=np.isin(nb[1],[i for i in range(1,nb[0]) if nb[2][i,4]<9000])&(Y>ohr); lk|=np.isin(nb[1],[i for i in range(1,nb[0]) if nb[2][i,4]<1500])
    kont=''
    if kk and body is None or kk:   # Tintenunterlage des Spenders (Schlagzeuger)
        kont=''
    um_=dil(lk,1.2)|(dil(vis,1.5)&~dil(kl,1))|(clo(vis|voll,3)&~dil(kl,1.5)&(Y<uz[1]))|((clo(vis|voll,9)&~dil(kl,1.5)&(Y<uz[1]-60)&(Y>uz[1]-330)) if fig=='schlagzeuger' else False)|(voll&~dil(kl,1.5));
    if body is None: um_|=dil(cv2.morphologyEx(farbmasken(fig,rast(bd2,box))[3].astype(np.uint8),cv2.MORPH_OPEN,el(1))>0,3.4)&~(rast(bd2,box)[...,3]>128)&dil(alt,6)
    hp_=um_|vis|(rast(bd2,box)[...,3]>128); n,lb,sz,_=cv2.connectedComponentsWithStats(hp_.astype(np.uint8)); um_&=np.isin(lb,[i for i in range(1,n) if sz[i,4]>6000]); kont=f'<path id="kopfkontur" d="{pfad(maskgeom(cv2.GaussianBlur(gross(um_).astype(np.float32),(0,0),2.6)>.5,box))}" fill="#0c0d0f" fill-rule="evenodd"/>'
    return bd2.replace('</svg>',neckT+kont+kopf+'</svg>'),T
def gross(m,mind=700):
    n,lb,st,_=cv2.connectedComponentsWithStats(m.astype(np.uint8)); return np.isin(lb,[i for i in range(1,n) if st[i,4]>mind])
def halsmaske(X,Y,p): return (abs(X-p[0])<120)&(abs(Y-p[1])<80)
def fmaske(fig,c):
    m=farbmasken(fig,np.uint8([[list(hx(c))+[255]]])); return bool(m[3][0,0])
def blatt(L,out,sp=4,h=620):
    """[(titel,svgtext,box)]"""
    o=[]
    for n,t,b in L:
        r=rast(t,b,h/(b[3]-b[1])); al=r[...,3:]/255.; c=(r[...,:3]*al+255*(1-al)).astype(np.uint8).copy(); cv2.putText(c,n,(4,14),0,.45,(160,0,0),1); o.append(c)
    w=max(c.shape[1] for c in o); H=max(c.shape[0] for c in o); o=[cv2.copyMakeBorder(c,0,H-c.shape[0],0,w-c.shape[1],cv2.BORDER_CONSTANT,value=(255,255,255)) for c in o]
    while len(o)%sp: o.append(np.full_like(o[0],255))
    cv2.imwrite(out,np.vstack([np.hstack(o[i:i+sp]) for i in range(0,len(o),sp)]))
