"""Echte Seitenansichten: Koerper UND Kopf aus den Vier-Seiten-Blaettern, in Stil und Palette des Sets"""
import sys; from karte import *; from koerper import putz,kontur
from raster import gitter
N={'saengerin':'j2','gitarrist':'g2','bassistin':'b2','schlagzeuger':'d2'}; H={'saengerin':1330,'gitarrist':1400,'bassistin':1420,'schlagzeuger':1400}
def bild(f):
    g=cv2.imread(f'../neu/{N[f]}_profil_sr.png')[...,:3]; k=H[f]*3/g.shape[0]; g=cv2.resize(g,None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC); return cv2.copyMakeBorder(g,60,60,60,60,cv2.BORDER_CONSTANT,value=(255,255,255))
def frei(g,s):
    L=cv2.cvtColor(g,cv2.COLOR_BGR2LAB).astype(int); w=(L[...,0]>236)&(np.hypot(L[...,1]-128,L[...,2]-128)<9); n,lb,st,_=cv2.connectedComponentsWithStats(w.astype(np.uint8),connectivity=4); rd=set(np.unique(np.concatenate([lb[0],lb[-1],lb[:,0],lb[:,-1]]))); hint=np.isin(lb,[i for i in range(1,n) if i in rd or st[i,4]>900*s*s]); return gross(auf(~dil(hint,.6*s),1.2*s),3000*s*s)
from profilregeln import C
if __name__=='__main__':
    os.makedirs('prof',exist_ok=True); os.makedirs('rig',exist_ok=True)
    for f in sys.argv[1:] or N:
        s=3; c=C.get(f,{}); g=bild(f); cv2.imwrite(f'prof/{f}_q.png',g); A=frei(g,s); L,I=karte(f,g,A,s,c.get('fein',()),c.get('unten'),c.get('regeln',[]),c.get('iris',()),c.get('lippen',()),ink=(150,9))
        for v,n,p in c.get('nach',[]):
            P=poly(A.shape,p if v!='strich' else [(0,0),(1,0),(0,1)],s)
            if v=='strich': q=np.zeros(A.shape,np.uint8); cv2.polylines(q,[np.int32([(x*s,y*s) for x,y in p])],False,1,int(round(n*s)),cv2.LINE_8); I|=(q>0)&A
            elif v=='linie': I&=~P
            elif v=='fuell': L[P]=NR[n]; I&=~P
            elif v=='tinte': I|=P
            elif v=='ohneniete': mm=(L==NR['metall'])&P; L[mm]=5; I&=~(dil(mm,5*s)&P)
            else:
                for m in(NAME[1:] if v=='*' else v.split('+')): L[(L==NR[m])&P]=NR[n]
        I=kontur(L,I,s); I=putz(L,I,s); h,w=L.shape; np.savez_compressed(f'rig/{f}_seite.npz',L=L,I=np.packbits(I)); o=ebenen(f,L,I,s); fn=f'prof/{f}'; open(fn+'.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w/s:.0f} {h/s:.0f}">{o}</svg>'); print(f,w/s,h/s,len(o)//1024,flush=True)
