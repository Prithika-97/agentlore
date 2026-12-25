"""Backgrounds for the pen drawings. Each returns (picture BGR, where the 1920x1080 drawing goes: x, y, scale, chalk?)."""
import math,numpy as np,cv2,cairocffi as cairo
W,H=1920,1080
def noise(seed,sx,sy,w=W,h=H):
    r=np.random.default_rng(seed);n=cv2.resize(r.normal(0,1,(max(4,int(h/sy)),max(4,int(w/sx)))).astype('f4'),(w,h),interpolation=cv2.INTER_CUBIC);return n
def canvas(im):
    b=np.dstack([im,np.full((H,W),255,'u1')]).copy();s=cairo.ImageSurface(cairo.FORMAT_RGB24,W,H,memoryview(b).cast('B'),W*4);return b,s,cairo.Context(s)
def rr(c,x,y,w,h,r):
    c.new_sub_path();[c.arc(a,b,r,k*math.pi/2,(k+1)*math.pi/2) for a,b,k in((x+w-r,y+r,-1),(x+w-r,y+h-r,0),(x+r,y+h-r,1),(x+r,y+r,2))];c.close_path()
def shadow(im,x,y,w,h,dx=10,dy=18,b=24,o=.45):
    m=np.zeros((H,W),'f4');cv2.rectangle(m,(x+dx,y+dy),(x+w+dx,y+h+dy),1,-1);m=cv2.GaussianBlur(m,(0,0),b)*o
    return (im*(1-m[...,None])).astype('u1')
def sheet(im,x,y,w,h,r,grid=46,holes=False):
    im=shadow(im,x,y,w,h);b,s,c=canvas(im)
    if holes:
        for k in(10,5): rr(c,x+k,y+k,w,h,r);c.set_source_rgb(.87,.85,.8);c.fill_preserve();c.set_source_rgba(0,0,0,.12);c.set_line_width(1);c.stroke()
    rr(c,x,y,w,h,r);c.set_source_rgb(.985,.97,.93);c.fill_preserve();c.clip()
    c.set_line_width(1.6);c.set_source_rgba(.36,.58,.78,.36)
    for i in range(1,w//grid+1): c.move_to(x+i*grid,y);c.line_to(x+i*grid,y+h);c.stroke()
    for i in range(1,h//grid+1): c.move_to(x,y+i*grid);c.line_to(x+w,y+i*grid);c.stroke()
    c.reset_clip();s.flush();o=b[...,:3].astype('f4');o+=noise(4,1.5,1.5)[...,None]*2.2+noise(5,260,200)[...,None]*2.5
    return np.clip(o,0,255).astype('u1')
def notebook():
    g=noise(1,420,3)*9+noise(2,900,14)*12+noise(3,240,1.4)*4+noise(8,700,160)*9
    im=np.array([74,112,160],'f4')+g[...,None]*np.array([.75,.95,1.1])
    for y in(300,690): im[y:y+4]*=.55;im[y+4:y+7]*=1.12
    im=sheet(np.clip(im,0,255).astype('u1'),66,20,1836,1026,18,holes=True);b,s,c=canvas(im)
    c.translate(-26,-22)
    for i in range(19):
        y=82+i*54;c.arc(138,y,11,0,7);c.set_source_rgb(.3,.22,.16);c.fill()
        c.set_line_cap(cairo.LINE_CAP_ROUND)
        for w,k in((9,(.25,.25,.28)),(5,(.72,.73,.77)),(1.8,(.96,.96,.98))):
            c.set_line_width(w);c.set_source_rgb(*k);c.move_to(138,y);c.curve_to(120,y-30,66,y-30,64,y-6);c.curve_to(64,y+8,82,y+10,92,y+6);c.stroke()
    s.flush();return b[...,:3].copy(),(120,22,.92,False)
def channel():
    im=np.zeros((H,W,3),'u1');im[:]=(240,216,169);q=120
    for i in range(0,H,q):
        for j in range(0,W,q):
            if(i//q+j//q)%2==0: im[i:i+q,j:j+q]=(232,203,147)
    im=np.clip(im+noise(4,1.6,1.6)[...,None]*3+noise(6,300,300)[...,None]*3,0,255).astype('u1')
    im=sheet(im,96,70,1728,940,6);b,s,c=canvas(im)
    for x,y,a in((150,76,-.6),(1770,76,.6),(150,1004,.6),(1770,1004,-.6)):
        c.save();c.translate(x,y);c.rotate(a);c.rectangle(-84,-26,168,52);c.set_source_rgba(1,.8,.2,.86);c.fill();c.set_source_rgba(1,1,1,.22)
        for k in range(-80,84,13): c.rectangle(k,-26,4,52)
        c.fill();c.restore()
    s.flush();return b[...,:3].copy(),(150,82,.845,False)
def chalkboard():
    im=np.array([62,82,44],'f4')+(noise(1,500,260)*5+noise(2,160,26)*4+noise(3,1.5,1.5)*2.2)[...,None]
    sm=cv2.GaussianBlur(np.maximum(noise(7,420,120),0),(0,0),30);im+=sm[...,None]*10
    g=noise(9,500,4)*8;wd=np.array([52,92,140],'f4')+g[...,None];f=40;m=np.ones((H,W),bool);m[f:H-f,f:W-f]=0
    e=np.zeros((H,W),'f4');cv2.rectangle(e,(f,f),(W-f,H-f),1,-1);e=cv2.GaussianBlur(e,(0,0),14);im*=(.45+.55*np.clip((e-.5)*2,0,1))[...,None]
    im[m]=wd[m];return np.clip(im,0,255).astype('u1'),(80,42,.915,True)

CAM=(1476,812,404,228)   # presenter camera: x, y, width, height, bottom right corner. Keep drawings out of this box.
def cam_mask(path):
    """Rounded mask for the camera, used by ffmpeg."""
    x,y,w,h=CAM;m=np.zeros((h,w),'u1');r=22;cv2.rectangle(m,(r,0),(w-r,h),255,-1);cv2.rectangle(m,(0,r),(w,h-r),255,-1)
    for a in((r,r),(w-r-1,r),(r,h-r-1),(w-r-1,h-r-1)): cv2.circle(m,a,r,255,-1,cv2.LINE_AA)
    cv2.imwrite(path,m)
def cam_frame(im):
    x,y,w,h=CAM;im=shadow(im,x-7,y-7,w+14,h+14,6,10,14,.4);b,s,c=canvas(im);rr(c,x-7,y-7,w+14,h+14,28);c.set_source_rgb(1,1,1);c.fill();s.flush();return b[...,:3].copy()
def notebook_cam():
    im,k=notebook();return cam_frame(im),k
