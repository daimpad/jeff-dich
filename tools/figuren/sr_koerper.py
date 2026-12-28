"""Originalbilder je Pose scharf rechnen (Ausschnitt aus der alten Vektorpose bestimmt)"""
import sys,time; from koerper import *; from ref import S,load; from motive import *; from sr import x4
def vorbereiten(fig,mot):
    c=KO[(fig,mot)]; P=np.array(REGP[f"{fig}/{c['svg']}"]['M']); T=kopf_nach_svg(fig,c['svg'],c['src']); k=np.hypot(T[0,0],T[1,0])*np.hypot(P[0,0],P[1,0]) # Quellpixel je Einheit
    vb=list(map(float,re.search(r'viewBox="([^"]+)"',open(G+f"{fig}/svg/{c['svg']}.svg").read(3000))[1].split())); q=np.array([[vb[0],vb[1],1],[vb[0]+vb[2],vb[1],1],[vb[0],vb[1]+vb[3],1],[vb[0]+vb[2],vb[1]+vb[3],1]])@P.T; im=load(S[c['src']]); x0,y0=np.maximum(0,np.floor(q.min(0))).astype(int)-0; x1,y1=np.minimum([im.shape[1],im.shape[0]],np.ceil(q.max(0))).astype(int); return im[y0:y1,x0:x1],x0,y0,k
if __name__=='__main__':
    for a in sys.argv[1:]:
        f,m=a.split('/'); t=time.time(); fn=f'srk_{f}_{m}'
        if os.path.exists(fn+'.png'): continue
        c,x0,y0,k=vorbereiten(f,m); u=min(1,1.05/k); c=c if u==1 else cv2.resize(c,None,fx=u,fy=u,interpolation=cv2.INTER_AREA); g=x4(cv2.fastNlMeansDenoisingColored(c,None,4,7,5,15)); g=cv2.resize(g,None,fx=.75/k/u if k*u<.9 else .75,fy=.75/k/u if k*u<.9 else .75,interpolation=cv2.INTER_AREA); json.dump(dict(x0=int(x0),y0=int(y0),r=g.shape[0]/(c.shape[0]/u)),open(fn+'.json','w')); cv2.imwrite(fn+'.png',g); print(a,c.shape,'px/Einheit %.2f'%k,g.shape,round(time.time()-t),'s',flush=True)
