import sys; from karte import *
def lade(f,v): z=np.load(f'rig/{f}_{v}.npz'); L=z['L']; return L,np.unpackbits(z['I'])[:L.size].reshape(L.shape)>0
def farbbild(f,L,I):
    P=np.zeros((len(NAME),3),np.uint8); P[0]=255
    for i,k in enumerate(NAME):
        if k and (k in FARBE[f] or k in FEST): h=farbe(f,k); P[i]=[int(h[j:j+2],16) for j in(5,3,1)]
    o=P[L]; o[I]=(17,18,19); return o
if __name__=='__main__':
    from raster import gitter
    for v in('vorne','hinten','seite'):
        for t,F in enumerate((('saengerin','gitarrist'),('bassistin','schlagzeuger'))):
            o=[]
            for f in F: L,I=lade(f,v); cv2.imwrite('/tmp/fb.png',farbbild(f,L,I)); h,w=L.shape; o.append(gitter('/tmp/fb.png',0,0,w/3,h/3,1500,step=20))
            cv2.imwrite(f'rig/g_{v}_{t}.png',np.hstack(o))
