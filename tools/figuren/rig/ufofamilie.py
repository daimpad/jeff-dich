"""Figuren aus „Der Reifen“: die Ufo-Familie, Campinggaeste mit je einem Extra (Mutter dritter Arm, Vater drittes Auge, Kind Fuehler),
und die Sonderkommission aus der Hauptstadt. Vorn, hinten und Seite, Aufbau wie dorf.py. Ohne Waffen, Marken und Schrift."""
from form import pts,wuschel,locken,gedreht
from figuren import PAL,F
from frontal import K
from koepfe import HINTEN
from statur import statur
from dorf import (A,beidseits,gleich,spiegel,geruest,buendchen,hemdkragen,palette,gesicht,schaedel,schmale_nase,knollennase,ohr,brille,SCH,SEITE,
 hinten,lang,hkragen,falten,h_sakko,h_pulli,schopf,straehnchen,langhaar,kurzhaar,sakko,pulli,knopfleiste,seite,s_top,s_kurz,s_falten,
 s_ohr,s_mansch,s_bob,s_kragen,t_pulli,t_sakko,kind,kindergesicht,neu_seite,S_SCH,s_dutt)

# ---------------- Tennissocken in Sandalen
def sandale_v(t,m,vorn):
    if vorn:
        t.ls([m('66,944 82,950 104,948')],1.4)
        t.fl('sohle',m('66,984! 80,991 98,994 120,991 140,983! 140,997 128,1002 108,1004 84,1002 69,997!'),2.2)
        t.fl('riemen',m('70,962! 88,952 112,950 130,960! 137,975! 116,966 92,968 76,980!'),2.2).fl('riemen',m('60,936! 84,944 108,938! 110,950! 84,957 60,950!'),2.2).k('metall',*m('106,946')[0][:2],3.4,1.3)
    else:
        t.fl('sohle',m('59,984! 86,989 112,987! 137,980! 137,992 113,1000 98,1003 76,1003 60,998!'),2.2).fl('riemen',m('61,944! 86,950 111,944! 111,958! 86,964 61,958!'),2.2)
    return t
def sandale_s(f,B,kc,r2):
    from form import pts as p_
    x,y=kc; f.fl('schuh1',p_(f'{x+r2*.86},{y+14} {x+r2*.8},{y-20}! {x+r2*.8},{y-62}! {x-r2*.78},{y-62}! {x-r2*.78},{y-20}! {x-r2},{y+6}')+B('106,919 95,931 81,942 63,949 47,955 38.5,964 35,976! 60,984 90,984 120,980 150,976 181,970! 179,944 175,929'))
    f.fl('sohle',B('30,972! 60,980 90,981 120,978 150,974 184,966! 185,984! 150,991 112,993 62,993 30,985!'),2.4)
    f.fl('riemen',B('52,951! 70,943 86,936! 104,962 108,980! 88,981 76,981! 66,964'),2.2).fl('riemen',B('110,934! 146,942 178,934! 180,948! 146,956 104,948!'),2.2).k('metall',*B('128,945')[0][:2],3.4,1.3)
def sandalen(name):
    P=PAL[name]; P.pop('stiefel',None); P.update(schuh1='#EFEBDF',schuh2='#EFEBDF',schuh3='#EFEBDF',schuh1_s='#C6C0B0',riemen='#7A4A28',sohle='#4A3226',kappe='#EFEBDF')
    k=K[name]; k.pop('stiefel',None); k['stiefel']=K['fotofigur']['stiefel']; k['schuh']=sandale_v; k.pop('schuhart',None)
def sandalen_s(name): F[name].pop('turnschuh',None); F[name]['schuh']=sandale_s

# ================================================================ Mutter: Regenjacke, Hochsteckfrisur, der dritte Arm haelt den Emaillebecher
palette('ufomutter',dict(jacke=.78,becher=.8),haut='#7CC3B4',haar='#C4552B',iris='#8300E9',lippen='#A83A4A',top='#E9B628',hose='#6E5B4A',jacke='#E9B628',futter='#23402F',becher='#E9E4D8',kaffee='#4A2A1A',knopf='#23402F',gold='#E9B628',muster='#8300E9')
def dritter_arm(T,seite_=False):
    """kommt unter dem rechten Arm aus der Jacke und haelt den Becher vor dem Bauch"""
    if seite_: q=lambda s:[(x*.62+58,y,c) for x,y,c in pts(s)]
    else: q=gleich
    T.fl('jacke',q('-66,418! -44,404 -20,424 0,452 14,468! 2,494! -22,486 -46,470 -70,456!')).sch('jacke_s',(q('2,494 -22,486 -46,470 -70,456'),8)).ls([q('-50,424 -40,436 -40,450')],1.4)
    T.fl('futter',q('10,462! 24,470! 10,500! -4,490!'),2.2)
    T.fl('becher',q('22,440! 58,440! 56,492! 26,492!'),2.4).f('becher_s',q('48,442! 57,442! 55,491! 46,491!')).fl('kaffee',q('22,440! 34,434 48,434 58,440! 48,446 32,446'),1.8).l(q('58,452 74,454 74,476 57,480'),4.6).s('becher',[q('58,452 74,454 74,476 57,480')],2)
    T.fl('haut',q('14,470! 26,458 42,458 47,464 42,470 47,476 42,482 45,489 38,494 22,494 8,488!'),2.4).ls([q('30,470 42,470'),q('30,482 42,482')],1.6)
def ufomutter_extra(T):
    hemdkragen(T,'futter',4,1.05); T.ls(['0,352 0,566'],1.6)
    for y in(376,400,520,546): T.k('knopf',5,y,3,1.3)
    for f in beidseits: T.fl('jacke',f('30,518! 76,510! 80,552! 34,560!'),2).fl('jacke',f('28,514! 78,505! 79,522! 30,531!'),2)
    dritter_arm(T)
def ufomutter_basis(t):
    t.fl('haar','-20,150! -34,128 -26,102 0,92 28,100 38,126 24,152!').ls(['-20,130 -8,110 14,108','-8,142 8,124 28,122'],1.5)
    schaedel(t,39,296,21,236,176)
    t.fl('haar','-42,236! -52,206 -44,170 -18,148 8,145 36,156 52,184 52,212 45,238! 40,206 20,186 -6,184! -24,198 -36,214').sch('haar_s',('36,156 52,184 52,212 46,236',7)).ls(['-6,184 -4,166 4,150','-20,190 -26,172 -18,156','18,186 26,170 22,154','34,198 42,182 38,166'],1.4)
    t.fl('muster','-30,158! 2,146 34,158! 36,170! 2,158 -32,170!',2)
gesicht('ufomutter',ufomutter_basis,schmale_nase(2,261,22,9),kinn=296,y=240,mund=(3,277,15),lippen=True,brauenfarbe='haar_s')
k=geruest('f',ufomutter_extra); k['manschette']=buendchen('f','futter',1.1,2); K['ufomutter']=k; sandalen('ufomutter')
hinten('ufomutter','f',h_pulli('f',bund=False),ohne_taschen=True)
def ufomutter_h(t):
    schopf(t,41,146,272); straehnchen(t,41,146,272); t.fl('haar','-22,152! -36,128 -26,102 0,92 26,102 36,128 22,152! 0,160').ls(['-18,136 0,112 18,122','-6,146 10,132 24,134'],1.5); return t.fl('muster','-28,160! 0,150 28,160! 29,171! 0,161 -29,171!',2)
HINTEN['ufomutter']=ufomutter_h
def ufomutter_t(T):
    s_top(T,'f'); s_falten(T,'f'); T.fl('jacke','96,520! 146,518! 146,556! 98,558!',2); s_kragen(T,'f','futter')
    T.fl('jacke','112,424! 80,412 52,430 26,450! 34,478! 60,466 92,470 116,462!').sch('jacke_s',('34,478 60,466 92,470 116,462',7)).fl('futter','30,446! 16,452! 24,482! 38,478!',2.2)
    T.fl('becher','-26,430! 8,430! 6,482! -22,482!',2.4).f('becher_s','-2,432! 7,432! 5,481! -4,481!').fl('kaffee','-26,430! -9,425 8,430! -9,435',1.8).fl('haut','22,452! 6,446 -10,450 -14,458 -8,464 -14,471 -8,478 10,484 26,480!',2.4).ls(['-8,464 6,464','-8,474 6,474'],1.6)
seite('ufomutter','f',s_dutt('150,152! 150,120 172,100 200,108 212,134 200,160 178,172!'),ufomutter_t,lippen=True,brauenfarbe='haar_s',manschette=s_mansch('f')); sandalen_s('ufomutter')
statur('ufomutter',schulter=1.04,brust=1.06,bauch=1.12,huefte=1.12,arm=1,bein=1.04,mitte=4)

# ================================================================ Vater: Hawaiihemd, Angelhut, das dritte Auge auf der Stirn, Sonnenbrille mit drei Glaesern am Hemd
palette('ufovater',dict(hut=.78),haut='#D9A9C6',haar='#4B3A5E',iris='#B5791A',lippen='#9C5A74',top='#1F6F78',hose='#B79A6B',hut='#D8CDAE',band='#E42441',blatt='#5FA083',bluet='#E9B628',hemd='#1F6F78',knopf='#F3F0E8',glas='#1B1D24',backe='#C2809F')
BLATT=((-72,400,20),(60,392,-30),(-40,470,60),(78,476,10),(-96,520,-20),(36,540,40),(-30,570,0),(98,566,-50),(-74,592,30))
def blumen(T,orte,s=1):
    import math
    for i,(x,y,w) in enumerate(orte):
        q=lambda p:gedreht(p,w,(0,0),x,y)
        T.f('blatt',q('-24,0! -8,-10 12,-8 24,0! 10,8 -8,9'))
        for a in range(5): T.k('bluet',x+7*math.cos(a*1.257+i),y+7*math.sin(a*1.257+i),5.4,0)
        T.k('band',x,y,3.2,0)
def ufovater_extra(T):
    T.f('haut','-50.5,262! 50.5,262! 50.5,304 60,323! 40,346 0,378 -40,346 -60,323! -50.5,304').f('haut_s','-50.5,262! 50.5,262! 50.5,318! 30,336 0,340 -30,336 -50.5,318!')
    blumen(T,BLATT); hemdkragen(T,'top',4,1.3); knopfleiste(T,380,606,5)
    for x,y in((-78,440),(-56,444),(-34,442)): T.fl('glas',f'{x-10},{y-7}! {x+10},{y-7}! {x+8},{y+6} {x},{y+10} {x-8},{y+6}!',2)
    T.ls(['-82,433 -56,436 -30,435'],2.6)
def ufovater_basis(t):
    schaedel(t,50,324,32,252,200)
    for f in beidseits: t.fl('haar',f('47,254! 58,246 60,226 52,208! 46,224!'),2.2)
    t.fl('weiss','-15,222! -7,213 11,212 20,221! 11,230 -7,230',2.6).k('iris',2,221,6,0).k('linie',2,221,3,0).k('weiss',0,218.6,1.3,0).l('-16,217 -7,208 11,207 21,216',1.5)
    t.fl('hut','-46,196! -50,166 -34,146 0,140 36,146 52,166 50,196! 0,204').sch('hut_s',('36,146 52,166 50,194',9)).fl('band','-48,186! 0,195 51,186! 51,198! 0,206 -48,198!',2).fl('hut','-48,194! 0,203 51,194! 68,204 80,216! 40,208 0,210 -38,208 -76,217! -64,204',2.6)
    t.ls(['-34,314 -12,320 10,321 32,316'],1.5)
gesicht('ufovater',ufovater_basis,knollennase(3,280,11,20),kinn=324,y=255,mund=(4,303,17),augen=A(rechts=(-21,255,10.4,6.6),links=(27,254.4,9.8,6.6)),brauen=A(rechts=(-37,-10,241,4.6),links=(43,17,240.4,4.6)),brauenfarbe='haar')
k=geruest('b',ufovater_extra,False); K['ufovater']=k; sandalen('ufovater')
def ufovater_hk(T): blumen(T,[(-x,y,-w) for x,y,w in BLATT]+[(0,440,15),(6,520,-30)]); h_pulli('b',bund=False)(T)
hinten('ufovater','b',ufovater_hk,ohne_taschen=True)
def ufovater_h(t):
    schopf(t,51,170,296,252,weite=1.12); t.fl('hut','-50,200! -54,168 -36,146 0,140 36,146 54,168 50,200! 0,208').sch('hut_s',('36,146 54,168 50,198',9)).fl('band','-52,188! 0,198 52,188! 52,200! 0,210 -52,200!',2); return t.fl('hut','-50,196! 0,206 50,196! 66,206 80,220! 40,232 0,235 -40,232 -80,220! -66,206',2.6)
HINTEN['ufovater']=ufovater_h
def ufovater_t(T):
    s_top(T,'b'); blumen(T,((52,420,10),(110,400,-30),(180,420,40),(40,500,-10),(112,480,20),(190,510,0),(60,570,30),(140,570,-20))); s_falten(T,'b'); s_kragen(T,'b')
def ufovater_s(t,m):
    s_kurz(t,m,linien=False)
    t.fl('weiss',m('70,197! 76,188 87,186 97,194! 87,201 77,202'),2.2).k('iris',*m('80,194')[0][:2],4.6,0).k('linie',*m('79,194')[0][:2],2.2,0)
    t.fl('hut',m('76,164! 74,136 92,120 126,114 162,120 182,140 186,170! 128,176')).sch('hut_s',(m('162,120 182,140 186,168'),9)).fl('band',m('75,150! 126,156 184,154! 186,170! 128,174 76,166!'),2).fl('hut',m('76,160! 54,168 38,180! 72,176 126,180 184,186 210,198! 204,180 186,164! 128,172'),2.6)
seite('ufovater','b',ufovater_s,ufovater_t,nase=3,brauenfarbe='haar'); sandalen_s('ufovater')
statur('ufovater',schulter=.92,brust=.92,bauch=1.02,huefte=.94,arm=.84,bein=.9,mitte=-6)

# ================================================================ Kind: zwei Fuehler, Kapuzenpulli mit Ringplanet, Zahnluecke
palette('ufokind',dict(saturn=.8),haut='#A6CE6A',haar='#5A2A86',iris='#C2541E',lippen='#6E8A3A',top='#E42441',hose='#2F5F78',planet='#E9B628',saturn='#F3EEE2',schnur='#F3EEE2',knubbel='#E9B628')
def ufokind_extra(T):
    pulli(T,'f',True,False)
    for f in beidseits: T.fl('top',f('26,302! 46,308 62,326 58,346 38,364 12,378 0,384! 0,362! 14,350 24,332'),2.4)
    for x in(-10,10): T.l(f'{x},374 {x*1.3},410',4.4).s('schnur',[f'{x},374 {x*1.3},410'],2.2)
    T.k('planet',0,462,25,2.2).fl('saturn','-44,478! -18,474 18,462 44,444! 50,450 20,474 -16,486 -42,488!',2)
def fuehler(t,l):
    for a,b,c in l: q=f'{a[0]},{a[1]} {b[0]},{b[1]} {c[0]},{c[1]}'; t.l(q,8).s('haut',[q],4).k('knubbel',*c,9.5,2.4)
def ufokind_basis(t):
    fuehler(t,(((-16,170),(-26,136),(-44,112)),((22,170),(34,134),(30,104))))
    schaedel(t,42,289,24,240)
    t.fl('haar','-43,238! -54,214 -54,184 -36,160 -8,152 16,152 42,162 56,186 55,214 46,238! 44,214! 34,204 20,214! 8,202 -6,213! -18,203 -30,214! -38,210').sch('haar_s',('42,162 56,186 55,214 47,236',7)).ls(['-34,204 -30,184 -14,168','-6,202 0,182 6,166','20,204 26,186 24,170'],1.4)
kindergesicht('ufokind',ufokind_basis,brauenfarbe='haar')
k=geruest('f',ufokind_extra); k['manschette']=buendchen('f','top',1.05,2); K['ufokind']=k; sandalen('ufokind'); kind('ufokind')
hinten('ufokind','f',lambda T:(h_pulli('f')(T),T.fl('top','-46,314! -26,304 26,304 46,314! 56,338 36,372 0,388 -36,372 -56,338',2.6)),ohne_taschen=True)
def ufokind_h(t): fuehler(t,(((16,170),(26,136),(44,112)),((-22,170),(-34,134),(-30,104)))); schopf(t,42,150,270,240); straehnchen(t,42,150,270); return t
HINTEN['ufokind']=ufokind_h
def ufokind_s(t,m):
    P=lambda x,y:m(f'{x},{y}')[0][:2]; fuehler(t,((P(112,160),P(104,126),P(80,104)),(P(136,158),P(142,120),P(130,92)))); s_kurz(t,m)
def ufokind_t(T): t_pulli('f')(T); T.fl('top','150,294! 172,296 192,314 198,338 184,354! 170,346 156,328!',2.6).ls(['166,304 182,318 186,340'],1.5)
neu_seite('ufokind',ufokind_s,ufokind_t,nase=-3,brauenfarbe='haar',manschette=s_mansch('f')); sandalen_s('ufokind')

# ================================================================ Kommissarin: strenger Bob, langer Trenchcoat mit Guertel, Klappe an der Schulter
TRENCH=dict(haut_=.76)
def trench(T,art,saum):
    sakko(T,art,430,saum,knopf='knopf',taschen=False); ex=float(SEITE[art].split()[-1].split(',')[0])
    for y in(470,560): T.k('knopf',-24,y,3.6,1.3).k('knopf',22,y,3.6,1.3)
    T.fl('guertel',f'{-ex+4},506! 0,516 {ex-4},506! {ex-2},528! 0,538 {-ex+2},528!',2.3).fl('metall','-13,512! 15,512! 15,540! -13,540!',2).fl('guertel','-6,518! 8,518! 8,534! -6,534!',1.4)
    for f in beidseits: T.fl('top',f(f'44,318! 60,322 {80 if art=="f" else 92},338! {76 if art=="f" else 88},350! 58,336 42,330!'),2.2)
palette('kommissarin',dict(guertel=.76),haut='#C98A6A',haar='#23222A',iris='#2F6F73',lippen='#B3123A',top='#8D8468',hose='#2B2E3A',guertel='#6E6549',krawatte='#8300E9',hemd='#F3F0E8',knopf='#3A3428',stiefel='#23222A')
def kommissarin_basis(t):
    t.fl('haar','-30,160! -52,184 -57,224 -58,270 -54,302! -30,304! -36,250! 42,250! 36,304! 60,302! 62,270 61,224 56,184 34,160!').ls(['-48,220 -48,262 -44,298','52,220 53,262 49,298'],1.4)
    schaedel(t,38.5,296,20,ohren=False)
    t.fl('haar','-41,232! -44,200 -32,168 -4,154 14,154 40,166 50,198 45,232! 45,220! 2,216 -40,220!').sch('haar_s',('40,166 50,198 46,230',7)).ls(['-24,216 -20,190 -8,170','2,214 4,190 6,168','26,216 26,192 18,170'],1.4)
gesicht('kommissarin',kommissarin_basis,schmale_nase(2,262,24,8),kinn=296,y=240,mund=(3,278,12),lippen=True,brauen=A(rechts=(-31,-8,227,4.6),links=(35,12,226.4,4.6)))
k=geruest('f',lambda T:trench(T,'f',640)); k['schuhart']='glatt'; k['manschette']=buendchen('f','guertel',1.08,2); K['kommissarin']=k
def trench_h(art,saum):
    def z(T):
        ex=float(SEITE[art].split()[-1].split(',')[0]); h_sakko(art,saum)(T); T.fl('guertel',f'{-ex+4},506! 0,516 {ex-4},506! {ex-2},528! 0,538 {-ex+2},528!',2.3).ls([f'{-ex+8},400 0,418 {ex-8},400'],1.8)
    return z
hinten('kommissarin','f',trench_h('f',640),lang('f',640),ohne_taschen=True); HINTEN['kommissarin']=langhaar(43,152,304,56,2)
def trench_s(art,saum):
    def z(T):
        t_sakko(art,saum)(T); x0,x1=dict(m=(62,194),f=(64,188))[art]; T.fl('guertel',f'{x0-1},506! {x0+40},515 {x1-40},514 {x1+1},504! {x1+1},526! {x1-40},536 {x0+40},537 {x0-1},528!',2.3)
    return z
seite('kommissarin','f',s_bob(290,192),trench_s('f',640),lippen=True,manschette=s_mansch('f','guertel'))
statur('kommissarin',schulter=1.1,brust=1.04,bauch=1,huefte=1.02,arm=1.02,bein=.92,mitte=-14)

# ================================================================ Kommissar: lang und duenn, Seitenscheitel, Schnurrbart, Brille, kurzer Trenchcoat
palette('kommissar',dict(guertel=.76),haut='#9DB4D6',haar='#8A5A2B',iris='#3A2A1A',lippen='#7A6A8A',top='#5E6B6E',hose='#3A3428',guertel='#46524F',krawatte='#E42441',hemd='#E8E2D2',knopf='#23222A',brille='#23222A',stiefel='#3A2A22')
def kommissar_basis(t):
    schaedel(t,38,308,19,236,172); t.fl('haar','-41,230! -50,200 -42,170 -16,154 16,152 42,166 52,196 45,230! 42,204 34,188! 10,192 -18,186 -30,176! -36,200').sch('haar_s',('42,166 52,196 46,228',7)).ls(['-30,176 -4,172 26,176','-26,168 0,162 30,168'],1.4)
def schnurrbart(t):
    schmale_nase(2,264,25,8)(t); t.fl('haar','3,270! 14,268 26,274 32,282! 18,281 3,279! -12,281 -26,282! -20,274 -8,268!',2.2)
gesicht('kommissar',kommissar_basis,schnurrbart,kinn=308,y=240,mund=(3,289,11),davor=brille('brille',240,13.5),lidfalte=False,brauenfarbe='haar',brauen=A(rechts=(-31,-8,221,4.4),links=(35,12,220,4.4)))
k=geruest('m',lambda T:trench(T,'m',616)); k['schuhart']='glatt'; k['manschette']=buendchen('m','guertel',1.04,2); K['kommissar']=k
hinten('kommissar','m',trench_h('m',616),lang('m',616),ohne_taschen=True); HINTEN['kommissar']=kurzhaar(40,150,270)
def kommissar_s(t,m):
    s_kurz(t,m); t.fl('haar',m('60,244! 70,240 84,243 92,252! 78,252 64,251!'),2.2); t.l(m('72,207 92,206 94,222 78,226 70,218 72,207'),4).s('brille',[m('72,207 92,206 94,222 78,226 70,218 72,207')],2).l(m('94,212 134,210'),3)
seite('kommissar','m',kommissar_s,trench_s('m',616),nase=5,brauenfarbe='haar',manschette=s_mansch('m','guertel'))
statur('kommissar',schulter=.8,brust=.78,bauch=.82,huefte=.82,arm=.74,bein=.74,mitte=-24)

NAMEN=('ufomutter','ufovater','ufokind','kommissarin','kommissar')
if __name__=='__main__': # python3 tools/figuren/rig/ufofamilie.py baut diese fuenf Figuren
    import pathlib,rig,teamgesicht
    from bau_frontal import baue
    teamgesicht.anmelden(F)
    ziel=pathlib.Path(__file__).resolve().parents[3]/'shared/brand/figuren/rigs'
    for n_ in NAMEN:
        for endung,t in(('',rig.baue(n_)),('_front',baue(n_,'vorn',None)),('_ruecken',baue(n_,'hinten',None))): (ziel/f'{n_}{endung}.svg').write_text(t)
