"""Rollstuhl und sitzende Beine von vorn, von hinten und von der Seite, dazu die Schuhe.
Masse im Koerpermass der Figur; der Boden liegt bei y=BODEN. Vorn und hinten ist die Haelfte mit x>0 gezeichnet."""
import math
from form import pts,bogen,abtasten,WK,WI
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
        t=N(); t.fl('rohr',kasten(B+22,712,B+66,726),2).s('rohr_h',[f'{B+24},716 {B+66},716'],1.6)
        t.fl('rohr',kapsel(B+64,578,862,11)).fl('reifen',kapsel(B+42,560,BODEN,25))
        t.s('rohr_h',[f'{B+61.5},586 {B+61.5},854'],1.8).s('reifen_h',[f'{B+33.2},584 {B+33.2},858'],2.2)
        t.ls([f'{B+38.5},570 {B+38.5},870',f'{B+45.5},570 {B+45.5},870'],1.3)
        return str(t.ls([q for y in range(580,864,12) for q in(f'{B+31},{y-3} {B+38.5},{y+2}',f'{B+53},{y+3} {B+45.5},{y+8}')],1.3))
    return beide(h)
def kreuz(N,B):
    t=N()
    for s in(1,-1): t.fl('reifen',[(s*x,y,1) for x,y in((-B+4,652),(-B+14,642),(B-4,796),(B-14,806))],2)
    t.s('reifen_h',[f'{-B+14},648 {B-7},796',f'{B-14},648 {-B+7},796'],1.6)
    for x,y in((-B+13,654),(B-13,654),(-B+13,794),(B-13,794)): t.k('rohr',x,y,2.6,1.3)
    return str(t.k('rohr',0,724,6).l('-3,722 3,726',1.3))
def lenkrad(N,B):
    t=N(); x=B+16
    t.fl('reifen',kapsel(x,792,BODEN,20)); t.s('reifen_h',[f'{x-6.6},812 {x-6.6},862'],1.6).ls([f'{x-3},800 {x-3},872',f'{x+3},800 {x+3},872'],1.2)
    return str(t.fl('rohr',[(x-15,846,1),(x-15,800),(x-9,784),(x,780),(x+9,784),(x+15,800),(x+15,846,1),(x+10,846,1),(x+10,804),(x,793),(x-10,804),(x-10,846,1)],2).s('rohr_h',[f'{x-12.6},838 {x-12.4},804 {x-7},789'],1.5).fl('rohr',kasten(x-6,772,x+6,781),1.5).k('metall',x-12.5,841,2,1.2).k('metall',x+12.5,841,2,1.2))
def rahmen(N,B): return str(N().fl('rohr',kasten(B+11,508,B+21,786),2.4).s('rohr_h',[f'{B+14},522 {B+14},782'],1.8).ls([f'{B+11},534 {B+21},534',f'{B+11},540 {B+21},540'],1.3).fl('reifen',kasten(B+9,640,B+23,664),2).k('metall',B+16,652,2.6,1.2))
def stuetze(N,B): return str(N().fl('rohr',rohr([(B+10,652),(B-1,652),(B-4,842)],10),2.4).s('rohr_h',[f'{B-4.6},666 {B-7},760 {B-6.6},838'],1.8).fl('reifen',kasten(B-10,744,B+2.5,756),1.8))
def armlehne(N,B): return str(N().fl('polster',[(B-1,500,1),(B+3,494),(B+16,492),(B+30,494),(B+34,500,1),(B+34,511),(B+30,516),(B+16,517),(B+3,516),(B-1,511)]).s('polster_h',[f'{B+4},498 {B+16},496 {B+29},498'],1.8).l(f'{B+1},504 {B+16},502 {B+32},504',1.3))
def lehne(N,B,hinten):
    t=N(); t.fl('polster',[(-B+4,432,1),(-B/2,427),(0,425),(B/2,427),(B-4,432,1),(B-4,622,1),(-B+4,622,1)])
    if hinten: t.ls([f'{-B+8},452 0,446 {B-8},452',f'{-B+8},604 0,608 {B-8},604',f'{-B+22},470 {-B+18},530 {-B+22},588',f'{B-22},470 {B-18},530 {B-22},588'],1.5).s('polster_h',[f'{-B+10},437 0,430 {B-10},437']+naehte(f'{-B+9},456 0,450 {B-9},456')+naehte(f'{-B+9},600 0,604 {B-9},600'),1.3).s('polster_s',['-40,480 -30,520 -34,560','42,492 34,524 40,566'],3)
    for s in(1,-1):
        t.fl('rohr',kasten(s*(B+3)-5,416,s*(B+3)+5,652 if hinten else 640),2.4).s('rohr_h',[f'{s*(B+3)-2},430 {s*(B+3)-2},{648 if hinten else 636}'],1.8)
        t.fl('reifen',[(s*(B+3)+x,y) for x,y in bogen(0,412,11,0,340,12)]) if hinten else t.fl('reifen',kapsel(s*(B+3),402,424,18))
        if hinten: t.k('reifen_h',s*(B+3),412,6.4,1.3).k('reifen',s*(B+3),412,3,1.2).k('metall',s*(B+3),470,2.2,1.2).k('metall',s*(B+3),600,2.2,1.2)
    return str(t)
def sitz(N,B): return str(N().fl('polster',[(-B,612,1),(B,612,1),(B+2,626),(B,642,1),(0,647),(-B,642,1),(-B-2,626)]).s('polster_h',naehte(f'{-B+6},636 0,640 {B-6},636'),1.3).l(f'{-B+4},621 0,625 {B-4},621',1.5))
def platte(N,B): return str(N().fl('reifen',[(10,836,1),(B-1,836,1),(B+3,846),(B-1,854,1),(10,854,1),(7,845)]).s('reifen_h',[f'14,840 {B-4},840'],1.8).ls([f'{x},844 {x},853' for x in range(18,B-6,9)],1.2))
def naehte(l,n=7):
    """Steppnaht: kurze Striche entlang einer Linie"""
    q=abtasten(l,24); return [[(*q[i],False),(*q[min(i+1,len(q)-1)],False)] for i in range(0,len(q)-1,2)]
HOCH=1.55 # der Schaft reicht bis unter den Hosensaum
class Schuh:
    """streckt die Schuhzeichnung nach oben, die Sohle bleibt stehen"""
    def __init__(s,t): s.t=t
    def m(s,p): return [(x,y if y>828 else 828-(828-y)*HOCH,c) for x,y,c in pts(p)]
    def fl(s,f,p,w=WK): s.t.fl(f,s.m(p),w); return s
    def f(s,f_,p): s.t.f(f_,s.m(p)); return s
    def ls(s,l,w=WI): s.t.ls([s.m(q) for q in l],w); return s
    def s(s,f_,l,w): s.t.s(f_,[s.m(q) for q in l],w); return s
    def sch(s,f_,*l): s.t.sch(f_,*[(s.m(q),b) for q,b in l]); return s
    def k(s,f_,x,y,r,w=1.2): (a,b,_),=s.m([(x,y)]); s.t.k(f_,a,b,r,w); return s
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
    t.sch('schuh1_s',('33,786 29,804 26,820',-4),('79,786 82,804 86,820',4))
    t.ls(['34,790 32,804 30,818','78,790 80,804 82,818'],1.2)
    t.fl('kappe','43,782! 69,782! 72,818! 40,818!',2).f('kappe_s','44.4,783! 67.6,783! 68,787! 56,789 44,787!')
    for i,y in enumerate((791,798,805,812)):
        u,v=40.5-i*.9,71.5+i*.9
        for a,b in(((u,y),(v,y+5)),((v,y),(u,y+5))): t.ls([[(*a,1),(*b,1)]],4.6).s('weiss',[[(*a,1),(*b,1)]],2.5)
        t.k('metall',u,y,1.7,1.1).k('metall',v,y,1.7,1.1)
    t.fl('kappe','26,834! 28,824 40,818 56,816.5 72,818 84,824 86,834!').sch('kappe_s',('27,832 28.6,824 40,818.6 56,817',2),('85,832 83.4,824 72,818.6 60,817',-2)).ls(['31,831 34,826 44,822.6 56,821.6 68,822.6 78,826 81,831'],1.2).fl('sohle','23,829! 40,832.5 56,833.5 72,832.5 89,829! 90,843! 72,846 56,847 40,846 22,843!').ls(['23,834.6 40,838 56,839 72,838 89,834.6'],1.3)
    return str(t.ls([f'{x},{840+(1.6 if 30<x<82 else .6)} {x},{844.5+(1.4 if 30<x<82 else 0)}' for x in range(28,88,7)],1))
def streifen(t,X,kante):
    for o in(5,12):
        a=[(x-o,y,i in(0,len(kante)-1)) for i,(x,y) in enumerate(kante)]
        t.f('weiss',X(a+[(x-3.8,y,c) for x,y,c in a[::-1]]))
def bein_vorn(N,seite,d):
    """Unterschenkel samt Knie; der Oberschenkel zeigt auf den Betrachter"""
    b=d.get('bein',1); X=lambda s:[(x*b,y,c) for x,y,c in saum(s)]; t=N()
    t.fl('hose',X('30,812! 27,780 22,735 14,690 9,645 10,612 20,588 38,577 58,576 78,585 90,606 92,640 89,690 85,740 82,780 83,812! 56,816')).sch('hose_s',(X('10,612 9,645 14,690 22,735 27,780 30,810'),-9),(X('31,811 56,814.6 82,811'),-5))
    if d.get('streifen'):
        streifen(t,X,((90,612),(92,640),(89,690),(85,740),(82,780),(82.8,811)))
    t.ls([X(q) for q in('26,612 34,603 47,600','20,650 30,656 38,668','68,640 62,652 52,660','26.6,772 38,779 54,779','74,788 62,795 46,796','22,738 34,749 46,753')])
    t.ls([X(q) for q in('29.4,804 56,808.6 82.6,804','30,798.6 56,803.2 82,798.6','13,684 24,694 32,696','17,706 26,714 38,716','70,664 64,674 54,680','66,752 56,762 44,764','25,760 32,765 42,766','74,772 66,778 58,779','56,590 66,592 74,600')],1.3)
    for f in d.get('risse',{}).get(seite,[]): t.fl('haut',f,2)
    if d.get('nieten'): # Seitennaht mit Nieten
        t.l(X('80,604 82,640 79,690 75,740 72,780 72,811'),1.3)
        for x,y,_ in X('85.5,625 87,650 85.5,675 83.5,700 81,725 79,750 77.5,775 77,797'): t.k('metall',x,y,2.4,1.2)
    x=48*b; inh=f'<g transform="translate({round(56*b-56,1)} 0)">{schuh_vorn(N,d["schuhart"])}</g>'+str(t)
    return f'<g data-teil="schienbein_{seite}" data-px="{x:g}" data-py="620">{inh}</g>'
def becken_vorn(N,d):
    b=d.get('bein',1); q=[(x*b,y,c) for x,y,c in pts('0,506! 66,506! 82,530 91,558 95,590 93,618!')]; t=N()
    t.fl('hose',q+[(-x,y,c) for x,y,c in reversed(q) if x])
    for s in(1,-1): t.sch('hose_s',([(s*x*b,y,c) for x,y,c in pts('26,612 32,590 48,577 68,574')],-12*s)).ls([[(s*x*b,y,c) for x,y,c in pts(p)] for p in('6,556 12,580 14,606','30,540 46,546 66,544','40,560 58,562 78,556')])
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
        t.fl('sohle','25,830! 87,830! 88,846! 24,846!').ls(['25,835.4 56,836.4 87,835.4'],1.3).ls([f'{x},839 {x},845' for x in range(31,86,7)],1).fl('schuh1' if d['schuhart']!='stiefel' else 'schuh','32,784! 28,812 27,831! 85,831! 84,812 80,784!').sch('schuh1_s',('32,786 28,812 27,830',-6),('80,786 84,812 85,830',6)).f('schuh2','48,790! 64,790! 66,829! 46,829!').ls(['48,790 47,808 46,829','64,790 65,808 66,829','34,800 41,803 48,802','78,800 71,803 64,802'],1.5).ls(['50,792 49.4,808 48.8,828','62,792 62.6,808 63.2,828'],1).fl('kappe','51,786! 61,786! 61,800! 51,800!',1.5)
        h=str(t); t=N().fl('hose',X('30,814! 27,780 20,735 12,690 10,630! 92,630! 90,690 86,740 83,780 84,814! 56,818')).sch('hose_s',(X('10,632 12,690 20,735 27,780 30,812'),-9),(X('31,813 56,816.6 83,813'),-5))
        if d.get('streifen'):
            streifen(t,X,((92,640),(90,690),(86,740),(83,780),(83.8,813)))
        t.ls([X('30,776 44,782 58,780'),X('72,794 60,800 46,800'),X('28,700 44,708 60,706')]).ls([X('29.4,806 56,810.6 83,806'),X('30,800.6 56,805.2 83,800.6'),X('74,776 64,782 54,784'),X('22,742 34,752 46,754')],1.3)
        return f'<g data-teil="schienbein_{S(s)}" data-px="{48*b:g}" data-py="620">{f"<g transform=\"translate({round(56*b-56,1)} 0)\">"+h+"</g>"+str(t)}</g>'
    hinter=beide(lambda s:platte(N,B)+lenkrad(N,B)+armlehne(N,B)+rahmen(N,B))+beide(bein)
    vor=sitz(N,B)+kreuz(N,B)+lehne(N,B,True)+raeder(N,B); return hinter,'',vor
# ---------------------------------------------------------------- Seite (Blick nach links)
RAD=(165,720,160); LENK=(-4,842,38)
def rad(N,name,speichen=True):
    x,y,r=RAD; t=N(); q=lambda R,w:(x+R*math.cos(math.radians(w)),y+R*math.sin(math.radians(w)))
    ring=lambda f,a,i,w:t.roh(f'<path data-farbe="{f}" fill="{t.pal[f]}" fill-rule="evenodd" stroke="{t.pal["linie"]}" stroke-width="{w}" d="'+''.join(f'M{x-R} {y}a{R} {R} 0 1 0 {2*R} 0a{R} {R} 0 1 0 {-2*R} 0Z' for R in(a,i))+'"/>')
    if speichen:
        # Speichen kreuzen sich paarweise wie am echten Laufrad
        for k in range(24):
            a=q(13,k*15+(62 if k%2 else -62)); e=q(143,k*15); t.ls([[(*a,1),(*e,1)]],2.7).s('rohr_h',[[(*a,1),(*e,1)]],1)
    ring('reifen',r,141,WK)
    t.s('reifen_h',[bogen(x,y,153,195,345,15)],2.4).l([(*p,False) for p in bogen(x,y,146.5,0,360,25)],1.2)
    if speichen:
        for k in range(48): t.ls([[(*q(159.5,k*7.5),1),(*q(155.5,k*7.5+1.6),1)]],1.3)
        ring('rohr',133,123,2.4); t.s('rohr_h',[bogen(x,y,130,200,340,13)],2)
        for k in range(6): t.k('metall',*q(128,k*60+30),2,1.1)
        t.k('rohr',x,y,18,WK).s('rohr_h',[bogen(x,y,14.4,190,310,7)],1.8).k('rohr',x,y,9.5,1.6).k('reifen',x,y,4.2,1.3)
    return f'<g data-teil="{name}" data-px="{x}" data-py="{y}">{t}</g>'
def lenk(N,name):
    x,y,r=LENK; t=N().k('reifen',x,y,r,WK).s('reifen_h',[bogen(x,y,r-4.6,-150,-60,9)],1.8).k('rohr',x,y,25.5,1.5).k('rohr',x,y,23,1.3)
    for w in range(0,360,72): t.fl('reifen',[(x+R*math.cos(math.radians(w+v)),y+R*math.sin(math.radians(w+v)),1) for R,v in((9,-34),(19.5,-24),(20.5,0),(19.5,24),(9,34))],1.3)
    return f'<g data-teil="{name}" data-px="{x}" data-py="{y}">{t}</g>'+str(N().fl('rohr',[(14,770,1),(26,770,1),(26,790),(14,816),(5,846),(-4,851),(-12,845),(-9,834),(4,808),(14,788)],2.4).s('rohr_h',['16.6,774 16.6,790 7,810 -5,836'],1.6).fl('rohr',kasten(11,768,29,777),1.6).k('metall',x,y,4.2,1.5))
def rohre(t,p,b,seite=0,w=2.4):
    """Rohr mit Lichtkante; seite waehlt, auf welcher Seite der Mittellinie das Licht liegt"""
    h=rohr(p,b*.42); n=len(h)//2; h=h[:n] if not seite else h[n:]
    return t.fl('rohr',rohr(p,b),w).s('rohr_h',[[(x,y,False) for x,y,_ in(h[1:-1] if n>3 else h)]],1.6)
def schraube(t,x,y,r=2.4): return t.k('metall',x,y,r,1.2)
def seite(N):
    fussrohr=lambda t:rohre(t,[(30,656),(-34,656),(-62,848)],10,1)
    fern=N(); fern.fl('rohr',rohr([(195,640),(195,420)],9),2)
    hinter=f'<g transform="translate(9 -7)">{rad(N,"rad_fern",False)}{lenk(N,"lenkrad_fern")}{fussrohr(N())}</g>'+str(N().fl('reifen',liegend(-136,-38,843,12)))
    t=N(); t.fl('polster',[(184,424,1),(200,424,1),(201,520),(200,640,1),(182,640,1),(186,540)]).s('polster_h',naehte('189,430 190,520 188,634',12),1.3); t.fl('polster',liegend(4,192,638,20)).s('polster_h',naehte('10,643 98,643 186,643',10),1.3).l('8,634 98,634 188,634',1.3)
    lehne_=str(t)
    t=N(); fussrohr(t).fl('reifen',kasten(-50,740,-32,752),1.8)
    rohre(t,[(20,656),(20,776)],10,1); rohre(t,[(202,664),(30,664)],10,1); rohre(t,[(165,664),(165,716)],10,1)
    # Seitenteil zwischen Armlehne und Sitz, haelt die Kleidung vom Rad fern
    t.fl('polster',[(57,540,1),(182,528,1),(184,652,1),(57,652,1)],2).s('polster_h',naehte('62,546 120,540 178,534',9)+naehte('62,546 62,596 62,647',7),1.3).f('polster_s',[(66,644,1),(120,600),(180,560,1),(180,648,1),(66,648,1)])
    rohre(t,[(52,660),(52,522),(186,522)],9,1)
    rohre(t,[(202,664),(202,404),(236,400)],10,1)
    t.fl('reifen',liegend(218,264,400,18)).ls([f'{x},393 {x},407' for x in range(228,259,5)],1.3)
    t.fl('polster',liegend(32,190,506,22)).s('polster_h',['42,500 110,499.5 180,500'],1.8).l('38,511 110,512 184,511',1.3)
    for x,y in((202,440),(202,600),(52,560),(52,640),(20,664),(165,664)): schraube(t,x,y)
    # Bremse vor dem Rad
    t.fl('reifen',[(28,640,1),(34,636,1),(50,668,1),(43,672,1)],1.8).fl('rohr',kasten(30,664,58,674),1.8); schraube(t,46,669)
    t.fl('reifen',liegend(-146,-44,850,13)).s('reifen_h',['-138,847 -52,847'],1.6).ls([f'{x},850 {x-2},855' for x in range(-136,-50,9)],1.2)
    return hinter,lehne_,str(t)+lenk(N,'lenkrad_nah')+rad(N,'rad_nah')
def sneaker_seite(f,B,kc,r):
    """Turnschuh im Mass des Stiefels, Knoechelkreis oben"""
    f.fl('schuh1',bogen(*kc,r,0,-180)+B('104,922 90,934 72,942 52,950 38,960 33,976! 60,984 120,984 178,978! 178,950 174,928'))
    f.f('schuh2',B('146,934! 173,934! 176,976! 140,979! 138,955')).f('schuh3',B('112,928! 146,934! 138,955 140,979! 104,980! 116,955'))
    f.ls([B(s) for s in('146,934 138,955 140,979','112,928 117,955 104,980','146,934 160,937 174,935')],2)
    f.ls([B(s) for s in('149,938 142,956 144,976','109,932 113,955 101,978','150,940 161,942 172,940')],1)
    f.fl('kappe',B('33,976! 36,958 50,948 70,942! 80,954 82,982! 58,984'),2.4).fl('kappe',B('104,922! 112,928! 82,950! 70,942! 90,934'),2)
    for a in('99,921! 108,941!','91,927.5! 100,945!','83,933! 92,949!','75,938! 84,952!'): f.ls([B(a)],4.6).s('weiss',[B(a)],2.5)
    for a in('109,942','101,946.5','93,950.5','85,953.5'): f.k('metall',*B(a)[0][:2],1.7,1.1)
    f.sch('kappe_s',(B('36,972 39,958 50,948 66,943'),2.4)).l(B('38,970 52,964 68,964 80,970'),1.2)
    f.fl('sohle',B('31,972! 60,980 90,981.5 120,981 150,978.5 180,973! 182,994! 150,995 110,995.5 70,995.5 38,994! 30,985')).l(B('32,978.5 60,985.5 90,987 120,986.5 150,984 180,979'),1.3).ls([B(f'{x},989 {x},993.6') for x in range(44,178,9)],1)
def sneaker_schaft(t,B,kc,r):
    ks=bogen(*kc,r-WK/2+.2,180,0); e=lambda p:(p[0],p[1],True)
    t.f('schuh1',B('118.5,862! 116,884')+[e(ks[0]),*ks[1:-1],e(ks[-1])]+B('174,884 177,862!')).ls([B('116,890 140,896 172,890')],1.5).l(B('136,866 134,880 138,893'),1.2)
    t.l(B('118.5,862 116,888')+[(kc[0]-r,kc[1])],WK).l(B('177,862 174,886')+[(kc[0]+r,kc[1])],WK)
