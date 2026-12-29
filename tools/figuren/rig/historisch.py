"""Historische Figuren der Vulkaneifel. Entwurf, nur Vorderansicht. Aufbau wie dorf.py.
Regel (REGELN.md, Abschnitt 4): historisch korrekt und immer behutsam. Was belegt ist und was nicht, steht bei jeder Figur.

Mausefallenkraemer aus Neroth, um 1890
  belegt: Ware "von vorne bis hinten, von oben bis unten um den Leib gehaengt", an jedem Arm eine Schelle (Pannekoek, Heimatjahrbuch
  Vulkaneifel); gut gekleidet, um bei der Kundschaft einen guten Eindruck zu machen (Mausefallenmuseum, neroth.de); Rucksack
  (eifelschreiber.com); Waren: Korbfallen, Schneebesen, Kuchengitter.
  angenommen: Schnitt und Farben der Kleidung, Hutform. Die Haendler waren ortsansaessig, die Figur steht nicht fuer Jenische.
Familie aus Allscheid, Juli 1852
  belegt: 15 Familien, 53 Personen, mit Leiterwagen nach Rotterdam (Heimatjahrbuch Vulkaneifel 2003, 2021); fuer die Hocheifel blauer
  Kittel mit feinen weissen Streifen, Kopftuch, gekreuztes Brusttuch unter dem Schuerzenband, gestreifter Tirtei-Rock (Heimatjahrbuch
  Kreis Ahrweiler 1993, Stuecke meist um 1900).
  angenommen: dass man sich in Allscheid 1852 so kleidete, Schirmmuetze, Gepaeck, Zusammensetzung der Familie. Kein Abbild wirklicher Personen."""
import math,re
from form import pts,gedreht,Teil
from figuren import PAL
from frontal import K
import koepfe
from dorf import A,beidseits,gleich,spiegel,geruest,buendchen,hemdkragen,palette,gesicht,schaedel,schmale_nase,knollennase,ohr,SCH,SEITE

# ================================================================ Drahtwaren: aussen dunkle, innen helle Linie
def draht(T,linien,w=2.2):
    T.ls(linien,w+2.4).s('draht',linien,w)
def korbfalle(T,x,y,b=30,h=36):
    """Korbfalle: runder Drahtkorb auf einem Boden, oben der Trichter als Eingang, haengt an einer Oese. x,y Mitte des Bodens"""
    e=lambda r,yy,n=13:[(x+r*b*math.cos(2*math.pi*i/(n-1)),y+yy*h+r*b*.24*math.sin(2*math.pi*i/(n-1)),0) for i in range(n)]
    T.f('innen',f'{x-b},{y}! {x-b},{y-h*.55:.1f} {x-b*.62:.1f},{y-h*.95:.1f} {x},{y-h} {x+b*.62:.1f},{y-h*.95:.1f} {x+b},{y-h*.55:.1f} {x+b},{y}! {x},{y+b*.24:.1f}')
    draht(T,[f'{x+k*b:.1f},{y+b*.24*math.sqrt(1-k*k):.1f} {x+k*b*1.02:.1f},{y-h*.5:.1f} {x+k*b*.45:.1f},{y-h*.98:.1f}' for k in(-1,-.6,-.2,.2,.6,1)],1.5)
    draht(T,[e(1,0),e(1,-.48),e(.42,-.98)],1.9)
    draht(T,[f'{x-b*.4:.1f},{y-h:.1f} {x},{y-h*1.42:.1f} {x+b*.4:.1f},{y-h:.1f}'],1.7)
def schneebesen(T,x,y,w=0,l=74):
    q=lambda s:pts(gedreht(s,w,(0,0),x,y))
    draht(T,[q(f'0,{l*.42:.1f} {-r},{l*.72:.1f} 0,{l} {r},{l*.72:.1f} 0,{l*.42:.1f}') for r in(13,6)],1.6)
    draht(T,[q(f'0,0 0,{l*.44:.1f}')],3.4); draht(T,[q('0,0 -4,-5 0,-10 4,-5 0,0')],1.5)
def kuchengitter(T,x,y,r=27):
    ring=lambda k:[(x+r*k*math.cos(math.pi*i/8),y+r*k*math.sin(math.pi*i/8),0) for i in range(17)]
    draht(T,[f'{x+r*math.cos(a):.1f},{y+r*math.sin(a):.1f} {x-r*math.cos(a):.1f},{y-r*math.sin(a):.1f}' for a in(math.pi*i/4+.2 for i in range(4))],1.4); draht(T,[ring(.45),ring(1)],1.9)
def schelle(t,x,y,r=7.5):
    t.fl('messing',f'{x-r},{y+r}! {x-r*.8},{y-r*.5} {x},{y-r} {x+r*.8},{y-r*.5} {x+r},{y+r}! {x},{y+r*1.3}',2).k('messing',x,y+r*1.5,2.6,1.4)

# ================================================================ Mausefallenkraemer
palette('mausefallenkraemer',dict(weste=.76,hut=.74,leder=.74),haut='#E3B08C',haar='#5A3D28',iris='#4E6B3A',lippen='#B4574B',backe='#D68E70',top='#4A3B32',hose='#5B5A58',weste='#33503C',tuch='#E42441',hut='#3A3632',band='#1F1D1C',leder='#7A4F2E',draht='#D6DADB',innen='#6D665C',messing='#E9B628',stiefel='#2E2622',knopf='#B9A878')
def kraemer_extra(T):
    T.fl('hemd','-46,318! 0,350 46,318! 40,380 0,400! -40,380',2)
    T.fl('weste','-46,344! -6,408 0,412 6,408 46,344! 62,470 62,572! 30,580 0,594! -30,580 -62,572! -62,470')
    T.ls(['0,412 0,592'],1.6)
    for y in(432,462,492,522,552): T.k('knopf',5,y,3,1.2)
    hemdkragen(T)
    T.fl('tuch','-13,350! 13,350! 9,366! -9,366!',2).fl('tuch','-8,364! -20,392 -10,396! 0,374! 12,394! 21,388 8,364!',2)
    for g in(spiegel,gleich):
        q=SEITE['m'].split(); ex,ey=(float(v) for v in q[-1].rstrip('!').split(','))
        T.fl('top',g(f'46,312! 60,317 {" ".join(q[:-1])} {ex},{ey} {ex+4},606! 70,616 40,612! 34,520 36,440 42,366')).sch('top_s',(g(SCH['m'][0]),11 if g is gleich else -11))
        T.fl('top',g('42,306! 56,310 74,330! 80,372! 66,378! 70,392! 36,448! 38,390 40,350'),2.3)
    # Rucksackriemen, darueber zwei gekreuzte Schnuere mit der Ware
    for f in beidseits: T.fl('leder',f('62,318! 76,322! 90,396 96,470! 84,472! 77,400'),2.2)
    T.l('-66,322 -20,420 40,500 98,548',7).s('leder',['-66,322 -20,420 40,500 98,548'],4)
    T.l('66,322 20,420 -40,500 -98,548',7).s('leder',['66,322 20,420 -40,500 -98,548'],4)
    schneebesen(T,-30,412,8); schneebesen(T,34,404,-6)
    korbfalle(T,-66,468,30,38); korbfalle(T,67,474,29,37); kuchengitter(T,0,500,31)
    schneebesen(T,-24,546,6,86); schneebesen(T,25,550,-5,86); korbfalle(T,-78,606,36,46); korbfalle(T,78,610,36,46)
def kraemer_basis(t):
    schaedel(t,41,301,25,oben=196)
    for x in(-28,34): t.k('backe',x,264,7.5,0,5.5)
    for f in beidseits: t.fl('haar',f('43,246! 47,232 47,212 40,200! 37,222 38,240!'),2)
    t.fl('hut','-44,208! -46,176 -38,152 -18,146 2,152 24,145 42,153 50,178 48,208! 2,198').sch('hut_s',('42,153 50,178 48,206',9)).ls(['-14,150 0,164 18,150'],1.6)
    t.fl('band','-46,205! -46,188 2,180 50,188! 49,205! 2,196',2.2)
    t.fl('hut','-46,201! -62,204 -74,211! -56,218 -28,216 2,214 34,216 60,218 78,211! 66,204 49,201! 2,193',2.6)
def kraemer_nase(t):
    knollennase(3,264,9,22)(t)
    t.fl('haar','3,271! 14,268 28,272 36,281! 24,284 12,281 3,278 -6,281 -18,284 -30,281! -22,272 -8,268',2).ls(['10,274 24,277','-4,274 -18,277'],1.2)
gesicht('mausefallenkraemer',kraemer_basis,kraemer_nase,kinn=301,y=241,mund=(3,286,12),brauen=A(rechts=(-32,-8,231,4.8),links=(36,12,230.4,4.8)),brauenfarbe='haar')
def kraemer_schelle(t): t.l('137,520 152,529 172,522',6.4).s('leder',['137,520 152,529 172,522'],3.6); schelle(t,152,541,9)
k=geruest('m',kraemer_extra); k['schuhart']='glatt'; k['manschette']=buendchen('m','top',1,2); k['unterarmflecken']=kraemer_schelle; K['mausefallenkraemer']=k

# ================================================================ Auswanderer: blauer Kittel mit feinen Streifen, Halstuch, Schirmmuetze
palette('auswanderer',dict(muetze=.74),haut='#DDA884',haar='#7A5638',iris='#4C6E8C',lippen='#B4574B',top='#3F5F8A',streif='#B9C8DA',hose='#6A6258',tuch='#E9B628',muetze='#2F3540',stiefel='#4A3426',knopf='#E8E2D2',backe='#CF8C6C')
def auswanderer_extra(T):
    T.fl('top','0,346! 20,340 40,322! 58,318 '+SEITE['m']+'104,640! 60,654 0,660!'.replace('0,660!','0,660! -60,654 -104,640!')+' '+' '.join(f'{-x},{y}'+('!' if e else '') for x,y,e in reversed(pts('58,318 '+SEITE['m'])))+' -40,322! -20,340')
    T.s('streif',[f'{x*.62:.1f},{362+abs(x)*.05:.0f} {x*.8:.1f},480 {x*.94:.1f},{648-abs(x)*.1:.0f}' for x in range(-96,97,16) if x],1.3)
    T.sch('top_s',('101,362 95,404 99,430 95,470 93,510 97,554 103,636',12)).ls(['-104,628 -60,642 0,648 60,642 104,628','-60,560 -54,600 -58,640','44,570 50,606 46,642'],1.5)
    T.fl('top','-9,352! 11,352! 11,452! 1,460 -9,452!',2)
    for y in(384,412,440): T.k('knopf',1,y,3,1.2)
    T.fl('tuch','-48,312! -20,330 0,336 20,330 48,312! 50,330 24,352 0,358 -24,352 -50,330!',2.3).fl('tuch','-6,348! -22,384! -4,378! 2,356! 10,380! 24,376! 8,348!',2.2).k('tuch',1,352,7,2)
def auswanderer_basis(t):
    schaedel(t,42,303,26,oben=196)
    for x in(-29,35): t.k('backe',x,264,7.5,0,5.5)
    # Backenbart ohne Schnurrbart
    t.fl('haar','-45,226! -47,258 -42,284 -26,304 -10,313 4,315 20,312 34,303 46,284 50,258 48,226! 41,232 40,262 30,288 14,297 2,299 -12,297 -26,288 -36,262 -37,232!',2.4).ls(['-42,252 -38,272','-34,284 -26,296','-12,302 0,307','44,252 41,272','36,284 28,297'],1.3)
    t.fl('muetze','-46,212! -58,190 -48,170 -20,160 10,158 42,166 60,186 50,212! 2,202').sch('muetze_s',('42,166 60,186 50,210',9)).ls(['-34,176 -10,170 12,170'],1.3)
    t.fl('muetze','-46,212! -44,198 2,192 48,198! 50,212! 2,203',2.2).fl('muetze_s','-38,208! -10,202 16,202 42,208! 36,221 14,218 -10,218 -32,221!',2.4)
gesicht('auswanderer',auswanderer_basis,knollennase(3,265,9,22),kinn=303,y=243,mund=(3,282,13),brauen=A(rechts=(-32,-8,233,5),links=(36,12,232.4,5)),brauenfarbe='haar')
k=geruest('m',auswanderer_extra); k['schuhart']='glatt'; k['manschette']=buendchen('m','top',1,2); K['auswanderer']=k

# ================================================================ Auswanderin: Kopftuch, gekreuztes Brusttuch, Schuerze, Rock aus gestreiftem Tirtei
def rock(T,b0,y0,b1,y1,schritt=16):
    T.fl('rock',f'{-b0},{y0}! 0,{y0+8} {b0},{y0}! {b0*1.25:.0f},{y0+70} {b1*.9:.0f},{(y0+y1)/2:.0f} {b1},{y1}! {b1*.5:.0f},{y1+14} 0,{y1+18} {-b1*.5:.0f},{y1+14} {-b1},{y1}! {-b1*.9:.0f},{(y0+y1)/2:.0f} {-b0*1.25:.0f},{y0+70}')
    n=int(b1//schritt)
    T.s('rockstreif',[f'{b0*i/n*.96:.1f},{y0+8:.0f} {b1*.86*i/n:.1f},{(y0+y1)/2:.0f} {b1*.97*i/n:.1f},{y1+16-abs(i/n)*14:.0f}' for i in range(-n+1,n)],3)
    T.sch('rock_s',(f'{b0},{y0} {b0*1.25:.0f},{y0+70} {b1*.9:.0f},{(y0+y1)/2:.0f} {b1},{y1}',17)).ls([f'{-b1+1},{y1-12} {-b1*.5:.0f},{y1+2} 0,{y1+6} {b1*.5:.0f},{y1+2} {b1-1},{y1-12}'],1.5)
def schuerze(T,b0,y0,b1,y1):
    T.fl('schuerze',f'{-b0},{y0}! 0,{y0+8} {b0},{y0}! {b0*1.2:.0f},{y0+90} {b1},{y1}! {b1*.5:.0f},{y1+12} 0,{y1+15} {-b1*.5:.0f},{y1+12} {-b1},{y1}! {-b0*1.2:.0f},{y0+90}',2.6)
    T.sch('schuerze_s',(f'{b0},{y0} {b0*1.2:.0f},{y0+90} {b1},{y1}',9)).ls([f'{-b0*.4:.0f},{y0+16} {-b0*.55:.0f},{y0+90} {-b1*.45:.0f},{y1-30}',f'{b0*.3:.0f},{y0+20} {b0*.4:.0f},{y0+110} {b1*.3:.0f},{y1-50}'],1.4)
palette('auswanderin',dict(kopftuch=.76,rock=.76,schuerze=.76,brusttuch=.82),haut='#E3B495',haar='#6B4A30',iris='#4E6B3A',lippen='#B4574B',backe='#D8927A',top='#3A3230',hose='#5A3A38',kopftuch='#2F4A78',tupfen='#E8E2D2',brusttuch='#EFE6D0',rand='#E42441',rock='#7A3440',rockstreif='#C9A25A',schuerze='#3F5F8A',stiefel='#3A2A20')
def auswanderin_extra(T):
    pulli(T)
    rock(T,80,506,128,936); schuerze(T,60,506,84,850)
    for g in(spiegel,gleich):
        T.fl('brusttuch',g('30,322! 52,318 76,332! 84,362 60,410 20,456 -34,512! -52,500! -20,430 14,384 27,354')).ls([g('38,336 34,372 6,412 -26,462'),g('54,334 46,378 16,424 -18,476')],1.3).s('rand',[g('79,350 54,400 14,444 -38,498')],3)
        T.sch('brusttuch_s',(g('86,360 60,410 20,456 -30,506'),6 if g is gleich else -6))
    T.fl('schuerze','-84,498! 0,508 84,498! 85,516! 0,526 -85,516!',2.3)
def pulli(T): T.ls(['64,470 50,478 40,476','-64,476 -50,482'],1.4)
def kopftuch(t,b=52):
    t.fl('kopftuch','-54,248! -58,206 -46,170 -20,152 4,149 32,154 54,174 62,208 58,250! 44,292 14,312 2,314 -12,312 -40,292').sch('kopftuch_s',('54,174 62,208 58,250 44,290 16,311',10))
    t.f('haar','-38,214! -30,192 2,184 36,192 42,214! 30,214 4,204 -26,214!').fl('haut','-38,216! -40,238 -37,262 -25,282 -7,293 11,293 27,282 39,262 42,238 41,216! 28,206 3,199 -24,206',2.4)
    t.f('haar','-37,214! -30,200 2,190 34,200 40,214! 26,205 3,197 -24,205!').l('-37,215 -24,206 3,199 28,206 41,215',1.5)
    for x,y in((-46,196),(-32,174),(-8,164),(18,163),(40,176),(53,200),(-49,224),(54,228),(-46,254),(50,258),(-34,282),(40,282)): t.k('tupfen',x,y,2.6,0)
    # unter dem Kinn geknotet
    t.fl('kopftuch','-2,304! -26,322 -30,348! -10,342 4,316!',2.2).fl('kopftuch','6,304! 30,320 38,344! 16,342 2,316!',2.2).fl('kopftuch','-8,302! 12,302! 14,317! -10,317!',2.2)
def auswanderin_basis(t):
    kopftuch(t)
    for x in(-26,31): t.k('backe',x,260,8,0,5.6)
gesicht('auswanderin',auswanderin_basis,schmale_nase(2,259,21,8.5),kinn=293,y=237,mund=(3,275,13.5),lippen=True)
k=geruest('f',auswanderin_extra); k['schuhart']='glatt'; k['manschette']=buendchen('f','top',1.05,2); K['auswanderin']=k

# ================================================================ Tochter: Zoepfe, schlichtes hochgeschlossenes Kleid, Schuerze, Kopf im Verhaeltnis groesser
palette('auswanderkind',dict(rock=.78,schuerze=.82),haut='#E8BC9C',haar='#8A5F38',iris='#4C6E8C',lippen='#C46A5C',backe='#E09A82',top='#6F7F92',kragen='#EFE6D0',hose='#5A4A44',rock='#6F7F92',rockstreif='#8796A8',schuerze='#D8C9A6',band='#E42441',stiefel='#4A3426')
def kind_extra(T):
    T.ls(['0,372 0,500','-30,372 -34,430 -30,496','30,372 34,430 30,496'],1.4)
    for f in beidseits: T.fl('kragen',f('2,352! 22,346 40,324! 54,334 48,358 22,374 2,374!'),2.2)
    for y in(400,430,460): T.k('kragen',0,y,3,1.2)
    rock(T,80,500,122,848,18); schuerze(T,56,504,74,776); T.fl('schuerze','-82,494! 0,505 82,494! 83,510! 0,521 -83,510!',2.2)
KG=1.42
def kind_basis(t):
    for f in beidseits: # Zoepfe hinter den Schultern hervor
        t.fl('haar',f('36,250! 50,262 52,280 46,294 52,310 44,324! 34,312 38,296 30,280'),2.2).ls([f('34,276 44,268 51,276'),f('36,296 44,288 48,294')],1.3).fl('band',f('36,318! 52,322! 50,331! 35,327!'),1.8).fl('haar',f('37,329! 48,331! 46,346 40,344!'),1.8)
    ohr(t,40,240,.95,.8)
    t.fl('haut','-39,206! -42,232 -40,256 -28,278 -9,291 12,291 30,278 42,256 44,232 41,206! 0,186').sch('haut_s',('42,256 30,278 12,291 -9,291 -28,278 -40,256',6))
    t.fl('haar','-44,236! -52,208 -42,178 -16,162 6,160 30,164 50,182 56,210 46,236! 42,216 26,200 3,184! -20,200 -36,216').sch('haar_s',('30,164 50,182 56,210 47,232',8)).ls(['3,184 4,170 5,161','-12,190 -30,200 -42,220','-8,178 -30,186 -46,206','16,190 36,200 46,220','12,176 34,184 51,206'],1.3)
    for x in(-27,32): t.k('backe',x,263,8.5,0,6)
    for x,y in((-24,256),(-18,260),(-29,259),(28,256),(23,260),(34,259)): t.k('haut_s',x,y,1.3,0)
gesicht('auswanderkind',kind_basis,lambda t:t.l('-3,257 -5,261 1,264 7,262 9,258',2.2),kinn=291,y=239,mund=(3,275,12),augen=A(rechts=(-17,239,11,8),links=(21,238.4,10.4,8)),iris=5.6,brauen=A(rechts=(-31,-8,225,3.6),links=(35,12,224.4,3.6)),brauenfarbe='haar_s')
_kind=koepfe.VORN['auswanderkind']
koepfe.VORN['auswanderkind']=lambda N:{n:f'<g transform="translate(0 {308*(1-KG):.1f}) scale({KG})">{q}</g>' for n,q in _kind(N).items()}
k=geruest('f',kind_extra); k['schuhart']='glatt'; k['manschette']=buendchen('f','top',1.05,2); K['auswanderkind']=k

# ================================================================ Gepaeck der Familie: Reisetruhe und Buendel, Standpunkt bei 0,0
GEPAECK=dict(linie='#131211',holz='#8A5E36',holz_s='#6A4626',eisen='#4A4C50',tuch='#8C3A46',tuch_s='#6A2A34',tupfen='#E8E2D2')
def truhe():
    t=Teil(GEPAECK); t.fl('holz','-128,-96! 0,-99 128,-96! 126,0! 0,2 -126,0!').sch('holz_s',('128,-96 127,-50 126,0',14)).ls(['-126,-50 0,-48 126,-50','-90,-78 -40,-76 -10,-78','20,-24 60,-22 100,-25','-100,-22 -70,-20'],1.5)
    t.fl('holz','-134,-98! -130,-126 -96,-136 0,-139 96,-136 130,-126 134,-98! 0,-95').ls(['-130,-116 0,-122 130,-116','-60,-108 -20,-110'],1.5)
    for x in(-84,84): t.fl('eisen',f'{x-9},-137! {x+9},-137! {x+9},0! {x-9},0!',2.2); [t.k('holz_s',x,y,2.4,1) for y in(-120,-76,-34,-10)]
    t.fl('eisen','-14,-110! 14,-110! 13,-78 0,-70 -13,-78!',2.2).k('holz_s',0,-90,3.4,1.2)
    return str(t)
def buendel():
    t=Teil(GEPAECK); t.fl('tuch','-10,-84! -52,-78 -72,-46 -62,-10 -30,2 20,3 56,-6 68,-40 50,-76 12,-84!').sch('tuch_s',('50,-76 68,-40 56,-6 20,3',12))
    for x,y in((-40,-52),(-50,-24),(-18,-60),(-14,-30),(-24,-8),(14,-46),(20,-16),(40,-54),(46,-28)): t.k('tupfen',x,y,3,0)
    t.ls(['-8,-82 -28,-62 -38,-40','6,-82 8,-58 4,-40','12,-82 32,-64'],1.5).fl('tuch','-4,-86! -34,-112 -46,-104! -30,-86 -4,-78!',2.2).fl('tuch','6,-86! 34,-116 48,-106! 32,-86 6,-78!',2.2).fl('tuch','-10,-92! 12,-92! 13,-76! -10,-76!',2.2)
    return str(t)

# ================================================================ Festival: wie eine alte Fotografie (REGELN.md, Abschnitt 4)
def fotografie(g,k=.82):
    """Rueckkehr: Farben einer alten Fotografie, braun bis creme, ein Rest der eigenen Farbe bleibt"""
    def f(m):
        c=[int(m[0][i:i+2],16) for i in(1,3,5)]; L=(.3*c[0]+.59*c[1]+.11*c[2])/255; L=min(1,L*1.18+.05); a,b=(38,24,14),(255,236,190)
        return '#'+''.join(f'{round(v*(1-k)+(p+(q-p)*L)*k):02X}' for v,p,q in zip(c,a,b))
    return re.sub(r'#[0-9A-Fa-f]{6}\b',f,g)
SCHEIN='<filter id="schein" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="3"/><feGaussianBlur stdDeviation="9"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 .78  0 0 0 0 .32  0 0 0 .75 0"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>' # goldener Schein um die ganze Gruppe
