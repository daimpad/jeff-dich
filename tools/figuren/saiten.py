"""Saiten der Gitarre und des Basses in den fertigen Motiven, vom Steg ueber den Sattel bis zu den Wirbeln:

    python3 tools/figuren/saiten.py

Ersetzt den Saitensatz in allen Motiven, Teilen, Bandbildern, Instrumenten und im Baukasten. Mehrfach anwendbar. Danach
band-licht.mjs und tools/umgebungen/bauen.py ausfuehren. Die Zahl steht hier in ZAHL und fuer die beweglichen Figuren
als "saiten" in rig/instrument.py; Wirbel und Saiten muessen gleich viele sein."""
import json,pathlib,re
ZAHL=dict(gitarre=6,bass=4)
TINTE,METALL='#131211','#C9CED2'
uG=lambda x,y:(170+x*.5776,400+y*.5776); uB=lambda x,y:(20+x*.5998,470+y*.6)
# Steg oben und unten, Sattel oben und unten, Wickelstifte, Strichstaerke
SATZ=dict(
 gitarre=(uG(240,585),uG(270,640),uG(976,146),uG(998,183),[uG(1006+i*26,110-i*7) for i in range(6)],1.5),
 bass=(uB(76,662),uB(108,718),uB(985,182),uB(1004,223),[uB(*c) for c in((1024,150),(1074,137),(1125,124),(1176,112))],2))
def saitensatz(name):
    b0,b1,n0,n1,stifte,w=SATZ[name]; n=ZAHL[name]; assert n==len(stifte),'Saiten und Wirbel'
    zw=lambda p,q,t:(p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t); d=''
    for i in range(n): t=(i+.7)/(n+.4); d+='M%.1f %.1fL%.1f %.1fL%.1f %.1f'%(*zw(b0,b1,t),*zw(n0,n1,t),*stifte[i])
    linie=lambda f,b:f'<path data-saiten="{name}" d="{d}" stroke="{f}" stroke-width="{b:g}" stroke-linejoin="round" stroke-linecap="round" fill="none"/>'
    punkte=''.join(f'<circle data-saiten="{name}" cx="{x:.1f}" cy="{y:.1f}" r="3.4" fill="{METALL}" stroke="{TINTE}" stroke-width="1.6"/>' for x,y in stifte) if name=='gitarre' else '' # beim Bass schon gezeichnet
    return linie(TINTE,w+1.3)+linie(METALL,w)+punkte # ohne eigene Gruppe, damit die Teile einfache Gruppen bleiben
ALT=re.compile(r'(?:<path d="[Mm][^"A-Zac-z]*[Ll]?[^"A-Za-z]*" stroke="#\w+" stroke-width="1\.\d+" stroke-linecap="round" fill="none"/>){4,}|(?:<(?:path|circle) data-saiten="[^>]*>)+')
def ersetze(text):
    def neu(m):
        if (g:=re.match(r'<\w+ data-saiten="(\w+)"',m[0])): return saitensatz(g[1])
        teile=re.findall(r'<path[^>]*>',m[0]); start=[tuple(map(float,re.findall(r'-?\d*\.?\d+',re.search(r' d="([^"]*)"',t)[1])[:2])) for t in teile]
        for name in SATZ: # vier alte Saiten am Steg erkennen, Buende davor oder danach bleiben
            b0,b1=SATZ[name][:2]; soll=[(b0[0]+(b1[0]-b0[0])*(i+.7)/4.4,b0[1]+(b1[1]-b0[1])*(i+.7)/4.4) for i in range(4)]
            for k in range(len(teile)-3):
                if all(abs(p[0]-q[0])<.3 and abs(p[1]-q[1])<.3 for p,q in zip(start[k:],soll)): return ''.join(teile[:k])+saitensatz(name)+''.join(teile[k+4:])
        return m[0]
    return ALT.sub(neu,text)
if __name__=='__main__':
    o=pathlib.Path(__file__).resolve().parents[2]/'shared/brand/figuren'; zahl=0
    for f in [*o.glob('*/svg/*.svg'),*o.glob('*/hell/*.svg'),*o.glob('*/animiert/*.svg'),*o.glob('teile/*/*.svg'),*o.glob('band/*.svg'),*o.glob('instrumente/*.svg'),*o.glob('baukasten/*.json')]:
        alt=f.read_text()
        if f.suffix=='.json': n=re.sub(r'"(?:[^"\\]|\\.)*"',lambda m:json.dumps(ersetze(json.loads(m[0])),ensure_ascii=False) if 'stroke-linecap' in m[0] else m[0],alt)
        else: n=ersetze(alt)
        if n==alt: continue
        f.write_text(n); zahl+=1
    print(zahl,'Dateien')
