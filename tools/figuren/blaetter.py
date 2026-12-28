"""Bandbilder, Uebersicht und Farbblatt"""
from paket import *
D={'saengerin':'Sängerin','gitarrist':'Gitarrist','bassistin':'Bassistin','schlagzeuger':'Schlagzeuger'}
def lies(fn,pre):
    t=open(fn).read(); vb=[float(v) for v in re.search(r'viewBox="([^"]+)"',t)[1].split()]; i=t.index('>',t.index('<svg'))+1; b=re.sub(r'<title>.*?</title>','',t[i:t.rindex('</svg>')]); return vb,b.replace('id="',f'id="{pre}-')
def band(name,L,rand=30,farbe=None):
    """L: (figur,datei,x-Abstand zum Vorgaenger,y-Versatz)"""
    x=0; o=[]; H=max(lies(VERZ[f]+f'svg/{n}.svg',f)[0][3]+dy for f,n,_,dy in L); teile_=[]
    for f,n,dx,dy in L: vb,b=lies(VERZ[f]+f'svg/{n}.svg',f); x+=dx; teile_.append((f,f'<g id="{f}" transform="translate({x-vb[0]:.1f} {H-vb[3]-vb[1]-dy+0:.1f})">{b}</g>')); x+=vb[2]
    z=[t for _,t in sorted(teile_,key=lambda q:{'schlagzeuger':0,'saengerin':3}.get(q[0],1))]; w=x+2*rand; h=H+2*rand
    schreibe(Z+f'band/{name}.svg',f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{-rand} {-rand} {w:.0f} {h:.0f}"><title>{name}</title>{"".join(z)}</svg>'); png(Z+f'band/{name}.svg',Z+f'band/{name}.png',1600)
    t=open(Z+f'band/{name}.svg').read(); p=kontur(Z+f'band/{name}.svg',[-rand,-rand,w,h]); t=t.replace('</title>',f'</title><path id="kontur" fill="{CREME}" d="{p}"/>',1); schreibe(Z+f'band/{name}_hell.svg',t)
T=lambda x,y,s,t,f='#131211',a='middle',w='normal':f'<text x="{x:.0f}" y="{y:.0f}" font-family="Alata,DejaVu Sans" font-size="{s}" text-anchor="{a}" font-weight="{w}" fill="{f}">{t}</text>'
def uebersicht():
    """je Figur eine Zeile: Mimik, dann alle Posen im gleichen Massstab"""
    y=130; o=[]; W=0
    for f in FIG:
        P=json.load(open(f'set/posen_{f}.json')); K=sorted(glob.glob(Z+f'teile/{f}/kopf_*.svg'),key=lambda k:('neutral' not in k,k)); hz=720; o.append(T(40,y+34,34,D[f],a='start')); y+=60; x=40; ko=[]
        for j,k in enumerate(K):
            b=lies(k,f'{f}-k{j}')[1]; nm=k.split('_')[-1][:-4]; cx,cy={'saengerin':(300,165),'gitarrist':(250,170),'bassistin':(220,260),'schlagzeuger':(290,170)}[f]; s=.95 if f!='bassistin' else .78; o.append(f'<g transform="translate({x+175+(j%2)*350-cx*s:.0f} {y+165+(j//2)*365-cy*s:.0f}) scale({s})">{b}</g>'+T(x+175+(j%2)*350,y+352+(j//2)*365,19,nm,'#555'))
        x+=740
        for p in [p for p in P if not p.startswith('seite') and p!='ruecken_jubel']+['|']+[p for p in P if p.startswith('seite') or p=='ruecken_jubel']:
            if p=='|': W=max(W,x); x=780; y+=hz+130; continue
            n=p+('_neutral' if P[p]['kopf'] else ''); vb,b=lies(VERZ[f]+f'svg/{n}.svg',f'{f}-{p}'); s=.47; w=vb[2]*s; o.append(f'<g transform="translate({x-vb[0]*s:.0f} {y+hz-20-(vb[1]+vb[3])*s:.0f}) scale({s})">{b}</g>'+T(x+w/2,y+hz+12,19,p.replace('_',' '),'#555')); x+=w+34
        W=max(W,x); y+=hz+70
    o.append(T(40,y+30,34,'Instrumente',a='start')); y+=60; x=40
    for n in('gitarre','bass','mikro','schlagzeug','sticks'):
        vb,b=lies(Z+f'instrumente/{n}.svg','i-'+n); s=min(300/vb[3],620/vb[2]); o.append(f'<g transform="translate({x-vb[0]*s:.0f} {y+300-(vb[1]+vb[3])*s:.0f}) scale({s:.3f})">{b}</g>'+T(x+vb[2]*s/2,y+335,19,n,'#555')); x+=vb[2]*s+60
    y+=370; t=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W:.0f} {y:.0f}"><rect width="100%" height="100%" fill="#fff"/>{T(40,78,52,"Jeff Dich Festival: Band-Figuren",a="start")}{"".join(o)}</svg>'; schreibe('/tmp/ue.svg',t); subprocess.run(['rsvg-convert','--unlimited','-w','3600','/tmp/ue.svg','-o',Z+'Uebersicht.png'],check=True)
def palette():
    TX=dict(haut='Haut',haar='Haar',iris='Augen',lippen='Lippen',jeans='Jeansweste',shirt='Shirt',top='Top',schwarz='Hose, Leder',metall='Metall'); W=dict(saengerin=['haut','haar','iris','lippen','jeans','shirt'],gitarrist=['haut','haar','iris'],bassistin=['haut','haar','iris','lippen','top'],schlagzeuger=['haut','haar','jeans','shirt'])
    G_=dict(schwarz='Hose, Leder',metall='Metall',weiss='Augenweiß, Zähne',mund='Mund',zunge='Zunge',rot='Gitarre, Trommeln',creme='Schlagbrett, Felle',holz='Hals, Sticks',orange='Bass',messing='Becken',flamme='Flammen'); from karte import farbe
    R_=[('Gilt für','Material','Farbe')]; o=[]; x=40
    for f in FIG:
        vb,b=lies(VERZ[f]+'svg/front_neutral.svg','p-'+f); s=.62; w=700; o.append(T(x+w/2,70,34,D[f])+f'<g transform="translate({x+w/2-(vb[0]+vb[2]/2)*s:.0f} {110+960-(vb[1]+vb[3])*s:.0f}) scale({s})">{b}</g>')
        for i,k in enumerate(W[f]): c=farbe(f,k); X=x+w/2-330+(i%3)*224; Y=1110+(i//3)*116; o.append(f'<rect x="{X:.0f}" y="{Y}" width="210" height="56" rx="8" fill="{c}" stroke="{TINTE}" stroke-width="2"/>'+T(X+105,Y+78,19,TX[k])+T(X+105,Y+99,17,c.upper(),'#666')); R_.append((D[f],TX[k],c.upper()))
        x+=w+20
    o.append(T(40,1392,28,'Gemeinsam',a='start'))
    for i,(k,n) in enumerate([*G_.items(),('linie','Linie')]): c=TINTE if k=='linie' else FEST[k]; X=40+i*238; o.append(f'<rect x="{X}" y="1412" width="222" height="56" rx="8" fill="{c}" stroke="{TINTE}" stroke-width="2"/>'+T(X+111,1490,18,n)+T(X+111,1511,17,c.upper(),'#666')); R_.append(('alle',n,c.upper()))
    t=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {x+20} 1540"><rect width="100%" height="100%" fill="#fff"/>{"".join(o)}</svg>'; schreibe('/tmp/pa.svg',t); subprocess.run(['rsvg-convert','--unlimited','-w','2900','/tmp/pa.svg','-o',Z+'Farbpalette.png'],check=True); schreibe(Z+'Farbpalette.tsv','\ufeff'+'\r\n'.join('\t'.join(r) for r in R_)+'\r\n')
def inventar():
    IN={'mikro':'Mikrofon','gitarre':'Gitarre','bass':'Bass','schlagzeug':'Schlagzeug','sticks':'Schlagzeug'}; R_=[('Figur','Datei','Pose','Mimik','Ansicht','Instrument','Farben','Animation')]
    for f in FIG:
        P=json.load(open(f'set/posen_{f}.json'))
        for fn in sorted(glob.glob(VERZ[f]+'svg/*.svg')):
            n=os.path.basename(fn)[:-4]; m=re.search(r'_(neutral|lachen|singen|schreien|grinsen|zwinkern)$',n); p=n[:m.start()] if m else n; i=next((v for k,v in IN.items() if k in p),'ohne'); a='von hinten' if p.startswith('ruecken') else 'von der Seite' if p.startswith('seite') else 'von vorn, Kopf im Dreiviertelblick' if p=='front' else 'Dreiviertelansicht'; R_.append((f,n,p,m[1] if m else '–',a,i,str(len(farben(fn))),'ja' if n.endswith('_neutral') else '–'))
    schreibe(Z+'Inventar.tsv','\ufeff'+'\r\n'.join('\t'.join(r) for r in R_)+'\r\n'); print(len(R_)-1,'Zeilen, Farben je Motiv',min(int(r[6]) for r in R_[1:]),'bis',max(int(r[6]) for r in R_[1:]))
if __name__=='__main__':
    band('band_stehend',[('gitarrist','stehend_neutral',0,30),('saengerin','haende_huefte_neutral',-70,0),('schlagzeuger','verschraenkt_neutral',-60,40),('bassistin','faeuste_neutral',-40,10)])
    band('band_buehne',[('gitarrist','gitarre_rockt_grinsen',0,60),('saengerin','mikro_singend_singen',-100,0),('schlagzeuger','am_schlagzeug_schreien',-215,330),('bassistin','bass_buehne_lachen',-150,50)])
    band('band_unterwegs',[('gitarrist','seite_gehen',0,0),('saengerin','seite_gehen',-60,0),('schlagzeuger','seite_gehen',-60,0),('bassistin','seite_gehen',-60,0)])
    subprocess.run([SVGO,'--config','../kopf/svgo.config.mjs','-q','-f',Z+'band','-o',Z+'band'],check=True); inventar(); uebersicht(); palette()
