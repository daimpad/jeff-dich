import sys,json; from rigbild import lade,farbbild; from karte import *; from rigplan import P
s=3; U=lambda v:int(round(v*s))
def halb(form,p,n,off=0):
    """Halbebene: Punkte mit (x-p)*n <= off"""
    yy,xx=np.mgrid[:form[0],:form[1]].astype(np.float32); return (xx/s-p[0])*n[0]+(yy/s-p[1])*n[1]<=off
def einheit(a,b): v=np.subtract(b,a).astype(float); return v/np.hypot(*v)
def groesste(m):
    n,l,st,_=cv2.connectedComponentsWithStats(m.astype(np.uint8),connectivity=8); return l==1+st[1:,4].argmax() if n>1 else m
def sehne(M,p,n):
    """Mittelpunkt und halbe Breite der Gliedmasse quer durch p"""
    r=[]
    for vz in(1,-1):
        t=0
        while t<200:
            x,y=int((p[0]+vz*n[0]*t)*s),int((p[1]+vz*n[1]*t)*s)
            if not(0<=y<M.shape[0] and 0<=x<M.shape[1]) or not M[y,x]: break
            t+=.33
        r.append(t)
    return (p[0]+n[0]*(r[0]-r[1])/2,p[1]+n[1]*(r[0]-r[1])/2),(r[0]+r[1])/2
def ring(R,b=3.2): return R&~ero(R,b*s)
def svgteil(fig,L,I,M):
    """Teil ausschneiden und als Ebenen ausgeben"""
    M=groesste(M); ys,xs=np.where(M); y0,y1,x0,x1=max(0,ys.min()-6),ys.max()+7,max(0,xs.min()-6),xs.max()+7; l=np.where(M,L,0)[y0:y1,x0:x1].astype(np.uint8); i=gross(I&M,12*s*s)[y0:y1,x0:x1]; t=ebenen(fig,l,i,s,x0/s,y0/s,maske=True); return re.sub(r' id="[^"]+"','',t)
def zerlege(fig,v):
    c=P[(fig,v)]; L,I=lade(fig,v); L=L.copy(); A=L>0; A=groesste(A); L[~A]=0; I=I&A; form=A.shape; T={}; J={}
    for p in c.get('ohnekette',[]): q=poly(form,p,s)&A; L[q&(L!=NR['haut'])]=5; I&=~(q&ero(A,3.4*s))
    lab=lambda ks:np.isin(L,[NR[k] for k in ks])
    armlab=['haut']+(['shirt'] if fig=='saengerin' else [])
    def glied(z,ks,band=None):
        m=poly(form,z,s)&lab(ks)
        if band is not None: b=poly(form,band,s)&A; L[b&lab(['haut']) if fig=='schlagzeuger' and v=='seite' else np.zeros(form,bool)]=5; m|=b&lab(['schwarz','metall','haut'])
        return groesste(zu(m,1.5*s)&A)
    schlank=lambda m:groesste(zu(m&dil(m&~I,4.2*s),1.5*s)&A)
    if v=='seite': schlank_=schlank; schlank=lambda m:groesste(auf(schlank_(m),5.5*s))
    seite=v=='seite'
    arm=glied(c['arm'],armlab,c['band']); alle=arm.copy()
    if not seite: z2=[(2*c['cx']-x,y) for x,y in c['arm']]; b2=[(2*c['cx']-x,y) for x,y in c['band']]; arm2=glied(z2,armlab,b2); alle|=arm2
    # Bein
    (xi,yi),(xa,ya)=c['schnitt']; n=einheit((xi,yi),(xa,ya)); nn=(-n[1],n[0]) if not seite else (-n[1],n[0]); 
    if nn[1]<0: nn=(-nn[0],-nn[1])
    unten=~halb(form,(xi,yi),nn)
    mehr=~halb(form,(xi,yi),nn,-c.get('ueber',12))
    if seite: unter_arm=alle&poly(form,c['bein'],s); L_=L.copy(); L_[unter_arm]=5; bein=poly(form,c['bein'],s)&(L_>0)&mehr&np.isin(L_,[1,5,NR['metall']]); 
    else:
        L_=L; bein=A&~alle&mehr&halb(form,(c['cx'],0),(1,0))&np.isin(L,[1,5,NR['metall']]); m2=(2*c['cx']); nn2=(-nn[0],nn[1]); unten2=~halb(form,(xi,yi),nn2); bein2=A&~alle&unten2&~halb(form,(c['cx'],0),(1,0)); bein=groesste(bein); yy,xx=np.mgrid[:form[0],:form[1]].astype(np.float32); nahe=np.hypot(xx/s-xi,yy/s-yi)<48; bein=np.where(nahe,auf(bein,17*s),bein)
    # Kopf
    k=c.get('kopf'); kopf=np.zeros(form,bool)
    if k: kopf=poly(form,k['zone'],s)&lab(k['lab'])&~alle if not seite else poly(form,k['zone'],s)&lab(k['lab'])&~arm; kopf=groesste(zu(kopf,1.5*s)&A)
    # Rumpf
    R=A&~alle&~kopf
    if seite: R&=~unten
    else: R&=~((bein&unten)|bein2)
    Lr=np.where(R,L,0).astype(np.uint8); Ir=I&R
    if k:
        for mat,p in k['fuell']: q=poly(form,p,s)&(Lr==0)&(kopf|~A); Lr[q]=NR[mat]
    if c.get('hals'):
        x0,x1,y0,yb=c['hals']; ob=np.zeros(form,bool); ob[:U(yb)]=True; nk=poly(form,[(x0,yb+2),(x0+3,y0),(x1-3,y0),(x1,yb+2)],s); schulter=ob&~nk&lab(['haut']); Ir&=~(nk&ob); Lr[schulter]=0; weg=np.zeros(form,bool); weg[:U(yb-9)]=True; weg&=~nk&(np.abs(np.arange(form[1])[None,:]/s-(x0+x1)/2)<(x1-x0)*1.15); Lr[weg]=0; Lr[nk&(Lr!=1)&ob]=1
    if seite: # verdeckte Flaeche unter dem Arm zeilenweise nach vorn fortsetzen
        voll=np.zeros(form,bool); reste=(Lr==1)&poly(form,[(c['s'][0]+4,c['s'][1]-70),(form[1]/s,c['s'][1]-70),(form[1]/s,form[0]/s),(c['s'][0]+4,form[0]/s)],s); Lr[reste]=NR[c.get('ruecken','schwarz')]
        for y in np.where(arm.any(1))[0]:
            if unten[y].all(): break
            z=Lr[y]; a=arm[y]&~unten[y]; xs=np.where(a)[0]
            if not len(xs): continue
            li=np.where((z[:xs[0]]>0))[0]; re_=np.where(z[xs[-1]+1:]>0)[0]
            if not len(li): continue
            cand=z[li][-90:]; cand=cand[np.isin(cand,[3,4,5,6])]
            if not len(cand): cand=z[li][np.isin(z[li],[3,4,5,6])]
            w=np.bincount(cand).argmax() if len(cand) else 5
            if len(re_): a=a.copy(); a[xs[0]:xs[-1]+1+re_[0]]=True; a&=~(z>0)
            z[a]=w; voll[y]|=a
        if fig=='saengerin': q=(Lr==NR['shirt'])&dil(arm,10*s); q[U(545):]=False; Lr[q]=NR['jeans']
        Lr=np.where(auf(zu(Lr>0,2*s),4*s),Lr,0).astype(np.uint8)
    M=Lr>0; M=groesste(weich(M,1.2*s)); neu=M&(Lr==0)
    if neu.any(): vv=[m for m in range(1,len(NAME)) if (Lr==m).any()]; t=naechste([Lr==m for m in vv],neu); Lr[neu]=np.array(vv,np.uint8)[t[neu]]
    # Linien an der Grenze zu Arm und Kopf gehoeren auch zum Rumpf
    grenz=I&(alle|kopf)&dil(R,3.4*s); 
    if seite: ab=np.zeros(form,bool); ab[U(c['s'][1]+c.get('loch',70)):]=True; grenz&=dil(R,2.2*s)&~(ab&dil(arm,5*s)); Ir&=~(ab&dil(arm,4.6*s)); x_=np.where(voll|dil(voll,3*s),Lr,0).astype(np.uint8); k_=np.ones((3,1),np.uint8); y_=np.where(x_==0,99,x_).astype(np.uint8); g_=(cv2.dilate(x_,k_)!=cv2.erode(y_,k_))&(x_>0)&voll&(cv2.erode(y_,k_)<99); g_=gross(g_,20); Ir|=dil(g_,1.5*s)&(Lr>0)&(dil(voll,2*s))
    zus=grenz&~M; M=M|zus; Lr[zus]=5; Ir=(Ir&M)|zus; u=~M if not seite else ~M; rg=ring(M)
    schn=(unten if seite else (unten|unten2)); rg&=~dil(schn,3.4*s) if not seite else ~dil(schn,3.6*s); 
    if seite: rg|=M&~ero(M|unten,3.2*s)
    else: rg|=M&~ero(M|bein|bein2,3.2*s)
    if fig=='bassistin' and not seite: # Haut geht ohne Linie in den Arm ueber
        ob_=np.zeros(form,bool); ob_[:U(c['s'][1]-8)]=True; hh=ob_&dil(alle&(L==1),3.8*s)&(cv2.GaussianBlur((L==1).astype(np.float32),(0,0),3*s)>.42)&dil(alle,3.8*s); rg&=~hh; Ir&=~hh; Lr[hh&M]=1
    Ir|=rg; T['rumpf']=dict(svg=svgteil(fig,Lr,Ir,M))
    if not seite: # Zwickel hinter den Beinen, damit im Schritt keine Luecke entsteht
        yc=yi; w0=c['h'][0]; cx_=c['cx']; q=[(w0,yc-70),(2*cx_-w0,yc-70),(cx_+34,yc-6),(cx_+16,yc+12),(cx_,yc+17),(cx_-16,yc+12),(cx_-34,yc-6)]; T['schritt']=dict(svg=f'<path d="M'+'L'.join(f'{x:.0f} {y:.0f}' for x,y in q)+f'Z" fill="{farbe(fig,"schwarz")}" stroke="{TINTE}" stroke-width="7" stroke-linejoin="round"/>')
    if c.get('mund'): J['mund']=c['mund']
    if k: K=weich(kopf,1.2*s)&dil(kopf,1); Ik=(I&K)|ring(K,2.8); T['kopf']=dict(svg=svgteil(fig,L,Ik,K)); J['nacken']=k['n']
    # Arm
    def kette(M,Lq,Iq,gel,namen,farben,ueber=2.5,weg=None,b=3.2,r0=None,offen=None,rund=0):
        G=weich(M,1.6*s); nz=G&(Lq==0)
        if nz.any(): t=naechste([Lq==m for m in(1,5)],nz); Lq=Lq.copy(); Lq[nz]=np.array([1,5],np.uint8)[t[nz]]
        if weg is not None: Iq=Iq&~weg
        rg=ring(G,b)
        if offen is not None: rg&=~offen; Iq=Iq&~offen
        Iq=(Iq&G)|rg; pts=[]; rad=[]
        for i,p in enumerate(gel):
            d=einheit(gel[max(0,i-1)],gel[min(len(gel)-1,i+1)]); q,r=sehne(G,p,(-d[1],d[0])); 
            if i==0: q=p; r=r0 or r-(4 if namen[0]=='schenkel' else 0)
            if i==2 and c.get('rw') and namen[0]=='oberarm': r=min(r,c['rw'])
            pts.append(q); rad.append(r)
        for i,nm in enumerate(namen):
            m=G.copy()
            if i>0: d=einheit(pts[i-1],pts[i+1] if i+1<len(pts) else pts[i]); m&=~halb(form,pts[i],d,-ueber)
            if i+1<len(pts): d=einheit(pts[i],pts[i+2] if i+2<len(pts) else pts[i+1]); m&=halb(form,pts[i+1],d,ueber)
            kr=[]
            if farben[i][0]: kr.append((*np.round(pts[i],1).tolist(),round(rad[i]-.2,1),farbe(fig,farben[i][0])))
            if i+1<len(pts) and farben[i][1]: kr.append((*np.round(pts[i+1],1).tolist(),round(rad[i+1]-.2,1),farbe(fig,farben[i][1])))
            T[nm]=dict(svg=svgteil(fig,Lq,Iq,m),kreise=kr)
            if nm=='oberarm': # Fassung mit runder Schulter fuer gehobene und nach innen gedrehte Arme
                d=einheit(pts[0],pts[1]); r_=max(rad[0],rund); yy,xx=np.mgrid[:form[0],:form[1]].astype(np.float32); kreis_=np.hypot(xx/s-pts[0][0],yy/s-pts[0][1])<=r_; m2=m&(~halb(form,pts[0],d,r_*.35)|kreis_); m2=weich(groesste(m2|(kreis_&dil(m,4*s))),1.5*s); L2=Lq.copy(); L2[m2&(L2==0)]=NR[farben[0][2]]; L2[m2&~np.isin(L2,[1,4])]=NR[farben[0][2]]; I2=(Iq&m2&~dil(halb(form,pts[0],d,r_*.5),1))|(ring(m2,b)&~dil(~halb(form,pts[1],d,-3),2)); T['oberarm_rund']=dict(svg=svgteil(fig,L2,I2,m2),kreise=kr)
        return np.round(pts,1).tolist(),np.round(rad,1).tolist()
    ol=armlab[-1]; J['arm'],ra=kette(schlank(arm),L,I,[c['s'],c['e'],c['w']],['oberarm','unterarm','hand'],[(None if seite else ol,'haut',ol),('haut',None),('haut',None)],weg=dil(A&~alle,4.2*s) if not seite else dil(A&~arm&~kopf,2.4*s),rund=c.get('rund',0))
    J['armr']=ra
    J['bein'],J['beinr']=kette(bein,L_,I&(L_==L)&~dil(unter_arm,4.4*s) if seite else I,[c['h'],c['k'],c['a']],['schenkel','wade','fuss'],[('schwarz','schwarz'),('schwarz','schwarz'),('schwarz',None)],weg=dil(poly(form,Q0(c,form),s)&~poly(form,c['bein'],s),2*s) if seite else None,r0=c.get('rh'),offen=(dil(~unten,4.2*s)|~mehr)&~(ring(A)&mehr if 'ueber' in c else np.zeros(form,bool)))
    ys,xs=np.where(A); J['huefte']=[round(float(xa+14),1),round(float(ya-26),1)] if not seite else [round(c['h'][0],1),round(ya-60,1)]; J['boden']=round(float(ys.max()/s),1); J['cx']=c.get('cx',J['bein'][0][0]); J['kasten']=[round(float(q/s),1) for q in(xs.min(),ys.min(),xs.max(),ys.max())]
    return dict(teile=T,gelenke=J)
Q0=lambda c,form:[(0,min(p[1] for p in c['bein'])+60),(400,min(p[1] for p in c['bein'])+60),(400,form[0]/s),(0,form[0]/s)]
if __name__=='__main__':
    for f in sys.argv[1:] or('saengerin','gitarrist','bassistin','schlagzeuger'):
        o={v:zerlege(f,v) for v in('vorne','hinten','seite')}; json.dump(o,open(f'rig/{f}.json','w')); print(f,{v:{k:len(t['svg'])//1024 for k,t in o[v]['teile'].items()} for v in o}); print({v:(o[v]['gelenke']['armr'],o[v]['gelenke']['beinr']) for v in o})
