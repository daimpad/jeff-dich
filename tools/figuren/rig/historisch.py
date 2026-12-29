"""Historische Figuren der Vulkaneifel. Vorn, hinten und Seite, Aufbau wie dorf.py.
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
import math
from form import pts,gedreht,Teil
from figuren import PAL
from frontal import K
import koepfe
import dorf,rumpf,teamgesicht
import gesicht as gesichtsmasse
from figuren import F
from koepfe import HINTEN
from statur import statur
from dorf import (A,beidseits,gleich,spiegel,geruest,buendchen,hemdkragen,palette,gesicht,schaedel,schmale_nase,knollennase,ohr,SCH,SEITE,
 hinten,lang,hkragen,falten,h_sakko,h_muetze,schopf,straehnchen,seite,s_top,s_kurz,s_ohr,s_falten,s_mansch,s_haube,S_UMRISS,S_RUECK,S_SCH)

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
palette('mausefallenkraemer',dict(sack=.78,weste=.76,hut=.74,leder=.74),haut='#E3B08C',haar='#5A3D28',iris='#4E6B3A',lippen='#B4574B',backe='#D68E70',top='#4A3B32',hose='#5B5A58',weste='#33503C',tuch='#E42441',hut='#3A3632',band='#1F1D1C',leder='#7A4F2E',sack='#8C8062',draht='#D6DADB',innen='#6D665C',messing='#E9B628',stiefel='#2E2622',knopf='#B9A878')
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
palette('auswanderer',dict(muetze=.74,tuch=.82),haut='#DDA884',haar='#7A5638',iris='#4C6E8C',lippen='#B4574B',top='#3F5F8A',streif='#B9C8DA',hose='#6A6258',tuch='#E9B628',muetze='#2F3540',stiefel='#4A3426',knopf='#E8E2D2',backe='#CF8C6C')
def auswanderer_extra(T):
    T.roh('<g data-rock="">')
    T.fl('top','0,346! 20,340 40,322! 58,318 '+SEITE['m']+'104,640! 60,654 0,660!'.replace('0,660!','0,660! -60,654 -104,640!')+' '+' '.join(f'{-x},{y}'+('!' if e else '') for x,y,e in reversed(pts('58,318 '+SEITE['m'])))+' -40,322! -20,340')
    T.s('streif',[f'{x*.62:.1f},{362+abs(x)*.05:.0f} {x*.8:.1f},480 {x*.94:.1f},{648-abs(x)*.1:.0f}' for x in range(-96,97,16) if x],1.3)
    T.sch('top_s',('101,362 95,404 99,430 95,470 93,510 97,554 103,636',12)).ls(['-104,628 -60,642 0,648 60,642 104,628','-60,560 -54,600 -58,640','44,570 50,606 46,642'],1.5)
    T.roh('</g>').fl('top','-9,352! 11,352! 11,452! 1,460 -9,452!',2)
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
    T.roh('<g data-rock="">'); rock(T,80,506,128,936); schuerze(T,60,506,84,850); T.roh('</g>')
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
    T.roh('<g data-rock="">'); rock(T,80,500,122,848,18); schuerze(T,56,504,74,776); T.roh('</g>'); T.fl('schuerze','-82,494! 0,505 82,494! 83,510! 0,521 -83,510!',2.2)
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

# ================================================================ Rueckansichten
def schleife(T,f,y,b=1):
    """Schuerzenschleife mit zwei langen Enden"""
    for g in beidseits: T.fl(f,g(f'{-4*b},{y}! {20*b},{y+24} {30*b},{y+92}! {15*b},{y+96} {-3*b},{y+8}!'),2.2).fl(f,g(f'0,{y}! {24*b},{y-17} {41*b},{y-9} {39*b},{y+12} {20*b},{y+13}!'),2.2)
    T.k(f,0,y+1,7*b,2)
def kraemer_h(T):
    h_sakko('m',604)(T)
    for f in beidseits: T.fl('leder',f('50,316! 66,321! 70,372! 54,372!'),2.2)
    schneebesen(T,-84,420,9,92); schneebesen(T,84,424,-9,92)
    T.fl('sack','-60,352! 0,344 60,352! 76,420 80,500! 62,536 0,545 -62,536 -80,500! -76,420').sch('sack_s',('60,352 76,420 80,500 64,534',12)).ls(['-70,470 -48,480 -40,500','66,486 44,498 36,518'],1.5)
    T.fl('sack','-64,350! -40,336 40,336 64,350! 69,412! 0,442 -69,412!').ls(['-62,404 0,431 62,404'],1.4)
    for x in(-34,34): T.fl('leder',f'{x-7},346! {x+7},346! {x+7},462! {x},470! {x-7},462!',2).fl('messing',f'{x-10},440! {x+10},440! {x+10},454! {x-10},454!',1.8)
    kuchengitter(T,0,500,29); korbfalle(T,-56,606,33,45); korbfalle(T,56,609,33,45); draht(T,['-56,541 -52,530 -44,524','56,544 52,532 44,526'],1.6)
hinten('mausefallenkraemer','m',kraemer_h,lang('m',604),ohne_taschen=True)
def kraemer_kh(t):
    schopf(t,41,180,284); straehnchen(t,41,196,284)
    t.fl('hut','-50,208! -52,178 -44,153 -26,145 -4,152 16,146 36,152 44,176 42,208! -4,214').sch('hut_s',('16,146 36,152 44,176 42,206',9)).ls(['-20,150 -4,166 12,150'],1.6)
    return t.fl('band','-51,206! -51,188 -4,196 44,188! 44,206! -4,214',2.2).fl('hut','-51,200! -68,204 -80,211! -62,221 -32,228 -2,229 28,227 54,220 72,211! 60,204 44,200! -4,211',2.6).ls(['-66,212 -32,218 -2,219 28,217 60,211'],1.3)
HINTEN['mausefallenkraemer']=kraemer_kh

def auswanderer_h(T):
    q='58,318 '+SEITE['m']+'104,640!'; T.roh('<g data-rock="">')
    T.fl('top','0,336! 20,332 42,316! '+q+' 60,654 0,660! -60,654 '+' '.join(f'{-x},{y}'+('!' if e else '') for x,y,e in reversed(pts(q)))+' -42,316! -20,332')
    T.s('streif',[f'{x*.62:.1f},{356+abs(x)*.05:.0f} {x*.8:.1f},480 {x*.94:.1f},{648-abs(x)*.1:.0f}' for x in range(-96,97,16)],1.3)
    T.sch('top_s',(SCH['m'][0]+' 103,636',12)).ls(['-104,628 -60,642 0,648 60,642 104,628','-60,560 -54,600 -58,640','44,570 50,606 46,642'],1.5)
    T.roh('</g>').ls(['-92,372 -44,390 0,394 44,390 92,372'],1.5); falten(T,'m')
    T.fl('tuch','-48,310! -20,302 20,302 48,310! 54,328 28,356 0,384! -28,356 -54,328!',2.4).sch('tuch_s',('54,328 28,356 2,382',6)).ls(['-46,320 0,334 46,320','-6,340 -2,356 0,372'],1.3)
hinten('auswanderer','m',auswanderer_h,ohne_taschen=True)
HINTEN['auswanderer']=h_muetze(43,158,212,240,284,teile=lambda t:t.l('-49,199 0,207 49,199',1.6).ls(['-34,178 -8,170 16,171'],1.3))

def auswanderin_h(T):
    T.roh('<g data-rock="">'); rock(T,80,506,128,936)
    for g in beidseits: T.fl('schuerze',g('80,506! 70,509! 82,600 96,740 100,846! 112,843! 110,740 98,600'),2)
    T.roh('</g>')
    T.fl('brusttuch','0,318 30,314 54,316! 78,334 86,360! 62,412 30,456 0,496! -30,456 -62,412 -86,360! -78,334 -54,316! -30,314').sch('brusttuch_s',('86,360 62,412 30,456 2,494',7)).s('rand',['-82,362 -58,412 -28,454 0,488 28,454 58,412 82,362'],3)
    T.ls(['-44,330 -30,380 -8,440','44,330 30,380 8,440','0,340 1,400 0,452'],1.3)
    T.fl('schuerze','-84,498! 0,508 84,498! 85,516! 0,526 -85,516!',2.3); schleife(T,'schuerze',512)
hinten('auswanderin','f',auswanderin_h,ohne_taschen=True)
def auswanderin_kh(t):
    t.fl('kopftuch','0,148 30,152 54,174 62,208 59,250 56,290! 40,318 18,346 0,364! -18,346 -40,318 -56,290! -59,250 -62,208 -54,174 -30,152').sch('kopftuch_s',('54,174 62,208 59,250 56,288',10)).ls(['-55,262 -24,280 0,284 24,280 55,262','-30,300 -14,316 0,322 14,316 30,300'],1.4)
    for x,y in((-44,190),(-22,170),(6,164),(32,174),(48,200),(-50,226),(-26,206),(0,200),(24,212),(46,238),(-36,246),(-8,238),(18,252),(-44,282),(-18,298),(10,304),(36,290),(0,342),(-22,326),(20,330)): t.k('tupfen',x,y,2.6,0)
    return t
HINTEN['auswanderin']=auswanderin_kh

def kind_h(T):
    T.ls(['0,344 0,500','-34,372 -38,430 -32,496','34,372 38,430 32,496'],1.4)
    for y in(376,410,444,478): T.k('kragen',5,y,3,1.2)
    T.roh('<g data-rock="">'); rock(T,80,500,122,848,18)
    for g in beidseits: T.fl('schuerze',g('80,500! 71,503! 80,580 86,680 88,772! 99,769! 98,680 94,580'),2)
    T.roh('</g>')
    T.fl('schuerze','-82,494! 0,505 82,494! 83,510! 0,521 -83,510!',2.2); schleife(T,'schuerze',507)
    T.fl('kragen','0,306 26,304 44,314! 58,334! 44,356 0,362! -44,356 -58,334! -44,314! -26,304',2.3).l('0,340 0,362',2)
hinten('auswanderkind','f',kind_h,ohne_taschen=True)
def kind_zopf(t,f):
    t.fl('haar',f('36,250! 50,262 52,280 46,294 52,310 44,324! 34,312 38,296 30,280'),2.2).ls([f('34,276 44,268 51,276'),f('36,296 44,288 48,294')],1.3).fl('band',f('36,318! 52,322! 50,331! 35,327!'),1.8).fl('haar',f('37,329! 48,331! 46,346 40,344!'),1.8)
def kind_kh(t):
    t.f('haut','-24,270! 24,270! 25,302! -25,302!').ls(['-24,280 -25,302','24,280 25,302'],2.2)
    for f in beidseits: kind_zopf(t,f)
    t.fl('haar','0,160 30,163 50,180 56,210 50,244 40,268 20,284! 6,276 0,268! -6,276 -20,284! -40,268 -50,244 -56,210 -50,180 -30,163').sch('haar_s',('30,163 50,180 56,210 50,244 40,268',8))
    return t.ls(['0,161 1,210 0,268','-6,176 -26,206 -38,252','-14,170 -40,196 -48,232','6,176 26,206 38,252','14,170 40,196 48,232','-4,214 -14,240 -20,270','4,214 14,240 20,270'],1.3)
HINTEN['auswanderkind']=lambda t:(t.roh(f'<g transform="translate(0 {308*(1-KG):.1f}) scale({KG})">'),kind_kh(t),t.roh('</g>'),t)[-1]

# ================================================================ Seitenansichten, Blick nach links
def kraemer_s(T):
    # Rucksack hinter dem Ruecken, darunter die Ware
    korbfalle(T,226,612,31,45); draht(T,['226,547 224,536 222,528'],1.6)
    T.fl('sack','176,346! 214,340 248,356 264,404 268,470 260,522! 226,540 184,534!').sch('sack_s',('248,356 264,404 268,470 260,520',12)).fl('sack','172,344! 206,330 240,342 262,368! 266,420! 236,430 206,424!',2.6).fl('leder','236,400! 250,398! 254,470! 242,474!',2).fl('messing','235,440! 257,437! 258,451! 237,454!',1.8)
    s_top(T,'m',saum_=604)
    T.fl('hemd','92,322! 108,318! 104,350 84,404! 76,392 82,352',2).fl('weste','84,350! 100,360! 86,410 92,574! 66,568! 70,490 68,440 66,404 71,376',2).ls(['76,384 74,440 76,566'],1.2)
    for y in(420,452,484,516,548): T.k('knopf',73,y,2.8,1.2)
    T.fl('hemd','92,334! 92,312 100,303! 118,307 134,302! 118,330 104,348!',2).fl('tuch','92,338! 104,342! 98,356! 86,352!',2).fl('tuch','90,352! 72,374 72,390! 88,380 98,356!',2)
    T.fl('top','104,340! 128,318! 116,362! 104,366! 108,382! 84,446! 82,400 92,362',2.3).fl('top','118,322! 140,302 156,288! 172,298 178,316! 156,330 128,344!',2.4); s_falten(T,'m')
    # Riemen, Schnur und Ware an der Seite
    T.l('166,312 122,344 104,410 118,470 186,500',8.5).s('leder',['166,312 122,344 104,410 118,470 186,500'],5.4)
    T.l('72,424 110,500 194,548',6.6).s('leder',['72,424 110,500 194,548'],3.8)
    schneebesen(T,84,430,6,84); korbfalle(T,76,560,27,38); kuchengitter(T,168,560,25); schneebesen(T,122,520,4,86)
def kiefer_s(t,m):
    """weicher Uebergang vom Kiefer in den Hals"""
    t.f('haut',m('118,236! 152,236! 153,262! 138,263 118,270 100,277! 104,262'))
UNTER_HUT='74,190! 74,176 90,166 126,164 160,165 182,178 187,212 181,242 160,264!' # kurzes Haar, das nicht ueber die Kopfbedeckung ragt
def kraemer_mansch(t): s_mansch('m')(t); t.l('118,512 134,522 150,519',6).s('leder',['118,512 134,522 150,519'],3.4); schelle(t,131,535,8.5)
def kraemer_ks(t,m):
    kiefer_s(t,m); s_kurz(t,m,UNTER_HUT,False); t.ls([m('166,200 172,214 166,234'),m('174,204 178,216 172,230')],1.3)
    m_=lambda q:m([(x,y-9,c) for x,y,c in pts(q)])
    t.fl('hut',m_('72,192! 70,164 80,146 100,140 122,149 144,140 164,147 178,166 183,194! 128,196')).sch('hut_s',(m_('164,147 178,166 183,192'),9)).ls([m_('104,144 122,162 140,144')],1.6)
    t.fl('band',m_('70,192! 71,174! 126,180 180,176! 184,194! 128,199'),2.2).fl('hut',m_('72,184! 50,188 32,199! 66,206 126,207 190,204 222,199! 206,188 182,184! 128,195'),2.6)
    t.fl('haar',m('58,246! 66,241.6 82,242 96,250 106,252! 98,260 84,256 72,250.6 62,251!'),2).ls([m('74,246 88,250 98,254')],1.2)
seite('mausefallenkraemer','m',kraemer_ks,kraemer_s,nase=3,brauenfarbe='haar',manschette=kraemer_mansch,wange=True)

def auswanderer_s(T):
    T.roh('<g data-rock="">')
    T.fl('top','94,330! 80,350 71,376 66,404 68,440 68,490 64,560 60,642! 96,655 150,656 206,640! 200,560 '+S_RUECK['m'].split(' ',1)[1])
    T.s('streif',['84,366 80,440 80,560 77,644','100,360 96,440 96,560 94,650','116,354 113,440 113,560 112,652','132,350 130,440 131,560 131,653','148,342 148,440 149,560 151,653','164,334 166,440 167,560 171,650','178,342 183,440 183,560 190,644'],1.3)
    T.sch('top_s',('197,392 197,424 193,462 194,505 200,560 205,638',11)).ls(['61,630 96,643 150,644 205,628','150,570 158,606 152,644'],1.5).roh('</g>'); s_falten(T,'m')
    T.fl('tuch','90,336! 92,318 102,306! 122,310 146,298 162,284! 176,296 192,326! 200,352! 176,348 150,334 118,348!',2.4).sch('tuch_s',('162,284 176,296 192,326 200,350',6)).fl('tuch','88,334! 104,340! 100,352! 86,348!',2).fl('tuch','88,348! 70,370 68,388! 84,380 98,352!',2)
def auswanderer_ks(t,m):
    kiefer_s(t,m)
    t.f('haar',m('118,206! 134,206! 134,240 124,264 104,277 88,283! 74,281 69,268! 76,262 90,264 104,254 114,236!')).ls([m('126,226 122,246 112,258'),m('116,246 106,262 92,270'),m('86,268 80,274 80,279')],1.3).l(m('68.5,266 73,281 88,284 105,278 124,265'),2.8)
    s_kurz(t,m,UNTER_HUT,False); t.ls([m('166,206 172,218 166,236'),m('174,210 178,220 172,232')],1.3)
    m_=lambda q:m([(x,y-9,c) for x,y,c in pts(q)])
    t.fl('muetze',m_('68,190! 54,168 72,146 120,138 168,144 196,164 188,200! 150,200 110,194')).sch('muetze_s',(m_('168,144 196,164 188,198'),9)).fl('muetze',m_('68,192! 68,178! 126,184 190,186! 188,204! 126,200'),2.2).fl('muetze_s',m_('76,188! 56,190 40,202! 62,208 88,204 98,196!'),2.4).ls([m_('84,160 118,152 150,154')],1.3)
seite('auswanderer','m',auswanderer_ks,auswanderer_s,nase=3,brauenfarbe='haar',manschette=s_mansch('m'),wange=True)
for n_ in('mausefallenkraemer','auswanderer'): F[n_]['braue']=dorf.lage('m')('71,208.5! 74,211! 84,205 91,203.5 101,207! 90,200.5 80,202.5')
F['auswanderer']['schatten']['kiefer']=[('haar',(dorf.lage('m')('72,266 71,273.5 75,280 82,282 89,280 104,270'),-9))]

def rock_s(T,y0,y1,b=1,schritt=7):
    """Rock von der Seite; b weitet den Saum"""
    x=lambda v:128+(v-128)*b
    T.fl('rock',f'66,{y0}! 126,{y0+8} 188,{y0-2}! 206,{y0+100} {x(224):.0f},{y1-170} {x(236):.0f},{y1-6}! {x(190):.0f},{y1+12} {x(106):.0f},{y1+14} {x(42):.0f},{y1-2}! {x(46):.0f},{y1-170} 54,{y0+100}')
    T.s('rockstreif',[f'{66+122*k:.0f},{y0+8*math.sin(math.pi*k)+2:.0f} {54+152*k:.0f},{y0+100} {x(46+178*k):.0f},{y1-170} {x(42+194*k):.0f},{y1-4+16*math.sin(math.pi*k):.0f}' for k in((i+1)/(schritt+1) for i in range(schritt))],3)
    T.sch('rock_s',(f'188,{y0} 206,{y0+100} {x(224):.0f},{y1-170} {x(236):.0f},{y1-8}',16)).ls([f'{x(43):.0f},{y1-14} {x(106):.0f},{y1+2} {x(190):.0f},{y1} {x(235):.0f},{y1-18}'],1.5)
def schuerze_s(T,y0,y1,b=1):
    x=lambda v:128+(v-128)*b
    T.fl('schuerze',f'66,{y0}! 134,{y0+8}! 140,{y0+100} {x(140):.0f},{y1-90} {x(136):.0f},{y1}! {x(90):.0f},{y1+8} {x(43):.0f},{y1-8}! {x(46):.0f},{y1-90} 54,{y0+100}',2.6).ls([f'92,{y0+20} 88,{y0+100} {x(86):.0f},{y1-40}',f'116,{y0+24} 118,{y0+110} {x(116):.0f},{y1-60}'],1.4)
    T.fl('schuerze',f'65,{y0-8}! 126,{y0+1} 189,{y0-10}! 189,{y0+8}! 126,{y0+18} 64,{y0+10}!',2.3)
    T.fl('schuerze',f'186,{y0-2}! 202,{y0+20} 212,{y0+86}! 199,{y0+90} 184,{y0+8}!',2.2).fl('schuerze',f'186,{y0-2}! 200,{y0-20} 216,{y0-14} 214,{y0+8} 198,{y0+10}!',2.2).k('schuerze',187,y0,6.5,2)
def auswanderin_s(T):
    s_top(T,'f'); T.roh('<g data-rock="">'); rock_s(T,506,936); schuerze_s(T,506,850); T.roh('</g>')
    T.fl('brusttuch','92,330! 94,317 104,306! 124,310 144,298 158,284! 177,302 187,332 190,364! 168,390 128,430 92,498! 66,496! 67,480 66,440 66,396 71,368 80,346').sch('brusttuch_s',('190,364 168,390 128,430 94,496',6)).s('rand',['187,363 164,389 124,428 88,496'],3).ls(['104,336 92,380 82,440 76,490','130,324 120,370 100,430','156,308 158,346 142,390'],1.3)
    T.fl('schuerze','65,498! 126,507 189,496! 189,514! 126,524 64,516!',2.3).k('schuerze',187,506,6.5,2)
def auswanderin_ks(t,m):
    t.fl('haar',m('72,190! 72,178! 100,180! 116,206! 104,206 92,192'),1.8)
    t.fl('kopftuch',m('70,182! 72,160 90,142 128,136 164,144 188,172 194,212 190,246 206,282 196,304! 176,300 156,296 128,298 104,294 86,284! 104,272 114,250 112,222 98,194')).sch('kopftuch_s',(m('164,144 188,172 194,212 190,246 206,282 198,302'),10)).ls([m(q) for q in('84,174 116,168 150,178','106,200 132,206 172,240','116,244 140,262 184,266','102,282 132,282 164,284')],1.4)
    for x,y in((92,160),(116,150),(142,152),(166,164),(108,184),(134,180),(160,192),(180,196),(128,216),(152,222),(178,228),(126,246),(150,250),(174,256),(120,272),(148,276),(176,282),(192,288)): t.k('tupfen',*m(f'{x},{y}')[0][:2],2.6,0)
    t.fl('kopftuch',m('88,282! 66,300 62,326! 82,322 100,292!'),2.2).fl('kopftuch',m('94,284! 90,306 100,330! 112,312 108,288!'),2.2).k('kopftuch',*m('95,287')[0][:2],7.5,2.2)
seite('auswanderin','f',auswanderin_ks,auswanderin_s,lippen=True,manschette=s_mansch('f'),wange=True)

def kind_s(T):
    s_top(T,'f'); T.ls(['90,350 82,400 80,498','172,340 176,400 172,496'],1.4); T.roh('<g data-rock="">'); rock_s(T,500,848,.93,8); schuerze_s(T,502,776,.93); T.roh('</g>')
    T.fl('kragen','90,338! 92,320 102,310! 124,314 146,302 160,290! 178,304 188,328! 170,342 140,344 108,360!',2.4)
    for y in(384,418,452): T.k('kragen',72,y,3,1.2)
def kind_ks(t,m):
    kiefer_s(t,m)
    t.fl('haar',m('152,232! 172,240 178,256 170,266 178,278 170,290! 158,282 160,268 146,254!'),2.2).ls([m('156,252 166,246 175,252'),m('159,270 167,264 173,268')],1.3).fl('band',m('158,284! 173,288! 171,296! 156,292!'),1.8).fl('haar',m('158,294! 169,296! 168,308 161,306!'),1.8)
    s_kurz(t,m,'75,192! 73,174 86,158 114,149 146,149 170,161 184,186 185,214 175,238 158,252!',False)
    t.ls([m(q) for q in('84,182 104,168 124,152','100,186 122,174 140,153','120,192 142,178 158,157','160,240 172,214 170,180','152,238 162,214 160,190')],1.3)
    for x,y in((84,236),(91,240),(79,239)): t.k('haut_s',*m(f'{x},{y}')[0][:2],1.4,0)
def groesser_(q,k,mx,my,dy=0): return ' '.join(f'{mx+(x-mx)*k:.2f},{my+(y-my)*k+dy:.2f}'+('!' if c else '') for x,y,c in pts(q))
_mass,_gesicht=dorf.KOPFMASS['f'],dict(dorf.GESICHT)
dorf.KOPFMASS['f']=(KG,(279.5-308)*(KG-1)) # groesserer Kopf wie vorn, dazu kindliche Zuege: grosses Auge, kleines rundes Kinn
dorf.GESICHT.update({n:groesser_(_gesicht[n],1.26,91,218) for n in('weiss','lid','unten_lid','zu')},braue='72,203! 75,205! 84,199.5 91,198.5 101,202! 90,195.6 80,197.4',
 kieferlinie='67.5,256.3 68.5,259 72.4,262.5 73,268 77,273 84,274.5 93,273',kiefer='67.5,256.3! 68.5,259 72.4,262.5 73,268 77,273 84,274.5 93,273! 106,262! 127,243! 134,238! 130,225! 118,228! 80,250!')
seite('auswanderkind','f',kind_ks,kind_s,nase=-3,brauenfarbe='haar_s',manschette=s_mansch('f'),wange=True)
_m=dorf.lage('f'); F['auswanderkind']['iris']=(*_m('80.5,218.6')[0][:2],4.8,7)
def _kind_rumpf(T):
    T.f('haut',_m('88,274! 98,276 105,284 109,299 109,310!')+pts('100,332! 160,332!')+_m('158,290 156,240! 148,222! 120,240!')).f('haut_s',_m('92,274! 104,266 126,246! 154,246! 158,290!')+pts('160,332! 100,332!')+_m('109,310! 109,299 105,284')).ls([_m('93,273 100,277 106,286 109,299 109,310'),_m('155,256 157,284 160,300')],2.8); kind_s(T)
rumpf.auswanderkind=_kind_rumpf
dorf.KOPFMASS['f']=_mass; dorf.GESICHT.update(_gesicht)

for n_ in('mausefallenkraemer','auswanderer','auswanderin','auswanderkind'): gesichtsmasse.S[n_]=teamgesicht.seite(n_,F[n_])

# ================================================================ Koerperbau: niemand ist besonders kraeftig
statur('mausefallenkraemer',schulter=.72,brust=.74,bauch=.8,huefte=.84,arm=.68,bein=.74,mitte=-6,hand=.84)
statur('auswanderer',schulter=.84,brust=.82,bauch=.84,huefte=.88,arm=.8,bein=.82,hand=.92)
statur('auswanderin',schulter=.94,brust=.98,bauch=1.02,huefte=1.02,arm=.92)
statur('auswanderkind',schulter=.84,brust=.84,bauch=.92,huefte=.94,arm=.8,bein=.8,hand=.84)

# ================================================================ Gepaeck der Familie: Reisetruhe und Buendel, Standpunkt bei 0,0
GEPAECK=dict(linie='#131211',holz='#8A5E36',holz_s='#6A4626',holz_d='#4A301C',holz_h='#A97A4A',holz_g='#C2935D',eisen='#4A4C50',eisen_s='#33353A',eisen_h='#777B80',
    leder='#5B3A26',leder_h='#7E5538',tuch='#8C3A46',tuch_s='#6A2A34',tuch_d='#4E1E28',tuch_h='#A95560',tupfen='#E8E2D2',tupfen_s='#B9A9A0')
def truhe():
    """Reisetruhe mit gewoelbtem Deckel: vier Bohlen mit eigener Maserung, Eisenbaender mit Naegeln, Eckbeschlaege, Schloss."""
    t=Teil(GEPAECK)
    for x in(-104,104): t.fl('holz_d',f'{x-16},-6! {x+16},-6! {x+13},4! {x-13},4!',2.2)                       # Kufen
    t.fl('holz','-127,-97! 0,-99 127,-97! 126,-50 125,-3! 0,-1 -125,-3! -126,-50')
    t.f('holz_h','-125,-94! 0,-96 125,-94! 125,-74! 40,-72 -40,-74 -125,-72!').f('holz_s','-124,-27! -30,-25 60,-27 124,-26! 124,-5! 0,-3 -123,-5!')
    t.f('holz_s','103,-73! 125,-74! 124,-28! 98,-27! 104,-50')
    t.f('holz_d','-126,-97! 0,-98 126,-97! 126,-89 60,-87 0,-90 -60,-87 -126,-90!')                            # Schatten unter dem Deckel
    t.ls(['-126,-73 -60,-75 0,-73 70,-72 126,-74','-125,-50 -40,-48 30,-51 125,-49','-125,-27 -30,-25 60,-27 124,-26'],1.9)
    t.s('holz_g',['-122,-70 -96,-71','-70,-71.6 -24,-71','22,-69.6 68,-69','-121,-46 -98,-46','-60,-45 -34,-45.4'],1.7)
    t.s('holz_s',['-66,-83 -40,-81 -22,-84','24,-82 48,-84 66,-81','-120,-62 -98,-59','-68,-61 -46,-64 -28,-58 -44,-55 -58,-58','26,-60 50,-57 70,-61','-66,-37 -30,-39','-20,-34 10,-36'],1.6)
    t.s('holz_d',['-64,-15 -40,-13 -20,-16','18,-14 44,-17 68,-13','28,-38 52,-36 66,-40','106,-62 118,-61','104,-40 117,-42'],1.6).k('holz_d',-46,-59.5,3,0,2)
    t.ls(['-40,-26 -42,-20 -39,-14','44,-73 46,-67 43,-62'],1.6)                                              # Risse
    # Deckel, gewoelbt: nach oben heller
    t.fl('holz','-133,-98! -132,-112 -124,-127 -98,-136 0,-140 98,-136 124,-127 132,-112 133,-98! 0,-95')
    t.f('holz_h','-120,-126 -96,-134 0,-138 96,-134 118,-127 0,-126').f('holz_s','-131,-99! 0,-97 131,-99! 131,-108 60,-105 0,-108 -60,-105 -131,-108!').f('holz_s','112,-129 124,-125 131,-111 131,-100! 110,-99! 114,-114')
    t.ls(['-128,-121 -60,-125 0,-126 60,-125 127,-121','-132,-109 -60,-111 0,-110 60,-111 132,-109'],1.8)
    t.s('holz_g',['-68,-134 -20,-136.4','16,-136.4 66,-134','-118,-128 -98,-133'],2).s('holz_s',['-64,-117 -40,-119 -24,-116','26,-118 48,-116 66,-119','-122,-115 -100,-117'],1.5)
    # Eisenbaender mit Schattenkante, Lichtkante und Naegeln
    for x in(-84,84):
        t.f('holz_d',f'{x+8},-96! {x+14},-95! {x+13},-3! {x+8},-3!').fl('eisen',f'{x-10},-137! {x},-139 {x+10},-137! {x+9},-98! {x+10},-60 {x+9},-1! {x},1 {x-9},-1! {x-10},-60 {x-9},-98!',2.4)
        t.f('eisen_s',f'{x+3},-136! {x+8},-135! {x+7.4},-98! {x+8},-60 {x+7},-2! {x+3},-2! {x+4},-70').s('eisen_h',[f'{x-6},-133 {x-6},-103',f'{x-6},-92 {x-6.4},-62',f'{x-6.4},-40 {x-6},-22'],2)
        t.fl('eisen',f'{x-12},-104! {x+12},-104! {x+12},-92! {x-12},-92!',2.2).s('eisen_h',[f'{x-9},-101 {x+4},-101'],1.8)
        for y in(-124,-79,-52,-14): t.k('eisen_h',x,y,2.9,1.4)
        t.k('eisen_s',x-6,-98,1.8,0).k('eisen_s',x+6,-98,1.8,0)
    # Eckbeschlaege
    for v in(-1,1):
        t.fl('eisen',f'{v*127},-97! {v*108},-97! {v*111},-88 {v*118},-80 {v*126.4},-76!',2).fl('eisen',f'{v*125},-2! {v*104},-2! {v*108},-13 {v*116},-20 {v*125.4},-25!',2)
        t.k('eisen_h',v*119,-90,2,1).k('eisen_h',v*118,-9,2,1)
    # Schloss: Blech mit Ueberwurf und Schluesselloch
    t.fl('eisen','-19,-92! 0,-94 19,-92! 20,-70 12,-60 0,-55 -12,-60 -20,-70',2.4).f('eisen_s','8,-91! 17,-90! 18,-71 11,-62 1,-58 10,-70')
    t.fl('eisen','-11,-116! 11,-116! 12,-94 9,-82 0,-78 -9,-82 -12,-94',2.2).s('eisen_h',['-7.4,-112 -8,-96','-15,-88 -15.6,-74'],1.9)
    t.k('linie',0,-93,3.6,0).f('linie','-1.8,-92! 1.8,-92! 3,-84! -3,-84!')
    for x,y in((-14,-68),(14,-68),(0,-111)): t.k('eisen_h',x,y,2,1)
    return str(t)
def buendel():
    """Geknotetes Tuch: Falten laufen vom Knoten in den Bauch, die Tupfen folgen der Woelbung, zwei Zipfel mit Umschlag."""
    t=Teil(GEPAECK); rand='-10,-84! -28,-82 -52,-73 -69,-50 -71,-26 -60,-8 -38,1 -6,3 30,2 58,-7 69,-26 66,-50 50,-72 28,-82 12,-84!'
    t.fl('tuch',rand)
    t.f('tuch_s','45,-71 63,-51 67,-26 56,-9 30,0 -6,1.4 -38,-1 -58,-9 -30,-9 10,-10 38,-20 50,-44')            # Bauch im Schatten
    t.f('tuch_d','62,-32 65,-22 56,-10 30,-1 -4,0 -34,-2 0,-5 34,-9 52,-19')
    # grosse Falten, je ein dunkler Keil mit Lichtkante
    t.f('tuch_s','-9,-80! -24,-66 -38,-44 -42,-24 -33,-40 -18,-60 -3,-79!').f('tuch_s','-2,-79! -6,-56 -14,-34 -12,-20 -2,-38 5,-60 5,-79!').f('tuch_d','9,-80! 20,-62 28,-42 28,-24 36,-40 30,-62 14,-80!').f('tuch_s','-14,-82! -36,-76 -56,-60 -62,-44 -46,-60 -28,-73')
    t.s('tuch_h',['-14,-78 -30,-62 -43,-40','-5,-74 -11,-52 -18,-36','8,-74 14,-56 14,-38','-22,-80 -44,-71 -58,-55','17,-78 34,-66 46,-50'],2.2)
    for x,y,rx,ry in((-55,-34,3.4,4),(-49,-15,3.8,3.2),(-31,-22,3.8,3.8),(-24,-46,3.2,3.8),(-39,-62,3,2.8),(-15,-9,4,3),(2,-24,3.8,3.8),(4,-50,3,3.8),(-60,-50,2.4,3)): t.k('tupfen',x,y,rx,0,ry)
    for x,y,rx,ry in((20,-10,4,2.8),(43,-27,3.4,3.8),(40,-56,3,3.4),(55,-42,2.4,3.4),(18,-34,3.2,3.8),(47,-11,3,2.4)): t.k('tupfen_s',x,y,rx,0,ry)
    t.ls(['-9,-80 -24,-64 -38,-42','-2,-79 -5,-56 -13,-34','9,-80 20,-62 28,-40','14,-81 30,-72 41,-60','-14,-82 -34,-76 -50,-64'],1.7)
    t.l(rand,3,True)
    # Zipfel: Unterseite dunkel, Umschlag hell
    t.fl('tuch_s','-2,-84! -18,-104 -38,-118 -50,-112 -47,-98 -30,-86 -6,-78!',2.4).fl('tuch','-4,-85! -20,-101 -38,-118! -44,-104 -34,-93 -8,-81!',2)
    t.fl('tuch_s','4,-84! 18,-106 40,-121 52,-112 50,-99 32,-86 8,-78!',2.4).fl('tuch','6,-85! 20,-104 40,-121! 45,-107 34,-95 10,-81!',2)
    t.s('tuch_h',['-14,-92 -26,-102 -35,-110','14,-93 25,-104 36,-112'],2).ls(['-12,-86 -24,-94','14,-86 27,-95'],1.5).k('tupfen',-32,-101,2.8,0,2.4).k('tupfen',33,-104,2.8,0,2.4)
    # Knoten
    t.fl('tuch','-12,-91 -4,-95 8,-94 15,-89 15,-80 8,-75 -5,-74 -13,-79',2.4).f('tuch_s','6,-92 13,-88 13,-81 7,-76.4 -4,-76 4,-81').s('tuch_h',['-8,-89 0,-91.6'],2).ls(['-7,-79 -1,-86 1,-92','6,-77 7,-84'],1.6)
    return str(t)

# Die Erscheinung beim Festival (alte Fotografie) faerbt shared/brand/figuren/rigs/fotografie.js um.
NAMEN=('mausefallenkraemer','auswanderer','auswanderin','auswanderkind')
if __name__=='__main__': # python3 tools/figuren/rig/historisch.py baut diese vier Figuren und ihr Gepaeck
    import pathlib,rig
    from bau_frontal import baue
    ziel=pathlib.Path(__file__).resolve().parents[3]/'shared/brand/figuren'; (ziel/'gepaeck').mkdir(exist_ok=True)
    for n_ in NAMEN:
        for endung,t in(('',rig.baue(n_)),('_front',baue(n_,'vorn',None)),('_ruecken',baue(n_,'hinten',None))): (ziel/f'rigs/{n_}{endung}.svg').write_text(t)
    for n_,t,box in(('reisetruhe',truhe(),'-140 -145 280 152'),('tuchbuendel',buendel(),'-80 -124 160 132')):
        (ziel/f'gepaeck/{n_}.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{box}" stroke-linejoin="round" stroke-linecap="round">{t}</svg>')
