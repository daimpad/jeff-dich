"""Die Truppe um Sickelzahn (sickelzahn.py): 'pfauenfigur', sein Freund mit Spiegeln im Pfauenrad, und 'spiegelfigur', die Schoene
mit dem Handspiegel. Das Rad liegt als Faecher einzelner Federn hinter dem Koerper, rigs/rad.js klappt es mit dem Wert 'rad' auf.
Der Handspiegel ist ein Gegenstand der rechten Hand wie das Mikrofon (instrument: 'spiegel')."""
import copy,math
from form import pts,Teil,abtasten,gedreht
import koepfe,rumpf,teamgesicht
from sickelzahn import SEITEN,LEER,rechts,links,sym,bluete,sakko,schuh_frontal,schuh_seite,manschette
M_=lambda m:(lambda f:lambda s:m(f(s)))
# ---------------------------------------------------------------- Pfauenfigur
PFAU=dict(haut='#2F9FB8',haut_s='#237C93',haut_h='#7FD6E2',haar='#1B4F9C',haar_s='#143C78',haar_h='#4C86D6',iris='#E9B628',lippen='#1D6F86',zunge='#B5473A',weiss='#FFFFFF',top='#1F7F8C',top_s='#17626C',jacke='#123C4A',jacke_h='#2B7487',jacke_s='#0B2833',
 revers='#0E8F6B',revers_h='#5CD6A8',hose='#123C4A',hose_s='#0B2833',schwarz='#123C4A',lack='#0B1F28',schuh1='#0B1F28',glanz='#BFF3F0',metall='#E9B628',gold='#E9B628',feder='#0E8F6B',feder2='#1B4F9C',feder_t='#1C7F8E',
 spiegel='#BFE3EA',spiegel_h='#FFFFFF',kobalt='#2A4FA8',kobalt_h='#6D93DC',glasur='#F3F4F1')
def feder(pal,R,gr,farbe,hinten):
    t=Teil(pal).fl(farbe,f'0,0! {-24*gr},{-R*.5} {-43*gr},{-R*.86} 0,{-R-50*gr} {43*gr},{-R*.86} {24*gr},{-R*.5}',2.8)
    for i in range(5): y=-R*(.4+.1*i); b=(18+i*5)*gr; t.ls([f'0,{y} {-b*.6},{y-10} {-b},{y-24}',f'0,{y} {b*.6},{y-10} {b},{y-24}'],1.4)
    t.l(f'0,0 0,{-R+34*gr}',4 if hinten else 3); y=-R-4*gr
    if hinten: return t.k('gold',0,y,24*gr,2.4,30*gr) # von hinten sieht man nur die Fassung
    t.k('gold',0,y,29*gr,2.6,35*gr).k('spiegel',0,y,22.5*gr,1.6,28*gr).f('spiegel_h',f'{-15*gr},{y-6*gr}! {-4*gr},{y-24*gr} {4*gr},{y-24*gr}! {-13*gr},{y+8*gr}!')
    t.k('haut',0,y+3*gr,12.5*gr,1.5,16*gr).f('haar',f'{-13*gr},{y}! {-10*gr},{y-15*gr} 0,{y-18*gr} {10*gr},{y-15*gr} {13*gr},{y}! 0,{y-7*gr}')
    return t.ls([f'{-7*gr},{y+2*gr} {-4*gr},{y} {-1.5*gr},{y+2*gr}',f'{7*gr},{y+2*gr} {4*gr},{y} {1.5*gr},{y+2*gr}',f'{-6*gr},{y+9*gr} 0,{y+13*gr} {6*gr},{y+9*gr}'],1.4)
def rad(pal,x,y,hinten=False,schmal=1,neige=(0,0)):
    """data-rad je Feder: Winkel offen, Winkel und Groesse geschlossen. data-radneige am Faecher: Neigung geschlossen, offen"""
    o=''
    for R,ws,gr,farbe,k in((400,range(-100,101,20),1,'feder',.88),(305,range(-90,91,20),.86,'feder_t',.96)):
        for w in sorted(ws,key=lambda w:-abs(w)): zu=(1 if w>=0 else -1)*(180-abs(w)*.085); o+=f'<g data-rad="{w},{zu:g},{k:g}" transform="rotate({zu:g}) scale({k:g})">{feder(pal,R,gr,farbe,hinten)}</g>'
    return f'<g data-radneige="{neige[0]},{neige[1]},{x},{y},{schmal}" transform="translate({x} {y}) rotate({neige[0]}) scale({schmal} 1)">{o}</g>'
def schuppen(T,f,x0,x1,y0,y1):
    y,r=y0,0; q=[]
    while y<y1:
        x=x0+(8 if r%2 else 0)
        while x<x1: q.append(f(f'{x-7},{y} {x},{y+8} {x+7},{y}')); x+=16
        y+=12; r+=1
    return T.ls(q,1.2)
def krause(T,winkel,cx,cy,rx,ry):
    """Federkragen"""
    for w in winkel:
        a=math.radians(w); u,v=math.sin(a),math.cos(a); x,y=cx+u*rx,cy+4+v*ry; ix,iy=cx+u*rx*.34,cy+v*8
        T.fl('feder' if abs(w)!=56 else 'feder2',f'{ix:.1f},{iy:.1f}! {ix+(x-ix)*.65-v*11:.1f},{iy+(y-iy)*.65+u*11:.1f} {x:.1f},{y:.1f}! {ix+(x-ix)*.65+v*11:.1f},{iy+(y-iy)*.65-u*11:.1f}',2)
    return T
def anstecker(T,x,y,r): return bluete(T.k('glasur',x,y,r,1.8),x,y,r*.72) # Porzellanbluete, das Freundschaftszeichen zu Sickelzahn
def pfau_vorn(T):
    schuppen(T.fl('top','-40,304! 40,304! 40,420! 2,500! -2,500! -40,420!',0),rechts,-32,36,330,470); sakko(T); krause(T,(-78,-56,-34,34,56,78),0,296,78,46)
    T.fl('gold','-34,292! 0,302 34,292! 36,306! 0,318 -36,306!',2.2).fl('kobalt','-4,316! -30,304! -28,332! -4,322! 4,322! 28,332! 30,304! 4,316!',2).k('gold',0,319,5,1.6); return anstecker(T,68,400,13)
def pfau_hinten(T):
    T.fl('jacke',sym('0,300! 30,300 52,308! 60,314 84,324 104,338! 100,366 94,392 92,410! 88,450 88,490 100,540 108,590! 84,602 60,606! 30,612 0,612!'))
    for f,d in SEITEN: T.sch('jacke_s',(f('92,410 88,450 88,490 100,540 107,586'),12*d)).f('jacke_h',f('80,350! 86,350! 82,390 78,430! 74,430!'))
    T.ls(['0,340 0,470 0,611'],1.6); return krause(T,(-78,-56,-34,-12,12,34,56,78),0,292,80,50).fl('gold','-34,288! 0,296 34,288! 36,302! 0,311 -36,302!',2.2)
def kroenchen(t,m,cx,cy,winkel):
    for w,l in winkel: a=math.radians(w-90); x,y=cx+l*.9*math.cos(a),cy+l*math.sin(a); t.l(m(f'{cx+(x-cx)*.2:.1f},{cy-4} {cx+(x-cx)*.55:.1f},{cy+(y-cy)*.6:.1f} {x:.1f},{y:.1f}'),3.6).fl('feder2',m(f'{x:.1f},{y-13:.1f} {x+7:.1f},{y:.1f} {x:.1f},{y+8:.1f} {x-7:.1f},{y:.1f}'),2); p=m([(x,y+1,0)])[0]; t.k('gold',p[0],p[1],3.2,0)
    return t
PM=koepfe.masz(0,298,1.13,298); P_AUGE='9.5,227.5! 16,222.5 25,221.5 34,223.5! 29,231.5 19,233.4 12,231'; P_MUND='-17,267 -8,268.4 2,268 12,265 20,260.6'
def pfau_kopf(N):
    m=PM; o={}; g=M_(m)
    def basis():
        t=kroenchen(N(),m,0,176,((-34,74),(-17,88),(0,96),(17,88),(34,74))); t.f('haut_s',m('-29,262! 29,262! 29,296! 14,304 0,306 -14,304 -29,296!')).fl('haut',m(sym('0,172 28,177 43,196 46,222 43.5,248 37,268 24,286 11,295 0,296')),3.4)
        for f,d in SEITEN: t.sch('haut_s',(g(f)('45.5,226 43.5,248 37,268 24,286 11,295'),7*d))
        return t
    def augen(t,zu):
        for f,_ in SEITEN: t.f('haut_h',g(f)('6,226! 12,214 26,211 38,219! 34,233 24,238 12,235!'))
        if not zu: t.roh(teamgesicht.AN)
        for f,d in SEITEN:
            q=g(f); x,y=m([(21.5*d,227,0)])[0][:2]
            if zu==d: t.l(q('9,227! 16,232 26,231 36,224!'),3.4)
            else: t.f('weiss',q(P_AUGE)).k('iris',x,y,5.8,0,5.4).k('linie',x,y,3,0,3.3).k('weiss',x-1.8,y-1.8,1.4,0).l(q('8.5,228! 16,222.5 25,221.3 37,223!'),3.6).l(q('13,232.6 20,235 29,232.4'),1.5)
        return t if zu else t.roh(teamgesicht.AUS)
    def rest(n,t):
        t.f('haar',m('8.5,209! 11,202! 24,195 35,197 43,206! 32,203 20,204!')).f('haar',m('-8.5,213! -10,207! -22,204.5 -32,206 -41,213! -31,211 -20,210!')).l(m('-7.5,248 -4.5,252.5 0,254 4.5,252.5 7.5,248'),2.1).f('haut_h',m('-2,214! 2,214! 2.8,238 0,243 -2.8,238'))
        if n in('neutral','zwinkern'): t.fl('weiss',m('-17,265.6! -8,267.6 3,267 13,263.6 22,258! 18,268 10,274.6 0,277 -9,274.6'),2.6)
        elif n=='lachen': t.fl('mund',m('-22,261! -10,264.6 0,265 10,264.4 23,259! 18,275 8,283 0,284 -10,282 -18,274'),2.6).f('weiss',m('-19.4,263.6! -10,266 0,266.4 10,265.8 20.6,261.8! 17,269.6 8,272.6 -8,273 -16,270.6')).f('zunge',m('-9,281.4! -4,277.4 6,277.4 9,281! 0,283'))
        elif n=='singen': t.fl('mund',m('-13,264! 0,261.4 13,264! 13,275 6,283 0,284 -6,283 -13,275'),2.6).f('weiss',m('-10.6,265.4! 0,263.2 10.6,265.4! 9,269.4 0,270.4 -9,269.4'))
        else: t.l(m(P_MUND),2.6)
        t.l(m('-6,288.4 1,289.6 7,288' if n in('lachen','singen') else '-6,284 1,285.4 7,284'),1.6)
        # Federkappe laeuft in der Stirn spitz zu
        t.fl('haar',m('0,206! 10,192 26,190 41,204! 44,226 46,250 41,266! 56,246 60,214 52,184 32,164 0,156 -32,164 -52,184 -60,214 -56,246 -41,266! -46,250 -44,226 -41,204! -26,190 -10,192'),3.4)
        for f,_ in SEITEN: t.f('haar_h',g(f)('20,170! 38,178 50,198 53,218! 44,196 32,182'))
        return t.ls([m(f'{i*11-5},{y+abs(i)*4} {i*11},{y+5+abs(i)*4} {i*11+5},{y+abs(i)*4}') for y,k in((170,3),(182,4)) for i in range(-k,k+1) if abs(i)>1 or y<175],1.5)
    for n in('neutral','lachen','singen','ernst','zwinkern'): o[n]=str(rest(n,augen(basis(),1 if n=='zwinkern' else 0)))
    return teamgesicht.leben('pfauenfigur',o,m,N().pal)
def pfau_kopf_hinten(t):
    m=PM; kroenchen(t,m,0,176,((-34,74),(-17,88),(0,96),(17,88),(34,74))).fl('haar',m(sym('0,156 32,164 52,184 60,214 56,244 42,268 24,282! 12,274 0,286!')),3.4)
    for f,_ in SEITEN: t.f('haar_h',M_(m)(f)('20,170! 38,178 50,198 53,218! 44,196 32,182'))
    return t.ls([m(f'{i*13-6+(6.5 if r%2 else 0)},{y} {i*13+(6.5 if r%2 else 0)},{y+6} {i*13+6+(6.5 if r%2 else 0)},{y}') for r,y in enumerate(range(186,262,15)) for i in range(-3,3+(r%2==0))],1.5)
PROFIL='77,170! 73,184 71.5,198 74.5,211 71,223 63.5,235.5 65,239.6 72.5,242.5! 71.5,246.5 69,250.6 71,254'
KIEFER='71,254! 69.4,258 71,264 73.5,269 72.4,277 75,284.5 81,289 90,288.6! 108,280! 130,256! 138,240! 130,226! 118,230! 90,250.6! 79,254.6!'
def profil(t):
    t.f('haut',PROFIL+'! 79,254.6 90,250.6! 96,262 108,264 124,254! 146,247! 158,240! 158,178! 112,160! 82,166!')
    return t.l(PROFIL,3).l('70,239.4 73.4,237.4 76.6,239.6',2).l('92.4,245.6 95,250 93,254.6',1.7)
def pfau_seite(t):
    I=lambda p:pts(p); kroenchen(t,I,128,146,((-30,62),(-10,74),(10,80),(30,76),(50,64))); profil(t).f('haut_h','76,213! 82,203 94,201 104,209! 101,220 91,227 79,224')
    t.fl('haar','77,186! 74,170 84,150 104,138 130,134 158,140 180,158 191,184 190,212 180,238 164,262! 150,268 136,262! 122,252 112,234 110,214! 106,200 96,192!')
    t.f('haar_h','104,148! 132,142 160,152 178,176! 160,160 134,152 108,156!'); return t.ls([f'{x-6},{y} {x},{y+7} {x+7},{y-1}' for x,y in((128,176),(146,172),(163,184),(134,194),(152,192),(171,204),(130,214),(148,212),(166,224),(140,234),(157,238))],1.4)
def pfau_rumpf(T):
    T.f('haut','88,286! 98,286 104,296 106,316! 100,338! 164,338! 160,290 156,236! 122,246!').f('haut_s','90,289! 118,274 158,250! 159,280! 134,300 105,304! 100,292').ls(['88,288.6 98,289 104,298 106,314','158,244 160,270 162,300'],3)
    schuppen(T.fl('top','104,322! 88,344 78,374 74,404 75,440 80,478! 124,470! 122,326!'),rechts,86,108,356,450)
    T.fl('jacke','112,324! 98,350 90,384 84,420 80,452 79,482! 72,520 66,558 66,592! 92,606 144,608 198,594! 196,556 187,520 183,470 189,424 190,392 186,364 177,336 166,308! 146,322 128,330!')
    T.sch('jacke_s',('189,424 183,470 187,520 196,556 198,590',11)).f('jacke_h','98,410! 104,408! 98,460 92,520 88,586! 80,584! 84,520 92,456').fl('revers','116,322! 104,336 94,356! 86,384! 98,388! 90,402! 80,474! 98,440 112,404 126,340!',2.4).s('revers_h',['101,398 95,422 87,450'],3).k('metall',82,488,3.4,1.6,4.4).k('metall',79,514,3.4,1.6,4.4)
    krause(T,(-70,-46,-22,4,30,56,78),134,300,62,46); T.fl('gold','103,300! 130,300 161,284! 165,300! 138,316 105,316!',2.2); return T.fl('kobalt','106,313! 90,304! 86,332! 104,326!',2).k('gold',107,320,4,1.6,5)
# ---------------------------------------------------------------- Spiegelfigur
SCHOENE=dict(haut='#D9A2EA',haut_s='#B679CD',haut_h='#F5D6FB',haar='#EE4F8B',haar_s='#BF2F69',haar_h='#FFB65C',iris='#12A79B',iris_h='#7CF0DC',lippen='#E42441',lippen_h='#FF8F9C',lidton='#35C9BA',zunge='#B5473A',weiss='#FFFFFF',top='#3B1259',top_s='#2A0B42',
 jacke='#6B2A9C',jacke_s='#4C1A74',jacke_h='#A062D6',revers='#EE4F8B',revers_h='#FFA3C4',hose='#6B2A9C',hose_s='#4C1A74',schwarz='#6B2A9C',lack='#E9B628',schuh1='#E9B628',glanz='#FFF0B8',metall='#E9B628',gold='#E9B628',ring='#E9B628',perle='#FFF6E6',
 stein='#35C9BA',stein2='#E42441',spiegel='#BFE3EA',spiegel_h='#FFFFFF')
def juwel(T,farbe,x,y,a,b=None,w=1.8):
    """geschliffener Stein mit Lichtkante in goldener Fassung"""
    b=b or a; T.k('gold',x,y,a+2.4,w,b+2.4).k(farbe,x,y,a,1.2,b); return T.f('weiss',f'{x-a*.55:.1f},{y-b*.1:.1f}! {x-a*.1:.1f},{y-b*.65:.1f}! {x+a*.12:.1f},{y-b*.4:.1f}! {x-a*.3:.1f},{y+b*.1:.1f}!')
def perlen(T,linie,n,g=3.6):
    q=abtasten(linie,12); L=[0]
    for a,b in zip(q,q[1:]): L.append(L[-1]+math.dist(a,b))
    for i in range(n):
        z=L[-1]*i/(n-1); j=max(k for k in range(len(q)-1) if L[k]<=z+1e-6); u=(z-L[j])/max(L[j+1]-L[j],1e-6); T.k('perle',q[j][0]+(q[j+1][0]-q[j][0])*u,q[j][1]+(q[j+1][1]-q[j][1])*u,g,1.3)
    return T
def ohrring(T,x,y,s=1):
    """Kronleuchter: Stein, Bogen und drei Tropfen"""
    T.fl('gold',f'{x-10*s},{y+15*s}! {x},{y+4*s} {x+10*s},{y+15*s}! {x},{y+20*s}',1.8)
    for d,l in((-8,9),(8,9),(0,15)): T.l(f'{x+d*s},{y+16*s} {x+d*s},{y+(17+l)*s}',1.6); T.k('stein2' if d else 'stein',x+d*s,y+(20+l)*s,(3.4 if d else 4.6)*s,1.6,(5 if d else 7)*s)
    return juwel(T,'stein',x,y,4.4*s)
def reifen(t,x,y,w,h):
    """gestapelte Armreifen ueber dem Aermel"""
    for i,(l,f) in enumerate(((-31,'gold'),(-22,'perle'),(-13,'gold'),(-3,'gold'))):
        b=h+1.5-abs(i-3)*.2; t.fl(f,gedreht(f'{-b},{l-4}! 0,{l+.5} {b},{l-4}! {b+.8},{l+3}! 0,{l+8} {-b-.8},{l+3}!',w,(0,0),x,y),2)
    for l,f in((-29,'stein2'),(-11,'stein'),(-1,'stein2')):
        for a in(-9,0,9): q=pts(gedreht(f'{a},{l+(3.6 if a==0 else 2.6)}',w,(0,0),x,y))[0]; t.k(f,q[0],q[1],2.5,1.1)
    return t
def handspiegel(h):
    """Griff quer durch die Faust, das Glas steht auf der Daumenseite"""
    x=1/abs(h.d); r=lambda s:h.pp([(a*x,b,c) for a,b,c in pts(s)]); c=h.p((-104*x,54.5)); l=h.l; k=lambda f,a,b,w:h.T.k(f,c[0],c[1],round(a*l,1),w,round(b*l,1))
    h.T.fl('gold',r('-58,49! 44,50! 52,54.5 44,59! -58,60!'),2.4); k('gold',47,40,2.8); k('spiegel',39,32,2)
    for i in range(10): a=math.radians(36*i); h.T.k('stein2' if i%2 else 'stein',c[0]+43.5*l*math.cos(a),c[1]+36.5*l*math.sin(a),2.6*l,1)
    h.T.f('spiegel_h',r('-126,44! -100,28 -88,28! -122,58!')).f('spiegel_h',r('-116,68! -80,36 -74,42! -106,72!')); return h
JACKE='36,304! 56,313 78,322! 90,336! 88,362 81,386 76,408! 67,444 65,472 77,520 91,562 96,590! 72,603 46,606! 24,597 10,562! '
def schoen_vorn(T):
    T.fl('top','-34,316! 34,316! 34,420! 2,490! -2,490! -34,420!',0).f('haut','-26,300! 26,300! 22,340 0,392! -22,340').f('haut_s','-26,296! 26,296! 20,318 0,326 -20,318').l('-27,306! -22,340 0,392! 22,340 27,306!',2.2)
    for f,d in SEITEN:
        T.fl('jacke',f(JACKE+'-3,494! -3,482! 22,410 38,350')).sch('jacke_s',(f('76,408 67,444 65,472 77,520 91,562 95,586'),10*d)).f('jacke_h',f('52,410! 59,408! 50,456 52,506 64,560 68,592! 60,594! 50,556 42,506 42,452'))
        T.fl('revers',f('34,300! 50,309 64,320! 68,346! 53,347! 57,359! 38,404 -2,482! 16,390 31,342'),2.4).s('revers_h',[f('49,364 36,394 18,424')],3).fl('jacke',f('46,536! 76,530! 80,543! 49,550!'),2)
    juwel(juwel(T,'stein',4,492,4.4),'stein',4,516,4.4)
    for w in range(0,360,45): a=math.radians(w); T.fl('gold',f'{62+7*math.cos(a-.4):.1f},{378+7*math.sin(a-.4):.1f}! {62+17*math.cos(a):.1f},{378+17*math.sin(a):.1f}! {62+7*math.cos(a+.4):.1f},{378+7*math.sin(a+.4):.1f}!',1.6)
    juwel(T,'stein2',62,378,7)
    # Kollier: Halsreif, Perlen in drei Reihen, Tropfen und ein grosser Anhaenger
    T.fl('gold','-27,304! 0,316 27,304! 30,317! 0,331 -30,317!',2)
    for x,y in((-20,314.5),(-10,319),(0,320.6),(10,319),(20,314.5)): T.k('stein' if x%20 else 'stein2',x,y,3.4,1.2)
    for q,n in(('-33,322 -24,338 0,347 24,338 33,322',14),('-37,328 -28,352 0,363 28,352 37,328',16),('-40,334 -31,366 0,381 31,366 40,334',18)): perlen(T,q,n)
    for x,y in((-29,378),(-16,389),(16,389),(29,378)): T.k('stein2',x,y,4,1.6,6.4)
    return juwel(T,'stein',0,402,11,14,2.2)
def schoen_hinten(T):
    T.fl('jacke',sym('0,302! 30,302 '+JACKE.replace('36,304!','44,306!').replace('24,597 10,562!','30,610 0,611!')))
    for f,d in SEITEN: T.sch('jacke_s',(f('76,408 67,444 65,472 77,520 91,562 95,586'),10*d)).f('jacke_h',f('70,350! 76,350! 68,392 58,440! 54,440!'))
    return T.ls(['0,340 0,470 0,610','40,344 36,410 34,470 42,540 50,604','-40,344 -36,410 -34,470 -42,540 -50,604'],1.5)
SM=koepfe.masz(0,296,1.17,296); S_AUGE='4,229! 8,213 19,204.5 31,205.5 42,219! 38.5,234 28,242.5 14,240.5'; S_MUND='-17,268.5 -9,268.6 -4,270.6 0,269.4 4,270.6 9,268.6 17,268.5'
S_LIPPEN='-17,268.5! -12,261.4 -5,256.6 0,259.8 5,256.6 12,261.4 17,268.5! 12.5,277.6 6,283.4 0,284.6 -6,283.4 -12.5,277.6'
WIMPERN=((13,-6,-1),(21,-8,1),(28.5,-10,4),(35,-11.5,8),(40,-11,12)) # x, Laenge, Neigung nach aussen
def wimpern(t,oben,l):
    """gebogene Wimpern im Ruhezustand, wie sie mimik.js aus 'zacken' zeichnet"""
    q=abtasten(oben,12)
    for x,h,n in l: y=min(q,key=lambda p:abs(p[0]-x))[1]; t.f('linie',f'{x-1.7:.1f},{y+1:.1f}! {x+n:.1f},{y+h:.1f}! {x+1.7:.1f},{y+1:.1f}!')
    return t
def diadem(t,m):
    t.fl('gold',m('-37,178! -20,167 0,163.6 20,167 37,178! 41,160! 30,164! 25,145! 14,155! 0,128! -14,155! -25,145! -30,164! -41,160!'),2.6)
    for x,y,f,a in((-41,158,'perle',3.4),(41,158,'perle',3.4),(-25,143,'perle',3.8),(25,143,'perle',3.8),(0,126,'perle',4.6)): t.k(f,*m([(x,y,0)])[0][:2],a,1.6)
    for x,y,f,a,b in((-20,159,'stein2',4,5),(20,159,'stein2',4,5),(0,150,'stein',6.4,8.4)): juwel(t,f,*m([(x,y,0)])[0][:2],a,b,1.2)
    return t
def schoen_kopf(N):
    m=SM; o={}; g=M_(m); R=lambda x,y:m([(x,y,0)])[0][:2]
    def basis():
        t=N().fl('haar',m('-40,176! -66,196 -76,228 -66,256 -80,282 -72,308 -84,336 -66,366! -50,362 -40,344! -32,322 -38,298 -44,276! -36,240'),3.2).fl('haar',m('40,176! 66,196 77,228 67,256 82,284 73,310 86,340 66,370! 50,364 40,346! 33,322 39,298 45,276! 36,240'),3.2)
        t.s('haar_h',[m('-62,206 -69,230 -58,258 -71,284 -63,310 -73,336'),m('62,206 70,230 59,258 73,286 64,312 75,340')],5).ls([m('-52,250 -50,274 -60,296 -50,322 -57,350'),m('52,250 51,274 62,298 51,324 57,354')],1.6)
        t.f('haut_s',m('-22,262! 22,262! 22,297! 12,304 0,306 -12,304 -22,297!')).fl('haut',m(sym('0,170 28,175 45,193 49,219 46,244 36,266 21,286 8,295.4 0,296.2')),3.4)
        for f,d in SEITEN: t.sch('haut_s',(g(f)('48.5,224 46,244 36,266 21,286 8,295.4'),6*d)).f('haut_h',g(f)('26,250! 34,245 42,246! 38,254 30,257'))
        for f,d in SEITEN: ohrring(t,*R(50*d,250),1.15)
        return t
    def augen(t,zu):
        for f,d in SEITEN: t.f('lidton',g(f)('3,228! 6,208 18,196.4 34,196.6 47,212! '+('42,226! 28,237.6 13,237' if zu==d else '43,222 30,214 14,214')))
        if not zu: t.roh(teamgesicht.AN)
        for f,d in SEITEN:
            q=g(f); x,y=R(22.5*d,224)
            if zu==d: t.l(q('4,229! 13,237 28,237.6 42,226!'),4.4); [t.f('linie',q(f'{a-1.6},{b}! {a+c},{b+7}! {a+1.6},{b}!')) for a,b,c in((14,237,-1),(22,238,1),(30,236.6,4),(37,232,7))]
            else: t.f('weiss',q(S_AUGE)).k('iris',x,y,14,2,16).k('iris_h',x,y+5.4,8.6,0,8).k('linie',x,y,7,0,8.6).k('weiss',x-5,y-6.4,4.4,0).l(q('4,229! 8,213 19,204.5 31,205.5 42,219!'),4.6).l(q('42,219! 38.5,234 28,242.5 14,240.5 4,229!'),1.8); wimpern(t,sorted(q('4,229! 8,213 19,204.5 31,205.5 42,219!')),[(R(a*d,0)[0],h*1.17,n*1.17*d) for a,h,n in WIMPERN])
        return t if zu else t.roh(teamgesicht.AUS)
    def rest(n,t):
        h=2 if n in('lachen','singen') else 0
        for f,d in SEITEN: t.f('haar_s',m([(x,y-h,c) for x,y,c in f('8,195! 10,191! 24,183.4 35,184.4 46,195! 35,188 24,187.4!')]))
        t.l(m('-4.4,248.4 -2.4,251 0,251.6 2.4,251 4.4,248.4'),1.9).k('linie',*R(27,262),1.9,0)
        if n=='lachen': t.fl('lippen',m('-23,260! -14,257.4 -5,254.4 0,257 5,254.4 14,257.4 23,260! 18,275 8,285.4 0,286.6 -8,285.4 -18,275'),2.4).fl('weiss',m('-17,262.6! 0,263.6 17,262.6! 12,272.6 6,276.6 0,277.2 -6,276.6 -12,272.6'),1.8)
        elif n=='singen': t.fl('lippen',m('-14,270! -10,260.4 -4,256 0,258.4 4,256 10,260.4 14,270! 10,282.6 0,287 -10,282.6'),2.4).fl('mund',m('-7.6,270.4! 0,264.6 7.6,270.4! 5,277 0,279 -5,277'),1.8)
        else: t.fl('lippen',m(S_LIPPEN),2.4).f('lippen_h',m('-8,275.4! 0,274.4 6,275.4! 3,279.4 -4,279.4')).f('lippen_h',m('-9,263.4! -4.6,260 -2,262.4! -5,265')).l(m(S_MUND),2.4)
        # hochgetuermtes Haar mit goldenen Straehnen
        t.fl('haar',m('-14,176! -32,186 -45,204 -50,240! -66,236 -74,206 -66,168 -42,138 -8,122 30,126 60,150 74,186 72,220 62,244 50,240! 48,212 38,190 20,178 0,175!'),3.4)
        t.f('haar_h',m('-60,206! -56,174 -34,148 -10,138! -26,154 -42,176 -50,206!')).f('haar_h',m('18,134! 42,142 60,170 64,206! 50,176 34,158 12,148!')).ls([m(q) for q in('-14,176 -26,160 -46,152','-45,204 -52,186 -48,168','20,178 38,164 52,164','38,190 54,190 62,202')],1.8)
        return diadem(t,m)
    for n in('neutral','lachen','singen','ernst','zwinkern'): o[n]=str(rest(n,augen(basis(),1 if n=='zwinkern' else 0)))
    return teamgesicht.leben('spiegelfigur',o,m,N().pal)
def schoen_kopf_hinten(t):
    m=SM; t.fl('haar',m(sym('0,122 32,127 60,150 76,186 74,222 64,250 80,282 71,308 84,338 64,370! 44,364 22,372 0,366')),3.4)
    for f,_ in SEITEN: t.f('haar_h',m(f('18,136! 44,146 62,176 66,208! 50,180 32,162'))).s('haar_h',[m(f('62,256 70,284 61,310 71,338'))],5)
    t.ls([m(q) for q in('0,214 -4,260 3,300 0,362','-20,212 -36,240 -28,280 -40,320 -34,364','20,212 36,240 28,280 40,320 34,364','-50,236 -44,268 -56,300 -50,350','50,236 44,268 56,300 50,350','-10,190 -30,166 -56,170','10,190 30,166 56,170')],1.7)
    x,y=m([(0,200,0)])[0][:2] # Schmuckspange
    for w in range(0,360,45): a=math.radians(w); t.fl('gold',f'{x+9*math.cos(a-.4):.1f},{y+9*math.sin(a-.4):.1f}! {x+24*math.cos(a):.1f},{y+20*math.sin(a):.1f}! {x+9*math.cos(a+.4):.1f},{y+9*math.sin(a+.4):.1f}!',1.8).k('perle',x+25*math.cos(a),y+21*math.sin(a),3.4,1.4)
    return juwel(t,'stein2',x,y,10)
S_PROFIL='77,170! 73.6,184 72.5,198 75,211 72,224 65,235.4 66.4,239 73,242! 68,244.4 62.4,248.6 62,253 68,255.6'
S_KIEFER=KIEFER.replace('71,254! 69.4,258 71,264 73.5,269','68,255.6! 62,258.4 62.6,264.6 72,268.6!').replace('79,254.6!','79,256!')
def schoen_auge(t):
    x,y=87,217; t.k('weiss',x,y,11.5,0,16).k('iris',x-4,y,6.6,1.8,11.4).k('iris_h',x-4,y+3.6,4,0,6).k('linie',x-4.6,y,3.2,0,6.4).k('weiss',x-6.2,y-5,2.2,0,3).l('75.6,219 78,207 86,201 95,204.4 98.4,215',4.2).l('75.6,219 79,229.4 87,233 95,229 98.4,217',1.6)
    return wimpern(t,'75.6,219 78,207 86,201 95,204.4 98.4,215',S_WIMPERN)
S_WIMPERN=((78.5,-5,-9),(83,-8,-7),(88,-9,-3),(93,-9,3))
def schoen_seite(t):
    t.fl('haar','146,180! 190,184 216,214 206,250 222,286 212,318 226,352 206,384! 180,388 158,374! 146,338 142,300 134,262!').s('haar_h',['198,216 194,250 208,286 199,320 210,354'],5).ls(['170,250 166,290 178,326 172,372','186,250 184,290 196,322 190,374'],1.6)
    t.f('haut',S_PROFIL+'! 79,256 90,250.6! 96,262 108,264 124,254! 146,247! 158,240! 158,178! 112,160! 82,166!').f('haut_h','98,240! 108,234 118,236! 114,246 104,249')
    t.fl('lippen','73,242.4! 68,244.4 62.4,248.6 62,253 68,255.6! 79,256 91,251.4! 82,245.6',2).f('lippen_h','66,250.6! 70,247.4 73,247.6! 70,251.6').l(S_PROFIL,3).l('72,238.6 74.6,237 77,239',2).k('linie',104,254,1.7,0)
    t.f('lidton','76,212! 77,200 88,192.6 101,197 107,210! 101,220 94,226 84,226 77,220')
    t.fl('haar','78,182! 68,160 74,134 96,112 130,102 168,108 198,132 214,168 214,208 202,240! 178,256 152,250! 140,244 132,226 128,206! 120,190 102,183!').f('haar_h','146,116! 178,130 198,160 200,196! 184,160 160,138!').f('haar_h','160,196! 178,198 190,212 188,234! 180,214 170,204!')
    t.ls(['102,183 116,166 146,160','128,206 142,182 168,178','140,244 152,218 178,212'],1.8)
    t.fl('gold','76,180! 90,168 112,160 136,158! 138,142! 126,147! 116,126! 108,142! 88,116! 86,146! 68,150!',2.4)
    for x,y,a in((138,140,3.6),(116,124,3.8),(87,114,4.6),(67,149,3.4)): t.k('perle',x,y,a,1.6)
    juwel(t,'stein',92,152,5,7,1.2); juwel(t,'stein2',118,148,4,5,1.2); return ohrring(t,136,252,1.15)
def schoen_rumpf(T):
    T.f('haut','88,286! 98,287 104,296 107,312! 96,336 86,356! 164,346! 160,290 156,236! 122,246!').f('haut_s','90,289! 118,274 158,250! 159,280! 134,298 106,302! 100,292').ls(['88,288.6 98,289 104,297 107,312! 96,334 86,356','158,244 160,270 163,300'],3)
    T.fl('top','88,350! 72,374 64,396 66,414 76,440 82,478! 122,470! 116,336!')
    T.fl('jacke','118,318! 96,346 78,374 68,398 71,420 82,448 84,480! 78,520 72,556 70,590! 94,604 142,607 194,594! 194,556 184,520 174,476 180,430 184,392 182,362 176,336 164,308! 146,318 130,322!')
    T.sch('jacke_s',('180,430 174,476 184,520 194,556 194,590',10)).f('jacke_h','92,412! 99,410! 100,456 94,520 90,588! 82,586! 86,520 93,458').fl('revers','122,314! 106,330 90,352! 82,378! 94,380! 84,396! 84,474! 100,440 112,400 128,336!',2.4).s('revers_h',['98,392 95,420 91,448'],3)
    return juwel(juwel(T,'stein',86,486,3.2,4.2),'stein',83,510,3.2,4.2).fl('jacke','100,540! 128,536! 131,549! 102,553!',2).fl('revers','120,324! 142,314 162,298! 172,316! 154,332 130,342!',2.4) and schmuck_seite(T)
def schmuck_seite(T):
    T.fl('gold','103,300! 130,302 161,284! 164,298! 136,316 104,314!',2)
    for x,y in((108,307),(118,308.6),(129,307.6),(141,303),(153,295.6)): T.k('stein' if int(x)%2 else 'stein2',x,y,3.2,1.2)
    for q,n in(('99,322 112,328 124,326',5),('92,334 106,342 118,340',5),('84,346 98,356 110,354',5)): perlen(T,q,n)
    T.k('stein2',95,364,3.6,1.6,6); juwel(T,'stein',82,368,7,11,2); return juwel(T,'stein2',100,384,5.4,6.4)
def auge_(f,form,x,y,iris,**k): return dict(dict(weiss=f(form),pupille=(*f(f'{x},{y}')[0][:2],3.2,3.7),iris=iris,glanz=(-2,-2.3,1.6),blick=(6.2,2),wimpern=3.6,unterlinie=1.5),**k)
def schoen_auge_vorn(f,d): return auge_(f,S_AUGE,22.5,224,(14,16),pupille=(*f('22.5,224')[0][:2],7,8.6),licht=(0,5.4,8.6,8),glanz=(-5,-6.4,4.4),blick=(7,5),wimpern=4.6,unterlinie=1.8,irisrand=2,zacken=[[a*d,h*1.17,n*1.17*d] for a,h,n in WIMPERN])
GESICHTER=dict(
 pfauenfigur=dict(augen=dict(rechts=auge_(links,P_AUGE,21.5,227,(6,6)),links=auge_(rechts,P_AUGE,21.5,227,(6,6))),brauen=dict(rechts=(-41,-8.5,209),links=(8.5,43,202)),mund=P_MUND,strich=2.6,kinn=296,hub=5,lidfarbe='haut_h',lidseite='haut_h'),
 spiegelfigur=dict(augen=dict(rechts=schoen_auge_vorn(links,-1),links=schoen_auge_vorn(rechts,1)),brauen=dict(rechts=(-46,-8,189),links=(8,46,189)),mund=S_MUND,strich=2.4,kinn=296.2,nah=13,oben=15,enger=1.5,lidfarbe='lidton'))
teamgesicht.RUND['spiegelfigur']=dict(rund=(87,217,11.5,16),pupille=[82.4,217,3.2,6.4],iris=[6.6,11.4],licht=[0,3.6,4,6],glanz=[-1.6,-5,2.6],blick=[-3,4],wimpern=4.2,unterlinie=1.6,zacken=[list(q) for q in S_WIMPERN],farben=dict(lidfarbe='lidton'))
def anmelden(K,F,PAL):
    glatt=dict(risse={},hosenlinien=[],schenkellinien=[],schienenlinien=[]); hose=('33.5,785 35,815 38,850 39,900 37,964!','86,785 90,815 94,850 98,900 103,964!')
    # Pfau: Koerper wie Sickelzahn
    PAL['pfauenfigur']=dict(PFAU); k=copy.deepcopy(K['sickelzahn']); k['vorn']['extra']=pfau_vorn; k['hinten']['extra']=pfau_hinten
    k['dahinter']=lambda pal,vorn:rad(pal,0,470,not vorn); K['pfauenfigur']=k; koepfe.VORN['pfauenfigur']=pfau_kopf; koepfe.HINTEN['pfauenfigur']=pfau_kopf_hinten; rumpf.pfauenfigur=pfau_rumpf
    offen=dict(kiefer=KIEFER,kieferlinie='71,254 69.4,258 71,264 73.5,269 72.4,277 75,284.5 81,289 90,288.6',oben='71,254 79,254.6 90,250.6',unten='71,254 79,254.6 90,250.6',zaehne=1)
    f=copy.deepcopy(F['sickelzahn']); f.update(offen,kopf=pfau_seite,dahinter=lambda pal:rad(pal,184,488,schmal=.32,neige=(-13,9)),brauenton='haar',lid='76,215.6 82,211 91,210.4 100,212.6',weiss='79,214.4! 84,211.6 91,211.4 95.5,213.6! 90,219.6 84,221.6 80,219'); F['pfauenfigur']=f
    # Die Schoene: schmaler Koerper der 'tuerkisfigur' mit Sakko
    PAL['spiegelfigur']=dict(SCHOENE); k=copy.deepcopy(K['tuerkisfigur']); [k.pop(n,None) for n in('schuhart','schuhfeld','beinstreifen','rollstuhl')]
    top=dict(form='0,344! 20,339 28,326 32,314! 50,318 70,328! 78,366 74,392 70,410! 60,450 60,490 72,540 84,580! 50,590 0,590!',linien=LEER,fein=LEER,schatten=[])
    k['vorn'].update(glatt,hals='-23,250! -26,304 -40,312 -60,330! -60,392! 60,392! 60,330! 40,312 26,304 23,250!',extra=schoen_vorn,top=top,halslinien=LEER); k['hinten'].update(glatt,extra=schoen_hinten,top=top,halslinien=LEER,gesaess=[],gesaesslinien=[])
    k.update(armfarbe='jacke',schuh=schuh_frontal,schiene=hose,armlinien=dict(ober=[],unter=[]),manschette=lambda t:reifen(t,112,545,-9,18),haelt=dict(spiegel=handspiegel)); K['spiegelfigur']=k
    koepfe.VORN['spiegelfigur']=schoen_kopf; koepfe.HINTEN['spiegelfigur']=schoen_kopf_hinten; rumpf.spiegelfigur=schoen_rumpf
    g=copy.deepcopy(F['tuerkisfigur']); [g.pop(n,None) for n in('turnschuh','streifen','streifen_oben','streifen_huefte')]; s=F['sickelzahn']
    for n in('haar','haarlinien','ohr','ohrlinien','gesicht','gesichtlinie','nase','kieferpunkt','weiss','iris','lid','unten_lid','zu','schiene','hosenlinien','nacken'): g[n]=copy.deepcopy(s[n])
    schatten={n:[('jacke_s' if n in('oberarm','unterarm') else q[0],*q[1:]) for q in v] for n,v in g['schatten'].items()}
    g.update(offen,kopf=schoen_seite,creole=[],schuh=schuh_seite,armfarbe='jacke',unterarmfarbe='jacke',schatten=dict(schatten,kiefer=[],haar=[],ohr=[],schiene=s['schatten']['schiene']),lippen=('0,0! 1,0! 1,1!','68,255.6! 62,258.4 62.6,264.6 72,268.6! 82,266 91,251.4! 79,256'),brauenton='haar_s',kiefer=S_KIEFER,kieferlinie='68,255.6! 62,258.4 62.6,264.6 72,268.6! 72.4,277 75,284.5 81,289 90,288.6',oben='68,255.6 79,256 91,251.4',unten='68,255.6 79,256 91,251.4',
     braue='76,190.6! 79,193! 90,187 107,193! 99,184 86,183.6',auge=schoen_auge,zu='75.6,219 80,226 90,227 99,218',manschette=lambda t:reifen(t,136,556,15,18),haelt=dict(spiegel=handspiegel)); F['spiegelfigur']=g
    for n,v in GESICHTER.items(): teamgesicht.V[n]=v
