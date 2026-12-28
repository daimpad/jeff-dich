"""Bildausschnitt aller Motive so erweitern, dass kein Haar abgeschnitten wird"""
from fertig import *
ch=[]
for fig in FIG:
    for f in sorted(glob.glob(f'{SET}{fig}/svg/*.svg')):
        n=os.path.basename(f)[:-4]
        if n.startswith('instrument'): continue
        t=open(f).read(); v=vb_of(t); b=[v[0]-300,v[1]-400,v[0]+v[2]+300,v[1]+v[3]+60]; a=rast(t,b,.5)[...,3]>60; n_,lb,st,_=cv2.connectedComponentsWithStats(a.astype(np.uint8)); ok=np.isin(lb,[i for i in range(1,n_) if st[i,4]>12]); ys,xs=np.where(ok); c=[b[0]+xs.min()*2-16,b[1]+ys.min()*2-16,b[0]+xs.max()*2+18,b[1]+ys.max()*2+18]
        w=[min(v[0],c[0]) if c[0]<v[0]+10 else v[0],min(v[1],c[1]) if c[1]<v[1]+10 else v[1],max(v[0]+v[2],c[2]) if c[2]>v[0]+v[2]-10 else v[0]+v[2],max(v[1]+v[3],c[3]) if c[3]>v[1]+v[3]-10 else v[1]+v[3]]
        w=[round(x) for x in w]; nv=(w[0],w[1],w[2]-w[0],w[3]-w[1])
        if max(abs(x-y) for x,y in zip(nv,v))>5:
            t=re.sub(r'viewBox="[^"]*"','viewBox="%d %d %d %d"'%nv,t,count=1); open(f,'w').write(t); subprocess.run(['rsvg-convert','--unlimited','-h','1600',f,'-o',f'{SET}{fig}/png/{n}.png'],check=True); ch.append(f'{fig}/{n}'); print(fig,n,[round(y-x) for x,y in zip(v,nv)])
open(SET+'geaendert.txt','w').write('\n'.join(ch))
