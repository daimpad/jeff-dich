"""Vergleichsblatt: links Originalvorlage, rechts Vektorfassung im Set - alle Gesichter"""
import sys; from fertig import *
from PIL import Image,ImageDraw,ImageFont
fo=lambda n:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',n)
def paar(fig,p,h=330):
    key=fig+'/'+p; src=R[key]['src']; M=np.array(R[key]['M']); mb=polys(fig,src,M)
    c=np.vstack([np.array(z) for z in mb[:3]]).mean(0) if len(mb)>=2 else np.array(anker(fig,p)['neck'])+[-55,-150]; r={'saengerin':215,'gitarrist':235,'bassistin':205,'schlagzeuger':225}[fig]*(1.05 if 'jeffi' in p else 1); b=[c[0]-r,c[1]-r*1.12,c[0]+r,c[1]+r*.88]
    o=warp(src,M,b,h/(2*r)); o=cv2.resize(o,(h,h)); v=rast(open(f'{SET}{fig}/svg/{p}.svg').read(),b,h/(2*r)); v=cv2.resize(v,(h,h)); a=v[...,3:]/255.; v=(v[...,:3]*a+255*(1-a)).astype(np.uint8); return np.hstack([o,v])
W_=6; ORD={'saengerin':['huefte_ohne','arme_unten_ohne','mikro_ruhig','mikro_singend','sprung_mikro','buehne_mikro','gesang_gitarre','jeffi_stand_neutral'],'gitarrist':['stand_locker_ohne','stand_frontal_ohne','breitbeinig_ohne','stand_gitarre','spielt_lachend','gitarre_tief','solo_gitarre','buehne_gitarre'],'bassistin':['arme_unten_ohne','huefte_ohne','verschraenkt_ohne','spielt_lachend','rockt_bass','spielt_augen_zu','stand_bass','buehne_bass'],'schlagzeuger':['verschraenkt_dreiviertel_ohne','verschraenkt_frontal_ohne','verschraenkt_kette_ohne','spielt_lachend','sticks_hoch','spielt_schreiend','spielt_flach','buehne_drums']}
if __name__=='__main__':
    Z_=[]; h=300; NA={'saengerin':'Sängerin','gitarrist':'Gitarrist','bassistin':'Bassistin','schlagzeuger':'Schlagzeuger (Vektor ohne Hörner)'}
    for f in FIG:
        t=Image.new('RGB',(4*(2*h+24),50),'white'); ImageDraw.Draw(t).text((10,12),NA[f]+'  –  jeweils links Original, rechts Vektor',fill='black',font=fo(24)); Z_.append(np.array(t)[...,::-1])
        L=[cv2.copyMakeBorder(paar(f,p,h),6,34,12,12,cv2.BORDER_CONSTANT,value=(255,)*3) for p in ORD[f]]
        for i,(im,p) in enumerate(zip(L,ORD[f])):
            I_=Image.fromarray(im[...,::-1]); ImageDraw.Draw(I_).text((14,h+12),p,fill='black',font=fo(15)); L[i]=np.array(I_)[...,::-1]
        Z_+= [np.hstack(L[:4]),np.hstack(L[4:])]
    cv2.imwrite('/home/claude/work/set2/Gesichter_Original_Vektor.png',np.vstack(Z_))
