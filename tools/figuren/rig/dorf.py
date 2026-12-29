"""Dorfbewohner: Masse, Kleidung, Farben und Koepfe. Aufbau wie in team.py (K, PAL) und koepfe.py (VORN), Gesichtsmasse wie in
teamgesicht.py (V). Anders als dort stehen die Koepfe gleich im Koerpermass. kopf() setzt Augen, Brauen, Nase und Mund aus wenigen
Massen zusammen, Kopfform, Haar und Kopfbedeckung zeichnet jede Figur selbst.
Uniformen ohne Waffen und ohne Holster (REGELN.md, Abschnitt 2)."""
import copy
from form import pts,breiter,straehnen,locken
from frontal import K
from figuren import PAL
from team import toene,spiegel
import koepfe,teamgesicht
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
PAL['baecker']=dict(haut='#E9B48E',haut_s='#C98C66',backe='#DE8F72',haar='#A9713A',iris='#4E6B3A',lippen='#C9775F',zunge='#C9504A',weiss='#FFFFFF',top='#F3EEE2',schuerze='#33503C',karo='#B9BDC4',hose='#8D939D',umschlag='#A3A9B3',schuh1='#E9E4D8',schuh2='#E9E4D8',schuh3='#E9E4D8',kappe='#CFC8B8',sohle='#5B5148',muetze='#F6F2E8',metall='#C9CDD3',mehl='#EFE9DB',knopf='#C3BBA8')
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
k['vorn'].update(risse={},extra=oma_extra,schenkellinien=[],top=dict(form='0,372 20,356 40,326! 60,329 78,338 90,352! 84,380 80,420 84,470 95,520! 0,530!',linien=['0,400 0,401'],fein=['0,400 0,401'],schatten=[]))
k['vorn']['hosenlinien']=['0,560 0,561']; K['oma']=k
