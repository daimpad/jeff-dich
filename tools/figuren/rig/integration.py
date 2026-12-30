"""Figuren aus „Die große Integration“: Familie Grzegorzewski aus dem Neubaugebiet (strohblond) und die Familie der Physiklehrerin,
die aus einem Krieg geflohen ist. Vorn, hinten und Seite, Aufbau wie dorf.py. Bewusst ohne Zeichen, die eine Herkunft verraten."""
from form import pts
from figuren import PAL,F
from frontal import K
from koepfe import HINTEN
from statur import statur
from dorf import (MERKMAL,beidseits,gleich,geruest,buendchen,hemdkragen,palette,gesicht,schaedel,schmale_nase,brille,SCH,SEITE,
 A,hinten,lang,h_sakko,h_pulli,schopf,straehnchen,langhaar,kurzhaar,sakko,pulli,knopfleiste,guertel,sommersprossen,seite,s_top,s_kurz,s_falten,
 s_bob,s_dutt,s_kragen,s_mansch,s_guertel,t_pulli,t_sakko,kind,kindergesicht,neu_seite)

# ================================================================ Vater Grzegorzewski: Scheitel wie mit dem Lineal, kurzaermeliges Karohemd, Guerteltasche mit Zollstock
palette('nachbar',dict(haar=.8,top=.78),haut='#EFB195',haar='#EBCB6A',iris='#4C7FA0',lippen='#B4604F',top='#7FB0C4',karo='#F1ECDC',karo2='#2B5C77',hose='#A8926A',gurt='#5A3A22',zoll='#E9B628',stift='#E42441',knopf='#F3F0E8',stiefel='#5A4132',backe='#DD8D78')
def nachbar_karo(T,s=1):
    for x in(-64,-38,-12,14,40,66): T.s('karo2',[f'{x},352 {x*1.02:.0f},460 {x*1.08:.0f},556'],2.6).s('karo',[f'{x+9},352 {x*1.02+9:.0f},460 {x*1.08+9:.0f},556'],5)
    for y in(384,424,464,504,544): T.s('karo2',[f'-86,{y} 0,{y+8} 86,{y}'],2.6).s('karo',[f'-86,{y+9} 0,{y+17} 86,{y+9}'],5)
def nachbar_extra(T):
    nachbar_karo(T); knopfleiste(T,372,556,6); hemdkragen(T,'top',4,1.06)
    T.fl('top','32,408! 76,403! 78,452! 56,462 34,456!',2.2)
    for x,f in((44,'stift'),(54,'karo2'),(64,'zoll')): T.fl(f,f'{x-3},392! {x+3},391! {x+4},414! {x-2},415!',1.7)
    guertel(T,98,552)
def nachbar_basis(t):
    schaedel(t,42,302,25)
    for x in(-25,30): t.k('backe',x,268,7,0,4.8)
    t.fl('haar','-44,232! -52,204 -48,174 -26,156 10,153 38,161 54,182 55,208 46,232! 44,214 38,198! 14,202 -8,196 -24,178! -28,194 -40,204!').sch('haar_s',('38,161 54,182 55,208 47,230',8)).ls(['-24,178 -16,166 0,160','-14,188 8,184 40,190','-8,176 14,172 46,182'],1.4)
gesicht('nachbar',nachbar_basis,schmale_nase(2,263,23,9),kinn=302,y=240,mund=(3,281,15),brauenfarbe='haar_s')
k=geruest('m',nachbar_extra,False); k['schuhart']='glatt'; K['nachbar']=k
def nachbar_hk(T): nachbar_karo(T); h_pulli('m',bund=False)(T); guertel(T,97,552,schnalle=False)
hinten('nachbar','m',nachbar_hk,ohne_taschen=True); HINTEN['nachbar']=kurzhaar(42,152,274)
def nachbar_t(T):
    s_top(T,'m')
    for x in(84,110,136,162): T.s('karo2',[f'{x},356 {x-6},450 {x-4},550'],2.6).s('karo',[f'{x+9},356 {x+3},450 {x+5},550'],5)
    for y in(392,432,472,512): T.s('karo2',[f'68,{y} 126,{y+8} 190,{y}'],2.6).s('karo',[f'68,{y+9} 126,{y+17} 190,{y+9}'],5)
    s_falten(T,'m'); s_guertel(T,'m'); s_kragen(T,'m')
seite('nachbar','m',s_kurz,nachbar_t,nase=1,brauenfarbe='haar_s')
statur('nachbar',schulter=.86,brust=.92,bauch=1.14,huefte=1.02,arm=.86,bein=.88,mitte=2,hand=.94)

# ================================================================ Mutter Grzegorzewski: strohblonder Bob, Steppweste, Ringelshirt
palette('nachbarin',dict(haar=.8,weste=.76),haut='#F2BBA2',haar='#F0D47C',iris='#4C8A74',lippen='#C2485A',top='#F1ECDC',ringel='#2B5C77',weste='#D9622B',hose='#3C5F88',knopf='#E9B628',stiefel='#F1ECDC')
def ringel(T,b=74):
    for y in range(366,566,24): T.s('ringel',[f'{-b},{y} 0,{y+7} {b},{y}'],8)
def nachbarin_extra(T):
    ringel(T); T.fl('top','-42,308! 0,336 42,308! 48,322! 0,354 -48,322!',2.2)
    for f in beidseits:
        T.fl('weste',f('36,312! 60,320 '+SEITE['f']+'92,570! 56,582 28,582! 24,480 28,390')).sch('weste_s',(f(SCH['f'][0]),10 if f is gleich else -10))
        for y in(404,446,488,530): T.ls([f(f'27,{y} 54,{y+6} 82,{y-2}')],1.8)
        T.fl('weste',f('36,302! 52,306 66,322! 58,352 32,380! 26,346'),2.3)
def nachbarin_basis(t):
    t.fl('haar','-34,166! -58,196 -62,240 -66,292! -46,308 -30,298! 34,298! 50,308 68,290! 64,238 60,194 38,166!').ls(['-54,230 -54,268 -56,296','56,230 56,268 58,294'],1.4)
    schaedel(t,39,293,20,oben=180,ohren=False)
    t.fl('haar','-14,170! -20,196 -36,220 -41,250 -45,298! -62,294 -62,236 -56,190 -30,160 4,152 36,160 58,190 65,236 65,292! 48,298 45,250 40,224! 22,208 0,190 -14,170!').sch('haar_s',('58,190 65,236 65,290',8)).ls(['-10,168 14,190 44,212','-6,162 26,176 54,212','-18,172 -36,196 -50,238'],1.4)
gesicht('nachbarin',nachbarin_basis,schmale_nase(2,259,21,8),kinn=293,y=238,mund=(3,275,14),lippen=True,brauenfarbe='haar_s')
k=geruest('f',nachbarin_extra); k['manschette']=buendchen('f','top',1.05,2); K['nachbarin']=k
def nachbarin_hk(T):
    T.fl('weste','-56,318! 0,330 56,318! 78,336 92,350! 80,404 76,460 90,556! 92,570! 0,584 -92,570! -90,556! -76,460 -80,404 -92,350! -78,336').ls([f'-82,{y} 0,{y+8} 82,{y}' for y in(396,440,484,528)],1.8); h_pulli('f','weste',False)(T)
hinten('nachbarin','f',nachbarin_hk,ohne_taschen=True); HINTEN['nachbarin']=langhaar(42,152,302,64,6)
def nachbarin_t(T): t_pulli('f','weste',False)(T); T.f('weste','92,334! 82,350 73,370 68,398 68,440 69,480 67,512 66,550! 126,560 185,547! 185,508 187,470 184,440 186,408 189,380 186,350 174,326 158,308! 130,326').ls(['92,334! 82,350 73,370 68,398 68,440 69,480 67,512 66,550! 126,560 185,547!'],2.4).ls([f'70,{y} 126,{y+7} 185,{y}' for y in(396,438,480,522)],1.8); s_kragen(T,'f','weste')
seite('nachbarin','f',s_bob(300,196),nachbarin_t,lippen=True,brauenfarbe='haar_s',manschette=s_mansch('f'))
statur('nachbarin',schulter=1,brust=1.02,bauch=1,huefte=1.02,arm=.96,bein=.9,mitte=-10)

# ================================================================ Sohn Grzegorzewski: strohblonder Wirbel, Sommersprossen, Pulli mit Igel
palette('nachbarssohn',dict(haar=.8),haut='#F2BBA2',haar='#EBCB6A',iris='#4C7FA0',lippen='#B8605A',top='#8C2F45',hose='#5A6440',igel='#6B4A30',bauch='#E8CFA0',stiefel='#E9E4D8')
def igel(T,x=0,y=462):
    q=lambda s:[(a+x,b+y,c) for a,b,c in pts(s)]
    T.fl('igel',q('-40,16! -46,2! -34,0! -38,-16! -24,-12! -22,-28! -10,-18! -2,-32! 6,-18! 18,-24! 18,-8! 30,4! 24,18! 0,22'),2.2).fl('bauch',q('16,-6! 30,0 42,12! 34,20 12,20! 10,6'),2).k('linie',x+25,y+6,2.2,0).k('linie',x+42,y+12,2.8,0)
def nachbarssohn_extra(T): pulli(T,'f'); igel(T)
def nachbarssohn_basis(t):
    schaedel(t,42,289,24,240)
    t.fl('haar','-43,238! -54,214 -54,184 -38,162 -14,152! -18,136! 2,150! 10,130! 18,152! 42,162 56,186 55,214 46,238! 42,214 30,206! 14,212 2,204! -10,214 -22,206! -34,216!').sch('haar_s',('42,162 56,186 55,214 47,236',7)).ls(['-32,204 -28,184 -14,170','0,202 6,182 12,164','28,204 34,186 30,170'],1.4)
MERKMAL['nachbarssohn']=sommersprossen((-26,258),(-20,263),(-32,264),(27,257),(33,262),(22,263))
kindergesicht('nachbarssohn',nachbarssohn_basis,brauenfarbe='haar_s')
k=geruest('f',nachbarssohn_extra); k['manschette']=buendchen('f','top',1.05,2); K['nachbarssohn']=k; kind('nachbarssohn')
hinten('nachbarssohn','f',h_pulli('f'),ohne_taschen=True); HINTEN['nachbarssohn']=kurzhaar(42,150,270,240)
neu_seite('nachbarssohn',s_kurz,t_pulli('f'),nase=-3,brauenfarbe='haar_s',manschette=s_mansch('f'))

# ================================================================ Physiklehrerin: kastanienbrauner Dutt mit Bleistift, grosse Brille, Strickjacke mit Farbkante
palette('physiklehrerin',dict(haar=.72,top=.76),haut='#DDA684',haar='#7A3B22',iris='#3E6B5A',lippen='#A2433F',top='#1F6F66',bluse='#F1E4C4',kante='#E9B628',hose='#4B2F55',brille='#8300E9',stift='#E9B628',mine='#E42441',knopf='#E9B628',stiefel='#4A2A22')
def physik_extra(T):
    T.fl('bluse','-40,312! 0,348 40,312! 44,420 36,566! -36,566! -44,420',2); hemdkragen(T,'bluse',4,.9); knopfleiste(T,384,560,5)
    for f in beidseits:
        T.fl('top',f('40,312! 60,320 '+SEITE['f']+'95,622! 58,634 26,634! 24,500 26,400')).sch('top_s',(f(SCH['f'][0]),10 if f is gleich else -10))
        T.fl('kante',f('40,312! 52,318! 38,400 36,500 38,633! 26,634! 24,500 26,400'),2)
        T.fl('top',f('46,532! 86,526! 90,584! 50,592!'),2.2).ls([f('47,544 87,538')],1.6)
def physik_basis(t):
    t.fl('haar','-26,150! -30,118 -8,98 18,98 36,118 32,150!').ls(['-18,144 -12,116 8,108','4,146 12,122 26,120'],1.5)
    t.fl('stift','-52,146! -46,136! 54,98! 60,108!',2.2).fl('mine','54,98! 60,108! 70,99!',1.8)
    schaedel(t,39,295,20,oben=180)
    t.fl('haar','-41,234! -50,204 -44,170 -20,150 4,146 28,150 50,170 55,204 45,234! 42,210 26,190 2,182! -20,190 -36,210').sch('haar_s',('50,170 55,204 46,230',8)).ls(['2,182 2,164 4,150','-16,188 -28,176 -26,160','22,188 34,176 32,160'],1.4)
    t.l('-42,226 -50,250 -46,272',4.4).s('haar',['-42,226 -50,250 -46,272'],2)
gesicht('physiklehrerin',physik_basis,schmale_nase(2,262,23,8.5),kinn=295,y=240,mund=(3,278,14),lippen=True,davor=brille('brille',240,15),lidfalte=False,brauen=A(rechts=(-32,-8,220,4.4),links=(36,12,219,4.4)),brauenfarbe='haar')
k=geruest('f',physik_extra); k['schuhart']='glatt'; k['manschette']=buendchen('f','kante',1.05,2); K['physiklehrerin']=k
hinten('physiklehrerin','f',h_sakko('f',624),lang('f',624),ohne_taschen=True)
def physik_h(t):
    schopf(t,39,146,272,240); straehnchen(t,39,146,272)
    t.fl('haar','-28,166! -36,134 -20,104 2,96 26,104 40,134 32,166! 2,178').ls(['-18,160 -14,126 8,114','4,166 14,134 28,130','-6,170 -2,146 6,138'],1.5)
    return t.fl('stift','-54,150! -48,140! 54,104! 60,114!',2.2)
HINTEN['physiklehrerin']=physik_h
def physik_s(t,m):
    s_dutt('150,152! 158,122 184,112 206,128 206,156 186,172! 168,170')(t,m); t.fl('stift',m('146,112! 152,104! 216,152! 210,160!'),2.2)
    t.l(m('70,206 92,205 95,223 78,228 69,219 70,206'),4).s('brille',[m('70,206 92,205 95,223 78,228 69,219 70,206')],2.2).l(m('95,212 134,209'),3.4)
def physik_t(T):
    t_sakko('f',624)(T); T.fl('kante','90,340! 100,346! 84,400 82,500 84,630! 70,628! 70,500 72,400',2)
seite('physiklehrerin','f',physik_s,physik_t,lippen=True,brauenfarbe='haar',manschette=s_mansch('f','kante'))
statur('physiklehrerin',schulter=.98,brust=.98,bauch=.98,huefte=1,arm=.92,bein=.88,mitte=-18)

# ================================================================ Grossvater: Silberhaar in geraden Bahnen, gestutzter Bart, Sakko, Kamm in der Brusttasche
palette('grossvater',dict(haar=.78,top=.76),haut='#D9A27C',haar='#DDE0DE',iris='#5B4630',lippen='#A0574A',top='#5B3B2A',hose='#3B3230',hemd='#F3F0E8',krawatte='#8C2F45',kamm='#E9B628',knopf='#C9A15A',stiefel='#23201F')
def kamm_v(T):
    T.fl('kamm','42,382! 84,374! 86,386! 44,394!',2).ls([f'{x},{393-(x-44)*.19:.0f} {x},{402-(x-44)*.19:.0f}' for x in range(47,86,5)],1.8)
def grossvater_extra(T): sakko(T,'m',452,590); kamm_v(T); T.fl('top','38,398! 88,389! 89,402! 39,411!',2)
BAHNEN=['-34,204 -30,172 -14,152','-22,198 -16,170 -2,150','-8,195 -2,168 10,149','8,194 14,168 22,150','22,196 30,172 34,156','35,202 42,182 44,168']
def grossvater_basis(t):
    schaedel(t,40,306,22,oben=180)
    t.fl('haar','-42,230! -50,200 -44,166 -20,146 8,142 34,148 52,170 56,200 46,230! 42,208! 26,199 2,196 -22,199 -37,208!').sch('haar_s',('52,170 56,200 47,228',7)).ls(BAHNEN,1.8)
    t.ls(['-14,214 2,211 18,214','-31,262 -26,270','35,262 30,270'],1.4)
def stutzbart(t):
    schmale_nase(2,266,26,9.5)(t); t.fl('haar','3,274! 14,271 26,275 34,284! 18,285 3,283! -12,285 -28,284! -20,275 -8,271!',2.2).ls(['12,275 14,283','-6,275 -8,283','22,277 25,283','-16,277 -19,283'],1.1)
gesicht('grossvater',grossvater_basis,stutzbart,kinn=306,y=242,mund=(3,292,13),lid=.8,brauen=A(rechts=(-35,-8,226,6.4),links=(39,12,225,6.4)),brauenfarbe='haar')
k=geruest('m',grossvater_extra); k['schuhart']='glatt'; k['manschette']=buendchen('m','hemd',1,2); K['grossvater']=k
hinten('grossvater','m',h_sakko('m',590),lang('m',590),ohne_taschen=True)
def grossvater_h(t): schopf(t,40,142,272); return t.ls([f'{x*.5:.0f},154 {x*1.1:.0f},200 {x*.8:.0f},266' for x in(-36,-24,-12,0,12,24,36)],1.6)
HINTEN['grossvater']=grossvater_h
def grossvater_s(t,m):
    s_kurz(t,m,'74,190! 68,168 80,148 110,139 146,142 172,158 184,186 183,212 172,238 156,252!',False); t.ls([m(q) for q in('80,178 112,156 164,170','88,184 122,168 176,190','98,188 134,180 178,208','162,206 172,212 170,232')],1.7)
    t.fl('haar',m('60,243! 72,239 86,243 94,253! 78,253 64,251!'),2.2)
seite('grossvater','m',grossvater_s,t_sakko('m',590),nase=4,brauenfarbe='haar',manschette=s_mansch('m','hemd'))
statur('grossvater',schulter=.8,brust=.8,bauch=.92,huefte=.88,arm=.76,bein=.78,mitte=-16,hand=.92)

# ================================================================ Junge mit dem Kursheft: Scheitel vom Opa, gelbe Regenjacke, Rucksackriemen
palette('kursjunge',dict(haar=.7,top=.8),haut='#DDA684',haar='#6A3520',iris='#3E6B5A',lippen='#A85A4C',top='#E9B628',hose='#2F5F58',riemen='#8300E9',metall='#C9CDD3',shirt='#F1E4C4',stiefel='#C42A40')
def kursjunge_extra(T):
    pulli(T,'f',False,False); T.fl('shirt','-34,312! 0,344 34,312! 26,356 0,368 -26,356!',2)
    T.ls(['0,366 0,566'],2.2); [T.k('metall',0,y,4,1.5) for y in(392,436,480,524)]
    for f in beidseits:
        T.fl('top',f('28,302! 48,308 64,328 58,350 34,366 4,374! 14,348 26,330'),2.4)
        T.fl('riemen',f('46,322! 64,328! 70,400 66,470 76,520! 62,522! 52,470 54,400'),2.2).fl('metall',f('50,418! 72,416! 72,428! 50,430!'),1.6)
        T.fl('top',f('22,494! 60,490! 64,532! 24,538!'),2)
def kursjunge_basis(t):
    schaedel(t,42,289,24,240)
    t.fl('haar','-43,236! -53,210 -50,178 -30,158 4,152 36,160 55,182 55,212 46,236! 43,214 36,202! 12,208 -10,202 -26,184! -30,200 -40,212!').sch('haar_s',('36,160 55,182 55,212 47,234',7)).ls(['-26,184 -18,170 0,162','-16,194 8,188 42,194','-10,182 14,176 48,184','-4,172 20,168 46,176'],1.5)
kindergesicht('kursjunge',kursjunge_basis,brauenfarbe='haar')
k=geruest('f',kursjunge_extra); k['schuhart']='gummi'; k['manschette']=buendchen('f','top',1.05,2); K['kursjunge']=k; kind('kursjunge')
def kursjunge_hk(T):
    h_pulli('f',bund=False)(T); T.fl('riemen','-52,352! 0,344 52,352! 62,400 62,500 54,534! 0,542 -54,534! -62,500 -62,400').fl('riemen','-44,440! 0,446 44,440! 46,510! 0,518 -46,510!',2.2).ls(['-43,456 0,463 43,456'],1.8).fl('metall','-5,458! 5,458! 5,472! -5,472!',1.6)
hinten('kursjunge','f',kursjunge_hk,ohne_taschen=True); HINTEN['kursjunge']=kurzhaar(42,150,270,240)
def kursjunge_t(T): t_pulli('f',bund=False)(T); T.fl('riemen','150,344! 182,346 214,372 222,430 216,500 190,528! 160,520! 156,430',2.6).fl('riemen','104,334! 118,330! 110,390 114,460 158,500! 152,510! 104,470 96,392',2.2)
neu_seite('kursjunge',s_kurz,kursjunge_t,nase=-3,brauenfarbe='haar',manschette=s_mansch('f'))

NAMEN=('nachbar','nachbarin','nachbarssohn','physiklehrerin','grossvater','kursjunge')
if __name__=='__main__': # python3 tools/figuren/rig/integration.py baut diese sechs Figuren
    import pathlib,rig,teamgesicht
    from bau_frontal import baue
    teamgesicht.anmelden(F)
    ziel=pathlib.Path(__file__).resolve().parents[3]/'shared/brand/figuren/rigs'
    for n_ in NAMEN:
        for endung,t in(('',rig.baue(n_)),('_front',baue(n_,'vorn',None)),('_ruecken',baue(n_,'hinten',None))): (ziel/f'{n_}{endung}.svg').write_text(t)
