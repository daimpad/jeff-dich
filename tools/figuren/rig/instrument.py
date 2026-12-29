"""Gitarre fuer die beweglichen Figuren: ein raeumliches Modell, aus dem jede Ansicht gerechnet wird.
Achsen des Instruments: x zum Kopf der Gitarre, y nach unten (zu den hohen Saiten), z zum Publikum. Ursprung zwischen den
Tonabnehmern, Masse in Einheiten der Figur. Umrisse stammen aus tools/figuren/instrumente.py (gleiche Gitarre wie in den Motiven)."""
import json,math
from form import Teil,pts,kurve,abtasten,sichel,WK
FARBEN=dict(korpus='#B3241A',korpus_s='#85190F',creme='#F0E2C0',creme_s='#D2C096',holz='#A8682F',holz_s='#7F4C20',griffbrett='#7A4620',griffbrett_s='#56300F',gurt='#7A4620',plek='#F2B531')
MASS=.4217; NEIGUNG=29.3 # der Hals steigt um diesen Winkel
def ein(l,mitte=(382,528)):
    """Punkte der alten Zeichnung -> Achsen des Instruments"""
    c,s=math.cos(math.radians(NEIGUNG)),math.sin(math.radians(NEIGUNG)); o=[]
    for q in l: u,v=(q[0]-mitte[0])*MASS,(q[1]-mitte[1])*MASS; o.append((u*c-v*s,u*s+v*c))
    return o
KORPUS=ein([(545,245),(549,272),(528,292),(503,308),(490,335),(493,368),(505,400),(505,500),(515,535),(545,560),(580,560),(610,545),(626,565),(622,595),(600,625),(560,645),(510,650),(465,672),(440,700),(420,745),(390,790),(350,825),(290,848),(230,845),(170,815),(120,770),(75,710),(45,640),(33,570),(38,510),(60,475),(105,448),(160,425),(220,407),(290,400),(340,385),(380,350),(410,305),(440,265),(480,245),(520,235)])
PLATTE=ein([(478,388),(488,400),(500,505),(510,545),(535,572),(570,578),(600,567),(612,578),(585,608),(540,630),(480,636),(435,660),(405,695),(380,745),(350,785),(325,800),(300,795),(293,770),(301,730),(298,690),(286,650),(284,610),(294,565),(312,525),(336,480),(368,440),(405,418),(452,396)])
KOPF=ein([(976,146),(980,102),(1010,92),(1060,78),(1130,58),(1160,64),(1176,95),(1160,120),(1130,125),(1108,122),(1085,148),(1062,175),(1035,183),(998,183)])
KNOEPFE=ein([(332,647),(332,708),(320,768)]); BUCHSE=ein([(245,752)])[0]; WIRBEL=ein([(996+i*28,84-i*8.4) for i in range(6)])
HORN,ENDE=ein([(526,262),(70,560)]); HORN,ENDE=[tuple(round(v,1) for v in q) for q in(HORN,ENDE)] # Gurtknoepfe
SATTEL=(KOPF[0][0]+KOPF[-1][0])/2; ANSATZ=38; DICK=27 # Ende des Halses, Beginn ueber dem Korpus, Staerke des Korpus
halb=lambda x:9.6-2.2*(x-ANSATZ)/(SATTEL-ANSATZ) # halbe Halsbreite
HOCH=DICK+7 # Hoehe des Griffbretts
class Bild:
    """M: Bild der drei Achsen, je (x,y); o: Lage des Ursprungs; vorn: Decke sichtbar, sonst der Boden"""
    def __init__(s,o,M,vorn,pal): s.o,s.M,s.vorn=o,M,vorn; s.T=Teil(pal); s.pal=pal; s.dreh=1 if M[0][0]*M[1][1]-M[0][1]*M[1][0]>0 else -1; s.kurz=math.hypot(*M[0])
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
    B.platte(KORPUS,0,DICK,'korpus'); T=B.T
    if not B.vorn:
        T.fl('creme',B.pp([(-92,-24),(-28,-24),(-28,12),(-92,12)],0,(0,1,2,3)),2)
        for x,y in((-88,-20),(-32,-20),(-88,8),(-32,8)): B.knopf(x,y,0,1.8,w=1.1)
        T.fl('metall',B.pp([(ANSATZ-4,-12),(ANSATZ+16,-12),(ANSATZ+16,12),(ANSATZ-4,12)],0,(0,1,2,3)),2)
        T.sch('korpus_s',(B.pp(KORPUS[17:30],0),7*B.dreh)); return B
    T.sch('korpus_s',(B.pp(KORPUS[17:31],DICK),9*B.dreh)); B.linie(KORPUS[31:36],DICK-0,1.2)
    T.fl('creme',B.pp(PLATTE,DICK+1,(1,2)),2)
    for x in(26,0,-29): T.fl('weiss',B.pp([(x-3.4,-13),(x+3.4,-13),(x+3.4,13),(x-3.4,13)],DICK+3,()),1.7)
    T.fl('metall',B.pp(rechteck(-76,-57,14.5),DICK+3,(0,1,2,3)),2)
    for x,y in KNOEPFE: B.knopf(x,y,DICK+4,5)
    T.fl('metall',B.pp([(BUCHSE[0]+10*math.cos(a*math.pi/6),BUCHSE[1]+5*math.sin(a*math.pi/6)) for a in range(12)],DICK),1.8); B.knopf(*BUCHSE,DICK,2.4,'linie',0); return B
def hals(B,von=ANSATZ,bis=None):
    bis=bis or SATTEL; q=[(von,-halb(von)),(bis,-halb(bis)),(bis,halb(bis)),(von,halb(von))]; B.platte(q,HOCH-15,HOCH,'griffbrett' if B.vorn else 'holz',(0,1,2,3)); 
    if B.vorn:
        L=SATTEL+66; b=[SATTEL+.0-(SATTEL+66)*(1-2**(-i/12)) for i in range(1,17)]
        B.T.s('metall',[B.pp([(x,-halb(x)+1.6),(x,halb(x)-1.6)],HOCH) for x in b if von+3<x<bis],1.3)
        for i in(3,5,7,9,12):
            x=(b[i-1]+b[i-2])/2
            if von+4<x<bis: B.knopf(x,0,HOCH,1.7,'creme',0)
    else: B.T.sch('holz_s',(B.pp([(von+1,halb(von)),((von+bis)/2,halb((von+bis)/2)),(bis-1,halb(bis))],HOCH-15),-5*B.dreh))
    return B
def kopfplatte(B):
    T=B.T; w=lambda:[(B.linie([(x,y+9),(x,y)],HOCH-6,4),T.fl('metall',B.pp([(x+5*math.cos(a*math.pi/5),y-2+4.2*math.sin(a*math.pi/5)) for a in range(10)],HOCH-6),1.8)) for x,y in WIRBEL]
    w(); B.platte(KOPF,HOCH-14,HOCH-3,'holz',(0,1,13))
    if B.vorn:
        for x,y in WIRBEL: B.knopf(x-1,y+13,HOCH-2,2,w=1.2)
        T.l(B.pp([(SATTEL,-halb(SATTEL)),(SATTEL,halb(SATTEL))],HOCH),3.4)
    else:
        for x,y in WIRBEL: T.fl('metall',B.pp([(x-5,y+8),(x+3.5,y+8),(x+3.5,y+17),(x-5,y+17)],HOCH-14,(0,1,2,3)),1.4)
    return B
def saiten(B):
    l=[]
    for i in range(6):
        t=(i-2.5)/2.5; x,y=WIRBEL[i]; l.append([(-68,t*10.5),(SATTEL,t*(halb(SATTEL)-1.6)),(x-1,y+13)])
    B.T.roh('<g data-saiten="">'); B.T.s('metall',[B.pp([(*q,1) for q in s_],HOCH+2,(0,1,2)) for s_ in l],1.1 if B.kurz>.9 else .7); B.T.roh('</g>'); return B
def gitarre(o,M,vorn,pal,teil='alles'):
    """teil: alles, 'unten' (Korpus und Hals) oder 'oben' (Hals ab der Greifhand mit Kopfplatte, dem Betrachter am naechsten)"""
    B=Bild(o,M,vorn,pal)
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
def griff_handflaeche(T,h,vorn=True):
    """Hand hinter dem Hals, Ursprung im Handgelenk. Von hinten gesehen liegt der Daumen sichtbar auf dem Hals"""
    X,Y=HANDGELENK; z=lambda s:[((x-X)*1.0,(y-Y)*1.0,c) for x,y,c in pts(s)]
    daumen=[(x-X,y-Y,c) for x,y,c in(kapsel(-22,22,-14,-17,9.5,7.6) if vorn else kapsel(-24,24,-3,-10,10,8.2))]
    hand=z('-60,27! -50,17 -38,9 -24,4 0,3 24,4 36,12 38,24 30,35 14,41 -4,45 -20,50 -36,57!')
    if vorn: T.fl('haut',daumen).fl('haut',hand).sch('haut_s',(z('34,33 14,41 -4,45 -20,50 -36,57'),6))
    else:
        T.fl('haut',hand).sch('haut_s',(z('34,33 14,41 -4,45 -20,50 -36,57'),6)).fl('haut',daumen).f('haut',z('-40,18! -30,14 -18,20 -14,34 -24,42 -40,40!')).ls([z('-36,14 -31,15 -30.5,17'),z('-17,31 -20,38 -27,43')],2)
        T.ls([[(x-X,y-Y,False) for x,y in((-7.5,-13),(-5,-8.5),(0,-9.5),(2,-13.5))]],1.2)
    return T
def griff_finger(T):
    """vier Finger ueber dem Griffbrett, Ursprung in der Griffstelle; jeder ist fuer sich beweglich"""
    for i,(a,b,c,d) in reversed(list(enumerate(FINGER))):
        u=Teil(T.pal); u.fl('haut',kapsel(a,b,c,d,8.6,7)); dx,dy=c-a,d-b
        m=(a+dx*.42,b+dy*.42); u.ls([[(m[0]-4.5,m[1]+1,False),(m[0],m[1]-.8,False),(m[0]+4.5,m[1]+1,False)]],1.3).ls([[(c-3.8,d+1.5,False),(c-3.6,d-3.4,False),(c,d-5.2,False),(c+3.6,d-3.4,False),(c+3.8,d+1.5,False)]],1.2)
        T.roh(f'<g data-finger="{i+1}">{u}</g>')
    return T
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
def griff_seite(T,M,vorn):
    """Greifhand im Profil, eigens gezeichnet: (Handflaeche mit Daumen, Finger). Ursprung der Handflaeche im Handgelenk, der Finger
    auf der Halsachse. Der Hals liegt in der Gabel zwischen Daumen und Zeigefinger; die Finger greifen von unten auf das Griffbrett"""
    l=math.hypot(*M[0]); u=(M[0][0]/l,M[0][1]/l); n=(u[1],-u[0]); q=lambda s,w:(u[0]*s+n[0]*w,u[1]*s+n[1]*w) # s zum Kopf der Gitarre, w nach vorn
    W=tuple(HANDGELENK[0]*M[0][i]+HANDGELENK[1]*M[1][i] for i in(0,1)); z=lambda p:[(x-W[0],y-W[1],c) for x,y,c in p]; F=T()
    for i,k in enumerate((19,6.5,-6,-18)): # Zeigefinger zuerst, er liegt am weitesten zum Kopf der Gitarre
        a,b=q(k-3,25-abs(i-1)*1.5),q(k+3,-3 if vorn else 6); f=T(); f.fl('haut',kapsel(*a,*b,8.4,7.2)); m=((a[0]*.55+b[0]*.45),(a[1]*.55+b[1]*.45))
        if vorn: f.ls([[(m[0]+u[0]*4.5,m[1]+u[1]*4.5,False),(m[0]-n[0]*1.6,m[1]-n[1]*1.6,False),(m[0]-u[0]*4.5,m[1]-u[1]*4.5,False)]],1.3)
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
    r=lambda q:[round(v,4) for v in q]; hg=HANDGELENK
    return json.dumps(dict(ort=i['ort'],achsen=[r(q) for q in M],von=ANSATZ,bis=round(SATTEL,1),griff=[*hg,HOCH-7],schlag=[*i['schlag'],HOCH+6],handwinkel=i['handwinkel'],**k),separators=(',',':'))
def gurt(q,breite,pal,mehr=''):
    """Tragegurt vom festen Anfang zum Gurtknopf; instrument.js zieht ihn nach"""
    return f"<g{mehr} data-gurt='{json.dumps(q,separators=(',',':'))}' display=\"none\">"+''.join(f'<path data-farbe="{f}" fill="none" stroke="{pal[f]}" stroke-width="{w}" stroke-linecap="butt" d=""/>' for f,w in(('linie',breite+6),('gurt',breite),('linie',breite-5),('gurt',breite-8)))+'</g>'
