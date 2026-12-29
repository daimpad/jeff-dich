"""Rollstuhl und sitzende Beine von vorn, von hinten und von der Seite, dazu die Schuhe.
Masse im Koerpermass der Figur; der Boden liegt bei y=BODEN. Vorn und hinten ist die Haelfte mit x>0 gezeichnet."""
import math
from form import pts,bogen,WK,WI
BODEN=880
def kapsel(x,y0,y1,b):
    """aufrechte Form mit runden Enden, Mitte x, Breite b"""
    r=b/2; return bogen(x,y0+r,r,180,360,7)+[(x+r,y0+2.5*r),(x+r,y1-2.5*r)]+bogen(x,y1-r,r,0,180,7)+[(x-r,y1-2.5*r),(x-r,y0+2.5*r)]
def liegend(x0,x1,y,b): return [(y_,x_) for x_,y_ in kapsel(y,x0,x1,b)]
def rohr(p,b):
    """Rohr mit runden Ecken entlang einer Punktfolge: Umriss als Versatz der Mittellinie"""
    q=[]; n=len(p)
    for i,(x,y) in enumerate(p):
        if 0<i<n-1:
            a,c=p[i-1],p[i+1]; r=min(18,math.dist(a,(x,y))/2,math.dist(c,(x,y))/2)
            u=[(k[0]-x)/math.dist(k,(x,y)) for k in(a,c)],[(k[1]-y)/math.dist(k,(x,y)) for k in(a,c)]
            A,C=(x+u[0][0]*r,y+u[1][0]*r),(x+u[0][1]*r,y+u[1][1]*r)
            for j in range(6): t=j/5; q.append(((1-t)**2*A[0]+2*t*(1-t)*x+t*t*C[0],(1-t)**2*A[1]+2*t*(1-t)*y+t*t*C[1]))
        else: q.append((x,y))
    L=[];R=[]
    for i,(x,y) in enumerate(q):
        a,c=q[max(i-1,0)],q[min(i+1,len(q)-1)]; l=math.dist(a,c); nx,ny=-(c[1]-a[1])/l*b/2,(c[0]-a[0])/l*b/2; e=i in(0,len(q)-1)
        L.append((x+nx,y+ny,e)); R.append((x-nx,y-ny,e))
    return L+R[::-1]
def kasten(x0,y0,x1,y1): return [(x0,y0,1),(x1,y0,1),(x1,y1,1),(x0,y1,1)]
def beide(f): return f(1)+'<g transform="scale(-1 1)">'+f(-1)+'</g>'
# ---------------------------------------------------------------- vorn und hinten
def raeder(N,B):
    def h(_):
        t=N(); t.fl('rohr',kasten(B+22,712,B+66,726),2)
        t.fl('rohr',kapsel(B+64,578,862,11)).fl('reifen',kapsel(B+42,560,BODEN,25))
        t.ls([f'{B+35},{y} {B+42},{y+5} {B+49},{y}' for y in range(584,862,21)],1.5); return str(t)
    return beide(h)
def kreuz(N,B):
    t=N()
    for s in(1,-1): t.fl('reifen',[(s*x,y,1) for x,y in((-B+4,652),(-B+14,642),(B-4,796),(B-14,806))],2)
    return str(t.k('rohr',0,724,5))
def lenkrad(N,B):
    t=N(); x=B+16
    t.fl('reifen',kapsel(x,792,BODEN,20)); t.ls([f'{x-5},{y} {x},{y+4} {x+5},{y}' for y in range(812,866,13)],1.5)
    return str(t.fl('rohr',[(x-15,846,1),(x-15,800),(x-9,784),(x,780),(x+9,784),(x+15,800),(x+15,846,1),(x+10,846,1),(x+10,804),(x,793),(x-10,804),(x-10,846,1)],2))
def rahmen(N,B): return str(N().fl('rohr',kasten(B+11,508,B+21,786),2.4))
def stuetze(N,B): return str(N().fl('rohr',rohr([(B+10,652),(B-1,652),(B-4,842)],10),2.4))
def armlehne(N,B): return str(N().fl('polster',[(B-1,500,1),(B+3,494),(B+16,492),(B+30,494),(B+34,500,1),(B+34,511),(B+30,516),(B+16,517),(B+3,516),(B-1,511)]).l(f'{B+1},503 {B+16},501 {B+32},503',1.5))
def lehne(N,B,hinten):
    t=N(); t.fl('polster',[(-B+4,432,1),(-B/2,427),(0,425),(B/2,427),(B-4,432,1),(B-4,622,1),(-B+4,622,1)])
    if hinten: t.ls([f'{-B+8},452 0,446 {B-8},452',f'{-B+8},604 0,608 {B-8},604',f'{-B+22},470 {-B+18},530 {-B+22},588',f'{B-22},470 {B-18},530 {B-22},588'])
    for s in(1,-1):
        t.fl('rohr',kasten(s*(B+3)-5,416,s*(B+3)+5,652 if hinten else 640),2.4)
        t.fl('reifen',[(s*(B+3)+x,y) for x,y in bogen(0,412,11,0,340,12)]) if hinten else t.fl('reifen',kapsel(s*(B+3),402,424,18))
        if hinten: t.k('reifen',s*(B+3),412,5,1.5)
    return str(t)
def sitz(N,B): return str(N().fl('polster',[(-B,612,1),(B,612,1),(B+2,626),(B,642,1),(0,647),(-B,642,1),(-B-2,626)]).l(f'{-B+4},621 0,625 {B-4},621',1.5))
def platte(N,B): return str(N().fl('reifen',[(10,836,1),(B-1,836,1),(B+3,846),(B-1,854,1),(10,854,1),(7,845)]))
HOCH=1.55 # der Schaft reicht bis unter den Hosensaum
class Schuh:
    """streckt die Schuhzeichnung nach oben, die Sohle bleibt stehen"""
    def __init__(s,t): s.t=t
    def m(s,p): return [(x,y if y>828 else 828-(828-y)*HOCH,c) for x,y,c in pts(p)]
    def fl(s,f,p,w=WK): s.t.fl(f,s.m(p),w); return s
    def f(s,f_,p): s.t.f(f_,s.m(p)); return s
    def ls(s,l,w=WI): s.t.ls([s.m(q) for q in l],w); return s
    def __str__(s): return str(s.t)
def saum(p):
    """Hosenbein endet hoeher als gezeichnet, damit der Schuh sichtbar ist"""
    return [(x,y if y<690 else 690+(y-690)*.74,c) for x,y,c in pts(p)]
def schuh_vorn(N,art):
    t=Schuh(N())
    if art=='stiefel':
        t.fl('schuh','31,786! 28,804 24,820 24,836! 88,836! 88,820 83,804 79,786!').fl('schuh','24,836! 25,818 36,806 56,803 76,806 87,818 88,836!').fl('sohle','21,831! 40,836 72,836 91,831! 92,843! 88,848 24,848 20,843!')
        return str(t.ls(['40,792 55,796 70,792','38,799 55,803 72,799','34,820 44,813 56,811'],2))
    t.fl('schuh1','33,784! 29,804 26,820 26,834! 86,834! 86,820 82,804 78,784!').f('schuh2','31.5,797! 43,800! 40,816! 28.5,822! 30,806').f('schuh3','80.5,797! 69,800! 72,816! 84,822! 82,806')
    t.ls(['43,790 41,804 38,818','69,790 71,804 74,818','30,800 42,803','82,800 70,803'],1.5)
    t.fl('kappe','43,782! 69,782! 72,818! 40,818!',2).ls(['42,794 56,797 70,794','41,800 56,803 71,800','40.5,806 56,809 71.5,806','40,812 56,815 72,812'],2)
    t.fl('kappe','26,834! 28,824 40,818 56,816.5 72,818 84,824 86,834!').fl('sohle','23,829! 40,832.5 56,833.5 72,832.5 89,829! 90,843! 72,846 56,847 40,846 22,843!')
    return str(t)
def streifen(t,X,kante):
    for o in(5,12):
        a=[(x-o,y,i in(0,len(kante)-1)) for i,(x,y) in enumerate(kante)]
        t.f('weiss',X(a+[(x-3.8,y,c) for x,y,c in a[::-1]]))
def bein_vorn(N,seite,d):
    """Unterschenkel samt Knie; der Oberschenkel zeigt auf den Betrachter"""
    b=d.get('bein',1); X=lambda s:[(x*b,y,c) for x,y,c in saum(s)]; t=N()
    t.fl('hose',X('30,812! 27,780 22,735 14,690 9,645 10,612 20,588 38,577 58,576 78,585 90,606 92,640 89,690 85,740 82,780 83,812! 56,816'))
    if d.get('streifen'):
        streifen(t,X,((90,612),(92,640),(89,690),(85,740),(82,780),(82.8,811)))
    t.ls([X(q) for q in('26,610 34,602 46,600','20,650 30,656 38,668','68,640 62,652 52,660','28,772 38,778 52,778','72,790 62,796 48,797','24,740 34,750 44,754')])
    for f in d.get('risse',{}).get(seite,[]): t.fl('haut',f,2)
    x=48*b; inh=f'<g transform="translate({round(56*b-56,1)} 0)">{schuh_vorn(N,d["schuhart"])}</g>'+str(t)
    return f'<g data-teil="schienbein_{seite}" data-px="{x:g}" data-py="620">{inh}</g>'
def becken_vorn(N,d):
    b=d.get('bein',1); q=[(x*b,y,c) for x,y,c in pts('0,506! 66,506! 82,530 91,558 95,590 93,618!')]; t=N()
    t.fl('hose',q+[(-x,y,c) for x,y,c in reversed(q) if x])
    for s in(1,-1): t.ls([[(s*x*b,y,c) for x,y,c in pts(p)] for p in('6,556 12,580 14,606','30,540 46,546 66,544','40,560 58,562 78,556')])
    return str(t.l('0,524 1,540 0,556'))
def vorn(N,d,beine_davor=''):
    B=d['breite']; S=lambda s:'links' if s==1 else 'rechts'
    hinter=lehne(N,B,False)+raeder(N,B)+kreuz(N,B)+beide(lambda s:rahmen(N,B))+sitz(N,B)
    beine=becken_vorn(N,d)+beide(lambda s:platte(N,B)+bein_vorn(N,S(s),d))
    vor=beide(lambda s:stuetze(N,B)+lenkrad(N,B)+armlehne(N,B)); return hinter,beine,vor
def hinten(N,d):
    B=d['breite']; b=d.get('bein',1); S=lambda s:'rechts' if s==1 else 'links'
    def bein(s):
        t=Schuh(N()); X=lambda p:[(x*b,y,c) for x,y,c in saum(p)]
        t.fl('sohle','25,830! 87,830! 88,846! 24,846!').fl('schuh1' if d['schuhart']!='stiefel' else 'schuh','32,784! 28,812 27,831! 85,831! 84,812 80,784!').ls(['56,800 56,830','36,806 56,802 76,806'])
        h=str(t); t=N().fl('hose',X('30,814! 27,780 20,735 12,690 10,630! 92,630! 90,690 86,740 83,780 84,814! 56,818'))
        if d.get('streifen'):
            streifen(t,X,((92,640),(90,690),(86,740),(83,780),(83.8,813)))
        t.ls([X('30,776 44,782 58,780'),X('72,794 60,800 46,800'),X('28,700 44,708 60,706')])
        return f'<g data-teil="schienbein_{S(s)}" data-px="{48*b:g}" data-py="620">{f"<g transform=\"translate({round(56*b-56,1)} 0)\">"+h+"</g>"+str(t)}</g>'
    hinter=beide(lambda s:platte(N,B)+lenkrad(N,B)+armlehne(N,B)+rahmen(N,B))+beide(bein)
    vor=sitz(N,B)+kreuz(N,B)+lehne(N,B,True)+raeder(N,B); return hinter,'',vor
# ---------------------------------------------------------------- Seite (Blick nach links)
RAD=(165,720,160); LENK=(-4,842,38)
def rad(N,name,speichen=True):
    x,y,r=RAD; t=N(); q=lambda R,w:(x+R*math.cos(math.radians(w)),y+R*math.sin(math.radians(w)))
    ring=lambda f,a,i,w:t.roh(f'<path data-farbe="{f}" fill="{t.pal[f]}" fill-rule="evenodd" stroke="{t.pal["linie"]}" stroke-width="{w}" d="'+''.join(f'M{x-R} {y}a{R} {R} 0 1 0 {2*R} 0a{R} {R} 0 1 0 {-2*R} 0Z' for R in(a,i))+'"/>')
    if speichen:
        for k in range(12):
            a=q(12,k*30+(28 if k%2 else -28)); e=q(142,k*30); l=math.dist(a,e); n=((e[1]-a[1])/l*1.7,-(e[0]-a[0])/l*1.7)
            t.fl('rohr',[(a[0]+n[0],a[1]+n[1],1),(e[0]+n[0],e[1]+n[1],1),(e[0]-n[0],e[1]-n[1],1),(a[0]-n[0],a[1]-n[1],1)],1.2)
    ring('reifen',r,141,WK)
    if speichen: ring('rohr',133,123,2.4); t.k('rohr',x,y,17,WK).k('reifen',x,y,7,2)
    return f'<g data-teil="{name}" data-px="{x}" data-py="{y}">{t}</g>'
def lenk(N,name):
    x,y,r=LENK; t=N().k('reifen',x,y,r,WK).k('rohr',x,y,24,2)
    for w in range(0,360,72): t.fl('reifen',[(x+R*math.cos(math.radians(w+v)),y+R*math.sin(math.radians(w+v)),1) for R,v in((9,-34),(19,-24),(19,24),(9,34))],1.5)
    return f'<g data-teil="{name}" data-px="{x}" data-py="{y}">{t}</g>'+str(N().fl('rohr',[(14,770,1),(26,770,1),(26,790),(14,816),(5,846),(-4,851),(-12,845),(-9,834),(4,808),(14,788)],2.4))
def seite(N):
    fussrohr=lambda t:t.fl('rohr',rohr([(30,656),(-34,656),(-62,848)],10),2.4)
    fern=N(); fern.fl('rohr',rohr([(195,640),(195,420)],9),2)
    hinter=f'<g transform="translate(9 -7)">{rad(N,"rad_fern",False)}{lenk(N,"lenkrad_fern")}{fussrohr(N())}</g>'+str(N().fl('reifen',liegend(-136,-38,843,12)))
    t=N(); t.fl('polster',[(184,424,1),(200,424,1),(201,520),(200,640,1),(182,640,1),(186,540)]); t.fl('polster',liegend(4,192,638,20))
    lehne_=str(t)
    t=N(); fussrohr(t).fl('rohr',rohr([(20,656),(20,776)],10),2.4).fl('rohr',rohr([(202,664),(30,664)],10),2.4).fl('rohr',rohr([(165,664),(165,716)],10),2.4)
    t.fl('rohr',rohr([(52,660),(52,522),(186,522)],9),2.4)
    t.fl('rohr',rohr([(202,664),(202,404),(236,400)],10),2.4).fl('reifen',liegend(218,264,400,18))
    t.fl('polster',liegend(32,190,506,22))
    t.fl('reifen',liegend(-146,-44,850,13))
    return hinter,lehne_,str(t)+lenk(N,'lenkrad_nah')+rad(N,'rad_nah')
def sneaker_seite(f,B,kc,r):
    """Turnschuh im Mass des Stiefels, Knoechelkreis oben"""
    f.fl('schuh1',bogen(*kc,r,0,-180)+B('104,922 90,934 72,942 52,950 38,960 33,976! 60,984 120,984 178,978! 178,950 174,928'))
    f.f('schuh2',B('146,934! 173,934! 176,976! 140,979! 138,955')).f('schuh3',B('112,928! 146,934! 138,955 140,979! 104,980! 116,955'))
    f.ls([B(s) for s in('146,934 138,955 140,979','112,928 117,955 104,980','146,934 160,937 174,935')],2)
    f.fl('kappe',B('33,976! 36,958 50,948 70,942! 80,954 82,982! 58,984'),2.4).fl('kappe',B('104,922! 112,928! 82,950! 70,942! 90,934'),2)
    f.ls([B(s) for s in('98,926 106,938','88,933 97,945','79,938 88,951')])
    f.fl('sohle',B('31,972! 60,980 90,981.5 120,981 150,978.5 180,973! 182,994! 150,995 110,995.5 70,995.5 38,994! 30,985'))
def sneaker_schaft(t,B,kc,r):
    ks=bogen(*kc,r-WK/2+.2,180,0); e=lambda p:(p[0],p[1],True)
    t.f('schuh1',B('118.5,862! 116,884')+[e(ks[0]),*ks[1:-1],e(ks[-1])]+B('174,884 177,862!')).ls([B('116,890 140,896 172,890')])
    t.l(B('118.5,862 116,888')+[(kc[0]-r,kc[1])],WK).l(B('177,862 174,886')+[(kc[0]+r,kc[1])],WK)
