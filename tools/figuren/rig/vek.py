import sys,cv2,numpy as np,pickle
sys.path.insert(0,'/home/claude/jeff-dich/tools/figuren')
import flach as F
src=cv2.imread('/mnt/user-data/uploads/hearth/b1c1a017-345a-5f8d-96fe-d90e90981215/b1c1a017-345a-5f8d-96fe-d90e90981215.jpg')
BOX=dict(saengerin=(15,0,235,1000),gitarrist=(243,0,525,1000),bassistin=(530,0,755,1000),schlagzeuger=(758,0,1019,1000))
K=3
def crop(f):
    x0,y0,x1,y1=BOX[f]; g=src[y0:y1,x0:x1]; g=cv2.copyMakeBorder(g,8,8,8,8,cv2.BORDER_REPLICATE)
    return cv2.resize(g,None,fx=K,fy=K,interpolation=cv2.INTER_LANCZOS4)
s=980*K/2300
if __name__=='__main__':
    o=[]
    for f in BOX:
        g=crop(f); A=F.freistellen(g,s); E=F.zerlege(f,g,A,s,stufe=1)
        im=np.full(g.shape,255,np.uint8)
        for k,c,m in E: im[m]=[int(c[i:i+2],16) for i in(5,3,1)]
        print(f,g.shape,[(k,int(m.sum())) for k,c,m in E]); pickle.dump((A,E),open(f+'.pkl','wb')); cv2.imwrite(f+'_g.png',g); o.append(im)
    cv2.imwrite('vek.png',cv2.resize(np.hstack(o),None,fx=.62,fy=.62,interpolation=cv2.INTER_AREA))
