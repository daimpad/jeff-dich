"""Setzt die gezeichneten Teile zu einer beweglichen Figur (SVG mit Gelenken) zusammen."""
import math,pathlib,sys
import statur
from form import zotte,Teil,pts,kurve,abtasten,bogen,innen,WK,WI
from figuren import F,PAL,ALLG
import haende,rumpf,rollstuhl,grundpose,team,gesicht,instrument,schlagzeug
BOOT_REF=(33,181,857,994)
SCHRITT=5.5 # Grad, um die das abgewandte Bein in der Ruhehaltung vorn steht
FERN=dict(arm=(-2,-4),bein=(0,-5)) # Versatz der abgewandten Glieder
def rand(c,ziel,r):
    """Beruehrpunkte links/rechts auf dem Gelenkkreis, quer zur Gliedachse c->ziel, und der Winkel der Achse"""
    dx,dy=ziel[0]-c[0],ziel[1]-c[1]; l=math.hypot(dx,dy); n=(-dy/l*r,dx/l*r)
    return (c[0]+n[0],c[1]+n[1]),(c[0]-n[0],c[1]-n[1]),math.degrees(math.atan2(dy,dx))
def e(p): return (p[0],p[1],True)
def achse(p,c,q):
    """gemeinsame Querrichtung zweier Glieder p-c-q in der Ruhehaltung: beide Umrisse treffen sich im selben Punkt"""
    u,v=(c[0]-p[0],c[1]-p[1]),(q[0]-c[0],q[1]-c[1]); a,b=math.hypot(*u),math.hypot(*v); return (c[0]+u[0]/a+v[0]/b,c[1]+u[1]/a+v[1]/b)
def unteres(T,farbe,c,r,ziel,v,h,ende=[]):
    """unteres Glied: Gelenkkreis oben mit Linie, Seiten, geschlossenes Ende"""
    T.fl(farbe,bogen(*c,r,rand(c,ziel,r)[2]-90,rand(c,ziel,r)[2]-270)+pts(v)+list(ende)+pts(h)[::-1])
def oberes(c,r,ziel):
    """oberes Glied: Kappe am unteren Gelenk ohne Linie, Seitenlinien enden auf dem Gelenkkreis"""
    a,b,w=rand(c,ziel,r); kap=bogen(*c,r-WK/2+.2,w+90,w-90); return a,b,[e(kap[0]),*kap[1:-1],e(kap[-1])]
def zeichne(fig):
    d=F[fig]; pal={**ALLG,**PAL[fig]}; N=lambda:Teil(pal); T={}; fein='fein' in d; arm=d.get('armfarbe','haut'); arm_u=d.get('unterarmfarbe',arm); sch=d.get('schatten',{})
    def fl_(t,n):
        for farbe,*l in sch.get(n,[]): t.sch(farbe,*l)
        return t
    hx,hy,hr=d['huefte']; kx,ky,kr=d['knie']; hu,kn=(hx,hy),(kx,ky)
    bx=d['boot']; sx,sy=(bx[1]-bx[0])/(BOOT_REF[1]-BOOT_REF[0]),(bx[3]-bx[2])/(BOOT_REF[3]-BOOT_REF[2])
    B=lambda s:[(bx[0]+(x-BOOT_REF[0])*sx,bx[2]+(y-BOOT_REF[2])*sy,c) for x,y,c in pts(s)]
    turn='turnschuh' in d; eigen=d.get('schuh'); stiefel=not turn and not eigen; kc=B('141.5,906')[0][:2]; r2=30.2*(sx+sy)/2; d['knoechel']=(*kc,r2)
    # Becken: Seiten laufen in den Hueftkreis
    hz=achse((hx,hy-100),hu,kn); a,b,w=rand(hu,hz,hr); t=N(); bo=bogen(hx,hy,hr,w+90,w-90,13)
    kh=d.get('kurzhose'); bund='shorts' if kh else 'schwarz'; t.fl(bund,pts(d['becken'][0])+bo+pts(d['becken'][1])); [t.f('weiss',q) for q in d.get('streifen_huefte',[])]; T['becken']=t
    # hintere Haelfte noch einmal ueber dem Bein, damit der Oberschenkel beim Schritt nach hinten geschlossen ansetzt
    q=pts(d['becken'][1]); t=N(); t.f(bund,[(hx,hy,1),e(b),*q[:-1],e(q[-1]),(hx,q[-1][1],1)]); [t.f('weiss',x) for x in d.get('streifen_huefte',[])]; T['becken_hinten']=t
    # laeuft vom Bund zur Huefte; steuerung.js kuerzt sie, wenn das Bein nach hinten schwingt
    t.roh(f'<path data-beckenlinie="{hr:g}" fill="none" stroke="{pal["linie"]}" stroke-width="{WK:g}" d="{kurve([*q[::-1],b])}"/>')
    # Oberschenkel; der abgewandte beginnt etwas schmaler, damit er ganz hinter dem Becken ansetzt
    kz=achse(hu,kn,d['knoechel']); ua,ub,kap=oberes(kn,kr,kz); v,h=pts(d['schenkel'][0]),pts(d['schenkel'][1])
    for name,rr in(('oberschenkel',hr),('oberschenkel_fern',hr-6)):
        t=N(); a,b,w=rand(hu,hz,rr); ka=bogen(hx,hy,rr-WK/2+.2,w-90,w-270,13)
        t.f('schwarz',[e(ka[0]),*ka[1:-1],e(ka[-1])]+v+kap+h[::-1]); fl_(t,'schenkel'); [t.f('weiss',q) for q in d.get('streifen_oben',[])]; t.ls(d['hosenlinien']['schenkel'])
        # der kleine Riss (zweiter Eintrag) nur vorn: hinten bliebe in der Ruhehaltung nur ein Splitter sichtbar
        for r in d['risse']['schenkel'][:2 if rr==hr else 1]: t.fl('haut',r,2)
        # erst in Richtung der Gliedachse weiter, dann zum naechsten Punkt: der Umriss knickt an der Huefte nicht
        d.get('aufdruck',{}).get('schenkel',lambda t:None)(t)
        dx,dy=math.cos(math.radians(w))*7,math.sin(math.radians(w))*7; ab=lambda p:(p[0]+dx,p[1]+dy,False)
        t.l([a,ab(a),*v,ua],WK).l([b,ab(b),*h,ub],WK)
        if kh: v2,h2=pts(kh['vorn']),pts(kh['hinten']); t.f('shorts',[e(ka[0]),*ka[1:-1],e(ka[-1])]+v2+h2[::-1]).sch('shorts_s',(kh['hinten'],9)).l([a,ab(a),*v2],WK).l([b,ab(b),*h2],WK); [t.fl('shorts',q,2.2) for q in kh.get('taschen',[])]; t.fl('saum',kh['saum'],2.4).ls(kh['linien'],1.3)
        T[name]=t
    # Unterschenkel mit Stiefelschaft
    f=N(); arc=bogen(*kc,r2,0,-180); sf='stiefel' if 'stiefel' in pal else 'schwarz'; glatt=d.get('schuhart') in('glatt','gummi')
    if eigen: eigen(f,B,kc,r2) # eigener Schuh, die Hose reicht bis auf den Spann
    elif turn: rollstuhl.sneaker_seite(f,B,kc,r2)
    else: f.fl(sf,arc+B('106,919 95,931 81,942 63,949 47,955 38.5,964 35,972! 60,980 90,981 120,975.5 150,966.5 181,959! 179,944 175,929'))
    if stiefel: f.ls([B(s) for s in(('176,934 160,943 152,966','84,941 98,951 122,956 146,955') if glatt else ('77,944 86,957 88,981','176,934 160,943 152,966','119.5,927 110,938 95,946','95,946 101,957 120,957 141,969','101,925 115,932.5','92,934 106,941'))])
    if stiefel: f.fl(sf,B('35,972! 60,980 90,981 120,975.5 150,966.5 181,959! 182,980! 166,985 148,988! 134,982! 112,990 90,994 62,992 42,988 33,982!'))
    if 'socke' in d: f.fl('umschlag',B('106,972! 113,952 118,943! 134,947 146,945! 141,960 142,977! 124,979'),1.6)
    T['fuss']=f
    t=N()
    if 'socke' in d: # Socke steckt im Schuh
        unteres(t,'schwarz',kn,kr,kz,*d['schiene']); fl_(t,'schiene').fl('umschlag',d['socke'],WK).fl('umschlag',d['umschlag'][0],2.4).ls(d['umschlag'][1],1.3); rollstuhl.sneaker_schaft(t,B,kc,r2); t.l(B('118.5,862! 177,862!'),WK)
    elif turn: rollstuhl.sneaker_schaft(t,B,kc,r2) if d.get('schaft',True) else None # unter sehr weiten Hosen verdeckt
    elif stiefel:
        if d.get('lasche',True): t.fl(sf,B('172,866! 179,845! 189,849! 182,868!'),2)
        ks=bogen(*kc,r2-WK/2+.2,180,0); t.f(sf,B('118.5,850! 120,872 116,890')+[e(ks[0]),*ks[1:-1],e(ks[-1])]+B('174,888 175.5,870 177,850!'))
        t.ls([B(s) for s in((('119.5,866 148,869 175,866',) if d['schuhart']=='gummi' else ()) if glatt else ('137,862 138.5,882 134,905 120,926.5','119,875 137.5,879','116.5,887.5 137,892','112,900 135,905','113,912 127,918','119.5,866 148,869 175,866'))])
        t.l(B('118.5,850 120,872 116,890')+[(kc[0]-r2,kc[1])],WK).l(B('177,850 175.5,870 174,888')+[(kc[0]+r2,kc[1])],WK)
    if 'socke' not in d: unteres(t,'schwarz',kn,kr,kz,*d['schiene']); fl_(t,'schiene').ls(d['hosenlinien']['schiene'])
    if 'umschlag' in d and 'socke' not in d: t.fl('umschlag',d['umschlag'][0],2.4).ls(d['umschlag'][1],1.3)
    for q in d.get('beinnieten',[]): t.k('metall',*q,2.2,1.2)
    if 'streifen' in d: t.f('weiss',d['streifen'][0]).f('weiss',d['streifen'][1])
    for r in d['risse'].get('schiene',[]): t.fl('haut',r,2)
    d.get('aufdruck',{}).get('schiene',lambda t:None)(t)
    T['unterschenkel']=t
    # Arm
    ex,ey,er=d['ellbogen']; el=(ex,ey); hd=d['hand']; t=N()
    ez=achse(d['schulter'],el,hd); ua,ub,kap=oberes(el,er,ez); v,h=pts(d['oberarm'][0]),pts(d['oberarm'][1])
    t.f(arm,list(reversed(kap))[0:0]+v+h+list(reversed(kap)))
    fl_(t,'oberarm')
    if 'oberarmfarbe' in d: d['oberarmfarbe'](t)
    t.ls(d['armlinien']['ober']) if d['armlinien']['ober'] else None
    if 'aermel' in d: t.l(v[::-1]+[ua],WK).l(h+[ub],WK).fl('shirt',d['aermel'][0]); fl_(t,'aermel').ls(d['aermel'][1])
    else: t.l([ua]+v+h+[ub],WK)
    if arm!=arm_u: t.l([(*ua,1),*[(*q[:2],0) for q in kap[1:-1]],(*ub,1)],WK)
    T['oberarm']=t
    t=N(); w_=rand(hd[:2],(hd[0]*2-ex,hd[1]*2-ey),1)[2]
    if fein: unteres(t,arm_u,el,er,ez,*d['unterarm'],bogen(*hd[:2],haende.RUND*hd[3]/100*hd[4],w_+90,w_-90,9))
    else: unteres(t,'haut',el,er,ez,*[s+'!' for s in d['unterarm']])
    fl_(t,'unterarm').ls(d['armlinien']['unter'])
    bd=d['band'] or ('',[])
    if not fein: t.fl('schwarz',bd[0]) if bd[0] else t.f('haut',[(*q,True) for q in d['naht']])
    for x,y in bd[1]: t.k('metall',x,y,bd[2])
    if len(bd)>3: t.ls(bd[3])
    if 'manschette' in d: d['manschette'](t)
    T['unterarm']=t
    for s_,k1 in d.get('arme',{}).items():
        u=N(); w0=rand(el,ez,er)[2]; q=bogen(ex,ey,er,w0+90,w0+270,11)+bogen(*k1,w0-90,w0+90,11); u.fl('haut',q); T['unterarm_'+s_]=u.sch('haut_s',(q[9:13],6)) if fein else u
    H=lambda fern=False:haende.Hand(pal,hd[:2],hd[2],hd[3],hd[4])
    for s,fe in(('nah',False),('fern',True)): T['hand_'+s]=(haende.offen_fein if fein else haende.offen)(H(),fe).T; T['faust_'+s]=(haende.faust_fein if fein else haende.faust)(H(),fe).T; T['gesten_'+s]={n:haende.geste(H(),n,fe,fein).T for n in haende.STRECK}
    T['deckel']={'offen':haende.deckel(H(),haende.OFFEN),haende.GEBALLT:haende.deckel(H(),haende.FAUST_NAH)} if fein and arm_u=='haut' else ''
    T['mikro']=haende.mikro(H()).T; T['stick']=haende.stick(H()).T; T.update({n:z(H()).T for n,z in d.get('haelt',{}).items()})
    # Guertel
    if 'guertel' in d:
        g=d['guertel']; t=N(); t.fl('schwarz',g['form'])
        for x,y in g['nieten']: t.k('metall',x,y,g['r'])
        for x,y in g['nieten'] if fig=='bassistin' else []: t.k('metall',x+1.2,y+10,g['r'])
        for x,y in g['nieten'] if fig=='saengerin' else []: t.k('metall',x+1,y+8.6,g['r'])
        t.fl('metall',g['schnalle'],2); q=pts(g['schnalle']); m=(sum(p[0] for p in q)/4,sum(p[1] for p in q)/4); t.fl('schwarz',[(m[0]+(p[0]-m[0])*.52,m[1]+(p[1]-m[1])*.62,True) for p in q],2)
        if 'kette' in g: t.roh(kette(g['kette'],pal))
        T['guertel']=t
    # Kopf
    t=N(); [zotte(t,'haar',p,b) for p,b in d.get('zotten_hinten',[])]; fl_(t.f('haut',d['gesicht']),'gesicht').l(d['gesichtlinie'],WK)
    if 'lippen' in d: t.f('lippen',d['lippen'][0])
    if d.get('gebiss'): t.fl('weiss',d['gebiss'],2).ls(d['gebisslinien'],1.5)
    t.ls(d['nase'])
    if 'schopf' in d: t.fl('haar',d['schopf'])
    if 'schopflinien' in d: t.sch('haar_s',*d['schopfschatten']).ls(d['schopflinien'],1.4)
    fl_(t.fl('haar',d['haar']),'haar'); [zotte(t,'haar',p,b) for p,b in d.get('zotten',[])]; t.ls(d['haarlinien'],*([1.3] if fein else [])); fl_(t.fl('haut',d['ohr']),'ohr').ls(d['ohrlinien'],*([1.5] if fein else []))
    for f_,q in d.get('muetze',[]): t.fl('muetze',q) if f_ in('muetze','band') else t.f('glas',q) if f_=='glas' else t.s(f_,[q],2)
    for q in d.get('bart',[]): t.f('haar',q)
    if 'haarband' in d: t.fl('gruen',d['haarband'],2.2)
    if 'kappenrippen' in d: t.ls(d['kappenrippen'],1.4)
    for x,y,r in d.get('ohrschmuck',[]): t.k('metall',x,y,r)
    T['creole']=''.join(f'<ellipse data-farbe="{q}" fill="none" stroke="{pal[q]}" stroke-width="{w}" cx="{x}" cy="{y}" rx="{12*d.get("creole_s",1):g}" ry="{16*d.get("creole_s",1):g}"/>' for x,y in d.get('creole',[]) for q,w in(('linie',7.6),('gold',4)))
    if 'kopf' in d: t=N(); d['kopf'](t)
    T['kopf']=t
    t=N(); fl_(t.f('haut',d['kiefer']),'kiefer'); 
    if 'lippen' in d: t.f('lippen',d['lippen'][1])
    t.l(d['kieferlinie'],WK); 
    if d.get('kieferlinien'): t.ls(d['kieferlinien'])
    T['kiefer']=t
    P=lambda s:' '.join(f'{x:.1f},{y:.1f}' for x,y in abtasten(s,5)); ob=abtasten(d['oben'],5); ku='M'+' '.join(f'{x:.1f} {y:.1f}' for x,y in ob)
    T['mund']=f'<g data-mund="" data-farbe="{pal["mund"]}" data-oben="{P(d["oben"])}" data-unten="{P(d["unten"])}" data-zaehne="{d.get("zaehne",0)}"><path fill="none" stroke="{pal["linie"]}" stroke-width="{WI:g}" d="{ku}"/><path data-farbe="weiss" fill="{pal["weiss"]}" d=""/></g>'+(f'<g data-zahn="{",".join(f"{v:g}" for v in pts(d["fang"])[0][:2])}">{N().fl("weiss",d["fang"],1.5)}</g>' if d.get('fang') else '')
    t=N(); x,y,r,ry=d['iris']; t.f(d.get('augfarbe','weiss'),d['weiss']); T['auge']=t
    if 'glanz' in d: t.k('linie',x,y,r,0,ry).k('iris',*d['glanz']) # ganze Oeffnung in Irisfarbe, Pupille mit Lichtpunkt wie im Kopf von vorn
    else: t.k('iris',x,y,r,0,ry).k('linie',x-.4,y,r*.5,0,ry*.55)
    t.l(d['unten_lid'],1.5).l(d['lid'],3)
    if 'lidschatten' in d: T['kopf'].f('linie',d['lidschatten'])
    if 'auge' in d: t=N(); d['auge'](t); T['auge']=t
    T['auge_zu']=N().l(d['zu'],3).l(pts(d['lid'])[:3],1.5)
    T['braue']=N().f(d.get('brauenton','linie'),d['braue'])
    if 'brille' in d: t=N(); [t.l(q,3.4,zu) for q,zu in d['brille']]; T['brille']=t
    if 'gestell' in d: t=N(); [t.l(q,4.8,zu) for q,zu in d['gestell'][1]]; [t.roh(str(N().l(q,2.4,zu)).replace(f'stroke="{pal["linie"]}"',f'data-farbe="{d["gestell"][0]}" stroke="{pal[d["gestell"][0]]}"')) for q,zu in d['gestell'][1]]; T['brille']=t
    t=N(); getattr(rumpf,fig)(t); T['oberkoerper']=t
    return T
def kette(s,pal):
    """Kettenglieder: abwechselnd breite und schmale geschlossene Ovale entlang der Linie"""
    p=abtasten(s,14); L=[0]
    for a,b in zip(p,p[1:]): L.append(L[-1]+math.dist(a,b))
    n=round(L[-1]/7.6); o=''
    for i in range(n+1):
        z=L[-1]*i/n; j=max(k for k in range(len(p)-1) if L[k]<=z+1e-6); q=(z-L[j])/max(L[j+1]-L[j],1e-6); x=p[j][0]+(p[j+1][0]-p[j][0])*q; y=p[j][1]+(p[j+1][1]-p[j][1])*q
        w=math.degrees(math.atan2(p[j+1][1]-p[j][1],p[j+1][0]-p[j][0])); o+=f'<ellipse data-farbe="metall" cx="{x:.1f}" cy="{y:.1f}" rx="5" ry="{3.2 if i%2==0 else 1.9}" fill="{pal["metall"]}" stroke="{pal["linie"]}" stroke-width="1.5" transform="rotate({w:.0f} {x:.1f} {y:.1f})"/>'
    return o
def g(teil,p,inh): return f'<g data-teil="{teil}" data-px="{p[0]:g}" data-py="{p[1]:g}">{inh}</g>'
def am_instrument(d,T,pal,ok):
    """Einschuebe fuer das Spielen im Profil. Von links gesehen kommt der Hals auf den Betrachter zu, die Greifhand ist nah;
    von rechts gesehen (Bild wird gespiegelt eingesetzt) liegt die Decke zum Betrachter, die Schlaghand ist nah"""
    i=d['spielt']; M=instrument.achsen_seite(i['winkel'],i['drehung']); N=lambda:Teil(pal); el,hd=d['ellbogen'],d['hand']; ez=achse(d['schulter'],el[:2],hd); ua,ub,kap=oberes(el[:2],el[2],ez)
    OA=pts(d['oberarm'][0])+pts(d['oberarm'][1])+list(reversed(kap)); q=Teil(pal); r=rand(el[:2],ez,el[2])[2]; UA=bogen(*el[:2],el[2],r-90,r-270)+pts(d['unterarm'][0])+pts(d['unterarm'][1])[::-1]
    OA=[(x,y,False) for x,y,*_ in OA]; UA=[(x,y,k>8) for k,(x,y,*_) in enumerate(UA)]; Z=instrument.Spielarm(d['schulter'],el,hd,OA,UA,pal); bd=d['band'] or ('',[]); Bd=N()
    if bd[0]: Bd.fl('schwarz',bd[0])
    for x,y in bd[1]: Bd.k('metall',x,y,bd[2])
    von=lambda s:f' data-von="{s}"'; o={}
    for s in('links','rechts'):
        vorn=s=='rechts'; flaeche,greifer=instrument.griff_seite(N,M,vorn,i.get('hand',1)); hand=dict(links=flaeche,rechts=str(instrument.schlaghand(i['name'],haende.Hand(pal,(0,0),0,hd[3]*.92,hd[4])).T))
        arm=lambda a,s=s,hand=hand:Z.gruppe(a,Z.seitlich(hand[a],str(Bd),d["armlinien"],dict(ober=[q for f in d["schatten"]["oberarm"] for q in f[1:]],unter=[q for f in d["schatten"]["unterarm"] for q in f[1:]]),innen),von(s)); finger=f'<g data-griffstelle="">{greifer}</g>'; bild=instrument.zeichnung(i['name'],(0,0),M,vorn,pal)
        m=instrument.mass(i,M,schulter=i['schulter'],nah=s); lage=f"<g{von(s)} data-spiel='{m}' data-name=\"{i['name']}\" display=\"none\"><g data-lage=\"\">{(bild+finger) if vorn else finger+bild}</g></g>"
        gu=[instrument.gurt(dict(start=q['start'],zug=q['zug'],knopf=getattr(instrument.MODELLE[i['name']],q['ende'])),i['gurt']['breite'],pal,von(s)) for q in i['gurt'][s]]
        o[s]=(arm,lage,gu)
    (al,gl,ul),(ar,gr,ur)=o['links'],o['rechts']
    return dict(hinten=ok(ur[0]+al('rechts')+gl+ar('links')),rumpf=ul[0]+ur[1],vorn=gr+al('links')+ar('rechts'))
def im_raum(d,pal,taille):
    """Einschuebe fuer Mikrofon und Schlagzeug im Profil; raum.js legt Arme, Haende und Stoecke"""
    ra=d['raum']; N=lambda:Teil(pal); el,hd=d['ellbogen'],d['hand']; ez=achse(d['schulter'],el[:2],hd); ua,ub,kap=oberes(el[:2],el[2],ez); r=rand(el[:2],ez,el[2])[2]; hart='aermel' in d
    OA=[(x,y,False) for x,y,*_ in pts(d['oberarm'][0])+pts(d['oberarm'][1])+list(reversed(kap))]; UA=[(x,y,k>8) for k,(x,y,*_) in enumerate(bogen(*el[:2],el[2],r-90,r-270)+pts(d['unterarm'][0])+pts(d['unterarm'][1])[::-1])]
    Z=instrument.Spielarm(d['schulter'],el,hd,OA,UA,pal); bd=d['band'] or ('',[]); Bd=N()
    if bd[0]: Bd.fl('schwarz',bd[0])
    for x,y in bd[1]: Bd.k('metall',x,y,bd[2])
    if len(bd)>3: Bd.ls(bd[3])
    sch=lambda n:[q for f in d['schatten'][n] for q in f[1:]]; o=dict(ganz='',hinten='',mitte='',vorn=''); trommelt=ra['name']=='schlagzeug'
    for von in('links','rechts'):
        k=f' data-von="{von}"'; fern='rechts' if von=='links' else 'links'
        def arm(s,f):
            HD=lambda:haende.Hand(pal,(0,0),0,hd[3],hd[4]); hand=('' if trommelt else str(haende.mikro(HD()).T))+str(haende.faust(HD(),f).T); q=Z.seitlich(hand,str(Bd),d['armlinien'],dict(ober=sch('oberarm'),unter=sch('unterarm')),innen)
            if hart: q+=Z.aermel(d['aermel'][0],sch('aermel'),d['aermel'][1])
            return Z.gruppe(s,(schlagzeug.stock(pal) if trommelt else '')+q,k) if s in ra['arme'] else ''
        m=dict(schulter=[*d['schulter'][:2]],x=ra['x'],mitte=ra['mitte'],faust=round(hd[3]/100,3)); spitze=''; B_={}
        if trommelt:
            m.pop('mitte'); B_=schlagzeug.aufbau(schlagzeug.Sicht(von,pal,ra['mitte']),ra['tief'],m); spitze=f'<g{k} data-stockspitze="{von}" display="none">{schlagzeug.stock(pal)}</g>'; mass=B_['mass']
        else: mass=f"<g data-spiel='{schlagzeug.masse('mikro',ansicht=von,mund=ra['mund'],winkel=ra['winkel'],pol=ra['pol'],kopf=ra['kopf'],**m)}' data-name=\"mikro\" display=\"none\"></g>"
        t=lambda n:B_.get(n,'').replace('data-spielteil=""','data-spielteil=""'+k); o['ganz']+=mass.replace('<g ',f'<g{k} ',1)+t('hinten'); o['mitte']+=t('mitte')+arm(fern,True); o['vorn']+=arm(von,False)+t('vorn')+t('oben')+spitze
    return o
def baue(fig):
    d=F[fig]; N=lambda:Teil({**ALLG,**PAL[fig]}); T=zeichne(fig); hu,kn,el=d['huefte'][:2],d['knie'][:2],d['ellbogen'][:2]; ho=d['hand'][:2]; kc=tuple(round(v,1) for v in d['knoechel'][:2])
    v=lambda n,t,an=True:f'<g data-variante="{n}"{"" if an else " display=\"none\""}>{t}</g>'
    ins=lambda n:f'<g data-instrument="{n}" display="none">{T[n]}</g>'
    hand=lambda s:g('hand_'+s,ho,v('offen',T['hand_'+s])+v('faust',ins('mikro')+ins('stick')+''.join(ins(n) for n in d.get('haelt',{}))+str(T['faust_'+s]),False)+''.join(v(n,t,False) for n,t in T['gesten_'+s].items()))
    arm=lambda s:g('oberarm_'+s,d['schulter'],g('unterarm_'+s,el,str(T['unterarm_'+s]) if 'unterarm_'+s in T else hand(s)+str(T['unterarm'])+(g('hand_'+s,ho,''.join(v(n,t,n=='offen') for n,t in T['deckel'].items())) if T['deckel'] else ''))+str(T['oberarm']))
    bein=lambda s:g('oberschenkel_'+s,hu,g('unterschenkel_'+s,kn,g('fuss_'+s,kc,T['fuss'] if s=='nah' else f'<g transform="rotate({-SCHRITT} {kc[0]} {kc[1]})">{T["fuss"]}</g>')+str(T['unterschenkel']))+str(T['oberschenkel' if s=='nah' else 'oberschenkel_fern']))
    taille=(hu[0],hu[1]-60); br=pts(d['braue']); bx=max(p[0] for p in br); by=sum(p[1] for p in br)/len(br)
    kf=g('kiefer',d['kieferpunkt'],T['kiefer'])+str(T['kopf'])+T['creole']; au=v('auge_offen',T['auge'])+v('auge_zu',T['auge_zu'],False); bu=str(T.get('brille',''))+g('braue',(bx,round(by,1)),T['braue'])
    kopf=g('kopf',d['nacken'],gesicht.seite(fig,kf,T['mund'],au,bu,{**ALLG,**PAL[fig]}) if fig in gesicht.S else kf+T['mund']+au+bu)
    ver=lambda q,i,n:f'<g data-ebene="{n}" transform="translate({q[0]} {q[1]})">{i}</g>'
    J=am_instrument(d,T,{**ALLG,**instrument.FARBEN,**PAL[fig]},lambda x:g('oberkoerper',taille,x)) if 'spielt' in d else dict(hinten='',rumpf='',vorn='')
    J={**dict(ganz='',mitte=''),**(im_raum(d,{**ALLG,**(schlagzeug.FARBEN if d['raum']['name']=='schlagzeug' else {}),**PAL[fig]},taille) if 'raum' in d else J)}; J.setdefault('rumpf','')
    korp=((g('oberkoerper',taille,d['dahinter']({**ALLG,**PAL[fig]})) if 'dahinter' in d else '')+J['ganz']+ver(FERN['arm'],g('oberkoerper',taille,arm('fern')),'arm_fern')+J['hinten']+ver(FERN['bein'],f'<g transform="rotate({SCHRITT} {hu[0]} {hu[1]})">'+bein('fern')+'</g>','bein_fern')+J['mitte']+str(T['becken'])+bein('nah')+str(T['becken_hinten'])+str(T.get('guertel',''))+g('oberkoerper',taille,str(T['oberkoerper'])+J['rumpf']+kopf+(str(d['ueberkopf'](N())) if 'ueberkopf' in d else '')+arm('nah')+('' if 'raum' in d else J['vorn']))+(J['vorn'] if 'raum' in d else ''))
    if 'oberschenkel_nah' in d.get('grund',{}):
        hinter,lehne,vor=rollstuhl.seite(lambda:Teil({**ALLG,**PAL[fig]})); ok=lambda x:g('oberkoerper',taille,x)
        korp=(hinter+ver(FERN['arm'],ok(arm('fern')),'arm_fern')+ver(FERN['bein'],f'<g transform="rotate({SCHRITT} {hu[0]} {hu[1]})">'+bein('fern')+'</g>','bein_fern')+lehne+str(T['becken'])+bein('nah')+str(T['becken_hinten'])+ok(str(T['oberkoerper'])+kopf)+vor+ok(arm('nah')))
        return grundpose.svg(fig,'','-190 -120 640 1160',d['grund'],g('figur',hu,korp),'seite')
    if 'grund' in d: return grundpose.svg(fig,'','-190 -120 640 1160',d['grund'],g('figur',hu,korp),'seite',0)
    return statur.seitlich(fig,f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-190 -120 640 1160" data-figur="{fig}" stroke-linejoin="round" stroke-linecap="round">{g("figur",hu,korp)}</svg>',d)
if __name__=='__main__':
    ziel=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else '.')
    for f in F: (ziel/f'{f}.svg').write_text(baue(f))
