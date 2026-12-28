"""Saubere Instrumente: je Instrument genau eine Vektorzeichnung, die in jeder Pose per Abbildung wiederverwendet wird"""
from karte import *
def glatt_pfad(P,zu=True,ecken=()):
    """Catmull-Rom -> Bezier; ecken: Nummern der Punkte, die spitz bleiben"""
    P=[np.array(p,float) for p in P]; n=len(P); d='M%.1f %.1f'%tuple(P[0])
    for i in range(n if zu else n-1):
        a,b,c,e=P[(i-1)%n] if zu or i>0 else P[i],P[i],P[(i+1)%n],P[(i+2)%n] if zu or i+2<n else P[(i+1)%n]; c1=b+(c-a)/6 if i not in ecken else b+(c-b)/3; c2=c-(e-b)/6 if (i+1)%n not in ecken else c-(c-b)/3
        d+='C%.1f %.1f %.1f %.1f %.1f %.1f'%(*c1,*c2,*c)
    return d+('Z' if zu else '')
def F(d,fuell,b=0,**k): return f'<path d="{d}" fill="{fuell}"'+(f' stroke="{TINTE}" stroke-width="{b}" stroke-linejoin="round" stroke-linecap="round"' if b else '')+'/>'
def lin(p,q,b,f=TINTE): return f'<path d="M{p[0]:.1f} {p[1]:.1f}L{q[0]:.1f} {q[1]:.1f}" stroke="{f}" stroke-width="{b}" stroke-linecap="round" fill="none"/>'
def rechteck(c,l,b,w,fuell,st,r=3): return f'<rect x="{-l/2:.1f}" y="{-b/2:.1f}" width="{l:.1f}" height="{b:.1f}" rx="{r}" transform="translate({c[0]:.1f} {c[1]:.1f}) rotate({w:.1f})" fill="{fuell}" stroke="{TINTE}" stroke-width="{st}"/>'
kreis=lambda c,r,f,st=2.2:f'<circle cx="{c[0]:.1f}" cy="{c[1]:.1f}" r="{r}" fill="{f}" stroke="{TINTE}" stroke-width="{st}"/>'
uG=lambda P:[(170+x*.5776,400+y*.5776) for x,y in P]; uB=lambda P:[(20+x*.5998,470+y*.6) for x,y in P]
def zw(p,q,t): return (p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t)
def hals_(o0,o1,u0,u1,farbe,saiten,buende,b=4.6):
    """Griffbrett aus vier Ecken mit Buenden und Saiten"""
    o=F('M%.1f %.1fL%.1f %.1fL%.1f %.1fL%.1f %.1fZ'%(*o0,*o1,*u1,*u0),farbe,b); L_=1.0
    for i in range(1,buende+1): t=1-2**(-i/9.0); t=1-(1-t); o+=lin(zw(zw(o1,o0,t),zw(u1,u0,t),.08),zw(zw(o1,o0,t),zw(u1,u0,t),.92),1.6,FEST['metall'])
    return o
GK=uG([(545,245),(549,272),(528,292),(503,308),(490,335),(493,368),(505,400),(505,500),(515,535),(545,560),(580,560),(610,545),(626,565),(622,595),(600,625),(560,645),(510,650),(465,672),(440,700),(420,745),(390,790),(350,825),(290,848),(230,845),(170,815),(120,770),(75,710),(45,640),(33,570),(38,510),(60,475),(105,448),(160,425),(220,407),(290,400),(340,385),(380,350),(410,305),(440,265),(480,245),(520,235)])
def gitarre():
    g=F(glatt_pfad(GK),FEST['rot'],5.2)
    g+=F(glatt_pfad(uG([(478,388),(488,400),(500,505),(510,545),(535,572),(570,578),(600,567),(612,578),(585,608),(540,630),(480,636),(435,660),(405,695),(380,745),(350,785),(325,800),(300,795),(293,770),(301,730),(298,690),(286,650),(284,610),(294,565),(312,525),(336,480),(368,440),(405,418),(452,396)]),ecken=(1,2)),FEST['creme'],2.6)
    w=-32.3
    for c in((432,492),(382,528),(330,566)): g+=rechteck(uG([c])[0],11,44,w,FEST['weiss'],2.2,5)
    g+=rechteck(uG([(255,612)])[0],30,50,w,FEST['metall'],2.8,3)
    o0,o1,u0,u1=uG([(452,440),(976,146),(492,508),(998,183)]); g+=hals_(o0,o1,u0,u1,FEST['holz'],4,13)
    g+=F(glatt_pfad(uG([(976,146),(980,102),(1010,92),(1060,78),(1130,58),(1160,64),(1176,95),(1160,120),(1130,125),(1108,122),(1085,148),(1062,175),(1035,183),(998,183)]),ecken=(0,1,13)),FEST['holz'],4.6)
    b0,b1=uG([(240,585)])[0],uG([(270,640)])[0]; n0,n1=o1,u1
    for i in range(4): t=(i+.7)/4.4; g+=lin(zw(b0,b1,t),zw(n0,n1,t),1.15)
    g+=lin(*uG([(976,146),(998,183)]),4.2); 
    for i in range(6): c=uG([(996+i*28,84-i*8.4)])[0]; g+=kreis(c,7.2,FEST['metall'],2.6)
    for c in((332,647),(332,708),(320,768)): g+=kreis(uG([c])[0],8.6,FEST['metall'],2.6)
    c=uG([(245,752)])[0]; g+=f'<ellipse cx="{c[0]:.1f}" cy="{c[1]:.1f}" rx="8.5" ry="19" transform="rotate(12 {c[0]:.1f} {c[1]:.1f})" fill="{FEST["metall"]}" stroke="{TINTE}" stroke-width="2.6"/><ellipse cx="{c[0]:.1f}" cy="{c[1]:.1f}" rx="3.6" ry="8" transform="rotate(12 {c[0]:.1f} {c[1]:.1f})" fill="{TINTE}"/>'
    return g
BK=uB([(440,325),(465,330),(468,355),(445,380),(420,395),(412,430),(420,470),(384,575),(388,597),(410,617),(440,625),(480,618),(498,635),(492,665),(465,685),(420,695),(370,691),(340,702),(310,737),(285,780),(250,815),(200,840),(150,838),(105,810),(70,765),(40,710),(25,650),(28,580),(45,530),(75,490),(110,470),(150,462),(200,458),(250,455),(290,430),(330,385),(380,345),(410,330)])
def bass():
    g=F(glatt_pfad(BK),FEST['orange'],5.2)
    g+=F(glatt_pfad(uB([(210,514),(280,512),(330,495),(386,466),(392,480),(384,575),(384,600),(405,628),(440,638),(472,637),(462,660),(412,678),(340,681),(312,700),(285,740),(255,775),(215,805),(170,818),(135,805),(112,782),(150,777),(195,765),(220,735),(226,700),(217,665),(207,630),(200,590),(200,545)]),ecken=(4,5)),FEST['schwarz'],2.8)
    w=-29.3; g+=rechteck(uB([(262,592)])[0],22,46,w,FEST['top'],2.4,3); g+=rechteck(uB([(94,692)])[0],38,46,w,FEST['metall'],2.8,3)
    o0,o1,u0,u1=uB([(348,518),(985,182),(386,582),(1004,223)]); g+=hals_(o0,o1,u0,u1,FEST['holz'],4,14)
    for i,c in enumerate(((1033,90),(1084,80),(1134,64),(1183,54))): p=uB([c])[0]; q=uB([(c[0]+3,c[1]+42)])[0]; g+=lin(p,q,7)+kreis(p,10.5,FEST['metall'],3)
    g+=F(glatt_pfad(uB([(985,182),(998,132),(1060,113),(1130,98),(1200,82),(1234,98),(1239,133),(1215,163),(1165,156),(1132,190),(1088,230),(1045,222),(1004,223)]),ecken=(0,1,12)),FEST['orange'],4.8)
    b0,b1=uB([(76,662),(108,718)]); 
    for i in range(4): t=(i+.7)/4.4; g+=lin(zw(b0,b1,t),zw(o1,u1,t),1.35,FEST['metall'])
    g+=lin(*uB([(985,182),(1004,223)]),4.2)
    for c in((1024,150),(1074,137),(1125,124),(1176,112)): g+=kreis(uB([c])[0],4.6,FEST['metall'],2)
    for c in((183,795),(232,764)): g+=kreis(uB([c])[0],8,FEST['metall'],2.6)
    return g
def mikro():
    """Achse waagerecht: Korbmitte (0,0), Griff nach rechts bis x=165"""
    g=F('M20 -13L128 -10.5L131 -8.5L163 -7L165 -4L165 4L163 7L131 8.5L128 10.5L20 13Z',FEST['schwarz'],5)+lin((129,-9),(129,9),3.4)
    g+=F('M10 -21L31 -14L31 14L10 21Z',FEST['schwarz'],4.6)+f'<circle cx="0" cy="0" r="25" fill="{FEST["metall"]}" stroke="{TINTE}" stroke-width="5.4"/>'
    for x in(-12,0,12): g+=f'<path d="M{x} {-(25**2-x*x)**.5:.1f}Q{x*1.5:.1f} 0 {x} {(25**2-x*x)**.5:.1f}" fill="none" stroke="{TINTE}" stroke-width="1.8"/><path d="M{-(25**2-x*x)**.5:.1f} {x}Q0 {x*1.5:.1f} {(25**2-x*x)**.5:.1f} {x}" fill="none" stroke="{TINTE}" stroke-width="1.8"/>'
    return g
def svgdatei(g,box): x0,y0,x1,y1=box; return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x0} {y0} {x1-x0} {y1-y0}">{g}</svg>'
BOX={'mikro':(-32,-32,172,32),'gitarre':(175,410,860,900),'bass':(20,480,775,985)}
if __name__=='__main__':
    os.makedirs('instr',exist_ok=True); o=[]
    for n,f in(('gitarre',gitarre),('bass',bass),('mikro',mikro)):
        fn=f'instr/{n}'; open(fn+'.svg','w').write(svgdatei(f(),BOX[n])); subprocess.run(['rsvg-convert','-w','1100','-b','white',fn+'.svg','-o',fn+'.png'],check=True); o.append(cv2.imread(fn+'.png'))
    cv2.imwrite('instr/_.png',np.vstack([cv2.copyMakeBorder(x,0,0,0,0,cv2.BORDER_CONSTANT) for x in o]))
