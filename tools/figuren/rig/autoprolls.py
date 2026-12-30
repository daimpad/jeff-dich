"""Autoprolls: Wagen von der Seite mit Insassen, die nur im Auto vorkommen (Kopf, Schultern, Arm auf der Tuer), dazu Mofa-Fahrer und Zweier-Gang.
Von vorn und hinten: autoprolls_ansichten.py. Gruppen mit data-wer lassen sich ausblenden (Besetzung), data-teil="lichter" ist das eingeschaltete Licht.
Gleiche Zeichenhilfen, Strichstaerken und Schattentoene wie die Figuren. Wagentypen frei nachempfunden, ohne Markenzeichen.
Bewegliche Teile: Gruppen mit data-teil und Drehpunkt (data-px, data-py). Augen und Mund haben schaltbare Zustaende (data-zustand).
Reihenfolge: Innenraum, Insassen, Karosserie mit ausgesparten Fenstern, Arm. Standlinie 700, Fahrtrichtung links."""
import os,sys
from form import Teil,pts,kurve,bogen,dunkler,sichel,gedreht,zotte
from figuren import ALLG
KW=4.2 # Kontur der Karosserie
def g(teil,x,y,inh): return f'<g data-teil="{teil}" data-px="{x}" data-py="{y}">{inh}</g>'
def zustand(n,inh,an=False): return f'<g data-zustand="{n}"'+('' if an else ' display="none"')+f'>{inh}</g>'
def toene(p,**k):
    p={**ALLG,**p}
    for n,v in k.items(): p[n+'_s']=dunkler(p[n],v)
    return p
def wer(n,inh): return f'<g data-wer="{n}"'+(' display="none"' if n=='leer' else '')+f'>{inh}</g>' # gehoert zu einer Person, 'leer' erscheint nur ohne Fahrer
def setze(inh,x,y,s=1): return f'<g transform="translate({x} {y}) scale({s})">{inh}</g>'

# ================================================================ Gesicht, Mitte des Kopfes bei 0,0, leicht nach links gewandt
def gesicht(name,N,d):
    """d: augen ((x,y,b,h),(x,y,b,h)), lid Anteil des haengenden Oberlids, braue (Hoehe, Dicke), mund (x,y,b), bart(t), zahn"""
    augen=''
    for z in('offen','zu'):
        t=N(); iris=N(); lid=N()
        for x,y,b,h in d['augen']:
            if z=='zu': t.l(f'{x-b},{y} {x-b*.4},{y+h*.5} {x+b*.4},{y+h*.5} {x+b},{y}',3).l(f'{x-b*.8},{y-h*.9} {x},{y-h*1.25} {x+b*.8},{y-h*.9}',1.6); continue
            t.fl('weiss',f'{x-b},{y+1}! {x-b*.55},{y-h*.85} {x},{y-h} {x+b*.55},{y-h*.85} {x+b},{y}! {x+b*.5},{y+h*.85} {x},{y+h} {x-b*.5},{y+h*.85}',2)
            iris.k('iris',x+d['blick'][0],y+d['blick'][1],h*.56,0).k('linie',x+d['blick'][0],y+d['blick'][1],h*.28,0).k('weiss',x+d['blick'][0]-h*.18,y+d['blick'][1]-h*.2,h*.12,0)
            u=y-h+2*h*d['lid']; lid.fl(d.get('lidfarbe','haut_s'),f'{x-b-1},{y+1}! {x-b*.6},{y-h*.95} {x},{y-h*1.12} {x+b*.6},{y-h*.95} {x+b+1},{y}! {x+b*.5},{u+1:.1f} {x},{u:.1f} {x-b*.5},{u+1:.1f}',2.2)
        augen+=zustand(z,str(t)+(g(name+'-blick',0,0,str(iris))+g(name+'-lid',0,0,str(lid)) if z=='offen' else ''),z=='offen')
    brauen=''
    for i,(x,y,b,h) in enumerate(d['augen']):
        Y=d['braue'][0][i]; w=d['braue'][1]; r=1 if i==0 else -1
        t=N().f(d.get('brauenfarbe','haar_s'),f'{x-b*1.25*r:.1f},{Y+4}! {x-b*.2*r:.1f},{Y-w*.8:.1f} {x+b*1.1*r:.1f},{Y-w*.2:.1f}! {x+b*1.1*r:.1f},{Y+w*.7:.1f}! {x-b*.2*r:.1f},{Y+w*.3:.1f}'); brauen+=g(f'{name}-braue-{i+1}',x,Y,str(t))
    x,y,b=d['mund']; P=lambda s:' '.join(f'{x+a*b:.1f},{y+c*b:.1f}'+('!' if e else '') for a,c,e in pts(s)); m=''
    t=N().l(P('-1,-.12 -.5,.14 .1,.16 .6,.02 1.02,-.36'),2.8).ls([P('.96,-.52 1.1,-.36 1.08,-.18'),P('-.3,.5 .1,.56 .45,.44')],1.7); m+=zustand('zu',str(t),d['ruhe']=='zu')
    t=N().fl('mund',P('-1,-.2! -.4,.02 .3,-.02 1.05,-.42! .92,.3 .3,.72 -.4,.62 -.86,.26'),2.6).f('weiss',P('-.9,-.12! -.4,.06 .3,.02 .95,-.32! .86,-.02 .3,.26 -.4,.28 -.8,.12'))
    if d.get('luecke'): t.f('mund',P('-.2,.05! .06,.04! .06,.3! -.2,.31!'))
    t.f('zunge',P('-.45,.56! -.1,.38 .35,.42 .55,.52! .2,.66 -.2,.66')).ls([P('.98,-.6 1.16,-.42 1.12,-.2'),P('-1.04,-.36 -1.12,-.2 -1.04,-.06')],1.7); m+=zustand('lachen',str(t),d['ruhe']=='lachen')
    t=N().fl('mund',P('-.55,-.1 0,-.24 .55,-.16 .62,.2 .3,.5 -.1,.54 -.5,.3'),2.6).f('weiss',P('-.42,-.08! 0,-.18 .45,-.12! .4,.06 0,.08 -.38,.06')).f('zunge',P('-.3,.36! .05,.24 .4,.32! .2,.46 -.1,.48')); m+=zustand('offen',str(t),d['ruhe']=='offen')
    if 'mund_extra' in d: m+=d['mund_extra']
    return f'<g data-teil="{name}-augen">{augen}</g>{brauen}',f'<g data-teil="{name}-mund">{m}</g>'
def nase(t,x,y,b,h):
    t.fl('haut',f'{x+b*.5},{y-h}! {x-b*.2},{y-h*.5} {x-b},{y-h*.12} {x-b*.8},{y+h*.18} {x-b*.1},{y+h*.26} {x+b*.7},{y+h*.18} {x+b},{y-h*.1} {x+b*.7},{y-h*.3}!',0)
    return t.f('haut_s',f'{x-b*.7},{y+h*.14}! {x},{y+h*.06} {x+b*.7},{y+h*.1}! {x},{y+h*.26}').l(f'{x+b*.3},{y-h} {x-b*.3},{y-h*.5} {x-b},{y-h*.1} {x-b*.75},{y+h*.18} {x},{y+h*.24} {x+b*.7},{y+h*.16} {x+b*.95},{y-h*.12}',2.3)
def ohr(t,x,y,r=1,s=1):
    q=lambda p:' '.join(f'{x+a*r*s:.1f},{y+b*s:.1f}'+('!' if e else '') for a,b,e in pts(p))
    return t.fl('haut',q('-4,-20! 6,-26 17,-20 18,-4 13,12 4,22 -4,18!')).l(q('2,-13 10,-14 11,-2 5,8'),1.6)
def arm(t,x,y,f='haut',aermel=None):
    """Unterarm liegt auf der Tuerkante y, Ellbogen rechts bei x+118, Hand haengt links ueber die Tuer"""
    q=lambda p:' '.join(f'{x+a:.1f},{y+b:.1f}'+('!' if e else '') for a,b,e in pts(p))
    for i,(a,l) in enumerate(((-92,54),(-76,64),(-59,64),(-43,54))): # Finger, der Daumen liegt oben
        t.fl('haut',q(f'{a-7},6! {a-10},{l*.5:.0f} {a-8},{l-6} {a-1},{l} {a+7},{l-7} {a+9},{l*.5:.0f} {a+9},6!'),2.6).l(q(f'{a-5},{l*.52:.0f} {a+1},{l*.56:.0f} {a+5},{l*.52:.0f}'),1.3)
    t.fl('haut',q('-28,-26! -52,-32 -80,-26 -100,-10 -101,12! -84,22 -66,24 -46,22 -30,14!')).l(q('-30,-14 -52,-15 -68,-8 -78,2'),2)
    t.fl(f,q('100,-64! 126,-40 134,-12 122,14 98,22 50,18 4,16 -32,15! -34,-6 -31,-27! 6,-30 44,-36 72,-48'))
    t.sch(f+'_s',(q('128,2 98,22 50,18 4,16 -30,15'),9)).l(q('70,-48 84,-34 92,-22'),1.8)
    return t

# ================================================================ Raeder und Karosserie
def rad(name,t0,x,y,r,felge,speichen):
    import math
    t=t0().k('reifen',x,y,r,KW).k('reifen_h',x,y,r*.86,0).k('reifen',x,y,r*.8,0); o=str(t); t=t0().k(felge,x,y,r*.74,3).k('dunkel',x,y,r*.62,2.2)
    for i in range(speichen):
        a=2*math.pi*i/speichen-math.pi/2; P=lambda w,l:(x+r*l*math.cos(a+w),y+r*l*math.sin(a+w),True)
        t.fl(felge,[P(-.42,.17),P(-.2,.64),P(.2,.64),P(.42,.17)],2.4)
    t.k(felge,x,y,r*.2,2.4).k('dunkel',x,y,r*.08,0)
    for i in range(5): a=2*math.pi*i/5; t.k('dunkel',x+r*.14*math.cos(a),y+r*.14*math.sin(a),1.8,0)
    return o+g(name,x,y,str(t))
def rad_fein(name,N,x,y,r,speichen):
    """Rad mit Profil, Flanke, Felgenhorn, Bremsscheibe und Sattel. Licht und Bremse stehen still, nur Speichen und Nabe drehen sich"""
    import math
    ring=lambda q0,q1,a,b,n=14:[(x+math.cos(math.radians(a+(b-a)*i/n))*q0,y+math.sin(math.radians(a+(b-a)*i/n))*q0) for i in range(n+1)]+[(x+math.cos(math.radians(b-(b-a)*i/n))*(q0+(q1-q0)*math.sin(math.pi*i/n)),y+math.sin(math.radians(b-(b-a)*i/n))*(q0+(q1-q0)*math.sin(math.pi*i/n))) for i in range(1,n)]
    P=lambda w,l:(x+r*l*math.cos(w),y+r*l*math.sin(w))
    t=N().k('reifen',x,y,r,KW)
    for i in range(36): w=i*math.tau/36; t.ls([[P(w,.985),P(w+.05,.925)]],2)
    t.f('reifen_h',ring(r*.9,r*.845,190,350)).f('reifen_h',ring(r*.9,r*.87,30,150)).ls([[P(w0+(w1-w0)*i/9,.82) for i in range(10)] for w0,w1 in((3.5,5.9),(.4,2.7))],1.6)
    # Felgenbett mit Schattenseite oben, Bremsscheibe und Sattel
    t.k('chrom',x,y,r*.76,3).f('weiss',ring(r*.735,r*.69,200,330)).f('chrom_s',ring(r*.735,r*.67,20,160)).k('dunkel',x,y,r*.64,2.4).k('chrom_s',x,y,r*.47,1.8).k('dunkel',x,y,r*.27,1.4)
    for i in range(10): w=i*math.tau/10+.2; t.k('dunkel',*P(w,.375),2.4,0)
    t.fl('rueck',[(*P(-.62,.36),True),(*P(-.62,.58),True),(*P(-.1,.6),False),(*P(.42,.58),True),(*P(.42,.36),True),(*P(-.1,.38),False)],2)
    s=N()
    for i in range(speichen):
        w=math.tau*i/speichen-math.pi/2; Q=lambda d,l:(*P(w+d,l),True)
        s.fl('chrom',[Q(-.42,.17),Q(-.17,.66),Q(.17,.66),Q(.42,.17)],2.4).f('chrom_s',[Q(.3,.19),Q(.06,.64),Q(.15,.645),Q(.39,.18)]).ls([[P(w-.09,.3),P(w-.04,.6)]],1.4)
    s.k('chrom',x,y,r*.21,2.4).k('chrom_s',x,y,r*.15,1.4).k('dunkel',x,y,r*.07,0)
    for i in range(5): s.k('dunkel',*P(math.tau*i/5+.3,.155),2.4,0)
    return str(t)+g(name,x,y,str(s))
def karosserie(t,aussen,fenster,farbe='lack'):
    d=kurve(aussen,True)+''.join(kurve(f,True) for f in fenster)
    # alles bis umriss() bleibt innerhalb der Karosserie, Fenster und Radlaeufe bleiben frei
    return t.roh(f'<clipPath id="karosserie-{farbe}-{len(aussen)}-{int(aussen[0][0])}"><path clip-rule="evenodd" d="{d}"/></clipPath><g clip-path="url(#karosserie-{farbe}-{len(aussen)}-{int(aussen[0][0])})"><path data-farbe="{farbe}" fill="{t.pal[farbe]}" fill-rule="evenodd" d="{d}"/>')
def auspuff(N,x0,x1,y,doppelt=False):
    """Endrohr unter dem Heck: kommt hinter dem Hinterrad hervor, haengt an zwei Laschen, oben verdeckt vom Stossfaenger. Liegt hinter Rad und Karosserie"""
    t=N()
    for x in(x1-128,x1-44): t.fl('kunst',f'{x-5},{y-30}! {x+5},{y-30}! {x+6},{y}! {x-6},{y}!',2)
    for dx,dy,f in(((13,-7,'chrom_s'),(0,0,'chrom')) if doppelt else ((0,0,'chrom'),)):
        a,b,h=x0+dx,x1+dx,y+dy
        t.fl(f,f'{a},{h-10}! {b-66},{h-10}! {b-56},{h-15}! {b},{h-15}! {b},{h+15}! {b-56},{h+15}! {b-66},{h+10}! {a},{h+10}!',2.8).k('dunkel',b,h,5,2.4,15)
        if f=='chrom': t.f('chrom_s',f'{a+2},{h+3}! {b-64},{h+3}! {b-54},{h+5}! {b-6},{h+5}! {b-6},{h+13.4}! {b-55},{h+13.4}! {b-65},{h+8.6}! {a+2},{h+8.6}!').l(f'{b-56},{h-15} {b-54},{h} {b-56},{h+15}',1.8)
    return g('auspuff',x0,y,str(t))
def kopfteil(inh): return f'<g data-teil="kopf">{inh}</g>' # Gesichter bleiben im Szenenlicht frei
def lichter(l,s=1):
    """Licht an, in der Seitenansicht: Kegel nach vorn (links), roter Schein nach hinten. Ruhig und durchscheinend"""
    t=''
    for x,y,f in l:
        c=WAGEN[f]
        if f=='licht':
            w=520*s # der Kegel verliert sich nach vorn
            t+=f'<linearGradient id="karosserie-kegel" gradientUnits="userSpaceOnUse" x1="{x}" y1="0" x2="{x-w:g}" y2="0"><stop stop-color="{c}" stop-opacity=".5"/><stop offset="1" stop-color="{c}" stop-opacity="0"/></linearGradient><path fill="url(#karosserie-kegel)" d="M{x} {y-14*s:g}L{x-w:g} {y-w*.16:g}L{x-w:g} {y+w*.3:g}L{x} {y+14*s:g}Z"/>'
        for k,o in((60,.16),(34,.32)): t+=f'<circle fill="{c}" opacity="{o}" cx="{x}" cy="{y}" r="{k*s:g}"/>'
    return f'<g data-teil="lichter" display="none">{t}</g>'
def innenraum(inh):
    """Insassen enden unterhalb der Fensterkante, sonst scheinen sie in den Radlaeufen durch"""
    return f'<clipPath id="innenraum"><path d="M400 0H1500V440H400Z"/></clipPath><g clip-path="url(#innenraum)" data-teil="kopf">{inh}</g>'
def umriss(t,aussen,fenster):
    t.roh('</g>')
    t.roh(f'<path fill="none" stroke="{t.pal["linie"]}" stroke-width="{KW}" d="{kurve(aussen,True)}"/>')
    for f in fenster: t.roh(f'<path fill="none" stroke="{t.pal["dichtung"]}" stroke-width="13" d="{kurve(f,True)}"/><path fill="none" stroke="{t.pal["linie"]}" stroke-width="3" d="{kurve(f,True)}"/>')
    return t
def radlauf(x,y,r,unten):
    import math
    a=math.degrees(math.asin((unten-y)/r)); b=bogen(x,y,r,a,-180-a,13); b[0]=(*b[0],True); b[-1]=(*b[-1],True); return b
def sitz(t,x,y): return t.fl('sitz',f'{x-44},{y+30}! {x-50},{y-60} {x-40},{y-122} {x},{y-134} {x+40},{y-122} {x+50},{y-60} {x+46},{y+30}!',2.6).l(f'{x-30},{y-52} {x},{y-46} {x+30},{y-52}',1.6)
BRAUN,ROSA='#DE8A48','#EDB594' # Hautfarben der beiden Fahrer, auch fuer den Arm auf der Tuer
WAGEN={'dunkel':'#202428','reifen':'#1D1F24','reifen_h':'#34373E','dichtung':'#24272C','innen':'#1C2B2C','scheibe':'#2A3E3F','sitz':'#38474A','kunst':'#33373D','kunst_h':'#4A4F57','licht':'#F2DFA0','blinker':'#E8812B','rueck':'#C22A35','chrom':'#B9C0C4','chrom_s':'#878F94','weiss':'#FFFFFF','mund':'#4A1A20','zunge':'#C9504A','glas':'#4B6A6C','gold':'#E9B628'}

# ================================================================ 1 Kompaktwagen: kantig, tief, goldene Felgen, Dachspoiler
def kompakt():
    pal=toene(dict(WAGEN,lack='#6A2BA8',lack_h='#8A4FC4'),lack=.72,kunst=.75); N=lambda:Teil(pal); U=648
    aussen=pts('98,640! 82,612 80,556 90,534! 92,480 104,440! 190,412 320,392 454,382! 520,292 584,196 640,142! 700,124 900,115 1100,117 1240,128! 1300,140! 1362,236 1418,372! 1446,410 1454,520! 1474,534 1478,596 1464,640!')+radlauf(1222,594,116,U)+radlauf(318,594,116,U)
    F=[pts('520,378! 594,268 664,168! 770,155 874,151! 876,378!'),pts('914,378! 912,151! 1060,151 1186,158! 1232,176 1246,216! 1262,378!')]
    hinten=N().f('innen','480,390! 640,140! 1250,130! 1400,390!')
    sitz(hinten,800,372); sitz(hinten,1150,372)
    lenk=N().l('604,372 612,330 632,300',11).s('kunst_h',['604,372 612,330 632,300'],5)
    insassen=wer('fahrer',g('fahrer',752,400,setze(kevin(),742,268)))+str(lenk)+wer('mitfahrer',g('mitfahrer',1078,400,setze(brocken(),1074,262)))
    r=rad('rad-vorn',N,318,594,104,'gold',5)+rad('rad-hinten',N,1222,594,104,'gold',5)
    t=karosserie(N(),aussen,F)
    # Schatten unten an der Flanke, eine breite Lichtbahn auf der Schulter
    t.f('lack_s','92,556! 300,470 470,556 700,566 1080,560 1230,468 1456,540! 1464,640! 1345,648! 1330,560 1280,500 1222,482 1160,500 1112,560 1100,648! 440,648! 426,560 380,500 318,482 260,500 210,560 200,640! 98,640!')
    t.f('lack_h','122,438! 260,406 460,392! 520,392 900,390 1410,392! 1420,402! 900,404 470,406 280,420!').f('lack_h','668,144! 900,128 1230,138! 1236,144! 900,136!')
    # Stossfaenger, Schweller, Leisten
    t.s('lack_h',['1130,540 1180,528 1206,512','1120,556 1160,548','620,556 690,566 742,562','640,572 700,578'],3)
    umriss(t,aussen,F)
    t.fl('kunst','98,642! 82,612 80,556 90,534! 150,540 206,548! 196,600 200,648!',3).fl('kunst','1456,522! 1476,534 1478,596 1464,642! 1342,648! 1342,600 1332,552! 1400,540',3)
    t.fl('kunst','440,612! 700,622 1100,612! 1098,656! 700,662 442,656!',3).s('kunst_h',['104,562 150,566 198,572','1346,570 1400,562 1470,552','460,626 700,634 1080,626'],4)
    t.fl('kunst','452,494! 700,500 896,498! 896,520! 700,522 450,516!',2.6).fl('kunst','908,498! 1000,498 1098,494! 1104,516! 1000,520 908,520!',2.6)
    t.ls(['500,390 494,470 500,560 512,612','895,390 900,500 896,614','1262,386 1250,430 1214,470'],2.8).ls(['112,452 280,428 460,410','1424,392 1440,450 1448,520','1290,150 1350,240 1404,370'],2)
    for x in(806,1128): t.fl('kunst',f'{x},428! {x+30},422 {x+64},427! {x+62},444! {x+30},447 {x+2},444!',2.4).l(f'{x+8},434 {x+56},433',1.6)
    t.fl('lack',"1330,436! 1376,434! 1380,480! 1334,482!",2).k('dunkel',1370,458,2.4,0)
    # Scheinwerfer mit boesem Blick, Blinker, Rueckleuchte
    t.fl('licht','92,484! 98,454 112,440! 146,434! 150,470 142,500! 92,506!',3).f('weiss','102,470! 114,448 128,446! 118,470 108,488!').fl('lack','94,474! 108,436! 152,428! 156,450!',2.6).fl('blinker','90,512! 128,506! 126,526! 90,530!',2.2).fl('blinker','222,476! 244,472! 244,484! 222,488!',1.8)
    t.fl('rueck','1420,402! 1446,410! 1454,498! 1428,500! 1424,450',3).l('1426,452 1450,452',2)
    # Uebertreibung: Basslautsprecher in der Dachsaeule, die Membran pumpt im Takt
    box=N().k('kunst',1326,312,53,3).k('kunst_h',1326,312,46,0).k('dunkel',1326,312,42,2.4)
    for a,b in((1326,265),(1326,359),(1279,312),(1373,312)): box.k('chrom',a,b,2.8,1)
    membran=N().k('kunst',1326,312,34,2).k('kunst_h',1326,312,24,0).k('gold',1326,312,13,2.4).s('weiss',['1319,307 1323,302 1329,302'],2)
    # Heckscheibenspoiler
    t.fl('kunst','1226,130! 1290,118 1352,122! 1364,136! 1330,148 1296,148!',3).l('1250,134 1300,130 1348,132',1.6)
    # Aussenspiegel, Antenne
    vorn=N().roh(str(box)+g('membran',1326,312,str(membran))).fl('lack','486,356! 500,326 540,322 566,334! 566,372 530,384 498,380!',3.2).sch('lack_s',('566,336 566,372 530,384 498,380',8)).l('554,334 554,374',2)
    a=Teil(toene(dict(WAGEN,haut=BRAUN),haut=.78)); arm(a,744,384).fl('gold','722,366! 736,364! 736,402! 722,402!',2.2)
    antenne=g('antenne',700,124,str(N().l('704,124 740,60 786,14',4).k('gold',787,12,6,2)))
    return pal,g('aufbau',770,600,antenne+str(hinten)+innenraum(insassen)+str(t)+wer('fahrer',g('fahrer-arm',842,384,str(a)))+str(vorn)+lichter(((92,470,'licht'),(1462,452,'rueck')))),r,str(N().k('dunkel',318,585,112,0).k('dunkel',1222,585,112,0))+auspuff(N,1240,1506,657)
def kevin():
    """Fahrer: Solariumsbraeune, Gelfrisur, Sonnenbrille auf der Stirn, Goldkette, Feinripp"""
    p=toene(dict(WAGEN,haut=BRAUN,hell='#F0B886',haar='#EFD26A',top='#F1EEE6',iris='#3E7C93'),haut=.78,top=.84); p['haar_s']='#C8923C'; N=lambda:Teil(p); t=N()
    t.fl('haut','-34,50! -36,92 -70,108 -118,124 -134,160! -130,220! 128,220! 132,156 112,122 64,106 36,92 36,50!')
    t.f('haut_s','-34,62! 0,92 36,62! 36,92 20,112 0,116 -22,110 -34,92!').fl('top','-88,112! -66,108! -52,140 -8,162 36,142 54,104! 78,110! 84,160 82,220! -94,220! -96,160',2.6).ls(['-60,150 -62,214','-30,166 -31,214','2,170 2,214','32,160 34,214','60,140 62,214'],1.4)
    for i in range(13):
        a=i/12; x=-46+88*a; y=104+52*(1-(2*a-1)**2); t.k('gold',x,y,5.4,1.8)
    k=N(); ohr(k,58,2).k('gold',67,22,5,2)
    k.fl('haut','-56,-52! -62,-20 -60,16 -54,44 -38,70 -14,84 14,82 40,66 56,40 62,8 60,-26 56,-54! 0,-74').sch('haut_s',('60,8 56,40 40,66 14,82 -14,84 -38,70',11))
    k.f('haar_s','42,-58! 58,-54! 61,-22 60,6! 52,-2 48,-26!').ls(['50,-34 55,-30','50,-22 56,-18','52,-10 57,-6'],1.2) # rasierte Seite
    # aufgestellte Straehnen
    k.fl('haar','-60,-44! -72,-66 -78,-84! -62,-78 -58,-96 -54,-108! -42,-94 -30,-112 -20,-124! -14,-102 2,-116 16,-124! 18,-104 34,-108 50,-112! 46,-94 60,-88 74,-86! 62,-70 60,-52! 30,-46 0,-50 -30,-46').ls(['-52,-58 -58,-76','-34,-60 -38,-88','-10,-62 -12,-94','14,-62 22,-96','36,-60 48,-86'],1.7)
    for x in(-33,15): k.k('hell',x,-7,23,0,17) # Abdruck der Solariumsbrille
    A,M=gesicht('fahrer',N,dict(lidfarbe='hell',augen=((-32,-6,15,11),(14,-7,16,11.5)),lid=.36,blick=(-3,2),braue=((-27,-31),6.5),mund=(-10,46,28),ruhe='lachen',luecke=True))
    n=nase(N(),-12,20,11,21); b=N().f('haar_s','-14,71! -4,69! -1,80 -7,86 -14,82!') 
    br=N().fl('kunst','-52,-54! -30,-58 -8,-54! -10,-38 -22,-32 -40,-33 -50,-40!',2.6).fl('kunst','2,-54! 24,-58 48,-54! 46,-40 34,-32 16,-32 4,-38!',2.6).l('-10,-50 -2,-53 4,-50',4).l('46,-50 60,-44',4).s('chrom',['-44,-50 -34,-41','12,-50 22,-41'],3)
    return str(t)+g('fahrer-kopf',0,72,str(k)+A+str(n)+M+str(b)+g('fahrer-brille',0,-45,str(br)))
def brocken():
    """Mitfahrer: gross und rund, Kappe verkehrt herum, Trainingsjacke, halbes Broetchen in der Hand"""
    p=toene(dict(WAGEN,haut='#7DB46A',haar='#3B2A22',top='#C22A3B',streif='#F1EEE6',kappe='#1F6A66',iris='#5A3A22',brot='#D79A4B',salat='#5E9A3A',wurst='#8A4A34'),haut=.78,top=.72,kappe=.72,brot=.76); N=lambda:Teil(p); t=N()
    t.fl('top','-60,62! -110,86 -146,120 -156,170! -156,220! 156,220! 154,160 140,116 108,84 62,62! 30,104 -30,104').sch('top_s',('108,84 140,116 154,160 154,218',14)).fl('top','-62,58! -70,82 -40,112 -4,122! 34,112 68,82 62,56! 30,88 -30,88',2.6).l('-4,122 -4,220',3).s('chrom',['-4,122 -4,220'],1.4)
    t.s('streif',['-96,96 -124,130 -130,218','-84,104 -108,134 -114,218','96,94 120,130 126,218','84,102 104,134 110,218'],5)
    k=N(); ohr(k,72,4,1,1.05)
    k.fl('haut','-66,-44! -76,-14 -80,18 -78,48 -62,76 -30,92 6,94 42,88 68,68 78,38 76,4 70,-46! 0,-66').sch('haut_s',('77,10 78,38 68,68 42,88 6,94 -30,92 -62,76',12)).l('-40,76 -10,84 22,82 44,72',2)
    k.fl('kappe','-72,-36! -74,-70 -54,-96 -16,-106 26,-104 60,-88 76,-58 74,-34! 30,-46 -30,-46').sch('kappe_s',('26,-104 60,-88 76,-58 74,-36',13)).fl('kappe','-72,-36! -30,-47 30,-47 74,-34! 76,-46! 30,-60 -30,-60 -74,-48!',2.4)
    k.f('haar','-28,-61! 26,-61! 20,-80 0,-86 -20,-80!').l('-28,-61 -20,-80 0,-86 20,-80 26,-61',2.2).ls(['-6,-106 -6,-88'],1.6).k('kappe',-6,-106,5,2)
    A,M=gesicht('mitfahrer',N,dict(augen=((-34,-12,13,12),(16,-13,14,12.5)),lid=.3,blick=(1,2),braue=((-34,-41),7),brauenfarbe='haar',mund=(-10,48,26),ruhe='zu'))
    n=nase(N(),-12,20,15,24); f=N().ls(['-62,34 -68,42','56,34 64,44'],1.6)
    # Broetchen in der Faust
    b=N().fl('brot','-124,58! -128,28 -104,8 -72,8 -50,28 -52,56!').sch('brot_s',('-72,8 -50,28 -52,54',8)).fl('salat','-130,60! -112,54 -88,58 -66,53 -46,59! -52,70 -70,66 -90,72 -110,66 -126,71!',2).fl('wurst','-124,68! -52,66! -54,80! -122,82!',2).fl('brot','-124,80! -52,78! -56,98 -88,104 -118,98!').ls(['-104,22 -98,28','-86,18 -80,24','-70,26 -64,30'],1.6)
    for y,l in((46,38),(60,42),(74,41),(88,35)): b.fl('haut',f'-134,{y-7}! {-134+l*.6:.0f},{y-9} {-134+l},{y-5} {-132+l},{y+5} {-134+l*.5:.0f},{y+8} -134,{y+7}!',2.4)
    b.fl('haut','-128,36! -146,42 -156,64 -152,92 -140,108! -124,102 -126,80 -128,60!').fl('top','-158,96! -134,112 -108,104! -96,150 -100,220! -176,220! -174,150!',2.8)
    return str(t)+g('mitfahrer-kopf',0,80,str(k)+A+str(n)+M+str(f))+g('mitfahrer-imbiss',-136,220,str(b))

# ================================================================ 2 Limousine: lang, Haube grundiert, Heckfluegel, Fuchsschwanz
def limousine():
    pal=toene(dict(WAGEN,lack='#17615F',lack_h='#2F8480',lack_g='#6DB3A6',lack_d='#0A3334',grund='#8B8E8C',grund_h='#A9ACA8',spachtel='#B5AE93',band='#D9C48E',rost='#8E4A28',fuchs='#C9702F',creme='#F0E6CF',filz='#E42441',dackel='#7A4A2B'),lack=.7,grund=.76,kunst=.75,fuchs=.74,dackel=.74); N=lambda:Teil(pal); U=652
    aussen=pts('74,640! 60,616 58,566 70,546! 66,500 76,456! 180,430 340,408 520,396! 590,300 660,206 712,162! 780,144 900,137 1010,139 1096,152! 1180,220 1262,318 1330,384! 1460,384 1584,394! 1604,430 1606,530! 1626,546 1628,602 1612,642!')+radlauf(1330,598,114,U)+radlauf(320,598,114,U)
    F=[pts('588,392! 662,286 730,188! 820,172 916,168! 918,392!'),pts('954,392! 952,168! 1020,168 1084,180! 1160,250 1226,336! 1238,372 1226,392!')]
    # Spiegelungen der Scheiben liegen hinter den Insassen, Gesichter bleiben frei
    hinten=N().f('innen','560,400! 712,160! 1096,150! 1320,400!').f('scheibe','612,392! 742,190! 786,178! 648,392!').f('scheibe','662,392! 796,176! 808,174! 676,392!').f('scheibe','1078,186! 1100,206! 1190,392! 1150,392!').f('scheibe','960,176! 1000,172! 960,262!')
    for x,y in((858,386),(1106,400)): sitz(hinten,x,y).s('kunst_h',[f'{x-38},{y-60} {x-30},{y-104} {x},{y-116}'],3).ls([f'{x-34},{y-22} {x},{y-16} {x+34},{y-22}'],1.6)
    lenk=N().l('650,388 656,350 674,322',11).s('kunst_h',['650,388 656,350 674,322'],5)
    dackel=N().fl('dackel','1150,396! 1152,368 1170,358 1206,362 1218,396!',2.4)
    dk=N().fl('dackel','1130,352! 1138,340 1154,336 1162,324 1180,322 1192,336 1190,356 1174,366 1150,364 1134,362!',2.4).fl('dackel_s','1178,328! 1194,332 1200,352 1192,368 1182,360 1178,344!',2).k('linie',1132,354,4,0).k('linie',1160,341,2.4,0)
    insassen=wer('fahrer',g('fahrer',800,420,setze(manni(),790,280)))+str(lenk)+wer('mitfahrer',g('mitfahrer',1046,420,setze(chantal(),1042,284)))+str(dackel)+g('wackeldackel',1184,362,str(dk))
    r=rad_fein('rad-vorn',N,320,598,102,7)+rad_fein('rad-hinten',N,1330,598,102,7)
    t=karosserie(N(),aussen,F)
    t.f('lack_s','66,566! 190,530 420,548 700,572 1180,566 1330,476 1606,540! 1612,642! 1450,652! 1440,570 1392,506 1330,486 1268,506 1222,570 1212,652! 440,652! 430,570 382,506 320,486 258,506 210,570 200,652! 74,640!')
    # vorderer Kotfluegel aus der Grundierung
    t.fl('grund','76,456! 180,430 340,408 520,396! 556,398! 548,470 552,560 562,652! 440,652! 430,570 382,502 320,484 258,502 210,570 202,560! 68,546! 66,500',0).f('grund_s','68,546! 204,556! 214,560 260,504 320,486 382,504 430,570 440,652! 562,652! 554,572! 470,560 440,540 392,480 320,462 250,480 200,524!')
    t.f('lack_h','560,404! 900,402 1330,398 1580,406! 1584,416! 1330,412 900,416 560,416!').f('lack_h','734,166! 900,150 1080,158! 1086,166! 900,158!')
    t.f('rost','1452,652! 1442,590 1430,552! 1452,560 1470,584 1486,590 1490,616 1510,626 1514,650!').l('1430,552 1452,560 1470,584 1486,590 1490,616 1510,626 1514,650',1.8)
    t.s('lack_h',['600,540 680,552 760,548','640,560 720,566','1110,540 1150,528'],3).s('grund_s',['230,452 300,440','250,462 330,448'],3)
    # Tiefe: dunkler Saum ueber dem Schweller und in den Radlaeufen, Glanz auf Schulter, Dach und Kotfluegel
    t.f('lack_d','556,600! 700,612 960,612 1218,602! 1212,652! 562,652!').f('lack_d','1222,570! 1268,506 1330,486 1392,506 1440,570! 1428,566! 1384,512 1330,496 1276,512 1234,574!').f('lack_g','640,405! 800,403 924,402! 924,406! 800,408 640,408!').f('lack_g','1336,402! 1440,402 1540,406! 1540,410! 1440,407 1336,406!').f('lack_g','770,157! 860,152 960,152! 960,156! 860,156 770,162!')
    t.f('lack_h','1282,470! 1330,452 1400,462 1440,492! 1400,474 1330,464 1286,478!').f('lack_h','960,420! 1190,418! 1160,432 980,434!').f('lack_h','574,424! 760,422 740,434 584,438!')
    # Haube: zwei geschliffene Stellen, Spachtel, Klebeband an der Kante
    t.f('grund_h','112,452! 220,430 380,410 520,402! 520,408! 380,418 230,440 116,462!').f('spachtel','402,436! 436,424 478,430 486,452 456,468 416,462!').f('spachtel','128,520! 156,512 182,522 176,540 142,542!').s('grund_s',['412,446 470,440','418,454 466,450','136,528 172,526'],2)
    t.s('grund_h',['250,476 300,464 350,464','490,480 500,520'],3)
    # Tueren: Lichtkante neben der Fuge
    t.s('lack_h',['941,412 946,510 942,612','1246,404 1242,450 1210,502 1202,540','558,474 562,560 570,610'],2.6)
    umriss(t,aussen,F)
    # Stossleiste, Tankdeckel, Tuerschloesser, Kotfluegelkiemen
    for p,h in(('566,518! 928,527! 928,541! 568,532!','574,522 920,530'),('948,527! 1196,520! 1190,534! 948,541!','956,531 1186,524')): t.fl('kunst',p,2.2).s('kunst_h',[h],2.6)
    t.fl('lack','1396,424! 1434,424! 1438,430 1437,456 1432,461! 1396,461! 1391,456 1391,430!',2.2).s('lack_h',['1398,430 1430,430'],2.4).k('dunkel',1428,443,3,0)
    for x in(918,1204): t.k('chrom',x,472,5,1.6).ls([f'{x},469 {x},475'],1.6)
    for x in(500,514,528): t.fl('dunkel',f'{x},486! {x+7},484! {x+11},512! {x+4},514!',1.4)
    t.fl('band','534,424! 566,420! 569,434! 537,438!',1.6).ls(['542,425 544,436','552,423 554,434'],1.1)
    # Scheibenwischer, Haubenspalt und Gummilippe
    t.ls(['552,392 590,364 624,322'],3.4).s('kunst_h',['556,388 590,362 620,326'],1.4)
    t.fl('kunst','74,642! 60,616 58,566 70,546! 140,550 206,560! 200,604 202,652!',3).fl('kunst','1604,532! 1626,546 1628,602 1612,644! 1520,650! 1524,600 1512,556! 1560,546',3).s('kunst_h',['78,574 140,578 196,584','1528,574 1570,568 1620,562'],4)
    t.fl('kunst','440,622! 800,630 1212,622! 1210,662! 800,668 442,662!',3).s('kunst_h',['460,636 800,644 1190,636'],4)
    t.ls(['556,400 548,470 552,560 562,624','935,404 940,510 936,624','1240,400 1236,450 1204,500 1196,540'],2.8).ls(['84,470 260,442 520,424','560,500 740,508 928,506','944,506 1080,506 1200,498','1410,470 1500,470 1600,476','1330,390 1420,400 1580,404'],2)
    for x in(842,1130): t.fl('chrom',f'{x},464! {x+32},457 {x+68},462! {x+66},479! {x+32},482 {x+2},479!',2.4).l(f'{x+8},470 {x+60},469',1.6)
    # Doppelscheinwerfer, Niere waere ein Markenzeichen: hier nur ein schlichter Kuehlergrill
    t.fl('kunst','64,502! 72,464! 160,446! 166,508! 68,524!',2.8).k('licht',98,487,20,2.8,22).k('licht',140,481,18,2.8,21).k('weiss',93,480,6,0).k('weiss',135,474,5.5,0).fl('blinker','178,502! 214,496! 214,510! 178,516!',1.8)
    t.fl('rueck','1560,420! 1602,428! 1606,486! 1562,486!',3).fl('blinker','1560,420! 1580,424! 1581,440! 1561,440!',2)
    # Stossfaenger: Fuge, Schrauben, Nebellicht, Abschleppoese, geflickter Riss; Schweller mit Luftschlitzen
    t.f('kunst_s','62,606! 130,612 198,610! 200,648! 76,640!').f('kunst_s','1526,612! 1580,612 1625,604! 1612,642! 1522,648!').ls(['62,604 130,611 199,609','1525,611 1580,611 1626,603'],1.8)
    t.fl('dunkel','92,584! 138,588! 136,602! 94,598!',1.8).k('licht',116,593,6.5,1.4).k('chrom',184,628,4,1.2).k('chrom',1536,630,4,1.2).k('chrom',1598,622,4,1.2)
    t.fl('band','1560,570! 1590,562! 1596,578! 1566,586!',1.6).fl('band','1584,564! 1600,580! 1590,590! 1574,574!',1.6)
    t.f('kunst_s','442,646! 800,654 1210,646! 1210,662! 800,668 442,662!').ls(['446,646 800,654 1208,646'],1.6)
    for x in(612,640,668,1010,1038,1066): t.fl('dunkel',f'{x},641! {x+18},641! {x+14},651! {x-4},651!',1.2)
    # Leuchten: Chromringe, Riffelung
    t.k('chrom',98,487,24,2.2,25).k('licht',98,487,18,1.6,20).k('chrom',140,481,21,2.2,24).k('licht',140,481,16,1.6,19).k('weiss',92,479,5.5,0).k('weiss',134,473,5,0).ls(['88,498 98,502 108,498','131,492 140,495 149,491'],1.4)
    t.ls(['1568,446 1600,450','1568,456 1602,460','1568,466 1603,470','1568,476 1604,479'],1.6).f('weiss','1566,424! 1572,425! 1573,436! 1567,436!')
    # Heckfluegel auf Stuetzen
    t.f('lack_d','1440,391! 1590,396! 1586,402! 1440,398!').fl('kunst','1452,392! 1466,340! 1486,340! 1482,392!',2.8).fl('kunst','1538,396! 1552,340! 1572,340! 1568,398!',2.8).fl('lack','1420,346! 1430,326 1500,314 1600,306! 1630,310 1632,330! 1560,340 1480,346!',3.4).f('lack_s','1424,343! 1500,337 1560,334 1630,322! 1631,330! 1560,339 1480,345!').s('lack_g',['1446,328 1510,319 1590,312'],2.6).ls(['1436,336 1520,329 1626,318'],1.6).fl('rueck','1500,325! 1556,320! 1556,327! 1500,332!',1.4).fl('lack','1610,300! 1636,300 1642,312 1640,344 1632,350! 1612,346!',2.8).l('1618,308 1619,340',1.4).k('chrom',1469,372,3,1).k('chrom',1555,374,3,1)
    vorn=N().fl('lack','546,372! 562,340 604,336 632,350! 632,388 592,398 558,396!',3.2).sch('lack_s',('632,352 632,388 592,398 558,396',8)).l('620,348 620,392',2).s('lack_g',['566,344 600,341 616,344'],2.6).s('lack_h',['560,356 562,382'],3)
    # Uebertreibung: besticktes Fensterkissen mit Quasten unter dem Ellbogen
    a=Teil(toene(dict(WAGEN,haut=ROSA,kissen='#A8263A'),haut=.8,kissen=.72))
    for x,y in((776,402),(966,400),(782,436),(962,436)): a.fl('gold',f'{x-6},{y}! {x},{y-6} {x+6},{y}! {x+9},{y+17}! {x},{y+20} {x-9},{y+17}!',2).ls([f'{x-3},{y+5} {x-4},{y+17}',f'{x+3},{y+5} {x+4},{y+17}'],1.2)
    a.fl('kissen','776,398! 820,388 920,388 966,396! 972,416 962,436! 920,444 820,444 782,438! 770,418',2.8).sch('kissen_s',('966,398 972,416 962,436 920,444 820,444 784,438',9))
    a.s('gold',['790,432 830,436 910,436 950,430'],3); arm(a,806,398).fl('gold','780,380! 790,379! 790,416! 780,416!',2)
    fuchs=N().fl('fuchs','1440,176! 1452,166 1472,170 1504,190 1530,222 1546,262 1550,296! 1528,290 1500,268 1474,234 1452,204!').f('creme','1528,234! 1546,262 1549,294! 1528,288 1508,272! 1518,264 1514,254 1526,250').sch('fuchs_s',('1550,296 1528,290 1500,268 1474,234 1452,204',8)).ls(['1468,190 1490,208 1504,230','1482,184 1508,206 1522,230','1456,176 1470,186','1484,228 1498,250','1512,238 1524,256','1532,274 1540,286'],1.6).s('band',['1476,178 1500,194 1516,216'],3)
    antenne=g('antenne',1410,386,str(N().l('1410,388 1424,280 1444,172',4))+g('fuchsschwanz',1444,174,str(fuchs)))
    return pal,g('aufbau',820,610,antenne+str(hinten)+innenraum(insassen)+str(t)+wer('fahrer',g('fahrer-arm',904,398,str(a)))+str(vorn)+lichter(((74,484,'licht'),(1606,458,'rueck')))),r,str(N().k('dunkel',320,589,111,0).k('dunkel',1330,589,111,0))+auspuff(N,1350,1646,661,True)
def manni():
    """Fahrer: Vokuhila, Schnauzer, offenes Hemd, Zahnstocher"""
    p=toene(dict(WAGEN,haut=ROSA,haar='#6B4226',top='#E9B628',muster='#8300E9',iris='#4C6E8C'),haut=.8,haar=.72,top=.78); N=lambda:Teil(p); h=N(); t=N()
    h.fl('haar','20,-60! 60,-50 82,-10 88,40 96,84 112,112! 92,112 84,124! 70,112 56,122! 44,100 30,60!').ls(['70,0 74,50 84,96','60,20 62,64 70,102'],1.8)
    t.fl('haut','-32,50! -34,90 -60,104 -40,220! 60,220! 60,104 36,90 34,50!').f('haut_s','-32,64! 0,92 34,64! 34,92 14,112 -20,108 -33,92!')
    t.ls(['-10,142 -4,150','4,136 10,146','-6,164 2,172','12,160 18,170'],1.5)
    t.fl('top','-38,86! -76,104 -118,122 -134,160 -134,220! -10,220! -16,176 -34,130!').fl('top','40,86! 76,104 114,120 132,156 132,220! 6,220! 14,176 34,130!').sch('top_s',('76,104 114,120 132,156 132,218',12))
    for x,y in((-96,142),(-66,132),(-104,178),(-62,172),(-36,194),(64,130),(100,152),(52,166),(86,186),(38,200)): t.f('muster',f'{x-11},{y+3} {x-2},{y-9} {x+10},{y-4} {x+5},{y+8} {x-5},{y+9}')
    for s in(-1,1): t.fl('top',f'{s*36},82! {s*62},92 {s*74},116! {s*52},138! {s*30},122!',2.6)
    k=N(); ohr(k,56,4)
    k.fl('haut','-54,-46! -60,-16 -58,20 -52,48 -36,72 -12,84 14,82 38,68 54,44 59,10 57,-24 52,-48! 0,-70').sch('haut_s',('58,10 54,44 38,68 14,82 -12,84 -36,72',10))
    k.fl('haar','-58,-28! -70,-54 -62,-84 -34,-102 4,-108 42,-98 64,-72 66,-34 60,0! 50,-8 48,-30 38,-48! 20,-38 6,-50! -8,-36 -22,-48! -36,-34 -46,-46!').sch('haar_s',('42,-98 64,-72 66,-34',10)).ls(['-50,-54 -48,-76 -30,-90','-24,-56 -20,-80 0,-94','8,-58 16,-80 32,-88','40,-54 50,-62'],1.7)
    A,M=gesicht('fahrer',N,dict(augen=((-31,-6,13.5,10),(14,-7,14.5,10.5)),lid=.44,blick=(-2,2.5),braue=((-24,-27),8),mund=(-10,56,20),ruhe='zu'))
    n=nase(N(),-11,22,13,23)
    b=N().fl('haar','-10,32! 4,30 24,36 34,52 36,68! 26,62 14,48 -8,45! -26,49 -38,62 -48,68! -47,52 -36,37 -22,31!',2.4).ls(['4,37 18,42 27,52','-20,38 -34,44 -40,54'],1.4)
    st=N().l('-24,58 -52,68',4.4).s('gold',['-25,58 -51,67.4'],2)
    return str(h)+str(t)+g('fahrer-kopf',0,72,str(k)+A+M+str(n)+g('fahrer-schnauzer',-8,36,str(b))+g('fahrer-zahnstocher',-24,58,str(st)))
def chantal():
    """Mitfahrerin: hoher Zopf, grosse Creolen, Trainingsjacke, Kaugummiblase"""
    p=toene(dict(WAGEN,haut='#8A573A',haar='#F0DE9A',top='#E46AA0',iris='#3A2417',lippen='#D8456F',lid='#5BC0BE',gummi='#F29ABF',bund='#8300E9'),haut=.76,haar=.78,top=.76,gummi=.82); N=lambda:Teil(p); t=N(); z=N()
    z.fl('haar','4,-86! 26,-104 56,-96 78,-64 84,-14 78,36 86,76! 66,64 56,72! 52,30 54,-20 40,-58!').sch('haar_s',('78,-64 84,-14 78,36 85,74',11)).ls(['40,-84 62,-50 66,0 64,50'],1.8)
    t.fl('haut','-24,48! -26,88 -46,104 -20,150! 30,150! 48,104 28,88 27,48!').f('haut_s','-24,60! 0,84 27,60! 27,86 10,102 -14,98 -25,86!')
    t.fl('top','-36,86! -78,102 -106,126 -116,170 -116,220! 116,220! 114,168 102,124 72,100 38,86! 26,124 2,148! -22,124').sch('top_s',('72,100 102,124 114,168 114,218',11)).l('2,148 2,220',3).s('chrom',['2,148 2,220'],1.4).s('weiss',['-74,104 -92,134 -98,218','74,104 92,134 98,218'],5)
    k=N(); ohr(k,49,2,1,.9)
    k.fl('haut','-48,-44! -53,-14 -51,18 -44,44 -28,66 -8,77 10,76 32,62 47,38 52,8 51,-24 47,-46! 0,-66').sch('haut_s',('52,8 47,38 32,62 10,76 -8,77 -28,66',9))
    k.fl('haar','-50,-14! -58,-46 -46,-76 -18,-90 12,-90 42,-76 56,-46 52,-6! 46,-30 30,-52! 4,-62 -24,-54 -44,-36!').sch('haar_s',('12,-90 42,-76 56,-46 53,-10',8)).ls(['-46,-40 -30,-64 4,-82','-20,-58 -4,-72 14,-80','28,-56 30,-68 22,-80'],1.6).fl('bund','0,-88! 14,-96 28,-86! 24,-74 8,-76!',2.4)
    A,M=gesicht('mitfahrer',N,dict(augen=((-27,-6,13.5,10.5),(14,-7,14.5,11)),lid=.4,lidfarbe='lid',blick=(-2,2),braue=((-26,-30),4),brauenfarbe='linie',mund=(-8,44,17),ruhe='zu'))
    w=N().ls(['-41,-6 -49,-11','-39,-10 -45,-17','29,-8 37,-13','27,-12 33,-19'],2.4); n=nase(N(),-9,20,8,19)
    l=N().fl('lippen','-24,42! -14,37 -8,39 -2,36 9,41! 2,51 -8,53 -18,50!',2.2).l('-24,42 -8,44 9,41',1.8)
    # Beim Sprechen: geoeffnete Lippen, sonst ausgeblendet
    o=N().fl('lippen','-23,40! -14,33 -8,35 -2,32 9,39! 6,52 0,59 -8,61 -17,58 -21,50!',2.2).fl('mund','-17,41 -8,39 3,40 1,49 -3,54 -9,55 -14,52',1.8).f('weiss','-15,42! -8,40 1,41! 0,45 -8,46 -14,45!').f('zunge','-12,51 -8,49 -2,50 -5,53 -9,54')
    bl=N().k('gummi',-14,52,25,2.6).sch('gummi_s',('11,54 4,70 -12,77 -28,72',8)).f('weiss','-30,44 -24,36 -18,36 -24,46')
    creole=g('mitfahrer-creole',56,20,f'<circle cx="56" cy="40" r="20" fill="none" stroke="{p["linie"]}" stroke-width="7.5"/><circle data-farbe="gold" cx="56" cy="40" r="20" fill="none" stroke="{p["gold"]}" stroke-width="3.6"/>')
    M=M.replace('data-teil="mitfahrer-mund"','data-teil="mitfahrer-mund" display="none"')
    return g('mitfahrer-zopf',10,-84,str(z))+str(t)+g('mitfahrer-kopf',0,70,str(k)+A+str(w)+str(n)+M+g('mitfahrer-lippen',-8,44,str(l))+g('mitfahrer-lippen-offen',-8,44,str(o)).replace('<g ','<g display="none" ',1)+g('mitfahrer-kaugummi',-8,44,str(bl))+creole)
# ================================================================ Mofas: Seitenansicht, Raeder bei 230 und 640, Standlinie 700
def schlauch(t,f,p,breiten,w=3,schatten=8):
    """Arm oder Bein entlang der Mittellinie p, Breiten an Anfang, Mitte und Ende"""
    import math
    from form import abtasten
    q=abtasten(p,8); n=len(q)-1; L=[]; R=[]; a,m,e=breiten
    for i,(x,y) in enumerate(q):
        k=i/n; b=(a+(m-a)*k*2 if k<.5 else m+(e-m)*(k*2-1))/2; u,v=q[max(i-1,0)],q[min(i+1,n)]; l=math.dist(u,v)+1e-9
        nx,ny=-(v[1]-u[1])/l,(v[0]-u[0])/l; L.append((x+nx*b,y+ny*b,False)); R.append((x-nx*b,y-ny*b,False))
    # runde Schulter oder Huefte am Anfang, gerader Saum am Ende
    (x,y),(u,v)=q[0],q[1]; l=math.dist(q[0],q[1])+1e-9; dx,dy=(x-u)/l,(y-v)/l; r=a/2
    kappe=[(x+r*(math.cos(z)*-(-dy)+math.sin(z)*dx),y+r*(math.cos(z)*-dx+math.sin(z)*dy),False) for z in[math.pi*i/6 for i in range(1,6)]]
    links=L[3::3]+([L[-1]] if n%3 else []); rechts=R[3::3]+([R[-1]] if n%3 else [])
    if math.dist(kappe[0][:2],R[0][:2])>math.dist(kappe[-1][:2],R[0][:2]): kappe=kappe[::-1]
    t.fl(f,[*links[:-1],(*links[-1][:2],True),(*rechts[-1][:2],True),*rechts[:-1][::-1],R[0],*kappe,L[0]],w)
    unten=L if L[n//2][1]>R[n//2][1] else R; seite=-1 if unten is L else 1
    if schatten: t.sch(f+'_s',(unten[1:-1:2],seite*schatten))
    return t
def faust(t,x,y,f='haut',s=1,r=1):
    """Faust um den Griff, Griffende zeigt zum Betrachter; r=-1 fuer die andere Hand"""
    q=lambda p:' '.join(f'{x+a*s*r:.1f},{y+b*s:.1f}'+('!' if e else '') for a,b,e in pts(p))
    t.fl(f,q('26,-20! 8,-26 -14,-22 -24,-8 -24,14 -12,25 8,24 28,16!'),2.8)
    return t.ls([q('-23,-7 -8,-9 -3,-5'),q('-25,4 -10,3 -4,6'),q('-20,15 -9,14 -4,16')],1.8).l(q('10,-24 3,-14 6,-6'),1.8)
def speichenrad(N,name,x,y,r):
    import math
    t=N(); ring=lambda f,q,b:f'<circle data-farbe="{f}" fill="none" stroke="{t.pal[f]}" stroke-width="{b:.1f}" cx="{x}" cy="{y}" r="{q:.1f}"/>'
    fest=ring('linie',r*.86,r*.26+KW)+ring('reifen',r*.86,r*.26-KW)+ring('linie',r*.7,r*.13)+ring('chrom',r*.7,r*.13-4.4)
    for i in range(12):
        a=math.tau*i/12; t.l(f'{x+r*.1*math.cos(a+1.2):.1f},{y+r*.1*math.sin(a+1.2):.1f} {x+r*.67*math.cos(a):.1f},{y+r*.67*math.sin(a):.1f}',1.7)
    return fest+g(name,x,y,str(t.k('chrom',x,y,r*.18,2.4).k('dunkel',x,y,r*.07,0)))
def mofa(N,griff,lenker,gepaeck=True):
    """griff: Punkt der Faust, lenker: Rohrverlauf vom Steuerkopf bis zum Griff. Gibt hinten, Raeder und vorn zurueck"""
    r=speichenrad(N,'rad-vorn',230,622,78)+speichenrad(N,'rad-hinten',640,622,78)
    a=N()
    # Auspuff: Kruemmer vom Zylinder, Topf an der Schwinge verschraubt, Endrohr hinter der Hinterachse
    a.l('404,560 396,610 420,652 470,656',15).s('chrom',['404,560 396,610 420,652 470,656'],9.5)
    a.fl('chrom','462,648! 490,638! 690,624! 700,630! 702,650! 694,656! 492,670! 462,664!',2.8).f('chrom_s','468,660! 492,662! 698,644! 700,650! 694,654.4! 492,668.4! 464,663!').ls(['490,638 492,670','672,626 676,657'],1.8).fl('chrom','700,634! 742,630! 742,644! 702,648!',2.4).k('dunkel',742,637,3,1.8,7).fl('kunst','596,604! 608,604! 606,640! 594,640!',2).k('chrom',601,634,3,1.2)
    # Rahmen: Steuerkopf, Traeger mit Tank, Schwinge, Federbein
    a.l('296,418 230,622',17).s('chrom',['296,418 230,622'],11).l('520,560 640,622',17).s('lack_s',['520,560 640,622'],11)
    a.l('604,452 630,606',14).s('chrom',['604,452 630,606'],8).ls([f'{604+26*k/9-7:.0f},{452+154*k/9+3:.0f} {604+26*k/9+8:.0f},{452+154*k/9-3:.0f}' for k in range(2,8)],2)
    a.fl('kunst','366,548! 380,524 440,516 508,526! 528,560 516,610! 470,626 404,618! 372,590').k('kunst_h',474,582,28,2.6).k('chrom',474,582,9,2)
    for y in(536,548,560,572): a.l(f'364,{y+4} 420,{y}',2.4)
    a.fl('lack','286,404! 314,398! 326,440 366,482 430,496 500,480 548,440! 640,436! 650,452! 610,470 560,512 520,548! 440,540 370,530 320,490 292,446!').sch('lack_s',('648,453 610,470 560,512 520,548 440,540 370,530 320,490 294,448',12)).s('lack_h',['312,440 340,476 380,502','540,462 510,488 480,498'],5)
    # Rost und Beulen am Rahmen
    a.f('rost','300,452! 316,462 330,480 344,494 340,506! 318,488 298,460!').f('rost','470,520! 484,512 500,518 516,506 530,522! 514,540 480,538!').f('rost','600,440! 618,446 636,440! 646,450 612,466 596,458!').ls(['398,498 410,508 424,506','452,500 462,506'],1.7)
    # Schutzbleche, Lampe, Ruecklicht
    a.fl('lack','146,596! 156,552 190,528 232,526 276,540 304,570! 296,578! 268,554 230,543 194,546 168,566 158,600!',2.8).fl('lack','560,564! 584,534 634,526 684,540 716,576 726,616! 714,618! 700,584 674,556 634,545 594,550 572,572!',2.8).fl('rueck','712,560! 730,556! 736,578! 720,582!',2.4)
    a.fl('chrom','258,392! 240,396 230,414 236,436 254,444! 290,436! 294,400!',2.8).fl('licht','252,392! 234,394 224,414 230,438 248,446! 242,420!',2.4)
    a.f('rost','150,592! 153,570 160,556! 168,562 164,576 170,580 162,592!').f('rost','694,556! 706,566 714,582 722,606! 712,606 706,592 700,590!').f('rost','212,528! 232,527 246,531! 240,538 226,535 214,539!').f('rost','598,646! 614,640 640,644 660,638! 664,654 630,660 604,660!')
    for x in(520,540): a.fl('band',f'{x},638! {x+14},637! {x+16},669! {x+2},670!',1.8) # geflickter Auspuff
    a.ls(['238,402 246,414 240,424 248,434'],1.6) # Sprung im Lampenglas
    a.k('chrom',470,624,13,2.4) # Tretkurbel, das Pedal liegt unter dem Fuss
    a.fl('kunst','486,436! 496,418 540,412 620,408 668,400! 680,416 672,434! 600,446 520,450!',3).l('500,434 580,432 668,418',1.6).fl('band','636,402! 652,400! 660,438! 644,440!',1.8).fl('band','630,428! 676,408! 680,420! 634,440!',1.8)
    if gepaeck: a.l('620,440 820,436',11).s('chrom',['620,440 820,436'],6).l('790,438 690,560',9).s('chrom',['790,438 690,560'],4.6)
    b=N().l(lenker,13).s('chrom',[lenker],7.5)
    gr=N().k('kunst',*griff,11,2.6).k('kunst_h',*griff,5,0)
    return a,b,gr,r
def bein(N,f,schuh,p,b,fern=False,schatten=9):
    """Bein bis zum Knoechel, Schuh auf dem Pedal, Spitze nach links"""
    t=N(); k=f+'_s' if fern else f; x,y=[float(v) for v in p.split()[-1].rstrip('!').split(',')]; t.pal.setdefault(f+'_s_s',t.pal[f+'_s'])
    t.fl('kunst',f'{x-44},{y+30}! {x+14},{y+30}! {x+14},{y+40}! {x-44},{y+40}!',2)
    t.fl(schuh,f'{x-18},{y-14}! {x-26},{y+2} {x-54},{y+8} {x-60},{y+22} {x-58},{y+30}! {x+24},{y+30}! {x+26},{y+10} {x+20},{y-14}!',2.8).fl('sohle',f'{x-59},{y+23}! {x+25},{y+23}! {x+25},{y+32}! {x-58},{y+32}!',2).ls([f'{x-24},{y+2} {x-14},{y+7}',f'{x-34},{y+6} {x-25},{y+12}'],1.6)
    return schlauch(t,k,p,b,schatten=0 if fern else schatten)
def wolke(N,x,y,q): return N().fl('qualm',f'{x-q},{y+q*.2:.0f} {x-q*.7:.0f},{y-q*.7:.0f} {x},{y-q} {x+q*.8:.0f},{y-q*.6:.0f} {x+q},{y+q*.1:.0f} {x+q*.6:.0f},{y+q*.8:.0f} {x-q*.4:.0f},{y+q*.8:.0f}',2.4).l(f'{x-q*.3:.0f},{y-q*.4:.0f} {x+q*.3:.0f},{y-q*.4:.0f} {x+q*.45:.0f},{y+q*.1:.0f}',1.6)
def mofakopf(N):
    """Kopf mit viel zu grossem Helm, fuer Seite und vorn"""
    k=N(); h=N()
    k.fl('haut','-30,40! -34,80 -28,112! 34,112! 40,84 34,40!').f('haut_s','-32,66! 0,90 36,62! 38,100 0,108 -30,98!')
    # Haare schauen unter dem Helm hervor, das Polster umschliesst den Kopf
    k.fl('haar','-68,6! -76,44 -68,88! -58,72 -46,96! -38,60! 40,60! 50,98! 60,74 72,90! 78,44 70,6!',2.4).ls(['-62,40 -60,56 -64,70','62,42 60,58 66,72','-50,50 -48,72','50,52 50,74'],1.6)
    k.f('dunkel','-70,-70! 74,-70! 80,0 70,38 60,52! -56,50! -68,34 -76,0!')
    k.fl('haut','-54,-56! -58,-6 -55,26 -46,52 -28,72 -6,82 14,80 36,66 51,42 57,10 56,-56!').sch('haut_s',('57,10 51,42 36,66 14,80 -6,82 -28,72',9))
    A,M=gesicht('fahrer',N,dict(augen=((-30,0,14,12),(15,-1,15,12.5)),lid=.32,blick=(-3,1),braue=((-23,-27),5),mund=(-10,48,22),ruhe='lachen',luecke=False))
    n=nase(N(),-11,26,10,20)
    k.roh(A+str(n)+M).f('haar','-54,-58! 56,-58! 50,-20! 38,-10 24,-27! 14,-4 0,-25! -14,-3 -26,-25! -38,-9 -50,-20!').l('56,-34 50,-20! 38,-10 24,-27! 14,-4 0,-25! -14,-3 -26,-25! -38,-9 -50,-20! -54,-34',2)
    for x,y in((-42,24),(-36,30),(-44,33),(34,26),(40,32),(30,34)): k.k('haut_s',x,y,2,0)
    # Offener Helm: Schale rund um den Kopf, Wangenteile ueber den Ohren, Gummikante an der Oeffnung; sitzt leicht schief
    D=lambda v:gedreht(v,5,(0,-30))
    oeffnung='-49,48! -56,22 -58,-8 -55,-34! -30,-45 0,-48 30,-45 55,-34! 57,-8 54,22 46,48!'
    h.fl('helm',D('-58,58! -76,36 -87,-4 -86,-50 -70,-94 -38,-122 2,-131 44,-123 76,-95 91,-50 91,-4 80,38 58,60! 46,48! 54,22 57,-8 55,-34! 30,-45 0,-48 -30,-45 -55,-34! -58,-8 -56,22 -49,48!'))
    h.sch('helm_s',(D('44,-123 76,-95 91,-50 91,-4 80,38 58,59'),15)).f('helm_s',D('-83,14! -76,36 -58,57! -50,47! -53,36 -62,28!'))
    h.fl('flicken',D('-31,-124! -6,-131 22,-130! 27,-100 24,-47! 0,-48 -21,-47! -34,-84!'),2.2).f('flicken_s',D('12,-129! 21,-129! 26,-100 23,-48! 13,-48! 17,-90!'))
    h.l(D(oeffnung),9.5).s('kunst_h',[D(oeffnung)],5)
    # Schirm, Druckknoepfe, Kratzer, Kinnriemen
    h.fl('kunst',D('55,-34! 30,-45 0,-48 -30,-45 -55,-34! -76,-28 -86,-16! -90,-34 -66,-56! -34,-67 0,-70 34,-67 60,-54!'),2.6).f('kunst_h',D('-74,-43! -34,-60 0,-63 32,-60! 0,-58 -34,-55 -66,-42!'))
    for x,y in((-46,-68),(0,-77),(45,-67)): h.k('chrom',*[(q[0],q[1]) for q in pts(D(f'{x},{y}'))][0],4,1.6)
    h.ls([D('-66,-72 -58,-86 -46,-96'),D('-72,-58 -66,-66'),D('58,-20 66,-6 64,6'),D('70,-34 76,-22')],1.6)
    h.l(D('-53,46 -40,74 -6,90 28,78 50,46'),6).s('kunst_h',[D('-53,46 -40,74 -6,90 28,78 50,46')],2.8).fl('chrom',D('-46,60! -36,54! -28,70! -38,77!'),1.8)
    return g('fahrer-kopf',0,90,str(k)+g('fahrer-helm',0,-20,str(h)))
def mofafahrer():
    """Schmaler Junge auf uraltem Mofa: viel zu grosser Helm, Lenker bis ueber den Kopf, hinten ein Huhn im Korb, ebenfalls mit Helm"""
    pal=toene(dict(WAGEN,lack='#C9B98A',lack_h='#E4D9B4',rost='#8E4A28',band='#8D939B',qualm='#6F7678',korb='#A9743C',huhn='#EFE8DA',kamm='#D2303F',schnabel='#E8962B',haut='#4FA7A6',haar='#C8502C',jacke='#4A6A8C',shirt='#E9E4D8',hose='#34373F',schuh='#F0ECE2',sohle='#B9B2A2',helm='#E9B628',iris='#5A3A22',flicken='#8300E9'),lack=.72,haut=.76,haar=.74,jacke=.74,hose=.72,schuh=.84,helm=.78,flicken=.72,kunst=.75,korb=.72,huhn=.82,qualm=.8); N=lambda:Teil(pal)
    G=(322,196); a,l,gr,r=mofa(N,G,'298,410 316,372 352,330 350,262 322,196')
    # Huhn im Korb
    hu=N().fl('huhn','716,404! 706,372 716,340 730,322! 762,318! 776,352 806,356 834,336! 838,366 826,404!').sch('huhn_s',('834,338 838,366 826,402',9)).ls(['760,372 776,386 798,380','772,362 790,372 810,364'],1.8)
    hk=N().fl('huhn','722,344! 716,316 720,294 738,284 758,290 766,312 766,346!').fl('schnabel','720,304! 698,312 696,318! 720,322!',2.2).l('700,315 718,314',1.5).fl('kamm','714,322! 706,334 712,346 722,338 724,322!',2).k('weiss',732,306,7,1.8).k('linie',730,307,3,0)
    hk.fl('kamm','722,268! 716,250 724,240 734,250! 736,232 748,230 752,248! 762,240 770,250 764,272!',2.2).fl('helm','712,298! 712,274 732,258 758,264 772,288 770,306! 744,294!',2.6).sch('helm_s',('758,264 772,288 770,304',7)).fl('gold','732,258! 744,259! 750,296! 740,293!',1.6).l('764,302 754,332 730,336',3)
    korb=N().fl('korb','700,384! 844,380! 832,444! 714,446!',3).sch('korb_s',('844,382 832,444',12)).ls(['705,404 840,400','709,424 836,421'],2.2).ls([f'{x},385 {x+2+(772-x)*.12:.0f},444' for x in(722,746,770,794,820)],1.8).fl('korb','694,376! 850,370! 850,388! 696,394!',2.8)
    huhn=g('huhn',772,400,str(hu)+g('huhn-kopf',744,344,str(hk)))
    fern=str(bein(N,'hose','schuh_s','590,424 480,436 436,452 428,484 446,540 474,600',(58,52,40),True))+str(schlauch(N(),'jacke_s','540,262 450,250 366,190',(46,40,32),schatten=0))+g('mofa-fern',0,0,str(faust(N(),346,190,'haut_s')))
    rumpf=N().fl('jacke','520,232! 500,262 498,320 506,380 512,430! 640,434! 648,380 640,310 616,256 588,230!').sch('jacke_s',('640,432 648,380 640,310 616,256 590,232',14)).fl('shirt','520,232! 502,262 500,320 508,380 513,430! 530,430! 526,370 526,300 540,236!',2.4).ls(['640,416 580,420 514,416','598,300 600,360 594,410'],1.8)
    rumpf.fl('flicken','570,286! 620,282! 624,330! 574,334!',2.2).s('weiss',['584,308 596,320 612,296'],4)
    bn=str(bein(N,'hose','schuh','596,428 484,442 434,460 424,494 446,556 486,622',(66,58,42)).ls(['470,470 486,482 490,496','540,440 556,452'],1.7))
    arm_=N(); schlauch(arm_,'jacke','560,268 500,290 462,288 430,264 358,206',(52,46,36)).ls(['474,262 466,280 470,300','500,268 494,284'],1.7); faust(arm_,*G); arm_.fl('jacke_s','352,176! 366,184! 356,226! 340,222!',2.4)
    kopf=mofakopf(N)
    kragen=N().fl('jacke','522,226! 536,248 560,258 588,246 602,220! 622,232 624,256! 596,276 566,280! 560,270! 546,280 520,262 510,240!',2.6).l('566,280 562,262 566,256',2)
    qualm=''.join(g(f'qualm-{i}',x,y,str(wolke(N,x,y,q))) for i,(x,y,q) in enumerate(((772,632,14),(804,618,20),(846,596,26)),1))
    return pal,wer('fahrer',qualm)+g('aufbau',430,600,wer('fahrer',fern)+wer('leer',str(N().l('470,610 520,694! 552,694',10).s('chrom',['470,610 520,694! 552,694'],5)))+str(a)+str(l)+setze(huhn+str(korb),26,0)+wer('fahrer',g('fahrer',590,430,str(rumpf)+kopfteil(setze(kopf,560,150))+str(kragen))+bn)+str(gr)+wer('fahrer',g('fahrer-arm',560,268,str(arm_)))+lichter(((240,418,'licht'),(724,568,'rueck')),.7)),r,''
# ================================================================ Zweier-Gang auf Stehrollern: Raeder nebeneinander auf einer Achse
def stehroller(N,x,r,griff):
    """Rad bei x mit Halbmesser r, Trittbrett in Nabenhoehe darueber, Lenkstange bis griff"""
    import math
    y=696-r; t=N(); reifen=lambda x,y:str(N().k('reifen',x,y,r,KW).k('reifen_h',x,y,r*.88,0).k('reifen',x,y,r*.8,0).k('dunkel',x,y,r*.68,2))
    o=reifen(x+r*.3,y-r*.07)+str(N().l(f'{x},{y} {x+r*.3:.0f},{y-r*.07:.0f}',12))+reifen(x,y) # das zweite Rad schaut hinter dem ersten hervor
    s=N().k('gold',x,y,r*.68,2.6).k('dunkel',x,y,r*.52,2)
    for i in range(3): a=math.tau*i/3; s.l(f'{x},{y} {x+r*.6*math.cos(a):.1f},{y+r*.6*math.sin(a):.1f}',r*.2+4).s('gold',[f'{x},{y} {x+r*.6*math.cos(a):.1f},{y+r*.6*math.sin(a):.1f}'],r*.2)
    s.k('gold',x,y,r*.2,2.4)
    o=o+g('rad-vorn',x,y,str(s)); b=y-r-8 # Oberkante des Trittbretts
    t.l(f'{x-r*.72:.0f},{b+10} {x-r*.95:.0f},{b-60} {griff[0]+8},{griff[1]+6}',15).s('chrom',[f'{x-r*.72:.0f},{b+10} {x-r*.95:.0f},{b-60} {griff[0]+8},{griff[1]+6}'],9.5)
    k=r*.86
    blech=N().fl('kunst',f'{x-r*1.1:.0f},{y-r*.1:.0f}! {x-k:.0f},{y-r*.72:.0f} {x-r*.4:.0f},{b+4:.0f} {x},{b} {x+r*.4:.0f},{b+4:.0f} {x+k:.0f},{y-r*.72:.0f} {x+r*1.1:.0f},{y-r*.1:.0f}! {x+r*.92:.0f},{y-r*.1:.0f}! {x+r*.7:.0f},{y-r*.58:.0f} {x},{y-r*.9:.0f} {x-r*.7:.0f},{y-r*.58:.0f} {x-r*.92:.0f},{y-r*.1:.0f}!',2.8)
    blech.fl('kunst_h',f'{x-r*1.05:.0f},{b-8}! {x+r*1.05:.0f},{b-8}! {x+r*1.0:.0f},{b+7}! {x-r*1.0:.0f},{b+7}!',2.8).k('licht',x-r*.98,y-r*.36,6,2)
    gr=N().k('kunst',*griff,12,2.6).k('kunst_h',*griff,5.5,0)
    return t,blech,gr,o,b-8
def riese_pal(): return toene(dict(WAGEN,haut='#7F88CC',haar='#2B2A3C',weste='#3A3F48',shirt='#E42441',streif='#F1EEE6',hose='#6E5B3A',schuh='#8B4A2B',sohle='#2A2528',helm='#E9B628',punkt='#8300E9',iris='#C98A2B',zahn='#F4EDD8',flicken='#E9B628',niete='#C9CDD3'),haut=.76,weste=.7,shirt=.72,hose=.72,schuh=.72,helm=.78,kunst=.75,zahn=.8)
def riesenkopf(N):
    k=N()
    # Kopf: breiter Unterkiefer, zwei Hauer, winziger Helm mit Punkten
    k.fl('haut','-58,20! -70,80 -60,120! 78,120! 90,80 70,20!',0)
    for x,q in((-66,-1),(74,1)): k.fl('haut',f'{x},-26! {x+q*40},-52 {x+q*62},-46! {x+q*46},-14 {x+q*18},8 {x-q*4},12!').l(f'{x+q*8},-14 {x+q*34},-34',1.8)
    k.fl('haut','-52,-66! -66,-30 -72,10 -86,44 -84,82 -56,106 -4,116 48,108 84,82 88,42 76,8 70,-30 56,-66! 0,-84').sch('haut_s',('76,8 88,42 84,82 48,108 -4,116 -56,106',12)).l('-40,92 0,100 44,90',2)
    A,M=gesicht('fahrer',N,dict(augen=((-32,-10,14,10),(18,-11,15,10.5)),lid=.4,blick=(-3,1),braue=((-28,-30),11),brauenfarbe='haar',mund=(-4,54,44),ruhe='zu'))
    n=nase(N(),-10,20,19,24); z=N()
    for x in(-38,30): z.fl('zahn',f'{x-9},62! {x-4},44 {x+1},32! {x+7},46 {x+10},62! {x},67',2.2).f('zahn_s',f'{x+2},38! {x+6},48 {x+8},61! {x+3},63')
    k.roh(A+str(n)+M+str(z)); h=N()
    h.l('-42,-78 -56,-20 -64,40 -50,98 -4,118 44,100 70,40 60,-20 48,-78',5).s('kunst_h',['-42,-78 -56,-20 -64,40 -50,98 -4,118 44,100 70,40 60,-20 48,-78'],2.2).fl('helm','-48,-72! -46,-104 -22,-128 6,-132 34,-124 54,-100 54,-70! 30,-80 0,-83 -26,-80!').sch('helm_s',('34,-124 54,-100 54,-72',10))
    for x,y in((-26,-100),(2,-112),(28,-98),(0,-92)): h.k('punkt',x,y,5.5,1.5)
    return g('fahrer-kopf',0,90,str(k)+g('fahrer-helm',0,-80,str(h)))
def rollerriese():
    """Viel zu grosser Kerl auf viel zu kleinem Stehroller, auf dem Kopf ein Kinderhelm"""
    pal=riese_pal(); N=lambda:Teil(pal)
    G=(262,196); stange,blech,gr,r,b=stehroller(N,400,62,G)
    def stiefel(x,f): return N().fl(f,f'{x-34},{b-52}! {x-44},{b-34} {x-84},{b-26} {x-96},{b-8} {x-94},{b}! {x+38},{b}! {x+40},{b-28} {x+34},{b-52}!',3).fl('sohle',f'{x-96},{b-8}! {x+39},{b-8}! {x+39},{b+3}! {x-95},{b+3}!',2).ls([f'{x-44},{b-36} {x-28},{b-28}',f'{x-58},{b-31} {x-44},{b-22}'],1.8)
    fern=str(stiefel(372,'schuh_s'))+str(schlauch(N(),'hose_s','470,250 400,330 366,420 368,520',(170,130,84),schatten=0))+str(schlauch(N(),'haut_s','400,-10 330,90 312,150 296,180',(120,100,76),schatten=0))+str(faust(N(),294,184,'haut_s',1.6))
    nah=str(stiefel(446,'schuh'))+str(schlauch(N(),'hose','520,250 440,340 426,430 444,522',(200,150,96),schatten=14).ls(['380,400 410,412 430,406','470,300 500,330 504,360','410,490 440,496 470,490'],2))
    k=N(); ru=N()
    ru.fl('haut','330,190! 300,230 306,280 350,316 440,330 540,320 610,286 626,230! 600,180 480,170!').sch('haut_s',('624,240 610,286 540,320 440,330 350,316',14)).l('368,268 376,276 372,286',2.2) # Bauch
    ru.fl('shirt','372,-116! 318,-60 292,20 288,110 300,212! 380,238 500,240 628,222! 650,120 648,10 612,-80 540,-124!').sch('shirt_s',('628,220 650,120 648,10 612,-80',16))
    for y in(-30,40,110,176): ru.s('streif',[f'{306-y*.1:.0f},{y} 400,{y+18} 500,{y+18}'],13)
    ru.fl('weste','470,-126! 446,-40 440,80 452,236! 540,244 634,226! 658,120 656,0 616,-88 548,-130!').sch('weste_s',('634,224 658,120 656,0 616,-88',20)).ls(['462,-60 456,60 466,232'],2)
    for x,y in((474,-90),(464,-50),(460,-10),(458,30),(460,70),(464,110)): ru.k('niete',x,y,5,1.6)
    ar=N(); schlauch(ar,'haut','540,-20 500,90 470,150 410,186 292,200',(170,128,84),schatten=14).ls(['470,60 450,90 452,120','500,150 486,170 462,180'],2.2)
    ar.fl('weste','470,-72! 520,-116 590,-92 626,-30! 600,30 540,50 480,20!',3).sch('weste_s',('624,-26 600,30 540,50 482,20',12)).ls(['520,40 528,20','560,40 562,20'],1.8)
    ar.fl('dunkel','322,150! 346,146! 356,240! 330,244!',2.4)
    for y in(164,186,208,230): ar.k('niete',338+(y-164)*.1,y,5,1.6)
    faust(ar,*G,'haut',1.75)
    kopf=riesenkopf(N)
    return pal,g('aufbau',400,634,wer('fahrer',fern)+str(stange)+str(blech)+str(gr)+wer('fahrer',nah+g('fahrer',480,250,str(ru)+kopfteil(setze(kopf,420,-190))+str(gr)+g('fahrer-arm',540,-20,str(ar))))+lichter(((334,612,'licht'),),.5)),r,''
def winzling_pal(): return toene(dict(WAGEN,haut='#C25C86',haar='#23857A',jacke='#C4921F',hose='#2C2F4C',schuh='#B52A3B',sohle='#2A2528',schal='#6D12BE',iris='#D9A32B',brille='#4A382E',glas='#D8D2BC',zahn='#E6D9B0',flicken='#7A2A38',ring='#D9A32B',naht='#E6D9B0'),haut=.68,haar=.62,jacke=.66,hose=.62,schuh=.62,schal=.6,kunst=.7,zahn=.72)
def straehne(N,p,b,w=2.2): return str(zotte(N(),'haar',p,b,w))
def ohr_zerfetzt(N,r=1):
    """langes Ohr mit Kerben und Ringen; r=-1 fuer die andere Seite"""
    q=lambda p:[(x*r,y,e) for x,y,e in pts(p)]
    t=N().fl('haut',q('48,-16! 78,-44 106,-56! 110,-42! 126,-58 158,-70 196,-68! 176,-50! 178,-40! 164,-38 142,-10! 132,-16! 112,8 84,20 52,26!')).f('haut_s',q('54,18! 86,14 112,2 130,-16! 114,6 84,20 53,25!')).f('haut_s',q('70,-6! 98,-30 140,-46 172,-56! 142,-34 108,-12 78,4!')).ls([q('68,-8 98,-32 140,-48 168,-56'),q('84,2 96,-6 104,-14')],1.8)
    for x,y in((148,-14),(134,-3)): t.roh(f'<circle fill="none" stroke="{t.pal["linie"]}" stroke-width="6.4" cx="{x*r}" cy="{y}" r="7"/><circle data-farbe="ring" fill="none" stroke="{t.pal["ring"]}" stroke-width="3" cx="{x*r}" cy="{y}" r="7"/>')
    return str(t)
def winzlingkopf(N,vorn=False):
    """Schmales, zerzaustes Gesicht mit gesprungener Schweisserbrille; vorn: auch das zweite Ohr ist zu sehen"""
    k=N(); pal=k.pal
    # verfilzte Straehnen, vom Fahrtwind nach hinten gerissen, jede anders lang
    hh=''.join(straehne(N,p,b) for p,b in(('6,-62 70,-104 128,-98 184,-128',22),('20,-40 84,-52 130,-30 196,-44',24),('10,-20 66,-14 108,14 150,8',20),('-6,-66 40,-112 92,-128 128,-160',20),('16,-50 84,-82 150,-70 226,-92',26),('14,-30 74,-34 126,-4 178,-14',22),('0,-56 60,-84 108,-78 160,-104',22)))
    k.roh(g('ohr-hinten',58,0,ohr_zerfetzt(N)))
    k.fl('haut','-58,-36! -70,-8 -64,14 -66,28 -54,46 -40,70 -22,88 -4,94 16,88 40,66 56,44 62,22 69,-4 62,-36! 0,-66').sch('haut_s',('69,-4 62,22 56,44 40,66 16,88 -4,94 -22,88',13)).f('haut_s','-63,16! -50,26 -40,44! -36,60 -40,69! -54,46 -65,28!')
    # Augenringe, Narbe, Schrammen
    k.f('haut_s','-56,-6! -52,20 -36,30 -16,26 -6,8! -28,4!').f('haut_s','0,8! 8,28 28,34 48,24 54,-4! 24,4!').ls(['44,34 50,44 48,56','40,42 53,40','42,50 52,49','-54,34 -46,38','-50,42 -43,45'],1.6)
    A,M=gesicht('fahrer',N,dict(augen=((-31,-6,16,15),(20,-7,23,23)),lid=.16,blick=(-3,1),braue=((-32,-42),7),brauenfarbe='haar_s',mund=(-6,50,35),ruhe='lachen',luecke=True))
    n=N().fl('haut','-4,2! -14,14 -26,26 -28,34 -18,37 -6,36 4,30 5,20!',0).f('haut_s','-24,34! -14,31 2,31! -6,37 -18,38').l('-6,2 -13,14! -12,17 -26,27 -28,34 -19,37 -8,36 3,31 5,23',2.3).ls(['-15,20 -10,22'],1.5)
    k.roh(A)
    # Brille: zwei ungleiche, verbogene Fassungen, rechts mit Sprung, links mit Klebeband
    links='-53,-8 -47,-25 -30,-30 -13,-23 -8,-6 -14,12 -31,17 -48,10'; rechts_='-7,-9 0,-29 19,-37 40,-30 49,-8 41,14 21,22 0,14'
    d=''.join(kurve(q,True) for q in(links,rechts_))
    k.l('48,-10 66,-20',11).s('brille',['49,-10 66,-20'],6).l('-51,-10 -64,-18',10).s('brille',['-52,-10 -63,-17'],5).roh(f'<path fill="none" stroke="{pal["linie"]}" stroke-width="11" d="{d}"/><path data-farbe="brille" fill="none" stroke="{pal["brille"]}" stroke-width="6" d="{d}"/>')
    k.s('glas',['-46,-18 -38,-25 -30,-27','6,-26 16,-33 26,-33'],2).l('45,-22 33,-14 37,-6 25,2! 33,-14 26,-22! 37,-6 45,0',1.5).fl('glas','-15,-16! -1,-20! 1,-4! -13,-1!',2)
    k.roh(str(n)+M)
    for x,y,u in((-33,46,1),(19,43,1)): k.fl('zahn',f'{x-5},{y+9}! {x-2},{y-3} {x+2},{y-12}! {x+6},{y-1} {x+7},{y+8}! {x},{y+12}',2)
    # Pony: schiefe Zacken ins Gesicht, oben verfilzt
    k.fl('haar','-64,-12! -74,-40 -66,-66 -44,-86! -52,-100 -46,-112! -28,-98! -20,-108 -4,-112! 4,-98! 22,-108 40,-102! 40,-92! 60,-78 72,-52 72,-18! 60,-40 50,-46! 46,-30! 34,-50 18,-54! 12,-30 2,-22! 2,-42 -8,-54! -20,-40 -34,-34! -30,-46 -34,-56! -50,-44 -58,-28!')
    k.f('haar_s','44,-88! 60,-76 71,-52 71,-20! 60,-42 50,-47! 46,-32! 36,-50 20,-55! 44,-62!').ls(['-52,-50 -48,-70 -34,-88','-30,-58 -26,-78 -14,-96','-6,-58 2,-76 6,-94','20,-58 28,-74 26,-92','42,-54 50,-66','-62,-34 -62,-48 -56,-60'],1.7)
    if vorn: k.o.insert(0,g('ohr-hinten',-58,0,ohr_zerfetzt(N,-1)))
    return g('fahrer-kopf',30,60,g('haare',30,-40,hh)+str(k))
def rollerwinzling():
    """Viel zu kleine Frau: haengt oben am Lenker und weht hinterher"""
    pal=winzling_pal(); N=lambda:Teil(pal)
    G=(262,132); stange,blech,gr,r,b=stehroller(N,400,96,G)
    def stiefel(x,y,w,f):
        t=N().fl(f,'-16,-17! -4,-21 8,-17 24,-20! 36,-17 42,2 48,24 46,36 30,38! 20,24 4,21 -14,20!',2.8).f(f if f.endswith('_s') else f+'_s','-14,8! 4,12 22,14 32,28! 44,30! 45,36 30,37! 20,24 4,21 -13,19!')
        t.fl('sohle','33,-20! 45,-19! 47,-10! 51,-9! 50,0! 55,2! 54,12! 58,14! 57,27! 60,29! 57,40! 45,40! 47,24 41,2!',2.2).ls(['-2,-19 0,20','6,-12 14,-4','5,-3 14,5','6,6 15,12'],1.7).s('naht',['6,-12 14,-4','5,-3 14,5'],1.6)
        return f'<g transform="translate({x} {y}) rotate({w})">{t.l("-6,-14 -20,-26 -34,-20 -42,-30",2.2)}</g>'
    b1=g('bein-1',510,152,str(schlauch(N(),'hose_s','510,152 566,186 640,170',(44,40,34),schatten=0))+stiefel(646,168,-10,'schuh_s'))
    h2=schlauch(N(),'hose','512,138 570,108 640,122',(50,44,36),schatten=9)
    h2.fl('haut_s','556,100! 566,94 580,97 590,102! 586,112 592,118! 576,124 562,120! 564,110!',2.2).s('naht',['560,104 574,107 588,106','563,113 576,115 588,113'],2).ls(['534,120 540,130 538,140','606,108 604,118'],1.6)
    b2=g('bein-2',512,136,str(h2)+stiefel(646,124,12,'schuh'))
    k_=N().fl('jacke','392,100! 440,92 500,104 532,118! 528,128! 546,134! 534,144! 548,156! 532,160! 536,178! 516,172! 500,184! 484,174! 430,172 396,162!').sch('jacke_s',('516,172 484,174 430,172 396,162',16)).ls(['520,122 514,146 512,170','450,96 446,112','470,150 482,156 490,152','500,112 494,124'],1.7)
    k_.fl('flicken','456,116! 490,120! 486,150! 454,146!',2.2).ls(['452,124 460,125','451,136 459,137','484,130 494,131','483,142 492,143','466,113 465,121','478,114 477,122','464,143 463,151','476,145 475,153'],1.8)
    for x,y in((408,108),(422,105),(436,103)): k_.fl('chrom',f'{x-6},{y+3}! {x},{y-10}! {x+6},{y+2}!',1.8) # Nieten auf der Schulter
    fern=str(schlauch(N(),'jacke_s','414,118 350,120 298,122',(40,36,30),schatten=0))+str(faust(N(),288,124,'haut_s',.86))
    schal=g('schal',404,112,str(N().fl('schal','396,92! 440,74 486,88 530,58 592,44! 576,60! 618,64! 590,76! 606,92! 574,88! 580,108! 544,98 500,124 444,112 398,126!',2.8).f('schal_s','400,116! 444,100 498,112 544,88 572,90! 578,106! 544,98 500,124 444,112 399,125!').f('dunkel','520,82! 532,76 540,80! 532,88 524,90!').ls(['560,64 552,82','440,82 470,96 500,98','412,96 422,106'],1.7)))
    ar=N(); schlauch(ar,'jacke','420,140 350,142 296,134',(46,40,36),schatten=9).ls(['352,128 346,140','378,126 384,136 380,148'],1.6); faust(ar,*G,'haut',.95)
    ar.fl('jacke_s','292,112! 306,114! 312,122! 304,128! 314,136! 303,142! 308,154! 290,154!',2.2).fl('kunst','279,113! 291,112! 291,154! 278,151!',2.2)
    for y in(121,133,145): ar.fl('chrom',f'280,{y-4}! 273,{y}! 280,{y+4}!',1.6)
    kopf=winzlingkopf(N)
    return pal,g('aufbau',400,600,str(stange)+str(blech)+str(gr)+wer('fahrer',g('fahrer',262,130,fern+b1+b2+str(k_)+schal+kopfteil(setze(kopf,396,40,.92))+g('fahrer-arm',262,130,str(ar))))+lichter(((306,566,'licht'),),.5)),r,''
AUTOS=dict(rollerriese=(rollerriese,'170 -350 540 1070'),rollerwinzling=(rollerwinzling,'210 -130 520 850'),mofafahrer=(mofafahrer,'120 -30 800 750'),kompaktwagen=(kompakt,'40 -20 1490 740'),limousine=(limousine,'20 90 1670 630'))
def bau(name):
    fn,box=AUTOS[name]; pal,aufbau,raeder,kasten=fn()
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{box}" data-figur="{name}" stroke-linejoin="round" stroke-linecap="round"><g data-teil="figur">{kasten}{raeder}{aufbau}</g></svg>'
if __name__=='__main__':
    ziel=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../shared/brand/figuren/autoprolls')
    import autoprolls_ansichten as V
    for n in AUTOS:
        open(f'{ziel}/{n}.svg','w').write(bau(n))
        for a in V.ANSICHTEN: open(f'{ziel}/{n}_{a}.svg','w').write(V.bau(n,a))
        print(n)
