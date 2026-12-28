"""python3 anim/render.py svg anim_eintrag.json ruhe|nicken aus.webp [hoehe] [fps]"""
import sys,json,base64,io
from playwright.sync_api import sync_playwright
from PIL import Image
def render(svg,A,mode,out,H=720,fps=20,still=None):
    js=open('/home/claude/work/set2/anim/engine.js').read()
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); pg=b.new_page(); pg.set_content('<canvas></canvas>'); pg.add_script_tag(content=js+'\nwindow.API={parseSVG,prepare,draw,DAUER}')
        W=pg.evaluate("""([t,A,H])=>{const M=window.M=API.prepare(API.parseSVG(t),A),pad=.03*H,s=window.S=(H-2*pad)/M.vb[3],c=document.querySelector('canvas');window.PAD=pad;c.height=H;c.width=Math.round(M.vb[2]*s+2*pad);c.width+=c.width%2;window.G=c.getContext('2d');return c.width}""",[open(svg).read(),A,H])
        D=pg.evaluate("m=>API.DAUER[m]",mode); n=int(D*fps); F=[]
        for i in (still or range(n)):
            u=pg.evaluate("""([m,t])=>{const c=G.canvas;G.setTransform(1,0,0,1,0,0);G.clearRect(0,0,c.width,c.height);API.draw(G,M,m,t,S,PAD-M.vb[0]*S,PAD-M.vb[1]*S);return c.toDataURL('image/png').split(',')[1]}""",[mode,i/fps]); F.append(Image.open(io.BytesIO(base64.b64decode(u))).convert('RGBA'))
        b.close()
    if still: return F
    F[0].save(out,save_all=True,append_images=F[1:],duration=round(1000/fps),loop=0,quality=82,method=3); return F
if __name__=='__main__':
    a=sys.argv; F=render(a[1],json.load(open(a[2])),a[3],a[4],int(a[5]) if len(a)>5 else 720,int(a[6]) if len(a)>6 else 20); print(len(F),F[0].size)
