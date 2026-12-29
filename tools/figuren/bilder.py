"""PNG-Fassungen der fertigen Motive und die Uebersicht neu aus den SVGs rendern:

    BROWSER=<pfad zu chrome> python3 tools/figuren/bilder.py

Schreibt <figur>/png, band/*.png, instrumente/*.png (transparent, 256 Farben) und Uebersicht.png. Laeuft nach saiten.py und
schattenton.mjs. Die Farbpalette zeigt nur Farben und bleibt."""
import io,math,os,pathlib,re,subprocess,tempfile
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
O=pathlib.Path(__file__).resolve().parents[2]/'shared/brand/figuren'; FONT=O.parents[2]/'node_modules/@fontsource/alata/files'
FIG=dict(saengerin='Sängerin',gitarrist='Gitarrist',bassistin='Bassistin',schlagzeuger='Schlagzeuger')
def foto(html,b,h,ziel,farben=None):
    with tempfile.TemporaryDirectory() as t:
        q=pathlib.Path(t)/'s.html'; q.write_text(f'<!doctype html><meta charset="utf-8"><style>html,body{{margin:0}}img,svg{{display:block}}</style>{html}'); z=pathlib.Path(t)/'s.png'
        subprocess.run([os.environ['BROWSER'],'--headless','--no-sandbox','--disable-gpu','--hide-scrollbars','--allow-file-access-from-files',f'--user-data-dir={t}/p','--default-background-color=00000000',f'--window-size={b},{h}','--virtual-time-budget=8000',f'--screenshot={z}',q.as_uri()],check=True,capture_output=True,timeout=120)
        i=Image.open(z).convert('RGBA'); i.load()
    if ziel is None: return i
    (i.quantize(farben,method=Image.Quantize.FASTOCTREE,dither=Image.Dither.NONE) if farben else i.convert('RGB')).save(ziel,optimize=True)
def motiv(a):
    svg,ziel,h=a; _,_,w,hh=map(float,re.search(r'viewBox="([^"]+)"',svg.read_text())[1].split()); b=round(w/hh*h)
    foto(f'<img src="{svg.as_uri()}" width="{b}" height="{h}">',b,h,ziel,256)
def uebersicht():
    bild=lambda f,h,n: f'<figure><img src="{f.as_uri()}" style="height:{h}px"><figcaption>{n.replace("_"," ")}</figcaption></figure>'; t=''
    for f,n in FIG.items():
        k=sorted((O/'teile'/f).glob('kopf_*.svg'),key=lambda p:('neutral' not in p.stem,p.stem)); m=[p for p in sorted((O/f/'svg').glob('*.svg')) if not re.search(r'_(lachen|singen|schreien|grinsen|zwinkern)$',p.stem)]
        t+=f'<h2>{n}</h2><div>'+''.join(bild(p,150,p.stem.split('_')[-1]) for p in k)+'</div><div>'+''.join(bild(p,330,p.stem.removesuffix('_neutral')) for p in m)+'</div>'
    t+='<h2>Instrumente</h2><div>'+''.join(bild(O/f'instrumente/{n}.svg',150,n) for n in('gitarre','bass','mikro','schlagzeug','sticks'))+'</div>'
    schrift=next(FONT.glob('alata-latin-400-normal.woff2'),None); schrift=f'@font-face{{font-family:Alata;src:url({schrift.as_uri()})}}' if schrift else ''
    i=foto(f'<style>{schrift}body{{background:#fff;color:#131211;font:20px Alata,sans-serif;padding:32px;width:1736px}}h1{{font-size:38px;margin:0}}h2{{font-size:26px;margin:30px 0 14px}}h1,h2{{font-weight:400}}div{{display:flex;flex-wrap:wrap;gap:22px 26px;margin-bottom:22px}}figure{{margin:0;text-align:center}}img{{margin:auto}}figcaption{{font-size:13px;color:#555;margin-top:6px}}</style><h1>Jeff Dich Festival: Band-Figuren</h1>{t}',1800,6400,None).convert('RGB')
    from PIL import ImageChops
    u=ImageChops.difference(i,Image.new('RGB',i.size,'white')).getbbox()[3]; i.crop((0,0,1800,u+32)).quantize(256).save(O/'Uebersicht.png',optimize=True)
if __name__=='__main__':
    A=[(O/f/'svg'/f'{p.stem}.svg',p,1600) for f in FIG for p in sorted((O/f/'png').glob('*.png'))]+[(p.with_suffix('.svg'),p,1600) for p in (O/'band').glob('*.png')]+[(p.with_suffix('.svg'),p,1000) for p in (O/'instrumente').glob('*.png')]
    with ThreadPoolExecutor(4) as e: list(e.map(motiv,A))
    uebersicht(); print(len(A),'Bilder')
