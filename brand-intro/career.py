"""Two cuts of Ethan's career. Run from brand-intro/ after career_audio.py."""
import film as f, skia as s, sys, subprocess as sp, cv2, numpy as np
from math import pi,sin,cos,exp,floor
from film import e,out,clip,paint,title,dot,ball,face,ink,blue,gold,fog,mix
cv2.setNumThreads(1)
white=0xfffafbff; navy=0xff111936; muted=0xff425276; pale=0xffbdceff
short='short' in sys.argv
cuts=[0,2.4,4.8,7.4,10.2,13,15] if short else [0,3.5,7.5,12,17,22,27,31,34,36.5,42,45.7,48]
colors=[fog,blue,fog,navy,fog,blue,navy,fog,fog,blue,fog,fog]
if short:colors[5]=fog
def rect(x,y,w,h,r,color,a=1):
 c.drawRoundRect(s.Rect.MakeXYWH(x,y,w,h),r,r,paint(color,a))
def line(x,y,X,Y,col,w=2,alpha=1):
 p=paint(col,alpha);p.setStrokeWidth(w);p.setStrokeCap(s.Paint.kRound_Cap);c.drawLine(x,y,X,Y,p)
def txt(st,x,y,sz,col,start=0,weight=500,gap=0):
 title(st,x,y,sz,col,t*speed,start,weight,gap,.019)
def poly(points,col):
 p=s.Path();p.addPoly(points,True);c.drawPath(p,paint(col))
def label(year,x,y,dark=False):
 txt(year,x,y,49,gold if dark else blue,-.08,600,1)
def goal():
 rect(960-368*out(t,.6,1.42),568,736*out(t,.6,1.42),36,3,gold)
 txt('我想让业务同事',960,410,79,ink,-.08)
 txt('自己也能查数据',960,552,106,blue,.19,600)

def monitor():
 txt('我还做了推广费看板',960,167,84,white,-.05,600)
 # Illustrative indicator states only. No real spend or thresholds are shown.
 rect(396,300,1128,454,40,0xff202f54)
 txt('示例门店',595,386,47,pale,.14)
 txt('推广费占比',963,386,47,pale,.19)
 txt('投入产出比',1324,386,47,pale,.24)
 for i,name in enumerate(['A 店','B 店','C 店']):
  y=485+i*98
  line(448,y-50,1472,y-50,pale,2,.17)
  txt(name,595,y,53,white,.31+i*.16)
  for j,x in enumerate([963,1324]):
   u=t-.57-i*.3-j*.13
   color=[0xff50deb4,gold,0xffff6d63][[[0,0],[1,0],[0,2]][i][j]]
   dot(x,y,19,0xff415073)
   dot(x,y,23*out(u,0,.34),color)
   if 0<u<.6:dot(x,y,52*out(u,0,.59),color,.32*(1-e(u,.14,.6)))
 if t>1.48:
  a=e(t,1.48,1.91)
  rect(449,638,1022*a,86,18,0xffff6d63,.17)
  dot(1324,681,23,0xffff6d63)
 txt('运营同事按店查费用，异常指标会亮红灯',960,901,62,white,.63,500)

def outcome():
 txt('运营核算推广费的日均耗时',960,207,80,ink,-.08,600)
 # The filled ring is proportional to the time still needed.
 k=e(t,.54,1.79)
 x=960;y=581;r=222
 p=paint(0xffccd3e4);p.setStyle(s.Paint.kStroke_Style);p.setStrokeWidth(29)
 c.drawCircle(x,y,r,p)
 p.setColor(blue);p.setStrokeCap(s.Paint.kRound_Cap)
 angle=360*(1-115/120*k)
 c.drawArc(s.Rect.MakeXYWH(x-r,y-r,r*2,r*2),-90,angle,False,p)
 dot(x+r*sin(angle*pi/180),y-r*cos(angle*pi/180),21,gold)
 if t<1.1:title('2 小时',x,y,99,ink,t,-.07,600,0,.014,1-e(t,.78,1.1))
 else:txt('5 分钟',x,y,99,blue,1.09,600)
 txt('从 2 小时缩短到 5 分钟',960,939,72,ink,1.12,600)

def ask():
 txt('我用 MCP 把经营数据接入 AI 助手',960,138,76,white,-.12,600)
 # The question is from the homepage. Store records below are fictional.
 w=1040*out(t,.14,.71)
 rect(1590-w,260,w,134,67,white)
 txt('最近两周，哪些款快断货了？',1070,326,65,ink,.49,500)
 for j,word in enumerate(['校验权限','只读查询','返回明细']):
  x=526+434*j;u=t-1.01-j*.44
  if u<0:continue
  dot(x-131,505,15*out(u,0,.25),gold)
  txt(word,x+14,505,51,white,1.01+j*.44)
  if j<2:line(x+152,505,x+152+101*e(u,.07,.45),505,pale,4)
 k=out(t,2.13,2.66)
 if k>0:
  c.save();c.clipRect(s.Rect.MakeXYWH(300,597,1320,346*k))
  rect(300,597,1320,346,44,0xff17246f)
  txt('示例款号',548,669,46,pale,2.18)
  txt('库存可售天数',973,669,46,pale,2.21)
  txt('断货风险',1391,669,46,pale,2.24)
  for i,(sku,days) in enumerate([('A-01','3 天'),('B-02','8 天')]):
   y=775+i*103;start=2.44+.22*i
   line(375,y-54,1545,y-54,pale,2,.25)
   txt(sku,548,y,58,white,start,500)
   txt(days,973,y,58,white,start,600)
   txt('高' if i==0 else '需关注',1391,y,55,gold,start,600)
  c.restore()

def forecast():
 txt('我还为亚马逊选词开发了 3 个 MCP 接口',960,166,74,ink,-.13,600)
 txt('关键词趋势预测示意',960,326,46,muted,.13)
 # Four illustrative forecast points, unrelated to the inventory example.
 points=[(481,642),(801,516),(1121,576),(1441,429)]
 for i,(x,y) in enumerate(points):
  u=t-.35-.34*i
  if i:
   a,b=points[i-1];k=e(u,-.34,.06)
   if k>0:line(a,b,mix(a,x,k),mix(b,y,k),blue,11)
  if u<0:continue
  line(x,y,x,730,muted,2,.24*out(u,0,.25))
  dot(x,y,31*out(u,0,.35),blue)
  dot(x,y,16*out(u,0,.35),gold)
  txt('第 '+str(i+1)+' 周',x,779,46,muted,.36+.34*i)
 txt('团队参考未来 4 周的预测趋势选词',960,931,66,blue,.48,600)

def brand(end=False):
 u=t*speed
 r=158*out(u,-.23,.53)
 y=341+35*(1-out(u,0,.73))
 if not end:
  for j in range(-5,6):
   x=960+j*98
   a=.21*(1-e(u,1.55,2.58))
   line(x,70,x,70+480*out(u,-.2+abs(j)*.04,.78),blue,1.5,a)
   line(386,341+j*49,386+1148*out(u,-.2,.78),341+j*49,blue,1.5,a)
  ball(960-490+980*e(u,-.42,2.35),341-195*sin(pi*clip((u+.42)/2.77)),22*(1-e(u,2,2.42)))
 dot(960,y,r,blue);face(960,y,r,out(u,-.06,.62))
 title('尹启钧  Ethan' if end else '我是尹启钧',960,625,104,ink,u,.09,600,1,.028)
 if end:title('yinqijun.com',960,762,61,blue,u,.33,500,1,.019)
 else:title('从土木转行，做了 7 年产品',960,763,67,blue,u,.42,500,1,.03)
def game():
 label('2019',960,133,True)
 txt('转行第一站，我做游戏策划',960,266,83,white,.04,600)
 v=t if not short else t*1.67
 # Axonometric stepping stones, lit when the ball touches down.
 for j in range(6):
  x=401+j*224;y=705-j*34+180*(1-out(v,-.12+j*.11,.68+j*.11))
  h=60+j*18
  col=gold if .5+j*.6<=v else 0xffe2ecff
  poly([(x-110,y),(x,y+49),(x,y+49+h),(x-110,y+h)],0xff8198ff)
  poly([(x+110,y),(x,y+49),(x,y+49+h),(x+110,y+h)],0xff142dba)
  poly([(x-110,y),(x,y-49),(x+110,y),(x,y+49)],col)
  if v>.5+j*.6:dot(x,y,9,0xfffef4c2)
 u=min(5,(v-.5)/.6);k=u-floor(u)
 ball(401+224*u,705-34*u-51-97*4*k*(1-k),51)
 txt('超过 26 万人玩过我设计的《争做好网民》' if not short else '小游戏参与人数超过 26 万',960,924,61,white,.54,500)
def audit():
 label('2023 – 2024',960,133)
 txt('我参与了智慧郑州的信息化审计' if not short else '我参与智慧郑州审计',960,264,79,ink,.02,600)
 q=t*(1.73 if short else 1)
 for i in range(43):
  x=369+i%11*118;y=433+i//11*99
  h=out(q,.03+i*.017,.67+i*.017)
  if h<=.01:continue
  y+=78*(1-h)
  rect(x-40,y-32,82,73,12,0xffcbd3e6,h)
  for k in range(3):line(x-21,y-10+13*k,x+20-6*k,y-10+13*k,white,4,h)
  a=out(q,.97+i*.059,1.3+i*.059) if i<35 else 0
  if a:
   rect(x-40,y-32,82,73,12,blue,a)
   line(x-16,y+2,x-4,y+14,white,7,a);line(x-4,y+14,x+18,y-10,white,7,a)
 txt('我提交了 43 份底稿，35 份获采纳' if not short else '43 份底稿，35 份获采纳',960,912,67,blue,.57,600)
def social():
 label('2024 – 2025',960,135,True)
 txt('我负责两款语音社交产品',960,267,83,white,.02,600)
 q=t*(1.8 if short else 1)
 for i in range(71):
  x=190+i*22
  h=10+out(q,i*.013,.63+i*.013)*(22+140*(.5+.5*cos(i*.16+q*3))**2*(.68+.32*sin(i*.64-q*7)))
  rect(x-6,537-h,13,2*h,6.5,gold if abs(i-35)<2 else (0xff829fff if i<35 else 0xffbfd1ff))
 txt('浣熊派对  /  嘀哩语音',960,790,53,pale,.36)
 if q<2.59 or short:txt('用户规模达 150 万级',960,912,76,white,.55,600)
 else:txt('嘀哩语音改版后，7 日留存从 8% 升至 15%',960,912,64,white,2.53,600)
def systems():
 label('2026',960,122)
 txt('我用 AI 做跨境电商经营系统',960,249,83,ink,.02,600)
 q=t*(1.78 if short else 1)
 c.save();c.translate(172,118);c.scale(.82,.74);f.fins(3.08+q*1.29);c.restore()

 txt('我和团队为海纳艺术上线了 31 个模块' if not short else '上线 31 个业务模块',960,912,65,blue,.58,600)
def data():
 txt('改造数据仓库后',960,179,78,white,0,600)
 txt('每天的数据采集耗时',960,294,66,white,.24)
 k=e(t,1.35,2.75)
 rect(280,525,1360,64,32,0xff1c34bc)
 width=1360*out(t,-.14,.86)*(1-k+16/241*k)
 rect(280,525,width,64,32,gold)
 dot(280+width-32,557,17,white)
 txt('241 分钟',557,797,105,white,.57,500)
 if t>3:txt("耗时减少 93.4%",960,461,54,gold,3,600)
 if t>1.4:
  line(841,796,841+205*out(t,1.4,2.08),796,white,9)
  line(1046,796,1006,760,white,9,e(t,1.86,2.12));line(1046,796,1006,832,white,9,e(t,1.86,2.12))
  txt('16 分钟',1328,797,119,gold,2.16,600)
def frame(time,w):
 global c,t,speed
 sf=s.Surface(w,w*9//16);f.c=c=sf.getCanvas();c.scale(w/1920,w/1920)
 i=max(j for j,v in enumerate(cuts[:-1]) if time>=v)
 t=time-cuts[i];speed=1.52 if short else 1
 c.clear(colors[i])
 if i==0:brand()
 elif i==1:game()
 elif i==2:audit()
 elif i==3:social()
 elif i==4:systems()
 elif i==5 and not short:data()
 elif i==6:monitor()
 elif i==7:outcome()
 elif i==8:goal()
 elif i==9:ask()
 elif i==10:forecast()
 else:brand(True)
 # A narrow moving seam leads each new composition.
 d=cuts[i+1]-time
 if i<len(cuts)-2 and d<.32:
  a=e(.32-d,0,.32);x=1920*(1-a)
  rect(x,0,1921-x,1080,0,colors[i+1])
  rect(x-14,0,14,1080,0,gold)
 return sf.makeImageSnapshot().toarray(colorType=s.kRGBA_8888_ColorType)
if __name__=='__main__':
 n=cuts[-1]
 if 'sheet' in sys.argv:
  ts=[29,33,35.5,37.6,38.7,39.5,41,44.6,47] if not short else [1.6,4.2,6.9,9.6,12.4,14.7]
  cv2.imwrite(f'work/board{n}.jpg',np.vstack([np.hstack([frame(t,480) for t in ts[j:j+3]]) for j in range(0,len(ts),3)])[:,:,2::-1]);quit()
 test='test' in sys.argv
 w=800 if test else 1920
 dest=f'work/test{n}.mp4' if test else f'Ethan-{n}s.mp4'
 proc=sp.Popen(f'ffmpeg -loglevel error -y -f rawvideo -pix_fmt rgba -s {w}x{w*9//16} -r 60 -i - -i work/career{n}.wav -vf scale=out_color_matrix=bt709,format=yuv420p,setsar=1,setparams=range=limited:color_primaries=bt709:color_trc=bt709:colorspace=bt709 -af volume={-4.2 if short else -2.8}dB -x264-params colorprim=bt709:transfer=bt709:colormatrix=bt709 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -threads 3 -c:v libx264 -crf 16 -preset veryfast -c:a aac -b:a 256k -movflags +faststart {dest}'.split(),stdin=sp.PIPE)
 for i in range(n*60):
  u=i/60;im=frame(u,w)
  if not test and any(.01<j-u<.32 for j in cuts[1:-1]):
   im=cv2.addWeighted(frame(u-.0028,w),.5,frame(u+.0028,w),.5,0)
  proc.stdin.write(im)
  if i%480==0:print(n,i,flush=True)
 proc.stdin.close();sys.exit(proc.wait())
