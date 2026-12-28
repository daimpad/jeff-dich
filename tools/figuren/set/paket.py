from PIL import Image
import glob,os,re,json,shutil,subprocess,zipfile
def fr(f,i): im=Image.open(f); im.seek(i); return im.convert('RGBA')
P=[('schlagzeuger/webp/spielt_schreiend_nicken.webp',470,(385,40)),('gitarrist/webp/stand_gitarre_nicken.webp',600,(60,85)),('bassistin/webp/stand_bass_nicken.webp',600,(850,85)),('saengerin/webp/buehne_mikro_nicken.webp',555,(400,165))]
F=[]
for i in range(40):
    c=Image.new('RGBA',(1300,740),(0,0,0,0))
    for f,h,p in P: x=fr(f,i); c.alpha_composite(x.resize((round(x.width*h/x.height),h),Image.LANCZOS),p)
    F.append(c)
b=F[0].getbbox(); b=(b[0]-8,b[1]-8,b[2]+8,b[3]+14); F=[f.crop(b) for f in F]
F[0].save('band/band_nicken.webp',save_all=True,append_images=F[1:],duration=50,loop=0,quality=66,method=4,alpha_quality=75); F[0].save('band/band_stand.png')
O='Jeff-Dich-Band-Set'; os.makedirs(O,exist_ok=True)
INFO={ # Ansicht, Instrument, Anmerkung
'saengerin':{'huefte_ohne':('fast frontal, Blick rechts','','Gürtelschnalle leicht unterbrochen'),'arme_unten_ohne':('fast frontal, Blick rechts','',''),'mikro_ruhig':('fast frontal, Blick rechts','Mikrofon',''),'mikro_singend':('fast frontal, Blick rechts','Mikrofon',''),'sprung_mikro':('Dreiviertel rechts','Mikrofon','keine Animation'),'buehne_mikro':('Dreiviertel rechts','Mikrofon','unscharfe Vorlage; Mikrofonkabel entfernt'),'gesang_gitarre':('Dreiviertel rechts','Gitarre schwarz, Mikrofon','Vorlage flächiger gezeichnet als die übrigen'),'instrument_gitarre_schwarz':('Aufsicht','Gitarre schwarz','verdeckte Teile rekonstruiert'),'instrument_mikrofon':('diagonal','Mikrofon','frei gezeichnet')},
'gitarrist':{'stand_frontal_ohne':('frontal, Blick links','','Sohle rechts gerade abgeschnitten'),'breitbeinig_ohne':('Dreiviertel rechts','',''),'stand_locker_ohne':('Dreiviertel rechts','',''),'stand_gitarre':('Dreiviertel rechts','Gitarre rot/creme','Halsende und Kopfplatte ergänzt'),'gitarre_tief':('Dreiviertel rechts','Gitarre rot','Vorlage flächiger als die übrigen; Augen wie im Original ohne Pupillen'),'solo_gitarre':('Dreiviertel rechts','Gitarre rot, spitze Kopfplatte','Augen wie im Original ohne Pupillen'),'spielt_lachend':('Dreiviertel rechts','Gitarre rot/creme','Halsende und Kopfplatte ergänzt'),'sprung_gitarre':('Dreiviertel rechts','Gitarre rot/creme','Oberkörper wie spielt_lachend; keine Animation'),'buehne_gitarre':('Dreiviertel rechts','Gitarre rot','schwächste Vorlage, gröbere Schatten; Augen wie im Original ohne Pupillen'),'instrument_gitarre_rot':('Aufsicht','Gitarre rot','passt genau zu gitarre_tief')},
'bassistin':{'huefte_ohne':('Dreiviertel links','',''),'arme_unten_ohne':('Dreiviertel links','',''),'verschraenkt_ohne':('Dreiviertel links','',''),'stand_bass':('Dreiviertel links','Bass',''),'spielt_lachend':('Dreiviertel links','Bass','Körper wie stand_bass'),'rockt_bass':('Dreiviertel links','Bass','Körper wie stand_bass'),'spielt_augen_zu':('Dreiviertel links, Hals links','Bass','Haut dunkler als in den übrigen Posen'),'buehne_bass':('Dreiviertel links, breiter Stand','Bass','Kontur an den Armen leicht uneben'),'instrument_bass':('Aufsicht diagonal','Bass','')},
'schlagzeuger':{'verschraenkt_frontal_ohne':('frontal','',''),'verschraenkt_frontal_sticks':('frontal','Sticks',''),'verschraenkt_dreiviertel_ohne':('Dreiviertel links','',''),'verschraenkt_kette_ohne':('Dreiviertel links','','mit Gürtelkette, Ohrring und Hauern'),'spielt_schreiend':('Dreiviertel links','Schlagzeug rot',''),'spielt_flach':('Dreiviertel links','Schlagzeug rot','gleiche Pose wie spielt_schreiend, kaum Schatten'),'vor_schlagzeug_sticks':('frontal','Schlagzeug rot, Sticks',''),'spielt_lachend':('fast frontal','Schlagzeug rot, Sticks','Aufbau mit zwei Hängetoms, linke Becken fehlen'),'sticks_hoch':('fast frontal','Schlagzeug rot, Sticks','Aufbau mit zwei Hängetoms, linke Becken fehlen'),'buehne_drums':('Dreiviertel links','Schlagzeug rot, Sticks','Beine und Schlagzeug aus anderer Vorlage ergänzt'),'instrument_schlagzeug':('Dreiviertel','Schlagzeug rot','verdeckte Teile gezeichnet'),'instrument_sticks':('gekreuzt','Sticks','')}}
sys_path=__import__('sys').path; sys_path.insert(0,'/home/claude/work/kopf'); os.chdir('/home/claude/work/kopf')
from mimik import T_; from neukopf import Z
os.chdir('/home/claude/work/set2')
G_={'neutral':'neutral','lachen':'lachen','singen':'singen','zwinkern':'zwinkern','schreien':'schreien','grinsen':'grinsen'}
for z in('stand','faust'): INFO['saengerin'][f'jeffi_{z}_neutral']=('Dreiviertel rechts','','Gesicht: neutral'+(', Faust oben' if z=='faust' else ''))
for fig in T_:
    for n,(z,d,o) in T_[fig].items():
        g=n.rsplit('_',1)[1]; k=f'Kopf aus {d}' if not d.startswith('zz_') else f'Kopf aus {d[3:]}, ein Auge aus einer zweiten Originalvorlage'
        INFO[fig][n]=(INFO[fig][z][0],'',f'Gesicht: {g}; {k}'+(', gespiegelt' if o.get('spiegel') else ''))
AN={'front':'frontal','profil_links':'Körper im Profil nach links','profil_rechts':'Körper im Profil nach rechts','ruecken':'von hinten'}
for fig in Z:
    for n,(k,d,o,mi) in Z[fig].items():
        a=next(v for q,v in AN.items() if q in n); a='Dreiviertel von hinten, Kopf über die Schulter' if n=='neu_ruecken_singend' else a
        INFO[fig][n]=(a,{'neu_ruecken_singend':'Gitarre schwarz, Mikrofon','neu_ruecken_gitarre':'Gitarre schwarz, Mikrofon','neu_profil_links_gitarre':'Gitarre schwarz, Mikrofon','neu_profil_rechts_gitarre':'Gitarre schwarz, Mikrofon'}.get(n,''),'Körper neu (Gemini), Farben angeglichen; '+(f'Kopf aus {d}'+(', gespiegelt' if o.get('spiegel') else '') if d else 'Haar aus der neuen Vorlage, kein Gesicht sichtbar'))
def mini(src,dst): Image.open(src).convert('RGBA').quantize(256,method=Image.Quantize.FASTOCTREE,dither=Image.Dither.NONE).save(dst)
for fig in INFO:
    os.makedirs(fig+'/gespiegelt',exist_ok=True)
    for f in sorted(glob.glob(fig+'/svg/*')):
        n=os.path.basename(f)[:-4]
        if n.startswith('instrument') or not('_ohne' in n or n.startswith('jeffi_') or 'mikro' in n or n.startswith('neu_')): continue
        t=open(f).read(); x,y,w,h=map(float,re.search(r'viewBox="([^"]+)"',t)[1].split()); i=t.index('>',t.index('<svg'))+1; j=t.rindex('</svg>')
        o=f'{fig}/gespiegelt/{n}_gespiegelt'; open(o+'.svg','w').write(t[:i]+f'<g transform="translate({2*x+w:g} 0) scale(-1 1)">'+t[i:j]+'</g>'+t[j:]); subprocess.run(['rsvg-convert','--unlimited','-h','1600',o+'.svg','-o',o+'.png'],check=True)
rows=['Figur\tDatei\tAnsicht\tInstrument\tPfade\tFarben\tAnimation\tGespiegelte Fassung\tHelle Kontur\tAnmerkung']; G=[]
for fig,I in INFO.items():
    for d in('svg','png','webp','gespiegelt','hell'):
        os.makedirs(f'{O}/{fig}/{d}',exist_ok=True)
        for f in glob.glob(f'{fig}/{d}/*'):
            z=f'{O}/{f}'; b=re.sub(r'(_ruhe|_nicken|_gespiegelt|_hell)$','',os.path.basename(f).rsplit('.',1)[0])
            if b not in I: continue
            mini(f,z) if f.endswith('.png') else shutil.copy(f,z)
    have={os.path.basename(f)[:-4] for f in glob.glob(f'{fig}/svg/*.svg')}; assert have==set(I),(fig,have^set(I))
    for n,(a,ins,note) in I.items():
        t=open(f'{fig}/svg/{n}.svg').read(); w=[m for m in('ruhe','nicken') if os.path.exists(f'{fig}/webp/{n}_{m}.webp')]; sp=os.path.exists(f'{fig}/gespiegelt/{n}_gespiegelt.svg')
        assert os.path.exists(f'{fig}/png/{n}.png') and os.path.exists(f'{fig}/hell/{n}_hell.svg'),n
        rows.append('\t'.join([fig,n,a,ins or 'ohne',str(t.count('<path')),str(len(set(c.lower() for c in re.findall('#[0-9A-Fa-f]{6}',t)))),', '.join(w) or '–','ja' if sp else 'nein','ja',note])); G.append([fig,n,a,ins,w,sp,note])
open(O+'/Inventar.tsv','w',encoding='utf-8-sig').write('\n'.join(rows)+'\n'); shutil.copytree('band',O+'/band',dirs_exist_ok=True); [shutil.copy(f,O) for f in('Gemini-Prompts.md','Gesichter_Original_Vektor.png','Band-Set_Uebersicht_1.png','Band-Set_Uebersicht_2.png')]
NAME={'saengerin':'Sängerin','gitarrist':'Gitarrist','bassistin':'Bassistin','schlagzeuger':'Schlagzeuger'}
html='''<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Jeff-Dich-Band: Figurenset</title><style>
:root{--ink:#11120f;--fl:#fff}*{box-sizing:border-box}body{margin:0;font:16px/1.45 system-ui,sans-serif;color:var(--ink);background:#f6f2e6}header{padding:28px 24px 8px;max-width:1500px;margin:auto}h1{font-size:28px;margin:0 0 4px}p{margin:0 0 16px;max-width:65ch}
.leiste{position:sticky;top:0;background:#f6f2e6;border-bottom:2px solid var(--ink);z-index:2}.leiste>div{max-width:1500px;margin:auto;padding:10px 24px;display:flex;flex-wrap:wrap;gap:8px 22px;align-items:center}fieldset{border:0;padding:0;margin:0;display:flex;gap:6px;flex-wrap:wrap;align-items:center}legend{float:left;font-weight:600;margin-right:6px}
button{font:inherit;padding:5px 12px;border:2px solid var(--ink);background:#fff;color:var(--ink);border-radius:4px;cursor:pointer}button[aria-pressed=true]{background:var(--ink);color:#fff}button:focus-visible,a:focus-visible{outline:3px solid #264a68;outline-offset:2px}
main{max-width:1500px;margin:auto;padding:20px 24px 60px;display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:18px}figure{margin:0;display:flex;flex-direction:column}figure>div{background:var(--fl);height:340px;display:flex;align-items:center;justify-content:center;padding:14px;border-radius:4px}img{max-width:100%;max-height:100%;object-fit:contain}figcaption{padding-top:8px;font-size:14px}figcaption strong{display:block;font-size:15px;overflow-wrap:anywhere}a{color:#264a68}
</style></head><body><header><h1>Jeff-Dich-Band: Figurenset</h1><p id="anz" aria-live="polite"></p></header><div class="leiste"><div id="f"></div></div><main id="m"></main><script>
const D='''+json.dumps(G,ensure_ascii=False)+''',N='''+json.dumps(NAME,ensure_ascii=False)+''';const S={figur:'alle',instr:'alle',kont:'ohne',bew:matchMedia('(prefers-reduced-motion: reduce)').matches?'aus':'an',grund:'#ffffff'};
const O=[['figur','Figur',[['alle','Alle'],...Object.entries(N)]],['instr','Motiv',[['alle','Alle'],['ohne','Ohne Instrument'],['mit','Mit Instrument'],['nur','Nur Instrument']]],['bew','Animation',[['an','An'],['aus','Aus']]],['kont','Kontur',[['ohne','Schwarz'],['hell','Hell (Standbild)']]],['grund','Hintergrund',[['#ffffff','Weiß'],['#002808','Dunkelgrün'],['#e5b23a','Gelb'],['#c4411f','Rot']]]];
for(const[k,l,o]of O){const f=document.createElement('fieldset');f.innerHTML='<legend>'+l+'</legend>';for(const[v,t]of o){const b=document.createElement('button');b.type='button';b.textContent=t;b.dataset.k=k;b.dataset.v=v;b.onclick=()=>{S[k]=v;zeig()};f.append(b)}document.getElementById('f').append(f)}
function zeig(){document.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',S[b.dataset.k]===b.dataset.v));document.documentElement.style.setProperty('--fl',S.grund);const L=D.filter(([f,n,a,i])=>{const u=n.startsWith('instrument')?'nur':i?'mit':'ohne';return(S.figur==='alle'||S.figur===f)&&(S.instr==='alle'||S.instr===u)});document.getElementById('anz').textContent=L.length+' von '+D.length+' Motiven';
document.getElementById('m').innerHTML=L.map(([f,n,a,i,w,s])=>`<figure><div><img loading="lazy" alt="${N[f]}, ${n.replaceAll('_',' ')}" src="${S.kont==='hell'?`${f}/hell/${n}_hell.png`:S.bew==='an'&&w.length?`${f}/webp/${n}_${w[0]}.webp`:`${f}/png/${n}.png`}"></div><figcaption><strong>${n}</strong>${N[f]} · ${a}${i?' · '+i:''}<br><a href="${f}/svg/${n}.svg">SVG</a> · <a href="${f}/png/${n}.png">PNG</a> · <a href="${f}/hell/${n}_hell.svg">helle Kontur</a>${w.map(x=>` · <a href="${f}/webp/${n}_${x}.webp">${x==='ruhe'?'Dauerschleife':'Kopfnicken'}</a>`).join('')}${s?` · <a href="${f}/gespiegelt/${n}_gespiegelt.svg">gespiegelt</a>`:''}</figcaption></figure>`).join('')}zeig()</script></body></html>'''
open(O+'/Uebersicht.html','w').write(html)
with zipfile.ZipFile(O+'.zip','w') as z:
    for r,_,fs in os.walk(O):
        for f in sorted(fs): z.write(os.path.join(r,f),compress_type=zipfile.ZIP_DEFLATED if f.endswith(('.svg','.html','.tsv','.md')) else zipfile.ZIP_STORED,compresslevel=9)
print(len(G),'Motive',os.path.getsize(O+'.zip')//2**20,'MB',{d:len(glob.glob(f'{O}/*/{d}/*')) for d in('svg','png','webp','gespiegelt','hell')},os.path.getsize('band/band_nicken.webp')//1024)
