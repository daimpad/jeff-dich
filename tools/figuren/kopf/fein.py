"""Feine Kopf-Vektorisierung direkt aus den Originalpixeln."""
import cv2,numpy as np,vtracer,re,subprocess
from ref import S,load,K
def kmeans(L,k,seed=1):
    cv2.setRNGSeed(seed); n=min(60000,len(L)); s=L[np.random.RandomState(seed).choice(len(L),n,False)]
    _,_,c=cv2.kmeans(s.astype(np.float32),k,None,(3,60,.2),4,cv2.KMEANS_PP_CENTERS); return c
def quant(g,mask,k=30,glatt=1.0,mind=14,fest=None):
    L=cv2.cvtColor(g,cv2.COLOR_BGR2LAB).astype(np.float32); C=kmeans(L[mask],k) if fest is None else fest
    best=np.full(mask.shape,1e12,np.float32); idx=np.zeros(mask.shape,np.uint8)
    for i,c in enumerate(C):
        e=((L-c)**2*np.float32([1,1.6,1.6])).sum(2); q=e<best; best[q]=e[q]; idx[q]=i+1
    idx[~mask]=0; K_=len(C)+1
    def maj(ix,sg,hole=None):
        bs=None; r=np.zeros_like(ix)
        for i in range(K_):
            f=(ix==i); f=f&~hole if hole is not None else f; v=cv2.GaussianBlur(f.astype(np.float32),(0,0),sg)
            if bs is None: bs=v
            else: q=v>bs; r[q]=i; bs=np.maximum(bs,v)
        return r
    idx=maj(idx,glatt); hole=np.zeros(mask.shape,bool)
    for i in range(K_):
        n,lb,st,_=cv2.connectedComponentsWithStats((idx==i).astype(np.uint8),connectivity=4); sm=st[:,4]<mind; sm[0]=False; hole|=sm[lb]
    f=maj(idx,4,hole); idx[hole]=f[hole]
    bgr=cv2.cvtColor(np.uint8([np.clip(C,0,255)]),cv2.COLOR_LAB2BGR)[0]
    return idx,bgr
def hoch(im,s,bil=2):
    g=cv2.resize(im,None,fx=s,fy=s,interpolation=cv2.INTER_LANCZOS4)
    for _ in range(bil): g=cv2.bilateralFilter(g,9,28,6)
    return g
def spur(rgba,out,speck=3):
    cv2.imwrite('/tmp/sp.png',rgba); vtracer.convert_image_to_svg_py('/tmp/sp.png',out,colormode='color',hierarchical='stacked',mode='spline',filter_speckle=speck,color_precision=8,layer_difference=1,corner_threshold=60,length_threshold=3.5,splice_threshold=45,path_precision=2)
if __name__=='__main__':
    im=load(S['Band'])[309:630,848:1167]; r=[('Original',im)]
    for k,gl in((24,1.6),(36,1.2)):
        g=hoch(im,5); idx,b=quant(g,np.ones(g.shape[:2],bool),k,gl,30); rgba=np.dstack([np.vstack([[0,0,0],b])[idx].astype(np.uint8),np.full(idx.shape,255,np.uint8)]); spur(rgba,f't{k}.svg'); subprocess.run(['rsvg-convert','--unlimited',f't{k}.svg','-h','1200','-o',f't{k}.png']); print(k,open(f't{k}.svg').read().count('<path'),len(open(f't{k}.svg').read())//1024); r.append((f'{k} Farben',cv2.imread(f't{k}.png')))
    from ref import sheet; sheet(r,740,'t.png')
