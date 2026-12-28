import sys; from einbau import *
E=json.load(open('anker.json'))
for k in (sys.argv[1:] or E):
    fig,p=k.split('/'); t,n,w,mp,m,b=pose(fig,p,E[k]); open(f'out/{fig}_{p}.svg','w').write(t); print(k,n,w,len(t)//1024)
