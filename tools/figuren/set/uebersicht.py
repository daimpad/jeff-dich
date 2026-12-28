import glob,os,sys
from PIL import Image,ImageDraw,ImageFont
fo=lambda n,b='':ImageFont.truetype(f'/usr/share/fonts/truetype/dejavu/DejaVuSans{b}.ttf',n)
NA={'saengerin':'Sängerin','gitarrist':'Gitarrist','bassistin':'Bassistin','schlagzeuger':'Schlagzeuger'}
GR=[('Originalposen',lambda n:not n.startswith(('neu_','instrument')) and not n.endswith(('_lachen','_schreien','_singen','_zwinkern','_grinsen'))),('Mimik mit Originalköpfen',lambda n:n.endswith(('_lachen','_schreien','_singen','_zwinkern','_grinsen'))),('Neue Ansichten: neuer Körper, Originalkopf',lambda n:n.startswith('neu_')),('Instrumente',lambda n:n.startswith('instrument'))]
def blatt(fig,W=2400,h=330):
    N=sorted(os.path.basename(f)[:-4] for f in glob.glob(f'{fig}/svg/*.svg')); R=[]
    def titel(t,g): im=Image.new('RGB',(W,g+22),'white'); ImageDraw.Draw(im).text((16,8),t,fill='#11120f',font=fo(g,'-Bold')); R.append(im)
    titel(NA[fig],40)
    for t,f in GR:
        L=[n for n in N if f(n)]
        if not L: continue
        titel(t,24); hh=h if t!='Instrumente' else 200; x=16; row=Image.new('RGB',(W,hh+40),'white'); d=ImageDraw.Draw(row)
        for n in L:
            im=Image.open(f'{fig}/png/{n}.png').convert('RGBA'); k=min(hh/im.height,380/im.width); im=im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS); c=n; tw=d.textlength(c,font=fo(13)); w=max(im.width,tw)+18
            if x+w>W-8: R.append(row); row=Image.new('RGB',(W,hh+40),'white'); d=ImageDraw.Draw(row); x=16
            row.paste(im,(int(x+(w-im.width)/2),hh-im.height+6),im); d.text((x+(w-tw)/2,hh+14),c,fill='#11120f',font=fo(13)); x+=int(w)
        R.append(row)
    return R
if __name__=='__main__':
    for F,o in (((['saengerin','gitarrist']),'Band-Set_Uebersicht_1.png'),((['bassistin','schlagzeuger']),'Band-Set_Uebersicht_2.png')):
        R=[r for f in F for r in blatt(f)]; H=sum(r.height for r in R); S=Image.new('RGB',(2400,H),'white'); y=0
        for r in R: S.paste(r,(0,y)); y+=r.height
        S.save(o)
