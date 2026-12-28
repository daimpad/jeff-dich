#!/usr/bin/env python3
"""Stufe-1-Vektorisierung fuer die Jeff-Dich-Band.
Aufruf:  python3 vektor.py spec.json [name ...]
spec.json: {"figur":"gitarrist","palette":{"<quellfarbe hex>":"<zielfarbe hex>",...},"motive":[{
  "name":"stand_frontal_ohne", "quelle":"/pfad.png",
  "box":[x0,y0,x1,y1],            # Ausschnitt in Quellpixeln (optional)
  "nur":[[[x,y],...],...],        # nur innerhalb dieser Polygone behalten (Quellpixel, optional)
  "ohne":[[[x,y],...],...],       # diese Polygone entfernen -> transparent (optional)
  "ink":[[[x,y],...],...],        # diese Polygone mit Tintenschwarz fuellen (optional)
  "farbe":[["hex",[[x,y],...]],...],   # Polygon mit fester Zielfarbe fuellen (optional)
  "umfaerben":[["von","nach",[[x,y],...]|null],...], # Zielfarbe in Region ersetzen (optional)
  "loecher":[[x,y],...],          # Startpunkte eingeschlossener Hintergrundflaechen -> transparent
  "bgtol":22, "schatten":true,    # Hintergrundtoleranz; hellgraue neutrale Bodenschatten entfernen
  "hoehe":2400, "spiegeln":false, "min":60, "glatt":1.5 }]}
Ausgabe: <figur>/svg/<name>.svg, <figur>/png/<name>.png (transparent), <figur>/check/<name>.png (Original | Ergebnis auf Rosa)
"""
import cv2,numpy as np,vtracer,json,sys,os,re,subprocess
hx=lambda s:[int(s.lstrip('#')[i:i+2],16) for i in(4,2,0)]
INK='11120f'
def lab(x): return cv2.cvtColor(np.uint8([x]),cv2.COLOR_BGR2LAB)[0].astype(np.float32)
def run(m,pal,fig):
    im=cv2.imread(m['quelle'],-1)
    if im.ndim==2: im=cv2.cvtColor(im,cv2.COLOR_GRAY2BGR)
    A=im[...,3] if im.shape[2]==4 else None; im=im[...,:3]
    if A is not None: im=im.copy(); im[A<128]=255
    H0,W0=im.shape[:2]; x0,y0,x1,y1=m.get('box',[0,0,W0,H0]); x0,y0=max(0,x0),max(0,y0); im=im[y0:y1,x0:x1]
    s=m.get('hoehe',2400)/im.shape[0]
    # Hintergrund in Quellaufloesung
    tol=m.get('bgtol',22); h,w=im.shape[:2]; P=cv2.copyMakeBorder(im,1,1,1,1,cv2.BORDER_REPLICATE)
    mask=np.zeros((h+2,w+2),np.uint8); L=cv2.cvtColor(im,cv2.COLOR_BGR2LAB).astype(int); chroma=np.hypot(L[...,1]-128,L[...,2]-128)
    rand=np.concatenate([im[0],im[-1],im[:,0],im[:,-1]]); hell=rand[rand.min(1)>150]; bg=np.median(hell if len(hell) else rand,0)
    near=(np.abs(im.astype(int)-bg).max(2)<tol)
    if m.get('schatten',True): near|=(L[...,0]>135)&(chroma<m.get('schatten_chroma',12))
    pt=lambda p:np.int32([[a-x0,b-y0] for a,b in p])
    def region(ps):
        r=np.zeros((h,w),np.uint8)
        for p in ps: cv2.fillPoly(r,[pt(p)],1)
        return r>0
    weg=~region(m['nur']) if m.get('nur') else np.zeros((h,w),bool)
    if m.get('ohne'): weg|=region(m['ohne'])
    n,lb=cv2.connectedComponents((near|weg).astype(np.uint8),connectivity=4)
    rl=set(np.unique(np.concatenate([lb[0],lb[-1],lb[:,0],lb[:,-1]])))|set(np.unique(lb[weg]))
    for a,b in m.get('loecher',[]): rl.add(lb[min(h-1,max(0,b-y0)),min(w-1,max(0,a-x0))])
    rl.discard(0); a=~(np.isin(lb,list(rl))|weg)
    n,lb,st,_=cv2.connectedComponentsWithStats(a.astype(np.uint8),connectivity=8)
    if n>1: a=np.isin(lb,[i for i in range(1,n) if st[i,4]>=max(80,.004*st[1:,4].max())])
    # skalieren
    pad=30; sz=(round(w*s),round(h*s)); g=cv2.resize(im,sz,interpolation=cv2.INTER_CUBIC if s>1 else cv2.INTER_AREA)
    a=cv2.resize(cv2.GaussianBlur(a.astype(np.float32),(0,0),.8),sz,interpolation=cv2.INTER_LINEAR)>.55
    g=cv2.copyMakeBorder(g,pad,pad,pad,pad,cv2.BORDER_REPLICATE); a=cv2.copyMakeBorder(a.astype(np.uint8),pad,pad,pad,pad,cv2.BORDER_CONSTANT,value=0)>0
    for _ in range(m.get('bilateral',2)): g=cv2.bilateralFilter(g,9,45,7)
    LL=cv2.cvtColor(g,cv2.COLOR_BGR2LAB).astype(np.float32); outs=sorted(set(pal.values())); best=np.full(a.shape,1e9,np.float32); idx=np.zeros(a.shape,np.uint8)
    for (k,v),c in zip(pal.items(),lab([hx(k) for k in pal])):
        e=((LL-c)**2*np.float32([.7,1.4,1.4])).sum(2); q=e<best; best[q]=e[q]; idx[q]=outs.index(v)+1
    idx[~a]=0; K=len(outs)+1
    def maj(ix,sg,hole=None):
        bs=None; r=np.zeros_like(ix)
        for i in range(K):
            f=(ix==i); f=f&~hole if hole is not None else f; v=cv2.GaussianBlur(f.astype(np.float32),(0,0),sg)
            if bs is None: bs=v
            else: q=v>bs; r[q]=i; bs=np.maximum(bs,v)
        return r
    idx=maj(idx,m.get('glatt',1.5)); hole=np.zeros(a.shape,bool)
    for i in range(K):
        n,lb,st,_=cv2.connectedComponentsWithStats((idx==i).astype(np.uint8),connectivity=4); sm=st[:,4]<m.get('min',60); sm[0]=False; hole|=sm[lb]
    f=maj(idx,9,hole); idx[hole]=f[hole]
    q=np.uint8([[0]*4]+[hx(o)+[255] for o in outs])[idx]
    sp=lambda p:np.int32([[(u-x0)*s+pad,(v-y0)*s+pad] for u,v in p])
    def rg(p):
        r=np.zeros(a.shape,np.uint8); cv2.fillPoly(r,[sp(p)],1); return r>0
    for p in m.get('ink',[]): q[rg(p)]=hx(INK)+[255]
    for c,p in m.get('farbe',[]): q[rg(p)]=hx(c)+[255]
    for von,nach,p in m.get('umfaerben',[]):
        t=(q[...,:3]==hx(von)).all(2)&(q[...,3]>0); t=t&rg(p) if p else t; q[t]=hx(nach)+[255]
    if m.get('spiegeln'): q=q[:,::-1].copy()
    ys,xs=np.where(q[...,3]>0); q=q[max(0,ys.min()-20):ys.max()+21,max(0,xs.min()-20):xs.max()+21]
    for d in('svg','png','check','idx'): os.makedirs(f'{fig}/{d}',exist_ok=True)
    N=m['name']; cv2.imwrite(f'{fig}/idx/{N}.png',q); trace(f'{fig}/idx/{N}.png',f'{fig}/svg/{N}.svg',N,sorted(set(outs)|{INK}|{c for c,_ in m.get('farbe',[])}|{u[1] for u in m.get('umfaerben',[])}))
    subprocess.run(['rsvg-convert','-h','1600',f'{fig}/svg/{N}.svg','-o',f'{fig}/png/{N}.png'],check=True)
    r=cv2.imread(f'{fig}/png/{N}.png',-1); al=r[...,3:]/255.; r=(r[...,:3]*al+np.array([255,200,255])*(1-al)).astype(np.uint8); r=cv2.resize(r,(round(r.shape[1]*1000/r.shape[0]),1000),interpolation=cv2.INTER_AREA)
    o=cv2.resize(im,(round(w*1000/h),1000),interpolation=cv2.INTER_AREA); cv2.imwrite(f'{fig}/check/{N}.png',np.hstack([o,r]))
    t=open(f'{fig}/svg/{N}.svg').read(); print(N,q.shape[1],'x',q.shape[0],t.count('<path'),'Pfade',len(set(re.findall('#[0-9A-Fa-f]{6}',t))),'Farben',len(t)//1024,'KB')
def trace(png,svg,titel,farben):
    vtracer.convert_image_to_svg_py(png,svg,colormode='color',hierarchical='stacked',mode='spline',filter_speckle=6,color_precision=8,layer_difference=1,corner_threshold=70,length_threshold=5,splice_threshold=50,path_precision=1)
    t=open(svg).read(); F=lab([hx(c) for c in farben])
    t=re.sub(r'fill="(#[0-9A-Fa-f]{6})"',lambda z:'fill="#'+farben[int(((F-lab([hx(z[1])]))**2).sum(1).argmin())]+'"',t); w,h=re.search(r'width="(\d+)" height="(\d+)"',t).groups()
    t=re.sub(r'<svg[^>]*>',f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" role="img"><title>{titel}</title>',t,count=1); open(svg,'w').write(t)
if __name__=='__main__':
    S=json.load(open(sys.argv[1]))
    for m in S['motive']:
        if len(sys.argv)<3 or m['name'] in sys.argv[2:]: run(m,{**S['palette'],**m.get('palette',{})},S['figur'])
