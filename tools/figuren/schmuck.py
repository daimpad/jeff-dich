"""Halsband und Armbaender der Bassistin in den fertigen Motiven, als geschlossene Baender mit Nieten:

    python3 tools/figuren/schmuck.py

Die nachverfolgten Zeichnungen hatten hier nur Bruchstuecke. Das Band der Pose "front" ist das Vorbild und bleibt, wie es ist.
Mehrfach anwendbar. Laeuft nach schattenton.mjs, danach band-licht.mjs, bilder.py und tools/umgebungen/bauen.py ausfuehren."""
import math,pathlib,re
TINTE,LEDER,LEDERTON,METALL,HAUTTON,HELL='#131211','#3A3F47','#31363D','#C9CED2','#4B8033','#FBF6E9'
# Mittellinie, halbe Breite, Nieten (Lage auf der Mittellinie 0..1), Schatten auf der Haut (Versatz x, y)
POSEN=dict(
 bass_ruhig=dict(unten=[([(457,692),(460,712),(462,730)],8,[.62],None)],
  oben=[([(246,472),(256,480),(270,485.5),(290,484),(309,476),(323,466)],11.5,[.12,.32,.52,.72,.9],(0,6)),([(89,761),(114,767),(141,760)],14,[.18,.5,.82],(6,5))]),
 bass_buehne=dict(unten=[([(630,640),(649,664),(675,681)],15,[.45,.8],None)],
  oben=[([(347,470),(354,480),(366,488),(386,491.5),(406,487),(425,478),(434,471)],11.5,[.12,.32,.52,.72,.9],(0,6)),([(170,764),(197,767),(224,759)],14.5,[.18,.5,.82],(0,5))]),
 verschraenkt=dict(unten=[],
  oben=[([(190,474),(200,482),(218,487.5),(240,484),(259,476),(271,467)],11.5,[.12,.32,.52,.72,.9],(0,6)),([(203,622),(206,645),(204,669)],15.5,[.2,.52,.84],(6,0))]),
 faeuste=dict(unten=[],
  oben=[([(209,475),(219,483),(234,487.5),(251,484),(268,476),(284,467)],11.5,[.12,.32,.52,.72,.9],(0,6)),([(47,834),(76,842),(104,842)],15.5,[.2,.5,.8],(0,4)),([(390,845),(421,848),(453,847)],17,[.18,.5,.82],(0,4))]))
def kurve(p,n=8):
    q=[p[0],*p,p[-1]]; aus=[]
    for i in range(1,len(q)-2):
        a,b,c,d=q[i-1:i+3]
        for k in range(n): t=k/n; aus.append(tuple(.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3) for j in(0,1)))
    return aus+[p[-1]]
def band(p,h,nieten,schatten,hell=False):
    m=kurve(p); N=[]
    for i in range(len(m)): a,b=m[max(i-1,0)],m[min(i+1,len(m)-1)]; l=math.dist(a,b); N.append(((a[1]-b[1])/l,(b[0]-a[0])/l))
    rand=lambda s,v=(0,0),e=0:[(x+n[0]*s+v[0],y+n[1]*s+v[1]) for (x,y),n in list(zip(m,N))[e:len(m)-e]]
    d=lambda *r:'M'+'L'.join('%.1f %.1f'%c for c in [*r[0],*r[1][::-1]])+'Z'
    f=lambda d,farbe,strich='':f'<path data-schmuck="" d="{d}" fill="{farbe}"{strich}/>'
    if hell: return f(d(rand(-h),rand(h)),HELL,f' stroke="{HELL}" stroke-width="24" stroke-linejoin="round"')
    w=2*h*.19; o=f(d(rand(-h,e=5 if len(p)==3 else 4),rand(h,schatten,5 if len(p)==3 else 4)),HAUTTON) if schatten else ''
    o+=f(d(rand(-h),rand(h)),LEDER)+f(d(rand(h*.45),rand(h)),LEDERTON)+f(d(rand(-h),rand(h)),'none',f' stroke="{TINTE}" stroke-width="4.4" stroke-linejoin="round"')
    for t in nieten: x,y=m[round(t*(len(m)-1))]; o+=f'<circle data-schmuck="" cx="{x:.1f}" cy="{y:.1f}" r="{w-.6:.1f}" fill="{METALL}" stroke="{TINTE}" stroke-width="2.6"/>'
    return o
def ersetze(text,pose,vor=''):
    text=re.sub(r'<(?:path|circle) data-schmuck=""[^>]*>','',text); b=POSEN[pose]
    def setze(t,muster,inhalt):
        if not inhalt: return t
        m=re.search(muster,t); assert m,(pose,muster); return t[:m.start()]+inhalt+t[m.start():]
    if '<path id="kontur"' in text and not vor: text=setze(text,'<g id="koerper"',''.join(band(*x,hell=True) for x in b['oben'][1:]+b['unten'])) # helle Kontur um die Armbaender
    text=setze(text,f'<g id="{vor}instrument"',''.join(band(*x) for x in b['unten']))
    return setze(text,rf'(?:<g transform="[^"]*">\s*<g class="nick">\s*<g transform="[^"]*">\s*)?<g id="{vor}kopf"|</svg>',''.join(band(*x) for x in b['oben']))
if __name__=='__main__':
    o=pathlib.Path(__file__).resolve().parents[2]/'shared/brand/figuren'; zahl=0
    A=[(f,p,'') for p in POSEN for f in [*o.glob(f'bassistin/*/{p}*.svg'),o/f'teile/bassistin/koerper_{p}.svg']]
    A+=[(o/f'band/{n}{z}.svg',p,'bassistin-') for n,p in(('band_stehend','faeuste'),('band_buehne','bass_buehne')) for z in('','_hell')]
    for f,p,v in A:
        alt=f.read_text(); n=ersetze(alt,p,v)
        if n!=alt: f.write_text(n); zahl+=1
    print(zahl,'Dateien')
