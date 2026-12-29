"""Autoprolls, Mofa-Fahrer und Zweier-Gang von vorn und von hinten. Masse wie in der Seitenansicht (autoprolls.py): Standlinie 700, Mitte 400.
Fahrer sitzen links im Wagen, von vorn also rechts im Bild. Mitfahrer sitzen hinten rechts, deshalb von vorn kleiner."""
import re
from form import Teil,pts,kurve
import autoprolls as A
from autoprolls import g,setze,wer,kopfteil,faust,schlauch,karosserie,umriss,WAGEN,KW,BRAUN,ROSA,toene
M=400
def sy(s):
    """linke Haelfte von oben nach unten, wird gespiegelt und geschlossen"""
    p=pts(s); p=[(x,y,e and x!=0) for x,y,e in p]; return [(M+x,y,e) for x,y,e in p]+[(M-x,y,e) for x,y,e in p[::-1] if x]
def q(s,r=1,x0=M): return [(x0+x*r,y,e) for x,y,e in pts(s)] # r=-1 spiegelt
def reifen(N,name,x,b,y0,y1=698):
    """Reifen in Fahrtrichtung gesehen, das Profil laeuft beim Fahren"""
    i=f'karosserie-{name}'; h=b/2; form=f'{x-h},{y0}! {x+h},{y0}! {x+h+2},{(y0+y1)/2} {x+h-2},{y1-9} {x+h-9},{y1}! {x-h+9},{y1}! {x-h+2},{y1-9} {x-h-2},{(y0+y1)/2}'
    p=N().s('reifen_h',[f'{x-h},{y} {x-h*.35:.1f},{y+6} {x-h*.35:.1f},{y+15}!' for y in range(y0-44,y1+44,22)]+[f'{x+h},{y+11} {x+h*.35:.1f},{y+17} {x+h*.35:.1f},{y+26}!' for y in range(y0-44,y1+44,22)],4)
    return f'<clipPath id="{i}"><path d="{kurve(form,True)}"/></clipPath>'+str(N().f('reifen',form))+f'<g clip-path="url(#{i})">{g("profil",x,y0,str(p))}</g>'+str(N().l(form,KW,True))
def drin(inh,y,s=''): return f'<clipPath id="innenraum"><path d="M0 0H800V{y}H0Z"/></clipPath><g clip-path="url(#innenraum)" data-teil="kopf">{inh}</g>'
def schein(N,punkte,r,farbe='licht'):
    """Lichter an: zwei ruhige Hoefe um jede Leuchte, sonst ausgeblendet"""
    t=''.join(f'<circle fill="{N().pal[farbe]}" opacity="{o}" cx="{x}" cy="{y}" r="{r*k:.0f}"/>' for x,y in punkte for k,o in((2.6,.16),(1.6,.3)))+''.join(str(N().k('weiss' if farbe=='licht' else farbe,x,y,r*.62,0)) for x,y in punkte)
    return f'<g data-teil="lichter" display="none">{t}</g>'
def schild(t,x,y): # Kennzeichen JD 2027, Schrift aus Strichen
    def zeichen(dx,*wege): return [' '.join(f'{x+dx+float(px):g},{y+float(py):g}{e}' for px,py,e in re.findall(r'(-?[\d.]+),(-?[\d.]+)(!?)',w)) for w in wege]
    zwei,null,sieben='0,-5 4,-8 9,-5 6,1 0,8! 9,8!','4.5,-8 0,0 4.5,8 9,0 4.5,-8','0,-8! 9,-8! 3,8!'
    schrift=zeichen(-37,'10,-8! 10,4 5,8 0,5')+zeichen(-18,'0,-8! 0,8! 8,6 10,0 8,-6 0,-8!')
    for dx,w in((5,zwei),(19,null),(33,zwei),(47,sieben)): schrift+=zeichen(dx,w)
    return t.fl('weiss',f'{x-62},{y-15}! {x+62},{y-15}! {x+62},{y+15}! {x-62},{y+15}!',2.4).f('blau',f'{x-60},{y-13}! {x-49},{y-13}! {x-49},{y+13}! {x-60},{y+13}!').s('dunkel',schrift,3.4)

# ================================================================ Koepfe von hinten
def sitzlehne(t,x,y): return t.fl('sitz',f'{x-52},{y+90}! {x-56},{y} {x-40},{y-44} {x},{y-54} {x+40},{y-44} {x+56},{y} {x+52},{y+90}!',2.6).l(f'{x-34},{y-6} {x},{y} {x+34},{y-6}',1.6)
def kevin_h():
    p=toene(dict(WAGEN,haut=BRAUN,haar='#EFD26A',top='#F1EEE6'),haut=.78,top=.84); p['haar_s']='#C8923C'; N=lambda:Teil(p); t=N()
    t.fl('haut','-36,50! -38,92 -70,108 -118,124 -134,160! -130,220! 128,220! 132,156 112,122 64,106 38,92 36,50!').f('haut_s','-36,66! 0,88 36,66! 38,92 0,104 -38,92!').fl('top','-88,112! -66,108! -40,132 0,138 40,132 66,106! 88,112! 92,220! -94,220!',2.6).ls([f'{x},142 {x},214' for x in(-60,-30,0,30,60)],1.4).l('-62,106 -30,122 0,126 32,122 62,104',7).s('gold',['-62,106 -30,122 0,126 32,122 62,104'],3.6)
    k=N(); A.ohr(k,-56,2,-1).k('gold',-65,22,5,2); A.ohr(k,56,2).k('gold',65,22,5,2)
    k.fl('haut','-58,-52! -62,-16 -58,22 -48,54 -36,74! 36,74! 48,54 58,22 62,-16 58,-52! 0,-74').f('haar_s','-58,-54! 58,-54! 61,-16 56,20! 40,34 20,30 0,38 -20,30 -40,34 -56,20! -61,-16').ls(['-30,60 0,66 30,60'],1.8).ls([f'{x},{y} {x+5},{y+4}' for x,y in((-46,-20),(-26,-8),(-6,-20),(14,-6),(34,-20),(-38,8),(-14,10),(24,12),(42,6))],1.2)
    k.fl('haar','-62,-34! -74,-66 -78,-84! -62,-78 -58,-96 -54,-108! -42,-94 -30,-112 -20,-124! -14,-102 2,-116 16,-124! 18,-104 34,-108 50,-112! 46,-94 60,-88 76,-86! 66,-66 62,-34! 48,-20! 34,-34! 18,-16! 2,-32! -16,-16! -32,-34! -48,-20!').ls(['-50,-44 -58,-76','-26,-48 -36,-88','0,-48 -8,-94','22,-48 24,-94','46,-46 52,-84'],1.7)
    return str(t)+g('fahrer-kopf',0,72,str(k))
def brocken_h():
    p=toene(dict(WAGEN,haut='#7DB46A',haar='#3B2A22',top='#C22A3B',streif='#F1EEE6',kappe='#1F6A66'),haut=.78,top=.72,kappe=.72); N=lambda:Teil(p); t=N()
    t.fl('top','-60,62! -110,86 -146,120 -156,170! -156,220! 156,220! 154,160 140,116 108,84 62,62! 0,84').s('streif',['-96,96 -124,130 -130,218','-84,104 -108,134 -114,218','96,94 120,130 126,218','84,102 104,134 110,218'],5)
    k=N(); A.ohr(k,-72,4,-1,1.05); A.ohr(k,72,4,1,1.05)
    k.fl('haut','-68,-44! -78,-6 -78,34 -66,74 -50,96! 50,96! 66,74 78,34 78,-6 68,-44! 0,-66').ls(['-44,62 0,72 44,62','-50,80 0,90 50,80'],2)
    k.fl('kappe','-74,-20! -76,-64 -54,-96 -16,-108 20,-108 58,-94 78,-62 74,-20! 0,-6').sch('kappe_s',('20,-108 58,-94 78,-62 74,-22',13)).ls(['-4,-106 -30,-62 -34,-12','4,-106 32,-62 36,-12'],1.6).k('kappe',0,-108,6,2).fl('kappe_s','-60,-20! 0,-8 60,-20! 58,12 34,34 0,40 -34,34 -58,12!',2.6).ls(['-46,10 -24,25 0,29 24,25 46,10'],1.5) # der Schirm zeigt nach hinten
    return str(t)+g('mitfahrer-kopf',0,80,str(k))
def manni_h():
    p=toene(dict(WAGEN,haut=ROSA,haar='#6B4226',top='#E9B628',muster='#8300E9'),haut=.8,haar=.72,top=.78); N=lambda:Teil(p); t=N()
    t.fl('top','-60,82! -76,104 -118,122 -134,160 -134,220! 132,220! 132,156 114,120 76,104 60,82! 0,96')
    for x,y in((-96,142),(-66,122),(-104,188),(-78,176),(92,136),(66,122),(100,180),(76,186)): t.f('muster',f'{x-11},{y+3} {x-2},{y-9} {x+10},{y-4} {x+5},{y+8} {x-5},{y+9}')
    k=N(); A.ohr(k,-54,4,-1); A.ohr(k,54,4)
    k.fl('haar','-60,-10! -68,-54 -56,-86 -24,-104 20,-104 56,-86 68,-54 60,-10! 58,40 66,90 74,138! 54,132 44,146! 28,134 12,150! -4,136 -20,148! -34,134 -50,144! -58,132 -74,136! -66,90 -58,40').sch('haar_s',('56,-86 68,-54 60,-10 58,40 66,90 73,136',11)).ls(['0,-100 -6,-60 -4,-20','-34,-90 -48,-40 -44,40 -50,120','-14,10 -20,70 -18,130','14,-10 18,60 14,130','36,-90 48,-40 42,40 46,124'],1.8)
    return str(t)+g('fahrer-kopf',0,72,str(k))
def chantal_h():
    p=toene(dict(WAGEN,haut='#8A573A',haar='#F0DE9A',top='#E46AA0',bund='#8300E9'),haut=.76,haar=.78,top=.76); N=lambda:Teil(p); t=N(); z=N()
    t.fl('haut','-26,48! -28,88 -46,104 0,116 48,104 28,88 27,48!').fl('top','-36,84! -78,102 -106,126 -116,170 -116,220! 116,220! 114,168 102,124 72,100 38,84! 0,96').s('weiss',['-74,104 -92,134 -98,218','74,104 92,134 98,218'],5)
    k=N(); A.ohr(k,-48,2,-1,.9); A.ohr(k,48,2,1,.9)
    k.fl('haut','-48,10! -40,50 -26,72! 26,72! 40,50 48,10!').fl('haar','-52,8! -58,-40 -46,-74 -16,-90 16,-90 46,-74 58,-40 52,8! 36,34 0,42 -36,34').sch('haar_s',('46,-74 58,-40 52,8 36,34',8)).ls(['-46,-10 -34,-50 -8,-78','-20,34 -20,-20 -4,-74','20,34 20,-20 4,-74','46,-10 34,-50 8,-78'],1.6)
    z.fl('haar','-14,-84! -30,-104 0,-118 30,-104 14,-84! 34,-50 38,10 30,70 38,120! 20,108 8,124! -8,108 -24,120! -38,70 -36,10 -32,-50!').sch('haar_s',('14,-84 34,-50 38,10 30,70 37,118',10)).ls(['-6,-60 -14,10 -10,90','10,-60 14,10 10,96'],1.8).fl('bund','-18,-92! 0,-86 18,-92! 18,-76! 0,-70 -18,-76!',2.4)
    c=''.join(g('mitfahrer-creole',x,20,f'<circle cx="{x}" cy="40" r="20" fill="none" stroke="{p["linie"]}" stroke-width="7.5"/><circle data-farbe="gold" cx="{x}" cy="40" r="20" fill="none" stroke="{p["gold"]}" stroke-width="3.6"/>') for x in(-55,55))
    return str(t)+g('mitfahrer-kopf',0,70,c+str(k)+g('mitfahrer-zopf',0,-84,str(z)))

# ================================================================ Wagen
def ellbogen(haut,r,x,y,hand=True):
    """Arm auf der Tuerkante in Laengsrichtung gesehen: vorn haengt die Hand herunter, hinten zeigt der Ellbogen"""
    t=Teil(toene(dict(WAGEN,haut=haut),haut=.78)); P=lambda s:[(x+a*r,y+b,e) for a,b,e in pts(s)]
    t.fl('haut',P('-60,-34! -20,-38 14,-32 30,-10 26,14 6,24 -60,20!'))
    if hand:
        for a,l in((-6,56),(9,62),(23,54)): t.fl('haut',P(f'{a-8},4! {a-9},{l*.6:.0f} {a-6},{l-5} {a},{l} {a+6},{l-5} {a+8},{l*.6:.0f} {a+8},4!'),2.4).l(P(f'{a-5},{l*.55:.0f} {a+5},{l*.55:.0f}'),1.3)
        t.fl('haut',P('-18,-20! 6,-28 28,-14 32,6 24,20 -14,18!')).fl('gold',P('-22,-34! -13,-35! -10,19! -20,20!'),2)
    else: t.sch('haut_s',(P('30,-10 26,14 6,24 -40,21'),7*r)).l(P('4,-10 14,-2 12,8'),1.8)
    return str(t)
def spiegel(t,r,x): # Aussenspiegel
    P=lambda s:[(M+(x+a)*r,y,e) for a,y,e in pts(s)]
    return t.fl('lack',P('0,352! -10,326 -40,318 -66,328 -72,352 -62,374 -34,380 -8,374!'),3.2)
K_PAL=dict(WAGEN,lack='#6A2BA8',lack_h='#8A4FC4',blau='#2B5FA8')
K_FORM='0,115! -150,117 -212,134! -262,250 -294,376! -312,430 -322,500 -324,560! -326,600 -318,644! 0,650!'
def kompakt_v():
    pal=toene(K_PAL,lack=.72,kunst=.75); N=lambda:Teil(pal); F=[sy('0,142! -140,145 -196,158! -238,262 -266,370! -130,384 0,386!')]
    r=reifen(N,'rad-links',M-268,92,540)+reifen(N,'rad-rechts',M+268,92,540)+str(N().f('dunkel',sy('0,600! -222,600! -222,672! 0,672!')))
    hin=N().f('innen',sy('0,130! -200,140! -280,400! 0,400!')); [A.sitz(hin,x,372) for x in(518,282)]
    lenk=N().l('448,404 460,356 518,336 576,356 588,404',12).s('kunst_h',['448,404 460,356 518,336 576,356 588,404'],5)
    leute=wer('mitfahrer',g('mitfahrer',282,400,setze(A.brocken(),288,276,.8)))+wer('fahrer',g('fahrer',518,400,setze(A.kevin(),516,266,.95)))+str(lenk)
    t=karosserie(N(),aus:=sy(K_FORM),F)
    t.f('lack_s',sy('0,500! -200,500! -330,560! -330,660! 0,660!')).f('lack_s',q('200,392! 268,380! 300,440! 330,560! 290,560! 262,460!')).f('lack_h',sy('0,120! -146,122 -206,138! -204,146! -140,134 0,130!')).f('lack_h',sy('0,400! -180,398! -262,384! -272,404! -180,416 0,420!'))
    umriss(t,aus,F)
    t.l(sy('0,400! -150,398 -262,384!')[0:3],1.6).ls([q('-268,386 -262,420 -230,446',r) for r in(1,-1)]+[q('-120,402 -104,424 -96,446',r) for r in(1,-1)],2.2).l(q('-300,446! -190,448 0,452 190,448 300,446!'),2.8)
    # Kuehlergrill, Scheinwerfer mit boesem Blick
    t.fl('kunst',sy('0,458! -176,456! -168,510! 0,516!'),3).ls([q('-168,472 0,476 168,472'),q('-166,486 0,490 166,486'),q('-164,500 0,504 164,500')],1.8)
    for s in(1,-1):
        t.fl('licht',q('-312,452! -186,456! -178,508! -220,518 -316,508!',s),3).k('weiss',M-246*s,488,16,1.8).k('weiss',M-204*s,488,13,1.8).fl('lack',q('-316,444! -180,452! -178,484! -240,470 -318,458!',s),2.6).fl('blinker',q('-320,512! -290,514! -290,530! -322,530!',s),2)
    t.fl('kunst',sy('0,530! -200,528 -328,536! -334,580 -326,640! -200,652 0,656!'),3).fl('dunkel',sy('0,590! -170,588! -160,634! 0,638!'),2.4).ls([q('-164,604 0,608 164,604'),q('-162,620 0,624 162,620')],1.6).s('kunst_h',[q('-316,552 -200,544 0,546 200,544 316,552')],4)
    for s in(1,-1): t.k('licht',M-248*s,606,19,2.6)
    schild(t,M,562)
    # Scheibenwischer, Spiegel, Plueschwuerfel am Innenspiegel
    v=N().l('300,384 350,360 420,350',4).l('440,386 490,364 560,356',4); spiegel(v,1,-286); spiegel(v,-1,-286)
    v.fl('kunst','364,150! 436,150! 432,172! 368,172!',2.6)
    w=N().l('400,172 392,206',2.2).l('400,172 414,220',2.2).fl('gold','374,206! 406,202! 410,234! 378,238!',2.6).fl('gold','400,220! 430,222! 428,252! 398,250!',2.6)
    for x,y in((384,214),(400,226),(392,220),(408,229),(420,243)): w.k('dunkel',x,y,2.8,0)
    ant=g('antenne',M,118,str(N().l('400,118 396,60 408,14',4).k('gold',408,12,6,2)))
    return pal,r,g('aufbau',M,650,ant+str(hin)+drin(leute,392)+wer('fahrer',g('fahrer-arm',700,392,ellbogen(BRAUN,1,718,408)))+str(t)+str(v)+g('wuerfel',M,172,str(w))+schein(N,((M-246,488),(M+246,488)),26))
def endrohr(N,rohre,y): # Rohrende hinter dem Stossfaenger hervor, naeher am Betrachter als alles andere
    t=N()
    for x in rohre: t.k('chrom',x,y,17,2.8).k('chrom_s',x,y,13.5,0).k('dunkel',x,y,11.5,2)
    return g('auspuff',rohre[0],y,str(t))
def kompakt_h():
    pal=toene(K_PAL,lack=.72,kunst=.75); N=lambda:Teil(pal); F=[sy('0,158! -150,160 -200,170! -226,250 -244,336! -120,346 0,348!')]
    r=reifen(N,'rad-links',M-268,92,540)+reifen(N,'rad-rechts',M+268,92,540)+str(N().f('dunkel',sy('0,600! -222,600! -222,668! 0,668!')))
    hin=N().f('innen',sy('0,140! -200,150! -270,370! 0,370!')); sitzlehne(hin,290,330)
    leute=wer('fahrer',g('fahrer',290,400,setze(kevin_h(),290,280,.8)))+str(sitzlehne(N(),290,372))+wer('mitfahrer',g('mitfahrer',512,400,setze(brocken_h(),510,268,.92)))
    t=karosserie(N(),aus:=sy(K_FORM),F)
    t.f('lack_s',sy('0,470! -230,470! -330,520! -330,660! 0,660!')).f('lack_s',q('240,352! 292,372! 330,560! 286,560! 262,440!')).f('lack_h',q('-250,356! -120,366 0,368 120,366 250,356! 252,366! 120,376 0,378 -120,376 -252,366!'))
    t.s('lack_h',[q('-150,508 -70,512 0,508'),q('60,520 130,516')],3)
    umriss(t,aus,F)
    t.ls([q('-222,142! -262,260 -272,380 -258,520 -240,534!',s) for s in(1,-1)],2.8)
    for s in(1,-1): t.fl('rueck',q('-300,398! -262,396! -256,492! -318,494!',s),3).fl('blinker',q('-302,398! -262,396! -260,420! -306,422!',s),2).fl('weiss',q('-314,458! -258,456! -257,474! -316,476!',s),2)
    schild(t,M,444); t.fl('kunst','352,410! 448,410! 444,422! 356,422!',2)
    t.fl('kunst',sy('0,528! -200,526 -328,520! -336,570 -326,640! -200,650 0,652!'),3).s('kunst_h',[q('-318,540 -200,546 0,548 200,546 318,540')],4)
    for s in(1,-1): t.fl('rueck',q('-300,592! -240,596! -240,610! -300,606!',s),1.8)
    t.l('400,350 404,300 470,250',4).k('kunst',400,350,8,2)
    t.fl('kunst',sy('0,108! -160,106 -238,114! -246,138 -232,152! -120,140 0,142!'),3).fl('rueck','366,120! 434,120! 432,131! 368,131!',1.8)
    v=N(); spiegel(v,1,-286); spiegel(v,-1,-286)
    ant=g('antenne',M,110,str(N().l('400,110 404,60 392,14',4).k('gold',392,12,6,2)))
    return pal,r,g('aufbau',M,650,ant+str(v)+str(hin)+drin(leute,354)+wer('fahrer',g('fahrer-arm',100,392,ellbogen(BRAUN,-1,86,396,False)))+str(t)+schein(N,((M-286,438),(M+286,438)),24,'rueck'))+endrohr(N,(M-172,),655)
L_PAL=dict(WAGEN,lack='#17615F',lack_h='#2F8480',grund='#8B8E8C',rost='#8E4A28',fuchs='#C9702F',creme='#F0E6CF',dackel='#7A4A2B',kissen='#A8263A',blau='#2B5FA8')
L_FORM='0,137! -130,140 -206,156! -262,262 -308,392! -330,440 -342,500 -342,560! -344,606 -334,650! 0,656!'
def kissen(N,r,x): return str(N().fl('kissen',[(M+(x+a)*r,y,e) for a,y,e in pts('30,404! 0,396 -22,402! -32,424 -22,446! 4,448 30,442!')],2.8).fl('gold',[(M+(x+a)*r,y,e) for a,y,e in pts('-24,444! -16,444! -12,466! -20,470 -29,466!')],2))
def limousine_v():
    pal=toene(L_PAL,lack=.7,grund=.76,kunst=.75,kissen=.72); N=lambda:Teil(pal); F=[sy('0,162! -126,165 -190,178! -240,282 -276,388! -130,402 0,404!')]
    r=reifen(N,'rad-links',M-284,88,546)+reifen(N,'rad-rechts',M+284,88,546)+str(N().f('dunkel',sy('0,606! -240,606! -240,676! 0,676!')))
    hin=N().f('innen',sy('0,150! -200,160! -290,420! 0,420!')); [A.sitz(hin,x,396) for x in(520,280)]
    lenk=N().l('450,424 462,376 520,356 578,376 590,424',12).s('kunst_h',['450,424 462,376 520,356 578,376 590,424'],5)
    leute=wer('mitfahrer',g('mitfahrer',282,420,setze(A.chantal(),284,300,.84)))+wer('fahrer',g('fahrer',520,420,setze(A.manni(),518,284,.95)))+str(lenk)
    t=karosserie(N(),aus:=sy(L_FORM),F)
    t.f('lack_s',sy('0,520! -210,520! -350,566! -350,666! 0,666!')).f('lack_h',sy('0,142! -128,145 -200,162! -198,170! -126,156 0,152!')).f('lack_h',sy('0,416! -180,414! -272,400! -284,420! -180,432 0,436!'))
    t.fl('grund',q('236,408! 276,396! 316,396! 350,480! 350,660! 236,660! 226,520'),2).f('grund_s',q('300,440! 350,480! 350,660! 306,660! 318,540!'))
    umriss(t,aus,F)
    t.ls([q('-276,404 -262,440 -232,462',r) for r in(1,-1)]+[q('-70,418 -56,440 -52,464',r) for r in(1,-1)],2.2).l(q('-330,462! -200,464 0,466 200,464 330,462!'),2.8)
    t.fl('kunst',sy('0,474! -324,470! -326,526! 0,532!'),3).ls([q(f'-150,{y} 0,{y+3} 150,{y}') for y in(484,496,508,520)],1.8)
    for s in(1,-1):
        for x in(-288,-218): t.k('licht',M+x*s,498,27,3).k('weiss',M+x*s-7,490,9,0)
        t.fl('blinker',q('-332,534! -270,536! -270,550! -334,550!',s),2)
    t.fl('kunst',sy('0,552! -220,550 -344,556! -350,600 -340,648! -200,660 0,662!'),3).fl('dunkel',sy('0,606! -200,604! -190,640! 0,644!'),2.4).l(q('-192,622 0,626 192,622'),1.6).s('kunst_h',[q('-332,572 -200,566 0,568 200,566 332,572')],4)
    schild(t,M,584)
    v=N().l('296,402 350,378 424,366',4).l('440,404 494,382 566,372',4).fl('kunst','364,170! 436,170! 432,192! 368,192!',2.6)
    sp=Teil(pal); spiegel(sp,1,-298); spiegel(sp,-1,-298)
    return pal,r,g('aufbau',M,650,str(hin)+drin(leute,412)+wer('fahrer',g('fahrer-arm',712,410,kissen(N,-1,-318)+ellbogen(ROSA,1,732,400)))+str(t)+str(v)+setze(str(sp),0,18)+schein(N,((M-288,498),(M+288,498)),27))
def limousine_h():
    pal=toene(L_PAL,lack=.7,kunst=.75,fuchs=.74,dackel=.74,kissen=.72); N=lambda:Teil(pal); F=[sy('0,166! -130,169 -186,180! -226,270 -256,372! -120,384 0,386!')]
    r=reifen(N,'rad-links',M-284,88,546)+reifen(N,'rad-rechts',M+284,88,546)+str(N().f('dunkel',sy('0,606! -240,606! -240,672! 0,672!')))
    hin=N().f('innen',sy('0,150! -200,160! -290,400! 0,400!'))
    da=N().fl('dackel','366,392! 364,352 382,338 418,338 436,352 434,392!',2.4); dk=N().fl('dackel','372,316! 376,294 400,286 424,294 428,316! 420,344 400,350 380,344!',2.4).fl('dackel_s','376,300! 360,306 354,334 366,346 378,330!',2).fl('dackel_s','424,300! 440,306 446,334 434,346 422,330!',2)
    leute=wer('fahrer',g('fahrer',284,420,setze(manni_h(),286,298,.8)))+wer('mitfahrer',g('mitfahrer',516,420,setze(chantal_h(),516,288,.92)))+str(da)+g('wackeldackel',400,344,str(dk))
    t=karosserie(N(),aus:=sy(L_FORM),F)
    t.f('lack_s',sy('0,540! -230,540! -350,560! -350,666! 0,666!')).f('lack_s',q('262,392! 306,392! 350,560! 312,560! 292,470!')).f('lack_h',q('-262,398! 0,406 262,398! 266,410! 0,418 -266,410!'))
    t.f('rost',q('-350,516! -326,522 -314,518 -304,530 -290,530 -280,542 -272,566! -350,570!')).l(q('-350,516 -326,522 -314,518 -304,530 -290,530 -280,542 -272,566'),1.8)
    umriss(t,aus,F)
    t.ls([q('-262,396! -274,470 -264,534 -250,548!',s) for s in(1,-1)],2.8).l(q('-250,548 0,554 250,548'),2.4)
    for s in(1,-1): t.fl('rueck',q('-336,446! -206,450! -206,512! -342,510!',s),3).fl('blinker',q('-336,446! -298,447! -299,511! -342,510!',s),2).fl('weiss',q('-240,451! -206,450! -206,512! -240,512!',s),2)
    schild(t,M,484)
    t.fl('kunst',sy('0,556! -200,554 -344,560! -350,600 -340,648! -200,660 0,662!'),3).s('kunst_h',[q('-332,576 -200,578 0,580 200,578 332,576')],4)
    fl=N(); [fl.fl('kunst',q('-214,420! -190,420! -196,340! -220,340!',s),2.8) for s in(1,-1)]
    fl.fl('lack',sy('0,306! -200,304 -300,300! -322,312 -322,346! -298,350 -200,338 0,340!'),3.4).f('lack_h',sy('0,310! -200,308 -296,305! -296,312! -200,316 0,318!'))
    fu=N().fl('fuchs','146,176! 160,170 176,180 190,214 192,256 176,298! 156,276 142,240 140,204!').f('creme','150,262! 170,254! 190,262! 176,295!').sch('fuchs_s',('176,180 190,214 192,256 178,294',8)).ls(['158,186 166,210 166,234'],1.6)
    ant=g('antenne',150,410,str(N().l('150,410 146,280 158,172',4))+g('fuchsschwanz',158,174,str(fu)))
    sp=Teil(pal); spiegel(sp,1,-298); spiegel(sp,-1,-298)
    return pal,r,g('aufbau',M,650,setze(str(sp),0,18)+str(hin)+drin(leute,394)+wer('fahrer',g('fahrer-arm',88,410,kissen(N,1,-318)+ellbogen(ROSA,-1,72,398,False)))+str(t)+ant+str(fl)+schein(N,((M-262,480),(M+262,480)),24,'rueck'))+endrohr(N,(M-198,M-158),661)

# ================================================================ Mofa
def mofa_pal(): return toene(dict(WAGEN,lack='#C9B98A',lack_h='#E4D9B4',rost='#8E4A28',band='#8D939B',qualm='#6F7678',korb='#A9743C',huhn='#EFE8DA',kamm='#D2303F',schnabel='#E8962B',haut='#4FA7A6',haar='#C8502C',jacke='#4A6A8C',shirt='#E9E4D8',hose='#34373F',schuh='#F0ECE2',sohle='#B9B2A2',helm='#E9B628',iris='#5A3A22',flicken='#8300E9',blau='#2B5FA8'),lack=.72,haut=.76,haar=.74,jacke=.74,hose=.72,schuh=.84,helm=.78,flicken=.72,kunst=.75,korb=.72,huhn=.82,qualm=.8)
def schuh_v(N,x,y,r,hinten=False):
    t=N(); P=lambda s:[(x+a*r,y+b,e) for a,b,e in pts(s)]
    t.fl('kunst',P('-34,18! 34,18! 34,28! -34,28!'),2)
    return str(t.fl('schuh',P('-20,-18! -27,2 -27,20! 25,20! 25,2 18,-18!'),2.8).fl('sohle',P('-28,10! 26,10! 26,21! -28,21!'),2).ls([P('-12,-8 8,-8'),P('-13,0 9,0')] if not hinten else [P('-2,-14 -1,8')],1.6))
def huhn(N,hinten):
    hu=N().fl('huhn','350,404! 344,366 360,340 400,330 440,340 456,366 450,404!')
    hk=N().fl('huhn','376,350! 374,314 384,290 400,284 416,290 426,314 424,350!')
    if hinten:
        hu.fl('huhn','372,376! 366,340 376,318! 390,336! 400,312! 410,336! 424,318! 434,340 428,376!',2.4).ls(['400,372 400,338','386,372 382,344','414,372 418,344'],1.6)
    else: hk.fl('schnabel','390,316! 400,310 410,316! 400,330!',2).fl('kamm','394,330! 406,330! 408,344 400,350 392,344!',2).k('weiss',386,308,6,1.6).k('linie',386,309,2.6,0).k('weiss',414,308,6,1.6).k('linie',414,309,2.6,0)
    hk.fl('kamm','380,266! 376,248 386,242 392,252! 394,232 406,232 408,252! 414,242 424,248 420,266!',2.2).fl('helm','370,300! 370,272 386,258 414,258 430,272 430,300! 400,288!',2.6).fl('gold','393,257! 407,257! 408,289! 392,289!',1.6)
    kb=N().fl('korb','304,386! 496,386! 484,446! 316,446!',3).ls(['308,404 492,404','312,424 488,424'],2.2).ls([f'{x},388 {400+(x-400)*.93:.0f},444' for x in range(326,490,24)],1.8).fl('korb','298,376! 502,376! 502,392! 298,392!',2.8)
    hk=g('huhn-kopf',400,344,str(hk)); return g('huhn',400,400,hk+str(hu) if hinten else str(hu)+hk)+str(kb)
def lenker_v(N): return N().l('400,414 352,400 330,340 318,262 262,196',13).l('400,414 448,400 470,340 482,262 538,196',13).s('chrom',['400,414 352,400 330,340 318,262 262,196','400,414 448,400 470,340 482,262 538,196'],7.5)
def mofafahrer_v():
    pal=mofa_pal(); N=lambda:Teil(pal)
    r=reifen(N,'rad-vorn',M,40,546)
    a=N()
    for s in(1,-1): a.l(q('-30,430 -30,622',s),14).s('chrom',[q('-30,430 -30,622',s)],8.5).k('kunst',M-30*s,622,9,2.4)
    a.fl('lack',sy('0,520! -20,524 -28,546 -28,590! 0,584!'),2.8).f('rost',q('-26,560! -14,556 -8,566 -12,580 -26,584!')).l(sy('0,520! -20,524 -28,546 -28,590! 0,584!'),2.8,True)
    a.fl('lack',sy('0,400! -30,404 -40,430 -34,470! 0,476!'),2.8)
    a.k('chrom',M,430,37,2.8).k('licht',M,430,30,2.4).k('weiss',M-10,419,8,0).ls(['404,404 414,418 408,430 418,446'],1.8)
    mot=N().fl('kunst',sy('0,500! -60,506 -74,540 -66,600! 0,616!'),3).ls([q(f'-70,{y} -34,{y}',s) for y in(532,546,560) for s in(1,-1)],2.2)
    def b(s): 
        t=N(); schlauch(t,'hose',q('-34,424 -76,446 -92,486',s),(66,66,60),schatten=0); schlauch(t,'hose',q('-92,474 -88,540 -76,622',s),(62,50,40),schatten=9 if s<0 else 0).ls([q('-108,480 -92,490 -74,484',s)],1.8); return str(t)+schuh_v(N,M-76*s,636,s)
    rumpf=N().fl('jacke',sy('0,226! -44,228 -72,250 -80,310 -72,430! 0,438!')).fl('shirt',sy('0,232! -26,232! -20,330 -22,434! 0,436!'),2.4).sch('jacke_s',(q('72,250 80,310 72,430'),13)).fl('flicken',q('34,300! 66,298! 68,332! 36,334!'),2.2).s('weiss',[q('41,314 51,324 62,312')],3.6)
    arme=N()
    for s in(1,-1): schlauch(arme,'jacke',q('-62,268 -118,312 -146,280 -139,212',s),(52,46,34),schatten=7 if s<0 else 0); faust(arme,M-138*s,196,'haut',1,s)
    k=A.mofakopf(N); kr=N().fl('jacke',sy('0,268! -22,272 -56,262 -62,236! -40,226! -24,246 0,256!'),2.6)
    return pal,r,g('aufbau',M,690,setze(huhn(N,False),46,-24)+str(mot)+wer('fahrer',g('fahrer',M,430,str(rumpf)+kopfteil(setze(k,M,150))+str(kr))+b(1)+b(-1))+str(lenker_v(N))+griffe(N)+str(a)+wer('fahrer',g('fahrer-arm',M,268,str(arme)))+schein(N,((M,430),),30)+staender(N,M))
def griffe(N): return ''.join(str(N().fl('kunst',q('-152,184! -124,190! -126,210! -154,206!',s),2.4)) for s in(1,-1))
def staender(N,x): return wer('leer',str(N().l(f'{x-20},640 {x-64},694! {x-88},694',9).s('chrom',[f'{x-20},640 {x-64},694! {x-88},694'],4.6)))
def mofafahrer_h():
    pal=mofa_pal(); N=lambda:Teil(pal); r=reifen(N,'rad-hinten',M,40,546)
    a=N()
    for s in(1,-1): a.l(q('-32,452 -32,622',s),13).s('chrom',[q('-32,452 -32,622',s)],7.5).ls([q(f'-40,{y} -24,{y-5}',s) for y in range(476,600,16)],2).k('kunst',M-32*s,622,9,2.4)
    a.fl('lack',sy('0,516! -20,520 -29,546 -29,610! 0,604!'),2.8).f('rost',q('6,560! 18,552 27,560! 27,596! 12,590!')).l(sy('0,516! -20,520 -29,546 -29,610! 0,604!'),2.8,True).fl('rueck','380,540! 420,540! 418,566! 382,566!',2.4)
    a.fl('weiss','368,574! 432,574! 432,602! 368,602!',2.2).s('dunkel',['378,588 394,588','402,588 422,588'],6)
    a.fl('chrom','326,616! 356,612! 360,652! 330,656!',2.4).k('chrom',344,642,17,2.6).k('dunkel',344,642,9,2).fl('band','326,618! 356,614! 357,626! 327,630!',1.6) # Auspuff links, wie in der Seitenansicht
    mot=N().fl('kunst',sy('0,500! -56,506 -68,540 -60,600! 0,616!'),3)
    sattel=N().fl('kunst',sy('0,420! -50,422 -64,438 -50,456! 0,460!'),3)
    def b(s): 
        t=N(); schlauch(t,'hose',q('-34,424 -76,452 -90,500',s),(66,62,56),schatten=0); schlauch(t,'hose',q('-90,486 -88,540 -76,622',s),(56,50,40),schatten=9 if s<0 else 0); return schuh_v(N,M-76*s,636,s,True)+str(t)
    rumpf=N().fl('jacke',sy('0,232! -44,230 -72,250 -80,310 -72,430! 0,440!')).sch('jacke_s',(q('72,250 80,310 72,430'),13)).ls([q('-66,270 0,282 66,270'),q('-70,416 0,424 70,416')],1.8).fl('flicken',q('-34,300! 34,300! 34,366! -34,366!'),2.4).s('weiss',[q('-18,340 0,352 18,340')],5).k('weiss',M-13,322,5,0).k('weiss',M+13,322,5,0)
    arme=N()
    for s in(1,-1): schlauch(arme,'jacke',q('-62,268 -118,312 -146,280 -139,212',s),(52,46,34),schatten=7 if s<0 else 0); faust(arme,M-138*s,196,'haut',1,s)
    k=N().fl('haut','-30,60! -34,112! 34,112! 30,60!').fl('haar','-72,16! -80,56 -72,98! -54,84 -40,106! -20,90 0,108! 20,90 40,106! 54,84 74,96! 80,52 72,16!').ls(['-44,50 -48,86','-12,50 -14,88','20,50 20,90','50,50 52,84'],1.8)
    h=N().fl('helm','-58,58! -78,36 -89,-4 -88,-50 -72,-94 -40,-122 0,-131 40,-122 72,-94 88,-50 89,-4 78,36 58,58! 0,66').sch('helm_s',('40,-122 72,-94 88,-50 89,-4 78,36 58,57',15)).fl('flicken','-20,-129! 0,-131 20,-129! 27,-60 22,63! 0,65 -22,63! -27,-60!',2.2).f('flicken_s','11,-129! 19,-128! 26,-60 21,62! 12,63! 17,-60!').l('-70,46 0,55 70,46',4.5).ls(['-66,-60 -58,-78 -46,-90','-72,-40 -68,-50','52,0 60,12 58,22'],1.6)
    kopf=g('fahrer-kopf',0,90,str(k)+g('fahrer-helm',0,-20,str(h)))
    traeger=N().l('330,452 340,560',8).s('chrom',['330,452 340,560'],4).l('470,452 460,560',8).s('chrom',['470,452 460,560'],4)
    qual=''.join(g(f'qualm-{i}',x,y,str(A.wolke(N,x,y,w))) for i,(x,y,w) in enumerate(((330,632,14),(312,618,20),(290,596,26)),1))
    return pal,r,g('aufbau',M,690,str(lenker_v(N))+griffe(N)+str(mot)+wer('fahrer',g('fahrer-arm',M,268,str(arme))+b(1)+b(-1)+g('fahrer',M,430,str(rumpf)+kopfteil(setze(kopf,M,150))))+str(sattel)+str(a)+str(traeger)+setze(huhn(N,True),0,6)+schein(N,((M,553),),15,'rueck')+staender(N,M))+wer('fahrer',qual)

# ================================================================ Zweier-Gang
def roller_v(N,r,griff,hinten=False,breit=60):
    y=696-r; b=y-r-8; x=r*1.5; w=r*.62+8
    rr=reifen(N,'rad-links',M-x,w,round(y-r))+reifen(N,'rad-rechts',M+x,w,round(y-r))+str(N().l(f'{M-x+w/2},{y} {M+x-w/2},{y}',15).s('chrom_s',[f'{M-x+w/2},{y} {M+x-w/2},{y}'],9))
    st=N().l(f'{M},{b+10} {M},{griff}',15).s('chrom',[f'{M},{b+10} {M},{griff}'],9.5).l(f'{M-breit},{griff} {M+breit},{griff}',13).s('chrom',[f'{M-breit},{griff} {M+breit},{griff}'],7.5)
    for s in(1,-1): st.l(f'{M+s*(breit-26)},{griff} {M+s*(breit+8)},{griff}',19).s('kunst',[f'{M+s*(breit-26)},{griff} {M+s*(breit+8)},{griff}'],14)
    k=N().fl('kunst',f'{M-x-w/2-4:.0f},{y-r*.5:.0f}! {M-x-w/2-4:.0f},{b+6}! {M+x+w/2+4:.0f},{b+6}! {M+x+w/2+4:.0f},{y-r*.5:.0f}! {M+x-w/2-4:.0f},{y-r*.5:.0f}! {M+x-w/2-14:.0f},{b+r*.7:.0f}! {M-x+w/2+14:.0f},{b+r*.7:.0f}! {M-x+w/2+4:.0f},{y-r*.5:.0f}!',2.8)
    k.fl('kunst_h',f'{M-x-w/2-8:.0f},{b-8}! {M+x+w/2+8:.0f},{b-8}! {M+x+w/2+8:.0f},{b+7}! {M-x-w/2-8:.0f},{b+7}!',2.8)
    f='rueck' if hinten else 'licht'; L=[(M-x,b+r*.3),(M+x,b+r*.3)]
    for u,v in L: k.k(f,u,v,8,2)
    return rr,str(st),str(k),schein(N,L,11,f),b-8
def riese(hinten):
    pal=A.riese_pal(); N=lambda:Teil(pal); r,st,bl,li,b=roller_v(N,62,196,hinten,72)
    def stiefel(s): 
        t=N().fl('schuh',q(f'-22,{b-52}! -30,{b-30} -34,{b}! -96,{b}! -98,{b-24} -84,{b-52}!',s),3).fl('sohle',q(f'-32,{b-8}! -98,{b-8}! -98,{b+3}! -32,{b+3}!',s),2); return str(t if hinten else t.ls([q(f'-46,{b-38} -72,{b-38}',s),q(f'-46,{b-27} -74,{b-27}',s)],1.8))
    beine=stiefel(1)+stiefel(-1)
    for s in(1,-1): beine+=str(schlauch(N(),'hose',q('-66,270 -78,380 -66,524',s),(150,122,88),schatten=13 if s<0 else 0).ls([q('-100,400 -80,410 -56,404',s),q('-94,494 -66,500 -40,494',s)],2))
    ru=N().fl('haut',sy('0,190! -150,190! -160,260 -128,314 0,334!')).sch('haut_s',(q('160,250 150,296 110,324 20,334'),13))
    if not hinten: ru.l(q('-6,284 0,292 7,284'),2.4)
    ru.fl('shirt',sy('0,-120! -60,-120! -130,-70 -152,20 -158,226! 0,240!')).s('streif',[q(f'-120,{y} 0,{y+14} 120,{y}') for y in(-20,46,112,178)],13)
    if hinten: ru.fl('weste',sy('0,-128! -64,-126! -140,-70 -164,30 -166,228! 0,244!')).sch('weste_s',(q('140,-70 164,30 166,226'),18)).ls([q('-150,-40 0,-24 150,-40'),q('-160,200 0,214 160,200')],2).fl('flicken',sy('0,20! -52,20! -52,124! 0,124!'),2.6).k('weiss',M-19,56,8,0).k('weiss',M+19,56,8,0).s('weiss',[q('-28,82 0,102 28,82')],8)
    else:
        for s in(1,-1): ru.fl('weste',q('-54,-126! -140,-72 -164,30 -166,228! -84,240! -70,120 -72,0!',s)); [ru.k('niete',M-s*x,y,5,1.6) for x,y in((82,-50),(84,-10),(84,30),(82,70),(84,110),(90,150),(94,190))]
        ru.sch('weste_s',(q('140,-70 164,30 166,226'),18))
    ar=N()
    for s in(1,-1):
        schlauch(ar,'haut',q('-150,-20 -196,90 -168,190 -74,198',s),(116,96,66),schatten=12 if s<0 else 0); ar.fl('weste',q('-96,-92! -150,-92 -196,-50! -214,24 -160,44 -104,14!',s),3).ls([q('-150,34 -152,18',s),q('-180,30 -178,14',s)],1.8)
        ar.fl('dunkel',q('-128,160! -106,160! -100,232! -122,230!',s),2.4); [ar.k('niete',M-s*(117-(y-170)*.1),y,5,1.6) for y in(174,195,216)]; faust(ar,M-54*s,196,'haut',1.55,s)
    if hinten:
        k=N()
        for s in(1,-1): k.fl('haut',[(x*s,y,e) for x,y,e in pts('-62,-26! -102,-52 -124,-46! -108,-14 -80,8 -58,12!')])
        k.fl('haut','-52,-66! -68,-30 -78,8 -90,50 -84,96! 0,110 84,96! 90,50 78,8 68,-30 52,-66! 0,-84').sch('haut_s',('68,-30 78,8 90,50 84,94',11)).ls(['-56,66 0,78 56,66','-60,88 0,98 60,88'],2.2)
        h=N().l('-50,-78 -60,0 -70,60',5).l('50,-78 60,0 70,60',5).s('kunst_h',['-50,-78 -60,0 -70,60','50,-78 60,0 70,60'],2.2).fl('helm','-54,-68! -52,-104 -26,-128 0,-132 26,-128 52,-104 54,-68! 0,-60').sch('helm_s',('26,-128 52,-104 54,-70',10))
        for x,y in((-28,-98),(0,-112),(28,-98),(-14,-80),(16,-80)): h.k('punkt',x,y,5.5,1.5)
        kopf=g('fahrer-kopf',0,90,str(k)+g('fahrer-helm',0,-80,str(h)))
    else: kopf=A.riesenkopf(N)
    leib=g('fahrer',M,250,str(ru)+kopfteil(setze(kopf,M,-190)))
    arme=g('fahrer-arm',M,-20,str(ar))
    return pal,'',g('aufbau',M,634,r+(bl+st+wer('fahrer',arme+beine+leib) if hinten else bl+wer('fahrer',beine+leib)+st+wer('fahrer',arme))+li)
def winzling(hinten):
    pal=A.winzling_pal(); N=lambda:Teil(pal); r,st,bl,li,b=roller_v(N,96,132,hinten,84)
    ar=N()
    for s in(1,-1): schlauch(ar,'jacke',q('-40,128 -72,142 -84,134',s) if not hinten else q('-40,104 -74,104 -84,124',s),(42,38,32),schatten=0); faust(ar,M-86*s,130,'haut',.85,s)
    def bein(s,n):
        t=N(); schlauch(t,'hose',q('-26,140 -70,112 -112,92',s),(42,40,34),schatten=0); x=M-128*s
        t.fl('schuh',[(x+a*s,c,e) for a,c,e in pts('22,58! 24,108! -4,122 -26,112 -30,70 -16,46 8,44!')],2.8).fl('sohle',[(x+a*s,c,e) for a,c,e in pts('-10,48! -30,66 -30,108 -12,120! -2,112 -14,104 -16,72 -2,54!')],2); return g(n,M-26*s,140,str(t))
    if hinten:
        # Sie fliegt auf uns zu: Sohlen vorn, Kopf hinten
        def sohle(s,n):
            t=N(); schlauch(t,'hose',q('-24,140 -44,150 -54,160',s),(56,52,44),schatten=0).fl('schuh',q('-22,132! -34,112 -70,112 -84,134 -84,186 -68,206 -38,206 -24,186!',s),2.8).fl('sohle',q('-30,136! -38,122 -66,122 -76,138 -76,184 -64,198 -42,198 -32,184!',s),2.2).ls([q(f'-38,{y} -68,{y}',s) for y in(138,150,162,174,186)],2); return g(n,M-24*s,140,str(t))
        kk=N().fl('haut','-56,-32! -68,0 -60,34 -40,68! 40,68! 60,34 68,0 56,-32!')
        for p,w in(('-46,-40 -66,0 -56,34 -74,66',26),('46,-40 68,4 56,40 70,82',26),('-28,-50 -42,0 -30,40 -44,86',28),('28,-50 40,0 32,46 40,72',28),('0,-56 -8,0 6,44 -6,94',30),('-14,-50 -26,-4 -14,30 -22,62',24),('16,-50 26,-10 16,24 24,58',24)): kk.roh(A.straehne(N,p,w))
        kk.fl('haar','-62,-14! -74,-42 -62,-70 -44,-86! -50,-100 -42,-112! -26,-98! -16,-110 0,-114! 6,-98! 24,-110 40,-104! 40,-90! 62,-72 74,-44 62,-10! 50,-26 40,-16! 26,-34 14,-14! 0,-32 -12,-12! -26,-34 -38,-16! -50,-28').ls(['-50,-40 -46,-64 -30,-86','-20,-36 -16,-64 -8,-92','10,-36 14,-64 10,-92','40,-36 40,-60 28,-84'],1.7)
        o=''.join(g('ohr-hinten',58*s,0,A.ohr_zerfetzt(N,s)) for s in(1,-1))
        kopf=g('fahrer-kopf',0,60,o+g('haare',0,-40,str(kk)))
        k_=N().fl('jacke',sy('0,84! -44,90 -58,120 -50,156! 0,170!')).fl('hose',sy('0,120! -42,122 -56,146 -48,176 0,186'),2.8).l('400,128 400,184',2)
        schal=g('schal',M,100,str(N().fl('schal','440,96! 470,66 500,76 530,36! 540,70 566,76! 530,102 496,102 460,126!',2.8)))
        leib=kopfteil(setze(kopf,M,46,.92))+str(k_)+schal+sohle(1,'bein-1')+sohle(-1,'bein-2')
        return pal,'',g('aufbau',M,600,r+bl+st+wer('fahrer',g('fahrer',M,130,g('fahrer-arm',M,130,str(ar))+leib))+li)
    schal=g('schal',M,100,str(N().fl('schal','440,90! 470,60 500,70 530,30! 540,64 566,70! 530,96 500,96 460,122!',2.8)))
    k_=N().fl('jacke',sy('0,96! -42,100 -56,128 -44,158! 0,168!')).fl('schal',sy('0,104! -44,96 -50,116! -30,132 0,136!'),2.6)
    leib=bein(1,'bein-1')+bein(-1,'bein-2')+schal+str(k_)+kopfteil(setze(A.winzlingkopf(N,True),M,36,.92))
    return pal,'',g('aufbau',M,600,r+bl+st+wer('fahrer',g('fahrer',M,130,leib+g('fahrer-arm',M,130,str(ar))))+li)
ANSICHTEN={'front':dict(kompaktwagen=(kompakt_v,'30 -10 740 730'),limousine=(limousine_v,'20 110 760 610'),mofafahrer=(mofafahrer_v,'200 -30 400 750'),rollerriese=(lambda:riese(False),'130 -350 540 1070'),rollerwinzling=(lambda:winzling(False),'130 -130 540 850')),
'ruecken':dict(kompaktwagen=(kompakt_h,'30 -10 740 730'),limousine=(limousine_h,'20 110 760 610'),mofafahrer=(mofafahrer_h,'200 -30 400 750'),rollerriese=(lambda:riese(True),'130 -350 540 1070'),rollerwinzling=(lambda:winzling(True),'130 -130 540 850'))}
def bau(name,ansicht):
    fn,box=ANSICHTEN[ansicht][name]; pal,raeder,aufbau=fn()
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{box}" data-figur="{name}" data-ansicht="{ansicht}" stroke-linejoin="round" stroke-linecap="round"><g data-teil="figur">{raeder}{aufbau}</g></svg>'
