from hand import *
P=Page();INK=(.1,.13,.27);BL=(.12,.36,.72);RD=(.85,.4,.04);RED=(.8,.16,.14);GR=(.45,.48,.55)
ox,oy,R0=170,850,520
P.stroke([(ox-50,oy+4),(ox+300,oy-3),(ox+R0+90,oy)],w=6,wob=5).stroke([(ox,oy+50),(ox+4,oy-300),(ox-2,oy-R0-80)],w=6,wob=5)
arc=[(ox+R0*math.cos(a),oy-R0*math.sin(a)) for a in np.linspace(0,math.pi/2,9)]
P.stroke(arc,w=4,c=GR,wob=7,speed=2200)
P.write(ox+R0+20,oy+118,'0',58,c=BL);P.write(ox-85,oy-R0-10,'1',58,c=RD)
P.pause(.3)
tx,ty=ox+R0*.6,oy-R0*.8
P.stroke([(ox,oy),((ox+tx)/2+6,(oy+ty)/2+4),(tx,ty)],w=12,wob=3,speed=1100)
P.stroke([(tx-62,ty+22),(tx,ty),(tx,ty),(tx-2,ty+68)],w=12)
P.pause(.3)
def dash(a,b,c,n=11):
    for i in range(n):
        f=lambda k:(a[0]+(b[0]-a[0])*k+R.uniform(-2,2),a[1]+(b[1]-a[1])*k+R.uniform(-2,2))
        P.stroke([f(i/n),f((i+.55)/n)],w=5,c=c,gap=.015)
dash((tx,ty+80),(tx,oy-8),RD);dash((tx-75,ty+2),(ox+10,ty),BL,8)
P.write(tx+24,oy-150,'0.8',50,c=RD);P.write(ox+42,ty+98,'0.6',50,c=BL)
P.pause(.5)
# squaring, kept short
x=P.write(890,130,'0.6 x 0.6 =',46,c=BL);P.write(x+34,130,'0.36',46,c=BL);P.pause(.3)
x=P.write(890,232,'0.8 x 0.8 =',46,c=RD);P.write(x+34,232,'0.64',46,c=RD);P.pause(.4)
# 100 qubits as a 10 x 10 block, coloured in by hand
gx,gy,q=890,300,48
for i in range(11):
    w=6 if i in(0,10) else 3;c=INK if i in(0,10) else GR
    P.stroke([(gx-6,gy+i*q),(gx+5*q,gy+i*q+R.uniform(-3,3)),(gx+10*q+6,gy+i*q)],w=w,c=c,wob=3,speed=5200,gap=.01)
    P.stroke([(gx+i*q,gy-6),(gx+i*q+R.uniform(-3,3),gy+5*q),(gx+i*q,gy+10*q+6)],w=w,c=c,wob=3,speed=5200,gap=.01)
def shade(n,c):
    X,Y=gx+(n%10)*q,gy+(n//10)*q;j=lambda:R.uniform(-3,3);p=[]
    for k in range(5): p+=[(X+8+k*7.6+j(),Y+q-9+j())]*2+[(X+11+k*7.6+j(),Y+8+j())]*2
    P.stroke(p,w=5.5,c=c,speed=4600,gap=.0)
def note(y0,y1,n,word,c):
    m=(y0+y1)/2;bx=gx+10*q+28
    P.stroke([(bx,y0),(bx+24,y0+14),(bx+20,m-16),(bx+46,m),(bx+46,m),(bx+20,m+16),(bx+24,y1-14),(bx,y1)],w=6,c=c,wob=2)
    P.write(bx+72,m+8,n,84,c=c,w=10);P.write(bx+74,m+82,word,40,c=c)
for n in range(36): shade(n,BL)
note(gy+4,gy+3.5*q,'36','see 0',BL);P.pause(.3)
for n in range(36,100): shade(n,RD)
note(gy+4*q,gy+10*q-4,'64','see 1',RD);P.pause(.3)
P.write(890,868,'100 qubits',44,c=INK)
if __name__=='__main__':
    import backgrounds
    render(P,'sample.mp4',bg=backgrounds.notebook_cam,still='sample.png')
