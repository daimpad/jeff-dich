import time; from flach import *
from sr import x4; from merk import MB
B=cv2.imread('/mnt/user-data/uploads/THEMING/BAND/PIXEL/Band.png')[...,:3]
BX={'gitarrist':(215,170,745,1640),'saengerin':(675,310,1262,1640),'schlagzeuger':(1215,110,1760,1640),'bassistin':(1755,105,2245,1640)}
def quelle(fig):
    x0,y0,x1,y1=BX[fig]; fn=f'band_{fig}.png'
    if not os.path.exists(fn):
        c=cv2.fastNlMeansDenoisingColored(B[y0:y1,x0:x1],None,4,7,5,15); g=x4(c); cv2.imwrite(fn,cv2.resize(g,None,fx=.75,fy=.75,interpolation=cv2.INTER_AREA))
    return cv2.imread(fn),3.0
if __name__=='__main__':
    for fig in sys.argv[1:] or BX:
        t=time.time(); g,s=quelle(fig); print(fig,g.shape,round(time.time()-t),'s'); 
