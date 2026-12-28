"""Die vier Hauptfiguren aus dem Bandbild"""
import time; from karte import *; from band import quelle,BX; from merk import MB
def lz(fig,P): # Zoomkoordinaten (600x640-Ausschnitt) -> Einheiten
    q=MB[(fig,'Band')]; x0=min(q[0][0],q[2][0])-BX[fig][0]-14; y0=q[0][1]-BX[fig][1]-22; x1=max(q[1][2],q[2][2])-BX[fig][0]+14; y1=q[2][3]-BX[fig][1]+16
    return [(x0+x/600*(x1-x0),y0+y/640*(y1-y0)) for x,y in P]
U={'gitarrist':470,'saengerin':585,'schlagzeuger':708,'bassistin':660}
IRIS={'saengerin':[(963.1-675,451.1-310,7),(1024.3-675,451.1-310,7)],'bassistin':[(1914.7-1755,438-105,6.4),(1972.3-1755,434.7-105,7)]}
R={'gitarrist':[('zahn','',lz('gitarrist',[(190,470),(245,470),(245,550),(190,550)])),('metall','schwarz',[(385,770),(420,770),(420,830),(385,830)]),('haut','schwarz',[(150,265),(186,262),(186,290),(165,340),(140,420),(118,420),(140,340),(130,300)]),('haut','schwarz',[(205,283),(232,283),(270,305),(330,300),(345,315),(335,338),(270,332),(225,318)])],
'saengerin':[('metall+shirt','jeans',[(366,245),(402,245),(402,270),(366,270)]),('schwarz','jeans',[(140,250),(395,250),(395,560),(140,560)])],
'schlagzeuger':[('metall','jeans',[(90,290),(140,290),(140,325),(90,325)]),('haut','haar',[(186,212),(204,212),(209,218),(214,235),(224,262),(196,268),(186,240)]),('schwarz','jeans',[(60,360),(235,360),(250,520),(225,700),(60,708)]),('schwarz','jeans',[(300,520),(450,520),(450,708),(300,708)]),('schwarz','jeans',[(60,240),(225,240),(210,420),(60,420)]),('schwarz','jeans',[(280,240),(500,240),(500,420),(290,420)])],
'bassistin':[('schwarz','top',[(100,440),(345,440),(345,700),(318,741),(222,764),(150,764),(105,752),(80,700)]),('strich',2.6,[(222,763),(262,757),(300,747),(318,741)]),('strich',2.6,[(222,801),(262,797),(300,788),(327,778)]),('ok','',[(60,710),(330,710),(330,775),(60,775)]),('ok','',[(170,430),(300,430),(300,480),(170,480)]),('haut','haar',[(138,427),(160,426),(172,431),(186,434),(195,435),(196,445),(190,462),(135,462)]),('haut','haar',[(262,398),(280,398),(290,440),(268,440)])]}
LIPPEN={'saengerin':lz('saengerin',[(206,466),(262,436),(305,417),(341,425),(372,416),(428,459),(402,503),(366,523),(312,521),(262,488)]),'bassistin':lz('bassistin',[(148,470),(188,446),(232,440),(262,447),(330,442),(416,434),(372,490),(322,540),(262,556),(212,545),(184,505)])}
def flicken(fig,g,s):
    """verdeckte Stiefelspitze des Schlagzeugers ergaenzen"""
    if fig=='schlagzeuger':
        f=lambda P:np.int32([((1130+x/4-BX[fig][0])*s,(1380+y/4-BX[fig][1])*s) for x,y in P]); g=cv2.copyMakeBorder(g,0,0,30,0,cv2.BORDER_CONSTANT,value=(255,255,255)); d=np.array([30,0]); ff=lambda P:f(P)+d
        cv2.fillPoly(g,[ff([(200,300),(330,300),(352,572),(400,592),(446,622),(470,664),(487,735),(492,790),(470,850),(200,850)])],(255,255,255)); cv2.fillPoly(g,[ff([(366,570),(500,560),(500,750),(420,742),(392,722),(384,690),(386,668),(370,630)])],(62,55,50))
        cv2.polylines(g,[ff([(385,540),(368,572),(368,610),(384,664),(388,700),(400,726),(430,742),(500,750)])],False,(10,8,8),int(4.6*s),cv2.LINE_AA); cv2.polylines(g,[ff([(384,668),(420,672),(500,672)])],False,(10,8,8),int(2.6*s),cv2.LINE_AA); return g,30
    return g,0
WEG={'gitarrist':[[(485,430),(530,430),(530,730),(507,730)],[(511,1310),(530,1310),(530,1470),(475,1470),(503,1390)]],
'saengerin':[[(0,190),(27,190),(27,700),(0,700)],[(0,1130),(62,1130),(56,1330),(0,1330)],[(530,1120),(600,1120),(600,1264),(577,1254),(573,1238),(565,1224),(552,1216),(543,1213)],[(566,1212),(587,1225),(587,1330),(500,1330),(530,1282),(572,1276),(580,1262),(577,1250)]],
'schlagzeuger':[],'bassistin':[]}
def haupt(fig):
    g,s=quelle(fig); g,dx=flicken(fig,g,s); A=freistellen(g,s)
    for p in WEG[fig]: A&=~poly(A.shape,p,s)
    A=gross(A,20000*s*s); x0,y0=BX[fig][:2]; e=dx/s; sh=lambda P:[(x+e,y) for x,y in P]
    fein=[(q[0]-x0+e,q[1]-y0,q[2]-x0+e,q[3]-y0) for q in MB[(fig,'Band')]]
    L,I=karte(fig,g,A,s,fein,U[fig],[(v,n,sh(p)) for v,n,p in R[fig]],[(x+e,y,r) for x,y,r in IRIS.get(fig,())],LIPPEN.get(fig,())); return L,I,s,e
if __name__=='__main__':
    for fig in sys.argv[1:] or BX:
        t=time.time(); L,I,s,e=haupt(fig); np.savez_compressed(f'stil/{fig}.npz',L=L,I=np.packbits(I),s=s,e=e); o=ebenen(fig,L,I,s); h,w=L.shape
        fn=f'stil/{fig}_m'; open(fn+'.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w/s:.0f} {h/s:.0f}">{o}</svg>'); subprocess.run(['rsvg-convert','--unlimited','-h','2200','-b','white',fn+'.svg','-o',fn+'.png'],check=True); print(fig,len(o)//1024,'KB',round(time.time()-t),'s')
