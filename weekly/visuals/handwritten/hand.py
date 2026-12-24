"""Pen-on-paper drawing kit. Every letter is built from pen strokes and wobbles a little differently each time,
so nothing is a font. Units: baseline 0, small letters 1 tall, tall letters about 1.9, tails to -0.8.
A repeated point makes a sharp corner."""
import math, random
import numpy as np, cairocffi as cairo
G={
'a':[[(.72,.8),(.45,1),(.1,.65),(.1,.2),(.38,0),(.7,.35),(.74,.95),(.74,.95),(.72,.3),(.9,.02)]],
'b':[[(.12,1.9),(.1,.9),(.12,.05),(.12,.05),(.2,.7),(.5,.98),(.8,.55),(.5,0),(.14,.12)]],
'c':[[(.72,.8),(.45,1),(.1,.6),(.2,.1),(.5,0),(.78,.2)]],
'd':[[(.7,.75),(.4,.98),(.08,.5),(.3,0),(.66,.3),(.76,1.9),(.76,1.9),(.74,.4),(.88,.02)]],
'e':[[(.1,.5),(.45,.55),(.7,.72),(.45,1),(.12,.6),(.22,.08),(.52,0),(.8,.22)]],
'f':[[(.72,1.72),(.5,1.92),(.32,1.5),(.3,.6),(.28,-.05)],[(.05,.98),(.62,1.03)]],
'g':[[(.72,.8),(.42,1),(.08,.6),(.34,.08),(.68,.45),(.74,.95),(.74,.95),(.72,-.3),(.4,-.82),(.06,-.55)]],
'h':[[(.12,1.9),(.1,.9),(.12,0),(.12,0),(.2,.7),(.48,1),(.7,.7),(.7,.25),(.82,.02)]],
'i':[[(.14,.98),(.12,.35),(.28,.0)],[(.16,1.42),(.18,1.38)]],
'j':[[(.3,.98),(.3,-.3),(.05,-.75)],[(.32,1.42),(.34,1.38)]],
'k':[[(.12,1.9),(.1,.9),(.12,0)],[(.66,1),(.16,.45),(.16,.45),(.72,.0)]],
'l':[[(.14,1.9),(.12,.6),(.18,.08),(.34,.02)]],
'm':[[(.1,.98),(.1,0),(.1,0),(.2,.75),(.4,1),(.54,.7),(.54,0),(.54,0),(.66,.78),(.86,1),(1.02,.7),(1.02,.2),(1.14,.02)]],
'n':[[(.1,.98),(.1,0),(.1,0),(.2,.72),(.46,1),(.68,.7),(.68,.25),(.82,.02)]],
'o':[[(.45,1),(.12,.72),(.14,.2),(.45,0),(.78,.3),(.74,.8),(.42,1.02)]],
'p':[[(.12,.98),(.1,0),(.1,-.8)],[(.12,.7),(.45,1),(.8,.6),(.5,.02),(.12,.15)]],
'q':[[(.72,.8),(.42,1),(.08,.55),(.34,.04),(.68,.45),(.74,.95),(.74,.95),(.72,0),(.74,-.75),(.92,-.55)]],
'r':[[(.12,.98),(.12,0),(.12,0),(.2,.65),(.42,.98),(.62,.9)]],
's':[[(.64,.82),(.4,1),(.14,.78),(.38,.52),(.64,.28),(.4,0),(.08,.16)]],
't':[[(.3,1.6),(.28,.5),(.36,.06),(.6,.08)],[(.04,1.0),(.6,1.05)]],
'u':[[(.12,.98),(.12,.35),(.36,0),(.68,.35),(.72,.98),(.72,.98),(.7,.25),(.86,.02)]],
'v':[[(.06,.98),(.36,0),(.36,0),(.72,1)]],
'w':[[(.06,.98),(.28,0),(.28,0),(.54,.8),(.54,.8),(.78,0),(.78,0),(1.06,1)]],
'x':[[(.08,.98),(.7,0)],[(.7,1),(.06,0)]],
'y':[[(.08,.98),(.38,.1)],[(.74,1),(.42,.1),(.1,-.75)]],
'z':[[(.08,.95),(.68,.98),(.68,.98),(.08,.02),(.08,.02),(.74,.04)]],
'0':[[(.6,1.56),(.32,1.52),(.12,.95),(.18,.22),(.46,0),(.76,.32),(.84,.98),(.68,1.48),(.42,1.6)]],
'1':[[(.12,1.25),(.38,1.62),(.38,1.62),(.36,.8),(.36,0)]],
'2':[[(.12,1.25),(.44,1.64),(.78,1.25),(.48,.6),(.08,.02),(.08,.02),(.5,.08),(.88,.0)]],
'3':[[(.14,1.45),(.5,1.64),(.74,1.25),(.36,.9),(.36,.9),(.8,.55),(.5,0),(.1,.18)]],
'4':[[(.56,1.62),(.08,.55),(.08,.55),(.9,.58)],[(.66,1.05),(.62,-.05)]],
'5':[[(.76,1.6),(.24,1.58),(.24,1.58),(.18,.95),(.18,.95),(.6,1.0),(.78,.45),(.46,0),(.1,.16)]],
'6':[[(.68,1.6),(.28,1.1),(.12,.4),(.42,0),(.76,.35),(.5,.78),(.18,.5)]],
'7':[[(.1,1.55),(.82,1.6),(.82,1.6),(.5,.8),(.34,-.02)]],
'8':[[(.72,1.42),(.46,1.62),(.2,1.32),(.46,.88),(.8,.42),(.46,0),(.12,.36),(.44,.84),(.72,1.2),(.7,1.46)]],
'9':[[(.72,1.25),(.42,1.6),(.12,1.15),(.42,.82),(.72,1.25),(.72,1.25),(.66,.5),(.5,0)]],
'.':[[(.12,.06),(.16,.02)]],',':[[(.16,.08),(.06,-.25)]],'!':[[(.18,1.8),(.14,.5)],[(.13,.08),(.16,.03)]],'?':[[(.12,1.35),(.42,1.7),(.72,1.35),(.4,.85),(.38,.5)],[(.38,.08),(.4,.03)]],
'=':[[(.1,.98),(.82,1.02)],[(.1,.58),(.84,.6)]],'+':[[(.46,1.2),(.45,.4)],[(.08,.8),(.86,.82)]],'-':[[(.1,.8),(.72,.82)]],
'%':[[(.95,1.6),(.12,0)],[(.32,1.6),(.12,1.35),(.3,1.08),(.48,1.35),(.3,1.62)],[(.86,.52),(.66,.26),(.86,0),(1.04,.28),(.84,.54)]],
'>':[[(.05,.8),(.95,.82)],[(.66,1.1),(.98,.82),(.98,.82),(.66,.52)]],
"'":[[(.14,1.8),(.1,1.45)]],'(':[[(.42,1.8),(.12,.9),(.4,-.2)]],')':[[(.1,1.8),(.42,.9),(.12,-.2)]],
}
R=random.Random(11)
def smooth(p,step=5):
    """Curve through the points, split at repeated points so corners stay sharp."""
    parts,cur=[],[p[0]]
    for a in p[1:]:
        if a==cur[-1]: parts.append(cur);cur=[a]
        else: cur.append(a)
    parts.append(cur);out=[]
    for q in parts:
        if len(q)<2: continue
        q=[(2*q[0][0]-q[1][0],2*q[0][1]-q[1][1])]+q+[(2*q[-1][0]-q[-2][0],2*q[-1][1]-q[-2][1])]
        for i in range(1,len(q)-2):
            a,b,c,d=map(np.array,q[i-1:i+3]);n=max(3,int(np.hypot(*(c-b))/step))
            for k in range(n):
                t=k/n;out.append(tuple(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3)))
        out.append(q[-2])
    return out
class Page:
    def __init__(s): s.st=[];s.t=.4
    def stroke(s,pts,w=7,c=(.1,.13,.27),speed=1500,wob=0,gap=.05):
        p=smooth(pts)
        if wob:
            f=[(R.uniform(.004,.013),R.uniform(0,6),R.uniform(.4,1)*wob) for _ in range(3)];L=0;q=[p[0]]
            for a,b in zip(p,p[1:]):
                L+=math.dist(a,b);q.append((b[0]+sum(k*math.sin(L*g+h)-k*math.sin(h) for g,h,k in f)*.5,b[1]+sum(k*math.cos(L*g*1.2+h)-k*math.cos(h) for g,h,k in f)*.5))
            p=q
        L=sum(math.dist(a,b) for a,b in zip(p,p[1:]));d=max(.05,L/speed)
        s.st.append((s.t,d,p,w*R.uniform(.92,1.08),c));s.t+=d+gap
        return s
    def write(s,x,y,text,size=60,**k):
        base=y
        for ch in text:
            if ch==' ': x+=size*.62;s.t+=.05;continue
            g=G[ch];z=size*R.uniform(.94,1.06);r=R.uniform(-.05,.05);dy=R.uniform(-.05,.05)*size;sl=.10+R.uniform(-.03,.03);m=0
            for q in g:
                pts=[];prev=None
                for a in q:
                    if a==prev: pts.append(pts[-1]);continue
                    prev=a;ax=a[0]+R.uniform(-.035,.035);ay=a[1]+R.uniform(-.035,.035);m=max(m,a[0])
                    ax+=ay*sl;pts.append((x+z*(ax+ay*r),base+dy-z*(ay-ax*r)))
                s.stroke(pts,speed=k.get('speed',1100),w=k.get('w',size*.105),c=k.get('c',(.1,.13,.27)),gap=.035)
            x+=size*(m+.22)
        return x
    def at(s,t): s.t=max(s.t,t);return s   # start the next stroke when the word is spoken
    def pause(s,d): s.t+=d;return s
def ink(ctx,p,a,b,w,c):
    n=len(p);ctx.set_line_cap(cairo.LINE_CAP_ROUND);ctx.set_source_rgba(*c,1)
    for i in range(a,min(b,n-1)):
        e=min(1,.62+i/6*.38,.5+(n-1-i)/7*.5) if n>14 else 1
        ctx.set_line_width(w*e*(1+.13*math.sin(i*.23+p[0][0])));ctx.move_to(*p[i]);ctx.line_to(*p[i+1]);ctx.stroke()
def paper(W=1920,H=1080):
    import cv2
    r=np.random.default_rng(3);n=cv2.GaussianBlur(r.normal(0,1,(H,W)).astype('f4'),(0,0),1.1)*5+cv2.resize(cv2.GaussianBlur(r.normal(0,1,(H//8,W//8)).astype('f4'),(0,0),6),(W,H))*22
    y,x=np.mgrid[0:H,0:W];v=((x/W-.5)**2+(y/H-.5)**2)*26
    im=np.clip(np.array([222,236,243],'f4')+n[...,None]-v[...,None],0,255).astype('u1')
    return np.dstack([im,np.full((H,W),255,'u1')]).copy()
CHALK={(.1,.13,.27):(.96,.96,.92),(.12,.36,.72):(.55,.82,1),(.85,.4,.04):(1,.78,.35),(.8,.16,.14):(1,.55,.52),(.45,.48,.55):(.72,.78,.74)}
def render(pg,out=None,bg=None,total=None,fps=30,still=None):
    """bg: a function from backgrounds.py, such as notebook. out=None makes only the still."""
    import cv2,subprocess
    base,(ox,oy,sc,chalk)=bg() if bg else (paper()[...,:3],(0,0,1,False))
    H,W=base.shape[:2];buf=np.zeros((H,W,4),'u1');sf=cairo.ImageSurface(cairo.FORMAT_ARGB32,W,H,memoryview(buf).cast('B'),W*4);ctx=cairo.Context(sf);ctx.translate(ox,oy);ctx.scale(sc,sc)
    g=None
    if chalk:
        n=cv2.GaussianBlur(np.random.default_rng(5).normal(0,1,(H,W)).astype('f4'),(0,0),1.2);n/=n.std();g=np.clip(.86+n*.3,.25,1)
    total=total or pg.t+2;done=[0]*len(pg.st);cur=None
    ff=out and subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(fps),'-i','-','-c:v','libx264','-crf','18','-preset','veryfast','-vf','scale=out_color_matrix=bt709:out_range=tv','-pix_fmt','yuv420p','-movflags','+faststart',out],stdin=subprocess.PIPE)
    for f in range(int(total*fps)) if out else [int(total*fps)]:
        t=f/fps;new=cur is None
        for i,(t0,d,p,w,c) in enumerate(pg.st):
            if t<t0 or done[i]>=len(p)-1: continue
            b=int(min(1,(t-t0)/d)*(len(p)-1));ink(ctx,p,done[i],b,w*(1.25 if chalk else 1),CHALK.get(c,c) if chalk else c);done[i]=b;new=True
        if new:
            sf.flush();a=buf[...,3:].astype('f4')/255;k=buf[...,:3].astype('f4')
            if chalk: a=a*g[...,None];k=k*g[...,None]
            cur=np.clip(base*(1-a)+k,0,255).astype('u1')
        if ff: ff.stdin.write(cv2.cvtColor(cur,cv2.COLOR_BGR2RGB).tobytes())
    if ff: ff.stdin.close();ff.wait()
    if still: cv2.imwrite(still,cur)
