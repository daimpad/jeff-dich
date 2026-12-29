"""Zeichnet in den Originalzeichnungen der Band (shared/brand/band) Hals, Saiten und Wirbel richtig nach:
Gitarre sechs Saiten, Bass vier, durchgehend vom Steg bis zum Wirbelstift (REGELN.md, Abschnitt 3).

    python3 tools/figuren/originalsaiten.py && for f in gitarre bass voice; do npm run rig -- $f; done

Die Haende bleiben unberuehrt: Jede Saite endet an der Kontur der Hand, die sie verdeckt. Mehrfach anwendbar, fruehere
Nachzeichnungen (data-nachgezeichnet) werden ersetzt. data-fest nennt dem Rig-Skript den Teil, zu dem ein Pfad gehoert."""
import math,pathlib,random,re
ORDNER=pathlib.Path(__file__).resolve().parents[2]/'shared/brand/band'
SCHWARZ='#050402'

def zwischen(a,b,t): return (a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t)
def schnitt(a,b,grenze):
    """Punkt, an dem die Gerade a-b den Linienzug kreuzt"""
    for p,q in zip(grenze,grenze[1:]):
        dx,dy,ex,ey=b[0]-a[0],b[1]-a[1],q[0]-p[0],q[1]-p[1]; n=dx*ey-dy*ex
        if abs(n)<1e-9: continue
        u=((p[0]-a[0])*dy-(p[1]-a[1])*dx)/n
        if -1e-6<=u<=1+1e-6: t=((p[0]-a[0])*ey-(p[1]-a[1])*ex)/n; return zwischen(a,b,t)
    raise ValueError(('Saite kreuzt die Grenze nicht',a,b))

class Blatt:
    def __init__(s,teil): s.teil,s.o,s.z=teil,[],random.Random(7)
    def _p(s,d,rest): s.o.append(f'<path data-nachgezeichnet="" data-fest="{s.teil}" d="{d}" {rest}/>')
    def d(s,q,zu=False): return 'M'+'L'.join(f'{x:.1f},{y:.1f}' for x,y in q)+('Z' if zu else '')
    def flaeche(s,q,farbe): s._p(s.d(q,True),f'fill="{farbe}"')
    def rund(s,q,farbe):
        m=[zwischen(q[k-1],q[k],.5) for k in range(len(q))]; e=m[1:]+m[:1]
        s._p(f'M{m[0][0]:.1f},{m[0][1]:.1f}'+''.join(f'Q{a:.1f},{b:.1f} {x:.1f},{y:.1f}' for (a,b),(x,y) in zip(q,e))+'Z',f'fill="{farbe}"')
    def zug(s,q,farbe,b): s._p(s.d(q),f'fill="none" stroke="{farbe}" stroke-width="{b}" stroke-linecap="round" stroke-linejoin="round"')
    def kreis(s,x,y,r,farbe):
        q=[(x+r*math.cos(k*math.pi/6)*(1+s.z.uniform(-.06,.06)),y+r*math.sin(k*math.pi/6)*(1+s.z.uniform(-.06,.06))) for k in range(12)]; s.rund(q,farbe)
    def stift(s,x,y,r,hell,dunkel=SCHWARZ): s.kreis(x,y,r+2.6,SCHWARZ); s.kreis(x,y,r,hell); s.kreis(x+.4,y+.4,r*.42,dunkel)

def saitensatz(n0,n1,b0,b1,zahl):
    """Saiten als Paare (Sattel, Steg), gleichmaessig verteilt"""
    return [(zwischen(n0,n1,i/(zahl-1)),zwischen(b0,b1,i/(zahl-1))) for i in range(zahl)]
def buende(blatt,s,anzahl,farbe,b,ueber,frei):
    """Buende in echter Teilung zwischen erster und letzter Saite; frei(t) sagt, ob die Stelle offen liegt"""
    for n in range(1,anzahl+1):
        t=1-2**(-n/12); a,c=zwischen(*s[0],t),zwischen(*s[-1],t)
        if frei(a,c): w=lambda:blatt.z.uniform(-.7,.7); blatt.zug([zwischen(a,c,-ueber),(lambda m:(m[0]+w(),m[1]+w()))(zwischen(a,c,.5)),zwischen(a,c,1+ueber)],farbe,b)
def saiten(blatt,zuege,kern,rand,innen):
    for q in zuege: blatt.zug(q,SCHWARZ,rand)
    for q in zuege: blatt.zug(q,kern,innen)

def gitarre():
    B=Blatt('gitarre'); S=saitensatz((818.5,168),(850,190),(376,804),(421,839),6)
    unten=[(481,650),(481,668),(482,694),(492,706),(524,710)]       # Schlaghand, obere Kante
    stegseitig=[(360,783),(384,790),(410,801),(430,806),(470,806)]  # Schlaghand, untere Kante
    kopf=[(774,203),(784,212),(800,226),(817,241),(830,256)]        # Zeigefinger der Griffhand
    hals=[(690,300),(716,309),(729,319),(736,333),(740,350),(740,372),(740,400)]
    ende=((498,629),(549,663))
    # Kopfplatte
    B.flaeche([(817,166),(811,150),(807,138),(832,121),(856,100),(883,62),(900,57),(921,60),(916,72),(921,82),(910,99),(904,122),(899,150),(897,163),(874,172),(850,188)],'#c63508')
    B.flaeche([(921,60),(938,63),(922,80),(910,99),(904,122),(899,150),(897,163),(874,172),(850,188),(846,183),(872,162),(886,152),(893,128),(900,100),(912,80)],'#8a1505')
    B.zug([(816,140),(840,122),(860,103)],'#e4531a',2.4)
    # Hals: zwischen Sattel und Zeigefinger, dann bis zum Korpus
    links,rechts=S[0],S[-1]; aussen=lambda s,v:[zwischen(S[0][k],S[-1][k],v) for k in(0,1)]
    L,R=aussen(S,-.09),aussen(S,1.09)
    B.flaeche([L[0],schnitt(*L,kopf),*kopf[1:4],schnitt(*R,kopf),R[0]],'#17110a')
    B.flaeche([(499,622),(546,652),(533,684),(522,706),(496,707),(485,697),(483,672),(486,655)],'#d6bf83')
    B.flaeche([schnitt(*L,hals),*hals[1:5],schnitt(*R,hals),ende[1],ende[0]],'#120d07'); B.zug(ende,SCHWARZ,3.4)
    offen=lambda a,c:(a[1]<c[1]) and (min(a[1],c[1])>332 or max(a[1],c[1])<205)
    buende(B,S,22,'#a98549',2,.04,offen)
    # Schatten vor dem Steg
    B.flaeche([(378,790),(410,801),(436,808),(436,824),(429,834),(421,836),(380,804),(372,797)],'#0c0a07')
    # Wirbelstifte: drei je Seite, die Saiten laufen vom Sattel dorthin
    st=[(830,141),(849,119),(868,96),(906,89),(891,114),(882,142)]
    saiten(B,[[st[i],S[i][0],schnitt(*S[i],kopf)] for i in range(6)]+[[schnitt(*S[i],hals),schnitt(*S[i],unten)] for i in range(6)]+[[schnitt(*S[i],stegseitig),S[i][1]] for i in range(6)],'#d2b071',4,2)
    B.zug([zwischen(S[0][0],S[-1][0],-.1),zwischen(S[0][0],S[-1][0],1.1)],SCHWARZ,6.4); B.zug([zwischen(S[0][0],S[-1][0],-.06),zwischen(S[0][0],S[-1][0],1.06)],'#d9cba6',3)
    for x,y in st: B.stift(x,y,4.2,'#a9a89a')
    for s in S: B.kreis(*s[1],2.5,'#9fb2ba')
    return B.o

def bass():
    B=Blatt('bass'); S=saitensatz((166.5,413.5),(151.5,425.5),(662,879),(637.5,896.5),4)
    kopf=[(188,482),(200,474),(214,464),(229,457),(240,452)]        # Zeigefinger der Griffhand
    hals=[(250,474),(255,493),(273,513),(278,526),(293,540),(291,549),(281,560),(270,572)]
    ab=[(535,830),(549,813),(565,788),(580,770)]                    # Tonabnehmer
    unter=[(600,876),(618,868),(646,850),(660,841)]                 # Zupfhand, untere Kante
    # vierter Wirbel, gleicher Bau wie die vorhandenen
    B.rund([(106,342),(109,333),(109,326),(101,319),(103,305),(115,304),(129,305),(129,321),(120,326),(119,335),(122,346)],SCHWARZ)
    B.rund([(110,337),(114,329),(112,321),(105,314),(109,308),(123,308),(124,318),(116,323),(116,337)],'#c4501a')
    # Kopfplatte
    B.flaeche([(52,340),(72,336),(100,345),(128,356),(152,364),(154,390),(168,408),(146,425),(136,423),(118,411),(96,392),(76,372),(56,362)],'#da6c00')
    B.flaeche([(96,392),(118,408),(140,419),(146,425),(136,424),(116,417),(100,403)],'#a94b04')
    B.zug([(82,341),(106,349),(136,359)],'#a94b04',2.6); B.zug([(82,392),(96,405),(106,409)],'#7e3405',2.4)
    # Hals
    k=lambda v:[zwischen(S[0][j],S[-1][j],v) for j in(0,1)]; L,R=k(-.2),k(1.16)
    B.flaeche([L[0],schnitt(*L,kopf),kopf[2],kopf[1],schnitt(*R,kopf),R[0]],'#96441c')
    ende=((528,747),(506,784))
    B.flaeche([schnitt(*L,hals),*hals[2:6],schnitt(*R,hals),(345,612),(420,686),schnitt(*R,[ende[0],(490,811)]),(517,772),schnitt(*L,[(545,718),ende[0]]),(431,658)],'#c95a04')
    buende(B,S,22,'#1a0d04',2.4,.12,lambda a,c:min(a[0],c[0])>294 or max(a[0],c[0])<204)
    # Schlagbrett bis zum Tonabnehmer, darunter der Korpus vor dem Steg
    B.flaeche([(522,738),(538,748),(562,772),(572,783),(561,796),(551,811),(536,818),(500,789),(505,782),(517,768)],'#b0120a')
    B.zug([(524,753),(516,768),(505,784)],SCHWARZ,3)
    B.flaeche([(613,869),(628,860),(645,849),(669,871),(665,880),(641,898),(634,892)],'#d74903')
    st=[(137,374),(113,366),(88,357),(63,349)]
    saiten(B,[[st[i],S[i][0],schnitt(*S[i],kopf)] for i in range(4)]+[[schnitt(*S[i],hals),schnitt(*S[i],ab)] for i in range(4)]+[[schnitt(*S[i],unter),S[i][1]] for i in range(4)],'#d9d2bd',4,1.7)
    B.zug([zwischen(S[0][0],S[-1][0],-.25),zwischen(S[0][0],S[-1][0],1.25)],SCHWARZ,6); B.zug([zwischen(S[0][0],S[-1][0],-.15),zwischen(S[0][0],S[-1][0],1.15)],'#d9cba6',2.6)
    for x,y in st: B.stift(x,y,5.2,'#8d8a80')
    for s in S: B.kreis(*s[1],2.7,'#9fb2ba')
    return B.o

def voice():
    B=Blatt('gitarre'); S=saitensatz((1049,757),(1056,789),(329,898),(335,943),6)
    rechts=[(507,850),(507,862),(505,871),(495,877),(495,886),(493,897),(490,908),(480,920),(470,930)] # Schlaghand, Fingerspitzen
    links=[(352,850),(370,889),(382,911),(396,927),(412,945)]                                           # Schlaghand, Kante zum Steg
    schwanz=[(284,890),(286,905),(294,960)]
    k=lambda v:[zwischen(S[0][j],S[-1][j],v) for j in(0,1)]; L,R=k(-.13),k(1.13)
    # Kopfplatte: alte Saiten und Stifte abdecken
    B.flaeche([(1056,748),(1068,731),(1076,731),(1130,734),(1190,739),(1236,744),(1240,758),(1212,757),(1160,770),(1130,790),(1100,790),(1064,794)],'#141613')
    # Griffbrett
    ende=[(517,850),(532,912)]
    kante=[(534,914),(600,898),(660,887),(803,851),R[0]]
    B.flaeche([L[0],schnitt(*L,ende),*kante],'#ae9468')
    B.flaeche([(1056,786),(803,843),(660,877),(532,905),*kante],'#86683f')
    buende(B,S,22,'#1a1108',2.6,.13,lambda a,c:min(a[0],c[0])>524)
    B.zug(kante,SCHWARZ,4)
    # Tonabnehmer am Hals und am Steg, dazwischen liegt die Hand
    B.flaeche([(489,852),(507,850),(526,918),(519,921),(491,928),(488,914),(493,897),(496,880),(505,872),(506,860)],'#0b0b09')
    B.zug([(511,847),(517,882),(525,922)],'#b3aca0',4)
    B.flaeche([(337,888),(365,884),(372,892),(383,912),(396,928),(400,934),(398,940),(345,951),(339,938)],'#0b0b09')
    B.zug([(355,878),(359,912),(364,950)],'#85857e',4)
    B.flaeche([(288,898),(316,893),(326,951),(296,960)],'#0b0b09')
    st=[(1086,738),(1113,740),(1141,742),(1170,744),(1199,746),(1227,749)]
    saiten(B,[[st[i],S[i][0],schnitt(*S[i],rechts)] for i in range(6)]+[[schnitt(*S[i],links),S[i][1]] for i in range(6)]+[[schnitt(zwischen(*S[i],1.02),zwischen(*S[i],1.1),[(315,885),(326,960)]),schnitt(*S[i],schwanz)] for i in range(6)],'#cfcabb',4,1.8)
    B.zug([zwischen(S[0][0],S[-1][0],-.16),zwischen(S[0][0],S[-1][0],1.16)],SCHWARZ,6.6); B.zug([zwischen(S[0][0],S[-1][0],-.12),zwischen(S[0][0],S[-1][0],1.12)],'#d9d2bd',3.4)
    for x,y in st: B.stift(x,y,5,'#b9b6a8')
    for s in S: B.kreis(*s[1],2.6,'#c9c6ba')
    return B.o

if __name__=='__main__':
    for name,zeichne in dict(gitarre=gitarre,bass=bass,voice=voice).items():
        f=ORDNER/f'{name}.svg'; t=re.sub(r'<path[^>]*data-nachgezeichnet[^>]*/>','',f.read_text())
        i=t.rindex('</g>'); f.write_text(t[:i]+''.join(zeichne())+t[i:]); print(name)
