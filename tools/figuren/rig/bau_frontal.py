"""Setzt Front- und Rueckansicht zu beweglichen SVGs zusammen: python3 bau_frontal.py <zielordner> [<ordner figuren/teile>]
Ansatz fuer geschlossene Umrisse: Zwei Glieder teilen sich am Gelenk einen Kreis. Beide sind ringsum geschlossen gezeichnet,
danach deckt ein Flicken (Flaeche ohne Linie) die Linien zu, die innen liegen. Das haelt bei jedem Winkel."""
import json,math,pathlib,re,sys
import statur
from form import Teil,pts,kurve,abtasten,bogen,innen,sichel,WK,WI
from figuren import PAL,ALLG
from rig import rand,achse,kette
from frontal import K
import team,koepfe,rollstuhl,grundpose,gesicht,instrument,schlagzeug
import haende,rueckseite
HIER=pathlib.Path(__file__).resolve().parent
VORLAGE=dict(saengerin=(.745,243.3,32.3,26.7),gitarrist=(.726,300,35.4,17),bassistin=(.668,231.7,41.5,17),schlagzeuger=(.671,325.4,29.6,29)) # Massstab, Mitte, Oberkante, Zielhoehe
def sym(s):
    """rechte Haelfte von oben nach unten -> ganze geschlossene Form"""
    p=pts(s); return p+[(-x,y,c) for x,y,c in reversed(p) if abs(x)>.01]
def spiegel(s): return [(-x,y,c) for x,y,c in pts(s)]
def dicht(p,n=5): p=pts(p); return abtasten(p+[p[0]],n)[:-1]
def halb(p,c,a,ab):
    """Teil des Vielecks, der in Richtung a (Grad) weiter als ab von c liegt"""
    ux,uy=math.cos(math.radians(a)),math.sin(math.radians(a)); d=lambda q:(q[0]-c[0])*ux+(q[1]-c[1])*uy-ab; o=[]
    for u,v in zip(p,p[1:]+p[:1]):
        a0,b0=d(u),d(v)
        if a0>=0: o.append(u)
        if (a0>=0)!=(b0>=0): t=a0/(a0-b0); o.append((u[0]+(v[0]-u[0])*t,u[1]+(v[1]-u[1])*t))
    return o
def eck(p): return 'M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in p)+'Z'
def glied(k0,z0,inn,aus,k1=None,z1=None):
    """geschlossener Umriss: Kappe um k0, Aussenseite, Kappe um k1 (oder gerades Ende), Innenseite zurueck"""
    w0=rand(k0[:2],z0,k0[2])[2]; o=bogen(*k0,w0+90,w0+270,11)+pts(aus)
    if k1: w1=rand(k1[:2],z1,k1[2])[2]; o+=bogen(*k1,w1-90,w1+90,11)
    return [(*q[:2],len(q)>2 and q[2]) for q in o+pts(inn)[::-1]]
def lage(form,x,y,m):
    return [(abs(x)+a*m,y+b*m,c) for a,b,c in pts(form)]
STIEFEL_VORN=dict(schaft='57,856! 58,880 60.5,905 60,928 60,952! 112,952! 109.5,928 106.5,905 106.5,880 107,856!',
 fuss='60,938 57,950 56.5,966! 57,973.5 70,981! 72,991 80,998 92,1002 108,1003.5 124,1002.5 135,999.5 139.5,994 139.5,986 137,979 135,969 126.5,957 117,945 112,934',
 linien=['57,966 65,970 71,977 78,985 92,991 110,992.5 126,990.5 137,983','77,975 80,962 91,955 106,955 117,960','74,864 74,890 77,915 80,936 77,950','95,864 96,890 100,915 105,934 114,948',
 '74.5,873 95,877','74.2,883 95.6,887','75,893.5 96.4,897','76,904 98,907.5','77.4,914.5 100,917.5','79,925 102.5,928','79.8,936 106,938'])
STIEFEL_HINTEN=dict(schaft='57,856! 58,885 60,910 62,932 62,955! 110,955! 109,932 107,910 106.5,885 107,856!',
 fuss='61.5,936 61,955 60,985! 60.5,995 64,1001 76,1003.5 98,1003.5 110,1001 113.5,995 114,988! 124,987.5 132,984 136,977! 136.5,967 131,956 121,948 110.5,943',
 linien=['60.5,985 74,988.5 98,989 114,987','114,982 126,980 136,973','80.5,864 82,900 82,940','88.5,864 90,900 91,940','62,945 72,940 98,940 110,946','66,942 67,962 65,984','105,943 107,962 108,985','70,872 74,874','97,873 101,871'])
CHUCK_VORN=dict(schaft='57,856! 58,880 60.5,905 60,928 60,952! 112,952! 109.5,928 106.5,905 106.5,880 107,856!',
 fuss='60,938 58,955 62,972 70,985! 71,997 84,1002 108,1004 128,1002 139.5,996! 139,984 134,966 124,950 112,934',linien=['64,876 66,900 65,926','103,876 103,900 106,926'])
CHUCK_HINTEN=dict(schaft='57,856! 58,885 60,910 62,932 62,955! 110,955! 109,932 107,910 106.5,885 107,856!',
 fuss='61.5,936 61,955 59,984! 58.5,996 64,1001 76,1003.5 98,1003.5 110,1001 113.5,997! 125,995 137,990! 137,976 131,956 121,948 110.5,943',linien=['78,864 79,900 78,930','91,864 91,900 92,930'])
# Schuhe ohne Schnuerung: glatter Schuh und Gummistiefel, gleiche Form wie der Stiefel
OHNE_SCHNUR=dict(glatt=dict(vorn=['57,966 65,970 71,977 78,985 92,991 110,992.5 126,990.5 137,983','66,952 76,944 92,941 108,944 118,954'],hinten=['60.5,985 74,988.5 98,989 114,987','114,982 126,980 136,973','62,945 72,940 98,940 110,946']),
 gummi=dict(vorn=['57,966 65,970 71,977 78,985 92,991 110,992.5 126,990.5 137,983','58,871 74,874.5 90,874.5 106,871','70,952 80,957 94,956 104,950','66,936 76,940 86,939'],hinten=['60.5,985 74,988.5 98,989 114,987','114,982 126,980 136,973','58,871 74,874.5 90,874.5 106,871','84,890 85,910 85,930']))
def chuck_fuss(t,m,vorn,feld=None):
    """Leinenschuh: weisse Kappe und Sohle mit Zierlinie"""
    if feld and vorn: t.f(feld[0],m('59.5,950! 70,960 74,974! 70,983! 63,970 60,960')).f(feld[1],m('112,940! 124,954 134,968 138,980! 128,968 114,962!')).ls([m('59.5,948 70,960 74,974'),m('112,938 114,962! 128,969')],1.4)
    if vorn:
        t.fl('kappe',m('73,988! 77,973 92,963 112,962 128,970 138,985! 120,990 96,992'),2.2).sch('kappe_s',(m('76,984 80,973 93,965 112,964'),2.4))
        t.fl('sohle',m('68,984! 78,990 96,993 118,991 139.5,982! 140,997 128,1002 108,1004 84,1002 70,997!'),2.2).l(m('70,990 82,996 104,998 124,996 139,989'),1.3)
        return t.ls([m(f'{x},{y} {x+.3},{y+3.6}') for x,y in((78,997),(87,998.6),(97,999.4),(107,999.4),(117,998.4),(127,996.6))],1)
    if feld and len(feld)>2: t.f(feld[2],m('72,934! 102,934! 104,986! 74,986!')).ls([m('72,936 72,960 74,984'),m('102,936 103,960 104,984')],1.4)
    return t.fl('sohle',m('59,984! 72,987 98,987.5 114,986 126,982 137,975! 137.5,990 126,995 113,997 98,1003.5 76,1003.5 64,1001 58.5,996!'),2.2).l(m('59,991 76,994 98,994.5 114,992 137,983'),1.3).f('kappe',m('80,962! 94,962! 94,980! 80,980!')).l(m('80,962! 94,962! 94,980! 80,980!'),1.5,True)
def chuck_schaft(t,m,vorn):
    if not vorn: return t.ls([m('62,948 86,952 110,948')],1.3)
    for i,y in enumerate((886,901,916,931,946)):
        u,v=74+i*1.6,98+i*2.2
        for a,b in(((u,y),(v,y+10)),((v,y),(u,y+10))):
            q=m([(*a,1),(*b,1)]); t.ls([q],4.4).s('weiss',[q],2.4)
        for x in(u,v): t.k('metall',*m([(x,y,0)])[0][:2],1.7,1.1)
    return t
def umschlag(t,d):
    """hochgekrempelter Saum oder Bund der Socke"""
    if 'socke' in d: t.fl('umschlag',d['socke'],WK)
    return t.fl('umschlag',d['umschlag'][0],2.4).ls(d['umschlag'][1],1.3)
def kurze_hose(t,hu,kn,d):
    """Hosenbein bis zum halben Oberschenkel mit Aufschlag"""
    t.fl('shorts',glied(hu,kn,d['innen'],d['aussen'])).sch('shorts_s',(d['aussen'],8))
    for q in d.get('taschen',[]): t.fl('shorts',q,2.2)
    return t.fl('saum',d['saum'],2.4).ls(d['linien'],1.3)
def stiefel(d,t):
    x0,k,y0,y1=d['stiefel']; return lambda s:[(x0+(x-57)*k,y0+(y-862)*(y1-y0)/142,c) for x,y,c in pts(s)]
def g(teil,p,inh): return f'<g data-teil="{teil}" data-px="{p[0]:g}" data-py="{p[1]:g}">{inh}</g>'
def kurz(teil,a,b,inh): return f'<g data-kurz="{teil}" data-px="{a[0]:g}" data-py="{a[1]:g}" data-achse="{math.degrees(math.atan2(b[1]-a[1],b[0]-a[0]))-90:.1f}">{inh}</g>'
def schub(teil,a,b,inh): return f'<g data-schub="{teil}" data-dx="{b[0]-a[0]:g}" data-dy="{b[1]-a[1]:g}">{inh}</g>'
def naht(teil,inh): return f'<g data-flicken="{teil}">{inh}</g>'
def davor(teil,inh): return f'<g data-davor="{teil}" display="none">{inh}</g>'
def am_instrument(d,vorn,pal):
    """Instrument zwischen den Armen. Von vorn liegt es vor dem Greifarm, von hinten vor der Schlaghand; steuerung-frontal.js
    fuehrt die Haende nach data-spiel an Hals und Saiten"""
    i=d['spielt']; w=math.radians(i['winkel']); c,s_=math.cos(w),math.sin(w); M=((c,-s_),(s_,c),(0,0)); x,y=i['ort']; g_=lambda t:t if vorn else f'<g transform="scale(-1 1)">{t}</g>'
    bild=instrument.zeichnung(i['name'],(0,0),((1,0),(0,1),(0,0)),vorn,pal); finger=f'<g data-griffstelle="">{instrument.griff_finger(Teil(pal),i.get('hand',1))}</g>'; ellbogen=i['ellbogen']
    m=instrument.mass(i,M,ellbogen=ellbogen,ruhe=[round(x+i['schlag'][0]*c+i['schlag'][1]*s_,1),round(y-i['schlag'][0]*s_+i['schlag'][1]*c,1)])
    return g_(f"<g data-spiel='{m}' data-name=\"{i['name']}\" display=\"none\"><g data-lage=\"\" transform=\"translate({x} {y})\"><g transform=\"rotate({-i['winkel']})\">{(bild+finger) if vorn else finger+bild}</g></g></g>")
def gurt(d,vorn,pal):
    """Tragegurt ueber der linken Schulter; steuerung-frontal.js zieht ihn bis zum Gurtknopf des Instruments nach"""
    if 'spielt' not in d: return ''
    i=d['spielt']['gurt']; q=dict(i['vorn' if vorn else 'hinten'],knopf=(lambda m:m.HORN if vorn else m.ENDE)(instrument.MODELLE[d['spielt']['name']]))
    t=instrument.gurt(q,i['breite'],pal); return t if vorn else f'<g transform="scale(-1 1)">{t}</g>'
def baue(fig,sicht,teile):
    d=K[fig]; v=d['vorn' if sicht=='vorn' else 'hinten']; vorn=sicht=='vorn'; pal={**ALLG,**(instrument.FARBEN if 'spielt' in d else {}),**(schlagzeug.FARBEN if d.get('raum',{}).get('name')=='schlagzeug' else {}),**PAL[fig]}; N=lambda:Teil(pal)
    seiten=('links','rechts') if vorn else ('rechts','links'); paar=lambda f:(f(seiten[0]),'<g transform="scale(-1 1)">'+f(seiten[1])+'</g>'); beide=lambda f:''.join(paar(f))
    flick=lambda farbe,p:f'<path data-farbe="{farbe}" fill="{pal[farbe]}" d="{eck(p)}"/>'
    fein='fein' in d; arm=d.get('armfarbe','haut'); arm_u=d.get('unterarmfarbe',arm); halb_=arm!=arm_u; S,E,H=d['schulter'],d['ellbogen'],d['hand']; ez=achse(S,E,H); hu,kn=d['huefte'],d['knie']
    def druck(n,s):
        """Aufdruck oder Aufnaeher je Seite: aufdruck[n](t,s,vorn,m); m=-1 auf dem gespiegelten Glied, damit Schrift lesbar bleibt"""
        f=d.get('aufdruck',{}).get(n)
        if not f: return ''
        t=N(); f(t,s,vorn,1 if s==seiten[0] else -1); return str(t)
    # ---------- Arme
    OA=glied((*S[:2],S[2]-(7 if 'aermel' in d else 0)),E,*d['oberarm'],E,ez); UA=glied(E,ez,*d['unterarm'],(*H[:2],haende.RUND*H[3]/100*H[4]),(H[0]*2-E[0],H[1]*2-E[1])) if fein else glied(E,ez,*d['unterarm']); w=rand(E[:2],ez,E[2])[2]
    lin=v.get('armlinien',d.get('armlinien',{}))
    A=N().fl(arm,OA).ls(lin.get('ober',[]) or ['0,0 0,0']) if lin.get('ober') else N().fl(arm,OA)
    if 'schatten' in d: A.sch(arm+'_s',*d['schatten']['ober'])
    if 'oberarmfarbe' in d: d['oberarmfarbe'](A)
    if 'aermel' in d: A.fl('shirt',d['aermel'])
    if not fein and 'aermel' in d.get('schatten',{}): A.sch('shirt_s',*d['schatten']['aermel'])
    if fein and 'aermel' in d: A.sch('top_s',*d['schatten']['aermel']).ls(d['aermellinien'],1.5)
    B=N().fl(arm_u,UA)
    if 'schatten' in d: B.sch(arm_u+'_s',*d['schatten']['unter'])
    if 'unterarmflecken' in d: d['unterarmflecken'](B)
    if 'manschette' in d: d['manschette'](B)
    ul_=str(N().ls(lin['unter'])) if lin.get('unter') else ''
    if vorn: B.roh(ul_)
    bd=d['band'] or ('',[]); Bd=N() if fein else N().fl('schwarz',bd[0]) if bd[0] else N().f('haut',[(*q,True) for q in d['naht']]) if not fein else Bd
    for x,y in bd[1]: Bd.k('metall',x,y,bd[2])
    if len(bd)>3: Bd.ls(bd[3])
    def deckel(s):
        h=lambda m:haende.Hand(pal,H[:2],H[2],H[3],H[4]*m); o=''
        for seite,(fern,m) in dict(a=(not vorn,1),b=(vorn,-1)).items():
            for n,u in(('offen',haende.OFFEN),(haende.GEBALLT,haende.umriss_von('faust',fern))): o+=f'<g data-variante="{n}" data-seite="{seite}"{"" if (seite,n)==("a","offen") else " display=\"none\""}>{haende.deckel(h(m),u)}</g>'
        return g('hand_'+s,H,o)
    offen,faust=(haende.offen_fein,haende.faust_fein) if fein else (haende.offen,haende.faust)
    spielt=d.get('spielt')
    def hand(s=None):
        h=lambda m:haende.Hand(pal,H[:2],H[2],H[3],H[4]*m); o=''
        for seite,(fern,m) in dict(a=(not vorn,1),b=(vorn,-1)).items():
            ins=lambda n,T:f'<g data-instrument="{n}" display="none">{T}</g>'
            o+=f'<g data-variante="offen" data-seite="{seite}"{"" if seite=="a" else " display=\"none\""}>{offen(h(m),fern).T}</g>'
            o+=f'<g data-variante="faust" data-seite="{seite}" display="none">{ins("mikro",haende.mikro(h(m)).T)}{ins("stick",haende.stick(h(m)).T)}{"".join(ins(n,z(h(m)).T) for n,z in d.get("haelt",{}).items())}{faust(h(m),fern).T}</g>'
            for n in haende.STRECK: o+=f'<g data-variante="{n}" data-seite="{seite}" display="none">{haende.geste(h(m),n,fern,fein).T}</g>'
        return o
    unterarm=lambda s,extra='':g('unterarm_'+s,E,schub('unterarm_'+s,E,H,g('hand_'+s,H,hand(s)))+kurz('unterarm_'+s,E,H,str(B))+schub('unterarm_'+s,E,H,'' if arm_u!='haut' else deckel(s) if fein else str(Bd)))
    kurze=d.get('arme',{}) # Seite -> Gelenkkreis, in dem ein kuerzerer Arm ohne Hand endet
    def stumpf(s): K1=kurze[s]; return glied(E,ez,[],[],K1,(K1[0]*2-E[0],K1[1]*2-E[1]))
    ganz=unterarm; unterarm=lambda s:g('unterarm_'+s,E,kurz('unterarm_'+s,E,H,str(N().fl('haut',stumpf(s)).sch('haut_s',([(*q[:2],False) for q in stumpf(s)[-2:]+stumpf(s)[:2]],7))))) if s in kurze else ganz(s)
    ux,uy=E[0]-S[0],E[1]-S[1]; ul=math.hypot(ux,uy); SK=(round(S[0]-ux/ul*S[2],2),round(S[1]-uy/ul*S[2],2))
    weit=lambda q:q+4 if kurze else 1.25*q+6 # bei kurzen Armen reicht der Aermel fast bis zum Ellbogen
    flA=flick(arm,innen(halb(dicht(OA),E,w,-weit(E[2]))))+(str((lambda q:(d['oberarmfarbe'](q),q)[1])(N())) if 'oberarmfarbe' in d else ''); flB=lambda s:flick(arm,innen(halb(dicht(stumpf(s) if s in kurze else UA),E,w+180,-weit(E[2]))))
    if vorn:
        arm_oben=beide(lambda s:g('oberarm_'+s,S,kurz('oberarm_'+s,SK,E,str(A)+druck('oberarm',s))))
        arm_unten=paar(lambda s:g('oberarm_'+s,S,schub('oberarm_'+s,SK,E,unterarm(s)+(str(N().f(arm,bogen(*E[:2],E[2]-WK/2-.05,0,340,18)).l(bogen(*E,w-90,w+90,11),WK))+g('unterarm_'+s,E,str(N().l(bogen(*E,w-90,w+90,11),WK))) if halb_ else ''))+kurz('oberarm_'+s,SK,E,flick(arm,innen(halb(dicht(OA),E,w,-E[2]-2)))+str(N().ls(lin.get('ober',[]))) if halb_ else naht('oberarm_'+s,flA))))
    else:
        arm_unten=paar(lambda s:g('oberarm_'+s,S,schub('oberarm_'+s,SK,E,unterarm(s))))
        arm_oben=beide(lambda s:g('oberarm_'+s,S,kurz('oberarm_'+s,SK,E,str(A)+druck('oberarm',s))+('' if halb_ else naht('oberarm_'+s,schub('oberarm_'+s,SK,E,g('unterarm_'+s,E,kurz('unterarm_'+s,E,H,flB(s))+ul_))))))
    ra=d.get('raum'); im_raum={}
    if 'spielt' in d or ra:
        sp=d.get('spielt') or {**ra}; Z=instrument.Spielarm(S,E,H,OA,UA,pal,arm); achsel=sp['achsel']; rand_=''.join(f'!{x},{y} ' for x,y in achsel)
        ln=lambda n:Z.schatten(n,d['schatten']['ober' if n=='ober' else 'unter'])+Z.linien(n,lin.get(n,[])); HD=lambda:haende.Hand(pal,(0,0),0,H[3],H[4])
        if ra: hd_=dict.fromkeys(('links','rechts'),(str(haende.mikro(HD()).T) if ra['name']=='mikro' else '')+str(faust(HD(),not vorn).T))
        else:
            greif=f'<g transform="rotate({-sp["winkel"]})">{instrument.griff_handflaeche(N(),sp.get('hand',1),vorn)}</g>'
            zupf=instrument.schlaghand(sp['name'],haende.Hand(pal,(0,0),0,H[3],H[4])).T; hd_={'links':greif,'rechts':zupf}
        stab=schlagzeug.stock(pal) if ra and ra['name']=='schlagzeug' else ''
        def unten(s):
            if not vorn: return Z.gruppe(s,stab+Z.am_gelenk('hand',hd_[s])+Z.ganz('unter')+ln('unter')+Z.am_gelenk('band',str(Bd)))
            q=Z.ab('ober',ra.get('ab',.42) if ra else .42)
            return Z.gruppe(s,stab+Z.am_gelenk('hand',hd_[s])+Z.strich('ober',q,False,rand_)+Z.strich('unter')+Z.flaeche('ober',innen(q),rand_)+(ln('ober') if ra else '')+Z.flaeche('unter',innen(Z.dicht('unter')))+('' if ra else ln('ober'))+ln('unter')+Z.am_gelenk('band',str(Bd)))
        # Schatten nur auf dem Stueck, das ueber dem Ellbogen liegt, sonst schaut er neben dem Arm hervor
        naht_s=''.join(Z.flaeche('unter',[p for p in sichel(q,b,n=3,punkte=True) if math.dist(p,E[:2])<45],farbe=arm+'_s') for q,b in d['schatten']['unter'] if any(math.dist(p,E[:2])<45 for p in sichel(q,b,n=3,punkte=True)))+Z.linien('unter',lin.get('unter',[]))
        def oben(s): return Z.gruppe(s,Z.ganz('ober')+ln('ober')+(Z.aermel(d['aermel'],d['schatten']['aermel']) if ra and 'aermel' in d else '')+('' if vorn or (ra and ra['name']=='mikro') else f'<g data-naht-ab="{E[0]+3}">{Z.flaeche("unter",[q for q in innen(Z.dicht("unter")) if math.dist(q,E[:2])<45])}{naht_s}</g>'))
        if ra:
            nur=lambda f:(lambda s:f(s) if s in ra['arme'] else ''); im_raum=dict(unten=''.join(paar(nur(unten))),oben=beide(nur(oben)),hinten='',vorn='',ueber='',hocker=''); m=dict(schulter=[*S[:2]],z=ra['z'],faust=round(H[3]/100,3))
            if ra['name']=='schlagzeug':
                B_=schlagzeug.aufbau(schlagzeug.Sicht(sicht,pal),ra['tief'],m); im_raum.update({k:v_ for k,v_ in B_.items() if k in('hinten','vorn','hocker')},mass=B_['mass'])
                if vorn: im_raum['ueber']=B_['oben']+''.join(paar(lambda s:f'<g data-stockspitze="{s}" display="none">{stab}</g>'))
            else: im_raum['mass']=f"<g data-spiel='{schlagzeug.masse('mikro',ansicht=sicht,mund=ra['mund'],winkel=ra['winkel'],pol=ra['pol'],kopf=ra['kopf'],**m)}' data-name=\"mikro\" display=\"none\"></g>"
            if not vorn and ra['name']=='mikro': im_raum['unten']+=im_raum['oben']; im_raum['oben']='' # der angewinkelte Arm liegt ganz vor dem Koerper
            arm_unten=''.join(arm_unten)
        else:
            u=paar(unten); arm_unten=arm_unten[0]+u[0]+am_instrument(d,vorn,pal)+arm_unten[1]+u[1]; arm_oben+=beide(oben)
    else: arm_unten=''.join(arm_unten)
    # ---------- Beine
    kz=achse(hu,kn,(*[(a[0]+b[0])/2 for a,b in[(pts(d['schiene'][0])[-1],pts(d['schiene'][1])[-1])]],pts(d['schiene'][0])[-1][1]))
    OS=glied(hu,kn,' '.join(d['schenkel'][0].split()[1:]),d['schenkel'][1],kn,kz); US=glied(kn,kz,*d['schiene']); wk=rand(kn[:2],kz,kn[2])[2]
    m=stiefel(d,None); eigen=d.get('schuh'); chuck=d.get('schuhart')=='chuck' or bool(eigen); st=(CHUCK_VORN if vorn else CHUCK_HINTEN) if chuck else STIEFEL_VORN if vorn else STIEFEL_HINTEN; sf='schuh1' if chuck else 'stiefel' if 'stiefel' in pal else 'schwarz'; bs=d.get('beinschatten',{}); kc=m('86,936')[0][:2]; kr=25*d['stiefel'][1]
    SC=m(st['schaft']); i_=next(i for i,q in enumerate(SC) if q[1]>kc[1]+5); SC=SC[:i_]+bogen(*kc,kr,180,0,11)+SC[i_+2:]; fu=m(st['fuss']); FU=bogen(*kc,kr,180,360,11)[1:-1]+fu[::-1]
    def schatten(t,n):
        if n in bs: t.sch('hose_s',*bs[n])
        for q in d.get('beinstreifen',{}).get(n,[]): t.f('weiss',q)
        return t
    kh=d.get('kurzhose'); bund='shorts' if kh else 'schwarz'
    def bein(s,vorn_=False):
        r=N(); x=''
        for form,rx,ry,gr in v.get('risse',{}).get(s,[]): r.fl('haut',lage(form,rx,ry,gr),2)
        fuss=str(eigen(N().fl(sf,FU),m,vorn) if eigen else chuck_fuss(N().fl(sf,FU),m,vorn,d.get('schuhfeld',('weiss','weiss') if 'socke' in d else None)) if chuck else N().fl(sf,FU)); sch=str(N().fl(sf,SC)); fl=flick(sf,innen(halb(halb(dicht(SC),kc,90,-(kr+4)),kc,270,-7*d['stiefel'][1])))
        oben,unten=[q for q in v.get('risse',{}).get(s,[]) if q[2]<kn[1]+30],[q for q in v.get('risse',{}).get(s,[]) if q[2]>=kn[1]+30]
        R=lambda l:''.join(str(N().fl('haut',lage(*q),2)) for q in l)
        li=[] if eigen else [m(q) for q in (OHNE_SCHNUR[d['schuhart']]['vorn' if vorn else 'hinten'] if d.get('schuhart') in OHNE_SCHNUR else st['linien'])]
        schuh=sch+g('fuss_'+s,kc,fuss)+fl+g('fuss_'+s,kc,str(N().ls([q for q in li if min(p[1] for p in q)>kc[1]-1])))+str(N().ls([q for q in li if min(p[1] for p in q)<=kc[1]-1]))+(str(chuck_schaft(N(),m,vorn)) if chuck and not eigen else '')
        q0,q1=pts(d['schiene'][0]),pts(d['schiene'][1]); saum=[(q0[-1][0]+1.5,q0[-1][1]-8),(q1[-1][0]-1.5,q1[-1][1]-8)]
        schuh_=schub('unterschenkel_'+s,kn,kc,schuh); so='socke' in d # eine Socke steckt im Schuh, eine Hose faellt darueber
        us=g('unterschenkel_'+s,kn,('' if so else schuh_)+kurz('unterschenkel_'+s,kn,kc,str(umschlag(schatten(N().fl('schwarz',US),'schiene'),d) if 'umschlag' in d else (schatten(N().fl('schwarz',US),'schiene') if 'beinstreifen' in d else N().fl('schwarz',US)).l([(*saum[0],True),(*saum[1],True)],1.5))+R(unten)+(naht('oberschenkel_'+s,str(N().ls(v['schienenlinien'][:1])))+str(N().ls(v['schienenlinien'][1:])) if v.get('schienenlinien') else '')+druck('schiene',s))+(schuh_ if so else ''))
        ueber=kurz('oberschenkel_'+s,hu,kn,str(kurze_hose(N(),hu,kn,kh))) if kh and kh.get('lang') else '' # der Saum faellt ueber das Knie
        knie=schub('oberschenkel_'+s,hu,kn,R([q for q in oben if abs(q[2]-kn[1])<=25]))
        if vorn_: return davor('oberschenkel_'+s,g('oberschenkel_'+s,hu,schub('oberschenkel_'+s,hu,kn,us)+knie+ueber))
        return g('oberschenkel_'+s,hu,kurz('oberschenkel_'+s,hu,kn,str(schatten(N().fl('schwarz',OS),'schenkel'))+(str(kurze_hose(N(),hu,kn,kh)) if kh else ''))+schub('oberschenkel_'+s,hu,kn,us)+kurz('oberschenkel_'+s,hu,kn,naht('oberschenkel_'+s,flick('schwarz',innen(halb(dicht(OS),kn,wk,-weit(kn[2]))))+''.join(str(N().f('weiss',q)) for q in d.get('beinstreifen',{}).get('knie',[]))+R([q for q in oben if abs(q[2]-kn[1])>25]))+(str(N().ls(v['schenkellinien'])) if v.get('schenkellinien') else '')+druck('schenkel',s))+knie+ueber+('' if vorn else davor('oberschenkel_'+s,kurz('oberschenkel_'+s,hu,kn,str(N().fl('schwarz',OS))))))
    P=sym(d['becken']+' '+' '.join(f'{x:.1f},{y:.1f}' for x,y in bogen(*hu,0,108,8))+f' 0,{d["schritt"]}!')
    beine=str(N().fl(bund,P))+beide(bein)+f'<g data-naht="huefte">{flick(bund,innen(dicht(P)))}</g>'
    t=N()
    for q in d.get('beinstreifen',{}).get('huefte',[]): t.f('weiss',q).f('weiss',spiegel(q))
    t.ls(v['hosenlinien'])
    for q in v.get('gesaess',[]): t.fl(bund,q,2).fl(bund,spiegel(q),2)
    for q in v.get('gesaesslinien',[]): t.l(q,1.5).l(spiegel(q),1.5)
    if v.get('guertel'):
        o,u=map(pts,v['guertel']); t.fl('schwarz',[*[(-x,y,c) for x,y,c in reversed(o)][:-1],*o,*u,*[(-x,y,c) for x,y,c in reversed(u)][1:]])
        for x,y in v['nieten']: t.k('metall',x,y,v['nr']).k('metall',-x,y,v['nr']) if x else t.k('metall',x,y,v['nr'])
        for q in v.get('schlaufen',[]): t.fl('schwarz',q,2)
        if 'schnalle' in v:
            b,y0,y1=v['schnalle']; t.fl('metall',f'{-b},{y0}! {b},{y0}! {b},{y1}! {-b},{y1}!',2).fl('schwarz',f'{-b+5},{y0+5}! {b-5},{y0+5}! {b-5},{y1-5}! {-b+5},{y1-5}!',2)
    if 'kette' in v: t.roh(kette(v['kette'],pal))
    beine+=str(t)
    if vorn: beine+=beide(lambda s:bein(s,True)) # sitzend: Knie und Unterschenkel liegen vor dem Becken
    stuhl=d.get('rollstuhl')
    if stuhl: hinter,beine,vor=(rollstuhl.vorn if vorn else rollstuhl.hinten)(N,stuhl)
    # ---------- Oberkoerper: innen (steckt in der Hose), dann Weste, Arme, Kopf
    a=N(); b=N(); c=N(); deck=''
    if 'dahinter' in d and vorn: a.roh(d['dahinter'](pal,True))
    if 'kragen' in v: a.fl('jeans' if 'jeans' in pal else 'schwarz',v['kragen'])
    HA=pts(v['hals']); a.fl('haut',HA)
    if v.get('halsschatten'): a.f('haut_s',v['halsschatten']).l(HA,WK,True)
    if fig=='gitarrist' and vorn: a.ls(v['halslinien'])
    if 'hemd' in v: a.fl('shirt',sym(v['hemd']))
    if 'hemdschatten' in v: a.sch('shirt_s',*v['hemdschatten'],*[(spiegel(q),-b_) for q,b_ in v['hemdschatten']])
    if 'hemd' in v: a.ls(v['hemdlinien'])
    if 'hemd' in v and v.get('halslinien'): a.ls(v['halslinien'])
    if 'halsband' in v:
        o,u=map(pts,v['halsband']); q=N()
        for x in v.get('stacheln',[]): yy=246-abs(x)*.13; q.fl('metall',f'{x-4.6},{yy}! {x+4.6},{yy}! {x},{yy+15}!',2)
        q.fl('schwarz',[*o,*u])
        for x,y in v.get('halsnieten',[]): q.k('metall',x,y,2.4)
        halsband=str(q)
    else: halsband=''
    cx,cr=S[0],S[2]
    if 'weste' in v:
        we=v['weste']; stoff='jeans' if 'jeans' in pal else 'schwarz'; rechts=pts(we['oben'])+pts(we['arm'])[1:]+pts(we['rest'])
        if vorn: b.fl(stoff,rechts).fl(stoff,spiegel(rechts))
        else: b.fl(stoff,sym(rechts))
        for x,y in v.get('schulterstacheln',[]):
            for m_ in(1,-1): q=[(x+u,y+w_,1) for u,w_ in((-4.5,3),(5,7),(5.5,-10))]; b.fl('metall',[(m_*p[0],p[1],True) for p in q],2)
        ue=pts(we['arm'])[-1]; st_=innen(halb(halb(dicht(rechts),(cx-cr-16,0),0,0),(0,ue[1]),270,0),1.3); ob=pts(we['oben']); rand_=ob[max(i for i in range(len(ob)-1) if ob[i][2]):]+pts(we['arm'])[1:]
        for f_ in(lambda q:q,lambda q:[(-p[0],*p[1:]) for p in q]): c.roh(flick(stoff,f_(st_))).l(f_([(*p[:2],True) if i in(0,) else p for i,p in enumerate(rand_)]),WK)
        for n_ in('revers','kragenblatt'):
            if n_ in v: c.fl(stoff,v[n_],2).fl(stoff,spiegel(v[n_]),2)
        for q in v.get('taschen',[]): c.fl(stoff,q,2).fl(stoff,spiegel(q),2)
        c.ls(v['westenlinien']+[spiegel(q) for q in v['westenlinien']]) if vorn or v.get('spiegeln',True) else c.ls(v['westenlinien'])
        for q in v.get('laschen',[]): c.fl(stoff,q,2).fl(stoff,spiegel(q),2)
        if 'falten' in v: c.ls(v['falten'])
        if 'kragenhinten' in v: c.fl(stoff,v['kragenhinten'],2)
        if 'westenschatten' in v: b.sch(stoff+'_s',*v['westenschatten'],*[(spiegel(q),-b_) for q,b_ in v['westenschatten']])
        for x,y,r in v.get('knoepfe',[]): c.k('metall',x,y,r).k('metall',-x,y,r)
    if 'top' in v:
        q=halb(dicht(HA),(cx-cr-2,0),0,0)
        if 'aermel' not in d and arm=='haut': c.roh(flick('haut',innen(halb(q,(0,S[1]+cr*.55),270,0)))).roh(flick('haut',innen([(-x,y) for x,y in halb(q,(0,S[1]+cr*.55),270,0)])))
        c.ls(v['halslinien']); c.fl('top',sym(v['top']['form']))
        for q in v['top'].get('flaechen',[]): c.f('top_s',q)
        if v['top'].get('schatten'): c.sch('top_s',*v['top']['schatten'],*[(spiegel(q),-b_) for q,b_ in v['top']['schatten']])
        for f_,q,b_ in v['top'].get('teile',[]): c.fl(f_,q,b_)
        c.ls(v['top']['linien']).ls(v['top'].get('fein',[]) or ['0,400 0,400'],1.3) if fein else c.ls(v['top']['linien'])
        if 'extra' in v: v['extra'](c)
        for q in v['top'].get('schrift',[]): c.f('schrift',q)
        if 'schrift' in v['top']: c.f('top','-61,404! -54,403.5 -53,410 -61,412!').f('top','-22,406 -17,415 -22,425 -28,415')
    # ---------- Kopf
    I=lambda k:im_raum.get(k,'')
    if vorn and fig in koepfe.VORN:
        nk=(0,d['hals']); kopf=''.join(f'<g data-mimik="{n}"{"" if n=="neutral" else " display=\"none\""}>{q}</g>' for n,q in koepfe.VORN[fig](N).items())
    elif vorn:
        s_,cx_,y0_,t_=VORLAGE[fig]; p=json.loads((teile/fig/'posen.json').read_text())['front']; (ma,mc,me),(mb,md,mf)=p['kopf']
        nk=((p['nacken'][0]-cx_)*s_,(p['nacken'][1]-y0_)*s_+t_); mat=[s_*ma,s_*mb,s_*mc,s_*md,s_*(me-cx_),s_*(mf-y0_)+t_]; kopf=''
        for n in v['mimik']:
            q=(teile/fig/f'kopf_{n}.svg').read_text()
            if n=='neutral' and fig in gesicht.G: kopf+=f'<g data-mimik="{n}">{gesicht.kopf(fig,q,pal)}</g>'; continue
            q=re.sub(r'^.*?<svg[^>]*>','',q,flags=re.S).rsplit('</svg>',1)[0]; q=re.sub(r' id="([^"]*)"',r' data-farbe="\1"',q)
            kopf+=f'<g data-mimik="{n}"{"" if n=="neutral" else " display=\"none\""}>{q}</g>'
        kopf=f'<g transform="matrix({" ".join(f"{x:.4f}" for x in mat)})">{kopf}</g>'
    else: nk=(0,d['hals']); kopf=str(koepfe.HINTEN[fig](N()) if fig in koepfe.HINTEN else getattr(rueckseite,fig)(N()))
    kopf=g('kopf',nk,kopf)+(str(v['ueberkopf'](N())) if 'ueberkopf' in v else '')+(d['dahinter'](pal,False) if 'dahinter' in d and not vorn else ''); tl=(0,d['taille']); ok=lambda x:g('oberkoerper',tl,x)
    if stuhl and vorn: inh=hinter+ok(str(a))+beine+vor+ok(str(b)+arm_oben+str(c)+kopf+'<g data-platz="instrument"></g>'+arm_unten)
    elif stuhl: inh=hinter+ok(arm_unten+str(a)+str(b)+arm_oben+str(c)+kopf)+vor
    elif vorn: inh=I('mass')+I('hinten')+ok(str(a))+beine+ok(str(b)+arm_oben)+I('oben')+ok(str(c)+halsband+gurt(d,vorn,pal)+kopf+'<g data-platz="instrument"></g>'+arm_unten)+I('vorn')+I('unten')+I('ueber') if im_raum else ok(str(a))+beine+ok(str(b)+arm_oben+str(c)+halsband+gurt(d,vorn,pal)+kopf+'<g data-platz="instrument"></g>'+arm_unten)
    elif im_raum: inh=I('mass')+I('hinten')+I('unten')+ok(arm_unten+str(a))+beine+I('hocker')+ok(str(b)+arm_oben)+I('oben')+ok(str(c)+halsband+kopf)
    else: inh=ok(arm_unten+str(a))+beine+ok(str(b)+arm_oben+str(c)+halsband+gurt(d,vorn,pal)+kopf)
    if stuhl: return grundpose.svg(fig,f' data-ansicht="{sicht}"','-330 -140 660 1180',d['grund'],g('figur',(0,d['taille']),inh),sicht)
    if 'grund' in d: return grundpose.svg(fig,f' data-ansicht="{sicht}"','-330 -140 660 1180',d['grund'],g('figur',(0,d['taille']),inh),sicht,0)
    return statur.frontal(fig,f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-330 -140 660 1180" data-figur="{fig}" data-ansicht="{sicht}" stroke-linejoin="round" stroke-linecap="round">{g("figur",(0,d["taille"]),inh)}</svg>')
if __name__=='__main__':
    ziel=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else '.'); teile=pathlib.Path(sys.argv[2]) if len(sys.argv)>2 else HIER.parents[2]/'shared/brand/figuren/teile'
    for f in K:
        for s,n in(('vorn','front'),('hinten','ruecken')):
            if ('vorn' if s=='vorn' else 'hinten') in K[f]: (ziel/f'{f}_{n}.svg').write_text(baue(f,s,teile))
