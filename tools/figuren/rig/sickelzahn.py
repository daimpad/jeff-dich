"""Sickelzahn, eitler Veranstalter im Clip 'Musikwettbewerb': eine glasierte Porzellanfigur, hinten hohl und zerbrochen.
Als einzige Figur ist das Gesicht ganz symmetrisch, Augenbrauen und Muster sind aufgemalt. Das Laecheln ist ein durchgehendes
weisses Band ohne einzelne Zaehne (mund.band, Wert 'strahlen' in rigs/mimik.js) und bleibt beim Sprechen und im Aerger stehen.
Vorn und hinten im Koerpermass, die Koepfe im Raster vor der Vergroesserung (GROSS). Das Rig haengt sich ueber anmelden() ein."""
import copy,math
from form import pts,gedreht
import koepfe,rumpf,teamgesicht
NAME='sickelzahn'; LEER=['0,400 0,401']; GROSS=koepfe.masz(0,298,1.13,298)
PAL_=dict(haut='#F3F4F1',haut_s='#C3D2DF',haut_h='#FFFFFF',haar='#2A4FA8',haar_s='#1E3C86',haar_h='#7FA2E6',iris='#2A4FA8',iris_h='#6D93DC',zunge='#B5473A',weiss='#FFFFFF',top='#F3F4F1',top_s='#C3D2DF',
 jacke='#EEF2F3',jacke_s='#BACBDB',jacke_h='#FFFFFF',revers='#2A4FA8',revers_h='#7FA2E6',hose='#EEF2F3',hose_s='#BACBDB',schwarz='#EEF2F3',lack='#2A4FA8',schuh1='#2A4FA8',glanz='#FFFFFF',metall='#E3B23C',gold='#D9A52E',
 kobalt='#2A4FA8',kobalt_h='#6D93DC',hohl='#1B2029',hohl_h='#333C4B',scherbe='#D5DEE6')
rechts=pts
def links(p): return [(-x,y,c) for x,y,c in pts(p)]
SEITEN=((rechts,1),(links,-1))
def sym(r): p=pts(r); return p+[(-x,y,c) for x,y,c in reversed(p) if abs(x)>.01]
# ---------------------------------------------------------------- Malerei auf der Glasur
def bluete(T,x,y,r):
    for i in range(5): a=math.radians(i*72-90); T.k('kobalt',x+r*.62*math.cos(a),y+r*.62*math.sin(a),round(r*.42,2),0)
    return T.k('gold',x,y,round(r*.3,2),0)
def ranke(T,f,q,blatt,m=1):
    T.s('kobalt',[f(q)],2)
    for x,y,w in blatt: a=math.radians(w); c,s=math.cos(a)*11*m,math.sin(a)*11*m; T.f('kobalt_h',f(f'{x},{y}! {x+c*.5-s*.35},{y+s*.5+c*.35} {x+c},{y+s}! {x+c*.5+s*.35},{y+s*.5-c*.35}'))
    return T
# ---------------------------------------------------------------- Lackschuh, die Hose faellt darueber
def schuh_frontal(t,m,vorn):
    if not vorn: return t.fl('lack',m('60,948! 58,985! 62,1000 80,1003.5 98,1003.5 111,1000 114,985! 112,948!'),2.6).ls([m('59,990 84,994 113,990')],1.4)
    t.fl('lack',m('60,948! 57,966 60,980 70,992 90,1001 112,1003.5 132,1002 143,995 142,985 132,975 122,962 113,948!'),2.6)
    return t.s('glanz',[m('92,972 108,978 122,986')],4).ls([m('62,983 78,994 100,999 124,998 142,992')],1.4)
def schuh_seite(f,B,kc,r):
    from form import bogen
    f.fl('lack',bogen(*kc,r,0,-180)+B('106,922 92,938 72,950 50,960 34,971 30,982! 60,990 100,990 128,983! 150,988 181,988! 182,960 176,930'))
    f.fl('linie',B('30,982! 60,990 100,990 128,983! 134,981! 134,989! 104,995 60,995.5 32,989!'),1).fl('linie',B('146,986! 181,986! 180,995! 148,995!'),1)
    return f.s('glanz',[B('52,966 68,958 84,949')],4)
# ---------------------------------------------------------------- Sakko
SAK='104,338! 100,366 94,392 92,410! 88,450 88,490 100,540 108,590! 84,602 60,606! '
def sakko(T,offen=52):
    for f,d in SEITEN:
        T.fl('jacke',f('36,302! 58,314 84,324 '+SAK+f'24,596 8,560! -4,{440+offen}! -4,{430+offen-10}! 24,400 40,350')).sch('jacke_s',(f('92,410 88,450 88,490 100,540 107,586'),12*d))
        T.f('jacke_h',f('62,402! 70,400! 64,450 66,500 74,560 76,584! 68,586! 58,540 54,490 56,446')).fl('jacke',f('54,532! 88,526! 91,540! 57,546!'),2)
        T.fl('revers',f(f'34,298! 52,308 70,322! 76,352! 58,352! 64,366! 40,410 -3,{430+offen}! 18,390 32,340'),2.4).s('revers_h',[f('56,372 40,398 20,428')],3)
    return T.k('metall',4,440+offen,4.6,1.8).k('metall',4,466+offen,4.6,1.8)
def extra_vorn(T):
    T.fl('top','-40,304! 40,304! 40,420! 2,500! -2,500! -40,420!',0).fl('top','-34,292! 0,300 34,292! 38,316! 0,330 -38,316!',2.2)
    for y in(346,368,392,416): T.k('gold',0,y,3.4,1.4)
    T.fl('revers','-4,322! -34,308! -32,338! -4,328! 4,328! 32,338! 34,308! 4,322!',2).k('gold',0,325,5,1.6); sakko(T)
    for f,d in SEITEN:
        T.s('gold',[f('33,300 32,340 18,392 5,480')],1.8).s('gold',[f('12,559 26,590 60,600.5 84,596.5 104,586')],2.4)
        ranke(T,f,'50,590 40,560 48,530 38,505',[(46,578,200),(44,560,-30),(45,540,190),(44,520,-40)]); bluete(T,44*d,498,12); bluete(T,82*d,566,10)
    bluete(T,74,396,11); return ranke(T,rechts,'74,404 72,420 78,434',[(73,418,160),(76,428,20)])
LOCH='-44,338! -20,330 6,334! 14,326! 40,336 56,352! 50,372! 60,392 58,440 62,462! 54,480 50,520! 34,548 8,560! -2,552! -30,556 -52,530! -48,504! -60,480 -62,430! -54,412! -60,380 -56,356'
def extra_hinten(T):
    T.fl('jacke',sym('0,300! 30,300 52,308! 60,314 84,324 '+SAK+'30,612 0,612!'))
    for f,d in SEITEN:
        T.sch('jacke_s',(f('92,410 88,450 88,490 100,540 107,586'),12*d)).s('gold',[f('105,585 84,597 60,601 30,607 0,607')],2.4); bluete(T,84*d,564,10); T.f('jacke_h',f('80,350! 86,350! 82,390 78,430! 74,430!'))
    # innen hohl: gebrochener Rand, dunkler Hohlraum, dahinter die Innenwand
    innen=lambda q:[(x*.82+2,447+(y-447)*.9,c) for x,y,c in pts(q)]
    T.fl('revers_h',LOCH,3).f('scherbe',[(x*.9+1,445+(y-445)*.94,c) for x,y,c in pts(LOCH)]).fl('hohl',innen(LOCH),2)
    T.f('hohl_h',innen('-44,338! -20,330 6,334! 14,326! 40,336 56,352! 30,362 0,360 -30,368 -46,400! -50,470 -52,530! -48,504! -60,480 -62,430! -54,412! -60,380 -56,356'))
    T.ls(['56,352 68,346! 74,354! 84,350','-62,430 -72,424! -76,434! -86,430','8,560 14,572! 8,580! 14,592'],1.8)
    return T.fl('revers','0,290 28,292 47,300! 57,318! 32,330 0,333! -32,330 -57,318! -47,300! -28,292',2.4)
def manschette(t,x,y,w,h,l): return t.fl('top',gedreht(f'{-h},{-l/2}! 0,{-l/2+5} {h},{-l/2}! {h},{l/2}! 0,{l/2+6} {-h},{l/2}!',w,(0,0),x,y),2.6)
# ---------------------------------------------------------------- Kopf von vorn und hinten
AUGE='9.5,226.5! 15,220 25,219 34,224! 28,231.5 18,233 12,230.5'; MUND='-20,264.6 -10,265.8 0,266 10,265.8 20,264.6'
def ohr(t):
    for f,_ in SEITEN: t.fl('haut',GROSS(f('43,222! 50,215 54.5,221 52,236 47,246 41,248!')),3.4).l(GROSS(f('47,223 50,228 47,238')),1.5)
    return t
def kopf_vorn(N):
    m=GROSS; o={}; R=lambda x,y:m([(x,y,0)])[0][:2]; M=lambda f:lambda s:m(f(s))
    def basis():
        t=ohr(N().f('haut_s',m('-29,262! 29,262! 29,296! 14,304 0,306 -14,304 -29,296!'))); t.fl('haut',m(sym('0,172 28,177 43,196 46,222 43.5,248 37,268 24,286 11,295 0,296')),3.4)
        for f,d in SEITEN: t.sch('haut_s',(M(f)('45.5,226 43.5,248 37,268 24,286 11,295'),7*d))
        return t.f('haut_h',m('-26,196! -14,190 0,188 14,190 26,196! 12,199 0,200 -12,199'))
    def augen(t,zu,eng):
        for f,d in SEITEN: t.f('haut_s',M(f)('9,226! 14,217.5 25,216 35.5,223.5! 30,229 14,230'))
        if not zu: t.roh(teamgesicht.AN)
        for f,d in SEITEN:
            g=M(f); x,y=R(21*d,225.8)
            if zu==d: t.l(g('9,227! 16,231.5 26,231 35.5,225!'),3.2)
            elif eng: t.f('weiss',g('9.5,227! 18,224.5 34,223.5! 28,231 18,232 12,230.5')).k('iris',x,y+1.2,5.4,0,4.2).k('linie',x,y+1.2,3,0,3.2).k('weiss',x-1.6,y-.6,1.2,0).l(g('8.5,227! 18,224 35.5,223.5!'),3.4).l(g('13,232 20,233.6 28,231.6'),1.5)
            else: t.f('weiss',g(AUGE)).k('iris',x,y,6.1,0,6.8).k('linie',x,y,3.2,0,3.7).k('weiss',x-2.1,y-2.4,1.6,0).l(g('9,227! 15,221 25,220 35.5,224.5!'),3.2).l(g('13,232 20,234.6 28,232.4'),1.5)
        return t if zu else t.roh(teamgesicht.AUS)
    def rest(n,t):
        for f,d in SEITEN: t.f('kobalt',M(f)('9.5,217! 13,212! 24,205 33,202 42,204! 33,208.5 22,212.5!' if n=='aerger' else '8.5,211! 10,205.5! 22,201 31,201.5 41,209! 31,207 20,207.5!'))
        t.f('haut_h',m('-2.2,212! 2.2,212! 3.2,240 0,246 -3.2,240')).l(m('-7.5,248 -4.5,252.5 0,254 4.5,252.5 7.5,248'),2.1)
        if n=='ernst': t.l(m(MUND),2.6)
        elif n=='singen': t.fl('mund',m('-15,262! -7,263.5 0,264 7,263.5 15,262! 12.5,275 7,281 0,282.5 -7,281 -12.5,275'),2.6).f('weiss',m('-12.5,264! 0,265.4 12.5,264! 11,270.5 0,272 -11,270.5'))
        elif n=='lachen': t.fl('weiss',m('-24,260! -11,263.5 0,264 11,263.5 24,260! 17,274 8,279.5 0,280 -8,279.5 -17,274'),2.6)
        else: t.fl('weiss',m('-21,262! -10,264.5 0,265 10,264.5 21,262! 15,272.5 7,276.5 0,277 -7,276.5 -15,272.5'),2.6)
        if n not in('ernst','singen'): t.ls([m(q) for q in('-24.5,257.5 -24.8,261.5 -22.4,264.6','24.5,257.5 24.8,261.5 22.4,264.6')],1.7)
        t.l(m('-7,287 0,288.4 7,287' if n in('singen','lachen') else '-7,284 0,285.4 7,284'),1.6)
        # Haar in drei grossen Wellen, wie gegossen und bemalt
        t.fl('haar',m('-45,230! -54,212 -53,188 -46,168 -30,152 -6,146 0,140 14,136 36,142 50,156 56,176 55,204 46,230! 42,212 38,194! 24,198 6,192 -4,180! -16,192 -32,196 -39,204!'),3.4)
        t.f('haar_h',m('-42,186! -36,168 -22,158 -8,156! -22,166 -32,178 -36,194!')).f('haar_h',m('12,146! 30,150 42,162 46,180! 36,166 24,158 8,156!'))
        return t.ls([m(q) for q in('-4,180 -4,164 0,150','-14,188 -26,180 -32,168','14,194 26,184 28,170','30,196 42,188 46,176')],2).s('gold',[m('-40,205 -32,197 -16,193 -4,181 6,193 24,199 38,195')],2.3)
    for n in('neutral','lachen','singen','ernst','aerger','zwinkern'): o[n]=str(rest(n,augen(basis(),1 if n=='zwinkern' else 0,n=='aerger')))
    return teamgesicht.leben(NAME,o,m,N().pal)
def kopf_hinten(t):
    m=GROSS; ohr(t).fl('haar',m(sym('0,140 30,144 50,160 56,186 54,212 46,238 30,256 10,262 0,263')),3.4)
    for f,_ in SEITEN: t.f('haar_h',m(f('20,150! 38,162 47,184 48,206! 40,186 30,168')))
    return t.ls([m(q) for q in('0,144 6,170 0,200 8,230 2,260','-24,152 -18,190 -28,220 -20,252','26,152 32,190 22,222 26,250')],2)
GESICHT=dict(augen={n:dict(weiss=f(AUGE),pupille=(*f('21,225.8')[0][:2],3.2,3.7),iris=(6.1,6.8),glanz=(-2.1,-2.4,1.6),blick=(6.5,2.4),wimpern=3.2,unterlinie=1.5) for n,f in(('rechts',links),('links',rechts))},
 brauen=dict(rechts=(-41,-8.5,206),links=(8.5,41,206)),mund=MUND,strich=2.6,kinn=296,weite=13,band=12.5,hub=5)
# ---------------------------------------------------------------- Seite
BAND_='71,254! 79,254.6 90,250.6! 87,257 80,260.4 72,260!'
def kopf_seite(t):
    t.f('haut','77,170! 73,184 71.5,198 74.5,211 71,223 63.5,235.5 65,239.6 72.5,242.5! 71.5,246.5 69,250.6 71,254! 72,260! 80,260.6 87,257! 92,266 108,266 122,254 128,250! 146,247! 158,240! 158,178! 112,160! 82,166!')
    t.f('haut_h','76,188! 82,185 92,187 96,190! 86,192 78,197').f('haut_s','77,211! 82,204.5 92,204.5 100,211! 96,219 88,223.5 79,222')
    t.l('77,170 73,184 71.5,198 74.5,211 71,223 63.5,235.5 65,239.6 72.5,242.5! 71.5,246.5 69,250.6 71,254',3).l('70,239.4 73.4,237.4 76.6,239.6',2)
    t.fl('weiss',BAND_,2.2).l('92.4,245.6 95,250 93,254.6',1.7)
    t.fl('haut','160,204! 151,196 139,198 133,211 135,227 143,238 153,238!').l('155,206 144,205 140,216 145,229',1.5)
    t.fl('haar','76,181! 64,172 59,155 67,139 84,130 104,120 132,117 160,124 182,142 193,168 193,198 185,226 170,250! 158,246 153,238! 159,222 160,204! 152,193 141,194! 133,206 130,220! 123,202 118,183! 104,188 88,185!')
    t.f('haar_h','68,170! 68,154 82,142 102,138! 90,148 80,160 80,178!').f('haar_h','122,126! 150,128 172,146 182,172! 168,152 148,140 118,138!')
    return t.ls(['88,184 90,164 106,146','118,183 124,162 146,146','141,194 152,176 172,170','160,206 174,200 186,202'],1.8).s('gold',['77,183.4 88,186.8 104,189.8 117,185 121.6,203 128.6,220'],2.2)
def rumpf_seite(T):
    T.f('haut','88,286! 98,286 104,296 106,316! 100,338! 164,338! 160,290 156,236! 122,246!').f('haut_s','90,289! 118,274 158,250! 159,280! 134,300 105,304! 100,292').ls(['88,288.6 98,289 104,298 106,314','158,244 160,270 162,300'],3)
    T.fl('top','104,322! 88,344 78,374 74,404 75,440 80,478! 124,470! 122,326!').s('gold',['77,404 78,440 83,474'],1.8)
    for y,x in((346,92),(368,85),(392,80)): T.k('gold',x,y,2.4,1.2,3.4)
    T.fl('jacke','112,324! 98,350 90,384 84,420 80,452 79,482! 72,520 66,558 66,592! 92,606 144,608 198,594! 196,556 187,520 183,470 189,424 190,392 186,364 177,336 166,308! 146,322 128,330!')
    T.sch('jacke_s',('189,424 183,470 187,520 196,556 198,590',11)).f('jacke_h','98,410! 104,408! 98,460 92,520 88,586! 80,584! 84,520 92,456')
    T.fl('revers','116,322! 104,336 94,356! 86,384! 98,388! 90,402! 80,474! 98,440 112,404 126,340!',2.4).s('revers_h',['101,398 95,422 87,450'],3).k('metall',82,488,3.4,1.6,4.4).k('metall',79,514,3.4,1.6,4.4)
    T.fl('top','103,302! 128,300 158,284! 165,306! 140,322 106,326!',2.2).fl('revers','122,330! 146,320 163,300! 174,318! 154,336 130,350!',2.4)
    T.fl('revers','106,313! 90,304! 86,332! 104,326!',2).k('gold',107,320,4,1.6,5)
    # die Rueckwand fehlt: gebrochene Kante und Hohlraum hinter dem Arm
    k='184,350! 172,360! 177,382 166,402! 171,428 160,452! 167,478 163,500! 174,516! 189,530! 187,520 183,470 189,424 190,392 187,366'
    T.fl('revers_h',k,2.6).fl('hohl','183,362! 178,364! 183,384 173,404! 178,430 167,453! 173,478 170,498! 178,509! 184.5,512! 181.5,470 187,424 187.6,392',1.6).ls(['163,500 154,506! 156,516! 148,522','166,402 157,398! 152,404!'],1.8)
    T.s('gold',['67,584 92,598 144,600 197,586'],2.4); ranke(T,rechts,'104,596 96,566 106,538 98,512',[(100,584,200),(98,566,-30),(103,546,190),(102,526,-40)]); bluete(T,102,503,11); bluete(T,150,566,11)
    return T
def anmelden(K,F,PAL):
    """traegt Farben, Masse, Koepfe und Gesicht ein; Koerperbau wie 'lederfigur'"""
    PAL[NAME]=dict(PAL_); k=copy.deepcopy(K['lederfigur']); k.pop('schuhart',None)
    glatt=dict(risse={},hosenlinien=[],schenkellinien=[],schienenlinien=[]); hals='-36,250! -36,304 -50,320 -64,331 -80,340 -92,352! -84,372! -60,400! 60,400! 84,372! 92,352! 80,340 64,331 50,320 36,304 36,250!'
    top=dict(form='0,344! 20,339 35,326 42,308! 58,316 80,326! 92,366 86,392 84,410! 80,450 80,490 90,540 98,580! 60,590 0,590!',linien=LEER,fein=LEER,schatten=[])
    k['vorn'].update(glatt,hals=hals,halslinien=LEER,extra=extra_vorn,top=top); k['hinten'].update(glatt,extra=extra_hinten,top=top,gesaess=[],gesaesslinien=[])
    k.update(schuh=schuh_frontal,armlinien=dict(ober=[],unter=[]),manschette=lambda t:manschette(t,150,556,-9,23,12),schiene=('33.5,785 35,815 38,850 39,900 37,964!','86,785 90,815 94,850 98,900 103,964!')); K[NAME]=k
    koepfe.VORN[NAME]=kopf_vorn; koepfe.HINTEN[NAME]=kopf_hinten; teamgesicht.V[NAME]=GESICHT; setattr(rumpf,NAME,rumpf_seite)
    f=copy.deepcopy(F['lederfigur'])
    for n in('muetze','ohrschmuck','zotten','zotten_hinten','lippen','kieferlinien'): f.pop(n,None)
    f.update(haar='120,250! 130,250! 130,256!',haarlinien=[],ohr='120,250! 124,250! 124,254!',ohrlinien=[],gesicht='100,240! 120,240! 120,260!',gesichtlinie='110,250 112,252',nase=[]) # eigener Kopf in kopf_seite
    f.update(kopf=kopf_seite,schuh=schuh_seite,creole=[],nacken=(136,282),kieferpunkt=(128,244),zaehne=0,brauenton='kobalt',hosenlinien=dict(schenkel=[],schiene=[]),armlinien=dict(ober=[],unter=[]),
     kiefer='72,258! 72,260! 70.5,264 73.5,269 72.4,277 75,284.5 81,289 90,288.6! 108,280! 130,256! 138,240! 130,226! 118,230! 88,250!',kieferlinie='72,260 70.5,264 73.5,269 72.4,277 75,284.5 81,289 90,288.6',
     oben='72,260 76,260.8 82,260 87,257',unten='72,260 76,260.8 82,260 87,257',
     weiss='79,213! 84,209.4 91,210 95.5,214.4! 90,219.6 84,221.6 80,219',iris=(83.6,215.4,3.6,5),lid='76,214.6 81,208.8 90,208.4 99,213.4',unten_lid='94,217 89,221 84,223 80,222.4',zu='76.4,216 82,220 90,219.6 99,215',braue='73,199.6! 78,203! 88,197.6 105,203! 97,193.6 84,192.4',
     schiene=('113,776 119,812 122,850 120,900 114,938!','169,777 177,808 180,850 181,900 184,938!'),manschette=lambda t:manschette(t,136,560,15,20,12))
    f['schatten']=dict(f['schatten'],kiefer=[],haar=[],ohr=[],schiene=[('hose_s',('169,777 177,808 180,850 181,900 183,932',11))]); F[NAME]=f
