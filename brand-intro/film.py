"""Ethan / level. Run from this directory on macOS."""
from math import sin,cos,pi,exp,sqrt
import numpy as np, skia as s, subprocess as sp, sys
from pathlib import Path
from functools import lru_cache
W=1920;H=1080
fog=0xffe8ebf1; ink=0xff12141b; blue=0xff2f4bf0; gold=0xfff2b31b
def clip(x):return min(1,max(0,x))
def e(t,a,b):
 x=clip((t-a)/(b-a));return x*x*x*(10+x*(-15+6*x))
def out(t,a,b):return 1-(1-clip((t-a)/(b-a)))**4
def mix(a,b,p):return a+(b-a)*p
def paint(color,o=1):
 p=s.Paint(AntiAlias=True,Color=color);p.setAlphaf(clip(o));return p
def dot(x,y,r,col,o=1):
 if r>.01:c.drawCircle(x,y,r,paint(col,o))
@lru_cache(None)
def font(size,zh,b):
 f=s.Font(s.Typeface.MakeFromName('PingFang SC' if zh else 'Helvetica Neue',s.FontStyle(b,5,s.FontStyle.kUpright_Slant)),size)
 f.setSubpixel(True);f.setHinting(s.FontHinting.kNone);f.setLinearMetrics(True);return f
@lru_cache(None)
def letters(st,size,b,gap):
 ls=[];w=0
 for a in st:
  f=font(size,ord(a)>255,b);r=s.Rect();adv=f.measureText(a,bounds=r)
  ls.append((a,f,w,r));w+=adv+gap
 return ls,(ls[0][3].left()+ls[-1][2]+ls[-1][3].right())/2,(min(v[3].top() for v in ls)+max(v[3].bottom() for v in ls))/2
def title(st,x,y,size,col,t,start,b=500,gap=0,delay=.042,alpha=1):
 ls,cx,cy=letters(st,size,b,gap)
 c.save();c.clipRect(s.Rect.MakeLTRB(-3000,y-size,3200,y+size*.59))
 for i,(a,f,w,r) in enumerate(ls):
  u=out(t,start+delay*i,start+.54+delay*i)
  if u>0:c.drawString(a,x+w-cx,y-cy+size*(1-u),f,paint(col,alpha*min(1,u*2)))
 c.restore()
def ball(x,y,r):
 if r<.1:return
 p=paint(gold);p.setShader(s.GradientShader.MakeRadial((x-.32*r,y-.48*r),1.53*r,[0xffffe797,0xffffbf1c,0xffe67a03,0xffffb528],[0,.51,.91,1]))
 c.drawCircle(x,y,r,p)
@lru_cache(None)
def portrait():
 path=Path('../web/public/faces/base.webp')
 return s.Image.MakeFromEncoded(sp.check_output(['ffmpeg','-loglevel','error','-i',str(path),'-vf','scale=900:-1','-f','image2pipe','-vcodec','png','-']))
def face(x,y,r,k):
 c.save();c.clipPath(s.Path().addCircle(x,y,r),doAntiAlias=True)
 im=portrait();d=r*2.14
 c.drawImageRect(im,s.Rect.MakeXYWH(x-d/2,y-r*1.08+2*r*(1-k),d,d),s.SamplingOptions(s.FilterMode.kLinear))
 c.restore()
# Convex rounded fins in parallel projection. The camera turns from a three-quarter view to face-on.
a=np.linspace(0,2*pi,112,endpoint=False)
def power(x,n):return np.sign(x)*abs(x)**n
def fins(t):
 join=e(t,9.52,11.03);tilt=e(t,9.86,11.06)
 y0=mix(648,506,join);spacing=(1-join)*(43+8*sin(pi*e(t,3.2,6.45)))
 ang=mix(.44,pi/2,tilt);pitch=.38*(1-tilt)
 px=power(np.cos(a),.23+.77*tilt);py=power(np.sin(a),.23+.77*tilt)
 levels=[]
 for i in range(31):
  z=i-15;v=z/15
  rise=out(t,3.08+abs(z)*.045,3.85+abs(z)*.045)
  settle=e(t,6.23+.034*i,6.96+.034*i)
  wave=sin(.31*z-3.65*(t-4))
  h=(149+90*wave+26*cos(.54*z-4*t))*(1-settle)+110*settle
  h+=34*exp(-((t-8.11-i*.036)/.135)**2)
  thick=mix((145+26*cos(.28*z-2*t))* (1-settle)+150*settle,187,tilt)
  h=mix(h,187,tilt)*rise
  x=960+spacing*z
  y=y0+(1-settle)*65*sin(.29*z-2.5*t)+120*(1-rise)+135*sin(v*pi+5*join)*sin(pi*join)
  levels.append((x,y-h-thick*sin(pitch),rise))
  if rise<=.001:continue
  spin=(.48*sin(.3*z-3*t)*(1-settle)+1.85*join)*sin(pi*join)+.22*wave*(1-settle)
  u=px*thick*rise;v1=py*h
  dx=u*cos(spin)-v1*sin(spin);dy=u*sin(spin)+v1*cos(spin)
  X=x+dx*sin(ang);Y=y+dy*cos(pitch)-dx*cos(ang)*sin(pitch)
  path=s.Path();path.addPoly(list(zip(X.tolist(),Y.tolist())),True)
  p=paint(blue);p.setShader(s.GradientShader.MakeLinear([(x-94,y-h),(x+80,y+h)],[0xffa8cbff,0xff4665ff,0xff243ee2,0xff0a155e],[0,.26,.56,1]))
  c.drawPath(path,p)
  q=paint(0xffccdcff,.89*(1-tilt));q.setStyle(s.Paint.kStroke_Style);q.setStrokeWidth(2.5);c.drawPath(path,q)
  if tilt>0:c.drawPath(path,paint(blue,tilt))
 if t<9.56:
  u=e(t,4.34,6.89)*15+15*e(t,6.96,9.32)
  j=min(29,int(u));k=u-j
  x,y,_=tuple(mix(m,n,k) for m,n in zip(levels[j],levels[j+1]))
  jump=abs(sin(pi*(t-4.4)/.8))
  ball(x-18,max(307,y-49-92*jump-130*(1-out(t,4,4.4))),43*e(t,4,4.32)*(1-e(t,9.25,9.55)))
def scene(t):
 c.clear(fog)
 if t<2.96:
  c.save();c.translate(960,540);k=1-.22*e(t,1.6,2.25);c.scale(k,k)
  title('Ethan',-35,-9,263,ink,t,-.115,600,-12,.066)
  c.restore()
  x=544+781*out(t,-.15,1.66)-365*e(t,1.65,2.48)
  y=628-452*(1-clip((t+.05)/1.05)**2)-165*max(0,sin(pi*clip((t-1)/.6)))-88*e(t,1.6,2.32)
  r=34+1120*e(t,1.97,2.82)
  dot(x,y,r,blue)
 elif t<3.55:c.clear(blue)
 if 2.84<=t<3.55:
  dot(960,540,1150*e(t,2.84,3.55),fog)
 if 3.08<t<11.06:fins(t)
 if 3.24<t<6.48:
  title('AI 带来技术平权',960,188-75*e(t,6.04,6.46),84,ink,t,3.24,500,1,alpha=1-e(t,6.02,6.41))
 if 6.36<t<10:
  a1=1-e(t,9.42,9.97)
  w=343*out(t,7.21,7.92)
  c.drawRoundRect(s.Rect.MakeXYWH(869,204,w,28),5,5,paint(gold,a1))
  title('我做认知平权',960,188-62*(1-a1),84,ink,t,6.36,500,1,alpha=a1)
 if t>=11.06:
  k=e(t,11.78,12.79);r=mix(187,102,k);y=mix(506,380,k)
  dot(960,y,r,blue);face(960,y,r,out(t,11.06,11.67))
  title('Ethan',792,567,94,ink,t,12,600,-4)
  dot(954,569,10*out(t,12.28,12.58),blue)
  title('尹启钧',1123,566,82,ink,t,12.31,500,5)
  title('yinqijun.com',960,680,48,blue,t,12.76,500,1,.021)
def frame(t,w):
 global c
 sf=s.Surface(w,w*9//16);c=sf.getCanvas();c.scale(w/W,w/W);scene(t)
 return sf.makeImageSnapshot().toarray(colorType=s.kRGBA_8888_ColorType)
if __name__=='__main__':
 import cv2
 cv2.setNumThreads(1)
 if 'sheet' in sys.argv:
  ts=[.28,1.2,2.35,3.46,4.5,5.5,6.8,7.95,9,10.17,11.74,14]
  cv2.imwrite('work/board.jpg',np.vstack([np.hstack([frame(t,480) for t in ts[j:j+3]]) for j in range(0,12,3)])[:,:,2::-1]);quit()
 w=800 if 'test' in sys.argv else W
 target='work/proof.mp4' if w!=W else 'work/master.mp4'
 proc=sp.Popen(f'ffmpeg -loglevel error -y -f rawvideo -pix_fmt rgba -s {w}x{w*9//16} -r 60 -i - -i work/mix.wav -vf scale=out_color_matrix=bt709,format=yuv420p,setparams=range=limited:color_primaries=bt709:color_trc=bt709:colorspace=bt709 -af volume=-4.5dB -x264-params colorprim=bt709:transfer=bt709:colormatrix=bt709 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -threads 3 -c:v libx264 -crf 15 -preset veryfast -c:a aac -b:a 256k -movflags +faststart {target}'.split(),stdin=sp.PIPE)
 for i in range(900):
  t=i/60;im=frame(t,w)
  if w==W and (.02<t<.74 or 1.94<t<3.58 or 9.6<t<11.55):
   im=cv2.addWeighted(frame(t-.0028,w),.5,frame(t+.0028,w),.5,0)
  proc.stdin.write(im)
  if i%180==0:print(i,flush=True)
 proc.stdin.close();sys.exit(proc.wait())
