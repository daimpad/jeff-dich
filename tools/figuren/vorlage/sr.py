import torch,torch.nn as nn,torch.nn.functional as Fn,numpy as np,cv2
class D(nn.Module):
    def __init__(s,n=64,g=32):
        super().__init__(); s.conv1=nn.Conv2d(n,g,3,1,1);s.conv2=nn.Conv2d(n+g,g,3,1,1);s.conv3=nn.Conv2d(n+2*g,g,3,1,1);s.conv4=nn.Conv2d(n+3*g,g,3,1,1);s.conv5=nn.Conv2d(n+4*g,n,3,1,1);s.l=nn.LeakyReLU(.2,True)
    def forward(s,x):
        a=s.l(s.conv1(x));b=s.l(s.conv2(torch.cat((x,a),1)));c=s.l(s.conv3(torch.cat((x,a,b),1)));d=s.l(s.conv4(torch.cat((x,a,b,c),1)));return s.conv5(torch.cat((x,a,b,c,d),1))*.2+x
class R(nn.Module):
    def __init__(s): super().__init__(); s.rdb1=D();s.rdb2=D();s.rdb3=D()
    def forward(s,x): return s.rdb3(s.rdb2(s.rdb1(x)))*.2+x
class N(nn.Module):
    def __init__(s,nb=6):
        super().__init__(); s.conv_first=nn.Conv2d(3,64,3,1,1);s.body=nn.Sequential(*[R() for _ in range(nb)])
        for k in('conv_body','conv_up1','conv_up2','conv_hr'): setattr(s,k,nn.Conv2d(64,64,3,1,1))
        s.conv_last=nn.Conv2d(64,3,3,1,1);s.l=nn.LeakyReLU(.2,True)
    def forward(s,x):
        f=s.conv_first(x);f=f+s.conv_body(s.body(f));f=s.l(s.conv_up1(Fn.interpolate(f,scale_factor=2)));f=s.l(s.conv_up2(Fn.interpolate(f,scale_factor=2)));return s.conv_last(s.l(s.conv_hr(f)))
_n=None
def x4(bgr,tile=256,pad=16):
    global _n
    if _n is None: _n=N(); _n.load_state_dict(torch.load('/home/claude/work/kopf/modell/x4anime6B.pth',weights_only=True)['params_ema']); _n.eval(); torch.set_num_threads(int(__import__("os").environ.get("TH","2")))
    H,W=bgr.shape[:2]; o=np.zeros((H*4,W*4,3),np.uint8); P=cv2.copyMakeBorder(bgr,pad,pad,pad,pad,cv2.BORDER_REFLECT_101)
    with torch.no_grad():
        for y in range(0,H,tile):
            for x in range(0,W,tile):
                h,w=min(tile,H-y),min(tile,W-x); t=P[y:y+h+2*pad,x:x+w+2*pad,::-1].copy(); r=_n(torch.from_numpy(t).permute(2,0,1)[None].float()/255)[0].clamp(0,1).permute(1,2,0).numpy(); o[y*4:(y+h)*4,x*4:(x+w)*4]=(r[pad*4:(pad+h)*4,pad*4:(pad+w)*4,::-1]*255+.5).astype(np.uint8)
    return o
