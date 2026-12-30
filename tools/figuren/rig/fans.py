"""Die beiden Superfans: Punkfan und Corefan, Mitte 20, von Kopf bis Fuss in Fankleidung. Aufbau wie dorf.py.
Alle Bandnamen sind erfunden. Die Logos stehen als fertige Pfade in fanlogos.json, gezeichnet hat sie fanlogos.py aus freien Schriften.
Keine Totenkoepfe, keine Blitze, keine Parolen (REGELN.md, Abschnitte 2 und 6): Auf den Shirts stehen Bandnamen."""
import copy,json,math,pathlib,re
from form import pts,Teil,gedreht
from figuren import F,PAL
from frontal import K
import rumpf,teamgesicht
from koepfe import HINTEN
from statur import statur
from dorf import (A,beidseits,gleich,spiegel,geruest,palette,gesicht,schaedel,ohr,ringe,SCH,SEITE,MERKMAL,SEITMAL,abtasten,
 hinten,hkragen,schopf,weit,weitform,h_weit,neu_seite,seite,s_top,s_kragen,s_kurz,s_ohr,s_falten,s_weit,S_UMRISS,S_RUECK,S_SCH)

LOGO=json.loads((pathlib.Path(__file__).parent/'fanlogos.json').read_text())
_P=re.compile(r'(-?[\d.]+) (-?[\d.]+)')
def logo(T,name,x,y,b,farbe,w=0,kx=1,m=1):
    """Bandlogo, Mitte x,y, die Schrift b breit, um w Grad gedreht. kx gleicht eine Statur aus, die den Koerper streckt; m=-1 spiegelt"""
    k=b/100; c,s=math.cos(math.radians(w)),math.sin(math.radians(w))
    def z(q): u,v=float(q[1])*k,float(q[2])*k; return f'{x+m*(u*c-v*s)*kx:.1f} {y+u*s+v*c:.1f}'
    for d in LOGO[name]['d']: T.roh(f'<path data-farbe="{farbe}" fill="{T.pal[farbe]}" d="{_P.sub(z,d)}"/>')
    return T
def lagen(x,y,w=0,kx=1,m=1):
    """legt Punkte aus dem eigenen Mass eines Aufnaehers auf den Koerper"""
    c,s=math.cos(math.radians(w)),math.sin(math.radians(w)); return lambda q:[(x+m*(u*c-v*s)*kx,y+u*s+v*c,e) for u,v,e in pts(q)]
def aufnaeher(T,name,x,y,b,h,grund,farbe,w=0,kx=1,m=1,s=.86,dy=0,faden='faden'):
    """Aufnaeher mit ungleich geschnittenem Rand, groben Stichen an den Ecken und einem Bandlogo"""
    q=lagen(x,y,w,kx,m); B,H=b/2,h/2
    T.fl(grund,q(f'{-B},{-H+1}! {-B*.3:.1f},{-H-1.2} {B*.4:.1f},{-H+.8} {B+1},{-H}! {B-.6},{H*.2:.1f} {B},{H}! {B*.2:.1f},{H+1.4} {-B*.5:.1f},{H-.6} {-B+1},{H+.6}!'),2.2)
    st=[f'{a*(B-1):.1f},{e*(H*.5):.1f} {a*(B+3.4):.1f},{e*(H*.56):.1f}' for a in(-1,1) for e in(-1,1)]+[f'{a*B*.62:.1f},{e*(H-1):.1f} {a*B*.66:.1f},{e*(H+3.4):.1f}' for a in(-1,1) for e in(-1,1)]
    T.s(faden,[q(z) for z in st],1.8); return logo(T,name,x-m*math.sin(math.radians(w))*dy*kx,y+dy,b*s,farbe,w,kx,m)
def anstecker(T,x,y,r,farbe,innen_=None):
    T.k(farbe,x,y,r,1.8)
    if innen_: T.k(innen_,x,y,r*.46,0)
    return T.s('weiss',[f'{x-r*.55:.1f},{y-r*.2:.1f} {x-r*.3:.1f},{y-r*.55:.1f}'],1.4)
def sicherheitsnadel(T,x,y,l,w=0,m=1):
    q=lagen(x,y,w,1,m); p=[f'{-l*.5},3! {-l*.5-3},0 {-l*.5},-3! {l*.42},-3! {l*.5},0 {l*.42},3! {-l*.4},2.4']
    T.ls([q(p[0])],4).s('metall',[q(p[0])],1.8).fl('metall',q(f'{l*.3},-5! {l*.56},-4! {l*.56},4.6! {l*.3},4.6!'),1.5); return T
def dose(T,x,y,s=1,w=0,kx=1):
    """zerbeulte Getraenkedose"""
    q=lagen(x,y,w,kx); z=lambda p:q([(u*s,v*s,e) for u,v,e in pts(p)])
    T.fl('druck2',z('-15,-24! -14,-10 -9,-2! -15,8 -14,24! 0,29 14,25! 15,12 9,4! 16,-6 14,-23! 0,-19'),2.2).fl('metall',z('-15,-24! -10,-29 0,-31 11,-29 15,-24! 8,-20 0,-19 -8,-20'),2)
    T.f('druck1',z('-10,-3! 9,-1! 8,5! 15,10! 14.6,15! -14.6,14! -14,9!')).ls([z('-9,-2 -2,0 3,-3'),z('9,4 2,6 -2,4'),z('-3,-26 3,-27 5,-25')],1.5); return T
def loeffel(T,x,y,l,w,kx=1):
    q=lagen(x,y,w,kx); T.fl('holz',q(f'-3,{-l*.2}! 3,{-l*.2}! 3.6,{l*.5}! 0,{l*.54} -3.6,{l*.5}!'),2).fl('holz',q(f'-3,{-l*.2}! -11,{-l*.3} -11,{-l*.46} 0,{-l*.54} 11,{-l*.46} 11,{-l*.3} 3,{-l*.2}!'),2).f('holz_s',q(f'-6,{-l*.3} -6,{-l*.42} 0,{-l*.47} 6,{-l*.42} 6,{-l*.3} 0,{-l*.25}'))
def topflappen(T,x,y,s=1,kx=1):
    """Topflappen in Herzform mit Aufhaenger"""
    q=lagen(x,y,0,kx); z=lambda p:q([(u*s,v*s,e) for u,v,e in pts(p)])
    T.ls([z('0,-13 -6,-24 0,-29 6,-24 0,-13')],4.6).s('druck1',[z('0,-13 -6,-24 0,-29 6,-24 0,-13')],2.2)
    T.fl('rot',z('0,-13! 7,-23 20,-23 25,-11 22,4 10,17 0,26! -10,17 -22,4 -25,-11 -20,-23 -7,-23'),2.4).s('druck1',[z('-1,-7 7,-16 17,-16 19,-7 16,2 8,11 0,18 -8,11 -16,2 -19,-7 -17,-16 -7,-16')],1.8)
def dackel(T,x,y,s=1,w=0,kx=1,m=1,farbe='druck1'):
    """Dackel im Profil, der sich theatralisch hinlegt"""
    q=lagen(x,y,w,kx,m); z=lambda p:q([(u*s,v*s,e) for u,v,e in pts(p)])
    T.fl(farbe,z('-44,6! -40,-2 -30,-6 -22,-9 -14,-8 -6,-6 14,-7 30,-6 38,-2! 48,-10 54,-20! 55,-8 46,4 42,8! 42,18! 34,18! 32,11 12,12! 8,20! 0,19! 0,12 -14,12! -18,20! -26,19! -24,10 -34,11'),2).fl(farbe,z('-22,-8! -14,-6 -10,4 -14,13 -21,10 -24,2!'),1.8).k('linie',*z('-31,1')[0][:2],1.8,0).k('linie',*z('-43,7')[0][:2],2.6,0)
def zacken(q,n,h):
    """ausgefranste Kante: n Spitzen der Hoehe h entlang von q"""
    p=abtasten(q,12); L=[0]
    for a,b in zip(p,p[1:]): L.append(L[-1]+math.dist(a,b))
    def bei(t): j=max(k for k in range(len(p)-1) if L[k]<=t+1e-9); u=(t-L[j])/max(L[j+1]-L[j],1e-6); a,b=p[j],p[j+1]; l=math.dist(a,b)+1e-9; return a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,(b[1]-a[1])/l,-(b[0]-a[0])/l
    o=[]
    for i in range(2*n+1): x,y,nx,ny=bei(L[-1]*i/(2*n)); k=h*(1 if i%4==1 else .62) if i%2 else 0; o.append((x+nx*k,y+ny*k,1))
    return o
def stachel(t,p,b,farbe='kamm',spitz='gelb'):
    """steif gestellter Haarstachel mit gefaerbter Spitze"""
    spitze(t,p,b,farbe); q=abtasten(p,8); n=len(q)-1; a=n*3//5; (x,y),(u,v)=q[a],q[n]; l=math.dist((x,y),(u,v)); nx,ny=-(v-y)/l,(u-x)/l; h=b*.5*(1-(a/n)**1.9)-1.2
    t.f(spitz,[(x+nx*h,y+ny*h,1),((x+u)/2-nx*1.5-(u-x)*.12,(y+v)/2-ny*1.5-(v-y)*.12,1),(x-nx*h*.2,y-ny*h*.2,1),((x+u)/2+nx*0-(u-x)*.2,(y+v)/2-(v-y)*.2,1),(x-nx*h,y-ny*h,1),(u-(u-x)*.1,v-(v-y)*.1,1)])
    for a in(-.22,.16): z=[(X-(q[min(i+1,n)][1]-q[max(i-1,0)][1])/12*b*a*(1-i/n)*.8,Y+(q[min(i+1,n)][0]-q[max(i-1,0)][0])/12*b*a*(1-i/n)*.8,0) for i,(X,Y) in enumerate(q) if n*.12<i<n*.62]; t.ls([z],1.3)
def spitze(t,p,b,farbe):
    """Haarstachel entlang von p, unten b breit"""
    q=abtasten(p,8); n=len(q)-1; L=[];R=[]
    for i,(x,y) in enumerate(q):
        u,v=q[max(i-1,0)],q[min(i+1,n)]; l=math.dist(u,v)+1e-9; h=b/2*(1-(i/n)**1.9); nx,ny=-(v[1]-u[1])/l,(v[0]-u[0])/l; L.append((x+nx*h,y+ny*h,0)); R.append((x-nx*h,y-ny*h,0))
    t.fl(farbe,[(*L[0][:2],1)]+L[4:-1:4]+[(*q[-1],1)]+R[4:-1:4][::-1]+[(*R[0][:2],1)],2.6); t.f(farbe+'_s',[(*R[0][:2],1)]+R[3:-1:4]+[(*q[-1],1)]+[((x*.62+X*.38),(y*.62+Y*.38),0) for (x,y,_),(X,Y,_) in list(zip(R,L))[3:-1:4][::-1]]+[(R[0][0]*.62+L[0][0]*.38,R[0][1]*.62+L[0][1]*.38,1)])

# ================================================================ Punkfan: lang und duenn, Kutte voller Aufnaeher, Kappe mit Loch fuer den Iro, alles frisch gekauft
palette('punkfan',dict(kutte=.72,iro=.7,kamm=.68,kappe_=.7,karo_=.7),haut='#F0BE9C',haar='#6B4A33',iris='#3E7C5A',lippen='#C0705E',top='#F1E9D6',hose='#34323E',kutte='#47698F',kutte_h='#7C9DBF',iro='#7FD13B',kamm='#D92B6A',kappe_='#24222C',karo_='#C22F44',karo='#1D1B25',
 stiefel='#7A1F2B',gurt='#1D1B25',druck1='#F3ECDA',druck2='#E42441',tinte='#1D1B25',gelb='#E9B628',lila='#8300E9',gruen_='#1E6B3C',rot='#E42441',orange='#E8772E',tuerkis_='#2E9C96',brand='#E58B78',faden='#F3ECDA',zettel='#F6F1E4',backe='#E58B78',knopf='#C9CDD3')
PAL['punkfan']['haar_s_s']='#3A271B'
KU='38,306! 60,318 84,324! '; KUTTE_ARM='84,324! 100,331 107,344 104,360 98,380'; KUTTE_REST='95,404 99,430 95,470 93,510 98,560! 74,574 52,577! 47,520 48,450 45,380'
def kutte_vorn(T,g_):
    """eine Haelfte der offenen Weste mit ausgefranstem Armloch, Kragen und Brusttasche"""
    T.fl('kutte',g_(' '.join(f'{x:.1f},{y:.1f}'+('!' if c else '') for x,y,c in pts(KU)+zacken(KUTTE_ARM,7,11)[1:]+pts(KUTTE_REST)))).sch('kutte_s',(g_('95,404 99,430 95,470 93,510 97,558'),10 if g_ is gleich else -10))
    T.s('kutte_h',[g_('52,388 55,450 54,520 58,570'),g_('56,566 76,563 94,552')],1.5)
    T.fl('kutte',g_('36,302! 54,306 76,322! 84,350! 66,346! 58,372! 40,344 34,322'),2.4)
def punk_extra(T):
    logo(T,'dosen',0,408,70,'druck2',0,1.12); dose(T,-1,474,1.02,-14,1.2)
    T.ls(['-30,520 -16,528 -4,526','26,512 14,522 4,522'],1.4)
    T.fl('top','-42,306! -30,330 0,344 30,330 42,306! 50,314! 36,342 0,358 -36,342 -50,314!',2.3)
    # Nietenguertel
    T.fl('gurt','-97,553! 0,562 97,553! 98,577! 0,587 -98,577!',2.2)
    for x in range(-88,96,16): y=570-abs(x)*.09; T.fl('metall',f'{x-6},{y-5.5}! {x+6},{y-5.5}! {x+6},{y+5.5}! {x-6},{y+5.5}!',1.5).ls([f'{x-6},{y-5.5}! {x+6},{y+5.5}!',f'{x+6},{y-5.5}! {x-6},{y+5.5}!'],1)
    for g_ in (spiegel,gleich): kutte_vorn(T,g_)
    aufnaeher(T,'punx',74,404,44,25,'gelb','tinte',-5,1.1); aufnaeher(T,'pfand',-75,412,42,32,'lila','druck1',4,1.1); aufnaeher(T,'bier',-72,468,46,33,'gruen_','gelb',-3,1.1); aufnaeher(T,'rotz',73,456,44,34,'tinte','iro',5,1.1); aufnaeher(T,'hobbyraum',-72,524,44,33,'rot','druck1',3,1.1); aufnaeher(T,'gully',73,516,44,33,'orange','tinte',-4,1.1)
    for x,y,f_,i_ in((60,334,'gelb','tinte'),(-58,336,'rot','druck1'),(72,372,'tuerkis_',None),(-70,376,'gelb',None),(-88,384,'iro','tinte')): anstecker(T,x,y,6.4,f_,i_)
    sicherheitsnadel(T,88,378,17,70)
    for g_ in (spiegel,gleich):
        for x,y in((44,312),(56,316),(68,324)): X=g_(f'{x},{y}')[0][0]; T.fl('metall',f'{X-4},{y+5}! {X},{y-6}! {X+4},{y+5}!',1.6)
def kappe_punk(t):
    """Kappe mit hochgeklapptem Schirm, darauf das Lieblingslogo, dahinter der Iro"""
    for p,b in(('-30,176 -60,132 -90,94',24),('30,176 62,128 94,96',24),('-24,170 -44,112 -70,54',26),('24,170 46,110 74,60',26),('-9,168 -14,96 -26,30',26),('9,168 20,96 30,32',26)): stachel(t,p,b)
    for p,b in(('-36,178 -62,146 -92,116',26),('36,178 64,144 96,120',26),('-28,172 -54,122 -82,74',29),('28,172 56,122 88,80',29),('-18,168 -34,106 -52,42',30),('18,168 36,104 60,46',30),('-1,168 2,98 -4,26',32)): stachel(t,p,b)
def punk_basis(t):
    kappe_punk(t); ohr(t,41,240,1.2,1.2)
    schaedel(t,41,305,17,240,ohren=False)
    t.f('haar_s','-41,206! -41.5,232 -39,246! -33,236 -33,210!').f('haar_s','41,206! 41.5,232 39,246! 33,236 33,210!')
    # Sonnenbrand quer ueber Nase und Wangen
    t.f('brand','-33,257 -26,252 -14,254 -7,247 3,244 12,247 18,254 30,251 36,256 33,265 22,267 12,264 2,267 -8,264 -20,268 -31,265')
    t.fl('kappe_','-50,214! -54,186 -42,162 -14,150 16,150 44,162 56,186 52,214! 2,206').sch('kappe__s',(('44,162 56,186 52,212'),9))
    t.fl('kappe_','-52,216! -60,190 -56,166! -30,156 0,153 32,156 58,166! 62,190 54,216! 28,208 2,206 -26,208',2.6).fl('gelb','-49,209! -55,190 -51,172! -28,162.5 0,160 30,162.5 53,172! 57,190 51,209! 28,202 2,200 -26,202',1.6)
    logo(t,'akkorde',2,183,74,'tinte')
    for x,y,f_ in((-57,206,'rot'),(59,202,'tuerkis_')): anstecker(t,x,y,5.6,f_,'druck1')
def punk_nase(t):
    t.l('0,240 -4,252 -9,264 -6,271 3,273 11,270 12,263',2.4).f('haut_s','-5,268.5! 3,266 10,268! 4,272')
    t.s('druck1',['-3,254 1,257','5,250 8,254'],2)
def punk_davor(t):
    # Flaum, der ein Schnurrbart sein soll, Nadel und Ring im Ohr, Preisschild an der Kappe
    t.s('haar',['-9,276.5 -11,279.5','-5,277 -6.5,280','0,277.4 0,280.4','5,277.2 5.6,280','10,276.6 12,279.4'],1.6)
    ringe(t,'metall',53,254,4,5,2.2); t.l('-52,250 -56,262 -50,276 -46,264 -50,252',3.6).s('metall',['-52,250 -56,262 -50,276 -46,264 -50,252'],1.8)
    t.l('56,176 74,186 80,200',2.4).fl('zettel','70,203! 79,195! 92,200! 93,228! 71,230!',2.2).k('linie',80.5,203,1.8,0); logo(t,'neu',82,217,16,'rot',-3)
MERKMAL['punkfan']=lambda t:[t.k('haut_s',x,y,1.6,0) for x,y in((-27,271),(-21,274),(-30,276),(29,270),(23,274))]
gesicht('punkfan',punk_basis,punk_nase,41,305,238,mund=(2,287,15.5),augen=A(rechts=(-18,238,12.6,10),links=(21,237.4,12,10)),iris=5.2,blick=(.4,-1.6),brauen=A(rechts=(-33,-7,221,4),links=(36,11,220,4)),brauenbogen=6,brauenfarbe='haar',davor=punk_davor)
BAENDER=(('rot','gelb'),('druck1',None),('lila','iro'),('gelb',None),('tuerkis_','druck1'),('orange',None))
def festivalbaender(P,n=6,ab=.04,weite=.155):
    """Stoffbaender vom Handgelenk den Unterarm hinauf; P(u,v): u quer von innen nach aussen, v von oben nach unten"""
    def z(t):
        for i,(f_,g_) in enumerate(BAENDER[:n]):
            v=ab+i*weite; k=(-1)**i*.02
            t.fl(f_,[(*P(-.06,v+k),1),(*P(.5,v+.045),0),(*P(1.06,v-k),1),(*P(1.06,v+.115-k),1),(*P(.5,v+.165),0),(*P(-.06,v+.115+k),1)],1.8)
            if g_: t.s(g_,[[(*P(.08,v+.06+k),0),(*P(.5,v+.1),0),(*P(.92,v+.06-k),0)]],2.6)
    return z
def unterarmmass(innen_,aussen):
    a,b=pts(innen_),pts(aussen); L=lambda p,v:(p[0][0]+(p[-1][0]-p[0][0])*v,p[0][1]+(p[-1][1]-p[0][1])*v)
    return lambda u,v:tuple(L(a,v)[i]+(L(b,v)[i]-L(a,v)[i])*u for i in(0,1))
def punk_schenkel(t,s,vorn,m):
    if s=='links': vorn and aufnaeher(t,'hobbyraum',49,664,56,42,'gelb','tinte',-5,1.12,m)
    elif vorn: t.fl('haut','30,742! 42,737! 50,742! 62,735! 80,741! 74,752! 82,760! 66,768! 52,763! 40,770! 34,758!',2.2).s('druck1',['36,749 54,751 76,747','38,758 54,759 75,757'],1.8); sicherheitsnadel(t,52,722,26,-12,m)
def punk_schiene(t,s,vorn,m):
    if s=='links': aufnaeher(t,'pfand',60,806,44,34,'lila','druck1',6,1.12,m)
    elif vorn: sicherheitsnadel(t,64,812,24,64,m); sicherheitsnadel(t,60,834,24,58,m)
    else: aufnaeher(t,'bier',60,812,48,36,'gruen_','gelb',-6,1.12,m)
k=geruest('m',punk_extra,False); k['unterarmflecken']=festivalbaender(unterarmmass('116.5,494 137.6,552','167.2,487 176,547'))
k['stiefel']=K['bassistin']['stiefel']; k['armlinien']=dict(ober=['128,392 125,406 114,413','100,440 114,448 133,446'],unter=[])
k['aufdruck']=dict(schenkel=punk_schenkel,schiene=punk_schiene); K['punkfan']=k
statur('punkfan',schulter=.84,brust=.86,bauch=.84,huefte=.84,arm=.76,bein=.76,mitte=-34,kopf=-30,hand=1.04,schuh=1.1,seite=dict(huefte=.86,bein=.9,knie=.92))
# ---------------- Punkfan von hinten: grosser Rueckenaufnaeher und karierter Hinternlappen
def karo_lappen(T,x0,x1,y0,y1):
    T.fl('karo_',f'{x0},{y0}! {(x0+x1)/2},{y0+7} {x1},{y0}! {x1+7},{y1-6}! {x1-20},{y1+7}! {(x0+x1)/2+8},{y1-4}! {(x0+x1)/2-16},{y1+10}! {x0+14},{y1-2}! {x0-7},{y1+4}!',2.4)
    for i in(.2,.5,.8): x=x0+(x1-x0)*i; T.s('karo',[f'{x},{y0+6} {x+(i-.5)*10},{y1-4}'],7).s('gelb',[f'{x+8},{y0+6} {x+8+(i-.5)*10},{y1-4}'],1.6)
    for i in(.28,.68): y=y0+(y1-y0)*i; T.s('karo',[f'{x0-2},{y} {(x0+x1)/2},{y+6} {x1+2},{y}'],7).s('gelb',[f'{x0-2},{y+9} {(x0+x1)/2},{y+15} {x1+2},{y+9}'],1.6)
def punk_h(T):
    karo_lappen(T,-54,54,566,690); aufnaeher(T,'rotz',0,632,78,50,'tinte','druck1',-3,1.1)
    T.fl('gurt','-97,549! 0,558 97,549! 98,573! 0,583 -98,573!',2.2)
    for x in range(-88,96,16): y=566-abs(x)*.09; T.fl('metall',f'{x-6},{y-5.5}! {x+6},{y-5.5}! {x+6},{y+5.5}! {x-6},{y+5.5}!',1.5)
    r=pts('0,322 24,318 42,306! 60,316 84,324! ')+zacken(KUTTE_ARM,7,11)[1:]+pts('95,404 99,430 95,470 93,510 97,556! 50,566 0,569'); T.fl('kutte',r+[(-x,y,c) for x,y,c in reversed(r) if x]).sch('kutte_s',(('95,404 99,430 95,470 93,510 96,554'),10))
    T.s('kutte_h',['-96,376 0,384 96,376','-93,540 0,551 93,540'],1.5)
    q=lagen(0,464); T.fl('tinte',q('-74,-64! 0,-70 74,-64! 71,0 74,62! 0,69 -74,62! -71,0'),2.6); T.s('faden',[q(z) for a in(-1,1) for z in(f'{a*70},-40 {a*78},-39',f'{a*69},0 {a*77},1',f'{a*70},40 {a*78},41')]+[q(z) for a in(-1,1) for z in(f'{a*38},-64 {a*39},-72',f'{a*38},62 {a*39},71')],2)
    logo(T,'dosen',0,430,112,'druck1',0,1.08); dose(T,0,498,1.02,12,1.16)
    for x,y,f_ in((-74,350,'gelb'),(-60,362,'rot'),(72,352,'iro')): anstecker(T,x,y,6.4,f_,'tinte')
    w='0,299 26,301 46,309! 60,328! 34,344 0,349'; q=pts(w); T.fl('kutte',q+[(-x,y,c) for x,y,c in reversed(q) if x],2.4)
    for g_ in beidseits:
        for x,y in((14,325),(30,324),(45,322)): X=g_(f'{x},{y}')[0][0]; T.fl('metall',f'{X-4},{y+5}! {X},{y-6}! {X+4},{y+5}!',1.6)
hinten('punkfan','m',punk_h,ohne_taschen=True)
def punk_kopf_h(t):
    schopf(t,41,176,284,240,'haar_s',1.05); q=pts('0,150 26,152 46,164 56,188 52,218! 28,225 0,227'); 
    t.fl('kappe_',q+[(-x,y,c) for x,y,c in reversed(q) if x]).sch('kappe__s',(('46,164 56,188 52,216'),9))
    t.fl('kappe_','-56,190! -60,172 -56,160! -44,156! -46,180!',2.2).fl('kappe_','56,190! 60,172 56,160! 44,156! 46,180!',2.2)
    # Verschluss mit Oeffnung, darin die Haut
    t.fl('haut_s','-20,224! -16,208 0,203 16,208 20,224! 0,227',2.2).fl('kappe_','-22,227! 0,230 22,227! 22,219! 0,222 -22,219!',2)
    kappe_punk(t); t.fl('kappe_','-36,184! -20,164 0,160 20,164 36,184! 20,180 0,178 -20,180',2.4)
    return logo(t,'punx',0,194,44,'gelb',2)
HINTEN['punkfan']=punk_kopf_h
# ---------------- Punkfan von der Seite
def s_punk(t,m):
    for p,b in(('158,170 190,142 224,122',24),('144,160 174,116 204,76',26),('128,154 142,96 160,40',27),('108,154 108,96 108,38',27)): stachel(t,m(p),b)
    for p,b in(('162,176 192,158 226,146',26),('152,164 186,128 220,100',29),('136,156 160,106 184,56',31),('118,152 128,92 134,32',32),('98,156 92,102 82,52',30)): stachel(t,m(p),b)
    s_kurz(t,m,linien=False); t.f('haar_s',m('128,226! 134,226! 150,224! 152,240! 156,252! 172,238 183,212 184,200! 150,200 126,200!'))
    s_ohr(t,m)
    t.fl('kappe_',m('72,194! 68,170 84,150 122,142 160,149 183,170 188,204! 156,204 112,198')).sch('kappe__s',(m('160,149 183,170 188,202'),9))
    # Schirm steht hoch, von der Seite nur schmal
    t.fl('kappe_',m('70,196! 58,178 54,156 60,140! 68,142! 70,160 78,182 88,196!'),2.6).fl('gelb',m('66,186! 59,170 58,154 61,146! 57,150 53,162 58,180!'),1.4)
    anstecker(t,*m('112,178')[0][:2],6,'rot','druck1'); anstecker(t,*m('130,172')[0][:2],6.6,'tuerkis_','druck1'); logo(t,'punx',*m('154,186')[0][:2],38,'gelb',6)
    t.l(m('146,240 142,252 148,266 152,254 148,242'),3.6).s('metall',[m('146,240 142,252 148,266 152,254 148,242')],1.8)
    t.l(m('176,196 190,206 194,218'),2.4).fl('zettel',m('184,220! 194,213! 206,218! 206,244! 185,245!'),2.2); logo(t,'neu',*m('195.5,233')[0][:2],15,'rot',-3)
SEITMAL['punkfan']=lambda t,m:(t.f('brand',m('63,232! 72,228 88,228 102,234 108,242! 98,250 84,248 72,244 62,240!')),t.s('haar',[m('68,246 66,249'),m('73,247 72,250'),m('78,247 78,250')],1.5),[t.k('haut_s',*m(q)[0][:2],1.5,0) for q in('94,254','102,252','98,259')])
def t_punk(T):
    s_top(T,'m'); logo(T,'dosen',76,408,44,'druck2',4,.6); dose(T,76,470,.9,-10,.62)
    T.fl('gurt','62,545! 100,556 158,555 195,543! 195,566! 158,578 100,579 62,568!',2.2)
    for x in range(70,194,15): y=561-abs(x-128)*.08+1; T.fl('metall',f'{x-5.5},{y-5.5}! {x+5.5},{y-5.5}! {x+5.5},{y+5.5}! {x-5.5},{y+5.5}!',1.5)
    T.fl('karo_','160,574! 196,566! 206,628! 208,682! 190,690! 176,676! 166,688! 164,630!',2.2).s('karo',['178,572 186,630 188,682','163,612 184,616 204,606','165,654 186,658 207,648'],6).s('gelb',['186,571 194,630 196,680','163,620 184,624 205,614'],1.5)
    T.fl('kutte','100,330! 88,352 84,384 84,440 82,500 80,560! 120,574 160,573 195,560! 193,505 193,462 197,424 197,392 192,362 180,332 162,304! 146,318 124,330!').sch('kutte_s',('197,392 197,424 193,462 193,505 194,556',11)).s('kutte_h',['94,372 92,440 89,556'],1.5)
    aufnaeher(T,'punx',106,404,38,24,'gelb','tinte',-3,.9); aufnaeher(T,'bier',107,462,40,31,'gruen_','gelb',3,.9); aufnaeher(T,'gully',106,522,40,32,'orange','tinte',-3,.9); aufnaeher(T,'pfand',174,520,36,30,'lila','druck1',4,.9)
    T.fl('tinte','182,398! 197,396! 193,460 194,492! 180,494! 178,440',2.2); s_kragen(T,'m','kutte'); anstecker(T,112,342,6,'rot','druck1'); anstecker(T,128,334,6,'gelb','tinte')
def seitendruck(name,grund,farbe,x,y,b,h,w): return lambda t:aufnaeher(t,name,x,y,b,h,grund,farbe,w)
seite('punkfan','m',s_punk,t_punk,nase=4,brauenfarbe='haar',manschette=None)
F['punkfan']['aufdruck']=dict(schenkel=seitendruck('hobbyraum','gelb','tinte',134,664,54,42,-6),schiene=seitendruck('pfand','lila','druck1',152,808,42,33,5))
f=F['punkfan']; f['manschette']=festivalbaender(unterarmmass(' '.join(f['unterarm'][0].split()[::2]),' '.join(f['unterarm'][1].split()[::2]))) if len(f['unterarm'][0].split())>2 else festivalbaender(unterarmmass(*f['unterarm']))

# ================================================================ Corefan: breit und weich, riesiges Shirt mit unlesbarem Logo, Kappe, Scheitelpony, Strumpf mit Dachs
palette('corefan',dict(flanell=.7,kappe_=.7,strumpf=.7,pink=.74,shorts=.74),haut='#8FC4C2',haar='#26222E',iris='#8300E9',lippen='#6B3A78',top='#322F3D',hose='#8FC4C2',shorts='#5A5B4A',saum='#6E6F5B',flanell='#C22F44',karo='#1D1B25',pink='#F06CA8',druck1='#F3ECDA',druck2='#E42441',tinte='#1D1B25',
 kappe_='#4A2A7A',strumpf='#1F1D27',holz='#C99A5E',rot='#E42441',gelb='#E9B628',lila='#8300E9',tuerkis_='#2E9C96',faden='#F3ECDA',schluessel='#E9B628',lidton='#1D1B25',kajal='#1D1B25',orange='#E8772E',iro='#7FD13B',weiss='#FFFFFF')
PAL['corefan'].update(holz_s='#9A6F3C',hose_s=PAL['corefan']['haut_s'],kappe='#F3ECDA',kappe_s='#C9BFA8',schuh1='#F06CA8',schuh2='#F06CA8',schuh3='#F06CA8',schuh1_s='#B04A7A',schuh2_s='#B04A7A',schuh3_s='#B04A7A',sohle='#F3ECDA',sohle_s='#C9BFA8'); PAL['corefan'].pop('stiefel')
KX=.8
def karomuster(T,linien,quer_):
    T.s('karo',linien,7).s('karo',quer_,7)
def flanell_vorn(T):
    """Holzfaellerhemd um die Huefte geknotet"""
    for g_ in beidseits: T.fl('flanell',g_('70,574! 92,566! 100,620 106,690 104,742! 90,748 80,744! 78,680 70,620'),2.6); T.s('karo',[g_('86,574 92,640 92,744'),g_('74,616 86,620 100,614'),g_('78,664 90,668 105,662'),g_('80,712 90,716 105,710')],6)
    T.fl('flanell','-93,564! -40,580 0,584 40,580 93,564! 94,592! 40,606 0,610 -40,606 -94,592!',2.6).s('karo',['-92,578 -40,593 0,597 40,593 92,578']+[f'{x},{570+(1-abs(x)/94)*16:.0f} {x},{598+(1-abs(x)/94)*11:.0f}' for x in(-70,-44,44,70)],5)
    T.fl('flanell','-8,604! -20,640 -30,682! -20,694 -6,690! 2,650 6,606!',2.4).fl('flanell','4,604! 12,640 10,676! 22,686 34,678! 28,636 16,602!',2.4).s('karo',['-4,612 -12,650 -18,688','-22,652 -12,656 2,652','12,612 20,644 22,680','12,650 22,652 30,646'],5)
    T.fl('flanell','-13,584! 0,578 14,584! 16,604 4,614 -10,610 -16,600',2.4)
def paesse(T):
    """drei Umhaengekarten am Karabiner"""
    for x,y,w,f_,n in((-58,664,9,'gelb','dackel'),(-44,672,-7,'druck1','fan'),(-52,680,2,'tuerkis_','toast')):
        q=lagen(x,y,w,KX); T.l([(-50,596,0),*q('0,-30')],3.6).s('rot',[[(-50,596,0),*q('0,-30')]],1.8); T.fl(f_,q('-18,-30! 18,-30! 18,30! -18,30!'),2).f('tinte',q('-18,-30! 18,-30! 18,-21! -18,-21!')); logo(T,n,x,y+4,32,'tinte' if f_!='tuerkis_' else 'druck1',w,KX)
def core_extra(T):
    weit(T,612); logo(T,'mutti',0,430,112,'druck1',0,KX)
    loeffel(T,0,520,96,42,KX); loeffel(T,0,520,96,-42,KX); topflappen(T,0,520,1.05,KX)
    T.fl('top','-42,306! -30,328 0,342 30,328 42,306! 50,314! 36,340 0,356 -36,340 -50,314!',2.3)
    # Kropfband aus Leder mit Ring, darunter eine Kugelkette
    T.fl('tinte','-25,299! 0,309 25,299! 26,309! 0,322 -26,309!',2); ringe(T,'metall',0,318,5,6,2.4)
    flanell_vorn(T); paesse(T)
def core_haar(t,lang_=404):
    """langes glattes Haar mit gefaerbten Balken wie ein Waschbaerschwanz"""
    for g_ in beidseits:
        t.fl('haar',g_(f'30,176! 58,192 70,226 74,262 86,290! 78,292 80,322 92,348! 80,348 78,376 84,{lang_}! 66,{lang_-14}! 58,{lang_+8}! 48,{lang_-12}! 40,{lang_-2}! 36,330 34,250')).ls([g_(f'56,214 66,290 66,{lang_-24}'),g_(f'46,230 52,310 52,{lang_-20}')],1.4)
        for y,x in((300,72),(328,74),(358,73)): t.f('pink',g_(f'{x},{y}! {x-13},{y+4}! {x-12},{y+15}! {x+1},{y+11}!'))
def core_basis(t):
    core_haar(t); schaedel(t,44,297,26,240,ohren=False)
    for x,y in((-31,266),(35,265)): t.k('backe',x,y,8.5,0,6)
    # Pony faellt quer ueber die Stirn
    t.fl('haar','42,200! 48,222 50,250 47,274! 42,262 40,240 33,222! 18,214 2,217 -12,226 -26,242! -22,226 -14,214! -30,220 -42,238 -47,268! -51,240 -48,214 -42,200!').ls(['30,204 6,208 -14,218','38,206 44,224 45,246','-30,206 -40,222 -45,246'],1.4)
    t.f('pink','8,203! 24,203! 6,209 -10,217 -20,230! -16,216 -6,208')
    # Kappe mit geradem Schirm
    t.fl('kappe_','-51,206! -56,178 -44,152 -16,141 18,141 47,152 60,178 55,206! 2,198').sch('kappe__s',(('47,152 60,178 55,204'),9)).ls(['-28,146 -34,170 -32,198','32,146 39,170 36,198'],1.4).k('kappe_',2,141,5,1.8)
    logo(t,'schmerz',2,176,54,'druck1')
    t.fl('kappe_','-54,203! -30,194 2,191 36,194 58,203! 68,212 64,219! 34,211 2,208 -30,211 -60,219! -64,212',2.6).f('kappe__s','-58,214! -30,207 2,204 34,207 62,214! 64,219! 34,211 2,208 -30,211 -60,219!').k('gelb',48,205,4.6,1.4)
def core_nase(t): t.l('-3,254 -7,262 -3,267 3,268 9,266 11,260',2.3).f('haut_s','-4,264.6! 3,262 9,264! 3,267.6')
def core_davor(t):
    # Kajal mit Schwung, Septumring, zwei Stecker unter der Lippe, Tunnel im Ohrlaeppchen
    for g_,x in((-1,-18),(1,22)): t.l([(x+g_*11,242,0),(x+g_*15,239,0),(x+g_*19,234,0)],3).l([(x-9,249,0),(x,251.5,0),(x+9,248.6,0)],2)
    t.l('-1.5,266 -3.5,273 3,276.5 9.5,273 7.5,266',4).s('metall',['-1.5,266 -3.5,273 3,276.5 9.5,273 7.5,266'],2)
    for x in(-5,11): t.k('metall',x,292.4,2.3,1.2)
    for g_ in beidseits: X=g_('48,270')[0][0]; t.k('gelb',X,270,6.6,2).k('tinte',X,270,3.2,0)
PAL['corefan']['backe']='#D98AA6'
gesicht('corefan',core_basis,core_nase,44,297,242,mund=(3,283,14),augen=A(rechts=(-18,242,12.4,9),links=(22,241.4,11.8,9)),iris=6.4,blick=(0,-1.2),lid=.8,brauen=A(rechts=(-31,-9,227,3.6),links=(35,13,226,3.6)),brauenbogen=5,lippen=True,davor=core_davor)
def stulpen(P,n=4):
    """gestreifte Armstulpen, darueber zwei Festivalbaender"""
    def z(t):
        t.fl('tinte',[(*P(-.05,.1),1),(*P(.5,.15),0),(*P(1.05,.1),1),(*P(1.05,1.02),1),(*P(.5,1.08),0),(*P(-.05,1.02),1)],2)
        for i in range(n): v=.24+i*.2; t.s('pink',[[(*P(.02,v),0),(*P(.5,v+.05),0),(*P(.98,v),0)]],6)
        festivalbaender(P,2,.68,.17)(t)
    return z
def core_oberarm(t,s,vorn,m): logo(t,'gurke' if s=='links' else 'kuchen',102,424,44,'druck1' if s=='links' else 'pink',74*m,.66,m)
def core_schiene(t,s,vorn,m):
    # Kniestrumpf mit Bund und Logo, hochkant
    t.fl('strumpf','36,806! 64,812 88,806! 88.5,846 86.5,866 89,881! 66,886 42,881! 41,850',2.4).fl('pink','35,804! 64,811 89,804! 89.5,816! 64,823 36,816!',2); logo(t,'dachs',65,852,50,'druck1',84*m,.62,m)
k=geruest('f',core_extra,False); k.pop('stiefel',None); k['stiefel']=K['fotofigur']['stiefel']; k['schuhart']='chuck'; k['schatten']['ober']=[]; k['armlinien']=dict(ober=[],unter=[])
k['kurzhose']=dict(innen='4,622 8,660 16,704!',aussen='92,622 93.5,660 91,712!',saum='12,700! 52,710 94,704! 95,728! 53,736 15,724!',linien=['14,718 53,729 94,722','74,640 76,700'],taschen=['64,648! 92,646! 92,690! 65,692!'],lang=True)
k['unterarmflecken']=stulpen(unterarmmass('84,494 97.5,540','121,490 125.4,542')); k['aufdruck']=dict(oberarm=core_oberarm,schiene=core_schiene); k['vorn']['schenkellinien']=[]; k['vorn']['schienenlinien']=['52,772 58,776 66,775']; K['corefan']=k
statur('corefan',schulter=1.1,brust=1.3,bauch=1.42,huefte=1.36,arm=1.56,unterarm=1.26,bein=1.38,knie=1.34,mitte=34,kopf=44,abstand=20,hand=1.04,schuh=1.2,seite=dict(bein=1.24,knie=1.2))
# ---------------- Corefan von hinten: Tourdaten
def core_h(T):
    h_weit('bund',612)(T); logo(T,'tour',0,462,116,'druck1',0,KX)
    for g_ in beidseits: T.fl('flanell',g_('4,584! 92,566! 104,640 112,720 108,760! 70,772 40,762 4,770!'),2.6)
    T.f('flanell','-8,590! 8,590! 8,762! -8,762!'); T.s('karo',[f'{x},{582-abs(x)*.12:.0f} {x*1.14:.0f},680 {x*1.18:.0f},760' for x in(-78,-40,0,40,78)]+[f'{-w},{y} 0,{y+10} {w},{y}' for y,w in((622,99),(668,105),(714,110))],6)
    aufnaeher(T,'toast',0,686,72,40,'tinte','druck1',-3,KX+.1); T.fl('flanell','-93,564! -40,578 0,582 40,578 93,564! 94,590! 40,604 0,608 -40,604 -94,590!',2.6).s('karo',['-92,577 -40,591 0,595 40,591 92,577'],5)
hinten('corefan','f',core_h,weitform(612),ohne_taschen=True)
def core_kopf_h(t):
    r=pts('0,160 30,166 60,192 70,226 74,262 86,290! 78,292 80,322 92,348! 80,348 78,376 84,404! 66,390! 54,412! 36,394! 18,414! 0,398!'); t.fl('haar',r+[(-x,y,c) for x,y,c in reversed(r) if x]).sch('haar_s',(('60,192 70,226 74,262 78,300 79,340 78,376'),10)).ls(['-40,230 -46,320 -44,392','-20,236 -22,320 -20,396','0,230 1,320 0,392','20,236 22,320 20,396','40,230 46,320 44,392'],1.4)
    for g_ in beidseits:
        for y,x in((300,75),(328,77),(358,76)): t.f('pink',g_(f'{x},{y}! {x-18},{y+4}! {x-17},{y+15}! {x+1},{y+11}!'))
    q=pts('0,141 26,142 50,154 60,180 55,216! 28,224 0,226'); t.fl('kappe_',q+[(-x,y,c) for x,y,c in reversed(q) if x]).sch('kappe__s',(('50,154 60,180 55,214'),9)).ls(['0,142 0,200','-28,146 -36,176 -34,222','28,146 36,176 34,222'],1.4).k('kappe_',0,141,5,1.8)
    t.fl('haar','-20,224! -16,206 0,200 16,206 20,224! 0,227',2.2).fl('kappe_','-23,228! 0,231 23,228! 23,219! 0,222 -23,219!',2); return t
HINTEN['corefan']=core_kopf_h
# ---------------- Corefan von der Seite
def s_core(t,m):
    t.fl('haar',m('76,196! 90,180 130,172 176,182 192,216 198,270 202,330 200,392! 186,384! 176,398! 162,386! 148,398! 134,384! 128,340 130,290 122,250 112,226! 104,212 92,206')).sch('haar_s',(m('192,216 198,270 202,330 200,390'),10)).ls([m(q) for q in('130,206 146,270 146,382','152,204 166,280 166,380','172,208 184,280 184,376')],1.4)
    for y in(292,322,352): t.f('pink',m(f'130,{y}! 150,{y+4}! 149,{y+16}! 129,{y+12}!'))
    # Pony und Straehne vor dem Ohr
    t.fl('haar',m('72,192! 70,200 74,210 71,222! 84,218 94,208! 100,212 104,226 107,244! 113,232 114,220! 119,240 121,262 117,284! 128,262 131,232 126,194!'),2.4).ls([m('78,198 86,206 82,212'),m('112,204 120,226 122,250')],1.3).f('pink',m('94,198! 103,198! 104,212 107,228! 101,214 96,207!'))
    t.k('gelb',*m('142,250')[0][:2],6.8,2).k('tinte',*m('142,250')[0][:2],3.3,0)
    t.fl('kappe_',m('70,194! 64,166 82,143 122,134 164,142 187,168 191,204! 150,204 110,198')).sch('kappe__s',(m('164,142 187,168 191,202'),9)).ls([m('122,136 116,166 118,196'),m('150,140 158,170 158,200')],1.3).k('kappe_',*m('124,133')[0][:2],4.6,1.8)
    logo(t,'schmerz',*m('91,174')[0][:2],34,'druck1',-4,.72); t.fl('kappe_',m('74,186! 50,184 28,188 14,194! 16,201! 44,200 76,202 100,204!'),2.6).f('kappe__s',m('16,201! 44,200 76,202 100,204! 80,198 44,195 15,197!'))
SEITMAL['corefan']=lambda t,m:(t.k('backe',*m('96,240')[0][:2],8,0,5.6),t.l(m('97,217 104,214 109,208'),3).l(m('80,224.6 88,224.6 95,220'),2),t.l(m('66,241 62,246 66,250 71,247'),3.8).s('metall',[m('66,241 62,246 66,250 71,247')],1.9),t.k('metall',*m('76,268')[0][:2],2.2,1.2))
def core_seite(T):
    logo(T,'mutti',88,430,64,'druck1',3,.62); loeffel(T,84,522,82,36,.5); loeffel(T,84,522,82,-36,.5); topflappen(T,84,522,.9,.55)
    T.fl('tinte','90,302! 118,312 150,300! 152,310! 120,324 92,314!',2)
def core_vor(T):
    s_weit(612,core_seite)(T)
    T.fl('flanell','104,590! 200,578! 210,640 216,716 212,764! 170,774 128,764! 118,700 110,640',2.6).s('karo',['130,596 140,680 146,764','166,592 176,680 180,766','196,586 206,680 208,760','112,630 160,640 208,628','118,676 164,686 213,674','124,722 168,732 214,720'],6)
    aufnaeher(T,'toast',170,690,54,32,'tinte','druck1',-4,.9)
    T.fl('flanell','58,572! 100,590 160,590 201,570! 202,596! 160,616 100,616 58,600!',2.6).s('karo',['60,586 100,603 160,603 200,583','84,582 85,610','122,592 122,616','164,590 165,614'],5)
    T.fl('flanell','62,592! 54,630 50,672! 62,682 76,674! 80,630 78,596!',2.4).s('karo',['70,600 64,640 62,678','54,640 66,644 78,638'],5)
neu_seite('corefan',s_core,core_vor,nase=0,lippen=True,manschette=None,lang_=False)
f=F['corefan']; f['schatten']['oberarm']=[]; f['armlinien']={n:[] for n in f['armlinien']}; f['hosenlinien']=dict(schenkel=[],schiene=['122,790 130,796 140,796'])
f['kurzhose']=dict(vorn='72,612 80,660 90,712!',hinten='190,612 184,660 178,712!',saum='84,704! 132,714 184,704! 182,732! 134,740 90,730!',linien=['88,724 134,733 182,725','140,640 142,704'],taschen=['112,646! 158,644! 160,690! 114,692!'])
f['oberarmfarbe']=lambda t:logo(t,'gurke',146,398,64,'druck1',80,.7)
f['manschette']=stulpen(unterarmmass('133,480 121,530','170,482 154,536'))
f['aufdruck']=dict(schiene=lambda t:(t.fl('strumpf','121,806! 150,812 180,806! 180,850 179,866 180,893! 150,898 123,893! 126,868 126,842',2.4).fl('pink','120,802! 150,810 181,802! 181,815! 150,823 122,815!',2),logo(t,'dachs',153,855,52,'druck1',86,.7)))
teamgesicht.anmelden(F)
NAMEN=('punkfan','corefan')
if __name__=='__main__': # python3 tools/figuren/rig/fans.py baut nur diese beiden
    import sys,rig
    from bau_frontal import baue
    ziel=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else pathlib.Path(__file__).resolve().parents[3]/'shared/brand/figuren/rigs'
    for n_ in NAMEN:
        for endung,t_ in(('',rig.baue(n_)),('_front',baue(n_,'vorn',None)),('_ruecken',baue(n_,'hinten',None))): (ziel/f'{n_}{endung}.svg').write_text(t_)
