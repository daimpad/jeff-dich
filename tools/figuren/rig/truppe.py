"""Die Truppe um Sickelzahn (sickelzahn.py): 'pfauenfigur', sein Freund mit Spiegeln im Pfauenrad, und 'spiegelfigur', die Schoene
mit dem Handspiegel. Das Rad liegt als Faecher einzelner Federn hinter dem Koerper, rigs/rad.js klappt es mit dem Wert 'rad' auf.
Der Handspiegel ist ein Gegenstand der rechten Hand wie das Mikrofon (instrument: 'spiegel')."""
import copy,math
from form import pts,Teil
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
SCHOENE=dict(haut='#E9A06E',haut_s='#CC7F50',haut_h='#F8C9A0',haar='#4A2A1E',haar_s='#331B12',haar_h='#93593A',iris='#2C8E88',lippen='#C2374F',zunge='#B5473A',weiss='#FFFFFF',top='#FFFDF6',top_s='#DDD6C6',jacke='#EADFC4',jacke_s='#C9BA96',jacke_h='#FFFBEE',
 revers='#6B2A9C',revers_h='#A565D8',hose='#EADFC4',hose_s='#C9BA96',schwarz='#EADFC4',lack='#6B2A9C',schuh1='#6B2A9C',glanz='#E3C9F5',metall='#E9B628',gold='#E9B628',spiegel='#BFE3EA',spiegel_h='#FFFFFF')
def handspiegel(h):
    """Griff quer durch die Faust, das Glas steht auf der Daumenseite"""
    x=1/abs(h.d); r=lambda s:h.pp([(a*x,b,c) for a,b,c in pts(s)]); c=h.p((-104*x,54.5)); l=h.l; k=lambda f,a,b,w:h.T.k(f,c[0],c[1],round(a*l,1),w,round(b*l,1))
    h.T.fl('gold',r('-58,49! 44,50! 52,54.5 44,59! -58,60!'),2.4); k('gold',47,40,2.8); k('spiegel',39,32,2)
    h.T.f('spiegel_h',r('-126,44! -100,28 -88,28! -122,58!')).f('spiegel_h',r('-116,68! -80,36 -74,42! -106,72!')); return h
JACKE='36,304! 56,313 78,322! 90,336! 88,362 81,386 76,408! 67,444 65,472 77,520 91,562 96,590! 72,603 46,606! 24,597 10,562! '
def schoen_vorn(T):
    T.fl('top','-34,316! 34,316! 34,420! 2,490! -2,490! -34,420!',0).f('haut','-26,300! 26,300! 22,340 0,392! -22,340').f('haut_s','-26,296! 26,296! 20,318 0,326 -20,318').l('-27,306! -22,340 0,392! 22,340 27,306!',2.2)
    T.s('gold',['-24,312 -14,336 0,346 14,336 24,312'],2.6).k('gold',0,352,6,1.8,7.5)
    for f,d in SEITEN:
        T.fl('jacke',f(JACKE+'-3,494! -3,482! 22,410 38,350')).sch('jacke_s',(f('76,408 67,444 65,472 77,520 91,562 95,586'),10*d)).f('jacke_h',f('52,410! 59,408! 50,456 52,506 64,560 68,592! 60,594! 50,556 42,506 42,452'))
        T.fl('revers',f('34,300! 50,309 64,320! 68,346! 53,347! 57,359! 38,404 -2,482! 16,390 31,342'),2.4).s('revers_h',[f('49,364 36,394 18,424')],3).fl('jacke',f('46,536! 76,530! 80,543! 49,550!'),2)
    return T.k('metall',4,492,4.4,1.8).k('metall',4,516,4.4,1.8)
def schoen_hinten(T):
    T.fl('jacke',sym('0,302! 30,302 '+JACKE.replace('36,304!','44,306!').replace('24,597 10,562!','30,610 0,611!')))
    for f,d in SEITEN: T.sch('jacke_s',(f('76,408 67,444 65,472 77,520 91,562 95,586'),10*d)).f('jacke_h',f('70,350! 76,350! 68,392 58,440! 54,440!'))
    return T.ls(['0,340 0,470 0,610','40,344 36,410 34,470 42,540 50,604','-40,344 -36,410 -34,470 -42,540 -50,604'],1.5)
SM=koepfe.masz(0,296,1.12,294); S_AUGE='9.5,227! 15,219.6 25,218 34.5,222! 29,231.5 19,233.4 12,231'; S_MUND='-16,266.4 -8,267.8 0,267.4 8,267.8 17,264.8'
def schoen_kopf(N):
    m=SM; o={}; g=M_(m)
    def basis():
        t=N().fl('haar',m('-38,190! -56,206 -60,236 -56,262 -62,290 -66,316 -58,344! -46,352 -34,348! -28,326 -30,300 -34,276! -30,240'),3.2).fl('haar',m('40,190! 58,206 62,236 58,264 66,292 70,320 60,350! 46,356 34,350! 28,326 31,300 35,276! 32,240'),3.2)
        t.s('haar_h',[m('-53,240 -50,266 -55,294 -57,318'),m('55,240 52,268 59,296 61,322')],4).ls([m('-44,262 -43,290 -46,318 -44,340'),m('46,262 45,290 49,318 47,344')],1.5)
        t.f('haut_s',m('-23,262! 23,262! 23,300! 12,308 0,310 -12,308 -23,300!')).fl('haut',m(sym('0,172 27,177 41,196 44,222 41,246 34,266 20,285 8,293.6 0,294.4')),3.4)
        for f,d in SEITEN: t.sch('haut_s',(g(f)('43.5,226 41,246 34,266 20,285 8,293.6'),6*d)).k('gold',*m([(45*d,256,0)])[0][:2],4.6,1.8,9)
        return t
    def augen(t,zu):
        for f,_ in SEITEN: t.f('revers_h',g(f)('9,226! 15,215 27,212 38,216! 33,224 14,226'))
        if not zu: t.roh(teamgesicht.AN)
        for f,d in SEITEN:
            q=g(f); x,y=m([(21.5*d,225.6,0)])[0][:2]
            if zu==d: t.l(q('9,227! 16,231.6 26,231 38,223!'),3.6)
            else: t.f('weiss',q(S_AUGE)).k('iris',x,y,6.2,0,7).k('linie',x,y,3.2,0,3.8).k('weiss',x-2,y-2.4,1.6,0).l(q('8.5,227.6! 15,219.6 25,217.8 34.5,221.4 40,217!'),3.8).l(q('13,232.4 20,235 28.6,232.4'),1.4)
        return t if zu else t.roh(teamgesicht.AUS)
    def rest(n,t):
        h=2.4 if n in('lachen','singen') else 0
        for f,d in SEITEN: t.f('haar',m([(x,y-h-(1.8 if d>0 else 0),c) for x,y,c in f('9,210! 11,206! 24,200.6 33,201 42,208! 33,204.6 24,204.6!')]))
        t.l(m('-6,247.4 -3.6,251.4 0,252.4 3.6,251.4 6,247.4'),1.9).k('linie',*m([(26,257,0)])[0][:2],1.6,0)
        if n in('neutral','zwinkern'): t.fl('lippen',m('-19,263! -10,262.6 -4,260.8 0,262 4,260.8 10,262 20,261! 14,270 6,274.6 0,275 -7,274.4 -14,270'),2.2).l(m('-19,263! -9,267 0,267.4 9,266.6 20,261!'),2)
        elif n=='lachen': t.fl('lippen',m('-23,260! -12,260 -4,258.4 0,259.6 4,258.4 12,259.6 24,258.6! 18,272 8,280 0,281 -9,279.6 -18,271.6'),2.2).fl('weiss',m('-19,261.8! 0,263.4 20,260.8! 14,270.4 6,275 0,275.6 -7,274.8 -14,270.6'),1.6)
        elif n=='singen': t.fl('lippen',m('-13,267! -9,260.4 0,258.6 9,260.4 13,267! 10,279 0,284 -10,279'),2.2).fl('mund',m('-8.6,268! 0,262.6 8.6,268! 6,276 0,278.8 -6,276'),1.8).f('weiss',m('-6.4,267! 0,263.6 6.4,267! 0,268.8'))
        else: t.f('lippen',m('-14,266.6! -4,262.4 0,263.6 4,262.4 15,265! 8,268 -8,268')).f('lippen',m('-13,267.4! 0,268.2 14,266! 7,273.4 0,274.2 -7,273.4')).l(m(S_MUND),2.4)
        # grosse Welle vom Scheitel zur Seite, dahinter glattes Haar
        t.fl('haar',m('-20,180! -30,194 -38,212 -42,240! -54,236 -58,210 -52,176 -32,152 0,142 30,148 52,170 60,204 57,238 46,242! 44,220 36,200 20,188 0,184!'),3.4)
        return t.f('haar_h',m('-46,204! -42,180 -26,162 -8,156! -20,168 -32,184 -38,204!')).f('haar_h',m('10,154! 32,160 48,182 52,208! 40,186 26,172 6,166!')).ls([m(q) for q in('-20,180 -12,164 4,154','0,184 20,176 34,182 46,200','-34,200 -36,186 -26,172')],1.8)
    for n in('neutral','lachen','singen','ernst','zwinkern'): o[n]=str(rest(n,augen(basis(),1 if n=='zwinkern' else 0)))
    return teamgesicht.leben('spiegelfigur',o,m,N().pal)
def schoen_kopf_hinten(t):
    m=SM; t.fl('haar',m(sym('0,142 32,148 54,172 61,206 59,240 63,280 68,318 62,350! 44,362 22,358 0,366')),3.4)
    for f,_ in SEITEN: t.f('haar_h',m(f('18,156! 38,168 50,192 52,222! 42,198 30,178')))
    return t.ls([m(q) for q in('0,148 -4,200 4,260 0,362','-22,156 -34,200 -28,260 -36,350','24,156 34,204 28,262 38,350','-48,214 -46,270 -54,338','49,216 47,272 54,338')],1.7)
def schoen_seite(t):
    t.fl('haar','150,190! 176,196 192,226 190,262 196,300 204,336 196,366! 176,374 156,364! 146,330 142,296 138,262!').s('haar_h',['182,236 180,268 186,304 192,334'],4).ls(['164,250 162,290 168,330 172,362'],1.5)
    profil(t).f('lippen','72,247.4! 68.8,250.6 71,254! 79,254.6 86,252! 79,249.6').f('revers_h','77,212! 82,202 94,200 104,206! 98,215 86,218')
    t.fl('haar','77,184! 72,168 78,150 96,136 124,128 154,134 178,152 192,182 194,214 186,238! 168,250 152,250! 140,244 132,226 128,206! 118,192 100,186!')
    return t.f('haar_h','84,166! 92,148 116,140 142,144! 118,152 100,164 94,178!').f('haar_h','156,150! 174,166 184,192 184,218! 174,192 162,172!').ls(['100,186 112,164 138,154','128,206 142,184 162,180','140,244 152,220 172,212'],1.8).k('gold',137,252,4.4,1.8,9)
def schoen_rumpf(T):
    T.f('haut','88,286! 98,287 104,296 107,312! 96,336 86,356! 164,346! 160,290 156,236! 122,246!').f('haut_s','90,289! 118,274 158,250! 159,280! 134,298 106,302! 100,292').ls(['88,288.6 98,289 104,297 107,312! 96,334 86,356','158,244 160,270 163,300'],3)
    T.s('gold',['101,324 112,328 126,322'],2.6).fl('top','88,350! 72,374 64,396 66,414 76,440 82,478! 122,470! 116,336!')
    T.fl('jacke','118,318! 96,346 78,374 68,398 71,420 82,448 84,480! 78,520 72,556 70,590! 94,604 142,607 194,594! 194,556 184,520 174,476 180,430 184,392 182,362 176,336 164,308! 146,318 130,322!')
    T.sch('jacke_s',('180,430 174,476 184,520 194,556 194,590',10)).f('jacke_h','92,412! 99,410! 100,456 94,520 90,588! 82,586! 86,520 93,458').fl('revers','122,314! 106,330 90,352! 82,378! 94,380! 84,396! 84,474! 100,440 112,400 128,336!',2.4).s('revers_h',['98,392 95,420 91,448'],3)
    return T.k('metall',86,486,3.4,1.6,4.4).k('metall',83,510,3.4,1.6,4.4).fl('jacke','100,540! 128,536! 131,549! 102,553!',2).fl('revers','120,324! 142,314 162,298! 172,316! 154,332 130,342!',2.4)
def auge_(f,form,x,y,iris,**k): return dict(dict(weiss=f(form),pupille=(*f(f'{x},{y}')[0][:2],3.2,3.7),iris=iris,glanz=(-2,-2.3,1.6),blick=(6.2,2),wimpern=3.6,unterlinie=1.5),**k)
GESICHTER=dict(
 pfauenfigur=dict(augen=dict(rechts=auge_(links,P_AUGE,21.5,227,(6,6)),links=auge_(rechts,P_AUGE,21.5,227,(6,6))),brauen=dict(rechts=(-41,-8.5,209),links=(8.5,43,202)),mund=P_MUND,strich=2.6,kinn=296,hub=5,lidfarbe='haut_h',lidseite='haut_h'),
 spiegelfigur=dict(augen=dict(rechts=auge_(links,S_AUGE,21.5,225.6,(6.2,7)),links=auge_(rechts,S_AUGE,21.5,225.6,(6.2,7))),brauen=dict(rechts=(-42,-9,205),links=(9,42,203)),mund=S_MUND,strich=2.4,kinn=294.4,lidfarbe='revers_h',lidseite='revers_h'))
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
    k.update(armfarbe='jacke',schuh=schuh_frontal,schiene=hose,armlinien=dict(ober=[],unter=[]),manschette=lambda t:manschette(t,112,545,-9,18,11),haelt=dict(spiegel=handspiegel)); K['spiegelfigur']=k
    koepfe.VORN['spiegelfigur']=schoen_kopf; koepfe.HINTEN['spiegelfigur']=schoen_kopf_hinten; rumpf.spiegelfigur=schoen_rumpf
    g=copy.deepcopy(F['tuerkisfigur']); [g.pop(n,None) for n in('turnschuh','streifen','streifen_oben','streifen_huefte')]; s=F['sickelzahn']
    for n in('haar','haarlinien','ohr','ohrlinien','gesicht','gesichtlinie','nase','kieferpunkt','weiss','iris','lid','unten_lid','zu','schiene','hosenlinien','nacken'): g[n]=copy.deepcopy(s[n])
    schatten={n:[('jacke_s' if n in('oberarm','unterarm') else q[0],*q[1:]) for q in v] for n,v in g['schatten'].items()}
    g.update(offen,kopf=schoen_seite,creole=[],schuh=schuh_seite,armfarbe='jacke',unterarmfarbe='jacke',schatten=dict(schatten,kiefer=[],haar=[],ohr=[],schiene=s['schatten']['schiene']),lippen=('0,0! 1,0! 1,1!','71,254! 79,255 86,252.6! 80,258.4 74,260.4 70.4,259!'),brauenton='haar',
     braue='74,200.4! 77.6,203! 88,196.6 105,201.6! 97,193.6 84,193.6',lid='75.6,215 81,208.4 90,207.8 99,211.6 104,208',manschette=lambda t:manschette(t,136,556,15,18,11),haelt=dict(spiegel=handspiegel)); F['spiegelfigur']=g
    for n,v in GESICHTER.items(): teamgesicht.V[n]=v
