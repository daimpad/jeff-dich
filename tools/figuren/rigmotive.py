"""Motive aus den Rigs: Seitenansichten und Rueckenpose zeichnen, wieder in eine Flaeche je Farbe zerlegen und ins Set legen"""
import sys; from paket import *; from karte import *
s=3; X0,Y0,B,H=-400,-260,1400,1760
M={'seite_links':dict(basis='profil',ansicht='links'),'seite_rechts':dict(basis='profil',ansicht='rechts'),'seite_gehen':dict(basis='gehen'),'seite_rennen':dict(basis='rennen'),'ruecken_jubel':dict(basis='ruecken_jubel')}
MEHR={'saengerin':{'seite_mikro':dict(basis='profil_singen')}}
def farbkarte(f,pose):
    t=f'/tmp/rm_{f}'; subprocess.run(['node','rigjs/einzel.mjs',f,json.dumps(pose),t+'.svg'],check=True); subprocess.run(['rsvg-convert','--unlimited','-w',str(B*s),t+'.svg','-o',t+'.png'],check=True)
    a=cv2.imread(t+'.png',-1); ys,xs=np.where(a[...,3]>127); r=8; oy,ox=ys.min()-r,xs.min()-r; a=a[oy:ys.max()+r,ox:xs.max()+r]; A=a[...,3]>127
    z=(a[...,2].astype(np.int32)<<16)|(a[...,1].astype(np.int32)<<8)|a[...,0]; del a; L=np.zeros(A.shape,np.uint8); I=(z==int(TINTE[1:],16))&A
    for k in EBENEN:
        if k in FARBE[f] or k in FEST: L[(z==int(farbe(f,k)[1:],16))&A]=NR[k]
    offen=A&(L==0)&~I; assert offen.sum()<.004*A.sum(),(f,pose,offen.sum()/A.sum()); I|=offen
    vor=[m for m in range(1,len(NAME)) if (L==m).any()]; best=np.full(A.shape,1e9,np.float32); N=np.zeros(A.shape,np.uint8)
    for m in vor: d=cv2.distanceTransform((L!=m).astype(np.uint8),cv2.DIST_L2,5); q=d<best; best[q]=d[q]; N[q]=m
    L[A]=N[A]
    return L,I,X0+ox/s,Y0+oy/s
def motiv(f,n,pose):
    L,I,ax,ay=farbkarte(f,pose); ys,xs=np.where(L>0); r=14; x0,y0,x1,y1=xs.min()/s+ax-r,ys.min()/s+ay-r,xs.max()/s+ax+r,ys.max()/s+ay+r; o=ebenen(f,L,I,s,ax,ay,maske=True)
    vb=[round(float(v)) for v in(x0,y0,x1-x0,y1-y0)]; schreibe(R+f'{f}/{n}.svg',f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{" ".join(map(str,vb))}"><g id="koerper">{o}</g></svg>')
    fn=f'set/posen_{f}.json'; J=json.load(open(fn)); J[n]=dict(kopf=None,nacken=None,rahmen=vb); json.dump(J,open(fn,'w')); eins(R+f'{f}/{n}.svg')
    q=[VERZ[f]+f'{u}/{n}.svg' for u in('svg','hell')]; subprocess.run([SVGO,'--config','../kopf/svgo.config.mjs','-q',*q],check=True)
    for x in q: print(n,f,os.path.getsize(x)//1024,'KB',farben(x)-erlaubt(f) or '')
if __name__=='__main__':
    for f in sys.argv[1:] or FIG:
        for n,p in {**M,**MEHR.get(f,{})}.items(): motiv(f,n,p)
