import film as f,skia as s,numpy as np,subprocess as sp,sys
from film import e,out,mix,clip,dot,paint,blue,ink,gold
from math import pi,cos,sin
bg=0xfff3f5fa;white=0xffffffff;night=0xff09112b;grey=0xff506183;light=0xffa6baff
def txt(st,x,y,size,col,a,b=550,alpha=1):
 f.title(st,x,y,size,col,t,a,b,0,.024,alpha)
def rect(x,y,w,h,r,col,o=1,edge=0):
 p=paint(col,o)
 if edge:p.setStyle(s.Paint.kStroke_Style);p.setStrokeWidth(edge)
 c.drawRoundRect(s.Rect.MakeXYWH(x,y,w,h),r,r,p)
def line(x,y,X,Y,col,w=2,a=1):
 p=paint(col,a);p.setStrokeWidth(w);p.setStrokeCap(s.Paint.kRound_Cap);c.drawLine(x,y,X,Y,p)
def orb(x,y,r,lit=False):
 for i in range(10,0,-1):dot(x,y,r*(1+i*.16),0xff517aff,.035)
 dot(x,y,r+3,white,.9);dot(x,y,r,blue)
 if lit:dot(x,y,r*.32,white)
def frame(u,w):
 global t,c
 t=u;sf=s.Surface(w,w*9//16);c=f.c=sf.getCanvas();c.scale(w/1920,w/1920);c.clear(bg)
 if t<3:
  v=e(t,.68,1.43);q=e(t,2.56,3)
  txt('Ethan',904,513-255*v,220,ink,-.3,650,1-v)
  txt('尹启钧   /   产品经理',960,724,46,grey,-.2,500,1-v)
  c.save();c.translate(960,540);k=.82+.18*v+.48*q;c.scale(k,k);c.translate(-960,-540)
  for i in range(25):
   for j in range(15):dot(72+i*74,22+j*74,2.5,grey,v*.35)
  rect(524,419,872,242,32,white,v);rect(524,419,872,242,32,blue,v,3)
  for X in [524,1396]:
   for Y in [419,661]:
    rect(X-10,Y-10,20,20,0,white,v);rect(X-10,Y-10,20,20,0,blue,v,3)
  txt('查库存',960,540,102,ink,.87,600)
  txt('让运营自己查库存',960,255,64,ink,1.23,500)
  c.restore()
  x=1265-49*v-766*q;y=601-290*sin(pi*clip((t+.12)/.91))-61*v-142*sin(pi*v)-125*q
  orb(x,y,32+18*sin(pi*v)+18*q)
  if t>1.44:dot(x,y,240*out(t,1.44,2.14),blue,.15*(1-e(t,1.52,2.12)))
 elif t<6:
  txt('A 店   /   A-01 款                                    示例库存',960,177,39,grey,2.85)
  txt('剩下的货还能卖几天？',960,313,83,ink,3.08)
  for i in range(5):line(280,455+i*97,1640,455+i*97,grey,2,.15)
  pts=[(450,415),(625,487),(847,495),(967,612),(1180,569),(1320,680),(1470,734)]
  a=6*e(t,2.92,5.38)
  for i,((x,y),(X,Y)) in enumerate(zip(pts,pts[1:])):
   h=clip(a-i);line(x,y,X,Y,grey,4,.24)
   if h:line(x,y,mix(x,X,h),mix(y,Y,h),blue,10)
   dot(x,y,10,blue if h else grey,.8)
  j=min(5,int(a));x,y=[mix(m,n,a-j) for m,n in zip(pts[j],pts[j+1])]
  txt('剩 36 件',1470,610,54,blue,4.93,600)
  for i,st in enumerate(['7 天前','今天']):txt(st,450+1020*i,909,39,grey,3.23)
  q=e(t,5.43,6);x-=510*q;y-=194*q
  dot(x,y,1480*e(t,5.54,6),night);orb(x,y,50-7*q,True)
 elif t<10:
  c.clear(night)
  k=e(t,6,6.86);z=e(t,9.22,10)
  x=960-320*k+320*z;gap=123*k*(1-z)
  for i in range(4,-1,-1):
   y=540+(i-2)*gap
   active=out(t,6.37+i*.48,6.65+i*.48)
   c.save();c.translate(x,y);c.scale(1,.38);c.rotate(36+10*sin((t-6)*1.53))
   for dy in (22,0):
    c.save();c.rotate(-45);c.translate(0,dy);c.rotate(45)
    r=282*k*(1-z)
    p=paint(blue,.91);p.setShader(s.GradientShader.MakeLinear([(-r,-r),(r,r+.1)],[0xff95ceff,0xff364ee2,0xff162555],[0,.48,1]))
    if r>0:c.drawRoundRect(s.Rect.MakeXYWH(-r,-r,2*r,2*r),57,57,p)
    rect(-r,-r,2*r,2*r,57,white,.58,3);c.restore()
   c.restore()
   if i<4:line(x,y,x,y+gap,light,3,.6)
   txt(['运营提问','核对店铺权限','匹配指标口径','读取库存和销量','计算可售天数'][i],1390,y,49,white,6.11+i*.14,500,(.36+.64*active)*(1-z))
   dot(1130,y,9,gold,active*(1-z))
  y=540+gap*(4*e(t,6.44,8.55)-2)
  orb(x,y,43+12*z,True)
  if t>7.6:txt('共用 523 项指标口径',1390,925,36,light,7.62,500,1-z)
 elif t<13.5:
  c.clear(night)
  k=e(t,10,10.65);q=e(t,13,13.5)
  txt('我用 MCP 接通库存系统',960,286,72,white,10,550,1-q)
  rect(960-672*k,440,1344*k,200,100,0xff253869,1-q)
  rect(960-672*k,440,1344*k,200,100,light,.45*(1-q),2)
  txt('A 店的 A-01 还能卖几天？',893,540,71,white,10.42,500,1-q)
  txt('只读查询   /   仅限 A 店',960,790,46,light,11.44,500,1-q)
  x=960+566*k*(1-q);dot(x,540,1160*q,bg);orb(x,540,55,True)
  line(x-19,540,x+18,540,white,6);line(x+4,524,x+20,540,white,6);line(x+4,556,x+20,540,white,6)
 elif t<17.6:
  k=e(t,13.5,14);q=e(t,16.89,17.6)
  txt('A 店   /   A-01 款   ·   示例数据',960,175,43,grey,13.5,500,1-q)
  txt('库存 36 件   ÷   日均销量 12 件',960,325,67,ink,13.62,550,1-q)
  for i in range(36):
   g=i//12;j=i%12;v=out(t,13.5+i*.028,13.95+i*.028)
   X=960+(g-1)*360+(j%4-1.5)*66;Y=551+(j//4-1)*66
   dot(mix(960,X,v*(1-q)),mix(540,Y,v*(1-q)),24*v,blue)
  txt('预计还能卖',770,828,79,ink,14.74,500,1-q)
  txt('3 天',1208,816,144,blue,14.98,650,1-q)
  orb(960,540,55*(1-k)+81*q)
 else:
  k=e(t,17.6,18.38);y=540-197*k;r=72+73*k
  dot(960,y,r+9,blue);f.face(960,y,r,k)
  txt('Ethan   尹启钧',960,619,105,ink,17.87,620)
  txt('产品经理     /     yinqijun.com',960,769,47,grey,17.72,500)
  dot(960+136*k,y+101*k,29*k,blue)
 return sf.makeImageSnapshot().toarray(colorType=s.kRGBA_8888_ColorType)
if __name__=='__main__':
 w=640 if 'test' in sys.argv else 1920
 target='work/blue-proof.mp4' if w!=1920 else 'Ethan-Blue-20s.mp4'
 proc=sp.Popen(f'ffmpeg -loglevel error -y -f rawvideo -pix_fmt rgba -s {w}x{w*9//16} -r 60 -i - -i work/blue.wav -vf scale=out_color_matrix=bt709,format=yuv420p,setparams=range=limited:color_primaries=bt709:color_trc=bt709:colorspace=bt709 -af volume=2.6dB -x264-params colorprim=bt709:transfer=bt709:colormatrix=bt709 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -threads 3 -c:v libx264 -crf 15 -preset veryfast -c:a aac -b:a 256k -movflags +faststart {target}'.split(),stdin=sp.PIPE)
 for i in range(1200):proc.stdin.write(frame(i/60,w))
 proc.stdin.close();sys.exit(proc.wait())
