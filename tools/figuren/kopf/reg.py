import cv2,numpy as np,json,re,subprocess,os
from ref import S,load
W='/home/claude/work/set/'
POSE={'saengerin':{'huefte_ohne':'Band','arme_unten_ohne':'9pmvzd','mikro_ruhig':'z4v03v','mikro_singend':'c8ctl1','sprung_mikro':'rh1gbw','buehne_mikro':'Buehne','gesang_gitarre':'Voice','jeffi_stand_neutral':'langs'},
'gitarrist':{'stand_frontal_ohne':'3r1kn9','stand_locker_ohne':'Band','breitbeinig_ohne':'3x80ot','stand_gitarre':'z4v03v','gitarre_tief':'2juytj','solo_gitarre':'git1','spielt_lachend':'c8ctl1','sprung_gitarre':'c8ctl1','buehne_gitarre':'Buehne'},
'bassistin':{'huefte_ohne':'grcuni','arme_unten_ohne':'Band','verschraenkt_ohne':'9pmvzd','stand_bass':'z4v03v','spielt_lachend':'c8ctl1','rockt_bass':'i37jbx','spielt_augen_zu':'bass','buehne_bass':'Buehne'},
'schlagzeuger':{'verschraenkt_frontal_ohne':'lil80r','verschraenkt_dreiviertel_ohne':'Band','verschraenkt_kette_ohne':'9pmvzd','spielt_schreiend':'drums','spielt_flach':'i8ga6x','vor_schlagzeug_sticks':'lil80r','spielt_lachend':'c8ctl1','sticks_hoch':'rh1gbw','buehne_drums':'Buehne'}}
import glob; from ref import T
S['3x80ot']=glob.glob(T+'*/PIXEL/*3x80ot*.png')[0]
def render(f,H,bg=(255,255,255)):
    t=open(f).read(); vb=list(map(float,re.search(r'viewBox="([^"]+)"',t)[1].split())); s=H/vb[3]; subprocess.run(['rsvg-convert','--unlimited','-w',str(round(vb[2]*s)),'-h',str(H),f,'-o','/tmp/r.png'],check=True); im=cv2.imread('/tmp/r.png',-1); a=im[...,3:]/255.
    return (im[...,:3]*a+np.array(bg)*(1-a)).astype(np.uint8),im[...,3],vb,s
sift=cv2.SIFT_create(6000,contrastThreshold=.02)
def reg(fig,p,src,cache={}):
    f=f'{W}{fig}/svg/{p}.svg'; H=1500; r,al,vb,s=render(f,H)
    A=json.load(open(W+fig+'/anim.json')); top=.45
    if p in A: top=min(1,(max(y for _,y in A[p]['head_poly'])-vb[1])/vb[3]+.12)
    r=r[:int(H*top)]
    o=cache.setdefault(src,load(S[src])); k=min(1,3000/max(o.shape[:2])); g=cv2.resize(o,None,fx=k,fy=k,interpolation=cv2.INTER_AREA)
    K1,D1=sift.detectAndCompute(cv2.cvtColor(r,cv2.COLOR_BGR2GRAY),None); K2,D2=cache.setdefault(src+'#',sift.detectAndCompute(cv2.cvtColor(g,cv2.COLOR_BGR2GRAY),None))
    m=[a for a,b in cv2.BFMatcher().knnMatch(D1,D2,k=2) if a.distance<.82*b.distance]
    if len(m)<6: return None,len(m)
    M,inl=cv2.estimateAffinePartial2D(np.float32([K1[x.queryIdx].pt for x in m]),np.float32([K2[x.trainIdx].pt for x in m]),ransacReprojThreshold=4,maxIters=20000,confidence=.999)
    if M is None: return None,0
    # svg-Koordinate -> Quellpixel
    R=np.array([[s,0,-vb[0]*s],[0,s,-vb[1]*s],[0,0,1]]); Q=np.diag([1/k,1/k,1])@np.vstack([M,[0,0,1]])@R
    return Q[:2],int(inl.sum())
if __name__=='__main__':
    out={}
    for fig,P in POSE.items():
        for p,src in P.items():
            Q,n=reg(fig,p,src); print(fig,p,src,n,None if Q is None else np.round([np.hypot(Q[0,0],Q[1,0]),np.degrees(np.arctan2(Q[1,0],Q[0,0])),Q[0,2],Q[1,2]],3)); 
            if Q is not None: out[fig+'/'+p]={'src':src,'M':Q.tolist(),'n':n}
    json.dump(out,open('reg.json','w'))
