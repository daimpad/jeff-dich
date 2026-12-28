"""Schlagzeug und Sticks ohne Figur in derselben Palette"""
from motive import *; from instrumente import lin,F
def kit():
    g,A,vb=laden(G+'schlagzeuger/svg/instrument_schlagzeug.svg',1100*3/1868); s=3; g=cv2.copyMakeBorder(g,30,30,30,30,cv2.BORDER_CONSTANT,value=(255,255,255)); A=cv2.copyMakeBorder(A.astype(np.uint8),30,30,30,30,cv2.BORDER_CONSTANT)>0
    fig='schlagzeuger'; PR['metall']+=['#C2C6C6','#8E9594']; PR['creme']+=['#F6F1E4','#C9B79A']; PR['messing']+=['#C09A48','#8A6A2C']; PR['flamme']+=['#F0B030','#CC7E1C']; PR['rot']+=['#A62B1B']
    q=instr(fig,g,['rot','creme','holz','metall','messing','schwarz','flamme','tinte'],s); K=['rot','creme','holz','metall','messing','schwarz','flamme']; M=[gross(auf((q==NR[k])&A,.6*s),40*s*s) for k in K]; t=naechste(M,A); nm=np.array([NR[k] for k in K],np.uint8); st=np.stack([cv2.GaussianBlur((t==j).astype(np.float32),(0,0),1.2*s) for j in range(len(K))]).argmax(0); L=np.where(A,nm[st],0).astype(np.uint8); I=gross((q==0)&A,40*s*s)
    u=lambda P:[((x-12)*F_+10,(y-12)*F_+10) for x,y in P]; F_=1100*3/1868*0+ (1/(.4*(2989/1100)))
    for v,n,p in [('*','creme',ell(583,816,238,304)),]:
        P=poly(L.shape,u(p),s); fl=(L==NR['flamme'])|(L==NR['messing'])|(L==NR['holz']); sw=poly(L.shape,u(ell(685,941,62,70)),s); L[P&~fl&~sw]=NR['creme']; L[P&fl&~sw]=NR['flamme']; L[sw]=NR['schwarz']
    ring=poly(L.shape,u(ell(566,818,272,328)),s)&~poly(L.shape,u(ell(583,816,240,306)),s)&~poly(L.shape,u([(800,520),(900,520),(900,1100),(800,1100)]),s); L[ring&np.isin(L,[NR[k] for k in('messing','flamme','creme')])]=NR['holz']
    for p in([(40,130),(530,130),(530,330),(40,330)],[(350,110),(850,110),(850,290),(350,290)],[(1120,40),(1550,40),(1550,145),(1120,145)],[(1380,275),(1740,275),(1740,370),(1380,370)]): P=poly(L.shape,u(p),s); L[P&np.isin(L,[NR[k] for k in('holz','flamme','creme')])]=NR['messing']
    P=poly(L.shape,u([(880,280),(1070,280),(1070,370),(880,370)]),s); L[P&np.isin(L,[NR[k] for k in('messing','holz','creme')])]=NR['flamme']
    P=poly(L.shape,u([(840,440),(1205,440),(1205,555),(840,555)]),s); L[P&np.isin(L,[NR['holz'],NR['messing']])]=NR['creme']
    I|=A&~ero(A,2.6*s); 
    for k in range(1,len(NAME)):
        n,lb,sta,_=cv2.connectedComponentsWithStats(((L==k)&~I).astype(np.uint8),connectivity=4); I|=np.isin(lb,[i for i in range(1,n) if sta[i,4]<14*s*s])
    h,w=L.shape; return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w/s:.0f} {h/s:.0f}"><g id="schlagzeug">{ebenen(fig,L,I,s)}</g></svg>'
def sticks():
    st=F('M0 -7L250 -10L262 -6C272 -9 292 -8 296 0C292 8 272 9 262 6L250 10L0 7C-5 4 -5 -4 0 -7Z',FEST['holz'],3)
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -20 300 260"><g id="stick-links" transform="translate(20 205) rotate(-38)">{st}</g><g id="stick-rechts" transform="translate(240 205) rotate(-142)">{st}</g></svg>'
if __name__=='__main__':
    open('instr/schlagzeug.svg','w').write(kit()); open('instr/sticks.svg','w').write(sticks())
    for n in('schlagzeug','sticks'): subprocess.run(['rsvg-convert','--unlimited','-h','900','-b','white',f'instr/{n}.svg','-o',f'instr/{n}.png'],check=True)
