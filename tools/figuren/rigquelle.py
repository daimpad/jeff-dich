"""Front- und Rueckansicht als Etikettenkarten sichern"""
import motive, koerper as K_, json; from motive import *
os.makedirs('rig',exist_ok=True); J={}
for f in('saengerin','gitarrist','bassistin','schlagzeuger'):
    for v,n in(('front','vorne'),('ruecken','hinten')):
        L,I,TU,g=K_.koerper(f,v); I=K_.kontur(L,I,3); I=K_.putz(L,I,3); np.savez_compressed(f'rig/{f}_{n}.npz',L=L,I=np.packbits(I))
        if TU is not None: J[f]=TU.tolist()
json.dump(J,open('rig/kopf_vorne.json','w'))
