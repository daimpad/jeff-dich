import sys
from einbau import *; from drum import drum
A=lambda f,p:json.load(open(W+f+'/anim.json'))[p]
for f,p,pt in [] if 'nurdrum' in sys.argv else [('saengerin','mikro_singend',('z4v03v',1,1)),('gitarrist','stand_gitarre',('c8ctl1',0,1)),('bassistin','verschraenkt_ohne',('c8ctl1',1,1))]:
    t,*_=pose(f,p,A(f,p),patch=pt); open(f'out/{f}_zz_{p}.svg','w').write(t); print(f)
t,*_=drum('spielt_lachend',('Band',1,None)); open('out/schlagzeuger_zz_spielt_lachend.svg','w').write(t)
