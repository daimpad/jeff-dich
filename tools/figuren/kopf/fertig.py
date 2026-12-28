"""Gruppen-Transformationen einrechnen, optimieren, ins Set schreiben, Animationsanker berechnen"""
import sys,glob; from neukopf import *; from mimik import T_; from merk import polys
SET='/home/claude/work/set2/'; FIG=['saengerin','gitarrist','bassistin','schlagzeuger']
NUM=r'-?\d*\.?\d+(?:e-?\d+)?'
def mtx(s):
    A=np.eye(3)
    for k,v in re.findall(r'(\w+)\(([^)]*)\)',s or ''):
        v=[float(a) for a in re.split(r'[ ,]+',v.strip())]; A=A@{'translate':lambda v:np.array([[1,0,v[0]],[0,1,v[1] if len(v)>1 else 0],[0,0,1.]]),'scale':lambda v:np.diag([v[0],v[1] if len(v)>1 else v[0],1.]),'matrix':lambda v:np.array([[v[0],v[2],v[4]],[v[1],v[3],v[5]],[0,0,1.]]),'rotate':lambda v:np.array([[np.cos(np.radians(v[0])),-np.sin(np.radians(v[0])),0],[np.sin(np.radians(v[0])),np.cos(np.radians(v[0])),0],[0,0,1.]])}[k](v)
    return A
def backen(t):
    t=re.sub(r'(<path[^>]*[^/])></path>',r'\1/>',t); st=[np.eye(3)]; o=[]; rest=0
    for z in re.finditer(r'<g\b[^>]*>|</g>|<path\b[^>]*/>|[^<]+|<[^>]*>',t):
        s=z[0]
        if s.startswith('</g'): st.pop(); o.append(s)
        elif s.startswith('<g'): m=re.search(r'\stransform="([^"]*)"',s); st.append(st[-1]@mtx(m[1] if m else '')); o.append(re.sub(r'\stransform="[^"]*"','',s))
        elif s.startswith('<path'):
            m=re.search(r'\stransform="([^"]*)"',s); A=st[-1]@mtx(m[1] if m else ''); d=re.search(r'\sd="([^"]*)"',s)[1]
            if np.allclose(A,np.eye(3)): o.append(re.sub(r'\stransform="[^"]*"','',s)); continue
            if re.search(r'[a-zAHVQST]',d): # relative oder besondere Befehle: Transformation am Pfad lassen
                rest+=1; o.append(re.sub(r'\stransform="[^"]*"','',s).replace('<path','<path transform="matrix(%s)"'%' '.join(f'{v:g}' for v in(A[0,0],A[1,0],A[0,1],A[1,1],A[0,2],A[1,2])),1)); continue
            dd=[]
            for c,a in re.findall(r'([MLCZ])([^MLCZ]*)',d):
                q=np.array([float(x) for x in re.findall(NUM,a)]).reshape(-1,2)
                if len(q): q=(np.c_[q,np.ones(len(q))]@A.T)[:,:2]
                dd.append(c+' '.join(f'{x:.2f} {y:.2f}' for x,y in q))
            s=re.sub(r'\stransform="[^"]*"','',s).replace(f' d="{d}"',f' d="{"".join(dd)}"'); o.append(s)
        else: o.append(s)
    return ''.join(o),rest
def quellen(fig):
    Q={}
    for f in glob.glob(f'out/{fig}_*.svg'):
        n=os.path.basename(f)[len(fig)+1:-4]
        if not n.startswith('zz_'): Q[n]=f
    for f in glob.glob(f'out2/{fig}_*.svg'): Q[os.path.basename(f)[len(fig)+1:-4]]=f
    return Q
tp=lambda T,p:[round(float(v),1) for v in T[:2,:2]@np.array(p[:2],float)+T[:2,2]]
def augen(fig,sp):
    """Lidflaechen fuer offene Augen aus den Augenrahmen der Vorlage"""
    key=fig+'/'+sp; src=R[key]['src']; M=np.array(R[key]['M']); I=np.linalg.inv(np.vstack([M,[0,0,1]])); E=[]
    if (fig,src) not in MB: return E
    for x0,y0,x1,y1 in MB[fig,src][:2]:
        cx,cy,w,h=(x0+x1)/2,(y0+y1)/2,(x1-x0),(y1-y0); a=np.linspace(0,2*np.pi,18,endpoint=False); q=np.c_[cx+.5*w*np.cos(a),cy+.5*h*np.sin(a),np.ones(18)]@I.T; l=np.array([[x0+.04*w,cy+.12*h,1],[cx,y1+.12*h,1],[x1-.04*w,cy+.12*h,1]])@I.T
        E.append(dict(poly=q[:,:2].round(1).tolist(),lid=l[:,:2].round(1).tolist()))
    return E
ZU={'saengerin':{'mikro_singend','sprung_mikro','gesang_gitarre'},'gitarrist':{'spielt_lachend','gitarre_tief'},'bassistin':{'spielt_lachend'},'schlagzeuger':{'spielt_lachend','sticks_hoch'}}
def anker_neu(fig,alt):
    A={}
    for n in quellen(fig):
        if n in alt and n not in T_[fig]: a=json.loads(json.dumps(alt[n])); a['eyes']=[] if n in ZU[fig] or 'faust' in n else augen(fig,n); A[n]=a; continue
        if n in T_[fig]: z,d,o=T_[fig][n]; a=json.loads(json.dumps(alt.get(z) or alt[z.replace('faust','stand')])); auf=a['neck']; base=a
        elif n in Z[fig]:
            k,d,o,mi=Z[fig][n]; b=B[k]; W_=(b['box'][2]-b['box'][0])*b['s']; H_=(b['box'][3]-b['box'][1])*b['s']
            if d is None: h=[W_/2,(168 if k!='s2' else 300)-0]; h=[{'git_rueck':(1167-1035)*3.335,'bas_rueck':(1171-1065)*3.08,'sch_rueck':(1158-1015)*3.2,'s2':(415-80)*1.967,'g2_rueck':(1160-1012)*3.32,'b2_rueck':(1175-1062)*3.16,'d2_rueck':(1145-988)*3.17,'j2_rueck':(1172-1045)*3.21}.get(k),{'git_rueck':(170-20)*3.335,'bas_rueck':(185-20)*3.08,'sch_rueck':(158-25)*3.2,'s2':(290-100)*1.967,'g2_rueck':(178-20)*3.32,'b2_rueck':(210-5)*3.16,'d2_rueck':(165-18)*3.17,'j2_rueck':(165-28)*3.21}.get(k)]
            else: h=[(b['hals'][0]-b['box'][0])*b['s'],(b['hals'][1]-b['box'][1])*b['s']]; h[0]=W_-h[0] if mi else h[0]
            auf=h; g=vb_of(open(quellen(fig)[n]).read()); boden=g[1]+g[3]-25; base=dict(neck=h,shoulder_y=h[1]+40,hip_y=h[1]+.3*(boden-h[1]),ground_y=boden,eyes=[])
            if d is None:
                r={'git_rueck':(1100,1235,40,235),'bas_rueck':(1118,1228,20,190),'sch_rueck':(1100,1218,35,155),'s2':(300,520,100,395),'g2_rueck':(1092,1232,25,262),'b2_rueck':(1120,1232,12,225),'d2_rueck':(1088,1202,25,165),'j2_rueck':(1100,1255,38,200)}[k]; f=lambda x,y:[(x-b['box'][0])*b['s'],(y-b['box'][1])*b['s']]; p=[f(r[0],r[2]),f(r[1],r[2]),f(r[1],r[3]),f(r[0],r[3])]
                base.update(head_poly=[f(r[0],r[2]),f(r[1],r[2]),f(r[1]-10,min(r[3],r[2]+.8*(r[3]-r[2]))),f(r[0]+10,min(r[3],r[2]+.8*(r[3]-r[2])))],hair=dict(poly=p,root=f((r[0]+r[1])/2,r[2]+.35*(r[3]-r[2])),tip=f((r[0]+r[1])/2,r[3]))); A[n]=base; continue
        elif n.startswith('sprung'): continue
        else: print('ohne Anker:',fig,n); continue
        dk=d.replace('zz_',''); s=anker(fig,dk) if dk not in alt else alt[dk]; o=dict(o); T=o.get('T'); 
        if T is None: T=mat(o.get('k',1),o.get('dx',0),o.get('dy',0),o.get('w',0),s['neck'],auf,o.get('spiegel',False))
        a=dict(neck=auf,shoulder_y=base['shoulder_y'],hip_y=base['hip_y'],ground_y=base['ground_y'],head_poly=[tp(T,p) for p in s['head_poly']],hair=dict(poly=[tp(T,p) for p in s['hair']['poly']],root=tp(T,s['hair']['root']),tip=tp(T,s['hair']['tip'])),eyes=[])
        if not d.startswith('zz_') and d not in ZU[fig]: a['eyes']=[dict(poly=[tp(T,p) for p in e['poly']],lid=[tp(T,p) for p in e['lid']]) for e in augen(fig,d)]
        if o.get('spiegel'): a['blick']='links' if fig in('saengerin','gitarrist') else 'rechts'
        A[n]=a
    return A
def lidfarbe(fig,t,E):
    for e in E:
        q=np.array(e['poly']); x0,y0=q.min(0); x1,y1=q.max(0); w,h=x1-x0,y1-y0; b=[x0-.35*w,y0-.5*h,x1+.35*w,y1+.9*h]; r=rast(t,b,2); ha=farbmasken(fig,r)[0]; L=cv2.cvtColor(r[...,:3],cv2.COLOR_BGR2LAB); v=L[ha&(L[...,0]>60)]; c=cv2.cvtColor(np.uint8([[np.median(v,0) if len(v)>50 else [120,128,128]]]),cv2.COLOR_LAB2BGR)[0,0]; e['skin']='#%02x%02x%02x'%tuple(int(a) for a in c[::-1])
if __name__=='__main__':
    nur=[a for a in sys.argv[1:] if a.startswith('neu_')]
    for fig in [a for a in sys.argv[1:] if a in FIG] or FIG:
        alt=json.load(open(f'/home/claude/work/set_alt/{fig}/anim.json')); A=anker_neu(fig,alt); Q=quellen(fig); s=0
        for f in glob.glob(SET+fig+'/svg/*.svg'):
            n=os.path.basename(f)[:-4]
            if not n.startswith('instrument') and n not in Q: print('nicht im neuen Satz:',fig,n)
        for n,f in Q.items():
            if nur and n not in nur:
                if n in A: lidfarbe(fig,open(f'{SET}{fig}/svg/{n}.svg').read(),A[n]['eyes'])
                continue
            t,r=backen(open(f).read()); g=TMP+'f.svg'; open(g,'w').write(t); o=f'{SET}{fig}/svg/{n}.svg'; subprocess.run(['/tmp/svgo/node_modules/.bin/svgo','--config','svgo.config.mjs','-q',g,'-o',o],check=True); u=open(o).read(); s+=len(u)
            if r: print(n,r,'Pfade mit eigener Transformation')
            if n in A: lidfarbe(fig,u,A[n]['eyes'])
            subprocess.run(['rsvg-convert','--unlimited','-h','1600',o,'-o',f'{SET}{fig}/png/{n}.png'],check=True)
        json.dump(A,open(f'{SET}{fig}/anim.json','w')); print(fig,len(Q),s//2**20,'MB',flush=True)
