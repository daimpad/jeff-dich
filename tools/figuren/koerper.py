"""Koerper: alter Kopf weg, verbindlicher Kopf im selben Massstab darauf; feste Palette"""
import sys; from kopfteil import *; from raster import gitter
G='/home/claude/work/set2/'; REGP=json.load(open('/home/claude/work/kopf/reg.json'))
PR=dict(jeans=['#4A6577','#3F6A87','#5B7A8C','#2F4552','#22323D'],shirt=['#D9C5A0','#CDB488','#E8DBBC'],rot=['#D8301F','#B02015','#8A1A12','#6a120c'],orange=['#E8842A','#C9601C','#a34a14'],holz=['#9A5C30','#6E3F20','#7a4a2a','#c08a4a','#4d2c18'],creme=['#EFE3C4','#D8CBA6','#fbf4e2'],metall=['#D9DDE0','#B4BABF','#8D949A'],schwarz=['#3A3F47','#2A2E35','#4b525c'],messing=['#E0B050','#C08A30','#97671d'],flamme=['#F28C1E','#e8741a'],flamme2=['#F8CB45','#f2b52e'],tinte=['#131211','#1c1a1a'])
HP={'saengerin':['#77BB3A','#4f9030','#37652a','#9ed45a'],'gitarrist':['#8A4FB0','#5C2F80','#a870c8','#45245f'],'bassistin':['#6DBB44','#3F8A35','#2d6a2c','#8fd35c'],'schlagzeuger':['#D93A1E','#A82312','#ec5a34','#7d1a0e']}
lab=lambda hx:cv2.cvtColor(np.uint8([[[int(hx[i:i+2],16) for i in(5,3,1)]]]),cv2.COLOR_BGR2LAB)[0,0].astype(np.float32)
def aehn(A,B):
    """Aehnlichkeitsabbildung A->B (kleinste Quadrate)"""
    A=np.array(A,float); B=np.array(B,float); a=A-A.mean(0); b=B-B.mean(0); d=(a**2).sum(); c=(a*b).sum()/d; s=(a[:,0]*b[:,1]-a[:,1]*b[:,0]).sum()/d; R=np.array([[c,-s],[s,c]]); t=B.mean(0)-R@A.mean(0); return np.array([[c,-s,t[0]],[s,c,t[1]],[0,0,1]])
mitte=lambda q:((q[0]+q[2])/2,(q[1]+q[3])/2)
def kopf_nach_svg(fig,pose,src):
    """verbindlicher Kopf (Einheiten) -> SVG-Koordinaten der alten Pose"""
    P=np.vstack([np.array(REGP[f'{fig}/{pose}']['M']),[0,0,1]]); K0=np.array([[1,0,BX[fig][0]-SH(fig)],[0,1,BX[fig][1]],[0,0,1]],float)
    if src=='Band': Q=np.eye(3)
    elif f'{fig}/{src}' in REG and src!='i8ga6x': Q=np.vstack([np.array(REG[f'{fig}/{src}']['M']),[0,0,1]])
    else: Q=aehn([mitte(q) for q in MB[(fig,'Band')][:3]],[mitte(q) for q in MB[(fig,src)][:3]])
    return np.linalg.inv(P)@Q@K0
def laden(fn,z):
    subprocess.run(['rsvg-convert','--unlimited','-z',f'{z:.5f}',fn,'-o',f'/tmp/k{os.getpid()}.png'],check=True); im=cv2.imread(f'/tmp/k{os.getpid()}.png',-1); a=im[...,3:]/255.; vb=list(map(float,re.search(r'viewBox="([^"]+)"',open(fn).read(3000))[1].split())); return (im[...,:3]*a+255*(1-a)).astype(np.uint8),im[...,3]>127,vb
def instr(fig,g,mats,s):
    """naechste Farbe unter den erlaubten Materialien"""
    L=cv2.cvtColor(cv2.bilateralFilter(g,9,25,4*s),cv2.COLOR_BGR2LAB).astype(np.float32); P=[];n=[]
    for k in mats:
        for hx in(HP[fig] if k=='haut' else PR[k]): P.append(lab(hx)); n.append(NR.get(k,0))
    P=np.array(P); W=np.array([.75,1.25,1.25],np.float32); bi=None
    for i,p in enumerate(P):
        d=(((L-p)*W)**2).sum(2)
        if bi is None: bi=d; ix=np.zeros(d.shape,np.uint8)
        else: m=d<bi; bi[m]=d[m]; ix[m]=i
    return np.array(n,np.uint8)[ix]
def kopfmasken(fig,name='neutral'):
    z=np.load(f'kopf/{fig}_{name}.npz'); L=z['L']; return L,np.unpackbits(z['I'])[:L.size].reshape(L.shape)>0
KO={}; EX={}; NACKEN={'saengerin':(300,265),'gitarrist':(285,305),'bassistin':(222,455),'schlagzeuger':(275,300)}
def instr_lage(c): # Instrument im Rahmen der Pose
    n,M=c['instrument'][:2]; return np.vstack([np.array(M,float),[0,0,1]]) if len(M)==2 else np.array(M,float)
def instr_maske(n,M,form,s):
    import instrumente as IN
    m=np.zeros(form,np.uint8); svg=f'<svg xmlns="http://www.w3.org/2000/svg" width="{form[1]}" height="{form[0]}" viewBox="0 0 {form[1]/s} {form[0]/s}"><g transform="matrix({M[0,0]} {M[1,0]} {M[0,1]} {M[1,1]} {M[0,2]} {M[1,2]})">{getattr(IN,n)()}</g></svg>'; open(f'/tmp/i{os.getpid()}.svg','w').write(svg); subprocess.run(['rsvg-convert',f'/tmp/i{os.getpid()}.svg','-o',f'/tmp/i{os.getpid()}.png'],check=True); return cv2.imread(f'/tmp/i{os.getpid()}.png',-1)[...,3]>100
def skal(fig,TU,f): # Kopfgroesse um den Nacken anpassen
    x,y=NACKEN[fig]; return TU@np.array([[f,0,x*(1-f)],[0,f,y*(1-f)],[0,0,1]])
def kontur(L,I,s,ex=None): # geschlossene Umrisslinie an jeder Aussenkante
    A=L>0; B=gross(weich(A,1.0*s),60*s*s); L[~B]=0; neu=B&(L==0)
    if neu.any(): v=[m for m in range(1,len(NAME)) if (L==m).any()]; t=naechste([L==m for m in v],neu); L[neu]=np.array(v,np.uint8)[t[neu]]
    I=I&B; I|=B&~ero(B,3.0*s)
    # vereinzelte kurze Striche auf Hose und Leder weglassen
    n,lb,st,_=cv2.connectedComponentsWithStats(I.astype(np.uint8),connectivity=8); ant=np.bincount(lb[L==5],minlength=n)
    for i in range(1,n):
        if st[i,4]<330*s*s and max(st[i,2],st[i,3])<46*s and ant[i]>.9*st[i,4]: I[lb==i]=False
    if ex is not None: # Reste der alten Instrumentfarben
        rest=np.isin(L,[NR[x] for x in('rot','creme','holz','orange')]); L[rest]=5
    return I
def putz(L,I,s): # winzige Farbinseln in den Linien verschwinden
    for k in(1,3,4,5,6):
        n,lb,st,_=cv2.connectedComponentsWithStats(((L==k)&~I).astype(np.uint8),connectivity=4); kl=np.isin(lb,[i for i in range(1,n) if st[i,4]<38*s*s])
        if kl.any(): u=dil(kl,1.2*s)&~kl; n2,l2,s2,_=cv2.connectedComponentsWithStats(kl.astype(np.uint8),connectivity=4); I=I|kl
    return I
def koerper(fig,mot,s=3):
    """-> Etiketten, Linien, Kopfabbildung (Einheiten -> Einheiten), Versatz"""
    c=KO[(fig,mot)]
    if 'svg' in c or 'png' in c:
        T=kopf_nach_svg(fig,c['svg'],c['src']) if 'T' not in c else np.array(c['T'],float); T[:2,:2]*=c.get('kf',1); T[:2,2]+=0 if 'kf' not in c else -(c['kf']-1)*(T[:2,:2]/c['kf']@np.array(NACKEN[fig],float)); k=np.hypot(T[0,0],T[1,0]); g,A,vb=laden(G+f"{fig}/svg/{c['svg']}.svg",s/k); TU=np.diag([1/k,1/k,1])@np.array([[1,0,-vb[0]],[0,1,-vb[1]],[0,0,1]])@T
        fn=f'srk_{fig}_{mot}'
        if os.path.exists(fn+'.json') and not c.get('nursvg'): # scharf gerechnetes Original im selben Rahmen, Umriss aus der alten Vektorpose
            j=json.load(open(fn+'.json')); P=np.vstack([np.array(REGP[f"{fig}/{c['svg']}"]['M']),[0,0,1]]); Q=np.array([[j['r'],0,-j['x0']*j['r']],[0,j['r'],-j['y0']*j['r']],[0,0,1]])@P@np.array([[k/s,0,vb[0]],[0,k/s,vb[1]],[0,0,1]]); gs=cv2.warpAffine(cv2.imread(fn+'.png'),Q[:2],(g.shape[1],g.shape[0]),flags=cv2.INTER_AREA|cv2.WARP_INVERSE_MAP,borderValue=(255,255,255)); sv=g.copy(); g=np.where(A[...,None],gs,255).astype(np.uint8)
            for v,n,p in c.get('regeln',[]):
                if v=='aus_svg': q=poly(A.shape,p,s,(20,20)); g[q]=sv[q]
    if 'dT' in c: a,dx,dy=c['dT']; w=np.radians(a); px,py=(TU@[260,250,1])[:2]; TU=np.array([[1,0,px+dx],[0,1,py+dy],[0,0,1]])@np.array([[np.cos(w),-np.sin(w),0],[np.sin(w),np.cos(w),0],[0,0,1]])@np.array([[1,0,-px],[0,1,-py],[0,0,1]])@TU
    if 'ks' in c: TU=skal(fig,TU,c['ks'])
    r=60; g=cv2.copyMakeBorder(g,r,r,r,r,cv2.BORDER_CONSTANT,value=(255,255,255)); A=cv2.copyMakeBorder(A.astype(np.uint8),r,r,r,r,cv2.BORDER_CONSTANT)>0; TU=np.array([[1,0,r/s],[0,1,r/s],[0,0,1]])@TU
    A=gross(auf(A,1*s) if c.get('oeffnen') else A,300*s*s); h,w=A.shape
    regeln=[(v,n,p) for v,n,p in c.get('regeln',[]) if v not in('instr','weg','aus_svg','altkopf','bleibt')]
    for v,n,p in c.get('regeln',[]):
        if v=='weg': A&=~poly(A.shape,p,s)
    L,I=karte(fig,g,A,s,(),c.get('unten'),regeln,ink=(150,9))
    for v,n,p in c.get('regeln',[]):
        if v=='instr':
            q=instr(fig,g,n.split('+'),s); P=poly(A.shape,p,s)&A; ti=P&(q==0); M=[(q==NR[k])&P for k in n.split('+') if k!='tinte']; M=[gross(auf(m,.6*s),60*s*s) for m in M]; t=naechste(M,P); nm=np.array([NR[k] for k in n.split('+') if k!='tinte'],np.uint8); st=np.stack([cv2.GaussianBlur((t==j).astype(np.float32),(0,0),1.2*s) for j in range(len(nm))]).argmax(0); L[P]=nm[st][P]
            kl=np.zeros_like(P); I=(I&~P)|(gross(ti,40*s*s)); rand=A&~ero(A,2.4*s); I|=rand&P
    if 'stiefel' in c: # Zeichnung im dunklen Leder: Verhaeltnis zur Umgebung statt fester Schwelle
        l=cv2.cvtColor(cv2.bilateralFilter(g,9,20,9),cv2.COLOR_BGR2LAB)[...,0].astype(np.float32); hm=cv2.GaussianBlur(cv2.dilate(l,el(5*s)),(0,0),1.5*s); d=(l<.55*hm)&(hm-l>13)&(L==5); d[:int(c['stiefel']*s)]=False; d&=~auf(d,6*s); d=gross(auf(weich(d,.5*s),.6*s),70*s*s); I|=d&ero(A,1)
    HAND=None
    if 'instrument' in c:
        M=instr_lage(c); GM=instr_maske(c['instrument'][0],M,A.shape,s); hp,arm=c['instrument'][2:4]; koerp=[k for k in('haut','schwarz','jeans','shirt','top') if k in HP or k in PR or k=='haut']
        for p in hp+arm:
            q=instr(fig,g,['haut','schwarz','metall','tinte'],s); P=poly(A.shape,p,s)&A; ti=P&(q==0); W=[(q==NR[k])&P for k in('haut','schwarz','metall')]; W=[gross(auf(m,.6*s),60*s*s) for m in W]; W[0]=np.zeros_like(P) if (p in arm and c['instrument'][0]=='mikro') else W[0]; W[1]=W[1] if p in arm else np.zeros_like(P); W[2]=W[2] if p in arm else np.zeros_like(P); W[1]=W[1] if any(w.any() for w in W) else P; t=naechste(W,P); L[P]=np.array([1,5,NR['metall']],np.uint8)[t][P]; I=(I&~P)|gross(ti,40*s*s)
        HAND=np.zeros(A.shape,bool)
        for p in hp: P=poly(A.shape,p,s)&A; hh=gross((L==1)&~I&P,60*s*s); HAND|=P&(hh|(I&dil(hh,3.4*s)))
        for p in arm: HAND|=poly(A.shape,p,s)&A
        HAND=zu(HAND,1.2*s)&A; zone=dil(GM,30*s)|(poly(A.shape,c['instrument'][4],s) if len(c['instrument'])>4 else False)
        fremd=zone&~HAND&(GM|dil(np.isin(L,[NR[k] for k in('rot','creme','holz','orange','messing','flamme')]),3.2*s)); b=[m for m in(1,3,4,5,6) if (L==m).any()]; ok=[gross((L==m)&~fremd&~HAND&A,250*s*s) for m in b]; t=naechste(ok,fremd); L[fremd]=np.array(b,np.uint8)[t][fremd]; I&=~fremd
        aus=fremd&~GM; Kern=gross(auf(A&~fremd,1*s),3000*s*s); weg=(aus|(A&~Kern&~GM&~HAND&~dil(Kern,3*s)))&~zu(Kern|GM,26*s); A&=~weg; L[weg]=0; frei=ero(GM,7*s)&~zu(Kern|HAND,45*s)&~HAND; A&=~frei; L[frei]=0; I&=~(weg|frei); A=A&~(gross(A,1)&~gross(A,500*s*s)); L[~A]=0; I|=A&~ero(A,2.4*s)
        HL=np.where(HAND,L,0).astype(np.uint8); HI=(I&HAND)|(HAND&~ero(HAND,2.2*s)&dil(GM,2*s)); EX[(fig,mot)]=(HL,HI,c['instrument'][0],M)
    for v,n,p in c.get('nach',[]):
        P=poly(A.shape,p if v!='strich' else [(0,0),(1,0),(0,1)],s)
        if v=='strich': q=np.zeros(A.shape,np.uint8); cv2.polylines(q,[np.int32([(x*s,y*s) for x,y in p])],False,1,int(round(n*s)),cv2.LINE_8); I|=(q>0)&A
        elif v=='linie': I&=~P
        elif v=='ohneniete': mm=(L==NR['metall'])&P; L[mm]=5; I&=~(dil(mm,5*s)&P)
        elif v=='gurt': # Lederriemen mit zwei Kanten
            L[P&A]=NR[n]; I&=~P; q=np.zeros(A.shape,np.uint8); z=np.int32([(x*s,y*s) for x,y in p]); cv2.polylines(q,[z],True,1,int(2.8*s)); I|=(q>0)&A
        elif v=='gitter': # Mikrofonkorb: runder Umriss mit drei Gitterlinien
            q=np.zeros(A.shape,np.uint8); pp=np.array(p); c0=pp.mean(0); rx,ry=(pp[:,0].max()-pp[:,0].min())/2,(pp[:,1].max()-pp[:,1].min())/2; cv2.polylines(q,[np.int32(pp*s)],True,1,int(5*s))
            for k in(-.45,0,.45): cv2.polylines(q,[np.int32([((c0[0]+rx*(k+.28*np.sin(t)))*s,(c0[1]+ry*np.cos(t))*s) for t in np.linspace(0,np.pi,20)])],False,1,int(1.6*s)); cv2.polylines(q,[np.int32([((c0[0]+rx*np.cos(t))*s,(c0[1]+ry*(k+.28*np.sin(t)))*s) for t in np.linspace(0,np.pi,20)])],False,1,int(1.6*s))
            I|=(q>0)&dil(P,2.5*s)
        elif v=='fuell': L[P]=NR[n]; I&=~P; A|=P
        else:
            for m in(NAME[1:] if v=='*' else v.split('+')): L[(L==NR[m])&P]=NR[n]
    if c.get('ruecken'): return L,I,None,g
    Lb,Ib=kopf_ab(fig,L,I,TU,c,s)
    for p in c.get('ende',[]): q=poly(Lb.shape,p,s); Lb[q]=0; Ib&=~q; AA=Lb>0; AA=gross(AA,900*s*s); Lb[~AA]=0; Ib=(Ib&AA)|(AA&~ero(AA,3*s)&dil(q,4*s))
    return Lb,Ib,TU,g
def kopf_ab(fig,L,I,TU,c,s):
    A=L>0; h,w=L.shape
    # alten Kopf entfernen
    KM,_=kopfmasken(fig); hk=cv2.warpAffine((KM>0).astype(np.uint8),np.array([[1,0,0],[0,1,0]],float)@np.diag([s,s,1])@TU@np.diag([1/3,1/3,1]),(w,h),flags=cv2.INTER_NEAREST)>0; hf=cv2.warpAffine(poly(KM.shape,KF[fig],3).astype(np.uint8),np.array([[1,0,0],[0,1,0]],float)@np.diag([s,s,1])@TU@np.diag([1/3,1/3,1]),(w,h),flags=cv2.INTER_NEAREST)>0
    haar=L==2; R=dil(haar,3.5*s)&(I|haar)|dil(hf,3*s)|haar|(hk&dil(hf,20*s)); 
    for v,n,p in c.get('regeln',[]):
        if v=='altkopf': R|=poly(A.shape,p,s)
        if v=='bleibt': R&=~poly(A.shape,p,s)
    Lb=L.copy(); Lb[R]=0; Ib=I&~R; rest=gross((Lb>0),600*s*s); Lb[~rest]=0
    fuell=(zu(rest,22*s)|(dil(rest,9*s)&dil(hk,5*s)))&(R|hk)&~rest; stuetz=dil(rest,30*s)&ero(hk,5*s); fuell|=stuetz&~rest
    ges=hk|rest|fuell; spalt=zu(ges,6*s)&~ges&dil(hk,7*s)&dil(rest|fuell,7*s); fuell|=spalt; ges|=spalt; n,lb,st,_=cv2.connectedComponentsWithStats((~ges).astype(np.uint8),connectivity=4); nah=dil(hf,26*s)
    for i in range(1,n):
        if st[i,4]<c.get('loch',420)*s*s:
            o=lb==i
            if (o&nah).any(): fuell|=o|(dil(o,3*s)&~rest)
    if fig=='bassistin': # neben dem Hals bleibt nichts vom alten Haarschatten stehen
        q=poly(KM.shape,[(90,330),(380,330),(380,447),(278,449),(264,440),(262,380),(200,415),(197,446),(188,455),(90,455)],3); z=cv2.warpAffine(q.astype(np.uint8),np.array([[1,0,0],[0,1,0]],float)@np.diag([s,s,1])@TU@np.diag([1/3,1/3,1]),(w,h),flags=cv2.INTER_NEAREST)>0
        for v,n,p in c.get('regeln',[]):
            if v=='bleibt': z&=~poly(A.shape,p,s)
        Lb[z]=0; Ib&=~z; fuell&=~z; rest&=~z
    mats=[m for m in(1,3,4,5,6) if (Lb==m).any()]; t=naechste([gross(Lb==m,300*s*s) for m in mats],fuell); Lb[fuell]=np.array(mats,np.uint8)[t[fuell]]; Ab=Lb>0
    Ib=(Ib&Ab)|(Ab&~ero(Ab,2.4*s)&dil(fuell,2*s)); return Lb,Ib
def motiv(fig,mot,mimik='neutral',s=3):
    L,I,TU,g=koerper(fig,mot); I=kontur(L,I,s,EX.get((fig,mot))); I=putz(L,I,s); d=f'<g id="koerper">{ebenen(fig,L,I,s)}</g>'; h,w=L.shape
    if (fig,mot) in EX:
        import instrumente as IN
        HL,HI,n,M=EX[(fig,mot)]; mx=" ".join(f"{v:.4f}" for v in(M[0,0],M[1,0],M[0,1],M[1,1],M[0,2],M[1,2])); hd=ebenen(fig,HL,putz(HL,HI,s),s,maske=True).replace('id="','id="hand-'); d+=f'<g id="instrument" transform="matrix({mx})">{getattr(IN,n)()}</g><g id="hand">{hd}</g>'
    if TU is not None: k=open(f'kopf/{fig}_{mimik}.svg').read(); k=k[k.index('>')+1:k.rindex('</svg>')].replace('id="','id="kopf-'); d+=f'<g id="kopf" transform="matrix({" ".join(f"{v:.4f}" for v in(TU[0,0],TU[1,0],TU[0,1],TU[1,1],TU[0,2],TU[1,2]))})">{k}</g>'
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w/s:.0f} {h/s:.0f}">{d}</svg>',g
