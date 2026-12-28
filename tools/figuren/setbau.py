"""Gesamtes Set bauen: je Pose ein Koerper, darauf der verbindliche Kopf mit wechselnder Mimik"""
import sys,shutil; from motive import *; import koerper as K_; from ausdruck import NAMEN
ZIEL='/home/claude/work/flach/set/'
def rahmen(svg,rand=14):
    fn=f'/tmp/rm{os.getpid()}'; open(fn+'.svg','w').write(svg.replace('viewBox="0 0','viewBox="-100 -150',1)); vb=list(map(float,re.search(r'viewBox="0 0 (\S+) (\S+)"',svg).groups())); t=re.sub(r'viewBox="[^"]+"',f'viewBox="-120 -160 {vb[0]+240:.0f} {vb[1]+240:.0f}"',svg,count=1); open(fn+'.svg','w').write(t); subprocess.run(['rsvg-convert','--unlimited','-w',str(int(vb[0]+240)),fn+'.svg','-o',fn+'.png'],check=True); a=cv2.imread(fn+'.png',-1)[...,3]>8; ys,xs=np.where(a); return xs.min()-120-rand,ys.min()-160-rand,xs.max()-120+rand,ys.max()-160+rand
def bauen(fig,mot):
    s=3; L,I,TU,g=K_.koerper(fig,mot); I=K_.kontur(L,I,s,EX.get((fig,mot))); I=K_.putz(L,I,s); h,w=L.shape; d=f'<g id="koerper">{ebenen(fig,L,I,s)}</g>'
    if (fig,mot) in EX:
        import instrumente as IN
        HL,HI,n,M=EX[(fig,mot)]; mx=" ".join(f"{v:.4f}" for v in(M[0,0],M[1,0],M[0,1],M[1,1],M[0,2],M[1,2])); hd=ebenen(fig,HL,K_.putz(HL,HI,s),s,maske=True).replace('id="','id="hand-'); d+=f'<g id="instrument" transform="matrix({mx})">{getattr(IN,n)()}</g><g id="hand">{hd}</g>'
    out={}
    for m in(NAMEN[fig] if TU is not None else [None]):
        o=d
        if m: k=open(f'kopf/{fig}_{m}.svg').read(); k=k[k.index('>')+1:k.rindex('</svg>')].replace('id="','id="kopf-'); o+=f'<g id="kopf" transform="matrix({" ".join(f"{v:.4f}" for v in(TU[0,0],TU[1,0],TU[0,1],TU[1,1],TU[0,2],TU[1,2]))})">{k}</g>'
        out[m]=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w/s:.0f} {h/s:.0f}">{o}</svg>'
    R=np.array([rahmen(x) for x in out.values()]); x0,y0,x1,y1=R[:,0].min(),R[:,1].min(),R[:,2].max(),R[:,3].max(); os.makedirs(ZIEL+f'roh/{fig}',exist_ok=True)
    for m,x in out.items(): n=mot+(f'_{m}' if m else ''); open(ZIEL+f'roh/{fig}/{n}.svg','w').write(re.sub(r'viewBox="[^"]+"',f'viewBox="{x0} {y0} {x1-x0} {y1-y0}"',x,count=1))
    A=None if TU is None else (TU@np.array([*K_.NACKEN[fig],1]))[:2]
    return dict(kopf=None if TU is None else np.round(TU[:2],4).tolist(),nacken=None if A is None else np.round(A,1).tolist(),rahmen=[int(v) for v in(x0,y0,x1-x0,y1-y0)])
if __name__=='__main__':
    fn=ZIEL+f'posen_{sys.argv[1]}.json'; os.makedirs(ZIEL,exist_ok=True); J=json.load(open(fn)) if os.path.exists(fn) else {}
    for (f,m) in KO:
        if m[0]=='_' or f!=sys.argv[1] or (len(sys.argv)>2 and m not in sys.argv[2:]): continue
        J[m]=bauen(f,m); print(f,m,flush=True)
    json.dump(J,open(fn,'w'))
