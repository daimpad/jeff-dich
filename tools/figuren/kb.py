from kopfreg import *; import sys
R=json.load(open('kreg.json'))
for f in sys.argv[1:]:
    r=[]
    for q in ['Band']+[x for x in P[f] if x!='i8ga6x']:
        if q=='Band': g=cv2.imread(f'band_{f}.png'); bx=KB[(f,'Band')]; g=g[:int((bx[3]-BX[f][1]+60)*3),:int((bx[2]-BX[f][0]+60)*3)]
        else: g=warp(f,q,np.array(R[f+'/'+q]['M'])); cv2.imwrite(f'kw_{f}_{q}.png',g)
        x=max(0,int((KB[(f,'Band')][0]-BX[f][0]-20)*3)); r.append(cv2.resize(g[:,x:],None,fx=.55,fy=.55,interpolation=cv2.INTER_AREA))
    cv2.imwrite(f'kb_{f}.png',np.hstack(r))
