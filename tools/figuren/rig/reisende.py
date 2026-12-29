"""Reisende aus „Klo vier ist Lissabon“: Pilotin, Mann im Schlafanzug, zwei Bräute. Vorn, hinten und Seite, Aufbau wie dorf.py.
Uniform ohne Schrift und ohne erkennbare Fluggesellschaft."""
from form import pts
from figuren import PAL,F
from frontal import K
from koepfe import HINTEN
from statur import statur
import dorf
from dorf import (A,beidseits,gleich,spiegel,geruest,buendchen,hemdkragen,palette,gesicht,schaedel,schmale_nase,knollennase,ohr,SCH,SEITE,
 hinten,lang,hkragen,falten,h_sakko,h_schirmmuetze,h_pulli,schopf,straehnchen,krause,sakko,pulli,knopfleiste,schirmmuetze,seite,s_top,s_kurz,s_falten,
 s_ohr,s_mansch,s_schirmmuetze,s_bob,s_krause,s_tolle,t_sakko,t_pulli,langhaar)
from historisch import rock,rock_s
from form import wuschel,locken

# ================================================================ Pilotin: dunkelblaues Jackett, goldene Streifen, Schwinge, Schirmmuetze
palette('pilotin',dict(muetze=.7),haut='#B9774E',haar='#241A18',iris='#4A3426',lippen='#8E3F3A',top='#27324F',hose='#27324F',muetze='#27324F',krawatte='#8300E9',hemd='#F3F0E8',silber='#E9B628',gold='#E9B628',knopf='#E9B628',gurt='#1B2030',stiefel='#1F1F25')
def pilotin_extra(T):
    sakko(T,'f',446,584)
    # Schwinge auf der Brust: runde Mitte, je drei Federn
    T.k('gold',-52,404,5,1.4)
    for f in (lambda x:-52+x,lambda x:-52-x): T.fl('gold',f'{f(5)},400! {f(20)},397! {f(18)},402! {f(15)},406! {f(5)},408!',1.4)
def pilotin_basis(t):
    t.fl('haar','30,238! 50,244 62,266 60,300 66,330 54,362! 46,336 48,308 40,284 28,268!').ls(['44,254 52,280 52,310 58,334'],1.4).fl('silber','46,262! 61,262! 60,270! 46,271!',1.6)
    schaedel(t,38,293,19); t.fl('haar','-40,232! -42,204! 43,204! 42,232! 34,220 4,216 -28,220',2.2); schirmmuetze(t,-6,.96)
gesicht('pilotin',pilotin_basis,schmale_nase(2,260),kinn=293,y=239,brauen=A(rechts=(-31,-8,229.5,4),links=(35,12,228.9,4)),mund=(3,275,13),lippen=True)
def streifen_v(t):
    buendchen('f','top',1.05)(t)
    from form import gedreht
    for y in(-22,-30,-38): t.s('gold',[pts(gedreht(f'-15,{y} 0,{y+4} 15,{y}',-4,(0,0),113,563))],3.4)
k=geruest('f',pilotin_extra); k['schuhart']='glatt'; k['manschette']=streifen_v; K['pilotin']=k
hinten('pilotin','f',h_sakko('f',584),lang('f',584),ohne_taschen=True)
HINTEN['pilotin']=h_schirmmuetze(40,-6,True)
def streifen_s(t):
    s_mansch('f')(t)
    from form import gedreht
    for y in(-22,-30,-38): t.s('gold',[pts(gedreht(f'-15,{y} 0,{y+4} 15,{y}',15.6,(0,0),127,553))],3.4)
seite('pilotin','f',s_schirmmuetze(True),t_sakko('f',584),lippen=True,manschette=streifen_s)
statur('pilotin',schulter=1.04,brust=1.04,bauch=1.02,huefte=1.02,arm=1,bein=.94,mitte=-14)

# ================================================================ Mann im Schlafanzug, gerade beim Zaehneputzen: explodiertes Haar mit Lockenwicklern, Schlafmaske, Zwirbelbart, Sardinen
palette('zahnputzer',dict(top=.8,hose=.8),haut='#E58A5C',haar='#2F8A96',iris='#8300E9',lippen='#9E3A34',top='#E9B628',hose='#E9B628',fisch='#2F6F86',bauch='#DCE6DE',knopf='#E42441',hemd='#E42441',maske='#8300E9',wickler='#E42441',gold='#F3E3B0',stiefel='#E42441')
def fisch(t,x,y,r=1,g=1):
    P=lambda q:[(x+a*r*g,y+b*g,c) for a,b,c in pts(q)]
    t.fl('fisch',P('-17,0! -9,-7 4,-7 12,-1! 20,-7! 19,6! 12,1! 4,6 -9,6'),1.5).f('bauch',P('-15,1! -8,2 4,2 11,1! 4,5 -9,5')).k('bauch',x-11*r*g,y-1.6*g,1.7*g,.9)
SARDINEN=((-62,392,1),(58,396,-1),(-30,430,-1),(36,440,1),(-66,466,1),(68,478,-1),(-26,500,1),(30,512,-1),(-64,536,-1),(62,540,1))
def zahnputzer_extra(T):
    T.fl('haut','-28,318! 28,318! 18,346 0,368! -18,346',0); hemdkragen(T,'hemd')
    for x,y,r in SARDINEN: fisch(T,x*.9,y,r)
    knopfleiste(T,372,560,5)
def strahlen(mitte,zacken,innen):
    """Haar, das in alle Richtungen steht: Spitze um Spitze, dazwischen zurueck auf den inneren Radius"""
    import math
    r=[]
    for k,(w,l) in enumerate(zacken):
        a=math.radians(w); r.append(f'{mitte[0]+l*math.cos(a):.1f},{mitte[1]-l*math.sin(a):.1f}!')
        if k+1<len(zacken): b=math.radians((w+zacken[k+1][0])/2); r.append(f'{mitte[0]+innen*math.cos(b):.1f},{mitte[1]-innen*math.sin(b):.1f}!')
    return ' '.join(r)
def wickler(t,x,y,w=0):
    from form import gedreht
    G=lambda q:gedreht(q,w,(0,0),x,y)
    t.fl('wickler',G('-15,-9! 15,-9! 17,0 15,9! -15,9! -17,0'),2.2).ls([G(f'{a},-8 {a+2},0 {a},8') for a in(-8,0,8)],1.4)
ZACKEN=((-16,84),(14,106),(42,96),(68,128),(96,104),(122,130),(150,100),(176,112),(200,84))
def zahnputzer_basis(t):
    t.fl('haar',strahlen((2,214),ZACKEN,68)+' -44,262! 0,240 46,262!')
    schaedel(t,40,300,23,oben=196)
    for x,y in((-24,290),(-12,296),(18,296),(28,289)): t.k('haut_s',x,y,1.2,0)
    t.fl('haar','-43,236! -48,206 -36,186 -10,178 16,178 40,188 50,206 46,236! 42,216 34,204! 26,212! 16,202! 4,212! -8,202! -20,213! -30,204! -40,218!').ls(['-30,186 -44,160 -62,142','-14,180 -20,146 -32,112','4,178 6,146 4,128','20,180 32,150 42,116','36,188 56,170 78,162'],1.4)
    wickler(t,-34,170,-28); wickler(t,28,156,16)
    # Schlafmaske, auf die Stirn geschoben und schief, mit aufgemalten Schlafaugen
    t.fl('maske','-44,212! -30,198 -8,200 2,206 14,197 36,194 49,206! 47,222 34,227 16,224 3,217 -10,226 -30,229 -43,224!',2.4).ls(['-32,212 -23,218 -13,213','15,211 25,215 35,208','-28,216 -31,220','-22,218 -22,223','25,215 26,220','31,212 34,216'],2)
def zwirbel(t):
    """Nase, darunter der Zwirbelbart"""
    knollennase(3,262,10.5,24)(t)
    t.fl('haar','3,269! 14,266 26,271 38,268 50,256 56,244! 60,258 52,274 36,282 18,281 3,275! -12,281 -30,282 -46,274 -54,258 -50,244! -44,256 -32,268 -20,271 -8,266',2.4).ls(['10,272 26,277 44,268','-4,272 -20,277 -38,268'],1.3)
gesicht('zahnputzer',zahnputzer_basis,zwirbel,kinn=304,y=241,mund=(3,288,12),augen=A(rechts=(-19,240,14,10),links=(23,242,9.4,6.4)),iris=4,brauen=A(rechts=(-38,-6,220,4.6),links=(38,12,231,5.4)),brauenfarbe='haar')
k=geruest('m',zahnputzer_extra); k['schuhart']='glatt'; k['manschette']=buendchen('m','hemd',1.04,2); K['zahnputzer']=k
def pyjama_h(T):
    for x,y,r in SARDINEN+((0,404,1),(2,470,-1)): fisch(T,-x*.94,y,-r)
    h_pulli('m',bund=False)(T)
hinten('zahnputzer','m',pyjama_h,ohne_taschen=True)
def zahnputzer_hk(t):
    t.fl('haar',strahlen((0,214),((-52,82),)+ZACKEN+((232,82),),68)+' 0,288').ls(['0,210 -4,240 -2,274','-18,206 -28,236 -26,270','18,206 28,236 26,270','-26,184 -48,160','26,182 46,146','0,178 2,134'],1.4)
    wickler(t,-24,190,-20); wickler(t,26,178,14); wickler(t,2,232,4)
    t.fl('maske','-56,216! 0,206 56,214! 57,222! 0,214 -57,224!',2); return t
HINTEN['zahnputzer']=zahnputzer_hk
def pyjama_s(T):
    t_pulli('m','top',False,4)(T)
    for x,y,r in((92,396,1),(148,404,-1),(84,452,-1),(166,456,1),(90,516,1),(150,526,-1)): fisch(T,x,y,r)
def zahnputzer_ks(t,m):
    ZS=((36,92),(62,112),(88,98),(114,128),(140,106),(166,118),(192,96),(216,104))
    gespiegelt=[(180-w,l) for w,l in ZS][::-1]
    t.fl('haar',m(strahlen((128,214),gespiegelt,72)+' 158,262! 154,232 140,214! 112,206 82,200!')); s_ohr(t,m)
    t.ls([m(q) for q in('104,180 96,150 82,122','130,176 136,140 142,104','156,184 180,156 198,142','164,206 194,206 214,202')],1.4)
    for x,y,w in((116,172,-10),(166,194,40)): wickler(t,*m(f'{x},{y}')[0][:2],w)
    t.fl('maske',m('72,206! 74,192 92,190 106,198! 184,214! 183,222! 104,212! 90,222 76,220'),2.2).ls([m('78,208 86,213 95,207')],2)
    t.fl('haar',m('66,258! 82,254 100,257 110,240! 118,256 106,272 86,274 68,268!'),2.2)
seite('zahnputzer','m',zahnputzer_ks,pyjama_s,nase=3,brauenfarbe='haar',manschette=s_mansch('m'))
statur('zahnputzer',schulter=.7,brust=.74,bauch=1.12,huefte=.96,arm=.68,bein=.72,mitte=-4,hand=.92)

# ================================================================ Erste Braut: cremeweisses Kleid, Blumenkranz, rote Stiefel
BLUETEN=('blut1','blut2','blut3')
def bluete(t,x,y,f,r=8):
    import math
    for i in range(5): w=math.radians(72*i-90); t.k(f,x+r*.72*math.cos(w),y+r*.72*math.sin(w),r*.56,1.4)
    t.k('mitte',x,y,r*.4,1.1)
palette('braut',dict(rock=.84,top=.84),haut='#62B79A',haar='#A8402C',iris='#4C6E8C',lippen='#A23A4C',backe='#4F9A84',top='#F1EADB',hose='#F1EADB',rock='#F1EADB',rockstreif='#DDD2BC',schaerpe='#E9B628',blut1='#E42441',blut2='#E9B628',blut3='#8300E9',mitte='#F3F0E8',laub='#3E7A46',stiefel='#C42A40')
def braut_extra(T):
    T.fl('haut','-46,322! -20,316 20,316 46,322! 34,366 0,384 -34,366!',0).l('-48,322 -36,364 0,386 36,364 48,322',2.4)
    T.ls(['-30,400 -34,450 -28,498','30,400 34,450 28,498','0,388 0,498'],1.4)
    T.roh('<g data-rock="">'); rock(T,80,506,150,940,30); T.roh('</g>')
    T.fl('schaerpe','-84,494! 0,504 84,494! 85,516! 0,527 -85,516!',2.3)
def kranz(t,m=lambda x,y:(x,y),orte=((-40,190),(-26,174),(-8,166),(12,164),(31,170),(46,186))):
    for x,y in orte: X,Y=m(x,y); t.fl('laub',f'{X-13},{Y+3}! {X-2},{Y-9} {X+13},{Y-3}! {X+2},{Y+8}',1.6)
    for i,(x,y) in enumerate(orte): X,Y=m(x,y); bluete(t,X,Y,BLUETEN[i%3],9)
def braut_basis(t):
    t.fl('haar','-34,176! -56,206 -58,246 -64,284 -56,320 -62,350 -44,362! -34,330 -38,250! 42,250! 38,330 48,362! 66,350 60,320 68,284 62,246 60,206 38,176!').ls(['-50,226 -50,270 -52,320 -52,350','52,226 54,270 56,320 54,350','-42,250 -44,300 -42,344','46,250 48,300 46,344'],1.4)
    schaedel(t,39,295,21,ohren=False)
    t.fl('haar','-40,250! -46,216 -40,178 -18,158 4,154 26,158 46,178 50,216 44,250! 40,218 24,198 4,186! -16,198 -34,218').ls(['4,186 4,170 4,156','-8,192 -26,200 -40,232','18,194 34,206 45,234'],1.3)
    for x in(-26,31): t.k('backe',x,262,8,0,5.6)
    kranz(t)
gesicht('braut',braut_basis,schmale_nase(2,260,21,8.5),kinn=295,y=238,mund=(3,276,14),lippen=True,brauenfarbe='haar_s')
k=geruest('f',braut_extra); k['schuhart']='glatt'; k['manschette']=buendchen('f','top',1.05,2); K['braut']=k
def braut_h(T):
    T.ls(['0,350 0,498','-34,380 -36,440 -30,496','34,380 36,440 30,496'],1.4)
    for y in(376,404,432,460): T.k('rockstreif',0,y,3.4,1.2)
    T.roh('<g data-rock="">'); rock(T,80,506,150,940,30); T.roh('</g>'); T.fl('schaerpe','-84,494! 0,504 84,494! 85,516! 0,527 -85,516!',2.3)
    for f in beidseits: T.fl('schaerpe',f('-2,508! 22,540 34,640! 16,646 -2,520!'),2.2).fl('schaerpe',f('0,510! 24,492 42,498 40,522 20,526!'),2.2)
    T.k('schaerpe',0,511,7,2)
hinten('braut','f',braut_h,ohne_taschen=True)
def braut_hk(t):
    t.fl('haar','0,152 30,157 52,180 60,216 60,270 64,330 52,366! 24,376 0,378 -24,376 -52,366! -64,330 -60,270 -60,216 -52,180 -30,157').sch('haar_s',('52,180 60,216 60,270 64,330 53,364',9)).ls(['0,190 -4,280 0,370','-20,190 -28,280 -26,368','20,190 28,280 26,368','-38,196 -46,290 -44,360','38,196 46,290 44,360'],1.4)
    kranz(t); return t
HINTEN['braut']=braut_hk
def braut_s(T):
    s_top(T,'f'); T.ls(['92,372 84,420 82,496','166,356 172,420 168,494'],1.4); T.roh('<g data-rock="">'); rock_s(T,506,940,1.12,5); T.roh('</g>'); T.fl('schaerpe','65,496! 126,506 189,495! 189,515! 126,526 64,517!',2.3)
def braut_ks(t,m):
    s_bob(352,200)(t,m); kranz(t,lambda x,y:m(f'{x},{y}')[0][:2],((78,176),(94,160),(114,151),(136,148),(158,154),(177,168)))
seite('braut','f',braut_ks,braut_s,lippen=True,brauenfarbe='haar_s',manschette=s_mansch('f'),wange=True)
statur('braut',schulter=1.02,brust=1.08,bauch=1.1,huefte=1.1,arm=1,bein=1,mitte=4)

# ================================================================ Zweite Braut: cremeweisser Anzug, kurzes krauses Haar, Bluete am Revers
palette('braut-2',dict(top=.84,hose=.84),haut='#8A5A3C',haar='#1E1714',iris='#3A2A20',lippen='#7E352F',top='#EFE6D2',hose='#EFE6D2',hemd='#23222A',knopf='#E9B628',blut1='#E42441',mitte='#E9B628',laub='#3E7A46',gold='#E9B628',stiefel='#23222A')
def braut2_extra(T):
    sakko(T,'f',446,584); T.fl('laub','52,372! 66,364 76,376! 64,384',1.6); bluete(T,58,366,'blut1',10)
def braut2_basis(t):
    schaedel(t,38.5,294,20); t.fl('haar',wuschel('-41,230! -52,206 -50,174 -28,150 2,143 32,150 54,174 56,206 45,230! 40,212 24,200 2,197 -22,200 -36,212',30,4.2,3)).ls(locken('-48,200! -46,174 -26,154 2,148 30,154 50,174 52,202! 24,192 2,190 -20,192!',12,4,3.4,5),1.3)
    for f in beidseits: t.k('gold',f('45,262')[0][0],262,4,1.4)
gesicht('braut-2',braut2_basis,knollennase(3,262,9,21),kinn=294,y=239,mund=(3,277,14),lippen=True)
k=geruest('f',braut2_extra); k['schuhart']='glatt'; k['manschette']=buendchen('f','top',1.05,2); K['braut-2']=k
hinten('braut-2','f',h_sakko('f',584),lang('f',584),ohne_taschen=True)
HINTEN['braut-2']=krause(41,146,268)
seite('braut-2','f',s_krause(),t_sakko('f',584),nase=2,lippen=True,manschette=s_mansch('f'))
statur('braut-2',schulter=1.1,brust=1.06,bauch=.98,huefte=.98,arm=1.04,bein=.92,mitte=-20)

NAMEN=('pilotin','zahnputzer','braut','braut-2')
if __name__=='__main__': # python3 tools/figuren/rig/reisende.py baut diese vier Figuren
    import pathlib,rig,teamgesicht
    from bau_frontal import baue
    teamgesicht.anmelden(F)
    ziel=pathlib.Path(__file__).resolve().parents[3]/'shared/brand/figuren/rigs'
    for n_ in NAMEN:
        for endung,t in(('',rig.baue(n_)),('_front',baue(n_,'vorn',None)),('_ruecken',baue(n_,'hinten',None))): (ziel/f'{n_}{endung}.svg').write_text(t)
