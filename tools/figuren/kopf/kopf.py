import cv2,numpy as np,json,re,subprocess,os,vtracer
from ref import S,load
import merk
from fein import quant
TMP=f'/tmp/k{os.getpid()}_'; W='/home/claude/work/set/'; F=2.5
R=json.load(open('reg.json')); _c={}
def quelle(k):
    if k not in _c: _c[k]=load(S[k])
    return _c[k]
def vb_of(t): return list(map(float,re.search(r'viewBox="([^"]+)"',t)[1].split()))
def rast(svgtext,box,f=F):
    """SVG-Ausschnitt (svg-Koordinaten x0,y0,x1,y1) als RGBA rendern"""
    x0,y0,x1,y1=box; w,h=round((x1-x0)*f),round((y1-y0)*f); t=re.sub(r'viewBox="[^"]+"',f'viewBox="{x0} {y0} {x1-x0} {y1-y0}" width="{w}" height="{h}"',svgtext,count=1); open(TMP+'ra.svg','w').write(t)
    subprocess.run(['rsvg-convert','--unlimited',TMP+'ra.svg','-w',str(w),'-h',str(h),'-o',TMP+'ra.png'],check=True); r=cv2.imread(TMP+'ra.png',-1); return r if r.ndim==3 and r.shape[2]==4 else np.dstack([cv2.cvtColor(r,cv2.COLOR_GRAY2BGR) if r.ndim==2 else r[...,:3],np.full(r.shape[:2],255,np.uint8)])
def sr_quelle(src,qb):
    """4x geschaerfter Ausschnitt der Vorlage (Quellpixel x0,y0,x1,y1), auf Platte gemerkt"""
    import hashlib; os.makedirs('cache',exist_ok=True); q=quelle(src); x0,y0,x1,y1=[int(v) for v in qb]; x0,y0=max(0,x0),max(0,y0); x1,y1=min(q.shape[1],x1),min(q.shape[0],y1)
    fn=f'cache/{src}_{x0}_{y0}_{x1}_{y1}.png'
    if not os.path.exists(fn):
        from sr import x4
        c=q[y0:y1,x0:x1]; n=8 if src in('9pmvzd','z4v03v','c8ctl1') else 4; d=cv2.fastNlMeansDenoisingColored(c,None,n,n+3,5,15); d=cv2.addWeighted(d,.85,c,.15,0); cv2.imwrite(fn,x4(d))
    return cv2.imread(fn),x0,y0
def warp_fein(src,M,box,f=F):
    M=np.array(M); s=np.hypot(M[0,0],M[1,0]); e=np.array([[box[i],box[j],1] for i in(0,2) for j in(1,3)])@M.T; qb=[e[:,0].min()-6,e[:,1].min()-6,e[:,0].max()+6,e[:,1].max()+6]
    if qb[2]-qb[0]>1100: return warp(src,M,box,f)
    im,x0,y0=sr_quelle(src,qb); Q=np.array([[4,0,-4*x0+1.5],[0,4,-4*y0+1.5],[0,0,1]])@np.vstack([M,[0,0,1]]); T=np.array([[1/f,0,box[0]],[0,1/f,box[1]],[0,0,1]]); A=(Q@T)[:2]; k=np.hypot(A[0,0],A[1,0])
    if k>1.3: im=cv2.GaussianBlur(im,(0,0),.42*k)
    return cv2.warpAffine(im,A,(round((box[2]-box[0])*f),round((box[3]-box[1])*f)),flags=cv2.INTER_CUBIC|cv2.WARP_INVERSE_MAP,borderMode=cv2.BORDER_REPLICATE)
def warp(src,M,box,f=F):
    """Quelle in das Raster des svg-Ausschnitts; M: svg->quelle"""
    x0,y0,x1,y1=box; T=np.array([[1/f,0,x0],[0,1/f,y0],[0,0,1]]); A=(np.vstack([M,[0,0,1]])@T)[:2]
    return cv2.warpAffine(quelle(src),A,(round((x1-x0)*f),round((y1-y0)*f)),flags=cv2.INTER_LANCZOS4|cv2.WARP_INVERSE_MAP,borderMode=cv2.BORDER_REPLICATE)
def starr(M):
    M=np.array(M); s=np.hypot(M[0,0],M[1,0]); return M,s
def glatt(g,n=2,sc=18):
    for _ in range(n): g=cv2.bilateralFilter(g,9,sc,6)
    return g
def pmask(polys,box,shape,f=F):
    m=np.zeros(shape[:2],np.uint8)
    for p in polys: cv2.fillPoly(m,[np.int32([[(a-box[0])*f,(b-box[1])*f] for a,b in p])],1)
    return m>0
from fein import kmeans
def quant2(g,mask,k,feinpolys=None,box=None,f=F,gl=1.2,mind=30,sanft=260):
    """Farbflaechen: k Toene fuer den Kopf, eigene Toene fuer Augen/Mund; schwache Flecken gehen in der Umgebung auf"""
    L=cv2.cvtColor(g,cv2.COLOR_BGR2LAB).astype(np.float32); C=kmeans(L[mask],k); fm=np.zeros(mask.shape,bool)
    if feinpolys:
        for p in feinpolys:
            q=pmask([p],box,mask.shape,f)&mask
            if q.sum()>50: C=np.vstack([C,kmeans(L[q],9)]); fm|=q
    keep=[]                                   # fast gleiche Toene zusammenlegen
    for c in C:
        if all(np.linalg.norm((c-d)*[1,1.3,1.3])>4.5 for d in keep): keep.append(c)
    C=np.array(keep,np.float32); idx=np.zeros(mask.shape,np.uint8); best=np.full(mask.shape,1e12,np.float32)
    for i,c in enumerate(C):
        e=((L-c)**2*np.float32([1,1.6,1.6])).sum(2); q=e<best; best[q]=e[q]; idx[q]=i+1
    idx[~mask]=0; n_=len(C)+1
    def maj(ix,sg,hole=None):
        bs=None; r=np.zeros_like(ix)
        for i in range(n_):
            v=(ix==i); v=v&~hole if hole is not None else v; v=cv2.GaussianBlur(v.astype(np.float32),(0,0),sg)
            if bs is None: bs=v
            else: q=v>bs; r[q]=i; bs=np.maximum(bs,v)
        return r
    j=maj(idx,gl); idx=np.where(fm,maj(idx,.8),j)
    Cx=np.vstack([[0,0,0],C]).astype(np.float32)
    for runde in range(3):
        neu=0
        for i in range(1,n_):
            n,lb,st,_=cv2.connectedComponentsWithStats((idx==i).astype(np.uint8),connectivity=8)
            for z in range(1,n):
                ar=st[z,4]
                if ar>=sanft: continue
                x,y,w,h=st[z,:4]; Y0,Y1,X0,X1=max(0,y-2),y+h+2,max(0,x-2),x+w+2; su=lb[Y0:Y1,X0:X1]==z; imf=fm[Y0:Y1,X0:X1][su].mean()>.5
                if imf and ar>=10: continue
                ring=(cv2.dilate(su.astype(np.uint8),np.ones((3,3)))>0)&~su; nb=idx[Y0:Y1,X0:X1][ring]; nb=nb[nb>0]
                if not len(nb): continue
                c=np.bincount(nb,minlength=n_).astype(float); de=np.linalg.norm(Cx-Cx[i],axis=1); de[c<max(1,.08*len(nb))]=1e9; de[0]=1e9; j=de.argmin()   # aehnlichste Nachbarflaeche, damit Linien durchgehen
                if ar<mind or de[j]<9: idx[Y0:Y1,X0:X1][su]=j; neu+=1
        if not neu: break
    idx[~mask]=0
    return idx,cv2.cvtColor(np.uint8([np.clip(C,0,255)]),cv2.COLOR_LAB2BGR)[0]
def rand_weg(g,mask,alpha,src=None):
    """heller Hintergrund, der am Rand in die Maske ragt"""
    L=cv2.cvtColor(g,cv2.COLOR_BGR2LAB).astype(int); w=(L[...,0]>175)&(np.hypot(L[...,1]-128,L[...,2]-128)<16)
    if src=='rh1gbw': w|=(L[...,2]<120)&(L[...,0]>38)
    if src=='i37jbx': w|=(L[...,1]>134)&(L[...,2]<126)&(L[...,0]>30)
    w=cv2.dilate(w.astype(np.uint8),np.ones((9,9)))>0; aus=~alpha; n,lb,st,_=cv2.connectedComponentsWithStats((w|aus).astype(np.uint8),connectivity=4)
    ids=np.unique(lb[aus]); ids=ids[ids>0]; return mask&~(np.isin(lb,ids)&w)
def weiss_weg(g,mask,schutz):
    """eingeschlossene Hintergrundreste zwischen Haarspitzen"""
    L=cv2.cvtColor(g,cv2.COLOR_BGR2LAB).astype(int); w=(L[...,0]>176)&(np.hypot(L[...,1]-128,L[...,2]-128)<20)&mask&~schutz; w=cv2.morphologyEx(w.astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3))); w=cv2.dilate(w,np.ones((13,13)))>0; return mask&~(w&~schutz)
def spur(g,mask,box,f=F,k=26,fein=None,ident='kopf',**kw):
    idx,b=quant2(g,mask,k,fein,box,f,**kw); rgba=np.dstack([np.vstack([[0,0,0],b])[idx].astype(np.uint8),(idx>0).astype(np.uint8)*255]); cv2.imwrite(TMP+'sp.png',rgba)
    vtracer.convert_image_to_svg_py(TMP+'sp.png',TMP+'sp.svg',colormode='color',hierarchical='stacked',mode='spline',filter_speckle=3,color_precision=8,layer_difference=1,corner_threshold=65,length_threshold=4,splice_threshold=50,path_precision=0)
    ps=re.findall(r'<path[^>]*/?>',open(TMP+'sp.svg').read()); C=b[:,::-1].astype(float)
    def snap(z):
        c=np.array([int(z[1][i:i+2],16) for i in(0,2,4)],float); return 'fill="#%02x%02x%02x"'%tuple(C[((C-c)**2).sum(1).argmin()].astype(int))
    ps=[re.sub(r'fill="#([0-9A-Fa-f]{6})"',snap,p) for p in ps]
    return f'<g id="{ident}" transform="translate({box[0]:g} {box[1]:g}) scale({1/f:g})">'+''.join(ps)+'</g>',len(ps)
