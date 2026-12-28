"""Koepfe derselben Bildserie auf den verbindlichen Kopf (Bandbild) ausrichten und scharf rechnen"""
import sys,os; sys.path.insert(0,'/home/claude/work/kopf')
import cv2,numpy as np,json; from ref import S,K,load; from sr import x4
from band import BX
C={}
def im(k): 
    if k not in C: C[k]=load(S[k])
    return C[k]
KB={(f,n):b for f,l in K.items() for n,*b in l}; KB[('bassistin','i37jbx')]=(1240,130,1640,640); KB[('gitarrist','9pmvzd')]=(270,140,680,520); KB[('bassistin','z4v03v')]=(1300,110,1660,640); KB[('schlagzeuger','z4v03v')]=(1880,320,2140,640)
sift=cv2.SIFT_create(8000,contrastThreshold=.012)
def feats(k,b,u=3):
    x0,y0,x1,y1=map(int,b); g=cv2.resize(im(k)[y0:y1,x0:x1],None,fx=u,fy=u,interpolation=cv2.INTER_CUBIC); kp,d=sift.detectAndCompute(cv2.cvtColor(g,cv2.COLOR_BGR2GRAY),None); return np.float32([p.pt for p in kp])/u+[x0,y0],d
def reg(fig,src):
    a,da=feats('Band',KB[(fig,'Band')]); b,db=feats(src,KB[(fig,src)]); m=[x for x,y in cv2.BFMatcher().knnMatch(da,db,k=2) if x.distance<.86*y.distance]
    M,i=cv2.estimateAffinePartial2D(np.float32([a[x.queryIdx] for x in m]),np.float32([b[x.trainIdx] for x in m]),ransacReprojThreshold=4,maxIters=50000,confidence=.9999); return M,int(i.sum()),len(m)
def warp(fig,src,M,s=3,h=None):
    """Quellkopf im Koordinatensystem der Hauptfigur"""
    fn=f'kopf_{fig}_{src}.png'; x0,y0,x1,y1=map(int,KB[(fig,src)])
    if not os.path.exists(fn): c=im(src)[y0:y1,x0:x1]; u=1 if c.shape[0]<900 else 600/c.shape[0]; c=c if u==1 else cv2.resize(c,None,fx=u,fy=u,interpolation=cv2.INTER_AREA); cv2.imwrite(fn,x4(cv2.fastNlMeansDenoisingColored(c,None,4,7,5,15)))
    g=cv2.imread(fn); k=g.shape[0]/(y1-y0); Q=np.vstack([M,[0,0,1]]); Q=np.array([[k,0,-x0*k],[0,k,-y0*k],[0,0,1]])@Q@np.array([[1/s,0,BX[fig][0]],[0,1/s,BX[fig][1]],[0,0,1]])
    bx=KB[(fig,'Band')]; w,hh=int((bx[2]-BX[fig][0]+60)*s),int((bx[3]-BX[fig][1]+60)*s); return cv2.warpAffine(g,Q[:2],(w,hh),flags=cv2.INTER_AREA|cv2.WARP_INVERSE_MAP,borderValue=(255,255,255))
P={'saengerin':['9pmvzd','z4v03v','c8ctl1','rh1gbw'],'gitarrist':['9pmvzd','z4v03v','c8ctl1','rh1gbw'],'bassistin':['9pmvzd','c8ctl1','i37jbx'],'schlagzeuger':['9pmvzd','c8ctl1','rh1gbw','i8ga6x']}
if __name__=='__main__':
    R=json.load(open('kreg.json')) if os.path.exists('kreg.json') else {}
    for f in sys.argv[1:] or P:
        for q in P[f]:
            M,n,t=reg(f,q); print(f,q,n,'/',t,np.round([np.hypot(M[0,0],M[1,0]),np.degrees(np.arctan2(M[1,0],M[0,0]))],3),flush=True); R[f+'/'+q]=dict(M=M.tolist(),n=n)
    json.dump(R,open('kreg.json','w'))
