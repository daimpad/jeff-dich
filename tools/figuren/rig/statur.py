"""Statur: gibt fertig gezeichneten Figuren einen eigenen Koerperbau. Die Zeichnung bleibt dieselbe, nur die Punkte wandern:
Schultern, Brust, Bauch und Huefte werden breiter oder schmaler, Arme und Beine kraeftiger oder duenner, die Beine laenger oder kuerzer.
Strichstaerken, Gesicht, Haende und Schuhe behalten ihre Form, die Drehpunkte wandern mit. Nur Figuren mit einem Eintrag in STATUR
werden veraendert, alle anderen bleiben unberuehrt."""
import re,math
from frontal import K
STATUR={}
NEUTRAL=dict(schulter=1,brust=1,bauch=1,huefte=1,arm=1,bein=1,mitte=0,kopf=0,abstand=0,hand=1,tief=1,ruecken=.45,unterarm=None,knie=None,saum=None,hosenlang=0,schuh=1,hals=0,vor=0,seite=None) # seite: abweichende Werte nur fuer die Seitenansicht; vor: Hosensaum nach vorn
def statur(fig,**w): STATUR[fig]={**NEUTRAL,**w}
def _weich(t): t=max(0,min(1,t)); return t*t*(3-2*t)
def _stufen(y,p):
    """weicher Verlauf durch die Stuetzpunkte p"""
    if y<=p[0][0]: return p[0][1]
    for (a,u),(b,v) in zip(p,p[1:]):
        if y<=b: return u+(v-u)*_weich((y-a)/(b-a))
    return p[-1][1]
def _gerade(y,p):
    if y<=p[0][0]: return p[0][1]+(y-p[0][0])
    for (a,u),(b,v) in zip(p,p[1:]):
        if y<=b: return u+(v-u)*(y-a)/(b-a)
    return p[-1][1]+(y-p[-1][0])
class Form:
    def __init__(s,w,S,E,H,hu,kn,kc,mitte=0,seite=False):
        s.w=w; s.S,s.E,s.H,s.hu,s.kn,s.kc,s.m,s.seite=S,E,H,hu,kn,kc,mitte,seite
        ob=322 if seite and S[1]>366 else 300 # breite Figuren: der Hals beginnt tiefer
        s.senk=[(ob,ob+w['kopf']),(588,588+w['mitte']),(kc[1]-70,kc[1]-70),(1100,1100)]
        q=lambda n:1+(w[n]-1)*(w['tief'] if seite else 1)
        s.breit=[(ob,1),(S[1]-32,q('schulter') if not seite else 1+(w['schulter']-1)*.6),(430,q('brust')),(515,q('bauch')),(588,q('huefte'))]
    def v(s,y): return _gerade(y,s.senk)
    def a(s,y): return _stufen(y,s.breit)
    def rumpf(s,x,y):
        k=s.a(y)
        if s.seite and x>s.m and k>1: k=1+(k-1)*s.w['ruecken'] # Bauch waechst nach vorn, der Ruecken kaum
        return s.m+(x-s.m)*k,s.v(y)
    def _achse(s,y,p):
        if y<=p[0][1]: return p[0][0]
        for a,b in zip(p,p[1:]):
            if y<=b[1]: return a[0]+(b[0]-a[0])*(y-a[1])/(b[1]-a[1])
        return p[-1][0]
    def arm(s,x,y):
        return s._arm(x,y,s.w['arm'])
    def unterarm(s,x,y): return s._arm(x,y,s.w['unterarm'] or s.w['arm'])
    def _arm(s,x,y,dick):
        S,E,H=s.S,s.E,s.H; w=s.w; d0=0 if s.seite else S[0]*(s.a(S[1])-1); f=max(0,min(1,(y-S[1])/(H[1]-S[1])))
        c=s._achse(y,(S,E,H)); d=d0+(0 if s.seite else w['abstand'])*_weich(f*1.4); t=_stufen(y,[(S[1]-10,min(dick,1.12)),(E[1],dick),(H[1],1+(dick-1)*(.45 if dick<1.4 else .8))]) # weite Aermel bleiben bis zum Buendchen weit
        yy=s.v(y) if y>=S[1] else s.v(S[1])+(y-S[1])*(min(w['arm'],1.3)*.5+.5)
        return c+d+(x-c)*t,yy
    def hand(s,x,y):
        X,Y=s.arm(s.H[0],s.H[1]); h=s.w['hand']; return X+(x-s.H[0])*h,Y+(y-s.H[1])*h
    def bein(s,x,y):
        hu,kn,kc=s.hu,s.kn,s.kc; w=s.w; d=0 if s.seite else hu[0]*(s.a(588)-1); u=w['saum'] or 1+(w['bein']-1)*.35; k=w['knie'] or w['bein']
        c=s._achse(y,(hu,kn,kc)); t=_stufen(y,[(hu[1],w['bein']),(kn[1],k),(kc[1]-70,u),(kc[1]-20,u if w['saum'] else 1)]); d*=1-.55*_weich((y-hu[1])/(kc[1]-hu[1]))
        lang=w['hosenlang']*_weich((y-kn[1])/(kc[1]-70-kn[1])) if y<kc[1]-20 else 0 # lange Hosen fallen ueber die Schuhe
        if s.seite and y<kc[1]-20: d-=w['vor']*_weich((y-hu[1])/(kc[1]-70-hu[1]))
        return c+d+(x-c)*t,s.v(y)+lang
    def fuss(s,x,y):
        X,Y=s.bein(s.kc[0],s.kc[1]); h=s.w['schuh']; return X+(x-s.kc[0])*h,1003+(y-1003)*h
    def f(s,ort): return getattr(s,ort)
_ZAHL=re.compile(r'-?\d+(?:\.\d+)?')
def _z(v): return f'{v:.1f}'.rstrip('0').rstrip('.') or '0'
def _attr(tag,n):
    m=re.search(rf'\b{n}="([^"]*)"',tag) or re.search(rf"\b{n}='([^']*)'",tag); return m and m[1]
def _setze(tag,n,v): return re.sub(rf'(?<![\w-]){n}="[^"]*"',f'{n}="{v}"',tag,count=1)
def _ort(st):
    o='rumpf'
    for t in st:
        if t=='kopf' or t.startswith('kopf'): return 'kopf'
        if t.startswith('hand_'): o='hand'
        elif t.startswith('fuss_'): o='fuss'
        elif t.startswith('unterarm_') and o!='hand': o='unterarm'
        elif t.startswith('oberarm_') and o not in('hand','unterarm'): o='arm'
        elif t.startswith('schub:unterschenkel_'): o='fuss'
        elif t.startswith(('oberschenkel_','unterschenkel_')) and o!='fuss': o='bein'
    return o
def anwenden(svg,form):
    """verschiebt alle Punkte einer fertigen Zeichnung; der Kopf wird als Ganzes geschoben"""
    dh=form.w['kopf']+form.w['hals']; schub={}
    st=[]; o=[]; pos=0
    def punkt(ort,x,y): return (x,y+dh) if ort=='kopf' else form.f(ort)(x,y)
    ends=dict(oberarm=(lambda:form.E[:2],'arm'),unterarm=(lambda:form.H[:2],'arm'),oberschenkel=(lambda:form.kn[:2],'bein'),unterschenkel=(lambda:form.kc[:2],'fuss'))
    for m in re.finditer(r'<(/?)(\w+)((?:"[^"]*"|\'[^\']*\'|[^>"\'])*)>',svg):
        o.append(svg[pos:m.start()]); pos=m.end(); tag=m[0]; name=m[2]
        if name=='g':
            if m[1]:
                n=st.pop(); o.append('</g></g>' if n=='kopf*' else tag); continue
            t=_attr(tag,'data-teil'); neu=t or ''
            if t:
                px,py=float(_attr(tag,'data-px')),float(_attr(tag,'data-py')); ort='kopf' if t=='kopf' else _ort(st+[t]) if not t.startswith(('hand_','fuss_','figur')) else 'hand' if t.startswith('hand') else 'fuss' if t.startswith('fuss') else 'rumpf'
                if 'kopf' in st or 'kopf*' in st: x,y=px,py
                else: x,y=punkt(ort,px,py)
                tag=_setze(_setze(tag,'data-px',f'{x:g}' if x==px else f'{x:.2f}'),'data-py',f'{y:g}' if y==py else f'{y:.2f}')
                if t=='kopf' and dh: tag+=f'<g transform="translate(0 {dh:g})">'; neu='kopf*'
            dreh=re.search(r'rotate\((\S+) (\S+) (\S+)\)',tag) # gedrehte Ebenen der Seitenansicht: Mitte wandert mit
            if dreh and form.seite:
                ort=_ort(st); ort='bein' if ort=='rumpf' else ort
                if ort in('bein','fuss'): x,y=form.f(ort)(float(dreh[2]),float(dreh[3])); tag=tag.replace(dreh[0],f'rotate({dreh[1]} {x:.2f} {y:.2f})')
            k=_attr(tag,'data-kurz'); s_=_attr(tag,'data-schub'); n=k or s_
            if n:
                teil=n.rsplit('_',1)[0]; b0,ort=ends[teil]; b0=b0(); b=form.f(ort)(*b0)
                if k: a0=(float(_attr(tag,'data-px')),float(_attr(tag,'data-py')))
                else: a0=(b0[0]-float(_attr(tag,'data-dx')),b0[1]-float(_attr(tag,'data-dy')))
                a=form.f('bein' if ort=='fuss' else ort)(*a0)
                if k: tag=_setze(_setze(_setze(tag,'data-px',f'{a[0]:.2f}'),'data-py',f'{a[1]:.2f}'),'data-achse',f'{math.degrees(math.atan2(b[1]-a[1],b[0]-a[0]))-90:.1f}')
                else: tag=_setze(_setze(tag,'data-dx',f'{b[0]-a[0]:.2f}'),'data-dy',f'{b[1]-a[1]:.2f}')
            if not tag.endswith('/>'): st.append(neu or ('schub:'+s_ if s_ else ''))
        elif name in('path','ellipse') and not m[1]:
            ort=_ort(st)
            if ort!='kopf' and 'data-innen' not in tag:
                F=form.f(ort)
                if name=='path':
                    d=_attr(tag,'d')
                    if d:
                        z=lambda q:' '.join(_z(c) for i in range(0,len(q),2) for c in F(float(q[i]),float(q[i+1])))
                        tag=_setze(tag,'d',''.join(b+(z(_ZAHL.findall(r)) if r.strip() else '') for b,r in re.findall(r'([MLCZ])([^MLCZ]*)',d)))
                else:
                    x,y=F(float(_attr(tag,'cx')),float(_attr(tag,'cy'))); tag=_setze(_setze(tag,'cx',_z(x)),'cy',_z(y))
        o.append(tag)
    return ''.join(o)+svg[pos:]
def frontal(fig,svg):
    if fig not in STATUR: return svg
    d=K[fig]; q=re.search(r'data-teil="fuss_links" data-px="([^"]*)" data-py="([^"]*)"',svg)
    return anwenden(svg,Form(STATUR[fig],d['schulter'],d['ellbogen'],d['hand'],d['huefte'],d['knie'],(float(q[1]),float(q[2]))))
def seitlich(fig,svg,d):
    if fig not in STATUR: return svg
    return anwenden(svg,Form({**STATUR[fig],**(STATUR[fig]['seite'] or {})},d['schulter'],d['ellbogen'],d['hand'],d['huefte'],d['knie'],d['knoechel'],d.get('rumpfmitte',128),True))
