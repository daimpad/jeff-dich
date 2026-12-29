"""Dorfbewohner: Masse, Kleidung, Farben und Koepfe. Aufbau wie in team.py (K, PAL) und koepfe.py (VORN), Gesichtsmasse wie in
teamgesicht.py (V). Anders als dort stehen die Koepfe gleich im Koerpermass. kopf() setzt Augen, Brauen, Nase und Mund aus wenigen
Massen zusammen, Kopfform, Haar und Kopfbedeckung zeichnet jede Figur selbst.
Uniformen ohne Waffen und ohne Holster (REGELN.md, Abschnitt 2)."""
import copy,math
from form import pts,breiter,straehnen,locken
from frontal import K
from figuren import PAL
from team import toene,spiegel
from figuren import F
import koepfe,teamgesicht,rumpf
from form import wuschel,dunkler
from teamgesicht import AN,AUS,FEST,LOS,leben
A=dict
gleich=lambda q:pts(q)
beidseits=(gleich,spiegel)
def oeffnung(x,y,b,h,lid=1):
    """Augenoeffnung, Mitte x,y, halbe Breite b, halbe Hoehe h; lid unter 1 senkt das obere Lid"""
    if lid<1: return f'{x-b:.1f},{y+1:.1f}! {x-b*.45:.1f},{y-h*lid:.1f} {x+b*.4:.1f},{y-h*lid:.1f} {x+b:.1f},{y:.1f}! {x+b*.42:.1f},{y+h*.78:.1f} {x-b*.42:.1f},{y+h*.86:.1f}'
    return f'{x-b:.1f},{y+1:.1f}! {x-b*.45:.1f},{y-h*.92:.1f} {x+b*.4:.1f},{y-h:.1f} {x+b:.1f},{y:.1f}! {x+b*.42:.1f},{y+h*.78:.1f} {x-b*.42:.1f},{y+h*.86:.1f}'
MERKMAL={} # Figur -> zeichnet Hautmerkmale unter Augen, Nase und Mund
def kopf(fig,d):
    """d: basis(t) Kopfform und Haar, davor(t) Teile vor dem Gesicht, augen {seite:(x,y,b,h)}, blick Versatz der Pupille,
    brauen {seite:(aussen,innen,hoehe,dicke)}, nase(t), mund (x,y,halbe breite), kinn, strich"""
    r=d.get('iris',5); bx,by=d.get('blick',(0,0)); mx,my,mb=d['mund']; st=2.6; lid=d.get('lid',1); sf=d.get('schief',0)
    linie=f'{mx-mb:.1f},{my-1.5:.1f}! {mx-mb*.5:.1f},{my+1.2:.1f} {mx:.1f},{my+1.8:.1f} {mx+mb*.5:.1f},{my+1:.1f} {mx+mb:.1f},{my-2:.1f}'
    teamgesicht.V[fig]=A(augen={n:A(weiss=oeffnung(*a,lid),pupille=(a[0]+bx,a[1]+by,r*.5,r*.56),iris=(r,r*1.1),glanz=(-r*.3,-r*.4,1.1),blick=(a[2]*.42,1.8),wimpern=3,unterlinie=1.6) for n,a in d['augen'].items()},
     brauen={n:(min(b[0],b[1]),max(b[0],b[1]),b[2]) for n,b in d['brauen'].items()},mund=linie,strich=st,kinn=d['kinn'],**d.get('sonst',{}))
    def auge(t,a,zu):
        x,y,b,h=a
        if zu: t.l(f'{x-b-2:.1f},{y:.1f} {x-b*.4:.1f},{y+h*.55:.1f} {x+b*.4:.1f},{y+h*.55:.1f} {x+b+2:.1f},{y-1:.1f}',3)
        else:
            t.roh(AN).f('weiss',oeffnung(*a,lid)).k('iris',x+bx,y+by,r,0,r*1.1).k('linie',x+bx,y+by,r*.5,0,r*.56).k('weiss',x+bx-r*.3,y+by-r*.4,1.1,0)
            if lid<1: t.f('haut_s',f'{x-b-1:.1f},{y+1:.1f}! {x-b*.45:.1f},{y-h*1.1:.1f} {x+b*.4:.1f},{y-h*1.15:.1f} {x+b+1:.1f},{y:.1f}! {x+b*.4:.1f},{y-h*lid:.1f} {x-b*.45:.1f},{y-h*lid:.1f}')
            t.l(f'{x-b-1.6:.1f},{y+1.6:.1f}! {x-b*.45:.1f},{y-h*.92*lid:.1f} {x+b*.4:.1f},{y-h*lid:.1f} {x+b+1.6:.1f},{y+.6:.1f}',3).l(f'{x-b*.8:.1f},{y+h*.5:.1f} {x-b*.42:.1f},{y+h*.86:.1f} {x+b*.42:.1f},{y+h*.78:.1f} {x+b*.8:.1f},{y+h*.42:.1f}',1.6).roh(AUS)
        if d.get('lidfalte',True): t.l(f'{x-b*.9:.1f},{y-h*1.05:.1f} {x-b*.2:.1f},{y-h*1.62:.1f} {x+b*.9:.1f},{y-h*1.05:.1f}',1.4)
    def braue(t,b,auf):
        a,i,y,w=b; q=lambda k:a+(i-a)*k; s=d.get('brauenbogen',4)
        t.f(d.get('brauenfarbe','linie'),f'{a:.1f},{y+s*.8-auf:.1f}! {q(.4):.1f},{y-s-w*.5-auf:.1f} {i:.1f},{y-w*.55-auf:.1f}! {q(1.02):.1f},{y+w*.5-auf:.1f}! {q(.45):.1f},{y-s+w*.6-auf:.1f}')
    def mund(t,n):
        p=lambda *l:' '.join(f'{mx+x*mb:.1f},{my+y*mb:.1f}'+e for x,y,e in l)
        if n=='neutral' and sf: # schiefes Grinsen, ein Mundwinkel oben
            t.l(p((-1,.12,''),(-.4,.2,''),(.2,.12,''),(.8,-.2*sf,''),(1.1,-.5*sf,'')),st).ls([p((1.02,-.72*sf,''),(1.2,-.5*sf,''),(1.16,-.24*sf,''))],1.6).l(p((-.3,.6,''),(0,.66,''),(.3,.56,'')),1.5)
        elif n in('neutral','zwinkern'): # freundlich, Mund geschlossen
            t.l(p((-1.02,-.16,''),(-.5,.1,''),(0,.18,''),(.5,.1,''),(1.02,-.2,'')),st).ls([p((-1.1,-.32,''),(-1.0,-.14,''),(-1.06,0,'')),p((1.1,-.36,''),(1.0,-.18,''),(1.06,-.04,''))],1.6)
            if 'lippen' in d: t.f('lippen',p((-.62,.12,'!'),(0,.22,''),(.62,.1,'!'),(.3,.42,''),(-.3,.42,'')))
            t.l(p((-.3,.56,''),(0,.62,''),(.3,.55,'')),1.5)
        elif n=='lachen':
            t.fl('mund',p((-1.05,-.2,'!'),(-.4,-.04,''),(.4,-.06,''),(1.05,-.26,'!'),(.8,.42,''),(.1,.74,''),(-.7,.44,'')),2.4)
            t.f('weiss',p((-.94,-.12,'!'),(-.4,0,''),(.4,-.02,''),(.94,-.18,'!'),(.7,.14,''),(0,.24,''),(-.7,.16,''))).f('zunge',p((-.5,.5,'!'),(0,.36,''),(.55,.46,'!'),(.1,.68,'')))
        elif n=='singen':
            t.fl('mund',p((-.5,.1,''),(0,-.24,''),(.5,.1,''),(.4,.6,''),(0,.8,''),(-.4,.6,'')),2.4).f('weiss',p((-.32,-.02,'!'),(0,-.16,''),(.32,-.02,'!'),(0,.08,''))).f('zunge',p((-.3,.56,'!'),(0,.44,''),(.3,.56,'!'),(0,.72,'')))
        else:
            if 'lippen' in d: t.f('lippen',p((-.62,.06,'!'),(0,.12,''),(.62,.04,'!'),(.3,.34,''),(-.3,.34,'')))
            t.l(linie,st)
    def vorn(N):
        o={}
        for n in('neutral','lachen','singen','ernst','zwinkern'):
            t=N(); d['basis'](t); MERKMAL.get(fig,lambda t:None)(t)
            for s,a in d['augen'].items(): auge(t,a,n=='zwinkern' and s=='links')
            for b in d['brauen'].values(): braue(t,b,3.5 if n in('lachen','singen') else -1 if n=='ernst' else 0)
            d['nase'](t); mund(t,n)
            if 'davor' in d: d['davor'](t)
            o[n]=str(t)
        return leben(fig,o,gleich,N().pal)
    koepfe.VORN[fig]=vorn
def ohr(t,x,y,h=1,b=1):
    """Ohren links und rechts, Ansatz bei x"""
    for f in beidseits:
        q=lambda s:f(' '.join(f'{x+u*b:.1f},{y+v*h:.1f}'+('!' if e else '') for u,v,e in pts(s)))
        t.fl('haut',q('-4,-14! 5,-19 13,-15 14,-3 10,10 3,17 -4,14!')).ls([q('1,-10 8,-10 8,0 3,7')],1.5)

# ================================================================ Baecker: breit, Schnauzbart, Muetze, Schuerze mit Mehl
PAL['baecker']=dict(haut='#E08A3C',haut_s='#B4632A',backe='#CF5F3A',haar='#A9713A',iris='#4E6B3A',lippen='#C9775F',zunge='#C9504A',weiss='#FFFFFF',top='#F3EEE2',schuerze='#33503C',karo='#B9BDC4',hose='#8D939D',umschlag='#A3A9B3',schuh1='#E9E4D8',schuh2='#E9E4D8',schuh3='#E9E4D8',kappe='#CFC8B8',sohle='#5B5148',muetze='#F6F2E8',metall='#C9CDD3',mehl='#EFE9DB',knopf='#C3BBA8')
PAL['baecker']['schwarz']=PAL['baecker']['hose']; p_=PAL['baecker']['haut_s']; toene(PAL['baecker'],haut=p_,top=.84,hose=.8,schuerze=.72,muetze=.84)
k=copy.deepcopy(K['festivalfigur']); k.pop('unterarmflecken')
def baecker_extra(T):
    T.f('haut','-50.5,262! 50.5,262! 50.5,304 60,323! 46,344 0,358 -46,344 -60,323! -50.5,304').f('haut_s','-50.5,262! 50.5,262! 50.5,318! 30,338 0,342 -30,338 -50.5,318!')
    # Baeckerjacke mit Kragen und zwei Knopfreihen, darueber die Latzschuerze
    for f in beidseits: T.fl('top',f('49,306! 68,318! 74,350 52,384! 26,372 0,362! 26,356 44,338'),2.4)
    T.fl('schuerze','-62,420! 0,427 62,420! 72,470 112,506! 140,540 146,590 142,680 128,742! 60,760 0,764 -60,760 -128,742! -142,680 -146,590 -140,540 -112,506! -72,470')
    T.sch('schuerze_s',('112,506 140,540 146,590 142,680 128,742',16),('-112,506 -140,540 -146,590 -142,680 -128,742',-7))
    for f in beidseits: T.fl('schuerze',f('62,420! 52,422! 47,372! 56,366!'),2.2)
    T.ls(['-111,508 -60,522 0,526 60,522 111,508','-60,430 0,437 60,430'],1.4).fl('schuerze','-52,590! 52,590! 48,652 40,664 0,668 -40,664 -48,652!',2.2).ls(['-51,600 0,603 51,600'],1.3)
    T.f('mehl','70,560 84,552 92,566 86,584 72,580').f('mehl','-92,634 -80,628 -72,640 -82,652').f('mehl','28,470 38,466 42,476 32,482').f('mehl','60,602! 66,612 58,622 52,610')
    T.ls(['-100,560 -92,610 -94,660','100,620 104,670 96,716','-30,690 -26,720 -32,750'],1.4)
    for y in(392,410): T.k('knopf',0,y,2.6,1.2)
def baecker_basis(t):
    ohr(t,56,262,1.05)
    t.fl('haut','-46,214! -56,236 -58,262 -62,284 -58,306 -44,324 -22,334 4,336 28,332 48,320 60,302 62,282 58,260 56,236 48,214! 0,196')
    t.sch('haut_s',('60,300 48,320 28,332 4,336 -22,334 -44,324',9)).l('-34,322 -14,328 8,329 32,324',1.6)
    for x,s in((-38,1),(44,.9)): t.k('backe',x,284,12*s,0,8.5)
    for f in beidseits: t.f('haar',f('58,254! 50,250 47,232 47,214! 58,216')).l(f('57,254 50,250 47,234 47,216'),1.4)
    t.fl('muetze','-55,226! -63,208 -67,192 -56,177 -30,169 4,166 36,169 60,179 68,194 63,210 56,226! 30,218 0,215 -30,218').sch('muetze_s',('60,179 68,194 63,210 56,224',11))
    t.ls(['-46,212 -52,196 -47,182','-20,206 -24,190 -18,178','10,205 12,188 8,176','38,210 44,196 40,182'],1.4)
    t.fl('muetze','-58,232! -30,223 0,220 30,223 58,232! 57,212! 30,203 0,200 -30,203 -57,212!',2.4)
def baecker_nase(t):
    t.fl('haut','-8,254! -14,266 -13,278 -2,285 10,285 20,279 21,267 14,255!',0).l('-7,256 -13,264 -14,274 -7,280 2,285 12,284 20,280 21,270 15,262',2.2).f('haut_s','-8,281! 2,277 14,280! 8,285 0,286')
    # Schnauzbart
    t.fl('haar','4,286! 14,284 30,288 42,300! 48,302 44,309 32,308 18,304 4,299 -10,304 -24,308 -36,309 -41,302! -34,300 -24,289 -6,284!',2.2).ls(['12,291 24,295 34,303','-6,291 -18,295 -28,303','4,289 4,297'],1.2)
kopf('baecker',A(basis=baecker_basis,nase=baecker_nase,augen=A(rechts=(-21,250,11.5,7),links=(30,249,10.5,7)),blick=(1.5,0),brauen=A(rechts=(-38,-10,237,5.5),links=(46,18,236,5.5)),brauenfarbe='haar',mund=(4,313,17),kinn=336))
k['vorn'].update(extra=baecker_extra,hosenlinien=['0,560 0,561']); K['baecker']=k

# ================================================================ Feuerwehrfrau: dunkelblaue Einsatzjacke mit Leuchtstreifen, Helm, Zopf
PAL['feuerwehrfrau']=dict(haut='#9C6243',haar='#2A1A16',iris='#3A2417',lippen='#A8483E',zunge='#C9504A',weiss='#FFFFFF',top='#2B3450',hose='#2B3450',leucht='#E3D93C',silber='#D3D8DB',umschlag='#D3D8DB',helm='#D9D64A',visier='#8FA9B4',schuh1='#1F1F25',metall='#C9CDD3',gurt='#1F1F25',rot='#E42441',stiefel='#24242B')
PAL['feuerwehrfrau']['schwarz']=PAL['feuerwehrfrau']['hose']; toene(PAL['feuerwehrfrau'],haut='#74442D',top=.68,hose=.68,helm=.78,visier=.8)
k=copy.deepcopy(K['fotofigur'])
def streifen(T,oben,unten,mitte):
    """Leuchtstreifen: gelb gefasst, in der Mitte silbern"""
    T.fl('leucht',pts(oben)+pts(unten)[::-1],2); T.f('silber',mitte)
def quer(y,b,w=20,bogen=7):
    """Leuchtstreifen quer ueber die Jacke"""
    o=lambda v,e='':f'{-b},{v}! {-b*.5},{v+bogen*.8:.1f} 0,{v+bogen} {b*.5},{v+bogen*.8:.1f} {b},{v}!'
    return lambda T:streifen(T,o(y),o(y+w),pts(o(y+6))+pts(o(y+w-6))[::-1])
FJACKE='58,326! 78,336 92,350! 86,376 82,404 80,434 83,474 88,520 94,566 97,612! 60,622 30,626 0,627!'
def feuerwehrfrau_extra(T):
    quer(446,79)(T); quer(560,92)(T)
    T.sch('top_s',('86,376 82,404 80,434 83,474 88,520 94,566 96,610',11))
    T.fl('top','-9,346! 11,346! 11,626! -9,626!',2.2).ls(['5,352 5,620'],1.2)
    for y in(384,430,500,546,600): T.k('metall',-2,y,3,1.2)
    for f in beidseits: T.fl('top',f('30,500! 74,494! 78,546! 32,552!'),2.2).fl('top',f('28,498! 75,491! 76,510! 29,516!'),2.2).k('metall',f('52,505')[0][0],505,2.6,1.1)
    T.fl('top','28,386! 66,381! 67,418! 29,423!',2.2).fl('gurt','36,366! 46,365! 47,408! 37,409!',1.8).l('41,366 42,344',2.6).k('rot',41.5,374,2,1)
    for f in beidseits: T.fl('top',f('0,352! 6,336 30,318 38,300! 52,306 66,322 64,346 40,362 14,366!'),2.4).l(f('14,358 40,350 56,332'),1.4)
def feuerwehrfrau_basis(t):
    # Zopf ueber der Schulter, Gesicht, Helm mit hochgeklapptem Visier
    t.fl('haar','-34,262! -48,284 -52,306 -46,326 -52,346 -46,366 -50,384 -42,402! -34,386 -30,368 -34,348 -28,328 -30,308 -20,290!').ls(['-50,300 -40,308 -31,304','-48,326 -40,332 -29,326','-51,346 -42,352 -33,346','-47,366 -40,372 -31,366'],1.6).fl('rot','-51,384! -34,384! -34,391! -51,391!',1.8)
    t.fl('haut','-38,200! -41,226 -40,248 -33,268 -20,284 -4,293 8,293 22,284 33,268 39,248 41,226 40,200! 0,180').sch('haut_s',('39,248 33,268 22,284 8,293 -4,293 -20,284 -33,268',7))
    t.f('haar','-39,196! 41,196! 41,226! 32,212 4,206 -28,212 -40,230!').l('41,226 32,212 4,206 -28,212 -40,230',1.5)
    t.fl('helm','-50,232! -54,250 -46,262! -42,240 -40,214!',2.4).fl('helm','52,232! 56,250 48,262! 44,240 42,214!',2.4)
    t.fl('helm','-55,212! -56,180 -44,152 -22,137 2,133 26,137 47,152 58,180 57,212! 58,222! 30,212 2,209 -28,212 -56,222!').sch('helm_s',('26,137 47,152 58,180 57,212',13))
    t.fl('helm','-7,134! 2,128 12,134! 13,170 11,196! -7,196! -9,170',2.2)
    t.fl('visier','-46,196! -24,186 2,183 28,186 48,196! 46,176 28,166 2,163 -24,166 -44,176',2.2).s('weiss',['-34,184 -20,176 -4,173'],2.4)
    for f in beidseits: t.k('metall',f('50,204')[0][0],204,4.5,1.6)
    t.fl('leucht','-56,221! -28,211 2,208 30,211 58,221! 58,212! 30,202 2,199 -28,202 -55,212!',2)
def riemen(t): t.l('-41,246 -34,270 -14,293 2,298 16,293 35,270 42,246',4.6).s('gurt_h',['-41,246 -34,270 -14,293 2,298 16,293 35,270 42,246'],2)
PAL['feuerwehrfrau']['gurt_h']='#4A4C58'
def schmale_nase(x,y,h=22,b=8):
    return lambda t:t.f('haut_s',f'{x-b*.7},{y-1}! {x},{y-3} {x+b*.8},{y-1}! {x+1},{y+4}').l(f'{x-1},{y-h} {x-3},{y-h*.5:.1f} {x-b*.9},{y-4} {x-b*.7},{y+.5} {x},{y+3.5} {x+b*.8},{y+.5} {x+b},{y-4}',2.2)
kopf('feuerwehrfrau',A(basis=feuerwehrfrau_basis,nase=schmale_nase(2,258),augen=A(rechts=(-16,236,10.5,6.4),links=(21,235,9.6,6.4)),iris=4.8,blick=(1,0),brauen=A(rechts=(-31,-6,224,4.6),links=(34,11,223,4.6)),mund=(3,272,13.5),lippen=True,kinn=293,davor=riemen))
k.update(unterarmfarbe='top',umschlag=('36,834! 63,839 92,834! 92.5,856! 64,861 37,856!',['37,841 63,846 92,841','37,849 64,854 92,849']),
 armlinien=dict(ober=['104,400 95,408 86,410'],unter=[]),
 unterarmflecken=lambda t:(t.fl('leucht','87,505! 104,508 122,503! 122.5,521! 107,527 92,523!',2).f('silber','88.5,510! 105,513 121,509! 121,516! 107,521 91,518!')),
 manschette=lambda t:t.fl('top','95,536! 111,541 127,535! 128,550! 112,556 98,551!',2.4))
k.pop('schuhart'); k['stiefel']=K['bassistin']['stiefel']
# breitere Hosenbeine der Einsatzhose
k['vorn'].update(risse={},extra=feuerwehrfrau_extra,schienenlinien=['48,800 58,806 70,802'],schenkellinien=['30,680 44,686 60,682','74,716 62,724 50,724'],top=dict(form='0,348 20,342 40,326! '+FJACKE,linien=['-95,604 -40,616 0,618 40,616 95,604'],fein=['0,400 0,401'],schatten=[]))
K['feuerwehrfrau']=k

rumpf.GLYPH.update(L='0,-.12! 0,1! 1,1!',Z='-.1,0! .95,0! .05,1! 1.1,1!')
# ================================================================ Bausteine fuer die uebrigen Figuren
M_SEITE='84,324 108,340! 101,362 95,386 95,404! 99,430 95,470 93,510 97,556! '   # Maenner, Grundgeruest bartfigur
F_SEITE='78,336 92,350! 86,376 80,404 74,430 76,470 84,510 90,556! '             # Frauen, Grundgeruest fotofigur
B_SEITE='82,332 116,350! 128,392 132,440 140,490 146,540 142,596! '              # breite Figuren, Grundgeruest baecker
SCH=dict(m=('101,362 95,404 99,430 95,470 93,510 97,554',11),f=('86,376 80,404 74,430 76,470 84,510 89,554',10),b=('128,392 132,440 140,490 146,540 142,594',17))
SEITE=dict(m=M_SEITE,f=F_SEITE,b=B_SEITE)
def geruest(art,extra,lang=True,saum=None,farben=None):
    """Koerper mit Kleidung: art m, f oder b; lang: lange Aermel in der Farbe des Oberteils; extra zeichnet die Kleidung darueber"""
    k=copy.deepcopy(K[dict(m='bartfigur',f='fotofigur',b='baecker')[art]]); k['armfarbe']='top'; k['unterarmfarbe']='top' if lang else 'haut'; k.pop('manschette',None)
    k.pop('umschlag',None); k.pop('spielt',None); s=SEITE[art]
    if art!='m': k.pop('schuhart',None); k['stiefel']=(55,1.14,880,1006) if art=='b' else K['bassistin']['stiefel']
    k['vorn'].update(risse={},extra=extra,top=dict(form='0,346 20,340 40,324! 58,318 '+s+('74,612 0,620!' if art=='b' else '50,566 0,569!'),linien=[],fein=['0,619 1,619' if art=='b' else '0,568 1,568'],schatten=[SCH[art]]))
    if art=='b': k['vorn']['schenkellinien']=['44,680 62,686 84,682','104,714 86,722 70,722']
    return k
def buendchen(art,farbe='top',w=1,linie=None):
    x,y,a,b={'m':(160.5,574,-5,21.5),'f':(113,563,-4,16),'b':(203,588,-14,27)}[art]
    from form import gedreht
    def z(t):
        q=lambda s:pts(gedreht(s,a,(0,0),x,y)); t.fl(farbe,q(f'{-b*w},-9! 0,-5 {b*w},-9! {b*w},8! 0,13 {-b*w},8!'),2.4)
        if linie: t.ls([q(f'{-b*w},{linie} 0,{linie+4} {b*w},{linie}')],1.3)
    return z
def hemdkragen(T,f='hemd',y=0,b=1):
    for s in beidseits: T.fl(f,s(f'{28*b},{302+y}! {42*b},{306+y} {56*b},{322+y}! {50*b},{346+y} {36*b},{362+y}! {22*b},{354+y} 0,{356+y}! {14*b},{342+y} {24*b},{326+y}'),2.3)
def krawatte(T,f='krawatte',y=356,l=120):
    T.fl(f,f'-8,{y+14}! -14,{y+l*.8}! 0,{y+l}! 14,{y+l*.8}! 8,{y+14}!',2.2).fl(f,f'-11,{y-3}! 11,{y-3}! 7,{y+15}! -7,{y+15}!',2.2).ls([f'-11,{y+38} 10,{y+26}',f'-12,{y+64} 12,{y+50}'],1.3)
def sakko(T,art,schluss=452,saum=588,f='top',knopf='knopf',taschen=True):
    """Jackett mit Revers, darunter Hemd"""
    s=SEITE[art]; q=s.split(); rand=' '.join(q[:-1]); ex,ey=(float(v) for v in q[-1].rstrip('!').split(',')); x1=ex+3
    T.fl('hemd',f'-44,322! 0,352 44,322! 30,{schluss-40} 0,{schluss+18}! -30,{schluss-40}',2)
    if 'krawatte' in T.pal: krawatte(T,l=schluss-344)
    hemdkragen(T)
    for g_ in (spiegel,gleich):
        T.fl(f,g_(f'44,312! 60,317 {rand} {ex},{ey} {x1},{saum}! {x1*.55:.0f},{saum+11} {14 if g_ is gleich else 4},{saum+9}! -5,{saum-40} -5,{schluss}! 22,{schluss-60} 38,360'))
        T.sch(f+'_s',(g_(SCH[art][0]),SCH[art][1] if g_ is gleich else -SCH[art][1]))
        T.fl(f,g_(f'40,304! 54,308 70,326! 78,372! 62,378! 68,392! -3,{schluss}! 26,{schluss-70} 38,352 36,324'),2.3)
        if taschen: a=ex-52; T.fl(f,g_(f'{a},{saum-68}! {a+38},{saum-73}! {a+39},{saum-58}! {a+1},{saum-53}!'),2)
    for y in(schluss+10,schluss+44): T.k(knopf,3,y,3.2,1.3)
def pulli(T,art,bund=True,kragen=True):
    ex=float(SEITE[art].split()[-1].split(',')[0]); y=556 if art!='b' else 598
    if kragen: T.fl('top','0,346! 20,340 36,326 42,308! 52,314! 46,336 28,354 0,360! -28,354 -46,336 -52,314! -42,308! -36,326 -20,340',2.3)
    if bund:
        T.ls([f'{-ex+1},{y-18} 0,{y-5} {ex-1},{y-18}'],1.6).ls([f'{x},{y-8-abs(x)*.12:.0f} {x},{y+8-abs(x)*.09:.0f}' for x in range(-int(ex)+12,int(ex)-6,12)],1.2)
    T.ls([f'{ex-14},440 {ex-28},452 {ex-36},466',f'{-ex+14},446 {-ex+28},456 {-ex+36},470',f'{ex-16},504 {ex-34},512 {ex-46},512'],1.4)
def knopfleiste(T,y0,y1,n,f='knopf',x=0):
    T.ls([f'{x-7},{y0} {x-7},{y1}',f'{x+8},{y0} {x+8},{y1}'],1.3)
    for i in range(n): T.k(f,x,y0+14+(y1-y0-26)*i/(n-1),2.6,1.2)
def guertel(T,b,y,f='gurt',schnalle=True):
    T.fl(f,f'{-b},{y}! 0,{y+9} {b},{y}! {b+1},{y+19}! 0,{y+28} {-b-1},{y+19}!',2.2)
    if schnalle: T.fl('metall',f'-14,{y+7}! 14,{y+7}! 14,{y+29}! -14,{y+29}!',2).fl(f,f'-8,{y+13}! 8,{y+13}! 8,{y+23}! -8,{y+23}!',1.4)
def form(b,kinn,j,oben=200):
    r=f'{b*.96:.1f},{oben}! {b:.1f},{oben+26} {b*.98:.1f},{kinn-46} {b*.86:.1f},{kinn-26} {j},{kinn-8} {j*.42:.1f},{kinn}'
    return pts(r)+[(-x,y,c) for x,y,c in reversed(pts(r))]
def schaedel(t,b,kinn,j,oh=236,oben=200,ohren=True):
    if ohren: ohr(t,b,oh,1,.95)
    t.fl('haut',form(b,kinn,j,oben)).sch('haut_s',(f'{b*.98:.1f},{kinn-46} {b*.86:.1f},{kinn-26} {j},{kinn-8} {j*.42:.1f},{kinn} {-j*.42:.1f},{kinn} {-j},{kinn-8}',7))
def glatze(t,b,oh=239,oben=170):
    """kahler Kopf von vorn: Schaedel mit Ohren, Wirbel, Stirnfalten und einem ruhigen Glanz"""
    d=pts(f'{b*.98:.1f},{oh-20} {b*1.0:.1f},{oh-38} {b*.84:.1f},{oben+19} {b*.47:.1f},{oben+4} 0,{oben}'); q=[(b*.98,oh-20,1)]+d[1:]+[(-x,y,c) for x,y,c in reversed(d[1:-1])]+[(-b*.98,oh-20,1)]
    t.f('haut',q+[(0,oh-6,1)]).l([(x,y,0) for x,y,c in q],3).s('haut_h',[f'{-b*.52:.1f},{oben+15} {-b*.3:.1f},{oben+10.5} {-b*.1:.1f},{oben+9}'],2.4).ls([f'{-b*.42:.1f},{oh-34} 1,{oh-37} {b*.46:.1f},{oh-34}'],1.4)
def brille(farbe,y,r,l=(-18,22),eckig=False):
    def z(t):
        for x in l:
            q=f'{x-r},{y-r*.72}! {x+r},{y-r*.72}! {x+r*.92},{y+r*.5} {x+r*.5},{y+r*.78} {x-r*.5},{y+r*.78} {x-r*.92},{y+r*.5}' if eckig else [(x+r*c,y+r*.92*s_,0) for c,s_ in((1,0),(.7,.7),(0,1),(-.7,.7),(-1,0),(-.7,-.7),(0,-1),(.7,-.7))]
            t.l(q,4.6,True); t.roh(str(type(t)(t.pal).l(q,2.2,True)).replace(f'stroke="{t.pal["linie"]}"',f'data-farbe="{farbe}" stroke="{t.pal[farbe]}"'))
        for q in(f'{l[0]+r},{y-3} {(l[0]+l[1])/2},{y-6} {l[1]-r},{y-3}',f'{l[0]-r},{y-4} {l[0]-r-8},{y-6}',f'{l[1]+r},{y-4} {l[1]+r+8},{y-6}'): t.l(q,4.2).s(farbe,[q],1.9)
    return z
def knollennase(x,y,b=10,h=20):
    return lambda t:t.fl('haut',f'{x-b*.5},{y-h}! {x-b*1.1},{y-6} {x-b*.6},{y+4} {x},{y+6} {x+b*.7},{y+4} {x+b*1.1},{y-6} {x+b*.5},{y-h}!',0).l(f'{x-b*.35},{y-h} {x-b*.6},{y-h*.6:.1f} {x-b*1.15},{y-5} {x-b*.7},{y+3} {x},{y+5.5} {x+b*.8},{y+3} {x+b*1.15},{y-5}',2.2).f('haut_s',f'{x-b*.6},{y+1}! {x},{y-2} {x+b*.7},{y+1}! {x},{y+5}')
def palette(name,skala=None,**f):
    p=dict(iris='#4A3426',lippen='#B4574B',zunge='#C9504A',weiss='#FFFFFF',metall='#C9CDD3',knopf='#D8D2C2',schuh1='#33302E',stiefel='#33302E',gurt='#23222A',hemd='#F3F0E8'); p.update(f); PAL[name]=p; p['schwarz']=p['hose']
    toene(p,**{**dict(haut=.76,top=.74,hose=.74,haar=.74),**(skala or {})})
def gesicht(name,basis,nase,b=40,kinn=297,y=238,mund=None,**d):
    """uebliche Lage von Augen und Brauen, einzelne Masse lassen sich ueberschreiben"""
    A_=dict(basis=basis,nase=nase,augen=A(rechts=(-17,y,10.4,6),links=(21,y-.6,9.6,6)),iris=4.6,blick=(1,0),brauen=A(rechts=(-32,-8,y-12,4.4),links=(35,12,y-12.6,4.4)),mund=mund or (3,kinn-20,14),kinn=kinn); A_.update(d); kopf(name,A_)

# ================================================================ Oma: Chefin vom Strom, lang und hager, Haarkamm, Lederweste, Schottenrock, Kabelrolle
def straehne(t,p,b):
    q=abtasten(p,8); n=len(q)-1; L=[];R=[]
    for i,(x,y) in enumerate(q):
        u,v=q[max(i-1,0)],q[min(i+1,n)]; l=math.dist(u,v)+1e-9; h=b/2*(1-(i/n)**2.2); nx,ny=-(v[1]-u[1])/l,(v[0]-u[0])/l; L.append((x+nx*h,y+ny*h,0)); R.append((x-nx*h,y-ny*h,0))
    t.fl('haar',[(*L[0][:2],1)]+L[4:-1:4]+[(*q[-1],1)]+R[4:-1:4][::-1]+[(*R[0][:2],1)],2.6).ls([[(x*.6+X*.4,y*.6+Y*.4,0) for (x,y,_),(X,Y,_) in list(zip(L,R))[3:n*3//4:3]]],1.4)
def ringe(t,f,x,y,rx,ry,w=3): t.roh(f'<ellipse fill="none" stroke="{t.pal["linie"]}" stroke-width="{w+2.6}" cx="{x}" cy="{y}" rx="{rx}" ry="{ry}"/><ellipse data-farbe="{f}" fill="none" stroke="{t.pal[f]}" stroke-width="{w}" cx="{x}" cy="{y}" rx="{rx}" ry="{ry}"/>')

palette('oma',dict(rock=.74,weste=.62,haar=.78),haut='#9C7AD0',haar='#F1EEE6',iris='#B5791A',lippen='#5B2E86',top='#0E4A46',rock='#C22F44',karo='#1D1B25',karo2='#E9B628',weste='#24222C',weste_h='#5A5668',hose='#1D1B25',stiefel='#E9B628',metall='#C9CDD3',kabel='#E9B628',stecker='#F3EEE2',brille='#E9B628',lidton='#2E8F86',haar_s_s='#98948C',flicken='#8300E9',weiss='#FFFFFF')
def oma_extra(T):
    # Schottenrock, ungleich lang
    T.fl('rock','-88,520! 88,520! 104,590 118,680 130,764! 86,776! 66,748! 30,800! -6,770! -44,806! -78,764! -124,784! -116,680 -102,590')
    b=lambda y:88+(y-520)*.165
    for u in(-.72,-.36,0,.36,.72): T.s('karo',[f'{u*b(524):.0f},524 {u*b(640):.0f},640 {u*b(752):.0f},752'],8).s('karo2',[f'{u*b(524)+9:.0f},524 {u*b(640)+10:.0f},640 {u*b(752)+11:.0f},752'],1.8)
    for y in(572,632,692): T.s('karo',[f'{-b(y)+3:.0f},{y} 0,{y+9} {b(y)-3:.0f},{y}'],8).s('karo2',[f'{-b(y)+3:.0f},{y+9} 0,{y+18} {b(y)-3:.0f},{y+9}'],1.8)
    T.sch('rock_s',('88,522 104,590 118,680 129,762',12)).ls(['-50,600 -44,700 -46,800','30,620 34,720 30,796'],1.6)
    # Rollkragen und offene Lederweste
    T.fl('top','-60,316! -30,304! 30,304! 60,316! 74,336! 40,372 -40,372 -74,336!',0).fl('top','-30,292! 0,300 30,292! 36,322! 40,340 0,352 -40,340 -36,322!',2.4).ls(['-34,318 0,328 34,318']+[f'{x},{304+abs(x)*-.1:.0f} {x*1.12:.0f},{342-abs(x)*.12:.0f}' for x in range(-24,30,8)],1.3)
    for f in beidseits:
        T.fl('weste',f('38,326! 62,326 92,346! 84,390 80,430 84,480 92,540! 60,556 34,560! 30,470 26,400'))
        T.sch('weste_s',(f('84,390 80,430 84,480 91,538'),10 if f is gleich else -10)).fl('weste',f('36,322! 58,322 70,336! 58,384 38,424! 27,392'),2.4)
        for x,y in((66,344),(76,352),(84,362)): X=f(f'{x},{y}')[0][0]; T.k('metall',X,y,3.4,1.4)
        T.fl('weste',f('46,468! 80,464! 82,506! 48,512!'),2).fl('weste',f('45,462! 81,458! 82,474! 46,479!'),2).k('metall',f('64,470')[0][0],470,2.8,1.2)
    T.fl('flicken','44,404! 74,398! 78,432! 48,438!',2).f('karo2','49,432! 57,416 59,411! 65,410! 68,415 76,427!')
    # Kabelrolle quer ueber der Schulter
    q='66,328 40,400 -14,470 -62,520 -92,556'
    for d in(-9,0,9): p=[(x+d*.7,y+d*.6,c) for x,y,c in pts(q)]; T.l(p,8.6).s('kabel',[p],5)
    T.fl('stecker','-104,548! -80,570! -92,600! -118,586!',2.4).l('-100,598 -105,614',5.4).l('-112,592 -118,608',5.4).s('metall',['-100,598 -105,613','-112,592 -118,607'],2.6)
KAMM=[('-30,196 -44,160 -72,128 -92,122',26),('36,194 58,166 92,150 118,158',26),('-24,190 -44,140 -62,96 -88,74',28),('30,190 56,144 92,110 124,106',28),('-14,190 -28,120 -34,72 -58,36',30),('20,190 44,128 72,82 108,62',30),('10,192 24,120 38,58 72,22',30),('-2,194 -6,120 2,56 -14,8',32)]
GOLDSTRAEHNEN=['12,184 22,126 34,76 52,42','18,186 40,132 66,88 92,68']
def oma_basis(t):
    # langes Gesicht, Seiten rasiert, hoher Kamm nach hinten geweht
    ohr(t,43,240,1.25,1.1)
    for y in(232,246,258): ringe(t,'brille',f'{54}',y,4,4.6,2)
    t.fl('haut','-42,190! -46,216 -44,238 -40,256 -38,270 -28,292 -14,306 2,310 18,306 32,292 41,270 43,256 47,238 48,214 44,190! 20,166 -20,166').sch('haut_s',('43,256 41,270 32,292 18,306 2,310 -14,306 -28,292 -38,270',8))
    t.f('haar_s','-41,190! -46,214 -44,226! -36,214 -32,196!').f('haar_s','43,190! 48,214 46,226! 39,214 35,196!')
    for p,b in KAMM: straehne(t,p,b)
    t.s('kabel',GOLDSTRAEHNEN,5)
    t.fl('haar','-41,210! -46,188 -26,170 2,165 32,170 50,188 46,210! 40,196 30,190! 22,200 14,204! 12,194 4,189! -6,198 -16,201! -18,192 -24,189! -34,196',2.6)
def oma_nase(t):
    t.f('haut_s','-1,268! 8,264 17,268! 8,276!').l('2,232 -2,246 -9,262 -7,271 3,275 13,272 16,264',2.4)
    # Wangenknochen, Falten
    t.f('lippen','-12,290.5! -4,286 3,288.5 10,285 18,284! 10,295 2,298 -6,295')
    t.ls(['-15,266 -23,276 -22,290','21,266 29,276 27,290','-38,256 -30,262 -27,270','43,256 36,262 33,270','-12,200 2,197 16,201','-9,206 2,204 13,207'],1.5).ls(['-34,244 -26,248 -14,247','14,246 27,247 37,243','-41,240 -36,238','-40,246 -35,244','47,238 42,237'],1.2)
def oma_lippen(t):
    # Lidschatten und langer Ohrring in Form einer Steckdose
    for x,y in((-19,235),(25,234)): t.f('lidton',f'{x-13},{y-1}! {x-6},{y-9} {x+5},{y-10} {x+13},{y-2}! {x+5},{y-6} {x-6},{y-5}').l(f'{x-14},{y+1.5}! {x-5.5},{y-4.5} {x+5},{y-4.8} {x+13.5},{y}',3).ls([f'{x-13},{y} {x-18},{y-5}' if x<0 else f'{x+12},{y-1} {x+18},{y-6}'],2.4)
    t.l('-51,254 -52,266',2.6).fl('stecker','-63,266! -41,266! -41,290! -63,290!',2.2).k('karo',-56,278,2,0).k('karo',-48,278,2,0)
kopf('oma',A(basis=oma_basis,nase=oma_nase,augen=A(rechts=(-19,235,12.5,7),links=(25,234,12,7)),lid=.42,iris=5.6,blick=(2,.8),brauen=A(rechts=(-37,-7,221,6),links=(43,14,211,6)),brauenbogen=6,brauenfarbe='haar',mund=(3,288,16),schief=1,lippen=True,kinn=310,davor=oma_lippen))
k=geruest('f',oma_extra); k['manschette']=buendchen('f','top',1.05,2); K['oma']=k


# ================================================================ Tierforscherin: winzig und rund, Lockenwolke mit Fundstuecken, Lupenbrille, Mantel voller Taschen
palette('tierforscherin',dict(mantel=.78,kleid=.76,haar=.84),haut='#3FA7A0',haar='#F4EFE4',iris='#C2541E',lippen='#1F6F78',top='#D9902A',mantel='#D9902A',kleid='#3B2A5E',punkt='#E9B628',hose='#3B2A5E',stiefel='#E42441',metall='#C9CDD3',brille='#E42441',glas='#FFFFFF',stift='#E9B628',haus='#8300E9',schnecke='#EBC79A',feder='#8300E9',knopf='#F3EEE2',weiss='#FFFFFF',blatt='#5E9A3C')
def tierforscherin_extra(T):
    T.fl('kleid','-44,330! 0,350 44,330! 70,520 76,640 84,752! 0,768 -84,752! -76,640 -70,520')
    for r in range(11):
        for x in(-24,0,24): T.k('punkt',x+(12 if r%2 else 0),390+r*34,4,0)
    for f in beidseits:
        g_=f is gleich
        T.fl('mantel',f('36,318! 62,326 92,350! 84,384 80,430 86,490 100,580 116,680 122,776! 90,790 58,788! 48,660 38,520 30,420')).sch('mantel_s',(f('84,384 80,430 86,490 100,580 116,680 121,774'),13 if g_ else -13)).ls([f('40,420 50,560 64,700 68,786'),f('104,640 98,700 102,780')],1.5)
        T.fl('mantel',f('30,312! 50,310 72,332! 62,384 38,430! 26,380 22,340'),2.4)
        T.fl('mantel',f('50,560! 100,552! 110,632! 58,642!'),2.3).fl('mantel',f('48,552! 101,543! 104,566! 50,577!'),2.3).k('knopf',f('76,560')[0][0],562,4,1.6)
    T.fl('mantel','46,440! 80,434! 86,482! 50,490!',2.2)
    # Stifte und Lupe in der Brusttasche
    T.fl('stift','54,410! 61,409! 63,444! 56,445!',1.8).fl('brille','67,414! 74,413! 75,442! 68,443!',1.8)
def tierforscherin_basis(t):
    W='-50,290 -84,270 -100,226 -92,176 -62,136 -26,112 14,108 54,124 88,160 102,210 94,262 62,292'
    # Fundstuecke stecken hinten in den Locken
    t.fl('feder','44,140! 62,92 96,62 112,64! 112,96 84,134 56,152!',2.4).ls(['50,146 78,108 108,70','74,112 92,110','84,100 98,98'],1.5)
    t.fl('stift','-66,146! -90,86! -78,80! -54,140!',2.4).fl('schnecke','-90,86! -92,68! -78,80!',2).ls(['-84,88 -73,84'],1.4)
    t.fl('haar',wuschel(W,30,11,7),2.8).ls(locken(W,25,4,7.5,10),1.7)
    ohr(t,48,244,1,1)
    t.fl('haut','-50,212! -54,236 -53,254 -49,272 -38,290 -20,306 -6,312 12,312 26,306 42,290 53,272 57,254 58,236 54,212! 40,186 2,178 -38,186').sch('haut_s',('57,254 53,272 42,290 26,306 12,312 -6,312 -20,306 -38,290 -49,272',9))
    t.fl('haar',wuschel('-56,226 -58,196 -40,176 -4,166 36,172 60,190 62,226 48,214 34,198 6,192 -20,196 -42,212',17,7,3),2.4).ls(locken('-50,206 -44,186 -4,174 38,180 54,200 34,190 4,184 -24,188',15,5,4.6,3),1.4)
def tierforscherin_schnecke(t):
    q=lambda p:[(x+46,y+176,c) for x,y,c in pts(p)]
    t.fl('schnecke',q('-46,-14! -52,-32 -40,-40 -28,-30 -8,-24 20,-18! 12,-8 -20,-6!'),2.3).ls([q('-49,-34 -56,-50'),q('-42,-38 -44,-54')],2.6).k('linie',-10,125,2.6,0).k('linie',2,121,2.6,0).k('haus',44,140,21,2.8).l('44,140 51,135 54,145 42,153 31,141 40,126 57,131',2.2).k('linie',1,142,1.9,0)
def tierforscherin_nase(t):
    t.fl('haut','-5,254! -10,264 -6,272 4,274 14,271 17,263 12,254!',0).l('-5,256 -11,264 -6,272 4,274 14,271 18,263 12,256',2.3).ls(['-19,274 -28,284 -26,297','27,272 35,282 33,295','-50,266 -40,270 -36,280','54,262 45,267 41,277','-47,274 -40,279','-14,268 -20,272','-8,202 4,199 16,202','-12,302 -8,305','20,301 16,305'],1.4)
def tierforscherin_brille(t):
    for x,r in((-25,27),(31,19.5)): ringe(t,'brille',x,237,r,r,5)
    for q in('3,234 6,231 11,234','-53,232 -59,229','51,234 60,230'): t.l(q,7).s('brille',[q],4)
    t.s('weiss',['-38,226 -34,221 -28,219','18,226 22,221 27,219'],2.6)
kopf('tierforscherin',A(basis=tierforscherin_basis,nase=tierforscherin_nase,davor=lambda t:(tierforscherin_brille(t),tierforscherin_schnecke(t)),augen=A(rechts=(-25,238,21,19),links=(31,238,13,10.5)),iris=7,blick=(1.5,0),lidfalte=False,brauen=A(rechts=(-46,-8,204,7),links=(48,16,211,7)),brauenfarbe='haar_s',mund=(4,291,15),schief=1,lippen=True,kinn=312))
k=geruest('f',tierforscherin_extra); k['manschette']=buendchen('f','top',1.2,2); k['schuhart']='gummi'; K['tierforscherin']=k

# ================================================================ Direktorin: breit und majestaetisch, Haarturm, Katzenbrille, Trainingsanzug mit Goldstreifen
palette('direktorin',dict(haar=.76,top=.7),haut='#E8799A',haar='#EDF2EE',iris='#1E6B4A',lippen='#B3123A',lidton='#1E9C94',top='#8300E9',hose='#8300E9',streif='#E9B628',gold='#E9B628',brille='#1D1B25',stein='#E42441',schuh1='#F3F0E8',schuh2='#F3F0E8',schuh3='#E42441',kappe='#FFFFFF',sohle='#D8D0C0',shirt='#F3EEE2',metall='#C9CDD3',loeffel='#C9CDD3',griff='#E42441',weiss='#FFFFFF',schatten='#A8361C')
def direktorin_extra(T):
    T.fl('shirt','-40,318! 40,318! 34,560! -34,560!',2)
    for f in beidseits:
        g_=f is gleich
        T.fl('top',f('34,316! 60,322 92,348! 86,384 80,430 82,480 90,540 92,584! 60,596 8,598! 8,470 20,400')).sch('top_s',(f('86,384 80,430 82,480 90,540 92,582'),13 if g_ else -13))
        for x in(0,8): T.s('streif',[f(f'{58+x},340 {58+x},410 {57+x},490 {60+x},562')],4)
        T.fl('top',f('30,300! 48,304 60,322! 48,352 22,390! 14,372 28,340'),2.4).s('streif',[f('50,316 40,346 22,376')],3.4)
        T.fl('top',f('8,574! 60,574 93,562! 94,590! 60,602 8,604!'),2.3).ls([f(f'{x},{579-max(0,x-50)*.24:.0f} {x},{596-max(0,x-50)*.2:.0f}') for x in range(18,92,9)],1.2)
        T.ls([f('82,500 62,512 48,510')],1.5)
    T.l('0,420 0,602',4.4).s('metall',['0,420 0,602'],2).fl('metall','-4,420! 4,420! 5,440! -5,440!',1.6)
    # goldener Stecker an der Kette
    q='-40,322 -26,372 0,396 26,372 40,322'; T.l(q,8).s('gold',[q],5)
    for x,y in abtasten(q,5)[1:-1:2]: T.k('gold',x,y,4.8,1.5)
    T.fl('gold','-17,396! 17,396! 20,424 10,440 -10,440 -20,424!',2.6).l('-8,440 -8,460',7).l('8,440 8,460',7).s('metall',['-8,440 -8,459','8,440 8,459'],3.6).ls(['-14,410 14,410'],1.6)
def direktorin_basis(t):
    # Haarturm mit Loeffel und Schraubendreher
    t.fl('loeffel','-34,122! -80,52! -74,48! -26,118!',2.2).k('loeffel',-86,38,13,2.6,18)
    t.fl('metall','30,112! 80,34! 86,38! 36,116!',2.2).fl('griff','76,36! 96,2! 108,10! 90,46!',2.6).ls(['86,34 101,9'],1.5)
    t.fl('haar','-50,226! -64,204 -62,184 -72,166 -64,146 -66,124 -54,106 -52,84 -36,66 -28,46 -2,36 24,44 36,64 52,80 58,104 70,122 68,146 76,168 66,188 68,206 54,226!',2.9)
    t.sch('haar_s',('52,80 58,104 70,122 68,146 76,168 66,188 66,210',11))
    # grosse Rollen, wie mit dem Lockenwickler gedreht
    for x,y,a,b in((-34,168,27,21),(38,170,27,21),(2,174,24,20),(-26,130,26,20),(30,130,27,20),(0,92,27,21),(-30,92,19,17),(34,92,18,17),(2,60,22,18)):
        t.k('haar',x,y,a,2.5,b).ls([[(x+a*k*math.cos(w),y+b*k*math.sin(w),0) for w,k in ((.6+i*.75,.74-i*.075) for i in range(9))]],1.7)
    ohr(t,50,246,1.1,1)
    t.fl('haut','-48,204! -53,230 -52,256 -50,276 -40,298 -20,310 4,313 28,310 46,298 55,276 57,254 57,230 52,204! 30,196 2,198 -26,196').sch('haut_s',('57,254 55,276 46,298 28,310 4,313 -20,310 -40,298 -50,276',10))
    t.fl('haar','-52,240! -62,214 -56,192 -30,184 2,190! -18,202 -40,212!',2.3).fl('haar','56,240! 66,214 60,192 34,184 -2,190! 22,202 44,212!',2.3)
    for f in beidseits: x=f('61,276')[0][0]; ringe(t,'gold',x,284,13,16,4.4)
def direktorin_nase(t):
    t.fl('haut','-7,252! -13,264 -10,274 3,278 16,274 20,264 14,252!',0).l('-6,250 -14,264 -10,273 3,278 16,274 21,263 13,250',2.4).f('haut_s','-8,275! 3,272 14,275! 3,281!').ls(['-20,274 -29,284 -27,296','28,274 37,284 35,296','-46,264 -38,268','52,264 45,268'],1.6)
    t.k('linie',-25,288,2.6,0).f('lippen','-11,292! -3,287.5 4,290 11,287.5 19,292! 11,302 4,304 -3,302')
def direktorin_brille(t):
    for x,y in((-22,243),(28,242)): t.f('lidton',f'{x-13},{y-1}! {x-6},{y-11} {x+5},{y-12} {x+13},{y-2}! {x+5},{y-5} {x-6},{y-4}').l(f'{x-14},{y+1.5}! {x-5.5},{y-3} {x+5},{y-3.2} {x+13.5},{y}',3.4)
    for s,x in((-1,-23),(1,29)):
        q=lambda l:[(x+s*u,241+v,c) for u,v,c in pts(l)]
        A_=q('-19,-9! -4,-13 12,-15 28,-22! 25,-4 17,10 2,14 -13,10!'); t.l(A_,8.4,True); t.s('brille2',[A_+[A_[0]]],4.6)
        for u,v in((23,-16),(16,-13)): t.k('gold',x+s*u,241+v,2.2,0)
    t.l('-5,234 3,230 11,234',8).s('brille2',['-5,234 3,230 11,234'],4.6)
PAL['direktorin']['brille2']='#E9B628'
kopf('direktorin',A(basis=direktorin_basis,nase=direktorin_nase,davor=direktorin_brille,augen=A(rechts=(-22,243,12,7.4),links=(28,242,11.6,7.4)),lid=.2,iris=5.6,blick=(1,1),lidfalte=False,brauen=A(rechts=(-44,-8,218,5.5),links=(52,16,210,5.5)),brauenbogen=6,brauenfarbe='haar_s',mund=(4,293,17),lippen=True,kinn=313))
k=geruest('f',direktorin_extra); k['manschette']=buendchen('f','top',1.15,2); k.pop('stiefel',None); k['stiefel']=K['fotofigur']['stiefel']; k['schuhart']='chuck'; k['vorn']['schenkellinien']=['26,676 48,690 72,684','74,708 60,722 40,722']; K['direktorin']=k
PAL['direktorin'].pop('stiefel',None)
PAL['direktorin'].update(schuh1_s='#C9C2B2',schuh2_s='#C9C2B2',schuh3_s='#A8182F',kappe_s='#CFC8BC',sohle_s='#B4AC9C')

# ================================================================ Oberbuergermeister: stattlich, Haarkranz, Anzug und Amtskette
palette('buergermeister',dict(gold=.76),haut='#E7B79A',haar='#B9B4AC',iris='#4C6E8C',top='#23402F',hose='#23402F',krawatte='#8300E9',gold='#E9B628',stiefel='#2A211C',backe='#DB9079')
def buergermeister_extra(T):
    T.f('haut','-50.5,262! 50.5,262! 50.5,304 60,323! 46,344 0,358 -46,344 -60,323! -50.5,304').f('haut_s','-50.5,262! 50.5,262! 50.5,318! 30,336 0,340 -30,336 -50.5,318!')
    sakko(T,'b',486,640)
    # Amtskette mit Medaillon
    q='-88,336 -72,400 -40,448 0,470 40,448 72,400 88,336'; T.l(q,6.5).s('gold',[q],3.6)
    from form import abtasten
    for x,y in abtasten(q,5)[2:-2:3]: T.k('gold',x,y,6.4,1.6)
    T.k('gold',0,486,19,2.4).k('gold_s',0,486,13,1.4).f('gold','-8,494! -8,482 0,474 8,482 8,494!').ls(['-10,494 10,494','0,474 0,494'],1.4)
def buergermeister_basis(t):
    schaedel(t,52,326,34,252,200)
    t.f('haut','-50,206! -46,180 -26,164 4,160 32,165 50,182 52,206! 0,214').l('-50.5,214 -48,186 -30,167 4,160 34,167 51,188 52,214',3).s('weiss',['-26,176 -14,171 -4,170'],2.4)
    for f in beidseits: t.fl('haar',f('49,246! 60,240 66,222 62,200 52,186! 50,204 45,222!'),2.4).ls([f('56,234 58,216 55,200')],1.3)
    for x in(-30,37): t.k('backe',x,279,10,0,7)
    t.ls(['-36,316 -14,322 8,323 34,318','-20,199 2,195 24,199','-14,207 2,204 18,207'],1.5)
gesicht('buergermeister',buergermeister_basis,knollennase(3,276,11,22),kinn=326,y=247,mund=(4,301,19),augen=A(rechts=(-21,247,10.6,6),links=(27,246.4,9.8,6)),brauen=A(rechts=(-38,-9,231,6.5),links=(44,16,230.4,6.5)),brauenfarbe='haar')
k=geruest('b',buergermeister_extra); k['schuhart']='glatt'; k['manschette']=buendchen('b','hemd',.9); K['buergermeister']=k

# ================================================================ Sparkassenleitung: Kostuem in CI-Rot, Bob, Brosche als Sparschwein
palette('sparkassenleitung',dict(haut='#3C7FA6'),haut='#62A9CF',haar='#C9A25A',iris='#2C3E50',lippen='#A23A4C',top='#C42A40',hose='#33343F',gold='#E9B628',schwein='#E9A0A8',stiefel='#22222A')
def sparkassenleitung_extra(T):
    sakko(T,'f',446,584)
    T.fl('schwein','-66,404! -62,397 -52,395 -45,398 -42,404 -45,411 -50,413! -50,417! -54,417! -55,414! -60,414! -61,417! -65,417! -65,411!',1.8).k('linie',-61,402,1.1,0).l('-57,397.5 -53,397.5',1.8)
    T.s('gold',['-27,318 -16,340 0,350 16,340 27,318'],2.6).k('gold',0,352,3.6,1.2)
def bob(t):
    t.fl('haar','-40,180! -56,200 -60,232 -58,262 -50,284! -34,288 -28,270! 30,270! 36,288 52,284! 60,260 62,230 58,200 42,180!')
def sparkassenleitung_basis(t):
    bob(t); schaedel(t,38.5,293,21,oben=180,ohren=False)
    t.fl('haar','14,176! -4,196 -28,212 -39,240! -44,262 -50,284! -58,262 -61,232 -56,196 -38,164 -8,150 22,151 46,166 60,194 63,232 60,262 52,284! 46,262 41,238! 38,208 28,188').sch('haar_s',('46,166 60,194 63,232 60,262 53,282',9))
    t.ls(['10,172 -14,186 -40,206 -52,250','4,162 -24,174 -46,196 -57,240','22,172 40,190 48,222 53,262','20,160 44,176 54,206 58,246'],1.4)
    for f in beidseits: t.k('gold',f('43,266')[0][0],266,3.4,1.3)
gesicht('sparkassenleitung',sparkassenleitung_basis,schmale_nase(2,259),kinn=293,y=235,mund=(3,274,13),lippen=True)
k=geruest('f',sparkassenleitung_extra); k['schuhart']='glatt'; k['manschette']=buendchen('f','top',1.05,2); K['sparkassenleitung']=k

# ================================================================ Handwerkerin: Latzhose, hochgekrempelte Aermel, Bandana, Zollstock
palette('handwerkerin',dict(latz=.76,tuch=.76),haut='#C98F62',haar='#3B241A',iris='#4E6B3A',top='#D8D2C4',hose='#6B5B3E',latz='#6B5B3E',tuch='#8300E9',zoll='#E9B628',holz='#E0A85A',stiefel='#7A4A28',gurt='#4A2E1C')
def handwerkerin_extra(T):
    pulli(T,'f',False)
    T.fl('latz','-44,408! 0,414 44,408! 50,462 80,500! 90,556! 60,574 0,580 -60,574 -90,556! -80,500! -50,462').sch('latz_s',('50,462 80,500 90,555',9))
    for f in beidseits: T.fl('latz',f('30,414! 45,412! 56,326! 44,320!'),2.3).k('metall',f('37,420')[0][0],420,4.6,1.5)
    T.fl('latz','-26,436! 26,436! 26,474 18,484 0,486 -18,484 -26,474!',2.2).ls(['-26,445 26,445','-88,546 0,560 88,546','0,486 0,560'],1.4)
    T.fl('holz','8,418! 14,416! 17,456! 11,457!',1.7).f('linie','8,418! 14,416! 10,410!')
    guertel(T,88,536)
    T.fl('gurt','44,552! 84,546! 88,606! 80,616 56,618 48,610!',2.3).fl('zoll','56,528! 68,526! 70,562! 58,564!',2).ls(['57,538 63,537','58,548 64,547'],1.2).fl('gurt','46,562! 85,556! 88,606! 80,616 56,618 48,610!',2.3).k('metall',66,572,2.6,1.1)
def handwerkerin_basis(t):
    t.fl('haar','-30,190! -54,208 -60,240 -56,268 -62,288! -44,292 -32,270 -26,240! 34,240! 40,262 50,280 62,276! 58,250 60,216 46,190!').ls(['-50,216 -52,250 -50,284','50,214 50,246 54,270'],1.4)
    schaedel(t,40,294,22)
    t.fl('haar','-41,222! -34,206 -10,202 14,204 36,208 42,224! 46,200 30,186 -30,186 -45,200',2.4)
    t.fl('tuch','-47,214! -52,186 -40,158 -12,146 20,147 44,160 54,188 49,214! 28,200 2,196 -26,200').sch('tuch_s',('44,160 54,188 49,212',9)).ls(['-40,196 -24,186 0,183 26,186 44,196'],1.4)
    for x,y in((-26,172),(-4,164),(20,168),(36,182),(8,178),(-14,180)): t.k('weiss',x,y,2.6,0)
    t.fl('tuch','46,204! 62,196 74,202! 68,212 52,214!',2.2).fl('tuch','48,210! 60,218 64,232! 52,230 44,216!',2.2)
gesicht('handwerkerin',handwerkerin_basis,schmale_nase(2,260,21,9),kinn=294,mund=(3,275,14.5),lippen=True)
k=geruest('f',handwerkerin_extra,False); K['handwerkerin']=k

# ================================================================ Lehrer: Cordsakko, Strickweste, Brille, Bart, Kreide am Aermel
palette('lehrer',dict(haut='#5E8A3E',weste=.76),haut='#86B45C',haar='#5A3B26',iris='#3A2A1A',top='#8A6238',hose='#4B4F5C',krawatte='#2F6F73',weste='#C9A24A',brille='#23222A',stiefel='#5A3A24',flicken='#5F4024')
def lehrer_extra(T):
    T.fl('hemd','-44,322! 0,352 44,322! 40,420! -40,420!',2); krawatte(T,l=110); hemdkragen(T)
    T.fl('weste','-48,330! -30,372 0,420! 30,372 48,330! 60,420 60,540! 14,548 0,562! -14,548 -60,540! -60,420',2.3).l('0,420 0,560',1.6)
    for y in(438,464,490,516): T.k('knopf',5,y,2.6,1.2)
    s='84,324 108,340! 101,362 95,386 95,404 99,430 95,470 93,510 97,556 99,588! '
    for g_ in (spiegel,gleich):
        T.fl('top',g_('44,312! 60,317 '+s+'70,598 46,598! 40,520 38,440 42,372')).sch('top_s',(g_(SCH['m'][0]),11 if g_ is gleich else -11)).fl('top',g_('40,304! 54,308 72,328! 80,378! 64,382! 68,396! 40,470! 38,400 42,350'),2.3)
        T.fl('top',g_('56,520! 90,515! 91,530! 57,535!'),2).ls([g_(f'{x},{y} {x},{y+16}') for x,y in((62,560),(72,558),(82,556),(80,440),(70,450),(82,470),(60,480))],1.1)
    T.fl('hemd','60,412! 86,408! 87,416! 61,420!',1.6).fl('knopf','70,392! 74,392! 75,412! 71,413!',1.5)
def lehrer_basis(t):
    schaedel(t,38,304,20)
    t.f('haar','-38,246! -36,268 -22,274 -8,268 3,266 14,268 28,273 38,266 38,246! 36,282 20,302 2,308 -18,302 -34,284').ls(['-20,288 -14,298','-6,292 -2,303','10,292 8,303','24,287 18,298'],1.2).f('haut','-15,275! 3,271 21,274! 19,290 3,293 -13,290!').l('-37.5,246 -35,280 -20,301 2,307 20,301 36,280 37.5,246',3)
    t.fl('haar',wuschel('-42,226! -52,206 -52,176 -34,154 -4,146 28,150 48,166 56,192 48,226! 40,206 26,198 6,204 -14,196 -34,206!',24,5,5)).ls(locken('-46,206! -48,178 -30,158 0,152 28,156 46,172 48,204! 26,192 0,196 -30,194!',13,4,3.6,5),1.3)
gesicht('lehrer',lehrer_basis,schmale_nase(2,262,24,8),kinn=305,y=238,mund=(3,281,13),davor=brille('brille',238,14.5,eckig=True),lidfalte=False,brauenfarbe='haar',brauen=A(rechts=(-32,-8,220,5),links=(36,12,219,5)))
k=geruest('m',lehrer_extra); k['schuhart']='glatt'; k['unterarmflecken']=lambda t:t.fl('flicken','134,470! 158,466! 164,496 156,508 142,508 134,496',2); k['manschette']=buendchen('m','top',1,2); K['lehrer']=k

# ================================================================ Polizei: dunkelblaue Uniform, Schirmmuetze, Funkgeraet; ohne Waffen und Holster
UNIFORM=dict(top='#2A3A5E',hose='#232C44',muetze='#2A3A5E',krawatte='#1B2236',hemd='#A9C3DC',schrift='#F3F0E8',silber='#D3D8DB',stiefel='#1F1F25')
def polizei_extra(art):
    def z(T):
        s=SEITE[art]; ex=float(s.split()[-1].split(',')[0])
        T.fl('hemd','-40,320! 40,320! 30,352 0,366! -30,352',2); krawatte(T,l=44); hemdkragen(T)
        for g_ in (spiegel,gleich):
            T.fl('top',g_(f'44,312! 60,317 {s}{ex+1},576! 50,586 -4,588! -4,390! 20,362 40,340')).sch('top_s',(g_(SCH[art][0]),SCH[art][1] if g_ is gleich else -SCH[art][1]))
            T.fl('top',g_('40,306! 54,308 70,326! 66,356 50,376 8,392! 26,364 40,340'),2.3)
            x=26 if art=='m' else 22; T.fl('top',g_(f'{x},428! {x+42},425! {x+43},468! {x+1},471!'),2).fl('top',g_(f'{x-2},420! {x+44},417! {x+44},433! {x-2},437!'),2).k('metall',g_(f'{x+21},427')[0][0],427,2.4,1)
            T.fl('silber',g_('66,325! 96,341! 93,349! 64,333!' if art=='m' else '60,328! 86,342! 83,350! 58,336!'),1.8)
        T.s('schrift',['4,394 4,580'],0.01).ls(['4,392 4,584'],1.6)
        rumpf.schrift(T,'POLIZEI',47 if art=='m' else 43,403,8.5,4.6,2,luecke=2.6)
        T.fl('gurt','-58,384! -44,384! -43,418! -57,418!',1.8).l('-55,384 -56,362',2.8).k('metall',-50.5,392,2.6,1).ls(['-54,402 -47,402','-54,407 -47,407'],1.2)
        guertel(T,ex-1,532)
    return z
def schirmmuetze(t,dy=0,b=1):
    q=lambda s:[(x*b,y+dy,c) for x,y,c in pts(s)]
    t.fl('muetze',q('-46,196! -62,178 -66,162 -40,144 2,136 44,144 70,162 66,178 50,196! 2,188')).sch('muetze_s',(q('44,144 70,162 66,178 50,195'),10)).l(q('-60,176 -30,166 2,163 34,166 64,176'),1.6)
    t.fl('silber',q('-6,151! 2,146 10,151! 9,162 2,168 -5,162!'),1.8).k('muetze',2*b,156+dy,3.2,1.2)
    t.fl('gurt',q('-47,212! -46,194! 2,186 50,194! 51,212! 2,203'),2.4).s('silber',[q('-45,203 2,194.5 49,203')],2)
    t.fl('gurt',q('-44,209! 2,200 48,209! 40,222 22,226 2,227 -18,226 -36,222'),2.4).s('silber',[q('-26,216 -8,219 6,219')],1.6)
# Polizist 1: klein und kugelrund, winzige Muetze, riesiger Zwirbelbart, Trillerpfeife
palette('polizist-1',dict(muetze=.7,haar=.76),**UNIFORM,haut='#A9BF5B',haar='#E0702A',iris='#5B2E86',lippen='#7A5A2E',gold='#E9B628')
def polizist1_basis(t):
    for f in beidseits: t.fl('haar',f('40,214! 56,196 74,196! 66,206 82,214! 68,220 78,234! 62,234 58,250! 46,240'),2.6)
    ohr(t,51,250,1.05,1); t.fl('haut','-46,190! -54,216 -54,250 -58,276 -46,302 -22,316 2,319 26,316 50,302 62,276 58,250 58,216 50,190! 2,180').sch('haut_s',('58,250 62,276 50,302 26,316 2,319 -22,316',9)).ls(['-26,308 2,314 30,308'],1.6)
    schirmmuetze(t,-20,.7)
    t.ls(['-34,206 -12,202 2,204 18,202 40,206','-28,213 2,210 34,213'],1.4)
def zwirbelbart(t):
    t.fl('haar','2,270! -14,266 -34,274 -54,280 -70,270 -76,254 -66,244 -57,250! -64,255 -62,263 -50,264 -34,256 -16,254 2,262 20,254 38,256 54,264 66,263 68,255 61,250! 70,244 80,254 74,270 58,280 38,274 18,266!',2.8).ls(['-6,264 -26,264 -46,272','10,264 30,264 50,272','-14,259 -34,263','18,259 38,263'],1.4)
gesicht('polizist-1',polizist1_basis,knollennase(3,262,15,22),b=52,kinn=319,y=234,brauen=A(rechts=(-37,-8,217,9),links=(41,13,217,9)),mund=(3,284,15),brauenfarbe='haar',davor=zwirbelbart,augen=A(rechts=(-20,234,12,11),links=(25,234,12,11)),iris=5.4)
def pfeife(T): T.l('-34,350 -20,384 -14,404',4.4).s('gold',['-34,350 -20,384 -14,404'],2).fl('gold','-26,404! 2,402! 2,411 -6,413 -8,424 -18,428 -28,422!',2.2).k('linie',-17,417,3,0)
k=geruest('m',lambda T:(polizei_extra('m')(T),pfeife(T))); k['manschette']=buendchen('m','top',1,2); K['polizist-1']=k
# Polizist 2: sehr lang und duenn, viel zu grosse Muetze, rosa Haar, Glupschaugen, Stift hinterm Ohr
palette('polizist-2',dict(muetze=.7,haar=.76),**UNIFORM,haut='#7FC9C0',haar='#E25C9A',iris='#8300E9',lippen='#A85A5A',stift='#E9B628')
def polizist2_basis(t):
    for f in beidseits: t.fl('haar',f('28,206! 44,206! 58,222 50,226! 66,242 54,244! 64,262 50,260! 54,276 38,262!'),2.4)
    t.fl('stift','48,226! 74,204! 79,210! 54,234!',2); ohr(t,38,244,1.35,1.5)
    t.fl('haut','-32,190! -35,220 -34,250 -30,280 -20,304 -8,318 2,321 12,318 25,304 35,280 38,250 38,220 36,190! 2,180').sch('haut_s',('38,250 35,280 25,304 12,318 2,321 -8,318',8))
    for x,y in((-20,266),(-25,272),(-17,275),(24,265),(29,271),(21,274)): t.k('haut_s',x,y,1.5,0)
    schirmmuetze(t,-3,1.2)
gesicht('polizist-2',polizist2_basis,schmale_nase(2,278,40,11),b=36,kinn=321,y=246,brauen=A(rechts=(-33,-9,226,4),links=(37,13,225,4)),mund=(3,298,12),brauenfarbe='haar',augen=A(rechts=(-17,244,13.5,14),links=(20,243,12,12)),iris=5,lidfalte=False)
k=geruest('m',polizei_extra('m')); k['manschette']=buendchen('m','top',1,2); K['polizist-2']=k
# Polizistin: violette Haut, dunkler Zopf im Nacken
palette('polizistin',dict(muetze=.7,haut='#6E4B96'),**UNIFORM,haut='#9A74C4',haar='#231C2E',lippen='#7E2F5C')
def polizistin_basis(t):
    t.fl('haar','30,238! 50,244 62,266 60,300 66,330 54,362! 46,336 48,308 40,284 28,268!').ls(['44,254 52,280 52,310 58,334'],1.4).fl('silber','46,262! 61,262! 60,270! 46,271!',1.6)
    schaedel(t,38,293,19); t.fl('haar','-40,232! -42,204! 43,204! 42,232! 34,220 4,216 -28,220',2.2); schirmmuetze(t,-6,.96)
gesicht('polizistin',polizistin_basis,schmale_nase(2,260),kinn=293,y=239,brauen=A(rechts=(-31,-8,229.5,4),links=(35,12,228.9,4)),mund=(3,275,13),lippen=True)
k=geruest('f',polizei_extra('f')); k['manschette']=buendchen('f','top',1.05,2); K['polizistin']=k

# ================================================================ Rettungsdienst: rot-gelbe Jacke mit Leuchtstreifen, Handschuhe in der Tasche
RETTUNG=dict(top='#D8402C',hose='#2B3450',leucht='#E9E04A',silber='#D3D8DB',schrift='#F3F0E8',handschuh='#7FB8D8',stiefel='#24242B')
def rettung_extra(art):
    def z(T):
        s=SEITE[art]; ex=float(s.split()[-1].split(',')[0]); b=ex-1
        for g_ in (spiegel,gleich): T.fl('top',g_(f'44,312! 60,317 {s}{ex+1},580! 50,590 0,592! 0,350! 24,340 40,326')).sch('top_s',(g_(SCH[art][0]),SCH[art][1] if g_ is gleich else -SCH[art][1]))
        # gelbe Schulterpartie
        T.fl('leucht','-44,312! 0,352 44,312! 60,317 84,326 '+('106,341! 100,364 96,386! ' if art=='m' else '90,351! 86,374 83,388! ')+'40,394 0,396! -40,394 '+('-96,386! -100,364 -106,341! ' if art=='m' else '-83,388! -86,374 -90,351! ')+'-84,326 -60,317',2.2)
        quer(476,b-(3 if art=='m' else 14),18,6)(T); quer(544,b-1,18,8)(T)
        T.ls(['0,352 0,590'],2).fl('leucht','0,346! 10,334 34,320 42,304! 54,308 66,324! 54,352 30,364 0,370! -30,364 -54,352 -66,324! -54,308 -42,304! -34,320 -10,334',2.3).l('0,346 0,370',1.6)
        rumpf.schrift(T,'RETTUNG',42,410,9,5,2.2,luecke=2.8)
        T.fl('top','-68,410! -26,414! -26,458! -68,454!',2).fl('handschuh','-60,416! -62,398 -54,400 -52,392 -46,394 -44,390 -38,394 -37,418!',1.8).fl('top','-70,408! -24,413! -24,424! -70,419!',2)
    return z
def rett_arm(t,art):
    if art=='m': t.fl('leucht','125,498! 146,502 167,497! 168,514! 148,520 129,515!',2).f('silber','126.5,503! 146,507 167,502! 167,509! 148,514 128,510!')
    else: t.fl('leucht','87,505! 104,508 122,503! 122.5,521! 107,527 92,523!',2).f('silber','88.5,510! 105,513 121,509! 121,516! 107,521 91,518!')
palette('sanitaeter',**RETTUNG,haut='#E3B58A',haar='#211C1E',iris='#4A3426',lippen='#C9775F')
def sanitaeter_basis(t):
    schaedel(t,40,300,23)
    t.fl('haar','-41,232! -48,206 -44,178 -24,162 6,158 34,164 48,182 50,208 43,232! 38,212 30,198! 10,206 -14,204 -32,196! -36,212').sch('haar_s',('34,164 48,182 50,208 44,230',8)).ls(['-34,186 -14,172 10,168','-24,194 -4,184 20,182','20,192 34,184 42,192'],1.3)
    for x,y in((-24,286),(-16,291),(-8,293),(2,294),(12,293),(20,290),(28,284),(-28,279),(33,277)): t.k('haut_s',x,y,1.2,0)
gesicht('sanitaeter',sanitaeter_basis,knollennase(2,263,8,22),kinn=300,y=239,mund=(3,279,15))
k=geruest('m',rettung_extra('m')); k['unterarmflecken']=lambda t:rett_arm(t,'m'); k['manschette']=buendchen('m','top',1,2); K['sanitaeter']=k
palette('sanitaeterin',None,**RETTUNG,haut='#DDA27C',haar='#7A2F22',iris='#4E6B3A',lippen='#B4574B')
def sanitaeterin_basis(t):
    t.fl('haar','26,166! 52,158 74,176 78,210 70,244 76,268! 60,262 54,236 56,206 44,190!').ls(['50,168 66,190 64,230 68,256'],1.4).fl('leucht','40,172! 50,162! 56,170! 46,182!',1.8)
    schaedel(t,39,293,20,oben=186)
    t.fl('haar','-40,230! -48,206 -44,178 -24,160 6,156 34,162 48,182 48,206 41,230! 38,210 24,196 0,188 -20,194 -34,208!').sch('haar_s',('34,162 48,182 48,206 42,228',7)).ls(['-40,204 -24,180 10,164','-26,198 -8,180 24,168','2,188 18,176 38,176','22,195 34,186 45,192'],1.3)
gesicht('sanitaeterin',sanitaeterin_basis,schmale_nase(2,259),kinn=293,y=237,mund=(3,274,14),lippen=True)
k=geruest('f',rettung_extra('f')); k['unterarmflecken']=lambda t:rett_arm(t,'f'); k['manschette']=buendchen('f','top',1.05,2); K['sanitaeterin']=k

# ================================================================ Buergerinnen und Buerger zum Auffuellen: unauffaellige Alltagskleidung, gedeckte Farben
def ruhig(T,s=0): return T
palette('buerger-1',haut='#E8B892',haut_h='#F6D6BA',haar='#6B4A30',iris='#5B6E4A',top='#1F6F78',hose='#5A4A3C',hemd='#D9DDE0',stiefel='#4A3A2E')
def b1_extra(T): hemdkragen(T,y=-2); pulli(T,'m',kragen=False); T.l('-44,330 -26,352 0,374 26,352 44,330',2.4).l('-50,330 -30,358 0,382 30,358 50,330',1.4)
def b1_basis(t):
    schaedel(t,43,302,25); glatze(t,43)
gesicht('buerger-1',b1_basis,schmale_nase(2,262,22,9),kinn=300,y=239,brauenfarbe='haar')
k=geruest('m',b1_extra); k['schuhart']='glatt'; k['manschette']=buendchen('m','top',1,-2); K['buerger-1']=k
palette('buerger-2',dict(haut='#4A8A72',shirt=.8),haut='#6DB398',haar='#3A2B28',iris='#3A2A1A',lippen='#9C4A55',top='#B5532E',hose='#3B4150',shirt='#D8D0C0',stiefel='#3A2E2A')
def b2_extra(T):
    T.fl('shirt','-34,320! 0,352 34,320! 40,420 36,560! -36,560! -40,420',2).l('-32,322 0,352 32,322',2)
    for g_ in (spiegel,gleich): T.fl('top',g_('34,310! 60,320 '+F_SEITE+'94,610! 54,622 26,622! 22,500 26,400')).sch('top_s',(g_(SCH['f'][0]),10 if g_ is gleich else -10)).ls([g_('38,320 34,400 32,500 36,618')],1.4).fl('top',g_('44,520! 82,514! 86,560! 48,566!'),2)
def b2_basis(t):
    t.fl('haar','-34,170! -56,194 -62,236 -60,290 -66,340! -44,350 -28,340! 30,340! 46,350 66,338! 62,290 64,236 58,194 38,170!').ls(['-52,220 -54,280 -56,336','52,220 54,280 56,334'],1.4)
    schaedel(t,38,293,19,oben=178,ohren=False)
    t.fl('haar','2,178! -8,200 -26,220 -38,250! -44,290 -46,344! -64,338 -62,290 -63,234 -54,190 -30,162 2,155 34,162 56,190 65,234 63,290 66,336! 48,344 46,290 40,250! 30,220 12,200!').ls(['-2,166 -30,190 -48,232 -53,300','4,166 34,190 50,232 55,300'],1.4)
gesicht('buerger-2',b2_basis,schmale_nase(2,259),kinn=293,y=237,lippen=True)
k=geruest('f',b2_extra); k['schuhart']='glatt'; k['manschette']=buendchen('f','top',1.05,2); K['buerger-2']=k
palette('buerger-3',dict(kopftuch=.8),haut='#D3A077',haar='#2A1A16',iris='#4A3426',lippen='#B4574B',top='#D9A62E',hose='#4A4650',kopftuch='#4B2A78',stiefel='#33302E')
def b3_extra(T): pulli(T,'f',False,False); knopfleiste(T,380,566,6); T.fl('kopftuch','-60,318! -40,300 40,300 60,318! 66,344 44,372 6,388 -34,378 -64,348',2.6).ls(['-50,330 -20,356 20,364','-44,316 -10,336 36,340'],1.5)
def b3_basis(t):
    t.fl('kopftuch','-52,246! -58,206 -48,170 -20,150 6,148 34,153 54,172 62,208 56,252 50,290 30,316 2,322 -26,314 -46,288').sch('kopftuch_s',('54,172 62,208 56,252 50,290 32,314',10))
    t.fl('haut','-37,212! -39,236 -36,262 -24,282 -6,292 10,292 26,282 37,262 40,236 38,212! 26,196 2,190 -24,196',2.4).ls(['-46,196 -30,176 0,168','48,190 34,176 14,168','-44,270 -28,298 0,308','46,270 34,294 12,306'],1.4)
gesicht('buerger-3',b3_basis,schmale_nase(2,259),kinn=293,y=237,lippen=True)
k=geruest('f',b3_extra); k['schuhart']='glatt'; k['manschette']=buendchen('f','top',1.05,2); K['buerger-3']=k
palette('buerger-4',dict(muetze=.76,haut='#8E78AE'),haut='#B7A2D2',haar='#C9C5BE',iris='#4C6E8C',lippen='#8E5A80',top='#6B7F3A',hose='#544A40',muetze='#6A6458',hemd='#E8E2D2',stiefel='#4A3428')
def b4_extra(T):
    T.f('haut','-50.5,262! 50.5,262! 50.5,304 60,323! 46,344 0,358 -46,344 -60,323! -50.5,304').f('haut_s','-50.5,262! 50.5,262! 50.5,318! 30,336 0,340 -30,336 -50.5,318!')
    hemdkragen(T,'top',2,1.3); knopfleiste(T,366,606,6); T.fl('top','44,430! 92,426! 93,476! 70,486 45,480!',2).ls(['45,440 92,436','-120,520 -96,532 -72,534','124,540 100,550 76,550'],1.5)
def b4_basis(t):
    schaedel(t,50,324,32,252,206)
    for f in beidseits: t.fl('haar',f('47,246! 58,240 60,220 52,204! 46,220!'),2.2)
    t.fl('muetze','-54,214! -64,192 -52,170 -20,158 14,156 48,166 66,188 60,212! 4,202').sch('muetze_s',('48,166 66,188 60,210',9)).fl('muetze','-52,216! -20,203 30,203 58,214! 50,226 20,230 -14,230 -42,226!',2.4)
    t.ls(['-34,314 -12,320 10,321 32,316','-34,274 -26,290','42,272 34,290'],1.5)
gesicht('buerger-4',b4_basis,knollennase(3,276,10,20),kinn=324,y=250,mund=(4,301,17),augen=A(rechts=(-20,250,10,5.4),links=(26,249.4,9.4,5.4)),brauen=A(rechts=(-36,-9,238,5),links=(42,16,237.4,5)),brauenfarbe='haar')
k=geruest('b',b4_extra); k['manschette']=buendchen('b','top',1,2); K['buerger-4']=k
palette('buerger-5',haut='#8A5A3C',haar='#1E1714',iris='#2A1A12',lippen='#9A4B40',top='#D9622B',hose='#4E5A6E',schnur='#D8D0C0',stiefel='#5A5A60')
def b5_extra(T):
    pulli(T,'m',True,False)
    for f in beidseits: T.fl('top',f('30,306! 52,310 72,328 70,348 46,368 14,384 0,392! 0,370! 16,358 28,338'),2.4)
    for x in(-12,12): T.l(f'{x},380 {x*1.2},424',4.6).s('schnur',[f'{x},380 {x*1.2},424'],2.4)
    T.fl('top','-52,476! 52,476! 66,532! 0,540 -66,532!',2.2)
def b5_basis(t):
    schaedel(t,39,298,20); H='-42,226! -52,206 -52,178 -36,160 -4,152 30,157 50,174 56,200 46,226! 40,206 24,198 2,196 -22,198 -36,208!'; t.fl('haar',wuschel(H,26,3.6,6)); PAL_=t.pal; t.s('haar_h',locken('-46,204! -46,180 -30,164 0,158 28,162 46,180 48,202! 24,192 0,190 -24,192!',11,3,3,5),1.4)
PAL['buerger-5']['haar_h']='#4A3C34'
gesicht('buerger-5',b5_basis,knollennase(2,263,9,20),kinn=298,y=239)
k=geruest('m',b5_extra); k['manschette']=buendchen('m','top',1,-2); K['buerger-5']=k
palette('buerger-6',haut='#B9CC6A',haar='#A9A39A',iris='#5B6E4A',lippen='#9C5A4A',top='#5A2A86',hose='#5C5348',hemd='#EDE6D8',stiefel='#5A4132')
def b6_extra(T): hemdkragen(T,y=2); knopfleiste(T,374,566,6); T.ls(['40,430 72,426 72,466','-72,440 -58,452 -44,454','78,494 62,504 48,504'],1.4)
def b6_basis(t):
    schaedel(t,39,294,21); t.fl('haar','-40,240! -52,226 -56,196 -44,168 -16,154 14,153 42,164 56,190 55,224 43,242! 42,218 32,206! 16,212 2,204! -14,212 -26,204! -38,220').sch('haar_s',('42,164 56,190 55,224 44,240',7)).ls(['-40,206 -28,182 -4,170','-20,204 -8,186 14,176','14,204 22,188 40,184','36,206 44,198 48,210'],1.3)
    t.ls(['-13,264 -18,271','17,263 22,270'],1.3)
gesicht('buerger-6',b6_basis,schmale_nase(2,260,20,8.5),kinn=294,y=237,lippen=True,brauenfarbe='haar_s')
k=geruest('f',b6_extra); k['schuhart']='glatt'; k['manschette']=buendchen('f','top',1.05,2); K['buerger-6']=k

# ================================================================ Baeuerin und Bauer: Arbeitskleidung von heute, Gummistiefel
def karo(T,b,ys,xs,f):
    """grosses Karo, wenige breite Streifen"""
    for x in xs: T.s(f,[f'{x},348 {x*1.04:.0f},440 {x},560'],7)
    for y in ys: T.s(f,[f'{-b},{y} 0,{y+7} {b},{y}'],7)
palette('baeuerin',dict(haut='#B85F5A',weste=.76,hut=.76),haut='#E08C80',haar='#C9A25A',iris='#4E6B3A',lippen='#9C3F4A',top='#EDE6D8',karo='#B9C7D6',weste='#5A6B3A',hose='#4A5A74',stiefel='#33513A',hut='#D9B25E',band='#E42441')
def baeuerin_extra(T):
    karo(T,70,(400,452,504),(-24,24),'karo'); hemdkragen(T,'top'); knopfleiste(T,372,564,5)
    for g_ in (spiegel,gleich):
        T.fl('weste',g_('46,314! 60,320 78,336! 86,350! 80,376 77,404 74,430 76,470 84,510 90,556! 92,590! 60,600 22,598! 20,500 26,420')).sch('weste_s',(g_(SCH['f'][0]),10 if g_ is gleich else -10))
        T.ls([g_(q) for q in('29,392 54,396 76,392','22,440 50,445 73,441','20,490 50,496 78,490','20,542 54,548 87,541')],1.5).ls([g_('30,404 25,440 24,590')],1.2)
def baeuerin_basis(t):
    schaedel(t,40,294,22,oben=186)
    t.fl('haar','-41,234! -47,212 -40,196! 40,196! 48,212 42,234! 36,216 4,208 -30,216',2.3)
    t.fl('hut','-50,204! -47,172 -28,152 4,148 34,152 50,172 52,204! 2,196').sch('hut_s',('34,152 50,172 52,203',9)).fl('band','-51,206! -49,188 0,180 51,188! 53,206! 2,197',2.2)
    t.fl('hut','-50,199! -72,204 -84,214! -60,222 -30,216 2,213 36,216 64,222 88,214! 74,204 52,199! 2,192',2.6).ls(['-70,212 -36,208 2,205 40,208 74,212','-30,176 -8,170 12,170','16,162 32,168 40,176'],1.3)
def baeuerin_davor(t):
    t.fl('haar','34,262! 50,270 56,290 50,310 60,330 52,352 58,370 48,392! 36,372 42,352 32,332 40,312 30,290',2.4).ls(['34,292 46,284 55,288','40,314 50,306','34,334 46,326 58,330','42,354 52,348','38,374 48,366 57,370'],1.4).fl('band','38,382! 56,380! 57,390! 40,393!',1.8).fl('haar','42,393! 55,390! 58,410! 48,416! 40,408!',2)
gesicht('baeuerin',baeuerin_basis,schmale_nase(2,261,21,9),kinn=294,y=241,mund=(3,276,15),lippen=True,davor=baeuerin_davor,brauen=A(rechts=(-31,-8,230,4.2),links=(35,12,229.4,4.2)),brauenfarbe='haar_s')
k=geruest('f',baeuerin_extra,False); k['schuhart']='gummi'; K['baeuerin']=k
palette('bauer',dict(latz=.76,muetze=.76),haut='#D9966E',haar='#9A9488',iris='#4C6E8C',top='#A8443A',karo='#7E2F2A',hose='#3C5F78',latz='#3C5F78',muetze='#4F7A3A',schild='#E9B628',stiefel='#2E3A2E',backe='#C9735A')
def bauer_extra(T):
    karo(T,92,(380,),(-26,26),'karo'); hemdkragen(T,'top')
    T.fl('latz','-52,410! 0,417 52,410! 58,466 96,504! 97,556! 60,574 0,580 -60,574 -97,556! -96,504! -58,466').sch('latz_s',('72,478! 97,505! 97,555!',8))
    for f in beidseits: T.fl('latz',f('36,416! 53,414! 72,328! 58,320!'),2.3).k('metall',f('44,424')[0][0],424,4.8,1.5).fl('latz',f('62,528! 92,522! 93,534! 63,540!'),2)
    T.fl('latz','-30,440! 30,440! 30,478 20,490 0,492 -20,490 -30,478!',2.2).ls(['-30,450 30,450','0,492 0,578'],1.4)
    T.fl('band_','10,440! 13,424 24,424 26,440!',1.8) if 'band_' in T.pal else None
def bauer_basis(t):
    schaedel(t,42,304,26,oben=196)
    t.fl('haar','-43,240! -46,266 -44,290 -30,316 -12,330 4,333 20,330 36,316 47,290 48,266 44,240! 37,264 24,274 3,270 -20,274 -34,264',2.6).ls(['-34,284 -28,304','-20,294 -14,318','2,302 3,324','22,294 18,318','37,284 32,304'],1.3)
    t.f('haut','-13,277! 3,273 19,276! 17,289 3,292 -11,289!')
    for x in(-29,34): t.k('backe',x,263,7.5,0,5.5)
    t.f('haar','-43,214! -36,214! -36,240! -43,242!').f('haar','44,214! 38,214! 38,240! 45,242!')
    t.fl('muetze','-46,212! -50,184 -34,160 2,153 38,160 54,184 50,212! 2,202').sch('muetze_s',('38,160 54,184 50,210',9)).ls(['-22,206 -20,176 -10,155','26,206 24,176 14,155'],1.3).fl('schild','-15,174! 19,174! 21,197! -17,197!',2)
    t.fl('muetze','-46,214! -20,200 24,200 50,214! 44,226 24,219 2,217 -20,219 -40,226!',2.4)
    t.ls(['4,179 4,193','-4,184 4,190 12,184'],1.8)
gesicht('bauer',bauer_basis,knollennase(3,266,10,21),kinn=304,y=243,mund=(3,282,12),brauen=A(rechts=(-33,-8,232.5,5),links=(37,12,232,5)),brauenfarbe='haar')
k=geruest('m',bauer_extra,False); k['schuhart']='gummi'; K['bauer']=k

# ================================================================ Arbeiter im Basaltsteinbruch: Helm mit Gehoerschutz, Warnweste, Staub auf der Hose
palette('steinbrucharbeiter',dict(weste=.8,helm=.8),haut='#8FA3CF',haar='#4A3A2E',iris='#4E6B3A',top='#4C5560',weste='#F08A24',leucht='#F08A24',silber='#DDE1E0',hose='#5A5752',helm='#F3F0E8',muschel='#E42441',stiefel='#6B4A2E',staub='#8B8780',handschuh='#C9A25A',lippen='#8A4E6E')
def steinbrucharbeiter_extra(T):
    pulli(T,'m',False)
    for g_ in (spiegel,gleich):
        T.fl('weste',g_('50,315! 62,318 84,326! 98,338! 90,376 88,404 97,430 95,470 93,510 97,556 98,572! 50,582 0,584! 0,430! 20,380 38,340')).sch('weste_s',(g_('97,430 95,470 93,510 97,556'),9 if g_ is gleich else -9))
        T.fl('silber',g_('58,318! 72,322! 76,380 74,452! 58,454! 60,380'),1.8)
    quer(462,95,22,7)(T); quer(526,95,22,8)(T); T.l('0,430 0,583',2)
    T.fl('handschuh','44,556! 58,554! 60,566 66,596 60,602 55,598 50,606 44,602 40,608 34,602! 38,574',2).ls(['50,572 51,598','44,574 43,600'],1.2)
    for x,y in((-62,620),(-50,634),(-74,640),(-58,660),(60,640),(72,652),(52,664)): T.k('staub',x,y,3,0)
def steinbrucharbeiter_basis(t):
    schaedel(t,41,302,24); t.f('haar','-42,204! 43,204! 42,236! 37,222 -36,222 -41,236!'); t.ls(['-41,206 -41,236','42,206 42,236'],2.2)
    for x,y in((-27,284),(-20,290),(-11,294),(16,293),(24,288),(31,281),(-30,276),(34,272),(3,297),(-4,268),(10,268)): t.k('haut_s',x,y,1.3,0)
    t.fl('helm','-54,212! -53,178 -34,154 2,146 38,154 57,178 58,212! 2,200').sch('helm_s',('38,154 57,178 58,210',9)).ls(['-14,204 -13,170 -8,149','18,204 17,170 12,149'],1.6)
    t.fl('helm','-58,214! -30,200 34,200 62,214! 46,222 26,216 2,214 -22,216 -42,222!',2.4)
    for f in beidseits: t.fl('muschel',f('52,186! 62,184 68,194 68,212 62,220 53,218!'),2.2).l(f('58,185 58,172'),3)
gesicht('steinbrucharbeiter',steinbrucharbeiter_basis,knollennase(3,266,9.5,21),kinn=302,y=243,mund=(3,283,14),brauen=A(rechts=(-32,-8,233,5),links=(36,12,232.4,5)),brauenfarbe='haar')
k=geruest('m',steinbrucharbeiter_extra); k['manschette']=buendchen('m','top',1,2); K['steinbrucharbeiter']=k
# ================================================================ Altenpfleger: Kasack, Ansteckuhr, Stift in der Tasche
palette('altenpfleger',haut='#C98F62',haut_h='#DDAE84',haar='#1F1916',iris='#3A2A1A',lippen='#A0584A',top='#4FA3A0',hose='#E6E4DC',stiefel='#D9D5CA',uhr='#F3F0E8',band='#8300E9',stift='#E9B628')
def altenpfleger_extra(T):
    T.f('haut','-34,318! 34,318! 0,386!')
    for g_ in (spiegel,gleich): T.fl('top',g_('40,308! 52,313! 44,340 2,398! -2,384! 28,342'),2.3)
    T.ls(['2,398 2,440'],1.4)
    T.fl('top','38,412! 80,408! 81,448! 39,452!',2).fl('stift','66,392! 71,392! 71,420! 66,420!',1.6)
    T.l('-58,392 -58,406',2.6).k('band',-58,391,4,1.6).k('uhr',-58,415,9.5,2.2).ls(['-58,415 -58,409','-58,415 -54,417'],1.4)
    for g_ in (spiegel,gleich): T.fl('top',g_('34,504! 84,498! 88,552! 38,560!'),2)
    T.ls(['34,505 38,560'],1)
def altenpfleger_basis(t):
    schaedel(t,40,300,22); t.f('haar','-40.5,236! -38,266 -22,276 3,270 28,276 40,266 41.5,236! 40,274 24,298 3,302.5 -20,298 -36,278').f('haut','-15,276! 3,272 21,275! 18,288 3,290 -12,288!').l('-40,236 -36,276 -22,295 2,300 24,295 36,276 41,236',3); glatze(t,40)
gesicht('altenpfleger',altenpfleger_basis,schmale_nase(2,262,22,9),kinn=300,y=239,mund=(3,281,14))
k=geruest('m',altenpfleger_extra,False); k['schuhart']='glatt'; K['altenpfleger']=k
# ================================================================ Wirtin: kraeftig, Hochsteckfrisur, Halbschuerze, Geschirrtuch ueber der Schulter
palette('wirtin',dict(haut='#A85A82',schuerze=.76),haut='#D98BB0',haar='#A83A24',iris='#4E6B3A',lippen='#9C2F4A',top='#23402F',hose='#3A3640',schuerze='#EDE6D8',tuch='#F3F0E8',karo='#E42441',backe='#C7658F',gold='#E9B628',stiefel='#33302E')
def wirtin_extra(T):
    T.f('haut','-46,300! 46,300! 30,350 0,392! -30,350').f('haut_s','-46,300! 46,300! 40,330! 20,344 0,348 -20,344 -40,330!')
    for g_ in (spiegel,gleich): T.fl('top',g_('46,306! 62,314 74,328! 60,356 34,380 2,408! -2,392! 24,364 40,336'),2.3)
    knopfleiste(T,408,520,4)
    T.fl('schuerze','-140,520! 0,540 140,520! 146,560 144,600! 136,690! 60,706 0,708 -60,706 -136,690! -144,600! -146,560').sch('schuerze_s',('146,560 144,600 137,688',13)).fl('schuerze','-141,512! 0,532 141,512! 142,530! 0,551 -142,530!',2.3)
    T.fl('schuerze','-46,580! 46,580! 44,640! 0,650 -44,640!',2.2).fl('stift','18,562! 24,562! 24,586! 18,586!',1.5).fl('tuch','-34,560! -4,558! -4,588! -34,588!',1.7).ls(['-28,568 -10,567','-28,575 -14,574'],1.1)
    # Geschirrtuch
    T.fl('tuch','-104,326! -84,318 -66,322! -62,400! -64,452! -98,456! -104,390').ls(['-84,330 -82,400 -84,448'],1.2)
    for y in(430,440): T.s('karo',[f'-101,{y+3} -65,{y}'],3)
def wirtin_basis(t):
    t.fl('haar','-20,176! -34,158 -24,136 2,128 30,136 38,158 24,176!',2.6).ls(['-20,160 -4,146 14,150','4,160 20,148 28,156','-10,170 4,160'],1.4)
    schaedel(t,49,324,29,252,188)
    t.fl('haar','-52,254! -62,222 -56,186 -30,166 2,160 36,166 60,186 66,222 54,254! 50,226 34,206! 14,196 -4,212 -30,214 -46,232!').sch('haar_s',('60,186 66,222 55,250',9)).ls(['-50,214 -36,190 -8,176','-26,206 -8,192 14,180','20,192 34,176 32,170','44,212 50,196 46,182'],1.4)
    t.ls(['-32,314 -12,320 10,321 30,316'],1.4)
    for x in(-29,36): t.k('backe',x,280,9,0,6.5)
    for f in beidseits: t.k('gold',f('56,286')[0][0],288,5,1.6)
PAL['wirtin']['stift']='#8300E9'
gesicht('wirtin',wirtin_basis,schmale_nase(3,275,23,10),kinn=324,y=250,mund=(4,298,18),lippen=True,augen=A(rechts=(-20,250,11,6.4),links=(26,249.4,10.4,6.4)),brauen=A(rechts=(-37,-9,235,4.6),links=(43,16,234.4,4.6)),brauenfarbe='haar_s')
k=geruest('b',wirtin_extra,False); k['schuhart']='glatt'; K['wirtin']=k

# ================================================================ Rueckansichten
rumpf.GLYPH.update(W='0,-.12! .24,1.05! .5,.25! .76,1.05! 1,-.12!'); rumpf.BREIT['W']=1.35
from koepfe import HINTEN
RUECKEN=dict(m='0,326! 24,322 42,308! 58,315 '+M_SEITE,f='0,322 20,318 36,312! 46,318! 60,326 '+F_SEITE,b='0,330 28,328 52,320! 54,324! '+B_SEITE)
def hinten(fig,art,extra,form=None,**d):
    """Rueckseite der Kleidung, extra zeichnet darueber; Umriss wie vorn"""
    q=K[fig]['hinten']; q.pop('gesaess',None) if art=='b' or d.pop('ohne_taschen',False) else None
    q.update(extra=extra,top=dict(form=form or RUECKEN[art]+('74,612 0,620!' if art=='b' else '50,566 0,569!'),linien=[],fein=['0,340 1,340' if art=='b' else '0,324 1,324'],schatten=[SCH[art]]),**d)
def lang(art,s):
    """Umriss einer Jacke, die bis s reicht"""
    p=RUECKEN[art].split(); ex=float(p[-1].split(',')[0]); return ' '.join(p)[:-1]+f' {ex+3},{s}! {ex*.55:.0f},{s+10} 0,{s+12}!'
def hkragen(T,art,f='top',tief=0):
    w=dict(m=1,f=.86,b=1.24)[art]; p='0,299 28,301 46,309! 57,324! 30,336 0,339'; q=[(x*w,y+(tief if y>320 else 0)+(12 if art=='b' else 0),c) for x,y,c in pts(p)]; T.fl(f,q+[(-x,y,c) for x,y,c in reversed(q) if x],2.4)
def falten(T,art):
    b=dict(m=1,f=.82,b=1.35)[art]
    T.ls([[(x*b,y,c) for x,y,c in pts(q)] for q in('-78,396 -64,410 -58,430','78,396 64,410 58,430','-40,452 -14,462 10,460','52,500 34,510 12,510')],1.4)
def saum(T,art,y,bogen_=12):
    ex=float(SEITE[art].split()[-1].split(',')[0])-1; T.ls([f'{-ex},{y} 0,{y+bogen_} {ex},{y}'],1.5)
def h_pulli(art,kragen=None,bund=True,tief=0):
    def z(T):
        falten(T,art); ex=int(float(SEITE[art].split()[-1].split(',')[0])); y=556 if art!='b' else 598
        if bund: T.ls([f'{-ex+1},{y-18} 0,{y-5} {ex-1},{y-18}'],1.6).ls([f'{x},{y-8-abs(x)*.12:.0f} {x},{y+8-abs(x)*.09:.0f}' for x in range(-ex+12,ex-6,12)],1.2)
        else: saum(T,art,y-8)
        hkragen(T,art,kragen or 'top',tief)
    return z
def h_kapuze(T):
    h_pulli('m')(T); T.fl('top','-54,312! -30,302 30,302 54,312! 66,340 44,384 0,404 -44,384 -66,340',2.6).ls(['-48,322 -30,360 0,378 30,360 48,322'],1.6)
def h_sakko(art,s=588,naehte=True):
    def z(T):
        q=SEITE[art].split(); rand=' '.join(q[:-1]); ex,ey=(float(v) for v in q[-1].rstrip('!').split(','))
        T.ls([f'0,336 1,440 0,{s-62}'],1.5).ls([f'0,{s-62}! 5,{s-30} 3,{s+11}!'],2)
        falten(T,art); hkragen(T,art,tief=6)
    return z
def h_uniform(art,wort='POLIZEI'):
    def z(T):
        ex=float(SEITE[art].split()[-1].split(',')[0]); b=1 if art=='m' else .84; w=1 if art=='m' else .88
        T.ls([[(x*b,y,c) for x,y,c in pts(q)] for q in('-92,384 -40,396 0,398 40,396 92,384','-60,396 -62,460 -60,530','60,396 62,460 60,530')],1.5)
        rumpf.schrift(T,wort,0,414,24,13*w,6*w,luecke=7.5*w); guertel(T,ex-1,532,schnalle=False); hkragen(T,art,tief=4)
    return z
def h_rettung(art):
    def z(T):
        ex=float(SEITE[art].split()[-1].split(',')[0]); w=1 if art=='m' else .88
        T.fl('leucht','-42,309! 0,326 42,309! 58,315 84,325 '+('106,341! 100,364 96,386! ' if art=='m' else '90,351! 86,374 83,388! ')+'40,394 0,396! -40,394 '+('-96,386! -100,364 -106,341! ' if art=='m' else '-83,388! -86,374 -90,351! ')+'-84,325 -58,315',2.2)
        rumpf.schrift(T,'RETTUNG',0,418,24,13*w,6*w,luecke=7.5*w); quer(476,ex-(4 if art=='m' else 15),18,6)(T); quer(544,ex-2,18,8)(T); hkragen(T,art,'leucht',8)
    return z
def h_latz(art,f='latz',kariert=False):
    b=1 if art=='m' else .84; ex=float(SEITE[art].split()[-1].split(',')[0])
    def z(T):
        falten(T,art)
        if kariert: karo(T,92,(380,424),(-26,26),'karo')
        T.fl(f,f'{-ex+2},492! {-40*b},486 {-24*b},450! 0,454 {24*b},450! {40*b},486 {ex-2},492! {ex},556! 60,574 0,580 -60,574 {-ex},556!').sch(f+'_s',(f'{ex-2},494! {ex},553!',8))
        for g_ in (spiegel,gleich): T.fl(f,[(x*b,y,c) for x,y,c in pts(g_('-22,452! -6,456! 70,328! 56,320!'))],2.3)
        T.ls([f'{-ex+2},504 0,512 {ex-2},504','0,512 0,578'],1.4); hkragen(T,art) if kariert else None
        for g_ in (spiegel,gleich): T.fl(f,[(x*b,y,c) for x,y,c in pts(g_('26,524! 72,519! 74,556! 50,566! 28,560!'))],2)
    return z
# ---------------- Koepfe von hinten
def schopf(t,b,oben,nacken,oh=236,farbe='haar',weite=1.17,ohren=True):
    """kurzer Haarschnitt von hinten mit Ohren und Nacken"""
    hoch=312 if b>=49 else 300 # darunter beginnt der Kragen
    n_=b*.68 if b>=49 else 25
    if ohren: ohr(t,b,oh,1,.95)
    t.f('haut',f'{-b*.96:.1f},{oh-20}! {-b*.93:.1f},{oh+16} {-n_:.1f},{min(nacken+24,hoch)}! {n_:.1f},{min(nacken+24,hoch)}! {b*.93:.1f},{oh+16} {b*.96:.1f},{oh-20}!')
    for f in beidseits: t.l(f(f'{b*.96:.1f},{oh-16} {b*.93:.1f},{oh+16} {n_:.1f},{min(nacken+16,hoch-1)}'),2.8)
    r=pts(f'0,{oben} {b*.7:.1f},{oben+7} {b*(weite-.04):.1f},{oben+36} {b*weite:.1f},{oh-14} {b*1.0:.1f},{oh+12} {b*.78:.1f},{nacken-6} {b*.5:.1f},{nacken+3}! 0,{nacken+6}')
    t.fl(farbe,r+[(-x,y,c) for x,y,c in reversed(r[:-1]) if x]); t.sch(farbe+'_s',(f'{b*(weite-.04):.1f},{oben+36} {b*weite:.1f},{oh-14} {b*1.0:.1f},{oh+12} {b*.78:.1f},{nacken-6}',9))
def straehnchen(t,b,oben,nacken):
    t.ls([[(x*b,oben+y*(nacken-oben),c) for x,y,c in pts(q)] for q in('-.1,.1 -.5,.3 -.8,.62','.1,.1 .5,.28 .82,.58','0,.14 -.2,.5 -.4,.86','.12,.2 .3,.5 .34,.88','-.02,.4 .06,.7 .02,.96')],1.4)
def kurzhaar(b,oben,nacken,oh=236): return lambda t:(schopf(t,b,oben,nacken,oh),straehnchen(t,b,oben,nacken),t)[-1]
def kahl(b,oben,nacken,oh=236):
    """Glatze von hinten: Schaedel, Ohren, Nackenfalte"""
    def z(t): schopf(t,b,oben,nacken,oh,'haut',1.04); return t.ls([f'{-b*.42:.1f},{nacken-8} 0,{nacken-4} {b*.42:.1f},{nacken-8}',f'{-b*.3:.1f},{nacken+1} 0,{nacken+4} {b*.3:.1f},{nacken+1}'],1.5).s('haut_h',[f'{-b*.5:.1f},{oben+17} {-b*.28:.1f},{oben+11} {-b*.06:.1f},{oben+9}'],2.4)
    return z
def langhaar(b,oben,unten,breit,spitz=8):
    def z(t):
        r=pts(f'0,{oben} {b*.7:.1f},{oben+7} {b*1.2:.1f},{oben+40} {b*1.3:.1f},{oben+80} {breit*.97:.1f},{unten-40} {breit},{unten-spitz}! {breit*.5:.1f},{unten} 0,{unten+3}')
        t.fl('haar',r+[(-x,y,c) for x,y,c in reversed(r[:-1]) if x]).sch('haar_s',(f'{b*1.2:.1f},{oben+40} {b*1.3:.1f},{oben+80} {breit*.97:.1f},{unten-40} {breit},{unten-spitz-2}',10))
        return t.ls([[(x*breit,oben+y*(unten-oben),c) for x,y,c in pts(q)] for q in('0,.06 0,.3 .02,.5','-.1,.1 -.5,.4 -.62,.92','.1,.1 .5,.4 .62,.92','-.06,.3 -.24,.6 -.28,.97','.06,.3 .24,.6 .28,.97','-.4,.14 -.78,.42 -.84,.9','.4,.14 .78,.42 .84,.9')],1.4)
    return z
def krause(b,oben,nacken,hell=None):
    def z(t):
        schopf(t,b,oben+8,nacken); H=f'0,{oben} {b*.8:.0f},{oben+8} {b*1.3:.0f},{oben+38} {b*1.28:.0f},{nacken-44} {b*.95:.0f},{nacken-14} {b*.5:.0f},{nacken+2} 0,{nacken+5}'; q=pts(H); W=q+[(-x,y,c) for x,y,c in reversed(q[:-1]) if x]
        t.fl('haar',wuschel(W,34,4.6,5)); l=locken(W,30,5,3.6,5); return t.s('haar_h',l,1.4) if hell else t.ls(l,1.3)
    return z
def h_muetze(b,oben,unten,oh=236,nacken=276,f='muetze',teile=None):
    """Haar und Muetze von hinten"""
    def z(t):
        schopf(t,b,oben+30,nacken,oh); r=pts(f'0,{oben} {b*.8:.1f},{oben+8} {b*1.28:.1f},{oben+34} {b*1.18:.1f},{unten}! {b*.6:.1f},{unten+5} 0,{unten+7}')
        t.fl(f,r+[(-x,y,c) for x,y,c in reversed(r[:-1]) if x]).sch(f+'_s',(f'{b*.8:.1f},{oben+8} {b*1.28:.1f},{oben+34} {b*1.18:.1f},{unten-1}',9)); teile(t) if teile else None; return t
    return z
def h_schirmmuetze(b,dy=0,zopf=False,nacken=276,kopf_=None,vorher=None):
    def z(t):
        vorher(t) if vorher else None; schopf(t,kopf_ or b,178,nacken,240); q=lambda s:[(x*b/41,y+dy,c) for x,y,c in pts(s)]
        if zopf: t.fl('haar','-14,236! -20,262 -16,300 -20,330 0,362! 20,330 16,300 20,262 14,236!',2.6).ls(['-6,250 -8,300 -3,344','6,250 8,300 3,344'],1.4).fl('silber','-15,242! 15,242! 15,251! -15,251!',1.8)
        t.fl('muetze',q('-48,196! -64,178 -68,162 -44,146 0,140 44,146 68,162 64,178 48,196!')).sch('muetze_s',(q('44,146 68,162 64,178 48,195'),10)).l(q('-62,177 -30,170 0,168 30,170 62,177'),1.6)
        t.fl('gurt',q('-48,214! -48,195! 0,190 48,195! 48,214! 0,210'),2.4).s('silber',[q('-47,205 0,200 47,205')],2); return t
    return z
def zopf(t,x,y0,y1,b=13,f='haar'):
    n=4; h=(y1-y0)/n; l=[];r=[]
    for i in range(n): l+=[(x-b*.7,y0+i*h,0),(x-b,y0+(i+.5)*h,0)]; r+=[(x+b*.7,y0+i*h,0),(x+b,y0+(i+.5)*h,0)]
    t.fl(f,l+[(x,y1+12,1)]+r[::-1],2.4).ls([f'{x-b*.8},{y0+(i+.75)*h:.1f} {x},{y0+(i+1)*h:.1f} {x+b*.8},{y0+(i+.75)*h:.1f}' for i in range(n)],1.4)
def buergermeister_h(t):
    ohr(t,52,252,1,.95); t.fl('haut','0,160 34,165 50,184 53,214 52,262 44,300 36,326! -36,326! -44,300 -52,262 -53,214 -50,184 -34,165')
    t.fl('haar','-55,212! -62,232 -58,262 -46,290! -20,298 0,299 20,298 46,290! 58,262 62,232 55,212! 46,240 22,254 0,257 -22,254 -46,240').sch('haar_s',('55,212 62,232 58,262 46,290',9)).ls(['-50,232 -44,262 -36,286','50,232 44,262 36,286','-24,258 -22,276 -18,292','24,258 22,276 18,292','0,260 1,278 0,294'],1.3)
    return t.s('weiss',['-26,180 -14,172 -4,170'],2.4).ls(['-36,316 -12,322 12,322 36,316'],1.5)
def handwerkerin_h(t):
    t.fl('haar','-46,206! -56,240 -54,268 -58,290! -30,298 0,300 30,298 58,290! 54,268 56,240 46,206!').ls(['-40,226 -42,260 -44,288','40,226 42,260 44,288','-16,230 -18,264 -16,294','16,230 18,264 16,294'],1.4)
    t.fl('tuch','0,146 24,150 46,166 54,194 50,218! 26,228 0,231 -26,228 -50,218! -54,194 -46,166 -24,150').sch('tuch_s',('46,166 54,194 50,217',9))
    for x,y in((-26,172),(-4,164),(20,168),(36,186),(8,184),(-14,186),(-36,196),(24,204),(-22,210)): t.k('weiss',x,y,2.6,0)
    return t.fl('tuch','-4,224! -22,246 -30,270! -14,268 2,232!',2.2).fl('tuch','4,224! 20,248 26,274! 12,270 -2,232!',2.2).fl('tuch','-9,218! 9,218! 10,234! -10,234!',2.2)
def feuerwehrfrau_h(t):
    schopf(t,41,180,280); zopf(t,0,262,356); t.fl('rot','-9,352! 9,352! 9,360! -9,360!',1.8)
    t.fl('helm','0,133 26,137 47,152 59,180 60,216! 56,240 0,250 -56,240 -60,216! -59,180 -47,152 -26,137').sch('helm_s',('47,152 59,180 60,216 56,238',13)).fl('helm','-9,134! 0,130 9,134! 11,170 10,212! -10,212! -11,170',2.2)
    return t.fl('leucht','-60,214! -30,222 0,224 30,222 60,214! 60,224! 30,232 0,234 -30,232 -60,224!',2).k('metall',-46,204,4,1.5).k('metall',46,204,4,1.5)
def sanitaeterin_h(t):
    schopf(t,41,157,270); t.ls(['-44,206 -20,186 0,182','44,206 20,186 0,182','-34,254 -14,214 0,190','34,254 14,214 0,190','-30,172 -10,166 0,178'],1.4)
    return t.fl('haar','-10,178! -24,206 -18,244 -24,280 0,306! 22,280 16,244 22,206 10,178!',2.6).ls(['-6,200 -10,240 -6,286','8,200 9,240 6,280'],1.4).fl('leucht','-13,176! 13,176! 12,188! -12,188!',1.8)
def baecker_h(t):
    schopf(t,54,190,300,252); straehnchen(t,54,200,300)
    return t.fl('muetze','0,158 34,160 58,172 62,194 56,222! 28,230 0,232 -28,230 -56,222! -62,194 -58,172 -34,160').sch('muetze_s',('58,172 62,194 56,221',9)).ls(['-56,204 -28,212 0,214 28,212 56,204','-30,166 -32,190 -30,210','0,164 0,190 0,212','30,166 32,190 30,210'],1.4)
def kopftuch_h(t):
    return t.fl('kopftuch','0,148 30,152 52,172 62,208 60,252 64,300 56,340! 26,362 0,368 -26,362 -56,340! -64,300 -60,252 -62,208 -52,172 -30,152').sch('kopftuch_s',('52,172 62,208 60,252 64,300 56,338',10)).ls(['-50,238 -20,262 10,268 40,262','-56,296 -24,316 14,318 52,300','-30,172 -10,164 12,164','50,226 30,250 6,258','-48,326 -18,342 16,344'],1.4)
def baeuerin_h(t):
    schopf(t,41,176,278); straehnchen(t,41,196,278); t.fl('haar','-10,262! -34,268 -54,288 -58,316! -46,322 -30,306 -4,290!',2.4).ls(['-26,270 -28,288 -22,298','-44,282 -44,300 -36,308'],1.3)
    t.fl('hut','-52,204! -50,172 -32,152 0,148 32,152 50,172 52,204! 0,212').sch('hut_s',('32,152 50,172 52,203',9)).fl('band','-53,206! -51,188 0,196 51,188! 53,206! 0,216',2.2)
    return t.fl('hut','-52,200! -74,204 -88,214! -62,228 -30,234 0,235 30,234 62,228 88,214! 74,204 52,200! 0,212',2.6).ls(['-72,213 -34,222 0,224 34,222 72,213','-30,176 -8,170 12,170'],1.3)
def bauer_teile(t):
    t.ls(['-22,204 -20,176 -10,157','22,204 20,176 10,157'],1.3).f('haar','-15,212! -11,198 0,194 11,198 15,212!').l('-15,212 -11,198 0,194 11,198 15,212',2).fl('schild','-20,207! 20,207! 20,214! -20,214!',1.8)
def helm_teile(t):
    t.ls(['-16,206 -15,172 -8,150','16,206 15,172 8,150','-52,196 0,204 52,196'],1.6)
    for f in beidseits: t.fl('muschel',f('52,186! 62,184 68,194 68,212 62,220 53,218!'),2.2).l(f('58,185 58,172'),3)
def wirtin_h(t):
    schopf(t,50,160,300,252,weite=1.26); t.ls(['-54,230 -24,206 0,198','54,230 24,206 0,198','-42,282 -16,240 0,206','42,282 16,240 0,206','-50,196 -24,184 0,192','50,196 24,184 0,192','0,292 1,250 0,210'],1.4)
    for f in beidseits: t.k('gold',f('56,286')[0][0],288,5,1.6)
    return t.fl('haar','-22,186! -38,160 -26,136 0,128 26,136 38,160 22,186! 0,198',2.6).ls(['-24,170 -8,146 14,150','-6,186 8,160 26,160','-22,150 -6,138 12,138'],1.4)
HINTEN.update({'buergermeister':buergermeister_h,'sparkassenleitung':langhaar(41,149,285,52,4),'handwerkerin':handwerkerin_h,'lehrer':krause(40,146,272),'altenpfleger':kahl(41,170,272),'baecker':baecker_h,'feuerwehrfrau':feuerwehrfrau_h,'wirtin':wirtin_h,
 'polizist-1':h_schirmmuetze(29,-20,False,296,52,lambda t:[t.fl('haar',f('40,214! 56,196 74,196! 66,206 82,214! 68,220 78,234! 62,234 58,250! 46,240'),2.6) for f in beidseits]),'polizist-2':h_schirmmuetze(49,-3,False,284,37,lambda t:[t.fl('haar',f('28,206! 44,206! 58,222 50,226! 66,242 54,244! 64,262 50,260! 54,276 38,262!'),2.4) for f in beidseits]),'polizistin':h_schirmmuetze(40,-6,True),'sanitaeter':kurzhaar(41,157,274),'sanitaeterin':sanitaeterin_h,'steinbrucharbeiter':h_muetze(43,146,214,f='helm',teile=helm_teile),
 'buerger-1':kahl(44,170,276),'buerger-2':langhaar(42,154,342,66,6),'buerger-3':kopftuch_h,'buerger-4':h_muetze(51,156,226,252,302),'buerger-5':krause(41,151,272,True),'buerger-6':kurzhaar(42,152,268),'baeuerin':baeuerin_h,'bauer':h_muetze(43,153,212,nacken=282,teile=bauer_teile)})
# ---------------- Kleidung von hinten
def kette_h(T):
    from form import abtasten
    q='-90,337 -50,366 0,376 50,366 90,337'; T.l(q,6.5).s('gold',[q],3.6)
    for x,y in abtasten(q,5)[1:-1:3]: T.k('gold',x,y,6.4,1.6)
hinten('buergermeister','b',lambda T:(h_sakko('b',640)(T),kette_h(T)),lang('b',640))
hinten('sparkassenleitung','f',h_sakko('f',584),lang('f',584),ohne_taschen=True)
hinten('lehrer','m',h_sakko('m'),lang('m',588),ohne_taschen=True)
def handwerkerin_hk(T): h_latz('f')(T); guertel(T,88,536,schnalle=False); T.fl('gurt','-84,546! -44,552! -48,610! -56,618 -80,616 -88,606!',2.3).fl('zoll','-68,526! -56,528! -58,564! -70,562!',2).fl('gurt','-85,556! -46,562! -48,610! -56,618 -80,616 -88,606!',2.3)
hinten('handwerkerin','f',handwerkerin_hk,ohne_taschen=True)
hinten('bauer','m',h_latz('m',kariert=True),ohne_taschen=True)
for n_,a_ in(('polizist-1','m'),('polizist-2','m'),('polizistin','f')): hinten(n_,a_,h_uniform(a_),lang(a_,576))
for n_,a_ in(('sanitaeter','m'),('sanitaeterin','f')): hinten(n_,a_,h_rettung(a_),lang(a_,580))
def steinbruch_hk(T):
    T.fl('weste','0,334 34,326 50,315! 62,318 84,326! 98,338! 90,376 88,404 97,430 95,470 93,510 97,556 98,572! 50,582 0,584 -50,582 -98,572! -97,556 -93,510 -95,470 -97,430 -88,404 -90,376 -98,338! -84,326 -62,318 -50,315! -34,326').sch('weste_s',('97,430 95,470 93,510 97,556',9))
    for f in beidseits: T.fl('silber',f('58,318! 72,322! 76,380 74,456! 58,460! 60,380'),1.8)
    quer(462,95,22,7)(T); quer(526,95,22,8)(T); hkragen(T,'m')
hinten('steinbrucharbeiter','m',steinbruch_hk)
hinten('altenpfleger','m',h_pulli('m',bund=False)); hinten('buerger-1','m',h_pulli('m','hemd')); hinten('buerger-5','m',h_kapuze)
def b2_hk(T): h_sakko('f',610)(T)
hinten('buerger-2','f',b2_hk,lang('f',610),ohne_taschen=True); hinten('buerger-3','f',h_pulli('f',bund=False)); hinten('buerger-6','f',h_pulli('f','hemd',False)); hinten('buerger-4','b',h_pulli('b',bund=False))
def baeuerin_hk(T):
    T.fl('weste','0,330 28,324 44,314! 60,320 78,336! 86,350! 80,376 77,404 74,430 76,470 84,510 90,556! 92,590! 50,600 0,603 -50,600 -92,590! -90,556! -84,510 -76,470 -74,430 -77,404 -80,376 -86,350! -78,336! -60,320 -44,314! -28,324').sch('weste_s',(SCH['f'][0],10))
    T.ls([f'{-b},{y} 0,{y+9} {b},{y}' for b,y in((76,392),(73,441),(78,490),(87,541))],1.5); hkragen(T,'f')
hinten('baeuerin','f',baeuerin_hk)
def wirtin_hk(T):
    falten(T,'b'); T.fl('schuerze','-141,512! 0,532 141,512! 142,530! 0,551 -142,530!',2.3); 
    T.fl('schuerze','-4,540! -26,560 -34,616! -20,618 2,548!',2.2).fl('schuerze','4,540! 24,562 30,622! 16,622 -2,548!',2.2).fl('schuerze','0,540! -26,524 -42,532 -40,552 -20,554!',2.2).fl('schuerze','0,540! 26,524 42,532 40,552 20,554!',2.2).k('schuerze',0,541,7,2)
    T.fl('tuch','70,322! 86,318 106,326! 104,360! 74,362!',2.2); hkragen(T,'b')
hinten('wirtin','b',wirtin_hk)
def baecker_hk(T):
    falten(T,'b')
    for f in beidseits: T.fl('schuerze',f('50,316! 64,322! 58,352! 44,346!'),2.2)
    T.fl('schuerze','-141,500! 0,520 141,500! 142,514! 0,534 -142,514!',2.2).fl('schuerze','-4,526! -24,548 -32,600! -18,602 2,534!',2.2).fl('schuerze','4,526! 22,550 28,606! 14,606 -2,534!',2.2).fl('schuerze','0,526! -26,510 -42,518 -40,538 -20,540!',2.2).fl('schuerze','0,526! 26,510 42,518 40,538 20,540!',2.2).k('schuerze',0,527,7,2)
    hkragen(T,'b')
hinten('baecker','b',baecker_hk)
def feuerwehrfrau_hk(T):
    rumpf.schrift(T,'FEUERWEHR',0,404,19,8.2,4.4,luecke=5.4); quer(446,79)(T); quer(560,92)(T); T.ls(['-95,604 -40,616 0,618 40,616 95,604'],1.4); hkragen(T,'f',tief=8)
PAL['feuerwehrfrau']['schrift']='#E9E04A'; hinten('feuerwehrfrau','f',feuerwehrfrau_hk,'0,322 20,318 36,312! 46,318! '+FJACKE,ohne_taschen=True)

def oma_karo(t,b,oben,unten,xs,ys,mitte=0):
    """Schottenkaro auf dem Rock; b(y) ist die halbe Breite in Hoehe y"""
    for u in xs: t.s('karo',[' '.join(f'{mitte+u*b(y):.0f},{y}' for y in(oben,(oben+unten)//2,unten))],8).s('karo2',[' '.join(f'{mitte+u*b(y)+9+i:.0f},{y}' for i,y in enumerate((oben,(oben+unten)//2,unten)))],1.8)
    for y in ys: t.s('karo',[f'{mitte-b(y)+3:.0f},{y} {mitte},{y+9} {mitte+b(y)-3:.0f},{y}'],8).s('karo2',[f'{mitte-b(y)+3:.0f},{y+9} {mitte},{y+18} {mitte+b(y)-3:.0f},{y+9}'],1.8)
def kabelstrang(T,q):
    for d in(-9,0,9): p=[(x-d*.7,y+d*.6,c) for x,y,c in pts(q)]; T.l(p,8.6).s('kabel',[p],5)
def oma_h(t):
    for p,b in KAMM: straehne(t,spiegel(p),b)
    t.s('kabel',[spiegel(q) for q in GOLDSTRAEHNEN],5)
    schopf(t,43,176,272,240,'haar_s',1.06)
    t.fl('haar','-47,212! -50,190 -28,171 0,165 28,171 50,190 47,212! 38,208 30,222! 22,226 18,246! 10,254 0,284! -10,254 -18,246! -22,226 -30,222! -38,208',2.6).ls(['-30,184 -20,200 -14,232','30,184 20,200 14,232','-2,176 -4,220 0,262','-12,180 -10,210 -7,240','13,180 11,210 7,240'],1.4)
    for y in(232,246,258): ringe(t,'brille',-53,y,4,4.6,2)
    return t.l('50,254 51,266',2.6).fl('stecker','40,266! 62,266! 62,290! 40,290!',2.2).k('karo',47,278,2,0).k('karo',55,278,2,0)
HINTEN['oma']=oma_h
def oma_hk(T):
    T.fl('rock','-88,520! 88,520! 104,590 118,680 130,764! 86,776! 66,748! 30,800! -6,770! -44,806! -78,764! -124,784! -116,680 -102,590'); oma_karo(T,lambda y:88+(y-520)*.165,524,752,(-.72,-.36,0,.36,.72),(572,632,692))
    T.sch('rock_s',('88,522 104,590 118,680 129,762',12)).ls(['-50,600 -44,700 -46,800','30,620 34,720 30,796'],1.6)
    T.fl('weste','0,330 34,324 54,320! 66,326 92,346! 84,390 80,430 84,480 92,540! 50,558 0,562 -50,558 -92,540! -84,480 -80,430 -84,390 -92,346! -66,326 -54,320! -34,324').sch('weste_s',('84,390 80,430 84,480 91,538',10)).s('weste_h',['-84,364 0,376 84,364','-86,500 0,514 86,500'],1.6)
    for f in beidseits:
        for x,y in((66,334),(76,342),(84,352)): T.k('metall',f(f'{x},{y}')[0][0],y,3.4,1.4)
    # Rueckenaufnaeher: Steckdose
    T.k('flicken',36,416,29,2.4).k('stecker',36,416,20,2).k('karo',28,416,3.4,0).k('karo',44,416,3.4,0)
    kabelstrang(T,'-66,328 -40,400 14,470 62,520 92,556'); T.fl('stecker','104,548! 80,570! 92,600! 118,586!',2.4).l('100,598 105,614',5.4).l('112,592 118,608',5.4).s('metall',['100,598 105,613','112,592 118,607'],2.6)
    T.fl('top','-34,296! 0,302 34,296! 40,326 54,334! 0,346 -54,334! -40,326',2.4).ls([f'{x},{306-abs(x)*.1:.0f} {x*1.12:.0f},{338-abs(x)*.12:.0f}' for x in range(-24,30,8)],1.3)
hinten('oma','f',oma_hk,ohne_taschen=True)

def tierforscherin_h(t):
    W='0,108 34,112 70,132 94,172 100,220 90,264 62,298 28,310 0,312'; q=pts(W); W=q+[(-x,y,c_) for x,y,c_ in reversed(q[1:-1])]
    t.fl('feder','-44,140! -62,92 -96,62 -112,64! -112,96 -84,134 -56,152!',2.4).ls(['-50,146 -78,108 -108,70','-74,112 -92,110','-84,100 -98,98'],1.5)
    t.fl('stift','66,146! 90,86! 78,80! 54,140!',2.4).fl('schnecke','90,86! 92,68! 78,80!',2).k('haus',-46,122,20,2.6).l('-46,122 -53,117 -56,127 -44,135 -33,123 -42,108 -59,113',2)
    t.f('haut','-26,290! 26,290! 26,326! -26,326!'); t.fl('haar',wuschel(W,34,11,7),2.8).ls(locken(W,32,4,7.5,10),1.7)
    return t
HINTEN['tierforscherin']=tierforscherin_h
def tierforscherin_hk(T):
    T.fl('mantel','0,326 34,320 60,322 92,350! 84,384 80,430 86,490 100,580 116,680 122,776! 60,790 0,794 -60,790 -122,776! -116,680 -100,580 -86,490 -80,430 -84,384 -92,350! -60,322 -34,320').sch('mantel_s',('84,384 80,430 86,490 100,580 116,680 121,774',13))
    T.ls(['0,560 2,680 0,793','-82,372 0,384 82,372','-70,620 -78,700 -80,780','70,620 78,700 80,780'],1.6).fl('mantel','-60,496! 60,496! 60,522! -60,522!',2.2).k('knopf',-48,509,4,1.6).k('knopf',48,509,4,1.6)
    for f in beidseits: T.fl('mantel',f('62,566! 104,558! 112,630! 68,640!'),2.2)
    hkragen(T,'f','mantel')
hinten('tierforscherin','f',tierforscherin_hk,ohne_taschen=True)
def direktorin_h(t):
    for q,f_ in(('34,122! 80,52! 74,48! 26,118!','loeffel'),('-30,112! -80,34! -86,38! -36,116!','metall')): t.fl(f_,q,2.2)
    t.k('loeffel',86,38,13,2.6,18).fl('griff','-76,36! -96,2! -108,10! -90,46!',2.6)
    ohr(t,50,246,1.1,1)
    for f in beidseits: x=f('57,276')[0][0]; ringe(t,'gold',x,284,13,16,4.4)
    t.f('haut','-30,270! 30,270! 32,326! -32,326!').l('-31,296 -32,326',2.8).l('31,296 32,326',2.8)
    t.fl('haar','-52,262! -62,240 -66,204 -62,184 -72,166 -64,146 -66,124 -54,106 -52,84 -36,66 -28,46 0,36 28,46 36,66 52,84 54,106 66,124 64,146 72,166 62,184 66,204 62,240 52,262! 34,290 0,298 -34,290',2.9).sch('haar_s',('52,84 54,106 66,124 64,146 72,166 62,184 66,204 62,240 52,262',11))
    for x,y,a,b_ in((-36,206,25,20),(36,206,25,20),(0,214,24,20),(-36,166,26,20),(38,166,26,20),(1,172,23,20),(-26,128,25,20),(28,128,25,20),(0,92,26,21),(-28,92,17,16),(30,92,17,16),(0,60,21,18)):
        t.k('haar',x,y,a,2.5,b_).ls([[(x+a*k*math.cos(w),y+b_*k*math.sin(w),0) for w,k in ((.6+i*.75,.74-i*.075) for i in range(9))]],1.7)
    return t.ls(['-46,240 -28,262 -20,290','-20,244 -10,266 -8,292','20,244 10,266 8,292','46,240 28,262 20,290'],1.5)
HINTEN['direktorin']=direktorin_h
def direktorin_hk(T):
    T.fl('top','0,326 34,318 56,320 92,348! 86,384 80,430 82,480 90,540 92,584! 50,598 0,602 -50,598 -92,584! -90,540 -82,480 -80,430 -86,384 -92,348! -56,320 -34,318').sch('top_s',('86,384 80,430 82,480 90,540 92,582',13))
    T.s('streif',['-84,372 -40,404 0,412 40,404 84,372','-83,382 -40,414 0,422 40,414 83,382'],4).fl('top','-94,562! -40,574 40,574 94,562! 95,590! 40,604 -40,604 -95,590!',2.3).ls([f'{x},{573-abs(x)*.07:.0f} {x},{600-abs(x)*.07:.0f}' for x in range(-84,90,12)],1.2)
    hkragen(T,'f')
hinten('direktorin','f',direktorin_hk,ohne_taschen=True)

# ================================================================ Seitenansichten, Blick nach links
from form import abtasten,gedreht
GESICHT=dict(gesicht='71.5,181! 68.5,189 65.8,204.5 66.8,213 69.5,219 65.8,228 {n},238 {m},242.6 68,245.8! 67,249 64.7,251.8 67.5,256.3! 74,256.6 82,255.2! 89,266 107,261 117,250 120,240! 130,235! 150,225! 150,180! 110,165! 80,172!',
 gesichtlinie='71.5,181 68.5,189 65.8,204.5 66.8,213 69.5,219 65.8,228 {n},238 {m},242.6 68,245.8! 67,249 64.7,251.8 67.5,256.3',nase=['{o},240.8 67,240 72,242.6 74.2,239','88,241 92,248 90,255'],
 kieferlinie='67.5,256.3 67.6,260 72,265.5 72,273 75.5,278.5 82,279.5 89,278',kiefer='67.5,256.3! 67.6,260 72,265.5 72,273 75.5,278.5 82,279.5 89,278! 104,264! 127,243! 134,238! 130,225! 118,228! 80,250!',
 lippen=('64.7,251.6! 72,252 80,251.5 87,248.5! 79,255.5 72,257 67.5,256.3!','67.5,256.5! 72,257.2 80,255.2! 78,260.6 74,263.6! 69,261!'),oben='67.5,256.3 72,257 79,255.5 87,248.5',unten='67.5,256.3 72,257 79,255.5 87,248.5',
 braue='72,203! 75,206! 84,200.8 92,200.4 101,205.5! 91,196.6 80,196.8',weiss='78,214! 81.5,210.6 87,210.4 94,216.5! 89,221 82.5,222.6! 78.6,218.6',lid='74.5,215 79,211 85.5,209.4 92,212.4 98,218',unten_lid='93.5,218.6 88.5,222 82,223.6',zu='75,216.5 80,220.8 88,221.4 97.5,218.5')
KOPFMASS=dict(m=(1.06,8),f=(1,0),b=(1.2,33))
def lage(art):
    s,dy=KOPFMASS[art]; return lambda q:[(130+(x-130)*s,279.5+(y-279.5)*s+dy,c) for x,y,c in pts(q)]
def seite(fig,art,haar,torso,nase=0,bart=None,lippen=False,brauenfarbe='linie',manschette=None,davor=None,gestell=None,wange=False,basis=None,lang_=None):
    """haar(t,m): Haar, Ohr und Kopfbedeckung im Raster 'f', m legt sie auf den Kopf; torso(T): Kleidung in Koerpermassen"""
    v=K[fig]; f=copy.deepcopy(F['festivalfigur' if art=='b' else 'fotofigur']); m=lage(art); s=KOPFMASS[art][0]; lang_=v['unterarmfarbe']=='top' if lang_ is None else lang_
    for n in('kopf','auge','muetze','kappenrippen','creole','haar','haarlinien','ohrlinien','lippen'): f.pop(n,None)
    f.update(haar='120,250! 130,250! 130,256!',haarlinien=[],ohr='120,250! 124,250! 124,254!',ohrlinien=[],muetze=[],armfarbe='top',unterarmfarbe='top' if lang_ else 'haut',risse=dict(schenkel=[]),brauenton=brauenfarbe,zaehne=1)
    if art=='m': f['hand']=(121,580,13,96,1.08)
    f['schatten'].update(haar=[],ohr=[],kiefer=[]); f['schatten']['unterarm']=[('top_s' if lang_ else 'haut_s',*f['schatten']['unterarm'][0][1:])]; f['nacken']=m('132,275')[0][:2]; f['kieferpunkt']=m('124,243')[0][:2]
    z=dict(n=59-nase,m=61-nase,o=62-nase)
    for n,q in GESICHT.items():
        if n=='lippen' and not lippen: continue
        f[n]=type(q)(m(x.format(**z)) for x in q) if isinstance(q,(list,tuple)) else m(q.format(**z))
    f['iris']=(*m('82.4,216.4')[0][:2],2.9*s,4.6*s)
    if art!='b' or fig!='baecker':
        if 'schuhart' in v and v['schuhart'] in('glatt','gummi') or 'stiefel' in PAL[fig]: f.pop('turnschuh',None)
    if fig not in('baecker','feuerwehrfrau'): f.pop('umschlag',None)
    f.pop('lasche',None); f['lasche']=False
    if v.get('schuhart') in('glatt','gummi'): f['schuhart']=v['schuhart']
    if bart: f['schatten']['kiefer']=[('haar',(m('72,266 71,273.5 75,280 82,282 89,280 104,270'),bart[0]*s))]
    if gestell: f['gestell']=(gestell[0],[(m(q),zu) for q,zu in gestell[1]])
    def kopf_(t):
        t.f('haut',m('80,174! 108,152 148,152 172,172 177,205 166,228! 150,234! 136,240 122,256! 110,240!')).f('haut',m(GESICHT['gesicht'].format(**z))).l(m(GESICHT['gesichtlinie'].format(**z)),2.8)
        if lippen: t.f('lippen',m(GESICHT['lippen'][0]))
        t.ls([m(q.format(**z)) for q in GESICHT['nase'][:1]],2).ls([m(GESICHT['nase'][1])],1.5)
        if fig in SEITMAL: SEITMAL[fig](t,m)
        if wange: t.k('backe',*m('98,238')[0][:2],7.5*s,0,5.5*s)
        if bart: t.f('haar',m('123,212! 133,212! 132,240 122,262 104,274 88,280! 90,268 104,257 116,240!')).f('haar',m('62,247! 68,243.6 82,242.6 93,249 98,262! 84,252 74,249 64,250!')) if bart[1] else t.f('haar',m('60,247! 68,242.6 84,242 96,250 99,257! 86,254 74,250 63,250.5!'))
        haar(t,m)
    f['kopf']=kopf_; f.pop('manschette',None)
    if manschette: f['manschette']=manschette
    F[fig]=f
    def rumpf_(T):
        T.f('haut',m('86,277! 95,279 104,287 109,299 109,312! 92,330! 164,330! 157,290 155,256 155.6,226! 140,222! 120,240!')).f('haut_s',m('88,278! 104,266 122,252 136,232! 155.6,226! 155,256 156,280! 130,296 109,298! 104,287 95,280')).ls([m('87,278.6 95,279 104,287 109,299 109,312'),m('156.5,228 156,256 158,284 163,306')],2.8); torso(T)
    setattr(rumpf,fig,rumpf_)
# ---------------- Ohr, Haar und Kopfbedeckungen im Raster des schmalen Kopfs
def s_ohr(t,m): t.fl('haut',m('134,212! 131,202 137,193 147,193 155,202 155,216 149,228 142,238 135,238 133,228'),2.6).ls([m('138,206 143,199 150,204 149,215 142,222 141,230')],1.5)
def s_kurz(t,m,vorn='74,192! 68,170 80,152 110,143 146,146 172,160 184,186 183,212 172,238 156,252!',linien=True):
    t.fl('haar',m(vorn+' 152,240! 150,224! 134,226! 128,226! 126,200! 112,188 94,186')).sch('haar_s',(m('172,160 184,186 183,212 172,238'),9)); s_ohr(t,m)
    if linien: t.ls([m(q) for q in('82,180 90,162 112,154','96,184 108,166 134,158','124,186 140,172 160,172','160,196 170,206 170,222')],1.3)
def s_tolle(t,m): s_kurz(t,m,'74,192! 60,176 62,156 80,150! 82,138 112,134 148,142 173,158 184,186 183,212 172,238 156,252!')
def s_grau(t,m): s_kurz(t,m,'74,196! 64,178 70,156 104,142 146,145 173,160 186,188 185,218 174,240 160,254!')
def s_bob(unten,hinten,schmuck=None):
    def z(t,m):
        u=unten; t.fl('haar',m(f'73,188! 70,166 88,148 124,141 160,149 184,174 190,214 {hinten},{u-26} {hinten-4},{u-4}! {(hinten+110)/2:.0f},{u+3} 112,{u}! 106,{u-30} 108,236! 104,212 92,196')).sch('haar_s',(m(f'160,149 184,174 190,214 {hinten},{u-26} {hinten-5},{u-6}'),10))
        t.ls([m(q) for q in(f'84,184 100,166 128,158',f'104,196 118,230 120,{u-8}',f'112,178 136,220 140,{u-6}',f'128,166 158,214 160,{u-6}',f'150,164 176,212 178,{u-8}')],1.4)
        if schmuck: t.k(schmuck,*m('113,262')[0][:2],3.4,1.3)
    return z
def s_kranz(t,m):
    t.f('haut',m('71.5,182! 76,164 94,150 126,146 158,156 178,178 183,206! 140,210! 90,200!')).l(m('71.5,182 76,164 94,150 126,146 158,156 178,178 183,206'),2.8).fl('haar',m('128,204! 126,226 134,238 140,254! 158,262 176,242 186,216 182,192! 168,204 148,200')).sch('haar_s',(m('184,200 184,216 176,242 160,260'),8)); s_ohr(t,m)
    t.ls([m(q) for q in('162,206 166,224 156,250','174,204 176,222 168,244')],1.3).s('weiss',[m('92,162 104,156 114,155')],2.4).ls([m('78,190 84,187 92,188'),m('77,182 84,179 94,181')],1.4)
def s_glatze(t,m):
    t.f('haut',m('71.5,184! 76,164 94,150 126,146 158,156 178,178 183,206 177,226 166,242 156.5,258! 148,236! 136,206! 90,200!')).sch('haut_s',(m('178,178 183,206 177,226 166,242 157,256'),8)).l(m('71.5,184 76,164 94,150 126,146 158,156 178,178 183,206 177,226 166,242 157,256'),2.8); s_ohr(t,m)
    t.s('haut_h',[m('92,162 104,156 114,155')],2.4).ls([m('78,190 84,187 92,188'),m('160,238 165,234 169,227')],1.4)
def s_krause(l=30,hell=None):
    def z(t,m):
        W=m('74,194! 60,176 64,152 90,136 128,130 166,138 192,164 196,200 184,234 162,252! 154,240 152,214! 134,212 124,206! 112,192 92,190'); s_ohr(t,m); t.fl('haar',wuschel(W,l,4.4,5)); s_ohr(t,m); L_=locken(m('78,184! 72,160 96,144 130,138 164,146 184,170 186,204 174,232! 158,214 150,190 120,190 96,182!'),18,5,3.6,5)
        return t.s('haar_h',L_,1.4) if hell else t.ls(L_,1.3)
    return z
def s_dutt(bun,grau=False):
    def z(t,m):
        t.fl('haar',m(bun),2.6); s_kurz(t,m,linien=False); t.ls([m(q) for q in('80,180 104,166 150,160','98,186 130,176 164,164','160,236 174,204 166,170','166,244 180,212 172,176')],1.3)
        q=pts(bun); cx,cy=sum(p[0] for p in q)/len(q),sum(p[1] for p in q)/len(q); t.ls([m(f'{cx-12:.0f},{cy+8:.0f} {cx-6:.0f},{cy-8:.0f} {cx+10:.0f},{cy-6:.0f}'),m(f'{cx-2:.0f},{cy+12:.0f} {cx+4:.0f},{cy+2:.0f} {cx+12:.0f},{cy+4:.0f}')],1.3)
        if 'gold' in t.pal: t.k('gold',*m('143,243')[0][:2],4.4,1.5)
        if 'perle' in t.pal: t.k('perle',*m('143,242')[0][:2],3.2,1.3)
    return z
def s_schwanz(t,m):
    t.fl('haar',m('172,164! 198,160 214,180 210,214 218,248! 200,246 190,222 192,196 180,186!'),2.6).ls([m('186,170 204,184 200,214 206,236')],1.4); s_kurz(t,m,linien=False); t.ls([m(q) for q in('80,180 112,166 170,170','98,186 134,180 172,176','160,238 172,206 174,184')],1.3).fl('leucht',m('174,162! 184,164! 182,186! 172,184!'),1.8)
def s_haube(hut,rand,linien=(),zopf_=None,haar=s_kurz):
    """Kopfbedeckung ueber kurzem Haar: hut und rand sind Listen (Farbe,Form)"""
    def z(t,m):
        if zopf_: zopf_(t,m)
        haar(t,m,linien=False) if haar else None
        for f_,q in hut+rand: t.fl(f_,m(q),2.4)
        t.ls([m(q) for q in linien],1.4)
    return z
SCHIRM=dict(hut=[('muetze','66,176! 48,162 44,146 74,134 124,126 176,134 204,154 204,170 188,186! 130,176'),('gurt','68,192! 68,174! 126,178 188,184! 186,204! 126,196'),('gurt','84,190! 66,188 46,198 38,208! 60,208 84,204!')],linien=('54,164 90,154 140,152 196,170',))
def s_zwirbel(t,m): t.fl('haar',m('60,246! 70,240 84,242 96,250 108,248 112,238 106,232! 114,226 122,236 118,252 106,262 92,262 78,254 66,256 58,252!'),2.6).ls([m('70,247 84,249 98,256')],1.3)
def s_schirmmuetze(zopf_=False,k=1,dy=0,bart=None):
    def zz(t,m): t.fl('haar',m('172,216! 192,222 200,248 196,286 204,322 192,350! 176,322 178,286 172,254 162,240!'),2.6).ls([m('182,232 188,270 190,316')],1.4)
    h=s_haube(SCHIRM['hut'],[],SCHIRM['linien'],zz if zopf_ else None,s_kurz if k==1 else None)
    def z(t,m):
        if k!=1: s_kurz(t,m,linien=False)
        m_=m; m=lambda q:m_([(126+(x-126)*k,196+(y-196)*k+dy,c) for x,y,c in pts(q)])
        h(t,m); t.s('silber',[m('69,183 126,187 187,194')],2).fl('silber',m('58,146! 66,142 72,146! 70,158 64,163 58,158!'),1.8)
        if bart: bart(t,m_)
        if zopf_: t.fl('silber',m('170,222! 184,218! 188,227! 174,232!'),1.6)
    return z
def s_bandana(t,m):
    t.fl('haar',m('128,196! 124,226 132,250 126,284! 150,294 178,288! 188,252 184,206!')).ls([m('144,236 150,260 146,286'),m('166,226 172,256 166,286')],1.4); s_ohr(t,m)
    t.fl('haar',m('74,196! 70,186! 120,192! 130,212! 122,210 100,196'),1.8).fl('tuch',m('70,190! 66,164 84,146 122,138 160,146 184,170 188,204! 160,206 120,196')).sch('tuch_s',(m('160,146 184,170 188,202'),9))
    for x,y in((88,164),(108,154),(130,160),(152,158),(120,178),(146,184),(168,180),(98,180)): t.k('weiss',*m(f'{x},{y}')[0][:2],2.6,0)
    t.ls([m('72,182 118,186 158,194 186,194')],1.4).fl('tuch',m('184,198! 204,206 216,226! 200,226 182,212!'),2.2).fl('tuch',m('182,202! 194,220 196,244! 184,234 176,212!'),2.2)
def s_feuerhelm(t,m):
    t.fl('haar',m('156,232! 180,232 184,256 178,284 184,314 172,342! 158,316 162,286 156,260!'),2.6).ls([m('164,260 172,266 182,260'),m('162,288 170,294 180,288'),m('162,314 172,320 182,312')],1.5).fl('rot',m('160,324! 182,322! 181,331! 161,333!'),1.8); s_kurz(t,m,linien=False)
    t.l(m('128,226 122,250 104,272 88,281'),4.8).s('gurt_h',[m('128,226 122,250 104,272 88,281')],2.2)
    t.fl('helm',m('62,196! 58,166 78,136 122,120 166,130 194,162 200,204 196,236! 172,234 158,208! 110,198')).sch('helm_s',(m('166,130 194,162 200,204 196,234'),12)).fl('helm',m('74,140! 122,112 170,128! 192,158! 166,136 122,124 82,146!'),2.2)
    t.fl('visier',m('60,192! 56,176 64,160 76,152! 108,162 128,182! 120,196 92,192'),2.2).k('metall',*m('128,184')[0][:2],4.5,1.6).fl('leucht',m('60,204! 60,194! 112,197 160,208! 172,232! 164,234! 154,218 110,207'),2)
def s_strohhut(t,m):
    s_kurz(t,m,linien=False); t.fl('haar',m('150,236! 164,250 150,272 130,290 124,316 112,346! 100,334 104,306 112,284 130,262!'),2.4).ls([m('136,262 146,268 154,264'),m('118,284 126,292 134,288'),m('106,308 114,314 124,312')],1.4).fl('band',m('102,334! 114,340! 111,348! 99,342!'),1.8)
    t.fl('hut',m('74,190! 74,162 92,146 126,140 160,146 178,164 182,192! 128,196')).sch('hut_s',(m('160,146 178,164 182,190'),9)).fl('band',m('73,192! 74,174! 126,178 180,176! 183,194! 128,198'),2.2).fl('hut',m('74,184! 48,188 30,200! 66,206 126,206 190,204 224,200! 206,188 182,184! 128,194'),2.6).ls([m('44,198 90,200 150,199 208,197')],1.3)
def s_kappe(t,m):
    s_kurz(t,m,linien=False); t.fl('muetze',m('70,188! 66,162 84,142 122,134 162,142 184,166 188,200! 156,200 112,192')).sch('muetze_s',(m('162,142 184,166 188,198'),9)).fl('schild',m('72,166! 88,156! 92,180! 72,184!'),1.8).fl('muetze',m('72,176! 54,178 34,188 22,200! 48,200 78,196 96,190!'),2.4).ls([m('122,136 118,164 120,192'),m('148,140 154,170 156,198')],1.3)
def s_helm(t,m):
    s_kurz(t,m,linien=False); t.fl('helm',m('64,190! 60,162 80,136 124,126 168,136 192,164 196,200! 128,192')).sch('helm_s',(m('168,136 192,164 196,198'),10)).fl('helm',m('68,182! 46,188 34,198! 62,202 126,200 196,208! 198,196! 126,188'),2.4).ls([m('96,132 92,156 94,184'),m('126,128 126,158 126,188')],1.6).l(m('144,186 144,168'),4).fl('muschel',m('132,186! 144,180 158,186! 162,204 156,220 144,224 132,218 128,202'),2.4).ls([m('138,192 146,189 153,194 154,206')],1.4)
def s_schieber(t,m):
    s_kurz(t,m,linien=False); t.fl('muetze',m('66,190! 58,170 78,152 124,144 170,152 192,174 188,204! 150,202 110,194')).sch('muetze_s',(m('170,152 192,174 188,202'),9)).fl('muetze',m('70,182! 52,186 40,198! 66,204 92,198 104,192!'),2.4).ls([m('104,192 130,190 164,196')],1.4).ls([m('102,206 108,210'),m('104,216 110,217')],1.2)
def s_baeckermuetze(t,m):
    s_kurz(t,m,linien=False); t.fl('muetze',m('70,186! 64,160 78,144 124,136 168,144 186,162 186,200! 150,200 110,192')).sch('muetze_s',(m('168,144 186,162 186,198'),9)).ls([m(q) for q in('70,176 112,180 150,188 186,188','98,142 94,162 96,178','128,138 126,162 128,182','156,142 160,166 158,188')],1.4)
def s_kopftuch(t,m):
    t.fl('kopftuch',m('72,180! 74,160 92,142 128,136 164,144 188,172 192,212 184,252 176,290 150,304! 120,300 96,292 86,282! 104,274 116,252 114,222 100,196')).sch('kopftuch_s',(m('164,144 188,172 192,212 184,252 176,288'),10)).ls([m(q) for q in('88,172 116,166 150,176','106,198 130,204 166,236','118,240 136,256 172,262','104,280 126,280 160,286')],1.4)
# ---------------- Kleidung von der Seite
S_UMRISS=dict(m='94,330! 80,350 71,376 66,404 66,440 65,490 62,552! ',f='92,330! 80,346 71,368 66,396 66,440 67,480 65,512 64,552! ',b='84,336! 58,360 36,400 20,450 10,500 10,552 22,600! ')
S_RUECK=dict(m='194,552! 193,505 193,462 197,424 197,392 192,362 180,332 162,304! 146,318 124,330!',f='187,548! 187,508 189,470 186,440 188,408 191,380 188,350 176,324 158,304! 146,316 124,326 104,330!',b='222,600! 226,546 224,488 224,430 220,384 208,348 190,322 166,306! 146,322 116,334')
S_SCH=dict(m=('197,392 197,424 193,462 193,505 194,548',11),f=('191,380 188,408 186,440 189,470 187,508 187,545',10),b=('208,348 220,384 224,430 224,488 226,546 220,598',16))
def s_top(T,art,f='top',saum_=None):
    """geschlossenes Oberteil; saum_ verlaengert es bis zu dieser Hoehe"""
    a,b=S_UMRISS[art],S_RUECK[art]; x0,x1=dict(m=(62,194),f=(64,187),b=(22,222))[art]; y=dict(m=552,f=550,b=600)[art]
    mitte=f'{x0+30},{y+11} {(x0+x1)/2:.0f},{y+15} {x1-30},{y+8} ' if not saum_ else f'{x0},{saum_}! {x0+34},{saum_+10} {(x0+x1)/2:.0f},{saum_+12} {x1-24},{saum_+8} {x1+3},{saum_-2}! '
    T.fl(f,a+mitte+b).sch(f+'_s',(S_SCH[art][0],S_SCH[art][1]))
    return T
def s_kragen(T,art,f='top',dy=0):
    q={'m':'90,336! 90,317 100,303! 120,306 143,295 158,282! 172,294 178,314! 156,330 132,339 110,352!','f':'92,334! 92,316 101,303! 120,306 141,296 155,284! 168,294 174,312! 154,327 130,336 110,346!','b':'80,342! 82,326 92,316! 118,322 148,312 166,298! 182,308 188,324! 160,338 124,350 96,360!'}[art]
    T.fl(f,[(x,y+dy,c) for x,y,c in pts(q)],2.4)
def s_falten(T,art):
    T.ls({'b':['16,500 44,514 76,514','40,430 62,446 84,450','216,470 192,484 164,486','224,524 196,540 164,542'],'m':['74,470 90,482 106,482','188,446 172,456 156,456','190,510 170,520 150,520'],'f':['72,470 86,478 102,478','184,440 170,448 156,450','186,506 168,514 150,514']}[art],1.3)
def s_quer(T,art,y,w=20):
    x0,x1=dict(m=(62,194),f=(65,188),b=(14,224))[art]; o=lambda v:f'{x0},{v}! {x0+40},{v+7} {x1-40},{v+6} {x1},{v-2}!'; T.fl('leucht',pts(o(y))+pts(o(y+w))[::-1],2); T.f('silber',pts(o(y+6))+pts(o(y+w-6))[::-1])
def s_guertel(T,art,y=532):
    x0,x1=dict(m=(62,194),f=(64,188))[art]; o=lambda v:f'{x0-1},{v}! {x0+40},{v+8} {x1-40},{v+7} {x1+1},{v-1}!'; T.fl('gurt',pts(o(y))+pts(o(y+19))[::-1],2.2)
def t_pulli(art,kragen='top',bund=True,knoepfe=0):
    def z(T):
        s_top(T,art); s_falten(T,art); x0,x1=dict(m=(62,194),f=(65,187),b=(18,223))[art]; y=dict(m=536,f=534,b=584)[art]
        T.ls([f'{x0},{y} {x0+40},{y+10} {x1-40},{y+10} {x1},{y}'],1.5)
        if bund: T.ls([f'{x},{y+4+min(8,(x-x0)*.16,(x1-x)*.16):.0f} {x},{y+19+min(8,(x-x0)*.16,(x1-x)*.16):.0f}' for x in range(x0+10,x1-4,12)],1.2)
        for i in range(knoepfe): q=abtasten(S_UMRISS[art],20); p=q[int((i+1.2)/(knoepfe+.8)*(len(q)-1))]; T.k('knopf',p[0]+7,p[1],2.6,1.2)
        s_kragen(T,art,kragen)
    return z
def t_kapuze(T): t_pulli('m')(T); T.fl('top','152,292! 176,296 200,316 206,342 192,360! 176,350 160,330!',2.6).ls(['170,304 188,320 192,344'],1.5).l('100,346 92,372 92,392',4.4).s('schnur',['100,346 92,372 92,392'],2.2)
def t_sakko(art,saum_,offen=None):
    def z(T):
        s_top(T,art,saum_=saum_); x0=dict(m=68,f=64,b=22)[art]; k=dict(m=0,f=0,b=-20)[art]
        T.fl('hemd','92,322! 108,318! 104,350 84,404! 76,392 82,352' if art!='b' else '80,330! 100,326! 88,364 50,428! 38,404 58,362',2)
        if 'krawatte' in T.pal: T.fl('krawatte','90,338! 98,340! 90,378 80,400! 74,392 82,358' if art!='b' else '76,342! 86,344! 70,388 46,424! 38,408 58,366',2)
        if offen: T.fl(offen,'82,352! 98,362! 84,410 88,560! 68,556! 70,490 68,440 66,404 71,376',2).ls(['82,410 84,500 86,558'],1.3)
        T.fl('hemd',dict(m='92,334! 92,312 100,303! 118,307 134,302! 118,330 104,348!',f='92,334! 92,312 100,303! 118,307 134,302! 118,330 104,348!',b='78,342! 80,322 92,314! 116,320 136,314! 116,342 98,360!')[art],2)
        T.fl('top','104,340! 128,318! 116,362! 104,366! 108,382! 78,446! 80,400 92,362' if art!='b' else '94,352! 130,326! 110,384! 92,386! 96,404! 34,476! 46,420 72,376',2.3)
        s_kragen(T,art,dy=2) if art=='b' else T.fl('top','118,322! 140,302 156,288! 172,298 178,316! 156,330 128,344! ',2.4)
        s_falten(T,art); T.fl('top',f'{100+k},{saum_-66}! {146+k},{saum_-68}! {146+k},{saum_-54}! {100+k},{saum_-52}!',2)
    return z
def t_buergermeister(T):
    t_sakko('b',640)(T); q='164,314 120,350 74,406 30,466'; T.l(q,6.5).s('gold',[q],3.6)
    for x,y in abtasten(q,5)[1:-1:3]: T.k('gold',x,y,6.2,1.6)
    T.k('gold',24,480,10,2.2,18).k('gold_s',22.6,480,6,1.2,12)
def t_sparkasse(T): t_sakko('f',584)(T)
def t_uniform(art):
    def z(T):
        s_top(T,art,saum_=574); s_falten(T,art); T.fl('hemd','92,336! 92,314 100,304! 118,308! 108,336 100,352!',2).fl('krawatte','88,344! 97,342! 92,362! 82,364!',2); T.fl('top','104,346! 100,330 118,316 140,302 156,288! 172,298 178,316! 152,330 122,344 92,382! 88,366',2.4)
        T.fl('top','78,424! 112,428! 112,470! 78,467!',2).fl('top','77,417! 114,421! 114,435! 77,432!',2).fl('gurt','92,382! 104,383! 104,416! 92,416!',1.8).l('95,382 96,360',2.8); s_guertel(T,art)
    return z
def t_rettung(art):
    def z(T):
        s_top(T,art,saum_=576); u=abtasten(S_UMRISS[art],6); v=[p for p in u if p[1]<=394]; h=[p for p in abtasten(S_RUECK[art],6) if p[1]<=390]
        T.fl('leucht',[(*v[0][:2],1),*[(*p[:2],0) for p in v[1:-1]],(*v[-1][:2],1),(120,398,0),(150,397,0),(*h[0][:2],1),*[(*p[:2],0) for p in h[1:-1]],(*h[-1][:2],1)],2.4)
        s_quer(T,art,472,18); s_quer(T,art,540,18); s_kragen(T,art,'leucht',2); T.ls(['94,350 82,372 78,392'],1.3)
    return z
def t_latz(art,saum_=566,karo_=False,pouch=False):
    def z(T):
        s_top(T,art,saum_=None); s_falten(T,art)
        if karo_:
            for y in(380,): T.s('karo',[f'75,{y} 110,{y+6} 150,{y+6} 190,{y-2}'],7)
        T.fl('latz','74,410! 92,412 108,440 128,478 160,494 192,492! 194,556! 164,570 104,572 66,556! 69,490 67,440').sch('latz_s',('192,496 193,520 193,552',8)).ls(['100,430 96,480 98,568'],1.3)
        T.fl('latz','72,412! 84,414! 122,326! 112,322!',2.3).fl('latz','186,494! 174,494! 146,324! 158,318!',2.3).k('metall',80,420,4,1.4)
        T.fl('latz','122,520! 160,518! 160,552! 124,554!',2); s_kragen(T,art)
        if pouch: s_guertel(T,art,536); T.fl('zoll','146,524! 157,524! 157,562! 146,562!',2).fl('gurt','132,552! 172,550! 172,604! 164,612 142,612 134,604!',2.3)
    return z
def t_weste(T):
    s_top(T,'m'); T.fl('weste','96,334! 82,350 72,376 66,404 66,440 65,490 62,570! 100,582 150,582 196,570! 193,505 193,462 197,424 197,392 192,362 180,332 164,308! 146,322 120,336!').sch('weste_s',S_SCH['m']); T.fl('silber','136,328! 150,322! 156,390 154,460! 140,462! 142,390',1.8); s_quer(T,'m',462,22); s_quer(T,'m',526,22); s_kragen(T,'m')
def t_kasack(T): t_pulli('m',bund=False)(T); T.fl('top','78,410! 112,414! 112,452! 78,448!',2).fl('stift','98,394! 103,394! 103,422! 98,422!',1.6).fl('top','96,506! 146,508! 146,556! 98,558!',2)
def t_wams(T):
    s_top(T,'f'); T.fl('weste','96,334! 80,350 71,376 66,396 66,440 67,480 64,512 62,590! 100,602 150,602 190,588! 187,508 189,470 186,440 188,408 191,380 188,350 176,324 160,306! 146,320 120,334!').sch('weste_s',S_SCH['f']); T.ls(['70,392 110,402 150,401 190,390','66,442 110,452 150,451 187,441','66,492 110,502 150,501 188,491','63,544 110,554 150,553 189,543'],1.5); s_kragen(T,'f')
def t_mantel(T):
    s_top(T,'f','shirt'); T.fl('top','98,334! 86,356 82,384 80,440 82,500 78,608! 110,618 150,618 190,606! 187,508 189,470 186,440 188,408 191,380 188,350 176,324 160,306! 146,320 120,334!').sch('top_s',S_SCH['f']); s_falten(T,'f'); T.fl('top','104,520! 146,518! 148,566! 106,568!',2).ls(['94,350 90,390 90,500 86,612'],1.3); s_kragen(T,'f')
def haltung(T,steht,sitzt):
    """Rock und Schuerze in zwei Zeichnungen: im Stehen haengen sie, im Sitzen liegen sie auf den Oberschenkeln (steuerung.js schaltet um)"""
    from form import Teil
    for n,f in(('steht',steht),('sitzt',sitzt)): t=Teil(T.pal); f(t); T.roh(f'<g data-haltung="{n}"{"" if n=="steht" else " display=\"none\""}>{t}</g>')
def t_schuerze(voll):
    def z(T):
        s_top(T,'b'); s_falten(T,'b')
        if voll:
            haltung(T,lambda t:t.fl('schuerze','78,352! 58,372 38,404 20,450 10,500 10,552 16,620 24,706! 60,720 110,716! 122,640 128,560 124,508! 104,470 96,410 100,350!').sch('schuerze_s',('10,552 16,620 24,704',-8)),
             lambda t:t.fl('schuerze','78,352! 58,372 38,404 20,450 8,500 -8,532 -52,540 -82,556 -92,590 -90,640! -60,650 -30,646! -20,622 40,622 110,616! 126,560 124,508! 104,470 96,410 100,350!').sch('schuerze_s',('-82,556 -92,590 -90,638',-8)).ls(['-6,534 20,546 44,548'],1.5))
            T.fl('schuerze','122,502! 170,506 224,496! 224,510! 170,522 124,518!',2.2).fl('schuerze','78,354! 100,352! 128,322! 118,318!',2.2)
        else:
            haltung(T,lambda t:t.fl('schuerze','12,520! 70,534 150,534 226,520! 224,560! 176,640 150,700! 90,712 26,694! 12,620 8,560').sch('schuerze_s',('10,560 14,620 27,692',-8)).fl('schuerze','56,580! 118,582! 114,646! 58,642!',2.2),
             lambda t:t.fl('schuerze','12,520! 70,534 150,534 226,520! 222,556! 176,600 120,618! 40,624 -24,626! -34,648! -64,652 -90,640! -92,590 -82,556 -52,540 -8,530').sch('schuerze_s',('-82,556 -92,590 -90,638',-8)).fl('schuerze','-30,566! 36,560! 40,606! -28,610!',2.2))
            T.fl('schuerze','10,508! 70,524 150,524 226,510! 226,528! 150,543 70,543 9,526!',2.3)
        if 'karo' in T.pal and not voll: T.fl('tuch','84,330! 104,322 124,326! 122,400! 118,440! 84,436! 82,390',2.2).ls(['98,336 97,390 96,432'],1.2)
        s_kragen(T,'b')
    return z
SEITKAMM=[('166,214 196,206 224,214 238,232',24),('160,196 196,178 232,176 256,190',28),('148,182 178,146 216,126 250,130',30),('132,176 156,126 188,92 226,84',32),('84,182 72,148 74,118 88,92',26),('96,178 98,128 112,84 136,58',30),('114,176 128,120 154,74 188,50',32)]
def s_kamm(t,m):
    """Haarkamm von der Seite, nach hinten geweht, darunter kurz rasiert"""
    t.fl('haar_s',m('76,186! 78,168 96,152 126,146 158,154 178,176 183,206 174,236 157,254! 152,240! 150,224! 134,226! 128,226! 126,204! 112,192 94,190'),2.6)
    for p,b in SEITKAMM: straehne(t,m(p),b)
    t.s('kabel',[m('118,166 134,116 156,80 176,62'),m('136,168 160,124 188,98 210,92')],5)
    t.fl('haar',m('73,192! 70,174 86,156 122,146 158,152 182,174 188,206 178,244 166,262! 162,240 164,222! 154,218 156,204! 142,200 140,188! 124,190 118,182! 106,192 98,186! 88,196'),2.6).ls([m(q) for q in('84,178 100,164 126,158','130,160 156,168 170,190','162,184 174,206 172,232')],1.4); s_ohr(t,m)
    for i,q in enumerate(('155,210','152,222','145,233')): x,y,_=m(q)[0]; ringe(t,'brille',x,y,4,4.6,2)
def t_oma(T):
    def steht(t):
        t.fl('rock','64,520! 187,520! 201,590 211,680 220,768! 188,780! 168,750! 142,798! 114,768! 86,802! 62,762! 24,780! 34,690 48,600').sch('rock_s',('201,590 211,680 219,766',12)); oma_karo(t,lambda y:60+(y-520)*.14,526,748,(-.72,-.24,.24,.7),(572,632,692),125)
        t.ls(['92,620 84,700 88,794','150,630 146,710 142,792'],1.6)
    def sitzt(t):
        w=lambda q:[(125+(x-125)*(1.27 if x<60 else 1),y,c) for x,y,c in pts(q)] # reicht bis ueber die Knie
        t.fl('rock',w('68,520! 186,520! 200,570 204,630 196,690! 150,700! 128,684! 96,706! 60,690! 24,708! -8,690! -50,708! -84,692! -96,640 -98,580 -82,546 -40,534 30,530')).sch('rock_s',('200,570 204,630 196,688',11))
        for q in('-52,545 -60,610 -58,690','-4,541 -14,610 -12,684','46,541 38,610 40,690','98,545 92,610 92,692','150,545 150,610 150,690'): t.s('karo',[w(q)],8).s('karo2',[[(x+10,y,c) for x,y,c in w(q)]],1.8)
        for y in(576,636): t.s('karo',[f'-150,{y} 40,{y+6} 196,{y-2}'],8).s('karo2',[f'-150,{y+9} 40,{y+15} 196,{y+7}'],1.8)
        t.ls(['30,560 -20,572 -52,592','60,600 10,622 -10,660'],1.6)
    haltung(T,steht,sitzt)
    s_top(T,'f'); T.fl('weste','110,330! 96,352 86,390 84,440 86,500 80,556! 110,566 156,566 190,554! 187,508 189,470 186,440 188,408 191,380 188,350 176,324 160,306! 146,320 126,328!').sch('weste_s',S_SCH['f']).fl('weste','108,332! 126,326! 122,366 100,420! 90,400 94,362',2.3)
    T.fl('weste','106,470! 146,472! 146,512! 106,510!',2).fl('weste','105,464! 147,466! 147,481! 105,478!',2).k('metall',126,473,2.8,1.2)
    for d in(0,8,16): q=f'{128+d*.8:.0f},{322-d*.6:.0f} {104+d},372 {67-d*.12:.0f},{416+d*1.2:.0f}'; T.l(q,8.6).s('kabel',[q],5)
    T.fl('top','92,338! 95,314 107,297! 130,295 157,277! 169,292 176,314! 150,330 116,342!',2.4).ls(['108,302 104,334','120,300 118,336','132,297 134,332','144,290 150,325','155,283 164,317'],1.3)
def s_lockenwolke(t,m):
    t.fl('feder',m('150,140! 176,96 214,74 232,80! 226,112 196,144 166,156!'),2.4).ls([m('156,148 192,112 228,86'),m('186,118 204,120')],1.5).fl('stift',m('152,132! 140,70! 152,67! 166,128!'),2.4).fl('schnecke',m('140,70! 142,51! 152,67!'),2)
    W=m('84,204! 70,190 62,162 78,134 108,114 148,108 188,122 216,154 222,200 214,248 190,284 156,292! 146,262 150,240! 134,226 128,206! 112,200'); t.fl('haar',wuschel(W,30,10,7),2.8).ls(locken(m('80,186! 76,152 110,124 150,120 192,138 210,180 208,230 186,272 164,276! 160,240 168,200 140,176 104,180'),24,4,7,10),1.7); s_ohr(t,m)
    q=lambda p:m([(x+112,y+134,c) for x,y,c in pts(p)]); t.fl('schnecke',q('-46,-14! -52,-32 -40,-40 -28,-30 -8,-24 20,-18! 12,-8 -20,-6!'),2.3).ls([q('-49,-34 -56,-50'),q('-42,-38 -44,-54')],2.6)
    x,y,_=q('-2,-36')[0]; t.k('haus',x,y,20,2.6).l([(x+a,y+b_,0) for a,b_ in((0,0),(7,-5),(10,5),(-2,13),(-13,1),(-4,-14),(13,-9))],2.2)
def forscherin_falten(t,m): t.ls([m(q) for q in('100,234 108,244 106,256','84,232 92,236 100,232','76,196 86,193 96,196','104,238 114,246')],1.4)
def t_forscherin(T):
    def steht(t): t.fl('kleid','78,520! 110,520! 110,760! 58,752! 64,640',2.2).fl('mantel','84,520! 187,520! 202,600 212,690 218,776! 160,794 100,794 60,782! 74,690 80,600').sch('mantel_s',('202,600 212,690 217,774',13)).ls(['92,560 88,680 76,784','170,600 180,700 182,788'],1.5).fl('mantel','104,574! 156,570! 160,644! 104,648!',2.3).fl('mantel','101,564! 157,560! 158,582! 101,586!',2.3).k('knopf',130,574,4,1.6)
    def sitzt(t): t.fl('kleid','40,530! -20,534 -78,548 -92,580! -90,660! -30,668! 20,600',2.2).fl('mantel','84,520! 187,520! 200,570 206,630 200,700! 130,712 20,708 -62,694! -66,610 -50,556 10,536').sch('mantel_s',('200,570 206,630 200,698',11)).ls(['-50,560 -30,580 -28,690','40,560 0,580 -10,620'],1.5).fl('mantel','40,580! 104,576! 108,644! 42,648!',2.3).fl('mantel','37,570! 105,566! 106,586! 38,590!',2.3).k('knopf',72,579,4,1.6)
    haltung(T,steht,sitzt); s_top(T,'f','kleid')
    for r_ in range(5): T.k('punkt',76+(r_%2)*8,392+r_*34,4,0)
    T.fl('mantel','104,336! 92,366 88,420 88,480 82,552! 110,566 156,566 192,554! 187,508 189,470 186,440 188,408 191,380 188,350 176,324 160,306! 146,320 126,328!').sch('mantel_s',S_SCH['f']); T.fl('mantel','96,330! 122,312 158,288! 172,298 178,316! 150,334 122,352 104,400! 90,376 90,350',2.4)
def s_lockenturm(t,m):
    t.fl('loeffel',m('148,110! 194,46! 188,42! 140,106!'),2.2).k('loeffel',*m('198,34')[0][:2],12,2.6,17).fl('metall',m('100,100! 70,36! 64,40! 92,104!'),2.2).fl('griff',m('73,38! 54,6! 43,12! 60,46!'),2.6)
    t.fl('haar',m('72,196! 64,176 72,156 68,136 80,120 78,100 92,84 98,62 120,50 144,56 156,74 170,90 172,112 184,130 182,154 192,176 188,204 180,234 160,258! 150,240 154,222! 134,212 126,200! 106,190 88,194'),2.9).sch('haar_s',(m('170,90 172,112 184,130 182,154 192,176 188,204 180,234 161,256'),11))
    for x,y,a,b_ in((96,172,24,19),(150,178,26,21),(172,214,17,22),(122,162,20,18),(98,136,21,18),(146,138,25,20),(120,108,24,20),(150,100,17,16),(122,72,20,17)):
        x,y,_=m([(x,y,0)])[0]; t.k('haar',x,y,a,2.5,b_).ls([[(x+a*k*math.cos(w),y+b_*k*math.sin(w),0) for w,k in ((.6+i*.75,.74-i*.075) for i in range(9))]],1.7)
    s_ohr(t,m); x,y,_=m('143,254')[0]; ringe(t,'gold',x,y,11,14,4.2)
def direktorin_falten(t,m): t.f('lidton',m('74,212! 78,205 86,203 95,207 101,215! 92,209 84,208.5 78,211')).k('linie',*m('88,250')[0][:2],2.2,0).ls([m(q) for q in('96,234 106,244 104,258','92,230 100,232')],1.4)
def t_direktorin(T):
    s_top(T,'f',saum_=584); T.s('streif',['150,316 146,380 144,480 148,560','159,310 155,380 153,480 157,560'],4); s_falten(T,'f')
    T.fl('shirt','92,334! 104,330! 92,372 82,420! 70,410 76,366',2).l('84,414 76,480 74,584',4.4).s('metall',['84,414 76,480 74,584'],2)
    haltung(T,lambda t:None,lambda t:t.f('hose','120,580! 193,580! 194,606 184,626 160,638 120,638!').l('193,586 194,606 184,626 160,638 128,638',2.8))
    T.fl('top','60,562! 100,576 150,576 191,560! 192,586! 150,602 100,602 59,588!',2.3).ls([f'{x},{568+min(8,(x-58)*.2,(192-x)*.2):.0f} {x},{590+min(8,(x-58)*.2,(192-x)*.2):.0f}' for x in range(70,188,11)],1.2)
    T.fl('top','92,342! 94,318 104,302! 122,304 142,294 156,284! 170,294 177,314! 150,332 118,348 98,398! 86,380',2.4).s('streif',['108,344 98,366 95,386'],3.4)
    q='112,336 90,366 72,404'; T.l(q,7.5).s('gold',[q],4.6); T.fl('gold','60,402! 82,404! 84,426 76,440 64,438 58,424!',2.6).l('66,438 64,458',6).l('75,440 74,460',6).s('metall',['66,438 64,457','75,440 74,459'],3)
def t_feuerwehr(T): s_top(T,'f',saum_=612); s_quer(T,'f',446); s_quer(T,'f',560); T.fl('top','104,500! 146,500! 148,546! 106,548!',2.2).ls(['82,352 78,430 80,620'],1.3); s_kragen(T,'f',dy=2)
def s_mansch(art,farbe='top',streif=False,linie=True):
    c,w=dict(m=((127,558),18.5),f=((127,553),16.5),b=((128,574),26))[art]
    def z(t):
        q=lambda s,c_=c:pts(gedreht(s,15.6,(0,0),*c_))
        if streif: t.fl('leucht',q('-17.5,-9! 0,-6 17.5,-9! 17.5,9! 0,12 -17.5,9!',(138,518)),2).f('silber',q('-16.4,-3.4! 0,-.4 16.4,-3.4! 16.4,3.4! 0,6.4 -16.4,3.4!',(138,518)))
        t.fl(farbe,q(f'{-w},-9! 0,-5 {w},-9! {w},8! 0,13 {-w},8!'),2.4)
        if linie: t.ls([q(f'{-w},2 0,6 {w},2')],1.3)
    return z
G_ECK=[('70,209! 95,208! 95,222 90,228 76,228 71,222',True),('95,213 116,208 136,207',False)]
G_RUND=[(' '.join(f'{83+13*c:.1f},{218+12.5*s:.1f}' for c,s in((1,0),(.7,.7),(0,1),(-.7,.7),(-1,0),(-.7,-.7),(0,-1),(.7,-.7))),True),('96,216 116,211 136,208',False)]
seite('buergermeister','b',s_kranz,t_buergermeister,nase=4,brauenfarbe='haar',manschette=s_mansch('b','hemd',linie=False),wange=True)
seite('sparkassenleitung','f',s_bob(278,182,'gold'),t_sparkasse,lippen=True,manschette=s_mansch('f'))
seite('handwerkerin','f',s_bandana,t_latz('f',pouch=True),nase=1,lippen=True)
seite('lehrer','m',s_krause(),t_sakko('m',588,'weste'),nase=1,bart=(-11,True),brauenfarbe='haar',manschette=s_mansch('m'),gestell=('brille',G_ECK))
seite('altenpfleger','m',s_glatze,t_kasack,nase=1,bart=(-8,True))
seite('oma','f',s_kamm,t_oma,nase=5,lippen=True,brauenfarbe='haar',manschette=s_mansch('f'))
G_LUPE=[(' '.join(f'{84+a_*18:.1f},{217+b_*17.5:.1f}' for a_,b_ in((1,0),(.7,.7),(0,1),(-.7,.7),(-1,0),(-.7,-.7),(0,-1),(.7,-.7))),True),('102,214 118,210 136,208',False)]
G_KATZE=[('70,209! 82,205 98,200! 97,216 90,226 78,227 71,220!',True),('98,206 116,206 136,207',False)]
seite('tierforscherin','f',s_lockenwolke,t_forscherin,nase=2,lippen=True,brauenfarbe='haar_s',manschette=s_mansch('f'),gestell=('brille',G_LUPE))
seite('direktorin','f',s_lockenturm,t_direktorin,nase=3,lippen=True,brauenfarbe='haar_s',manschette=s_mansch('f'),gestell=('brille2',G_KATZE))
seite('baecker','b',s_baeckermuetze,t_schuerze(True),nase=5,bart=(0,False),brauenfarbe='haar',wange=True)
seite('wirtin','b',s_dutt('138,148! 140,124 162,112 186,120 194,142 180,162 160,164!'),t_schuerze(False),nase=1,lippen=True,brauenfarbe='haar_s',wange=True)
seite('baeuerin','f',s_strohhut,t_wams,nase=1,lippen=True,brauenfarbe='haar_s')
seite('bauer','m',s_kappe,t_latz('m',karo_=True),nase=4,bart=(-30,True),brauenfarbe='haar',wange=True)
seite('polizist-1','m',s_schirmmuetze(k=.6,dy=-20,bart=s_zwirbel),t_uniform('m'),nase=6,brauenfarbe='haar',manschette=s_mansch('m'))
seite('polizist-2','m',s_schirmmuetze(k=1.06,dy=-2),t_uniform('m'),nase=9,brauenfarbe='haar',manschette=s_mansch('m'))
seite('polizistin','f',s_schirmmuetze(True),t_uniform('f'),lippen=True,manschette=s_mansch('f'))
seite('feuerwehrfrau','f',s_feuerhelm,t_feuerwehr,lippen=True,manschette=s_mansch('f',streif=True))
seite('sanitaeter','m',s_kurz,t_rettung('m'),nase=2,manschette=s_mansch('m',streif=True))
seite('sanitaeterin','f',s_schwanz,t_rettung('f'),lippen=True,manschette=s_mansch('f',streif=True))
seite('steinbrucharbeiter','m',s_helm,t_weste,nase=3,brauenfarbe='haar',manschette=s_mansch('m'))
seite('buerger-1','m',s_glatze,t_pulli('m','hemd'),nase=1,brauenfarbe='haar',manschette=s_mansch('m'))
seite('buerger-2','f',s_bob(338,196),t_mantel,lippen=True,manschette=s_mansch('f'))
seite('buerger-3','f',s_kopftuch,t_pulli('f','kopftuch',False,5),lippen=True,manschette=s_mansch('f'))
seite('buerger-4','b',s_schieber,t_pulli('b','top',False,5),nase=4,brauenfarbe='haar',manschette=s_mansch('b'))
seite('buerger-5','m',s_krause(30,True),t_kapuze,nase=3,manschette=s_mansch('m'))
seite('buerger-6','f',s_grau,t_pulli('f','hemd',False,5),nase=1,lippen=True,brauenfarbe='haar_s',manschette=s_mansch('f'))

# ================================================================ Koerperbau: jede Person hat ihren eigenen
from statur import statur
statur('buergermeister',schulter=.94,brust=1.12,bauch=1.4,huefte=1.3,arm=.98,bein=1.04,mitte=82,kopf=80,abstand=14,hand=.92,seite=dict(huefte=.9,bein=.92))
statur('sparkassenleitung',schulter=1.02,brust=1.02,bauch=.94,huefte=.96,arm=.94,bein=.88,mitte=-18)
statur('baecker',schulter=.8,brust=.84,bauch=1.02,huefte=.94,arm=.84,bein=.84,mitte=12,hand=.88)
statur('handwerkerin',schulter=1.22,brust=1.16,bauch=1.1,huefte=1.06,arm=1.34,bein=1.12,hand=1.1)
statur('lehrer',schulter=.7,brust=.68,bauch=.7,huefte=.78,arm=.62,bein=.68,mitte=-24,hand=.84)
statur('altenpfleger',schulter=.74,brust=.75,bauch=.84,huefte=.88,arm=.68,bein=.82,mitte=10,hand=.82)
statur('oma',schulter=.92,brust=.82,bauch=.78,huefte=.84,arm=.74,bein=.72,mitte=-26,kopf=-12,hand=1.02)
statur('tierforscherin',schulter=1.06,brust=1.22,bauch=1.42,huefte=1.36,arm=1.2,bein=1.1,mitte=86,kopf=92,hand=.96)
statur('direktorin',schulter=1.26,brust=1.4,bauch=1.56,huefte=1.46,arm=1.6,bein=1.5,knie=1.7,saum=1.7,hosenlang=40,mitte=18,kopf=22,hand=1.12,abstand=8,seite=dict(huefte=1.3,bein=1.22,knie=1.4,saum=1.5))
statur('baeuerin',schulter=1.2,brust=1.26,bauch=1.32,huefte=1.26,arm=1.32,bein=1.24,mitte=6,hand=1.08)
statur('bauer',schulter=.86,brust=1.02,bauch=1.42,huefte=1.2,arm=.86,bein=.92,mitte=12,abstand=24,hand=.9)
statur('wirtin',schulter=.76,brust=.86,bauch=.9,huefte=.98,arm=.78,bein=.9,mitte=10,hand=.84)
statur('polizist-1',schulter=1.12,brust=1.42,bauch=1.86,huefte=1.6,arm=1.3,bein=1.34,mitte=104,kopf=120,abstand=16,hand=1,seite=dict(huefte=1.4,bein=1.16))
statur('polizistin',schulter=1.16,brust=1.18,bauch=1.24,huefte=1.24,arm=1.2,bein=1.24)
statur('polizist-2',schulter=.66,brust=.6,bauch=.58,huefte=.68,arm=.78,bein=.58,mitte=-64,kopf=-92,hand=.94,seite=dict(huefte=.78,bein=.86,knie=.9))
statur('feuerwehrfrau',schulter=1.18,brust=1.1,bauch=.98,huefte=.98,arm=1.18,bein=1,mitte=-10,hand=1.06)
statur('sanitaeter',schulter=.82,brust=.82,bauch=.88,huefte=.92,arm=.78,bein=.86,hand=.88)
statur('sanitaeterin',schulter=1.18,brust=1.18,bauch=1.18,huefte=1.18,arm=1.3,bein=1.22,mitte=18)
statur('steinbrucharbeiter',schulter=1.02,brust=1.04,bauch=1.06,huefte=1.04,arm=1.14,bein=1.1,mitte=20,abstand=6)
statur('buerger-1',schulter=.76,brust=.86,bauch=1.18,huefte=1.02,arm=.72,bein=.84,abstand=16,hand=.84)
statur('buerger-2',schulter=.92,brust=.86,bauch=.84,huefte=.84,arm=.78,bein=.72,mitte=-28)
statur('buerger-3',schulter=1.08,brust=1.2,bauch=1.32,huefte=1.34,arm=1.2,bein=1.3,mitte=8)
statur('buerger-4',schulter=.68,brust=.7,bauch=.78,huefte=.76,arm=.66,bein=.68,mitte=10,hand=.78)
statur('buerger-5',schulter=.74,brust=.7,bauch=.7,huefte=.78,arm=.66,bein=.74,mitte=-20,hand=.88)
statur('buerger-6',schulter=.9,brust=.94,bauch=1.06,huefte=1.08,arm=.86,bein=.96)

# ================================================================ Hautmerkmale und eigener Stil
def flecken(farbe,*q): return lambda t:[t.f(farbe,p) for p in q]
SEITMAL={} # wie MERKMAL, im Raster der Seitenansicht: f(t,m)
def zusatz(fig,f,sicht='vorn'):
    """zeichnet auf der fertigen Kleidung weiter"""
    v=K[fig][sicht]; alt=v['extra']; v['extra']=lambda T:(alt(T),f(T))
def farben(fig,**f): PAL[fig].update(f)
farben('buerger-5',hell='#D9AE8A'); MERKMAL['buerger-5']=flecken('hell','-38,238! -30,242 -22,256 -26,268 -34,262! -38,250','8,284 20,280 26,286 14,297! 2,297!','26,212 34,214 37,226 30,228 24,220') # Vitiligo
farben('buerger-1',mal='#B4705A'); MERKMAL['buerger-1']=flecken('mal','22,252 32,248 36,256 33,268 25,272 20,262') # Feuermal
MERKMAL['buerger-2']=lambda t:t.k('linie',14,268,1.7,0) # Leberfleck
farben('buerger-4',alter='#9A84B8'); MERKMAL['buerger-4']=lambda t:[t.k('alter',x,y,r,0,r*.8) for x,y,r in((-36,284,3.4),(-30,292,2.2),(40,280,2.8),(36,288,2),(-41,262,2))]
def hoergeraet(t): t.fl('silber','44,222! 52,218 57,226 55,240 50,238! 50,228 45,228!',1.8).l('50,238 47,246',2)
farben('buerger-6',silber='#E9E4D8',kette1='#E9B628',kette2='#E42441'); MERKMAL['buerger-6']=hoergeraet
def narbe(t): t.l('-27,217 -21,232',2.2).s('hell',['-27,217 -21,232'],1.4)
farben('handwerkerin',hell='#EBC3A0'); MERKMAL['handwerkerin']=narbe
def sommersprossen(*o): return lambda t:[t.k('haut_s',x,y,1.5,0) for x,y in o]
MERKMAL['sanitaeterin']=sommersprossen((-26,252),(-20,257),(-13,253),(-24,261),(26,251),(20,256),(31,257),(25,262),(2,240),(-4,246),(8,245))
def streifen_pulli(T):
    for y,b in((420,90),(456,87),(492,86)): T.s('streif',[f'{-b},{y} 0,{y+9} {b},{y}'],9)
farben('buerger-1',streif='#E9B628'); zusatz('buerger-1',streifen_pulli); zusatz('buerger-1',streifen_pulli,'hinten')
def schal(T):
    T.fl('schal','-38,306! -18,322 18,322 38,306! 48,326 24,350 0,356 -24,350 -48,326!',2.4).fl('schal','6,346! 30,340! 34,452! 12,458!',2.4).ls(['14,452 13,466','20,450 20,466','27,449 28,464'],1.6).s('schal2',['8,372 31,368','9,392 32,388','10,428 33,424'],4)
farben('buerger-2',schal='#8300E9',schal2='#E9B628'); zusatz('buerger-2',schal)
def tuchmuster(t):
    for x,y in((-44,190),(-28,164),(6,158),(38,168),(54,200),(50,240),(38,290),(-48,232),(-40,282),(0,306)): t.k('muster',x,y,3.4,0)
farben('buerger-3',muster='#E9B628'); MERKMAL['buerger-3']=tuchmuster
def kette_(T):
    for i in range(-5,6): T.k('kette1' if i%2 else 'kette2',i*9.5,392-abs(i)**1.7*3,6.4,1.6)
zusatz('buerger-6',kette_)
def weste4(T): T.fl('schal','-46,322! -16,344 16,344 46,322! 58,340 26,366 0,370 -26,366 -58,340!',2.4).fl('schal','-20,362! 6,364! 2,430! -28,426!',2.4).ls(['-26,410 2,414','-24,392 4,396','-34,340 -8,358','34,340 8,358'],1.5)
farben('buerger-4',schal='#C42A40'); zusatz('buerger-4',weste4)

# ================================================================ Feuerwehrmann: Jacke wie die Kollegin, Schnauzbart
PAL['feuerwehrmann']={**PAL['feuerwehrfrau'],'haut':'#C98AD0','haut_s':'#9A62A6','haar':'#5A2E1E','haar_s':'#40200F','iris':'#4E6B3A','lippen':'#8A3E6E'}
def helm_vorn(t):
    t.fl('helm','-50,232! -54,250 -46,262! -42,240 -40,214!',2.4).fl('helm','52,232! 56,250 48,262! 44,240 42,214!',2.4)
    t.fl('helm','-55,212! -56,180 -44,152 -22,137 2,133 26,137 47,152 58,180 57,212! 58,222! 30,212 2,209 -28,212 -56,222!').sch('helm_s',('26,137 47,152 58,180 57,212',13))
    t.fl('helm','-7,134! 2,128 12,134! 13,170 11,196! -7,196! -9,170',2.2)
    t.fl('visier','-46,196! -24,186 2,183 28,186 48,196! 46,176 28,166 2,163 -24,166 -44,176',2.2).s('weiss',['-34,184 -20,176 -4,173'],2.4)
    for f in beidseits: t.k('metall',f('50,204')[0][0],204,4.5,1.6)
    t.fl('leucht','-56,221! -28,211 2,208 30,211 58,221! 58,212! 30,202 2,199 -28,202 -55,212!',2)
def feuerwehrmann_basis(t):
    schaedel(t,41,302,25,ohren=False); t.f('haar','-42,204! 43,204! 42,244! 38,222 -37,222 -41,244!'); helm_vorn(t)
def schnauzer(t):
    knollennase(3,262,10,20)(t); t.fl('haar','3,266! 14,263 26,270 33,284! 24,284 12,279 3,276 -7,279 -18,284 -28,284! -21,270 -9,263',2.2).ls(['8,269 18,274 26,281','-3,269 -13,274 -21,281'],1.2)
gesicht('feuerwehrmann',feuerwehrmann_basis,schnauzer,kinn=302,y=240,mund=(3,287,11),davor=riemen,brauen=A(rechts=(-32,-8,228.5,5),links=(36,12,228,5)),brauenfarbe='haar')
K['feuerwehrmann']=copy.deepcopy(K['feuerwehrfrau'])
def kurzhaar_helm(t): HINTEN['feuerwehrfrau'](t)
statur('feuerwehrmann',schulter=1.3,brust=1.3,bauch=1.42,huefte=1.24,arm=1.3,bein=1.2,mitte=14,abstand=12,hand=1.15)

# ================================================================ Foersterin: Outdoorjacke, Muetze, langes Haar; kleine Anstecknadel in Hellblau, Rosa und Weiss
palette('foersterin',dict(muetze=.76,fleece=.8),haut='#D9A47E',haar='#8A3E1E',iris='#3E6B5A',lippen='#A84A44',top='#4E5B34',hose='#6A5A44',muetze='#D9622B',fleece='#E9B628',blau='#7CCBEE',rosa='#F2A9BC',stiefel='#4A3020',knopf='#2A2A22')
def foersterin_extra(T):
    T.fl('fleece','-40,306! 0,330 40,306! 46,360 40,600! -40,600! -46,360',2).ls(['0,340 0,596'],1.6)
    T.fl('fleece','-42,300! -20,318 20,318 42,300! 48,322 24,344 0,348 -24,344 -48,322!',2.3)
    for g_ in (spiegel,gleich):
        T.fl('top',g_('40,310! 60,320 '+F_SEITE+'94,618! 54,630 14,630! 14,500 20,400')).sch('top_s',(g_(SCH['f'][0]),10 if g_ is gleich else -10))
        T.fl('top',g_('32,402! 72,397! 73,440! 34,445!'),2).fl('top',g_('30,394! 74,389! 74,408! 32,413!'),2).fl('top',g_('34,528! 84,520! 88,578! 38,586!'),2).fl('top',g_('32,520! 85,512! 87,532! 34,540!'),2)
        T.fl('top',g_('40,304! 56,310 72,328! 58,356 24,392! 26,350'),2.3)
    # Nadel am Revers
    x,y=42,352
    for i,f_ in enumerate(('blau','rosa','weiss','rosa','blau')): T.f(f_,f'{x-8},{y+i*3.2:.1f}! {x+8},{y+i*3.2:.1f}! {x+8},{y+(i+1)*3.2:.1f}! {x-8},{y+(i+1)*3.2:.1f}!')
    T.l(f'{x-8},{y}! {x+8},{y}! {x+8},{y+16}! {x-8},{y+16}!',1.8,True)
def foersterin_basis(t):
    t.fl('haar','-34,190! -56,214 -58,250 -66,280 -58,312 -64,338 -46,350! -32,340 -38,250! 42,250! 38,340 50,350! 66,336 60,310 68,278 60,248 58,214 38,190!').ls(['-50,226 -50,260 -56,290 -50,330','-40,250 -42,290 -38,336','52,226 54,260 58,290 54,330','44,250 46,290 42,336'],1.4)
    schaedel(t,40,298,23,ohren=False)
    t.fl('haar','-41,248! -44,216 -36,192! -4,190! -6,208 -18,222 -34,232',2.2).fl('haar','43,248! 46,216 40,192! -6,190! -4,204 16,212 34,226',2.2)
    t.fl('muetze','-46,204! -50,176 -34,150 -6,138 14,138 40,150 54,176 50,204! 2,196').sch('muetze_s',('40,150 54,176 50,202',9)).fl('muetze','-49,208! -20,196 24,196 53,208! 53,190! 24,178 -20,178 -49,190!',2.4).ls([f'{x},{203-(1-abs(x-2)/52)*10:.0f} {x},{186-(1-abs(x-2)/52)*8:.0f}' for x in range(-38,48,10)],1.3)
gesicht('foersterin',foersterin_basis,schmale_nase(2,262,23,9),kinn=298,y=239,mund=(3,278,15),lippen=True,brauenfarbe='haar_s')
k=geruest('f',foersterin_extra); k['manschette']=buendchen('f','top',1.05,2); K['foersterin']=k
statur('foersterin',schulter=1.12,brust=1.04,bauch=1,huefte=1,arm=1.06,bein=.98,mitte=-16)

# ================================================================ Kinder
def kind(fig,**w): statur(fig,**{**dict(schulter=.9,brust=.94,bauch=1,huefte=.96,arm=.88,bein=.9,mitte=96,kopf=122,hals=11,hand=.86),**w})
def kindergesicht(name,basis,**d):
    gesicht(name,basis,lambda t:t.l('-3,257 -4,262 2,265 8,261',2.2),**{**dict(kinn=289,y=242,mund=(3,273,13),augen=A(rechts=(-17,242,11,8.4),links=(21,241.4,10.4,8.4)),iris=6,brauen=A(rechts=(-30,-9,223,3.6),links=(33,13,222.4,3.6))),**d})
def vulkan(T,x,y,s=1):
    q=lambda p:[(x+u*s,y+v*s,c) for u,v,c in pts(p)]
    T.fl('berg',q('-40,30! -26,4 -13,-20! -6,-16 0,-18 7,-15 13,-20! 26,4 40,30! 0,34'),2.2).f('lava',q('-11,-19! -4,-15 2,-17 11,-19! 12,-6 8,8! 4,-2 0,14! -4,0 -8,4! -12,-8')).f('lava',q('-4,-26 0,-40 5,-27 0,-22')).k('lava',x-12*s,y-32*s,3*s,0).k('lava',x+13*s,y-36*s,3.4*s,0)
palette('kind-1',dict(latz=.76),haut='#EBC29A',haar='#211C1E',iris='#3A2A1E',lippen='#B8605A',top='#F3EEE2',streif='#E42441',hose='#E9B628',latz='#E9B628',stiefel='#E42441')
def kind1_extra(T):
    for y in(372,398,424,450): T.s('streif',[f'{-70-(424-y if y<424 else y-424)*.1:.0f},{y} 0,{y+7} {70+(424-y if y<424 else y-424)*.1:.0f},{y}'],8)
    T.fl('top','0,346! 20,340 36,326 42,308! 52,314! 46,336 28,354 0,360! -28,354 -46,336 -52,314! -42,308! -36,326 -20,340',2.3)
    T.fl('latz','-42,420! 0,426 42,420! 50,470 80,500! 90,556! 60,574 0,580 -60,574 -90,556! -80,500! -50,470').sch('latz_s',('50,470 80,500 90,555',9))
    for f in beidseits: T.fl('latz',f('28,428! 43,426! 58,326! 46,320!'),2.3).k('metall',f('35,434')[0][0],434,5,1.5)
    T.fl('latz','-24,450! 24,450! 24,490 0,498 -24,490!',2.2)
def kind1_basis(t):
    t.fl('haar','-30,170! -50,190 -55,230 -54,280 -56,322! -40,330 -27,322! -27,262! 27,262! 27,322! 40,330 56,322! 55,280 56,230 51,190 32,170!',2.8).ls(['-46,220 -47,270 -46,318','47,220 48,270 47,318'],1.4)
    schaedel(t,42,289,24,240,oben=184,ohren=False)
    t.fl('haar','-18,168! -24,190 -36,212 -41,244 -43,300! -54,300 -55,240 -51,196 -36,168 -8,155 22,157 45,174 54,204 56,244 55,300! 44,300 42,246 38,222! 20,212 -4,192 -18,168!').sch('haar_s',('45,174 54,204 56,244 55,298',7)).ls(['-14,166 8,184 40,206','-10,162 18,172 47,204','-22,172 -38,194 -47,232'],1.3)
    t.fl('streif','30,196! 47,206! 44,213! 27,203!',1.8)
kindergesicht('kind-1',kind1_basis,brauenfarbe='haar')
k=geruest('f',kind1_extra); k['schuhart']='gummi'; k['manschette']=buendchen('f','top',1.05,2); K['kind-1']=k; kind('kind-1')
palette('kind-2',dict(berg=.8),haut='#D29A6C',haar='#36241E',iris='#4A3020',lippen='#A85A4C',top='#3E8E5A',hose='#3C5F88',berg='#33404A',lava='#F08A24',stiefel='#E9E4D8')
def kind2_extra(T): pulli(T,'f'); vulkan(T,0,456,1.15)
def kind2_basis(t):
    schaedel(t,42,289,24,240)
    t.fl('haar','-43,236! -52,214 -54,184 -42,162! -34,164 -22,150 -8,148! 2,156 18,146 34,154! 42,164 56,174 55,198! 54,216 46,236! 43,216 36,206! 26,216 12,216 6,204! -2,216 -16,216 -20,204! -28,214 -36,214 -40,212!').sch('haar_s',('42,164 56,174 55,198 46,234',8)).ls(['-40,180 -30,170 -18,176 -6,168','-46,200 -36,188 -24,194 -12,184','4,172 16,164 28,172 40,168','2,192 14,182 28,190 44,184'],1.4)
def zahnluecke(t): pass
kindergesicht('kind-2',kind2_basis)
k=geruest('f',kind2_extra); k['manschette']=buendchen('f','top',1.05,-2); K['kind-2']=k; kind('kind-2',schulter=.86,brust=.86,bauch=.88,huefte=.86,arm=.76,bein=.78,mitte=90,kopf=112)

# ================================================================ Crew: fuenf Kids zwischen 10 und 16, alles drei Nummern zu weit
def crew(name,extra,basis,lang_=True,koerper={},kopf_={},schuh=('#F3F0E8','#E9E4D8')):
    P=PAL[name]; P.pop('stiefel',None); P.update(schuh1=schuh[0],schuh2=schuh[1],schuh3=schuh[1],kappe='#FFFFFF',kappe_s='#CFC8BC',schuh1_s=dunkler(schuh[0],.76),schuh2_s=dunkler(schuh[1],.76),schuh3_s=dunkler(schuh[1],.76),sohle='#D8D0C0',sohle_s='#B4AC9C')
    k=geruest('f',extra,lang_); k.pop('stiefel',None); k['stiefel']=K['fotofigur']['stiefel']; k['schuhart']='chuck'; k['vorn']['schenkellinien']=['26,676 48,690 72,684','74,708 60,722 40,722']
    k['schatten'].update(ober=[],unter=[]); k['armlinien']=dict(ober=['100,440 108,445 116,443'],unter=['98,500 106,508 118,508'])
    if lang_: k['manschette']=buendchen('f','top',1,-2)
    K[name]=k
    statur(name,**{**dict(schulter=1.16,brust=1.5,bauch=1.6,huefte=1.44,arm=1.7,bein=1.28,knie=2.2,saum=3.2,hosenlang=98,schuh=1.18,abstand=26,mitte=26,kopf=30,hand=.95,vor=20,seite=dict(bein=1.34,knie=1.7,saum=2.7)),**koerper})
    gesicht(name,basis,**{**dict(nase=schmale_nase(2,259,18,7.5),kinn=291,y=239,mund=(3,275,13),lid=.3,schief=1,iris=5,blick=(2,.6),brauen=A(rechts=(-31,-8,226,4),links=(34,12,219,4))),**kopf_})
def weit(T,saum_=650,f='top',w=88):
    """riesiges Oberteil mit tief sitzender Schulter"""
    r=f'40,306! 62,312 90,322 106,346! 96,376 {w-6},410 {w-2},500 {w+4},{saum_-12}! {w*.55:.0f},{saum_+2} 0,{saum_+5}'; T.fl(f,pts('0,340! ')+pts(r)+[(-x,y,c) for x,y,c in reversed(pts(r)[:-1])]).sch(f+'_s',(f'{w-6},412 {w-2},500 {w+4},{saum_-14}',10))
    T.ls([f'{w-14},470 {w-34},486 {w-46},512',f'{-w+14},480 {-w+34},494 {-w+44},520',f'{w-12},560 {w-40},572 {w-56},570',f'-40,{saum_-56} -14,{saum_-44} 14,{saum_-48}'],1.5)
def kapuze(T,offen=True):
    for f in beidseits: T.fl('top',f('26,302! 50,306 74,326! 70,352 46,376 12,392 0,398! 0,372! 14,358 26,336'),2.4)
    for x in(-11,11): T.l(f'{x},386 {x*1.3},436',4.8).s('schnur',[f'{x},386 {x*1.3},436'],2.6)
def bauchtasche(T,y=540): T.fl('top',f'-46,{y}! 46,{y}! 62,{y+66}! 0,{y+72} -62,{y+66}!',2.2)
def bund(T,y,b): T.ls([f'{-b},{y-16} 0,{y-6} {b},{y-16}'],1.6).ls([f'{x},{y-8-abs(x)*.05:.0f} {x},{y+4-abs(x)*.05:.0f}' for x in range(-b+8,b-4,10)],1.2)
# 1, 15 Jahre: Kapuzenpullover mit Vulkan, Strickmuetze, zwei gefaerbte Straehnen
palette('crew-1',dict(muetze=.74,berg=.8),haut='#F2A0B8',haar='#17131A',iris='#4E3A6B',lippen='#8E2F5A',top='#26222E',hose='#7FA3C4',muetze='#E9B628',straehne='#8300E9',berg='#5A5666',lava='#E42441',schnur='#F3F0E8',haar_h='#F3F0E8')
def crew1_extra(T): weit(T); vulkan(T,0,496,1.05); bauchtasche(T,556); kapuze(T); bund(T,648,86)
def crew1_basis(t):
    t.fl('haar','-34,190! -52,214 -54,262 -56,320 -52,362! -32,366! -36,240! 40,240! 36,366! 56,362! 60,320 58,262 56,214 38,190!').ls(['-44,240 -46,300 -42,358','48,240 50,300 46,358'],1.4)
    schaedel(t,39,291,20,ohren=False); t.fl('straehne','-41,204! -26,204! -32,240 -36,300 -34,352! -48,350! -48,300 -44,240',2.2).fl('straehne','43,204! 28,204! 34,240 38,300 36,352! 52,350! 52,300 46,240',2.2)
    t.fl('muetze','-48,214! -54,180 -40,148 -8,132 14,132 44,148 58,180 52,214! 2,206').sch('muetze_s',('44,148 58,180 52,212',9)).fl('muetze','-52,220! -20,208 24,208 56,220! 56,198! 24,186 -20,186 -52,198!',2.4).ls([f'{x},{214-(1-abs(x-2)/54)*8:.0f} {x},{196-(1-abs(x-2)/54)*8:.0f}' for x in range(-42,52,9)],1.2)
crew('crew-1',crew1_extra,crew1_basis,kopf_=A(lippen=True))
# 2, 16 Jahre: lang und duenn, T-Shirt bis fast zu den Knien, Mittelscheitel, Kopfhoerer
palette('crew-2',haut='#86CFA8',haar='#D9B25E',iris='#3E5A6B',lippen='#8E5A4A',top='#8300E9',hose='#3A3A42',schrift='#E9B628',stiel='#F3EEE2',hoerer='#F3F0E8',kissen='#E42441')
def crew2_extra(T):
    weit(T,690); T.fl('top','-38,306! 0,346 38,306! 46,318 0,362 -46,318!',2.3)
    # muerrischer Pilz
    T.fl('stiel','-17,486! 17,486! 21,520 13,534 0,537 -13,534 -21,520!',2.2).fl('schrift','-46,490! -46,462 -26,438 0,432 26,438 46,462 46,490! 24,497 0,499 -24,497',2.2)
    for x,y,q in((-26,468,6),(2,452,7),(28,472,5.5),(-6,480,4)): T.k('stiel',x,y,q,0)
    T.ls(['-13,507 -4,507','5,507 14,507'],2.4).l('-6,524 1,520 8,523',2)
    T.l('-44,330 -40,356 0,376 40,356 44,330',11).s('hoerer',['-44,330 -40,356 0,376 40,356 44,330'],6)
    for f in beidseits: T.fl('kissen',f('30,336! 52,328! 58,362! 38,372!'),2.3)
def crew2_basis(t):
    schaedel(t,37,297,16); t.f('haut','-34,214! 2,162! 38,214!').fl('haar','2,164! -16,152 -42,164 -56,192 -56,226 -48,250! -36,240 -26,220 -12,196 2,178! 16,196 30,220 40,240 52,250! 60,226 60,192 46,164 20,152').sch('haar_s',('46,164 60,192 60,226 53,247',8)).ls(['-6,170 -28,190 -42,232','-14,160 -40,182 -50,224','10,170 32,190 46,232','18,160 44,182 54,224'],1.4)
crew('crew-2',crew2_extra,crew2_basis,False,A(schulter=1.06,brust=1.3,bauch=1.44,huefte=1.24,arm=2,unterarm=.76,mitte=-20,kopf=0,hand=.9,abstand=34),A(kinn=297,mund=(3,280,13)),('#23222A','#23222A'))
# 3, 12 Jahre: klein, riesige Steppjacke, Kappe verkehrt herum, Zahnspange
palette('crew-3',dict(kappe_=.76),haut='#E0B086',haar='#211C1E',iris='#3A2A1E',lippen='#B4635A',top='#E9B628',hose='#5E6B3A',kappe_='#E42441',hemd='#F3F0E8')
def crew3_extra(T):
    T.fl('hemd','-34,308! 0,340 34,308! 30,640! -30,640!',2)
    for g_ in (spiegel,gleich):
        T.fl('top',g_('34,300! 62,308 92,320 107,346! 98,374 92,398 98,430 90,458! 100,490 92,518! 100,552 92,580! 96,610 88,636! 50,644 8,642! 10,500 16,380')).sch('top_s',(g_('92,560 95,580 92,632'),9 if g_ is gleich else -9))
        T.ls([g_(q) for q in('16,398 50,410 86,398','12,458 50,470 90,458','11,518 50,530 92,518','9,580 50,592 92,580')],2)
        T.fl('top',g_('28,296! 50,290 66,304 68,334! 44,356 14,364! 18,340'),2.4)
def crew3_basis(t):
    schaedel(t,42,290,24,240); t.f('haar','-43,204! 44,204! 43,236! 38,222 -37,222 -42,236!'); t.ls(['-43,206 -42,236','44,206 43,236'],2.2)
    t.fl('kappe_','-48,218! -54,184 -40,156 -8,144 14,144 44,156 58,184 52,218! 28,206 2,203 -24,206').sch('kappe__s',('44,156 58,184 52,215',9)).ls(['2,144 2,176','-28,152 -26,204','32,152 30,204'],1.4).fl('haar','-16,206! -12,184 2,176 16,184 20,206! 2,203',2.2).fl('kappe_','-20,208! 24,208! 24,198! -20,198!',2)
crew('crew-3',crew3_extra,crew3_basis,True,A(schulter=1.2,brust=1.6,bauch=1.7,huefte=1.5,arm=2,mitte=106,kopf=128,hosenlang=92,hand=.84,schuh=1.1),A(nase=lambda t:t.l('-3,257 -4,262 2,265 8,261',2.2),y=242,augen=A(rechts=(-17,242,10.8,7.4),links=(21,241.4,10.2,7.4)),mund=(3,274,14)),('#E42441','#F3F0E8'))
# 4, 14 Jahre: rund, Trikot mit Nummer, zwei Haarknoten, grosse Ohrringe
palette('crew-4',haut='#F0A04A',haar='#4A1E5A',iris='#4E6B3A',lippen='#A83A3A',top='#E42441',hose='#2E4A3A',streif='#F3F0E8',gold='#E9B628')
def crew4_extra(T):
    weit(T,676)
    for x in(-58,58): T.s('streif',[f'{x*.72:.0f},346 {x},430 {x*1.05:.0f},560 {x*1.08:.0f},664'],13)
    T.fl('streif','-38,306! 0,350 38,306! 46,318 0,366 -46,318!',2.3)
    T.fl('streif','-24,430! 26,430! 26,448! 4,540! -16,540! 6,450! -24,450!',2.4)
def crew4_basis(t):
    for f in beidseits: t.k('haar',f('36,152')[0][0],152,20,2.8).ls([f('26,146 36,140 46,148'),f('28,158 38,150 48,158')],1.4)
    schaedel(t,45,295,28,240,190); t.fl('haar','-46,238! -56,206 -48,176 -24,160 4,157 32,162 54,180 60,208 49,238! 44,212 28,200 2,196 -24,200 -40,212!').sch('haar_s',('32,162 54,180 60,208 50,234',8)).ls(['2,158 2,194','-30,170 -22,184 -20,198','36,172 28,186 26,198'],1.4)
    t.ls(['-41,204 -44,222','44,204 47,222'],1.6)
    for f in beidseits: x=f('51,268')[0][0]; t.roh(f'<ellipse fill="none" stroke="{t.pal["linie"]}" stroke-width="5.4" cx="{x}" cy="270" rx="10" ry="12"/><ellipse data-farbe="gold" fill="none" stroke="{t.pal["gold"]}" stroke-width="3" cx="{x}" cy="270" rx="10" ry="12"/>')
crew('crew-4',crew4_extra,crew4_basis,False,A(schulter=1.2,brust=1.6,bauch=1.78,huefte=1.6,bein=1.4,arm=2.1,unterarm=1.16,mitte=40,kopf=56),A(kinn=295,mund=(3,278,15),lippen=True),('#F3F0E8','#E9B628'))
# 5, 10 Jahre: juengstes Kind, Kapuze auf, runde Brille
palette('crew-5',haut='#A98FE0',haar='#E9E4D8',iris='#2C3E50',lippen='#6E4B8E',top='#4FA3A0',hose='#B5532E',schnur='#F3F0E8',rand_='#E42441')
def crew5_extra(T): weit(T,640); bauchtasche(T,540); bund(T,638,86); T.fl('top','-50,302! 50,302! 60,330 30,356 0,362 -30,356 -60,330!',2.4); [T.l(f'{x},352 {x*1.3},412',4.8).s('schnur',[f'{x},352 {x*1.3},412'],2.6) for x in(-14,14)]
def crew5_basis(t):
    t.fl('top','-46,308! -64,270 -66,220 -52,172 -20,146 6,142 34,148 58,172 70,218 68,270 50,308! 24,322 0,324 -24,322').sch('top_s',('58,172 70,218 68,270 52,304',10))
    t.fl('haut','-40,226! -42,248 -34,272 -18,287 3,291 24,287 38,272 45,248 43,226! 30,196 2,188 -28,196',2.6)
    t.fl('haar','-41,226! -34,202 -14,190 8,188 30,196 43,224! 34,222! 28,212! 20,226! 8,212! -4,228! -14,212! -26,226!',2.2).ls(['-54,220 -46,186 -22,166','-58,262 -50,290','58,262 52,290'],1.4)
crew('crew-5',crew5_extra,crew5_basis,True,A(schulter=1.1,brust=1.44,bauch=1.56,huefte=1.4,arm=1.8,mitte=112,kopf=138,hosenlang=90,hand=.82,schuh=1.06),A(nase=lambda t:t.l('-3,259 -4,264 2,267 8,263',2.2),y=245,augen=A(rechts=(-17,245,10.8,7.4),links=(21,244.4,10.2,7.4)),mund=(3,276,11),brauen=A(rechts=(-30,-9,233,3.4),links=(33,13,230,3.4)),davor=brille('rand_',245,17)),('#E9B628','#F3F0E8'))

# ================================================================ Rueckansichten der neuen Personen
def h_beanie(b,oben,rand,unten=None,breit=52,f='muetze'):
    """Strickmuetze von hinten, darunter langes oder kurzes Haar"""
    def z(t):
        if unten: langhaar(b,oben+10,unten,breit,4)(t)
        else: schopf(t,b,oben+30,272)
        r=pts(f'0,{oben} {b*.7:.1f},{oben+8} {b*1.24:.1f},{oben+40} {b*1.3:.1f},{rand}! {b*.6:.1f},{rand+6} 0,{rand+8}'); t.fl(f,r+[(-x,y,c) for x,y,c in reversed(r[:-1]) if x]).sch(f+'_s',(f'{b*.7:.1f},{oben+8} {b*1.24:.1f},{oben+40} {b*1.3:.1f},{rand-2}',9))
        w=b*1.34; t.fl(f,f'{-w},{rand-16}! 0,{rand-9} {w},{rand-16}! {w},{rand+4}! 0,{rand+12} {-w},{rand+4}!',2.4)
        return t.ls([f'{x},{rand-12+(1-abs(x)/w)*6:.0f} {x},{rand+6+(1-abs(x)/w)*5:.0f}' for x in range(-int(w)+8,int(w)-4,10)],1.3)
    return z
def feuerwehrmann_h(t):
    schopf(t,41,186,276,240); r=pts('0,136 28,140 48,156 57,184 57,222! 30,236 0,240'); t.fl('helm',r+[(-x,y,c) for x,y,c in reversed(r[:-1]) if x]).sch('helm_s',('28,140 48,156 57,184 57,220',12))
    t.fl('helm','-9,136! 9,136! 10,206! -10,206!',2.2).fl('leucht','-57,212! 0,226 57,212! 57,221! 0,235 -57,221!',2); return t
def kind1_h(t):
    langhaar(42,155,330,56,6)(t); return t.fl('streif','40,204! 54,212! 51,219! 38,211!',1.8)
def wellen_h(t):
    schopf(t,42,148,270,240); return t.ls(['-36,186 -24,176 -10,184 4,174 18,184 34,176','-44,212 -30,202 -16,212 0,202 16,212 30,202 44,212','-40,238 -26,228 -12,238 4,228 20,238 38,230','-26,260 -14,252 0,260 14,252 26,260'],1.4)
def crew2_h(t): schopf(t,39,152,262,240,weite=1.42); straehnchen(t,46,152,262); return t.l('-34,298 0,308 34,298',11).s('hoerer',['-34,298 0,308 34,298'],6)
def crew3_h(t):
    h_muetze(42,144,216,240,274,'kappe_')(t); t.fl('kappe_','-34,212! 0,220 34,212! 42,240 24,252 0,255 -24,252 -42,240!',2.4); return t.ls(['0,146 0,218','-26,154 -30,214','26,154 30,214'],1.4)
def crew4_h(t):
    for f in beidseits: t.k('haar',f('36,152')[0][0],152,20,2.8).ls([f('26,146 36,140 46,148')],1.4)
    schopf(t,45,158,274,240); return t.ls(['0,160 0,276','-8,200 -24,180 -36,166','8,200 24,180 36,166','-8,240 -30,226 -46,200','8,240 30,226 46,200'],1.4)
def crew5_h(t):
    r=pts('0,140 34,148 58,172 70,218 68,270 50,310! 24,324 0,326'); t.fl('top',r+[(-x,y,c) for x,y,c in reversed(r[:-1]) if x]).sch('top_s',('58,172 70,218 68,270 52,306',10)); return t.ls(['0,142 1,220 0,324','-40,300 -20,312 0,315 20,312 40,300'],1.5)
HINTEN.update({'feuerwehrmann':feuerwehrmann_h,'foersterin':h_beanie(40,138,200,342,56),'kind-1':kind1_h,'kind-2':wellen_h,'crew-1':h_beanie(39,132,212,362,50),'crew-2':crew2_h,'crew-3':crew3_h,'crew-4':crew4_h,'crew-5':crew5_h})
def h_foersterin(T): T.ls(['-84,396 0,408 84,396','-86,520 0,530 86,520','0,408 0,520'],1.5); T.fl('top','-34,520! 34,520! 34,540! -34,540!',2); hkragen(T,'f')
hinten('foersterin','f',h_foersterin,lang('f',618),ohne_taschen=True)
hinten('kind-1','f',lambda T:([T.s('streif',[f'-70,{y} 0,{y+7} 70,{y}'],8) for y in(372,398,424)],h_latz('f')(T),hkragen(T,'f')),ohne_taschen=True); hinten('kind-2','f',h_pulli('f'),ohne_taschen=True)
def h_weit(art,saum_=650,extra=None):
    def z(T):
        T.ls(['0,344 0,350'],1.5); T.ls(['-74,470 -50,486 -40,512','74,480 52,494 44,520','-60,572 -36,582 -14,580',f'40,{saum_-56} 16,{saum_-44} -10,{saum_-48}'],1.5)
        if extra: extra(T)
        if art=='kapuze': T.fl('top','-46,308! -26,300 26,300 46,308! 62,344 40,392 0,410 -40,392 -62,344',2.6).ls(['-40,322 -24,362 0,378 24,362 40,322'],1.6)
        elif art=='bund': hkragen(T,'f','streif' if 'streif' in T.pal else 'top')
    return z
def weitform(s_,w=88): return f'0,326 24,320 40,306! 62,312 90,322 106,346! 96,376 {w-6},410 {w-2},500 {w+4},{s_-12}! {w*.55:.0f},{s_+2} 0,{s_+5}!'
def h_nummer(T):
    for x in(-58,58): T.s('streif',[f'{x*.72:.0f},346 {x},430 {x*1.05:.0f},560 {x*1.08:.0f},664'],13)
    T.fl('streif','-24,410! 26,410! 26,430! 4,560! -18,560! 5,432! -24,432!',2.4)
def h_stepp(T): T.ls(['-88,398 0,412 88,398','-86,458 0,472 86,458','-86,518 0,532 86,518','-88,580 0,594 88,580'],2)
hinten('crew-1','f',h_weit('kapuze',650,lambda T:bund(T,648,86)),weitform(650),ohne_taschen=True); hinten('crew-2','f',h_weit('bund',690),weitform(690),ohne_taschen=True)
hinten('crew-3','f',lambda T:(h_stepp(T),hkragen(T,'f')),weitform(642),ohne_taschen=True); hinten('crew-4','f',h_weit('bund',676,h_nummer),weitform(676),ohne_taschen=True)
hinten('crew-5','f',h_weit('',640,lambda T:(bund(T,638,86),T.fl('top','-50,302! 50,302! 60,330 30,356 0,362 -30,356 -60,330!',2.4))),weitform(640),ohne_taschen=True)

# ================================================================ Seitenansichten der neuen Personen
def s_beanie(lang_=None,f='muetze',straehne=None):
    def z(t,m):
        if lang_: s_bob(*lang_)(t,m)
        else: s_kurz(t,m,linien=False)
        if straehne: t.fl(straehne,m('108,196! 122,196! 126,250 124,300 118,352! 106,350! 108,300 112,250'),2.2)
        t.fl(f,m('70,186! 64,160 82,136 124,126 164,134 188,160 192,196! 128,190')).sch(f+'_s',(m('164,134 188,160 192,194'),9)).fl(f,m('66,192! 66,172! 126,180 194,186! 194,208! 126,204'),2.4)
        t.ls([m(f'{x},{176+(x-66)*.09:.0f} {x},{189+(x-66)*.11:.0f}') for x in range(76,190,10)],1.3)
    return z
def s_helm_kurz(t,m):
    s_kurz(t,m,linien=False); t.l(m('128,226 122,250 104,272 88,281'),4.8).s('gurt_h',[m('128,226 122,250 104,272 88,281')],2.2)
    t.fl('helm',m('62,196! 58,166 78,136 122,120 166,130 194,162 200,204 196,236! 172,234 158,208! 110,198')).sch('helm_s',(m('166,130 194,162 200,204 196,234'),12)).fl('helm',m('74,140! 122,112 170,128! 192,158! 166,136 122,124 82,146!'),2.2)
    t.fl('visier',m('60,192! 56,176 64,160 76,152! 108,162 128,182! 120,196 92,192'),2.2).k('metall',*m('128,184')[0][:2],4.5,1.6).fl('leucht',m('60,204! 60,194! 112,197 160,208! 172,232! 164,234! 154,218 110,207'),2)
    t.fl('haar',m('58,248! 68,241 82,241 97,252! 90,262 78,257 66,257!'),2).ls([m('70,250 80,250 88,254')],1.2)
def s_glatt(t,m): # schulterlang und glatt, die Spange haelt den Scheitel
    t.fl('haar',m('74,200! 62,184 66,160 88,145 124,139 160,147 184,172 190,206 188,250 192,300 186,334! 164,342 138,336! 140,300 132,262 124,232! 116,214 108,200! 94,190 82,192')).sch('haar_s',(m('184,172 190,206 188,250 192,300 186,332'),9)).ls([m(q) for q in('84,186 96,166 128,154','112,196 128,176 156,170','134,206 148,250 150,330','156,196 166,250 168,334')],1.3).fl('streif',m('104,186! 122,178! 126,185! 108,194!'),1.8)
def s_wellen(t,m):
    s_kurz(t,m,'74,196! 62,186 64,168! 70,152 86,150! 96,138 114,142! 128,134 146,144! 164,146 174,164! 187,178 184,198! 186,218 176,232 168,246 156,254!',linien=False); t.ls([m(q) for q in('78,182 90,172 102,180 114,170','104,162 118,154 132,162 146,156','134,184 148,176 160,184 174,178','160,208 170,200 178,210')],1.4)
def s_vorhang(t,m):
    s_kurz(t,m,'70,232! 60,200 64,164 90,146 126,138 162,148 186,176 188,214 174,240 158,254!',linien=False); t.fl('haar',m('124,146! 102,156 96,182 104,206 104,232 112,252! 126,240 136,212 140,178!'),2.4).ls([m('122,160 110,184 116,214 114,238'),m('132,170 124,196 126,220')],1.4)
def s_kappe_h(t,m):
    s_kurz(t,m,linien=False); t.fl('kappe_',m('70,190! 66,162 84,142 122,134 162,142 184,166 188,200! 156,200 112,192')).sch('kappe__s',(m('162,142 184,166 188,198'),9)).ls([m('122,136 118,164 120,192'),m('148,140 154,170 156,198')],1.3)
    t.fl('kappe_',m('176,184! 198,190 216,204 224,222! 204,220 184,210 172,204!'),2.4)
def s_knoten(t,m):
    t.k('haar',*m('142,138')[0][:2],20,2.8).ls([m('130,134 140,128 152,134')],1.4); s_grau(t,m); x,y=m('144,248')[0][:2]; t.roh(f'<ellipse fill="none" stroke="{t.pal["linie"]}" stroke-width="5.4" cx="{x:.1f}" cy="{y:.1f}" rx="8" ry="12"/><ellipse data-farbe="gold" fill="none" stroke="{t.pal["gold"]}" stroke-width="3" cx="{x:.1f}" cy="{y:.1f}" rx="8" ry="12"/>')
def s_kapuzenkopf(t,m):
    t.fl('haar',m('70,206! 66,186 80,172 104,172! 108,196! 100,206! 94,196! 86,210! 80,198!'),2.2)
    t.fl('top',m('78,184! 76,160 94,142 130,136 166,146 192,176 198,216 192,256 186,296 160,312! 126,306 100,298 86,284! 104,270 116,248 116,220 104,194')).sch('top_s',(m('166,146 192,176 198,216 192,256 186,294'),10)).ls([m('96,166 122,158 154,168'),m('118,260 140,280 176,284')],1.4)
W_U='94,330! 78,350 68,380 62,440 60,520 58,'; W_R='198,440 194,384 184,338 158,304! 146,316 124,326 104,330!'
def s_weit(saum_=650,extra=None,kragen=True,ruecken=False):
    def z(T):
        T.fl('top',f'{W_U}{saum_-8}! 92,{saum_+3} 160,{saum_+4} 200,{saum_-10}! 200,520 {W_R}').sch('top_s',(f'184,338 194,384 198,440 200,520 199,{saum_-12}',10)); T.ls(['70,470 90,486 104,490','192,500 170,514 152,514',f'76,{saum_-60} 100,{saum_-48} 124,{saum_-50}'],1.4)
        if kragen=='zuerst': s_kragen(T,'f')
        if extra: extra(T)
        if kragen is True: s_kragen(T,'f','streif' if 'streif' in T.pal else 'top')
        if ruecken: T.fl('top','146,290! 172,294 196,314 204,342 190,362! 172,352 156,330!',2.6).ls(['166,302 184,318 190,346'],1.5).l('98,346 90,378 90,406',4.4).s('schnur',['98,346 90,378 90,406'],2.2)
    return z
def s_bund(y): return lambda T:T.ls([f'60,{y-18} 100,{y-8} 160,{y-7} 199,{y-19}'],1.5).ls([f'{x},{y-12+min(8,(x-58)*.16,(200-x)*.16):.0f} {x},{y+min(8,(x-58)*.1,(200-x)*.1):.0f}' for x in range(68,196,11)],1.2)
def t_foerst(T):
    s_top(T,'f','fleece'); T.fl('top','98,334! 86,356 80,384 78,440 80,500 74,616! 110,628 150,628 192,614! 187,508 189,470 186,440 188,408 191,380 188,350 176,324 160,306! 146,320 120,334!').sch('top_s',S_SCH['f']); s_falten(T,'f')
    T.fl('top','96,404! 128,406! 128,446! 96,444!',2).fl('top','94,396! 130,398! 130,413! 94,411!',2).fl('top','98,528! 146,528! 148,582! 100,584!',2).fl('top','96,520! 148,520! 148,538! 96,538!',2); s_kragen(T,'f')
def t_kind1(T):
    s_top(T,'f'); [T.s('streif',[f'72,{y} 110,{y+6} 150,{y+5} 186,{y-2}'],8) for y in(372,398,424,450,476)]
    T.fl('latz','70,424! 90,426 104,452 126,482 158,496 188,494! 188,552! 160,566 104,568 64,552! 65,500').sch('latz_s',('187,496 188,520 187,550',8)).fl('latz','70,428! 82,430! 122,326! 112,322!',2.3).fl('latz','182,496! 170,496! 146,324! 158,318!',2.3).k('metall',78,436,4,1.4); s_kragen(T,'f')
def t_stepp(T):
    T.fl('hemd','94,330! 70,360 60,440 60,640! 100,640! 120,340!',2); T.fl('top','104,326! 88,352 80,390! 74,420 80,452! 72,484 80,516! 74,548 80,580! 76,610 82,636! 120,648 160,648 196,634! 204,606 196,578! 206,546 196,516! 206,484 196,452! 204,418 192,388! 192,356 182,334 158,304! 146,316 124,326').sch('top_s',('186,340 198,420 200,484 200,546 197,630',9))
    T.ls(['80,390 120,402 160,400 192,388','80,452 120,464 160,462 196,452','80,516 120,528 160,526 196,516','80,580 120,592 160,590 196,578'],2); s_kragen(T,'f')
def neu_seite(fig,*a,**w):
    seite(fig,'f',*a,**w); f=F[fig]
    if fig.startswith('crew'): f['schaft']=False; f['armlinien']={k_:[] for k_ in f['armlinien']}; f['schatten']['oberarm']=[('top_s',)]; f['schatten']['unterarm']=[(f['schatten']['unterarm'][0][0],)]
neu_seite('feuerwehrmann',s_helm_kurz,t_feuerwehr,nase=4,brauenfarbe='haar',manschette=s_mansch('f',streif=True))
neu_seite('foersterin',s_beanie((332,196)),t_foerst,nase=1,lippen=True,brauenfarbe='haar_s',manschette=s_mansch('f'))
neu_seite('kind-1',s_glatt,t_kind1,nase=-3,brauenfarbe='haar',manschette=s_mansch('f')); neu_seite('kind-2',s_wellen,t_pulli('f'),nase=-3,manschette=s_mansch('f'))
neu_seite('crew-1',s_beanie((352,190),straehne='straehne'),s_weit(650,s_bund(648),ruecken=True),lippen=True,manschette=s_mansch('f'))
neu_seite('crew-2',s_vorhang,s_weit(690,lambda T:T.l('168,302 146,336 106,352',11).s('hoerer',['168,302 146,336 106,352'],6).fl('kissen','88,342 104,338 114,352 110,372 94,376 84,360',2.3),'zuerst'),nase=1)
neu_seite('crew-3',s_kappe_h,t_stepp,nase=-3,manschette=s_mansch('f')); neu_seite('crew-4',s_knoten,s_weit(676,lambda T:T.s('streif',['112,340 104,430 102,560 100,668'],12)),lippen=True)
neu_seite('crew-5',s_kapuzenkopf,s_weit(640,s_bund(638)),nase=-3,manschette=s_mansch('f'),gestell=('rand_',G_RUND[:1]))
# Hautmerkmale und Stil von der Seite
SEITMAL.update({'buerger-5':lambda t,m:t.f('hell',m('70,262! 82,260 92,268 88,277! 76,278!')).f('hell',m('112,214 122,212 126,226 118,238 110,230')),'buerger-1':lambda t,m:t.f('mal',m('98,226 110,224 116,236 110,248 100,246 95,236')),'buerger-2':lambda t,m:t.k('linie',*m('86,262')[0][:2],1.7,0),
 'buerger-4':lambda t,m:[t.k('alter',*m(q)[0][:2],2.6,0,2.1) for q in('110,240','116,228','104,250')],'sanitaeterin':lambda t,m:[t.k('haut_s',*m(q)[0][:2],1.5,0) for q in('88,232','95,236','90,240','100,231')],'polizist-2':lambda t,m:[t.k('haut_s',*m(q)[0][:2],1.4,0) for q in('88,232','95,236','90,240')]})
def oma_falten(t,m): # Lidschatten, Augenwinkel, Wange und Stirn von der Seite
    t.f('lidton',m('74,212! 78,205 86,203 95,207 101,215! 92,209 84,208.5 78,211')).ls([m(q) for q in('99,217 106,214 111,215','99,220 106,220 111,223','78,226 86,230 94,228','98,232 106,242 104,256','76,196 84,193 92,195')],1.4)
SEITMAL['oma']=oma_falten
SEITMAL['direktorin']=direktorin_falten
SEITMAL['tierforscherin']=forscherin_falten
def seitlich_dazu(fig,f): alt=getattr(rumpf,fig); setattr(rumpf,fig,lambda T:(alt(T),f(T)))
seitlich_dazu('buerger-1',lambda T:[T.s('streif',[f'{x0+6},{y} 106,{y+8} 154,{y+7} {x1-6},{y-2}'],9) for y,x0,x1 in((420,67,197),(456,69,193),(492,70,193))])
seitlich_dazu('buerger-2',lambda T:T.fl('schal','90,322! 120,322 146,308 162,296! 172,312! 150,334 116,350 88,348!',2.4).fl('schal','84,342! 102,346! 92,452! 74,448!',2.4).s('schal2',['82,372 98,375','80,400 96,403'],4))
seitlich_dazu('buerger-4',lambda T:T.fl('schal','82,334! 116,342 148,328 168,312! 178,328! 152,350 116,364 80,356!',2.4))
seitlich_dazu('buerger-6',lambda T:[T.k('kette1' if i%2 else 'kette2',x,y,6.2,1.6) for i,(x,y) in enumerate(((112,350),(100,362),(88,372),(78,378)))])
teamgesicht.anmelden(F)
