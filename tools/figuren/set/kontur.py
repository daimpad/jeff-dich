"""Fassung mit heller Kontur: <figur>/hell/<name>_hell.svg|png"""
import cv2,numpy as np,vtracer,re,sys,os,glob,subprocess
def mach(f,breite=.011,farbe='#f6f2e6'):
    fig=f.split('/')[0]; n=os.path.basename(f)[:-4]; t=open(f).read(); x,y,w,h=map(float,re.search(r'viewBox="([^"]+)"',t)[1].split())
    s=1600/max(h,w); subprocess.run(['rsvg-convert','--unlimited','-w',str(round(w*s)),'-h',str(round(h*s)),f,'-o','/tmp/kontur_k.png'],check=True); a=cv2.imread('/tmp/kontur_k.png',-1)[...,3]
    r=max(5,round(1600*breite)); p=r+10; a=cv2.copyMakeBorder(a,p,p,p,p,cv2.BORDER_CONSTANT,value=0); d=cv2.distanceTransform((a<128).astype(np.uint8),cv2.DIST_L2,5); m=(cv2.GaussianBlur(d,(0,0),2)<r)
    c,l,st,_=cv2.connectedComponentsWithStats((~m).astype(np.uint8)); 
    for i in range(1,c):
        if st[i,4]<400: m[l==i]=True
    q=np.full(a.shape+(3,),255,np.uint8); q[m]=0; cv2.imwrite('/tmp/kontur_k.png',q)
    vtracer.convert_image_to_svg_py('/tmp/kontur_k.png','/tmp/kontur_k.svg',colormode='binary',mode='spline',filter_speckle=8,corner_threshold=80,length_threshold=6,path_precision=1)
    ps=''.join(re.findall(r'<path[^>]*/?>',open('/tmp/kontur_k.svg').read())); ps=re.sub(r'fill="[^"]*"',f'fill="{farbe}"',ps); ps=ps if '/>' in ps else ps.replace('>','/>')
    P=p/s; i=t.index('>',t.index('<svg'))+1; t2=re.sub(r'viewBox="[^"]+"',f'viewBox="{x-P:g} {y-P:g} {w+2*P:g} {h+2*P:g}"',t[:i])+f'<g id="Kontur" transform="translate({x-P:g} {y-P:g}) scale({1/s:.5f})">{ps}</g>'+t[i:]
    os.makedirs(fig+'/hell',exist_ok=True); o=f'{fig}/hell/{n}_hell'; open(o+'.svg','w').write(t2); subprocess.run(['rsvg-convert','--unlimited','-h','1600',o+'.svg','-o',o+'.png'],check=True)
if __name__=='__main__':
    for f in sys.argv[1:]: mach(f)
