from einbau import *
A=json.load(open('anker.json')).get('saengerin/jeffi_stand_neutral') or json.load(open(W+'saengerin/anim.json'))['jeffi_stand_neutral']
t,n,w,mp,m,b=pose('saengerin','jeffi_stand_neutral',A)
t,n,w,mp,m,b=pose('saengerin','jeffi_faust_neutral',A,key='saengerin/jeffi_stand_neutral',mp=mp); open('out/saengerin_jeffi_faust_neutral.svg','w').write(t); print(n,w)
