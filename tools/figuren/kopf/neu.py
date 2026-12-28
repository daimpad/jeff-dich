"""Neue Gemini-Ansichten: Koerper vektorisieren (Farben der Originale), Originalkopf aufsetzen"""
import sys,time; from tausch import *
from sr import x4
ND='/home/claude/work/neu/'; FB=1.3   # Raster je svg-Einheit
Hm=lambda P,m:[(2*m-x,y) for x,y in P]
B={ # name: bild, ausschnitt, massstab, halspunkt, weg-polygone, deck[(polygon,farbe rgb)], striche, frei (Haar -> transparent), schutz (kein Haar)
'git_front':dict(fig='gitarrist',img='git',box=(40,20,312,742),s=3.335,hals=(176,163),weg=[[(60,0),(290,0),(262,150),(240,163),(232,168),(222,169),(214,171),(206,166),(204,160),(200,162),(190,166),(176,168),(162,166),(152,162),(148,160),(146,166),(138,170),(128,169),(118,167),(108,163),(60,155)]],
  deck=[([(122,165),(149,163),(150,204),(122,204)],(62,66,74)),([(230,165),(203,163),(202,204),(230,204)],(62,66,74)),([(149,160),(203,160),(203,206),(149,206)],(196,158,212))],strich=[[(149,178),(149,204)],[(203,178),(203,204)],[(116,171),(134,169),(148,164)],[(236,171),(218,169),(204,164)]]),
'git_profil':dict(fig='gitarrist',img='git',box=(425,20,612,742),s=3.335,hals=(505,163),weg=[[(425,0),(612,0),(612,226),(579,226),(577,212),(572,198),(565,189),(557,181),(549,174),(540,168),(531,163),(524,160),(512,162),(500,164),(488,167),(478,160),(425,160)]],
  frei=[[(455,150),(487,166),(486,180),(478,194),(468,204),(455,204)]],deck=[([(484,164),(503,160),(503,180),(486,184)],(44,46,50)),([(478,180),(503,178),(530,160),(532,200),(499,200),(474,206)],(62,66,74))],strich=[[(531,163),(549,173),(565,189),(573,200),(577,214),(578,232)]]),
'bas_front':dict(fig='bassistin',img='bas',box=(70,20,275,742),s=3.08,hals=(173,186),weg=[[(90,0),(255,0),(255,183),(196,184),(190,183),(189,186),(181,188),(173,189),(165,188),(156,186),(155,183),(150,184),(90,183)]]),
'bas_profil':dict(fig='bassistin',img='bas',box=(440,20,612,742),s=3.08,hals=(526,183),weg=[[(440,0),(612,0),(612,196),(553,190),(546,184),(545,178),(538,180),(525,183),(512,187),(506,189),(503,187),(490,185),(440,185)]]),
'sch_front':dict(fig='schlagzeuger',img='sch',box=(40,25,330,728),s=3.2,hals=(185,172),weg=[[(100,0),(270,0),(270,150),(222,156),(214,157),(213,163),(212,175),(205,178),(185,180),(165,178),(157,175),(156,163),(154,157),(146,156),(100,150)]]),
'sch_profil':dict(fig='schlagzeuger',img='sch',box=(425,25,612,728),s=3.2,hals=(524,164),weg=[[(425,0),(612,0),(612,145),(570,152),(556,152),(551,156),(546,156),(530,166),(520,172),(510,178),(502,182),(497,180),(495,172),(425,172)]]),
'git_rueck':dict(fig='gitarrist',img='git',box=(1035,20,1305,742),s=3.335),'bas_rueck':dict(fig='bassistin',img='bas',box=(1065,20,1280,742),s=3.08),'sch_rueck':dict(fig='schlagzeuger',img='sch',box=(1015,25,1300,728),s=3.2),
's1':dict(fig='saengerin',img='s1',box=(190,80,690,1200),s=1.967,hals=(418,270),weg=[[(190,0),(520,0),(506,215),(492,226),(483,227),(470,231),(463,240),(462,255),(466,264),(452,274),(440,282),(428,284),(418,278),(402,264),(388,258),(380,260),(376,275),(362,282),(352,288),(335,294),(318,300),(303,310),(292,308),(270,290),(190,290)],[(466,266),(478,269),(490,269),(495,300),(484,314),(470,302),(456,292),(440,284),(452,274)]],
  deck=[([(296,290),(390,256),(402,300),(390,350),(296,350)],(94,130,160))],schutz=[[(312,303),(322,300),(345,350),(320,356),(308,312)]],strich=[[(376,277),(362,283),(340,291),(318,300),(303,311)]]),
's2':dict(fig='saengerin',img='s2',box=(80,100,730,1190),s=1.967),
's3':dict(fig='saengerin',img='s3',box=(215,75,725,1190),s=2.02,hals=(387,290),weg=[[(215,0),(482,0),(482,205),(466,218),(460,235),(459,262),(452,272),(445,290),(436,303),(424,303),(410,290),(402,280),(404,262),(385,264),(370,262),(364,272),(360,286),(345,283),(326,277),(318,284),(305,292),(290,296),(270,294),(215,290)]],
  deck=[([(296,280),(345,280),(362,270),(367,300),(362,345),(296,345)],(94,130,160)),([(364,262),(406,262),(404,310),(372,310)],(158,200,122))],strich=[[(300,294),(318,285),(326,279),(345,284),(362,292),(368,302)]]),
's4':dict(fig='saengerin',img='s4',box=(215,75,600,1190),s=2.01,hals=(438,285),weg=[[(345,0),(600,0),(600,285),(541,291),(530,286),(514,283),(500,279),(488,276),(478,284),(468,292),(460,296),(456,280),(440,262),(420,262),(405,268),(395,280),(385,290),(375,298),(365,294),(363,250),(362,225),(358,212),(345,205)]],
  deck=[([(382,282),(416,266),(421,290),(400,306),(382,304)],(70,100,130)),([(456,282),(490,274),(482,300),(464,326),(452,306)],(94,130,160)),([(420,255),(460,262),(456,300),(450,320),(425,300)],(158,200,122))],schutz=[[(496,276),(540,284),(480,345),(440,345),(478,308)]],strich=[[(456,290),(470,292),(488,277)]]),
}
B.update({ # zweite Lieferung (28.12.): Koerper naeher am Original
'g2_front':dict(fig='gitarrist',img='git2',box=(45,20,335,745),s=3.32,hals=(190,172),weg=[[(40,0),(340,0),(340,150),(300,165),(262,168),(252,171),(240,172),(228,171),(222,162),(214,166),(205,170),(190,172),(176,170),(166,166),(157,162),(154,168),(142,173),(130,172),(120,168),(108,165),(40,150)]],
  deck=[([(125,166),(157,162),(157,206),(125,206)],(50,55,61)),([(222,162),(258,166),(258,202),(222,202)],(50,55,61)),([(157,162),(222,162),(222,206),(157,206)],(212,160,215))],strich=[[(157,182),(157,206)],[(222,182),(222,204)],[(121,174),(141,173),(156,167)],[(259,174),(239,173),(223,167)]]),
'g2_profil':dict(fig='gitarrist',img='git2',box=(430,20,640,745),s=3.32,hals=(514,168),weg=[[(425,0),(645,0),(645,264),(605,264),(602,235),(600,215),(596,200),(590,190),(582,182),(572,174),(562,168),(553,162),(545,158),(535,160),(525,163),(512,168),(498,172),(492,165),(425,165)]],
  deck=[([(515,165),(535,158),(553,160),(575,172),(592,188),(601,212),(605,264),(590,264),(560,205),(520,205)],(50,55,61))],strich=[[(545,159),(560,167),(575,176),(589,188),(597,203),(601,225),(603,264)]]),
'b2_front':dict(fig='bassistin',img='bas2',box=(60,5,280,747),s=3.16,hals=(168,212),weg=[[(50,0),(290,0),(290,216),(206,216),(200,213),(196,209),(190,211),(186,212),(178,215),(168,216),(158,215),(150,212),(146,210),(141,209),(136,215),(120,217),(50,216)]]),
'b2_profil':dict(fig='bassistin',img='bas2',box=(425,5,592,747),s=3.16,hals=(515,211),weg=[[(420,0),(600,0),(600,220),(552,218),(541,214),(537,209),(534,203),(524,205),(512,209),(500,214),(494,216),(492,210),(420,212)]]),
'd2_front':dict(fig='schlagzeuger',img='sch2',box=(50,15,352,742),s=3.17,hals=(200,172),weg=[[(40,0),(360,0),(360,150),(252,158),(246,160),(238,154),(231,150),(230,160),(230,172),(222,178),(200,182),(178,178),(170,172),(170,160),(170,150),(163,154),(154,160),(148,158),(40,150)]]),
'd2_profil':dict(fig='schlagzeuger',img='sch2',box=(428,15,618,742),s=3.17,hals=(526,166),weg=[[(420,0),(625,0),(625,150),(572,158),(566,157),(561,151),(557,149),(550,150),(540,158),(525,168),(515,176),(508,183),(503,182),(499,174),(420,175)]]),
'j2_front':dict(fig='saengerin',img='sae2',box=(52,25,292,742),s=3.21,hals=(172,170),weg=[[(40,0),(300,0),(300,165),(245,170),(236,174),(222,172),(210,169),(200,161),(194,151),(191,160),(189,165),(180,170),(172,172),(160,170),(152,164),(149,160),(138,167),(122,172),(112,174),(98,170),(40,165)]],
  deck=[([(110,168),(151,160),(151,197),(110,197)],(92,126,155)),([(192,151),(232,170),(232,192),(192,192)],(92,126,155))],strich=[[(113,176),(122,173),(138,168),(150,161)],[(193,153),(200,162),(212,170),(226,174)]]),
'j2_profil':dict(fig='saengerin',img='sae2',box=(428,25,602,742),s=3.21,hals=(508,166),weg=[[(420,0),(610,0),(610,200),(569,199),(564,187),(558,175),(550,168),(544,162),(537,157),(528,160),(518,163),(508,166),(500,172),(497,171),(490,174),(480,180),(420,175)]],
  frei=[[(468,150),(499,155),(499,172),(488,181),(468,184)]],deck=[([(498,155),(511,158),(507,170),(500,176)],(140,200,95)),([(507,164),(525,160),(540,157),(560,174),(568,202),(558,202),(540,178),(525,182),(512,190),(504,184)],(92,126,155))],strich=[[(513,168),(525,163),(537,159),(546,165),(558,176),(564,189),(566,203)]]),
'g2_rueck':dict(fig='gitarrist',img='git2',box=(1012,20,1312,745),s=3.32),'b2_rueck':dict(fig='bassistin',img='bas2',box=(1062,5,1292,747),s=3.16),'d2_rueck':dict(fig='schlagzeuger',img='sch2',box=(988,18,1302,742),s=3.17),'j2_rueck':dict(fig='saengerin',img='sae2',box=(1045,28,1305,742),s=3.21),
})
def strichmaske(P,sh,k,th): 
    m=np.zeros(sh[:2],np.uint8); cv2.polylines(m,[np.int32(np.array(P)*k*8)],False,1,int(th),cv2.LINE_AA,3); return m>0
def koerper(n):
    """-> svg-Text ohne viewBox-Anpassung, Koordinaten = Ausschnitt * s"""
    b=B[n]; fig=b['fig']; x0,y0,x1,y1=b['box']; fn=f'{ND}{n}_sr.png'
    if not os.path.exists(fn): c=cv2.imread(f'{ND}{b["img"]}.jpg')[y0:y1,x0:x1]; c=cv2.fastNlMeansDenoisingColored(c,None,3,4,5,15); cv2.imwrite(fn,x4(c))
    g=cv2.imread(fn); L=cv2.cvtColor(g,cv2.COLOR_BGR2LAB).astype(int); l,a_,b_=L[...,0],L[...,1]-128,L[...,2]-128; ch=np.hypot(a_,b_); sh=g.shape
    P=lambda q:cv2.fillPoly(np.zeros(sh[:2],np.uint8),[np.int32([[(x-x0)*4,(y-y0)*4] for x,y in q])],1)>0; e=lambda k:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(k,k)); D=lambda m,k:cv2.dilate(m.astype(np.uint8),e(k))>0
    weiss=(l>236)&(ch<6); k_,lb,st,_=cv2.connectedComponentsWithStats(weiss.astype(np.uint8),connectivity=4); rd=set(np.unique(np.concatenate([lb[0],lb[-1],lb[:,0],lb[:,-1]])))
    bg=np.isin(lb,[i for i in range(1,k_) if i in rd or st[i,4]>2600]); bg=D(bg,3)
    weg=np.zeros(sh[:2],bool)
    for q in b.get('weg',[]): weg|=P(q)
    haar=farbmasken(fig,np.dstack([g,np.full(sh[:2],255,np.uint8)]))[1]
    for q in b.get('schutz',[]): haar&=~P(q)
    if b.get('weg'):
        hz=D(cv2.morphologyEx(haar.astype(np.uint8),cv2.MORPH_OPEN,e(5))>0,17)
        dk=np.zeros(sh[:2],bool)
        for q,_ in b.get('deck',[]): dk|=P(q)
        nah=cv2.dilate(weg.astype(np.uint8),np.ones((101,101)))>0; weg|=hz&nah&~dk
        for q in b.get('frei',[]): weg|=hz&P(q)
        for q,f in b.get('deck',[]): m=hz&P(q)&~weg; g[m]=f[::-1]; bg&=~m
        for q in b.get('strich',[]): m=strichmaske([(x-x0,y-y0) for x,y in q],sh,4,9); g[m]=(15,17,17); bg&=~m; weg&=~m
    m=~bg&~weg; k_,lb,st,_=cv2.connectedComponentsWithStats(m.astype(np.uint8)); m=np.isin(lb,[i for i in range(1,k_) if st[i,4]>1800])
    s=b['s']; W_,H_=(x1-x0)*s,(y1-y0)*s; sz=(round(W_*FB),round(H_*FB)); g=cv2.resize(g,sz,interpolation=cv2.INTER_AREA if sz[0]<sh[1] else cv2.INTER_CUBIC); m=cv2.resize(cv2.GaussianBlur(m.astype(np.float32),(0,0),1.5),sz)>.5
    g=glatt(g,2,22); grp,k_=spur(g,m,[0,0,W_,H_],f=FB,k=30,ident='koerper',gl=1.5,mind=24,sanft=60)
    return huelle([0,0,W_,H_],umton(fig,grp,g,m)),k_
REF={'saengerin':'huefte_ohne','gitarrist':'stand_locker_ohne','bassistin':'arme_unten_ohne','schlagzeuger':'verschraenkt_dreiviertel_ohne'}
def klassen(fig,L):
    r=np.dstack([cv2.cvtColor(L,cv2.COLOR_LAB2BGR),np.full(L.shape[:2],255,np.uint8)]); h,hr,t,k=farbmasken(fig,r); a,b=L[...,1].astype(int)-128,L[...,2].astype(int)-128; hu=np.degrees(np.arctan2(b,a))%360; c=np.hypot(a,b); return {'haut':h,'haar':hr,'blau':k&(hu>200)&(hu<300)&(c>7),'gelb':k&(hu>60)&(hu<98)&(c>28)}
_ref={}
def hell(v): m=np.median(v[:,0]); return np.median(v[v[:,0]>=m],0).astype(float)
def umton(fig,grp,g,m):
    """Haut, Haar, Jeans, Shirt auf die Farbwerte der Originalfiguren ziehen (Median je Klasse: Helligkeit, Buntheit, Farbwinkel)"""
    if fig not in _ref:
        t=open(f'out/{fig}_{REF[fig]}.svg').read(); vb=vb_of(t); r=rast(t,[vb[0],vb[1],vb[0]+vb[2],vb[1]+vb[3]],.7); L=cv2.cvtColor(r[...,:3],cv2.COLOR_BGR2LAB); _ref[fig]={k:hell(L[q&(r[...,3]>200)&(L[...,0]>60)]) if (q&(r[...,3]>200)).sum()>800 else None for k,q in klassen(fig,L).items()}
    L=cv2.cvtColor(g,cv2.COLOR_BGR2LAB); neu={k:hell(L[q&m&(L[...,0]>60)]) if (q&m).sum()>800 else None for k,q in klassen(fig,L).items()}
    pol=lambda v:(v[0],np.hypot(v[1]-128,v[2]-128),np.arctan2(v[2]-128,v[1]-128))
    def f(z):
        c=cv2.cvtColor(np.uint8([[hx(z[1])]]),cv2.COLOR_BGR2LAB); K=[k for k,q in klassen(fig,c).items() if q[0,0]]
        if not K or neu[K[0]] is None or _ref[fig][K[0]] is None: return z[0]
        o,n=pol(_ref[fig][K[0]]),pol(neu[K[0]]); v=pol(c[0,0].astype(float)); l=v[0]*o[0]/n[0] if v[0]<=n[0] else o[0]+(v[0]-n[0])*.9; ch=v[1]*min(1.7,o[1]/n[1]); h=v[2]+(o[2]-n[2]); q=np.uint8([[np.clip([l,128+ch*np.cos(h),128+ch*np.sin(h)],0,255)]]); b=cv2.cvtColor(q,cv2.COLOR_LAB2BGR)[0,0]; return 'fill="#%02x%02x%02x"'%tuple(int(a) for a in b[::-1])
    return re.sub(r'fill="#([0-9A-Fa-f]{6})"',f,grp)
if __name__=='__main__':
    for n in sys.argv[1:] or B:
        t0=time.time(); t,k=koerper(n); open(f'{ND}{n}_koerper.svg','w').write(t); print(n,k,len(t)//1024,'KB',round(time.time()-t0),'s',flush=True)
