import cv2,numpy as np,glob
T='/mnt/user-data/uploads/THEMING/'; G=lambda k:glob.glob(T+f'*/PIXEL/Gemini_Generated_Image_{k}*.png')[0]
S={'Band':T+'BAND/PIXEL/Band.png','Buehne':glob.glob(T+'BAND/PIXEL/BandB*hne.jpg')[0],'Voice':T+'SOLOMEMBER/PIXEL/Voice.png','langs':T+'SOLOMEMBER/PIXEL/Jeffi_langs.png','git1':T+'SOLOMEMBER/PIXEL/gitarre_1.jpg','bass':T+'SOLOMEMBER/PIXEL/bass.jpg','drums':T+'SOLOMEMBER/PIXEL/drums.jpg'}
for k in('9pmvzd','c8ctl1','rh1gbw','z4v03v','i37jbx','2juytj','3r1kn9','exf4sv','csrvxt','grcuni','f0iwlo','i8ga6x','lil80r','67gfrj'): S[k]=G(k)
K={'saengerin':[('Band',848,309,1167,630),('9pmvzd',837,320,1152,630),('z4v03v',848,320,1168,650),('c8ctl1',832,320,1160,630),('rh1gbw',842,293,1190,615),('Buehne',2089,1133,2722,1789),('Voice',228,32,797,370),('csrvxt',676,27,1245,430),('langs',315,20,1140,555)],
'gitarrist':[('Band',261,139,634,496),('z4v03v',314,144,661,490),('c8ctl1',112,176,512,522),('rh1gbw',122,187,549,533),('3r1kn9',366,9,1204,582),('2juytj',642,47,1211,448),('git1',444,79,2190,1270),('Buehne',611,789,1388,1511)],
'bassistin':[('Band',1807,112,2127,629),('9pmvzd',1280,100,1640,640),('c8ctl1',1285,123,1605,629),('grcuni',617,0,1147,838),('f0iwlo',608,0,1182,838),('Buehne',3552,733,4218,1843),('bass',1152,0,2045,1428)],
'schlagzeuger':[('Band',1408,112,1701,496),('9pmvzd',1800,120,2160,480),('c8ctl1',1898,336,2139,656),('rh1gbw',1882,362,2176,693),('drums',2616,413,3535,1438),('i8ga6x',1186,88,1518,457),('Buehne',2331,289,2720,900),('lil80r',1150,74,1460,420)]}
def load(p):
    im=cv2.imread(p,-1)
    if im.shape[2]==4: a=im[...,3:]/255.; im=(im[...,:3]*a+255*(1-a)).astype(np.uint8)
    return im
def sheet(items,h,out,cols=None):
    row=[]
    for n,im in items:
        im=cv2.resize(im,(max(1,round(im.shape[1]*h/im.shape[0])),h),interpolation=cv2.INTER_AREA if im.shape[0]>h else cv2.INTER_CUBIC); im=cv2.copyMakeBorder(im,26,4,3,3,cv2.BORDER_CONSTANT,value=(255,255,255)); cv2.putText(im,n,(4,19),0,.6,(0,0,0),1,cv2.LINE_AA); row.append(im)
    lines=[];cur=[];w=0
    for r in row:
        if w+r.shape[1]>2300: lines.append(cur);cur=[];w=0
        cur.append(r);w+=r.shape[1]
    lines.append(cur); W=max(sum(r.shape[1] for r in l) for l in lines); L=[np.hstack(l) for l in lines]; L=[cv2.copyMakeBorder(l,0,0,0,W-l.shape[1],cv2.BORDER_CONSTANT,value=(255,255,255)) for l in L]
    cv2.imwrite(out,np.vstack(L))
if __name__=='__main__':
    C={}
    for f,l in K.items(): sheet([(n,(C.setdefault(n,load(S[n])))[y0:y1,x0:x1]) for n,x0,y0,x1,y1 in l],520,f'ref_{f}.png')
