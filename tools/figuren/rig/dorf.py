"""Dorfbewohner: Masse, Kleidung, Farben und Koepfe. Aufbau wie in team.py (K, PAL) und koepfe.py (VORN), Gesichtsmasse wie in
teamgesicht.py (V). Anders als dort stehen die Koepfe gleich im Koerpermass. kopf() setzt Augen, Brauen, Nase und Mund aus wenigen
Massen zusammen, Kopfform, Haar und Kopfbedeckung zeichnet jede Figur selbst.
Uniformen ohne Waffen und ohne Holster (REGELN.md, Abschnitt 2)."""
import copy
from form import pts,breiter,straehnen,locken
from frontal import K
from figuren import PAL
from team import toene,spiegel
import koepfe,teamgesicht,rumpf
from form import wuschel
from teamgesicht import AN,AUS,FEST,LOS,leben
A=dict
gleich=lambda q:pts(q)
beidseits=(gleich,spiegel)
def oeffnung(x,y,b,h):
    """Augenoeffnung, Mitte x,y, halbe Breite b, halbe Hoehe h"""
    return f'{x-b:.1f},{y+1:.1f}! {x-b*.45:.1f},{y-h*.92:.1f} {x+b*.4:.1f},{y-h:.1f} {x+b:.1f},{y:.1f}! {x+b*.42:.1f},{y+h*.78:.1f} {x-b*.42:.1f},{y+h*.86:.1f}'
def kopf(fig,d):
    """d: basis(t) Kopfform und Haar, davor(t) Teile vor dem Gesicht, augen {seite:(x,y,b,h)}, blick Versatz der Pupille,
    brauen {seite:(aussen,innen,hoehe,dicke)}, nase(t), mund (x,y,halbe breite), kinn, strich"""
    r=d.get('iris',5); bx,by=d.get('blick',(0,0)); mx,my,mb=d['mund']; st=2.6
    linie=f'{mx-mb:.1f},{my-1.5:.1f}! {mx-mb*.5:.1f},{my+1.2:.1f} {mx:.1f},{my+1.8:.1f} {mx+mb*.5:.1f},{my+1:.1f} {mx+mb:.1f},{my-2:.1f}'
    teamgesicht.V[fig]=A(augen={n:A(weiss=oeffnung(*a),pupille=(a[0]+bx,a[1]+by,r*.5,r*.56),iris=(r,r*1.1),glanz=(-r*.3,-r*.4,1.1),blick=(a[2]*.42,1.8),wimpern=3,unterlinie=1.6) for n,a in d['augen'].items()},
     brauen={n:(min(b[0],b[1]),max(b[0],b[1]),b[2]) for n,b in d['brauen'].items()},mund=linie,strich=st,kinn=d['kinn'],**d.get('sonst',{}))
    def auge(t,a,zu):
        x,y,b,h=a
        if zu: t.l(f'{x-b-2:.1f},{y:.1f} {x-b*.4:.1f},{y+h*.55:.1f} {x+b*.4:.1f},{y+h*.55:.1f} {x+b+2:.1f},{y-1:.1f}',3)
        else:
            t.roh(AN).f('weiss',oeffnung(*a)).k('iris',x+bx,y+by,r,0,r*1.1).k('linie',x+bx,y+by,r*.5,0,r*.56).k('weiss',x+bx-r*.3,y+by-r*.4,1.1,0)
            t.l(f'{x-b-1.6:.1f},{y+1.6:.1f}! {x-b*.45:.1f},{y-h*.92:.1f} {x+b*.4:.1f},{y-h:.1f} {x+b+1.6:.1f},{y+.6:.1f}',3).l(f'{x-b*.8:.1f},{y+h*.5:.1f} {x-b*.42:.1f},{y+h*.86:.1f} {x+b*.42:.1f},{y+h*.78:.1f} {x+b*.8:.1f},{y+h*.42:.1f}',1.6).roh(AUS)
        if d.get('lidfalte',True): t.l(f'{x-b*.9:.1f},{y-h*1.05:.1f} {x-b*.2:.1f},{y-h*1.62:.1f} {x+b*.9:.1f},{y-h*1.05:.1f}',1.4)
    def braue(t,b,auf):
        a,i,y,w=b; q=lambda k:a+(i-a)*k; s=d.get('brauenbogen',4)
        t.f(d.get('brauenfarbe','linie'),f'{a:.1f},{y+s*.8-auf:.1f}! {q(.4):.1f},{y-s-w*.5-auf:.1f} {i:.1f},{y-w*.55-auf:.1f}! {q(1.02):.1f},{y+w*.5-auf:.1f}! {q(.45):.1f},{y-s+w*.6-auf:.1f}')
    def mund(t,n):
        p=lambda *l:' '.join(f'{mx+x*mb:.1f},{my+y*mb:.1f}'+e for x,y,e in l)
        if n in('neutral','zwinkern'): # freundlich, Mund geschlossen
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
            t=N(); d['basis'](t)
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

# ================================================================ Oma: klein, Dutt, Brille, Strickjacke ueber gebluemter Kittelschuerze
PAL['oma']=dict(haut='#F0C9AC',haar='#D9D6D2',iris='#4C6E8C',lippen='#C97468',zunge='#C9504A',backe='#E6A08C',weiss='#FFFFFF',glas='#FBFAF6',brille='#8300E9',top='#7A3F4C',kittel='#5F7FA8',bluete='#E9B628',bluete2='#F3EEE2',hose='#C9A98F',umschlag='#B08E74',schuh1='#5A4132',schuh2='#5A4132',schuh3='#5A4132',kappe='#6E5340',sohle='#D8CBB4',perle='#F6F1E6',metall='#C9CDD3',knopf='#E0C98F')
PAL['oma']['schwarz']=PAL['oma']['hose']; toene(PAL['oma'],haut='#CF9E80',top=.74,hose=.82,haar=.8,kittel=.76)
k=copy.deepcopy(K['fotofigur'])
def bluemchen(T,x,y,f='bluete2',r=3.4):
    import math
    for i in range(5): a=math.radians(72*i-90); T.k(f,x+r*1.15*math.cos(a),y+r*1.15*math.sin(a),r*.78,0)
    T.k('bluete' if f!='bluete' else 'top',x,y,r*.6,0)
def oma_extra(T):
    # Kittel bis ueber die Knie, faellt vor den Beinen
    T.fl('kittel','-40,330! 0,372 40,330! 78,352! 80,420 84,480 98,540 112,620 118,700 120,786! 60,800 0,804 -60,800 -120,786! -118,700 -112,620 -98,540 -84,480 -80,420 -78,352!')
    T.sch('kittel_s',('84,480 98,540 112,620 118,700 120,784',14)).ls(['-62,640 -54,700 -58,790','46,660 58,720 54,792','-24,690 -20,740 -24,796'],1.5)
    for i,(x,y) in enumerate(((-22,410),(18,440),(-12,480),(24,512),(-30,548),(2,574),(52,580),(-74,600),(-34,622),(26,634),(84,650),(-86,680),(-20,690),(62,704),(8,732),(-74,752),(-34,770),(94,752),(48,770))): bluemchen(T,x,y,'bluete2' if i%3 else 'bluete')
    T.ls(['0,376 1,560 0,800','-119,776 -60,790 0,794 60,790 119,776'],1.5)
    for y in(400,450,500,550): T.k('knopf',5,y,2.8,1.2)
    # offene Strickjacke mit Bund
    for f in beidseits:
        T.fl('top',f('34,322! 58,328 78,338 90,352! 84,380 80,420 84,470 95,520 104,566! 78,576 52,576! 52,500 46,430 40,376')).sch('top_s',(f('84,380 80,420 84,470 95,520 103,564'),10 if f is gleich else -10))
        T.ls([f('44,330 52,380 57,440 62,510 62,575'),f('53,560 80,560 101,551')],1.4).ls([f(f'{x},{560-(x-60)*.12:.1f} {x+1},{575-(x-60)*.15:.1f}') for x in(68,76,84,92)],1.2)
        T.fl('top',f('60,508! 88,502! 92,542! 62,546!'),2)
    T.fl('haut','-28,318! 28,318! 22,344 0,366! -22,344',0).ls(['-34,324 -20,350 0,370 20,350 34,324'],2)
    for i in range(-5,6): T.k('perle',i*6.3,346-abs(i)**1.8*1.25,3.4,1.2)
def oma_basis(t):
    t.fl('haar','-20,150! -26,128 -12,112 8,111 24,122 24,142 18,152!').ls(['-16,142 -8,124 10,120','-4,146 4,132 18,130'],1.4)
    ohr(t,40,236,1.1,.95)
    for f in beidseits: t.k('perle',f('50,257')[0][0],257,3.2,1.3)
    t.fl('haut','-40,196! -44,222 -43,246 -40,264 -30,280 -14,292 2,295 18,292 33,280 42,264 45,246 46,222 42,196! 0,176')
    t.sch('haut_s',('43,262 33,280 18,292 2,295 -14,292 -30,280 -40,264',7))
    for x in(-27,33): t.k('backe',x,257,9,0,6.5)
    H='-46,226! -54,204 -52,176 -34,154 -6,145 22,148 46,164 56,190 52,226! 44,208 34,192 14,180! -6,190 -28,198 -40,210'; t.fl('haar',H)
    t.sch('haar_s',('46,164 56,190 52,224',9)).ls(['-47,212 -42,186 -20,166 6,156','-42,206 -30,186 -8,172 10,164','12,178 -4,168 -8,154','20,180 34,176 44,190','18,176 34,164 46,176','14,172 24,160 34,160'],1.3)
    t.ls(['-22,206 -8,202 6,205','-14,212 0,209 14,212'],1.3).ls(['-41,240 -36,242','-41,246 -36,246','47,238 42,240','47,244 42,245'],1.2)
def oma_nase(t):
    schmale_nase(2,256,18,8)(t); t.ls(['-13,262 -19,270 -20,278','17,262 23,270 24,278','-28,268 -30,276','34,267 36,275'],1.4)
def oma_brille(t):
    for x,b in((-19,16.5),(23,15)): t.roh(f'<ellipse fill="none" stroke="{t.pal["linie"]}" stroke-width="5" cx="{x}" cy="233" rx="{b}" ry="14.5"/><ellipse data-farbe="brille" fill="none" stroke="{t.pal["brille"]}" stroke-width="3" cx="{x}" cy="233" rx="{b}" ry="14.5"/>')
    for q in('-3,231 2,228 8,231','-35.5,231 -42,228','38,231 45,228'): t.l(q,5).s('brille',[q],2.4)
kopf('oma',A(basis=oma_basis,nase=oma_nase,davor=oma_brille,augen=A(rechts=(-18,234,9.6,6),links=(22,233,9,6)),iris=4.4,blick=(1,0),lidfalte=False,brauen=A(rechts=(-31,-8,214,3),links=(34,11,213,3)),brauenfarbe='haar_s',mund=(3,275,13),lippen=True,kinn=295))
k.update(unterarmfarbe='top',armlinien=dict(ober=['104,400 95,408 86,410','75,426 86,432 97,432','82,453 93,460 106,458'],unter=['115,504 112,514 111,526']),manschette=lambda t:t.fl('top','94,532! 111,537 128,531! 129,549! 112,555 97,550!',2.4).ls(['103,535 104,552','111,537 112,554','119,535 121,552'],1.2))
k['vorn'].update(risse={},extra=oma_extra,schenkellinien=[],top=dict(form='0,372 20,356 40,326! 60,329 78,338 90,352! 84,380 80,420 84,470 95,520! 0,530!',linien=[],fein=['0,400 0,401'],schatten=[]))
k['vorn']['hosenlinien']=['0,560 0,561']; K['oma']=k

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
# Polizist 1: kraeftig, dunkler Bart
palette('polizist-1',dict(muetze=.7,haut='#5A3A26'),**UNIFORM,haut='#7E5338',haar='#17130F',lippen='#9A4B40')
def polizist1_basis(t):
    schaedel(t,41,302,24); t.f('haar','-41,238! -38,268 -22,276 3,270 28,276 40,266 41,238! 40,276 24,300 3,305 -20,300 -36,280').f('haut','-15,277! 3,273 21,276! 18,290 3,292 -12,290!').f('haar','-42,200! 43,200! 42,238! 36,222 -35,222 -41,238!').l('-41,238 -36,278 -22,297 2,302 24,297 36,278 41,238',3); schirmmuetze(t,-5)
gesicht('polizist-1',polizist1_basis,knollennase(3,266,9,22),kinn=302,y=241,brauen=A(rechts=(-31,-8,232,4),links=(35,12,231.4,4)),mund=(3,281,13))
k=geruest('m',polizei_extra('m')); k['manschette']=buendchen('m','top',1,2); K['polizist-1']=k
# Polizist 2: schmal, jung, rotblond
palette('polizist-2',dict(muetze=.7),**UNIFORM,haut='#EDBE9E',haar='#C4642C',iris='#4E7A8C',lippen='#C9775F')
def polizist2_basis(t):
    schaedel(t,37,299,16); t.f('haar','-38,204! 39,204! 38,238! 32,220 -31,220 -37,238!'); t.ls(['-38,206 -37,236','39,206 38,236'],2)
    for x,y in((-24,256),(-18,260),(-28,262),(27,255),(33,259),(23,261)): t.k('haut_s',x,y,1.4,0)
    schirmmuetze(t,-6,.94)
gesicht('polizist-2',polizist2_basis,schmale_nase(2,262,22,9),kinn=299,y=241,brauen=A(rechts=(-31,-8,231,4),links=(35,12,230.4,4)),mund=(3,280,13),brauenfarbe='haar')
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
palette('sanitaeter',dict(haut='#C98B3A'),**RETTUNG,haut='#EDBE4E',haar='#2A211C',iris='#4A3426',lippen='#C9775F')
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
palette('buerger-1',haut='#E8B892',haar='#6B4A30',iris='#5B6E4A',top='#5E6E7E',hose='#3E4654',hemd='#D9DDE0',stiefel='#4A3A2E')
def b1_extra(T): hemdkragen(T,y=-2); pulli(T,'m',kragen=False); T.l('-44,330 -26,352 0,374 26,352 44,330',2.4).l('-50,330 -30,358 0,382 30,358 50,330',1.4)
def b1_basis(t):
    schaedel(t,40,300,22,oben=184); t.fl('haar','-41,230! -47,204 -42,178 -20,164 10,161 36,168 48,186 49,208 43,230! 39,212 34,200! 14,198 -8,190 -22,182! -26,198 -36,210').sch('haar_s',('36,168 48,186 49,208 44,228',7)).ls(['-22,182 -2,174 22,172','-10,188 10,182 34,184'],1.3)
gesicht('buerger-1',b1_basis,schmale_nase(2,262,22,9),kinn=300,y=239,brauenfarbe='haar')
k=geruest('m',b1_extra); k['schuhart']='glatt'; k['manschette']=buendchen('m','top',1,-2); K['buerger-1']=k
palette('buerger-2',dict(haut='#4A8A72'),haut='#6DB398',haar='#3A2B28',iris='#3A2A1A',lippen='#9C4A55',top='#8C7A62',hose='#3B4150',shirt='#D8D0C0',stiefel='#3A2E2A')
def b2_extra(T):
    T.fl('shirt','-34,320! 0,352 34,320! 40,420 36,560! -36,560! -40,420',2).l('-32,322 0,352 32,322',2)
    for g_ in (spiegel,gleich): T.fl('top',g_('34,310! 60,320 '+F_SEITE+'94,610! 54,622 26,622! 22,500 26,400')).sch('top_s',(g_(SCH['f'][0]),10 if g_ is gleich else -10)).ls([g_('38,320 34,400 32,500 36,618')],1.4).fl('top',g_('44,520! 82,514! 86,560! 48,566!'),2)
def b2_basis(t):
    t.fl('haar','-34,170! -56,194 -62,236 -60,290 -66,340! -44,350 -28,340! 30,340! 46,350 66,338! 62,290 64,236 58,194 38,170!').ls(['-52,220 -54,280 -56,336','52,220 54,280 56,334'],1.4)
    schaedel(t,38,293,19,oben=178,ohren=False)
    t.fl('haar','2,178! -8,200 -26,220 -38,250! -44,290 -46,344! -64,338 -62,290 -63,234 -54,190 -30,162 2,155 34,162 56,190 65,234 63,290 66,336! 48,344 46,290 40,250! 30,220 12,200!').ls(['-2,166 -30,190 -48,232 -53,300','4,166 34,190 50,232 55,300'],1.4)
gesicht('buerger-2',b2_basis,schmale_nase(2,259),kinn=293,y=237,lippen=True)
k=geruest('f',b2_extra); k['schuhart']='glatt'; k['manschette']=buendchen('f','top',1.05,2); K['buerger-2']=k
palette('buerger-3',dict(kopftuch=.8),haut='#D3A077',haar='#2A1A16',iris='#4A3426',lippen='#B4574B',top='#7C8B74',hose='#4A4650',kopftuch='#8E6E86',stiefel='#33302E')
def b3_extra(T): pulli(T,'f',False,False); knopfleiste(T,380,566,6); T.fl('kopftuch','-60,318! -40,300 40,300 60,318! 66,344 44,372 6,388 -34,378 -64,348',2.6).ls(['-50,330 -20,356 20,364','-44,316 -10,336 36,340'],1.5)
def b3_basis(t):
    t.fl('kopftuch','-52,246! -58,206 -48,170 -20,150 6,148 34,153 54,172 62,208 56,252 50,290 30,316 2,322 -26,314 -46,288').sch('kopftuch_s',('54,172 62,208 56,252 50,290 32,314',10))
    t.fl('haut','-37,212! -39,236 -36,262 -24,282 -6,292 10,292 26,282 37,262 40,236 38,212! 26,196 2,190 -24,196',2.4).ls(['-46,196 -30,176 0,168','48,190 34,176 14,168','-44,270 -28,298 0,308','46,270 34,294 12,306'],1.4)
gesicht('buerger-3',b3_basis,schmale_nase(2,259),kinn=293,y=237,lippen=True)
k=geruest('f',b3_extra); k['schuhart']='glatt'; k['manschette']=buendchen('f','top',1.05,2); K['buerger-3']=k
palette('buerger-4',dict(muetze=.76,haut='#8E78AE'),haut='#B7A2D2',haar='#C9C5BE',iris='#4C6E8C',lippen='#8E5A80',top='#A08A5C',hose='#544A40',muetze='#6A6458',hemd='#E8E2D2',stiefel='#4A3428')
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
palette('buerger-5',haut='#8A5A3C',haar='#1E1714',iris='#2A1A12',lippen='#9A4B40',top='#6E4F5C',hose='#4E5A6E',schnur='#D8D0C0',stiefel='#5A5A60')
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
palette('buerger-6',haut='#F0C6A4',haar='#A9A39A',iris='#5B6E4A',lippen='#B96A5C',top='#4F6A72',hose='#5C5348',hemd='#EDE6D8',stiefel='#5A4132')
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
palette('steinbrucharbeiter',dict(weste=.8,helm=.8),haut='#C98F62',haar='#4A3A2E',iris='#4E6B3A',top='#4C5560',weste='#F08A24',leucht='#F08A24',silber='#DDE1E0',hose='#5A5752',helm='#F3F0E8',muschel='#E42441',stiefel='#6B4A2E',staub='#8B8780',handschuh='#C9A25A')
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
palette('altenpfleger',haut='#B97D55',haar='#1F1916',iris='#3A2A1A',lippen='#A0584A',top='#4FA3A0',hose='#E6E4DC',stiefel='#D9D5CA',uhr='#F3F0E8',band='#8300E9',stift='#E9B628')
def altenpfleger_extra(T):
    T.f('haut','-34,318! 34,318! 0,386!')
    for g_ in (spiegel,gleich): T.fl('top',g_('40,308! 52,313! 44,340 2,398! -2,384! 28,342'),2.3)
    T.ls(['2,398 2,440'],1.4)
    T.fl('top','38,412! 80,408! 81,448! 39,452!',2).fl('stift','66,392! 71,392! 71,420! 66,420!',1.6)
    T.l('-58,392 -58,406',2.6).k('band',-58,391,4,1.6).k('uhr',-58,415,9.5,2.2).ls(['-58,415 -58,409','-58,415 -54,417'],1.4)
    for g_ in (spiegel,gleich): T.fl('top',g_('34,504! 84,498! 88,552! 38,560!'),2)
    T.ls(['34,505 38,560'],1)
def altenpfleger_basis(t):
    schaedel(t,40,300,22,oben=186); t.f('haar','-40.5,236! -38,266 -22,276 3,270 28,276 40,266 41.5,236! 40,274 24,298 3,302.5 -20,298 -36,278').f('haut','-15,276! 3,272 21,275! 18,288 3,290 -12,288!').l('-40,236 -36,276 -22,295 2,300 24,295 36,276 41,236',3)
    t.fl('haar','-42,232! -48,204 -44,176 -26,160 -6,162! 0,150 26,152 46,168 54,190 44,232! 40,214 34,202! 12,208 -12,200 -30,206! -36,216').sch('haar_s',('46,168 54,190 45,229',7)).ls(['-32,186 -16,174 2,172','-4,190 14,176 36,178','14,196 30,188 44,192'],1.3)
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
def h_schirmmuetze(b,dy=0,zopf=False,nacken=276):
    def z(t):
        schopf(t,b,178,nacken,240); q=lambda s:[(x*b/41,y+dy,c) for x,y,c in pts(s)]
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
def oma_h(t):
    schopf(t,43,146,272,236,weite=1.24); t.ls(['-46,212 -20,196 0,190','46,212 20,196 0,190','-34,262 -14,226 0,194','34,262 14,226 0,194','-50,186 -24,176 0,186','50,186 24,176 0,186','0,264 0,230 0,196'],1.3)
    return t.fl('haar','-26,176! -32,150 -18,128 0,124 18,128 32,150 26,176! 0,190',2.6).ls(['-22,166 -10,142 14,140','-8,180 6,156 22,154','-24,152 -8,134 8,132'],1.4)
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
HINTEN.update({'buergermeister':buergermeister_h,'sparkassenleitung':langhaar(41,149,285,52,4),'handwerkerin':handwerkerin_h,'lehrer':krause(40,146,272),'altenpfleger':kurzhaar(41,152,272),'oma':oma_h,'baecker':baecker_h,'feuerwehrfrau':feuerwehrfrau_h,'wirtin':wirtin_h,
 'polizist-1':h_schirmmuetze(42,-5),'polizist-2':h_schirmmuetze(39,-6),'polizistin':h_schirmmuetze(40,-6,True),'sanitaeter':kurzhaar(41,157,274),'sanitaeterin':sanitaeterin_h,'steinbrucharbeiter':h_muetze(43,146,214,f='helm',teile=helm_teile),
 'buerger-1':kurzhaar(41,160,274),'buerger-2':langhaar(42,154,342,66,6),'buerger-3':kopftuch_h,'buerger-4':h_muetze(51,156,226,252,302),'buerger-5':krause(41,151,272,True),'buerger-6':kurzhaar(42,152,268),'baeuerin':baeuerin_h,'bauer':h_muetze(43,153,212,nacken=282,teile=bauer_teile)})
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
def oma_hk(T):
    T.fl('kittel','-80,520! 80,520! 90,556 102,620 112,700 116,786! 60,800 0,804 -60,800 -116,786! -112,700 -102,620 -90,556').sch('kittel_s',('90,556 102,620 112,700 116,784',14)).ls(['-62,640 -54,700 -58,790','46,660 58,720 54,792','0,600 4,700 0,798','-115,776 -60,790 0,794 60,790 115,776'],1.5)
    for i,(x,y) in enumerate(((-30,596),(34,604),(-70,622),(76,640),(-10,640),(-84,690),(-36,690),(24,686),(88,706),(56,740),(-12,736),(-66,752),(18,770),(94,764),(-36,776))): bluemchen(T,x,y,'bluete2' if i%3 else 'bluete')
    T.fl('top','-88,520! 88,520! 98,566! 50,580 0,584 -50,580 -98,566!',0).l('86,512 98,566! 50,580 0,584 -50,580 -98,566! -86,512',2.8).ls(['-95,551 0,567 95,551'],1.5).ls([f'{x},{565-abs(x)*.14:.1f} {x},{582-abs(x)*.12:.1f}' for x in range(-84,90,12)],1.2); falten(T,'f'); hkragen(T,'f')
hinten('oma','f',oma_hk,ohne_taschen=True)
