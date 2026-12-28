import sys
from kopf import *
from merk import polys,MB,SF
MAT={'saengerin':dict(haut='3f6d22 76a432 9dbf45'.split(),haar='7d2210 c4411f'.split()),
'gitarrist':dict(haut='4a2a6b 7a3fa0 a46bc4'.split(),haar='7d2210 c4411f e8742a'.split()),
'bassistin':dict(haut='1f6b2a 2f9a3a 6cc04a'.split(),haar='0f3f4a 1a6b78 3a97a0'.split()),
'schlagzeuger':dict(haut='8a1f10 c93a1c e8653a'.split(),haar='c9781a f0b030 f8dc70'.split())}
hx=lambda s:np.array([int(s[i:i+2],16) for i in(4,2,0)],np.uint8)
def labels(r,cols):
    """naechste Palettenfarbe je Pixel (Index), -1 transparent"""
    C=np.array([hx(c) for c in cols]).astype(np.int32); b=np.full(r.shape[:2],10**9); ix=np.full(r.shape[:2],-1)
    for i,c in enumerate(C):
        d=((r[...,:3].astype(np.int32)-c)**2).sum(2); q=d<b; b[q]=d[q]; ix[q]=i
    ix[r[...,3]<128]=-1; return ix
def farben(t): return sorted(set(c.lower() for c in re.findall(r'(?:fill|stroke)="#([0-9A-Fa-f]{6})"',t)))
def umfaerben(t,src,M,H0=None):
    """Zielfarbe je Palettenfarbe aus dem Original messen (Median im Lab)"""
    vb=vb_of(t); f=min(1.0,1400/vb[3]); box=[vb[0],vb[1],vb[0]+vb[2],vb[1]+vb[3]]; r=rast(t,box,f); g=warp(src,M,box,f); C=farben(t); ix=labels(r,C); L=cv2.cvtColor(g,cv2.COLOR_BGR2LAB); mp={}
    for i,c in enumerate(C):
        m=(ix==i).astype(np.uint8); e=cv2.erode(m,np.ones((3,3)),iterations=2); m=e if e.sum()>60 else m
        if m.sum()<30: continue
        z=np.median(L[m>0],0).astype(np.uint8); alt=cv2.cvtColor(np.uint8([[hx(c)]]),cv2.COLOR_BGR2LAB)[0,0].astype(int)
        if np.linalg.norm(z.astype(int)-alt)>34: continue
        b=cv2.cvtColor(np.uint8([[z]]),cv2.COLOR_LAB2BGR)[0,0]; mp[c]='%02x%02x%02x'%tuple(b[::-1])
    return mp
def poly_dil(polys,box,shape,k): 
    m=pmask(polys,box,shape); return cv2.dilate(m.astype(np.uint8),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*int(k*F)+1,)*2))>0
def kopfmaske(fig,t,A,box,extra=None,weg=None,k=22,hals=True):
    r=rast(t,box); C=farben(t); ix=labels(r,C); mt={kk:[c for c in C if min(np.abs(hx(c).astype(int)-hx(d).astype(int)).max() for d in v)<9] for kk,v in MAT[fig].items()}; hs=[i for i,c in enumerate(C) if c in mt['haut']+mt['haar']]
    P=poly_dil([A['head_poly'],A['hair']['poly']],box,r.shape,k); inn=pmask([A['head_poly']],box,r.shape)
    if hals:
        q=np.array(A['head_poly']); hw=np.ptp(q[:,0]); hh=np.ptp(q[:,1]); nx,ny=A['neck']; y0,y1=q[:,1].max()-.25*hh,max(ny,q[:,1].max())+(.3 if fig!='gitarrist' else .05)*hh; HP=pmask([[(nx-.34*hw,y0),(nx+.34*hw,y0),(nx+.34*hw,y1),(nx-.34*hw,y1)]],box,r.shape); P|=HP
    if weg: P&=~pmask(weg,box,r.shape)
    core=np.isin(ix,hs)&P; n,l,st,_=cv2.connectedComponentsWithStats(cv2.dilate(core.astype(np.uint8),np.ones((5,5))))
    if n>1: core&=(l==1+st[1:,4].argmax())
    if hals: core|=np.isin(ix,[i for i,c in enumerate(C) if c in mt['haut']])&HP&P
    kl=[i for i,c in enumerate(C) if fig!='gitarrist' and c in('b37921','b47921') or c in(('16283c','264a68') if fig=='gitarrist' else ('16283c','264a68','e5b23a','b57a22','c9b99a','efe3c8'))]
    near=cv2.dilate(core.astype(np.uint8),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(int(18*F)|1,)*2))>0
    m=core|(near&P&(r[...,3]>0)&~np.isin(ix,kl))
    m|=(cv2.erode(inn.astype(np.uint8),np.ones((9,9)))>0)&(r[...,3]>0)&~np.isin(ix,kl)
    # Loecher fuellen (Augen, Zaehne, Brauen)
    n,l,st,_=cv2.connectedComponentsWithStats((~m).astype(np.uint8)); edge=set(np.unique(np.concatenate([l[0],l[-1],l[:,0],l[:,-1]])))
    for i in range(1,n):
        if i not in edge and (r[...,3][l==i]>0).mean()>.9: m[l==i]=True
    if extra: m|=pmask(extra,box,r.shape)&(r[...,3]>0)
    m|=(cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((9,9)))>0)&(r[...,3]>0)&~np.isin(ix,kl)
    m=cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3)))>0
    return m,r
def aufraeumen(t,m,box):
    """Pfade loeschen, die vollstaendig unter dem neuen Kopf liegen"""
    e=cv2.erode(m.astype(np.uint8),np.ones((5,5)))>0; n=0
    def weg(z):
        nonlocal n
        p=z[0]; d=re.search(r'\sd="([^"]*)"',p); 
        if not d: return p
        if re.search(r'[a-zB-BD-KN-PR-Y]',re.sub(r'[eE]-?\d','',d[1])): pass
        tr=re.search(r'translate\(([-\d.]+)[ ,]+([-\d.]+)\)',p); dx,dy=(float(tr[1]),float(tr[2])) if tr else (0,0)
        if re.search(r'[a-z]',d[1]): return p
        v=[float(a) for a in re.findall(r'-?\d+\.?\d*',re.sub(r'[HVA][^MLCQZ]*','',d[1]))]; q=np.array(v[:len(v)//2*2]).reshape(-1,2)+[dx,dy]; q=((q-[box[0],box[1]])*F).astype(int)
        if len(q)==0: return p
        ok=(q[:,0]>=0)&(q[:,1]>=0)&(q[:,0]<e.shape[1])&(q[:,1]<e.shape[0])
        if ok.all() and e[q[:,1],q[:,0]].all(): n+=1; return ''
        return p
    t=re.sub(r'<path[^>]*/>',weg,re.sub(r'(<path[^>]*[^/])></path>',r'\1/>',t)); return t,n
def ausbessern(g,flecken,box):
    if not flecken: return g
    m=pmask(flecken,box,g.shape).astype(np.uint8)*255; return cv2.inpaint(g,m,7,cv2.INPAINT_TELEA)
def flicken(fig,g,src,M,box,pt):
    """ein Auge aus einer zweiten Originalvorlage derselben Figur einsetzen: pt=(src2, Augenindex, Massstab|None)"""
    s2,i,k=pt; a=np.array(MB[fig,src][:2]); b=np.array(MB[fig,s2][:2]); m=lambda r:np.array([(r[0]+r[2])/2,(r[1]+r[3])/2]); E1,E2=m(a[i]),m(b[i])
    if k is None: k=np.linalg.norm(m(b[1])-m(b[0]))/np.linalg.norm(m(a[1])-m(a[0]))
    M2=np.vstack([M,[0,0,1]]); M2=(np.array([[k,0,E2[0]-k*E1[0]],[0,k,E2[1]-k*E1[1]],[0,0,1]])@M2)[:2]; h=warp_fein(s2,M2,box)
    x0,y0,x1,y1=a[i]; w,hh=x1-x0,y1-y0; t=np.linspace(0,2*np.pi,40); el=np.c_[E1[0]+.72*w*np.cos(t),E1[1]-.22*hh+1.15*hh*np.sin(t),np.ones(40)]; I=np.linalg.inv(np.vstack([M,[0,0,1]])); q=(el@I.T)[:,:2]
    ms=pmask([q],box,g.shape).astype(np.uint8)*255; ys,xs=np.where(ms>0); o=cv2.seamlessClone(h,g,ms,(int((xs.min()+xs.max())//2),int((ys.min()+ys.max())//2)),cv2.NORMAL_CLONE)
    el=np.c_[E1[0]+.5*w*np.cos(t),E1[1]+.5*hh*np.sin(t),np.ones(40)]; hell=pmask([(el@I.T)[:,:2]],box,g.shape); lh=cv2.cvtColor(h,cv2.COLOR_BGR2LAB).astype(int); c_=np.hypot(lh[...,1]-128,lh[...,2]-128); hell&=((lh[...,0]>130)&(c_<45))|(lh[...,0]<60)      # Augapfel und Pupille mit Originalfarben
    a_=cv2.GaussianBlur((cv2.morphologyEx(hell.astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3)))).astype(np.float32),(0,0),1.6)[...,None]; return (h*a_+o*(1-a_)).astype(np.uint8)
KD={'gitarrist':95,'saengerin':34,'bassistin':34,'schlagzeuger':34}
def pose(fig,p,A,key=None,mp=None,**kw):
    kw.setdefault('k',KD[fig])
    key=key or fig+'/'+p; src=R[key]['src']; M=np.array(R[key]['M']); t=open(f'{W}{fig}/svg/{p}.svg').read(); q=np.array(A['head_poly']+A['hair']['poly']); vb=vb_of(t)
    hh=np.ptp(np.array(A['head_poly'])[:,1]); box=[int(q[:,0].min()-60),int(q[:,1].min()-60),int(q[:,0].max()+60),int(q[:,1].max()+60+.25*hh)]
    m,r=kopfmaske(fig,t,A,box,**{k:v for k,v in kw.items() if k in('extra','weg','k','hals')}); g=warp_fein(src,M,box); g=ausbessern(g,polys(fig,src,M,SF,True)+(kw.get('flecken') or []),box); g=flicken(fig,g,src,M,box,kw['patch']) if kw.get('patch') else g; g=glatt(g); mb=polys(fig,src,M)
    m=rand_weg(g,m,r[...,3]>128,src) if kw.get('rand',True) else m; m=weiss_weg(g,m,pmask(mb,box,m.shape)) if kw.get('rand',True) else m; lay,n=spur(g,m,box,k=kw.get('farbzahl',34),fein=mb); t2,w=aufraeumen(t,m,box); mp=umfaerben(t,src,M) if mp is None else mp
    t2=re.sub(r'(fill|stroke)="#([0-9A-Fa-f]{6})"',lambda z:f'{z[1]}="#{mp.get(z[2].lower(),z[2])}"',t2)
    t2=t2.replace('</svg>',lay+'</svg>'); return t2,n,w,mp,m,box
if __name__=='__main__':
    os.makedirs('out',exist_ok=True)
    for a in sys.argv[1:]:
        fig,p=a.split('/'); A=json.load(open(W+fig+'/anim.json'))[p]; t,n,w,mp,m,box=pose(fig,p,A); open(f'out/{fig}_{p}.svg','w').write(t); print(a,n,'Kopfpfade, entfernt',w,len(t)//1024,'KB',mp)
        subprocess.run(['rsvg-convert','--unlimited',f'out/{fig}_{p}.svg','-h','2400','-b','white','-o',f'out/{fig}_{p}.png'])
