"""Gitarre fuer die beweglichen Figuren: ein raeumliches Modell, aus dem jede Ansicht gerechnet wird.
Achsen des Instruments: x zum Kopf der Gitarre, y nach unten (zu den hohen Saiten), z zum Publikum. Ursprung zwischen den
Tonabnehmern, Masse in Einheiten der Figur. Umrisse stammen aus tools/figuren/instrumente.py (gleiche Gitarre wie in den Motiven)."""
import json,math
from form import Teil,pts,kurve,abtasten,sichel,WK
FARBEN=dict(korpus='#B3241A',korpus_s='#85190F',creme='#F0E2C0',creme_s='#D2C096',holz='#A8682F',holz_s='#7F4C20',griffbrett='#7A4620',griffbrett_s='#56300F',gurt='#7A4620',plek='#F2B531',bass='#E27A1C',bass_s='#AE5A10')
class Modell:
    """Umrisse und Masse eines Instruments. mass: Massstab der alten Zeichnung, neigung: Winkel des Halses darin, mitte: Ursprung"""
    def __init__(m,name,mass,neigung,mitte,korpus,platte,kopf,knoepfe,wirbel,horn,ende,ansatz,dick,breit,**k):
        c,s=math.cos(math.radians(neigung)),math.sin(math.radians(neigung))
        def ein(l): # Punkte der alten Zeichnung -> Achsen des Instruments
            o=[]
            for q in l: u,v=(q[0]-mitte[0])*mass,(q[1]-mitte[1])*mass; o.append((u*c-v*s,u*s+v*c))
            return o
        m.name=name; m.ein=ein; m.KORPUS,m.PLATTE,m.KOPF,m.KNOEPFE,m.WIRBEL=map(ein,(korpus,platte,kopf,knoepfe,wirbel)); m.HORN,m.ENDE=[tuple(round(v,1) for v in q) for q in ein([horn,ende])] # Gurtknoepfe
        m.SATTEL=(m.KOPF[0][0]+m.KOPF[-1][0])/2; m.ANSATZ=ansatz; m.DICK=dick; m.HOCH=dick+7; m.breit=breit; m.__dict__.update(k) # Ende des Halses, Beginn ueber dem Korpus, Staerke des Korpus, Hoehe des Griffbretts
    def halb(m,x): return m.breit[0]-(m.breit[0]-m.breit[1])*(x-m.ANSATZ)/(m.SATTEL-m.ANSATZ) # halbe Halsbreite
G_=Modell('gitarre',.4217,29.3,(382,528),
 korpus=[(545,245),(549,272),(528,292),(503,308),(490,335),(493,368),(505,400),(505,500),(515,535),(545,560),(580,560),(610,545),(626,565),(622,595),(600,625),(560,645),(510,650),(465,672),(440,700),(420,745),(390,790),(350,825),(290,848),(230,845),(170,815),(120,770),(75,710),(45,640),(33,570),(38,510),(60,475),(105,448),(160,425),(220,407),(290,400),(340,385),(380,350),(410,305),(440,265),(480,245),(520,235)],
 platte=[(478,388),(488,400),(500,505),(510,545),(535,572),(570,578),(600,567),(612,578),(585,608),(540,630),(480,636),(435,660),(405,695),(380,745),(350,785),(325,800),(300,795),(293,770),(301,730),(298,690),(286,650),(284,610),(294,565),(312,525),(336,480),(368,440),(405,418),(452,396)],
 kopf=[(976,146),(980,102),(1010,92),(1060,78),(1130,58),(1160,64),(1176,95),(1160,120),(1130,125),(1108,122),(1085,148),(1062,175),(1035,183),(998,183)],
 knoepfe=[(332,647),(332,708),(320,768)],wirbel=[(996+i*28,84-i*8.4) for i in range(6)],horn=(526,262),ende=(70,560),ansatz=38,dick=27,breit=(9.6,7.4),
 farbe='korpus',plattenfarbe='creme',kopffarbe='holz',kante=(1,2),schatten=(17,31,9),falte=(31,36),buchse=(245,752),tonabnehmer=(26,0,-29),steg=(-76,-57,14.5),saiten=6,saitenweit=10.5,saitenstark=1.1)
B_=Modell('bass',.42,28.8,(262,598),
 korpus=[(440,325),(465,330),(468,355),(445,380),(420,395),(412,430),(420,470),(384,575),(388,597),(410,617),(440,625),(480,618),(498,635),(492,665),(465,685),(420,695),(370,691),(340,702),(310,737),(285,780),(250,815),(200,840),(150,838),(105,810),(70,765),(40,710),(25,650),(28,580),(45,530),(75,490),(110,470),(150,462),(200,458),(250,455),(290,430),(330,385),(380,345),(410,330)],
 platte=[(210,514),(280,512),(330,495),(386,466),(392,480),(384,575),(384,600),(405,628),(440,638),(472,637),(462,660),(412,678),(340,681),(312,700),(285,740),(255,775),(215,805),(170,818),(135,805),(112,782),(150,777),(195,765),(220,735),(226,700),(217,665),(207,630),(200,590),(200,545)],
 kopf=[(985,182),(998,132),(1060,113),(1130,98),(1200,82),(1234,98),(1239,133),(1215,163),(1165,156),(1132,190),(1088,230),(1045,222),(1004,223)],
 knoepfe=[(183,795),(232,764)],wirbel=[(1033,90),(1084,80),(1134,64),(1183,54)],horn=(446,342),ende=(34,620),ansatz=45,dick=27,breit=(10.6,8.6),
 farbe='bass',plattenfarbe='schwarz',kopffarbe='bass',kante=(3,4),schatten=(14,28,8),falte=None,buchse=None,tonabnehmer=(0,),steg=(-92,-70,15.5),saiten=4,saitenweit=10.2,saitenstark=1.6)
MODELLE=dict(gitarre=G_,bass=B_)
class Bild:
    """M: Bild der drei Achsen, je (x,y); o: Lage des Ursprungs; vorn: Decke sichtbar, sonst der Boden"""
    def __init__(s,o,M,vorn,pal,m=G_): s.o,s.M,s.vorn,s.m=o,M,vorn,m; s.T=Teil(pal); s.pal=pal; s.dreh=1 if M[0][0]*M[1][1]-M[0][1]*M[1][0]>0 else -1; s.kurz=math.hypot(*M[0])
    def p(s,x,y,z=0): a,b,c=s.M; return (s.o[0]+x*a[0]+y*b[0]+z*c[0],s.o[1]+x*a[1]+y*b[1]+z*c[1])
    def pp(s,l,z,ecken=()): return [(*s.p(q[0],q[1],z),i in ecken) for i,q in enumerate(l)]
    def platte(s,l,z0,z1,farbe,ecken=(),w=WK):
        """flacher Koerper: erst Mantel mit Aussenlinie im Schattenton, dann die sichtbare Flaeche"""
        T=s.T; tief=math.hypot((z1-z0)*s.M[2][0],(z1-z0)*s.M[2][1])>.6
        if tief:
            a,b=[abtasten((lambda q:q+[q[0]])(s.pp(l,z,ecken)),3) for z in(z0,z1)]; e=lambda P:'M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in P)+'Z'
            d=''
            for i in range(len(a)-1): # Vierecke gleich herum, sonst heben sie sich auf
                v=[a[i],a[i+1],b[i+1],b[i]]; f=sum(p[0]*q[1]-q[0]*p[1] for p,q in zip(v,v[1:]+v[:1])); d+=e(v if f>0 else v[::-1])
            fs=s.pal.get(farbe+'_s',s.pal[farbe]); L=s.pal['linie']
            T.roh(f'<path fill="{L}" stroke="{L}" stroke-width="{w+1:g}" d="{d}"/><path data-farbe="{farbe}_s" fill="{fs}" stroke="{fs}" stroke-width=".6" d="{d}"/>')
        T.fl(farbe,s.pp(l,z1 if s.vorn else z0,ecken),w); return s
    def linie(s,l,z,w,farbe=None): (s.T.s(farbe,[s.pp(l,z)],w) if farbe else s.T.l(s.pp(l,z),w)); return s
    def knopf(s,x,y,z,r,farbe='metall',w=1.8):
        """runde Scheibe in der Ebene der Decke"""
        s.T.fl(farbe,s.pp([(x+r*math.cos(a*math.pi/6),y+r*math.sin(a*math.pi/6)) for a in range(12)],z),w); return s
def rechteck(x0,x1,b): return [(x0,-b),(x1,-b),(x1,b),(x0,b)]
def korpus(B):
    m=B.m; K,D=m.KORPUS,m.DICK; B.platte(K,0,D,m.farbe); T=B.T; f=m.farbe+'_s'; a,b,w=m.schatten
    if not B.vorn:
        if m.name=='gitarre':
            T.fl('creme',B.pp([(-92,-24),(-28,-24),(-28,12),(-92,12)],0,(0,1,2,3)),2)
            for x,y in((-88,-20),(-32,-20),(-88,8),(-32,8)): B.knopf(x,y,0,1.8,w=1.1)
        x=m.ANSATZ; T.fl('metall',B.pp([(x-4,-12),(x+16,-12),(x+16,12),(x-4,12)],0,(0,1,2,3)),2)
        T.sch(f,(B.pp(K[a:b-1],0),(w-2)*B.dreh)); return B
    T.sch(f,(B.pp(K[a:b],D),w*B.dreh))
    if m.falte: B.linie(K[slice(*m.falte)],D,1.2)
    T.fl(m.plattenfarbe,B.pp(m.PLATTE,D+1,m.kante),2)
    if m.name=='gitarre':
        for x in m.tonabnehmer: T.fl('weiss',B.pp([(x-3.4,-13),(x+3.4,-13),(x+3.4,13),(x-3.4,13)],D+3,()),1.7)
    else: # geteilter Tonabnehmer: zwei versetzte Bloecke
        for x,y in((4,-6.6),(-5,6.6)): T.fl('griffbrett_s',B.pp([(x-5.5,y-6.4),(x+5.5,y-6.4),(x+5.5,y+6.4),(x-5.5,y+6.4)],D+3,(0,1,2,3)),1.6)
        T.s('metall',[B.pp([(x+u,y+v),(x+u+.1,y+v)],D+3) for x,y in((4,-6.6),(-5,6.6)) for u in(0,) for v in(-3.6,0,3.6)],1.8)
    x0,x1,h=m.steg; T.fl('metall',B.pp(rechteck(x0,x1,h),D+3,(0,1,2,3)),2)
    if m.name=='bass': T.ls([B.pp([(x0+5,y),(x1-5,y)],D+3) for y in(-9.5,-3.2,3.2,9.5)],1.1)
    for x,y in m.KNOEPFE: B.knopf(x,y,D+4,5)
    if m.buchse: u,v=m.ein([m.buchse])[0]; T.fl('metall',B.pp([(u+10*math.cos(a*math.pi/6),v+5*math.sin(a*math.pi/6)) for a in range(12)],D),1.8); B.knopf(u,v,D,2.4,'linie',0)
    return B
def hals(B):
    m=B.m; von,bis,halb,HOCH=m.ANSATZ,m.SATTEL,m.halb,m.HOCH; q=[(von,-halb(von)),(bis,-halb(bis)),(bis,halb(bis)),(von,halb(von))]; B.platte(q,HOCH-15,HOCH,'griffbrett' if B.vorn else 'holz',(0,1,2,3))
    if B.vorn:
        L=bis+66; b=[L*2**(-i/12)-66 for i in range(1,17)]
        B.T.s('metall',[B.pp([(x,-halb(x)+1.6),(x,halb(x)-1.6)],HOCH) for x in b if von+3<x<bis],1.3)
        for i in(3,5,7,9,12):
            x=(b[i-1]+b[i-2])/2
            if von+4<x<bis: B.knopf(x,0,HOCH,1.7,'creme',0)
    else: B.T.sch('holz_s',(B.pp([(von+1,halb(von)),((von+bis)/2,halb((von+bis)/2)),(bis-1,halb(bis))],HOCH-15),-5*B.dreh))
    return B
def kopfplatte(B):
    T=B.T; m=B.m; HOCH,SATTEL,halb=m.HOCH,m.SATTEL,m.halb; g=1.45 if m.name=='bass' else 1; tief=16 if g>1 else 13
    for x,y in m.WIRBEL: B.linie([(x,y+9*g),(x,y)],HOCH-6,4*g); T.fl('metall',B.pp([(x+5*g*math.cos(a*math.pi/5),y-2+4.2*g*math.sin(a*math.pi/5)) for a in range(10)],HOCH-6),1.8)
    B.platte(m.KOPF,HOCH-14,HOCH-3,m.kopffarbe,(0,1,len(m.KOPF)-1))
    if B.vorn:
        for x,y in m.WIRBEL: B.knopf(x-1,y+tief*g,HOCH-2,2*g,w=1.2)
        T.l(B.pp([(SATTEL,-halb(SATTEL)),(SATTEL,halb(SATTEL))],HOCH),3.4)
    else:
        for x,y in m.WIRBEL: T.fl('metall',B.pp([(x-5*g,y+8*g),(x+3.5*g,y+8*g),(x+3.5*g,y+17*g),(x-5*g,y+17*g)],HOCH-14,(0,1,2,3)),1.4)
    return B
def saiten(B):
    m=B.m; l=[]; n=m.saiten; g=1.45 if m.name=='bass' else 1; tief=16 if g>1 else 13
    for i in range(n):
        t=(i-(n-1)/2)/((n-1)/2); x,y=m.WIRBEL[i]; l.append([(m.steg[1]-11,t*m.saitenweit),(m.SATTEL,t*(m.halb(m.SATTEL)-1.6)),(x-1,y+tief*g)])
    B.T.roh('<g data-saiten="">'); B.T.s('metall',[B.pp([(*q,1) for q in s_],m.HOCH+2,(0,1,2)) for s_ in l],m.saitenstark if B.kurz>.9 else m.saitenstark*.64); B.T.roh('</g>'); return B
def zeichnung(name,o,M,vorn,pal):
    B=Bild(o,M,vorn,pal,MODELLE[name])
    if vorn: korpus(B); hals(B); kopfplatte(B); saiten(B)
    else: kopfplatte(B); hals(B); korpus(B)
    return str(B.T)
# ---------------------------------------------------------------- Arme am Instrument
# Beim Spielen zeigen die Unterarme auf den Betrachter zu. Dafuer werden beide Arme eigens gezeichnet: Jeder Punkt liegt als
# (t entlang, n quer zur Gliedachse) vor, instrument.js legt ihn auf die jeweils aktuelle Achse. Die Breite bleibt dabei erhalten.
class Spielarm:
    def __init__(s,S,E,H,OA,UA,pal,arm='haut'): s.S,s.E,s.H,s.OA,s.UA,s.pal,s.arm=S[:2],E[:2],H[:2],OA,UA,pal,arm
    def tn(s,glied,l):
        A,B=(s.S,s.E) if glied=='ober' else (s.E,s.H); dx,dy=B[0]-A[0],B[1]-A[1]; L=math.hypot(dx,dy); ux,uy=dx/L,dy/L
        return [(((x-A[0])*ux+(y-A[1])*uy)/L,-(x-A[0])*uy+(y-A[1])*ux) for x,y in l]
    def pfad(s,glied,l,mehr,zu=True,fest=''):
        p=fest+' '.join(f'{t:.3f},{n:.1f}' for t,n in s.tn(glied,l)); offen='' if not zu else ' data-zu=""'; return f'<path data-glied="{glied}"{offen} data-p="{p.strip()}" d="" {mehr}/>'
    def dicht(s,glied): o=s.OA if glied=='ober' else s.UA; return abtasten(o+[o[0]],3)[:-1]
    def strich(s,glied,l=None,zu=True,fest='',w=WK): return s.pfad(glied,l or s.dicht(glied),f'fill="none" stroke="{s.pal["linie"]}" stroke-width="{w:g}"',zu,fest)
    def flaeche(s,glied,l=None,fest='',farbe=None): f=farbe or s.arm; return s.pfad(glied,l or s.dicht(glied),f'data-farbe="{f}" fill="{s.pal[f]}"',True,fest)
    def ganz(s,glied): return s.pfad(glied,s.dicht(glied),f'data-farbe="{s.arm}" fill="{s.pal[s.arm]}" stroke="{s.pal["linie"]}" stroke-width="{WK:g}"')
    def linien(s,glied,l,w=2): return ''.join(s.strich(glied,abtasten(q,4),False,w=w) for q in l)
    def schatten(s,glied,l): return ''.join(s.flaeche(glied,sichel(q,b,n=3,punkte=True),farbe=s.arm+'_s') for q,b in l)
    def ab(s,glied,t0): # ohne das Stueck oberhalb von t0; beginnt auf der Innenseite
        l=s.dicht(glied); T=s.tn(glied,l); k=[t>=t0 for t,n in T]; i=next(i for i in range(len(l)) if k[i] and not k[i-1]); q=l[i:]+l[:i]; q=[p for p,j in zip(q,k[i:]+k[:i]) if j]
        return q if s.tn(glied,q[:1])[0][1]>0 else q[::-1]
    def aermel(s,form,schatten,linien=()):
        """kurzer Aermel ueber dem Oberarm"""
        return s.pfad('ober',abtasten((lambda q:q+[q[0]])(pts(form)),3)[:-1],f'data-farbe="shirt" fill="{s.pal["shirt"]}" stroke="{s.pal["linie"]}" stroke-width="{WK:g}"')+''.join(s.flaeche('ober',sichel(q,b,n=3,punkte=True),farbe='shirt_s') for q,b in schatten)+s.linien('ober',linien)
    def gruppe(s,seite,inhalt,mehr=''): return f"<g{mehr} data-spielarm=\"{seite}\" data-punkte='{json.dumps([s.S,s.E,s.H],separators=(',',':'))}' display=\"none\">{inhalt}</g>"
    def seitlich(s,hand,band,linien,schatten,innen): # ganzer Arm im Profil: erst beide Umrisse, dann beide Flaechen
        a,b=s.dicht('ober'),s.dicht('unter'); return s.am_gelenk('hand',hand)+s.strich('ober')+s.strich('unter')+s.flaeche('ober',innen(a))+s.flaeche('unter',innen(b))+s.schatten('ober',schatten['ober'])+s.schatten('unter',schatten['unter'])+s.linien('ober',linien['ober'])+s.linien('unter',linien['unter'])+s.am_gelenk('band',band)
    def am_gelenk(s,was,t): return f'<g data-am="{was}">{t}</g>' # Hand: Ursprung im Handgelenk; Band: Lage wie in Ruhe
# ---------------------------------------------------------------- Haende am Instrument
def kapsel(x0,y0,x1,y1,r0,r1,n=6):
    """Finger: zwei Kreise mit gemeinsamer Aussenlinie"""
    w=math.degrees(math.atan2(y1-y0,x1-x0)); k=lambda x,y,r,a0,a1:[(x+r*math.cos(math.radians(a0+(a1-a0)*i/n)),y+r*math.sin(math.radians(a0+(a1-a0)*i/n)),False) for i in range(n+1)]
    return k(x0,y0,r0,w+90,w+270)+k(x1,y1,r1,w-90,w+90)
HANDGELENK=(-46,40) # Lage zur Griffstelle in den Achsen des Instruments
FINGER=[(-25,27,-21,-3),(-8.5,30,-6.5,-6),(8,29,8,-2),(23,25,21,3)] # Knoechel und Fingerkuppe, Zeigefinger zuerst (naeher am Sattel waere +x)
def griff_handflaeche(T,k=1,vorn=True):
    """Hand hinter dem Hals, Ursprung im Handgelenk. Von hinten gesehen liegt der Daumen sichtbar auf dem Hals"""
    X,Y=HANDGELENK; z=lambda s:[((x-X)*k,(y-Y)*k,c) for x,y,c in (pts(s) if isinstance(s,str) else s)]
    daumen=z(kapsel(-22,22,-14,-17,9.5,7.6) if vorn else kapsel(-24,24,-3,-10,10,8.2))
    hand=z('-60,27! -50,17 -38,9 -24,4 0,3 24,4 36,12 38,24 30,35 14,41 -4,45 -20,50 -36,57!')
    if vorn: T.fl('haut',daumen).fl('haut',hand).sch('haut_s',(z('34,33 14,41 -4,45 -20,50 -36,57'),6))
    else:
        T.fl('haut',hand).sch('haut_s',(z('34,33 14,41 -4,45 -20,50 -36,57'),6)).fl('haut',daumen).f('haut',z('-40,18! -30,14 -18,20 -14,34 -24,42 -40,40!')).ls([z('-36,14 -31,15 -30.5,17'),z('-17,31 -20,38 -27,43')],2)
        T.ls([z('-7.5,-13 -5,-8.5 0,-9.5 2,-13.5')],1.2)
    return T
def griff_finger(T,k=1):
    """vier Finger ueber dem Griffbrett, Ursprung in der Griffstelle; jeder ist fuer sich beweglich"""
    for i,(a,b,c,d) in reversed(list(enumerate(FINGER))):
        u=Teil(T.pal); z=lambda l:[(x*k,y*k,e) for x,y,e in l]; u.fl('haut',z(kapsel(a,b,c,d,8.6,7))); dx,dy=c-a,d-b
        m=(a+dx*.42,b+dy*.42); u.ls([z([(m[0]-4.5,m[1]+1,False),(m[0],m[1]-.8,False),(m[0]+4.5,m[1]+1,False)])],1.3).ls([z([(c-3.8,d+1.5,False),(c-3.6,d-3.4,False),(c,d-5.2,False),(c+3.6,d-3.4,False),(c+3.8,d+1.5,False)])],1.2)
        T.roh(f'<g data-finger="{i+1}">{u}</g>')
    return T
def zupfhand_finger(h):
    """Schlaghand am Bass: Der Daumen ruht auf dem Tonabnehmer, Zeige- und Mittelfinger zupfen im Wechsel (data-zupf)"""
    T=h.T; m=lambda l:h.pp(l); g=1 if h.d>0 else -1
    T.fl('haut',m('-19,10! -30,22 -38,36 -42,50 -42.5,63 -38,70.5 -31.5,69 -29,61 -28,50 -20,40 -13,34 -10,22!')).ls([m('-41,62 -38,58.5 -33,59.5')],1.3)
    for q in((17,46,22,60,6.6,6),(8.5,50,12.5,68,7.2,6.4)): T.fl('haut',m(kapsel(*q)))
    for i,(a,b,c) in enumerate((((-1.5,49),(1.5,72),(-3,94)),((-12.5,46),(-12.5,69),(-18.5,89)))): # Mittelfinger, Zeigefinger
        u=Teil(T.pal); H_=h.p((*a,0)); u.fl('haut',m(kapsel(*b,*c,6.4,5.6))).fl('haut',m(kapsel(*a,*b,7.4,6.6))).ls([m(f'{c[0]-3.6},{c[1]+1} {c[0]-1.5},{c[1]-3.6} {c[0]+2.4},{c[1]-3} {c[0]+3.4},{c[1]+1.6}')],1.2)
        T.roh(f'<g data-zupf="{2-i}" data-px="{H_[0]:.1f}" data-py="{H_[1]:.1f}">{u}</g>')
    T.fl('haut',m('-13,-9! -17,4 -21,16 -22.5,30 -20.5,42! -17,49 -10,51.5 -6.5,49! -3,54 4,54 5.5,50! 9,54 15,53 16.5,47.5! 20,50.5 25,47.5 26,41! 27,30 23.5,15 15,-9!'))
    T.sch('haut_s',(m('25.8,42 26,29 21.5,13'),-5.5*g)).ls([m('-8.5,40 -7.5,45 -6.5,49'),m('4,41 5,46 5.5,50'),m('14.5,39 15.8,43 16.5,47.5')],2)
    return h
def schlaghand(name,h): return zupfhand_finger(h) if name=='bass' else zupfhand(h)
def zupfhand(h):
    """Schlaghand von aussen: lockere Finger, Plektrum zwischen Daumen und Zeigefinger. Handmass wie in haende.py"""
    T=h.T; m=lambda l:h.pp(l); F=[(19,47,17,70,6.8,6.2),(9.5,51,6.5,77,7.4,6.6),(-2,52,-5.5,80,7.6,6.8),(-12.5,49,-17.5,74,7.6,6.6)]
    T.fl('plek',m('-31,68! -17,70! -21,80 -25.5,88!'),2)
    for q in F: T.fl('haut',m(kapsel(*q)))
    T.fl('haut',m('-13,-9! -17,5 -23,18 -24.5,32 -21.5,45! -18,53 -11,56.5 -7,53! -4,58 3,58 5,53! 8,57 14,56 15.5,50! 19,54 25,51 26.5,44! 27.5,32 24,16 15,-9!'))
    T.sch('haut_s',(m('26.2,44 26.5,30 22,14'),-5.5*(1 if h.d>0 else -1)))
    T.ls([m('-9.5,44 -8,49 -7,53'),m('3.5,45 4.5,49 5,53'),m('14,42 15,46 15.5,50')],2)
    T.fl('haut',m('-19,12! -28,26 -34.5,40 -36,52 -33,64 -28,72 -21.5,71.5 -20.5,64 -23,54 -20,44 -13,34 -10,24!')).f('haut',m('-18.5,9! -22,20 -14,36 -8,24 -9,10!')).ls([m('-33,63 -30,60 -25,60.5')],1.3)
    return h

# ---------------------------------------------------------------- Seitenansicht
def achsen_seite(winkel,drehung):
    """Der Hals zeigt zur Seite und um drehung Grad nach vorn. Von links gesehen kommt er auf den Betrachter zu und man sieht
    den Boden, von rechts gesehen die Decke; die Lage im Bild ist beide Male dieselbe"""
    c,s_,cy,sy=math.cos(math.radians(winkel)),math.sin(math.radians(winkel)),math.cos(math.radians(drehung)),math.sin(math.radians(drehung))
    return ((-c*sy,-s_),(-s_*sy,c),(-cy,0))
def griff_seite(T,M,vorn,k_=1):
    """Greifhand im Profil, eigens gezeichnet: (Handflaeche mit Daumen, Finger). Ursprung der Handflaeche im Handgelenk, der Finger
    auf der Halsachse. Der Hals liegt in der Gabel zwischen Daumen und Zeigefinger; die Finger greifen von unten auf das Griffbrett"""
    l=math.hypot(*M[0]); u=(M[0][0]/l,M[0][1]/l); n=(u[1],-u[0]); q=lambda s,w:(u[0]*s+n[0]*w,u[1]*s+n[1]*w) # s zum Kopf der Gitarre, w nach vorn
    W=tuple(HANDGELENK[0]*M[0][i]+HANDGELENK[1]*M[1][i] for i in(0,1)); z=lambda p:[((x-W[0])*k_,(y-W[1])*k_,c) for x,y,c in p]; g_=lambda p:[(x*k_,y*k_,c) for x,y,c in p]; F=T()
    for i,k in enumerate((19,6.5,-6,-18)): # Zeigefinger zuerst, er liegt am weitesten zum Kopf der Gitarre
        a,b=q(k-3,25-abs(i-1)*1.5),q(k+3,-3 if vorn else 6); f=T(); f.fl('haut',g_(kapsel(*a,*b,8.4,7.2))); m=((a[0]*.55+b[0]*.45),(a[1]*.55+b[1]*.45))
        if vorn: f.ls([g_([(m[0]+u[0]*4.5,m[1]+u[1]*4.5,False),(m[0]-n[0]*1.6,m[1]-n[1]*1.6,False),(m[0]-u[0]*4.5,m[1]-u[1]*4.5,False)])],1.3)
        F.roh(f'<g data-finger="{i+1}">{f}</g>')
    D=T(); d0,d1=q(-12,-12),q(16,-7 if not vorn else -12); daumen=z([(x,y,c) for x,y,c in kapsel(*d0,*d1,10.5,8.4)]); w0,w1=(W[0]-2,W[1]+15),(W[0]+16,W[1]+3)
    ruecken=z([(*w0,True),(W[0]-17,W[1]+3,False),(W[0]-25,W[1]-20,False),(*q(6,33),False),(*q(20,33),False),(*q(29,25),False),(*q(24,14),False),(*q(4,12),False),(*q(-14,2),False),(*q(-22,-12),False),(W[0]+20,W[1]-22,False),(*w1,True)])
    if vorn: D.fl('haut',daumen)
    D.fl('haut',ruecken).sch('haut_s',(ruecken[1:6],6))
    if not vorn:
        D.fl('haut',daumen); k=z([(*q(-21,-12),False),(*q(-9,-15.5),False),(*q(-3,-12),False),(*q(-8,-3),False),(*q(-22,2),False),(*q(-34,-8),False)]); D.f('haut',k)
        e=z([(*q(17,-12),False),(*q(19.5,-9.5),False),(*q(20,-4.5),False)]); D.ls([e],1.2)
    return str(D),str(F)
def mass(i,M,**k):
    r=lambda q:[round(v,4) for v in q]; g=i.get('hand',1); hg=[round(v*g,1) for v in HANDGELENK]; m=MODELLE[i['name']]; ANSATZ,SATTEL,HOCH=m.ANSATZ,m.SATTEL,m.HOCH
    return json.dumps(dict(ort=i['ort'],achsen=[r(q) for q in M],von=ANSATZ,bis=round(SATTEL,1),griff=[*hg,HOCH-7],schlag=[*i['schlag'],HOCH+6],handwinkel=i['handwinkel'],**k),separators=(',',':'))
def gurt(q,breite,pal,mehr=''):
    """Tragegurt vom festen Anfang zum Gurtknopf; instrument.js zieht ihn nach"""
    return f"<g{mehr} data-gurt='{json.dumps(q,separators=(',',':'))}' display=\"none\">"+''.join(f'<path data-farbe="{f}" fill="none" stroke="{pal[f]}" stroke-width="{w}" stroke-linecap="butt" d=""/>' for f,w in(('linie',breite+6),('gurt',breite),('linie',breite-5),('gurt',breite-8)))+'</g>'
