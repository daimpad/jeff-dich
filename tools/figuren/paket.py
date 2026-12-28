"""Auslieferung: optimierte SVG, transparente PNG, helle Kontur, Animation, Einzelteile, Inventar, Farbpruefung"""
import sys,os,re,json,glob,subprocess,shutil,cv2,numpy as np
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
from karte import FARBE,FEST,TINTE,pfad,dil,weich
R='set/roh/'; Z='set/Jeff-Dich-Band-Set/'; FIG=['saengerin','gitarrist','bassistin','schlagzeuger']
VERZ={f:Z+f'figuren/{f}/' for f in FIG}; CREME='#FBF6E9'
SVGO='/tmp/svgo/node_modules/.bin/svgo'
def schreibe(fn,t): os.makedirs(os.path.dirname(fn),exist_ok=True); open(fn,'w').write(t)
def png(svg,out,h=1600):
    os.makedirs(os.path.dirname(out),exist_ok=True); subprocess.run(['rsvg-convert','--unlimited','-h',str(h),svg,'-o',out],check=True); Image.open(out).convert('RGBA').quantize(200,method=Image.Quantize.FASTOCTREE).save(out)
def kontur(svg,vb,b=9):
    """ein Pfad: Silhouette mit hellem Rand"""
    t=f'/tmp/ko_{os.getpid()}_{abs(hash(svg))}'; subprocess.run(['rsvg-convert','--unlimited','-z','2',svg,'-o',t+'.png'],check=True); a=cv2.imread(t+'.png',-1)[...,3]>40; r=30; a=cv2.copyMakeBorder(a.astype(np.uint8),r,r,r,r,cv2.BORDER_CONSTANT)>0; m=weich(dil(a,b*2),3); n,l,s,_=cv2.connectedComponentsWithStats((~m).astype(np.uint8)); m|=np.isin(l,[i for i in range(1,n) if s[i,4]<1500]); return pfad(m,2,vb[0]-r/2,vb[1]-r/2,turd=100,opt=.9,alpha=1.2)
def eins(fn):
    f,n=fn.split('/')[-2],os.path.basename(fn)[:-4]; t=open(fn).read(); vb=[float(v) for v in re.search(r'viewBox="([^"]+)"',t)[1].split()]; d=VERZ[f]; k=f'<title>{n}</title>'; t=t.replace('>','>'+k,1); schreibe(d+f'svg/{n}.svg',t); png(d+f'svg/{n}.svg',d+f'png/{n}.png')
    p=kontur(fn,vb); w=[vb[0]-12,vb[1]-12,vb[2]+24,vb[3]+24]; u=re.sub(r'viewBox="[^"]+"',f'viewBox="{w[0]:.0f} {w[1]:.0f} {w[2]:.0f} {w[3]:.0f}"',t,count=1); schreibe(d+f'hell/{n}.svg',u.replace('<g id="koerper"',f'<path id="kontur" fill="{CREME}" d="{p}"/><g id="koerper"',1))
    if n.endswith('_neutral'): P=json.load(open(f'set/posen_{f}.json'))[n[:-8]]; schreibe(d+f'animiert/{n[:-8]}.svg',animiert(t,P['nacken']))
    return f,n,vb
STIL='<style>.nick{animation:nick 2.4s ease-in-out infinite}@keyframes nick{0%,100%{transform:rotate(-1.4deg)}50%{transform:translateY(3px) rotate(1.9deg)}}@media(prefers-reduced-motion:reduce){.nick{animation:none}}</style>'
def animiert(t,N,fest=None):
    i=t.rindex('<g id="kopf"'); j=t.rindex('</g></svg>')+4; a=f' style="transform:{fest}"' if fest else ''; return (t[:i]+f'<g transform="translate({N[0]} {N[1]})"><g class="nick"{a}><g transform="translate({-N[0]} {-N[1]})">'+t[i:j]+'</g></g></g></svg>').replace('</title>','</title>'+('' if fest else STIL),1)
def teile():
    for f in FIG:
        P=json.load(open(f'set/posen_{f}.json')); d=Z+f'teile/{f}/'
        for p,v in P.items():
            fn=R+f"{f}/{p}{'_neutral' if v['kopf'] else ''}.svg"; t=open(fn).read(); i=t.rfind('<g id="kopf"'); t=t[:i]+'</svg>' if v['kopf'] else t; schreibe(d+f'koerper_{p}.svg',t)
        for k in glob.glob(f'kopf/{f}_*.svg'): shutil.copy(k,d+'kopf_'+k.split('_')[-1])
        schreibe(d+'posen.json',json.dumps(P,indent=1))
def farben(fn): return set(x.upper() for x in re.findall(r'#[0-9A-Fa-f]{6}\b',open(fn).read()))
def erlaubt(f): return {v.upper() for v in[*FARBE[f].values(),*FEST.values(),TINTE,CREME]}
if __name__=='__main__':
    assert not os.path.exists(Z) or len(sys.argv)>1
    os.makedirs(Z,exist_ok=True); L=sorted(glob.glob(R+'*/*.svg'))
    with ThreadPoolExecutor(2) as ex: E=list(ex.map(eins,L))
    teile(); os.makedirs(Z+'instrumente',exist_ok=True)
    for n in('gitarre','bass','mikro','schlagzeug','sticks'): shutil.copy(f'instr/{n}.svg',Z+f'instrumente/{n}.svg'); png(Z+f'instrumente/{n}.svg',Z+f'instrumente/{n}.png',1000)
    for o in [VERZ[f]+u for f in FIG for u in('svg','hell','animiert')]+[Z+f'teile/{f}' for f in FIG]+[Z+'instrumente']: subprocess.run([SVGO,'--config','../kopf/svgo.config.mjs','-q','-f',o,'-o',o],check=True)
    schlecht=0
    for f in FIG:
        for fn in glob.glob(VERZ[f]+'*/*.svg')+glob.glob(Z+f'teile/{f}/*.svg'):
            x=farben(fn)-erlaubt(f)
            if x: schlecht+=1; print('FARBE',fn,x)
    print(len(E),'Motive, Farbabweichungen:',schlecht)
