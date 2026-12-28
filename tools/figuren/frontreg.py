from koerper import *; from kopfreg import im,KB,sift
R={}
for f in('saengerin','gitarrist','bassistin','schlagzeuger'):
    g,A,vb=laden(G+f'{f}/svg/neu_front_ohne.svg',1.0); b=KB[(f,'Band')]; u=2; a=cv2.resize(im('Band')[b[1]:b[3],b[0]:b[2]],None,fx=u,fy=u,interpolation=cv2.INTER_CUBIC); ka,da=sift.detectAndCompute(cv2.cvtColor(a,cv2.COLOR_BGR2GRAY),None); top=int(g.shape[0]*.36); kb,db=sift.detectAndCompute(cv2.cvtColor(g[:top],cv2.COLOR_BGR2GRAY),None)
    m=[x for x,y in cv2.BFMatcher().knnMatch(da,db,k=2) if x.distance<.88*y.distance]; M,i=cv2.estimateAffinePartial2D(np.float32([ka[x.queryIdx].pt for x in m])/u+[b[0],b[1]],np.float32([kb[x.trainIdx].pt for x in m]),ransacReprojThreshold=6,maxIters=50000)
    T=np.vstack([M,[0,0,1]])@np.array([[1,0,BX[f][0]-SH(f)],[0,1,BX[f][1]],[0,0,1]]); T=np.array([[1,0,vb[0]],[0,1,vb[1]],[0,0,1]])@T; print(f,g.shape,vb,len(m),int(i.sum()),'Skala %.3f Winkel %.1f'%(np.hypot(M[0,0],M[1,0]),np.degrees(np.arctan2(M[1,0],M[0,0])))); R[f]=T.tolist()
json.dump(R,open('front.json','w'))
