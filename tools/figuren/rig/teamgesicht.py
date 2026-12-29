"""Bewegliche Gesichter der Teamfiguren nach dem Aufbau in gesicht.py. Vorn stehen die Masse im Raster der Vorlage wie in
koepfe.py, Radien im Koerpermass. Grundlage beim Sprechen ist das Gesicht 'ernst' mit geschlossenem Mund.
weiss: gezeichnete Oeffnung, Ober- und Unterlid folgen daraus. rund: Oeffnung als Ellipse (x,y,rx,ry in der Vorlage).
irisrand: dunkler Ring um die Iris. punkt: Auge ohne Lidrand, die Linie erscheint erst beim Schliessen.
brauen: x von, x bis, y. band: Hoehe eines Laechelns, das als weisses Band stehen bleibt ('strahlen' in mimik.js). mund: geschlossene Mundlinie. kinn: Hoehe der Kinnkante."""
import math,re
import gesicht,pfad
from form import pts,abtasten,kurve,Teil
AN,AUS,FEST,LOS='\x01','\x02','\x03','\x04' # Zeichenmarken: ruhendes Auge, unbewegliche Teile wie Brillen
def raender(p,n=11):
    """Ober- und Unterlid eines geschlossenen Umrisses, beide von links nach rechts mit gleichen Endpunkten"""
    p=pts(p); u=abtasten(p+[p[0]],10); xs=[q[0] for q in u]; a,b=min(xs),max(xs); mitte=lambda x:sum(q[1] for q in u if abs(q[0]-x)<.15)/sum(abs(q[0]-x)<.15 for q in u); o,w=[],[]
    for i in range(n):
        x=a+(b-a)*(1-math.cos(math.pi*i/(n-1)))/2
        if i in(0,n-1): y0=y1=mitte(x)
        else: ys=[q[1]+(r[1]-q[1])*(x-q[0])/(r[0]-q[0]) for q,r in zip(u,u[1:]) if (q[0]<=x)!=(r[0]<=x)]; y0,y1=min(ys),max(ys)
        o.append([round(x,2),round(y0,2)]); w.append([round(x,2),round(y1,2)])
    return o,w
def ellipse(x,y,a,b): return [(x+a*math.cos(i*math.pi/8),y+b*math.sin(i*math.pi/8),0) for i in range(16)]
A=dict
V={}
V['tuerkisfigur']=A(augen=A(rechts=A(weiss='440,742! 490,724 560,706 610,702 650,716 684,744! 650,778 600,796 545,797 495,778',pupille=(588,743,2.5,3),iris=(4.6,5.4),glanz=(-1.8,-1.7,1.1),blick=(5.5,2.2),wimpern=3.2,unterlinie=2),
  links=A(weiss='832,712! 858,676 900,658 945,664 968,694! 954,728 916,744 872,744 842,732',pupille=(892,699,2.3,2.8),iris=(4.2,5),glanz=(-1.6,-1.6,1),blick=(3.6,2),wimpern=3,unterlinie=2)),
 brauen=A(rechts=(408,708,635),links=(812,990,600)),mund='624,1066! 690,1062 760,1050 820,1040 868,1022',strich=2.6,kinn=1290)
V['elfe']=A(augen=A(rechts=A(weiss='800,650! 850,605 900,580 950,575 988,605! 988,650 960,680 920,692 870,688 830,672',pupille=(941,632,6.6,7.9),iris=(10.8,11.8),irisrand=2,glanz=(-3.4,-4.4,2.1),blick=(8,3),wimpern=3,unterlinie=2),
  links=A(weiss='1120,600! 1150,560 1190,538 1235,545 1260,575! 1255,620 1220,640 1170,648 1140,635',pupille=(1222,584,4.9,6.9),iris=(8.1,10.6),irisrand=2,glanz=(-2.7,-3.9,1.7),blick=(6,3),wimpern=3,unterlinie=2)),
 brauen=A(rechts=(748,988,440),links=(1110,1208,430)),mund='900,868! 980,892 1060,892 1140,872 1208,834',strich=2.8,kinn=1100)
_k=.165*1.46
V['grossauge']=A(augen=A(rechts=A(rund=(516,606,70,104),pupille=(520,614,5.2,6.7),iris=(48*_k*.81,62*_k*.81),irisrand=48*_k*.38,glanz=(5.2,-4,2.8),blick=(5,6),wimpern=2.4,unterlinie=1.6),
  links=A(rund=(812,582,108,108),pupille=(804,590,6.7,6.7),iris=(62*_k*.81,62*_k*.81),irisrand=62*_k*.38,glanz=(7,-4,3.6),blick=(9,6),wimpern=2.4,unterlinie=1.6)),
 brauen=A(),mund='600,876! 680,890 780,874 860,826',strich=2.8,kinn=1035)
V['fotofigur']=A(augen=A(rechts=A(weiss='222,468! 240,452 272,450 299,476! 290,494 252,495',pupille=(268,470,1.9,2.6),iris=(3.7,4.8),glanz=(-1,-1.6,.9),blick=(3.4,1.6),wimpern=2.8,unterlinie=1.4),
  links=A(weiss='404,464! 435,440 482,437 528,448! 500,478 452,486 420,480',pupille=(462,460,2.6,2.9),iris=(5,5.4),glanz=(-1.4,-1.9,1.1),blick=(5.5,1.8),wimpern=3,unterlinie=1.5)),
 brauen=A(links=(340,520,400)),mund='308,660 350,660 400,658 446,656',strich=2.4,kinn=773)
V['brillenfigur']=A(augfarbe='glas',lidfarbe='glas',augen=A(rechts=A(rund=(374,476,44,40),punkt=True,pupille=(374,474,5,5.4),glanz=(-1.6,-1.9,1.4),blick=(4,3),wimpern=2.8),
  links=A(rund=(558,486,32,38),punkt=True,pupille=(558,484,4.3,5.2),glanz=(-1.4,-1.8,1.3),blick=(2.6,3),wimpern=2.8)),
 brauen=A(rechts=(310,466,400),links=(540,612,416)),mund='380,652 430,654 480,654 522,648',strich=2.6,kinn=780)
V['pinkfigur']=A(augen=A(rechts=A(weiss='326,384! 344,358 376,348 410,360 426,388! 402,404 370,408 342,400',pupille=(381,380,4.6,5.4),iris=(8.6,9.8),irisrand=1.8,glanz=(-2.8,-3.4,2),blick=(8,2.4),wimpern=3.6,unterlinie=1.6),
  links=A(weiss='514,386! 526,360 548,350 572,362! 575,390 556,402 530,398',pupille=(547,379,3.8,5.2),iris=(7,9.4),irisrand=1.8,glanz=(-2.2,-3.4,1.8),blick=(5,2.4),wimpern=3.6,unterlinie=1.6)),
 brauen=A(rechts=(312,437,305),links=(510,568,310)),mund='396,482 440,490 488,490 530,480',strich=2.6,kinn=592)
V['wuschelfigur']=A(augfarbe='auge',irisfarbe='linie',pupillenfarbe='iris',lidfarbe='gelb',augen=A(rechts=A(rund=(300,334,34,34),pupille=(300,334,6.6,7.8),iris=(8.4,9.6),glanz=(-2.6,-3.4,2),blick=(4.4,3.6),wimpern=2.6,unterlinie=1.6),
  links=A(rund=(432,330,34,34),pupille=(432,330,6.6,7.8),iris=(8.4,9.6),glanz=(-2.6,-3.4,2),blick=(4.4,3.6),wimpern=2.6,unterlinie=1.6)),
 brauen=A(rechts=(254,330,298),links=(404,466,295)),mund='260,414 300,402 350,400 410,402 456,412',strich=2.8,kinn=500)
V['rapfigur']=A(augen=A(links=A(weiss='394,320! 412,300 438,302 455,322! 440,338 410,336',pupille=(426,319,3.7,4.2),glanz=(-1.2,-1.4,1),blick=(4.4,1.6),wimpern=3.4,unterlinie=2.2),
  rechts=A(weiss='242,280! 266,260 298,260 312,280! 296,294 264,292',pupille=(283,273,3.7,4.2),glanz=(-1.2,-1.4,1),blick=(5,1.4),wimpern=3.4,unterlinie=2.2)),
 brauen=A(rechts=(230,350,250),links=(372,482,280)),mund='252,428 300,438 350,450 398,452',strich=2.8,kinn=550)
V['tollenfigur']=A(augen=A(rechts=A(weiss='316,414! 334,396 370,392 392,408 388,434 360,444 332,434',pupille=(357,418,4.4,4.6),glanz=(-1.4,-1.6,1.1),blick=(4.6,1.8),wimpern=2.6,unterlinie=1.8),
  links=A(weiss='474,430! 488,420 506,426 508,446 494,458 476,450',pupille=(488,438,3.4,4.4),glanz=(-1.1,-1.5,.9),blick=(2.2,1.4),wimpern=2.4,unterlinie=1.6)),
 brauen=A(rechts=(284,436,345),links=(468,524,364)),mund='330,566 380,574 430,574 466,566',strich=2.8,kinn=702)
V['rotfigur']=A(augen=A(rechts=A(weiss='184,334! 204,316 238,314 262,332! 240,350 206,350',pupille=(226,332,4.2,4.3),glanz=(-1.3,-1.5,1.1),blick=(5,1.6),wimpern=3,unterlinie=1.7),
  links=A(weiss='354,326! 372,308 402,306 422,322! 402,340 372,340',pupille=(392,322,4.2,4.3),glanz=(-1.3,-1.5,1.1),blick=(4.2,1.6),wimpern=3,unterlinie=1.7)),
 brauen=A(rechts=(160,284,310),links=(328,428,284)),mund='216,476 260,488 310,490 360,484 392,468',strich=2.8,kinn=640)
V['bartfigur']=A(augen=A(rechts=A(weiss='146,290! 168,272 200,270 224,290! 208,306 170,307',pupille=(188,286,4.1,4.3),glanz=(-1.3,-1.4,1),blick=(5,1.5),wimpern=3,unterlinie=1.7),
  links=A(weiss='292,290! 312,273 338,271 354,285! 336,303 308,303',pupille=(323,286,4.1,4.3),glanz=(-1.3,-1.4,1),blick=(3.8,1.5),wimpern=3,unterlinie=1.7)),
 brauen=A(rechts=(118,250,264),links=(274,380,262)),mund='178,425 214,428 250,430 288,427 320,422',strich=2.6,kinn=596,enger=1.2)
V['blondfigur']=A(lidfarbe='glas',augen=A(rechts=A(weiss='174,346! 190,334 230,334 246,346! 240,370 210,380 182,370',pupille=(212,350,2.4,2.4),iris=(4.4,4.4),glanz=(-1.3,-1.4,.9),blick=(5,2),wimpern=2.4),
  links=A(weiss='324,344! 340,332 376,332 392,344! 386,368 358,377 332,368',pupille=(358,348,2.4,2.4),iris=(4.4,4.4),glanz=(-1.3,-1.4,.9),blick=(4.6,2),wimpern=2.4)),
 brauen=A(rechts=(148,258,282),links=(306,408,280)),mund='214,488 260,498 310,498 360,482',strich=2.8,kinn=624)
V['lederfigur']=A(augen=A(rechts=A(weiss='256,303! 270,286 302,286 328,305! 310,322 274,325',pupille=(290,304,4.7,4.7),glanz=(-1.4,-1.5,1.1),blick=(4.6,1.5),wimpern=2.6,unterlinie=1.6),
  links=A(weiss='400,297! 418,278 454,277 476,294! 458,312 418,313',pupille=(437,295,4.7,4.7),glanz=(-1.4,-1.5,1.1),blick=(5,1.5),wimpern=2.6,unterlinie=1.6)),
 brauen=A(rechts=(248,344,270),links=(372,482,262)),mund='306,460 350,468 400,466 444,454',strich=2.8,kinn=582)
V['baerenfigur']=A(augen=A(rechts=A(rund=(416,266,47,43),pupille=(430,277,10.2,10.6),blick=(4,3),wimpern=3,unterlinie=2),links=A(rund=(630,256,45,42),pupille=(644,267,9.8,10.4),blick=(4,3),wimpern=3,unterlinie=2)),
 brauen=A(rechts=(352,470,210),links=(576,694,202)),mund='452,428 500,422 560,422 616,426',strich=3,kinn=636)
V['festivalfigur']=A(lidfarbe='lila',irisfarbe='linie',pupillenfarbe='rot',augen=A(rechts=A(rund=(410,522,40,29),pupille=(418,516,2.5,2.5),iris=(5.2,5.2),glanz=(-1.4,-1.6,.9),blick=(4.6,2),wimpern=2.6,unterlinie=1.4),
  links=A(rund=(637,481,37,22),pupille=(645,475,2.5,2.5),iris=(5.2,4.6),glanz=(-1.4,-1.6,.9),blick=(4,1.6),wimpern=2.6,unterlinie=1.4)),
 brauen=A(rechts=(296,500,460),links=(562,744,455)),mund='426,690 490,694 560,684 630,664 676,636',strich=2.8,kinn=840)
V['dreadfigur']=A(augen=A(links=A(rund=(780,478,88,88),pupille=(767,484,27*.28,28*.28),iris=(44*.28*1.22,46*.28*1.22),irisrand=5.4,glanz=(9,-7,6),blick=(6,4.5),wimpern=3,unterlinie=2)),
 brauen=A(links=(640,870,380),rechts=(500,580,440)),mund='548,752 620,758 710,744 790,706 846,650',strich=2.8,kinn=932,enger=1.2)
KEEP=('zacken','licht','pupille','iris','glanz','blick','punkt','wimpern','unterlinie','irisrand')
def masse_vorn(fig,m):
    d=V[fig]; o0=m([(0,0,0)])[0]; o1=m([(100,0,0)])[0]; s=math.hypot(o1[0]-o0[0],o1[1]-o0[1])/100; M=lambda x,y:m([(x,y,0)])[0][:2]; r=lambda *v:[round(q,2) for q in v]; augen={}
    for n,a in d['augen'].items():
        w=m(a['weiss']) if 'weiss' in a else m(ellipse(*a['rund'])); o,u=raender(w); x,y=M(*a['pupille'][:2])
        augen[n]=dict(oben=o,unten=u,**({'fest':True} if 'rund' in a else {}),**{k:(list(map(lambda q:round(q,2),a[k])) if isinstance(a[k],tuple) else a[k]) for k in KEEP if k in a}); augen[n]['pupille']=r(x,y,*a['pupille'][2:])
        if 'zacken' in a: augen[n]['zacken']=[r(M(q[0],0)[0],*q[1:]) for q in a['zacken']]
    brauen={}
    for n,(a,b,y) in d['brauen'].items():
        p,q=M(a,y),M(b,y); brauen[n]=dict(mitte=r((p[0]+q[0])/2,(p[1]+q[1])/2),radius=r((q[0]-p[0])/2/.62,13),innen=1 if n=='rechts' else -1,hub=d.get('hub',3.8))
    L=abtasten(m(d['mund']),4); x0,x1=L[0][0],L[-1][0]; breit=x1-x0; kinn=M(0,d['kinn'])[1] if fig!='rapfigur' else M(320,d['kinn'])[1]; tief=kinn-max(q[1] for q in L)
    mund=dict(linie=[r(*q) for q in L],weite=round(d.get('weite',min(13,.5*tief)),1),oben=d.get('oben',8),unten=round(tief*.85,1),kinn=r(x0-breit*.6,x1+breit*.6),rand=[3,3],nah=d.get('nah',8),enger=[d.get('enger',1.9)]*2,flach=.8,**({'band':d['band']} if 'band' in d else {}))
    zonen=[(b['mitte'][0]-b['radius'][0],b['mitte'][1]-b['radius'][1],b['mitte'][0]+b['radius'][0],b['mitte'][1]+b['radius'][1]) for b in brauen.values()]
    zonen.append((min(mund['kinn'][0],x0-8),min(q[1] for q in L)-mund['oben']-9,max(mund['kinn'][1],x1+8),kinn+30))
    return dict({k:d[k] for k in('irisfarbe','pupillenfarbe') if k in d},zonen=zonen,augfarbe=d.get('augfarbe','weiss'),lidfarbe=d.get('lidfarbe','haut'),glanzfarbe='weiss',grund=False,augen=augen,brauen=brauen,mund=mund)
def verformbar(t,zonen):
    """nur Pfade, die in einer beweglichen Zone liegen, kommen in eine verformbare Gruppe"""
    o='';offen=False
    for e in re.findall(r'<[^>]+>|[^<]+',t):
        n=re.match(r'(<path[^>]*? d=")([^"]+)(".*)',e,re.S); trifft=False
        if n:
            q=pfad.lies(n[2]); R=[pfad.rahmen(x) for x in q]; hit=[z for z in zonen if any(a[0]<z[2] and a[2]>z[0] and a[1]<z[3] and a[3]>z[1] for a in R)]
            if hit:
                trifft=True
                for z in hit: q=[pfad.feiner(x,z,6) for x in q]
                e=n[1]+pfad.text(q)+n[3]
        if trifft!=offen: o+='<g data-verformbar="">' if trifft else '</g>'; offen=trifft
        o+=e
    return o+('</g>' if offen else '')
def leben(fig,koepfe,m,pal):
    """setzt die Masse in das Gesicht 'ernst' und nimmt die Zeichenmarken aus allen anderen"""
    ohne=lambda t:re.sub('[\x01-\x04]','',t); d=masse_vorn(fig,m); e=koepfe['ernst']; L=pal['linie']; line=f' d="{kurve(m(V[fig]["mund"]))}"/>'
    if e.count(line)!=1: raise ValueError(f'{fig}: Mundlinie im Gesicht ernst nicht gefunden')
    z=e.rindex(AUS)+1; e=e[:z]+'\0'+LOS+e[z:] # die lebendigen Augen liegen an der Stelle der gezeichneten
    j=e.index(line)+len(line); i=e.rindex('<path',0,j); e=e[:i]+AN+e[i:j]+AUS+e[j:]; live,augen=gesicht.lebendig(d,pal); o=''
    w=V[fig]['strich']; innen=''.join(f'<path data-innen="{n}" data-farbe="{c}" fill="{pal[c]}" d=""/>' for n,c in(('hoehle','mund'),('zunge','zunge'),('zaehne','weiss')))+''.join(f'<path data-innen="{n}" fill="none" stroke="{L}" stroke-width="{w:g}" stroke-linecap="round" d=""/>' for n in('oberlinie','unterlinie'))
    for teil in re.split('([\0-\x04][^\0-\x04]*)',e):
        if teil[:1]=='\0': o+=f'<g data-lebendig="" display="none">{live}</g>'
        elif teil[:1]==AN: o+=f'<g data-ruhend="">{teil[1:]}</g>'
        elif teil[:1]==FEST: o+=teil[1:]
        else: o+=verformbar(ohne(teil),d['zonen'])
    r={n:ohne(q) for n,q in koepfe.items()}; r['ernst']=f"<g data-gesicht='{gesicht.masse(d,augen)}'>{o}<g data-lebendig=\"\" display=\"none\">{innen}</g></g>"; return r
# ---------------------------------------------------------------- Seite: Masse aus den Formen in team.py
RUND={'wuschelfigur':dict(rund=(66,318,10.5,13.4),pupille=[61.8,318,4.2,7.4],iris=[5.6,9.4],glanz=[-1.2,-3.4,1.5],blick=[-3,3],wimpern=2.6,unterlinie=1.6,farben=dict(augfarbe='auge',lidfarbe='gelb',irisfarbe='linie',pupillenfarbe='iris')),
 'baerenfigur':dict(rund=(77,206,9.4,12.8),pupille=[80,209.5,7.4,10.4],blick=[-3,2.5],wimpern=3,unterlinie=2,farben={}),
 'festivalfigur':dict(rund=(79,208,9.4,7.6),pupille=[74.8,207,2.3,2.3],iris=[4.8,5.2],glanz=[-1,-1.6,.9],blick=[-2.6,1.8],wimpern=2.6,unterlinie=1.4,farben=dict(lidfarbe='lila',irisfarbe='linie',pupillenfarbe='rot'))}
GRUND={'wuschelfigur':lambda t:t.k('auge',66,318,10.5,2.6,13.4),'baerenfigur':lambda t:t.k('linie',78,207,12.5,0,16.5),'festivalfigur':lambda t:t.f('linie','62,206! 72,194 92,194 106,204! 96,220 78,222 66,216')}
def seite(fig,d):
    if fig in RUND: a=dict(RUND[fig]); farben=a.pop('farben'); w=ellipse(*a.pop('rund')); a['fest']=True
    else: x,y,p,q=d['iris']; farben=dict(lidfarbe='glas') if fig=='blondfigur' else dict(lidfarbe=V[fig]['lidseite']) if 'lidseite' in V[fig] else {}; w=d['weiss']; a=dict(pupille=[x-.4,y,p*.5,q*.55],iris=[p,q],glanz=[-.6,-1.3,max(.9,.24*p)],blick=[-min(3,p),1.6],wimpern=3,unterlinie=1.5)
    o,u=raender(w); dazu=lambda pal:(str(GRUND[fig](Teil(pal))) if fig in GRUND else '','')
    if fig not in RUND and fig not in('elfe','grossauge','dreadfigur'):
        # das Oberlid reicht ueber die Oeffnung hinaus und liegt etwas hoeher; hinteres Ende und Unterlidlinie bleiben stehen
        l=abtasten(d['lid'],8); hoch=lambda x:next((p[1]+(q[1]-p[1])*(x-p[0])/(q[0]-p[0]) for p,q in zip(l,l[1:]) if p[0]<=x<=q[0]),None); o=[[x,min(y,hoch(x) or y)] for x,y in o]; o[0]=u[0]=[o[0][0],round(o[0][1]+.4,2)]; o[-1]=u[-1]=[o[-1][0],round(o[-1][1]+.4,2)]
        o=[[x,round(y,2)] for x,y in o]; v0=[round(z,2) for z in l[0]]; o,u=[v0]+o,[v0]+u; zu=pts(d['zu']); a['fest']=True; a['zu']=[[round(z,2) for z in q] for q in abtasten([(*v0,0),(*zu[1][:2],0),(zu[2][0]-1.5,zu[2][1]-.6,0),(*o[-1],0)],4)]; nach=[tuple(o[-1])]+[q for q in l if q[0]>o[-1][0]]; del a['unterlinie']
        dazu=lambda pal:(str(Teil(pal).l(d['unten_lid'],1.5)),str(Teil(pal).l([nach[0],nach[len(nach)//2],nach[-1]],3)))
    b=pts(d['braue']); bx,by=[q[0] for q in b],[q[1] for q in b]; m=pts(d['oben']); v,h=m[0],m[-1]; r=lambda *q:[round(z,2) for z in q]
    for k in('pupille','iris','glanz','blick'):
        if k in a: a[k]=r(*a[k])
    return dict(dazu=dazu,zone=(min(bx+[v[0]])-20,min(by)-8,max(bx+[h[0]])+22,max(v[1],h[1])+34),grund=False,glanzfarbe='weiss',**farben,augen=dict(nah=dict(oben=o,unten=u,**a)),
     brauen=dict(nah=dict(mitte=r((min(bx)+max(bx))/2,sum(by)/len(by)),radius=r((max(bx)-min(bx))/2/.62,13),innen=-1,hub=3.6)),
     mund=dict(profil=True,mitte=r(v[0]+2,v[1]),radius=[17,12],vor=3.4,ecke=r(*h[:2]),eckradius=[26,20]))
def anmelden(F):
    for f in V: gesicht.S[f]=seite(f,F[f])
