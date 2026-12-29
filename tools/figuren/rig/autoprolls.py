"""Autoprolls: Wagen von der Seite mit Insassen, die nur im Auto vorkommen (Kopf, Schultern, Arm auf der Tuer).
Gleiche Zeichenhilfen, Strichstaerken und Schattentoene wie die Figuren. Wagentypen frei nachempfunden, ohne Markenzeichen.
Bewegliche Teile: Gruppen mit data-teil und Drehpunkt (data-px, data-py). Augen und Mund haben schaltbare Zustaende (data-zustand).
Reihenfolge: Innenraum, Insassen, Karosserie mit ausgesparten Fenstern, Arm. Standlinie 700, Fahrtrichtung links."""
import sys
from form import Teil,pts,kurve,bogen,dunkler,sichel
from figuren import ALLG
KW=4.2 # Kontur der Karosserie
def g(teil,x,y,inh): return f'<g data-teil="{teil}" data-px="{x}" data-py="{y}">{inh}</g>'
def zustand(n,inh,an=False): return f'<g data-zustand="{n}"'+('' if an else ' display="none"')+f'>{inh}</g>'
def toene(p,**k):
    p={**ALLG,**p}
    for n,v in k.items(): p[n+'_s']=dunkler(p[n],v)
    return p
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
def karosserie(t,aussen,fenster,farbe='lack'):
    d=kurve(aussen,True)+''.join(kurve(f,True) for f in fenster)
    # alles bis umriss() bleibt innerhalb der Karosserie, Fenster und Radlaeufe bleiben frei
    return t.roh(f'<clipPath id="karosserie-{farbe}-{len(aussen)}-{int(aussen[0][0])}"><path clip-rule="evenodd" d="{d}"/></clipPath><g clip-path="url(#karosserie-{farbe}-{len(aussen)}-{int(aussen[0][0])})"><path data-farbe="{farbe}" fill="{t.pal[farbe]}" fill-rule="evenodd" d="{d}"/>')
def innenraum(inh):
    """Insassen enden unterhalb der Fensterkante, sonst scheinen sie in den Radlaeufen durch"""
    return f'<clipPath id="innenraum"><path d="M400 0H1500V440H400Z"/></clipPath><g clip-path="url(#innenraum)">{inh}</g>'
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
WAGEN={'dunkel':'#202428','reifen':'#1D1F24','reifen_h':'#34373E','dichtung':'#24272C','innen':'#1C2B2C','sitz':'#38474A','kunst':'#33373D','kunst_h':'#4A4F57','licht':'#F2DFA0','blinker':'#E8812B','rueck':'#C22A35','chrom':'#B9C0C4','weiss':'#FFFFFF','mund':'#4A1A20','zunge':'#C9504A','glas':'#4B6A6C','gold':'#E9B628'}

# ================================================================ 1 Kompaktwagen: kantig, tief, goldene Felgen, Dachspoiler
def kompakt():
    pal=toene(dict(WAGEN,lack='#6A2BA8',lack_h='#8A4FC4'),lack=.72,kunst=.75); N=lambda:Teil(pal); U=648
    aussen=pts('98,640! 82,612 80,556 90,534! 92,480 104,440! 190,412 320,392 454,382! 520,292 584,196 640,142! 700,124 900,115 1100,117 1240,128! 1300,140! 1362,236 1418,372! 1446,410 1454,520! 1474,534 1478,596 1464,640!')+radlauf(1222,594,116,U)+radlauf(318,594,116,U)
    F=[pts('520,378! 594,268 664,168! 770,155 874,151! 876,378!'),pts('914,378! 912,151! 1060,151 1186,158! 1232,176 1246,216! 1262,378!')]
    hinten=N().f('innen','480,390! 640,140! 1250,130! 1400,390!')
    sitz(hinten,800,372); sitz(hinten,1150,372)
    lenk=N().l('604,372 612,330 632,300',11).s('kunst_h',['604,372 612,330 632,300'],5)
    insassen=g('fahrer',752,400,setze(kevin(),742,268))+str(lenk)+g('mitfahrer',1078,400,setze(brocken(),1074,262))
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
    # Heckscheibenspoiler, Auspuff, Rostansatz
    t.fl('kunst','1226,130! 1290,118 1352,122! 1364,136! 1330,148 1296,148!',3).l('1250,134 1300,130 1348,132',1.6)
    t.fl('chrom','1396,634! 1484,630! 1488,658! 1396,658!',2.8).k('dunkel',1486,644,7,2.4,14)
    # Aussenspiegel, Antenne
    vorn=N().fl('lack','486,356! 500,326 540,322 566,334! 566,372 530,384 498,380!',3.2).sch('lack_s',('566,336 566,372 530,384 498,380',8)).l('554,334 554,374',2)
    a=Teil(toene(dict(WAGEN,haut=BRAUN),haut=.78)); arm(a,744,384).fl('gold','722,366! 736,364! 736,402! 722,402!',2.2)
    antenne=g('antenne',700,124,str(N().l('704,124 740,60 786,14',4).k('gold',787,12,6,2)))
    return pal,g('aufbau',770,600,antenne+str(hinten)+innenraum(insassen)+str(t)+g('fahrer-arm',842,384,str(a))+str(vorn)),r,str(N().k('dunkel',318,585,112,0).k('dunkel',1222,585,112,0))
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
    pal=toene(dict(WAGEN,lack='#17615F',lack_h='#2F8480',grund='#8B8E8C',rost='#8E4A28',fuchs='#C9702F',creme='#F0E6CF',filz='#E42441',dackel='#7A4A2B'),lack=.7,grund=.76,kunst=.75,fuchs=.74,dackel=.74); N=lambda:Teil(pal); U=652
    aussen=pts('74,640! 60,616 58,566 70,546! 66,500 76,456! 180,430 340,408 520,396! 590,300 660,206 712,162! 780,144 900,137 1010,139 1096,152! 1180,220 1262,318 1330,384! 1460,384 1584,394! 1604,430 1606,530! 1626,546 1628,602 1612,642!')+radlauf(1330,598,114,U)+radlauf(320,598,114,U)
    F=[pts('588,392! 662,286 730,188! 820,172 916,168! 918,392!'),pts('954,392! 952,168! 1020,168 1084,180! 1160,250 1226,336! 1238,372 1226,392!')]
    hinten=N().f('innen','560,400! 712,160! 1096,150! 1320,400!'); sitz(hinten,858,386); sitz(hinten,1106,400)
    lenk=N().l('650,388 656,350 674,322',11).s('kunst_h',['650,388 656,350 674,322'],5)
    dackel=N().fl('dackel','1150,396! 1152,368 1170,358 1206,362 1218,396!',2.4)
    dk=N().fl('dackel','1130,352! 1138,340 1154,336 1162,324 1180,322 1192,336 1190,356 1174,366 1150,364 1134,362!',2.4).fl('dackel_s','1178,328! 1194,332 1200,352 1192,368 1182,360 1178,344!',2).k('linie',1132,354,4,0).k('linie',1160,341,2.4,0)
    insassen=g('fahrer',800,420,setze(manni(),790,280))+str(lenk)+g('mitfahrer',1046,420,setze(chantal(),1042,284))+str(dackel)+g('wackeldackel',1184,362,str(dk))
    r=rad('rad-vorn',N,320,598,102,'chrom',7)+rad('rad-hinten',N,1330,598,102,'chrom',7)
    t=karosserie(N(),aussen,F)
    t.f('lack_s','66,566! 190,530 420,548 700,572 1180,566 1330,476 1606,540! 1612,642! 1450,652! 1440,570 1392,506 1330,486 1268,506 1222,570 1212,652! 440,652! 430,570 382,506 320,486 258,506 210,570 200,652! 74,640!')
    # vorderer Kotfluegel aus der Grundierung
    t.fl('grund','76,456! 180,430 340,408 520,396! 556,398! 548,470 552,560 562,652! 440,652! 430,570 382,502 320,484 258,502 210,570 202,560! 68,546! 66,500',0).f('grund_s','68,546! 204,556! 214,560 260,504 320,486 382,504 430,570 440,652! 562,652! 554,572! 470,560 440,540 392,480 320,462 250,480 200,524!')
    t.f('lack_h','560,404! 900,402 1330,398 1580,406! 1584,416! 1330,412 900,416 560,416!').f('lack_h','734,166! 900,150 1080,158! 1086,166! 900,158!')
    t.f('rost','1452,652! 1442,590 1430,552! 1452,560 1470,584 1486,590 1490,616 1510,626 1514,650!').l('1430,552 1452,560 1470,584 1486,590 1490,616 1510,626 1514,650',1.8)
    t.s('lack_h',['600,540 680,552 760,548','640,560 720,566','1110,540 1150,528'],3).s('grund_s',['230,452 300,440','250,462 330,448'],3)
    umriss(t,aussen,F)
    t.fl('kunst','74,642! 60,616 58,566 70,546! 140,550 206,560! 200,604 202,652!',3).fl('kunst','1604,532! 1626,546 1628,602 1612,644! 1520,650! 1524,600 1512,556! 1560,546',3).s('kunst_h',['78,574 140,578 196,584','1528,574 1570,568 1620,562'],4)
    t.fl('kunst','440,622! 800,630 1212,622! 1210,662! 800,668 442,662!',3).s('kunst_h',['460,636 800,644 1190,636'],4)
    t.ls(['556,400 548,470 552,560 562,624','935,404 940,510 936,624','1240,400 1236,450 1204,500 1196,540'],2.8).ls(['84,470 260,442 520,424','560,500 740,508 928,506','944,506 1080,506 1200,498','1410,470 1500,470 1600,476','1330,390 1420,400 1580,404'],2)
    for x in(842,1130): t.fl('chrom',f'{x},444! {x+32},437 {x+68},442! {x+66},459! {x+32},462 {x+2},459!',2.4).l(f'{x+8},450 {x+60},449',1.6)
    # Doppelscheinwerfer, Niere waere ein Markenzeichen: hier nur ein schlichter Kuehlergrill
    t.fl('kunst','64,502! 72,464! 160,446! 166,508! 68,524!',2.8).k('licht',98,487,20,2.8,22).k('licht',140,481,18,2.8,21).k('weiss',93,480,6,0).k('weiss',135,474,5.5,0).fl('blinker','178,502! 214,496! 214,510! 178,516!',1.8)
    t.fl('rueck','1560,420! 1602,428! 1606,486! 1562,486!',3).fl('blinker','1560,420! 1580,424! 1581,440! 1561,440!',2)
    # Heckfluegel auf Stuetzen
    t.fl('kunst','1452,392! 1466,340! 1486,340! 1482,392!',2.8).fl('kunst','1538,396! 1552,340! 1572,340! 1568,398!',2.8).fl('lack','1420,346! 1430,326 1500,314 1600,306! 1630,310 1632,330! 1560,340 1480,346!',3.4).l('1440,334 1520,326 1620,320',1.6)
    t.fl('chrom','1540,642! 1636,636! 1642,662! 1540,664!',2.8).k('dunkel',1639,649,7,2.4,13).fl('chrom','1530,660! 1622,658! 1626,682! 1530,682!',2.8).k('dunkel',1624,670,6,2.4,12)
    vorn=N().fl('lack','546,372! 562,340 604,336 632,350! 632,388 592,398 558,396!',3.2).sch('lack_s',('632,352 632,388 592,398 558,396',8)).l('620,348 620,392',2)
    a=Teil(toene(dict(WAGEN,haut=ROSA),haut=.8)); arm(a,806,398).fl('gold','780,380! 790,379! 790,416! 780,416!',2)
    fuchs=N().fl('fuchs','1440,176! 1452,166 1472,170 1504,190 1530,222 1546,262 1550,296! 1528,290 1500,268 1474,234 1452,204!').f('creme','1528,234! 1546,262 1549,294! 1528,288 1508,272! 1518,264 1514,254 1526,250').sch('fuchs_s',('1550,296 1528,290 1500,268 1474,234 1452,204',8)).ls(['1468,190 1490,208 1504,230','1482,184 1508,206 1522,230'],1.6)
    antenne=g('antenne',1410,386,str(N().l('1410,388 1424,280 1444,172',4))+g('fuchsschwanz',1444,174,str(fuchs)))
    return pal,g('aufbau',820,610,antenne+str(hinten)+innenraum(insassen)+str(t)+g('fahrer-arm',904,398,str(a))+str(vorn)),r,str(N().k('dunkel',320,589,111,0).k('dunkel',1330,589,111,0))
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
    bl=N().k('gummi',-14,52,25,2.6).sch('gummi_s',('11,54 4,70 -12,77 -28,72',8)).f('weiss','-30,44 -24,36 -18,36 -24,46')
    creole=g('mitfahrer-creole',56,20,f'<circle cx="56" cy="40" r="20" fill="none" stroke="{p["linie"]}" stroke-width="7.5"/><circle data-farbe="gold" cx="56" cy="40" r="20" fill="none" stroke="{p["gold"]}" stroke-width="3.6"/>')
    M=M.replace('data-teil="mitfahrer-mund"','data-teil="mitfahrer-mund" display="none"')
    return g('mitfahrer-zopf',10,-84,str(z))+str(t)+g('mitfahrer-kopf',0,70,str(k)+A+str(w)+str(n)+M+g('mitfahrer-lippen',-8,44,str(l))+g('mitfahrer-kaugummi',-8,44,str(bl))+creole)
AUTOS=dict(kompaktwagen=(kompakt,'40 -20 1490 740'),limousine=(limousine,'20 90 1660 630'))
def bau(name):
    fn,box=AUTOS[name]; pal,aufbau,raeder,kasten=fn()
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{box}" data-figur="{name}" stroke-linejoin="round" stroke-linecap="round">{kasten}{raeder}{aufbau}</svg>'
if __name__=='__main__':
    ziel=sys.argv[1] if len(sys.argv)>1 else '.'
    for n in AUTOS: open(f'{ziel}/{n}.svg','w').write(bau(n)); print(n)
