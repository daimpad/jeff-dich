import json,sys,subprocess
from daten import F
FERN=dict(arm=(-9,-3),bein=(-2,-9)) # Versatz der abgewandten Glieder
def g(teil,p,inh,extra=''): return f'<g data-teil="{teil}" data-px="{p[0]}" data-py="{p[1]}"{extra}>{inh}</g>'
def baue(fig):
    d=F[fig]; T=json.load(open(fig+'_teile.json')); v=lambda n,t,an=True:f'<g data-variante="{n}"{"" if an else " display=\"none\""}>{t}</g>'
    hx,hy,gr=d['hand']; ex,ey,_=d['ellbogen']
    mik=f'<g data-instrument="mikro" display="none" transform="translate({hx-27} {hy+gr*1.3:.1f}) scale(1.05)"><path fill="#3A3F47" stroke="#131211" stroke-width="2.4" stroke-linejoin="round" d="M-6-6L48-4 48 4-6 6Z"/><path fill="none" stroke="#131211" stroke-width="1.6" d="M38-4.5V4.5"/><circle cx="-15" cy="0" r="12" fill="#C9CED2" stroke="#131211" stroke-width="2.4"/><path fill="none" stroke="#131211" stroke-width="1.3" d="M-15-12V12M-27 0H-3M-23-8Q-15-3-7-8M-23 8Q-15 3-7 8"/><path fill="#131211" d="M-6-8H0V8H-6Z"/></g>'
    st=f'<g data-instrument="stick" display="none" transform="translate({hx-3} {hy+gr*1.35:.1f})"><path fill="#A8682F" stroke="#131211" stroke-width="2.2" stroke-linejoin="round" d="M38-3.6L-92-2.6Q-97-5-104-3-109 0-104 3-97 5-92 2.6L38 3.6Q42 0 38-3.6Z"/></g>'
    hand=lambda s:g('hand_'+s,(hx,hy),v('offen',T['hand'])+v('faust',mik+st+T['faust'],False))
    arm=lambda s:g('oberarm_'+s,d['schulter'],g('unterarm_'+s,(ex,ey),hand(s)+T['unterarm'])+T['oberarm'])
    bein=lambda s:g('oberschenkel_'+s,d['huefte'][:2],g('unterschenkel_'+s,d['knie'][:2],T['unterschenkel']+g('fuss_'+s,d['knoechel'][:2],T['fuss']))+T['oberschenkel'])
    taille=(round((d['huefte'][0])),d['huefte'][1]-60); hals=d['hals']; nk={'saengerin':(108,198),'gitarrist':(132,205),'bassistin':(132,275),'schlagzeuger':(146,215)}[fig]
    bx=[p[0] for p in d['braue']]; by=[p[1] for p in d['braue']]
    kopf=g('kopf',nk,T['mund']+g('kiefer',d['kieferpunkt'],T['kiefer'])+T['kopf']+v('auge_offen',T['auge'])+v('auge_zu',T['auge_zu'],False)+g('braue',(max(bx),sum(by)/len(by)),T['braue']))
    ver=lambda q,i,n:f'<g data-ebene="{n}" transform="translate({q[0]} {q[1]})">{i}</g>'
    korp=(ver(FERN['arm'],g('oberkoerper',taille,arm('fern')),'arm_fern')+ver(FERN['bein'],f'<g transform="rotate(3.2 {d["huefte"][0]} {d["huefte"][1]})">'+bein('fern')+'</g>','bein_fern')+T['becken']+bein('nah')+T['guertel']+g('oberkoerper',taille,T['oberkoerper']+kopf+arm('nah')))
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-190 -120 640 1160" data-figur="{fig}"><g data-teil="figur" data-px="{d["huefte"][0]}" data-py="{d["huefte"][1]}">{korp}</g></svg>'
if __name__=='__main__':
    for f in sys.argv[1:] or F: open(f+'.svg','w').write(baue(f))
