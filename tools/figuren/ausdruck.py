"""Mimik: gleicher Kopf (Haar, Ohren, Umriss), nur das Gesicht wechselt. Gesichter aus den Originalbildern der Serie"""
import sys; from kopfteil import *; from raster import gitter
S3=3
# quelle, Verschiebung, Kieferlinie (aussen, von Ohr zu Ohr), Tauschbereich, Mundoeffnung, Lippen, zu entfernende Striche
MI={'saengerin':{
 'lachen':dict(q='c8ctl1',d=(0,0),kf=[(250,200),(258,212),(275,229),(295,244),(310,251),(322,251),(332,248),(342,244),(350,234),(360,218),(372,190)],
  pf=[(262,121),(276,116),(292,116),(307,120),(325,114),(345,111),(367,110),(372,125),(371,190),(362,216),(352,262),(300,262),(258,222),(253,200),(250,190),(256,165),(259,140)],
  mund=[(290,188),(310,190),(330,190),(353,186),(348,198),(341,210),(333,218),(322,219),(312,215),(303,206),(296,197)],lippen=[(283,187),(300,183),(320,181),(340,181),(358,183),(351,203),(343,216),(332,223),(320,224),(308,219),(297,207),(288,195)]),
 'singen':dict(q='rh1gbw',d=(0,0),kf=[(250,205),(256,216),(266,230),(282,246),(300,261),(312,264),(325,262),(337,258),(346,246),(358,222),(370,190)],
  pf=[(266,126),(273,118),(285,115),(296,117),(306,124),(325,124),(345,121),(372,117),(371,190),(362,222),(352,270),(300,275),(252,222),(262,214),(270,202),(270,185),(262,160)],
  mund=[(297,197),(305,185),(320,185),(346,186),(346,198),(341,210),(339,225),(330,236),(316,236),(300,226),(292,210)],lippen=[(290,198),(301,180),(320,179),(350,180),(352,198),(347,212),(345,229),(333,242),(315,242),(297,231),(286,212)])},
'gitarrist':{
 'grinsen':dict(q='z4v03v',d=(0,0),kf=[(218,222),(220,240),(228,258),(245,277),(262,294),(270,301),(285,303),(312,302),(320,294),(327,272),(338,240),(347,212),(349,195)],
  pf=[(246,150),(270,146),(300,148),(330,150),(345,156),(347,190),(352,200),(365,240),(330,315),(260,312),(212,250),(214,222),(226,214),(237,196),(245,180)],
  mund=[(261,233),(277,242),(293,247),(308,248),(326,243),(321,256),(314,264),(297,266),(284,263),(276,255),(268,246)]),
 'lachen':dict(q='c8ctl1',d=(0,0),kf=[(216,222),(219,250),(232,270),(248,286),(266,302),(285,304),(312,302),(322,296),(329,277),(338,248),(351,214),(351,195)],
  pf=[(246,150),(270,150),(300,150),(330,150),(345,156),(347,190),(354,200),(365,240),(330,315),(260,312),(212,250),(214,222),(226,214),(237,196),(245,180)],
  mund=[(263,233),(275,240),(292,246),(323,245),(322,265),(303,267),(283,263),(272,251)],weg=[[(238,198),(254,198),(254,222),(238,222)]])},
'bassistin':{
 'lachen':dict(q='c8ctl1',d=(0,0),kf=[(260,393),(246,412),(225,432),(203,441),(186,441),(172,437),(163,425),(151,394),(139,362),(136,345),(132,338),(136,330),(137,300),(141,286)],
  pf=[(125,288),(165,286),(200,287),(225,287),(249,290),(254,330),(258,350),(262,376),(262,396),(240,430),(205,450),(172,446),(150,420),(125,360)],
  mund=[(163,381),(174,377),(199,374),(218,375),(231,370),(222,384),(215,396),(207,404),(193,410),(182,409),(172,397)],lippen=[(160,378),(176,372),(198,369),(216,370),(235,367),(226,387),(215,405),(202,417),(188,421),(177,416),(168,401)],weg=[[(214,362),(226,362),(226,373),(214,373)]])},
'schlagzeuger':{
 'lachen':dict(q='c8ctl1',d=(0,9),kf=[(340,216),(339,236),(329,258),(314,278),(299,293),(282,299),(262,299),(246,297),(236,290),(230,270),(225,246),(219,224),(212,205)],
  pf=[(219,140),(260,137),(300,137),(318,140),(326,165),(330,185),(332,205),(338,214),(348,240),(335,280),(310,320),(230,320),(222,280),(214,250),(208,222),(208,208),(214,180)],
  mund=[(240,215),(250,219),(278,221),(303,214),(298,229),(290,240),(278,245),(263,246),(249,242),(243,229)]),
 'schreien':dict(q='rh1gbw',d=(3,-4),kf=[(340,216),(338,240),(328,262),(312,284),(292,302),(280,307),(262,307),(247,305),(239,296),(231,275),(225,250),(219,226),(212,205)],
  pf=[(219,140),(260,137),(300,137),(318,140),(326,165),(330,185),(332,205),(338,214),(348,240),(335,290),(310,330),(230,330),(222,280),(214,250),(208,222),(208,208),(214,180)],
  mund=[(232,239),(249,245),(270,244),(293,235),(294,254),(288,270),(279,281),(264,286),(252,281),(244,270),(240,256)],weg=[[(275,140),(292,140),(292,170),(275,170)],[(228,152),(240,152),(240,164),(228,164)]])}}
def basis(fig):
    z=np.load(f'stil/{fig}.npz'); L=z['L']; I=np.unpackbits(z['I'])[:L.size].reshape(L.shape)>0; return L,I
def rahmen(fig): P=np.array(KF[fig]); return int((P[:,0].max()+130)*3),int((P[:,1].max()+75)*3)
def ausdruck(fig,name):
    """-> Etiketten, Linien, Tauschbereich, Gesichtsflaeche"""
    m=MI[fig][name]; s=3; g=quellbild(fig,m['q']); d=np.array(m['d'],float); g=cv2.warpAffine(g,np.float32([[1,0,d[0]*s],[0,1,d[1]*s]]),(g.shape[1],g.shape[0]),borderValue=(255,255,255)); fein=[(a+d[0],b+d[1],c+d[0],e+d[1]) for a,b,c,e in quellkasten(fig,m['q'])[:3]]; sh=lambda P:[(x+d[0],y+d[1]) for x,y in P]
    PF=poly(g.shape[:2],m['pf'],s); A=dil(PF|poly(g.shape[:2],KF[fig],s),10*s); L,I=karte(fig,g,A,s,fein,None,nase=(16,.74),regeln=[('linie','',sh(p)) for p in m.get('weg',[])]+[('metall+jeans+schwarz','haut',m['pf'])])
    Lab=cv2.cvtColor(cv2.bilateralFilter(g,9,25,9),cv2.COLOR_BGR2LAB).astype(np.float32); l=Lab[...,0]; c=np.hypot(Lab[...,1]-128,Lab[...,2]-128); h=np.degrees(np.arctan2(Lab[...,2]-128,Lab[...,1]-128))%360
    MO=poly(g.shape[:2],rund(sh(m['mund'])),s)
    if 'lippen' in m: lp=poly(g.shape[:2],rund(sh(m['lippen'])),s); L[lp]=NR['lippen']; I&=~(lp&~dil(MO,3*s)&~(gross(I&lp,60*s*s)))
    inn=ero(MO,1.2*s); z=inn&(l>112)&(c<62)&~((c>18)&(h>285)&(h<360)); z=gross(auf(z,.7*s),14*s*s); zu_=inn&~dil(z,1.5*s)&(l>50)&(l<=125)&(c>7); zu_=gross(auf(weich(zu_,1.5*s),2*s),70*s*s)
    L[MO]=NR['mund']; L[z]=NR['weiss']; L[zu_]=NR['zunge']; ti=np.zeros_like(I)
    if fig=='gitarrist': L[MO]=NR['weiss']; ti=I&MO
    rand=dil(MO,1.4*s)&~ero(MO,1.2*s); I=(I&~MO)|rand|ti; return L,I,PF
def kopfmaske(fig,L,I,kf):
    """Haar + Ohren + Gesicht samt Umrisslinie"""
    s=3; H=(L==2); n=ero(I,0); K=H|poly(L.shape,kf,s)&(L>0); d=cv2.distanceTransform((~H).astype(np.uint8),cv2.DIST_L2,5); o=~I&(L>0)&~H&~K; do=cv2.distanceTransform((~o).astype(np.uint8),cv2.DIST_L2,5); K|=I&(d<4.2*s)&(d<=do+.6*s); K=auf(zu(K,.6*s),1.0*s)|(K&dil(H,3*s)); return gross(K,1500*s*s)
def kopf(fig,name='neutral'):
    """-> Etiketten, Linien des freigestellten Kopfes"""
    s=3; L,I=basis(fig); w,h=rahmen(fig); L=L[:h,:w].copy(); I=I[:h,:w].copy(); h,w=L.shape; kf=KF[fig]
    if name=='zwinkern': return zwinkern(fig)
    if name!='neutral':
        Le,Ie,PF=ausdruck(fig,name); hh,ww=min(h,Le.shape[0]),min(w,Le.shape[1]); P=np.zeros((h,w),bool); P[:hh,:ww]=PF[:hh,:ww]; A=np.zeros((h,w),np.uint8); B=np.zeros((h,w),bool); A[:hh,:ww]=Le[:hh,:ww]; B[:hh,:ww]=Ie[:hh,:ww]
        m=MI[fig][name]['kf']; k0=weich(poly((h,w),kf,s),3*s); v=1 if m[-1][0]>m[0][0] else -1; top=min(p[1] for p in kf); k1=weich(poly((h,w),m+[(m[-1][0]+6*v,top),(m[0][0]-12*v,top)],s),3*s)
        L[P]=A[P]; I[P]=B[P]; F=(k0&~P)|(k1&P)|((L==2)&~P); G=F
    else: G=weich(poly((h,w),kf,s),3*s)
    if fig=='bassistin': c=poly((h,w),[(168,447),(205,440),(214,480),(150,482),(150,453)],s); me=(L==NR['metall']); me[:425*s]=False; me=dil(me,4*s); me&=~G; L[(c|me)&(L==2)]=1; L[L==NR['metall']]=2; G=G&~c; I&=~(c|me)
    if name!='neutral' and fig in LUECKE: # Luft zwischen schmalerem Kiefer und Haar mit Haar schliessen
        for p in LUECKE[fig]:
            q=poly((h,w),p,s)&~G&(L!=2); z=zu(G|(L==2),11*s)&q; L[z]=2; I[z]=False; I|=z&dil(G,2.6*s)
    return nachputz(fig,name,*fertig(L,I,G))
NACHPUTZ={('schlagzeuger','lachen'):[[(216,158),(222,156),(224,177),(216,179)],[(217,146),(230,146),(230,152),(222,155),(217,155)],[(231,207),(240,207),(240,214),(231,214)]],
('schlagzeuger','schreien'):[[(249,135),(266,135),(266,141),(249,141)],[(213,177),(221,177),(221,192),(213,192)],[(257,206),(266,206),(266,214),(257,214)],[(269,204),(276,204),(276,211),(269,211)],[(305,180),(312,180),(312,186),(305,186)]],
('gitarrist','lachen'):[[(274,245),(283,245),(283,253),(274,253)],[(283,248),(289,248),(289,259),(283,259)],[(289,251),(305,251),(305,259),(289,259)],[(310,254),(318,254),(318,262),(311,264)]]}
LUECKE={'saengerin':[[(335,140),(385,140),(388,262),(328,262)],[(222,196),(262,196),(262,244),(222,244)]],'schlagzeuger':[[(333,200),(374,200),(366,254),(330,254)],[(205,186),(226,186),(226,222),(205,222)]]}
ZAHN={('gitarrist','lachen'):[[(272,244),(277,255),(283,246.5)]]}
def nachputz(fig,name,L,I,s=3):
    for p in NACHPUTZ.get((fig,name),[]): I=I&~poly(L.shape,p,s)
    for p in ZAHN.get((fig,name),[]): q=np.zeros(L.shape,np.uint8); cv2.polylines(q,[np.int32([(x*s,y*s) for x,y in p])],False,1,int(1.7*s)); I=I|(q>0)
    return L,I
def fertig(L,I,G):
    s=3; H=L==2; K=(H|G)&(L>0); d=cv2.distanceTransform((~K).astype(np.uint8),cv2.DIST_L2,5); o=~I&(L>0)&~K; do=cv2.distanceTransform((~o).astype(np.uint8),cv2.DIST_L2,5); dh=cv2.distanceTransform((~H).astype(np.uint8),cv2.DIST_L2,5)
    K|=I&(dh<4.4*s)&(dh<=do+.4*s); K=gross(zu(K,.5*s),1500*s*s); loch=~K&~gross(~K,60*s*s); K|=loch
    # Hautsplitter unter der Kieferlinie gehoeren zur Linie
    n,lb,st,_=cv2.connectedComponentsWithStats((K&(L==1)&~I).astype(np.uint8),connectivity=4); aus=dil(~K,3.5*s)
    for i in range(1,n):
        if st[i,4]<300*s*s and st[i,1]>.55*K.shape[0]:
            o=lb==i
            if (o&aus).any(): I|=dil(o,1*s)&K
    L=np.where(K,np.where(L==0,1,L),0).astype(np.uint8); fr=~np.isin(L,[1,2,0]+[NR[k] for k in('lippen','weiss','iris','mund','zunge','metall')])
    if fr.any(): t=naechste([L==1,L==2],fr); L[fr]=np.array([1,2],np.uint8)[t[fr]]
    I=I&K; I|=K&~ero(K,2.4*s); I=weich(I,.6*s)&K; return L,I
def zwinkern(fig):
    s=3; Z={'saengerin':('lachen','neutral',[(258,133),(268,128),(290,130),(306,136),(318,143),(316,158),(290,162),(262,156)]),'gitarrist':('grinsen','lachen',[(246,150),(300,152),(312,172),(309,196),(290,206),(250,204)]),
    'bassistin':('neutral','lachen',[(186,290),(249,290),(252,346),(196,346),(186,330)]),'schlagzeuger':('lachen','neutral',[(262,163),(290,150),(322,150),(325,180),(312,190),(285,197),(265,188)])}[fig]
    a,b,p=Z; L,I=kopf(fig,a); L2,I2=kopf(fig,b); P=poly(L.shape,p,s); L[P]=L2[P]; I[P]=I2[P]; return L,I
NAMEN={'saengerin':['neutral','lachen','singen','zwinkern'],'gitarrist':['neutral','grinsen','lachen','zwinkern'],'bassistin':['neutral','lachen','zwinkern'],'schlagzeuger':['neutral','lachen','schreien','zwinkern']}
if __name__=='__main__':
    os.makedirs('kopf',exist_ok=True)
    for f in sys.argv[1:] or NAMEN:
        o=[]
        for n in NAMEN[f]:
            L,I=kopf(f,n); np.savez_compressed(f'kopf/{f}_{n}.npz',L=L,I=np.packbits(I)); d=ebenen(f,L,I,3); h,w=L.shape; fn=f'kopf/{f}_{n}'; open(fn+'.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w/3:.0f} {h/3:.0f}">{d}</svg>')
            subprocess.run(['rsvg-convert','--unlimited','-z','2.4','-b','white',fn+'.svg','-o',fn+'.png'],check=True); i=cv2.imread(fn+'.png'); ys,xs=np.where(i.min(2)<250); o.append(i[max(0,ys.min()-8):ys.max()+8,max(0,xs.min()-8):xs.max()+8]); print(f,n,len(d)//1024,flush=True)
        H=max(x.shape[0] for x in o); cv2.imwrite(f'kopf/_{f}.png',np.hstack([cv2.copyMakeBorder(x,0,H-x.shape[0],10,10,cv2.BORDER_CONSTANT,value=(255,255,255)) for x in o]))
