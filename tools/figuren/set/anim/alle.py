import sys,json,os
sys.path.insert(0,'/home/claude/work/set2/anim'); from render import render
from PIL import Image
fig=sys.argv[1]; A=json.load(open(fig+'/anim.json')); os.makedirs(fig+'/webp',exist_ok=True); only=sys.argv[2:]
for n,a in A.items():
    if only and n not in only: continue
    if n.startswith('jeffi_faust') and not n.endswith(('lachen','singen')): continue
    ohne='_ohne' in n or n.startswith('jeffi_')
    for mode in (['ruhe'] if ohne else ['nicken'])+(['nicken'] if n in('jeffi_stand_neutral','jeffi_faust_singen') else []):
        a['blick']=a.get('blick') or ('links' if fig in('bassistin','schlagzeuger') else 'rechts')
        if fig=='schlagzeuger' and not n.startswith(('verschraenkt','neu')): a['nur_kopf']=1
        out=f'{fig}/webp/{n}_{mode}.webp'; F=render(f'{fig}/svg/{n}.svg',a,mode,out,640,20)
        F[0].save(out,save_all=True,append_images=F[1:],duration=50,loop=0,quality=55,method=4,alpha_quality=75)
        print(out,len(F),os.path.getsize(out)//1024,'KB',flush=True)
