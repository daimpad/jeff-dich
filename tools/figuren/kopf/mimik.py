import sys; from tausch import *
T_={ # figur: {neu:(ziel,spender,optionen)}
'saengerin':{**{f'{z}_{n}':(z,d,{}) for z in('huefte_ohne','arme_unten_ohne') for n,d in(('lachen','mikro_singend'),('schreien','sprung_mikro'),('zwinkern','zz_mikro_singend'))},
 **{f'jeffi_{z}_{n}':(f'jeffi_{z}_neutral',d,o) for z in('stand','faust') for n,d,o in(('singen','gesang_gitarre',dict(T=np.array([[1.1,0,24.],[0,1.1,26.]]))),('lachen','mikro_singend',dict(k=1.1,dx=20,dy=-10)),('zwinkern','zz_mikro_singend',dict(k=1.1,dx=20,dy=-10)))}},
'gitarrist':{**{f'stand_locker_ohne_{n}':('stand_locker_ohne',d,dict(zu=24) if n=='schreien' else {}) for n,d in(('lachen','spielt_lachend'),('schreien','gitarre_tief'),('zwinkern','zz_stand_gitarre'))},**{f'stand_frontal_ohne_{n}':('stand_frontal_ohne',d,dict(spiegel=True)) for n,d in(('lachen','spielt_lachend'),('schreien','gitarre_tief'),('zwinkern','zz_stand_gitarre'))}},
'bassistin':{f'{z}_{n}':(z,d,{}) for z in('huefte_ohne','arme_unten_ohne') for n,d in(('lachen','spielt_lachend'),('grinsen','buehne_bass'),('zwinkern','zz_verschraenkt_ohne'))},
'schlagzeuger':{f'verschraenkt_{z}_ohne_{n}':(f'verschraenkt_{z}_ohne',d,dict(dy=o)) for z in('dreiviertel','frontal') for n,d,o in(('lachen','spielt_lachend',25 if z=='dreiviertel' else 42),('schreien','spielt_flach',0 if z=='dreiviertel' else 15),('zwinkern','zz_spielt_lachend',25 if z=='dreiviertel' else 42))}}
if __name__=='__main__':
    fig=sys.argv[1]
    for n in sys.argv[2:] or T_[fig]:
        z,d,o=T_[fig][n]; t,_=tausch(fig,z,d,**o); open(f'out2/{fig}_{n}.svg','w').write(t); print(fig,n,len(t)//1024,flush=True)
