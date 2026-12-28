import sys; from neu import *
# neue Pose: (Koerper, Spender, Optionen, spiegeln des Koerpers)
Z={'gitarrist':{'neu_front_ohne':('g2_front','stand_gitarre',dict(dy=30),0),'neu_profil_links_ohne':('g2_profil','stand_frontal_ohne',dict(dy=12),0),'neu_profil_rechts_ohne':('g2_profil','stand_locker_ohne',dict(dy=42),1),'neu_ruecken_ohne':('g2_rueck',None,{},0)},
'bassistin':{'neu_front_ohne':('b2_front','huefte_ohne',dict(nohaut=True,dy=8),0),'neu_profil_links_ohne':('b2_profil','arme_unten_ohne',{},0),'neu_profil_rechts_ohne':('b2_profil','verschraenkt_ohne',dict(spiegel=True),1),'neu_ruecken_ohne':('b2_rueck',None,{},0)},
'schlagzeuger':{'neu_front_ohne':('d2_front','verschraenkt_frontal_ohne',dict(dy=22),0),'neu_profil_links_ohne':('d2_profil','verschraenkt_dreiviertel_ohne',dict(dy=52),0),'neu_profil_rechts_ohne':('d2_profil','verschraenkt_kette_ohne',dict(spiegel=True,dy=70),1),'neu_ruecken_ohne':('d2_rueck',None,{},0)},
'saengerin':{'neu_front_ohne':('j2_front','huefte_ohne',{},0),'neu_profil_links_ohne':('j2_profil','mikro_ruhig',dict(spiegel=True),0),'neu_profil_rechts_ohne':('j2_profil','arme_unten_ohne',{},1),'neu_ruecken_ohne':('j2_rueck',None,{},0),'neu_ruecken_singend':('s1','buehne_mikro',{},0),'neu_ruecken_gitarre':('s2',None,{},0),'neu_profil_rechts_gitarre':('s3','mikro_ruhig',{},0),'neu_profil_links_gitarre':('s4','mikro_singend',dict(spiegel=True),0)}}
def spiegelsvg(t):
    """Koerperpfade in x spiegeln (Gruppe -> eine Gruppe mit Matrix)"""
    vb=vb_of(t); return t.replace('<g id="koerper" transform="',f'<g id="koerper" transform="matrix(-1 0 0 1 {vb[2]:g} 0) ')
def flach(t):
    """Gruppe koerper: Pfade direkt in svg-Koordinaten (nur translate/scale/matrix), fuer Farb- und Schnittroutinen"""
    m=re.search(r'<g id="koerper" transform="([^"]*)">(.*?)</g>',t,re.S); A=np.eye(3)
    for k,v in re.findall(r'(\w+)\(([^)]*)\)',m[1]):
        v=[float(a) for a in re.split(r'[ ,]+',v.strip())]; A=A@{'translate':lambda v:np.array([[1,0,v[0]],[0,1,v[1]],[0,0,1]]),'scale':lambda v:np.diag([v[0],v[0],1.]),'matrix':lambda v:np.array([[v[0],v[2],v[4]],[v[1],v[3],v[5]],[0,0,1]])}[k](v)
    def p(z):
        tr=re.search(r'translate\(([-\d.]+)[ ,]+([-\d.]+)\)',z[0]); dx,dy=(float(tr[1]),float(tr[2])) if tr else (0,0); d=re.search(r'\sd="([^"]*)"',z[0])[1]; f=re.search(r'fill="([^"]*)"',z[0])[1]
        n=iter(re.findall(r'-?\d*\.?\d+',d)); o=[]
        for c,a in re.findall(r'([MLCZ])([^MLCZ]*)',d):
            q=np.array([float(x) for x in re.findall(r'-?\d*\.?\d+',a)]).reshape(-1,2)
            if len(q): q=(np.c_[q+[dx,dy],np.ones(len(q))]@A.T)[:,:2]
            o.append(c+' '.join(f'{x:.1f} {y:.1f}' for x,y in q))
        return f'<path d="{"".join(o)}" fill="{f}"/>'
    return t[:m.start()]+re.sub(r'<path[^>]*/>',p,re.sub(r'(<path[^>]*[^/])></path>',r'\1/>',m[2]))+t[m.end():]
def setze(fig,n):
    k,sp,o,mi=Z[fig][n]; b=B[k]; t=open(f'{ND}{k}_koerper.svg').read(); W_=vb_of(t)[2]
    if mi: t=spiegelsvg(t)
    t=flach(t)
    if sp:
        h=[(b['hals'][0]-b['box'][0])*b['s'],(b['hals'][1]-b['box'][1])*b['s']]; h[0]=W_-h[0] if mi else h[0]; t,_=tausch(fig,None,sp,body=(t,h,None),**o)
    # Bildausschnitt auf den Inhalt setzen
    vb=vb_of(t); bx=[vb[0]-500,vb[1]-900,vb[0]+vb[2]+500,vb[1]+vb[3]+60]; a=rast(t,bx,.5)[...,3]>40; ys,xs=np.where(a); q=[int(bx[0]+xs.min()*2-20),int(bx[1]+ys.min()*2-20),int((xs.max()-xs.min())*2+42),int((ys.max()-ys.min())*2+42)]
    return re.sub(r'viewBox="[^"]*"','viewBox="%d %d %d %d" role="img"'%tuple(q),t,count=1).replace('<g',f'<title>{fig}_{n}</title><g',1) if '<title>' not in t else t
if __name__=='__main__':
    for fig in sys.argv[1].split(','):
        for n in sys.argv[2:] or Z[fig]: t=setze(fig,n); open(f'out2/{fig}_{n}.svg','w').write(t); print(fig,n,len(t)//1024,vb_of(t),flush=True)
